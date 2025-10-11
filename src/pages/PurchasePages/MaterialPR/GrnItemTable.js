import React from 'react';


// This is the table constant/settings which needed to render table elements

export const GrnItemTable = (actions,showFormHandler) => {
  
  return [
    {
        title: 'GRN Date',
        align:'center',
        render: rowData => {
          return <span>{rowData?.grnEntry?.receivedDate}</span>;
        },
      },{
      title: 'GRN Number',
      align:'center',
      render: rowData => {
        return <span>{rowData?.grnEntry?.grnNumber}</span>;
      },
    },{
      title: 'Item Names',
      align:'center',
      render: rowData => {
        return <span>{rowData?.poItems?.material?.materialName}</span>;
      },
    },{
      title: 'UOM',
      align:'center',
      render: rowData => {
        return <span>{rowData?.poItems?.uomDetails?.uomName}</span>;
      },
    },{
      title: 'Received QTY',
      align:'center',
      render: rowData => {
        return <span /* style={{color:"blue"}} onClick={showFormHandler(rowData, "poItem")} */>{rowData.receivedQty}</span>;
      },
    },{
        title: 'Accepted Qty',
        align:'center',
        render: rowData => {
          return <span>{rowData.acceptedQty}</span>;
        },
      },{
        title: 'Rejected Qty',
        align:'center',
        render: rowData => {
          return <span>{rowData.rejectedQty}</span>;
        },
      },{
        title: `Status`,
        align:'center',
        render: rowData => {
          return <span>{rowData.grnStatus}</span>;
           
        },
      },
  ]
};

export default GrnItemTable ;
