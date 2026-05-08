import React from 'react';
import { FaEdit } from 'react-icons/fa'; 
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const StockInwardTable = (showFormHandler,actions) => {
  return [
    
     {
      title: 'Checklist Name',
      align:'left',
      render: rowData => {
        return <span>{rowData.inwardName}</span>;
      
      },
    },  
    {
      title: 'Checklist Description',
      align:'left',
      render: rowData => {
        return <span>{rowData.inwardType}</span>;
      
      },
    }, 
    {
      title: ' Status',
      align:'center',
      render: rowData => {
        return <span>{rowData.inwardStatus}</span>;
      },
    },
      {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[0])}></FaEdit>
        },
      },
  ];
};

export default StockInwardTable