import React, { useState } from "react";
import * as FaIcons from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import {
  modalActions,
  alertActions,
  classes,
} from "../../../Components/CommonImports/CommonImports";
import NewTable from "../../../Components/NewTable/NewTable";
import PalletMasterTable from "./Table/PalletMasterTable";
import PalletPopup from "./PalletPopup"

// Popup component to show pallet details
function PalletDetailPopup({ data, onClose }) {
  return (
    <div style={{ padding: 20, minWidth: 300 }}>
      <h3>Pallet Details</h3>
      <p>
        <strong>Client Type:</strong> {data.clienttype}
      </p>
      <p>
        <strong>Client:</strong> {data.client}
      </p>
      <p>
        <strong>Loan No:</strong> {data.loanno}
      </p>
      <p>
        <strong>Request Type:</strong> {data.requestType}
      </p>
      <p>
        <strong>Request Date:</strong> {data.date}
      </p>
      <p>
        <strong>Remarks:</strong> {data.remarks || "N/A"}
      </p>
      <button onClick={onClose}>Close</button>
    </div>
  );
}

function PalletMaster(props) {
  const [data] = useState([
    {
      clienttype: "A",
      client: "20240419",
      loanno: "Make A",
      requestType: "Type A",
      date: "2025-12-01",
      remarks: "First pallet",
    },
    {
      clienttype: "B",
      client: "2084089",
      loanno: "Make B",
      requestType: "Type B",
      date: "2025-11-30",
      remarks: "Second pallet",
    },
    {
      clienttype: "C",
      client: "8940419",
      loanno: "Make C",
      requestType: "Type C",
      date: "2025-12-05",
      remarks: "Third pallet",
    },
  ]);

  const [showModal, selectedForm] = useSelector((state) => [
    state.modalProps.showModal,
    state.modalProps.selectedForm,
  ]);
  const dispatch = useDispatch();

  const actions = ["Add", "Edit", "Rejection"];

  // Opens modal on clicking Edit icon, showing pallet details popup
  const showFormHandler = (rowData, action) => () => {
    if (action === "Add") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...rowData },
          selectedForm: (
            <PalletPopup
              data={rowData}
              onClose={() => dispatch(modalActions.hideModalHandler())}
            />
          ),
          showModal: true,
        })
      );
    }
  };

  return (
    <div className={classes.container}>
      <NewTable
        cols={PalletMasterTable(showFormHandler, actions)}
        data={data}
        striped
        rows={25}
        title="Manage Customer IDL"
        showPlusCircle={true}
        handleAddClick={showFormHandler({}, "Add")}
      />

      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
          onClick={() => dispatch(modalActions.hideModalHandler())}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ background: "white", borderRadius: 8, padding: 20, minWidth: 320, maxWidth: "90%" }}
          >
            {selectedForm}
          </div>
        </div>
      )}
    </div>
  );
}

export default PalletMaster;
