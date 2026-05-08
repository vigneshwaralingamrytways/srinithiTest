import React, { useCallback, useEffect, useState } from "react";
import classes from "./Wizard.module.css";
import * as FaIcons from "react-icons/fa";
import useFetch from "use-http";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import styles from './Preview.module.css'
import api from "../../../Api";
import CreateForm from "../../../Components/Forms/CreateForm";
import { modalActions } from "../../../store/modal-Slice";
import { alertActions } from "../../../store/alert-slice";
import OrderItems from "../NewOrder/OrderItems";
import OrderGridTable from "../NewOrder/Table/OrderGridTable";
import { Button } from "react-bootstrap";
import Instruction from "../NewOrder/popup/Instruction";
import OfficeUse from "../NewOrder/OfficeUse";
import CreateSchedule from "./ScheduleQty/CreateSchedule";
import ReviewOrderTable from "./ReviewOrder/ReviewOrderTable";
import ApprovalPage from "../AddOrder/ApprovalUI/ApprovalPage"
import { useLocation } from "react-router-dom/cjs/react-router-dom.min";
import { NewTable, useHistory } from "../../../Components/CommonImports/CommonImports";
import ConfirmedOrder from "../ConfirmedOrder/ConfirmedOrder";
import OrderSpecification from "./Specification/OrderSpecification";
import OrderCheckList from "./OrderCheckList/OrderCheckList";
import FileUpload from "./FileUpload/FileUpload"
import PreviewOrder from "./PreviewOrder/PreviewOrder";

const rowColors = ["#fff"];
const BookOrderWizard = (props) => {

    const location = useLocation();
    const { orderItems1, reset, orderData, MoveToPage, disabled } = props || location.state || {};
    const userType = localStorage.getItem("userType")
    const { get, post, response, put } = useFetch({ data: [] });
    const [clientType, setClientType] = useState("")
    const [clientUserData, setClientUserData] = useState(null)
    const rowWiseFields = (localStorage.getItem("userType") == "ClientUser" && clientType != "Dealer") ? 3 : 4;
    const [data, setData] = useState([]);
    const [productCategory, setProductCategory] = useState([{ value: "", label: "Select" }]);
    const [defaultValueForOrderItem, setDefaultValueForOrderItem] = useState({})
    const [defaultValues, setDefaultValues] = useState(reset ? reset : { purchaseDate: new Date().toISOString().split('T')[0], insurance: "Sripathi" });
    const [defaultValues1, setDefaultValues1] = useState(reset ? { ...reset, paymentTerms: reset?.paymentTerms ? reset?.paymentTerms : reset?.dealers?.paymentTerms } : {});
    const [disabledSave, setDisabledSave] = useState(defaultValues ? (defaultValues?.orderStatusId == 2 || defaultValues?.orderStatusId == 3) : disabled)
    const [orderItems, setOrderItems] = useState(orderItems1 ? orderItems1.map((item, index) => ({
        ...item,
        uniqueId: index + 1, // Adding uniqueID starting from 1
    })) : []);
    const machineNames = localStorage.getItem('machineName');
    const machineNamesArray = machineNames ? machineNames.split(',').map(machine => ({
        value: machine,
        label: machine,
    })) : [];
    const [showPolicyNo, setShowPolicyNo] = useState(reset ? reset?.insurance == "Yes" ? true : false : true);
    const [shoPaymentNoteField, setShowPaymentNoteField] = useState(reset?.paymentNote ? true : false)

    const [unit, setUnit] = useState([{ value: '', label: 'Select' }, ...machineNamesArray]);

    const [customerName, setCustomerName] = useState([{ value: "", label: "Select" }]);
    const [consigneName, setConsigneName] = useState([{ value: "", label: "Select" }]);
    const [quality, setQuality] = useState([{ value: "", label: "Select" }]);
    const [range, setRange] = useState([]);
    const [payTerms, setPayTerms] = useState([{ value: "", label: "Select" }]);
    const [selectedPODate, setSelectedPODate] = useState("");
    const [selectedUnit, setSelectedUnit] = useState("");
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [prevWatchValues1, setPrevWatchValues1] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(defaultValues ? defaultValues?.orderType : "Domestic");
    const [discountError, setDiscountError] = useState({});
    const [enableOrderItems, setEnableOrderItems] = useState(defaultValues?.rowId ? true : false)
    const [customerDetails, setCustomerDetails] = useState({})
    const [consgineeId, setConsigneeId] = useState(reset ? reset?.dealerDirectCustomer : "")
    const [customerId, setcustomerId] = useState(reset ? reset?.customer : "")
    // const [reviewOrders, setReviewOrders] = useState(scheduleItems ? scheduleItems : [])
    const [orderItemCheckList, setOrderItemCheckList] = useState([])
    const [excelItems, setExcelItems] = useState([])
    const [selectedDevPath, setSelectedDevPath] = useState(null)
    const [showCustomer, setShowCustomer] = useState(defaultValues ? defaultValues.billTo === "Customer" : false)
    const rowWiseFields1 = shoPaymentNoteField ? 4 : 3;
    const [deliveryAdd, setDeliveryAdd] = useState([{ value: "", label: "Select" }, { value: "Others", label: "Others" }]);
    const [enableEdit, setEnableEdit] = useState(reset?.rowId ? true : false)
    const [deliveryTerms, setDeliveryTerms] = useState([{ value: "", label: "Select" }]);
    const [disableDeliveryAddress,setDisableDeliveryAddress]=useState(false)

    useEffect(() => {
        if (reset) {
            setDefaultValues(prev => ({ ...prev, ...reset }));
        }
    }, [reset]);

    const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
        state.alertProps.showAlert,
        state.alertProps.alertMessage,
        state.alertProps.alertVariant,
    ]);

    const [showModal, selectedForm, selectedData, modalWidth, modalLeft] = useSelector((state) => [
        state.modalProps.showModal,
        state.modalProps.selectedForm,
        state.modalProps.selectedData,
        state.modalProps.modalWidth,
        state.modalProps.modalLeft,
    ]);

    const dispatch = useDispatch();
    const AlertHandler = (alertContent, alertType) => {
        dispatch(
            alertActions.showAlertHandler({
                showAlert: !showAlert,
                alertMessage: alertContent,
                alertVariant: alertType,
            })
        );
    };


    const loadCustomerData = useCallback(async () => {
        if (userType == "ClientUser") {
            const obj = await get(api + `/customerMaster/${localStorage.getItem("userId")}`);
            if (response.ok) {
                setClientUserData(obj)
                setClientType(obj?.customerType)
            }
        }
    }, [])

    useEffect(() => { loadCustomerData() }, [])

    const loadInitialCustomers = useCallback(async () => {
        // const initialUnit = await get(api + "/unitmaster/loadOptions");
        // const initialCust = await get(api + "/customerMaster/loadCustomerOptions");
        // const initialConsignee = await get(api + "/customerMaster/loadDealerAndDirectOptions");
        // const initialPaymentTerms = await get(api + "/patmentTerms/loadOptions");
        // const initialQuality = await get(api + "/productMaster/loadQualityOptions");
        const products = await post(api + `/productGroup/getAllProductGroupsDTO`, { "rand": Math.random() })
        const deliveryTerms = await post(api + `/deliveryTermsForCo/getAllDeliveryTerms`, { "rand": Math.random() })
        if (products.length > 0) {
            // setConsigneName([...consigneName, ...initialConsignee])
            // setPayTerms([...payTerms, ...initialPaymentTerms])
            // setQuality([...quality, ...initialQuality]);
            setProductCategory([...productCategory, ...products])
        }
        if (deliveryTerms.length > 0) {
            if (!defaultValues1?.deliveryTerms) {
                setDefaultValues1(prev => ({ ...prev, deliveryTerms: deliveryTerms[0].value }))
            }
            setDeliveryTerms([{ value: "", label: "Select" }, ...deliveryTerms])
        }
    }, [get, response]);

    useEffect(() => { loadInitialCustomers() }, [loadInitialCustomers])


    const loadInitialRanges = useCallback(async (machine) => {
        const initialreg = await post(api + `/productMaster/listByMachineName`, { "machineName": machine });
        if (response.ok) {
            setRange(initialreg)
        }
    }, [post]);

    /*
    <th style="padding:8px; border:1px solid #dee2e6;">Freight Rebate</th>
            <th style="padding:8px; border:1px solid #dee2e6;">Reel Rebate</th>
             <th style="padding:8px; border:1px solid #dee2e6;">Dealer Disc.</th>
            <th style="padding:8px; border:1px solid #dee2e6;">Add Disc.</th>
            <th style="padding:8px; border:1px solid #dee2e6;">Order Price</th>
             <th style="padding:8px; border:1px solid #dee2e6;">GST %</th>
            <th style="padding:8px; border:1px solid #dee2e6;">Net Amount</th>
            <td style="padding:8px; border:1px solid #dee2e6;">${item.freightRebate || 0}</td>
               <td style="padding:8px; border:1px solid #dee2e6;">${item.reelRebate || 0}</td>
              <td style="padding:8px; border:1px solid #dee2e6;">${item.dealerDiscount || 0}</td>
              <td style="padding:8px; border:1px solid #dee2e6;">${item.addDiscount || 0}</td>

               <td style="padding:8px; border:1px solid #dee2e6;">${item.orderPrice || 0}</td>
              <td style="padding:8px; border:1px solid #dee2e6;">${item.gst || 12}</td>
              <td style="padding:8px; border:1px solid #dee2e6;">${item.netAmt || 0}</td>
    */

    function generateEmailHTML(defaultValues, orderItems = []) {
        const rows = [
            { label: "Order Type", value: defaultValues?.orderType },
            { label: "Product Category", value: defaultValues?.productGroupMaster?.groupName },
            { label: "PO Number", value: defaultValues?.poNumber },
            { label: "PO Date", value: defaultValues?.purchaseDate ? new Date(defaultValues?.purchaseDate)?.toLocaleDateString("en-GB") : "N/A" },
            { label: "Dealer Name", value: defaultValues?.dealers?.customerName },
            { label: "Customer Name", value: defaultValues?.customers?.customerName },
            { label: "Bill To", value: defaultValues?.billTo },
            { label: "Transport By", value: defaultValues?.transportBy },
            { label: "Insurance", value: defaultValues?.insurance },
            { label: "Policy No", value: defaultValues?.policyNo },
            { label: "Remarks", value: defaultValues1?.remarks },
            { label: "Delivery Terms", value: defaultValues1?.deliveryTerms },
            { label: "Payment Terms", value: defaultValues1?.paymentTerms },
            { label: "Payment Notes", value: defaultValues1?.paymentNote },
            { label: "Delivery Address", value: defaultValues?.deliveryAddress },
        ].filter(prev => prev.value);

        let tableRows = '';
        for (let i = 0; i < rows.length; i += 2) {
            const row1 = rows[i];
            const row2 = rows[i + 1];
            if (row1.label === "Delivery Address" && !row2) {
                tableRows += `
      <tr style="background-color:${(i / 2) % 2 === 0 ? '#f9f9f9' : '#f1f3f5'}; border-bottom:1px solid #dee2e6;">
        <td style="padding:8px; border-right:1px solid #dee2e6; width:20%;">${row1.label}</td>
        <td style="padding:8px;" colspan="3">${row1.value}</td>
      </tr>
    `;
            } else {
                tableRows += `
      <tr style="background-color:${(i / 2) % 2 === 0 ? '#f9f9f9' : '#f1f3f5'}; border-bottom:1px solid #dee2e6;">
        <td style="padding:8px; border-right:1px solid #dee2e6; width:20%;">${row1.label}</td>
        <td style="padding:8px; width:30%;">${row1.value}</td>
        ${row2 ? `
          <td style="padding:8px; border-left:2px solid #dee2e6; border-right:1px solid #dee2e6; width:20%;">${row2.label}</td>
          <td style="padding:8px; width:30%;">${row2.value}</td>
        ` : '<td colspan="2"></td>'}
      </tr>
    `;
            }
            //         tableRows += `
            //   <tr style="background-color:${(i / 2) % 2 === 0 ? '#f9f9f9' : '#f1f3f5'}; border-bottom:1px solid #dee2e6;">
            //     <td style="padding:8px; border-right:1px solid #dee2e6; width:20%;">${row1.label}</td>
            //     <td style="padding:8px; width:30%;">${row1.value}</td>
            //     ${row2 ? `
            //       <td style="padding:8px; border-left:2px solid #dee2e6; border-right:1px solid #dee2e6; width:20%;">${row2.label}</td>
            //       <td style="padding:8px; width:30%;">${row2.value}</td>
            //     ` : '<td colspan="2"></td>'}
            //   </tr>
            // `;
        }
        // const approvalBlock =
        // defaultValues?.orderStatusId === 3
        //     ? `<div style="text-align:right; margin-top:10px;"><strong>Approved By:</strong> ${defaultValues?.approvedBy} || <strong>Date:</strong> ${defaultValues?.approvedDate}</div>`
        //     : defaultValues?.orderStatusId === 4 ?
        //              `
        //             <div style="text-align:right; margin-top:10px;">
        //     <strong>Approved By:</strong> ${defaultValues?.approvedBy} || <strong>Date:</strong> ${defaultValues?.approvedDate}<br /><br />
        //     <strong>Confirmed By:</strong> ${localStorage.getItem("userName")} || <strong>Date:</strong> ${new Date().toLocaleDateString('en-GB').replace(/\//g, '-')}
        //  </div>`
        // : '';

        const NoteBlock = `<div style="padding-top:20px;">
        <p><strong style ="color:red;">NOTES : </strong>All other discounts will be as per our Negotiated Terms.
        </p>
        <p>CRDD - Customer Request Delivery Date.</p>
        <p>CC Date - Customer Commitment Date.</p>
        </div>`;

        // Add order items table if any
        const orderItemsTable = orderItems.length > 0
            ? `
     <div style="margin-top:30px; text-align:center; background-color:#007bff; color:white; padding:10px; border:2px solid #0056b3; border-radius:6px;">
        <h3 style="margin:0;">ORDER ITEMS</h3>
      </div>
      <table style="width:100%; border:1px solid #dee2e6; border-collapse:collapse;">
        <thead style="background-color:#e9ecef;">
          <tr>
            <th style="padding:8px; border:1px solid #dee2e6;text-wrap:nowrap;text-align:center;">SI NO.</th>
            <th style="padding:8px; border:1px solid #dee2e6;text-align:center;">Product</th>
            <th style="padding:8px; border:1px solid #dee2e6;text-align:center;">GSM</th>
            <th style="padding:8px; border:1px solid #dee2e6;text-wrap:nowrap;text-align:center;">SIZE A</th>
            <th style="padding:8px; border:1px solid #dee2e6;text-wrap:nowrap;text-align:center;">SIZE B</th>
            <th style="padding:8px; border:1px solid #dee2e6;text-wrap:nowrap;text-align:center;">Qty (MT)</th>
            <th style="padding:8px; border:1px solid #dee2e6;text-align:center;">CRDD</th>
            <th style="padding:8px; border:1px solid #dee2e6;text-align:center;">CC Date</th>
            <th style="padding:8px; border:1px solid #dee2e6;text-align:center;">Basic Price (INR) /per MT</th>
          </tr>
        </thead>
        <tbody>
          ${orderItems.map((item, index) => `
            <tr style="background-color:${index % 2 === 0 ? '#f9f9f9' : '#ffffff'};">
              <td style="padding:8px; border:1px solid #dee2e6; text-align:center;">${index + 1}</td>
              <td style="padding:8px; border:1px solid #dee2e6;">${item.productQuality || 'N/A'}</td>
              <td style="padding:8px; border:1px solid #dee2e6; text-align:right;">${item.gsm || 0}</td>
              <td style="padding:8px; border:1px solid #dee2e6; text-align:right;">${item.sizeA || 0}</td>
              <td style="padding:8px; border:1px solid #dee2e6; text-align:right;">${item.sizeB || 0}</td>
               <td style="padding:8px; border:1px solid #dee2e6; text-align:right;">${item.quantity || 'N/A'}</td>
              <td style="padding:8px; border:1px solid #dee2e6; text-align:center;">${new Date(item.crDate)?.toLocaleDateString("en-GB") || 'N/A'}</td>
              <td style="padding:8px; border:1px solid #dee2e6; text-align:center;">${new Date(item.ccDate)?.toLocaleDateString("en-GB") || 'N/A'}</td>
              <td style="padding:8px; border:1px solid #dee2e6; text-align:right;">${item.stdPrice || 0}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    ` : '';

        return `
    <html>
      <body style="font-family: Segoe UI, sans-serif; font-size: 13px; color: #333;">
         <div style="text-align:center;background-color:#28a745; color:white; padding:10px;
         border:2px solid #1e7e34;margin-bottom:20px;">
  <h3 style="margin:0;">Thank You For Placing Order with SRIPATHI PAPER AND BOARDS</h3>
</div>

<div style="text-align:center;background-color:#007bff; color:white; padding:10px; border:2px solid #0056b3; border-radius:6px;">
  <h3 style="margin:0;">ORDER DETAILS</h3>
</div>
        
        <table style="width:100%; border:2px solid #dee2e6; border-radius:8px; border-collapse:collapse;">
          <tbody>
            ${tableRows}
          </tbody>
        </table>
        ${orderItemsTable}
         ${NoteBlock}
         <p style='margin-top: 25px;'>Regards,<br><strong>Sripathi Paper and Boards Pvt Ltd</strong></p>
        {{logo}}
      </body>
    </html>
  `;
    }

    const template1 = {
        fields:
            // userType == "ClientUser" ? [
            //     {
            //         title: "Remarks",
            //         type: "disabled",
            //         name: "remarks",
            //         contains: "text",
            //         inpprops: {
            //         },
            //     },
            //     {
            //         title: "Delivery Terms",
            //         type: "disabled",
            //         name: "deliveryTerms",
            //         contains: "text",
            //         inpprops: {
            //         },
            //     },
            //     {
            //         title: "Insurance",
            //         type: "disabled",
            //         name: "insurance",
            //         contains: "text",
            //         inpprops: {
            //         },
            //     } ] : 
            [
                {
                    title: "Remarks",
                    type: "textarea",
                    name: "remarks",
                    contains: "textarea",
                    inpprops: {
                    },
                },
                {
                    title: "Delivery Terms",
                    type: "select",
                    name: "deliveryTerms",
                    contains: "select",
                    options: deliveryTerms
                },
                {
                    title: "Payment Terms",
                    type: "select",
                    name: "paymentTerms",
                    contains: "Select",
                    options: payTerms,
                    validationProps: "Payment Terms is Required"
                },
                ...(shoPaymentNoteField ? [{
                    title: "Payment Notes",
                    type: "text",
                    name: "paymentNote",
                    contains: "text",
                    validationProps: "Payment Notes is Required",
                    inpprops: {
                    },
                }] : []),
                // {
                //     title: "Insurance",
                //     type: "text",
                //     name: "insurance",
                //     contains: "text",
                //     inpprops: {
                //     },
                // },
                // {
                //     title: "Payment Terms",
                //     type: "select",
                //     name: "paymentTerms",
                //     contains: "Select",
                //     options: payTerms,
                //     validationProps: "Payment Terms is Required"
                // },
                // ...(shoPaymentNoteField ? [{
                //     title: "Payment Notes",
                //     type: "text",
                //     name: "paymentNote",
                //     contains: "text",
                //     validationProps: "Payment Notes is Required",
                //     inpprops: {
                //     },
                // }] : []),
            ]
    }


    const template = {
        fields: [
            {
                title: 'Order Type',
                type: 'select',
                name: 'orderType',
                contains: 'Select',
                options: [{ value: "Domestic", label: "Domestic" }, { value: "Export", label: "Export" }],
                validationProps: "Order Type is Required"
            },
            ...(orderItems.length > 0 ? [
                {
                    title: 'Product Category',
                    type: 'select',
                    name: 'productCategoryId',
                    contains: 'Select',
                    options: [{ value: defaultValues?.productCategoryId, label: (defaultValues?.productGroupMaster?.groupName || productCategory?.find(p => p.value == defaultValues.productCategoryId).label) }],
                    // options: defaultValues?.productCategoryId == 1 ? [{ value: defaultValues?.productCategoryId, label: "Duplex" }] : defaultValues?.productCategoryId == 2 ? [{ value: defaultValues?.productCategoryId, label: "Writing,Pring & News Pring" }] : [{ value: defaultValues?.productCategoryId, label: "Kraft" }],
                    validationProps: "Product Category is Required"
                }
            ] : [{
                title: 'Product Category',
                type: 'select',
                name: 'productCategoryId',
                contains: 'Select',
                options: productCategory,
                validationProps: "Product Category is Required"
            }]),
            {
                title: "PO Number",
                type: "text",
                name: "poNumber",
                contains: "text",
                defaultValue: 100,
                inpprops: {},
                validationProps: "Po No is Required"
            },
            {
                title: "PO Date",
                type: "date",
                name: "purchaseDate",
                contains: "date",
                inpprops: {
                    format: "dd/mm/yy",
                },
                validationProps: "PO Date is Required"
            },
            // ...(userType == "Internal" ? [
            {
                title: "Dealer Name / Direct Customer",
                type: 'searchSingleSelect',
                name: 'dealerDirectCustomer',
                contains: 'searchSingleSelect',
                options: consigneName,
                validationProps: "Value is required",
            },
            {
                title: "Bill To",
                type: "select",
                name: "billTo",
                contains: "select",
                inpprops: {
                },
                options: [{ value: "Self", label: "Self" }, { value: "Customer", label: "Customer" }]
            },
            ...(showCustomer ? [{
                title: "Customer",
                type: 'searchSingleSelect',
                name: 'customer',
                contains: 'searchSingleSelect',
                options: customerName,
                validationProps: "Value is required",
            }] : []),
            // ] : [
            //     ...(clientType == "Dealer" ?
            //         [
            //             {
            //                 title: "Customer",
            //                 type: 'select',
            //                 name: 'customer',
            //                 contains: 'Select',
            //                 options: customerName,
            //                 validationProps: "Value is required",
            //             },
            //         ] : []),
            // ]),

            {
                title: "Transport By",
                type: "select",
                name: "transportBy",
                contains: "select",
                inpprops: {
                },
                options: [{ value: "Self", label: "Self" }, { value: "Sripathi", label: "Sripathi" }]
            },
            {
                title: "Insurance",
                type: "select",
                name: "insurance",
                contains: "select",
                inpprops: {
                },
                options: [{ value: "Self", label: "Self" }, { value: "Sripathi", label: "Sripathi" }]
            },
            ...(showPolicyNo ? [
                {
                    title: "Policy No",
                    type: "text",
                    name: "policyNo",
                    contains: "text",
                    inpprops: {},
                    // validationProps: "Policy No is Required"
                },
            ] : []),
            {
                title: "Delivery Address",
                type: "searchSingleSelect",
                name: "deliveryAddress1",
                contains: "searchSingleSelect",
                options: deliveryAdd,
                validationProps: "Delivery Address is Required"
            },
            // ...((defaultValues?.deliveryAddress1 === "Others - Save In Customer Master" || defaultValues?.deliveryAddress1 === "Others - Don't Save In Customer Master") ?[
            {
                title: "Enter Your Delivery Address",
                type: "textarea1",
                name: "deliveryAddress",
                contains: "textarea",
                inpprops: (showPolicyNo && showCustomer) ?
                    { md: 3,disable:disableDeliveryAddress } : (showPolicyNo || showCustomer) ? { md: 6,disable:disableDeliveryAddress } : { md: 9,disable:disableDeliveryAddress },
                // inpprops: showPolicyNo ? {
                //     md: 6
                // } : { md: 9 },
                validationProps: "Delivery Address is Required"
            }
            // ]:[]),
            // {
            //     title: "Dealer Address",
            //     type: "textarea",
            //     name: "address2",
            //     contains: "textarea",
            //     inpprops: {
            //     },
            // },

            // {
            //     title: "Dealer GST No",
            //     type: "textarea",
            //     name: "gstNumber2",
            //     contains: "textarea",
            //     inpprops: {},
            // },
            // {
            //     title: "Customer Address",
            //     type: "textarea",
            //     name: "address1",
            //     contains: "textarea",
            //     inpprops: {
            //     },
            // },

            // {
            //     title: "Customer GST No",
            //     type: "textarea",
            //     name: "gstNumber1",
            //     contains: "textarea",
            //     inpprops: {},
            // },
        ],
    };

    // const template3 = {
    //     fields: [
    //         {
    //             title: 'Order Type',
    //             type: 'select',
    //             name: 'orderType',
    //             contains: 'Select',
    //             options: [{ value: "Domestic", label: "Domestic" }, { value: "Export", label: "Export" }],
    //             validationProps: "Order Type is Required"
    //         },
    //         {
    //             title: 'Product Category',
    //             type: 'select',
    //             name: 'productCategoryId',
    //             contains: 'Select',
    //             options: productCategory,
    //             validationProps: "Product Category is Required"
    //         },
    //         {
    //             title: "PO Number",
    //             type: "text",
    //             name: "poNumber",
    //             contains: "text",
    //             defaultValue: 100,
    //             inpprops: {},
    //             validationProps: "Po No is Required"
    //         },
    //         {
    //             title: "PO Date",
    //             type: "date",
    //             name: "purchaseDate",
    //             contains: "date",
    //             inpprops: {
    //                 format: "dd/mm/yy",
    //             },

    //         },
    //         ...(userType == "Internal" ? [{
    //             title: "Dealer Name / Direct Customer",
    //             type: 'searchSingleSelect',
    //             name: 'dealerDirectCustomer',
    //             contains: 'searchSingleSelect',
    //             options: consigneName,
    //             validationProps: "Value is required",
    //         },
    //         {
    //             title: "Customer",
    //             type: 'searchSingleSelect',
    //             name: 'customer',
    //             contains: 'searchSingleSelect',
    //             options: customerName,
    //             validationProps: "Value is required",
    //         },
    //         ] : [
    //             ...(clientType == "Dealer" ?
    //                 [
    //                     {
    //                         title: "Customer",
    //                         type: 'select',
    //                         name: 'customer',
    //                         contains: 'Select',
    //                         options: customerName,
    //                         validationProps: "Value is required",
    //                     },
    //                 ] : []),
    //         ]),
    //         {
    //             title: "Bill To",
    //             type: "select",
    //             name: "billTo",
    //             contains: "select",
    //             inpprops: {
    //             },
    //             options: [{ value: "Self", label: "Self" }, { value: "Customer", label: "Customer" }]
    //         },
    //         {
    //             title: "Transport By",
    //             type: "select",
    //             name: "transportBy",
    //             contains: "select",
    //             inpprops: {
    //             },
    //             options: [{ value: "Self", label: "Self" }, { value: "Sripathi", label: "Sripathi" }]
    //         },
    //         {
    //             title: "Insurance",
    //             type: "select",
    //             name: "insurance",
    //             contains: "select",
    //             inpprops: {
    //             },
    //             options: [{ value: "Self", label: "Self" }, { value: "Sripathi", label: "Sripathi" }]
    //         },
    //         ...(showPolicyNo ? [
    //             {
    //                 title: "Policy No",
    //                 type: "text",
    //                 name: "policyNo",
    //                 contains: "text",
    //                 inpprops: {},
    //             },
    //         ] : []),
    //         {
    //             title: "Remarks",
    //             type: "text",
    //             name: "remarks",
    //             contains: "text",
    //             inpprops: {
    //             },
    //         },
    //         {
    //             title: "Delivery Terms",
    //             type: "text",
    //             name: "deliveryTerms",
    //             contains: "text",
    //             inpprops: {
    //             },
    //         },
    //         {
    //             title: "Payment Terms",
    //             type: "select",
    //             name: "paymentTerms",
    //             contains: "Select",
    //             options: [{ value: "30 Days", label: "30 Days" },
    //             { value: "7 Days", label: "7 Days" },
    //             { value: "10 Days", label: "10 Days" },
    //             { value: "Other", label: "Other" }
    //             ],
    //             validationProps: "Payment Terms is Required"
    //         },
    //         ...(shoPaymentNoteField ? [{
    //             title: "Payment Notes",
    //             type: "text",
    //             name: "paymentNote",
    //             contains: "text",
    //             validationProps: "Payment Notes is Required",
    //             inpprops: {
    //             },
    //         }] : []),
    //         {
    //             title: "Delivery Address",
    //             type: "textarea",
    //             name: "deliveryAddress",
    //             contains: "textarea",
    //             inpprops: {
    //                 // md: 9
    //             },
    //         },
    //     ],
    // };

    const loadCust1 = async (remark, Payment, paymentNotes, deliveryTerm) => {
        if (remark)
            setDefaultValues1((defaultValues1) => ({ ...defaultValues1, remarks: remark }))
        if (deliveryTerm)
            setDefaultValues1((defaultValues1) => ({ ...defaultValues1, deliveryTerms: deliveryTerm }))
        if (Payment) {
            setDefaultValues1((defaultValues1) => ({ ...defaultValues1, paymentTerms: Payment }))
            if (Payment == "Others") {
                setShowPaymentNoteField(true)
                setDefaultValues1((defaultValues1) => ({ ...defaultValues1, paymentNote: paymentNotes }))
            } else {
                setShowPaymentNoteField(false)
                setDefaultValues1((defaultValues1) => ({ ...defaultValues1, paymentNote: "" }))
            }
        }
    }

    //     const loadCust = async (
    //   consignee,
    //   customer,
    //   purchaseDate,
    //   product,
    //   insurances,
    //   poNos,
    //   deliveryAdds,
    //   transport,
    //   policyNos,
    //   bill,
    //   orderTypes,
    //   deliveryAdd1,
    //   isEditMode
    // ) => {
    //   const updatedValues = {
    //     poNumber: poNos,
    //     productCategoryId: product,
    //     dealerDirectCustomer: consignee,
    //     customer,
    //     transportBy: transport,
    //     policyNo: insurances === "Self" ? policyNos : "",
    //     insurance: insurances,
    //     orderType: orderTypes,
    //     billTo: bill,
    //   };

    //   try {
    //     const [
    //       checklistItems,
    //       dealers,
    //       paymentTerms,
    //       qualityByUnit,
    //       consigneeResponse,
    //       customerList,
    //       consigneeDeliveryAddrs,
    //       customerResponse,
    //       customerDeliveryAddrs,
    //     ] = await Promise.all([
    //       orderTypes
    //         ? post(`${api}/orderCheckList/getCheckListByOrderType/${orderTypes}`, { rand: Math.random() })
    //         : [],
    //       orderTypes
    //         ? post(`${api}/customerMaster/getDealersByCustomerCategory/${orderTypes}`, { rand: Math.random() })
    //         : [],
    //       product
    //         ? post(`${api}/paymentTermsForCO/getPaymentTermsByProductCategoryId/${product}`, { rand: Math.random() })
    //         : [],
    //       product
    //         ? post(`${api}/productMaster/listQualityByProductCategoryId/${product}`)
    //         : [],
    //       consignee ? get(`${api}/customerMaster/${consignee}`) : null,
    //       consignee
    //         ? post(`${api}/customerMaster/listByDearlerAndDirectId`, { dealerId: consignee, customerCategory: orderTypes })
    //         : [],
    //       consignee
    //         ? post(`${api}/customerMaster/getAllDeliveryAddressByCustomerId/${consignee}`, { rand: Math.random() })
    //         : [],
    //       customer ? get(`${api}/customerMaster/${customer}`) : null,
    //       customer
    //         ? post(`${api}/customerMaster/getAllDeliveryAddressByCustomerId/${customer}`, { rand: Math.random() })
    //         : [],
    //     ]);

    //     // Handle checklist & dealers
    //     setOrderItemCheckList(checklistItems?.length ? checklistItems : []);
    //     setConsigneName([{ value: "", label: "Select" }, ...(dealers || [])]);

    //     // Handle payment terms
    //     setPayTerms([
    //       { value: "", label: "Select" },
    //       ...(paymentTerms || []).map(({ paymentTerms }) => ({
    //         value: paymentTerms,
    //         label: paymentTerms,
    //       })),
    //     ]);

    //     // Handle quality
    //     setQuality([
    //       { value: "", label: "Select" },
    //       ...(qualityByUnit || []),
    //     ]);

    //     // Consignee data
    //     if (consigneeResponse) {
    //       const addr = consigneeResponse.customerAddress;
    //       const gst = consigneeResponse.customerGst;
    //       const name = consigneeResponse.customerName;

    //       updatedValues.address2 = addr;
    //       updatedValues.gstNumber2 = gst;
    //       updatedValues.dealerName = name;

    //       if (bill === "Self") {
    //         if(!isEditMode){
    //             updatedValues.deliveryAddress1 = consgineeId !== consignee ? addr : deliveryAdd1;
    //             updatedValues.deliveryAddress = deliveryAdd1 === "Others" ? deliveryAdds : deliveryAdd1;
    //         }
    //         updatedValues.address1 = addr;
    //         updatedValues.gstNumber1 = gst;
    //         updatedValues.customerName = name;
    //         updatedValues.customer = "";

    //         const formatted = (consigneeDeliveryAddrs || []).map(({ deliveryAddress }) => ({
    //           value: deliveryAddress,
    //           label: deliveryAddress,
    //         }));

    //         setDeliveryAdd([
    //           { value: addr, label: addr },
    //           ...formatted,
    //           { value: "Others", label: "Others" },
    //         ]);

    //         if(!isEditMode){
    //             if (deliveryAdd1 !== defaultValues.deliveryAddress1) {
    //                 updatedValues.deliveryAddress = deliveryAdd1 !== "Others" ? deliveryAdd1 : ""
    //             }
    //         }

    //       } else {
    //         if(!isEditMode){
    //             updatedValues.deliveryAddress = ""; 
    //             updatedValues.deliveryAddress1 = "";
    //             setDeliveryAdd([{ value: "", label: "Select" }]);
    //         }
    //       }

    //       if (selectedCategory !== orderTypes) {
    //         setSelectedCategory(orderTypes);
    //       }

    //       setConsigneeId(consignee);
    //     }

    //     if (customerList?.length) {
    //       setCustomerName([{ value: "", label: "Select" }, ...customerList]);
    //     }

    //     // Customer data
    //     if (customerResponse) {
    //       const addr = customerResponse.customerAddress;
    //       const gst = customerResponse.customerGst;
    //       const name = customerResponse.customerName;

    //       updatedValues.address1 = addr;
    //       updatedValues.gstNumber1 = gst;
    //       updatedValues.customerName = name;

    //       if (bill === "Customer") {
    //          if(!isEditMode){
    //             updatedValues.deliveryAddress1 = customer !== customerId ? addr : deliveryAdd1;
    //             updatedValues.deliveryAddress = deliveryAdd1 === "Others" ? deliveryAdds : deliveryAdd1;
    //          }

    //         const formatted = (customerDeliveryAddrs || []).map(({ deliveryAddress }) => ({
    //           value: deliveryAddress,
    //           label: deliveryAddress,
    //         }));

    //         setDeliveryAdd([
    //           { value: addr, label: addr },
    //           ...formatted,
    //           { value: "Others", label: "Others" },
    //         ]);
    //         if(!isEditMode){
    //             if (deliveryAdd1 !== defaultValues.deliveryAddress1) {
    //              updatedValues.deliveryAddress = deliveryAdd1 !== "Others" ? deliveryAdd1 : ""
    //         }
    //         }
    //       } else {
    //         if(!isEditMode){
    //             updatedValues.address1 = updatedValues.address2;
    //             updatedValues.gstNumber1 = updatedValues.gstNumber2;
    //             updatedValues.customer = "";
    //             updatedValues.deliveryAddress = updatedValues.address2;
    //             updatedValues.deliveryAddress1 = updatedValues.address2;
    //             setcustomerId("");
    //         }
    //       }

    //       if (selectedCategory !== orderTypes) {
    //         setSelectedCategory(orderTypes);
    //       }

    //       setcustomerId(customer);
    //     }

    //     if (purchaseDate) {
    //       setSelectedPODate(purchaseDate);
    //     }

    //     setShowPolicyNo(insurances === "Self");
    //     setShowCustomer(bill === "Customer");
    //     setEnableEdit(bill !== defaultValues?.billTo && consignee !== defaultValues?.dealerDirectCustomer && customer !== defaultValues?.customer)

    //     if (defaultValues.orderType && orderTypes !== defaultValues.orderType) {
    //       Object.assign(updatedValues, {
    //         dealerDirectCustomer: "",
    //         deliveryAddress: "",
    //         deliveryAddress1: "",
    //         customer: "",
    //         address1: "",
    //         address2: "",
    //         gstNumber1: "",
    //         gstNumber2: "",
    //       });
    //       setDeliveryAdd([{ value: "", label: "Select" }, { value: "Others", label: "Others" }]);
    //       setCustomerName([{value: "", label: "Select"}])
    //     }

    //     setDefaultValues((prev) => ({
    //       ...prev,
    //       ...updatedValues,
    //     }));

    //   } catch (error) {
    //     console.error("Error loading customer data:", error);
    //   }
    // };

    const loadCust = async (
        consignee,
        customer,
        purchaseDate,
        product,
        insurances,
        deliveryAdd1,
        bill,
        orderTypes,
        isEditMode
    ) => {
        const updatedValues = {
            productCategoryId: product,
            dealerDirectCustomer: consignee,
            customer,
            deliveryAddress1: deliveryAdd1,
            insurance: insurances,
            orderType: orderTypes,
            billTo: bill,
        };

        setDisableDeliveryAddress(deliveryAdd1 !== "Others")

        try {
            const [
                checklistItems,
                dealers,
                paymentTerms,
                qualityByUnit,
                consigneeResponse,
                customerList,
                consigneeDeliveryAddrs,
                customerResponse,
                customerDeliveryAddrs,
            ] = await Promise.all([
                orderTypes
                    ? post(`${api}/orderCheckList/getCheckListByOrderType/${orderTypes}`, { rand: Math.random() })
                    : [],
                orderTypes
                    ? post(`${api}/customerMaster/getDealersByCustomerCategory/${orderTypes}`, { rand: Math.random() })
                    : [],
                product
                    ? post(`${api}/paymentTermsForCO/getPaymentTermsByProductCategoryId/${product}`, { rand: Math.random() })
                    : [],
                product
                    ? post(`${api}/productMaster/listQualityByProductCategoryId/${product}`)
                    : [],
                consignee ? get(`${api}/customerMaster/${consignee}`) : null,
                consignee
                    ? post(`${api}/customerMaster/listByDearlerAndDirectId`, { dealerId: consignee, customerCategory: orderTypes })
                    : [],
                consignee
                    ? post(`${api}/customerMaster/getAllDeliveryAddressByCustomerId/${consignee}`, { rand: Math.random() })
                    : [],
                customer ? get(`${api}/customerMaster/${customer}`) : null,
                customer
                    ? post(`${api}/customerMaster/getAllDeliveryAddressByCustomerId/${customer}`, { rand: Math.random() })
                    : [],
            ]);

            // Handle checklist & dealers
            setOrderItemCheckList(checklistItems?.length > 0 ? checklistItems : []);
            setConsigneName([{ value: "", label: "Select" }, ...(dealers || [])]);

            // Handle payment terms
            setPayTerms([
                { value: "", label: "Select" },
                ...(paymentTerms || []).map(({ paymentTerms }) => ({
                    value: paymentTerms,
                    label: paymentTerms,
                })),
            ]);

            // Handle quality
            setQuality([
                { value: "", label: "Select" },
                ...(qualityByUnit || []),
            ]);

            // Consignee data
            if (consigneeResponse) {
                const addr = consigneeResponse.customerAddress;
                const gst = consigneeResponse.customerGst;
                const name = consigneeResponse.customerName;

                updatedValues.address2 = addr;
                updatedValues.gstNumber2 = gst;
                updatedValues.dealerName = name;

                if (bill === "Self") {
                    if (consignee !== consgineeId) {
                        updatedValues.deliveryAddress = addr;
                        updatedValues.deliveryAddress1 = addr;
                    } else {
                        updatedValues.deliveryAddress = defaultValues.deliveryAddress;
                        updatedValues.deliveryAddress1 = deliveryAdd1;
                    }
                    updatedValues.address1 = addr;
                    updatedValues.gstNumber1 = gst;
                    updatedValues.customerName = name;

                    const formatted = (consigneeDeliveryAddrs || []).map(({ deliveryAddress }) => ({
                        value: deliveryAddress,
                        label: deliveryAddress,
                    }));

                    setDeliveryAdd([
                        { value: addr, label: addr },
                        ...formatted,
                        { value: "Others", label: "Others" },
                    ]);

                    if (!isEditMode) {
                        if (deliveryAdd1 !== defaultValues.deliveryAddress1) {
                            //  console.log("======running in delivyeradd1")
                            updatedValues.deliveryAddress = deliveryAdd1 !== "Others" ? deliveryAdd1 : ""
                        }
                    }

                } else {
                    if (!isEditMode) {
                        // console.log("======run")
                        updatedValues.deliveryAddress = "";
                        updatedValues.deliveryAddress1 = "";
                        setDeliveryAdd([{ value: "", label: "Select" }]);
                    }
                }

                if (selectedCategory !== orderTypes) {
                    setSelectedCategory(orderTypes);
                }

                setConsigneeId(consignee);
            }

            if (customerList?.length) {
                setCustomerName([{ value: "", label: "Select" }, ...customerList]);
            }

            // Customer data
            if (customerResponse) {
                const addr = customerResponse.customerAddress;
                const gst = customerResponse.customerGst;
                const name = customerResponse.customerName;

                updatedValues.address1 = addr;
                updatedValues.gstNumber1 = gst;
                updatedValues.customerName = name;

                if (bill === "Customer") {
                    if (customerResponse.kycStatus !== "Completed") {
                        AlertHandler("Customer KYC Documents are Mandatory for direct billing to Customer. Since KYC Verification is pending for this Customer. Please Send KYC Documents to SRIPATHI Sales Co-Ordinator & get KYC Verfied for this Customer.", "danger")
                        setDisabledSave(true)
                        return;
                    }
                    else if (customerResponse.kycStatus === "Completed" && (defaultValues?.orderStatusId != 2 && defaultValues?.orderStatusId != 3)) {
                        setDisabledSave(false)
                    }
                    if (customer !== customerId) {
                        updatedValues.deliveryAddress = addr;
                        updatedValues.deliveryAddress1 = addr;
                    } else {
                        updatedValues.deliveryAddress = defaultValues.deliveryAddress;
                        updatedValues.deliveryAddress1 = deliveryAdd1;
                    }
                    const formatted = (customerDeliveryAddrs || []).map(({ deliveryAddress }) => ({
                        value: deliveryAddress,
                        label: deliveryAddress,
                    }));

                    setDeliveryAdd([
                        { value: addr, label: addr },
                        ...formatted,
                        { value: "Others", label: "Others" },
                    ]);
                    if (!isEditMode) {
                        if (deliveryAdd1 !== defaultValues.deliveryAddress1) {
                            updatedValues.deliveryAddress = deliveryAdd1 !== "Others" ? deliveryAdd1 : ""
                        }
                    }
                } else {
                    if (!isEditMode) {
                        updatedValues.address1 = updatedValues.address2;
                        updatedValues.gstNumber1 = updatedValues.gstNumber2;
                        updatedValues.customer = "";
                        updatedValues.deliveryAddress = updatedValues.address2;
                        updatedValues.deliveryAddress1 = updatedValues.address2;
                        setcustomerId("");
                    }
                }

                if (selectedCategory !== orderTypes) {
                    setSelectedCategory(orderTypes);
                }

                setcustomerId(customer);
            }

            setShowPolicyNo(insurances === "Self");
            if (purchaseDate) {
                setSelectedPODate(purchaseDate);
            }

            setShowCustomer(bill === "Customer");
            setEnableEdit(bill !== defaultValues?.billTo && consignee !== defaultValues?.dealerDirectCustomer && customer !== defaultValues?.customer)

            if (defaultValues.orderType && orderTypes !== defaultValues.orderType) {
                Object.assign(updatedValues, {
                    dealerDirectCustomer: "",
                    deliveryAddress: "",
                    deliveryAddress1: "",
                    customer: "",
                    address1: "",
                    address2: "",
                    gstNumber1: "",
                    gstNumber2: "",
                });
                setDeliveryAdd([{ value: "", label: "Select" }, { value: "Others", label: "Others" }]);
                setCustomerName([{ value: "", label: "Select" }])
            }

            if (bill === "Customer" && consignee != consgineeId) {
                updatedValues.deliveryAddress1 = ""
                updatedValues.deliveryAddress = ""
                updatedValues.address1 = ""
                updatedValues.gstNumber1 = ""
                updatedValues.customer = "";
                setDeliveryAdd([{ value: "", label: "Select" }, { value: "Others", label: "Others" }]);
            }

            setDefaultValues((prev) => ({
                ...prev,
                ...updatedValues,
            }));

        } catch (error) {
            console.error("Error loading customer data:", error);
        }
    };

    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
        if (
            watchValues
                .some((value, index) =>
                    value !== prevWatchValues[index] &&
                    value !== "" &&
                    value !== undefined
                )
        ) {
            loadCust(watchValues[0], watchValues[1], watchValues[2], watchValues[3], watchValues[4], watchValues[5], watchValues[6], watchValues[7], enableEdit);
            setPrevWatchValues([...watchValues]);
        }
    }

    function validate1(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;

        if (
            watchValues.some(
                (value, index) =>
                    value !== prevWatchValues1[index] &&
                    value !== "" &&
                    value !== undefined
            )
        ) {
            loadCust1(watchValues[0], watchValues[1], watchValues[2], watchValues[3]);
            setPrevWatchValues1([...watchValues]);
        }
    }

    // const isMobile = useIsMobile();

    const steps =
        // !isMobile ? 
        [
            { title: "Order Details", icon: <FaIcons.FaUser color="#474746" /> },
            { title: `Order Item`, icon: <FaIcons.FaPlus color="#474746" /> },
            // { title: `Review Order ${(defaultValues?.orderStatusId <2 && defaultValues?.reviewedBy) ? <p><strong style={{color:"green"}}>(Modified)</strong></p> : ""}`, icon: <FaIcons.FaEye color="#474746" /> },
            {
                title: (
                    <>
                        Review Order{" "}
                        {(defaultValues?.orderStatusId < 2 && defaultValues?.reviewedBy) && (
                            <strong style={{ color: "#002244" }}>(Modified)</strong>
                        )}
                    </>
                ),
                icon: <FaIcons.FaEye color="#474746" />
            },
            { title: "Documents", icon: <FaIcons.FaUpload color="#474746" /> },
            { title: `Check List For - ${defaultValues?.orderType}`, icon: <FaIcons.FaList color="#474746" /> },
            { title: "Preview Order", icon: <FaIcons.FaRegEye color="#474746" /> },
            {
                title: (
                    <>
                        Approve Order{" "}
                        {(defaultValues?.orderStatusId < 3 && defaultValues?.approvedBy) && (
                            <strong style={{ color: "#002244" }}>(Modified)</strong>
                        )}
                    </>
                ),
                icon: <FaIcons.FaCheckCircle color="#474746" />
            },
            {
                title: (
                    <>
                        Confirm Order{" "}
                        {(defaultValues?.orderStatusId < 4 && defaultValues?.confirmedBy) && (
                            <strong style={{ color: "#002244" }}>(Modified)</strong>
                        )}
                    </>
                ),
                icon: <FaIcons.FaUserCheck color="#474746" />
            },

        ]
    //  : [
    //     { title: "Preview Order", icon: <FaIcons.FaRegEye color="#474746" /> },
    //     { title: "Approve Order", icon: <FaIcons.FaCheckCircle color="#474746" /> },
    //     { title: "Confirm Order", icon: <FaIcons.FaUserCheck color="#474746" /> },
    // ]

    const history = useHistory()
    const [step, setStep] = useState(MoveToPage ? MoveToPage : 1);

    if (selectedDevPath && props?.componentMap[selectedDevPath]) {
        const SelectedComponent = props?.componentMap[selectedDevPath];
        return (
            <SelectedComponent selectedDevPath={selectedDevPath} componentMap={props?.componentMap} setSelectedDevPath={setSelectedDevPath} />
        );
    }

    const roleSave = async (Role) => {
        if (orderItems.length < 1) {
            AlertHandler("Order Items should have at least one item", "danger");
            return;
        }

        // if (userType == "ClientUser") {
        //     Role.dealerDirectCustomer = localStorage.getItem("userId");
        //     Role.address2 = clientUserData?.customerAddress;
        //     Role.gstNumber2 = clientUserData?.customerGst;
        //     if (clientType == "Direct Customer") {
        //         Role.customer = localStorage.getItem("userId");
        //         Role.address1 = clientUserData?.customerAddress;
        //         Role.gstNumber1 = clientUserData?.customerGst;
        //     }
        // }

        if (Role.rowId) {
            // const ordetItemsQty = orderItems.reduce((total, item) => {
            //     return total + (Number(item.quantity) || 0)
            // }, 0)
            // const scheduledQty = scheduleItems.reduce((total, item) => {
            //     return total + (Number(item.quantity) || 0)
            // }, 0);
            // if (ordetItemsQty == scheduledQty) {
            //     Role.orderStatusId = 2;
            // } else {
            //     Role.orderStatusId = 1;
            // }
            const updatedValues = { ...Role, coDetails: orderItems, "rand": Math.random() };
            console.log("payment===>", updatedValues)
            const newRole = await put(api + '/api/orders/update', updatedValues);
            if (response.ok) {
                const updatedData = (newRole.orderStatusId == 1 || newRole.orderStatusId === 0) ? orderData.map(p => p.rowId == newRole.rowId ? newRole : p) : [];
                AlertHandler("Order Updated Successfully", 'success');
                const pathName = newRole.orderStatusId === 0 ? '/sales/customerOrder' : "/sales/reviewOrder"
                setSelectedDevPath(pathName)
                // setTimeout(() => {
                //     history.push({
                //         pathname: pathName,
                //         state: { data1: updatedData }
                //     });
                // }, 2000);
            } else {
                AlertHandler("Failed To Save", "danger");
            }
        } else {
            const updatedValues = { ...Role, coDetails: orderItems, orderStatusId: 0, "rand": Math.random() };
            setData(updatedValues)
            const newRole = await post(api + '/api/orders/create', updatedValues);
            if (response.ok) {
                AlertHandler("Order Saved Successfully", "success");
                // setTimeout(() => {
                //     history.push({
                //         pathname: '/sales/customerOrder',
                //         state: { data1: [...(orderData || []), newRole] }
                //     });
                // }, 2000);
                setSelectedDevPath("/sales/customerOrder")
            } else {
                AlertHandler("Failed To Save", "danger");
            }
        }

    }

    const saveOrder = (values) => {
        if (values.id) {
            setOrderItems(orderItems.map((ord) => (ord.uniqueId === values.uniqueId ? values : ord)));
        } else {
            const newRowId = orderItems.length + 1;
            const newRow = { ...values, id: newRowId };
            setOrderItems([...orderItems, newRow]);
        }
    };

    const validateOrder = (value) => {
        return orderItems.some(p => p.productQuality == value.productQuality && p.gsm == value.gsm && p.sizeA == value.sizeA && p.sizeB == value.sizeB && p.crDate == value.crDate)
    }


    const showFormHandler = (item, action, disable) => () => {
        console.log(action);
        if (action === "Instruction") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '68%',
                    modalLeft: '16%',
                    selectedForm: (
                        <Instruction
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={item}
                        />
                    ),
                    showModal: true,
                })
            );
        }
        else if (action == "item") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '65%',
                    modalLeft: '17%',
                    selectedForm: (
                        // <div style={{ maxHeight: '80vh', overflowY: 'auto', paddingRight: '10px' }}>
                        <OrderItems
                            saveOrder={saveOrder}
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            orderItems={orderItems}
                            selectedPODate={selectedPODate}
                            selectedUnit={selectedUnit}
                            handleEdit={handleEdit}
                            quality={quality}
                            range={range}
                            selectedCategory={selectedCategory}
                            defaultValue={defaultValues}
                        />
                        // </div>
                    ),
                    showModal: true,
                })
            );
        }
        else if (action === "Delete") {
            handleEdit(action, item)
        }
        else if (action == "Edit") {
            setDefaultValueForOrderItem({ ...item })
            // dispatch(
            //     modalActions.showModalHandler({
            //         selectedData: { ...item },
            //         modalWidth: '65%',
            //         modalLeft: '17%',
            //         selectedForm: (
            //             // <div style={{ maxHeight: '80vh', overflowY: 'auto', paddingRight: '10px' }}>
            //             <OrderItems
            //                 saveOrder={saveOrder}
            //                 selectedItem={item}
            //                 onCancel={() => dispatch(modalActions.hideModalHandler())}
            //                 orderItems={orderItems}
            //                 selectedPODate={selectedPODate}
            //                 selectedUnit={selectedUnit}
            //                 handleEdit={handleEdit}
            //                 quality={quality}
            //                 range={range}
            //                 selectedCategory={selectedCategory}
            //                 defaultValue={defaultValues}
            //             />
            //             // </div>
            //         ),
            //         showModal: true,
            //     })
            // );
        }
        else if (action === "Office") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '48%',
                    modalLeft: '26%',
                    selectedForm: (
                        <OfficeUse
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                            handleEdit={handleEdit}
                        />
                    ),
                    showModal: true,
                })
            );
        }
        else if (action == "Qty") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '40%',
                    modalLeft: '30%',
                    selectedForm: (
                        <CreateSchedule
                            selectedItem={item}
                            onCancel={props.onCancel}
                            handleEdit={handleEdit}
                        // setScheduleItems={setScheduleItems}
                        // scheduleItems={scheduleItems}
                        />
                    ),
                    showModal: true,
                })
            );
        }
        else if (action == "specs") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '60%',
                    modalLeft: '22%',
                    selectedForm: (
                        // <div style={{ maxHeight: '85vh', overflowY: 'auto', paddingRight: '10px',minWidth:"350px" }}>
                        <OrderSpecification
                            selectedItem={item}
                            orderType={defaultValues?.orderType}
                            productCategoryId={defaultValues?.productCategoryId}
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            saveDetails={handleEdit}
                            disabledSave={disabledSave ? disabledSave : false}
                            buttonName={disable} />
                        // handleEditForOrder={handleEditForOrder}
                        // /></div>
                    ),
                    showModal: true,
                })
            );
        }
    }

    const handleEdit = (action, rowData) => {

        if (action === "Delete") {
            setOrderItems(orderItems => (
                orderItems.filter(obj => obj.uniqueId != rowData.uniqueId)
            ));
        }
        if (action === "Add") {
            const valid = validateOrder(rowData)
            if (!valid) {
                const maxUniqueID = orderItems.reduce((maxID, item) => Math.max(maxID, item.uniqueId), 0);
                const newOrderItem = {
                    ...rowData,
                    specStatus: "Pending",
                    uniqueId: maxUniqueID + 1
                };
                setOrderItems([...orderItems, newOrderItem]);
                AlertHandler("Item Saved Successfully", "success")
            } else {
                AlertHandler("Duplicate Not Allowed", "danger")
            }
            dispatch(modalActions.hideModalHandler())
        }

        if (action === "Edit") {
            setOrderItems(orderItems.map((ord) => (ord.uniqueId == rowData.uniqueId ? rowData : ord)));
            AlertHandler("Item Updated Successfully", "success");
            setDefaultValueForOrderItem(null)
            dispatch(modalActions.hideModalHandler())
        }
    }

    const handleFinalSubmit = () => {

         if (orderItems?.some(p => p.specStatus === "Pending")) {
            AlertHandler("All Order Item Specification, must be Verified (Should be in Green Color)", "danger")
            return;
        }
        onSubmit(defaultValues);
    };

    const handleFinalSubmit1 = () => {
        onSubmit1(defaultValues1);
    };

    // const handleFinalSubmit2 = () => {
    //      onSubmit1(defaultValues1);
    // };

    const handleFinalSubmit3 = async () => {
        const getHtml = generateEmailHTML(defaultValues, orderItems)
        const obj = await post(api + `/api/orders/sendEmail`, { html: getHtml, to: defaultValues?.dealers?.emailId });
        if (response.ok) {
            AlertHandler("Your order has been Successfully Sent to Your Email", "success")
        } else {
            AlertHandler("Failed to Send", "danger")
        }
    }

    // const handleEditForOrder = (action, newVal, rowdata) => {

    // }

    const handleEditForReview = (action, newVal, rowdata) => {
        const calculateAmounts = (item) => {
            const stdPrice = parseFloat(item.stdPrice) || 0;
            const freightRebate = parseFloat(item.freightRebate) || 0;
            const reelRebate = parseFloat(item.reelRebate) || 0;
            const dealerDiscount = parseFloat(item.dealerDiscount) || 0;
            const addDiscount = parseFloat(item.addDiscount) || 0;

            const grossAmount = (stdPrice - (freightRebate + reelRebate + dealerDiscount + addDiscount)) * ((parseFloat(rowdata.quantity)) || 0);
            const gstAmount = grossAmount * ((rowdata?.product?.gstPercentage) / 100);
            const netAmount = grossAmount + gstAmount;

            return {
                ...item,
                orderPrice: grossAmount.toFixed(2),
                netAmt: netAmount.toFixed(2),
            };
        };

        setOrderItems(prev =>
            prev.map(p => {
                if (p.uniqueId === rowdata?.uniqueId) {
                    const updated = { ...p, [action]: newVal };
                    return calculateAmounts(updated);
                }
                return p;
            })
        );
    };

    const storeValueInState = async (values) => {
        if (values.rowId) {
            const updatedValues = { ...values, coDetails: orderItems, "rand": Math.random() };
            const newRole = await put(api + '/api/orders/update', updatedValues);
            if (newRole)
                AlertHandler("Order Details Updated Successfully", "success");
            else
                AlertHandler("Order Details Updated UnSuccessfully", "danger");
        }
        setDefaultValues({ ...defaultValues, ...values, policyNo: values.insurance === "Self" ? values.policyNo : "" })
        setEnableOrderItems(true)
        setStep(2)
    }


    function onSubmit(values) {
        const updatedValues = { ...values, company: "Sripathi Paper & Boards Pvt Ltd" };
        if (!showCustomer) {
            updatedValues.customer = values.dealerDirectCustomer;
            updatedValues.address1 = values.address2;
            updatedValues.gstNumber1 = values.gstNumber2;
            updatedValues.customerName = values.dealerName;
            updatedValues.orderType = values.orderType;
        }
        // if((defaultValues?.deliveryAddress1 && defaultValues?.deliveryAddress1 !== "Others - Save In Customer Master" && defaultValues?.deliveryAddress1 !== "Others - Don't Save In Customer Master")){
        //     updatedValues.deliveryAddress = defaultValues?.deliveryAddress1
        // }
        roleSave(updatedValues);
    }

    async function onSubmit1(values) {
        // if (orderItems?.some(p => p.specStatus === "Pending")) {
        //     AlertHandler("All Order Item Specification, must be Verified (Should be in Green Color)", "danger")
        //     return;
        // }
        const obj = await post(api + `/schedule/update`, { ...values, reviewOrders: orderItems, "rand": Math.random() })
        if (response.ok) {
            const { coDetails } = obj;
            setDefaultValues1({ ...obj })
            setDefaultValues({ ...obj })
            setOrderItems(coDetails);
            setDisabledSave((obj?.orderStatusId === 2 || obj?.orderStatusId === 3));
            AlertHandler("Order Reviewed", "success")
            // setTimeout(() => {
            //     history.push({
            //         pathname: '/sales/orderApproval',
            //         state: { data1: [obj] }
            //     });
            // }, 1000);
            // setSelectedDevPath("/sales/orderApproval")
        } else {
            AlertHandler("Failed To Save", "danger")
        }
    }

    const handleNext = () => step < steps.length && setStep(step + 1);
    const handleBack = () => step > 1 && setStep(step - 1);

    // const onCheckBoxEvent = (item, target) => {
    //     if (target) {
    //         setExcelItems((prevState) => [...prevState, item]);
    //     } else {
    //         setExcelItems(prevState => prevState.filter(obj => obj.id != item.id))
    //     }
    // };

    // function getTemplate() {
    //     return <CreateForm
    //         template={template3}
    //         rowwise={rowWiseFields}
    //         rowColors={rowColors}
    //         watchFields={["dealerDirectCustomer", "customer", "purchaseDate", "productCategoryId", "insurance", "poNumber", "deliveryAddress", "transportBy", "policyNo", "billTo", "orderType", "remarks", "deliveryTerms", "paymentTerms", "paymentNote"]}
    //         validate={validate}
    //         onSubmit={onSubmit}
    //         onCancel={props.onCancel}
    //         defaultValues={defaultValues}
    //         buttonName=""
    //     />
    // }


    const renderContent = () => {
        // if (!isMobile) {
        switch (step) {
            case 1:
                return <><CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    rowColors={rowColors}
                    watchFields={["dealerDirectCustomer", "customer", "purchaseDate", "productCategoryId", "insurance", "deliveryAddress1", "billTo", "orderType"]}
                    validate={validate}
                    onSubmit={storeValueInState}
                    onCancel={props.onCancel}
                    defaultValues={defaultValues}
                    btButtons={<table
                        style={{
                            width: '100%',
                            borderSpacing: '0',
                            fontFamily: 'Segoe UI, sans-serif',
                            fontSize: '14px',
                            color: '#333',
                            border: '2px solid #dee2e6',
                            borderRadius: '8px',
                            overflow: 'hidden',
                        }}
                    >
                        <tbody>
                            {[
                                { label: "Dealer Address", value: defaultValues?.address2 },
                                { label: "Dealer GST No", value: defaultValues?.gstNumber2 },
                                { label: "Customer Address", value: defaultValues?.address1 },
                                { label: "Customer GST No", value: defaultValues?.gstNumber1 }
                            ].map((item, index) => (
                                <tr
                                    key={index}
                                    style={{
                                        backgroundColor: index % 2 === 0 ? '#f9f9f9' : '#f1f3f5',
                                        borderBottom: '1px solid #dee2e6'
                                    }}
                                >
                                    <td
                                        style={{
                                            padding: '10px 16px',
                                            fontWeight: '600',
                                            borderRight: '1px solid #dee2e6',
                                            width: '35%',
                                        }}
                                    >
                                        {item.label}
                                    </td>
                                    <td style={{ padding: '10px 16px' }}>
                                        {item.value || <em>Not Provided</em>}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>}
                    buttonName={disabledSave ? "" : "Save"}
                />
                </>;
            case 2:
                return <div >
                    {/* {showFormHandler({},"item")()} */}
                    {!disabledSave && <OrderItems
                        saveOrder={saveOrder}
                        onCancel={() => dispatch(modalActions.hideModalHandler())}
                        orderItems={orderItems}
                        selectedPODate={selectedPODate}
                        selectedUnit={selectedUnit}
                        handleEdit={handleEdit}
                        quality={quality}
                        range={range}
                        selectedCategory={selectedCategory}
                        defaultValue={defaultValues}
                        selectedItem={defaultValueForOrderItem}
                        changedNo={Math.random()}
                    />}
                    <NewTable data={orderItems} cols={OrderGridTable(showFormHandler, disabledSave)} rows={5} ></NewTable>
                    <div style={{ display: 'flex', justifyContent: "space-between" }}>
                        <div>
                            <Button onClick={showFormHandler({}, "Instruction")} style={{ margin: "15px" }}>Instruction</Button>
                        </div>
                        <div>
                            {!disabledSave && (<><Button style={{ margin: "15px" }} onClick={handleFinalSubmit} >Save</Button>
                                <Button variant="danger" style={{ margin: "15px" }}>Cancel</Button></>)}
                        </div>
                    </div>
                </div >
            case 3:
                return <>
                    {!disabledSave ? (<div>
                        <CreateForm
                            template={template1}
                            rowwise={rowWiseFields1}
                            watchFields={["remarks", "paymentTerms", "paymentNote", "deliveryTerms"]}
                            rowColors={rowColors}
                            validate={validate1}
                            onSubmit={onSubmit1}
                            onCancel={props.onCancel}
                            defaultValues={defaultValues1}
                            btButtons={
                                <div
                                    style={
                                        ((reset ? reset?.orderStatusId > 1 : false) && !disabledSave)
                                            ?
                                            {} :
                                            {}
                                    }
                                >

                                    <NewTable data={orderItems} cols={ReviewOrderTable(showFormHandler, handleEditForReview, discountError, setDiscountError)} rows={5} ></NewTable>
                                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                                        <div style={{ margin: "20px 0 0 15px" }}><strong style={{ color: "red" }}>Notes : </strong>All prices mentioned for per MT basis.</div>
                                        {defaultValues?.orderStatusId === 1 && defaultValues?.reviewedBy ? (
                                            <div style={{ margin: "15px 0 0 15px", fontWeight: "bold" }}>
                                                <span >Previously Reviewed By : {defaultValues?.reviewedBy} || Previously Reviewed Date : {defaultValues?.reviewedDate}</span>
                                            </div>
                                        ) : (
                                            <div style={{ margin: "15px 0 0 15px", fontWeight: "bold" }}>
                                                <span>Reviewed By : {defaultValues?.reviewedBy} || Reviewed Date : {defaultValues?.reviewedDate}</span>
                                            </div>
                                        )}</div>
                                </div>
                            }
                            buttonName={((reset ? reset?.orderStatusId >= 1 : false) && !disabledSave) ? ("Save"

                                // <div style={{ display: "flex", justifyContent: "flex-end" }}>
                                //     <Button style={{ margin: "15px" }} onClick={handleFinalSubmit1}>Save</Button>
                                //     <Button variant="danger" style={{ margin: "15px" }}>Cancel</Button>
                                // </div>
                            ) : ("")}
                        />

                    </div>) : (
                        <div
                            style={
                                ((reset ? reset?.orderStatusId > 1 : false) && !disabledSave)
                                    ?
                                    {} :
                                    {}
                            }
                        >

                            <NewTable data={orderItems} cols={ReviewOrderTable(showFormHandler, handleEditForReview, discountError, setDiscountError)} rows={5} ></NewTable>
                            <div style={{ display: "flex", justifyContent: "space-between" }}>
                                <div style={{ margin: "20px" }}><strong style={{ color: "red" }}>Notes : </strong>All prices mentioned for per MT basis.</div>
                                {defaultValues?.orderStatusId === 1 && defaultValues?.reviewedBy ? (
                                    <div style={{ margin: "15px", fontWeight: "bold" }}>
                                        <span >Previously Reviewed By : {defaultValues?.reviewedBy} || Previously Reviewed Date : {defaultValues?.reviewedDate}</span>
                                    </div>
                                ) : (
                                    <div style={{ margin: "15px", fontWeight: "bold" }}>
                                        <span>Reviewed By : {defaultValues?.reviewedBy} || Reviewed Date : {defaultValues?.reviewedDate}</span>
                                    </div>
                                )}</div>
                        </div>
                    )}

                </>
            case 4:
                return <FileUpload disabled={disabledSave} entryId={defaultValues.rowId} entryType={"BookOrder"} />;
            case 5:
                return <>
                    {/* <NewTable data={orderItemCheckList} cols={OrderCheckList()}
                    striped
                    rows={5}
                    hideSNo={true}
                ></NewTable>  */}
                    <table
                        style={{
                            width: '100%',
                            borderSpacing: '0',
                            fontFamily: 'Segoe UI, sans-serif',
                            fontSize: '14px',
                            color: '#333',
                            border: '2px solid #dee2e6',
                            borderRadius: '8px',
                            overflow: 'hidden',
                        }}
                    >
                        <tbody>
                            {orderItemCheckList.map((item, index) => (
                                <tr
                                    key={index}
                                    style={{
                                        backgroundColor: index % 2 === 0 ? '#f9f9f9' : '#f1f3f5',
                                        borderBottom: '1px solid #dee2e6'
                                    }}
                                >
                                    <td
                                        style={{
                                            padding: '10px 16px',
                                            fontWeight: '600',
                                            borderRight: '1px solid #dee2e6',
                                            width: '35%',
                                        }}
                                    >
                                        {item.checkList}
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </>
            case 6:
                const previewData = [
                    { label: "Order Type", value: defaultValues?.orderType },
                    { label: "Product Category", value: defaultValues?.productGroupMaster?.groupName },
                    { label: "PO Number", value: defaultValues?.poNumber },
                    { label: "PO Date", value: defaultValues?.purchaseDate },
                    { label: "Dealer Name", value: defaultValues?.dealers?.customerName },
                    { label: "Customer Name", value: defaultValues?.customers?.customerName },
                    { label: "Bill To", value: defaultValues?.billTo },
                    { label: "Transport By", value: defaultValues?.transportBy },
                    { label: "Insurance", value: defaultValues?.insurance },
                    { label: "Policy No", value: defaultValues?.policyNo },
                    { label: "Remarks", value: defaultValues1?.remarks },
                    { label: "Delivery Terms", value: defaultValues1?.deliveryTerms },
                    { label: "Payment Terms", value: defaultValues1?.paymentTerms },
                    { label: "Payment Notes", value: defaultValues1?.paymentNote },
                    { label: "Dealer Address", value: defaultValues?.address2 },
                    { label: "Dealer GST No.", value: defaultValues?.gstNumber2 },
                    { label: "Customer Address", value: defaultValues?.address1 },
                    { label: "Customer GST No.", value: defaultValues?.gstNumber1 },
                ];
                const filteredPreivewData = previewData.filter(item => item.value);
                const isEven = filteredPreivewData.length % 2 === 0;
                const lastRow = { label: "Delivery Address", value: defaultValues?.deliveryAddress };
                return <>
                    <div className={styles.tableWrapper}>
                        {filteredPreivewData
                            .map((item, index) => (
                                <React.Fragment key={index}>
                                    <div className={`${styles.tableCell} ${styles.labelCell}`}>{item.label}</div>
                                    <div className={`${styles.tableCell} ${styles.valueCell}`}>
                                        {item.value || <em>Not Provided</em>}
                                    </div>
                                </React.Fragment>
                            ))}
                        {lastRow.value && isEven && (<>
                            <div className={styles.fullWidthLabel}>{lastRow.label}</div>
                            <div className={styles.fullWidthValue}>
                                {lastRow.value || <em>Not Provided</em>}
                            </div></>)}
                        {lastRow.value && !isEven && (<>
                            <div className={`${styles.tableCell} ${styles.labelCell}`}>{lastRow.label}</div>
                            <div className={`${styles.tableCell} ${styles.valueCell}`}>
                                {lastRow.value || <em>Not Provided</em>}
                            </div></>)}
                    </div>
                    <PreviewOrder orderItems={orderItems} />
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", margin: "15px", paddingBottom: "10px" }}>
                        {/* Left Side - Notes (always visible) */}
                        <div style={{ flex: 1, marginRight: "20px" }}>
                            <strong style={{ color: "red" }}>
                                Notes :
                            </strong> All other discounts will be as per our Negotiated Terms and
                            All prices mentioned for per MT basis.

                        </div>

                        {/* Right Side - Approver & Reviewer (only if status = 4) */}
                        {defaultValues?.orderStatusId === 3 ? (
                            <div style={{ display: "flex", justifyContent: "flex-end" }}>
                                <span style={{ margin: "15px 15px 0 15px", fontWeight: "bold" }}>Approved By : {defaultValues?.approvedBy} || Approved Date : {defaultValues?.approvedDate}</span>
                            </div>
                        ) : defaultValues?.orderStatusId === 4 ? (
                            <div style={{ flex: 1, textAlign: "right" }}>
                                <span style={{ fontWeight: "bold", display: "block", marginBottom: "8px" }}>
                                    Approved By : {defaultValues?.approvedBy} || Approved Date : {defaultValues?.approvedDate}
                                </span>
                                <span style={{ fontWeight: "bold", display: "block" }}>
                                    Confirmed By : {defaultValues?.confirmedBy} || Confirmed Date : {defaultValues?.confirmedDate}
                                </span>
                            </div>
                        ) : (<></>)}

                    </div>

                    {/* {(!disabledSave) ? ( */}
                    {/* <div style={{ display: "flex", justifyContent: "flex-end" }}>
                        <Button variant="primary" onClick={handleFinalSubmit3} style={{ margin: "15px 15px 15px 15px" }}>Send To Mail</Button>
                    </div> */}
                    {/* )  : (<></>)} */}
                </>;
            case 7:
                return <ApprovalPage selectedItem={defaultValues} setSelectedDevPath={setSelectedDevPath} />;
            case 8:
                return <ConfirmedOrder selectedItem={defaultValues} setSelectedDevPath={setSelectedDevPath} orderItems={orderItems} generateEmailHTML={generateEmailHTML} />;
            default:
                return null;
        }
        // } else {
        //     switch (step) {
        //         case 1:
        //            const previewData = [
        //                 { label: "Order Type", value: defaultValues?.orderType },
        //                 { label: "Product Category", value: defaultValues?.productGroupMaster?.groupName},
        //                 { label: "PO Number", value: defaultValues?.poNumber },
        //                 { label: "PO Date", value: defaultValues?.purchaseDate },
        //                 { label: "Dealer Name", value: defaultValues?.dealers?.customerName },
        //                 { label: "Customer Name", value: defaultValues?.customers?.customerName },
        //                 { label: "Bill To", value: defaultValues?.billTo },
        //                 { label: "Transport By", value: defaultValues?.transportBy },
        //                 { label: "Insurance", value: defaultValues?.insurance },
        //                 { label: "Policy No", value: defaultValues?.policyNo },
        //                 { label: "Remarks", value: defaultValues1?.remarks },
        //                 { label: "Delivery Terms", value: defaultValues1?.deliveryTerms },
        //                 { label: "Payment Terms", value: defaultValues1?.paymentTerms },
        //                 { label: "Payment Notes", value: defaultValues1?.paymentNote },
        //                 { label: "Dealer Address", value: defaultValues?.address2 },
        //                 { label: "Dealer GST No.", value: defaultValues?.gstNumber2 },
        //                 { label: "Customer Address", value: defaultValues?.address1 },
        //                 { label: "Customer GST No.", value: defaultValues?.gstNumber1 },
        //             ];
        //             const filteredPreivewData= previewData.filter(item => item.value);
        //             const isEven = filteredPreivewData.length % 2 === 0;
        //             const lastRow = { label: "Delivery Address", value: defaultValues?.deliveryAddress };
        //             return <>
        //                 <div className={styles.tableWrapper}>
        //                     {filteredPreivewData
        //                     .map((item, index) => (
        //                         <React.Fragment key={index}>
        //                             <div className={`${styles.tableCell} ${styles.labelCell}`}>{item.label}</div>
        //                             <div className={`${styles.tableCell} ${styles.valueCell}`}>
        //                                 {item.value || <em>Not Provided</em>}
        //                             </div>
        //                         </React.Fragment>
        //                     ))}
        //                     {lastRow.value && isEven &&(<>
        //                         <div className={styles.fullWidthLabel}>{lastRow.label}</div>
        //                            <div className={styles.fullWidthValue}>
        //                             {lastRow.value || <em>Not Provided</em>}
        //                        </div></>)}
        //                     {lastRow.value && !isEven &&(<>
        //                         <div className={`${styles.tableCell} ${styles.labelCell}`}>{lastRow.label}</div>
        //                            <div  className={`${styles.tableCell} ${styles.valueCell}`}>
        //                             {lastRow.value || <em>Not Provided</em>}
        //                        </div></>)}
        //                 </div>
        //                 <PreviewOrder orderItems={orderItems} />
        //                 {defaultValues?.orderStatusId === 3 ? (
        //                     <div style={{ display: "flex", justifyContent: "flex-end" }}>
        //                         <span style={{ margin: "15px 15px 0 15px", fontWeight: "bold" }}>Approved By : {defaultValues?.approvedBy} || Approved Date : {defaultValues?.approvedDate}</span>
        //                     </div>
        //                 ) : defaultValues?.orderStatusId === 4 ? (<div style={{ display: "flex", alignItems: "flex-end", flexDirection: "column" }}>
        //                     <span style={{ margin: "15px", fontWeight: "bold" }}>Approved By : {defaultValues?.approvedBy} || Approved Date : {defaultValues?.approvedDate}</span><br />
        //                     <span style={{ margin: "0 15px 0 15px", fontWeight: "bold" }}>Confirmed By : {defaultValues?.confirmedBy} || Confirmed Date : {defaultValues?.confirmedDate}</span>
        //                 </div>) : (<></>)}
        //                 {/* {(!disabledSave) ? ( */}
        //                 <div style={{ display: "flex", justifyContent: "flex-end" }}>
        //                     <Button variant="primary" onClick={handleFinalSubmit3} style={{ margin: "15px 15px 15px 15px" }}>Send To Mail</Button>
        //                 </div>
        //                 {/* )  : (<></>)} */}
        //             </>;
        //         case 2:
        //             return <ApprovalPage selectedItem={reset} setSelectedDevPath={setSelectedDevPath} />;
        //         case 3:
        //             return <ConfirmedOrder selectedItem={reset} setSelectedDevPath={setSelectedDevPath} />;
        //         default:
        //             return null;
        //     }
        // }
    };

    const totalSteps = steps.length;
    const completedPercent = ((step - 1) / (totalSteps - 1)) * 100;

    const handleAddClick = () => {
        alert("Add icon clicked! Open popup here.");
    };

    const orderStatusId = defaultValues?.orderStatusId;

    const disabledSteps = [];
    if (!enableOrderItems) {
        disabledSteps.push(2, 3, 4, 5, 6, 7, 8);
    } else if ((!orderStatusId || orderStatusId === 0)) {
        disabledSteps.push(3, 4, 5, 6, 7, 8);
    } else if (orderStatusId === 1) {
        disabledSteps.push(6, 7, 8)
    } else if (orderStatusId === 2) {
        disabledSteps.push(8);
    }

    const isNextDisabled = disabledSteps.includes(step + 1);


    return (
        <div className={classes.wizardContainer}>
            {/* Stepper */}
            {/* Global Add Icon (top-right corner of the page) */}
            {/* <FaIcons.FaArrowLeft color="#000"
                className={classes.addIconTopRight}
                onClick={() => history.push("/released")} /> */}
            <div className={classes.stepper}>
                <div className={classes.stepLineTrack}></div>
                <div
                    className={classes.stepLineOverlay}
                    style={{ width: `${completedPercent}%` }}
                ></div>

                {steps.map((s, index) => {
                    const current = index + 1;
                    const isActive = step === current;
                    const isDisabled = disabledSteps.includes(current);

                    return (
                        <div
                            className={`${classes.stepItem} ${isDisabled ? classes.disabledStep : ""}`}
                            key={current}
                            onClick={!isDisabled ? () => setStep(current) : undefined}
                            style={{
                                cursor: isDisabled ? "not-allowed" : "pointer",
                                pointerEvents: isDisabled ? "none" : "auto",
                                color: isDisabled && "grey"
                            }}
                        >
                            <div
                                className={`${classes.stepIcon} ${isActive ? classes.activeIcon : ""} ${isDisabled ? classes.disabledIcon : ""
                                    }`}
                            >
                                {s.icon}
                            </div>
                            <div
                                className={`${classes.stepLabel} ${isActive ? classes.activeLabel : ""} ${isDisabled ? classes.disabledLabel : ""
                                    }`}
                            >
                                {s.title}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Wizard Card */}
            <div className={classes.wizardCard} style={(step === 3 || step === 2 || step === 1 || step === 6) ? { maxWidth: "1150px" } : {}}>
                <div className={classes.greenHeader} style={(step === 3 || step === 2 || step === 1 || step === 6) ? { maxWidth: "1150px" } : {}}>
                    {steps[step - 1].title === "Order Item" ? `Order Item - ${defaultValues?.dealerName} / ${defaultValues?.customerName}` : steps[step - 1].title}

                    {/* {(step === 2 && !disabledSave) && (
                        <FaIcons.FaPlusCircle
                            className={classes.addIconInside}
                            onClick={showFormHandler({}, "item")}
                        />
                    )} */}
                </div>

                <div className={classes.stepContent} style={(step === 3 || step === 2 || step === 1 || step === 6) ? { maxWidth: "1150px", backgroundColor: "white" } : {}}>
                    {renderContent()}
                </div>
            </div>

            {/* Buttons */}
            <div className={classes.stepButtons}>
                <button onClick={handleBack} disabled={step === 1}>
                    Back
                </button>
                <button onClick={handleNext} disabled={step === totalSteps || isNextDisabled}>
                    Next
                </button>
            </div>
        </div>
    );
};

export default BookOrderWizard;

// function useIsMobile(breakpoint = 600) {
//     const [isMobile, setIsMobile] = useState(window.innerWidth <= breakpoint);

//     useEffect(() => {
//         const handleResize = () => setIsMobile(window.innerWidth <= breakpoint);
//         window.addEventListener('resize', handleResize);
//         return () => window.removeEventListener('resize', handleResize);
//     }, [breakpoint]);

//     return isMobile;
// }