import { useState } from "react";
import { X, CheckCircle2, XCircle, ShoppingBag, Sparkles } from "lucide-react";

export default function CheckoutModal({ cart, user, open, onClose, onConfirm }) {
  const [step, setStep] = useState("review"); // review | success | declined
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  if (!open) return null;

  const handleYes = () => {
    onConfirm();
    setStep("success");
  };

  const handleNo = () => {
    setStep("declined");
  };

  const handleClose = () => {
    setStep("review");
    onClose();
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal} className="animate-scale">
        <button onClick={handleClose} style={styles.closeBtn}><X size={16} /></button>

        {step === "review" && (
          <>
            <div style={styles.iconWrap}>
              <ShoppingBag size={28} color="var(--accent)" />
            </div>
            <h2 style={styles.title}>Confirm Your Order</h2>
            <p style={styles.sub}>You're about to rent the following items for <strong style={{ color: "var(--accent)" }}>{user.name}</strong></p>

            <div style={styles.itemList}>
              {cart.map(item => (
                <div key={item.cartId} style={styles.item}>
                  <span style={styles.itemIcon}>{item.icon}</span>
                  <span style={styles.itemName}>{item.name}</span>
                  <span style={styles.itemPrice}>₹{item.price.toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div style={styles.totalRow}>
              <span style={styles.totalLabel}>Total Amount</span>
              <span style={styles.totalVal}>₹{total.toLocaleString()}</span>
            </div>

            <p style={styles.confirmQ}>Do you want to proceed with this rental?</p>

            <div style={styles.actions}>
              <button onClick={handleNo} style={styles.noBtn}>
                <XCircle size={16} />
                No, Cancel
              </button>
              <button onClick={handleYes} style={styles.yesBtn}>
                <CheckCircle2 size={16} />
                Yes, Confirm!
              </button>
            </div>
          </>
        )}

        {step === "success" && (
          <div style={styles.resultWrap} className="animate-scale">
            <div style={styles.successIcon}>
              <CheckCircle2 size={42} color="var(--green)" />
            </div>
            <h2 style={styles.resultTitle}>🎉 Order Confirmed!</h2>
            <p style={styles.resultSub}>
              Your rental has been successfully booked!<br />
              <strong style={{ color: "var(--text)" }}>{cart.length} item{cart.length !== 1 ? "s" : ""}</strong> sold to <strong style={{ color: "var(--accent)" }}>{user.name}</strong>
            </p>
            <div style={styles.receiptBox}>
              <div style={styles.receiptRow}>
                <span>Total Paid</span>
                <span style={{ color: "var(--green)", fontWeight: 700 }}>₹{total.toLocaleString()}</span>
              </div>
              <div style={styles.receiptRow}>
                <span>Status</span>
                <span style={{ color: "var(--green)" }}>✓ Confirmed</span>
              </div>
            </div>
            <button onClick={handleClose} style={styles.doneBtn}>
              <Sparkles size={15} />
              Okay, Great!
            </button>
          </div>
        )}

        {step === "declined" && (
          <div style={styles.resultWrap} className="animate-scale">
            <div style={styles.declineIcon}>
              <XCircle size={42} color="var(--text3)" />
            </div>
            <h2 style={styles.resultTitle}>Order Cancelled</h2>
            <p style={styles.resultSub}>
              No worries! Your cart items are still saved.<br />
              You can continue browsing and checkout anytime.
            </p>
            <button onClick={handleClose} style={styles.okayBtn}>
              Okay, Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.75)",
    backdropFilter: "blur(8px)",
    zIndex: 300,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  },
  modal: {
    width: "100%",
    maxWidth: 460,
    background: "var(--surface2)",
    border: "1px solid var(--border2)",
    borderRadius: 20,
    padding: "32px 28px",
    position: "relative",
    boxShadow: "var(--shadow-lg)",
  },
  closeBtn: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 8,
    background: "var(--bg3)",
    border: "1px solid var(--border)",
    color: "var(--text2)",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  iconWrap: {
    width: 60,
    height: 60,
    borderRadius: 16,
    background: "rgba(249,115,22,0.1)",
    border: "1px solid rgba(249,115,22,0.2)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  title: {
    fontSize: 22,
    fontWeight: 800,
    color: "var(--text)",
    marginBottom: 6,
  },
  sub: {
    fontSize: 14,
    color: "var(--text2)",
    marginBottom: 20,
    lineHeight: 1.6,
  },
  itemList: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
    marginBottom: 16,
    maxHeight: 220,
    overflowY: "auto",
  },
  item: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "10px 12px",
    background: "var(--bg3)",
    borderRadius: 10,
  },
  itemIcon: { fontSize: 18 },
  itemName: { flex: 1, fontSize: 13, fontWeight: 500, color: "var(--text)" },
  itemPrice: { fontSize: 13, fontWeight: 600, color: "var(--accent)" },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 0",
    borderTop: "1px solid var(--border)",
    borderBottom: "1px solid var(--border)",
    marginBottom: 16,
  },
  totalLabel: { fontSize: 13, color: "var(--text2)", fontWeight: 500 },
  totalVal: { fontFamily: "Syne, sans-serif", fontSize: 20, fontWeight: 800, color: "var(--accent)" },
  confirmQ: {
    fontSize: 15,
    fontWeight: 600,
    color: "var(--text)",
    textAlign: "center",
    marginBottom: 18,
  },
  actions: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 10,
  },
  noBtn: {
    padding: "13px",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid var(--border2)",
    color: "var(--text2)",
    borderRadius: 12,
    fontFamily: "Syne, sans-serif",
    fontWeight: 600,
    fontSize: 14,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    transition: "all 0.2s",
  },
  yesBtn: {
    padding: "13px",
    background: "linear-gradient(135deg, var(--green), #16a34a)",
    border: "none",
    color: "white",
    borderRadius: 12,
    fontFamily: "Syne, sans-serif",
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    transition: "all 0.2s",
    boxShadow: "0 4px 16px rgba(34,197,94,0.25)",
  },
  resultWrap: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    gap: 12,
  },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 20,
    background: "rgba(34,197,94,0.1)",
    border: "1px solid rgba(34,197,94,0.2)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  declineIcon: {
    width: 80,
    height: 80,
    borderRadius: 20,
    background: "rgba(100,116,139,0.1)",
    border: "1px solid var(--border)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  resultTitle: {
    fontSize: 22,
    fontWeight: 800,
    color: "var(--text)",
  },
  resultSub: {
    fontSize: 14,
    color: "var(--text2)",
    lineHeight: 1.7,
  },
  receiptBox: {
    width: "100%",
    background: "var(--bg3)",
    border: "1px solid var(--border)",
    borderRadius: 12,
    padding: "14px 16px",
    display: "flex",
    flexDirection: "column",
    gap: 8,
    marginTop: 4,
  },
  receiptRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 13,
    color: "var(--text2)",
  },
  doneBtn: {
    marginTop: 4,
    padding: "13px 28px",
    background: "linear-gradient(135deg, var(--green), #16a34a)",
    color: "white",
    border: "none",
    borderRadius: 12,
    fontFamily: "Syne, sans-serif",
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 6,
  },
  okayBtn: {
    marginTop: 4,
    padding: "13px 28px",
    background: "var(--surface)",
    color: "var(--text2)",
    border: "1px solid var(--border2)",
    borderRadius: 12,
    fontFamily: "Syne, sans-serif",
    fontWeight: 600,
    fontSize: 14,
    cursor: "pointer",
  },
};
