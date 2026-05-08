import React, { useState } from 'react';
import { useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { NewTable } from '../../../Components/CommonImports/CommonImports';
import DepTable from './DepTable';
import Memo from './Memo';
import classes from '../Master.module.css';
import { moduleActions } from "../../../store/module-slice";

function DepMasterSearch() {
  const dispatch = useDispatch();

  const AlertHandler = (alertContent, alertType) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: alertContent,
        alertVariant: alertType,
      })
    );
  };

  /* ================= STATIC DATA ================= */
  const [originalData] = useState([
    {
      date: "2025-12-01 / 2025-12-31",
      applicationNo: "APP001",
      groupName: "ABC Manufacturing Pvt Ltd",
      countryName: "Individual",
      limit: "5,00,000",
      disperse: "4,50,000",
      loanStatus: "PENDING",
      verifiedBy: "Credit Officer",
      remarks: "Initial review completed",
      AppNo: "APP001",
      regionName: "North India"
    },
    {
      date: "2025-11-15 / 2025-12-15",
      applicationNo: "APP002",
      groupName: "XYZ Auto Components",
      countryName: "Firm",
      limit: "12,50,000",
      disperse: "10,00,000",
      loanStatus: "APPROVED",
      verifiedBy: "Rajesh Kumar",
      remarks: "Documents verified, limit sanctioned",
      AppNo: "APP002",
      regionName: "South India"
    },
    {
      date: "2025-12-10 / 2026-01-10",
      applicationNo: "APP003",
      groupName: "PQR Engineering Ltd",
      countryName: "Company",
      limit: "75,000",
      disperse: "0",
      loanStatus: "REJECTED",
      verifiedBy: "Suresh Patel",
      remarks: "Insufficient collateral",
      AppNo: "APP003",
      regionName: "North America"
    }
  ]);

  const [data, setData] = useState([...originalData]);
  const [filters, setFilters] = useState({});
  const [anchorEl, setAnchorEl] = useState(null);

  const template = {
    fields: [
      { title: "Loan No", type: "text", name: "applicationNo" },
      { title: "Customer Name", type: "text", name: "groupName" },
      {
        title: "Loan Type",
        type: "select",
        name: "countryName",
        options: [
          { value: "Individual", label: "Individual" },
          { value: "Firm", label: "Firm" },
          { value: "Company", label: "Company" }
        ]
      },
    ]
  };

  /* ================= FILTER HANDLERS ================= */
  const handleFilterClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleApplyFilter = () => {
    const filteredData = originalData.filter(row =>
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
    setData([...originalData]);
    handleClose();
  };

  /* ================= SLIDER STATE ================= */
  const [activeView, setActiveView] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);

  /* ================= SLIDER HANDLERS ================= */
  const openSlider = (row, action) => {
    setSelectedRow(row);
    setActiveView(action);
    dispatch(moduleActions.setPopupOpen(true));
  };

  const closeSlider = () => {
    setSelectedRow(null);
    setActiveView(null);
    dispatch(moduleActions.setPopupOpen(false));
  };

  return (
    <div style={{ position: 'relative' }}>

      {/* ================= TABLE ================= */}
      {!activeView && (
        <div style={{ width: '80vw', margin: '25px 18px' }}>
          <NewTable
            cols={DepTable(openSlider)}
            data={data}
            template={template}
            title="Create Loan Memo"
            rows={25}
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

      {/* ================= FULL WIDTH SLIDER ================= */}
      <div
      className="sliderContainer hideScrollbar"
        style={{
          position: 'fixed',
          top: '25px',
          right: '45px',
          width: '75%',
          height: '100vh',
          backgroundColor: '#fff',
          transform: activeView ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.35s ease-in-out',
          zIndex: 2000,
          overflowY: 'auto'
        }}
      >
        {activeView && (
          <Memo
            selectedItem={selectedRow}
            onCancel={closeSlider}
          />
        )}
      </div>

    </div>
  );
}

export default DepMasterSearch;
