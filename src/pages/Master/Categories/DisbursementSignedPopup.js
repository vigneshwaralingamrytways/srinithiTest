import React, { useRef, useState } from "react";
import Popupcard from "../../../UI/cards/Popupcard";
import Table from "../../../Components/tables/Table";
import * as FaIcons from "react-icons/fa";

function DisbursementSignedPopup({ onClose }) {
  const fileInputRef = useRef(null);
  const [selectedRow, setSelectedRow] = useState(null);

  /* ===== STATIC DATA (FROM IMAGE) ===== */
  const [data, setData] = useState([
    {
      id: 1,
      date: "23-09-2025",
      type: "Disbursement",
      paid: "52000000.00",
      balance: "28000000.00",
      urtNo: "CIUBH25266407078",
    },
    {
      id: 2,
      date: "24-09-2025",
      type: "Disbursement",
      paid: "20000000.00",
      balance: "8000000.00",
      urtNo: "CIUBH25267403417",
    },
    {
      id: 3,
      date: "29-09-2025",
      type: "Disbursement",
      paid: "2500000.00",
      balance: "5500000.00",
      urtNo: "CIUBH25272404717",
    },
    // {
    //   id: 4,
    //   date: "04-10-2025",
    //   type: "Disbursement",
    //   paid: "5050000.00",
    //   balance: "450000.00",
    //   urtNo: "CIUBH25277404614",
    // },
    // {
    //   id: 5,
    //   date: "23-09-2025",
    //   type: "Disbursement",
    //   paid: "118800.00",
    //   balance: "331200.00",
    //   urtNo:
    //     "Processing Fee Deducted from Tranche 1 Dated 23.09.2025",
    // },
  ]);

  /* ===== FILE UPLOAD ===== */
  const handleUploadClick = (row) => {
    setSelectedRow(row);
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && selectedRow) {
      console.log("Uploaded:", file.name, "for", selectedRow.urtNo);
    }
    e.target.value = "";
  };

  /* ===== DELETE ROW ===== */
  const handleDelete = (row) => {
    setData((prev) => prev.filter((r) => r.id !== row.id));
  };

  /* ===== TABLE COLUMNS ===== */
  const cols = [
    {
      title: "Date / Type",
      render: (row) => (
        <>
          <div>{row.date}</div>
          <div style={{ fontSize: "12px", color: "#6c757d" }}>
            {row.type}
          </div>
        </>
      ),
    },
    {
      title: "Paid",
      render: (row) => row.paid,
    },
    {
      title: "Balance",
      render: (row) => row.balance,
    },
    {
      title: "URT No",
      render: (row) => row.urtNo,
    },
    {
      title: "Upload",
      align: "center",
      render: (row) => (
        <FaIcons.FaUpload
          style={{ cursor: "pointer", fontSize: 18 }}
          title="Upload Signed Document"
          onClick={() => handleUploadClick(row)}
        />
      ),
    },
    {
      title: "View",
      align: "center",
      render: (row) => (
        <div
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
          }}
        >
          <FaIcons.FaEye
            style={{ cursor: "pointer" }}
            title="View Document"
          />
          <FaIcons.FaTrash
            style={{ cursor: "pointer", color: "#dc3545" }}
            title="Delete"
            onClick={() => handleDelete(row)}
          />
        </div>
      ),
    },
  ];

  return (
    <Popupcard title="Signed Documents" onClose={onClose}>
      <Table cols={cols} data={data} striped />

      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        style={{ display: "none" }}
        accept=".pdf,.jpg,.jpeg,.png"
        onChange={handleFileChange}
      />
    </Popupcard>
  );
}

export default DisbursementSignedPopup;
