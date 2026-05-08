import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Table,
  Popupcard,
  modalActions,
  useDispatch,
} from '../../../Components/CommonImports/CommonImports';
import * as FaIcons from 'react-icons/fa';
import PdfProcessPlanModal from './PdfProcessPlanModal';
import UploadFilePopup from './UploadFileForm';
import DocumentVersionsPopup from './DocumentVersionPopup';
import classes from '../../../pages/Master/Master.module.css';

const UploadDocumentsPopup = ({ selectedItem, onCancel }) => {
  const dispatch = useDispatch();

  /* ================= SLIDER STATE (HOOKS FIRST) ================= */
  const [sliderOpen, setSliderOpen] = useState(false);
  const [sliderContent, setSliderContent] = useState(null);

  /* ================= SAFETY GUARD (AFTER HOOKS) ================= */
  if (!selectedItem) return null;

  /* ================= STATIC DOCUMENT DATA ================= */
  const documents = [
    { id: 1, name: 'Credit Rating Report', mandatory: true, docType: 'PDF' },
    { id: 2, name: 'COI of the Company', mandatory: true, docType: 'PDF' },
    { id: 3, name: 'Code of Conduct Certificate', mandatory: true, docType: 'PDF' },
    { id: 4, name: 'KYC Documents of Directors', mandatory: true, docType: 'Image' },
    { id: 5, name: 'PAN of the Company', mandatory: true, docType: 'PDF' },
  ];

  /* ================= SLIDER HANDLERS ================= */
  const openSlider = (component) => {
    setSliderContent(component);
    setSliderOpen(true);
  };

  const closeSlider = () => {
    setSliderOpen(false);
    setSliderContent(null);
  };

  /* ================= TABLE COLUMNS ================= */
  const cols = [
    {
      title: 'Document Group Name',
      render: (row) => (
        <>
          {row.name}
          {row.mandatory && <span style={{ color: 'red' }}> *</span>}
        </>
      ),
    },
    {
      title: 'File Name',
      render: (row) => row.name,
    },
    {
      title: 'Document Type',
      align: 'center',
      render: (row) => row.docType,
    },
    {
      title: 'Actions',
      align: 'center',
      render: (row) => (
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <FaIcons.FaEye
  title="View"
  style={{ cursor: 'pointer', color: '#0d6efd' }}
  onClick={() =>
    openSlider(
      <PdfProcessPlanModal
        onClose={closeSlider}
      />
    )
  }
/>


          <FaIcons.FaEdit
            title="Edit / Versions"
            style={{ cursor: 'pointer' }}
            onClick={() =>
              openSlider(
                <DocumentVersionsPopup
                  document={row}
                  isEdit
                  onClose={closeSlider}
                />
              )
            }
          />
        </div>
      ),
    },
    {
      title: 'Upload',
      align: 'center',
      render: (row) => (
        <FaIcons.FaUpload
          style={{ cursor: 'pointer' }}
          onClick={() =>
            openSlider(
              <UploadFilePopup
                document={row}
                onClose={closeSlider}
              />
            )
          }
        />
      ),
    },
  ];

  return (
    <div
      className={classes.container}
      style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}
    >
      {/* ================= TABLE ================= */}
      <motion.div
        animate={{
          x: sliderOpen ? '-100%' : 0,
          opacity: sliderOpen ? 0 : 1,
        }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
      >
        <Popupcard
          title={`Upload Documents - ${selectedItem.clientname}`}
          showBack
          onBack={onCancel}
        >
          <Table cols={cols} data={documents} striped />
        </Popupcard>
      </motion.div>

      {/* ================= SLIDER ================= */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: sliderOpen ? 0 : '100%' }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '100%',
          height: '100%',
          background: '#fff',
          zIndex: 1000,
          overflowY: 'auto',
        }}
      >
        {sliderOpen && sliderContent}
      </motion.div>
    </div>
  );
};

export default UploadDocumentsPopup;
