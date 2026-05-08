import React from 'react';
import * as FaIcons from 'react-icons/fa';

export const Dispathpopuptable = (showFormHandler, actions) => {
  return [


    { title: 'Client Type', align: 'left', render: rowData => <span>{rowData.clientType}</span> },
    { title: 'Client Name', align: 'left', render: rowData => <span>{rowData.clientName}</span> },
    { title: 'PAN No', align: 'left', render: rowData => <span>{rowData.panNo}</span> },
    { title: 'Address 1', align: 'left', render: rowData => <span>{rowData.address1}</span> },
    { title: 'Address 2', align: 'left', render: rowData => <span>{rowData.address2}</span> },
    { title: 'Address 3', align: 'left', render: rowData => <span>{rowData.address3}</span> },
    { title: 'City', align: 'left', render: rowData => <span>{rowData.city}</span> },
    { title: 'State', align: 'left', render: rowData => <span>{rowData.state}</span> },
    { title: 'PinCode', align: 'left', render: rowData => <span>{rowData.pinCode}</span> },
    { title: 'Email Id', align: 'left', render: rowData => <span>{rowData.emailId}</span> },
    { title: 'Phone No', align: 'left', render: rowData => <span>{rowData.phoneNo}</span> },
    { title: 'Status', align: 'center', render: rowData => <span>{rowData.status}</span> },


    // {
    //   title: 'Edit',
    //   align: 'center',
    //   render: rowData => (
    //     <FaIcons.FaEdit
    //       style={{ cursor: "pointer" }}
    //       onClick={showFormHandler(rowData, "Edit")}
    //     />
    //   )
    // },
    {
      title: 'Delete',
      align: 'center',
      render: rowData => (
        <FaIcons.FaTrashAlt
          style={{ marginLeft: '5px', cursor: "pointer" }}
          onClick={showFormHandler(rowData, actions[2])}
        />
      )
    }
  ];
};

export default Dispathpopuptable;
