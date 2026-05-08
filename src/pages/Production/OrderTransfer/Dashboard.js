import React, { useState } from 'react';
import { useDispatch, classes, modalActions, alertActions ,NewTable} from '../../../Components/CommonImports/CommonImports';
import { motion, AnimatePresence } from 'framer-motion';
// import NewTable from '../../../Components/CommonImports/CommonImports/NewTable';
import DashboardTable from './Table/DashboardTable';
import FgTransfer from './Popup/FgTransfer';
import { moduleActions } from '../../../store/module-slice';


function Dashboard(props) {
  const dispatch = useDispatch();

  // Static data
  const [data, setData] = useState([
    { storeId: 1, storeName: "Central Warehouse", storeType: "Internal", storeStatus: "Active" },
    { storeId: 2, storeName: "Document Storage", storeType: "Internal", storeStatus: "In Active" },
  ]);

  const [activePopup, setActivePopup] = useState(null); // active popup component
  const [showTable, setShowTable] = useState(true); // table visibility

  const AlertHandler = (msg, variant) => {
    dispatch(alertActions.showAlertHandler({
      showAlert: true,
      alertMessage: msg,
      alertVariant: variant
    }));
  };

  const actions = ["FgTransfer", "UploadDocument", "ViewDocument"];

  // Show popup on action click
  const showFormHandler = (item, action) => () => {
    if (action === "FgTransfer") {
      setShowTable(false); // hide table
      dispatch(moduleActions.setPopupOpen(true));
      setActivePopup(
        <FgTransfer
          selectedItem={item}
          onClose={() => {
            setShowTable(true); // show table again
            setActivePopup(null);
          }}
          onSave={(values) => {
            if (values.storeId) {
              setData(prev => prev.map(d => d.storeId === values.storeId ? { ...values } : d));
              AlertHandler("Updated Successfully", "success");
            } else {
              const newItem = { ...values, storeId: Math.floor(Math.random() * 100000) };
              setData(prev => [...prev, newItem]);
              AlertHandler("Created Successfully", "success");
            }
            setShowTable(true);
            setActivePopup(null);
          }}
        />
      );
    }

    if (action === "UploadDocument" || action === "ViewDocument") {
      setShowTable(false);
        dispatch(moduleActions.setPopupOpen(true));
      setActivePopup(
        <div style={{ padding: 20 }}>
          <h2>{action} Popup</h2>
          <button onClick={() => { setShowTable(true); setActivePopup(null); }}>Close</button>
        </div>
      );
    }
  };

  return (
    <div className={classes.container} style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Table */}
      <AnimatePresence>
        {showTable && (
          <motion.div
            key="table"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              margin:'25px auto',
              width:'98%'
            }}
          >
            <NewTable
              cols={DashboardTable(showFormHandler, actions)}
              data={data}
              striped
              rows={25}
              title="Customer Document"
              showPlusCircle={true}
              handleAddClick={showFormHandler({}, "FgTransfer")}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Popup */}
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
              background: 'white',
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

export default Dashboard;
