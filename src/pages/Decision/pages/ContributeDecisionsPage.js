import React, { useEffect, useRef, useState } from "react";
import { tasksAPI, usersAPI, commentsAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import styles from "./TasksPage.module.css";
import detailStyles from "./TaskDetailPage.module.css";
import {
  FaSearch,
  FaArrowLeft,
  FaFilter,
  FaUpload,
  FaFilePdf,
  FaFileWord,
  FaFileImage,
  FaFileAlt,
  FaTrash,
  FaDownload,
  FaEye,
  FaUser,
  FaTag,
  FaCalendarAlt,
  FaExclamationCircle,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,FaExternalLinkAlt,
} from "react-icons/fa";

/* ---------------------------------------------
   Constants
--------------------------------------------- */
const STATUS_COLOR = {
  Approved: "#10b981",
  "In Review": "#f59e0b",
  Pending: "#6366f1",
  Rejected: "#ef4444",
};

const STATUS_ICON = {
  Approved: FaCheckCircle,
  "In Review": FaClock,
  Pending: FaExclamationCircle,
  Rejected: FaTimesCircle,
};

const PRIORITY_BG = {
  Critical: "#ef4444",
  High: "#f59e0b",
  Medium: "#6366f1",
  Low: "#10b981",
};

const FILTERS = ["All", "Pending", "In Review", "Approved"];

const MONTH_NAMES = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

/* ---------------------------------------------
   Helper: generate a blob URL from HTML string
--------------------------------------------- */
function makeBlobUrl(htmlContent) {
  const blob = new Blob([htmlContent], { type: "text/html" });
  return URL.createObjectURL(blob);
}

/* ---------------------------------------------
   Sample document factory  Base Docs
--------------------------------------------- */
function createSampleBaseDocs() {
  const doc1Html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Decision Charter  Q2 2025</title>
  <style>body{font-family:Georgia,serif;max-width:780px;margin:40px auto;padding:32px;color:#1f2937;line-height:1.75}
  h1{font-size:1.8rem;color:#6366f1;border-bottom:2px solid #6366f1;padding-bottom:12px}
  h2{font-size:1.2rem;margin-top:32px;color:#374151}
  p{margin:10px 0}table{width:100%;border-collapse:collapse;margin-top:16px}
  th{background:#6366f1;color:#fff;padding:10px 14px;text-align:left}
  td{padding:10px 14px;border-bottom:1px solid #e5e7eb}tr:nth-child(even){background:#f9fafb}
  .badge{display:inline-block;padding:3px 10px;border-radius:20px;font-size:12px;font-weight:600;background:#6366f118;color:#6366f1}</style>
  </head><body>
  <h1>?? Decision Charter  Q2 2025</h1>
  <p><strong>Document Type:</strong> Base Document &nbsp;|&nbsp; <strong>Version:</strong> 1.0 &nbsp;|&nbsp; <strong>Status:</strong> <span class="badge">Active</span></p>
  <h2>1. Purpose</h2>
  <p>This charter defines the governance framework for all strategic decisions undertaken during Q2 2025. It outlines the roles, responsibilities, and approval workflows applicable to cross-functional initiatives.</p>
  <h2>2. Decision Scope</h2>
  <table><tr><th>Area</th><th>Owner</th><th>Approval Required</th></tr>
  <tr><td>Budget Allocation</td><td>Finance</td><td>CFO + CEO</td></tr>
  <tr><td>Vendor Onboarding</td><td>Procurement</td><td>VP Operations</td></tr>
  <tr><td>Product Roadmap</td><td>Product</td><td>CPO + Board</td></tr>
  <tr><td>Hiring Plan</td><td>HR</td><td>CHRO</td></tr></table>
  <h2>3. Review Cadence</h2>
  <p>All decisions logged in this system must be reviewed on a bi-weekly basis by the relevant committee. Escalations to the executive team occur within 48 hours of a "Rejected" status being assigned.</p>
  <h2>4. Signatories</h2>
  <p>This charter has been reviewed and accepted by the Leadership Council on <strong>April 1, 2025</strong>.</p>
  </body></html>`;

  const doc2Html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Risk Assessment Matrix</title>
  <style>body{font-family:'Segoe UI',sans-serif;max-width:780px;margin:40px auto;padding:32px;color:#1f2937;line-height:1.7}
  h1{font-size:1.8rem;color:#ef4444;border-bottom:2px solid #ef4444;padding-bottom:12px}
  h2{font-size:1.1rem;margin-top:28px;color:#374151}
  table{width:100%;border-collapse:collapse;margin-top:14px}
  th{background:#ef4444;color:#fff;padding:10px 14px;text-align:left}
  td{padding:10px 14px;border-bottom:1px solid #e5e7eb}tr:nth-child(even){background:#fef2f2}
  .high{color:#ef4444;font-weight:700}.med{color:#f59e0b;font-weight:700}.low{color:#10b981;font-weight:700}</style>
  </head><body>
  <h1>?? Risk Assessment Matrix</h1>
  <p><strong>Prepared by:</strong> Risk & Compliance Team &nbsp;|&nbsp; <strong>Date:</strong> March 28, 2025</p>
  <h2>Identified Risks</h2>
  <table><tr><th>Risk ID</th><th>Description</th><th>Likelihood</th><th>Impact</th><th>Level</th></tr>
  <tr><td>R-001</td><td>Regulatory non-compliance in new markets</td><td>Medium</td><td>High</td><td class="high">HIGH</td></tr>
  <tr><td>R-002</td><td>Vendor delivery delays affecting timeline</td><td>High</td><td>Medium</td><td class="med">MEDIUM</td></tr>
  <tr><td>R-003</td><td>Data privacy breach during migration</td><td>Low</td><td>Critical</td><td class="high">HIGH</td></tr>
  <tr><td>R-004</td><td>Budget overrun due to scope creep</td><td>Medium</td><td>Medium</td><td class="med">MEDIUM</td></tr>
  <tr><td>R-005</td><td>Key personnel unavailability</td><td>Low</td><td>Low</td><td class="low">LOW</td></tr></table>
  <h2>Mitigation Plan</h2>
  <p>Each HIGH-rated risk has a dedicated mitigation owner and will be reviewed at every steering committee meeting. A contingency budget of 12% has been reserved for risk events.</p>
  </body></html>`;

  return [
    {
      id: "sample-base-1",
      name: "Decision_Charter_Q2_2025.pdf",
      url: makeBlobUrl(doc1Html),
      sizeLabel: "248 KB",
      uploadedAt: "Apr 1",
    },
    {
      id: "sample-base-2",
      name: "Risk_Assessment_Matrix.docx",
      url: makeBlobUrl(doc2Html),
      sizeLabel: "115 KB",
      uploadedAt: "Apr 3",
    },
  ];
}

/* ---------------------------------------------
   Sample document factory  Supporting Docs
--------------------------------------------- */
function createSampleSupportingDocs() {
  const doc3Html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Stakeholder Feedback Summary</title>
  <style>body{font-family:'Segoe UI',sans-serif;max-width:780px;margin:40px auto;padding:32px;color:#1f2937;line-height:1.75}
  h1{font-size:1.8rem;color:#10b981;border-bottom:2px solid #10b981;padding-bottom:12px}
  h2{font-size:1.1rem;margin-top:28px;color:#374151}
  .card{background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:16px 20px;margin:12px 0}
  .author{font-weight:700;color:#10b981;margin-bottom:4px}.quote{font-style:italic;color:#374151}
  .rating{font-size:13px;color:#6b7280;margin-top:6px}</style>
  </head><body>
  <h1>?? Stakeholder Feedback Summary</h1>
  <p><strong>Compiled by:</strong> Strategy Office &nbsp;|&nbsp; <strong>Round:</strong> Q1 Review &nbsp;|&nbsp; <strong>Responses:</strong> 14</p>
  <h2>Key Themes</h2>
  <p>The majority of stakeholders expressed strong support for the proposed decision framework, citing improved accountability and traceability as primary benefits.</p>
  <h2>Selected Responses</h2>
  <div class="card"><div class="author">Sarah K.  Head of Finance</div>
  <div class="quote">"The new workflow reduces our approval cycle from 10 days to under 3. This is a significant operational gain."</div>
  <div class="rating">?????  Strongly Agrees</div></div>
  <div class="card"><div class="author">Marcus T.  VP Engineering</div>
  <div class="quote">"I appreciate the transparency the platform brings. We can now track who approved what and when, which is crucial for audits."</div>
  <div class="rating">????  Agrees</div></div>
  <div class="card"><div class="author">Priya M.  Legal Counsel</div>
  <div class="quote">"My team needs more granular role permissions before we can fully adopt this for compliance-related decisions."</div>
  <div class="rating">???  Neutral with Reservations</div></div>
  <h2>Next Steps</h2>
  <p>The feedback has been categorized into 3 action items assigned to Product and Engineering teams for resolution in Sprint 22.</p>
  </body></html>`;

  const doc4Html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Market Analysis Report</title>
  <style>body{font-family:Georgia,serif;max-width:780px;margin:40px auto;padding:32px;color:#1f2937;line-height:1.75}
  h1{font-size:1.8rem;color:#f59e0b;border-bottom:2px solid #f59e0b;padding-bottom:12px}
  h2{font-size:1.15rem;margin-top:28px;color:#374151}
  .stat{display:inline-block;background:#fffbeb;border:1px solid #fde68a;border-radius:8px;padding:12px 20px;margin:8px 8px 8px 0;text-align:center}
  .stat-val{font-size:1.8rem;font-weight:800;color:#f59e0b;display:block}
  .stat-lbl{font-size:12px;color:#6b7280}
  table{width:100%;border-collapse:collapse;margin-top:14px}
  th{background:#f59e0b;color:#fff;padding:10px 14px;text-align:left}
  td{padding:10px 14px;border-bottom:1px solid #e5e7eb}tr:nth-child(even){background:#fffbeb}</style>
  </head><body>
  <h1>?? Market Analysis Report  Q1 2025</h1>
  <p><strong>Prepared by:</strong> Business Intelligence Unit &nbsp;|&nbsp; <strong>Date:</strong> March 15, 2025</p>
  <h2>Executive Summary</h2>
  <p>The competitive landscape has shifted significantly in Q1 2025, driven by three major industry entrants and an 18% YoY growth in the target market segment.</p>
  <h2>Key Metrics</h2>
  <div class="stat"><span class="stat-val">$4.2B</span><span class="stat-lbl">Total Addressable Market</span></div>
  <div class="stat"><span class="stat-val">18%</span><span class="stat-lbl">YoY Growth Rate</span></div>
  <div class="stat"><span class="stat-val">3</span><span class="stat-lbl">New Competitors</span></div>
  <div class="stat"><span class="stat-val">67%</span><span class="stat-lbl">Customer Satisfaction</span></div>
  <h2>Competitive Landscape</h2>
  <table><tr><th>Competitor</th><th>Market Share</th><th>Key Differentiator</th><th>Threat Level</th></tr>
  <tr><td>Nexus Corp</td><td>22%</td><td>AI-driven automation</td><td>High</td></tr>
  <tr><td>Veritas Solutions</td><td>15%</td><td>Price leadership</td><td>Medium</td></tr>
  <tr><td>Orbit Systems</td><td>8%</td><td>Niche vertical focus</td><td>Low</td></tr></table>
  <h2>Recommendation</h2>
  <p>Based on the analysis, we recommend accelerating our mid-market penetration strategy and investing in product differentiation to counter the Nexus Corp threat over the next two quarters.</p>
  </body></html>`;

  return [
    {
      id: "sample-supporting-1",
      name: "Stakeholder_Feedback_Summary.pdf",
      url: makeBlobUrl(doc3Html),
      sizeLabel: "189 KB",
      uploadedAt: "Apr 5",
    },
    {
      id: "sample-supporting-2",
      name: "Market_Analysis_Q1_2025.docx",
      url: makeBlobUrl(doc4Html),
      sizeLabel: "302 KB",
      uploadedAt: "Apr 7",
    },
  ];
}

/* ---------------------------------------------
   Decision Note sample HTML (the "PDF" shown inline)
    pulled from the same Decision Charter content
--------------------------------------------- */
function createDecisionNoteDoc() {
  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Decision Note  Q2 2025</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: Georgia, serif;
      background: #f8f9ff;
      color: #1f2937;
      line-height: 1.75;
      padding: 0;
    }
    .cover {
      background: linear-gradient(135deg, #6366f1 0%, #818cf8 100%);
      color: #fff;
      padding: 48px 56px 40px;
    }
    .cover-label {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      opacity: 0.8;
      margin-bottom: 12px;
    }
    .cover-title {
      font-size: 2rem;
      font-weight: 800;
      line-height: 1.2;
      margin-bottom: 10px;
    }
    .cover-sub {
      font-size: 14px;
      opacity: 0.85;
    }
    .cover-meta {
      display: flex;
      gap: 32px;
      margin-top: 32px;
      flex-wrap: wrap;
    }
    .cover-meta-item { font-size: 13px; opacity: 0.9; }
    .cover-meta-item strong { display: block; font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.7; margin-bottom: 2px; }
    .body { max-width: 860px; margin: 0 auto; padding: 40px 56px 60px; }
    .section { margin-bottom: 36px; }
    .section-title {
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #6366f1;
      border-left: 3px solid #6366f1;
      padding-left: 10px;
      margin-bottom: 14px;
    }
    p { font-size: 14px; color: #374151; margin-bottom: 10px; }
    .decision-box {
      background: #eef2ff;
      border: 1px solid #c7d2fe;
      border-radius: 10px;
      padding: 18px 22px;
      margin-bottom: 10px;
    }
    .decision-box p { color: #3730a3; font-weight: 600; margin: 0; }
    table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 13px; }
    th { background: #6366f1; color: #fff; padding: 10px 14px; text-align: left; font-weight: 600; }
    td { padding: 10px 14px; border-bottom: 1px solid #e5e7eb; color: #374151; }
    tr:nth-child(even) td { background: #f5f5ff; }
    .tag {
      display: inline-block;
      background: #eef2ff;
      color: #6366f1;
      border-radius: 20px;
      padding: 3px 12px;
      font-size: 12px;
      font-weight: 600;
      margin: 3px 4px 3px 0;
    }
    .risk-high { color: #ef4444; font-weight: 700; }
    .risk-med  { color: #f59e0b; font-weight: 700; }
    .risk-low  { color: #10b981; font-weight: 700; }
    .signature-row {
      display: flex;
      gap: 48px;
      margin-top: 32px;
      flex-wrap: wrap;
    }
    .sig {
      flex: 1;
      min-width: 160px;
      border-top: 1.5px solid #d1d5db;
      padding-top: 10px;
      font-size: 12px;
      color: #6b7280;
    }
    .sig strong { display: block; color: #111827; font-size: 13px; margin-bottom: 2px; }
    .watermark {
      text-align: center;
      margin-top: 40px;
      font-size: 11px;
      color: #c7c7e0;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }
  </style>
</head>
<body>

  <!-- Cover Banner -->
  <div class="cover">
    <div class="cover-label">Official Decision Note</div>
    <div class="cover-title">Decision Charter  Q2 2025</div>
    <div class="cover-sub">Governance Framework for Strategic Cross-Functional Decisions</div>
    <div class="cover-meta">
      <div class="cover-meta-item"><strong>Version</strong>1.0  Final</div>
      <div class="cover-meta-item"><strong>Issued</strong>April 1, 2025</div>
      <div class="cover-meta-item"><strong>Status</strong>Active</div>
      <div class="cover-meta-item"><strong>Classification</strong>Internal</div>
    </div>
  </div>

  <div class="body">

    <!-- Executive Summary -->
    <div class="section">
      <div class="section-title">Executive Summary</div>
      <div class="decision-box">
        <p>The Leadership Council has formally approved the Q2 2025 Decision Charter, establishing a unified governance framework for all cross-functional strategic decisions effective April 1, 2025.</p>
      </div>
      <p>This document records the rationale, scope, and binding commitments agreed upon by all senior stakeholders during the Q1 planning cycle. It supersedes all informal approval processes previously in use.</p>
    </div>

    <!-- Decision Scope -->
    <div class="section">
      <div class="section-title">Decision Scope &amp; Ownership</div>
      <table>
        <tr><th>Area</th><th>Responsible Owner</th><th>Approval Authority</th><th>Timeline</th></tr>
        <tr><td>Budget Allocation</td><td>Finance</td><td>CFO + CEO</td><td>Bi-weekly</td></tr>
        <tr><td>Vendor Onboarding</td><td>Procurement</td><td>VP Operations</td><td>Weekly</td></tr>
        <tr><td>Product Roadmap</td><td>Product</td><td>CPO + Board</td><td>Monthly</td></tr>
        <tr><td>Hiring Plan</td><td>HR</td><td>CHRO</td><td>Bi-weekly</td></tr>
        <tr><td>Compliance &amp; Legal</td><td>Legal</td><td>General Counsel</td><td>Ad hoc</td></tr>
      </table>
    </div>

    <!-- Risk Considerations -->
    <div class="section">
      <div class="section-title">Risk Considerations</div>
      <table>
        <tr><th>Risk</th><th>Likelihood</th><th>Impact</th><th>Level</th></tr>
        <tr><td>Regulatory non-compliance</td><td>Medium</td><td>High</td><td class="risk-high">HIGH</td></tr>
        <tr><td>Vendor delivery delays</td><td>High</td><td>Medium</td><td class="risk-med">MEDIUM</td></tr>
        <tr><td>Data privacy breach</td><td>Low</td><td>Critical</td><td class="risk-high">HIGH</td></tr>
        <tr><td>Budget overrun</td><td>Medium</td><td>Medium</td><td class="risk-med">MEDIUM</td></tr>
        <tr><td>Key personnel loss</td><td>Low</td><td>Low</td><td class="risk-low">LOW</td></tr>
      </table>
    </div>

    <!-- Key Decisions Recorded -->
    <div class="section">
      <div class="section-title">Key Decisions Recorded</div>
      <p>The following binding decisions were ratified at the Leadership Council session on April 1, 2025:</p>
      <p>? Approval of a 12% contingency budget reserve for all HIGH-rated risk events.<br>
         ? Mandatory bi-weekly reviews for all decisions classified under Budget and HR.<br>
         ? 48-hour escalation rule for any decision reaching "Rejected" status.<br>
         ? Full adoption of this digital decision management platform by May 1, 2025.</p>
    </div>

    <!-- Tags -->
    <div class="section">
      <div class="section-title">Classification Tags</div>
      <span class="tag">Governance</span>
      <span class="tag">Q2 2025</span>
      <span class="tag">Strategic</span>
      <span class="tag">Cross-Functional</span>
      <span class="tag">Approved</span>
      <span class="tag">Finance</span>
      <span class="tag">Risk</span>
    </div>

    <!-- Signatories -->
    <div class="section">
      <div class="section-title">Signatories</div>
      <p>This decision note has been reviewed, verified, and accepted by the following Leadership Council members:</p>
      <div class="signature-row">
        <div class="sig"><strong>Alexandra R.</strong>Chief Executive Officer</div>
        <div class="sig"><strong>James L.</strong>Chief Financial Officer</div>
        <div class="sig"><strong>Priya M.</strong>General Counsel</div>
        <div class="sig"><strong>David K.</strong>VP Operations</div>
      </div>
    </div>

    <div class="watermark">Confidential · For Internal Use Only · Decision Management System</div>
  </div>

</body>
</html>`;

  return {
    id: "decision-note-doc",
    name: "Decision_Note_Q2_2025.pdf",
    url: makeBlobUrl(html),
    sizeLabel: "312 KB",
    uploadedAt: "Apr 1",
  };
}
const fmt = (iso) => {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleString("en-GB", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
};
/* ---------------------------------------------
   Helper: file-type icon
--------------------------------------------- */
function FileIcon({ name }) {
  const ext = (name || "").split(".").pop().toLowerCase();
  if (ext === "pdf")
    return <FaFilePdf style={{ color: "#ef4444", fontSize: "20px" }} />;
  if (["doc", "docx"].includes(ext))
    return <FaFileWord style={{ color: "#3b82f6", fontSize: "20px" }} />;
  if (["png", "jpg", "jpeg", "gif", "webp"].includes(ext))
    return <FaFileImage style={{ color: "#10b981", fontSize: "20px" }} />;
  return <FaFileAlt style={{ color: "#6366f1", fontSize: "20px" }} />;
}

/* ---------------------------------------------
   Overview Panel
--------------------------------------------- */
function OverviewPanel({ task, users }) {
  const getUser = (id) => users.find((u) => u.id === id);
  const assignedUsers = task.assignedUsers?.map((id) => getUser(id)).filter(Boolean) ?? [];
  const creator = getUser(task.createdBy);
  const StatusIcon = STATUS_ICON[task.status] ?? FaExclamationCircle;

  const metaCard = (icon, label, value, accent = "#6366f1") => (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "14px",
        padding: "16px 20px",
        borderRadius: "12px",
        background: "rgba(99,102,241,0.04)",
        border: "1px solid rgba(99,102,241,0.10)",
      }}
    >
      <span
        style={{
          width: "36px",
          height: "36px",
          borderRadius: "9px",
          background: `${accent}18`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: accent,
          fontSize: "15px",
          flexShrink: 0,
        }}
      >
        {icon}
      </span>
      <div>
        <p style={{ margin: 0, fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#9ca3af" }}>{label}</p>
        <p style={{ margin: "3px 0 0 0", fontSize: "14px", fontWeight: 600, color: "#1f2937" }}>{value}</p>
      </div>
    </div>
  );

  return (
    <div
      style={{
        overflowY: "auto",
        height: "calc(100vh - 320px)",
        paddingRight: "6px",
        scrollbarWidth: "thin",
        scrollbarColor: "#c7c7e0 transparent",
      }}
    >
      {/* Description block */}
      <div
        style={{
          padding: "22px 24px",
          borderRadius: "14px",
          background: "rgba(99,102,241,0.05)",
          border: "1px solid rgba(99,102,241,0.12)",
          marginBottom: "20px",
        }}
      >
        <p style={{ margin: "0 0 8px 0", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#9ca3af" }}>
          Decision Description
        </p>
        <p style={{ margin: 0, fontSize: "14px", color: "#374151", lineHeight: 1.7 }}>
          {task.description || "No description provided for this decision."}
        </p>
      </div>

      {/* Meta grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: "12px",
          marginBottom: "20px",
        }}
      >
        {metaCard(
          <StatusIcon />,
          "Status",
          task.status,
          STATUS_COLOR[task.status]
        )}
        {metaCard(
          <FaExclamationCircle />,
          "Priority",
          task.priority,
          PRIORITY_BG[task.priority]
        )}
        {metaCard(
          <FaCalendarAlt />,
          "Created On",
          new Date(task.createdAt).toLocaleDateString("en-US", {
            month: "long", day: "numeric", year: "numeric",
          }),
          "#6366f1"
        )}
        {metaCard(
          <FaUser />,
          "Created By",
          creator?.name ?? "Unknown",
          "#10b981"
        )}
        {metaCard(
          <FaFileAlt />,
          "Activity",
          task.activity ?? "",
          "#f59e0b"
        )}
      </div>

      {/* Assigned Users */}
      {assignedUsers.length > 0 && (
        <div
          style={{
            padding: "20px 24px",
            borderRadius: "14px",
            background: "rgba(16,185,129,0.04)",
            border: "1px solid rgba(16,185,129,0.12)",
            marginBottom: "20px",
          }}
        >
          <p style={{ margin: "0 0 14px 0", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#9ca3af" }}>
            Assigned Members
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {assignedUsers.map((u) => (
              <div
                key={u.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "8px 14px 8px 8px",
                  borderRadius: "40px",
                  background: "#fff",
                  border: "1px solid #e5e7eb",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                }}
              >
                <div
                  style={{
                    width: "30px",
                    height: "30px",
                    borderRadius: "50%",
                    background: u.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#fff",
                    flexShrink: 0,
                  }}
                >
                  {u.avatar}
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: "13px", fontWeight: 600, color: "#1f2937" }}>{u.name}</p>
                  <p style={{ margin: 0, fontSize: "11px", color: "#9ca3af" }}>{u.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tags */}
      {task.tags?.length > 0 && (
        <div
          style={{
            padding: "18px 24px",
            borderRadius: "14px",
            background: "rgba(99,102,241,0.04)",
            border: "1px solid rgba(99,102,241,0.10)",
          }}
        >
          <p style={{ margin: "0 0 12px 0", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#9ca3af", display: "flex", alignItems: "center", gap: "6px" }}>
            <FaTag /> Tags
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {task.tags.map((t) => (
              <span
                key={t}
                style={{
                  display: "inline-block",
                  padding: "4px 14px",
                  borderRadius: "20px",
                  background: "rgba(99,102,241,0.1)",
                  color: "#6366f1",
                  fontSize: "12px",
                  fontWeight: 600,
                  border: "1px solid rgba(99,102,241,0.18)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------
   Decision Note Panel  inline PDF/doc viewer
--------------------------------------------- */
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

/* ---------------------------------------------
   Reusable Documents Panel
--------------------------------------------- */
function DocumentsPanel({ docs, onUpload, onRemove, label }) {
  const inputRef = useRef(null);

  const handleFiles = (e) => {
    const files = Array.from(e.target.files);
    if (files.length) onUpload(files);
    e.target.value = "";
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    if (files.length) onUpload(files);
  };

  const handleDragOver = (e) => e.preventDefault();

  const handleView = (doc) => {
    window.open(doc.url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "24px",
        alignItems: "flex-start",
        height: "calc(100vh - 320px)",
      }}
    >
      {/* -- LEFT: file list -- */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          height: "100%",
          paddingRight: "6px",
          scrollbarWidth: "thin",
          scrollbarColor: "#c7c7e0 transparent",
        }}
      >
        {docs.length === 0 ? (
          <div className={detailStyles.emptyState}>
            <span className={detailStyles.emptyIcon}><FaFileAlt /></span>
            <p>No {label.toLowerCase()} uploaded yet.</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {docs.map((doc) => (
              <div
                key={doc.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 16px",
                  borderRadius: "12px",
                  background: "rgba(99,102,241,0.04)",
                  border: "1px solid rgba(99,102,241,0.12)",
                }}
              >
                <span style={{ flexShrink: 0 }}>
                  <FileIcon name={doc.name} />
                </span>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "13px",
                      fontWeight: 600,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {doc.name}
                  </p>
                  <p style={{ margin: "2px 0 0 0", fontSize: "11px", color: "#9ca3af" }}>
                    {doc.sizeLabel} · {doc.uploadedAt}
                  </p>
                </div>

                <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
                  <button
                    onClick={() => handleView(doc)}
                    title="View Document"
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: "#6366f1", background: "rgba(99,102,241,0.1)",
                      borderRadius: "6px", padding: "6px 8px", border: "none", cursor: "pointer",
                    }}
                  >
                    <FaEye />
                  </button>

                  <a
                    href={doc.url}
                    download={doc.name}
                    title="Download"
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: "#10b981", background: "rgba(16,185,129,0.1)",
                      borderRadius: "6px", padding: "6px 8px", textDecoration: "none",
                    }}
                  >
                    <FaDownload />
                  </a>

                  <button
                    onClick={() => onRemove(doc.id)}
                    title="Delete Document"
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: "#ef4444", background: "rgba(239,68,68,0.08)",
                      borderRadius: "6px", padding: "6px 8px", border: "none", cursor: "pointer",
                    }}
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* -- RIGHT: upload area -- */}
      <div style={{ width: "360px", flexShrink: 0 }}>
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onClick={() => inputRef.current?.click()}
          style={{
            border: "2px dashed rgba(99,102,241,0.35)",
            borderRadius: "14px",
            padding: "36px 24px",
            textAlign: "center",
            cursor: "pointer",
            background: "rgba(99,102,241,0.03)",
            transition: "border-color 0.15s, background 0.15s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#6366f1")}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(99,102,241,0.35)")}
        >
          <FaUpload style={{ fontSize: "28px", color: "#6366f1", marginBottom: "12px" }} />
          <p style={{ margin: "0 0 4px 0", fontSize: "14px", fontWeight: 600, color: "#374151" }}>
            Upload {label}
          </p>
          <p style={{ margin: 0, fontSize: "12px", color: "#9ca3af" }}>
            Drag &amp; drop or click to browse
          </p>
          <p style={{ margin: "10px 0 0 0", fontSize: "11px", color: "#d1d5db" }}>
            PDF, Word, Images and more · Multiple files allowed
          </p>
          <input ref={inputRef} type="file" multiple style={{ display: "none" }} onChange={handleFiles} />
        </div>

        {docs.length > 0 && (
          <div
            style={{
              marginTop: "14px",
              padding: "12px 16px",
              borderRadius: "10px",
              background: "rgba(16,185,129,0.07)",
              border: "1px solid rgba(16,185,129,0.18)",
            }}
          >
            <p style={{ margin: 0, fontSize: "12px", color: "#10b981", fontWeight: 600 }}>
              {docs.length} file{docs.length > 1 ? "s" : ""} uploaded
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------
   Main Page
--------------------------------------------- */
export default function ContributeDecisionsPage({ onNav }) {
  const { user } = useAuth();

  /* list state */
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  /* month/year filter state */
  const now = new Date();
  const [showMonthFilter, setShowMonthFilter] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());
  const [monthFilterActive, setMonthFilterActive] = useState(true);
  const [tempMonth, setTempMonth] = useState(now.getMonth() + 1);
  const [tempYear, setTempYear] = useState(now.getFullYear());
  const filterDropdownRef = useRef(null);

  /* detail / comments state */
  const [selectedTask, setSelectedTask] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [posting, setPosting] = useState(false);
  const [commentsLoading, setCommentsLoading] = useState(false);

  /* tab + document state */
  const [activeTab, setActiveTab] = useState("overview");
  const [baseDocs, setBaseDocs] = useState(() => createSampleBaseDocs());
  const [supportingDocs, setSupportingDocs] = useState(() => createSampleSupportingDocs());

  /* decision note doc  one static sample, read-only */
  const [decisionNoteDoc] = useState(() => createDecisionNoteDoc());

  /* -- initial load -- */
  useEffect(() => {
    Promise.all([tasksAPI.getAll(), usersAPI.getAll()]).then(([t, u]) => {
      setTasks(t);
      setUsers(u);
      setLoading(false);
    });
  }, []);

  /* -- close month filter dropdown on outside click -- */
  useEffect(() => {
    if (!showMonthFilter) return;
    const handler = (e) => {
      if (filterDropdownRef.current && !filterDropdownRef.current.contains(e.target))
        setShowMonthFilter(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [showMonthFilter]);

  /* -- reset tab + docs when switching tasks -- */
  useEffect(() => {
    setActiveTab("overview");
    setBaseDocs(createSampleBaseDocs());
    setSupportingDocs(createSampleSupportingDocs());
  }, [selectedTask?.id]);

  /* -- helpers -- */
  const getUser = (id) => users.find((u) => u.id === id);

  const availableYears = [
    ...new Set(tasks.map((t) => new Date(t.createdAt).getFullYear())),
  ].sort((a, b) => b - a);

  /* -- month filter handlers -- */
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

  /* -- select task ? fetch comments -- */
  const handleSelectTask = async (task) => {
    setCommentsLoading(true);
    setSelectedTask(task);
    const c = await commentsAPI.getByTask(task.id);
    setComments(c);
    setCommentsLoading(false);
  };

  /* -- post comment -- */
  const handleComment = async () => {
    if (!commentText.trim()) return;
    setPosting(true);
    const c = await commentsAPI.add(selectedTask.id, user.id, commentText);
    setComments((prev) => [...prev, c]);
    setCommentText("");
    setPosting(false);
  };

  /* -- document helpers -- */
  const buildDocEntries = (files) =>
    files.map((file) => ({
      id: `${Date.now()}-${Math.random()}`,
      name: file.name,
      url: URL.createObjectURL(file),
      sizeLabel:
        file.size > 1024 * 1024
          ? `${(file.size / 1024 / 1024).toFixed(1)} MB`
          : `${(file.size / 1024).toFixed(0)} KB`,
      uploadedAt: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    }));

  const handleUploadBase = (files) =>
    setBaseDocs((prev) => [...prev, ...buildDocEntries(files)]);
  const handleRemoveBase = (id) =>
    setBaseDocs((prev) => prev.filter((d) => d.id !== id));
  const handleUploadSupporting = (files) =>
    setSupportingDocs((prev) => [...prev, ...buildDocEntries(files)]);
  const handleRemoveSupporting = (id) =>
    setSupportingDocs((prev) => prev.filter((d) => d.id !== id));

  const canComment =
    selectedTask?.assignedUsers?.includes(user?.id) ||
    selectedTask?.createdBy === user?.id;

  /* -- filtered task list -- */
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

  /* ------------------------------------------
     LOADING
  ------------------------------------------ */
  if (loading)
    return (
      <div className={styles.loader}>
        <span className={styles.spin} />
      </div>
    );

  /* ------------------------------------------
     DETAIL VIEW
  ------------------------------------------ */
  if (selectedTask) {
    return (
      <div className={detailStyles.page}>

        {/* Top bar */}
        <div className={detailStyles.topBar}>
          <button
            className={detailStyles.back}
            onClick={() => {
              setSelectedTask(null);
              setComments([]);
              setCommentText("");
            }}
          >
            <FaArrowLeft /> All Decisions
          </button>
          <div className={detailStyles.headerRight}>
            <span
              className={detailStyles.statusBadge}
              style={{
                background: `${STATUS_COLOR[selectedTask.status]}18`,
                color: STATUS_COLOR[selectedTask.status],
              }}
            >
              {selectedTask.status}
            </span>
            <span
              className={detailStyles.priorityBadge}
              style={{ background: PRIORITY_BG[selectedTask.priority] }}
            >
              {selectedTask.priority}
            </span>
          </div>
        </div>

        {/* Title block */}
        <div className={detailStyles.titleBlock}>
          <h1 className={detailStyles.title}>{selectedTask.title}</h1>
        </div>

        {/* -- Tab bar -- */}
        <div className={detailStyles.tabBar}>
          {/* Overview */}
          <button
            className={`${detailStyles.tab} ${activeTab === "overview" ? detailStyles.tabActive : ""}`}
            onClick={() => setActiveTab("overview")}
          >
            Overview
          </button>

          

          {/* Decision Note */}
          <button
            className={`${detailStyles.tab} ${activeTab === "decision-note" ? detailStyles.tabActive : ""}`}
            onClick={() => setActiveTab("decision-note")}
          >
            Decision Note
            <span className={detailStyles.tabBadge}>1</span>
          </button>

          {/* Base Documents */}
          <button
            className={`${detailStyles.tab} ${activeTab === "base-docs" ? detailStyles.tabActive : ""}`}
            onClick={() => setActiveTab("base-docs")}
          >
            Base Documents
            {baseDocs.length > 0 && (
              <span className={detailStyles.tabBadge}>{baseDocs.length}</span>
            )}
          </button>

          {/* Supporting Documents */}
          <button
            className={`${detailStyles.tab} ${activeTab === "supporting-docs" ? detailStyles.tabActive : ""}`}
            onClick={() => setActiveTab("supporting-docs")}
          >
            Supporting Documents
            {supportingDocs.length > 0 && (
              <span className={detailStyles.tabBadge}>{supportingDocs.length}</span>
            )}
          </button>

          {/* Comments */}
          <button
            className={`${detailStyles.tab} ${activeTab === "comments" ? detailStyles.tabActive : ""}`}
            onClick={() => setActiveTab("comments")}
          >
            Comments
            {comments.length > 0 && (
              <span className={detailStyles.tabBadge}>{comments.length}</span>
            )}
          </button>
        </div>

        {/* -- Tab content -- */}
        <div className={detailStyles.tabContent}>
          {commentsLoading ? (
            <div className={detailStyles.loader}>
              <span className={detailStyles.spin} />
            </div>
          ) : (
            <>
              {/* -- OVERVIEW TAB -- */}
              {activeTab === "overview" && (
                <OverviewPanel task={selectedTask} users={users} />
              )}

              {/* -- COMMENTS TAB -- */}
              {activeTab === "comments" && (
                <div
                  style={{
                    display: "flex",
                    gap: "24px",
                    alignItems: "flex-start",
                    height: "calc(100vh - 320px)",
                  }}
                >
                  {/* Left: scrollable comment history */}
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
                              <span className={detailStyles.commentAuthor}>{u?.name}</span>
                              <span className={detailStyles.commentRole}>
                                {u?.role} · {u?.dept}
                              </span>
                            </div>
                            <span className={detailStyles.commentDate}>
                              {new Date(c.createdAt).toLocaleDateString("en-US", {
                                month: "short", day: "numeric",
                                hour: "2-digit", minute: "2-digit",
                              })}
                            </span>
                          </div>
                          <p className={detailStyles.commentText}>{c.text}</p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Right: New Comments form */}
                  <div style={{ width: "360px", flexShrink: 0 }}>
                    {canComment ? (
                      <>
                        <div
                          className={detailStyles.tabBar}
                          style={{ width: "100%", marginBottom: "14px" }}
                        >
                          <button
                            className={`${detailStyles.tab} ${detailStyles.tabActive}`}
                            style={{ pointerEvents: "none", cursor: "default" }}
                          >
                            New Comments
                          </button>
                        </div>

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
                                {posting ? "Posting" : "Post"}
                              </button>
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className={detailStyles.noAccess}>
                        You don't have commenting access to this decision.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* -- DECISION NOTE TAB -- */}
              {activeTab === "decision-note" && (
                <DecisionNoteTab doc={decisionNoteDoc} />
              )}

              {/* -- BASE DOCUMENTS TAB -- */}
              {activeTab === "base-docs" && (
                <DocumentsPanel
                  docs={baseDocs}
                  onUpload={handleUploadBase}
                  onRemove={handleRemoveBase}
                  label="Base Documents"
                />
              )}

              {/* -- SUPPORTING DOCUMENTS TAB -- */}
              {activeTab === "supporting-docs" && (
                <DocumentsPanel
                  docs={supportingDocs}
                  onUpload={handleUploadSupporting}
                  onRemove={handleRemoveSupporting}
                  label="Supporting Documents"
                />
              )}
            </>
          )}
        </div>
      </div>
    );
  }

  /* ------------------------------------------
     LIST VIEW
  ------------------------------------------ */
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.pageTitle}>Contribute Decisions</h1>
          <p className={styles.pageSubtitle}>
            {tasks.length} recorded decisions ·{" "}
            {tasks.filter((t) => t.status === "Approved").length} approved
          </p>
        </div>
      </div>

      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}><FaSearch /></span>
          <input
            className={styles.search}
            placeholder="Search decisions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className={styles.filterRow}>
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`${styles.filterBtn} ${filter === f ? styles.filterActive : ""}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}

          {/* Month / Year filter */}
          <div style={{ position: "relative" }} ref={filterDropdownRef}>
            <button
              onClick={handleOpenFilter}
              title="Filter by Month & Year"
              style={{
                display: "flex", alignItems: "center", gap: "6px",
                padding: "6px 12px", borderRadius: "8px",
                border: monthFilterActive ? "1.5px solid #6366f1" : "1.5px solid transparent",
                background: monthFilterActive ? "rgba(99,102,241,0.12)" : "rgba(255,255,255,0.06)",
                color: monthFilterActive ? "#6366f1" : "inherit",
                cursor: "pointer", fontSize: "13px", fontWeight: 500,
                whiteSpace: "nowrap", transition: "all 0.15s",
              }}
            >
              <FaFilter style={{ fontSize: "11px" }} />
              {monthFilterActive
                ? `${MONTH_NAMES[selectedMonth - 1].slice(0, 3)} ${selectedYear}`
                : "Filter"}
            </button>

            {showMonthFilter && (
              <div
                style={{
                  position: "absolute", top: "calc(100% + 8px)", right: 0, zIndex: 200,
                  background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: "14px",
                  padding: "18px", minWidth: "248px", boxShadow: "0 12px 40px rgba(0,0,0,0.14)",
                }}
              >
                <p style={{ margin: "0 0 14px 0", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#9ca3af" }}>
                  Filter by Period
                </p>

                {/* Year selector */}
                <div style={{ marginBottom: "12px" }}>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: 600, marginBottom: "7px", color: "#374151" }}>
                    Year
                  </label>
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                    {availableYears.map((y) => (
                      <button
                        key={y}
                        onClick={() => setTempYear(y)}
                        style={{
                          padding: "5px 14px", borderRadius: "7px", border: "1.5px solid",
                          borderColor: tempYear === y ? "#6366f1" : "#e5e7eb",
                          background: tempYear === y ? "#6366f1" : "#f9fafb",
                          color: tempYear === y ? "#ffffff" : "#374151",
                          cursor: "pointer", fontSize: "13px",
                          fontWeight: tempYear === y ? 700 : 500, transition: "all 0.12s",
                        }}
                      >
                        {y}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Month selector */}
                <div style={{ marginBottom: "16px" }}>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: 600, marginBottom: "7px", color: "#374151" }}>
                    Month
                  </label>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "5px" }}>
                    {MONTH_NAMES.map((m, i) => {
                      const mn = i + 1;
                      return (
                        <button
                          key={mn}
                          onClick={() => setTempMonth(mn)}
                          style={{
                            padding: "6px 0", borderRadius: "7px", border: "1.5px solid",
                            borderColor: tempMonth === mn ? "#6366f1" : "#e5e7eb",
                            background: tempMonth === mn ? "#6366f1" : "#f9fafb",
                            color: tempMonth === mn ? "#ffffff" : "#374151",
                            cursor: "pointer", fontSize: "12px",
                            fontWeight: tempMonth === mn ? 700 : 500, transition: "all 0.12s",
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
                      flex: 1, padding: "8px 0", borderRadius: "8px", border: "none",
                      background: "#6366f1", color: "#fff", cursor: "pointer",
                      fontSize: "13px", fontWeight: 700, boxShadow: "0 2px 8px rgba(99,102,241,0.35)",
                    }}
                  >
                    Apply
                  </button>
                  <button
                    onClick={handleClearFilter}
                    style={{
                      flex: 1, padding: "8px 0", borderRadius: "8px",
                      border: "1.5px solid #e5e7eb", background: "#f9fafb",
                      color: "#6b7280", cursor: "pointer", fontSize: "13px", fontWeight: 600,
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

      {/* Active month filter indicator */}
      {monthFilterActive && (
        <div
          style={{
            display: "flex", alignItems: "center", gap: "6px",
            marginBottom: "4px", fontSize: "13px", opacity: 0.65,
          }}
        >
          <FaFilter style={{ fontSize: "10px" }} />
          Showing decisions from{" "}
          <strong>{MONTH_NAMES[selectedMonth - 1]} {selectedYear}</strong>
          &nbsp;·&nbsp;
          <span
            onClick={handleClearFilter}
            style={{ color: "#6366f1", cursor: "pointer", textDecoration: "underline", fontWeight: 500 }}
          >
            Show all
          </span>
        </div>
      )}

      {/* Task grid */}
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
          const assignedUsers = task.assignedUsers
            ?.map((id) => getUser(id))
            .filter(Boolean);

          return (
            <div
              key={task.id}
              className={styles.taskCard}
              onClick={() => handleSelectTask(task)}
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
                  <span key={t} className={styles.cardTag}>{t}</span>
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
                    <div className={styles.miniMore}>+{assignedUsers.length - 3}</div>
                  )}
                </div>
                <div className={styles.cardMeta}>
                  <span>
                    {new Date(task.createdAt).toLocaleDateString("en-US", {
                      month: "short", day: "numeric",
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
