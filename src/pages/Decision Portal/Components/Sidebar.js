import React from "react";
import { useAuth } from "../Context/AuthContext";
import styles from "./Sidebar.module.css";
import { Octagon } from "lucide-react";
import {
  FaTachometerAlt,   
  FaTasks,           
  FaPlusCircle,     
  FaFileAlt,         
  FaCheckCircle,      
  FaSignOutAlt,
  FaEye,
  FaEdit
} from "react-icons/fa";


const NAV = [
  { id: "dashboard", icon: <FaTachometerAlt />, label: "Dashboard" },
  { id: "create", icon: <FaPlusCircle />, label: "Create Decision" },
  { id: "edit", icon: <FaEdit />, label: "Contribute Decisions" },
  { id: "tasks", icon: <FaTasks />, label: "Manage Decisions" },
  { id: "documents", icon: <FaEye />, label: "View Decisions" },
  { id: "approvals", icon: <FaCheckCircle />, label: "Approve Decisions" },
];

export default function Sidebar({ active, onNav }) {
  const { user, logout } = useAuth();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <span className={styles.brandIcon}><Octagon /></span>
        <span className={styles.brandName}>SRINIDHI</span>
      </div>

      <nav className={styles.nav}>
        {NAV.map((item) => (
          <button
            key={item.id}
            className={`${styles.navItem} ${active === item.id ? styles.active : ""}`}
            onClick={() => onNav(item.id)}
          >
            <span className={styles.navIcon}>{item.icon}</span>
            <span className={styles.navLabel}>{item.label}</span>
            {active === item.id && <span className={styles.activePill} />}
          </button>
        ))}
      </nav>

      <div className={styles.bottom}>
        <div className={styles.userCard}>
          <div className={styles.avatar} style={{ background: user?.color }}>
            {user?.avatar}
          </div>
          <div className={styles.userInfo}>
            <span className={styles.userName}>{user?.name?.split(" ")[0]}</span>
            <span className={styles.userRole}>{user?.role}</span>
          </div>
        </div>
        <button className={styles.logoutBtn} onClick={logout} title="Sign out"><FaSignOutAlt/></button>
      </div>
    </aside>
  );
}
