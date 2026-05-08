import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';


export const PalletMasterTable = (showFormHandler,actions) => {
 
  
  return [
    {
      title: 'Client Type',
      align:'left',
      render: rowData => {
        return <span>{rowData.clienttype}</span>;
      },
    },
    {
      title: 'Client',
      align:'left',
      render: rowData => {
        return <span>{rowData.client}</span>;
      },
    },
    {
      title: 'Loan No',
      align:'left',
      render: rowData => {
        return <span>{rowData.loanno}</span>;
      },
    },
    {
      title: 'Request Type',
      align:'left',
      render: rowData => {
        return <span>{rowData.requestType}</span>;
      },
    },
    {
      title: 'Request Date',
      align:'left',
      render: rowData => {
        return <span>{rowData.date}</span>;
      },
    },
    {
      title: 'Remarks',
      align:'left',
      render: rowData => {
        return <span>{rowData.remarks}</span>;
      },
    },
    
      {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[1])}></FaIcons.FaEdit>
        },
      },
      
      
    
   
   
      
    ];
  };
  
  export default PalletMasterTable;
  