import React, { useState, useEffect, useRef } from 'react';
import { Table } from '../../../../Components/CommonImports/CommonImports';
import * as FaIcons from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

import UploadFilePopup from './UploadFilePopup';
import DocumentVersionsPopup from './DocumentVersionsPopup';
import FilledFormPopup from './FilledFormPopup';
import PdfProcessPlanModal from './PdfProcessPlanModal';

import Popupcard from '../../../../UI/cards/Popupcard';
import classes from './Master.module.css';

const NewRegionRate = ({ selectedItem, onCancel }) => {

  /* ---------- SLIDER STATE ---------- */
  const [activePopup, setActivePopup] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);

  const closePopup = () => setActivePopup(null);
  const menuRef = useRef(null);
  const popupRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      // Close ONLY action menu
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target)
      ) {
        setOpenMenuId(null);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  /* ---------- STATIC DATA ---------- */
  const documents = [
    { id: 1, name: 'Sanction Letter', fileName: 'sanction_letter.pdf', docType: 'PDF', mandatory: true },
    { id: 2, name: 'Loan Agreement', fileName: 'loan_agreement.pdf', docType: 'PDF', mandatory: true },
    { id: 3, name: 'Cheque Covering Letter', fileName: 'cheque_letter.pdf', docType: 'PDF', mandatory: true },
    { id: 4, name: 'Fair Practices Code', fileName: 'fair_practice.png', docType: 'IMAGE', mandatory: true },
    { id: 5, name: 'DPN + LCN', fileName: 'dpn_lcn.pdf', docType: 'PDF', mandatory: true },
  ];

  /* ---------- INLINE PDF VIEW ---------- */
  const ViewPdf = ({ onBack }) => {
    const downloadPdf = () => {
      const link = document.createElement('a');
      link.href = '/dummy.pdf';   // dummy pdf in public folder
      link.download = 'Document.pdf';
      link.click();
    };

    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: '#fff',
        }}
      >
        {/* HEADER */}
        <div
          style={{
            height: '48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 16px',
            borderBottom: '1px solid #ddd',
            background: '#f9f9f9',
            color: 'black'
          }}
        >
          <button onClick={onBack} style={btnStyle}>
            Back
          </button>

          <button onClick={downloadPdf} style={btnStyle}>
            Download
          </button>
        </div>

        {/* PDF VIEW */}
        <iframe
          src="./dummy.pdf"
          title="PDF Viewer"
          style={{
            flex: 1,
            width: '100%',
            border: 'none',
          }}
        />
      </div>
    );
  };

  const btnStyle = {
    padding: '6px 14px',
    fontSize: '14px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    background: '#fff',
    cursor: 'pointer',
  };



  /* ---------- TABLE COLUMNS ---------- */
  const cols = [
    {
      title: 'Document Group Name',
      render: row => (
        <>
          {row.name}
          {row.mandatory && <span style={{ color: 'red' }}> *</span>}
        </>
      ),
    },
    { title: 'File Name', render: row => row.fileName },
    { title: 'Document Type', align: 'center', render: row => row.docType },
    {
      title: 'Actions',
      align: 'center',
      render: row => (
        <div className={classes.iconRow}>
          <FaIcons.FaEllipsisV
            className={classes.menuTrigger}
            onClick={(e) => {
              e.stopPropagation();
              setOpenMenuId(openMenuId === row.id ? null : row.id);
            }}
          />

          {openMenuId === row.id && (
            <div
              className={classes.actionMenu}
              ref={menuRef}
              onClick={(e) => e.stopPropagation()}
            >



              {/* GENERATE */}
              <div
                className={classes.menuItem}
                onClick={() => {
                  setOpenMenuId(null);
                  setActivePopup(
                    <FilledFormPopup
                      document={row}
                      selectedItem={selectedItem}
                      onCancel={closePopup}
                    />
                  );
                }}
              >
                <FaIcons.FaPaperPlane /> Generate Docs
              </div>

              {/* UPLOAD */}
              <div
                className={classes.menuItem}
                onClick={() => {
                  setOpenMenuId(null);
                  setActivePopup(
                    <UploadFilePopup
                      document={row}
                      onCancel={closePopup}
                    />
                  );
                }}
              >
                <FaIcons.FaUpload /> Upload
              </div>

              {/* VIEW */}
              <div
                className={classes.menuItem}
                onClick={() => {
                  setOpenMenuId(null);
                  setActivePopup(
                    <PdfProcessPlanModal
                      onClose={closePopup}
                    />
                  );
                }}
              >
                <FaIcons.FaEye /> View
              </div>



              {/* VERSIONS */}
              <div
                className={classes.menuItem}
                onClick={() => {
                  setOpenMenuId(null);
                  setActivePopup(
                    <DocumentVersionsPopup
                      document={row}
                      isAdd
                      onCancel={closePopup}
                    />
                  );
                }}
              >
                <FaIcons.FaFileAlt /> Versions
              </div>

            </div>
          )}

        </div>
      ),
    }
  ];

  return (
    <Popupcard
      title={!activePopup ? "Upload Documents" : ""}
      showBack={!activePopup}
      onBack={onCancel}
    >
      <div className={classes.sliderContainer}>
        <AnimatePresence mode="wait">

          {!activePopup && (
            <motion.div
              key="table"
              initial={{ x: 0, opacity: 1 }}
              exit={{ x: '-100%', opacity: 0 }}
              transition={{ duration: 0.35 }}
              className={classes.fullView}
            >
              <Table cols={cols} data={documents} striped />
            </motion.div>
          )}

          {activePopup && (
            <motion.div
              key="popup"
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ duration: 0.35 }}
              ref={popupRef}
              className={classes.popupSlider}
            >
              {activePopup}
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </Popupcard>
  );
};

export default NewRegionRate;
