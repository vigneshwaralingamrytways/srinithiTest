import React from "react";
import * as FaIcons from "react-icons/fa";

export const UomTable = (showFormHandler) => {
  return [
    {
      title: 'App No',
      align: 'center',
      render: rowData => <span>{rowData.loanno}</span>,
    },
    {
      title: 'Customer Name',
      align: 'left',
      render: rowData => <span>{rowData.name}</span>,
    },
    {
      title: 'Type',
      align: 'left',
      render: rowData => <span>{rowData.type}</span>,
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

export default UomTable;
