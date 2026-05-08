import React, { useState } from 'react';
import Popupcard from '../../../UI/cards/Popupcard';
import PopupSimpleCard from '../../../UI/cards/PopupSimpleCard';
import Table from '../../../Components/tables/Table';
import classes from './Purchase.module.css'; // new CSS file
import * as FaIcons from 'react-icons/fa';

const rowWiseFields = 2;

function ReceiptAdjustment(props) {
  const [formValues, setFormValues] = useState({
    receiptDate: '2023-04-04',
    receiptBalance: 133151.0,
    loanNo: '',
    amount: '',
    towards: '',
  });

  const [rows, setRows] = useState([]);

  const handleChange = (key, value) => {
    setFormValues((prev) => ({ ...prev, [key]: value }));
  };

  const onAdd = () => {
    setRows((prev) => [
      ...prev,
      {
        sno: prev.length + 1,
        ...formValues,
        amount: Number(formValues.amount),
      },
    ]);
    // Reset form
    setFormValues((prev) => ({ ...prev, loanNo: '', amount: '', towards: '' }));
  };

  const deleteRow = (index) => {
    setRows((prev) =>
      prev.filter((_, i) => i !== index).map((r, i) => ({ ...r, sno: i + 1 }))
    );
  };

  const handleProcess = () => {
    alert('Receipt Adjustment processed successfully!');
    console.log('Processing rows:', rows);
  };

  return (
    <Popupcard
      title="Sreshta Premium Developers Private Limited - 2023-04-04 - 133151.0"
      showBack
      onBack={props.onCancel}
      className={classes.popup90} // 90% width
    >
      <PopupSimpleCard md={12}>
        {/* ================= FORM ================= */}
        <div className={classes.responsiveTable}>
          <div className={classes.labelCell}>Date</div>
          <div className={classes.valueCell}>
            <input
              type="date"
              value={formValues.receiptDate}
              disabled
              onChange={(e) => handleChange('receiptDate', e.target.value)}
            />
          </div>

          <div className={classes.labelCell}>Receipt Balance</div>
          <div className={classes.valueCell}>
            <input
              type="number"
              value={formValues.receiptBalance}
              disabled
              onChange={(e) => handleChange('receiptBalance', e.target.value)}
            />
          </div>

          <div className={classes.labelCell}>Loan No</div>
          <div className={classes.valueCell}>
            <select
              value={formValues.loanNo}
              onChange={(e) => handleChange('loanNo', e.target.value)}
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
              onChange={(e) => handleChange('amount', e.target.value)}
            />
          </div>

          <div className={classes.labelCell}>Towards</div>
          <div className={classes.valueCell}>
            <select
              value={formValues.towards}
              onChange={(e) => handleChange('towards', e.target.value)}
            >
              <option value="">Select</option>
              <option value="Demand">Demand</option>
              <option value="Pre Closure">Pre Closure</option>
            </select>
          </div>

          <div className={classes.fullRow}>
            <button className={classes.actionButton} onClick={onAdd}>
              ADD
            </button>
          </div>
        </div>

        {/* ================= TABLE ================= */}
        <Table
          striped
          data={rows}
          cols={[
            { title: 'S.No', align: 'center', render: (d) => d.sno },
            { title: 'Date', render: (d) => d.receiptDate },
            { title: 'Loan No', render: (d) => d.loanNo },
            { title: 'Amount', align: 'right', render: (d) => d.amount.toFixed(2) },
            { title: 'Type', align: 'right', render: (d) => d.towards },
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

        {/* ================= PROCESS BUTTON ================= */}
        <div className={classes.processRow}>
          <button className={classes.processButton} onClick={handleProcess}>
            Process
          </button>
        </div>
      </PopupSimpleCard>
    </Popupcard>
  );
}

export default ReceiptAdjustment;
