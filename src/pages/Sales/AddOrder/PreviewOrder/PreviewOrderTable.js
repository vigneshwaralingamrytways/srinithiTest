import { Form } from 'react-bootstrap';
import * as FaIcons from 'react-icons/fa'

export const PreviewOrderTable = (showFormHandler) => {

    return [
        {
            title: "Unit Name",
            align: 'center',
            render: rowData => {
               return <span>{rowData?.unit}</span>
            }
        },
        {
            title: 'Product',
            align: 'left',
            render: rowData => {
                return <span>{rowData.productQuality}</span>;
            },
        },
        {
            title: 'GSM',
            align: 'right',
            render: rowData => {
                return <span>{rowData.gsm}</span>;
            },
        },
        {
            title: 'Size A (in cm)',
            align: 'right',
            render: rowData => {
                return <span>{rowData.sizeA}</span>;
            },
        },
        {
            title: 'Size B (in cm)',
            align: 'right',
            render: rowData => {
                return <span>{rowData.sizeB}</span>;
            },
        },
        {
            title: 'Quantity (MT)',
            align: 'right',
            render: rowData => {
                return <span>{rowData.quantity}</span>
            },
        },
         {
            title: 'CR Date',
            align: 'center',
            render: rowData => {
                return <span>{rowData?.crDate}</span>;
            }
        },
        {
            title: 'CC Date (EST.)',
            align: 'center',
            render: rowData => {
                return <span>{rowData?.ccDate}</span>
            },
        },
        {
            title: 'Basic Price (INR/MT)',
            align: 'right',
            render: rowData => {
                return  <span>{rowData.stdPrice || 0}</span>
            },
        },
        // {
        //     title: 'Freight Rebate',
        //     align: 'right',
        //     render: rowData => {
        //         return  <span>{rowData.freightRebate || 0}</span>
        //     },
        // },
        // {
        //    title: 'Reel Rebate',
        //     align: 'right',
        //     render: rowData => {
        //         return  <span>{rowData.reelRebate || 0}</span>
        //     },
        // },
        // {
        //      title: 'Dealer Disc.',
        //     align: 'right',
        //     render: rowData => {
        //         return  <span>{rowData.dealerDiscount || 0}</span>
        //     },
        // },
        // {
        //     title: 'Add. Disc.',
        //     align: 'right',
        //     render: rowData => {
        //         return  <span>{rowData.addDiscount || 0}</span>
        //     },
        // },
        // {
        //      title: 'Order Price',
        //     align: 'right',
        //     render: rowData => {
        //         return  <span>{rowData.orderPrice || 0}</span>
        //     },
        // },
        // {
        //     title: 'GST %',
        //     align: 'right',
        //     render: rowData => {
        //         return <span>{rowData?.product?.gst || 12} </span>
        //     },
        // },
        // {
        //      title: 'Net Amount',
        //     align: 'right',
        //     render: rowData => {
        //         return <span>{rowData.netAmt || 0}</span>
        //     },
        //     renderTotal : rowData =>{
        //         const grandTotal = rowData?.reduce((acc,cur)=>{
        //           return acc + (Number(cur?.netAmt) || 0)
        //         },0)
        //         return <span style={{display:'flex',justifyContent:'flex-end'}}>{grandTotal?.toLocaleString("en-IN")}</span>
        //     }
        // },
    ];
};


export default PreviewOrderTable

