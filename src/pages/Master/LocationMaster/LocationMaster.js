// src/Pages/LocationMaster/LocationMaster.jsx
import React, { useState } from 'react';
import {
  NewTable,
  classes,
} from '../../../Components/CommonImports/CommonImports';

import FGform from './FGform';
import ViewDocument from './View Document';
import LocationTable from './LocationTable';
import { useDispatch } from "react-redux";
import { moduleActions } from "../../../store/module-slice"; // adjust path if needed


function LocationMaster(props) {

  /* ================= STATE ================= */
  const [activeView, setActiveView] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);
const dispatch = useDispatch();
  /* ================= STATIC DATA ================= */
  const [data, setData] = useState([
    {
      AppNo: 'APP001',
      id: 1,
      date: '01-12-2025 to 01-12-2026',
      clienttype: 'Individual',
      clientname: 'Ravi Kumar',
      receipttype: 'Home Loan Receipt',
      allocated: 'Yes',
      loanAmount: 500000,
      loanType: 'Home Loan',
      branch: 'Chennai Main',
    },
    {
      AppNo: 'APP002',
      id: 2,
      date: '05-11-2025 to 05-11-2026',
      clienttype: 'Corporate',
      clientname: 'ABC Industries Pvt Ltd',
      receipttype: 'Term Loan Receipt',
      allocated: 'No',
      loanAmount: 2500000,
      loanType: 'Term Loan',
      branch: 'Coimbatore',
    },
    {
      AppNo: 'APP003',
      id: 3,
      date: '10-10-2025 to 10-10-2026',
      clienttype: 'Individual',
      clientname: 'Meena Sharma',
      receipttype: 'OD Receipt',
      allocated: 'Yes',
      loanAmount: 300000,
      loanType: 'Overdraft',
      branch: 'Madurai',
    },
  ]);

  /* ================= ACTIONS ================= */
  const actions = ['Add', 'viewDocuments', 'Rejection'];

  /* ================= FILTER STATE ================= */
  const [filters, setFilters] = useState({});
  const [anchorEl, setAnchorEl] = useState(null);

  const template = {
    fields: [
      { title: "Client Name", type: "text", name: "clientname" },
      {
        title: "Client Type",
        type: "select",
        name: "clienttype",
        options: [
          { value: "Individual", label: "Individual" },
          { value: "Corporate", label: "Corporate" }
        ]
      },
      { title: "Receipt Type", type: "text", name: "receipttype" },
    ]
  };

  const handleFilterClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleApplyFilter = () => {
    const filteredData = data.filter((row) =>
      Object.entries(filters).every(([key, value]) => {
        if (!value) return true;
        return row[key]?.toString().toLowerCase().includes(value.toLowerCase());
      })
    );
    setData(filteredData);
    handleClose();
  };

  const handleResetFilters = () => {
    setFilters({});
    setData([
      ...data
    ]);
    handleClose();
  };

  /* ================= SLIDER HANDLERS ================= */
  const showFormHandler = (item, action) => () => {
    setSelectedRow(item);
    setActiveView(action);
     dispatch(moduleActions.setPopupOpen(true));
  };

  const closeSlider = () => {
    setActiveView(null);
    setSelectedRow(null);
    dispatch(moduleActions.setPopupOpen(false));
  };

  const renderSliderContent = () => {
    switch (activeView) {
      case 'Add':
        return (
          <FGform
            selectedItem={selectedRow}
            onCancel={closeSlider}
          />
        );

      case 'viewDocuments':
        return (
          <ViewDocument
            selectedItem={selectedRow}
            onCancel={closeSlider}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className={classes.container} style={{ position: 'relative' }}>

      {/* ================= TABLE ================= */}
      {!activeView && (
         <div style={{ width: '98%', margin: '25px auto 0 auto' }}> 
        <NewTable
          cols={LocationTable(showFormHandler, actions)}
          data={data}
          striped
          rows={25}
          title="Create Loan Receipt"
          template={template}
          filters={filters}
          setFilters={setFilters}
          handleFilterChange={handleFilterChange}
          handleApplyFilter={handleApplyFilter}
          handleResetFilters={handleResetFilters}
          anchorEl={anchorEl}
          handleFilterClick={handleFilterClick}
          handleClose={handleClose}
          filterColor={Object.values(filters).some(f => f) ? "red" : "green"}
        />
        </div>
      )}

      {/* ================= SLIDER ================= */}
      <div
        style={{
          position: 'fixed',
          top: '12px',
           right: activeView ? '12px' : '-100%',
          width: '80%',
          height: '100vh',
          background: '#fff',
          boxShadow: '-4px 0 12px rgba(0,0,0,0.15)',
          transition: 'right 0.35s ease-in-out',
          zIndex: 1000,
          overflowY: 'auto',
        }}
      >
        {activeView && renderSliderContent()}
      </div>

    </div>
  );
}

export default LocationMaster;
