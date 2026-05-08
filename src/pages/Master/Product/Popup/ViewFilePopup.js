import React, { useState } from 'react';
import Popupcard from '../../../../UI/cards/Popupcard';
import CreateForm from '../../../../Components/Forms/CreateForm';
import Table from '../../../../Components/tables/Table';
import PopupSimpleCard from '../../../../UI/cards/PopupSimpleCard';
import * as FaIcons from 'react-icons/fa';

const rowWiseFields = 2;

function UploadFilePopup({
  productId,
  mode = "VIEW",
  existingDocs = [],
  onSave,
  onCancel
}) {

  // Sample file data with blob URL that opens on click
  const [docs, setDocs] = useState([
    ...existingDocs,
    {
      docName: "Sanction Letter",
      docDate: "2025-12-15",
      fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", // Sample PDF that opens
      fileSize: "1.2 MB",
      uploadedBy: "Admin User"
    },
    {
      docName: "ID Proof.jpg",
      docDate: "2025-12-14",
      fileUrl: "https://via.placeholder.com/300x200/007bff/ffffff?text=Sample+ID+Proof", // Sample image
      fileSize: "245 KB",
      uploadedBy: "Admin User"
    }
  ]);

  const template = {
    fields: [
      {
        title: "Document Name",
        type: "text",
        name: "docName",
        validationProps: "Document Name is required",
        inpprops: {}
      },
      {
        title: "Document Date",
        type: "date",
        name: "docDate",
        validationProps: "Document Date is required",
        inpprops: {}
      },
      {
        title: "Upload File",
        type: "Document",
        name: "docFile",
        validationProps: "Please upload a file",
        inpprops: {
          accept: ".pdf,.jpg,.jpeg,.png"
        }
      }
    ]
  };

  const validate = () => true;

  const onSubmit = (values) => {
    const fileInput = values.docFile;
    let fileObj = null;

    if (fileInput && fileInput.length > 0) {
      fileObj = fileInput[0];
    } else {
      alert("Please select a file to upload");
      return;
    }

    const newDoc = {
      docName: values.docName,
      docDate: values.docDate,
      docFile: fileObj,
      fileUrl: URL.createObjectURL(fileObj),
      fileSize: `${(fileObj.size / 1024 / 1024).toFixed(2)} MB`,
      uploadedBy: "Current User"
    };

    setDocs(prev => [...prev, newDoc]);
    onSave && onSave(newDoc);
  };

  return (
    <Popupcard title={`Documents - ${productId}`}>

      {/* UPLOAD FORM */}
      {mode === "UPLOAD" && (
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={onCancel}
          buttonName="Upload"
        />
      )}

      {/* VIEW TABLE */}
      <PopupSimpleCard md={12}>
        <Table
          cols={[
            {
              title: "Document Name",
              render: d => <span style={{ fontWeight: 500 }}>{d.docName}</span>
            },
            {
              title: "Document Date",
              render: d => <span>{new Date(d.docDate).toLocaleDateString()}</span>
            },
            {
              title: "File Size",
              render: d => <span style={{ color: "#6c757d", fontSize: "0.9em" }}>{d.fileSize || "N/A"}</span>
            },
            {
              title: "Uploaded By",
              render: d => <span style={{ color: "#28a745", fontSize: "0.9em" }}>{d.uploadedBy}</span>
            },
            {
              title: "Action",
              align: "center",
              render: d => (
                d.fileUrl ? (
                  <a
                    href={d.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: "#0d6efd",
                      fontWeight: 600,
                      textDecoration: "none",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "5px"
                    }}
                    onClick={(e) => {
                      console.log('Opening file:', d.docName);
                    }}
                  >
                    <FaIcons.FaEye />
                  </a>
                ) : (
                  <span style={{ color: "#6c757d" }}>No file</span>
                )
              )
            }
          ]}
          data={docs}
          striped
          showBack={true}
          onBack={onCancel}
        />
      </PopupSimpleCard>

    </Popupcard>
  );
}

export default UploadFilePopup;