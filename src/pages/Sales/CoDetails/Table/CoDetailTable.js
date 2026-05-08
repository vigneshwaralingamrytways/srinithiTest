import React from 'react';
import { format } from 'date-fns';

const userType = localStorage.getItem("userType")
export const CoDetailTable = (showFormHandler) => {

  return [

    {
      title: 'Customer Name',
      align:'left',

      render: rowData => {
        return <span>{rowData.customerName}</span>;
      },
    },
    
    {
      title: 'Application No',
      align: 'center',
      val: "coHdr.poNumber",
      render: rowData => {
        return <span>{rowData?.coHdr?.poNumber}</span>;

      },
    },
    {
      title: 'Loan Date',
      align:'left',
      render: rowData => {
          return <span>{rowData?.poDate}</span>
        },
    },
    
    {
      title: 'Loan Amt',
      align: 'left',
      val:"productQuality",
      render: rowData => {
        return <span>{rowData?.productQuality}</span>
      },
    },
    {
      title: 'Loan No',
      align: 'right',
      render: rowData => {
        return <span>{rowData?.gsm}</span>
      },
    },
    {
      title: 'Loan Type',
      align: 'right',
      render: rowData => {
        return <span>{rowData?.sizeA}</span>
      },
    },
    {
      title: 'Status',
      align: 'center',
      render: rowData => {
        return <span style={{ color: "blue", cursor: "pointer" }} onClick={showFormHandler(rowData, "Status")}>{rowData?.status ? rowData?.status : "Created"}</span>
      },
    },
    
  ];
};

export default CoDetailTable;
