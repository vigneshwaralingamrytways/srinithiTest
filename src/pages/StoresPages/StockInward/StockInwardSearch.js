import React, { useState } from "react";
import {
  alertActions,
  useDispatch,
  useSelector,
  classes,
  NewTable
} from "../../../Components/CommonImports/CommonImports";
import StockInwardForm from "./StockInwardForm";
import PurchaseRequestTable from "./StockInwardTable";
import { motion, AnimatePresence } from "framer-motion";
import { moduleActions } from "../../../store/module-slice";


function StockInwardSearch(props) {
  // STATIC DATA
  const [matInwards, setMatInwards] = useState([
    { inwardId: 1, inwardName: "Central Warehouse", inwardType: "Internal", inwardStatus: "Active" },
    { inwardId: 2, inwardName: "Document Storage", inwardType: "Internal", inwardStatus: "In Active" },
  ]);

  const dispatch = useDispatch();
  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant
  ]);

  const AlertHandler = (msg, variant) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: !showAlert,
        alertMessage: msg,
        alertVariant: variant
      })
    );
  };

  // Table visibility and popup state
  const [showTable, setShowTable] = useState(true);
  const [activePopup, setActivePopup] = useState(null);

  // Actions
  const actions = ["add", "edit"];

  // Show popup
  const showFormHandler = (item = {}, action) => () => {
    setShowTable(false); // hide table
    dispatch(moduleActions.setPopupOpen(true));

    setActivePopup(
      <StockInwardForm
        selectedItem={item}
        saveFunction={(values) => {
          if (values.inwardId) {
            setMatInwards((prev) =>
              prev.map((d) => (d.inwardId === values.inwardId ? { ...values } : d))
            );
            AlertHandler("Updated Successfully", "success");
          } else {
            const newItem = { ...values, inwardId: Math.floor(Math.random() * 100000) };
            setMatInwards((prev) => [...prev, newItem]);
            AlertHandler("Created Successfully", "success");
          }
          setShowTable(true);
          setActivePopup(null);
          dispatch(moduleActions.setPopupOpen(false));

        }}
        onCancel={() => {
          setShowTable(true);
          setActivePopup(null);
          dispatch(moduleActions.setPopupOpen(false));

        }}
      />
    );
  };

  return (
    <div className={classes.container} style={{ position: "relative", minHeight: "100vh" }}>
      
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
              width:'96%'
            }}
          >
            <NewTable
              cols={PurchaseRequestTable(showFormHandler, actions)}
              data={matInwards}
              striped
              rows={25}
              title="Loan Closure CheckList"
              showPlusCircle={true}
              handleAddClick={showFormHandler({}, "add")}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-in popup */}
      <AnimatePresence>
        {activePopup && (
          <motion.div
            key="popup"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: "absolute",
              top: '15px',
              left: 0,
              width: "100%",
              minHeight: "100%",
              background: "white",
              zIndex: 1000,
              padding: "20px",
              boxSizing: "border-box"
            }}
          >
            {activePopup}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default StockInwardSearch;
