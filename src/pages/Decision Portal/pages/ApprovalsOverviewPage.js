import React, { useEffect, useRef, useState } from "react";
import { tasksAPI, usersAPI, approvalsAPI } from "../services/api";
import { useAuth } from "../Context/AuthContext";
import styles from "./ApprovalsOverviewPage.module.css";
import { MdApproval } from "react-icons/md";
import { FaCheckCircle, FaPen, FaFilter } from "react-icons/fa";
import { GrStatusCriticalSmall } from "react-icons/gr";

const STATUS_COLOR = {
  Approved: "#10b981",
  "In Review": "#f59e0b",
  Pending: "#6366f1",
  Rejected: "#ef4444",
};

const MONTH_NAMES = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

export default function ApprovalsOverviewPage({ onSelect }) {
  const { user } = useAuth();
  const [tasks, setTasks]           = useState([]);
  const [users, setUsers]           = useState([]);
  const [allApprovals, setAllApprovals] = useState({});
  const [loading, setLoading]       = useState(true);

  /* ---------- month/year filter state ---------- */
  const now = new Date();
  const [showMonthFilter, setShowMonthFilter] = useState(false);
  const [selectedMonth, setSelectedMonth]     = useState(now.getMonth() + 1);
  const [selectedYear,  setSelectedYear]      = useState(now.getFullYear());
  const [monthFilterActive, setMonthFilterActive] = useState(true);
  const [tempMonth, setTempMonth] = useState(now.getMonth() + 1);
  const [tempYear,  setTempYear]  = useState(now.getFullYear());
  const filterDropdownRef = useRef(null);

  useEffect(() => {
    tasksAPI.getAll().then(async (t) => {
      const u = await usersAPI.getAll();
      const approvalMap = {};
      await Promise.all(
        t.map(async (task) => {
          const a = await approvalsAPI.getByTask(task.id);
          approvalMap[task.id] = a;
        })
      );
      setTasks(t);
      setUsers(u);
      setAllApprovals(approvalMap);
      setLoading(false);
    });
  }, []);

  /* ---------- close dropdown on outside click ---------- */
  useEffect(() => {
    if (!showMonthFilter) return;
    const handler = (e) => {
      if (filterDropdownRef.current && !filterDropdownRef.current.contains(e.target))
        setShowMonthFilter(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [showMonthFilter]);

  const getUser = (id) => users.find((u) => u.id === id);

  /* ---------- derive available years from tasks ---------- */
  const availableYears = [
    ...new Set(tasks.map((t) => new Date(t.createdAt).getFullYear())),
  ].sort((a, b) => b - a);

  /* ---------- filter dropdown handlers ---------- */
  const handleOpenFilter = () => {
    setTempMonth(selectedMonth);
    setTempYear(selectedYear);
    setShowMonthFilter(true);
  };
  const handleApplyFilter = () => {
    setSelectedMonth(tempMonth);
    setSelectedYear(tempYear);
    setMonthFilterActive(true);
    setShowMonthFilter(false);
  };
  const handleClearFilter = () => {
    setMonthFilterActive(false);
    setShowMonthFilter(false);
  };

  /* ---------- filter tasks by month/year ---------- */
  const filteredTasks = tasks.filter((t) => {
    if (!monthFilterActive) return true;
    const d = new Date(t.createdAt);
    return (
      d.getMonth() + 1 === selectedMonth &&
      d.getFullYear() === selectedYear
    );
  });

  const myApprovalTasks = filteredTasks.filter((t) =>
    t.approvers?.includes(user?.id)
  );
  const pendingForMe = myApprovalTasks.filter(
    (t) => !(allApprovals[t.id] || []).some((a) => a.userId === user?.id)
  );
  const completedByMe = myApprovalTasks.filter(
    (t) => (allApprovals[t.id] || []).some((a) => a.userId === user?.id)
  );

  if (loading)
    return (
      <div className={styles.loader}>
        <span className={styles.spin} />
      </div>
    );

  return (
    <div className={styles.page}>
      {/* -- Page header -- */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.pageTitle}>Approvals</h1>
          <p className={styles.pageSubtitle}>
            Manage your decision approvals and track overall progress
          </p>
        </div>

        {/* -- Month / Year filter icon (top-right of header) -- */}
        <div style={{ position: "relative", alignSelf: "center" }} ref={filterDropdownRef}>
          <button
            onClick={handleOpenFilter}
            title="Filter by Month & Year"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "7px 14px",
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

              {/* Year */}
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

              {/* Month */}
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

              <div style={{ height: "1px", background: "#f3f4f6", marginBottom: "14px" }} />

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

      {/* Active filter indicator */}
      {monthFilterActive && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            marginBottom: "8px",
            fontSize: "13px",
            opacity: 0.65,
          }}
        >
          <FaFilter style={{ fontSize: "10px" }} />
          Showing approvals from{" "}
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

      {/* -- Summary cards -- */}
      {/* <div className={styles.summaryRow}>
        <div className={styles.sumCard} style={{ "--c": "#f59e0b" }}>
          <div
            className={styles.sumIcon}
            style={{ background: "rgba(245,158,11,0.12)", color: "#f59e0b" }}
          >
            <MdApproval />
          </div>
          <div className={styles.sumInfo}>
            <span className={styles.sumNum}>{pendingForMe.length}</span>
            <span className={styles.sumLabel}>Awaiting Your Approval</span>
          </div>
        </div>
        <div className={styles.sumCard} style={{ "--c": "#10b981" }}>
          <div
            className={styles.sumIcon}
            style={{ background: "rgba(16,185,129,0.12)", color: "#10b981" }}
          >
            <MdApproval />
          </div>
          <div className={styles.sumInfo}>
            <span className={styles.sumNum}>{completedByMe.length}</span>
            <span className={styles.sumLabel}>Reviewed by You</span>
          </div>
        </div>
        <div className={styles.sumCard} style={{ "--c": "#6366f1" }}>
          <div
            className={styles.sumIcon}
            style={{ background: "rgba(99,102,241,0.12)", color: "#6366f1" }}
          >
            <FaPen />
          </div>
          <div className={styles.sumInfo}>
            <span className={styles.sumNum}>{filteredTasks.length}</span>
            <span className={styles.sumLabel}>Total Decisions</span>
          </div>
        </div>
      </div> */}

      {/* -- Pending approvals -- */}
      {pendingForMe.length > 0 && (
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Pending Your Approval</h2>
            <span className={styles.sectionBadge}>{pendingForMe.length}</span>
          </div>
          <div className={styles.approvalList}>
            {pendingForMe.map((task) => {
              const totalApprovers = task.approvers?.length || 0;
              const doneApprovals  = (allApprovals[task.id] || []).length;
              const pct = totalApprovers > 0
                ? Math.round((doneApprovals / totalApprovers) * 100)
                : 0;
              return (
                <div
                  key={task.id}
                  className={styles.approvalCard}
                  onClick={() => onSelect(task.id)}
                >
                  <div className={styles.acLeft}>
                    <div className={styles.acUrgent} />
                    <div>
                      <div className={styles.acTitle}>{task.title}</div>
                      <div className={styles.acMeta}>
                        {task.activity} ·{" "}
                        {new Date(task.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className={styles.acRight}>
                    <div className={styles.progressWrap}>
                      <div className={styles.progressBar}>
                        <div
                          className={styles.progressFill}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className={styles.progressLabel}>
                        {doneApprovals}/{totalApprovers} approved
                      </span>
                    </div>
                    <span
                      className={styles.acStatus}
                      style={{
                        background: `${STATUS_COLOR[task.status]}18`,
                        color: STATUS_COLOR[task.status],
                      }}
                    >
                      {task.status}
                    </span>
                    <span className={styles.acArrow}>
                      <GrStatusCriticalSmall />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* -- All decisions approval tracker -- */}
      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>All Decision Approvals</h2>
          {monthFilterActive && (
            <span style={{ fontSize: "12px", opacity: 0.55, fontWeight: 400 }}>
              {MONTH_NAMES[selectedMonth - 1]} {selectedYear}
            </span>
          )}
        </div>
        {filteredTasks.length === 0 ? (
          <div
            style={{
              padding: "32px",
              textAlign: "center",
              opacity: 0.5,
              fontSize: "14px",
            }}
          >
            No decisions found for {MONTH_NAMES[selectedMonth - 1]} {selectedYear}.
          </div>
        ) : (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Decision</th>
                  <th>Status</th>
                  <th>Approvers</th>
                  <th>Progress</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredTasks.map((task) => {
                  const taskApprovals = allApprovals[task.id] || [];
                  const pct = task.approvers?.length
                    ? Math.round(
                        (taskApprovals.length / task.approvers.length) * 100
                      )
                    : 0;
                  return (
                    <tr key={task.id} className={styles.tableRow}>
                      <td>
                        <div className={styles.tTitle}>{task.title}</div>
                        <div className={styles.tMeta}>{task.activity}</div>
                      </td>
                      <td>
                        <span
                          className={styles.tStatus}
                          style={{
                            background: `${STATUS_COLOR[task.status]}18`,
                            color: STATUS_COLOR[task.status],
                          }}
                        >
                          {task.status}
                        </span>
                      </td>
                      <td>
                        <div className={styles.approverAvatars}>
                          {task.approvers?.map((uid) => {
                            const u = getUser(uid);
                            const approved = taskApprovals.find(
                              (a) => a.userId === uid
                            );
                            return u ? (
                              <div
                                key={uid}
                                className={styles.approverAvatar}
                                style={{
                                  background: u.color,
                                  opacity: approved ? 1 : 0.35,
                                }}
                                title={`${u.name}  ${
                                  approved ? approved.status : "Pending"
                                }`}
                              >
                                {u.avatar}
                                {approved && (
                                  <span className={styles.approvedTick}>
                                    <FaCheckCircle />
                                  </span>
                                )}
                              </div>
                            ) : null;
                          })}
                        </div>
                      </td>
                      <td>
                        <div className={styles.tProgressWrap}>
                          <div className={styles.tProgressBar}>
                            <div
                              className={styles.tProgressFill}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className={styles.tProgressPct}>{pct}%</span>
                        </div>
                      </td>
                      <td>
                        <button
                          className={styles.viewBtn}
                          onClick={() => onSelect(task.id)}
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
