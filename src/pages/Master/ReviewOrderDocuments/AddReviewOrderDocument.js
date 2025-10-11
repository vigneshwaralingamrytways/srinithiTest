import CreateForm from '../../../Components/Forms/CreateForm';
import classes from '../Master.module.css';
import Popupcard from '../../../UI/cards/Popupcard';

const rowWiseFields = 1;
function AddReviewOrderDocument(props) {

    const template = {
        fields: [
                {
                    title: "Customer Type",
                    type: 'select',
                    name: 'customerType',
                    contains: 'select',
                    options: [{value:"Dealer",label:"Dealer"},{value:"Direct Customer",label:"Direct Customer"},{value:"Customer",label:"Customer"}],
                    validationProps: "Customer Type is Required"
                },
                 {
                    title: "File Name",
                    type: 'text',
                    name: 'fileName',
                    contains: 'text',
                    inpprops: {},
                    validationProps: "File Name is Required"
                }
        ],
    };


    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    async function onSubmit(values) {
        props?.ProductSave({ ...values, "rand": Math.random() })
    }

    return (
        <div className={classes.container}>
            <Popupcard
                title={props?.selectedItem?.id ? "Edit Review Order Docs" : "Add Review Order Docs"}
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={props.selectedItem}
                    buttonName={"Save"}
                ></CreateForm>
            </Popupcard>
        </div>
    );
}

export default AddReviewOrderDocument;


