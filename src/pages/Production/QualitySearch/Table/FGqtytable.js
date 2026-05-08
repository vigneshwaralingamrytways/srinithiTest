// FGqtytable.jsx
import React from "react";
import { FaEllipsisV } from "react-icons/fa";

export default function FGqtytable(showFormHandler, actions = []) {
  // columns format depends on your Table component - adapt if needed
  // Here I return an array of column definitions typical to many table libs
  return [
    {
      Header: "Approved By",
      accessor: "approvedby",
      width: 160,
      Cell: ({ value }) => <div style={{ fontWeight: 600 }}>{value}</div>,
    },
    {
      Header: "Approved On",
      accessor: "approvedon",
      width: 140,
      Cell: ({ value }) => <div>{value}</div>,
    },
    {
      Header: "Quantity",
      accessor: "quantity",
      width: 110,
      Cell: ({ value }) => <div style={{ textAlign: "right" }}>{value}</div>,
    },
    {
      Header: "Remarks",
      accessor: "remark",
      Cell: ({ value }) => (
        <div style={{ color: "#374151", fontSize: 13 }}>{value}</div>
      ),
    },
    {
      Header: "",
      accessor: "actions",
      width: 48,
      Cell: ({ row }) => {
        const item = row.original;
        return (
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button
              title="More"
              style={{
                background: "transparent",
                border: "0",
                cursor: "pointer",
                padding: 8,
                borderRadius: 8,
              }}
              onClick={() => showFormHandler(item, "more")()}
            >
              <FaEllipsisV />
            </button>
          </div>
        );
      },
    },
  ];
}
