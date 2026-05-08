import React, { useState } from "react";
import Popupcard from "../../../UI/cards/Popupcard";
import PopupSimpleCard from "../../../UI/cards/PopupSimpleCard";
import Table from "../../../Components/tables/Table";
import * as FaIcons from "react-icons/fa";
import classes from "./Document.module.css";

function ReceiptAdjustment(props) {

  const receiptDate = "2023-04-04";
  const receiptBalance = 133151.0;

  const [formValues, setFormValues] = useState({
    loanNo: "",
    amount: "",
    towards: "",
  });

  const [rows, setRows] = useState([]);

  const onAdd = () => {
    if (!formValues.loanNo || !formValues.amount || !formValues.towards) return;

    setRows((prev) => [
      ...prev,
      {
        sno: prev.length + 1,
        date: receiptDate,
        loanNo: formValues.loanNo,
        amount: Number(formValues.amount),
        towards: formValues.towards,
      },
    ]);

    setFormValues({ loanNo: "", amount: "", towards: "" });
  };

  const deleteRow = (index) => {
    setRows((prev) =>
      prev.filter((_, i) => i !== index).map((r, i) => ({ ...r, sno: i + 1 }))
    );
  };

  const handleProcess = () => {
    alert("Processing receipt adjustment...");
  };

  return (
    <Popupcard
      title="Sreshta Premium Developers Private Limited-2023-04-04-133151.0"
      showBack
      onBack={props.onCancel}
    >
      <PopupSimpleCard md={12}>

        {/* ================= ORDER SPEC STYLE FORM ================= */}
        <div className={classes.responsiveTable}>

          <div className={classes.labelCell}>Date</div>
          <div className={classes.valueCell}>
            <input type="date" value={receiptDate} disabled />
          </div>

          <div className={classes.labelCell}>Receipt Balance</div>
          <div className={classes.valueCell}>
            <input type="number" value={receiptBalance} disabled />
          </div>

          <div className={classes.labelCell}>Loan No</div>
          <div className={classes.valueCell}>
            <select
              value={formValues.loanNo}
              onChange={(e) =>
                setFormValues({ ...formValues, loanNo: e.target.value })
              }
            >
              <option value="">Select</option>
              <option value="133">133</option>
              <option value="80">80</option>
              <option value="81">81</option>
              <option value="98">98</option>
            </select>
          </div>

          <div className={classes.labelCell}>Amount</div>
          <div className={classes.valueCell}>
            <input
              type="number"
              value={formValues.amount}
              onChange={(e) =>
                setFormValues({ ...formValues, amount: e.target.value })
              }
            />
          </div>

          <div className={classes.labelCell}>Towards</div>
          <div className={classes.valueCell}>
            <select
              value={formValues.towards}
              onChange={(e) =>
                setFormValues({ ...formValues, towards: e.target.value })
              }
            >
              <option value="">Select</option>
              <option value="Demand">Demand</option>
              <option value="Pre Closure">Pre Closure</option>
            </select>
          </div>

          <div className={classes.labelCell}></div>
          <div className={classes.valueCell}>
            <button
              style={{
                background: "#0d6efd",
                color: "#fff",
                border: "none",
                padding: "8px 20px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
              onClick={onAdd}
            >
              ADD
            </button>
          </div>

        </div>

        {/* ================= TABLE (UNCHANGED) ================= */}
        <Table
          striped
          data={rows}
          cols={[
            { title: "Date", render: (d) => d.date },
            { title: "LoanNo", render: (d) => d.loanNo },
            {
              title: "Amount",
              align: "right",
              render: (d) => d.amount.toFixed(1),
            },
            {
              title: "Type",
              align: "right",
              render: (d) => d.towards,
            },
            {
              title: "Delete",
              align: "center",
              render: (_, __, index) => (
                <FaIcons.FaTrash
                  style={{ cursor: "pointer", color: "#6c757d" }}
                  onClick={() => deleteRow(index)}
                />
              ),
            },
          ]}
        />

        {/* ================= PROCESS BUTTON ================= */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 20 }}>
          <button
            onClick={handleProcess}
            style={{
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              padding: "10px 24px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Process
          </button>
        </div>

      </PopupSimpleCard>
    </Popupcard>
  );
}

export default ReceiptAdjustment;
