'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import io, { Socket } from 'socket.io-client';

const PLAYER_COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ec4899'];

export default function OnlineLobby() {
  const router = useRouter();
  const [socket, setSocket] = useState<Socket | null>(null);
  const [name, setName] = useState('Player');
  const [roomCode, setRoomCode] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const s = io();
    setSocket(s);
    return () => { s.disconnect(); };
  }, []);

  const createRoom = (maxPlayers: number) => {
    if (!socket) return;
    socket.emit('create-room', { playerName: name, maxPlayers, color: PLAYER_COLORS[0] }, (res: any) => {
      if (res.success) router.push(`/games/bua/online/${res.room.id}?socketId=${socket.id}`);
    });
  };

  const joinRoom = () => {
    if (!socket || !roomCode) return;
    socket.emit('join-room', { roomId: roomCode.toUpperCase(), playerName: name, color: PLAYER_COLORS[1] }, (res: any) => {
      if (res.success) router.push(`/games/bua/online/${res.room.id}?socketId=${socket.id}`);
      else setError(res.error);
    });
  };

  return (
    <div className="container" style={{ maxWidth: 500 }}>
      <h1 style={{ marginBottom: '1.5rem' }}>Online Play</h1>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={{ display: 'block', marginBottom: 6, fontSize: 14, color: 'var(--text-secondary)' }}>Your Name</label>
          <input value={name} onChange={e => setName(e.target.value)} />
        </div>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16 }}>
          <h3 style={{ marginBottom: 8, fontSize: 16 }}>Create a Room</h3>
          <div style={{ display: 'flex', gap: 8 }}>
            {[2, 3, 4].map(n => (
              <button key={n} className="btn btn-primary" onClick={() => createRoom(n)} style={{ flex: 1, justifyContent: 'center' }}>
                {n} Players
              </button>
            ))}
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16 }}>
          <h3 style={{ marginBottom: 8, fontSize: 16 }}>Join a Room</h3>
          <input
            value={roomCode}
            onChange={e => setRoomCode(e.target.value.toUpperCase())}
            placeholder="ROOM CODE"
            maxLength={6}
            style={{ textTransform: 'uppercase', letterSpacing: 2, fontWeight: 700, textAlign: 'center' }}
          />
          {error && <div style={{ color: 'var(--danger)', fontSize: 13, marginTop: 6 }}>{error}</div>}
          <button className="btn btn-primary" onClick={joinRoom} disabled={!roomCode} style={{ marginTop: 8, justifyContent: 'center' }}>
            Join
          </button>
        </div>

        <button className="btn btn-secondary" onClick={() => router.push('/games/bua')} style={{ justifyContent: 'center' }}>
          Back
        </button>
      </div>
    </div>
  );
}
