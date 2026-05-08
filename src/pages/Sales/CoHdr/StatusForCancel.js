import CreateForm from '../../../Components/Forms/CreateForm';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../UI/cards/Popupcard';
import classes from '../Main.module.css';


const rowWiseFields = 2;


function StatusForCancel(props) {


    const { orderItems, defvalues } = props;

    const defValues1 = {...defvalues,orderStatusId : 5}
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
        console.log(action);


    };


    const template = {
        fields: [
            {
                title: "Status",
                type: "select",
                name: "orderStatusId",
                contains: "select",
                options: [
                    // ...(props?.selectedItem?.orderStatusId != 5 ? [{ value: props?.selectedItem?.orderStatusId, label: "Select" }] : [{ value: "", label: "Select" }]),
                    { value: 5, label: "Cancelled" }
                ]
            },
            {
                title: "Remarks",
                type: "textarea",
                name: "cancelRemarks",
                contains: "textarea",
                inpprops: {
                    // md: 12
                },
                validationProps: "Remarks is Required"
            },
        ],
    };
    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    function onSubmit(values) {
        props.orderSave({
            rowId: props?.selectedItem?.rowId,
            orderStatusId: values.orderStatusId,
            cancelRemarks: values.cancelRemarks,
        }, "status");
    }

    return (
        <div className={classes.container}>
            <Popupcard
                title={`Cancel Order - PO No : ${defvalues?.poNumber}`}

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    defaultValues={defValues1}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    btButtons={props?.selectedItem?.orderStatusId == 5 && <div style={{
                        backgroundColor: "#f8d7da",
                        padding: "12px 16px",
                        borderRadius: "8px",
                        border: "1px solid #f5c6cb",
                        color: "#721c24",
                        // marginTop: "10px",
                        fontSize: "14px"
                    }}>
                        <span style={{ display: "block", marginBottom: "6px" }}>
                            <strong>Cancelled By:</strong> {props?.selectedItem?.cancelledBy || "N/A"}
                        </span>
                        <span>
                            <strong>Cancelled Date:</strong> {props?.selectedItem?.cancelledDate ? new Date(props?.selectedItem?.cancelledDate).toLocaleDateString("en-GB") : "N/A"}
                        </span>
                    </div>
                    }
                    buttonName={props?.selectedItem?.orderStatusId == 5 ? "" : "Save"}

                ></CreateForm>
            </Popupcard>

        </div>
    );
}

export default StatusForCancel;


