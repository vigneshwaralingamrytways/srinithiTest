import React, { useState } from "react";
import { useDispatch, useSelector, classes, NewTable, alertActions } from "../../../Components/CommonImports/CommonImports";
import { motion, AnimatePresence } from "framer-motion";
import OrderTable from "./OrderTable";
import ChecklistForm from "./ChecklistForm";
import { moduleActions } from "../../../store/module-slice";


function POSearch() {
  const dispatch = useDispatch();

  // Table data
  const [checkdata, setcheckData] = useState([
    { dataId: 1, dataName: "Central Warehouse", dataType: "Internal", dataStatus: "Active" },
    { dataId: 2, dataName: "Document Storage", dataType: "Internal", dataStatus: "In Active" },
  ]);

  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant
  ]);

  const AlertHandler = (msg, variant) => {
    dispatch(alertActions.showAlertHandler({
      showAlert: !showAlert,
      alertMessage: msg,
      alertVariant: variant
    }));
  };

  // Table visibility and popup state
  const [showTable, setShowTable] = useState(true);
  const [activePopup, setActivePopup] = useState(null);

  // Show slide popup
  const showFormHandler = (item = {}, action) => () => {
    setShowTable(false); // hide table
    dispatch(moduleActions.setPopupOpen(true));

    setActivePopup(
      <ChecklistForm
        selectedItem={item}
        saveFunction={(values) => {
          if (values.dataId) {
            setcheckData((prev) =>
              prev.map((d) => (d.dataId === values.dataId ? { ...values } : d))
            );
            AlertHandler("Updated Successfully", "success");
          } else {
            const newItem = { ...values, dataId: Math.floor(Math.random() * 100000) };
            setcheckData((prev) => [...prev, newItem]);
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
              cols={OrderTable(showFormHandler)}
              data={checkdata}
              striped
              rows={25}
              title="Manage Loan Type"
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
              top: '12px',
              left: 0,
              width: "100%",
              minHeight: "100%",
              background: "white",
              zIndex: 1000,
              padding: "20px",
              boxSizing: "border-box",
            }}
          >
            {activePopup}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default POSearch;

// Example validation function (remains unchanged)
export function validate(watchValues, errorMethods) {
  let { errors, setError, clearErrors } = errorMethods;

  if (watchValues["firstname"] === "Admin") {
    if (!errors["firstname"]) {
      setError("firstname", {
        type: "manual",
        message: "You cannot use this first name",
      });
    }
  } else {
    if (errors["firstname"] && errors["firstname"]["type"] === "manual") {
      clearErrors("firstname");
    }
  }
}
