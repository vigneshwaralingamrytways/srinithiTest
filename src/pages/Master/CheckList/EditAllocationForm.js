import React, { useState } from "react";
import Popupcard from "../../../UI/cards/Popupcard";
import { classes as commonClasses } from "../../../Components/CommonImports/CommonImports";
import classes from "./Check.module.css";

function EditForm(props) {

  /* ================= STATIC DEFAULT VALUES ================= */
  const [formValues, setFormValues] = useState({
    type: "Bank Receipt",
    clientType: "Company",
    clientName: "ABC",
    disbursdate: "2023-04-04",
    amount: "133151.00",
    tdsamount: "0.00",
    percentage: "0",
    number: "20230401-00171",
    refno: "BANK-REF-12345",
    narration: "Receipt adjustment entry",
    categoryId: "1",
  });

  const handleChange = (key, value) => {
    setFormValues((prev) => ({ ...prev, [key]: value }));
  };

  const onSubmit = () => {
    console.log("Submitted Values:", formValues);
    props.saveFunction && props.saveFunction(formValues);
  };

  return (
    <div className={commonClasses.container}>
      <Popupcard title="View Receipt Details" showBack onBack={props.onCancel}>

        <div className={classes.responsiveTable}>

          {/* ================= CLIENT TYPE ================= */}
          <div className={classes.labelCell}>Client Type</div>
          <div className={classes.valueCell}>
            <select
              value={formValues.clientType}
              onChange={(e) => handleChange("clientType", e.target.value)}
            >
              <option value="">Select</option>
              <option value="Individual">Individual</option>
              <option value="Firm">Firm</option>
              <option value="Company">Company</option>
            </select>
          </div>

          {/* ================= RECEIPT TYPE ================= */}
          <div className={classes.labelCell}>Receipt Type</div>
          <div className={classes.valueCell}>
            <select
              value={formValues.type}
              onChange={(e) => handleChange("type", e.target.value)}
            >
              <option value="">Select</option>
              <option value="Bank Receipt">Bank Receipt</option>
              <option value="TDS">TDS</option>
              <option value="Waiver">Waiver</option>
            </select>
          </div>

          {/* ================= CLIENT NAME ================= */}
          <div className={classes.labelCell}>Client Name</div>
          <div className={classes.valueCell}>
            <select
              value={formValues.clientName}
              onChange={(e) => handleChange("clientName", e.target.value)}
            >
              <option value="">Select</option>
              <option value="ABC">ABC</option>
              <option value="XYZ">XYZ</option>
              <option value="Waiver Firm">Waiver Firm</option>
            </select>
          </div>

          {/* ================= DATE ================= */}
          <div className={classes.labelCell}>Amt Received Date</div>
          <div className={classes.valueCell}>
            <input
              type="date"
              value={formValues.disbursdate}
              onChange={(e) => handleChange("disbursdate", e.target.value)}
            />
          </div>

          {/* ================= NET AMOUNT ================= */}
          <div className={classes.labelCell}>Net Amount</div>
          <div className={classes.valueCell}>
            <input
              type="text"
              value={formValues.amount}
              onChange={(e) => handleChange("amount", e.target.value)}
            />
          </div>

          {/* ================= TDS AMOUNT ================= */}
          <div className={classes.labelCell}>TDS Amount</div>
          <div className={classes.valueCell}>
            <input
              type="text"
              value={formValues.tdsamount}
              onChange={(e) => handleChange("tdsamount", e.target.value)}
            />
          </div>

          {/* ================= TDS % ================= */}
          <div className={classes.labelCell}>TDS Percentage</div>
          <div className={classes.valueCell}>
            <input
              type="text"
              value={formValues.percentage}
              onChange={(e) => handleChange("percentage", e.target.value)}
            />
          </div>

          {/* ================= VOUCHER ================= */}
          <div className={classes.labelCell}>Voucher No</div>
          <div className={classes.valueCell}>
            <input
              type="text"
              value={formValues.number}
              onChange={(e) => handleChange("number", e.target.value)}
            />
          </div>

          {/* ================= BANK REF ================= */}
          <div className={classes.labelCell}>Bank Reference No</div>
          <div className={classes.valueCell}>
            <input
              type="text"
              value={formValues.refno}
              onChange={(e) => handleChange("refno", e.target.value)}
            />
          </div>

          {/* ================= FULL WIDTH NARRATION ================= */}
          <div className={classes.fullRow}>
            <div className={classes.fullRowLabel}>Narration</div>
            <div className={classes.fullRowValue}>
              <textarea
                value={formValues.narration}
                onChange={(e) => handleChange("narration", e.target.value)}
              />
            </div>
          </div>

          {/* ================= ACTION ================= */}
          <div className={classes.actionRow}>
            <button className={classes.actionButton} onClick={onSubmit}>
              View
            </button>
          </div>

        </div>
      </Popupcard>
    </div>
  );
}

export default EditForm;
