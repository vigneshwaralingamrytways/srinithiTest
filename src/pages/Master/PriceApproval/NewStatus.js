import React, { useState, useEffect, useCallback } from 'react';
import SearchCard from '../../../UI/cards/SearchCard';
import CreateForm from '../../../Components/Forms/CreateForm';
import classes from '../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, { downloadLink } from '../../../Api';
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../UI/cards/Popupcard';
import PopupSimpleCard from '../../../UI/cards/PopupSimpleCard';
import Table from '../../../Components/tables/Table';
import StatusTable from './Table/StatusTable';

const rowWiseFields = 3;

function NewStatus(props) {
    const { selectedItem } = props;
    
    // Table data state - starts empty, populated on save
    const [statusData, setStatusData] = useState([]);
    const [defaultValues, setDefaultValues] = useState({
        Remarks: "Initial status update required",
        loanStatus: "PENDING"
    });
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    
    const { get, post, response, loading, error } = useFetch({ data: [] });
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

    const actions = ["Status"];
    const showFormHandler = (item, action) => () => {
        console.log("Table row clicked:", item, action);
    };

    const template = {
        fields: [
            {
                title: "Remarks",
                type: "textarea",
                name: "Remarks",
                inpprops: { rows: 3 }
            },
            {
                title: "Loan Status",
                type: "select",
                name: "loanStatus",
                contains: "Select",
                options: [
                    { label: "APPROVED", value: "APPROVED" },
                    { label: "REJECTED", value: "REJECTED" },
                    { label: "PENDING", value: "PENDING" },
                    { label: "ACTIVE", value: "ACTIVE" }
                ],
            },
        ],
    };

    // ? CRITICAL: THIS FUNCTION ADDS SAVED DATA TO TABLE
    const statusSave = async (formValues) => {
        console.log("Form submitted:", formValues);
        
        // Create complete record with date and verifier
        const newStatusRecord = {
            id: Date.now(),
            date: new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            }),
            loanStatus: formValues.loanStatus,
            Remarks: formValues.Remarks,
            verifiedBy: "Credit Officer (Auto)",
            applicationNo: selectedItem?.applicationNo || "APP001",
            customerName: selectedItem?.groupName || "Demo Customer"
        };

        // ? ADD NEW RECORD TO TABLE - This makes it appear immediately!
        setStatusData(prevData => [newStatusRecord, ...prevData]);
        
        // Show success message
        AlertHandler(`Status "${formValues.loanStatus}" saved successfully!`, "success");
        
        // Close modal
        setTimeout(() => {
            dispatch(modalActions.hideModalHandler());
        }, 1500);
    };

    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
        if (watchValues.some((value, index) => value !== prevWatchValues[index])) {
            setPrevWatchValues([...watchValues]);
        }
    }

    function onSubmit(values) {
        const statusData = {
            ...values,
            unitName: selectedItem?.unitname || "Unit-001",
            regionName: "North India"
        };
        statusSave(statusData);
    }

    // Simple table columns for status history
    const statusTableColumns = [
        { title: 'Date', dataIndex: 'date', key: 'date' },
        { 
            title: 'Status', 
            dataIndex: 'loanStatus', 
            key: 'loanStatus',
            render: (status) => (
                <span style={{
                    color: status === 'APPROVED' ? '#28a745' : 
                           status === 'REJECTED' ? '#dc3545' : 
                           status === 'PENDING' ? '#ffc107' : '#17a2b8',
                    fontWeight: 'bold',
                    padding: '4px 8px',
                    borderRadius: '4px'
                }}>
                    {status}
                </span>
            )
        },
        { title: 'Verified By', dataIndex: 'verifiedBy', key: 'verifiedBy' },
        { title: 'Remarks', dataIndex: 'Remarks', key: 'Remarks' }
    ];

    return (
        <div className={classes.container}>
            <Popupcard title="Update Loan Status">
                {/* FORM - Save button triggers statusSave */}
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    defaultValues={defaultValues}
                    watchFields={[]}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    buttonName="Save Status"
                />
                
                {/* TABLE - Shows saved status immediately */}
                <PopupSimpleCard md={12} style={{ marginTop: '20px' }}>
                    <div style={{ padding: '15px 0' }}>
                        <h4 style={{ margin: '0 0 15px 0', color: '#333' }}>
                            Status History ({statusData.length} records)
                        </h4>
                        {statusData.length > 0 ? (
                            <Table 
                                cols={statusTableColumns}
                                data={statusData}
                                striped
                                size="small"
                            />
                        ) : (
                            <div style={{ 
                                textAlign: 'center', 
                                padding: '40px 20px', 
                                color: '#666',
                                fontStyle: 'italic'
                            }}>
                                No status updates yet. Save a status above to see history here.
                            </div>
                        )}
                    </div>
                </PopupSimpleCard> 
            </Popupcard>
        </div>
    );
}

export default NewStatus;
