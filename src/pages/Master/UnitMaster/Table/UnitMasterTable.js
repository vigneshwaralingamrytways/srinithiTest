import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const UnitMasterTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Loan No',
      align: 'center',
      sticky: true,
      left: 0,
      render: rowData => <span>{rowData.loanno}</span>,
    },
    {
      title: 'Client Name',
      align: 'center',
      sticky: true,
      left: 120, // width of Loan No column
      render: rowData => <span>{rowData.unitname}</span>,
    },
    {
      title: 'Start & End Date',
      align:'center',
      render: rowData => {
        return <span>{rowData.pricedate}</span>;
      
      },
      
    },
      {
        title: 'Sanction Amt',
        align:'center',
        render: rowData => {
          return  <div style={{display:"flex",justifyContent:"space-around"}}> 
         <div title="Price Approve" > <FaIcons.FaCheckCircle style={{ cursor: "pointer",color: "green" }} onClick={showFormHandler(rowData,actions[2])} ></FaIcons.FaCheckCircle> 
            </div>

</div>
       
        },
      },  {
        title: 'Ppl Bal',
        align:'center',
        render: rowData => {
          return <span>{rowData.termsLastDate}</span>;
        
        },
        
      },
      
       {
        title: 'Catchup Bal',
        align:'center',
        render: rowData => {
          return <span>{rowData.catchup}</span>;
        
        },
        
      },
       {
        title: 'Ppl Due',
        align:'center',
        render: rowData => {
          return <span>{rowData.ppldue}</span>;
        
        },
        
      },
       {
        title: 'Interest Due',
        align:'center',
        render: rowData => {
          return <span>{rowData.interestdue}</span>;
        
        },
        
      },
       {
        title: 'Overdue Days',
        align:'center',
        render: rowData => {
          return <span>{rowData.duedays}</span>;
        
        }, 
      },
       {
        title: 'Total Due',
        align:'center',
        render: rowData => {
          return <span>{rowData.totaldue}</span>;
        
        },
        
      },
       {
        title: 'Int Rate',
        align:'center',
        render: rowData => {
          return <span>{rowData.intrate}</span>;
        
        },
        
      },
       {
        title: 'Catchup',
        align:'center',
        render: rowData => {
          return <span>{rowData.catchup}</span>;
        
        },
        
      },
       {
        title: 'Frequency',
        align:'center',
        render: rowData => {
          return <span>{rowData.Frequency}</span>;
        
        },
        
      },
      {
      title: 'Due Date',
      align:'center',
      render: rowData => {
        return <span>{rowData.duedate}</span>;
      
      },
      
    },
    {
      title: 'Tenure',
      align:'center',
      render: rowData => {
        return <span>{rowData.tenure}</span>;
      
      },
      
    },
    {
      title: 'Due as on Date',
      align:'center',
      render: rowData => {
          return  <div style={{display:"flex",justifyContent:"space-around"}}> 
         <div title="Price Approve" > <FaIcons.FaCalculator style={{ cursor: "pointer",color: "green" }} onClick={showFormHandler(rowData,actions[2])} ></FaIcons.FaCalculator> 
            </div>

</div>
       
        },
      
    },
      
  ];
};


export default UnitMasterTable

