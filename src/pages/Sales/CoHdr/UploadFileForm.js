import React from 'react';
import Popupcard from '../../../UI/cards/Popupcard';
import CreateForm from '../../../Components/Forms/CreateForm';
import { Height } from '@mui/icons-material';

const rowWiseFields = 2;

function UploadFilePopup({ document, onClose, onSave }) {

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
        type: "Document",
        name: "docFile",
        validationProps: "Please upload a file",
        inpprops: {
          accept: ".pdf,.jpg,.jpeg,.png",
        },
      },
      {
        title: "Remarks",
        type: "textarea",
        name: "remarks",
        fullWidth: true,   // ?? makes it span full row
        inpprops: {
          placeholder: "Enter remarks (optional)",
          rows: 3,
        },
      },
    ],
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

    const uploadedDoc = {
      docName: values.docName,
      file: fileObj,
      fileUrl: URL.createObjectURL(fileObj),
      remarks: values.remarks || '',
      uploadedOn: new Date().toISOString().slice(0, 10),
    };

    console.log("Uploaded File:", uploadedDoc);

    onSave && onSave(uploadedDoc);
    onClose();
  };

  return (
    <Popupcard
      title={`Upload - ${document.name}`}
      
      style={{ width: '32vw', maxWidth: '420px', height: '100vh' }}   
      showBack  onBack={onClose}
    >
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

export default UploadFilePopup;
