"use client";
import { useState, useMemo } from "react";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { ProductModal } from "@/components/ProductModel";
import { CartSidebar } from "@/components/CartSidebar";
import { useApp } from "@/lib/AppContext";
import type { Product } from "@/lib/data";

const categories = ["All", "Electronics", "Clothing", "Accessories", "Home"];

export default function ShopPage() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const { cartCount } = useApp();

  const filtered = useMemo(
    () =>
      products.filter((p) => {
        const matchCat = category === "All" || p.category === category;
        const matchQ =
          !query ||
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase());
        return matchCat && matchQ;
      }),
    [category, query],
  );

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <div
        style={{
          background:
            "linear-gradient(180deg, rgba(0,212,168,0.07) 0%, var(--bg) 100%)",
          borderBottom: "1px solid var(--border-subtle)",
          padding: "56px 24px 40px",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="accent-line-shop" style={{ marginBottom: 16 }} />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: 20,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#00d4a8",
                  letterSpacing: "0.16em",
                  marginBottom: 8,
                  fontFamily: "var(--font-syne), sans-serif",
                }}
              >
                NEXSHOP  — E-COMMERCE PLATFORM
              </div>
              <h1
                style={{
                  fontSize: "cNEXSTREAM(34px, 6vw, 54px)",
                  fontWeight: 800,
                  lineHeight: 1.05,
                  marginBottom: 10,
                }}
              >
                Discover Premium
                <br />
                <span style={{ color: "#00d4a8" }}>Products</span>
              </h1>
              <p
                style={{
                  color: "var(--text-dim)",
                  fontSize: 16,
                  maxWidth: 460,
                  lineHeight: 1.6,
                }}
              >
                Curated electronics, fashion, and home goods — all with free
                shipping and 30-day returns.
              </p>
            </div>
            <button
              className="btn btn-shop"
              onClick={() => setCartOpen(true)}
              style={{ position: "relative" }}
            >
              🛒 View Cart{" "}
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
          </div>
        </div>
      </div>

      <div
        style={{
          background: "rgba(9,9,15,0.95)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--border-subtle)",
          padding: "14px 24px",
          position: "sticky",
          top: 64,
          zIndex: 200,
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            gap: 10,
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                style={{
                  padding: "7px 15px",
                  borderRadius: 7,
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.15s",
                  fontFamily: "var(--font-dm), sans-serif",
                  background: category === c ? "#00d4a8" : "transparent",
                  color: category === c ? "#000" : "var(--text-dim)",
                  border: `1px solid ${category === c ? "#00d4a8" : "var(--border-mid)"}`,
                }}
              >
                {c}
              </button>
            ))}
          </div>
          <div style={{ marginLeft: "auto", position: "relative" }}>
            <span
              style={{
                position: "absolute",
                left: 11,
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--text-muted)",
                fontSize: 14,
                pointerEvents: "none",
              }}
            >
              🔍
            </span>
            <input
              className="input-dark"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ paddingLeft: 34, width: 220 }}
            />
          </div>
          <div
            style={{ fontSize: 13, color: "var(--text-muted)", marginLeft: 8 }}
          >
            {filtered.length} item{filtered.length === 1 ? "" : "s"}
          </div>
        </div>
      </div>

      <div
        style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px 80px" }}
      >
        {filtered.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "100px 20px",
              color: "var(--text-muted)",
            }}
          >
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 8 }}>
              No products found
            </div>
            <div style={{ fontSize: 14 }}>
              Try a different category or search term
            </div>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: 22,
            }}
          >
            {filtered.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onClick={() => setSelected(p)}
              />
            ))}
          </div>
        )}
      </div>

      {cartOpen && <CartSidebar onClose={() => setCartOpen(false)} />}
      {selected && (
        <ProductModal product={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
