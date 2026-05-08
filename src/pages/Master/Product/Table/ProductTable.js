import React from 'react';
import * as FaIcons from 'react-icons/fa';

const ProductTable = (showFormHandler) => [
  {
    title: 'App No',
    align: 'left',
    render: row => <span>{row.productCode}</span>
  },
  {
    title: 'Customer Name',
    align: 'left',
    render: row => <span>{row.productGroup.groupName}</span>
  },
  {
    title: 'Type',
    align: 'center',
    render: row => <span>{row.machineName}</span>
  },
  
  {
    title: 'Status',
    align: 'center',
    render: row => (
      <span
        style={{
          fontWeight: 600,
          color: row.documents && row.documents.length > 0 ? 'green' : 'orange'
        }}
      >
        {row.documents && row.documents.length > 0 ? 'APPROVED' : 'PENDING'}
      </span>
    )
  },
  // {
  //   title: 'View',
  //   align: 'center',
  //   render: row => (
  //     <FaIcons.FaEye
  //       style={{ cursor: "pointer" }}
  //       onClick={showFormHandler(row, "View")}
  //     />
  //   )
  // },
  {
    title: 'Upload',
    align: 'center',
    render: row => (
      <FaIcons.FaUpload
        style={{ cursor: "pointer" }}
        onClick={showFormHandler(row, "Upload")}
      />
    )
  },
  // {
  //   title: 'Edit',
  //   align: 'center',
  //   render: row => (
  //     <FaIcons.FaEdit
  //       style={{ cursor: "pointer" }}
  //       onClick={showFormHandler(row, "Edit")}
  //     />
  //   )
  // },
  
];

export default ProductTable;
