import React from 'react';
import Popupcard from '../../../UI/cards/Popupcard';
import { classes as commonClasses } from '../../../Components/CommonImports/CommonImports';
import classes from './Check.module.css';

function ViewTable(props) {

  const data = {
    loanNo: '99',
    dueReceipt: ['01-04-2023', '04-04-2023'],
    interestPct: '0.0',
    principalAdj: ['0.00', '0.00'],
    interestAdj: ['133151.00', '133151.00'],
    penalAdj: ['0.00', '0.00'],
    totalAdj: ['133151.00', '133151.00'],
  };

  const receiptAmt = 133151.0;
  const balAmt = 0.0;
  const adjustmentAmt = 133151.0;

  const renderMulti = (arr) =>
    arr.map((v, i) => <div key={i}>{v}</div>);

  return (
    <div className={commonClasses.container}>
      <Popupcard
        title="Receipts View - Sreshta Premium Developers Private Limited"
        showBack
        onBack={props.onCancel}
      >

        <div className={classes.responsiveTable}>

          {/* ROW 1 */}
          <div className={classes.labelCell}>Loan No</div>
          <div className={classes.valueCell}>{data.loanNo}</div>
          <div className={classes.labelCell}>Due Receipt</div>
          <div className={classes.valueCell}>{renderMulti(data.dueReceipt)}</div>

          {/* ROW 2 */}
          <div className={classes.labelCell}>Interest (%)</div>
          <div className={classes.valueCell}>{data.interestPct}</div>
          <div className={classes.labelCell}>Principal Adj Amt</div>
          <div className={classes.valueCell}>{renderMulti(data.principalAdj)}</div>

          {/* ROW 3 */}
          <div className={classes.labelCell}>Interest Adj Amt</div>
          <div className={classes.valueCell}>{renderMulti(data.interestAdj)}</div>
          <div className={classes.labelCell}>Penal Adj Amt</div>
          <div className={classes.valueCell}>{renderMulti(data.penalAdj)}</div>

          {/* ROW 4 */}
          <div className={classes.labelCell}>Total Adj Amt</div>
          <div className={classes.valueCell}>{renderMulti(data.totalAdj)}</div>
          <div className={classes.labelCell}></div>
          <div className={classes.valueCell}></div>

          {/* SUMMARY */}
          <div className={classes.fullRow}>
            <div className={classes.summaryGrid}>
              <div>Receipt Amt</div>
              <div>{receiptAmt.toFixed(2)}</div>
              <div>Bal Amt</div>
              <div>{balAmt.toFixed(2)}</div>
              <div>Adjustment Amt</div>
              <div>{adjustmentAmt.toFixed(2)}</div>
            </div>
          </div>

        </div>
      </Popupcard>
    </div>
  );
}

export default ViewTable;
