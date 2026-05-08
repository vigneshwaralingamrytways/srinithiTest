import React, { useState, useEffect, useCallback } from 'react';
import {
    SearchCard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm, ApprovalForm, UploadForm,
    useHistory,
    NewTable
} from '../../../Components/CommonImports/CommonImports'
import CoHdrTable from '../CoHdr/Table/CoHdrTable';
import Status from '../NewOrder/popup/Status';
import Comments from "../AddOrder/Comments/Comments";
import { useLocation } from 'react-router-dom/cjs/react-router-dom.min';
import StatusForCancel from '../CoHdr/StatusForCancel';
import { filterActions } from '../../../store/filter-slice';
import OrderItemSearchForNewOrder from './Popup/OrderItemSearchForNewOrder'

function STPSearch(props) {

    const { get, post, response, loading, error, put } = useFetch({ data: [] });
    const history = useHistory();
    const location = useLocation();
    const { data1 } = location.state || {};
    const [data, setData] = useState(data1 ? data1 : []);
    const machineNames = localStorage.getItem('machineName');
    const machineNamesArray = machineNames ? machineNames.split(',').map(machine => ({
        value: machine,
        label: machine,
    })) : [];
    const [unit, setUnit] = useState([{ value: '', label: 'Select' }, ...machineNamesArray]);
    const [customerName, setCustomerName] = useState([{ value: "", label: "Select" }]);
    const [consigneName, setConsigneName] = useState([{ value: "", label: "Select" }]);
    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedDevPath, setSelectedDevPath] = useState(null)
    const [componentProps, setComponentProps] = useState({})
    const searchFields = [
        { label: "From Date", name: "fromDate", type: "date", required: true, },
        { label: "To Date", name: "toDate", type: "date" },
        {
            label: "Dealer/Direct Cust",
            name: "dealerDirectCustomer",
            type: "select",
            // required:true,
            options: consigneName,
            onchange: (e) => {
                const dealerId = e.target.value;
                handleDealerChange(dealerId)
            }
        },
        {
            label: "Customer Name",
            name: "customer",
            type: "select",
            // required:true,
            options: customerName
        },
        {
            label: "Status",
            name: "orderStatusId",
            type: "select",
            options: [
                { value: "", label: "Select" },
                { value: 5, label: "Cancelled" },
                { value: 6, label: "Ready For Production" },
                { value: 7, label: "Send To Production" }
            ]
        },
        {
            name: "activityId",
            type: "hidden",
        }
    ];

    const handleDealerChange = async (dealerId) => {
        const customerList = await post(api + `/customerMaster/listByDearlerAndDirectId`, { "dealerId": dealerId });
        if (response.ok && customerList.length > 0) {
            setCustomerName([{ value: "", label: "Select" }, ...customerList])
        } else {
            setCustomerName([{ value: "", label: "Select" }])
        }
    }

    const activityId = useSelector((state) => state.sideBar.activityId);
    const filtersData = useSelector((state) => state.filter.filters)?.find(p => p.activityId === activityId);

    const [filters, setFilters] = useState(filtersData ? {
        fromDate: filtersData?.fromDate || "",
        toDate: filtersData?.toDate || '',
        dealerDirectCustomer: filtersData?.dealerDirectCustomer || '',
        customer: filtersData?.customer || '',
        orderStatusId: filtersData?.orderStatusId || '',
        activityId: filtersData?.activityId || ''
    } : {
        fromDate: '',
        toDate: '',
        dealerDirectCustomer: '',
        customer: '',
        orderStatusId: "",
        activityId: activityId || ''
    });
     const [showSoNo, setShowSoNo] = useState(filtersData?.orderStatusId >= 6)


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

    const loadInitialData = useCallback(async () => {

        const orderApi = (filtersData?.orderStatusId && filtersData?.orderStatusId >= 6) ? "/soHdr/getAllSoHeaders" : "/api/orders/getAllOrderForCustomer"
        const obj = await post(api + orderApi, { "rand": Math.random() });
         if (obj.length > 0) {
            if (filtersData && filtersData?.activityId === activityId) {

                if (filtersData?.dealerDirectCustomer && filtersData?.dealerDirectCustomer > 0) {
                    const customerList = await post(api + `/customerMaster/listByDearlerAndDirectId`, { "dealerId": filtersData?.dealerDirectCustomer });
                    if (response.ok && customerList.length > 0) {
                        setCustomerName([{ value: "", label: "Select" }, ...customerList])
                    } else {
                        setCustomerName([{ value: "", label: "Select" }])
                    }
                }

                const filtered = obj.filter((item) => {

                    const purchaseDate = new Date(item.purchaseDate);
                    const from = filtersData.fromDate ? new Date(filtersData.fromDate) : null;
                    const to = filtersData.toDate ? new Date(filtersData.toDate) : null;

                    if (from && purchaseDate < from) return false;
                    if (to && purchaseDate > to) return false;

                    return Object.entries(filtersData).every(([key, value]) => {
                        if (["activityId", "fromDate", "toDate"].includes(key)) return true;
                        if (value === "" || value === null || value === undefined) return true;
                        return item[key] == value;
                    });
                });
                setData(filtered);
            }
            else {
                const updatedData = obj.filter(p => (p.orderStatusId === 4))
                setData(updatedData)
            }
        } 
        const initialConsignee = await get(api + "/customerMaster/loadDealerAndDirectOptions");
        if (response.ok && initialConsignee.length > 0) {
            setConsigneName([...consigneName, ...initialConsignee])
        }
    }, [data]);

    useEffect(() => {
        loadInitialData();
    }, []);

     const updateFunction = async (updatedValues) => {
        const statusapi = '/api/orders/cancelOrder'
        const newOrder = await post(api + statusapi, { ...updatedValues, "rand": Math.random() });
        if (response.ok) {
            setData(data.filter((dat) => dat.rowId != updatedValues.rowId));
            dispatch(modalActions.hideModalHandler())
            AlertHandler("Order Successfully Cancelled", "success")
        } else {
            dispatch(modalActions.hideModalHandler())
            AlertHandler("Order Failed To Cancel", "danger")
        }
    }

    const readyForProduction = async (updatedValues) => {
        const statusapi = '/api/orders/readyForProduction'
        const newOrder = await post(api + statusapi, { ...updatedValues, "rand": Math.random() });
        if (response.ok) {
            setData(data.filter((dat) => dat.rowId != updatedValues.rowId));
            dispatch(modalActions.hideModalHandler())
            AlertHandler("Order Updated Successfully", "success")
        } else {
            dispatch(modalActions.hideModalHandler())
            AlertHandler("Order Failed Update", "danger")
        }
    }

     const sendToProduction = async (updatedValues) => {
        const statusapi = '/api/orders/sendToProduction'
        const newOrder = await post(api + statusapi, { ...updatedValues, "rand": Math.random() });
        if (response.ok) {
            setData(data.filter((dat) => dat.rowId != updatedValues.rowId));
            dispatch(modalActions.hideModalHandler())
            AlertHandler("Order Updated Successfully", "success")
        } else {
            dispatch(modalActions.hideModalHandler())
            AlertHandler("Order Failed Update", "danger")
        }
    }

    const updateStatus = (updatedValues,action) => {
        if(action === "status")
            readyForProduction(updatedValues)
        else if(action === "cancel")
            updateFunction(updatedValues)
        else if(action === "prod")
            sendToProduction(updatedValues)
    }

    if (selectedDevPath && props?.componentMap[selectedDevPath]) {
        const SelectedComponent = props?.componentMap[selectedDevPath];
        return (
            <SelectedComponent selectedDevPath={selectedDevPath} componentMap={props?.componentMap} setSelectedDevPath={setSelectedDevPath} {...componentProps} />
        );
    }

    const showFormHandler = (item, action) => async () => {
        if (action === "status") {
            const { coDetails, ...rest } = item;
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                   modalWidth: '45%',
                    modalLeft: '28%',
                    selectedForm: (
                        <Status
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                            orderSave={updateStatus}
                            orderItems={coDetails}
                            // defvalues={rest}
                             defvalues={{...rest,orderStatusId : rest.orderStatusId == 6 ? 7 :6  }}
                            />
                    ),
                    showModal: true,
                })
            );
        }
        else if (action === "Comments") {
            dispatch(
                modalActions.showModalHandler({
                    modalWidth: '35%',
                    modalLeft: '33%',
                    selectedForm: (
                        <Comments
                            selectedItem={{ ...item }}
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                        />
                    ),
                    showModal: true,
                })
            );
        }
        else if (action === "View") {
            const { coDetails, ...rest } = item;
            setSelectedDevPath("/sales/neworder")
            setComponentProps({
                selectedItem: item,
                orderItems1: coDetails,
                reset: rest,
                orderData: data,
                disabledSave: true,
                MoveToPage: 1
            })
        }
        else if (action === "Edit") {
            const { coDetails, ...rest } = item;
            setSelectedDevPath("/sales/neworder")
            setComponentProps({
                selectedItem: item,
                orderItems1: coDetails,
                reset: rest,
                orderData: data,
                MoveToPage: 1
            })
        }
        else if (action === "cancel") {
            const { coDetails, ...rest } = item;
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '45%',
                    modalLeft: '28%',
                    selectedForm: (
                        <StatusForCancel
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                            orderSave={updateFunction}
                            orderItems={coDetails}
                            defvalues={rest}
                        />
                    ),
                    showModal: true,
                })
            );
        }
        else if (action === "orderItem") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '88%',
                    modalLeft: '8%',
                    selectedForm: (
                        <OrderItemSearchForNewOrder
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                        />
                    ),
                    showModal: true,
                })
            );
        }
    };

    const handleFilterClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleFilterChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const handleApplyFilter = async () => {
         setShowSoNo(filters?.orderStatusId >= 6);
        const orderapi = (filters?.orderStatusId && filters?.orderStatusId >= 6) ? "/soHdr/searchSoHeaders" :  "/api/orders/searchOrderDetailsForCustomer";
        const returnObject = await post(api + orderapi, { ...filters, 
        orderStatusId: filters?.orderStatusId ? filters?.orderStatusId : 4
    , "rand": Math.random() });
        if (returnObject.length > 0) {
             setData(returnObject)
        } else {
            setData([])
        }
        dispatch(
            filterActions.setFilters({
                ...filters, orderStatusId: filters?.orderStatusId ? filters?.orderStatusId : 4, activityId: activityId
            })
        )
        handleClose();
        // const orderapi = "/api/orders/searchOrderDetailsForCustomer";
        // const returnObject = await post(api + orderapi, { ...filters, orderStatusId: filters?.orderStatusId ? filters?.orderStatusId : 4, "id": Math.random() });
        // if (returnObject.length > 0) {
        //     // const filteredData = returnObject.filter(p => unit.some(prev => prev.value == p.unit))
        //     setData(returnObject)
        // } else {
        //     setData([])
        // }
        // dispatch(
        //     filterActions.setFilters({
        //         ...filters, orderStatusId: filters?.orderStatusId ? filters?.orderStatusId : 4, activityId: activityId
        //     })
        // )
        // handleClose();
    };


    return (
        <div className={classes.container} >
            <SimpleCard md={12}>
                <NewTable cols={CoHdrTable(showFormHandler,(filters?.orderStatusId && filters?.orderStatusId > 5) ? false : true,showSoNo)}
                    data={data}
                    rows={25}
                    striped
                    title={"Track Order - (CO)"}
                    searchFields={searchFields}
                    handleFilterClick={handleFilterClick}
                    anchorEl={anchorEl}
                    handleClose={handleClose}
                    filters={filters}
                    handleFilterChange={handleFilterChange}
                    setFilters={setFilters}
                    handleApplyFilter={handleApplyFilter}
                    handleDealerChange={handleDealerChange}
                    filterColor={filters?.fromDate ? "red":"green"}
                />
            </SimpleCard>
        </div>
    );
}

export default STPSearch;



