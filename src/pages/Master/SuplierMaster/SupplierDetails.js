import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Button } from "../../../Components/CommonImports/CommonImports";
import { alertActions } from "../../../store/alert-slice";
import Popupcard from "../../../UI/cards/Popupcard";
import classes from "./Supplier.module.css"; // ? same CSS

function NewMatCat(props) {
  const dispatch = useDispatch();
  const [values, setValues] = useState(props.selectedItem || {});

  const handleChange = (key, val) => {
    setValues(prev => ({ ...prev, [key]: val }));
  };

  const onSave = () => {
    props.saveFunction({ ...values });

    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: "Internal Memo updated successfully",
        alertVariant: "success",
      })
    );

    props.onCancel?.();
  };

  return (
    <Popupcard
      title="Edit Internal Memo"
      showBack
      onBack={props.onClose}
    >
      {/* ===== GRID FORM (FGFORM STYLE) ===== */}
      <div className={classes.responsiveTable}>

        {/* ===== ROW 1 ===== */}
        <div style={{ display: "contents" }}>
          <div className={classes.labelCell}>Disbursement</div>
          <div className={classes.valueCell}>
            <input
              value={values.remarks || ""}
              onChange={e => handleChange("remarks", e.target.value)}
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
          <div className={classes.labelCell}>Disbursed Amount</div>
          <div className={classes.valueCell}>
            <input
              value={values.loanno || ""}
              onChange={e => handleChange("loanno", e.target.value)}
            />
          </div>
        </div>

      </div>

      {/* ===== FOOTER ===== */}
      <div className={classes.popupFooter}>
        <Button variant="primary" onClick={onSave}>
          Save
        </Button>
        <Button variant="danger" onClick={props.onCancel}>
          Cancel
        </Button>
      </div>
    </Popupcard>
  );
}

export default NewMatCat;
