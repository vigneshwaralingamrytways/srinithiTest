import React, { useState } from "react";
import * as BsIcons from "react-icons/bs";
import * as FaIcons from "react-icons/fa";

const CatSearchTable = (showFormHandler) => {
  const [openRow, setOpenRow] = useState(null);

  const toggleMenu = (appNo) => {
    setOpenRow(openRow === appNo ? null : appNo);
  };

  return [
    {
      title: "Application Number",
      render: (row) => row.applicationNo,
    },
    {
      title: "Customer Name",
      render: (row) => row.customerName,
    },
    {
      title: "Customer Type",
      align: "center",
      render: (row) => row.customerType,
    },
    {
      title: "Sanction Amount",
      align: "right",
      render: (row) => ` ${Number(row.sanctionAmount).toLocaleString()}`,
    },
    // {
    //   title: "Actions",
    //   align: "center",
    //   render: (row) => (
    //     <div style={{ position: "relative" }}>
    //       <BsIcons.BsThreeDotsVertical
    //         style={{ cursor: "pointer" }}
    //         onClick={() => toggleMenu(row.applicationNo)}
    //       />

    //       {openRow === row.applicationNo && (
    //         <div
    //           style={{
    //             position: "absolute",
    //             right: 0,
    //             top: 22,
    //             background: "#fff",
    //             boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
    //             borderRadius: 6,
    //             width: 160,
    //             zIndex: 1000,
    //           }}
    //         >
    //           {/* ADD */}
    //           <div
    //             style={menuItemStyle}
    //             onClick={() => {
    //               setOpenRow(null);
    //               showFormHandler(row, "Add")();
    //             }}
    //           >
    //             <FaIcons.FaPlus /> Add
    //           </div>

    //           {/* UPLOAD */}
    //           {/* <div
    //             style={menuItemStyle}
    //             onClick={() => {
    //               setOpenRow(null);
    //               showFormHandler(row, "Upload")();
    //             }}
    //           >
    //             <FaIcons.FaUpload /> Upload
    //           </div> */}
    //         </div>
    //       )}
    //     </div>
    //   ),
    // },
    {
    
              title: 'Action',
              align: 'center',
              render: rowData => (
                <FaIcons.FaUpload
                  style={{ cursor: "pointer" }}
                  onClick={showFormHandler(rowData, "Upload")}
                />
              ),
            },
  ];
};

const menuItemStyle = {
  padding: "10px 12px",
  display: "flex",
  alignItems: "center",
  gap: "10px",
  cursor: "pointer",
  fontSize: "14px",
  borderBottom: "1px solid #f0f0f0",
};

export default CatSearchTable;
