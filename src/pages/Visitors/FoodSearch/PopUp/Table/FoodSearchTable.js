import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import * as FaIcons from 'react-icons/fa'

const FoodSearchTable = (showFormHandler, actions) => {
  return [
    {
      title: 'Visitor Name',
      align: 'left',
      val: "visitorName",
      render: rowData => {
        return <span>{rowData.visitorName}</span>;
      },
    },
    {
      title: 'Department',
      align: 'left',
      val: "department",
      render: rowData => {
        return <span>{rowData.department}</span>;
      },
    },
    {
      title: 'Created By',
      align: 'left',
      val: "createBy",
      render: rowData => {
        return <span>{rowData.createBy}</span>;
      },
    },
    {
      title: 'Number Of Person',
      align: 'center',
      val: "noOfPersons",
      render: rowData => {
        return <span>{rowData.noOfPersons}</span>;
      },
      renderTotal: (data) => {
        const totalQty = data.reduce((total, item) => total + item.noOfPersons, 0);
        return <span>{totalQty}</span>;
      },

    },
    {
      title: 'Status',
      align: 'center',
      render: rowData => {
        return <FaIcons.FaAddressCard style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "taken")}></FaIcons.FaAddressCard>

      },
    },
  ];
};



export default FoodSearchTable;
