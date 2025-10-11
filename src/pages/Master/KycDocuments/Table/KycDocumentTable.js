import * as FaIcons from 'react-icons/fa'

export const KycDocumentTable = (showFormHandler) => {

  return [
    {
      title: 'Customer Type',
      align: 'left',
      render: rowData => {
        return <span>{rowData.customerType}</span>;
      }
    },
    {
      title: 'File Name',
      align: 'left',
      render: rowData => {
        return <span>{rowData?.fileName}</span>
      },
    },
    {
      title: 'Edit',
      align: 'center',
      render: rowData => {
        return <FaIcons.FaEdit style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "Edit")}></FaIcons.FaEdit>
      },
    },
  ];
};


export default KycDocumentTable

