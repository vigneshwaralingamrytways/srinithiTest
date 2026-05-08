import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  SimpleCard,
  NewTable,
  alertActions,
  useDispatch
} from '../../../Components/CommonImports/CommonImports';

import CoHdrTable from './Table/CoHdrTable';
import UploadDocumentsPopup from './UploadDocumentPopup';
import classesModule from '../../../pages/Master/Master.module.css';

function CoHdrSearch() {
  const dispatch = useDispatch();

  /* ================= DATA ================= */
  const [originalData] = useState([
    { rowId: 1, AppNo: 'APP001', clientname: 'ABC Manufacturing Ltd', Type: 'Individual', status: 'PENDING' },
    { rowId: 2, AppNo: 'APP002', clientname: 'XYZ Corp Industries', Type: 'Individual', status: 'PENDING' },
    { rowId: 3, AppNo: 'APP003', clientname: 'BCD Manufacturing Ltd', Type: 'Individual', status: 'PENDING' }
  ]);

  const [data, setData] = useState([...originalData]);

  /* ================= SLIDER STATE ================= */
  const [sliderOpen, setSliderOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [sliderAction, setSliderAction] = useState(null);

  /* ================= FILTER STATE ================= */
  const [filters, setFilters] = useState({});
  const [anchorEl, setAnchorEl] = useState(null);

  /* ================= ALERT ================= */
  const AlertHandler = (msg, type) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: msg,
        alertVariant: type,
      })
    );
  };

  /* ================= ACTION HANDLER ================= */
  const showFormHandler = (item, action) => () => {
    setSelectedItem(item);
    setSliderAction(action);
    setSliderOpen(true);
  };

  const closeSlider = () => {
    setSliderOpen(false);
    setSelectedItem(null);
    setSliderAction(null);
  };

  /* ================= FILTER TEMPLATE ================= */
  const template = {
    fields: [
      { title: 'Application No', type: 'text', name: 'AppNo' },
      { title: 'Client Name', type: 'text', name: 'clientname' },
      {
        title: 'Type',
        type: 'select',
        name: 'Type',
        options: [
          { value: 'Individual', label: 'Individual' },
          { value: 'Firm', label: 'Firm' },
          { value: 'Company', label: 'Company' }
        ]
      }
    ]
  };

  /* ================= FILTER HANDLERS ================= */
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleApplyFilter = () => {
    const filteredData = originalData.filter(row =>
      Object.entries(filters).every(([key, value]) =>
        !value || row[key]?.toString().toLowerCase().includes(value.toLowerCase())
      )
    );
    setData(filteredData);
  };

  const handleResetFilters = () => {
    setFilters({});
    setData([...originalData]);
  };

  /* ================= UI ================= */
  return (
    <div
      className={classesModule.container}
      style={{
        position: 'relative',
        top:'25px',
        width: '100%',
        height: '100vh',
        overflow: 'hidden'
      }}
    >
      {/* ================= TABLE ================= */}
      <motion.div
        animate={{
          opacity: sliderOpen ? 0 : 1,
          pointerEvents: sliderOpen ? 'none' : 'auto'
        }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
        style={{
          height: '100%',
          background: '#f9f9f9'
        }}
      >
        <SimpleCard md={12}>
          <NewTable
            title="Upload Client Doc"
            cols={CoHdrTable(showFormHandler, ['UploadDocuments'])}
            data={data}
            rows={10}
            striped
            template={template}
            filters={filters}
            setFilters={setFilters}
            handleFilterChange={handleFilterChange}
            handleApplyFilter={handleApplyFilter}
            handleResetFilters={handleResetFilters}
            anchorEl={anchorEl}
            handleFilterClick={(e) => setAnchorEl(e.currentTarget)}
            handleClose={() => setAnchorEl(null)}
            filterColor={Object.values(filters).some(f => f) ? 'red' : 'green'}
          />
        </SimpleCard>
      </motion.div>

      {/* ================= SLIDER ================= */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: sliderOpen ? 0 : '100%' }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '15px',
          right: '10px',
          width: '98%',
          height: '%',
          background: '#fff',
          boxShadow: '-6px 0 16px rgba(0,0,0,0.2)',
          zIndex: 1000,
          overflowY: 'auto'
        }}
      >
        {sliderAction === 'UploadDocuments' && sliderOpen && (
          <UploadDocumentsPopup
            selectedItem={selectedItem}
            onCancel={closeSlider}
            onSave={() => {
              AlertHandler('Documents uploaded successfully', 'success');
              closeSlider();
            }}
          />
        )}
      </motion.div>
    </div>
  );
}

export default CoHdrSearch;
