import React, { useState } from 'react';
import * as BsIcons from 'react-icons/bs';
import * as FaIcons from 'react-icons/fa';
// import LocationMastertable from '../../LocationMaster/Table/LocationMastertable';

export const LocationMastertable = (showFormHandler, actions) => {
  const [openMenuRow, setOpenMenuRow] = useState(null);

  const toggleMenu = (appNo) => {
    setOpenMenuRow(prev => (prev === appNo ? null : appNo));
  };

  return [
    {
      title: 'Start/End Date',
      align: 'left',
      render: rowData => <span>{rowData.date}</span>,
    },
    {
      title: 'Client Type',
      align: 'left',
      render: rowData => <span>{rowData.clienttype}</span>,
    },
    {
      title: 'Client Name',
      align: 'left',
      render: rowData => <span>{rowData.clientname}</span>,
    },
    {
      title: 'Receipt Type',
      align: 'left',
      render: rowData => <span>{rowData.receipttype}</span>,
    },
    {
      title: 'Allocated',
      align: 'left',
      render: rowData => <span>{rowData.allocated}</span>,
    },

    /* ===== NEW COLUMNS ===== */

    // {
    //   title: 'Status',
    //   align: 'center',
    //   render: rowData => (
    //     <span style={{ fontWeight: 500 }}>
    //       {rowData.status || 'Pending'}
    //     </span>
    //   ),
    // },
    {
      title: 'Executed Approved',
      align: 'center',
      render: rowData => (
        <span>
          {rowData.executedApproved || 'Yes'}
        </span>
      ),
    },
    {
      title: 'Approved By',
      align: 'left',
      render: rowData => (
        <span>
          {rowData.approvedBy || 'Admin User'}
        </span>
      ),
    },

    /* ===== ACTIONS ===== */

    {
      title: 'Actions',
      align: 'center',
      render: (rowData) => (
        <div style={{ position: 'relative' }}>
          <BsIcons.BsThreeDotsVertical
            style={{ cursor: 'pointer' }}
            onClick={() => toggleMenu(rowData.AppNo)}
          />

          {openMenuRow === rowData.AppNo && (
            <div
              style={{
                position: 'absolute',
                top: 25,
                right: 0,
                background: '#fff',
                boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                borderRadius: 6,
                zIndex: 1000,
                width: 180,
              }}
            >
              {/* <div
                style={{ ...menuItemStyle, borderBottom: 'none' }}
                onClick={() => {
                  setOpenMenuRow(null);
                  showFormHandler(rowData, 'Add')();
                }}
              >
                <FaIcons.FaPlus />
                <span style={{ marginLeft: 8 }}>Edit</span>
              </div> */}

              <div
                style={menuItemStyle}
                onClick={() => {
                  setOpenMenuRow(null);
                  showFormHandler(rowData, 'viewDocuments')();
                }}
              >
                <FaIcons.FaFileAlt />
                <span style={{ marginLeft: 8 }}>View Details</span>
              </div>
            </div>
          )}
        </div>
      ),
    },
  ];
};

const menuItemStyle = {
  padding: '10px 12px',
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  cursor: 'pointer',
  fontSize: '14px',
  borderBottom: '1px solid #f0f0f0',
};

export default LocationMastertable;
