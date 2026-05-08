import React from 'react';
import {
  Table,
  Popupcard,
  modalActions,
  useDispatch,
} from '../../../Components/CommonImports/CommonImports';
import * as FaIcons from 'react-icons/fa';
import { motion } from 'framer-motion';

import UploadFilePopup from './UploadFilePopup';
import DocumentVersionsPopup from './DocumentVersionsPopup';
import classes from '../../../pages/Master/Master.module.css';

const UploadDocumentsPopup = ({ selectedItem, onCancel }) => {
  const dispatch = useDispatch();

  const documents = [
    { id: 1, name: 'Credit Rating Report ', mandatory: true },
    { id: 2, name: 'COI of the Company - attested by anyone Director along with the seal ', mandatory: true },
    { id: 3, name: 'Code of Conduct Certificate of the Borrower from Bank', mandatory: true },
    { id: 4, name: 'KYC Documents of Directors (Self Attested PAN and Address Proof not older than two months)', mandatory: true },
    { id: 5, name: 'PAN of the Company - attested by anyone Director along with the seal', mandatory: true },
  ];

  /* ===== SLIDE ANIMATION ===== */
  const slideProps = {
    initial: { x: '100%', opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: '100%', opacity: 0 },
    transition: { duration: 0.35, ease: 'easeInOut' },
  };

  const openChildModal = (component, title, width = '40%', left = '30%') => {
    dispatch(
      modalActions.showModalHandler({
        modalWidth: width,
        modalLeft: left,
        modalTitle: title,
        selectedForm: (
          <motion.div {...slideProps}>
            {component}
          </motion.div>
        ),
        showModal: true,
      })
    );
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
      title: 'Generate / View / Versions / Edit',
      align: 'center',
      render: (row) => (
        <>
          <FaIcons.FaEdit
            style={{ marginLeft: 12, cursor: 'pointer' }}
            title="Edit"
            onClick={() =>
              openChildModal(
                <DocumentVersionsPopup
                  document={row}
                  isEdit
                  onClose={() =>
                    dispatch(modalActions.hideModalHandler())
                  }
                />,
                `Edit - ${row.name}`,
                '50%',
                '25%'
              )
            }
          />
        </>
      ),
    },
    {
      title: 'View',
      align: 'center',
      render: (row) => (
        <FaIcons.FaEye
          style={{ cursor: 'pointer' }}
          onClick={() =>
            openChildModal(
              <UploadFilePopup
                document={row}
                onClose={() =>
                  dispatch(modalActions.hideModalHandler())
                }
              />,
              `Upload - ${row.name}`,
              '50%',
              '25%'
            )
          }
        />
      ),
    },
  ];

  return (
    <motion.div {...slideProps}>
      <div className={classes.container}>
        <Popupcard
          title={`Upload Documents - ${selectedItem.clientname}`}
          showBack onBack={onCancel}
        >
          <Table cols={cols} data={documents} striped />
        </Popupcard>
      </div>
    </motion.div>
  );
};

export default UploadDocumentsPopup;
