import React, { useState } from 'react';
import {
  Table,
  Popupcard,
  modalActions,
  useDispatch,
} from '../../../Components/CommonImports/CommonImports';
import * as FaIcons from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

import DocumentVersionsPopup from './DocumentVersionsPopup';
import ViewFilePopup from './ViewFilePopup';
import classes from '../../../pages/Master/Master.module.css';

const NewRegionRate = ({ onCancel }) => {
  const dispatch = useDispatch();

  const [activePopup, setActivePopup] = useState('table'); // table | edit | view
  const [selectedRow, setSelectedRow] = useState(null);

  const documents = [
    { id: 1, name: 'Sanction Letter', mandatory: true },
    { id: 2, name: 'Loan Agreement', mandatory: true },
    { id: 3, name: 'Cheque covering letter if PDCs are availed', mandatory: true },
    { id: 4, name: 'Fair practices Code', mandatory: true },
    { id: 5, name: 'DPN + LCN', mandatory: true },
  ];

  /* ===== SLIDE ANIMATION ===== */
  const slideProps = {
    initial: { x: '100%', opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: '-100%', opacity: 0 },
    transition: { duration: 0.35, ease: 'easeInOut' },
  };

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
      title: 'Edit',
      align: 'center',
      render: (row) => (
        <FaIcons.FaEdit
          style={{ cursor: 'pointer' }}
          onClick={() => {
            setSelectedRow(row);
            setActivePopup('edit'); // table disappears
          }}
        />
      ),
    },
    {
      title: 'View',
      align: 'center',
      render: (row) => (
        <FaIcons.FaEye
          style={{ cursor: 'pointer' }}
          onClick={() => {
            setSelectedRow(row);
            setActivePopup('view'); // table disappears
          }}
        />
      ),
    },
  ];

  return (
    <div className={classes.container}>
      <AnimatePresence mode="wait">
        {/* ===== TABLE POPUP ===== */}
        {activePopup === 'table' && (
          <motion.div key="table" {...slideProps}>
            <Popupcard
              title="Upload Documents"
              showBack
              onBack={onCancel}
            >
              <Table cols={cols} data={documents} striped />
            </Popupcard>
          </motion.div>
        )}

        {/* ===== EDIT POPUP ===== */}
        {activePopup === 'edit' && (
          <motion.div key="edit" {...slideProps}>
            <DocumentVersionsPopup
              document={selectedRow}
              isEdit
              onClose={() => setActivePopup('table')}
            />
          </motion.div>
        )}

        {/* ===== VIEW POPUP ===== */}
        {activePopup === 'view' && (
          <motion.div key="view" {...slideProps}>
            <ViewFilePopup
              document={selectedRow}
              onClose={() => setActivePopup('table')}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NewRegionRate;
