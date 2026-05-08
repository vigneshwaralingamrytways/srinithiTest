import React, { useEffect, useState } from "react";
import { tasksAPI, usersAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import styles from "./DashboardPage.module.css";
import { FaFile } from "react-icons/fa";

const STATUS_COLOR = {
  "Approved": "#10b981",
  "In Review": "#f59e0b",
  "Pending": "#6366f1",
  "Rejected": "#ef4444",
};

const PRIORITY_COLOR = {
  "Critical": "#ef4444",
  "High": "#f59e0b",
  "Medium": "#6366f1",
  "Low": "#10b981",
};

export default function DashboardPage({ onNav }) {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // ? NEW STATES
  const [activeFilter, setActiveFilter] = useState("Total");
  const [selectedTask, setSelectedTask] = useState(null);

  useEffect(() => {
    Promise.all([tasksAPI.getAll(), usersAPI.getAll()]).then(([t, u]) => {
      setTasks(t);
      setUsers(u);
      setLoading(false);
    });
  }, []);

  const stats = {
    total: tasks.length,
    approved: tasks.filter((t) => t.status === "Approved").length,
    inReview: tasks.filter((t) => t.status === "In Review").length,
    pending: tasks.filter((t) => t.status === "Pending").length,
  };

  // ? FILTER LOGIC
  const filteredTasks = (() => {
    switch (activeFilter) {
      case "Approved":
        return tasks.filter((t) => t.status === "Approved");
      case "In Review":
        return tasks.filter((t) => t.status === "In Review");
      case "Pending":
        return tasks.filter((t) => t.status === "Pending");
      default:
        return tasks;
    }
  })();

  // ? TEAM ACCESS LOGIC
  const filteredUsers = selectedTask
    ? users.filter((u) =>
        selectedTask.assignedUsers?.includes(u.id)
      )
    : users;

  if (loading)
    return (
      <div className={styles.loader}>
        <span className={styles.spin} />
      </div>
    );

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>
            Good morning,{" "}
            <span className={styles.accent}>
              {user?.name?.split(" ")[0]}
            </span>
          </h1>
          <p className={styles.subtitle}>
            {user?.dept} · {user?.role} ·{" "}
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
      </div>

      {/* ? CLICKABLE STAT CARDS */}
      <div className={styles.statsGrid}>
        {[
          {
            label: "Total Decisions",
            val: stats.total,
            color: "#6366f1",
          },
          {
            label: "Approved",
            val: stats.approved,
            color: "#10b981",
          },
          {
            label: "In Review",
            val: stats.inReview,
            color: "#f59e0b",
          },
          {
            label: "Pending",
            val: stats.pending,
            color: "#0ea5e9",
          },
        ].map((s) => (
          <div
            key={s.label}
            className={styles.statCard}
            style={{ "--accent": s.color, cursor: "pointer" }}
            onClick={() => {
              setActiveFilter(s.label === "Total Decisions" ? "Total" : s.label);
              setSelectedTask(null); // reset selected task
            }}
          >
            <div
              className={styles.statIcon}
              style={{
                background: `${s.color}18`,
                color: s.color,
              }}
            >
              <FaFile />
            </div>
            <div className={styles.statBody}>
              <span className={styles.statNum}>{s.val}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
            <div
              className={styles.statGlow}
              style={{ background: s.color }}
            />
          </div>
        ))}
      </div>

      <div className={styles.twoCol}>
        {/* ? RECENT DECISIONS */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>Recent Decisions</h2>
            <button
              className={styles.viewAll}
              onClick={() => onNav("tasks")}
            >
              View all
            </button>
          </div>

          <div className={styles.taskList}>
            {filteredTasks.map((task) => (
              <div
                key={task.id}
                className={styles.taskRow}
                onClick={() => {
                  setSelectedTask(task); // ? show team access for this task
                }}
              >
                <div className={styles.taskLeft}>
                  <span
                    className={styles.taskPriority}
                    style={{
                      background: `${PRIORITY_COLOR[task.priority]}20`,
                      color: PRIORITY_COLOR[task.priority],
                    }}
                  >
                    {task.priority}
                  </span>
                  <div>
                    <div className={styles.taskName}>
                      {task.title}
                    </div>
                    <div className={styles.taskMeta}>
                      {task.activity} ·{" "}
                      {new Date(task.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                <span
                  className={styles.statusBadge}
                  style={{
                    background: `${STATUS_COLOR[task.status]}20`,
                    color: STATUS_COLOR[task.status],
                  }}
                >
                  {task.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ? TEAM ACCESS */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>Team Access</h2>
          </div>

          <div className={styles.userList}>
            {filteredUsers.map((u) => (
              <div key={u.id} className={styles.userRow}>
                <div
                  className={styles.userAvatar}
                  style={{ background: u.color }}
                >
                  {u.avatar}
                </div>
                <div className={styles.userDetails}>
                  <span className={styles.userName}>{u.name}</span>
                  <span className={styles.userDept}>{u.dept}</span>
                </div>
                <span className={styles.userRole}>{u.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}