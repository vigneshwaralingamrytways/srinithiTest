import React, { useState } from "react";
import { AuthProvider, useAuth } from "../context/AuthContext";
import LoginPage from "../pages/LoginPage";
import Sidebar from "../components/Sidebar";
import DashboardPage from "../pages/DashboardPage";
import TasksPage from "../pages/TasksPage";
import CreateTaskPage from "../pages/CreateTaskPage";
import TaskDetailPage from "../pages/TaskDetailPage";
import ApprovalsOverviewPage from "../pages/ApprovalsOverviewPage";
import DocumentsOverviewPage from "../pages/DocumentsOverviewPage";
import DecisionDetailPage from "../pages/DecisionDetailPage";
import EditDecisionPage from "../pages/EditDecisionPage";
import ContributeDecisionsPage from "../pages/ContributeDecisionsPage";
import "../DecisionPage/global.css";

function AppInner() {
  const { user, loading } = useAuth();
  const [page, setPage] = useState("dashboard");
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [pageData, setPageData] = useState(null);

  if (loading) return null;
  if (!user) return <LoginPage />;

  const handleNav = (dest, data) => {
    setPage(dest);
    // Legacy: support passing a raw taskId as second arg
    if (typeof data === "string" || typeof data === "number") {
      setSelectedTaskId(data);
      setPageData(null);
      return;
    }
    // New: support passing an object payload { decision, taskId, ... }
    if (data && typeof data === "object") {
      setPageData(data);
      if (data.taskId) setSelectedTaskId(data.taskId);
    } else {
      setPageData(null);
    }
  };

  const handleSelectTask = (id) => {
    setSelectedTaskId(id);
    setPage("task-detail");
    setPageData(null);
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f8f7ff" }}>
      <Sidebar active={page} onNav={handleNav} />
      <main style={{ flex: 1, overflow: "auto" }}>

        {/* Dashboard */}
        {page === "dashboard" && (
          <DashboardPage onNav={handleNav} />
        )}

        {/* Manage Decisions  list + inline detail (edit + history) */}
        {page === "tasks" && (
          <TasksPage onSelect={handleSelectTask} onNav={handleNav} />
        )}

        {/* Create Decision */}
        {page === "create" && (
          <CreateTaskPage onNav={handleNav} />
        )}

        {/* Edit Decision (standalone page, opened from DecisionDetailPage) */}
        {page === "edit-decision" && (
          <EditDecisionPage
            onNav={handleNav}
            decision={pageData?.decision ?? null}
          />
        )}

        {/* Legacy standalone edit page */}
        {page === "edit" && (
          /* Contribute Decisions  list + comments two-panel view */
          <ContributeDecisionsPage onNav={handleNav} />
        )}

        {/* Legacy task-detail (kept for backward compatibility) */}
        {page === "task-detail" && (
          <TaskDetailPage taskId={selectedTaskId} onNav={handleNav} />
        )}

        {/* Approvals overview */}
        {page === "approvals" && (
          <ApprovalsOverviewPage onSelect={handleSelectTask} />
        )}

        {/* View Decisions (documents overview) */}
        {page === "documents" && (
          <DocumentsOverviewPage />
        )}

        {/* Decision Detail  opened after creating a decision */}
        {page === "decision-detail" && (
          <DecisionDetailPage
            onNav={handleNav}
            decision={pageData?.decision ?? null}
          />
        )}

      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  );
}
