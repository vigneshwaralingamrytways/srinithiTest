import React from 'react';
import Popupcard from '../../../UI/cards/Popupcard';
import PopupSimpleCard from '../../../UI/cards/PopupSimpleCard';
import Table from '../../../Components/tables/Table';

function ViewTable(props) {

  // ================= STATIC DATA (FROM IMAGE) =================
  const rows = [
    {
      loanNo: '99',
      dueReceipt1: '01-04-2023',
      dueReceipt2: '04-04-2023',
      interestPct: 0.0,
      principalAdj1: 0.0,
      principalAdj2: 0.0,
      interestAdj1: 133151.0,
      interestAdj2: 133151.0,
      penalAdj1: 0.0,
      penalAdj2: 0.0,
      totalAdj1: 133151.0,
      totalAdj2: 133151.0,
    },
  ];

  const receiptAmt = 133151.0;
  const balAmt = 0.0;
  const adjustmentAmt = 133151.0;

  return (
    <Popupcard title="Receipts View - Sreshta Premium Developers Private Limited" showBack
                onBack={props.onCancel}>
      <PopupSimpleCard md={12}>
        <Table
          striped
          data={rows}
          cols={[
            {
              title: 'Loan No',
              render: (d) => d.loanNo,
            },
            {
              title: 'Due\nReceipt',
              render: (d) => (
                <div>
                  <div>{d.dueReceipt1}</div>
                  <div>{d.dueReceipt2}</div>
                </div>
              ),
            },
            {
              title: 'Interest\n(%)',
              align: 'right',
              render: (d) => d.interestPct.toFixed(1),
            },
            {
              title: 'Principal Due\nAdjustment Amt',
              align: 'right',
              render: (d) => (
                <div>
                  <div>{d.principalAdj1.toFixed(2)}</div>
                  <div>{d.principalAdj2.toFixed(2)}</div>
                </div>
              ),
            },
            {
              title: 'Interest Due\nAdjustment Amt',
              align: 'right',
              render: (d) => (
                <div>
                  <div>{d.interestAdj1.toFixed(2)}</div>
                  <div>{d.interestAdj2.toFixed(2)}</div>
                </div>
              ),
            },
            {
              title: 'Penal Intr\nAdjustment Amt',
              align: 'right',
              render: (d) => (
                <div>
                  <div>{d.penalAdj1.toFixed(2)}</div>
                  <div>{d.penalAdj2.toFixed(2)}</div>
                </div>
              ),
            },
            {
              title: 'Total Due\nTotal Adjustment Amt',
              align: 'right',
              render: (d) => (
                <div>
                  <div>{d.totalAdj1.toFixed(2)}</div>
                  <div>{d.totalAdj2.toFixed(2)}</div>
                </div>
              ),
            },
          ]}
        />
      </PopupSimpleCard>

      {/* ================= BOTTOM SUMMARY (IMAGE MATCH) ================= */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          background: '#f1f3f5',
          borderTop: '1px solid #dee2e6',
          padding: '12px',
          fontWeight: 500,
        }}
      >
        <div>Receipt Amt</div>
        <div>{receiptAmt.toFixed(2)}</div>

        <div>Bal Amt</div>
        <div>{balAmt.toFixed(2)}</div>

        <div>Adjustment Amt: </div>
        <div>{adjustmentAmt.toFixed(2)}</div>
      </div>
    </Popupcard>
  );
}

export default ViewTable;
