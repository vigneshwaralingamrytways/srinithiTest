import React, { useRef, useEffect } from 'react';
import * as BsIcons from 'react-icons/bs';
import * as FaIcons from 'react-icons/fa';
import jsPDF from 'jspdf';

const ProductionEntrysearchtable = ({
  openMenuRow,
  toggleMenu,
  closeMenu,
  handleActionClick,
}) => {

  const generatePDF = (rowData) => {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text('Loan Application Summary', 20, 20);

    doc.setFontSize(12);
    doc.text(`Application No: ${rowData.applicationNo || 'N/A'}`, 20, 40);
    doc.text(`Customer: ${rowData.groupName || 'N/A'}`, 20, 50);
    doc.text(`Country: ${rowData.countryName || 'N/A'}`, 20, 60);
    doc.text(`Status: ${rowData.loanStatus || 'PENDING'}`, 20, 70);
    doc.text(`Verified By: ${rowData.verifiedBy || 'Credit Officer'}`, 20, 80);
    doc.text(`Remarks: ${rowData.Remarks || 'None'}`, 20, 90);

    const fileName = `Application_${rowData.applicationNo || 'Unknown'}_${new Date()
      .toISOString()
      .slice(0, 10)}.pdf`;

    doc.save(fileName);
  };

  // Define a separate ActionMenu component for each row
  const ActionMenu = ({ row }) => {
    const menuRef = useRef(null);

    useEffect(() => {
      const handleClickOutside = (event) => {
        if (menuRef.current && !menuRef.current.contains(event.target)) {
          closeMenu();
        }
      };

      if (openMenuRow === row.applicationNo) {
        document.addEventListener('mousedown', handleClickOutside);
      }

      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, [openMenuRow, closeMenu, row.applicationNo]);

    const handlePDFClick = () => {
      closeMenu();
      generatePDF(row);
    };

    const handleAction = (actionType) => {
      closeMenu();
      handleActionClick(row, actionType);
    };

    return (
      <div style={{ position: 'relative' }}>
        <BsIcons.BsThreeDotsVertical
          style={{ cursor: 'pointer' }}
          onClick={() => toggleMenu(row.applicationNo)}
        />

        {openMenuRow === row.applicationNo && (
          <div style={menuStyle} ref={menuRef}>
            <div style={menuItemStyle} onClick={() => handleAction('edit')}>
              <FaIcons.FaEye /> View Loan Terms
            </div>
            <div style={menuItemStyle} onClick={() => handleAction('View')}>
              <FaIcons.FaEye /> View Internal Docs
            </div>
            <div style={menuItemStyle} onClick={() => handleAction('ClientDocuments')}>
              <FaIcons.FaEye /> View Client Docs
            </div>
            <div style={menuItemStyle}>
              <FaIcons.FaComment /> Comments
            </div>
            <div style={menuItemStyle}>
              <FaIcons.FaBell /> Remainder
            </div>
            <div style={menuItemStyle} onClick={handlePDFClick}>
              <FaIcons.FaPrint /> Print Application
            </div>
          </div>
        )}
      </div>
    );
  };

  return [
    {
      title: 'Loan No',
      render: row => row.applicationNo,
    },
    {
      title: 'Customer Name',
      render: row => row.groupName,
    },
    {
      title: 'Loan Type',
      render: row => row.countryName || '',
    },
    {
      title: 'Sanc Amount',
      render: row => row.limit,
    },
    {
      title: 'Actions',
      align: 'center',
      render: row => <ActionMenu row={row} />,
    },
  ];
};

const menuStyle = {
  position: 'absolute',
  top: 25,
  right: 0,
  background: '#fff',
  boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
  borderRadius: 6,
  zIndex: 1000,
  width: 180,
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

export default ProductionEntrysearchtable;
