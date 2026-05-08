
export const OrderCheckList = () => {

    return [
        
            {
                title: ``,
                align: 'left',
                render: rowData => {
                    return <span>{rowData?.checkList}</span>;
                }
            },
    ];
};


export default OrderCheckList

