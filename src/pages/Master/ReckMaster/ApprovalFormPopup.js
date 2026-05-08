import React, { useState } from "react";
import {
  Popupcard,
  alertActions,
  useDispatch,
  classes as commonClasses,
} from "../../../Components/CommonImports/CommonImports";
import classes from "./Document.module.css";

function ApprovalFormPopup(props) {
  const { selectedItem, onCancel, onSave } = props;
  const dispatch = useDispatch();

  const [formValues, setFormValues] = useState({
    approvalStatus: selectedItem?.approvalStatus || "",
    approvedBy: selectedItem?.approvedBy || "",
    remarks: "",
  });

  const onSubmit = () => {
    selectedItem.approvalStatus = formValues.approvalStatus;
    selectedItem.approvedBy = formValues.approvedBy;

    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: "Approval saved successfully",
        alertVariant: "success",
      })
    );

    if (onSave) onSave(selectedItem);
    onCancel();
  };

  return (
    <div className={commonClasses.container}>
      <Popupcard title="Execution Approval" showBack onBack={onCancel}>

        {/* ================= ORDER SPEC GRID ================= */}
        <div className={classes.responsiveTable}>

          <div className={classes.labelCell}>Approval Status</div>
          <div className={classes.valueCell}>
            <select
              value={formValues.approvalStatus}
              onChange={(e) =>
                setFormValues({ ...formValues, approvalStatus: e.target.value })
              }
            >
              <option value="">Select</option>
              <option value="Verified">Verified</option>
              {/* <option value="Auto Verified">Auto Verified</option> */}
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div className={classes.labelCell}>Approved By</div>
          <div className={classes.valueCell}>
            <select
              value={formValues.approvedBy}
              onChange={(e) =>
                setFormValues({ ...formValues, approvedBy: e.target.value })
              }
            >
              {/* <option value="">Select</option> */}
              <option value="Magesh">Magesh</option>
              {/* <option value="Renuka">Renuka</option>
              <option value="Ramnaryan">Ramnaryan</option> */}
            </select>
          </div>

          {/* ================= FULL WIDTH REMARKS ================= */}
          <div className={classes.fullRow}>
            <div className={classes.fullRowLabel}>Remarks</div>
            <div className={classes.fullRowValue}>
              <textarea
                value={formValues.remarks}
                onChange={(e) =>
                  setFormValues({ ...formValues, remarks: e.target.value })
                }
              />
            </div>
          </div>


          {/* ================= ACTION ROW ================= */}
          {/* ================= ACTION BUTTON ================= */}
          <div className={classes.actionRow}>
            <button className={classes.actionButton} onClick={onSubmit}>
              Approve
            </button>
          </div>


        </div>

      </Popupcard>
    </div>
  );
}

export default ApprovalFormPopup;
