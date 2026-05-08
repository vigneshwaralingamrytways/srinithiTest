import { FaEdit } from "react-icons/fa";

// DepTable.js
const DepTable = (openSlider) => [
  {
    title: "Loan No",
    render: (row) => row.applicationNo,
  },
  {
    title: "Customer Name",
    render: (row) => row.groupName,
  },
  {
    title: "Loan Type",
    render: (row) => row.countryName,
  },
  {
    title: "Limit",
    render: (row) => row.limit,
  },
  {
    title: "Status",
    render: (row) => row.loanStatus,
  },
  {
    title: "Action",
    render: (row) => (
      <button
        style={{
          padding: '6px 10px',
          borderRadius: '4px',
          border: 'none',
          cursor: 'pointer'
        }}
        onClick={() => openSlider(row, "edit")}
      >
        <FaEdit/>
      </button>
    )
  }
];

export default DepTable;
