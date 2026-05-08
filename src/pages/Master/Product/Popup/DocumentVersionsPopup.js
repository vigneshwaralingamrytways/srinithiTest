import React, { useState } from 'react';
import { Table, Popupcard } from '../../../../Components/CommonImports/CommonImports';
import * as FaIcons from 'react-icons/fa';
import classes from './Master.module.css';

const DocumentVersionsPopup = ({ document, onCancel }) => {
  const [openMenuRowId, setOpenMenuRowId] = useState(null);
  const [viewDoc, setViewDoc] = useState(null);

  // ? MUST be state for delete to work
  const [docData, setDocData] = useState([
    { id: 1, docName: document.name, docDate: '10-09-2024' },
    { id: 2, docName: document.name, docDate: '12-09-2024' },
  ]);

  const handleView = (row) => {
    setOpenMenuRowId(null);
    setViewDoc(row);
  };

  // ? DELETE WORKS
  const handleDelete = (rowId) => {
    setDocData(prev => prev.filter(row => row.id !== rowId));
    setOpenMenuRowId(null);
  };

  const cols = [
    { title: 'Document Name', render: row => row.docName },
    { title: 'Document Date', render: row => row.docDate },
    {
      title: 'Actions',
      align: 'center',
      render: row => (
        <div className={classes.iconRow}>
          <FaIcons.FaEllipsisV
            className={classes.menuTrigger}
            onClick={(e) => {
              e.stopPropagation();
              setOpenMenuRowId(openMenuRowId === row.id ? null : row.id);
            }}
          />

          {openMenuRowId === row.id && (
            <div className={classes.actionMenu}>
              <div
                className={classes.menuItem}
                onClick={() => handleView(row)}
              >
                <FaIcons.FaEye /> View
              </div>

              <div
                className={classes.menuItem}
                onClick={() => handleDelete(row.id)}
              >
                <FaIcons.FaTrash /> Delete
              </div>
            </div>
          )}
        </div>
      ),
    },
  ];

  return (
    <Popupcard
      title={
        viewDoc
          ? `View Document - ${viewDoc.docName}`
          : `Documents - ${document.name}`
      }
      showBack
      onBack={() => {
        if (viewDoc) setViewDoc(null);
        else onCancel();
      }}
    >
      {/* TABLE VIEW */}
      {!viewDoc && (
        <Table cols={cols} data={docData} striped />
      )}

      {/* PDF VIEW */}
      {viewDoc && (
        <div className={classes.pdfWrapper}>
          <iframe
            src="/dummy.pdf"
            title="PDF Viewer"
            className={classes.pdfIframe}
          />
        </div>
      )}
    </Popupcard>
  );
};

export default DocumentVersionsPopup;
