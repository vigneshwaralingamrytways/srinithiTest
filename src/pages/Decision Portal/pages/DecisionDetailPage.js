import React, { useState, useEffect } from "react";
import styles from "./DecisionDetailPage.module.css";
import {
  FaArrowLeft, FaEdit, FaHistory, FaFile, FaUser,
  FaClock, FaTag, FaCheckCircle, FaChevronDown, FaChevronUp,
  FaEye, FaTimes, FaFilePdf, FaFileWord, FaFileExcel, FaFileImage, FaFileAlt,
  FaStickyNote, FaExternalLinkAlt, FaDownload,
} from "react-icons/fa";

/* --- Utility --- */
const fmt = (iso) => {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleString("en-GB", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
};

const fmtDate = (iso) => {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit", month: "short", year: "numeric",
  });
};

const priorityColor = { Low: "#68d391", Medium: "#f6ad55", High: "#fc8181", Critical: "#e879f9" };
const statusColor   = { Pending: "#f6ad55", Approved: "#68d391", Rejected: "#fc8181", "In Review": "#63b3ed" };

/* --- Sample docs data --- */
const SAMPLE_BASE_DOCS = [
  {
    id: "bd1",
    name: "Q3_Budget_Proposal.pdf",
    uploadedBy: "u1",
    uploadedByName: "Alice Johnson",
    uploadedAt: "2024-10-05T09:30:00Z",
    description: "Initial budget proposal for Q3 review.",
    url: "https://pdfobject.com/pdf/sample.pdf",
    versions: [
      { version: 1, fileName: "Q3_Budget_Proposal_v1.pdf", uploadedBy: "u1", uploadedByName: "Alice Johnson", uploadedAt: "2024-10-01T08:00:00Z", description: "Draft version" },
      { version: 2, fileName: "Q3_Budget_Proposal_v2.pdf", uploadedBy: "u1", uploadedByName: "Alice Johnson", uploadedAt: "2024-10-05T09:30:00Z", description: "Final version after review", url: "https://pdfobject.com/pdf/sample.pdf" },
    ],
  },
  {
    id: "bd2",
    name: "Risk_Assessment.docx",
    uploadedBy: "u2",
    uploadedByName: "Bob Smith",
    uploadedAt: "2024-10-06T11:00:00Z",
    description: "Risk assessment document for the decision.",
    versions: [
      { version: 1, fileName: "Risk_Assessment_v1.docx", uploadedBy: "u2", uploadedByName: "Bob Smith", uploadedAt: "2024-10-06T11:00:00Z", description: "Initial assessment" },
    ],
  },
];

const SAMPLE_SUPPORTING_DOCS = [
  {
    id: "sd1",
    name: "Market_Analysis_2024.pdf",
    uploadedBy: "u3",
    uploadedByName: "Carol White",
    uploadedAt: "2024-10-07T14:20:00Z",
    description: "External market analysis supporting the decision.",
    versions: [
      { version: 1, fileName: "Market_Analysis_2024_v1.pdf", uploadedBy: "u3", uploadedByName: "Carol White", uploadedAt: "2024-10-07T14:20:00Z", description: "Published report" },
    ],
  },
  {
    id: "sd2",
    name: "Stakeholder_Feedback.pdf",
    uploadedBy: "u4",
    uploadedByName: "David Lee",
    uploadedAt: "2024-10-08T10:00:00Z",
    description: "Compiled stakeholder feedback from townhall sessions.",
    versions: [
      { version: 1, fileName: "Stakeholder_Feedback_v1.pdf", uploadedBy: "u4", uploadedByName: "David Lee", uploadedAt: "2024-10-07T09:00:00Z", description: "Raw notes" },
      { version: 2, fileName: "Stakeholder_Feedback_v2.pdf", uploadedBy: "u4", uploadedByName: "David Lee", uploadedAt: "2024-10-08T10:00:00Z", description: "Compiled and formatted" },
    ],
  },
  {
    id: "sd3",
    name: "Compliance_Checklist.xlsx",
    uploadedBy: "u2",
    uploadedByName: "Bob Smith",
    uploadedAt: "2024-10-09T16:45:00Z",
    description: "Regulatory compliance checklist.",
    versions: [
      { version: 1, fileName: "Compliance_Checklist_v1.xlsx", uploadedBy: "u2", uploadedByName: "Bob Smith", uploadedAt: "2024-10-09T16:45:00Z", description: "Initial checklist" },
    ],
  },
];

/* The Decision Note is the first PDF with a URL in the base docs */
const DECISION_NOTE_DOC = SAMPLE_BASE_DOCS.find(
  (d) => d.name.toLowerCase().endsWith(".pdf") && d.url
) || SAMPLE_BASE_DOCS[0];

/* --- File type helpers --- */
function getFileExt(name = "") {
  return name.split(".").pop().toLowerCase();
}

function FileTypeIcon({ name, size = 40 }) {
  const ext = getFileExt(name);
  const iconStyle = { fontSize: size };
  if (ext === "pdf")   return <FaFilePdf   style={{ ...iconStyle, color: "#ef4444" }} />;
  if (["doc","docx"].includes(ext)) return <FaFileWord  style={{ ...iconStyle, color: "#3b82f6" }} />;
  if (["xls","xlsx"].includes(ext)) return <FaFileExcel style={{ ...iconStyle, color: "#10b981" }} />;
  if (["png","jpg","jpeg","gif","webp"].includes(ext)) return <FaFileImage style={{ ...iconStyle, color: "#f59e0b" }} />;
  return <FaFileAlt style={{ ...iconStyle, color: "#6366f1" }} />;
}

/* --- Doc Preview Modal --- */
function DocPreviewModal({ doc, onClose }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!doc) return null;

  const ext     = getFileExt(doc.name);
  const isImage = ["png","jpg","jpeg","gif","webp"].includes(ext);
  const isPdf   = ext === "pdf";
  const hasUrl  = !!doc.url;

  return (
    <div
      onClick={onClose}
      style={{ position:"fixed", inset:0, zIndex:1000, background:"rgba(0,0,0,0.55)", display:"flex", alignItems:"center", justifyContent:"center", padding:"24px" }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ background:"#ffffff", borderRadius:"18px", width:"100%", maxWidth:"780px", maxHeight:"88vh", display:"flex", flexDirection:"column", overflow:"hidden", boxShadow:"0 24px 64px rgba(0,0,0,0.22)" }}
      >
        {/* Modal header */}
        <div style={{ display:"flex", alignItems:"center", gap:"14px", padding:"18px 22px", borderBottom:"1px solid #f1f5f9", flexShrink:0 }}>
          <FileTypeIcon name={doc.name} size={24} />
          <div style={{ flex:1, minWidth:0 }}>
            <p style={{ margin:0, fontSize:"15px", fontWeight:700, color:"#1e293b", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>
              {doc.name}
            </p>
            <p style={{ margin:"2px 0 0 0", fontSize:"12px", color:"#94a3b8" }}>
              {doc.versionLabel && (
                <span style={{ display:"inline-block", marginRight:"8px", padding:"1px 8px", borderRadius:"20px", background:"rgba(99,102,241,0.1)", color:"#6366f1", fontWeight:600, fontSize:"11px" }}>
                  {doc.versionLabel}
                </span>
              )}
              {doc.uploadedByName} · {fmt(doc.uploadedAt)}
            </p>
          </div>
          <button onClick={onClose} style={{ display:"flex", alignItems:"center", justifyContent:"center", width:"32px", height:"32px", borderRadius:"8px", border:"none", background:"rgba(0,0,0,0.06)", color:"#64748b", cursor:"pointer", flexShrink:0, fontSize:"14px" }}>
            <FaTimes />
          </button>
        </div>

        {doc.description && (
          <div style={{ padding:"10px 22px", borderBottom:"1px solid #f1f5f9", background:"#fafafa", flexShrink:0 }}>
            <p style={{ margin:0, fontSize:"13px", color:"#64748b" }}>{doc.description}</p>
          </div>
        )}

        <div style={{ flex:1, overflow:"auto", background:"#f8fafc", display:"flex", alignItems:hasUrl?"stretch":"center", justifyContent:"center", minHeight:"360px" }}>
          {hasUrl && isPdf && <iframe src={doc.url} title={doc.name} style={{ width:"100%", border:"none", minHeight:"420px" }} />}
          {hasUrl && isImage && <img src={doc.url} alt={doc.name} style={{ maxWidth:"100%", maxHeight:"560px", objectFit:"contain", padding:"16px" }} />}
          {(!hasUrl || (!isPdf && !isImage)) && (
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"16px", padding:"48px 32px", textAlign:"center" }}>
              <div style={{ width:"80px", height:"80px", borderRadius:"20px", background:"rgba(99,102,241,0.08)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <FileTypeIcon name={doc.name} size={36} />
              </div>
              <div>
                <p style={{ margin:"0 0 6px 0", fontSize:"15px", fontWeight:700, color:"#1e293b" }}>{doc.name}</p>
                <p style={{ margin:0, fontSize:"13px", color:"#94a3b8" }}>
                  Preview not available for this file type.
                  {hasUrl && <> <a href={doc.url} download={doc.name} style={{ color:"#6366f1", fontWeight:600 }}>Download file</a> to view it.</>}
                </p>
              </div>
              <div style={{ marginTop:"8px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px 32px", textAlign:"left", background:"#fff", border:"1px solid #e2e8f0", borderRadius:"12px", padding:"16px 20px", minWidth:"320px" }}>
                {[["File name",doc.name],["Uploaded by",doc.uploadedByName||""],["Uploaded at",fmt(doc.uploadedAt)],["Version",doc.versionLabel||"Latest"]].map(([k,v]) => (
                  <div key={k}>
                    <p style={{ margin:0, fontSize:"11px", color:"#94a3b8", fontWeight:600, textTransform:"uppercase", letterSpacing:"0.05em" }}>{k}</p>
                    <p style={{ margin:"2px 0 0 0", fontSize:"13px", color:"#334155", fontWeight:500 }}>{v}</p>
                  </div>
                ))}
                {doc.description && (
                  <div style={{ gridColumn:"1 / -1" }}>
                    <p style={{ margin:0, fontSize:"11px", color:"#94a3b8", fontWeight:600, textTransform:"uppercase", letterSpacing:"0.05em" }}>Description</p>
                    <p style={{ margin:"2px 0 0 0", fontSize:"13px", color:"#334155" }}>{doc.description}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* --- Avatar chip --- */
function Avatar({ name, color }) {
  const initials = (name||"?").split(" ").map((n)=>n[0]).join("").slice(0,2).toUpperCase();
  return (
    <div className={styles.avatar} style={{ background: color||"#2d3748" }} title={name}>
      {initials}
    </div>
  );
}

/* --- Expandable doc history row --- */
function DocHistoryRow({ doc, allUsers, onPreview }) {
  const [open, setOpen] = useState(false);

  const uploaderUser  = allUsers?.find((u) => u.id === doc.uploadedBy);
  const uploaderName  = uploaderUser?.name || doc.uploadedByName || "Unknown";
  const uploaderColor = uploaderUser?.color;

  const handleViewDoc = (e) => {
    e.stopPropagation();
    onPreview({ name:doc.name, uploadedByName:uploaderName, uploadedAt:doc.uploadedAt, description:doc.description, url:doc.url||null, versionLabel:`v${doc.versions?.length||1} (latest)` });
  };

  const handleViewVersion = (e, v, vName) => {
    e.stopPropagation();
    onPreview({ name:v.fileName, uploadedByName:vName, uploadedAt:v.uploadedAt, description:v.description, url:v.url||null, versionLabel:`v${v.version}` });
  };

  return (
    <div className={styles.docHistRow}>
      <div className={styles.docHistHeader} onClick={() => setOpen((o)=>!o)}>
        <div className={styles.docHistIcon}><FaFile /></div>
        <div className={styles.docHistMeta}>
          <span className={styles.docHistName}>{doc.name}</span>
          <div className={styles.docHistSub}>
            <Avatar name={uploaderName} color={uploaderColor} />
            <span>{uploaderName}</span>
            <span className={styles.dot}>·</span>
            <FaClock className={styles.microIcon} />
            <span>{fmt(doc.uploadedAt)}</span>
            <span className={styles.vBadge}>v{doc.versions?.length||1}</span>
          </div>
          {doc.description && <p className={styles.docHistDesc}>{doc.description}</p>}
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:"8px", flexShrink:0 }} onClick={(e)=>e.stopPropagation()}>
          <button
            onClick={handleViewDoc}
            title="Preview document"
            style={{ display:"flex", alignItems:"center", gap:"5px", padding:"5px 12px", borderRadius:"7px", border:"1.5px solid rgba(99,102,241,0.25)", background:"rgba(99,102,241,0.07)", color:"#6366f1", cursor:"pointer", fontSize:"12px", fontWeight:600, whiteSpace:"nowrap" }}
          >
            <FaEye style={{ fontSize:"11px" }} />
          </button>
          <button className={styles.expandBtn} onClick={(e)=>{ e.stopPropagation(); setOpen((o)=>!o); }}>
            {open ? <FaChevronUp /> : <FaChevronDown />}
          </button>
        </div>
      </div>

      {open && (
        <div className={styles.docVersionList}>
          {[...(doc.versions||[])].reverse().map((v,i)=>{
            const vu    = allUsers?.find((u)=>u.id===v.uploadedBy);
            const vName = vu?.name||v.uploadedByName||"Unknown";
            return (
              <div key={i} className={styles.docVersion}>
                <div className={styles.docVersionBadge}>v{v.version}</div>
                <div className={styles.docVersionBody}>
                  <span className={styles.docVersionFile}>{v.fileName}</span>
                  {v.description && <span className={styles.docVersionDesc}>{v.description}</span>}
                  <div className={styles.docVersionMeta}>
                    <Avatar name={vName} color={vu?.color} />
                    <span>{vName}</span>
                    <span className={styles.dot}>·</span>
                    <span>{fmt(v.uploadedAt)}</span>
                  </div>
                </div>
                <button
                  onClick={(e)=>handleViewVersion(e,v,vName)}
                  title="Preview this version"
                  style={{ display:"flex", alignItems:"center", gap:"5px", padding:"4px 10px", borderRadius:"6px", border:"1.5px solid rgba(99,102,241,0.2)", background:"rgba(99,102,241,0.06)", color:"#6366f1", cursor:"pointer", fontSize:"11px", fontWeight:600, flexShrink:0, alignSelf:"center" }}
                >
                  <FaEye style={{ fontSize:"10px" }} /> View
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* --------------------------------------------------
   DECISION NOTE TAB  full-width edge-to-edge PDF
-------------------------------------------------- */
function DecisionNoteTab({ doc }) {
  const pdfUrl = doc?.url || null;

  return (
    /* Remove all padding so the iframe fills the full width */
    <div className={styles.tabContent} style={{ padding:0, paddingTop:0 }}>

      {/* -- Top info strip -- */}
      <div
        style={{
          display:"flex", alignItems:"center", gap:"14px",
          padding:"14px 20px",
          background:"#ffffff",
          borderTop:"1px solid #e2e8f0",
          borderBottom:"1px solid #e2e8f0",
        }}
      >
        {/* PDF type badge */}
        <div
          style={{
            width:"36px", height:"36px", borderRadius:"9px",
            background:"rgba(239,68,68,0.08)",
            display:"flex", alignItems:"center", justifyContent:"center",
            flexShrink:0,
          }}
        >
          <FaFilePdf style={{ fontSize:"17px", color:"#ef4444" }} />
        </div>

        {/* File meta */}
        <div style={{ flex:1, minWidth:0 }}>
          <p style={{ margin:0, fontSize:"14px", fontWeight:700, color:"#1e293b", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>
            {doc?.name || "Decision Note"}
          </p>
          <div style={{ display:"flex", alignItems:"center", flexWrap:"wrap", gap:"6px", marginTop:"3px", fontSize:"12px", color:"#94a3b8" }}>
            {doc?.uploadedByName && (
              <>
                <FaUser style={{ fontSize:"10px" }} />
                <span>{doc.uploadedByName}</span>
                <span style={{ color:"#cbd5e1" }}>·</span>
              </>
            )}
            {doc?.uploadedAt && (
              <>
                <FaClock style={{ fontSize:"10px" }} />
                <span>{fmt(doc.uploadedAt)}</span>
                <span style={{ color:"#cbd5e1" }}>·</span>
              </>
            )}
            <span style={{ display:"inline-flex", alignItems:"center", padding:"1px 8px", borderRadius:"20px", background:"rgba(239,68,68,0.08)", color:"#ef4444", fontWeight:600, fontSize:"11px" }}>
              v{doc?.versions?.length||1} (latest)
            </span>
            {doc?.description && (
              <>
                <span style={{ color:"#cbd5e1" }}>·</span>
                <span style={{ color:"#64748b" }}>{doc.description}</span>
              </>
            )}
          </div>
        </div>

        {/* Action buttons */}
        {pdfUrl && (
          <div style={{ display:"flex", alignItems:"center", gap:"8px", flexShrink:0 }}>

            {/* Download button */}
            <a
              href={pdfUrl}
              download={doc?.name || "decision-note.pdf"}
              title="Download PDF"
              style={{
                display:"flex", alignItems:"center", gap:"6px",
                padding:"6px 14px", borderRadius:"8px",
                border:"1.5px solid rgba(16,185,129,0.28)",
                background:"rgba(16,185,129,0.07)",
                color:"#059669", textDecoration:"none",
                fontSize:"12px", fontWeight:600, whiteSpace:"nowrap",
              }}
            >
              <FaDownload style={{ fontSize:"11px" }} /> Download
            </a>

            {/* Open in new tab */}
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open in new tab"
              style={{
                display:"flex", alignItems:"center", gap:"6px",
                padding:"6px 14px", borderRadius:"8px",
                border:"1.5px solid rgba(99,102,241,0.25)",
                background:"rgba(99,102,241,0.07)",
                color:"#6366f1", textDecoration:"none",
                fontSize:"12px", fontWeight:600, whiteSpace:"nowrap",
              }}
            >
              <FaExternalLinkAlt style={{ fontSize:"10px" }} /> Open
            </a>
          </div>
        )}
      </div>

      {/* -- Full-width inline PDF viewer -- */}
      {pdfUrl ? (
        <iframe
          src={pdfUrl}
          title={doc?.name || "Decision Note PDF"}
          style={{
            /* 100% of the container  no card wrapper, no side padding */
            width:"100%",
            /* fills remaining viewport minus the page chrome above */
            height:"calc(100vh - 260px)",
            minHeight:"640px",
            border:"none",
            display:"block",
            background:"#f1f5f9",
          }}
        />
      ) : (
        <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:"16px", padding:"100px 32px", textAlign:"center", background:"#f8fafc" }}>
          <div style={{ width:"80px", height:"80px", borderRadius:"20px", background:"rgba(239,68,68,0.07)", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <FaFilePdf style={{ fontSize:"36px", color:"#ef4444" }} />
          </div>
          <div>
            <p style={{ margin:"0 0 6px 0", fontSize:"15px", fontWeight:700, color:"#1e293b" }}>No Decision Note available</p>
            <p style={{ margin:0, fontSize:"13px", color:"#94a3b8" }}>The decision note PDF has not been attached yet.</p>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------
   MAIN COMPONENT
------------------- */
export default function DecisionDetailPage({ onNav, decision }) {
  const [activeTab,  setActiveTab]  = useState("overview");
  const [previewDoc, setPreviewDoc] = useState(null);

  if (!decision) {
    return (
      <div className={styles.page}>
        <div className={styles.empty}>Decision not found.</div>
      </div>
    );
  }

  const allUsers       = [];
  const tags           = decision.tags || [];
  const docs           = decision.documents?.length ? decision.documents : SAMPLE_BASE_DOCS;
  const supportingDocs = decision.supportingDocuments?.length ? decision.supportingDocuments : SAMPLE_SUPPORTING_DOCS;
  const descHistory    = decision.descriptionHistory || [];
  const assignedUsers  = decision.assignedUsers || [];
  const approvers      = decision.approvers || [];

  /* Pick decision-note PDF: first PDF with a URL from base docs */
  const decisionNoteDoc =
    docs.find((d) => d.name.toLowerCase().endsWith(".pdf") && d.url)
    || DECISION_NOTE_DOC;

  const TABS = [
    { key: "overview",       label: "Overview" },
    { key: "decisionNote",   label: "Decision Note" },
    { key: "documents",      label: `Documents (${docs.length})` },
    { key: "supportingDocs", label: `Supporting Documents (${supportingDocs.length})` },
  ];

  return (
    <div className={styles.page}>

      {/* Document Preview Modal */}
      {previewDoc && <DocPreviewModal doc={previewDoc} onClose={() => setPreviewDoc(null)} />}

      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <button className={styles.back} onClick={() => onNav("tasks")}>
          <FaArrowLeft /> Decisions
        </button>
        <span className={styles.sep}>/</span>
        <span className={styles.crumbCurrent}>{decision.title}</span>
      </div>

      {/* Hero header */}
      <div className={styles.hero}>
        <div className={styles.heroLeft}>
          <div className={styles.heroBadges}>
            <span className={styles.statusBadge} style={{ "--sc": statusColor[decision.status]||"#94a3b8" }}>
              {decision.status || "Pending"}
            </span>
            <span className={styles.priorityBadge} style={{ "--pc": priorityColor[decision.priority]||"#94a3b8" }}>
              {decision.priority || "Medium"}
            </span>
            {decision.activity && <span className={styles.activityBadge}>{decision.activity}</span>}
          </div>
          <h1 className={styles.heroTitle}>{decision.title}</h1>
          {/* <div className={styles.heroMeta}>
            <span><FaUser className={styles.microIcon} />{decision.createdByName || "Unknown"}</span>
            <span className={styles.dot}>·</span>
            <span><FaClock className={styles.microIcon} />{fmtDate(decision.createdAt)}</span>
            {tags.length > 0 && (
              <>
                <span className={styles.dot}>·</span>
                <span className={styles.tagRow}>
                  <FaTag className={styles.microIcon} />
                  {tags.map((t) => <span key={t} className={styles.tag}>{t}</span>)}
                </span>
              </>
            )}
          </div> */}
        </div>
        <button className={styles.editBtn} onClick={() => onNav("edit-decision", { decision })}>
          <FaEdit /> Edit Decision
        </button>
      </div>

      {/* Tab bar */}
      <div className={styles.tabBar}>
        {TABS.map((t) => (
          <button
            key={t.key}
            className={`${styles.tab} ${activeTab === t.key ? styles.tabActive : ""}`}
            onClick={() => setActiveTab(t.key)}
          >
            {t.key === "decisionNote" && <FaStickyNote style={{ marginRight:"5px", fontSize:"11px" }} />}
            {t.label}
          </button>
        ))}
      </div>

      {/* -- TAB: OVERVIEW -- */}
      {activeTab === "overview" && (
        <div className={styles.tabContent}>
          <div className={styles.overviewGrid}>

            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.cardTitle}>Description</span>
                {descHistory.length > 1 && (
                  <button className={styles.historyLink} onClick={() => setActiveTab("descHistory")}>
                    <FaHistory /> {descHistory.length} versions
                  </button>
                )}
              </div>
              <p className={styles.descText}>{decision.description || "No description provided."}</p>
            </div>

            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.cardTitle}>Stakeholders</span>
              </div>
              <div className={styles.stakeholderSection}>
                <span className={styles.stakeholderLabel}>Viewers / Contributors</span>
                <div className={styles.stakeholderList}>
                  {assignedUsers.length === 0 && <span className={styles.none}>None assigned</span>}
                  {assignedUsers.map((uid,i) => (
                    <div key={i} className={styles.stakeholderChip}>
                      <Avatar name={uid.name||uid} color={uid.color} />
                      <span>{uid.name||uid}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className={styles.stakeholderSection} style={{ marginTop:16 }}>
                <span className={styles.stakeholderLabel}>Approvers</span>
                <div className={styles.stakeholderList}>
                  {approvers.length === 0 && <span className={styles.none}>None assigned</span>}
                  {approvers.map((uid,i) => (
                    <div key={i} className={styles.stakeholderChip}>
                      <FaCheckCircle className={styles.approverIcon} />
                      <Avatar name={uid.name||uid} color={uid.color} />
                      <span>{uid.name||uid}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.cardTitle}>Details</span>
              </div>
              <div className={styles.infoGrid}>
                {[
                  ["Status",               decision.status || "Pending"],
                  ["Priority",             decision.priority || "Medium"],
                  ["Activity",             decision.activity || ""],
                  ["Created by",           decision.createdByName || ""],
                  ["Created",              fmtDate(decision.createdAt)],
                  ["Documents",            docs.length],
                  ["Supporting Documents", supportingDocs.length],
                ].map(([k,v]) => (
                  <div key={k} className={styles.infoRow}>
                    <span className={styles.infoKey}>{k}</span>
                    <span className={styles.infoVal}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* -- TAB: DECISION NOTE  full-width PDF -- */}
      {activeTab === "decisionNote" && (
        <DecisionNoteTab doc={decisionNoteDoc} />
      )}

      {/* -- TAB: DOCUMENTS -- */}
      {activeTab === "documents" && (
        <div className={styles.tabContent}>
          {docs.length === 0 ? (
            <div className={styles.emptyState}>
              <FaFile className={styles.emptyIcon} />
              <p>No documents attached to this decision.</p>
            </div>
          ) : (
            <div className={styles.docHistList}>
              {docs.map((doc) => (
                <DocHistoryRow key={doc.id} doc={doc} allUsers={allUsers} onPreview={setPreviewDoc} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* -- TAB: SUPPORTING DOCUMENTS -- */}
      {activeTab === "supportingDocs" && (
        <div className={styles.tabContent}>
          {supportingDocs.length === 0 ? (
            <div className={styles.emptyState}>
              <FaFile className={styles.emptyIcon} />
              <p>No supporting documents attached to this decision.</p>
            </div>
          ) : (
            <div className={styles.docHistList}>
              {supportingDocs.map((doc) => (
                <DocHistoryRow key={doc.id} doc={doc} allUsers={allUsers} onPreview={setPreviewDoc} />
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
}
