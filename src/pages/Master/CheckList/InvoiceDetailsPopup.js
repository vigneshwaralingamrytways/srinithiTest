import React, { useState } from 'react';
import Popupcard from '../../../UI/cards/Popupcard';
import PopupSimpleCard from '../../../UI/cards/PopupSimpleCard';
import Table from '../../../Components/tables/Table';
import * as FaIcons from 'react-icons/fa';
import { classes as commonClasses } from '../../../Components/CommonImports/CommonImports';
import classes from './Check.module.css';

function ReceiptAdjustment(props) {

  /* ================= HEADER VALUES ================= */
  const [headerValues, setHeaderValues] = useState({
    receiptDate: '2023-04-04',
    receiptBalance: 133151.0,
    loanNo: '133',
    amount: 66575.5,
  });

  const handleChange = (key, value) => {
    setHeaderValues((prev) => ({ ...prev, [key]: value }));
  };

  /* ================= TABLE DATA ================= */
  const [rows, setRows] = useState([
    { sno: 1, date: '2023-04-04', loanNo: '133', amount: 66575.5 },
    { sno: 2, date: '2023-04-04', loanNo: '80', amount: 66575.5 },
  ]);

  const deleteRow = (index) => {
    setRows((prev) =>
      prev.filter((_, i) => i !== index).map((r, i) => ({ ...r, sno: i + 1 }))
    );
  };

  return (
    <div className={commonClasses.container}>
      <Popupcard
        title="Sreshta Premium Developers Private Limited - 2023-04-04 - 133151.00"
        showBack
        onBack={props.onCancel}
        className="popup90"
      >

        {/* ================= HEADER FORM (ORDER SPEC STYLE) ================= */}
        <div className={classes.responsiveTable}>

          <div className={classes.labelCell}>Date</div>
          <div className={classes.valueCell}>
            <input type="date" value={headerValues.receiptDate} disabled />
          </div>

          <div className={classes.labelCell}>Receipt Balance</div>
          <div className={classes.valueCell}>
            <input type="text" value={headerValues.receiptBalance} disabled />
          </div>

          <div className={classes.labelCell}>Loan No</div>
          <div className={classes.valueCell}>
            <select
              value={headerValues.loanNo}
              onChange={(e) => handleChange('loanNo', e.target.value)}
            >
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
              value={headerValues.amount}
              onChange={(e) => handleChange('amount', e.target.value)}
            />
          </div>

        </div>

        {/* ================= TABLE (UNCHANGED) ================= */}
        <PopupSimpleCard md={12}>
          <Table
            striped
            data={rows}
            cols={[
              { title: 'S.No', align: 'center', render: (d) => d.sno },
              { title: 'Date', render: (d) => d.date },
              { title: 'Loan No', render: (d) => d.loanNo },
              {
                title: 'Amount',
                align: 'right',
                render: (d) => d.amount.toFixed(2),
              },
              {
                title: 'Delete',
                align: 'center',
                render: (_, __, index) => (
                  <FaIcons.FaTrash
                    style={{ cursor: 'pointer', color: '#6c757d' }}
                    onClick={() => deleteRow(index)}
                  />
                ),
              },
            ]}
          />
        </PopupSimpleCard>

      </Popupcard>
    </div>
  );
}

export default ReceiptAdjustment;
