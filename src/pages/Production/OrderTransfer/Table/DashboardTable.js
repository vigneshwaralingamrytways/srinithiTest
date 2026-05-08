import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import { AiOutlineUpload, AiOutlineEye } from "react-icons/ai"
// This is the table constant/settings which needed to render table elements

export const StoreSearchTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Checklist Name',
      align:'left',
      render: rowData => {
        return <span>{rowData.storeName}</span>;
      
      },
    },  
    {
      title: 'Checklist Description',
      align:'left',
      render: rowData => {
        return <span>{rowData.storeType}</span>;
      
      },
    }, 
    //   {
    //   title: "Upload",
    //   align: "center",
    //   render: rowData => {
    //       return <FaIcons.FaUpload style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[1])}></FaIcons.FaUpload>
    //     },
    // },
    // {
    //   title: "View",
    //   align: "center",
    //   render: rowData => {
    //       return <FaIcons.FaEye style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[2])}></FaIcons.FaEye>
    //     },
    // },
    {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[0])}></FaIcons.FaEdit>
        },
      }
  ];
};



export default StoreSearchTable