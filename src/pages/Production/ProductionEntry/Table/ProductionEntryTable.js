import { useState } from 'react';
import * as FaIcons from 'react-icons/fa';

const useProductionEntryColumns = ({ showFormHandler }) => {
  const [openMenuRow, setOpenMenuRow] = useState(null);

  const toggleMenu = (appNo) => {
    setOpenMenuRow(openMenuRow === appNo ? null : appNo);
  };

  return [
    {
      title: 'Loan No',
      render: rowData => <span>{rowData.applicationNo}</span>,
    },
    {
      title: 'Customer Name',
      render: rowData => <span>{rowData.groupName}</span>,
    },
    {
      title: 'Loan Type',
      render: rowData => <span>{rowData.countryName || ''}</span>,
    },
    {
      title: 'Sanc Amount',
      render: rowData => <span>{rowData.limit}</span>,
    },
    {
      title: 'Action',
      align: 'center',
      render: rowData => (
        <FaIcons.FaEdit
          style={{ cursor: 'pointer' }}
          onClick={() => showFormHandler(rowData, 'edit')}
        />
      ),
    },
  ];
};

export default useProductionEntryColumns;
