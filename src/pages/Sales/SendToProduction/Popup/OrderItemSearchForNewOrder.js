import React, { useState, useEffect, useCallback } from 'react';
import {

    SearchCard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm, MaterialItemForm,
    Popupcard,
    Col,
    NewTable
} from '../../../../Components/CommonImports/CommonImports'
import OrderItemTableForNewOrder from '../Table/OrderItemTableForNewOrder';
import StatusTrackingForNewOrder from './StatusTrackingForNewOrder';

function OrderItemSearchForNewOrder(props) {

    const userType = localStorage.getItem("userType")

    const [statusOrder, setStatusOrder] = useState([])
    // const [statusOrderForCo, setStatusOrderForCo] = useState([])
    const receivedData = props?.selectedItem;
    const { get, post, cache, response, loading, error } = useFetch({ data: [] });
    const [data, setData] = useState(props?.selectedItem?.soDetails || [])
    const [showStatus, setShowStatus] = useState(false)
    const [statusData, setStatusData] = useState({})

    useEffect(() => {
        loadInitialData();
    }, []);
    const loadInitialData = useCallback(async () => {
        const obj1 = await post(api + `/api/orderItemsForTest/getAllOrderStatus`, { "rand": Math.random() })
        if (obj1.length > 0)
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
            setShowStatus(true)
            setStatusData({ ...item })
        } else {
            setShowStatus(false)
            setStatusData({})
        }
    }

    return (

        <div className={classes.container} >
            <Popupcard title={`Showing Item of PO No: ${receivedData?.poNumber || ""}  ||  PO Date: ${receivedData?.purchaseDate ? new Date(receivedData?.purchaseDate)?.toLocaleDateString("en-GB") : ""}`}>
                <>
                    <Row style={{ width: "100%" }}>

                        <Col md={8}>


                            <NewTable cols={OrderItemTableForNewOrder(showFormHandler)}
                                data={data}
                                striped
                                rows={8} />

                        </Col>
                        <Col md={4}>
                            {showStatus &&
                                <StatusTrackingForNewOrder statusOrder={statusOrder} selectedItem={statusData} changedNo={Math.random()} />
                            }
                        </Col>
                    </Row></>


            </Popupcard>
        </div>
    );
}

export default OrderItemSearchForNewOrder;


