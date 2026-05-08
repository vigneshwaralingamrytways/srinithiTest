import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import * as FaIcons from 'react-icons/fa'

const MatCatTable = (showFormHandler,actions) => {
  return [
      {
          title: 'Application Number',
          align:'center',
          val:"orderNo",
          render: rowData => {
            return <span>{rowData.orderNo}</span>;
          },
        },
      {
        title: 'Customer Name',
        align:'center',
        val:"categoryName",
        render: rowData => {
          return <span>{rowData.categoryName}</span>;
        },
      },{
          title: 'Customer Type',
          align:'center',
          val:"categoryType",
          render: rowData => {
            return <span>{rowData.categoryType}</span>;
          },
        },{
          title: 'Action',
          align:'center',
          render: rowData => {
            return (
            <>{<FaIcons.FaPlus style={{cursor:"pointer"}} 
              onClick={showFormHandler(rowData,actions[0])}></FaIcons.FaPlus>
            }</>)
          },
        },
  ]
};



export default MatCatTable;
