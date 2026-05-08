import React from 'react';
import * as BsIcons from 'react-icons/bs';
import * as FaIcons from 'react-icons/fa';
import jsPDF from 'jspdf';

/* ---------------------------------------------
   Inline component (hooks allowed here)
--------------------------------------------- */
const ActionMenu = ({ rowData, showFormHandler }) => {
  const [open, setOpen] = React.useState(false);
const menuRef = React.useRef(null);
  const toggleMenu = () => {
    setOpen(prev => !prev);
  };

    /* ===== CLOSE ON OUTSIDE CLICK ===== */
  React.useEffect(() => {
    const handleOutsideClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <div style={{ position: 'relative' }} >
      <BsIcons.BsThreeDotsVertical
        style={{ cursor: 'pointer' }}
        onClick={toggleMenu}
      />

      {open && (
        <div
        ref={menuRef}
              onClick={(e) => e.stopPropagation()}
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
          <div
            style={menuItemStyle}
            onClick={() => {
              setOpen(false);
              showFormHandler(rowData, 'edit')();
            }}
          >
            <FaIcons.FaEdit />
            Show Memo
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------------------------------------------
   PURE column factory (NO HOOKS HERE)
--------------------------------------------- */
export const ApprovalTable = (showFormHandler) => {
  const viewDocumentUrl =
    "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";

  return [
    {
      title: 'Loan No',
      render: rowData => rowData.applicationNo,
    },
    {
      title: 'Customer Name',
      render: rowData => rowData.groupName,
    },
    {
      title: 'Loan Type',
      render: rowData => rowData.countryName || '',
    },
    {
      title: 'Sanc Amount',
      render: rowData => rowData.limit,
    },
    {
      title: 'Disperse Amt',
      render: rowData => rowData.disperse,
    },
    {
      title: 'Start /End Date',
      render: rowData => rowData.date,
    },
    {
      title: 'Status',
      align: 'center',
      render: rowData => {
        const status = rowData.loanStatus || "PENDING";
        const colors = {
          APPROVED: "#28a745",
          REJECTED: "#dc3545",
          PENDING: "#ffc107",
          ACTIVE: "#28a745",
        };

        return (
          <span
            style={{
              fontWeight: 600,
              color: colors[status] || colors.PENDING,
              cursor: "pointer",
              textDecoration: "underline",
            }}
            onClick={() => showFormHandler(rowData, 'STATUS_EDIT')()}
          >
            {status}
          </span>
        );
      },
    },
    {
      title: 'Cancel',
      render: rowData => rowData.verifiedBy || "Check Status",
    },
    {
      title: 'View',
      align: 'center',
      render: () => (
        <a
          href={viewDocumentUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaIcons.FaEye />
        </a>
      ),
    },
    {
      title: 'Actions',
      align: 'center',
      render: (rowData) => (
        <ActionMenu
          rowData={rowData}
          showFormHandler={showFormHandler}
        />
      ),
    },
  ];
};

export default ApprovalTable;

const menuItemStyle = {
  padding: '10px 12px',
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  cursor: 'pointer',
  fontSize: '14px',
  borderBottom: '1px solid #f0f0f0',
};
