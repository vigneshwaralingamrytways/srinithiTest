import * as FaIcons from 'react-icons/fa'

export const PaymentTermsTableForCO = (showFormHandler) => {
  return [
    {
      title: 'Payment Terms',
      align:'left',
      render: rowData => {
        return <span>{rowData?.paymentTerms}</span>;
      
      },
    },
     {
      title: 'Product Category',
      align:'left',
      render: rowData => {
        return <span>{rowData?.productGroupMaster?.groupName}</span>;
      
      },
    },
      {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"Edit")}></FaIcons.FaEdit>
        },
      }
  ];
};


export default PaymentTermsTableForCO

