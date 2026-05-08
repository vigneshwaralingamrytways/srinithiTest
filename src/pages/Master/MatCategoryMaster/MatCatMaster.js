import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  NewTable,
  alertActions,
  useSelector,
  useDispatch,
} from '../../../Components/CommonImports/CommonImports';

import MatCatTable from './MatCatTable';
import NewMatCat from './NewMatCat';

const staticData = [
  { categoryId: 1, orderNo: "ACC-001", categoryName: "HDFC Bank Limited", categoryType: "Company" },
  { categoryId: 2, orderNo: "ACC-002", categoryName: "ICICI Bank", categoryType: "Company" },
  { categoryId: 3, orderNo: "ACC-003", categoryName: "State Bank of India", categoryType: "Company" },
  { categoryId: 4, orderNo: "ACC-004", categoryName: "Axis Bank", categoryType: "Company" },
  { categoryId: 5, orderNo: "ACC-005", categoryName: "Rahul Sharma", categoryType: "Individual" },
];

function MatCatMaster() {
  const dispatch = useDispatch();

  
  const [showAlert] = useSelector(state => [state.alertProps.showAlert]);

  const [data, setData] = useState(staticData);
  const [filters, setFilters] = useState({});
  const [slider, setSlider] = useState({
    open: false,
    item: null,
    action: null
  });

  const AlertHandler = (msg, type) => {
    dispatch(alertActions.showAlertHandler({
      showAlert: !showAlert,
      alertMessage: msg,
      alertVariant: type,
    }));
  };

  const saveFunction = (matCat) => {
    if (matCat.categoryId && matCat.categoryId > 0) {
      setData(prev =>
        prev.map(item =>
          item.categoryId === matCat.categoryId
            ? { ...item, ...matCat }
            : item
        )
      );
      AlertHandler("Account Updated Successfully", "success");
    } else {
      setData(prev => [
        ...prev,
        {
          ...matCat,
          categoryId: Date.now(),
          orderNo: `ACC-${String(data.length + 1).padStart(3, '0')}`
        }
      ]);
      AlertHandler("Account Created Successfully", "success");
    }
    closeSlider();
  };

  const showFormHandler = (item, action) => () => {
    setSlider({ open: true, item: item || {}, action });
  };

  const closeSlider = () => {
    setSlider({ open: false, item: null, action: null });
  };

  const actions = ["edit", "add"];

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        top:'25px',
        overflow: 'hidden'
      }}
    >

      {/* ================= TABLE ================= */}
      <motion.div
        animate={{ x: slider.open ? '-100%' : 0 }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          justifyContent: 'center'   // ?? centers table
        }}
      >
        {/* ONLY width limiter  no background, no card */}
        <div style={{ width: '98%', top:'25px' }}>   
          <NewTable
            cols={MatCatTable(showFormHandler, actions)}
            data={data}
            striped
            rows={25}
            title="Create Loan Memo"
          />
        </div>
      </motion.div>

      {/* ================= POPUP ================= */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: slider.open ? 0 : '100%' }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          inset: 0,
          // zIndex: 1000,
          display: 'flex',
          justifyContent: 'center'
        }}
      >
        <div style={{ width: '95%' }}>   {/* ?? popup narrower */}
          {slider.open && (
            <NewMatCat
              onCancel={closeSlider}
              saveFunction={saveFunction}
              selectedItem={{ ...slider.item }}
            />
          )}
        </div>
      </motion.div>

    </div>
  );
}

export default MatCatMaster;
