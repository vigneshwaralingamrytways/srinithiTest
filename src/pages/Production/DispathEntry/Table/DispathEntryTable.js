// DispathEntryTable.js
import { FaPlusCircle, FaEdit, FaCheckCircle } from "react-icons/fa";

export default function DispathEntryTable(showFormHandler, actions) {
  return [
    {
      title: "Applicant Type",
      align: "left",
      render: (rowData) => rowData.storeName
    },
    {
      title: "Description",
      align: "left",
      render: (rowData) => rowData.storeType
    },
    {
      title: "Status",
      align: "left",
      render: (rowData) => rowData.storeStatus
    },

    // Add Button Column
    // {
    //   title: "Add",
    //   align: "center",
    //   render: (rowData) =>
    //     actions.includes("Add") && (
    //       <FaPlusCircle
    //         size={20}
    //         color="#28a745"
    //         style={{ cursor: "pointer" }}
    //         onClick={showFormHandler(rowData, "Add")}
    //       />
    //     )
    // },

    // Edit Button Column
    // {
    //   title: "Edit",
    //   align: "center",
    //   render: (rowData) =>
    //     actions.includes("edit") && (
    //       <FaEdit
    //         size={20}
    //         color="#007bff"
    //         style={{ cursor: "pointer" }}
    //         onClick={showFormHandler(rowData, "edit")}
    //       />
    //     )
    // },

    // Approval Icon Column
    {
      title: "Checklist",
      align: "center",
      render: (rowData) =>
        actions.includes("approval") && (
          <FaCheckCircle
            size={20}
            color="#89be6bff"
            style={{ cursor: "pointer" }}
            onClick={showFormHandler(rowData, "approval")}
          />
        )
    },
    {
      title: "Internal Checklist",
      align: "center",
      render: (rowData) =>
        actions.includes("approval") && (
          <FaCheckCircle
            size={20}
            color="#ffc107"
            style={{ cursor: "pointer" }}
            onClick={showFormHandler(rowData, "internal")}
          />
        )
    }
  ];
}
