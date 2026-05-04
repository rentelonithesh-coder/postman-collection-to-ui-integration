import { useState, useMemo } from "react";
import { Search, Filter, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "./ProductCard";
import { CATEGORIES } from "../data/db";

export default function ShopPage({ products, cart, onAdd, onRemove }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [showSold, setShowSold] = useState(true);

  const filtered = useMemo(() => {
    let list = [...products];

    if (!showSold) list = list.filter(p => !p.sold);
    if (category !== "All") list = list.filter(p => p.category === category);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sortBy === "name") list.sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [products, search, category, sortBy, showSold]);

  const cartIds = new Set(cart.map(c => c.id));

  return (
    <div style={styles.page}>
      {/* Hero banner */}
      <div style={styles.hero}>
        <div style={styles.heroContent}>
          <div style={styles.heroPill}>🚀 20+ Vehicles & Accessories</div>
          <h1 style={styles.heroTitle}>Find Your Perfect<br /><span style={styles.heroAccent}>Rental Today</span></h1>
          <p style={styles.heroSub}>Premium vehicles, accessories and more — all in one place</p>
        </div>
        <div style={styles.heroOrb} />
      </div>

      {/* Toolbar */}
      <div style={styles.toolbar}>
        <div style={styles.searchWrap}>
          <Search size={16} color="var(--text3)" style={{ flexShrink: 0 }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search vehicles, accessories..."
            style={styles.searchInput}
          />
          {search && (
            <button onClick={() => setSearch("")} style={styles.clearBtn}><X size={14} /></button>
          )}
        </div>

        <div style={styles.toolbarRight}>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            style={styles.select}
          >
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name">Name A–Z</option>
          </select>

          <button
            onClick={() => setShowSold(!showSold)}
            style={{ ...styles.toggleBtn, ...(showSold ? styles.toggleBtnOff : styles.toggleBtnOn) }}
          >
            {showSold ? "Hide Sold" : "Show Sold"}
          </button>
        </div>
      </div>

      {/* Category tabs */}
      <div style={styles.tabs}>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            style={{ ...styles.tab, ...(category === cat ? styles.tabActive : {}) }}
          >
            {cat}
            {cat !== "All" && (
              <span style={{ ...styles.tabCount, ...(category === cat ? styles.tabCountActive : {}) }}>
                {products.filter(p => p.category === cat).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Results count */}
      <div style={styles.resultMeta}>
        <span style={styles.resultCount}>{filtered.length} result{filtered.length !== 1 ? "s" : ""}</span>
        {(search || category !== "All") && (
          <button onClick={() => { setSearch(""); setCategory("All"); }} style={styles.clearFilters}>
            <X size={12} /> Clear filters
          </button>
        )}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div style={styles.noResults}>
          <span style={{ fontSize: 48 }}>🔍</span>
          <div style={styles.noResultsTitle}>No results found</div>
          <div style={styles.noResultsSub}>Try a different search or category</div>
        </div>
      ) : (
        <div style={styles.grid}>
          {filtered.map((p, i) => (
            <div key={p.id} style={{ animationDelay: `${Math.min(i * 0.04, 0.4)}s` }} className="animate-fade">
              <ProductCard
                product={p}
                inCart={cartIds.has(p.id)}
                onAdd={onAdd}
                onRemove={onRemove}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    maxWidth: 1280,
    margin: "0 auto",
    padding: "0 20px 60px",
  },
  hero: {
    position: "relative",
    padding: "48px 0 40px",
    overflow: "hidden",
  },
  heroContent: { position: "relative", zIndex: 1 },
  heroOrb: {
    position: "absolute",
    top: -60,
    right: -100,
    width: 500,
    height: 400,
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(249,115,22,0.08) 0%, transparent 70%)",
    pointerEvents: "none",
  },
  heroPill: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: "5px 14px",
    background: "rgba(249,115,22,0.1)",
    border: "1px solid rgba(249,115,22,0.2)",
    borderRadius: 99,
    color: "var(--accent2)",
    fontSize: 13,
    fontWeight: 500,
    marginBottom: 16,
  },
  heroTitle: {
    fontFamily: "Syne, sans-serif",
    fontWeight: 800,
    fontSize: "clamp(28px, 5vw, 48px)",
    color: "var(--text)",
    lineHeight: 1.15,
    marginBottom: 12,
  },
  heroAccent: {
    background: "linear-gradient(135deg, var(--accent), #f59e0b)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  heroSub: {
    fontSize: 15,
    color: "var(--text2)",
    maxWidth: 480,
  },
  toolbar: {
    display: "flex",
    gap: 12,
    marginBottom: 20,
    flexWrap: "wrap",
  },
  searchWrap: {
    flex: 1,
    minWidth: 200,
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "10px 14px",
    background: "var(--surface)",
    border: "1px solid var(--border2)",
    borderRadius: 10,
  },
  searchInput: {
    flex: 1,
    background: "none",
    border: "none",
    color: "var(--text)",
    fontSize: 14,
    outline: "none",
  },
  clearBtn: {
    background: "none",
    border: "none",
    color: "var(--text3)",
    cursor: "pointer",
    padding: 2,
    display: "flex",
    alignItems: "center",
  },
  toolbarRight: {
    display: "flex",
    gap: 10,
    alignItems: "center",
    flexWrap: "wrap",
  },
  select: {
    padding: "10px 14px",
    background: "var(--surface)",
    border: "1px solid var(--border2)",
    borderRadius: 10,
    color: "var(--text)",
    fontSize: 13,
    outline: "none",
    cursor: "pointer",
  },
  toggleBtn: {
    padding: "10px 16px",
    borderRadius: 10,
    border: "1px solid var(--border2)",
    fontSize: 13,
    fontWeight: 500,
    cursor: "pointer",
    transition: "all 0.2s",
  },
  toggleBtnOff: {
    background: "var(--surface)",
    color: "var(--text2)",
  },
  toggleBtnOn: {
    background: "rgba(249,115,22,0.1)",
    color: "var(--accent2)",
    border: "1px solid rgba(249,115,22,0.3)",
  },
  tabs: {
    display: "flex",
    gap: 8,
    marginBottom: 20,
    overflowX: "auto",
    paddingBottom: 4,
  },
  tab: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    padding: "8px 16px",
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: 99,
    color: "var(--text2)",
    fontSize: 13,
    fontWeight: 500,
    cursor: "pointer",
    whiteSpace: "nowrap",
    transition: "all 0.2s",
    flexShrink: 0,
  },
  tabActive: {
    background: "var(--accent)",
    color: "white",
    border: "1px solid var(--accent)",
  },
  tabCount: {
    background: "var(--bg3)",
    color: "var(--text3)",
    padding: "1px 6px",
    borderRadius: 99,
    fontSize: 10,
    fontWeight: 700,
  },
  tabCountActive: {
    background: "rgba(255,255,255,0.2)",
    color: "white",
  },
  resultMeta: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  resultCount: { fontSize: 13, color: "var(--text3)" },
  clearFilters: {
    display: "flex",
    alignItems: "center",
    gap: 4,
    background: "none",
    border: "none",
    color: "var(--accent2)",
    fontSize: 12,
    cursor: "pointer",
    padding: 0,
  },
  noResults: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 12,
    padding: "80px 0",
  },
  noResultsTitle: {
    fontFamily: "Syne, sans-serif",
    fontWeight: 700,
    fontSize: 20,
    color: "var(--text2)",
  },
  noResultsSub: { fontSize: 14, color: "var(--text3)" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: 16,
  },
};
