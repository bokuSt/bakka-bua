"use client";
import { io, Socket } from "socket.io-client";
import { Shot, GameSnapshot } from "./pool/types";

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket) {
    socket = io({
      path: "/api/socket",
      transports: ["websocket", "polling"],
    });
  }
  return socket;
}

export function joinRoom(roomId: string, player: { id: string; name: string; color: string }) {
  const s = getSocket();
  s.emit("room:join", { roomId, player });
}

export function leaveRoom(roomId: string) {
  getSocket().emit("room:leave", { roomId });
}

export function startOnlineGame(roomId: string, players: any[], stake: number) {
  getSocket().emit("game:start", { roomId, players, stake });
}

export function sendShot(roomId: string, shot: Shot, cuePlacement?: { x: number; y: number }) {
  getSocket().emit("shot:fire", { roomId, shot, cuePlacement });
}

export function onSnapshot(cb: (snap: GameSnapshot) => void) {
  const s = getSocket();
  s.on("game:snapshot", cb);
  return () => s.off("game:snapshot", cb);
}

export function onRoomState(cb: (state: any) => void) {
  const s = getSocket();
  s.on("room:state", cb);
  return () => s.off("room:state", cb);
}

export function onError(cb: (msg: string) => void) {
  const s = getSocket();
  s.on("error", cb);
  return () => s.off("error", cb);
}
