import React, { useState } from 'react';
import {
  Table,
  Popupcard,
} from '../../../Components/CommonImports/CommonImports';
import * as FaIcons from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

import UploadFilePopup from './UploadFilePopup';
import DocumentVersionsPopup from './DocumentVersionsPopup';
import classes from '../../../pages/Master/Master.module.css';

const UploadDocumentsPopup = ({ selectedItem, onCancel }) => {

  /* ===== SLIDER STATE ===== */
  const [activePopup, setActivePopup] = useState(null);

  const closeSlider = () => setActivePopup(null);

  /* ===== DOCUMENT DATA ===== */
  const documents = [
    { id: 1, name: 'Credit Rating Report ', mandatory: true },
    { id: 2, name: 'COI of the Company - attested by anyone Director along with the seal ', mandatory: true },
    { id: 3, name: 'Code of Conduct Certificate of the Borrower from Bank', mandatory: true },
    { id: 4, name: 'KYC Documents of Directors (Self Attested PAN and Address Proof not older than two months)', mandatory: true },
    { id: 5, name: 'PAN of the Company - attested by anyone Director along with the seal', mandatory: true },
  ];

  /* ===== TABLE COLUMNS ===== */
  const cols = [
    {
      title: 'Document Group-Name',
      render: (row) => (
        <>
          {row.name}
          {row.mandatory && <span style={{ color: 'red' }}> *</span>}
        </>
      ),
    },
    {
      title: 'Generate / View / Versions / Edit',
      align: 'center',
      render: (row) => (
        <FaIcons.FaEdit
          style={{ marginLeft: 12, cursor: 'pointer' }}
          title="Edit"
          onClick={() =>
            setActivePopup(
              <DocumentVersionsPopup
                document={row}
                isEdit
                onCancel={closeSlider}
              />
            )
          }
        />
      ),
    },
    {
      title: 'View',
      align: 'center',
      render: (row) => (
        <FaIcons.FaEye
          style={{ cursor: 'pointer' }}
          title="View"
          onClick={() =>
            setActivePopup(
              <UploadFilePopup
                document={row}
                onCancel={closeSlider}
              />
            )
          }
        />
      ),
    },
  ];

  return (
    <Popupcard
      title={!activePopup ? `Upload Documents - ${selectedItem.clientname}` : ''}
      showBack={!activePopup}
      onBack={onCancel}
    >
      <div className={classes.sliderContainer}>

        <AnimatePresence mode="wait">

          {/* ===== TABLE VIEW ===== */}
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

          {/* ===== SLIDER VIEW ===== */}
          {activePopup && (
            <motion.div
              key="popup"
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ duration: 0.35 }}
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

export default UploadDocumentsPopup;
