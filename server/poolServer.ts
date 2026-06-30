// server/poolServer.js
import { createServer } from "http";
import { parse } from "url";
import next from "next";
import { Server as IOServer } from "socket.io";
import type { GameSnapshot, Player, RoomState, Ball, Shot } from "@/lib/pool/types.ts";
import {
  initBalls, initPockets, stepPhysics, resolveShot,
  makeSnapshot,
} from "@/lib/pool/engine.ts"

const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();

interface Room extends RoomState {
  balls: Ball[];
  ballInHand: boolean;
  currentPlayerIdx: number;
  currentTarget: number;
  turnNumber: number;
  pockets: ReturnType<typeof initPockets>;
  sockets: Set<string>;
}

const rooms = new Map<string, Room>();

function broadcast(roomId: string, snap: GameSnapshot) {
  const room = rooms.get(roomId);
  if (!room) return;
  io.to(roomId).emit("game:snapshot", snap);
}

function snapshotFor(room: Room): GameSnapshot {
  const winner = room.players.find((p) => p.id === room.snapshot?.winnerId) ?? null;
  return makeSnapshot(
    room.players, room.balls,
    room.currentPlayerIdx, room.currentTarget,
    room.ballInHand, room.turnNumber, room.pot,
    winner ? "finished" : "playing",
    winner?.id ?? null,
    room.snapshot?.message ?? "",
    room.snapshot?.lastFoulBall ?? null,
    [],
  );
}

const io = new IOServer();

io.on("connection", (socket) => {
  socket.on("room:join", ({ roomId, player }) => {
    socket.join(roomId);
    let room = rooms.get(roomId);
    if (!room) {
      room = {
        roomId, hostId: player.id, players: [], stake: 0,
        status: "waiting", snapshot: null,
        balls: initBalls(), ballInHand: false,
        currentPlayerIdx: 0, currentTarget: 3, turnNumber: 1,
        pockets: initPockets(), sockets: new Set(),
      };
      rooms.set(roomId, room);
    }
    if (!room.players.find((p) => p.id === player.id)) {
      room.players.push({ ...player, coins: 100, claimed: [], fouls: [], eliminated: false });
    }
    room.sockets.add(socket.id);
    io.to(roomId).emit("room:state", {
      players: room.players, status: room.status, hostId: room.hostId,
    });
  });

  socket.on("room:leave", ({ roomId }) => {
    socket.leave(roomId);
    rooms.delete(roomId);
  });

  socket.on("game:start", ({ roomId, players, stake }) => {
    const room = rooms.get(roomId);
    if (!room) return;
    room.players = players.map((p, i) => ({
      ...p, id: p.id || `p${i}`, coins: 100,
      claimed: [], fouls: [], eliminated: false,
    }));
    room.stake = stake;
    room.pot = stake * players.length;
    room.balls = initBalls();
    room.ballInHand = false;
    room.currentPlayerIdx = 0;
    room.currentTarget = 3;
    room.turnNumber = 1;
    room.status = "playing";

    const snap = snapshotFor(room);
    room.snapshot = snap;
    broadcast(roomId, snap);
  });

  socket.on("shot:fire", ({ roomId, shot, cuePlacement }) => {
    const room = rooms.get(roomId);
    if (!room || room.status !== "playing") return;

    // Place cue if ball-in-hand
    if (room.ballInHand && cuePlacement) {
      const cue = room.balls.find((b) => b.num === 1);
      if (cue) { cue.x = cuePlacement.x; cue.y = cuePlacement.y; }
    }

    // Apply shot
    const cue = room.balls.find((b) => b.num === 1);
    if (cue) { cue.vx = shot.vx; cue.vy = shot.vy; }

    // Run physics to settle (server simulates authoritative state)
    let moved = true;
    let safety = 600;
    const prev = room.balls.map((b) => ({ ...b }));
    while (moved && safety-- > 0) {
      const result = stepPhysics(room.balls, room.pockets);
      room.balls = result.balls;
      moved = result.moved;
    }

    // Resolve turn
    const res = resolveShot(
      prev, room.balls, room.players,
      room.currentPlayerIdx, room.currentTarget,
      room.ballInHand, room.turnNumber, room.pot,
    );
    room.players = res.newPlayers;
    room.balls = res.newBalls;
    room.currentTarget = res.newTarget;
    room.currentPlayerIdx = res.newCurrentIdx;
    room.ballInHand = res.newBallInHand;
    room.turnNumber = res.newTurn;
    if (res.winnerId) room.status = "finished";

    const snap = snapshotFor(room);
    room.snapshot = snap;
    broadcast(roomId, snap);
  });
});

app.prepare().then(() => {
  createServer((req, res) => handle(req, res, parse(req.url!, true)))
    .listen(3000, () => console.log("> Ready on http://localhost:3000"));
});
