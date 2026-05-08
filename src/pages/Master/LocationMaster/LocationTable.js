import React from "react";
import * as FaIcons from "react-icons/fa";

export const LocationTable = (showFormHandler) => {
  return [
    {
      title: 'Client Name',
      align: 'center',
      render: rowData => <span>{rowData.clientname}</span>,
    },
    {
      title: 'Client Type',
      align: 'left',
      render: rowData => <span>{rowData.clienttype}</span>,
    },
    {
      title: 'Receipt Type',
      align: 'left',
      render: rowData => <span>{rowData.receipttype}</span>,
    },
    {
      title: 'Allocated',
      align: 'left',
      render: rowData => <span>{rowData.allocated}</span>,
    },
    
    {
      title: 'Action',
      align: 'center',
      render: rowData => (
        <FaIcons.FaPlusCircle
          style={{ cursor: "pointer" }}
          onClick={showFormHandler(rowData, "Add")}
        />
      ),
    },
  ];
};

export default LocationTable;
