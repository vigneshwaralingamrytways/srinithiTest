import React, { useState, useRef, useEffect } from 'react';
import * as FaIcons from 'react-icons/fa';
import * as BsIcons from 'react-icons/bs';

const ReckMasterTable = (showFormHandler) => {
  const [openRowId, setOpenRowId] = useState(null);
  const menuRef = useRef(null);

  const toggleMenu = (rowId) => {
    setOpenRowId(prev => (prev === rowId ? null : rowId));
  };

  /* ===== CLOSE MENU ON OUTSIDE CLICK ===== */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenRowId(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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
    {
      title: 'Actions',
      align: 'center',
      render: (row) => (
        <div style={{ position: 'relative' }} ref={menuRef}>
          <BsIcons.BsThreeDotsVertical
            style={threeDotStyle}
            onClick={() => toggleMenu(row.id)}
          />

          {openRowId === row.id && (
            <div style={popupMenuStyle}>
              <div
                style={menuItem}
                onClick={() => {
                  setOpenRowId(null);
                  showFormHandler(row, 'viewDocuments')();
                }}
              >
                <FaIcons.FaEye />
                <span>View</span>
              </div>

              <div
                style={menuItem}
                onClick={() => {
                  setOpenRowId(null);
                  showFormHandler(row, 'allocate')();
                }}
              >
                <FaIcons.FaCreditCard />
                <span>Allocation</span>
              </div>

              <div
                style={{ ...menuItem, borderBottom: 'none' }}
                onClick={() => {
                  setOpenRowId(null);
                  showFormHandler(row, 'approve')();
                }}
              >
                <FaIcons.FaCheckCircle />
                <span>Assign Loan</span>
              </div>
            </div>
          )}
        </div>
      ),
    },
  ];
};

/* ========= STYLES ========= */

const threeDotStyle = {
  cursor: 'pointer',
  fontSize: 18,
  color: '#374151',
};

const popupMenuStyle = {
  position: 'absolute',
  top: 22,
  right: 0,
  background: '#fff',
  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
  borderRadius: 6,
  zIndex: 1000,
  width: 160,
};

const menuItem = {
  padding: '10px 12px',
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  cursor: 'pointer',
  fontSize: 14,
  borderBottom: '1px solid #f0f0f0',
};

const linkStyle = {
  color: '#2563eb',
  textDecoration: 'none',
  cursor: 'pointer',
  fontSize: 13,
};

export default ReckMasterTable;
