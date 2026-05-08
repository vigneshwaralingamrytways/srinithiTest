import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Button, Popupcard } from "../../../Components/CommonImports/CommonImports";
import { alertActions } from "../../../store/alert-slice";
import classes from "./FGform.module.css";

function FGform(props) {
  const dispatch = useDispatch();
  const [values, setValues] = useState(props.selectedItem || {});

  const handleChange = (key, val) => {
    setValues(prev => ({ ...prev, [key]: val }));
  };

  const onSave = () => {
    props.saveFunction(values);

    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: "Receipt details added successfully",
        alertVariant: "success",
      })
    );

    props.onCancel();
  };

  return (
    <Popupcard title="Add Receipt Details" showBack onBack={props.onCancel}>

      <div className={classes.responsiveTable}>

        {/* ===== ROW 1 ===== */}
        <div style={{ display: "contents" }}>
          <div className={classes.labelCell}>Amt Received Date</div>
          <div className={classes.valueCell}>
            <input
              type="date"
              value={values.disbursdate || ""}
              onChange={e => handleChange("disbursdate", e.target.value)}
            />
          </div>

          <div className={classes.labelCell}>Net Amount</div>
          <div className={classes.valueCell}>
            <input
              value={values.amount || ""}
              onChange={e => handleChange("amount", e.target.value)}
            />
          </div>
        </div>

        {/* ===== ROW 2 ===== */}
        <div style={{ display: "contents" }}>
          <div className={classes.labelCell}>TDS Amount</div>
          <div className={classes.valueCell}>
            <input
              value={values.tdsamount || ""}
              onChange={e => handleChange("tdsamount", e.target.value)}
            />
          </div>

          <div className={classes.labelCell}>TDS Percentage</div>
          <div className={classes.valueCell}>
            <input
              value={values.percentage || ""}
              onChange={e => handleChange("percentage", e.target.value)}
            />
          </div>
        </div>

        {/* ===== ROW 3 ===== */}
        <div style={{ display: "contents" }}>
          <div className={classes.labelCell}>Voucher No</div>
          <div className={classes.valueCell}>
            <input
              value={values.number || ""}
              onChange={e => handleChange("number", e.target.value)}
            />
          </div>

          <div className={classes.labelCell}>Bank Reference No</div>
          <div className={classes.valueCell}>
            <input
              value={values.refno || ""}
              onChange={e => handleChange("refno", e.target.value)}
            />
          </div>
        </div>

        {/* ===== ROW 4 ===== */}
        <div style={{ display: "contents" }}>
          <div className={classes.labelCell}>Narration</div>
          <div className={classes.valueCell} style={{ gridColumn: "span 3" }}>
            <input
              value={values.narration || ""}
              onChange={e => handleChange("narration", e.target.value)}
            />
          </div>
        </div>

      </div>

      <div className={classes.popupFooter}>
        <Button variant="primary" onClick={onSave}>Save</Button>
        <Button variant="danger" onClick={props.onCancel}>Cancel</Button>
      </div>

    </Popupcard>
  );
}

export default FGform;
