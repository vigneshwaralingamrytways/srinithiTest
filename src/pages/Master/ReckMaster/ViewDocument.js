import React from "react";
import Popupcard from "../../../UI/cards/Popupcard";
import classes from "./Document.module.css";

function ViewTable(props) {

  const row = {
    loanNo: "99",
    dueReceipt1: "01-04-2023",
    dueReceipt2: "04-04-2023",
    interestPct: 0.0,
    principalAdj1: 0.0,
    principalAdj2: 0.0,
    interestAdj1: 133151.0,
    interestAdj2: 133151.0,
    penalAdj1: 0.0,
    penalAdj2: 0.0,
    totalAdj1: 133151.0,
    totalAdj2: 133151.0,
  };

  const receiptAmt = 133151.0;
  const balAmt = 0.0;
  const adjustmentAmt = 133151.0;

  return (
    <Popupcard
      title="Receipts View - Sreshta Premium Developers Private Limited"
      showBack
      onBack={props.onCancel}
    >
      {/* ================= MAIN GRID ================= */}
      <div className={classes.responsiveTable}>

        {/* ===== ROW 1 ===== */}
        <div style={{ display: "contents" }}>
          <div className={classes.labelCell}>Loan No</div>
          <div className={classes.valueCell}>{row.loanNo}</div>

          <div className={classes.labelCell}>Interest (%)</div>
          <div className={classes.valueCell}>{row.interestPct.toFixed(1)}</div>
        </div>

        {/* ===== ROW 2 ===== */}
        <div style={{ display: "contents" }}>
          <div className={classes.labelCell}>Due Receipt</div>
          <div className={classes.valueCell}>
            <div>{row.dueReceipt1}</div>
            <div>{row.dueReceipt2}</div>
          </div>

          <div className={classes.labelCell}>Principal Due Adjustment Amt</div>
          <div className={classes.valueCell}>
            <div>{row.principalAdj1.toFixed(2)}</div>
            <div>{row.principalAdj2.toFixed(2)}</div>
          </div>
        </div>

        {/* ===== ROW 3 ===== */}
        <div style={{ display: "contents" }}>
          <div className={classes.labelCell}>Interest Due Adjustment Amt</div>
          <div className={classes.valueCell}>
            <div>{row.interestAdj1.toFixed(2)}</div>
            <div>{row.interestAdj2.toFixed(2)}</div>
          </div>

          <div className={classes.labelCell}>Penal Interest Adjustment Amt</div>
          <div className={classes.valueCell}>
            <div>{row.penalAdj1.toFixed(2)}</div>
            <div>{row.penalAdj2.toFixed(2)}</div>
          </div>
        </div>

        {/* ===== ROW 4 ===== */}
        <div style={{ display: "contents" }}>
          <div className={classes.labelCell}>Total Due Adjustment Amt</div>
          <div className={classes.valueCell}>
            <div>{row.totalAdj1.toFixed(2)}</div>
            <div>{row.totalAdj2.toFixed(2)}</div>
          </div>

          <div className={classes.labelCell}></div>
          <div className={classes.valueCell}></div>
        </div>

      </div>

      {/* ================= BOTTOM SUMMARY (SAME GRID STYLE) ================= */}
      <div className={classes.responsiveTable} style={{ marginTop: "12px" }}>

        <div style={{ display: "contents" }}>
          <div className={classes.labelCell}>Receipt Amt</div>
          <div className={classes.valueCell}>{receiptAmt.toFixed(2)}</div>

          <div className={classes.labelCell}>Bal Amt</div>
          <div className={classes.valueCell}>{balAmt.toFixed(2)}</div>
        </div>

        <div style={{ display: "contents" }}>
          <div className={classes.labelCell}>Adjustment Amt</div>
          <div className={classes.valueCell}>{adjustmentAmt.toFixed(2)}</div>

          <div className={classes.labelCell}></div>
          <div className={classes.valueCell}></div>
        </div>

      </div>
    </Popupcard>
  );
}

export default ViewTable;
