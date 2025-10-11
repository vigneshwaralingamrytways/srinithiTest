import React, { useState, useEffect, useCallback } from 'react';
import {
    SearchCard, SimpleCard, CreateForm, NewTable, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm, MaterialItemForm
} from '../../../Components/CommonImports/CommonImports'
import CoDetailTable from './Table/CoDetailTable';
import StatusTrackingForCO from './StatusTrackingForCO';
import { filterActions } from '../../../store/filter-slice';
import OrderQty from './Popup/OrderQty';

const rowWiseFields = 4;
function CoDetailSearch(props) {

    const userType = localStorage.getItem("userType")
    const [statusOrder, setStatusOrder] = useState([])
    const { get, post, cache, response, loading, error } = useFetch({ data: [] });
    const [data, setData] = useState([])
    const machineNames = localStorage.getItem('machineName');
    const machineNamesArray = machineNames ? machineNames.split(',').map(machine => ({
        value: machine,
        label: machine,
    })) : [];
    const [unit, setUnit] = useState([{ value: '', label: 'Select' }, ...machineNamesArray]);
    const [anchorEl, setAnchorEl] = useState(null);
    const searchFields = [
        { label: "Product", name: "productQuality", type: "text", required: true, },
        { label: "GSM", name: "gsm", type: "number" },
        { label: "SIZE A", name: "sizeA", type: "number" },
        { label: "SIZE B", name: "sizeB", type: "number" },
        // {
        //   label: "Status",
        //   name: "orderStatusId",
        //   type: "select",
        //   options: [
        //     { value: "", label: "Select" },
        //     { value: 5, label: "Cancelled" }
        //   ]
        // },
        {
            name: "activityId",
            type: "hidden",
        }
    ];


    const activityId = useSelector((state) => state.sideBar.activityId);
    const filtersData = useSelector((state) => state.filter.filters)?.find(p => p.activityId === activityId);

    const [filters, setFilters] = useState(filtersData ? {
        productQuality: filtersData?.productQuality || "",
        gsm: filtersData?.gsm || '',
        sizeA: filtersData?.sizeA || '',
        sizeB: filtersData?.sizeB || '',
        // orderStatusId: filtersData?.orderStatusId || '',
        activityId: filtersData?.activityId || ''
    } : {
        productQuality: '',
        gsm: '',
        sizeA: filtersData?.sizeA || '',
        sizeB: filtersData?.sizeB || '',
        // orderStatusId: "",
        activityId: activityId || ''
    });

    useEffect(() => {
        loadInitialData();
    }, []);

    const loadInitialData = useCallback(async () => {
        // const orderApi = (userType=="ClientUser" || userType=="Internal")?`/api/orderItemsForTest/getAllOrderItemsByPoNo/${receivedData?.poNo}`:"/api/orderItemsForTest/getAllOrderItems"
        const obj = await post(api + "/api/orderItemsForTest/getAllOrderItemsForCustomer", { "rand": Math.random() });
        if (response.ok && obj.length > 0) {
            // const filteredData = obj.filter(p => unit.some(prev => prev.value == p.unit))
            if (filtersData && filtersData?.activityId === activityId) {
                const filtered = obj.filter((item) => {
                    return Object.entries(filtersData).every(([key, value]) => {
                        if (["activityId"].includes(key)) return true;
                        if (value === "" || value === null || value === undefined) return true;
                        const itemValue = item[key] !== null && item[key] !== undefined ? item[key].toString().toLowerCase() : "";
                        const filterValue = value.toString().toLowerCase();
                        return itemValue.includes(filterValue);
                    });
                });
                setData(filtered);
            }
            else setData(obj)
        }

        const obj1 = await post(api + `/api/orderItemsForTest/getAllOrderStatus`, { "id": Math.random() })
        if (response.ok && obj1.length > 0)
            setStatusOrder(obj1)

    }, []);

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

    const showFormHandler = (item, action) => () => {
        if (action == "Status") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '45%',
                    modalLeft: '33%',
                    selectedForm: (
                        <StatusTrackingForCO
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                            // orderSave={orderSave}
                            statusOrder={statusOrder}
                            changedNo={Math.random()}
                        />
                    ),
                    showModal: true,
                })
            );
        }
        else if (action == "qty") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '25%',
                    modalLeft: '33%',
                    selectedForm: (
                        <OrderQty
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                        />
                    ),
                    showModal: true,
                })
            );
        }
    }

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
        const orderapi = "/api/orderItemsForTest/searchOrderDetailsForCustomer";
        const returnObject = await post(api + orderapi, { ...filters, "rand": Math.random() });
        if (returnObject.length > 0) {
            setData(returnObject)
        } else {
            setData([])
        }
        dispatch(
            filterActions.setFilters({
                ...filters, activityId: activityId
            })
        )
        handleClose();
    };

    return (
        <div className={classes.container} >
            <SimpleCard md={12}>
                <NewTable cols={CoDetailTable(showFormHandler)}
                    data={data}
                    striped
                    title="Customer Order Item"
                    rows={25}
                    searchFields={searchFields}
                    handleFilterClick={handleFilterClick}
                    anchorEl={anchorEl}
                    handleClose={handleClose}
                    filters={filters}
                    handleFilterChange={handleFilterChange}
                    setFilters={setFilters}
                    handleApplyFilter={handleApplyFilter}
                    filterColor={filters?.productQuality ? "red" : "green"}
                />
            </SimpleCard>
        </div>
    );
}

export default CoDetailSearch;


