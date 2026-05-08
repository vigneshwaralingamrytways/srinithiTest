import React, { useState } from "react";
import { useAuth } from "../Context/AuthContext";
import styles from "./LoginPage.module.css";
import { Lock, LockIcon, Octagon } from "lucide-react";
import { MdEmail } from "react-icons/md";
import { BiLock } from "react-icons/bi";
import { FaEye } from "react-icons/fa";

const DEMO_CREDENTIALS = [
  { email: "alex@nexacorp.io", password: "alex123", role: "Admin" },
  { email: "marcus@nexacorp.io", password: "marcus123", role: "Manager" },
  { email: "priya@nexacorp.io", password: "priya123", role: "Analyst" },
];

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
    } catch {
      setError("Invalid email or password. Try the demo credentials below.");
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (cred) => {
    setEmail(cred.email);
    setPassword(cred.password);
    setError("");
  };

  return (
    <div className={styles.root}>
      <div className={styles.leftPanel}>
        <div className={styles.leftInner}>
          <div className={styles.brand}>
            <span className={styles.brandIcon}><Octagon /></span>
            <span className={styles.brandName}>SRINIDHI</span>
          </div>
          <h1 className={styles.headline}>
            Decision<br />
            <span className={styles.accentText}>Intelligence</span><br />
            Platform
          </h1>
          <p className={styles.subline}>
            Record. Track. Approve. Every critical business decision  documented, governed, and auditable.
          </p>
          <div className={styles.statRow}>
            <div className={styles.stat}><span className={styles.statNum}>2,400+</span><span className={styles.statLabel}>Decisions Recorded</span></div>
            <div className={styles.statDivider} />
            <div className={styles.stat}><span className={styles.statNum}>98%</span><span className={styles.statLabel}>Audit Compliance</span></div>
            <div className={styles.statDivider} />
            <div className={styles.stat}><span className={styles.statNum}>47</span><span className={styles.statLabel}>Active Projects</span></div>
          </div>
        </div>
        <div className={styles.gridOverlay} />
      </div>

      <div className={styles.rightPanel}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Sign In</h2>
            <p className={styles.cardSubtitle}>Access your decision workspace</p>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.field}>
              <label className={styles.label}>Email Address</label>
              <div className={styles.inputWrap}>
                <span className={styles.inputIcon}><MdEmail /></span>
                <input
                  className={styles.input}
                  type="email"
                  placeholder="you@company.io"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Password</label>
              <div className={styles.inputWrap}>
                <span className={styles.inputIcon}><Lock /></span>
                <input
                  className={styles.input}
                  type={showPass ? "text" : "password"}
                  placeholder="************"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button type="button" className={styles.eyeBtn} onClick={() => setShowPass(!showPass)}>
                  {showPass ? "??" : <FaEye />}
                </button>
              </div>
            </div>

            {error && <div className={styles.errorBox}>{error}</div>}

            <button className={styles.submitBtn} type="submit" disabled={loading}>
              {loading ? <span className={styles.spinner} /> : "Sign In ->"}
            </button>
          </form>

          <div className={styles.demoSection}>
            <p className={styles.demoLabel}>Quick demo access</p>
            <div className={styles.demoGrid}>
              {DEMO_CREDENTIALS.map((c) => (
                <button key={c.email} className={styles.demoChip} onClick={() => fillDemo(c)}>
                  <span className={styles.demoRole}>{c.role}</span>
                  <span className={styles.demoEmail}>{c.email}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
