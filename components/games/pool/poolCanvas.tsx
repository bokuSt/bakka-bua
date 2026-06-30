"use client";
import { useEffect, useRef, useState } from "react";
import { Ball, Pocket, Shot } from "@/lib/pool/types";
import { TABLE } from "@/lib/pool/constants";

interface Props {
  balls: Ball[];
  pockets: Pocket[];
  isMyTurn: boolean;
  ballInHand: boolean;
  targetBall: number;
  lastFoulBall: number | null;
  onShot: (shot: Shot, cuePlacement?: { x: number; y: number }) => void;
  readOnly?: boolean;
}

export function PoolCanvas({
  balls, pockets, isMyTurn, ballInHand,
  targetBall, lastFoulBall, onShot, readOnly,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragRef = useRef<{ startX: number; startY: number; cueX: number; cueY: number } | null>(null);
  const [aim, setAim] = useState<{ angle: number; power: number } | null>(null);
  const [cuePlacement, setCuePlacement] = useState<{ x: number; y: number } | null>(null);

  // Render
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let active = true;
    const render = () => {
      const w = canvas.width, h = canvas.height;

      // Wood border
      ctx.fillStyle = "#2a1810";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#5a3a1f";
      ctx.lineWidth = 6;
      ctx.strokeRect(3, 3, w - 6, h - 6);

      // Felt
      const f = TABLE.feltInset;
      const grad = ctx.createRadialGradient(w / 2, h / 2, 50, w / 2, h / 2, w);
      grad.addColorStop(0, "#2a6b3f"); grad.addColorStop(1, "#1d4a2c");
      ctx.fillStyle = grad;
      ctx.fillRect(f, f, w - 2 * f, h - 2 * f);

      // Pockets
      for (const p of pockets) {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#000"; ctx.fill();
      }

      // Balls
      for (const b of balls) {
        const r = TABLE.ballRadius;
        const isTarget = b.num === targetBall && !b.inPocket;
        const isCue = b.num === 1;
        const showX = isCue && ballInHand && cuePlacement ? cuePlacement.x : b.x;
        const showY = isCue && ballInHand && cuePlacement ? cuePlacement.y : b.y;
        if (b.inPocket) continue;

        if (isTarget) {
          ctx.beginPath(); ctx.arc(showX, showY, r + 4, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(251,191,36,0.35)"; ctx.fill();
        }
        if (b.num === lastFoulBall) {
          ctx.beginPath(); ctx.arc(showX, showY, r + 6, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(239,68,68,0.5)"; ctx.fill();
        }

        ctx.save();
        ctx.beginPath(); ctx.arc(showX, showY, r, 0, Math.PI * 2); ctx.clip();

        if (b.stripe) {
          ctx.fillStyle = "#f5f5f0";
          ctx.fillRect(showX - r, showY - r, r * 2, r * 2);
          ctx.fillStyle = b.color;
          ctx.fillRect(showX - r, showY - r, r * 2, r * 2 * 0.38);
          ctx.fillRect(showX - r, showY + r * 0.24, r * 2, r * 2 * 0.38);
        } else {
          ctx.fillStyle = b.color;
          ctx.fillRect(showX - r, showY - r, r * 2, r * 2);
        }
        ctx.fillStyle = "rgba(255,255,255,0.25)";
        ctx.beginPath(); ctx.arc(showX - r * 0.3, showY - r * 0.3, r * 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.beginPath(); ctx.arc(showX, showY, r * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = "#fff"; ctx.fill();
        ctx.fillStyle = "#000";
        ctx.font = `bold ${r * 0.7}px sans-serif`;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(String(b.num), showX, showY + 0.5);
      }

      // Cue stick
      if (aim && isMyTurn && !readOnly) {
        const cue = balls.find((b) => b.num === 1);
        if (cue && !cue.inPocket) {
          const cx = ballInHand && cuePlacement ? cuePlacement.x : cue.x;
          const cy = ballInHand && cuePlacement ? cuePlacement.y : cue.y;
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(aim.angle);
          ctx.fillStyle = "#4a2818";
          const len = 90 + aim.power * 1.5;
          ctx.fillRect(-len - 8, -2.5, len, 5);
          ctx.fillStyle = "#f0f0f0";
          ctx.fillRect(-len - 12, -3.5, 6, 7);
          ctx.restore();

          ctx.strokeStyle = `rgba(251,191,36,${aim.power})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(aim.angle) * TABLE.ballRadius,
                     cy + Math.sin(aim.angle) * TABLE.ballRadius);
          ctx.lineTo(cx + Math.cos(aim.angle) * (TABLE.ballRadius + 40 * aim.power),
                     cy + Math.sin(aim.angle) * (TABLE.ballRadius + 40 * aim.power));
          ctx.stroke();
        }
      }

      if (active) raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => { active = false; cancelAnimationFrame(raf); };
  }, [balls, pockets, aim, targetBall, lastFoulBall, isMyTurn, ballInHand, cuePlacement, readOnly]);

  const getPos = (e: React.PointerEvent) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height),
    };
  };

  const onDown = (e: React.PointerEvent) => {
    if (!isMyTurn || readOnly) return;
    const pos = getPos(e);
    const cue = balls.find((b) => b.num === 1);
    if (!cue) return;

    if (ballInHand) {
      setCuePlacement(pos);
      dragRef.current = { startX: pos.x, startY: pos.y, cueX: pos.x, cueY: pos.y };
      (e.target as Element).setPointerCapture(e.pointerId);
      return;
    }

    if (cue.inPocket) return;
    const d = Math.hypot(pos.x - cue.x, pos.y - cue.y);
    if (d > TABLE.ballRadius * 4) return;
    dragRef.current = { startX: pos.x, startY: pos.y, cueX: cue.x, cueY: cue.y };
    (e.target as Element).setPointerCapture(e.pointerId);
  };

  const onMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    const pos = getPos(e);
    if (ballInHand) {
      setCuePlacement({
        x: Math.max(TABLE.feltInset + TABLE.ballRadius,
            Math.min(TABLE.width - TABLE.feltInset - TABLE.ballRadius, pos.x)),
        y: Math.max(TABLE.feltInset + TABLE.ballRadius,
            Math.min(TABLE.height - TABLE.feltInset - TABLE.ballRadius, pos.y)),
      });
      return;
    }
    const dx = dragRef.current.cueX - pos.x;
    const dy = dragRef.current.cueY - pos.y;
    const angle = Math.atan2(dy, dx);
    const power = Math.min(1, Math.hypot(dx, dy) / 100);
    setAim({ angle, power });
  };

  const onUp = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    if (!aim || Math.hypot(aim.angle, aim.power) === 0) {
      dragRef.current = null; return;
    }
    const speed = aim.power * TABLE.maxSpeed;
    onShot(
      { vx: Math.cos(aim.angle) * speed, vy: Math.sin(aim.angle) * speed },
      ballInHand ? cuePlacement ?? undefined : undefined,
    );
    setAim(null);
    setCuePlacement(null);
    dragRef.current = null;
  };

  return (
    <div className="relative mx-auto" style={{
      width: "min(92vw, 460px)", aspectRatio: "1 / 1.85",
      borderRadius: 12, overflow: "hidden",
      boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
    }}>
      <canvas
        ref={canvasRef}
        width={TABLE.width}
        height={TABLE.height}
        className="block w-full h-full"
        style={{
          touchAction: "none",
          cursor: readOnly ? "default" : ballInHand ? "grab" : "crosshair",
          opacity: isMyTurn || readOnly ? 1 : 0.6,
        }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      />
    </div>
  );
}
