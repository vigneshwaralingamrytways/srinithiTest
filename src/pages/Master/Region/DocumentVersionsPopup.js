import React from 'react';
import { Table, Popupcard, Button } from '../../../Components/CommonImports/CommonImports';

const DocumentVersionsPopup = ({ document, onClose }) => {
  const data = [
    {
      docName: document.name,
      docDate: '10-09-2024',
    },
    {
      docName: document.name,
      docDate: '12-09-2024',
    },
  ];

  const cols = [
    {
      title: 'Document Name',
      render: (row) => row.docName,
    },
    {
      title: 'Document Date',
      render: (row) => row.docDate,
    },
    {
      title: 'Delete',
      align: 'center',
      render: () => (
        <Button variant="danger" size="sm">
          Delete
        </Button>
      ),
    },
  ];

  return (
    <Popupcard title={`Documents - ${document.name}`} showback onBack={onClose}>
      <Table cols={cols} data={data} striped />
    </Popupcard>
  );
};

export default DocumentVersionsPopup;
