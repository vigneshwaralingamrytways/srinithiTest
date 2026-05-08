import React, { useEffect, useRef, useState } from "react";
import { tasksAPI, usersAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import styles from "./TasksPage.module.css";
import { FaSearch, FaFilter } from "react-icons/fa";
import DecisionDetailPage from "./DecisionDetailPage";

const STATUS_COLOR = {
  Approved: "#10b981",
  "In Review": "#f59e0b",
  Pending: "#6366f1",
  Rejected: "#ef4444",
};
const PRIORITY_BG = {
  Critical: "#ef4444",
  High: "#f59e0b",
  Medium: "#6366f1",
  Low: "#10b981",
};
const FILTERS = ["All", "Pending", "In Review", "Approved"];

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export default function TasksPage({ onSelect, onNav }) {
  const { user } = useAuth();

  /* ---------- list state ---------- */
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  /* ---------- month/year filter state ---------- */
  const now = new Date();
  const [showMonthFilter, setShowMonthFilter] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth() + 1); // 1-12; default = current month
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());    // default = current year
  const [monthFilterActive, setMonthFilterActive] = useState(true);       // ON by default ? shows current month

  // Temp selections while dropdown is open (apply only on "Apply")
  const [tempMonth, setTempMonth] = useState(now.getMonth() + 1);
  const [tempYear, setTempYear] = useState(now.getFullYear());

  const filterDropdownRef = useRef(null);

  /* ---------- selected decision for detail view ---------- */
  const [selectedDecision, setSelectedDecision] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  /* ---------- initial load ---------- */
  useEffect(() => {
    Promise.all([tasksAPI.getAll(), usersAPI.getAll()]).then(([t, u]) => {
      setTasks(t);
      setUsers(u);
      setLoading(false);
    });
  }, []);

  /* ---------- close dropdown when clicking outside ---------- */
  useEffect(() => {
    if (!showMonthFilter) return;
    const handler = (e) => {
      if (filterDropdownRef.current && !filterDropdownRef.current.contains(e.target)) {
        setShowMonthFilter(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [showMonthFilter]);

  const getUser = (id) => users.find((u) => u.id === id);

  /* ---------- derive available years from tasks ---------- */
  const availableYears = [...new Set(tasks.map((t) => new Date(t.createdAt).getFullYear()))].sort((a, b) => b - a);

  /* ---------- open dropdown: seed temp values from current active ---------- */
  const handleOpenFilter = () => {
    setTempMonth(selectedMonth);
    setTempYear(selectedYear);
    setShowMonthFilter(true);
  };

  /* ---------- apply month/year filter ---------- */
  const handleApplyFilter = () => {
    setSelectedMonth(tempMonth);
    setSelectedYear(tempYear);
    setMonthFilterActive(true);
    setShowMonthFilter(false);
  };

  /* ---------- clear month/year filter ---------- */
  const handleClearFilter = () => {
    setMonthFilterActive(false);
    setShowMonthFilter(false);
  };

  /* ---------- click a card ? fetch full task ? show detail ---------- */
  const handleSelectTask = async (taskId) => {
    setDetailLoading(true);
    const task = await tasksAPI.getById(taskId);

    const allUsersMap = {};
    users.forEach((u) => { allUsersMap[u.id] = u; });
    const creator = allUsersMap[task.createdBy];

    const decision = {
      ...task,
      createdByName: creator?.name || "Unknown",
      assignedUsers: (task.assignedUsers || []).map(
        (uid) => allUsersMap[uid] || { id: uid, name: uid }
      ),
      approvers: (task.approvers || []).map(
        (uid) => allUsersMap[uid] || { id: uid, name: uid }
      ),
      descriptionHistory: task.descriptionHistory || [],
      documents: task.documents || [],
    };

    setSelectedDecision(decision);
    setDetailLoading(false);
  };

  /* ---------- nav handler passed into DecisionDetailPage ---------- */
  const handleDetailNav = (dest, data) => {
    if (dest === "tasks") {
      setSelectedDecision(null);
    } else {
      onNav(dest, data);
    }
  };

  /* ---------- filtered list ---------- */
  const filtered = tasks.filter((t) => {
    const matchStatus = filter === "All" || t.status === filter;
    const matchSearch =
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.activity.toLowerCase().includes(search.toLowerCase());
    const taskDate = new Date(t.createdAt);
    const matchMonthYear =
      !monthFilterActive ||
      (taskDate.getMonth() + 1 === selectedMonth &&
        taskDate.getFullYear() === selectedYear);
    return matchStatus && matchSearch && matchMonthYear;
  });

  /* ============================================================
     LOADING STATES
  ============================================================ */
  if (loading)
    return (
      <div className={styles.loader}>
        <span className={styles.spin} />
      </div>
    );

  if (detailLoading)
    return (
      <div className={styles.loader}>
        <span className={styles.spin} />
      </div>
    );

  /* ============================================================
     DETAIL VIEW
  ============================================================ */
  if (selectedDecision) {
    return (
      <DecisionDetailPage
        onNav={handleDetailNav}
        decision={selectedDecision}
      />
    );
  }

  /* ============================================================
     LIST VIEW  (Decision Registry)
  ============================================================ */
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.pageTitle}>Decision Registry</h1>
          <p className={styles.pageSubtitle}>
            {tasks.length} recorded decisions ·{" "}
            {tasks.filter((t) => t.status === "Approved").length} approved
          </p>
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}>
            <FaSearch />
          </span>
          <input
            className={styles.search}
            placeholder="Search decisions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className={styles.filterRow}>
          {/* -- Status filter tabs -- */}
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`${styles.filterBtn} ${
                filter === f ? styles.filterActive : ""
              }`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}

          {/* -- Month / Year filter icon -- */}
          <div style={{ position: "relative" }} ref={filterDropdownRef}>
            <button
              onClick={handleOpenFilter}
              title="Filter by Month & Year"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "6px 12px",
                borderRadius: "8px",
                border: monthFilterActive
                  ? "1.5px solid #6366f1"
                  : "1.5px solid transparent",
                background: monthFilterActive
                  ? "rgba(99,102,241,0.12)"
                  : "rgba(255,255,255,0.06)",
                color: monthFilterActive ? "#6366f1" : "inherit",
                cursor: "pointer",
                fontSize: "13px",
                fontWeight: 500,
                whiteSpace: "nowrap",
                transition: "all 0.15s",
              }}
            >
              <FaFilter style={{ fontSize: "11px" }} />
              {monthFilterActive
                ? `${MONTH_NAMES[selectedMonth - 1].slice(0, 3)} ${selectedYear}`
                : "Filter"}
            </button>

            {/* -- Dropdown -- */}
            {showMonthFilter && (
              <div
                style={{
                  position: "absolute",
                  top: "calc(100% + 8px)",
                  right: 0,
                  zIndex: 200,
                  background: "#ffffff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "14px",
                  padding: "18px",
                  minWidth: "248px",
                  boxShadow: "0 12px 40px rgba(0,0,0,0.14)",
                }}
              >
                <p
                  style={{
                    margin: "0 0 14px 0",
                    fontSize: "11px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "#9ca3af",
                  }}
                >
                  Filter by Period
                </p>

                {/* Year selector */}
                <div style={{ marginBottom: "12px" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: "12px",
                      fontWeight: 600,
                      marginBottom: "7px",
                      color: "#374151",
                    }}
                  >
                    Year
                  </label>
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                    {availableYears.map((y) => (
                      <button
                        key={y}
                        onClick={() => setTempYear(y)}
                        style={{
                          padding: "5px 14px",
                          borderRadius: "7px",
                          border: "1.5px solid",
                          borderColor: tempYear === y ? "#6366f1" : "#e5e7eb",
                          background: tempYear === y ? "#6366f1" : "#f9fafb",
                          color: tempYear === y ? "#ffffff" : "#374151",
                          cursor: "pointer",
                          fontSize: "13px",
                          fontWeight: tempYear === y ? 700 : 500,
                          transition: "all 0.12s",
                        }}
                      >
                        {y}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Month selector */}
                <div style={{ marginBottom: "16px" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: "12px",
                      fontWeight: 600,
                      marginBottom: "7px",
                      color: "#374151",
                    }}
                  >
                    Month
                  </label>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(4, 1fr)",
                      gap: "5px",
                    }}
                  >
                    {MONTH_NAMES.map((m, i) => {
                      const mn = i + 1;
                      return (
                        <button
                          key={mn}
                          onClick={() => setTempMonth(mn)}
                          style={{
                            padding: "6px 0",
                            borderRadius: "7px",
                            border: "1.5px solid",
                            borderColor: tempMonth === mn ? "#6366f1" : "#e5e7eb",
                            background: tempMonth === mn ? "#6366f1" : "#f9fafb",
                            color: tempMonth === mn ? "#ffffff" : "#374151",
                            cursor: "pointer",
                            fontSize: "12px",
                            fontWeight: tempMonth === mn ? 700 : 500,
                            transition: "all 0.12s",
                          }}
                        >
                          {m.slice(0, 3)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Divider */}
                <div style={{ height: "1px", background: "#f3f4f6", marginBottom: "14px" }} />

                {/* Actions */}
                <div style={{ display: "flex", gap: "8px" }}>
                  <button
                    onClick={handleApplyFilter}
                    style={{
                      flex: 1,
                      padding: "8px 0",
                      borderRadius: "8px",
                      border: "none",
                      background: "#6366f1",
                      color: "#fff",
                      cursor: "pointer",
                      fontSize: "13px",
                      fontWeight: 700,
                      boxShadow: "0 2px 8px rgba(99,102,241,0.35)",
                    }}
                  >
                    Apply
                  </button>
                  <button
                    onClick={handleClearFilter}
                    style={{
                      flex: 1,
                      padding: "8px 0",
                      borderRadius: "8px",
                      border: "1.5px solid #e5e7eb",
                      background: "#f9fafb",
                      color: "#6b7280",
                      cursor: "pointer",
                      fontSize: "13px",
                      fontWeight: 600,
                    }}
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Active filter indicator */}
      {monthFilterActive && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            marginBottom: "4px",
            fontSize: "13px",
            opacity: 0.65,
          }}
        >
          <FaFilter style={{ fontSize: "10px" }} />
          Showing decisions from{" "}
          <strong>
            {MONTH_NAMES[selectedMonth - 1]} {selectedYear}
          </strong>
          &nbsp;·&nbsp;
          <span
            onClick={handleClearFilter}
            style={{
              color: "#6366f1",
              cursor: "pointer",
              textDecoration: "underline",
              fontWeight: 500,
            }}
          >
            Show all
          </span>
        </div>
      )}

      <div className={styles.taskGrid}>
        {filtered.length === 0 && (
          <div className={styles.empty}>
            No decisions found
            {monthFilterActive
              ? ` for ${MONTH_NAMES[selectedMonth - 1]} ${selectedYear}.`
              : " matching your filter."}
          </div>
        )}
        {filtered.map((task) => {
          const creator = getUser(task.createdBy);
          const assignedUsers = task.assignedUsers
            ?.map((id) => getUser(id))
            .filter(Boolean);
          return (
            <div
              key={task.id}
              className={styles.taskCard}
              onClick={() => handleSelectTask(task.id)}
            >
              <div className={styles.cardTop}>
                <div className={styles.cardBadges}>
                  <span className={styles.activityTag}>{task.activity}</span>
                  <span
                    className={styles.priorityDot}
                    style={{ background: PRIORITY_BG[task.priority] }}
                    title={task.priority}
                  />
                </div>
                <span
                  className={styles.statusPill}
                  style={{
                    background: `${STATUS_COLOR[task.status]}18`,
                    color: STATUS_COLOR[task.status],
                  }}
                >
                  {task.status}
                </span>
              </div>

              <h3 className={styles.cardTitle}>{task.title}</h3>
              <p className={styles.cardDesc}>{task.description}</p>

              <div className={styles.cardTags}>
                {task.tags?.map((t) => (
                  <span key={t} className={styles.cardTag}>
                    {t}
                  </span>
                ))}
              </div>

              <div className={styles.cardFooter}>
                <div className={styles.cardAvatars}>
                  {assignedUsers?.slice(0, 3).map((u) => (
                    <div
                      key={u.id}
                      className={styles.mini}
                      style={{ background: u.color }}
                      title={u.name}
                    >
                      {u.avatar}
                    </div>
                  ))}
                  {(assignedUsers?.length ?? 0) > 3 && (
                    <div className={styles.miniMore}>
                      +{assignedUsers.length - 3}
                    </div>
                  )}
                </div>
                <div className={styles.cardMeta}>
                  <span>
                    {new Date(task.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </div>
              </div>

              <div className={styles.cardArrow}></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
