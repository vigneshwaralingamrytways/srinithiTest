import React, { useState } from 'react';
import Popupcard from '../../../UI/cards/Popupcard';
import PopupSimpleCard from '../../../UI/cards/PopupSimpleCard';
import CreateForm from '../../../Components/Forms/CreateForm';
import Table from '../../../Components/tables/Table';
import * as FaIcons from 'react-icons/fa';

const rowWiseFields = 2;

function ReceiptAdjustment() {

  // ================= STATIC RECEIPT DATA =================
  const receiptDate = '2023-04-04';
  const receiptBalance = 133151.0;

  // ================= FORM TEMPLATE =================
  const receiptTemplate = {
    fields: [
      {
        title: 'Date',
        type: 'disabled',
        name: 'receiptDate',
        defaultValue: receiptDate,
        inpprops: { disabled: true },
      },
      {
        title: 'Receipt Balance',
        type: 'number',
        name: 'receiptBalance',
        defaultValue: receiptBalance,
        inpprops: { disabled: true },
      },
      {
        title: 'Loan No',
        type: 'select',
        name: 'loanNo',
        options: [
          { label: '133', value: '133' },
          { label: '80', value: '80' },
          { label: '81', value: '81' },
          { label: '98', value: '98' },
        ],
        validationProps: 'Loan No is required',
      },
      {
        title: 'Amount',
        type: 'number',
        name: 'amount',
        validationProps: 'Amount is required',
      },
      {
        title: 'Towards',
        type: 'select',
        name: 'towards',
        options: [
          { label: 'Demand', value: 'Demand' },
          { label: 'Pre Closure', value: 'Pre Closure' },
         
        ],
        validationProps: 'Loan No is required',
      },
    ],
  };

  // ================= TABLE STATE =================
  const [rows, setRows] = useState([]);

  // ================= ADD HANDLER =================
  const onAdd = (values) => {
    setRows((prev) => [
      ...prev,
      {
        sno: prev.length + 1,
        date: values.receiptDate,
        loanNo: values.loanNo,
        amount: Number(values.amount),
      },
    ]);
  };

  // ================= DELETE HANDLER =================
  const deleteRow = (index) => {
    setRows((prev) =>
      prev
        .filter((_, i) => i !== index)
        .map((r, i) => ({ ...r, sno: i + 1 }))
    );
  };

  return (
    <Popupcard title="Sreshta Premium Developers Private Limited-2023-04-04-133151.0">
      <PopupSimpleCard md={12}>

        {/* ================= ADD FORM ================= */}
        <CreateForm
          template={receiptTemplate}
          rowwise={rowWiseFields}
          onSubmit={onAdd}
          buttonName="ADD"
          validate={() => true}
        />

        {/* ================= TABLE ================= */}
        <Table
          striped
          data={rows}
          cols={[
            
            {
              title: 'Date',
              render: (d) => d.date,
            },
            {
              title: 'LoanNo',
              render: (d) => d.loanNo,
            },
            {
              title: 'Amount',
              align: 'right',
              render: (d) => d.amount.toFixed(1),
            },
            {
              title:"Type",
              align:'right',
              render: (d) => d.towards,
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
  );
}

export default ReceiptAdjustment;
