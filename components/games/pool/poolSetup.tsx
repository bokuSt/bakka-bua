"use client";
import { useState } from "react";
import { PLAYER_COLORS } from "@/lib/pool/constants";

interface SetupPlayer { name: string; color: string; coins: number; isAI?: boolean; }

interface Props {
  onStart: (players: SetupPlayer[], stake: number) => void;
  defaultCount?: number;
  allowAI?: boolean;
}

export function PoolSetup({ onStart, defaultCount = 2, allowAI = true }: Props) {
  const [count, setCount] = useState(defaultCount);
  const [stake, setStake] = useState(10);
  const [players, setPlayers] = useState<SetupPlayer[]>(
    Array.from({ length: 4 }, (_, i) => ({
      name: `Player ${i + 1}`,
      color: PLAYER_COLORS[i].value,
      coins: 100,
      isAI: false,
    })),
  );

  const update = (idx: number, k: keyof SetupPlayer, v: any) =>
    setPlayers((p) => p.map((pl, i) => (i === idx ? { ...pl, [k]: v } : pl)));

  return (
    <div className="rounded-2xl p-6 max-w-2xl mx-auto"
      style={{ background: "var(--color-surface)", border: "1px solid var(--color-border-mid)" }}>
      <h2 className="text-2xl font-extrabold mb-1" style={{ fontFamily: "var(--font-display)" }}>
        🎱 BAKKA BUA Pool
      </h2>
      <p className="text-sm mb-6" style={{ color: "var(--color-text-muted)" }}>
        9-ball style. Knock out opponents. Win the pot.
      </p>

      <div className="mb-5">
        <label className="text-xs font-bold uppercase tracking-wider mb-2 block" style={{ color: "var(--color-text-dim)" }}>
          Players
        </label>
        <div className="flex gap-2">
          {[2, 3, 4].map((n) => (
            <button key={n} onClick={() => setCount(n)} className="flex-1 py-2.5 rounded-lg font-bold"
              style={{
                background: count === n ? "#00d4a8" : "var(--color-card)",
                color: count === n ? "#000" : "var(--color-text-dim)",
                border: `1px solid ${count === n ? "#00d4a8" : "var(--color-border-mid)"}`,
                cursor: "pointer",
              }}>{n} Players</button>
          ))}
        </div>
      </div>

      <div className="space-y-3 mb-5">
        {players.slice(0, count).map((p, i) => (
          <div key={i} className="rounded-lg p-3" style={{ background: "var(--color-card)", border: "1px solid var(--color-border-subtle)" }}>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full flex-shrink-0" style={{ background: p.color, boxShadow: `0 0 10px ${p.color}` }} />
              <input value={p.name} onChange={(e) => update(i, "name", e.target.value)}
                className="flex-1 bg-transparent font-bold outline-none" style={{ color: "var(--color-text)" }} />
              <input type="number" value={p.coins} onChange={(e) => update(i, "coins", parseInt(e.target.value) || 0)}
                className="w-20 px-2 py-1 rounded text-right text-sm"
                style={{ background: "var(--color-bg)", border: "1px solid var(--color-border-mid)", color: "var(--color-text)" }} />
              {allowAI && (
                <label className="flex items-center gap-1 text-xs" style={{ color: "var(--color-text-dim)" }}>
                  <input type="checkbox" checked={p.isAI} onChange={(e) => update(i, "isAI", e.target.checked)} />
                  AI
                </label>
              )}
            </div>
            <div className="flex gap-1.5 mt-2">
              {PLAYER_COLORS.map((c) => (
                <button key={c.value} onClick={() => update(i, "color", c.value)}
                  className="w-5 h-5 rounded-full"
                  style={{
                    background: c.value,
                    border: p.color === c.value ? "2px solid #fff" : "2px solid transparent",
                    cursor: "pointer",
                    transform: p.color === c.value ? "scale(1.2)" : "scale(1)",
                  }} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mb-5 p-3 rounded-lg" style={{ background: "var(--color-card)" }}>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--color-text-dim)" }}>💰 Stake</label>
          <div className="flex items-center gap-1.5">
            <button onClick={() => setStake((s) => Math.max(0, s - 5))} className="w-7 h-7 rounded font-bold"
              style={{ background: "var(--color-bg)", border: "1px solid var(--color-border-mid)", color: "var(--color-text)", cursor: "pointer" }}>−</button>
            <span className="w-16 text-center font-extrabold text-lg" style={{ color: "#f59e0b", fontFamily: "var(--font-display)" }}>{stake}</span>
            <button onClick={() => setStake((s) => s + 5)} className="w-7 h-7 rounded font-bold"
              style={{ background: "var(--color-bg)", border: "1px solid var(--color-border-mid)", color: "var(--color-text)", cursor: "pointer" }}>+</button>
          </div>
        </div>
        <div className="flex justify-between text-xs" style={{ color: "var(--color-text-muted)" }}>
          <span>Pot:</span>
          <span className="font-extrabold" style={{ color: "#f59e0b" }}>🪙 {(stake * count).toLocaleString()}</span>
        </div>
      </div>

      <button onClick={() => onStart(players.slice(0, count), stake)}
        className="btn btn-shop w-full justify-center py-3 text-base">
        Start Game →
      </button>
    </div>
  );
}
