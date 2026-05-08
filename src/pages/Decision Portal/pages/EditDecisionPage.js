import React, { useEffect, useState, useRef } from "react";
import { tasksAPI, usersAPI } from "../services/api";
import { useAuth } from "../Context/AuthContext";
import styles from "./EditDecisionPage.module.css";
import {
  FaArrowLeft, FaTimes, FaUpload, FaTrash,
  FaFile, FaHistory, FaSave, FaPlus,
  FaCheckCircle, FaFilePdf, FaFileWord,
  FaFileImage, FaFileAlt, FaCheck,
} from "react-icons/fa";

/* -----------------------------------------------
   Constants  pre-existing file library
----------------------------------------------- */
const FILE_LIBRARY = [
  {
    id: "lib-1",
    name: "Decision_Charter_Q2_2025.pdf",
    size: 253952,
    type: "application/pdf",
    uploadedByName: "Admin",
    uploadedAt: "2025-04-01T09:00:00.000Z",
    description: "Governance charter for Q2 decisions",
  },
  {
    id: "lib-2",
    name: "Risk_Assessment_Matrix.docx",
    size: 117760,
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    uploadedByName: "Risk Team",
    uploadedAt: "2025-04-03T11:30:00.000Z",
    description: "Identified risks and mitigation plans",
  },
  {
    id: "lib-3",
    name: "Stakeholder_Feedback_Summary.pdf",
    size: 193536,
    type: "application/pdf",
    uploadedByName: "Strategy Office",
    uploadedAt: "2025-04-05T14:00:00.000Z",
    description: "Compiled stakeholder survey responses",
  },
  {
    id: "lib-4",
    name: "Market_Analysis_Q1_2025.docx",
    size: 309248,
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    uploadedByName: "BI Unit",
    uploadedAt: "2025-04-07T10:15:00.000Z",
    description: "Competitive landscape and key metrics",
  },
  {
    id: "lib-5",
    name: "Budget_Proposal_FY2025.pdf",
    size: 421888,
    type: "application/pdf",
    uploadedByName: "Finance",
    uploadedAt: "2025-03-20T08:45:00.000Z",
    description: "Annual budget allocation proposal",
  },
  {
    id: "lib-6",
    name: "Compliance_Report_Mar2025.pdf",
    size: 163840,
    type: "application/pdf",
    uploadedByName: "Legal",
    uploadedAt: "2025-03-31T16:00:00.000Z",
    description: "Monthly compliance and audit summary",
  },
];

/* -----------------------------------------------
   Utility helpers
----------------------------------------------- */
const fmt = (iso) => {
  if (!iso) return "";
  return new Date(iso).toLocaleString("en-GB", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
};

const fmtSize = (bytes) => {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

function LibFileIcon({ name, size = 16 }) {
  const ext = (name || "").split(".").pop().toLowerCase();
  const s = { fontSize: size };
  if (ext === "pdf") return <FaFilePdf style={{ ...s, color: "#ef4444" }} />;
  if (["doc", "docx"].includes(ext)) return <FaFileWord style={{ ...s, color: "#3b82f6" }} />;
  if (["png", "jpg", "jpeg", "gif", "webp"].includes(ext)) return <FaFileImage style={{ ...s, color: "#10b981" }} />;
  return <FaFileAlt style={{ ...s, color: "#6366f1" }} />;
}

/* -----------------------------------------------
   Sample documents seeded on first load
----------------------------------------------- */
function buildSampleDocs() {
  return [
    {
      id: "sample-doc-1",
      name: "Decision_Charter_Q2_2025.pdf",
      size: 253952,
      type: "application/pdf",
      description: "Governance charter for Q2 decisions",
      uploadedBy: "system",
      uploadedByName: "Admin",
      uploadedAt: "2025-04-01T09:00:00.000Z",
      versions: [
        {
          version: 1,
          fileName: "Decision_Charter_Q2_2025.pdf",
          size: 253952,
          uploadedBy: "system",
          uploadedByName: "Admin",
          uploadedAt: "2025-04-01T09:00:00.000Z",
          description: "Governance charter for Q2 decisions",
        },
      ],
    },
    {
      id: "sample-doc-2",
      name: "Risk_Assessment_Matrix.docx",
      size: 117760,
      type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      description: "Identified risks and mitigation plans",
      uploadedBy: "system",
      uploadedByName: "Risk Team",
      uploadedAt: "2025-04-03T11:30:00.000Z",
      versions: [
        {
          version: 1,
          fileName: "Risk_Assessment_Matrix.docx",
          size: 117760,
          uploadedBy: "system",
          uploadedByName: "Risk Team",
          uploadedAt: "2025-04-03T11:30:00.000Z",
          description: "Identified risks and mitigation plans",
        },
      ],
    },
  ];
}

/* -----------------------------------------------
   Attach Document Modal
   Shows two choices: pick from library OR upload new
----------------------------------------------- */
function AttachDocModal({ existingDocIds, onAddFromLibrary, onAddNewFile, onClose }) {
  const [view, setView] = useState("choose"); // "choose" | "library"
  const newFileRef = useRef();

  // IDs already attached so we can grey them out
  const attachedIds = new Set(existingDocIds);

  const handleLibraryPick = (libFile) => {
    if (attachedIds.has(libFile.id)) return;
    onAddFromLibrary(libFile);
    onClose();
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length) onAddNewFile(files);
    e.target.value = "";
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.confirmBox}
        style={{ width: 520, maxWidth: "94vw", padding: 0, overflow: "hidden" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 20px",
            borderBottom: "1px solid #f3f4f6",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {view === "library" && (
              <button
                onClick={() => setView("choose")}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#6b7280",
                  display: "flex",
                  alignItems: "center",
                  padding: "2px 4px",
                }}
              >
                <FaArrowLeft style={{ fontSize: 13 }} />
              </button>
            )}
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#111827" }}>
              {view === "choose" ? "Attach Document" : "Select Existing File"}
            </h3>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#9ca3af",
              fontSize: 16,
              display: "flex",
              alignItems: "center",
            }}
          >
            <FaTimes />
          </button>
        </div>

        {/* Choose view */}
        {view === "choose" && (
          <div style={{ padding: "20px", display: "flex", gap: 14 }}>
            {/* Existing File card */}
            <button
              onClick={() => setView("library")}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
                padding: "24px 16px",
                borderRadius: 12,
                border: "1.5px solid #e5e7eb",
                background: "#f9fafb",
                cursor: "pointer",
                transition: "all 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#6366f1";
                e.currentTarget.style.background = "rgba(99,102,241,0.04)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#e5e7eb";
                e.currentTarget.style.background = "#f9fafb";
              }}
            >
              <div
                style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: "rgba(99,102,241,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                <FaFileAlt style={{ fontSize: 20, color: "#6366f1" }} />
              </div>
              <div style={{ textAlign: "center" }}>
                <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#111827" }}>
                  Existing File
                </p>
                <p style={{ margin: "4px 0 0 0", fontSize: 12, color: "#6b7280" }}>
                  Pick from uploaded library
                </p>
              </div>
            </button>

            {/* New File card */}
            <button
              onClick={() => newFileRef.current?.click()}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
                padding: "24px 16px",
                borderRadius: 12,
                border: "1.5px solid #e5e7eb",
                background: "#f9fafb",
                cursor: "pointer",
                transition: "all 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#10b981";
                e.currentTarget.style.background = "rgba(16,185,129,0.04)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#e5e7eb";
                e.currentTarget.style.background = "#f9fafb";
              }}
            >
              <div
                style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: "rgba(16,185,129,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                <FaUpload style={{ fontSize: 20, color: "#10b981" }} />
              </div>
              <div style={{ textAlign: "center" }}>
                <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#111827" }}>
                  New File
                </p>
                <p style={{ margin: "4px 0 0 0", fontSize: 12, color: "#6b7280" }}>
                  Upload from your device
                </p>
              </div>
              <input
                ref={newFileRef}
                type="file"
                multiple
                style={{ display: "none" }}
                onChange={handleFileChange}
              />
            </button>
          </div>
        )}

        {/* Library view */}
        {view === "library" && (
          <div
            style={{
              maxHeight: 380,
              overflowY: "auto",
              padding: "12px 20px 20px",
              scrollbarWidth: "thin",
              scrollbarColor: "#d1d5db transparent",
            }}
          >
            {FILE_LIBRARY.map((f) => {
              const isAttached = attachedIds.has(f.id);
              return (
                <div
                  key={f.id}
                  onClick={() => !isAttached && handleLibraryPick(f)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "11px 14px",
                    borderRadius: 10,
                    border: "1.5px solid",
                    borderColor: isAttached ? "#d1fae5" : "#f3f4f6",
                    background: isAttached ? "#f0fdf4" : "#ffffff",
                    marginBottom: 8,
                    cursor: isAttached ? "default" : "pointer",
                    opacity: isAttached ? 0.75 : 1,
                    transition: "all 0.13s",
                  }}
                  onMouseEnter={(e) => {
                    if (!isAttached) {
                      e.currentTarget.style.borderColor = "#6366f1";
                      e.currentTarget.style.background = "rgba(99,102,241,0.04)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isAttached) {
                      e.currentTarget.style.borderColor = "#f3f4f6";
                      e.currentTarget.style.background = "#ffffff";
                    }
                  }}
                >
                  <LibFileIcon name={f.name} size={18} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p
                      style={{
                        margin: 0, fontSize: 13, fontWeight: 600,
                        color: "#111827", whiteSpace: "nowrap",
                        overflow: "hidden", textOverflow: "ellipsis",
                      }}
                    >
                      {f.name}
                    </p>
                    <p style={{ margin: "2px 0 0", fontSize: 11, color: "#9ca3af" }}>
                      {fmtSize(f.size)} · {f.uploadedByName} · {fmt(f.uploadedAt).split(",")[0]}
                    </p>
                  </div>
                  {isAttached ? (
                    <span
                      style={{
                        fontSize: 11, fontWeight: 600, color: "#10b981",
                        display: "flex", alignItems: "center", gap: 4,
                        flexShrink: 0,
                      }}
                    >
                      <FaCheck /> Attached
                    </span>
                  ) : (
                    <span
                      style={{
                        fontSize: 11, color: "#9ca3af",
                        flexShrink: 0,
                      }}
                    >
                      Select 
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/* -----------------------------------------------
   Confirm Dialog
----------------------------------------------- */
function ConfirmDialog({ message, onConfirm, onCancel }) {
  return (
    <div className={styles.overlay}>
      <div className={styles.confirmBox}>
        <p className={styles.confirmMsg}>{message}</p>
        <div className={styles.confirmActions}>
          <button className={styles.cancelBtn} onClick={onCancel}>Cancel</button>
          <button className={styles.dangerBtn} onClick={onConfirm}>Remove</button>
        </div>
      </div>
    </div>
  );
}

/* -----------------------------------------------
   Description History Drawer
----------------------------------------------- */
function DescHistoryDrawer({ history, onRestore, onClose }) {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.drawer} onClick={(e) => e.stopPropagation()}>
        <div className={styles.drawerHeader}>
          <h3 className={styles.drawerTitle}>
            <FaHistory /> Description History
          </h3>
          <button className={styles.drawerClose} onClick={onClose}><FaTimes /></button>
        </div>
        <div className={styles.drawerBody}>
          {history.length === 0 && (
            <p className={styles.drawerEmpty}>No saved versions yet.</p>
          )}
          {[...history].reverse().map((h, i) => {
            const isLatest = i === 0;
            return (
              <div
                key={i}
                className={`${styles.histEntry} ${isLatest ? styles.histEntryLatest : ""}`}
              >
                <div className={styles.histEntryHeader}>
                  <span className={styles.histVersion}>
                    v{h.version}
                    {isLatest && <span className={styles.latestPill}>Current</span>}
                  </span>
                  <div className={styles.histMeta}>
                    <span>{h.savedByName || "Unknown"}</span>
                    <span className={styles.sep}>·</span>
                    <span>{fmt(h.savedAt)}</span>
                  </div>
                  {!isLatest && (
                    <button
                      className={styles.restoreBtn}
                      onClick={() => onRestore(h.description)}
                    >
                      Restore
                    </button>
                  )}
                </div>
                <p className={styles.histDesc}>{h.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* -----------------------------------------------
   MAIN COMPONENT
----------------------------------------------- */
export default function EditDecisionPage({ onNav, decision }) {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    title: "",
    activity: "",
    description: "",
    priority: "Medium",
    assignedUsers: [],
    approvers: [],
    tags: "",
  });
  const [documents, setDocuments] = useState([]);
  const [descHistory, setDescHistory] = useState([]);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const [showDescHistory, setShowDescHistory] = useState(false);
  const [confirmRemoveDoc, setConfirmRemoveDoc] = useState(null);

  // Modal state for attach-doc popup
  const [showAttachModal, setShowAttachModal] = useState(false);

  const prevDescRef = useRef("");

  /* -- Init -- */
  useEffect(() => {
    usersAPI.getAll().then((u) => setUsers(u.filter((x) => x.id !== user?.id)));
    if (decision) {
      setForm({
        title: decision.title || "",
        activity: decision.activity || "",
        description: decision.description || "",
        priority: decision.priority || "Medium",
        assignedUsers: decision.assignedUsers || [],
        approvers: decision.approvers || [],
        tags: (decision.tags || []).join(", "),
      });
      // Seed with sample docs if decision has none
      const decisionDocs = decision.documents || [];
      setDocuments(decisionDocs.length > 0 ? decisionDocs : buildSampleDocs());
      setDescHistory(decision.descriptionHistory || []);
      prevDescRef.current = decision.description || "";
    } else {
      // No decision passed  still seed sample docs for demo
      setDocuments(buildSampleDocs());
    }
  }, [user, decision]);

  /* -- Validation -- */
  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.activity.trim()) e.activity = "Activity is required";
    if (!form.description.trim()) e.description = "Description is required";
    if (form.assignedUsers.length === 0) e.assignedUsers = "Select at least one user";
    if (form.approvers.length === 0) e.approvers = "Select at least one approver";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  /* -- Toggle stakeholders -- */
  const toggle = (field, id) => {
    setForm((prev) => ({
      ...prev,
      [field]: prev[field].includes(id)
        ? prev[field].filter((x) => x !== id)
        : [...prev[field], id],
    }));
  };

  /* -- Description versioning -- */
  const snapshotDescription = () => {
    const trimmed = form.description.trim();
    if (!trimmed || trimmed === prevDescRef.current) return;
    const newEntry = {
      version: descHistory.length + 1,
      description: trimmed,
      savedBy: user?.id,
      savedByName: user?.name || "Unknown",
      savedAt: new Date().toISOString(),
    };
    setDescHistory((prev) => [...prev, newEntry]);
    prevDescRef.current = trimmed;
  };

  const restoreDescription = (desc) => {
    snapshotDescription();
    setForm((f) => ({ ...f, description: desc }));
    setShowDescHistory(false);
  };

  /* -- Document helpers -- */

  // Build a doc entry from a raw File object
  const buildDocFromFile = (file, userId, userName) => {
    const now = new Date().toISOString();
    return {
      id: `${Date.now()}-${Math.random()}`,
      name: file.name,
      size: file.size,
      type: file.type,
      description: "",
      uploadedBy: userId,
      uploadedByName: userName || "Unknown",
      uploadedAt: now,
      versions: [
        {
          version: 1,
          fileName: file.name,
          size: file.size,
          uploadedBy: userId,
          uploadedByName: userName || "Unknown",
          uploadedAt: now,
          description: "",
        },
      ],
    };
  };

  // Build a doc entry from a library item
  const buildDocFromLibrary = (libFile) => {
    return {
      id: libFile.id,               // keep library id so "already attached" check works
      name: libFile.name,
      size: libFile.size,
      type: libFile.type,
      description: libFile.description || "",
      uploadedBy: "system",
      uploadedByName: libFile.uploadedByName,
      uploadedAt: libFile.uploadedAt,
      versions: [
        {
          version: 1,
          fileName: libFile.name,
          size: libFile.size,
          uploadedBy: "system",
          uploadedByName: libFile.uploadedByName,
          uploadedAt: libFile.uploadedAt,
          description: libFile.description || "",
        },
      ],
    };
  };

  // Called when user picks files via "New File" option
  const handleAddNewFiles = (files) => {
    const newDocs = files.map((f) =>
      buildDocFromFile(f, user?.id, user?.name)
    );
    setDocuments((prev) => [...prev, ...newDocs]);
  };

  // Called when user picks a library file via "Existing File" option
  const handleAddFromLibrary = (libFile) => {
    setDocuments((prev) => [...prev, buildDocFromLibrary(libFile)]);
  };

  const replaceDocFile = (docId, file) => {
    const now = new Date().toISOString();
    setDocuments((prev) =>
      prev.map((d) => {
        if (d.id !== docId) return d;
        return {
          ...d,
          name: file.name,
          size: file.size,
          uploadedAt: now,
          uploadedBy: user?.id,
          uploadedByName: user?.name || "Unknown",
          versions: [
            ...d.versions,
            {
              version: d.versions.length + 1,
              fileName: file.name,
              size: file.size,
              uploadedBy: user?.id,
              uploadedByName: user?.name || "Unknown",
              uploadedAt: now,
              description: d.description,
            },
          ],
        };
      })
    );
  };

  const updateDocDesc = (id, desc) => {
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === id
          ? {
              ...d,
              description: desc,
              versions: d.versions.map((v, i) =>
                i === d.versions.length - 1 ? { ...v, description: desc } : v
              ),
            }
          : d
      )
    );
  };

  const removeDoc = (id) => {
    setDocuments((prev) => prev.filter((d) => d.id !== id));
    setConfirmRemoveDoc(null);
  };

  /* -- Submit -- */
  const handleSubmit = async () => {
    if (!validate()) return;
    snapshotDescription();
    setSaving(true);
    try {
      const payload = {
        ...decision,
        ...form,
        tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
        updatedBy: user?.id,
        updatedByName: user?.name || "Unknown",
        updatedAt: new Date().toISOString(),
        documents,
        descriptionHistory: descHistory,
      };
      await tasksAPI.update(decision?.id, payload);
      setSuccess(true);
      setTimeout(() => onNav("decision-detail", { decision: payload }), 1400);
    } finally {
      setSaving(false);
    }
  };

  /* -- Success screen -- */
  if (success) {
    return (
      <div className={styles.successScreen}>
        <div className={styles.successIcon} />
        <h2 className={styles.successTitle}>Decision Updated</h2>
        <p className={styles.successSub}>Opening updated decision</p>
      </div>
    );
  }

  // IDs of docs already attached  passed to modal for "already attached" indicator
  const attachedDocIds = documents.map((d) => d.id);

  return (
    <div className={styles.page}>

      {/* Confirm remove dialog */}
      {confirmRemoveDoc && (
        <ConfirmDialog
          message={`Remove "${confirmRemoveDoc.name}"? All version history will be lost.`}
          onConfirm={() => removeDoc(confirmRemoveDoc.id)}
          onCancel={() => setConfirmRemoveDoc(null)}
        />
      )}

      {/* Attach document modal */}
      {showAttachModal && (
        <AttachDocModal
          existingDocIds={attachedDocIds}
          onAddFromLibrary={handleAddFromLibrary}
          onAddNewFile={handleAddNewFiles}
          onClose={() => setShowAttachModal(false)}
        />
      )}

      {/* Description history drawer */}
      {showDescHistory && (
        <DescHistoryDrawer
          history={descHistory}
          onRestore={restoreDescription}
          onClose={() => setShowDescHistory(false)}
        />
      )}

      {/* -- Header -- */}
      <div className={styles.header}>
        <div className={styles.breadcrumb}>
          <button
            className={styles.back}
            onClick={() => onNav("decision-detail", { decision })}
          >
            <FaArrowLeft />
            {decision?.title || "Decision"}
          </button>
        </div>
        <div className={styles.headerRow}>
          <div>
            <h1 className={styles.pageTitle}>Edit Decision</h1>
            <p className={styles.pageSubtitle}>
              Changes to the description are versioned automatically on save
            </p>
          </div>
          <button className={styles.saveBtn} onClick={handleSubmit} disabled={saving}>
            {saving ? <span className={styles.spinner} /> : <><FaSave /> Save Changes</>}
          </button>
        </div>
      </div>

      {/* -- Form -- */}
      <div className={styles.formGrid}>

        {/* ---- LEFT ---- */}
        <div className={styles.col}>

          {/* Section 01 */}
          <div className={styles.section}>
            <div className={styles.sectionLabel}>
              <span className={styles.sectionNum}>01</span>
              Activity & Description
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.label}>
                Decision Title <span className={styles.req}>*</span>
              </label>
              <input
                className={`${styles.input} ${errors.title ? styles.inputError : ""}`}
                placeholder="e.g. Q4 Budget Reallocation"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
              {errors.title && <span className={styles.err}>{errors.title}</span>}
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.label}>
                Activity Category <span className={styles.req}>*</span>
              </label>
              <div className={styles.selectWrap}>
                <select
                  className={`${styles.input} ${errors.activity ? styles.inputError : ""}`}
                  value={form.activity}
                  onChange={(e) => setForm({ ...form, activity: e.target.value })}
                >
                  <option value="">Select activity type</option>
                  {[
                    "Financial Planning", "Procurement", "Engineering",
                    "Legal", "HR", "Strategy", "Operations", "Marketing",
                  ].map((a) => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
              </div>
              {errors.activity && <span className={styles.err}>{errors.activity}</span>}
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.label}>Priority</label>
              <div className={styles.pillRow}>
                {["Low", "Medium", "High", "Critical"].map((p) => (
                  <button
                    key={p}
                    className={`${styles.pill} ${form.priority === p ? styles.pillActive : ""}`}
                    data-priority={p}
                    onClick={() => setForm({ ...form, priority: p })}
                    type="button"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.labelRow}>
                <span>
                  Full Description <span className={styles.req}>*</span>
                </span>
                {descHistory.length > 0 && (
                  <button
                    className={styles.histBtn}
                    onClick={() => setShowDescHistory(true)}
                    type="button"
                  >
                    <FaHistory />
                    {descHistory.length} version{descHistory.length !== 1 ? "s" : ""}
                  </button>
                )}
              </label>
              <textarea
                className={`${styles.textarea} ${errors.description ? styles.inputError : ""}`}
                placeholder="Describe the decision rationale, context, and expected outcomes..."
                rows={6}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                onBlur={snapshotDescription}
              />
              {errors.description && <span className={styles.err}>{errors.description}</span>}
              <span className={styles.fieldHint}>
                A new version is recorded each time you leave this field with changes
              </span>
            </div>

            {/* <div className={styles.fieldGroup}>
              <label className={styles.label}>
                Tags <span className={styles.hint}>(comma separated)</span>
              </label>
              <input
                className={styles.input}
                placeholder="Finance, Strategy, Q4..."
                value={form.tags}
                onChange={(e) => setForm({ ...form, tags: e.target.value })}
              />
            </div> */}
          </div>

          {/* Section 03  Documents */}
          <div className={styles.section}>
            <div className={styles.sectionLabel}>
              <span className={styles.sectionNum}>03</span>
              Documents
              <span className={styles.sectionCount}>{documents.length}</span>
            </div>

            {documents.length === 0 && (
              <p
                style={{
                  fontSize: 13,
                  color: "#9ca3af",
                  margin: "0 0 12px",
                  fontStyle: "italic",
                }}
              >
                No documents attached yet.
              </p>
            )}

            {documents.map((doc) => (
              <EditDocRow
                key={doc.id}
                doc={doc}
                onDescChange={(v) => updateDocDesc(doc.id, v)}
                onReplace={(file) => replaceDocFile(doc.id, file)}
                onRemove={() => setConfirmRemoveDoc(doc)}
                formatSize={fmtSize}
                styles={styles}
              />
            ))}

            <div className={styles.addDocRow}>
              {/* Opens the AttachDocModal instead of direct file picker */}
              <button
                className={styles.addDocBtn}
                onClick={() => setShowAttachModal(true)}
                type="button"
              >
                <FaPlus /> Attach New File
              </button>
              {documents.length === 0 && (
                <span className={styles.addDocHint}>No documents attached</span>
              )}
            </div>
          </div>
        </div>

        {/* ---- RIGHT ---- */}
        <div className={styles.col}>
          <div className={styles.section}>
            <div className={styles.sectionLabel}>
              <span className={styles.sectionNum}>02</span>
              Assign Stakeholders
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.label}>
                Viewers / Contributors <span className={styles.req}>*</span>
                {errors.assignedUsers && (
                  <span className={styles.err}>  {errors.assignedUsers}</span>
                )}
              </label>
              <p className={styles.fieldHintText}>
                These users can view the decision and add comments
              </p>
              <div className={styles.userPicker}>
                {users.map((u) => (
                  <div
                    key={u.id}
                    className={`${styles.userChip} ${
                      form.assignedUsers.includes(u.id) ? styles.userChipSelected : ""
                    }`}
                    onClick={() => toggle("assignedUsers", u.id)}
                  >
                    <div className={styles.chipAvatar} style={{ background: u.color }}>
                      {u.avatar}
                    </div>
                    <div className={styles.chipInfo}>
                      <span className={styles.chipName}>{u.name}</span>
                      <span className={styles.chipRole}>{u.dept}</span>
                    </div>
                    <span className={styles.chipCheck}>
                      {form.assignedUsers.includes(u.id) ? <FaCheckCircle /> : "+"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.label}>
                Approvers <span className={styles.req}>*</span>
                {errors.approvers && (
                  <span className={styles.err}>  {errors.approvers}</span>
                )}
              </label>
              <p className={styles.fieldHintText}>
                These users can give final approval with remarks
              </p>
              <div className={styles.userPicker}>
                {users.map((u) => (
                  <div
                    key={u.id}
                    className={`${styles.userChip} ${
                      form.approvers.includes(u.id) ? styles.userChipApprover : ""
                    }`}
                    onClick={() => toggle("approvers", u.id)}
                  >
                    <div className={styles.chipAvatar} style={{ background: u.color }}>
                      {u.avatar}
                    </div>
                    <div className={styles.chipInfo}>
                      <span className={styles.chipName}>{u.name}</span>
                      <span className={styles.chipRole}>{u.role}</span>
                    </div>
                    <span className={styles.chipCheck}>
                      {form.approvers.includes(u.id) ? <FaCheckCircle /> : "+"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Change summary */}
          <div className={styles.section}>
            <div className={styles.sectionLabel}>
              <span className={styles.sectionNum}>04</span>
              Edit Summary
            </div>
            <div className={styles.summaryGrid}>
              {[
                ["Viewers",       `${form.assignedUsers.length} assigned`],
                ["Approvers",     `${form.approvers.length} assigned`],
                ["Priority",      form.priority],
                ["Documents",     `${documents.length} attached`],
                ["Desc versions", `${descHistory.length} saved`],
              ].map(([k, v]) => (
                <div key={k} className={styles.summaryRow}>
                  <span className={styles.summaryKey}>{k}</span>
                  <span className={styles.summaryVal}>{v}</span>
                </div>
              ))}
            </div>

            <button
              className={styles.saveBtn}
              onClick={handleSubmit}
              disabled={saving}
              style={{ width: "100%", marginTop: 20, justifyContent: "center" }}
            >
              {saving
                ? <span className={styles.spinner} />
                : <><FaSave /> Save Changes</>
              }
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -----------------------------------------------
   Edit Doc Row  full edit-mode UI
----------------------------------------------- */
function EditDocRow({ doc, onDescChange, onReplace, onRemove, formatSize, styles }) {
  const replaceRef = useRef();
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={styles.editDocRow}>
      <div className={styles.editDocMain}>
        <div className={styles.editDocIcon}>
          <LibFileIcon name={doc.name} size={15} />
        </div>
        <div className={styles.editDocBody}>
          <div className={styles.editDocTop}>
            <span className={styles.editDocName}>{doc.name}</span>
            {doc.size > 0 && (
              <span className={styles.editDocSize}>{formatSize(doc.size)}</span>
            )}
            <span className={styles.editDocVer}>v{doc.versions?.length || 1}</span>
          </div>
          {/* Editable description  in edit mode */}
          <input
            className={styles.docDescInput}
            placeholder="Add a note about this file"
            value={doc.description || ""}
            onChange={(e) => onDescChange(e.target.value)}
          />
        </div>
        <div className={styles.editDocActions}>
          {/* Replace file */}
          <button
            className={styles.editDocAction}
            title="Replace file"
            onClick={() => replaceRef.current?.click()}
          >
            <FaUpload />
            <input
              ref={replaceRef}
              type="file"
              style={{ display: "none" }}
              onChange={(e) => {
                if (e.target.files[0]) onReplace(e.target.files[0]);
                e.target.value = "";
              }}
            />
          </button>
          {/* Version history toggle */}
          {doc.versions?.length > 1 && (
            <button
              className={styles.editDocAction}
              title={`${doc.versions.length} versions`}
              onClick={() => setExpanded((o) => !o)}
            >
              <FaHistory />
            </button>
          )}
          {/* Remove */}
          <button
            className={`${styles.editDocAction} ${styles.editDocActionDanger}`}
            title="Remove"
            onClick={onRemove}
          >
            <FaTrash />
          </button>
        </div>
      </div>

      {/* Inline version history */}
      {expanded && doc.versions?.length > 1 && (
        <div className={styles.inlineVersions}>
          <span className={styles.inlineVersionsLabel}>Version history</span>
          {[...doc.versions].reverse().map((v, i) => (
            <div key={i} className={styles.inlineVersion}>
              <span className={styles.inlineVersionNum}>v{v.version}</span>
              <span className={styles.inlineVersionFile}>{v.fileName}</span>
              <span className={styles.inlineVersionMeta}>
                {v.uploadedByName} · {fmt(v.uploadedAt)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
