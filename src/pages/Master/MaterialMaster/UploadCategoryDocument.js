import React, { useState } from "react";
import {
  CreateForm,
  Table,
  Popupcard,
  classes,
} from "../../../Components/CommonImports/CommonImports";
import * as FaIcons from "react-icons/fa";

/* ================= CONSTANTS ================= */
const rowWiseFields = 3;

/* ================= MAIN COMPONENT ================= */
function ClosureWithSignedDocsPopup({ selectedItem, onCancel, saveFunction }) {
  /* ================= TABLE DATA ================= */
  const [docs, setDocs] = useState([]);

  /* ================= FORM TEMPLATE ================= */
  const template = {
    fields: [
      {
        title: "Closure Date",
        type: "disabled",
        name: "disbursdate",
        contains: "date",
      },
      {
        title: "Status",
        type: "select",
        name: "type",
        contains: "select",
        options: [
          { value: "", label: "Select" },
          { value: "NOC Pending", label: "NOC Pending" },
          { value: "NOC Completed", label: "NOC Completed" },
        ],
      },
      {
        title: "Remarks",
        type: "text",
        name: "remarks",
        contains: "text",
      },
      {
        title: "Upload File",
        type: "Document", // ? IMPORTANT (prevents format error)
        name: "docFile",
        validationProps: "Please upload a file",
        inpprops: {
          accept: ".pdf,.jpg,.jpeg,.png",
        },
      },
    ],
  };

  /* ================= VALIDATE ================= */
  const validate = () => true;

  /* ================= SUBMIT ================= */
  const onSubmit = (values) => {
    let fileObj = null;

    if (values.docFile && values.docFile.length > 0) {
      fileObj = values.docFile[0];
    }

    if (!fileObj) {
      alert("Please upload a document");
      return;
    }

    const newDoc = {
      id: Date.now(),
      date: values.disbursdate || "-",
      type: values.type,
      documentName: fileObj.name,
      file: fileObj,
      fileUrl: URL.createObjectURL(fileObj),
    };

    setDocs((prev) => [...prev, newDoc]);

    saveFunction && saveFunction(values);
  };

  /* ================= DELETE ================= */
  const handleDelete = (row) => {
    setDocs((prev) => prev.filter((d) => d.id !== row.id));
  };

  /* ================= TABLE COLUMNS ================= */
  const cols = [
    {
      title: "Closure Date / Status",
      render: (row) => (
        <>
          <div>{row.date}</div>
          <div style={{ fontSize: 12, color: "#6c757d" }}>
            {row.type}
          </div>
        </>
      ),
    },
    {
      title: "Document Name",
      render: (row) => row.documentName,
    },
    {
      title: "Actions",
      align: "center",
      render: (row) => (
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <FaIcons.FaEye
            title="View Document"
            style={{ cursor: "pointer" }}
            onClick={() => window.open(row.fileUrl, "_blank")}
          />
          <FaIcons.FaTrash
            title="Delete"
            style={{ cursor: "pointer", color: "#dc3545" }}
            onClick={() => handleDelete(row)}
          />
        </div>
      ),
    },
  ];

  /* ================= RENDER ================= */
  return (
    <div className={classes.container}>
      <Popupcard title="Add Closure Details" showBack onBack={onCancel}>
        {/* ===== FORM ===== */}
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={onCancel}
          defaultValues={selectedItem}
          buttonName="Save"
        />

        {/* ===== TABLE ===== */}
        {docs.length > 0 && (
          <div style={{ marginTop: 20 }}>
            <Table cols={cols} data={docs} striped />
          </div>
        )}
      </Popupcard>
    </div>
  );
}

export default ClosureWithSignedDocsPopup;
