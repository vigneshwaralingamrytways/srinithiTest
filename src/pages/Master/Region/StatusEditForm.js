import React, { useState } from 'react';
import { useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import Popupcard from '../../../UI/cards/Popupcard';
import classes from './Status.module.css';

function NewRegion(props) {
  const dispatch = useDispatch();
  const isViewMode = props.mode === "VIEW";

  const [values, setValues] = useState(props.selectedItem || {});

  const handleChange = (key, value) => {
    setValues(prev => ({ ...prev, [key]: value }));
  };

  const AlertHandler = (alertContent, alertType) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: alertContent,
        alertVariant: alertType,
      })
    );
  };

  const onSave = () => {
    if (isViewMode) {
      props.onCancel();
      return;
    }

    try {
      props.regionSave(values);
      AlertHandler("Loan Updated Successfully", "success");
      props.onCancel();
    } catch (err) {
      AlertHandler("Failed to update loan", "error");
    }
  };

  return (
    <Popupcard
      title={isViewMode ? "View Loan Details" : "Edit Loan"}
      showBack
      onBack={props.onCancel}
    >
      <div className={classes.responsiveTable}>

        {/* ===== ROW 1 ===== */}
        <div style={{ display: "contents" }}>
          <div className={classes.labelCell}>Remarks</div>
          <div className={classes.valueCell}>
            <input
              value={values.remarks || ""}
              disabled={isViewMode}
              onChange={(e) => handleChange("remarks", e.target.value)}
            />
          </div>

          <div className={classes.labelCell}>Loan Status</div>
          <div className={classes.valueCell}>
            <select
              value={values.loanStatus || ""}
              disabled={isViewMode}
              onChange={(e) => handleChange("loanStatus", e.target.value)}
            >
              <option value="">Select</option>
              <option value="APPROVED">APPROVED</option>
              <option value="REJECTED">REJECTED</option>
              <option value="PENDING">PENDING</option>
            </select>
          </div>
        </div>

      </div>

      {/* ===== FOOTER ===== */}
      <div className={classes.popupFooter}>
        {!isViewMode && (
          <button className={classes.primaryBtn} onClick={onSave}>
            Save
          </button>
        )}
        <button className={classes.secondaryBtn} onClick={props.onCancel}>
          {isViewMode ? "Close" : "Cancel"}
        </button>
      </div>
    </Popupcard>
  );
}

export default NewRegion;
