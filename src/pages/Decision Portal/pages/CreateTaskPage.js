import React, { useEffect, useState, useRef } from "react";
import { tasksAPI, usersAPI } from "../services/api";
import { useAuth } from "../Context/AuthContext";
import styles from "./CreateTaskPage.module.css";
import { FaArrowLeft, FaTimes, FaUpload, FaTrash, FaFile, FaCheckCircle } from "react-icons/fa";

export default function CreateTaskPage({ onNav }) {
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
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const fileInputRef = useRef();

  useEffect(() => {
    usersAPI.getAll().then((u) => setUsers(u.filter((x) => x.id !== user?.id)));
  }, [user]);

  const toggle = (field, id) => {
    setForm((prev) => ({
      ...prev,
      [field]: prev[field].includes(id)
        ? prev[field].filter((x) => x !== id)
        : [...prev[field], id],
    }));
  };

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

  /* -- Document handlers -- */
  const handleFileAdd = (e) => {
    const files = Array.from(e.target.files);
    const now = new Date().toISOString();
    const newDocs = files.map((f) => ({
      id: Date.now() + Math.random(),
      name: f.name,
      size: f.size,
      type: f.type,
      description: "",
      uploadedBy: user?.id,
      uploadedByName: user?.name || "You",
      uploadedAt: now,
      versions: [
        {
          version: 1,
          fileName: f.name,
          size: f.size,
          uploadedBy: user?.id,
          uploadedByName: user?.name || "You",
          uploadedAt: now,
          description: "",
        },
      ],
    }));
    setDocuments((prev) => [...prev, ...newDocs]);
    e.target.value = "";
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

  const removeDoc = (id) => setDocuments((prev) => prev.filter((d) => d.id !== id));

  const formatSize = (bytes) => {
    if (!bytes) return "";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  /* -- Submit -- */
  const handleSubmit = async () => {
    if (!validate()) return;
    setSaving(true);
    try {
      const payload = {
        ...form,
        tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
        createdBy: user?.id,
        createdByName: user?.name || "Unknown",
        createdAt: new Date().toISOString(),
        status: "Pending",
        documents,
        descriptionHistory: [
          {
            version: 1,
            description: form.description,
            savedBy: user?.id,
            savedByName: user?.name || "Unknown",
            savedAt: new Date().toISOString(),
          },
        ],
      };
      const created = await tasksAPI.create(payload);
      setSuccess(true);
      setTimeout(() => onNav("decision-detail", { decision: created || payload }), 1400);
    } finally {
      setSaving(false);
    }
  };

  if (success) {
    return (
      <div className={styles.successScreen}>
        <div className={styles.successIcon}></div>
        <h2 className={styles.successTitle}>Decision Recorded</h2>
        <p className={styles.successSub}>Opening decision details</p>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.breadcrumb}>
          <button onClick={() => onNav("tasks")} className={styles.back}>
            <FaArrowLeft /> Decisions
          </button>
        </div>
        <h1 className={styles.pageTitle}>Create New Decision</h1>
        <p className={styles.pageSubtitle}>
          Document an activity, assign stakeholders, and initiate the approval workflow
        </p>
      </div>

      <div className={styles.formGrid}>
        {/* ---- LEFT: CORE DETAILS ---- */}
        <div className={styles.col}>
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
                    "Financial Planning","Procurement","Engineering",
                    "Legal","HR","Strategy","Operations","Marketing",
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
              <label className={styles.label}>
                Full Description <span className={styles.req}>*</span>
              </label>
              <textarea
                className={`${styles.textarea} ${errors.description ? styles.inputError : ""}`}
                placeholder="Describe the decision rationale, context, and expected outcomes..."
                rows={5}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
              {errors.description && <span className={styles.err}>{errors.description}</span>}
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

          {/* -- Section 03: Documents -- */}
          <div className={styles.section}>
            <div className={styles.sectionLabel}>
              <span className={styles.sectionNum}>03</span>
              Supporting Documents
            </div>

            <div className={styles.docUploadZone} onClick={() => fileInputRef.current?.click()}>
              <FaUpload className={styles.docUploadIcon} />
              <span className={styles.docUploadText}>Click to attach files</span>
              <span className={styles.docUploadHint}>PDF, DOCX, XLSX, images  any format</span>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                style={{ display: "none" }}
                onChange={handleFileAdd}
              />
            </div>

            {documents.length > 0 && (
              <div className={styles.docList}>
                {documents.map((doc) => (
                  <div key={doc.id} className={styles.docItem}>
                    <div className={styles.docItemIcon}>
                      <FaFile />
                    </div>
                    <div className={styles.docItemBody}>
                      <span className={styles.docItemName}>{doc.name}</span>
                      {doc.size > 0 && (
                        <span className={styles.docItemSize}>{formatSize(doc.size)}</span>
                      )}
                      <input
                        className={styles.docDescInput}
                        placeholder="Add a note about this file"
                        value={doc.description}
                        onChange={(e) => updateDocDesc(doc.id, e.target.value)}
                      />
                    </div>
                    <button
                      className={styles.docItemRemove}
                      onClick={() => removeDoc(doc.id)}
                      title="Remove"
                    >
                      <FaTrash />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {documents.length === 0 && (
              <p className={styles.docEmpty}>No files attached yet</p>
            )}
          </div>
        </div>

        {/* ---- RIGHT: USERS + APPROVERS ---- */}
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
              <p className={styles.fieldHint}>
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
                      {form.assignedUsers.includes(u.id) ? <FaCheckCircle/> : "+"}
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
              <p className={styles.fieldHint}>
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
                      {form.approvers.includes(u.id) ? <FaCheckCircle/> : "+"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.submitArea}>
            <div className={styles.submitSummary}>
              <span>
                {form.assignedUsers.length} viewer
                {form.assignedUsers.length !== 1 ? "s" : ""}
              </span>
              <span className={styles.summaryDot} />
              <span>
                {form.approvers.length} approver
                {form.approvers.length !== 1 ? "s" : ""}
              </span>
              <span className={styles.summaryDot} />
              <span>{form.priority} priority</span>
              {documents.length > 0 && (
                <>
                  <span className={styles.summaryDot} />
                  <span>
                    {documents.length} doc{documents.length !== 1 ? "s" : ""}
                  </span>
                </>
              )}
            </div>
            <button
              className={styles.submitBtn}
              onClick={handleSubmit}
              disabled={saving}
            >
              {saving ? <span className={styles.spinner} /> : <>Record Decision</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
