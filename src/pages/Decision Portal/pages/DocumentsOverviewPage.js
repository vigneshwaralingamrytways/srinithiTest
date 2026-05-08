import React, { useEffect, useState } from "react";
import { tasksAPI, usersAPI, documentsAPI } from "../services/api";
import DocViewer from "../Components/DocViewer";
import styles from "./DocumentsOverviewPage.module.css";
import { FaDownload, FaFile, FaSearch } from "react-icons/fa";

const TYPE_COLOR = { PDF: "#ef4444", XLSX: "#10b981", DOCX: "#6366f1", PNG: "#f59e0b" };

export default function DocumentsOverviewPage() {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [allDocs, setAllDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewerDoc, setViewerDoc] = useState(null);
  const [filterType, setFilterType] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    tasksAPI.getAll().then(async (t) => {
      const u = await usersAPI.getAll();
      const docs = [];
      await Promise.all(
        t.map(async (task) => {
          const d = await documentsAPI.getByTask(task.id);
          d.forEach((doc) => docs.push({ ...doc, taskTitle: task.title, taskActivity: task.activity }));
        })
      );
      setTasks(t);
      setUsers(u);
      setAllDocs(docs);
      setLoading(false);
    });
  }, []);

  const getUser = (id) => users.find((u) => u.id === id);

  const types = ["All", ...Array.from(new Set(allDocs.map((d) => d.type)))];

  const filtered = allDocs.filter((d) => {
    const matchType = filterType === "All" || d.type === filterType;
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.taskTitle?.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  const totalSize = allDocs.reduce((acc, d) => {
    const n = parseFloat(d.size);
    return acc + (isNaN(n) ? 0 : n);
  }, 0);

  if (loading) return <div className={styles.loader}><span className={styles.spin} /></div>;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.pageTitle}>Document Repository</h1>
          <p className={styles.pageSubtitle}>{allDocs.length} documents · {totalSize.toFixed(0)} KB total</p>
        </div>
      </div>

      {/* Stats */}
      <div className={styles.statsRow}>
        {types.filter(t => t !== "All").map((type) => {
          const count = allDocs.filter((d) => d.type === type).length;
          return (
            <div key={type} className={styles.typeCard}>
              <div className={styles.typeIcon} style={{ background: `${TYPE_COLOR[type] || "#6366f1"}15`, color: TYPE_COLOR[type] || "#6366f1" }}>
                {type}
              </div>
              <span className={styles.typeCount}>{count} file{count !== 1 ? "s" : ""}</span>
            </div>
          );
        })}
      </div>

      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}><FaSearch/></span>
          <input
            className={styles.search}
            placeholder="Search documents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className={styles.typeFilters}>
          {types.map((t) => (
            <button
              key={t}
              className={`${styles.typeFilter} ${filterType === t ? styles.typeFilterActive : ""}`}
              onClick={() => setFilterType(t)}
              style={filterType === t && t !== "All" ? { background: TYPE_COLOR[t], borderColor: TYPE_COLOR[t] } : {}}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Documents grid */}
      <div className={styles.docGrid}>
        {filtered.length === 0 && (
          <div className={styles.empty}>No documents found.</div>
        )}
        {filtered.map((doc) => {
          const uploader = getUser(doc.uploadedBy);
          const color = TYPE_COLOR[doc.type] || "#6366f1";
          return (
            <div key={doc.id} className={styles.docCard}>
              <div className={styles.docTop}>
                <div className={styles.docIconArea} style={{ background: `${color}12` }}>
                  <span className={styles.docTypeLabel} style={{ color }}>{doc.type}</span>
                </div>
                <div className={styles.docActions}>
                  <button className={styles.previewBtn} onClick={() => setViewerDoc(doc)}>Preview</button>
                  <a
                    className={styles.downloadBtn}
                    href={doc.url}
                    download={doc.name}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  ><FaDownload/></a>
                </div>
              </div>

              <div className={styles.docName}>{doc.name}</div>
              <div className={styles.docTask}><FaFile/> {doc.taskTitle}</div>

              <div className={styles.docFooter}>
                {uploader && (
                  <div className={styles.uploaderInfo}>
                    <div className={styles.uploaderAvatar} style={{ background: uploader.color }}>
                      {uploader.avatar}
                    </div>
                    <span className={styles.uploaderName}>{uploader.name.split(" ")[0]}</span>
                  </div>
                )}
                <span className={styles.docMeta}>{doc.size}</span>
              </div>
            </div>
          );
        })}
      </div>

      {viewerDoc && <DocViewer doc={viewerDoc} onClose={() => setViewerDoc(null)} />}
    </div>
  );
}
