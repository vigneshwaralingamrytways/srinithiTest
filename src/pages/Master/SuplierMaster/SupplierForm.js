import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Button } from "../../../Components/CommonImports/CommonImports";
import { alertActions } from "../../../store/alert-slice";
import Popupcard from "../../../UI/cards/Popupcard";
import classes from "./Supplier.module.css";

function SupplierForm(props) {
  const dispatch = useDispatch();
  const isViewMode = props.mode === "VIEW";

  const [values, setValues] = useState(props.selectedItem || {});
  const [showHistoryTable, setShowHistoryTable] = useState(false);
  const [approvalHistory, setApprovalHistory] = useState([]);
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (key, val) => {
    setValues(prev => ({ ...prev, [key]: val }));
  };

  const AlertHandler = (msg, type) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: msg,
        alertVariant: type,
      })
    );
  };

  const onSave = () => {
    if (isViewMode) return;

    setIsSaving(true);

    try {
      props.suppliersave({
        supplierId: values.supplierId,
        loanStatus: values.loanStatus,
        Remarks: values.Remarks,
      });

      const newApproval = {
        approvalDate: new Date().toLocaleString(),
        approverName: "Admin User",
        status: values.loanStatus,
        remarks: values.Remarks || values.loanStatus,
      };

      setApprovalHistory(prev => [newApproval, ...prev]);
      setShowHistoryTable(true);

      AlertHandler("Supplier updated successfully", "success");
    } catch {
      AlertHandler("Failed to update supplier", "error");
    } finally {
      setIsSaving(false);
    }
  };

  const handleClose = () => props.onCancel();

  return (
    <Popupcard
      title={isViewMode ? "View Supplier" : "Edit Supplier"}
      showBack
      onBack={handleClose}
    >
      {/* ===== MAIN FORM GRID ===== */}
      <div className={classes.responsiveTable}>
        <div style={{ display: "contents" }}>
          <div className={classes.labelCell}>Remarks</div>
          <div className={classes.valueCell}>
            <input
              value={values.Remarks || ""}
              disabled={isViewMode}
              onChange={e => handleChange("Remarks", e.target.value)}
            />
          </div>

          <div className={classes.labelCell}>Loan Status</div>
          <div className={classes.valueCell}>
            <select
              value={values.loanStatus || ""}
              disabled={isViewMode}
              onChange={e => handleChange("loanStatus", e.target.value)}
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
          <Button variant="primary" disabled={isSaving} onClick={onSave}>
            {isSaving ? "Saving..." : "Save"}
          </Button>
        )}
        <Button variant="danger" onClick={handleClose}>
          {isViewMode ? "Close" : "Cancel"}
        </Button>
      </div>

      {/* ===== APPROVAL HISTORY (FGFORM STYLE) ===== */}
      {showHistoryTable && (
        <div style={{ marginTop: "24px" }}>
          <h6 style={{ marginBottom: "12px", fontWeight: 600 }}>
            Approval History
          </h6>

          <div className={classes.responsiveTable}>
            {approvalHistory.map((row, idx) => (
              <React.Fragment key={idx}>
                <div className={classes.labelCell}>Date</div>
                <div className={classes.valueCell}>{row.approvalDate}</div>

                <div className={classes.labelCell}>Approver</div>
                <div className={classes.valueCell}>{row.approverName}</div>

                <div className={classes.labelCell}>Status</div>
                <div className={classes.valueCell}>
                  <span className={`${classes.statusBadge} ${classes[row.status]}`}>
                    {row.status}
                  </span>
                </div>

                <div className={classes.labelCell}>Remarks</div>
                <div className={classes.valueCell}>{row.remarks}</div>
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
    </Popupcard>
  );
}

export default SupplierForm;
