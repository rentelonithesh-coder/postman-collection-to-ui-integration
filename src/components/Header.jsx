import { useState } from "react";
import { ShoppingCart, Car, LogOut, User, ChevronDown } from "lucide-react";

export default function Header({ user, cartCount, onCartOpen, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header style={styles.header}>
      <div style={styles.inner}>
        {/* Logo */}
        <div style={styles.logo}>
          <div style={styles.logoIcon}><Car size={20} color="white" /></div>
          <span style={styles.logoText}>RideRental</span>
        </div>

        {/* Right side */}
        <div style={styles.right}>
          {/* Cart */}
          <button onClick={onCartOpen} style={styles.cartBtn}>
            <ShoppingCart size={20} />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
            <span style={styles.cartLabel}>Cart</span>
          </button>

          {/* User menu */}
          <div style={styles.userMenu}>
            <button onClick={() => setMenuOpen(!menuOpen)} style={styles.userBtn}>
              <div style={styles.avatar}>{user.avatar}</div>
              <span style={styles.userName}>{user.name.split(" ")[0]}</span>
              <ChevronDown size={14} color="var(--text3)" style={{ transition: "0.2s", transform: menuOpen ? "rotate(180deg)" : "none" }} />
            </button>

            {menuOpen && (
              <div style={styles.dropdown} className="animate-scale">
                <div style={styles.dropdownHeader}>
                  <div style={styles.dropdownAvatar}>{user.avatar}</div>
                  <div>
                    <div style={styles.dropdownName}>{user.name}</div>
                    <div style={styles.dropdownEmail}>{user.email}</div>
                  </div>
                </div>
                <div style={styles.dropdownDivider} />
                <button onClick={() => { setMenuOpen(false); onLogout(); }} style={styles.dropdownItem}>
                  <LogOut size={14} />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

const styles = {
  header: {
    position: "sticky",
    top: 0,
    zIndex: 100,
    background: "rgba(10,10,15,0.85)",
    backdropFilter: "blur(20px)",
    borderBottom: "1px solid var(--border)",
  },
  inner: {
    maxWidth: 1280,
    margin: "0 auto",
    padding: "0 20px",
    height: 64,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  logoIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    background: "linear-gradient(135deg, var(--accent), #ea580c)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 2px 10px var(--accent-glow)",
  },
  logoText: {
    fontFamily: "Syne, sans-serif",
    fontWeight: 800,
    fontSize: 18,
    color: "var(--text)",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  cartBtn: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    padding: "8px 14px",
    background: "var(--surface)",
    border: "1px solid var(--border2)",
    borderRadius: 10,
    color: "var(--text)",
    cursor: "pointer",
    fontSize: 14,
    transition: "all 0.2s",
    position: "relative",
  },
  cartLabel: {
    fontSize: 14,
    fontWeight: 500,
  },
  userMenu: {
    position: "relative",
  },
  userBtn: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "6px 12px",
    background: "var(--surface)",
    border: "1px solid var(--border2)",
    borderRadius: 10,
    color: "var(--text)",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: "50%",
    background: "linear-gradient(135deg, var(--accent), #ea580c)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 11,
    fontWeight: 700,
    color: "white",
    fontFamily: "Syne, sans-serif",
  },
  userName: {
    fontSize: 14,
    fontWeight: 500,
  },
  dropdown: {
    position: "absolute",
    top: "calc(100% + 8px)",
    right: 0,
    width: 220,
    background: "var(--surface2)",
    border: "1px solid var(--border2)",
    borderRadius: 12,
    boxShadow: "var(--shadow-lg)",
    overflow: "hidden",
    zIndex: 200,
  },
  dropdownHeader: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "14px 16px",
  },
  dropdownAvatar: {
    width: 36,
    height: 36,
    borderRadius: "50%",
    background: "linear-gradient(135deg, var(--accent), #ea580c)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 12,
    fontWeight: 700,
    color: "white",
    fontFamily: "Syne, sans-serif",
    flexShrink: 0,
  },
  dropdownName: {
    fontSize: 13,
    fontWeight: 600,
    color: "var(--text)",
  },
  dropdownEmail: {
    fontSize: 11,
    color: "var(--text3)",
    marginTop: 2,
  },
  dropdownDivider: {
    height: 1,
    background: "var(--border)",
  },
  dropdownItem: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    width: "100%",
    padding: "12px 16px",
    background: "none",
    border: "none",
    color: "var(--red)",
    fontSize: 13,
    cursor: "pointer",
    transition: "background 0.15s",
  },
};
