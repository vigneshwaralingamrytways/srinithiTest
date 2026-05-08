
import React, { useState } from 'react';
import {
  alertActions,
  useDispatch,
  classes,
  NewTable
} from '../../../Components/CommonImports/CommonImports';
import { motion, AnimatePresence } from 'framer-motion';
import StoreSearchTable from './Table/StoreSearchTable';
import AddStore from './Table/AddStore';
import PdfProcessPlanModal from './PdfProcessPlanModal';

// ?? IMPORT GLOBAL NAVBAR CONTROL
import { moduleActions } from '../../../store/module-slice';

function StoreSearch() {
  const dispatch = useDispatch();

  // STATIC DATA
  const [data, setData] = useState([
    { storeId: 1, storeName: "Central Warehouse", storeType: "Internal", storeStatus: "Active" },
    { storeId: 2, storeName: "Document Storage", storeType: "Internal", storeStatus: "In Active" },
  ]);

  const [activePopup, setActivePopup] = useState(null);
  const [showTable, setShowTable] = useState(true);

  const AlertHandler = (msg, variant) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: msg,
        alertVariant: variant,
      })
    );
  };

  const actions = ["AddStore", "UploadDocument", "ViewDocument"];

  // const showFormHandler = (item, action) => () => {

  //   // ?? HIDE NAVBAR WHEN ANY POPUP OPENS
  //   dispatch(moduleActions.setPopupOpen(true));
  //   setShowTable(false);

  //   if (action === "AddStore") {
  //     setActivePopup(
  //       <AddStore
  //         selectedItem={item}
  //         onClose={() => {
  //           setShowTable(true);
  //           setActivePopup(null);

  //           // ?? SHOW NAVBAR
  //           dispatch(moduleActions.setPopupOpen(false));
  //         }}
  //         onSave={(values) => {
  //           if (values.storeId) {
  //             setData(prev =>
  //               prev.map(d =>
  //                 d.storeId === values.storeId ? { ...values } : d
  //               )
  //             );
  //             AlertHandler("Updated Successfully", "success");
  //           } else {
  //             const newItem = {
  //               ...values,
  //               storeId: Math.floor(Math.random() * 100000),
  //             };
  //             setData(prev => [...prev, newItem]);
  //             AlertHandler("Created Successfully", "success");
  //           }

  //           setShowTable(true);
  //           setActivePopup(null);

  //           // ?? SHOW NAVBAR
  //           dispatch(moduleActions.setPopupOpen(false));
  //         }}
  //       />
  //     );
  //   }

  //   if (action === "UploadDocument" || action === "ViewDocument") {
  //     setActivePopup(
  //       <div style={{ padding: 20 }}>
  //         <h2>{action} Popup</h2>
  //         <button
  //           onClick={() => {
  //             setShowTable(true);
  //             setActivePopup(null);

  //             // ?? SHOW NAVBAR
  //             dispatch(moduleActions.setPopupOpen(false));
  //           }}
  //         >
  //           Close
  //         </button>
  //       </div>
  //     );
  //   }
  // };

  const showFormHandler = (item, action) => () => {
  dispatch(moduleActions.setPopupOpen(true));
  setShowTable(false);

  const closePopup = () => {
    setShowTable(true);
    setActivePopup(null);
    dispatch(moduleActions.setPopupOpen(false));
  };

  if (action === "AddStore") {
    setActivePopup(
      <AddStore
        selectedItem={item}
        onClose={closePopup}
        onSave={(values) => {
          if (values.storeId) {
            setData(prev =>
              prev.map(d =>
                d.storeId === values.storeId ? { ...values } : d
              )
            );
            AlertHandler("Updated Successfully", "success");
          } else {
            setData(prev => [
              ...prev,
              { ...values, storeId: Math.floor(Math.random() * 100000) }
            ]);
            AlertHandler("Created Successfully", "success");
          }
          closePopup();
        }}
      />
    );
  }

  if (action === "ViewDocument") {
    setActivePopup(
      <PdfProcessPlanModal onClose={closePopup} />
    );
  }

  if (action === "UploadDocument") {
    setActivePopup(
      <div style={{ padding: 20 }}>
        <h2>Upload Document</h2>
        <button onClick={closePopup}>Close</button>
      </div>
    );
  }
};

  return (
    <div className={classes.container} style={{ position: 'relative', minHeight: '100vh' }}>
      
      {/* TABLE */}
      <AnimatePresence>
        {showTable && (
          <motion.div
            key="table"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              margin: '25px auto',
              width: '96%',
            }}
          >
            <NewTable
              cols={StoreSearchTable(showFormHandler, actions)}
              data={data}
              striped
              rows={25}
              title="Internal Document"
              showPlusCircle
              handleAddClick={showFormHandler({}, "AddStore")}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* POPUP SLIDER */}
      <AnimatePresence>
        {activePopup && (
          <motion.div
            key="popup"
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'absolute',
              top: '12px',
              left: 0,
              width: '100%',
              minHeight: '100%',
              background: '#fff',
              zIndex: 1000,
              padding: '20px',
              boxSizing: 'border-box',
            }}
          >
            {activePopup}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default StoreSearch;
