import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const GateEntryTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Po Date',
      align:'center',
      render: rowData => {
        return <span>{rowData.poMaster.poDate.split("-")[2]+"-"+rowData.poMaster.poDate.split("-")[1]+"-"+rowData.poMaster.poDate.split("-")[0]
      }</span>;
      
      },
    },{
      title: 'Po No',
      align:'center',
      render: rowData => {
        return <span>{rowData.poMaster.poNo}</span>;
      },
    }, {
      title: 'Supplier Name',
      align:'center',
      render: rowData => {
        return <span>{rowData.poMaster.supplier.supplierName}</span>;
      },
    },
    {
      title: 'Material Name',
      align:'center',
      render: rowData => {
        return <span>{rowData.itemName}</span>;
      
      },
    },{
      title: 'Uom',
      align:'center',
      render: rowData => {
        return <span>{rowData.uomDetails.uomName}</span>;
      
      },
    },{
      title: 'Unit Price',
      align:'center',
      render: rowData => {
        return <span>{rowData.unitPrice}</span>;
      
      },
    },{
      title: 'Total',
      align:'center',
      render: rowData => {
        return <span>{rowData.amount}</span>;
      
      },
    },
 {
      title: 'Po Quantity',
      align:'center',
      render: rowData => {
        return (
        <>
        <span>{rowData.poQty}</span></>
        )
      },   
  },
  {
    title: 'Received Qty',
    align:'center',
    render: rowData => {
      return (
      <>
      <span> {rowData.receivedQty}</span></>
      )
    },
    
  },{
    title: 'Accepted Qty',
    align:'center',
    render: rowData => {
      return (
      <>
      <span> {rowData.acceptedQty}</span></>
      )
    },
  },{
    title: 'Status',
    align:'center',
    render: rowData => {
      return (
      <>
      <span> {["Created"].includes(rowData.status) ? rowData.poMaster.status : rowData.status}</span></>
      )
    },
  }
  ];
};


export default GateEntryTable