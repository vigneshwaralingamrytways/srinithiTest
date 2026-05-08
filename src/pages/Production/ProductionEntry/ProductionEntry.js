import React, { useState } from 'react';
import {
  NewTable,
  alertActions,
  useSelector,
  useDispatch,
  classes
} from '../../../Components/CommonImports/CommonImports';
import { motion, AnimatePresence } from 'framer-motion';
import useProductionEntryColumns from './Table/ProductionEntryTable';
import EditMemo from './EditMemo';
import { moduleActions } from '../../../store/module-slice';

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
  }
];

function ProductionEntrySearch() {
  const dispatch = useDispatch();
  const showAlert = useSelector((state) => state.alertProps.showAlert);

  /* ===== STATE ===== */
  const [data, setData] = useState(STATIC_DATA);
  const [filters, setFilters] = useState({});
  const [anchorEl, setAnchorEl] = useState(null);

  const [activeItem, setActiveItem] = useState(null);
  const [activePopup, setActivePopup] = useState(null); // "edit" | null

  /* ===== ALERT ===== */
  const AlertHandler = (msg, type) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: !showAlert,
        alertMessage: msg,
        alertVariant: type,
      })
    );
  };

  /* ===== ACTION HANDLER ===== */
  const showFormHandler = (item, action, unitVal) => {
  if (action === 'edit') {
    setActiveItem({ ...item, unitVal });
    setActivePopup('edit');

    // HIDE navbar
    dispatch(moduleActions.setPopupOpen(true));
  }
};


  const closeSlider = () => {
  setActivePopup(null);
  setActiveItem(null);

  // SHOW navbar
  dispatch(moduleActions.setPopupOpen(false));
};


  /* ===== FILTER TEMPLATE ===== */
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
  const cols = useProductionEntryColumns({ showFormHandler });
  return (
    <div className={classes.container}>
      <AnimatePresence mode="wait">

        {/* ===== TABLE VIEW ===== */}
        {!activePopup && (
          <motion.div
            key="table"
            initial={{ x: 0, opacity: 1 }}
            exit={{ x: '-100%', opacity: 0 }}
            transition={{ duration: 0.35 }}
            style={{
              margin:'25px auto',
              height: '100vh',
              width: '96%',
            }}
          >
            <NewTable
              cols={cols}
              data={data}
              striped
              rows={25}
              title="Modify Loan Terms"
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
        )}

        {/* ===== SLIDER VIEW ===== */}
        {activePopup === 'edit' && activeItem && (
          <motion.div
            key="popup"
            {...slideProps}
            style={{
              position: 'fixed',
              top: '25px',
              right: '85px',
              height: '100vh',
              width: '70%',          // ?? control popup width here
              maxWidth: '1020px',     // ?? optional safety limit
              background: '#fff',
              zIndex: 1200,
              boxShadow: '-6px 0 18px rgba(0,0,0,0.15)',
              overflowY: 'auto'
            }}
          >
            <EditMemo
              onCancel={closeSlider}
              selectedItem={activeItem}
              region={activeItem.regionName}
              unit={activeItem.unitVal}
            />
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}

export default ProductionEntrySearch;
