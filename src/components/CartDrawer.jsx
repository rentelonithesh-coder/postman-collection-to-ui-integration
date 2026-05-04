import { X, Trash2, ShoppingBag, ArrowRight } from "lucide-react";

export default function CartDrawer({ cart, open, onClose, onRemove, onCheckout }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div onClick={onClose} style={styles.backdrop} />
      )}

      {/* Drawer */}
      <div style={{ ...styles.drawer, transform: open ? "translateX(0)" : "translateX(100%)" }}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.headerLeft}>
            <ShoppingBag size={20} color="var(--accent)" />
            <div>
              <div style={styles.title}>Your Cart</div>
              <div style={styles.sub}>{cart.length} item{cart.length !== 1 ? "s" : ""}</div>
            </div>
          </div>
          <button onClick={onClose} style={styles.closeBtn}>
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div style={styles.items}>
          {cart.length === 0 ? (
            <div style={styles.empty}>
              <span style={styles.emptyIcon}>🛒</span>
              <div style={styles.emptyTitle}>Cart is empty</div>
              <div style={styles.emptySub}>Add vehicles or accessories to get started</div>
            </div>
          ) : (
            cart.map((item, i) => (
              <div key={item.cartId} style={{ ...styles.item, animationDelay: `${i * 0.05}s` }} className="animate-fade">
                <div style={styles.itemIcon}>{item.icon}</div>
                <div style={styles.itemInfo}>
                  <div style={styles.itemName}>{item.name}</div>
                  <div style={styles.itemCat}>{item.category}</div>
                  <div style={styles.itemPrice}>₹{item.price.toLocaleString()}/day</div>
                </div>
                <button onClick={() => onRemove(item.cartId)} style={styles.removeBtn}>
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={styles.footer}>
            <div style={styles.summary}>
              <div style={styles.summaryRow}>
                <span style={styles.summaryLabel}>Subtotal ({cart.length} items)</span>
                <span style={styles.summaryValue}>₹{total.toLocaleString()}</span>
              </div>
              <div style={styles.summaryRow}>
                <span style={styles.summaryLabel}>Service fee</span>
                <span style={styles.summaryValue}>Free</span>
              </div>
              <div style={styles.divider} />
              <div style={{ ...styles.summaryRow, ...styles.totalRow }}>
                <span>Total</span>
                <span style={styles.totalPrice}>₹{total.toLocaleString()}</span>
              </div>
            </div>
            <button onClick={onCheckout} style={styles.checkoutBtn}>
              Proceed to Checkout
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </>
  );
}

const styles = {
  backdrop: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.6)",
    zIndex: 149,
    backdropFilter: "blur(4px)",
  },
  drawer: {
    position: "fixed",
    top: 0,
    right: 0,
    height: "100dvh",
    width: "min(420px, 100vw)",
    background: "var(--bg2)",
    borderLeft: "1px solid var(--border2)",
    zIndex: 150,
    display: "flex",
    flexDirection: "column",
    transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1)",
    boxShadow: "-8px 0 40px rgba(0,0,0,0.5)",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "20px 22px",
    borderBottom: "1px solid var(--border)",
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  title: {
    fontFamily: "Syne, sans-serif",
    fontWeight: 700,
    fontSize: 18,
    color: "var(--text)",
  },
  sub: {
    fontSize: 12,
    color: "var(--text3)",
    marginTop: 2,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    background: "var(--surface)",
    border: "1px solid var(--border)",
    color: "var(--text2)",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  items: {
    flex: 1,
    overflowY: "auto",
    padding: "16px 22px",
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  empty: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    padding: "60px 0",
  },
  emptyIcon: { fontSize: 48 },
  emptyTitle: { fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 18, color: "var(--text2)" },
  emptySub: { fontSize: 13, color: "var(--text3)", textAlign: "center" },
  item: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "14px",
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: 12,
  },
  itemIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    background: "var(--bg3)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 22,
    flexShrink: 0,
  },
  itemInfo: { flex: 1, minWidth: 0 },
  itemName: {
    fontFamily: "Syne, sans-serif",
    fontWeight: 600,
    fontSize: 14,
    color: "var(--text)",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  itemCat: { fontSize: 11, color: "var(--text3)", marginTop: 2 },
  itemPrice: { fontSize: 13, fontWeight: 600, color: "var(--accent)", marginTop: 4 },
  removeBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    background: "rgba(239,68,68,0.1)",
    border: "1px solid rgba(239,68,68,0.2)",
    color: "var(--red)",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    transition: "all 0.15s",
  },
  footer: {
    padding: "16px 22px 22px",
    borderTop: "1px solid var(--border)",
  },
  summary: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    marginBottom: 16,
  },
  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 13,
    color: "var(--text2)",
  },
  summaryLabel: { color: "var(--text3)" },
  summaryValue: { color: "var(--text2)" },
  divider: { height: 1, background: "var(--border)" },
  totalRow: {
    fontFamily: "Syne, sans-serif",
    fontWeight: 700,
    fontSize: 16,
    color: "var(--text)",
  },
  totalPrice: {
    color: "var(--accent)",
    fontSize: 18,
  },
  checkoutBtn: {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, var(--accent), #ea580c)",
    color: "white",
    border: "none",
    borderRadius: 12,
    fontFamily: "Syne, sans-serif",
    fontWeight: 700,
    fontSize: 15,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    transition: "all 0.2s",
    boxShadow: "0 4px 16px var(--accent-glow)",
  },
};
