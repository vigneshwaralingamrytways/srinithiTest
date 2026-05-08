import React, { useState, useRef, useEffect } from 'react';
import * as BsIcons from 'react-icons/bs';
import * as FaIcons from 'react-icons/fa';
import jsPDF from 'jspdf';
export const RegionTable = (showFormHandler) => {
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
    doc.text('Loan Application Summary', 20, 20);

    doc.setFontSize(12);
    doc.text(`Application No: ${rowData.applicationNo || 'N/A'}`, 20, 40);
    doc.text(`Customer: ${rowData.groupName || 'N/A'}`, 20, 50);
    doc.text(`Country: ${rowData.countryName || 'N/A'}`, 20, 60);
    doc.text(`Status: ${rowData.loanStatus || 'PENDING'}`, 20, 70);
    doc.text(`Verified By: ${rowData.verifiedBy || 'Credit Officer'}`, 20, 80);
    doc.text(`Remarks: ${rowData.Remarks || 'None'}`, 20, 90);

    // Auto-download with dynamic filename
    const fileName = `Application_${rowData.applicationNo || 'Unknown'}_${new Date().toISOString().slice(0, 10)}.pdf`;
    doc.save(fileName);
  };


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
      render: rowData => <span>{rowData.countryName || rowData.loanAmount || ''}</span>,
    },
    {
      title: 'Remarks',
      align: 'left',
      render: rowData => <span>{rowData.Remarks || ""}</span>,
    },
    {
      title: 'Status',
      align: 'center',
      render: rowData => {
        const status = rowData.loanStatus || "PENDING";
        const statusConfig = {
          "APPROVED": { color: "#28a745" },
          "REJECTED": { color: "#dc3545" },
          "PENDING": { color: "#ffc107" }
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
      title: 'Verified By',
      align: 'center',
      render: rowData => <span>{rowData.verifiedBy || "Credit Officer"}</span>,
    },
    // {
    //   title: 'View',
    //   align: 'center',
    //   render: rowData => (
    //     <FaIcons.FaEye
    //       style={{ cursor: 'pointer', color: '#007bff', fontSize: '18px' }}
    //       onClick={showFormHandler(rowData, actions[0])}
    //       title="View"
    //     />
    //   ),
    // },
    {
      title: 'Actions',
      align: 'center',
      render: (rowData) => (
        <div style={{ position: 'relative' }}>
          <BsIcons.BsThreeDotsVertical
            style={{ cursor: 'pointer' }}
            onClick={(e) => {
              e.stopPropagation();
              toggleMenu(rowData.AppNo);
            }}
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
              {/* Loan Terms */}
              <div
                style={menuItemStyle}
                onClick={() => {
                  setOpenMenuRow(null);
                  showFormHandler(rowData, 'Verify')();
                }}
              >
                <FaIcons.FaEdit />
                Loan Terms
              </div>

              {/* Internal Docs */}
              <div
                style={menuItemStyle}
                onClick={() => {
                  setOpenMenuRow(null);
                  showFormHandler(rowData, 'UploadDocuments')();
                }}
              >
                <FaIcons.FaUpload />
                Internal Docs
              </div>

              {/* Client Docs */}
              <div
                style={menuItemStyle}
                onClick={() => {
                  setOpenMenuRow(null);
                  showFormHandler(rowData, 'ClientDocuments')();
                }}
              >
                <FaIcons.FaEye />
                Client Docs
              </div>

              {/* View Application */}
              <div
                style={menuItemStyle}
                onClick={() => {
                  setOpenMenuRow(null);
                  generatePDF(rowData);
                }}
              >
                <FaIcons.FaPrint />
                View Application
              </div>
            </div>
          )}
        </div>
      ),
    }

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


export default RegionTable;
