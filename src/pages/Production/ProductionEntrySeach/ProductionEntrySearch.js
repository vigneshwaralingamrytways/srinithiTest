import React, { useState } from 'react';
import {
  NewTable,
  alertActions,
  modalActions,
  useSelector,
  useDispatch,
  classes
} from '../../../Components/CommonImports/CommonImports';
import { moduleActions } from '../../../store/module-slice';
import { motion, AnimatePresence } from 'framer-motion';
import Memo from './Memo';
import Loan from './Loan';
import ProductionEntrysearchtable from './Table/ProductionEntrysearchtable';
import UploadDocumentsPopup from './UploadDocumentsPopup';

/* ===== SLIDE CONFIG ===== */
const slideProps = {
  initial: { x: '100%', opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: '100%', opacity: 0 },
  transition: { duration: 0.35, ease: 'easeInOut' }
};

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
  },
  {
    date: "2025-12-10 / 2026-01-10",
    applicationNo: "APP004",
    groupName: "XCV Engineering Ltd",
    countryName: "Company",
    limit: "75,000",
    disperse: "0",
    loanStatus: "REJECTED",
    verifiedBy: "Suresh Patel",
    remarks: "Insufficient collateral",
    AppNo: "APP004",
    regionName: "North America"
  },
  {
    date: "2025-12-10 / 2026-01-10",
    applicationNo: "APP005",
    groupName: "RST Engineering Ltd",
    countryName: "Company",
    limit: "75,000",
    disperse: "0",
    loanStatus: "REJECTED",
    verifiedBy: "Suresh Patel",
    remarks: "Insufficient collateral",
    AppNo: "APP005",
    regionName: "North America"
  },
];

function ProductionEntrySearch() {
  const dispatch = useDispatch();
  const showAlert = useSelector((state) => state.alertProps.showAlert);

  /* ================= STATE ================= */
  const [data, setData] = useState(STATIC_DATA);
  const [filters, setFilters] = useState({});
  const [anchorEl, setAnchorEl] = useState(null);

  const [activePopup, setActivePopup] = useState(null); // NEW: track which popup is active
  const [activeItem, setActiveItem] = useState(null);   // NEW: track selected row
  const [unitVal, setUnitVal] = useState(null);         // optional unit value
  const [openMenuRow, setOpenMenuRow] = useState(null);

  const toggleMenu = (appNo) => {
    setOpenMenuRow(prev => (prev === appNo ? null : appNo));
  };

  const closeMenu = () => setOpenMenuRow(null);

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
  const handleActionClick = (item, action, unit) => {
  setActiveItem(item);
  setUnitVal(unit);
  setActivePopup(action);

  // HIDE navbar globally
  dispatch(moduleActions.setPopupOpen(true));
};


  const handlePopupClose = () => {
  setActivePopup(null);
  setActiveItem(null);
  setUnitVal(null);

  // SHOW navbar globally
  dispatch(moduleActions.setPopupOpen(false));
};

  /* ================= FILTER TEMPLATE ================= */
  const template = {
    fields: [
      { title: "Loan No", type: "text", name: "applicationNo" },
      { title: "Customer Name", type: "text", name: "groupName" },
      {
        title: "Loan Type", type: "select", name: "countryName", options: [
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
const popupWrapperStyle = {
  maxWidth: '1100px',      // ?? control popup width here
  width: '78%',
  margin: '24px auto',
  right:'15px',    // ?? center horizontally
};
const tableWrapperStyle = {
  maxWidth: '1100px',   // adjust as needed
  width: '100%',
  margin: '25px auto',  // center horizontally
};


  return (
    <div className={classes.container}>
      <AnimatePresence>
        {!activePopup && (
          <motion.div
            key="table"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div style={tableWrapperStyle}>
            <NewTable
              cols={ProductionEntrysearchtable({
                openMenuRow,
                toggleMenu,
                closeMenu,
                handleActionClick
              })}
              data={data}
              striped
              rows={25}
              title="Manage Loan"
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
          </motion.div>
        )}

        {activePopup && activeItem && (
          <motion.div {...slideProps} key="popup">
            <div style={popupWrapperStyle}>

              {activePopup === "View" && (
                <Memo
                  onCancel={handlePopupClose}
                  selectedItem={activeItem}
                  region={activeItem.regionName}
                  unit={unitVal}
                />
              )}

              {activePopup === "edit" && (
                <Loan
                  onCancel={handlePopupClose}
                  selectedItem={activeItem}
                  region={activeItem.regionName}
                  unit={unitVal}
                />
              )}

              {activePopup === "ClientDocuments" && (
                <UploadDocumentsPopup
                  selectedItem={activeItem}
                  onCancel={handlePopupClose}
                  onSave={(uploadData) => {
                    handlePopupClose();
                    AlertHandler(
                      `${uploadData.AppNo} documents uploaded successfully`,
                      'success'
                    );
                    console.log('Uploaded files:', uploadData.files);
                  }}
                />
              )}

            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}

export default ProductionEntrySearch;
