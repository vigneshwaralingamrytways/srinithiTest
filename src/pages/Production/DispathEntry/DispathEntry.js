import React, { useState } from "react";
import {
  alertActions,
  classes,
  useSelector,
  useDispatch,
  NewTable
} from "../../../Components/CommonImports/CommonImports";
import { motion, AnimatePresence } from "framer-motion";
import DispathEntryTable from "./Table/DispathEntryTable";
import MCQtyPopup from "./Popup/MCQtyPopup";
import AnotherPopup from "./AnotherPopup";
import InternalDocument from "./InternalDocument";
import { moduleActions } from "../../../store/module-slice";


function DispathEntry(props) {
  const dispatch = useDispatch();

  const [data, setData] = useState([
    { id: 1, storeName: "Internal Staff", storeType: "For employee related approval", storeStatus: "Active" },
    { id: 2, storeName: "External Vendor", storeType: "Vendor approval process", storeStatus: "Inactive" },
    { id: 3, storeName: "Supplier Request", storeType: "Supplier onboarding", storeStatus: "Pending" },
  ]);

  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const AlertHandler = (msg, type) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: !showAlert,
        alertMessage: msg,
        alertVariant: type,
      })
    );
  };

  // Slide-in states
  const [showTable, setShowTable] = useState(true);
  const [activePopup, setActivePopup] = useState(null);

  const actions = ["Add", "edit", "approval", "internal"];

  // ================================
  // SHOW POPUP HANDLER WITH SLIDE
  // ================================
  const showFormHandler = (rowData = {}, action) => () => {
    dispatch(moduleActions.setPopupOpen(true));

    setShowTable(false); // hide table when popup opens

    let popupComponent = null;

    if (action === "Add" || action === "edit") {
      popupComponent = (
        <MCQtyPopup
          data={rowData}
          action={action}
          onSave={saveFunction}
          onCancel={() => {
            setShowTable(true);
            setActivePopup(null);
            dispatch(moduleActions.setPopupOpen(false));

          }}
        />
      );
    } else if (action === "approval") {
      popupComponent = (
        <AnotherPopup
          data={rowData}
          action={action}
          onSave={saveFunction}
          onCancel={() => {
            setShowTable(true);
            setActivePopup(null);
            dispatch(moduleActions.setPopupOpen(false));

          }}
        />
      );
    } else if (action === "internal") {
      popupComponent = (
        <InternalDocument
          data={rowData}
          action={action}
          onSave={saveFunction}
          onCancel={() => {
            setShowTable(true);
            setActivePopup(null);
            dispatch(moduleActions.setPopupOpen(false));

          }}
        />
      );
    }

    setActivePopup(popupComponent); // activate popup
  };

  const saveFunction = (values) => {
    if (values.id) {
      setData((prev) => prev.map((item) => (item.id === values.id ? values : item)));
      AlertHandler("Updated successfully!", "success");
    } else {
      const newRow = { ...values, id: Math.floor(Math.random() * 100000) };
      setData((prev) => [...prev, newRow]);
      AlertHandler("Created successfully!", "success");
    }
    setShowTable(true);
    setActivePopup(null);
    dispatch(moduleActions.setPopupOpen(false));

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
              title="Manage CheckList To LoanType"
              cols={DispathEntryTable(showFormHandler, actions)}
              data={data}
              striped
              rows={25}
              showPlusCircle={true}
              handleAddClick={showFormHandler({}, "Add")}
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

export default DispathEntry;
