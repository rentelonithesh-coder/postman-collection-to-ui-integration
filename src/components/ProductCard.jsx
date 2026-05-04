import { ShoppingCart, CheckCircle, Tag } from "lucide-react";

export default function ProductCard({ product, inCart, onAdd, onRemove }) {
  const tagColors = {
    Popular: { bg: "rgba(59,130,246,0.15)", color: "#93c5fd" },
    Premium: { bg: "rgba(168,85,247,0.15)", color: "#c4b5fd" },
    Elite: { bg: "rgba(168,85,247,0.15)", color: "#c4b5fd" },
    Limited: { bg: "rgba(239,68,68,0.15)", color: "#fca5a5" },
    Eco: { bg: "rgba(34,197,94,0.15)", color: "#86efac" },
    Budget: { bg: "rgba(34,197,94,0.15)", color: "#86efac" },
    "Best Value": { bg: "rgba(34,197,94,0.15)", color: "#86efac" },
    Safety: { bg: "rgba(249,115,22,0.15)", color: "#fdba74" },
    "Must-have": { bg: "rgba(249,115,22,0.15)", color: "#fdba74" },
    Group: { bg: "rgba(14,165,233,0.15)", color: "#7dd3fc" },
    Fun: { bg: "rgba(244,63,94,0.15)", color: "#fda4af" },
    Security: { bg: "rgba(249,115,22,0.15)", color: "#fdba74" },
    Emergency: { bg: "rgba(239,68,68,0.15)", color: "#fca5a5" },
    Family: { bg: "rgba(14,165,233,0.15)", color: "#7dd3fc" },
  };

  const tc = product.tag ? (tagColors[product.tag] || { bg: "rgba(255,255,255,0.07)", color: "var(--text3)" }) : null;

  return (
    <div style={{
      ...styles.card,
      ...(inCart ? styles.cardActive : {}),
      ...(product.sold ? styles.cardSold : {}),
    }}>
      {/* Tag */}
      {product.tag && !product.sold && (
        <div style={{ ...styles.tag, background: tc.bg, color: tc.color }}>
          <Tag size={9} />
          {product.tag}
        </div>
      )}
      {product.sold && (
        <div style={styles.soldBadge}>SOLD</div>
      )}

      {/* Icon */}
      <div style={{ ...styles.iconWrap, ...(product.sold ? styles.iconSold : {}) }}>
        <span style={styles.icon}>{product.icon}</span>
      </div>

      {/* Info */}
      <div style={styles.catLabel}>{product.category}</div>
      <div style={styles.name}>{product.name}</div>
      <div style={styles.price}>
        <span style={styles.priceCurrency}>₹</span>
        {product.price.toLocaleString()}
        <span style={styles.priceUnit}>/day</span>
      </div>

      {/* Action */}
      {!product.sold ? (
        inCart ? (
          <button onClick={() => onRemove(product.id)} style={styles.removeBtn}>
            <CheckCircle size={14} />
            In Cart — Remove
          </button>
        ) : (
          <button onClick={() => onAdd(product)} style={styles.addBtn}>
            <ShoppingCart size={14} />
            Add to Cart
          </button>
        )
      ) : (
        <div style={styles.soldLabel}>
          <CheckCircle size={14} />
          Successfully Sold
        </div>
      )}
    </div>
  );
}

const styles = {
  card: {
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    padding: "20px 18px",
    display: "flex",
    flexDirection: "column",
    gap: 8,
    position: "relative",
    transition: "all 0.25s",
    cursor: "default",
    overflow: "hidden",
  },
  cardActive: {
    border: "1px solid rgba(249,115,22,0.4)",
    background: "rgba(249,115,22,0.04)",
    boxShadow: "0 0 0 1px rgba(249,115,22,0.15)",
  },
  cardSold: {
    opacity: 0.55,
    filter: "grayscale(0.4)",
  },
  tag: {
    position: "absolute",
    top: 12,
    right: 12,
    display: "flex",
    alignItems: "center",
    gap: 4,
    padding: "3px 8px",
    borderRadius: 99,
    fontSize: 10,
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  },
  soldBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    padding: "3px 8px",
    borderRadius: 99,
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: "0.08em",
    background: "rgba(239,68,68,0.15)",
    color: "#fca5a5",
    border: "1px solid rgba(239,68,68,0.25)",
  },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: 14,
    background: "var(--bg3)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  iconSold: { filter: "grayscale(1)" },
  icon: { fontSize: 26 },
  catLabel: {
    fontSize: 11,
    color: "var(--text3)",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    fontWeight: 500,
  },
  name: {
    fontSize: 15,
    fontWeight: 700,
    color: "var(--text)",
    fontFamily: "Syne, sans-serif",
    lineHeight: 1.3,
  },
  price: {
    fontSize: 20,
    fontWeight: 800,
    color: "var(--accent)",
    fontFamily: "Syne, sans-serif",
    marginTop: 2,
  },
  priceCurrency: { fontSize: 14, fontWeight: 600, verticalAlign: "middle" },
  priceUnit: { fontSize: 12, color: "var(--text3)", fontFamily: "DM Sans, sans-serif", fontWeight: 400 },
  addBtn: {
    marginTop: 6,
    width: "100%",
    padding: "10px",
    background: "var(--accent)",
    color: "white",
    border: "none",
    borderRadius: 10,
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    transition: "all 0.2s",
  },
  removeBtn: {
    marginTop: 6,
    width: "100%",
    padding: "10px",
    background: "rgba(249,115,22,0.12)",
    color: "var(--accent2)",
    border: "1px solid rgba(249,115,22,0.3)",
    borderRadius: 10,
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    transition: "all 0.2s",
  },
  soldLabel: {
    marginTop: 6,
    width: "100%",
    padding: "10px",
    background: "rgba(34,197,94,0.08)",
    color: "var(--green)",
    border: "1px solid rgba(34,197,94,0.2)",
    borderRadius: 10,
    fontSize: 13,
    fontWeight: 600,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
};
