// Simulated API service  mirrors real REST endpoints with async/await

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

// ---------------- AUTH ----------------
export const authAPI = {
  login: async (email, password) => {
    await delay(800);
    const users = await usersAPI.getAll();
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) throw new Error("Invalid credentials");
    const { password: _, ...safe } = user;
    return { token: `mock_token_${user.id}_${Date.now()}`, user: safe };
  },
};

// ---------------- USERS ----------------
export const usersAPI = {
  getAll: async () => {
    await delay(300);
    return [
      { id: "u1", name: "Alexandra Reid", email: "alex@nexacorp.io", password: "alex123", role: "Admin", avatar: "AR", dept: "Strategy", color: "#6366f1" },
      { id: "u2", name: "Marcus Chen", email: "marcus@nexacorp.io", password: "marcus123", role: "Manager", avatar: "MC", dept: "Operations", color: "#0ea5e9" },
      { id: "u3", name: "Priya Sharma", email: "priya@nexacorp.io", password: "priya123", role: "Analyst", avatar: "PS", dept: "Finance", color: "#10b981" },
      { id: "u4", name: "Jordan Blake", email: "jordan@nexacorp.io", password: "jordan123", role: "Lead", avatar: "JB", dept: "Engineering", color: "#f59e0b" },
      { id: "u5", name: "Sofia Morales", email: "sofia@nexacorp.io", password: "sofia123", role: "Director", avatar: "SM", dept: "Legal", color: "#ef4444" },
    ];
  },
  getById: async (id) => {
    await delay(200);
    const users = await usersAPI.getAll();
    return users.find((u) => u.id === id);
  },
};

// ---------------- TASKS ----------------
export const tasksAPI = {
  getAll: async () => {
    await delay(400);
    return [
      // -- April 2026 (current month) ----------------------------------
      {
        id: "t1",
        title: "Q3 Budget Reallocation",
        activity: "Financial Planning",
        description: "Reallocate 15% of the engineering budget toward AI infrastructure investments based on the board's strategic pivot memo dated Aug 2024.",
        status: "In Review",
        priority: "High",
        createdBy: "u1",
        createdAt: "2026-04-10T09:00:00Z",
        assignedUsers: ["u2", "u3", "u5"],
        approvers: ["u1", "u5"],
        tags: ["Finance", "Strategy"],
      },
      {
        id: "t2",
        title: "Vendor Contract Renewal",
        activity: "Procurement",
        description: "Renew the SaaS vendor contract with updated SLA terms, including a 99.9% uptime guarantee and quarterly review clauses.",
        status: "Pending",
        priority: "Medium",
        createdBy: "u2",
        createdAt: "2026-04-14T11:30:00Z",
        assignedUsers: ["u1", "u3", "u4"],
        approvers: ["u2", "u1"],
        tags: ["Legal", "Operations"],
      },
      {
        id: "t3",
        title: "Platform Architecture Migration",
        activity: "Engineering",
        description: "Migrate core services from monolithic architecture to microservices. Estimated 6-week timeline with zero downtime deployment strategy.",
        status: "Approved",
        priority: "Critical",
        createdBy: "u4",
        createdAt: "2026-04-08T08:00:00Z",
        assignedUsers: ["u2", "u4"],
        approvers: ["u1", "u4", "u5"],
        tags: ["Tech", "Engineering"],
      },
      {
        id: "t4",
        title: "Remote Work Policy Update",
        activity: "HR Governance",
        description: "Revise the hybrid work policy to mandate two in-office days per week starting Q2, with exceptions for roles requiring full remote access.",
        status: "Pending",
        priority: "Medium",
        createdBy: "u5",
        createdAt: "2026-04-17T10:00:00Z",
        assignedUsers: ["u1", "u5"],
        approvers: ["u1"],
        tags: ["HR", "Policy"],
      },
      // -- March 2026 ---------------------------------------------------
      {
        id: "t5",
        title: "Data Residency Compliance Audit",
        activity: "Compliance",
        description: "Conduct a full audit of data storage and processing practices across EU regions to ensure compliance with GDPR Chapter V transfer restrictions.",
        status: "Approved",
        priority: "Critical",
        createdBy: "u5",
        createdAt: "2026-03-05T09:00:00Z",
        assignedUsers: ["u3", "u5"],
        approvers: ["u1", "u5"],
        tags: ["Legal", "Compliance"],
      },
      {
        id: "t6",
        title: "Annual Compensation Review",
        activity: "HR Governance",
        description: "Review and approve salary band adjustments for FY2026 across all departments, benchmarked against industry data from Radford and Mercer.",
        status: "In Review",
        priority: "High",
        createdBy: "u1",
        createdAt: "2026-03-12T14:00:00Z",
        assignedUsers: ["u1", "u2", "u3"],
        approvers: ["u1"],
        tags: ["HR", "Finance"],
      },
      {
        id: "t7",
        title: "Cloud Cost Optimisation Initiative",
        activity: "Infrastructure",
        description: "Evaluate reserved instance commitments vs spot pricing models across AWS and GCP to reduce monthly cloud spend by an estimated 22%.",
        status: "Pending",
        priority: "Medium",
        createdBy: "u4",
        createdAt: "2026-03-20T11:00:00Z",
        assignedUsers: ["u2", "u4"],
        approvers: ["u2", "u1"],
        tags: ["Tech", "Finance"],
      },
      // -- February 2026 ------------------------------------------------
      {
        id: "t8",
        title: "Product Roadmap Prioritisation H1",
        activity: "Product Strategy",
        description: "Align cross-functional leadership on the H1 2026 product roadmap, selecting features based on OKR alignment scores and customer NPS feedback.",
        status: "Approved",
        priority: "High",
        createdBy: "u1",
        createdAt: "2026-02-03T08:30:00Z",
        assignedUsers: ["u1", "u2", "u4"],
        approvers: ["u1", "u4"],
        tags: ["Strategy", "Product"],
      },
      {
        id: "t9",
        title: "Supplier Diversity Programme Launch",
        activity: "Procurement",
        description: "Formalise a supplier diversity programme targeting 20% spend with certified minority-owned vendors by end of FY2026.",
        status: "In Review",
        priority: "Medium",
        createdBy: "u2",
        createdAt: "2026-02-18T10:15:00Z",
        assignedUsers: ["u2", "u5"],
        approvers: ["u1", "u2"],
        tags: ["Operations", "Legal"],
      },
      // -- January 2026 -------------------------------------------------
      {
        id: "t10",
        title: "Security Incident Response Plan",
        activity: "Cybersecurity",
        description: "Draft and ratify the updated incident response playbook covering ransomware, insider threats, and third-party breach scenarios with 4-hour SLA targets.",
        status: "Approved",
        priority: "Critical",
        createdBy: "u4",
        createdAt: "2026-01-07T09:00:00Z",
        assignedUsers: ["u4", "u5"],
        approvers: ["u1", "u4", "u5"],
        tags: ["Security", "Tech"],
      },
      {
        id: "t11",
        title: "Office Lease Renegotiation  HQ",
        activity: "Facilities",
        description: "Negotiate renewal terms for the HQ office lease expiring in Q3 2026, targeting a 12% reduction in cost per square foot with a 3-year lock-in.",
        status: "Pending",
        priority: "High",
        createdBy: "u5",
        createdAt: "2026-01-22T13:45:00Z",
        assignedUsers: ["u1", "u5"],
        approvers: ["u1"],
        tags: ["Legal", "Finance"],
      },
      // -- December 2025 ------------------------------------------------
      {
        id: "t12",
        title: "FY2026 Strategic OKR Approval",
        activity: "Executive Planning",
        description: "Ratify company-wide OKRs for FY2026, cascaded from board-level goals across six business units with defined key results and quarterly check-in cadence.",
        status: "Approved",
        priority: "Critical",
        createdBy: "u1",
        createdAt: "2025-12-10T08:00:00Z",
        assignedUsers: ["u1", "u2", "u3", "u4", "u5"],
        approvers: ["u1", "u5"],
        tags: ["Strategy", "Executive"],
      },
      // -- November 2025 ------------------------------------------------
      {
        id: "t13",
        title: "M&A Due Diligence  Acqui-hire Target",
        activity: "Corporate Development",
        description: "Commence legal and technical due diligence on a 12-person ML startup identified for acqui-hire, with deal value estimated between $4M$6M.",
        status: "Approved",
        priority: "Critical",
        createdBy: "u1",
        createdAt: "2025-11-15T09:30:00Z",
        assignedUsers: ["u1", "u3", "u5"],
        approvers: ["u1", "u5"],
        tags: ["Legal", "Strategy", "Finance"],
      },
    ];
  },
  getById: async (id) => {
    await delay(250);
    const tasks = await tasksAPI.getAll();
    return tasks.find((t) => t.id === id);
  },
  create: async (data) => {
    await delay(600);
    return { ...data, id: `t${Date.now()}`, createdAt: new Date().toISOString() };
  },
  update: async (id, data) => {
    await delay(500);
    return { ...data, id, updatedAt: new Date().toISOString() };
  },
};

// ---------------- COMMENTS ----------------
export const commentsAPI = {
  getByTask: async (taskId) => {
    await delay(350);
    const map = {
      t1: [
        { id: "c1", taskId: "t1", userId: "u3", text: "Reviewed the allocation breakdown. The AI infrastructure cost projection seems conservative  I'd recommend budgeting an additional 5% buffer for licensing.", createdAt: "2026-04-11T10:15:00Z" },
        { id: "c2", taskId: "t1", userId: "u2", text: "Agreed with Priya. Also, we need sign-off from Legal before proceeding with any vendor commitments.", createdAt: "2026-04-12T14:00:00Z" },
        { id: "c3", taskId: "t1", userId: "u5", text: "Legal review completed. No blockers found. Pending final CFO approval.", createdAt: "2026-04-13T09:30:00Z" },
      ],
      t2: [
        { id: "c4", taskId: "t2", userId: "u1", text: "Initial review done. SLA terms look acceptable but clause 4.2 on data residency needs revision for GDPR compliance.", createdAt: "2026-04-15T11:00:00Z" },
        { id: "c5", taskId: "t2", userId: "u4", text: "Technical requirements updated in Appendix B. Engineering team has reviewed and approved the integration specs.", createdAt: "2026-04-16T16:45:00Z" },
      ],
      t3: [
        { id: "c6", taskId: "t3", userId: "u4", text: "Architecture diagrams finalized. Container orchestration via Kubernetes confirmed. CI/CD pipeline ready for migration phase 1.", createdAt: "2026-04-09T13:00:00Z" },
      ],
    };
    return map[taskId] || [];
  },
  add: async (taskId, userId, text) => {
    await delay(400);
    return { id: `c${Date.now()}`, taskId, userId, text, createdAt: new Date().toISOString() };
  },
};

// ---------------- DOCUMENTS ----------------
export const documentsAPI = {
  getByTask: async (taskId) => {
    await delay(300);
    const map = {
      t1: [
        { id: "d1", taskId: "t1", name: "Budget_Reallocation_Proposal_v2.pdf", type: "PDF", size: "1.2 MB", uploadedBy: "u1", uploadedAt: "2026-04-10T09:30:00Z", url: "#" },
        { id: "d2", taskId: "t1", name: "AI_Infrastructure_Costings.xlsx", type: "XLSX", size: "340 KB", uploadedBy: "u3", uploadedAt: "2026-04-11T12:00:00Z", url: "#" },
      ],
      t2: [
        { id: "d3", taskId: "t2", name: "Vendor_Contract_Draft_SLA.pdf", type: "PDF", size: "2.4 MB", uploadedBy: "u2", uploadedAt: "2026-04-14T13:00:00Z", url: "#" },
      ],
      t3: [
        { id: "d4", taskId: "t3", name: "Migration_Architecture_Diagram.pdf", type: "PDF", size: "850 KB", uploadedBy: "u4", uploadedAt: "2026-04-08T10:00:00Z", url: "#" },
        { id: "d5", taskId: "t3", name: "Microservices_Spec_v1.docx", type: "DOCX", size: "620 KB", uploadedBy: "u4", uploadedAt: "2026-04-08T10:15:00Z", url: "#" },
      ],
    };
    return map[taskId] || [];
  },
  upload: async (taskId, file, userId) => {
    await delay(700);
    return {
      id: `d${Date.now()}`,
      taskId,
      name: file.name,
      type: file.name.split(".").pop().toUpperCase(),
      size: `${(file.size / 1024).toFixed(0)} KB`,
      uploadedBy: userId,
      uploadedAt: new Date().toISOString(),
      url: URL.createObjectURL(file),
    };
  },
};

// ---------------- APPROVALS ----------------
export const approvalsAPI = {
  getByTask: async (taskId) => {
    await delay(300);
    const map = {
      t1: [
        { id: "a1", taskId: "t1", userId: "u5", status: "Approved", remarks: "Legal and compliance checks passed. Recommended for CFO sign-off.", approvedAt: "2026-04-13T09:45:00Z" },
      ],
      t3: [
        { id: "a2", taskId: "t3", userId: "u4", status: "Approved", remarks: "Technical feasibility confirmed. Engineering team ready to proceed.", approvedAt: "2026-04-09T14:00:00Z" },
        { id: "a3", taskId: "t3", userId: "u1", status: "Approved", remarks: "Strategic alignment verified. Approved for execution.", approvedAt: "2026-04-10T08:30:00Z" },
      ],
    };
    return map[taskId] || [];
  },
  submit: async (taskId, userId, status, remarks) => {
    await delay(500);
    return { id: `a${Date.now()}`, taskId, userId, status, remarks, approvedAt: new Date().toISOString() };
  },
};
