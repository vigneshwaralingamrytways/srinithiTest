import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  SimpleCard,
  NewTable,
  alertActions,
  useSelector,
  useDispatch,
  classes
} from '../../../Components/CommonImports/CommonImports';

import RegionTable from './Table/RegionTable';
import NewRegion from './NewRegion';
import StatusEditForm from './StatusEditForm';
import ViewPopup from './ViewPopup';
import VerifyPopup from './VerifyPopup';
import UploadDocumentsPopup from './UploadDocumentsPopup';
import InternalDocumentPopup from './InternalDocumentPopup';

function RegionMaster() {
  const dispatch = useDispatch();
  const [showAlert] = useSelector((state) => [state.alertProps.showAlert]);
  const [selectedItem, setSelectedItem] = useState(null);

  /* ================= DATA ================= */
  const [regions, setRegions] = useState([
    { id: 1, rowId: 1, AppNo: "LN-10021", groupName: "Ramesh Kumar", loanAmount: "2500000", loanStatus: "PENDING" },
    { id: 2, rowId: 2, AppNo: "LN-10022", groupName: "Suresh Traders", loanAmount: "1800000", loanStatus: "PENDING" },
    { id: 3, rowId: 3, AppNo: "LN-10023", groupName: "Suresh Kumar", loanAmount: "2500000", loanStatus: "REJECTED" },
    { id: 4, rowId: 4, AppNo: "LN-10024", groupName: "Dinesh Kumar", loanAmount: "2500000", loanStatus: "REJECTED" },
    { id: 5, rowId: 5, AppNo: "LN-10025", groupName: "Sarath Kumar", loanAmount: "2500000", loanStatus: "REJECTED" }
  ]);

  /* ================= SLIDER STATE ================= */
  const [slider, setSlider] = useState({
    open: false,
    action: null,
    item: null
  });

  const closeSlider = () => {
    setSlider({ open: false, action: null, item: null });
  };

  const showFormHandler = (item, action) => () => {
    setSlider({ open: true, action, item });
    setSelectedItem(item);
  };

  /* ================= ALERT ================= */
  const AlertHandler = (msg, type) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: !showAlert,
        alertMessage: msg,
        alertVariant: type,
      })
    );
  };

  /* ================= SAVE ================= */
  const regionSave = (values) => {
    setRegions(prev =>
      prev.map(row => (row.id === values.id ? { ...row, ...values } : row))
    );
  };

  /* ================= SLIDER CONTENT ================= */
  const renderSliderContent = () => {
    switch (slider.action) {
      case 'CheckListItems':
        return <ViewPopup selectedItem={slider.item} onCancel={closeSlider} />;

      case 'Verify':
        return (
          <VerifyPopup
            selectedItem={selectedItem}
            onCancel={closeSlider}
            saveFunction={() => {
              AlertHandler('Verified successfully', 'success');
              closeSlider();
            }}
          />
        );

      case 'ClientDocuments':
        return <UploadDocumentsPopup selectedItem={slider.item} onCancel={closeSlider} />;

      case 'UploadDocuments':
        return <InternalDocumentPopup selectedItem={slider.item} onCancel={closeSlider} />;

      case 'Edit':
        return (
          <NewRegion
            mode="Edit"
            selectedItem={slider.item}
            regionSave={regionSave}
            onCancel={closeSlider}
          />
        );

      case 'STATUS_EDIT':
        return (
          <StatusEditForm
            selectedItem={slider.item}
            regionSave={regionSave}
            onCancel={closeSlider}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div
      className={classes.container}
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        overflowY: 'auto'   // ? ALLOW SCROLL
      }}
    >

      {/* ================= TABLE ================= */}
      <motion.div
        animate={{ x: slider.open ? '-100%' : 0 }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        style={{
          position: 'relative',     // ? FIXED
          width: '100%',
        }}
      >
        <SimpleCard md={12}>
          <div style={{ overflowX: 'auto' }}> {/* ? MOBILE TABLE SCROLL */}
            <NewTable
              title="Approve Loan Application"
              cols={RegionTable(showFormHandler)}
              data={regions}
              rows={10}
            />
          </div>
        </SimpleCard>
      </motion.div>

      {/* ================= SLIDER OVERLAY ================= */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: slider.open ? 0 : '100%' }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        style={{
          position: 'fixed',     // ? FIXED FOR MOBILE
          inset: 0,
          zIndex: 1000,
          background: '#fff',
          overflowY: 'auto'
        }}
      >
        <div
          className="sliderPopup"
          style={{
            width: '100%',        // ? FULL WIDTH ON MOBILE
            maxWidth: '1500px',
            minHeight: '100%',
            margin: '0 auto',
            background: '#fff',
            boxShadow: '0 0 20px rgba(0,0,0,0.25)',
            borderRadius: '6px'
          }}
        >
          {renderSliderContent()}
        </div>
      </motion.div>

    </div>
  );
}

export default RegionMaster;
