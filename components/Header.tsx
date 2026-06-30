"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/lib/AppContext";
import style from "./Navbar.module.css";
import type { Product } from "@/lib/data";
import { ProductModal } from "@/components/ProductModel";
import { CartSidebar } from "@/components/CartSidebar";


const platforms = [
  {
    id: "shop",
    path: "/theMarket",
    shortLabel: "tMkt",
    image: "/icon/theMarket.png",
    accent: "#00d4a8",
    activeClass: style.activeShop,
  },
  {
    id: "games",
    path: "/gamer",
    shortLabel: "Game",
    image: "/icon/gamerAccount.png",
    accent: "#9333ea",
    activeClass: style.activePlay,
  },
  {
    id: "entertainment",
    path: "/lamp",
    shortLabel: "Lamp",
    image: "/icon/lamp.png",
    accent: "#e53e3e",
    activeClass: style.activeStream,
  },
] as const;

export function Header() {
  const [cartOpen, setCartOpen] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const { cartCount } = useApp();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className={style.wrapheader}>
      {/* Logo */}
      <div className={style.logo}>
        <Link href="/">
          <Image
            src="/icon/logobua.png"
            alt="BakkaBua's logo"
            width={129}
            height={50}
            priority
          />
        </Link>
      </div>

      {/* Desktop: full logos (≥1024px) */}
      <div className={style.platformsDesktop}>
        {platforms.map((p) => {
          const isActive = pathname === p.path;
          return (
            <Link
              key={p.id}
              href={p.path}
              className={`${style.pagelink} ${isActive ? p.activeClass : ""}`}
            >
              <Image
                src={p.image}
                alt=""
                width={170}
                height={60}
                className={style.lgscreen}
              />
            </Link>
          );
        })}
      </div>

      {/* Tablet: short text labels inline (681–1023px) */}
      <div className={style.platformsTablet}>
        {platforms.map((p) => {
          const isActive = pathname === p.path;
          return (
            <Link
              key={p.id}
              href={p.path}
              className={`${style.pagelink} ${isActive ? p.activeClass : ""}`}
              style={isActive ? { color: p.accent } : undefined}
            >
              {p.shortLabel}
            </Link>
          );
        })}
      </div>

      {/* Cart button (always visible) */}
      <button
        className="btn btn-shop"
        onClick={() => setCartOpen(true)}
        style={{ position: "relative" }}
      >
        <svg
          width="18"
          height="18"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
          />
        </svg>{" "}
        {cartCount > 0 && (
          <span
            style={{
              background: "#000",
              color: "#00d4a8",
              borderRadius: 10,
              padding: "1px 7px",
              fontSize: 12,
              marginLeft: 4,
              fontWeight: 800,
            }}
          >
            {cartCount}
          </span>
        )}
      </button>

      {/* Mobile hamburger (≤680px) */}
      <button
        onClick={() => setMobileOpen((v) => !v)}
        className={style.mobileMenuBtn}
        aria-label="Menu"
      >
        <svg
          width="18"
          height="18"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          {mobileOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>

      {/* Mobile drawer (≤680px only) */}
      {mobileOpen && (
        <div className={style.mobileDrawer}>
          {platforms.map((p) => {
            const isActive = pathname === p.path;
            return (
              <Link
                key={p.id}
                href={p.path}
                onClick={() => setMobileOpen(false)}
                className={`${style.mobileLink} ${isActive ? p.activeClass : ""}`}
                style={
                  isActive
                    ? { color: p.accent, borderColor: `${p.accent}40` }
                    : undefined
                }
              >
                {p.shortLabel}
              </Link>
            );
          })}
        </div>
      )}
      {cartOpen && <CartSidebar onClose={() => setCartOpen(false)} />}
      {selected && (
        <ProductModal product={selected} onClose={() => setSelected(null)} />
      )}
    </nav>
  );
}
