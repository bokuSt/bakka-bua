import Link from 'next/link';

export default function BuaLobby() {
  const modes = [
    { href: '/gamer/pool/local', icon: '👥', title: 'Local Play', desc: 'Pass and play with friends on the same device' },
    { href: '/gamer/pool/ai', icon: '🤖', title: 'Vs Bot', desc: 'Challenge the AI in a single-player match' },
    { href: '/gamer/pool/online', icon: '🌐', title: 'Online', desc: 'Play with friends online using a room code' },
  ];

  return (
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ fontSize: 60 }}>🎱</div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>Bua Pool</h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 600, margin: '0.5rem auto' }}>
          A strategic 15-ball pool game. Hit the lowest ball first, pocket as many high-value balls as you can, and don't let opponents catch up!
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.5rem',
        maxWidth: 900,
        margin: '0 auto',
      }}>
        {modes.map(m => (
          <Link key={m.href} href={m.href} className="card" style={{
            textAlign: 'center',
            transition: 'transform 0.2s, border-color 0.2s',
            display: 'block',
          }}>
            <div style={{ fontSize: 48 }}>{m.icon}</div>
            <h3 style={{ fontSize: '1.25rem', margin: '0.5rem 0' }}>{m.title}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{m.desc}</p>
            <div className="btn btn-primary" style={{ marginTop: 12, justifyContent: 'center' }}>
              Start →
            </div>
          </Link>
        ))}
      </div>

      <div className="card" style={{ maxWidth: 700, margin: '2rem auto 0' }}>
        <h3 style={{ marginBottom: 12 }}>Scoring</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: 8, fontSize: 13 }}>
          <div><strong>Balls 3–6:</strong> 6 pts each</div>
          <div><strong>Balls 7–15:</strong> 7–15 pts</div>
          <div><strong>Ball 1:</strong> 16 pts</div>
          <div><strong>Ball 2:</strong> 17 pts</div>
        </div>
      </div>
    </div>
  );
}
