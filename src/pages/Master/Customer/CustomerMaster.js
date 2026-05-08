import React, { useState, useEffect } from 'react';
import {
  NewTable,
  alertActions,
  useSelector,
  useDispatch,
  classes
} from '../../../Components/CommonImports/CommonImports';
import { motion } from 'framer-motion';
import { moduleActions } from '../../../store/module-slice';
import CustomerTable from './Table/CustomerTable';
import ApprovalFormPopup from './ApprovalFormPopup';
import Memo from './Memo';
import Loan from './Loan';
import UploadDocumentsPopup from './UploadDocumentsPopup';

/* ================= STATIC DATA ================= */
const STATIC_DATA = [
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
];

function CustomerMaster() {
  const dispatch = useDispatch();
  const showAlert = useSelector((state) => state.alertProps.showAlert);

  const [data, setData] = useState(STATIC_DATA);
  const [filters, setFilters] = useState({});
  const [anchorEl, setAnchorEl] = useState(null);

  /* ================= SLIDER STATE ================= */
  const [slider, setSlider] = useState({
    open: false,
    action: null,
    item: null,
    unit: null
  });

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

  /* ================= ACTION HANDLER ================= */
  const showFormHandler = (item, action, unitVal) => {
    if (["View", "edit", "ClientDocuments", "approve"].includes(action)) {
      setSlider({
        open: true,
        action,
        item,
        unit: unitVal
      });

      // HIDE navbar
      dispatch(moduleActions.setPopupOpen(true));
    }
  };


  /* ================= FILTER TEMPLATE ================= */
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
      }
    ]
  };

  const handleFilterClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleApplyFilter = () => {
    const filteredData = STATIC_DATA.filter((row) =>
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
    setData([...STATIC_DATA]);
    handleClose();
  };

  return (
    <div
      className={classes.container}
      style={{ position: "relative", overflow: "hidden", height: "100vh" }}
    >

      {/* ================= TABLE ================= */}
      <motion.div
        animate={{
          opacity: slider.open ? 0 : 1,
          scale: slider.open ? 0.98 : 1,
          pointerEvents: slider.open ? "none" : "auto",
        }}
        transition={{ duration: 0.25 }}
        style={{
          height: "100%",
          margin: '25px auto',
          width: '98%'
        }}
      >
        <NewTable
          cols={CustomerTable({ showFormHandler })}
          data={data}
          striped
          rows={25}
          title="Approve Loan Terms"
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
      </motion.div>

      {/* ================= OVERLAY ================= */}
      {slider.open && (
        <div
          onClick={() => setSlider({ open: false })}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.25)",
            zIndex: 1200
          }}
        />
      )}

      {/* ================= SLIDER (FULL WIDTH) ================= */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: slider.open ? 0 : "100%" }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "fixed",
          top: "25px",
          right: 0,                               // ? must be 0
          width: "80%",              // ? compensate padding
          height: "100%",
          marginRight: "15px",                    // ? visual padding
          background: "#fff",
          zIndex: 1300,
          overflowY: "auto",
          boxShadow: "-6px 0 16px rgba(0,0,0,0.15)",
        }}
      >




        {slider.open && slider.action === "View" && (
          <Memo
            selectedItem={slider.item}
            region={slider.item.regionName}
            unit={slider.unit}
            onCancel={() => setSlider({ open: false })}
          />
        )}

        {slider.open && slider.action === "edit" && (
          <Loan
            selectedItem={slider.item}
            region={slider.item.regionName}
            unit={slider.unit}
            onCancel={() => setSlider({ open: false })}
          />
        )}

        {slider.open && slider.action === "ClientDocuments" && (
          <UploadDocumentsPopup
            selectedItem={slider.item}
            onCancel={() => setSlider({ open: false })}
            onSave={(uploadData) => {
              setSlider({ open: false });
              AlertHandler(
                `${uploadData.AppNo} documents uploaded successfully`,
                "success"
              );
            }}
          />
        )}

        {slider.open && slider.item && slider.action === "approve" && (
          <ApprovalFormPopup
            selectedItem={slider.item}
            onCancel={() => setSlider({ open: false })}
            onSuccess={() => {
              setSlider({ open: false });
              AlertHandler("Loan approved successfully", "success");
            }}
          />
        )}
      </motion.div>
    </div>
  );
}

export default CustomerMaster;
