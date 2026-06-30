'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import io, { Socket } from 'socket.io-client';
import { BuaGame } from '@/components/games/pool/poolGame';
import { Player } from '@/lib/pool/types';
import { PLAYER_COLORS } from '@/lib/pool/constants';

export default function OnlineRoom() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const roomId = params.roomId as string;
  const socketId = searchParams.get('socketId');
  const [socket, setSocket] = useState<Socket | null>(null);
  const [room, setRoom] = useState<any>(null);
  const [started, setStarted] = useState(false);
  const [myId, setMyId] = useState<string>('');

  useEffect(() => {
    const s = io();
    setSocket(s);
    s.on('connect', () => {
      setMyId(s.id || '');
      s.emit('join-room', { roomId, playerName: 'Player', color: PLAYER_COLORS[1] }, (res: any) => {
        if (res.success) setRoom(res.room);
        else router.push('/games/bua/online');
      });
    });
    s.on('room-update', (r: any) => setRoom(r));
    s.on('game-start', () => setStarted(true));
    return () => { s.disconnect(); };
  }, [roomId, router]);

  if (started && room) {
    const players: Player[] = room.players.map((p: any, i: number) => ({
      id: p.id,
      name: p.name,
      score: 0,
      eliminated: false,
      color: p.color || PLAYER_COLORS[i % PLAYER_COLORS.length],
    }));
    return (
      <BuaGame
        mode="online"
        initialPlayers={players}
        myId={myId}
        socket={socket!}
        roomId={roomId}
        onExit={() => router.push('/games/bua')}
      />
    );
  }

  return (
    <div className="container" style={{ maxWidth: 600 }}>
      <h1 style={{ marginBottom: '1.5rem' }}>Room: {roomId}</h1>
      {!room ? (
        <div className="card">Loading...</div>
      ) : (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h3>Players ({room.players.length}/{room.maxPlayers})</h3>
          {room.players.map((p: any, i: number) => (
            <div key={p.id} style={{
              padding: 10, background: 'var(--bg-tertiary)', borderRadius: 8,
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: p.color }} />
              <span>{p.name}</span>
              {p.id === myId && <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>(You)</span>}
            </div>
          ))}
          <div style={{ fontSize: 14, color: 'var(--text-secondary)', textAlign: 'center', padding: 20, border: '1px dashed var(--border)', borderRadius: 8 }}>
            Share this code with friends: <strong style={{ color: 'var(--accent)', fontSize: 18, letterSpacing: 2 }}>{roomId}</strong>
          </div>
          <button className="btn btn-secondary" onClick={() => router.push('/games/bua')} style={{ justifyContent: 'center' }}>
            Back to Lobby
          </button>
        </div>
      )}
    </div>
  );
}
