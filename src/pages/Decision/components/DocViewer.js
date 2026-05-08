import React, { useState } from "react";
import styles from "./DocViewer.module.css";
import { FaArrowLeft, FaArrowRight, FaDownload, FaTimes } from "react-icons/fa";

const DOC_CONTENT = {
  PDF: {
    pages: [
      { heading: "Executive Summary", body: "This document outlines the strategic decision rationale, resource implications, and expected outcomes for stakeholder review and formal approval." },
      { heading: "Background & Context", body: "Following the board's directive on Q3 strategic realignment, this proposal addresses the identified gap between current operational capabilities and the targeted growth trajectory." },
      { heading: "Proposed Action", body: "Reallocate 15% of existing engineering budget toward AI infrastructure, effective Q4. This includes vendor licensing, infrastructure scaling, and dedicated engineering hours." },
      { heading: "Risk Assessment", body: "Primary risk: timeline slippage due to vendor dependency. Mitigation: dual-vendor strategy with SLA-backed commitments. Secondary risk: team capacity  addressed via phased implementation." },
      { heading: "Financial Impact", body: "Total reallocation: $240,000. Expected ROI within 18 months based on productivity and automation gains. Full financial model available in Appendix B." },
    ],
  },
  DOCX: {
    pages: [
      { heading: "Document Overview", body: "This specification document outlines technical requirements, integration protocols, and acceptance criteria for the proposed system changes." },
      { heading: "Technical Specifications", body: "API endpoints will follow RESTful conventions with OAuth 2.0 authentication. Rate limiting: 1000 req/min per service. SLA: 99.9% uptime per calendar month." },
      { heading: "Implementation Plan", body: "Phase 1: Infrastructure setup (weeks 1-2). Phase 2: Core service migration (weeks 3-5). Phase 3: Testing and validation (week 6). Rollback plan documented separately." },
    ],
  },
  XLSX: {
    pages: [
      { heading: "Financial Model  Sheet 1", body: "Q1 baseline: $1,600,000. Proposed AI budget allocation: $240,000 (15%). Remaining engineering budget: $1,360,000. Net forecast impact: +$180,000 efficiency gain by Q4." },
      { heading: "Cost Breakdown  Sheet 2", body: "Vendor licensing: $80,000. Cloud infrastructure: $60,000. Personnel (dedicated hours): $70,000. Contingency reserve: $30,000. Total: $240,000." },
    ],
  },
  PNG: {
    pages: [
      { heading: "Architecture Diagram", body: "[Visual diagram showing microservices topology, service mesh configuration, and data flow between API Gateway ? Auth Service ? Core Services ? Database clusters.]" },
    ],
  },
};

export default function DocViewer({ doc, onClose }) {
  const [currentPage, setCurrentPage] = useState(0);
  const typeKey = doc.type in DOC_CONTENT ? doc.type : "PDF";
  const content = DOC_CONTENT[typeKey];
  const pages = content.pages;
  const total = pages.length;

  // ? NEW: Force download function
  const handleDownload = async () => {
    try {
      const response = await fetch(doc.url);
      const blob = await response.blob();

      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = doc.name || "file";
      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      window.URL.revokeObjectURL(link.href);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.docMeta}>
            <span className={styles.docType}>{doc.type}</span>
            <div>
              <div className={styles.docName}>{doc.name}</div>
              <div className={styles.docSize}>{doc.size}</div>
            </div>
          </div>
          <div className={styles.headerActions}>
            {/* ? CHANGED: button instead of <a> */}
            <button className={styles.downloadBtn} onClick={handleDownload}>
              <FaDownload /> Download
            </button>
            <button className={styles.closeBtn} onClick={onClose}>
              <FaTimes />
            </button>
          </div>
        </div>

        {/* Page */}
        <div className={styles.viewer}>
          <div className={styles.page}>
            <div className={styles.pageNum}>
              Page {currentPage + 1} of {total}
            </div>
            <h2 className={styles.pageHeading}>
              {pages[currentPage].heading}
            </h2>
            <p className={styles.pageBody}>
              {pages[currentPage].body}
            </p>
            <div className={styles.pageDecor} />
          </div>
        </div>

        {/* Footer */}
        <div className={styles.footer}>
          <button
            className={styles.navBtn}
            onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
            disabled={currentPage === 0}
          >
            <FaArrowLeft /> Prev
          </button>

          <div className={styles.dots}>
            {pages.map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${
                  i === currentPage ? styles.dotActive : ""
                }`}
                onClick={() => setCurrentPage(i)}
              />
            ))}
          </div>

          <button
            className={styles.navBtn}
            onClick={() =>
              setCurrentPage((p) => Math.min(total - 1, p + 1))
            }
            disabled={currentPage === total - 1}
          >
            Next <FaArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}