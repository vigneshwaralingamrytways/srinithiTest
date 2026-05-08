import React from "react";
import Popupcard from "../../../UI/cards/Popupcard";
import CreateForm from "../../../Components/Forms/CreateForm";

const rowWiseFields = 2;

function UploadPopup({ document, onClose, onSave }) {

  /* ================= FORM TEMPLATE ================= */
  const template = {
    fields: [
      {
        title: "Document Name",
        type: "text",
        name: "docName",
        inpprops: {
          disabled: true,
        },
      },
      {
        title: "Upload File",
        type: "Document", // ? SAME AS NewRegionRate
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
    const fileInput = values.docFile;
    let fileObj = null;

    // ? SAME FILE EXTRACTION LOGIC
    if (fileInput && fileInput.length > 0) {
      fileObj = fileInput[0];
    } else {
      alert("Please select a file to upload");
      return;
    }

    const uploadedDoc = {
      docName: values.docName,
      file: fileObj,
      fileUrl: URL.createObjectURL(fileObj),
      uploadedOn: new Date().toISOString().slice(0, 10),
    };

    console.log("Uploaded File:", uploadedDoc);

    onSave && onSave(uploadedDoc);
    onClose();
  };

  return (
    <Popupcard title={`Upload - ${document.name}`} showBack onBack={onClose}>
      <CreateForm
        template={template}
        rowwise={rowWiseFields}
        validate={validate}
        onSubmit={onSubmit}
        onCancel={onClose}
        defaultValues={{
          docName: document.name,
        }}
        buttonName="Upload"
      />
    </Popupcard>
  );
}

export default UploadPopup;
