import React from "react";
import * as FaIcons from "react-icons/fa";

const MaterialMasterTable = (showFormHandler) => {
  return [
    { title: "Loan No", align: "left", render: (row) => <span>{row.applicationNo}</span> },
    { title: "Customer Name", align: "left", render: (row) => <span>{row.groupName}</span> },
    { title: "Loan Type", align: "left", render: (row) => <span>{row.countryName || ""}</span> },
    { title: "Sanc Amount", align: "left", render: (row) => <span>{row.limit}</span> },
    { title: "Paid", align: "left", render: (row) => <span>{row.disperse}</span> },
    { title: "Start / End Date", align: "left", render: (row) => <span>{row.date}</span> },
    {
      title: "Action",
      align: "center",
      render: (rowData) => (
        <FaIcons.FaUpload
          style={{ cursor: "pointer" }}
          onClick={() => showFormHandler(rowData, "Upload")()}
        />
      ),
    },
  ];
};

export default MaterialMasterTable;
