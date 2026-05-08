import React, { useState } from "react";
import classes from "./Newmatcat.module.css";

function NewMatCat({ selectedItem, saveFunction, onCancel }) {
  const [values, setValues] = useState(selectedItem || {});

  const handleChange = (key, val) => {
    setValues(prev => ({ ...prev, [key]: val }));
  };

  const onSave = () => {
    saveFunction(values);
  }; const bankDetails = {
    bankName: 'HDFC Bank',
    branchName: 'T Nagar',
    accountNumber: '123456789012',
    ifscCode: 'HDFC0001234',
  };

  return (
    <div className={classes.page}>
      {/* ===== HEADER ===== */}
      <div className={classes.header}>
        <span className={classes.back} onClick={onCancel}>&larr;</span>
        <h4>{selectedItem?.loanno ? `Add Loan Terms  ${selectedItem.loanno}` : "Add Internal Memo"}</h4>
      </div>

      {/* ===== DISBURSEMENT SECTION ===== */}
      <div className={classes.section}>
        <div className={classes.sectionTitle}>Disbursement Details</div>

        {/* Row 1 */}
        <div className={classes.twoColRow}>
          <div className={classes.verticalField}>
            <label>Customer Name</label>
            <input
              value={values.customerName || ""}
              onChange={(e) => handleChange("customerName", e.target.value)}
            />
          </div>

          <div className={classes.verticalField}>
            <label>Disbursement Ref No</label>
            <input
              value={values.disbRef || ""}
              onChange={(e) => handleChange("disbRef", e.target.value)}
            />
          </div>
        </div>

        {/* Multi-line */}
        <div className={classes.verticalField}>
          <label>Disbursement Description</label>
          <textarea
            rows={3}
            value={values.disbDesc || ""}
            onChange={(e) => handleChange("disbDesc", e.target.value)}
          />
        </div>

        {/* Row 2 */}
        <div className={classes.twoColRow}>
          <div className={classes.verticalField}>
            <label>Use of Funds</label>
            <input
              value={values.useOfFunds || ""}
              onChange={(e) => handleChange("useOfFunds", e.target.value)}
            />
          </div>

          <div className={classes.verticalField}>
            <label>Current Disbursed Amount</label>
            <input
              value={values.currentAmt || ""}
              onChange={(e) => handleChange("currentAmt", e.target.value)}
            />
          </div>
        </div>

        {/* Multi-line */}
        <div className={classes.verticalField}>
          <label>Remarks</label>
          <textarea
            rows={3}
            value={values.remarks || ""}
            onChange={(e) => handleChange("remarks", e.target.value)}
          />
        </div>
      </div>



      {/* ===== BANK DETAILS ===== */}
      <div className={classes.section}>
        <div className={classes.sectionTitle}>Bank Details</div>

        <div className={classes.grid}>
          <div className={classes.field}>
            <label>Bank Name</label>
            <input value={bankDetails.bankName} disabled />
          </div>

          <div className={classes.field}>
            <label>Branch Name</label>
            <input value={bankDetails.branchName} disabled />
          </div>

          <div className={classes.field}>
            <label>Account Number</label>
            <input value={bankDetails.accountNumber} disabled />
          </div>

          <div className={classes.field}>
            <label>IFSC Code</label>
            <input value={bankDetails.ifscCode} disabled />
          </div>
        </div>
      </div>


      {/* ===== ACTION BUTTONS ===== */}
      <div className={classes.actions}>
        <button className={classes.cancel} onClick={onCancel}>Cancel</button>
        <button className={classes.save} onClick={onSave}>Save</button>
      </div>
    </div>
  );
}

export default NewMatCat;
