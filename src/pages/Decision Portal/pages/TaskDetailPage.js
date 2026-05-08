import React, { useEffect, useState, useRef } from "react";
import { tasksAPI, usersAPI, commentsAPI, documentsAPI, approvalsAPI } from "../services/api";
import { useAuth } from "../Context/AuthContext";
import DocViewer from "../Components/DocViewer";
import styles from "./TaskDetailPage.module.css";
import { FaArrowLeft, FaCheckCircle, FaEye, FaFile, FaFileAlt } from "react-icons/fa";
import { FcApprove } from "react-icons/fc";
import detailStyles from "./TaskDetailPage.module.css";
const TABS = ["Overview", "Comments", "Documents", "Approvals"];

const STATUS_COLOR = { "Approved": "#10b981", "In Review": "#f59e0b", "Pending": "#6366f1", "Rejected": "#ef4444" };
const PRIORITY_BG = { "Critical": "#ef4444", "High": "#f59e0b", "Medium": "#6366f1", "Low": "#10b981" };

export default function TaskDetailPage({ taskId, onNav }) {
  const { user } = useAuth();
  const [task, setTask] = useState(null);
  const [users, setUsers] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [comments, setComments] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [approvals, setApprovals] = useState([]);
  const [activeTab, setActiveTab] = useState("Overview");
  const [commentText, setCommentText] = useState("");
const [commentsLoading, setCommentsLoading] = useState(false);
  const [posting, setPosting] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [approvalForm, setApprovalForm] = useState({ status: "Approved", remarks: "" });
  const [approvingId, setApprovingId] = useState(null);
  const [viewerDoc, setViewerDoc] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [allowedUploaders, setAllowedUploaders] = useState([]);
  const fileRef = useRef();

  useEffect(() => {
    if (!taskId) return;
    Promise.all([
      tasksAPI.getById(taskId),
      usersAPI.getAll(),
      commentsAPI.getByTask(taskId),
      documentsAPI.getByTask(taskId),
      approvalsAPI.getByTask(taskId),
    ]).then(([t, u, c, d, a]) => {
      setTask(t);
      setUsers(u);
      setComments(c);
      setDocuments(d);
      setApprovals(a);
      setAllowedUploaders(t?.assignedUsers || []);
    });
  }, [taskId]);

  const getUser = (id) => users.find((u) => u.id === id);

  const handleComment = async () => {
    if (!commentText.trim()) return;
    setPosting(true);
    const c = await commentsAPI.add(taskId, user.id, commentText);
    setComments((prev) => [...prev, c]);
    setCommentText("");
    setPosting(false);
  };

  const handleUpload = async (files) => {
    if (!allowedUploaders.includes(user?.id) && user?.id !== task?.createdBy) {
      alert("You don't have permission to upload documents to this decision.");
      return;
    }
    for (const file of Array.from(files)) {
      setUploadLoading(true);
      const doc = await documentsAPI.upload(taskId, file, user.id);
      setDocuments((prev) => [...prev, doc]);
      setUploadLoading(false);
    }
  };
  const handleSelectTask = async (task) => {
      setCommentsLoading(true);
      setSelectedTask(task);
      const c = await commentsAPI.getByTask(task.id);
      setComments(c);
      setCommentsLoading(false);
    };

  const handleApprove = async () => {
    if (!approvalForm.remarks.trim()) { alert("Please add remarks before submitting."); return; }
    const isApprover = task?.approvers?.includes(user?.id);
    if (!isApprover) { alert("You are not assigned as an approver for this decision."); return; }
    setApprovingId(user.id);
    const a = await approvalsAPI.submit(taskId, user.id, approvalForm.status, approvalForm.remarks);
    setApprovals((prev) => [...prev, a]);
    setApprovalForm({ status: "Approved", remarks: "" });
    setApprovingId(null);
  };

  const canComment = task?.assignedUsers?.includes(user?.id) || task?.createdBy === user?.id;
  const canApprove = task?.approvers?.includes(user?.id);
  const alreadyApproved = approvals.some((a) => a.userId === user?.id);

  if (!task) return (
    <div className={styles.loader}><span className={styles.spin} /></div>
  );

  return (
    <div className={styles.page}>
      {/* -- HEADER -- */}
      <div className={styles.topBar}>
        <button className={styles.back} onClick={() => onNav("tasks")}><FaArrowLeft/> All Decisions</button>
        <div className={styles.headerRight}>
          <span className={styles.statusBadge} style={{ background: `${STATUS_COLOR[task.status]}18`, color: STATUS_COLOR[task.status] }}>
            {task.status}
          </span>
          <span className={styles.priorityBadge} style={{ background: PRIORITY_BG[task.priority] }}>
            {task.priority}
          </span>
        </div>
      </div>

      <div className={styles.titleBlock}>
        <h1 className={styles.title}>{task.title}</h1>
        {/* <div className={styles.meta}>
          <span className={styles.metaTag}> {task.activity}</span>
          {task.tags?.map((t) => (
            <span key={t} className={styles.metaTag2}>{t}</span>
          ))}
          <span className={styles.metaDot} />
          <span className={styles.metaDate}>Recorded {new Date(task.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
          <span className={styles.metaDot} />
          <span className={styles.metaCreator}>by {getUser(task.createdBy)?.name}</span>
        </div> */}
      </div>

      {/* -- TABS -- */}
      <div className={styles.tabBar}>
        {TABS.map((t) => (
          <button
            key={t}
            className={`${styles.tab} ${activeTab === t ? styles.tabActive : ""}`}
            onClick={() => setActiveTab(t)}
          >
            {t}
            {t === "Comments" && comments.length > 0 && <span className={styles.tabBadge}>{comments.length}</span>}
            {t === "Documents" && documents.length > 0 && <span className={styles.tabBadge}>{documents.length}</span>}
            {t === "Approvals" && approvals.length > 0 && <span className={styles.tabBadgeGreen}>{approvals.length}</span>}
          </button>
        ))}
      </div>

      {/* -- OVERVIEW TAB -- */}
      {activeTab === "Overview" && (
        <div className={styles.tabContent}>
          <div className={styles.overviewGrid}>
            <div className={styles.overviewMain}>
              <div className={styles.card}>
                <h3 className={styles.cardTitle}>Decision Description</h3>
                <p className={styles.descText}>{task.description}</p>
              </div>
            </div>
            <div className={styles.overviewSide}>
              <div className={styles.card}>
                <h3 className={styles.cardTitle}>Stakeholders</h3>
                <div className={styles.stakeSection}>
                  <div className={styles.stakeLabel}>Viewers / Contributors</div>
                  <div className={styles.avatarStack}>
                    {task.assignedUsers?.map((uid) => {
                      const u = getUser(uid);
                      return u ? (
                        <div key={uid} className={styles.stackAvatar} style={{ background: u.color }} title={u.name}>
                          {u.avatar}
                        </div>
                      ) : null;
                    })}
                  </div>
                  <div className={styles.stakeList}>
                    {task.assignedUsers?.map((uid) => {
                      const u = getUser(uid);
                      return u ? (
                        <div key={uid} className={styles.stakeUser}>
                          <div className={styles.stakeAvatar} style={{ background: u.color }}>{u.avatar}</div>
                          <div>
                            <div className={styles.stakeName}>{u.name}</div>
                            <div className={styles.stakeDept}>{u.dept}</div>
                          </div>
                        </div>
                      ) : null;
                    })}
                  </div>
                </div>
                <div className={styles.stakeSection} style={{ marginTop: 16 }}>
                  <div className={styles.stakeLabel} style={{ color: "#10b981" }}>Approvers</div>
                  <div className={styles.stakeList}>
                    {task.approvers?.map((uid) => {
                      const u = getUser(uid);
                      const approved = approvals.find((a) => a.userId === uid);
                      return u ? (
                        <div key={uid} className={styles.stakeUser}>
                          <div className={styles.stakeAvatar} style={{ background: u.color }}>{u.avatar}</div>
                          <div className={styles.stakeRight}>
                            <div className={styles.stakeName}>{u.name}</div>
                            <div className={styles.stakeDept}>{u.role}</div>
                          </div>
                          <span className={`${styles.approvalStatus} ${approved ? styles.approvalDone : styles.approvalPending}`}>
                            {approved ? ` ${approved.status}` : "Pending"}
                          </span>
                        </div>
                      ) : null;
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* -- COMMENTS TAB -- */}
      {activeTab === "Comments" && (
        <div className={detailStyles.tabContent}>
          {commentsLoading ? (
            <div className={detailStyles.loader}>
              <span className={detailStyles.spin} />
            </div>
          ) : (
            <div
              style={{
                display: "flex",
                gap: "24px",
                alignItems: "flex-start",
                height: "calc(100vh - 320px)",
              }}
            >
              {/* -- LEFT: Scrollable comment history -- */}
              <div
                style={{
                  flex: 1,
                  overflowY: "auto",
                  paddingRight: "6px",
                  height: "100%",
                  scrollbarWidth: "thin",
                  scrollbarColor: "#c7c7e0 transparent",
                }}
              >
                {comments.length === 0 && (
                  <div className={detailStyles.emptyState}>
                    <span className={detailStyles.emptyIcon}>??</span>
                    <p>No comments yet. Be the first to add context.</p>
                  </div>
                )}
                {comments.map((c) => {
                  const u = getUser(c.userId);
                  return (
                    <div
                      key={c.id}
                      className={`${detailStyles.commentCard} ${
                        c.userId === user?.id ? detailStyles.myComment : ""
                      }`}
                    >
                      <div className={detailStyles.commentHeader}>
                        <div
                          className={detailStyles.commentAvatar}
                          style={{ background: u?.color }}
                        >
                          {u?.avatar}
                        </div>
                        <div>
                          <span className={detailStyles.commentAuthor}>
                            {u?.name}
                          </span>
                          <span className={detailStyles.commentRole}>
                            {u?.role} · {u?.dept}
                          </span>
                        </div>
                        <span className={detailStyles.commentDate}>
                          {new Date(c.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                      <p className={detailStyles.commentText}>{c.text}</p>
                    </div>
                  );
                })}
              </div>

              {/* -- RIGHT: New comment form -- */}
              <div style={{ width: "360px", flexShrink: 0 }}>
                {canComment ? (
                  <div className={detailStyles.commentInput}>
                    <div
                      className={detailStyles.commentAvatar}
                      style={{ background: user?.color }}
                    >
                      {user?.avatar}
                    </div>
                    <div className={detailStyles.inputArea}>
                      <textarea
                        className={detailStyles.commentTextarea}
                        placeholder="Add your comment or observations..."
                        rows={6}
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                      />
                      <div className={detailStyles.inputFooter}>
                        <span className={detailStyles.inputNote}>
                          Commenting as {user?.name}
                        </span>
                        <button
                          className={detailStyles.postBtn}
                          onClick={handleComment}
                          disabled={posting || !commentText.trim()}
                        >
                          {posting ? "Posting" : "Post "}
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className={detailStyles.noAccess}>
                    You don't have commenting access to this decision.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* -- DOCUMENTS TAB -- */}
      {activeTab === "Documents" && (
        <div className={styles.tabContent}>
          {/* Upload Area */}
          {(canComment) && (
            <div
              className={`${styles.dropZone} ${dragOver ? styles.dropZoneActive : ""}`}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setDragOver(false); handleUpload(e.dataTransfer.files); }}
              onClick={() => fileRef.current.click()}
            >
              <input
                ref={fileRef}
                type="file"
                multiple
                style={{ display: "none" }}
                onChange={(e) => handleUpload(e.target.files)}
              />
              {uploadLoading ? (
                <div className={styles.uploadLoading}><span className={styles.spin} /> Uploading</div>
              ) : (
                <>
                  <div className={styles.uploadIcon}><FaFile/></div>
                  <div className={styles.uploadText}>Drag & drop files here, or click to browse</div>
                  <div className={styles.uploadHint}>PDF, DOCX, XLSX, PNG  Multiple files supported</div>
                </>
              )}
            </div>
          )}

          {/* Document list */}
          <div className={styles.docGrid}>
            {documents.length === 0 && (
              <div className={styles.emptyState}>
                <span className={styles.emptyIcon}><FaFileAlt/></span>
                <p>No documents uploaded yet.</p>
              </div>
            )}
            {documents.map((doc) => {
              const uploader = getUser(doc.uploadedBy);
              const typeColors = { PDF: "#ef4444", XLSX: "#10b981", DOCX: "#6366f1", PNG: "#f59e0b" };
              return (
                <div key={doc.id} className={styles.docCard}>
                  <div className={styles.docIconWrap} style={{ background: `${typeColors[doc.type] || "#6366f1"}18` }}>
                    <span className={styles.docType} style={{ color: typeColors[doc.type] || "#6366f1" }}>{doc.type}</span>
                  </div>
                  <div className={styles.docInfo}>
                    <div className={styles.docName}>{doc.name}</div>
                    <div className={styles.docMeta}>
                      {doc.size} · Uploaded by {uploader?.name?.split(" ")[0]} · {new Date(doc.uploadedAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div className={styles.docActions}>
                    <button className={styles.docViewBtn} onClick={() => setViewerDoc(doc)}>Preview</button>
                    <a className={styles.docDownBtn} href={doc.url} download={doc.name} target="_blank" rel="noreferrer"><FaEye/></a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Doc Viewer */}
          {viewerDoc && (
            <DocViewer doc={viewerDoc} onClose={() => setViewerDoc(null)} />
          )}
        </div>
      )}

      {/* -- APPROVALS TAB -- */}
      {activeTab === "Approvals" && (
        <div className={styles.tabContent}>
          <div className={styles.approvalsLayout}>
            <div className={styles.approvalsList}>
              <h3 className={styles.cardTitle} style={{ marginBottom: 16 }}>Approval Records</h3>
              {approvals.length === 0 && (
                <div className={styles.emptyState}>
                  <span className={styles.emptyIcon}>?</span>
                  <p>No approvals submitted yet.</p>
                </div>
              )}
              {approvals.map((a) => {
                const u = getUser(a.userId);
                return (
                  <div key={a.id} className={styles.approvalCard}>
                    <div className={styles.approvalHeader}>
                      <div className={styles.approvalAvatar} style={{ background: u?.color }}>{u?.avatar}</div>
                      <div className={styles.approvalInfo}>
                        <span className={styles.approvalName}>{u?.name}</span>
                        <span className={styles.approvalRole}>{u?.role}</span>
                      </div>
                      <span className={`${styles.approvalBadge} ${a.status === "Approved" ? styles.badgeApproved : styles.badgeRejected}`}>
                        {a.status === "Approved" ?<FaCheckCircle/>: <FaCheckCircle/>} {a.status}
                      </span>
                    </div>
                    {a.remarks && <p className={styles.approvalRemarks}>{a.remarks}</p>}
                    <span className={styles.approvalDate}>{new Date(a.approvedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" })}</span>
                  </div>
                );
              })}
            </div>

            <div className={styles.approvalForm}>
              <h3 className={styles.cardTitle} style={{ marginBottom: 16 }}>Submit Approval</h3>
              {!canApprove ? (
                <div className={styles.noAccess}>You are not assigned as an approver for this decision.</div>
              ) : alreadyApproved ? (
                <div className={styles.alreadyApproved}>? You have already submitted your approval for this decision.</div>
              ) : (
                <>
                  <div className={styles.fieldGroup}>
                    <label className={styles.afLabel}>Decision</label>
                    <div className={styles.statusToggle}>
                      {["Approved", "Rejected"].map((s) => (
                        <button
                          key={s}
                          className={`${styles.statusOption} ${approvalForm.status === s ? (s === "Approved" ? styles.statusApproved : styles.statusRejected) : ""}`}
                          onClick={() => setApprovalForm({ ...approvalForm, status: s })}
                        >
                          {s === "Approved" ? " Approve" : " Reject"}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className={styles.fieldGroup}>
                    <label className={styles.afLabel}>Remarks & Details <span style={{ color: "#ef4444" }}>*</span></label>
                    <textarea
                      className={styles.afTextarea}
                      placeholder="Provide your reasoning, conditions, or observations..."
                      rows={5}
                      value={approvalForm.remarks}
                      onChange={(e) => setApprovalForm({ ...approvalForm, remarks: e.target.value })}
                    />
                  </div>
                  <button
                    className={`${styles.approveBtn} ${approvalForm.status === "Rejected" ? styles.approveBtnReject : ""}`}
                    onClick={handleApprove}
                    disabled={!!approvingId}
                  >
                    {approvingId ? "Submitting" : `Submit ${approvalForm.status}`}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
