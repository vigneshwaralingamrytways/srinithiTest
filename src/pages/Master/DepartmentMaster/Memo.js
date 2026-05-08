import React, { useState } from "react";
import { useDispatch } from "react-redux";
import {
  Button,
  Popupcard,
} from "../../../Components/CommonImports/CommonImports";
import { alertActions } from "../../../store/alert-slice";
import classes from "./Memo.module.css"; // ? SAME CSS

function Memo(props) {
  const dispatch = useDispatch();

  /* ================= STATIC DATA ================= */
  const staticBankData = {
    feefixed: props.selectedItem?.groupName || "ABC Manufacturing Pvt Ltd",
    feevariable: "HDFC Bank",
    repayment: "123456789012",
    code: "HDFC0001234",
  };

  /* ================= STATE ================= */
  const [values, setValues] = useState({
    ...props.selectedItem,
    ...staticBankData,
  });

  const handleChange = (key, val) => {
    setValues(prev => ({ ...prev, [key]: val }));
  };

  const onSave = () => {
    props.saveFunction(values);

    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: "Memo saved successfully",
        alertVariant: "success",
      })
    );

    props.onCancel();
  };

  const popupTitle = `Internal Memo - ${
    props.selectedItem?.applicationNo || "N/A"
  } | ${props.selectedItem?.groupName || "Customer"}`;

  return (
    <Popupcard title={popupTitle} showBack onBack={props.onCancel}>

      <div className={classes.responsiveTable}>

        {/* ===== ROW 1 ===== */}
        <div style={{ display: "contents" }}>
          <div className={classes.labelCell}>
            Disbursement Identifier (Ref No)
          </div>
          <div className={classes.valueCell}>
            <input
              value={values.refno || ""}
              onChange={e => handleChange("refno", e.target.value)}
            />
          </div>

          <div className={classes.labelCell}>Disbursement Desc</div>
          <div className={classes.valueCell}>
            <input
              value={values.uomName || ""}
              onChange={e => handleChange("uomName", e.target.value)}
            />
          </div>
        </div>

        {/* ===== ROW 2 ===== */}
        <div style={{ display: "contents" }}>
          <div className={classes.labelCell}>
            Use of Funds for Sanc Limit
          </div>
          <div className={classes.valueCell}>
            <input
              value={values.type || ""}
              onChange={e => handleChange("type", e.target.value)}
            />
          </div>

          <div className={classes.labelCell}>Security</div>
          <div className={classes.valueCell}>
            <input
              value={values.amount || ""}
              onChange={e => handleChange("amount", e.target.value)}
            />
          </div>
        </div>

        {/* ===== ROW 3 ===== */}
        <div style={{ display: "contents" }}>
          <div className={classes.labelCell}>
            Current Disbursed Amt
          </div>
          <div className={classes.valueCell}>
            <input
              value={values.loanno || ""}
              onChange={e => handleChange("loanno", e.target.value)}
            />
          </div>

          <div className={classes.labelCell}>Remarks</div>
          <div className={classes.valueCell}>
            <input
              value={values.loantype || ""}
              onChange={e => handleChange("loantype", e.target.value)}
            />
          </div>
        </div>

        {/* ===== ROW 4 ===== */}
        <div style={{ display: "contents" }}>
          <div className={classes.labelCell}>Customer Name</div>
          <div className={classes.valueCell}>
            <input
              value={values.feefixed || ""}
              onChange={e => handleChange("feefixed", e.target.value)}
            />
          </div>

          <div className={classes.labelCell}>Bank Name</div>
          <div className={classes.valueCell}>
            <input
              value={values.feevariable || ""}
              onChange={e => handleChange("feevariable", e.target.value)}
            />
          </div>
        </div>

        {/* ===== ROW 5 ===== */}
        <div style={{ display: "contents" }}>
          <div className={classes.labelCell}>Account No</div>
          <div className={classes.valueCell}>
            <input
              value={values.repayment || ""}
              onChange={e => handleChange("repayment", e.target.value)}
            />
          </div>

          <div className={classes.labelCell}>IFSC Code</div>
          <div className={classes.valueCell}>
            <input
              value={values.code || ""}
              onChange={e => handleChange("code", e.target.value)}
            />
          </div>
        </div>

      </div>

      {/* ===== FOOTER ===== */}
      <div className={classes.popupFooter}>
        <Button variant="primary" onClick={onSave}>Save</Button>
        <Button variant="danger" onClick={props.onCancel}>Cancel</Button>
      </div>

    </Popupcard>
  );
}

export default Memo;
