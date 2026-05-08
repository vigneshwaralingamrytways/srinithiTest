import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
// import OrderTable from '../PoGateEntry/PoTable';

// This is the table constant/settings which needed to render table elements

export const OrderTable = (showFormHandler,actions) => {
  return [
    
     {
      title: 'Checklist Name',
      align:'left',
      render: rowData => {
        return <span>{rowData.dataName}</span>;
      
      },
    },  
    {
      title: 'Checklist Description',
      align:'left',
      render: rowData => {
        return <span>{rowData.dataType}</span>;
      
      },
    }, 
    // {
    //   title: ' Status',
    //   align:'center',
    //   render: rowData => {
    //     return <span>{rowData.dataStatus}</span>;
    //   },
    // },
      {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"add")}></FaIcons.FaEdit>
        },
      },
  ];
};

export default OrderTable