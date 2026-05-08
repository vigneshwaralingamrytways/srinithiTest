import * as FaIcons from "react-icons/fa";

const RoleTable = (showFormHandler) => [
  {
    title: "Loan No",
    align: "left",
    render: (rowData) => <span>{rowData.applicationNo}</span>,
  },
  {
    title: "Customer Name",
    align: "left",
    render: (rowData) => <span>{rowData.groupName}</span>,
  },
  {
    title: "Loan Type",
    align: "left",
    render: (rowData) => <span>{rowData.countryName || ""}</span>,
  },
  {
    title: "Sanc Amount",
    align: "left",
    render: (rowData) => <span>{rowData.limit}</span>,
  },
  {
    title: "Action",
    align: "center",
    render: (rowData) => (
      <FaIcons.FaEye
        style={{ cursor: "pointer" }}
        onClick={showFormHandler(rowData, "Upload")}
        title="View / Upload"
      />
    ),
  },
];

export default RoleTable;
