import { useState } from "react";
import { Eye, EyeOff, Car, Zap } from "lucide-react";
import { USERS } from "../data/db";

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTimeout(() => {
      const user = USERS.find(u => u.email === email && u.password === password);
      if (user) {
        onLogin(user);
      } else {
        setError("Invalid email or password. Try a demo account below.");
        setLoading(false);
      }
    }, 700);
  };

  const quickLogin = (user) => {
    setSelected(user.id);
    setEmail(user.email);
    setPassword(user.password);
    setError("");
  };

  return (
    <div style={styles.page}>
      {/* Background orbs */}
      <div style={styles.orb1} />
      <div style={styles.orb2} />

      <div style={styles.card} className="animate-scale">
        {/* Logo */}
        <div style={styles.logo}>
          <div style={styles.logoIcon}>
            <Car size={26} color="white" />
          </div>
          <div>
            <div style={styles.logoTitle}>RideRental</div>
            <div style={styles.logoSub}>Your Journey Starts Here</div>
          </div>
        </div>

        <h2 style={styles.heading}>Welcome back</h2>
        <p style={styles.sub}>Sign in to explore & rent vehicles</p>

        <form onSubmit={handleLogin} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Email address</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              style={styles.input}
            />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <div style={styles.pwWrap}>
              <input
                type={showPw ? "text" : "password"}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter password"
                required
                style={{ ...styles.input, paddingRight: 44 }}
              />
              <button type="button" onClick={() => setShowPw(!showPw)} style={styles.eyeBtn}>
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <div style={styles.error}>{error}</div>
          )}

          <button type="submit" disabled={loading} style={styles.submitBtn}>
            {loading ? (
              <span style={styles.spinner} />
            ) : (
              <><Zap size={16} /> Sign In</>
            )}
          </button>
        </form>

        {/* Demo accounts */}
        <div style={styles.demoSection}>
          <div style={styles.demoLabel}>
            <span style={styles.demoDivider} />
            <span style={styles.demoText}>Quick Login — Demo Accounts</span>
            <span style={styles.demoDivider} />
          </div>
          <div style={styles.demoGrid}>
            {USERS.slice(0, 6).map(u => (
              <button
                key={u.id}
                onClick={() => quickLogin(u)}
                style={{
                  ...styles.demoBtn,
                  ...(selected === u.id ? styles.demoBtnActive : {})
                }}
              >
                <span style={styles.demoAvatar}>{u.avatar}</span>
                <span style={styles.demoName}>{u.name.split(" ")[0]}</span>
              </button>
            ))}
          </div>
          <p style={styles.demoHint}>Click a user above, then click Sign In</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "var(--bg)",
    padding: "20px",
    position: "relative",
    overflow: "hidden",
  },
  orb1: {
    position: "fixed",
    top: "-20%",
    left: "-10%",
    width: 600,
    height: 600,
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%)",
    pointerEvents: "none",
  },
  orb2: {
    position: "fixed",
    bottom: "-20%",
    right: "-10%",
    width: 500,
    height: 500,
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)",
    pointerEvents: "none",
  },
  card: {
    width: "100%",
    maxWidth: 440,
    background: "var(--surface)",
    border: "1px solid var(--border2)",
    borderRadius: 20,
    padding: "36px 32px",
    boxShadow: "var(--shadow-lg)",
    position: "relative",
    zIndex: 1,
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 28,
  },
  logoIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    background: "linear-gradient(135deg, var(--accent), #ea580c)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 16px var(--accent-glow)",
  },
  logoTitle: {
    fontFamily: "Syne, sans-serif",
    fontWeight: 800,
    fontSize: 20,
    color: "var(--text)",
  },
  logoSub: {
    fontSize: 12,
    color: "var(--text3)",
  },
  heading: {
    fontSize: 28,
    fontWeight: 800,
    color: "var(--text)",
    marginBottom: 6,
  },
  sub: {
    fontSize: 14,
    color: "var(--text2)",
    marginBottom: 28,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 18,
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: 500,
    color: "var(--text2)",
  },
  input: {
    width: "100%",
    padding: "11px 14px",
    background: "var(--bg3)",
    border: "1px solid var(--border2)",
    borderRadius: 10,
    color: "var(--text)",
    fontSize: 14,
    outline: "none",
    transition: "border-color 0.2s",
  },
  pwWrap: { position: "relative" },
  eyeBtn: {
    position: "absolute",
    right: 12,
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    border: "none",
    color: "var(--text3)",
    cursor: "pointer",
    padding: 4,
    display: "flex",
    alignItems: "center",
  },
  error: {
    background: "rgba(239,68,68,0.1)",
    border: "1px solid rgba(239,68,68,0.25)",
    color: "#fca5a5",
    padding: "10px 14px",
    borderRadius: 8,
    fontSize: 13,
  },
  submitBtn: {
    width: "100%",
    padding: "13px",
    background: "linear-gradient(135deg, var(--accent), #ea580c)",
    color: "white",
    border: "none",
    borderRadius: 10,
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
  spinner: {
    width: 18,
    height: 18,
    border: "2px solid rgba(255,255,255,0.3)",
    borderTopColor: "white",
    borderRadius: "50%",
    display: "inline-block",
    animation: "spin 0.7s linear infinite",
  },
  demoSection: {
    marginTop: 28,
  },
  demoLabel: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    marginBottom: 14,
  },
  demoDivider: {
    flex: 1,
    height: 1,
    background: "var(--border)",
  },
  demoText: {
    fontSize: 11,
    color: "var(--text3)",
    whiteSpace: "nowrap",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  },
  demoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 8,
  },
  demoBtn: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 6,
    padding: "10px 8px",
    background: "var(--bg3)",
    border: "1px solid var(--border)",
    borderRadius: 10,
    cursor: "pointer",
    transition: "all 0.2s",
  },
  demoBtnActive: {
    border: "1px solid var(--accent)",
    background: "rgba(249,115,22,0.1)",
  },
  demoAvatar: {
    width: 34,
    height: 34,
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
  demoName: {
    fontSize: 11,
    color: "var(--text2)",
    fontWeight: 500,
  },
  demoHint: {
    textAlign: "center",
    fontSize: 11,
    color: "var(--text3)",
    marginTop: 10,
  },
};
