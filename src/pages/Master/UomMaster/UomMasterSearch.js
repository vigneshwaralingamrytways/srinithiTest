import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  useDispatch,
  classes,
  NewTable
} from '../../../Components/CommonImports/CommonImports';
import { moduleActions } from "../../../store/module-slice";

import UomTable from './Table/UomTable';
import AddUom from './AddUom';

function UomMasterSearch() {
  const dispatch = useDispatch();

  /* ---------------- TABLE DATA ---------------- */
  const [originalData] = useState([
    {
      uomId: 1,
      loanno: "LN-001",
      name: "Arun Kumar",
      type: "Home Loan",
      date: "10-10-2024",
      amount: "25,00,000",
      loanType: "Floating",
      maxAmount: "8.5%",
      tds: "Monthly"
    },
    {
      uomId: 1,
      loanno: "LN-002",
      name: "Arul Kumar",
      type: "Home Loan",
      date: "10-10-2024",
      amount: "25,00,000",
      loanType: "Floating",
      maxAmount: "8.5%",
      tds: "Monthly"
    }
  ]);

  const [data, setData] = useState([...originalData]);

  /* ---------------- SLIDER STATE ---------------- */
  const [showSlider, setShowSlider] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  /* ---------------- FILTER STATE ---------------- */
  const [filters, setFilters] = useState({});
  const [anchorEl, setAnchorEl] = useState(null);

  /* ---------------- SLIDE ANIMATION ---------------- */
  const slideProps = {
    initial: { x: '100%' },
    animate: { x: 0 },
    exit: { x: '100%' },
    transition: { duration: 0.35, ease: 'easeInOut' }
  };

  /* ---------------- SAVE FUNCTION ---------------- */
  const saveFunction = (values) => {
    if (values.uomId) {
      setData(prev =>
        prev.map(row =>
          row.uomId === values.uomId ? { ...row, ...values } : row
        )
      );
    } else {
      setData(prev => [
        ...prev,
        {
          ...values,
          uomId: prev.length + 1,
          date: new Date().toLocaleDateString()
        }
      ]);
    }
    setShowSlider(false);
    dispatch(moduleActions.setPopupOpen(false));

  };

  /* ---------------- OPEN SLIDER ---------------- */
  const showFormHandler = (item = {}) => () => {
    setSelectedItem(item);
    dispatch(moduleActions.setPopupOpen(true));

    setShowSlider(true);
  };

  /* ---------------- FILTER TEMPLATE ---------------- */
  const template = {
    fields: [
      { title: "Loan No", type: "text", name: "loanno" },
      { title: "Customer Name", type: "text", name: "name" },
      {
        title: "Loan Type",
        type: "select",
        name: "type",
        options: [
          { value: "Home Loan", label: "Home Loan" },
          { value: "Personal Loan", label: "Personal Loan" },
          { value: "Car Loan", label: "Car Loan" }
        ]
      }
    ]
  };

  /* ---------------- FILTER HANDLERS ---------------- */
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };
 const closeSlider = () => {
  setShowSlider(false);
  dispatch(moduleActions.setPopupOpen(false)); // ?? show navbar
};


  const handleApplyFilter = () => {
    const filtered = originalData.filter(row =>
      Object.entries(filters).every(([k, v]) =>
        !v || row[k]?.toString().toLowerCase().includes(v.toLowerCase())
      )
    );
    setData(filtered);
    setAnchorEl(null);
  };

  const handleResetFilters = () => {
    setFilters({});
    setData([...originalData]);
    setAnchorEl(null);
  };

  /* ---------------- RENDER ---------------- */
  return (
    <div className={classes.container} style={{ position: 'relative' }}>

      {/* TABLE VIEW */}
      {!showSlider && (
        <div
              
              style={{
                position: 'relative',
                top:'25px',
                left:'10px',
                right:'10px',
                width: '98%',
                height: '100vh',
                overflow: 'hidden'
              }}
            >
        <NewTable
          cols={UomTable(showFormHandler, ['Add', 'Edit'])}
          data={data}
          rows={25}
          striped
          title="Create Loan Terms"
          template={template}
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleApplyFilter={handleApplyFilter}
          handleResetFilters={handleResetFilters}
          anchorEl={anchorEl}
          handleFilterClick={(e) => setAnchorEl(e.currentTarget)}
          handleClose={() => setAnchorEl(null)}
          filterColor={Object.values(filters).some(f => f) ? "red" : "green"}
        />
        </div>
      )}

      {/* SLIDER POPUP */}
      <AnimatePresence>
        {showSlider && (
          <motion.div
            {...slideProps}
            style={{
              position: 'fixed',
              top: '25px',
              right: '120px',
              height: '100vh',
              width: '65vw',
              background: '#fff',
              zIndex: 1200,
              boxShadow: '-6px 0 15px rgba(0,0,0,0.2)',
              display: 'flex',
              overflow: 'hidden'
            }}
          >

            <AddUom
              selectedItem={selectedItem}
              saveFunction={saveFunction}
              onCancel={closeSlider}
            />

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default UomMasterSearch;
