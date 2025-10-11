import * as FaIcons from 'react-icons/fa'

export const DeliveryTermsTableForCO = (showFormHandler) => {
  return [
    {
      title: 'Delivery Terms',
      align:'left',
      render: rowData => {
        return <span>{rowData?.deliveryTerms}</span>;
      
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


export default DeliveryTermsTableForCO

