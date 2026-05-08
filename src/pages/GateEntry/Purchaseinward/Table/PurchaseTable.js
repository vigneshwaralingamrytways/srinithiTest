import React from 'react';
import * as FaIcons from 'react-icons/fa';

const PrizelistTable = (showFormHandler) => {
  return [
    {
      title: 'Client Name / Voucher No',
      align: 'left',
      render: (row) => (
        <div>
          <div>{row.clientName}</div>
          <small style={{ color: '#6b7280' }}>{row.voucherNo}</small>
        </div>
      ),
    },
    {
      title: 'Date / Bank Ref No',
      align: 'left',
      render: (row) => (
        <div>
          <div>{row.date}</div>
          <a
            href="#"
            style={linkStyle}
            onClick={(e) => {
              e.preventDefault();
              showFormHandler(row, 'viewDocuments')();
            }}
          >
            Bank Ref
          </a>
        </div>
      ),
    },
    {
      title: 'Received',
      align: 'right',
      render: (row) => row.received?.toFixed(2),
    },
    {
      title: 'Adjusted',
      align: 'right',
      render: (row) => row.adjusted?.toFixed(2),
    },
    {
      title: 'Balance',
      align: 'right',
      render: (row) => row.balance?.toFixed(2),
    },
    {
      title: 'TDS',
      align: 'right',
      render: (row) => row.tds?.toFixed(2),
    },
    {
      title: 'Edit / Adjustment / Allocation',
      align: 'center',
      render: (row) => (
        <div style={iconContainer}>
          {/* <a
            href="#"
            title="Edit"
            onClick={(e) => {
              e.preventDefault();
              showFormHandler(row, 'edit')();
            }}
          >
            <FaIcons.FaEdit style={iconStyle} />
          </a> */}

          {/* <a
            href="#"
            title="View"
            onClick={(e) => {
              e.preventDefault();
              showFormHandler(row, 'viewDocuments')();
            }}
          >
            <FaIcons.FaEye style={iconStyle} />
          </a> */}

          <a
            href="#"
            title="Allocation"
            onClick={(e) => {
              e.preventDefault();
              showFormHandler(row, 'allocate')();
            }}
          >
            <FaIcons.FaCreditCard style={iconStyle} />
          </a>
        </div>
      ),
    },
    {
      title: 'Execution Approval',
      align: 'left',
      render: (row) => (
        <div>
          <div style={{ fontWeight: 500 }}>
            {row.approvalStatus || 'Pending'}
          </div>

          <a
            href="#"
            style={linkStyle}
            onClick={(e) => {
              e.preventDefault();
              showFormHandler(row, 'approve')();
            }}
          >
            {row.approvedBy || 'Approve'}
          </a>
        </div>
      ),
    },
  ];
};

const iconContainer = {
  display: 'flex',
  gap: 14,
  justifyContent: 'center',
};

const iconStyle = {
  cursor: 'pointer',
  color: '#374151',
  fontSize: 16,
};

const linkStyle = {
  color: '#2563eb',
  textDecoration: 'none',
  cursor: 'pointer',
  fontSize: 13,
};

export default PrizelistTable;
