import React, { useState } from 'react';
import * as BsIcons from 'react-icons/bs';
import * as FaIcons from 'react-icons/fa';

const CoHdrTable = (showFormHandler) => {
  const [openMenuRow, setOpenMenuRow] = useState(null);

  const toggleMenu = (appNo) => {
    setOpenMenuRow(openMenuRow === appNo ? null : appNo);
  };

  return [
    {
      title: 'App No',
      render: (rowData) => <span>{rowData.AppNo}</span>,
    },
    {
      title: 'Customer Name',
      render: (rowData) => <span>{rowData.clientname}</span>,
    },
    {
      title: 'Type',
      render: (rowData) => <span>{rowData.Type}</span>,
    },
    // {
    //   title: "Status",
    //   field: "status",
    //   render: (row) => (
    //     <span
    //       style={{
    //         color: row.status === 'VERIFIED' ? '#28a745' :
    //           row.status === 'DOCUMENTS_UPLOADED' ? '#007bff' : '#6c757d',
    //         fontWeight: 500
    //       }}
    //     >
    //       {row.status}
    //     </span>
    //   )
    // },

    // {
    //   title: 'View',
    //   align: 'center',
    //   render: (rowData) => (
    //     <FaIcons.FaEye
    //       style={{ cursor: 'pointer', color: '#007bff' }}
    //       // NOTE: no trailing ()
    //       onClick={showFormHandler(rowData, 'CheckListItems')}
    //     />
    //   ),
    // },

    // {
    //   title: 'Approval',
    //   align: 'center',
    //   render: (rowData) => (
    //     <FaIcons.FaAddressBook
    //       style={{ cursor: 'pointer', color: '#28a745' }}
    //       onClick={() => showFormHandler(rowData, 'ApprovalForm')()}
    //     />
    //   ),
    // },
    {
      title: 'Verified By',
      align: 'center',
      render: rowData => <span>{rowData.verifiedBy || "Officer"}</span>,
    },
    // {
    //   title: 'Actions',
    //   align: 'center',
    //   render: (rowData) => (
    //     <div style={{ position: 'relative' }}>
    //       <BsIcons.BsThreeDotsVertical
    //         style={{ cursor: 'pointer' }}
    //         onClick={() => toggleMenu(rowData.AppNo)}
    //       />

    //       {openMenuRow === rowData.AppNo && (
    //         <div
    //           style={{
    //             position: 'absolute',
    //             top: 25,
    //             right: 0,
    //             background: '#fff',
    //             boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
    //             borderRadius: 6,
    //             zIndex: 1000,
    //             width: 180,
    //           }}
    //         >
    //           {/* Verify / Loan Terms */}
    //           <div
    //             style={menuItemStyle}
    //             onClick={() => {
    //               setOpenMenuRow(null);
    //               showFormHandler(rowData, 'Verify')();
    //             }}
    //           >
    //             <FaIcons.FaPlusCircle />
    //             Loan Terms
    //           </div>

    //           {/* Upload Documents */}
    //           <div
    //             style={menuItemStyle}
    //             onClick={() => {
    //               setOpenMenuRow(null);
    //               showFormHandler(rowData, 'UploadDocuments')();
    //             }}
    //           >
    //             <FaIcons.FaUpload />
    //             Upload Documents
    //           </div>

    //           {/* Generate Pdf */}
    //           <div
    //             style={menuItemStyle}
    //             onClick={() => {
    //               setOpenMenuRow(null);
    //               showFormHandler(rowData, 'UploadDocuments')();
    //             }}
    //           >
    //             <FaIcons.FaPrint />
    //             Generate
    //           </div>
    //         </div>
    //       )}
    //     </div>
    //   ),
    // },

     {
          title: 'Action',
          align: 'center',
          render: rowData => (
            <FaIcons.FaUpload
              style={{ cursor: "pointer" }}
              onClick={showFormHandler(rowData, "UploadDocuments")}
            />
          ),
        },
  ];
};

const menuItemStyle = {
  padding: '10px 12px',
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  cursor: 'pointer',
  fontSize: '14px',
  borderBottom: '1px solid #f0f0f0',
};

export default CoHdrTable;
