import React, { useState } from 'react';
import * as BsIcons from 'react-icons/bs';
import * as FaIcons from 'react-icons/fa';

export const MaSearchTable = (showFormHandler, actions) => {

  const [openRow, setOpenRow] = useState(null);

  const toggleMenu = (rowId) => {
    setOpenRow(prev => (prev === rowId ? null : rowId));
  };

  return [
    
    {
      title: 'Client Name',
      align: 'left',
      render: d => <span>{d.clientName}</span>,
    },
    {
      title: 'Client Code',
      align: 'left',
      render: d => <span>{d.clientCode}</span>,
    },
    {
      title: 'PAN No',
      align: 'left',
      render: d => <span>{d.panNo}</span>,
    },
    {
      title: 'Status',
      align: 'center',
      render: d => (
        <span
          style={{
            padding: '4px 10px',
            borderRadius: 12,
            background: d.status === 'Approved' ? '#d1e7dd' : '#fff3cd',
            color: d.status === 'Approved' ? '#0f5132' : '#664d03',
            fontSize: 13,
            fontWeight: 500,
          }}
        >
          {d.status}
        </span>
      ),
    },

    /* ================= ACTION COLUMN ================= */
    // {
    //   title: 'Actions',
    //   align: 'center',
    //   render: d => (
    //     <div style={{ position: 'relative' }}>
    //       <BsIcons.BsThreeDotsVertical
    //         style={{ cursor: 'pointer' }}
    //         onClick={() => toggleMenu(d.dispatchNumber)}
    //       />

    //       {openRow === d.dispatchNumber && (
    //         <div
    //           style={{
    //             position: 'absolute',
    //             right: 0,
    //             top: 25,
    //             background: '#fff',
    //             boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    //             borderRadius: 6,
    //             width: 170,
    //             zIndex: 1000,
    //           }}
    //         >
    //           <ActionItem
    //             icon={<FaIcons.FaEye />}
    //             label="View"
    //             onClick={() => showFormHandler(d, actions[0])()}
    //           />
    //           {/* <ActionItem
    //             icon={<FaIcons.FaUpload />}
    //             label="Upload Document"
    //             onClick={() => showFormHandler(d, actions[1])()}
    //           /> */}
    //           <ActionItem
    //             icon={<FaIcons.FaEdit />}
    //             label="Edit"
    //             onClick={() => showFormHandler(d, actions[2])()}
    //           />
    //         </div>
    //       )}
    //     </div>
    //   ),
    // },
    {
          title: 'Action',
          align: 'center',
          render: rowData => (
            <FaIcons.FaEdit
              style={{ cursor: "pointer" }}
              onClick={showFormHandler(rowData, "edit")}
            />
          ),
        },
  ];
};

/* ================= MENU ITEM ================= */
const ActionItem = ({ icon, label, onClick }) => (
  <div
    onClick={onClick}
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '10px 12px',
      cursor: 'pointer',
      fontSize: 14,
      borderBottom: '1px solid #f0f0f0',
    }}
  >
    {icon}
    {label}
  </div>
);

export default MaSearchTable;
