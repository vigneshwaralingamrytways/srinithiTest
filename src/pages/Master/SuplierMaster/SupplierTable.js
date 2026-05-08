import React, { useState,useEffect,useRef } from 'react';
import * as BsIcons from 'react-icons/bs';
import * as FaIcons from 'react-icons/fa';
import jsPDF from 'jspdf';

export const SupplierTable = (showFormHandler) => {
  const [openMenuRow, setOpenMenuRow] = useState(null);
   const menuRef = useRef(null);


  const toggleMenu = (appNo) => {
    setOpenMenuRow(openMenuRow === appNo ? null : appNo);
  };
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenuRow(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const generatePDF = (rowData) => {
    const doc = new jsPDF();

    // Customize PDF content with row data
    doc.setFontSize(16);
    doc.text('Supplier Profile Summary', 20, 20);

    doc.setFontSize(12);
    doc.text(`Application No: ${rowData.applicationNo || 'N/A'}`, 20, 40);
    doc.text(`Customer: ${rowData.groupName || 'N/A'}`, 20, 50);
    doc.text(`Customer Type: ${rowData.countryName || 'N/A'}`, 20, 60);
    doc.text(`Status: ${rowData.loanStatus || 'PENDING'}`, 20, 70);
    doc.text(`Verified By: ${rowData.verifiedBy || 'Credit Officer'}`, 20, 80);
    doc.text(`Remarks: ${rowData.Remarks || 'None'}`, 20, 90);

    // Auto-download with dynamic filename
    const fileName = `Supplier_${rowData.applicationNo || 'Unknown'}_${new Date().toISOString().slice(0, 10)}.pdf`;
    doc.save(fileName);
  };

  // Direct PDF navigation URL
  const viewDocumentUrl = "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";

  return [
    {
      title: 'Application No',
      align: 'left',
      render: rowData => <span>{rowData.applicationNo}</span>,
    },
    {
      title: 'Customer Name',
      align: 'left',
      render: rowData => <span>{rowData.groupName}</span>,
    },
    {
      title: 'Customer Type',
      align: 'left',
      render: rowData => <span>{rowData.countryName || ''}</span>,
    },
    
    {
      title: 'Status',
      align: 'center',
      render: rowData => {
        const status = rowData.loanStatus || "PENDING";
        const statusConfig = {
          "APPROVED": { color: "#28a745" },
          "REJECTED": { color: "#dc3545" },
          "PENDING": { color: "#ffc107" },
          "ACTIVE": { color: "#28a745" }
        };
        const config = statusConfig[status] || statusConfig["PENDING"];

        return (
          <span
            className="status-link"
            style={{
              fontWeight: 600,
              color: config.color,
              cursor: "pointer",
              textDecoration: "underline",
              fontSize: '14px',
              display: 'inline-block',
              transition: 'all 0.2s ease',
              padding: '2px 4px'
            }}
            onMouseEnter={(e) => {
              e.target.style.textDecoration = 'underline';
              e.target.style.opacity = '0.8';
            }}
            onMouseLeave={(e) => {
              e.target.style.textDecoration = 'underline';
              e.target.style.opacity = '1';
            }}
            onClick={() => showFormHandler(rowData, 'STATUS_EDIT')()}
            title={`Click to edit ${status} status`}
          >
            {status}
          </span>
        );
      },
    },
    {
      title: 'Cancel',
      align: 'center',
      render: rowData => <span>{rowData.verifiedBy || "Check Status"}</span>,
    },
   
    {
      title: 'View',
      align: 'center',
      render: () => (
        <a
          href={viewDocumentUrl}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={(e) => {
            e.target.style.background = '#e9ecef';
            e.target.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = '#f8f9fa';
            e.target.style.transform = 'scale(1)';
          }}
          title="View Supplier Document"
        >
          <FaIcons.FaEye  />
          {/* <span style={{ fontSize: '12px' }}>View</span> */}
        </a>
      )
    },
    {
      title: 'Actions',
      align: 'center',
      render: (rowData) => (
        <div style={{ position: 'relative' }} >
          <BsIcons.BsThreeDotsVertical
            style={{ cursor: 'pointer' }}
            onClick={() => toggleMenu(rowData.AppNo)}
          />

          {openMenuRow === rowData.AppNo && (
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
              {/* Edit Memo */}
              <div
                style={menuItemStyle}
                onClick={() => {
                  setOpenMenuRow(null);
                  showFormHandler(rowData, 'edit')();
                }}
              >
                <FaIcons.FaEdit />
                Show Memo
              </div>

              {/* Generate PDF */}
              <div
                style={menuItemStyle}
                onClick={() => {
                  setOpenMenuRow(null);
                  generatePDF(rowData);
                }}
              >
                <FaIcons.FaPrint />
                Generate PDF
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
  gap: '10px',
  cursor: 'pointer',
  fontSize: '14px',
  borderBottom: '1px solid #f0f0f0',
};

export default SupplierTable;
