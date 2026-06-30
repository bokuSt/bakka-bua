import { createServer } from 'http';
import { parse } from 'url';
import next from 'next';
import { Server as SocketIOServer, Socket } from 'socket.io';

const dev = process.env.NODE_ENV !== 'production';
const hostname = '0.0.0.0';
const port = parseInt(process.env.PORT || '3000', 10);

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

interface RoomPlayer {
  id: string;
  name: string;
  ready: boolean;
  color: string;
}

interface Room {
  id: string;
  hostId: string;
  maxPlayers: number;
  players: RoomPlayer[];
  started: boolean;
}

interface RoomState {
  id: string;
  maxPlayers: number;
  started: boolean;
  players: RoomPlayer[];
}

const rooms = new Map<string, Room>();

function generateRoomId(): string {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

function getRoomState(room: Room): RoomState {
  return {
    id: room.id,
    maxPlayers: room.maxPlayers,
    started: room.started,
    players: room.players.map((p) => ({
      id: p.id,
      name: p.name,
      ready: p.ready,
      color: p.color,
    })),
  };
}

interface CreateRoomPayload {
  playerName: string;
  maxPlayers: number;
  color: string;
}

interface JoinRoomPayload {
  roomId: string;
  playerName: string;
  color: string;
}

interface CallbackResponse<T = unknown> {
  success: boolean;
  error?: string;
  room?: RoomState;
}

interface ShootPayload {
  roomId: string;
  angle: number;
  power: number;
}

interface PhysicsStatePayload {
  roomId: string;
  balls: unknown[];
}

interface TurnUpdatePayload {
  roomId: string;
  data: unknown;
}

app.prepare().then(() => {
  const httpServer = createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true);
      await handle(req, res, parsedUrl);
    } catch (err) {
      console.error('Error handling', req.url, err);
      res.statusCode = 500;
      res.end('internal server error');
    }
  });

  const io = new SocketIOServer(httpServer, {
    cors: { origin: '*' },
  });

  io.on('connection', (socket: Socket) => {
    socket.on(
      'create-room',
      (
        payload: CreateRoomPayload,
        cb?: (res: CallbackResponse<RoomState>) => void,
      ) => {
        const roomId = generateRoomId();
        const room: Room = {
          id: roomId,
          hostId: socket.id,
          maxPlayers: payload.maxPlayers || 4,
          players: [
            {
              id: socket.id,
              name: payload.playerName,
              ready: true,
              color: payload.color,
            },
          ],
          started: false,
        };
        rooms.set(roomId, room);
        socket.join(roomId);
        cb?.({ success: true, room: getRoomState(room) });
      },
    );

    socket.on(
      'join-room',
      (
        payload: JoinRoomPayload,
        cb?: (res: CallbackResponse<RoomState>) => void,
      ) => {
        const room = rooms.get(payload.roomId);
        if (!room) return cb?.({ success: false, error: 'Room not found' });
        if (room.started) return cb?.({ success: false, error: 'Game already started' });
        if (room.players.length >= room.maxPlayers) {
          return cb?.({ success: false, error: 'Room is full' });
        }
        room.players.push({
          id: socket.id,
          name: payload.playerName,
          ready: true,
          color: payload.color,
        });
        socket.join(payload.roomId);
        io.to(payload.roomId).emit('room-update', getRoomState(room));
        cb?.({ success: true, room: getRoomState(room) });
      },
    );

    socket.on('start-game', (payload: { roomId: string }) => {
      const room = rooms.get(payload.roomId);
      if (!room || room.hostId !== socket.id) return;
      room.started = true;
      io.to(payload.roomId).emit('game-start', {
        roomId: payload.roomId,
        players: room.players,
      });
    });

    socket.on('shoot', (payload: ShootPayload) => {
      const room = rooms.get(payload.roomId);
      if (!room) return;
      socket.to(payload.roomId).emit('opponent-shoot', {
        playerId: socket.id,
        angle: payload.angle,
        power: payload.power,
      });
    });

    socket.on('physics-state', (payload: PhysicsStatePayload) => {
      const room = rooms.get(payload.roomId);
      if (!room) return;
      socket.to(payload.roomId).emit('physics-state', {
        balls: payload.balls,
      });
    });

    socket.on('turn-update', (payload: TurnUpdatePayload) => {
      const room = rooms.get(payload.roomId);
      if (!room) return;
      io.to(payload.roomId).emit('turn-update', payload.data);
    });

    socket.on('disconnect', () => {
      for (const [roomId, room] of rooms.entries()) {
        const idx = room.players.findIndex((p) => p.id === socket.id);
        if (idx !== -1) {
          room.players.splice(idx, 1);
          if (room.players.length === 0) {
            rooms.delete(roomId);
          } else {
            if (room.hostId === socket.id) room.hostId = room.players[0]!.id;
            io.to(roomId).emit('room-update', getRoomState(room));
            if (room.started) {
              io.to(roomId).emit('player-left', { playerId: socket.id });
            }
          }
          break;
        }
      }
    });
  });

  httpServer.listen(port, hostname, () => {
    console.log(`> Ready on http://${hostname}:${port}`);
  });
});
