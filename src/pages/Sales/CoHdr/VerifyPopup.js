import React, { useState, useEffect,useCallback } from 'react';
import {
  SearchCard,SimpleCard,CreateForm,ApprovalForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm,Popupcard
  } from '../../../Components/CommonImports/CommonImports'



const rowWiseFields = 3;
const rowcolumns = [2, 2, 3, 3, 3];
function VerifyPopup(props) {


    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [defaultValues, setDefaultValues] = useState( props.selectedItem);

   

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




    const template = {
        fields: [
            {
             
                title: "Application Number",
                type: "text",
                name: "remarks",
                contains: "text",
                inpprops:{},
            },
            {
             
                title: "Client Name",
                type: "text",
                name: "uomName",
                contains: "text",
                inpprops:{},
            },
            {
             
                title: "Type",
                type: "text",
                name: "type",
                contains: "text",
                inpprops:{},
            },
            {
             
                title: "Sanc Amt",
                type: "text",
                name: "amount",
                contains: "text",
                inpprops:{},
            },
            {
             
                title: "Loan Type",
                type: "text",
                name: "loantype",
                contains: "text",
                inpprops:{},
            },
            {
             
                title: "Loan No",
                type: "text",
                name: "loanno",
                contains: "text",
                inpprops:{},
            },
            {
             
                title: "Process Fee Fixed",
                type: "text",
                name: "feefixed",
                contains: "text",
                inpprops:{},
            },
            {
             
                title: "Process Fee Variable",
                type: "text",
                name: "feevariable",
                contains: "text",
                inpprops:{},
            },
            {
             
                title: "Repayment Mode",
                type: "text",
                name: "repayment",
                contains: "text",
                inpprops:{},
            },
            {
             
                title: "I-frequency",
                type: "text",
                name: "frequency",
                contains: "text",
                inpprops:{},
            },
            {
             
                title: "Loan Tenure",
                type: "text",
                name: "tenure",
                contains: "text",
                inpprops:{},
            },
            {
             
                title: "Int Rate",
                type: "text",
                name: "intrate",
                contains: "text",
                inpprops:{},
            },
            {
             
                title: "Catchup Interest",
                type: "text",
                name: "catchupint",
                contains: "text",
                inpprops:{},
            },
            {
             
                title: "Penal Interest Rate",
                type: "text",
                name: "penalrate",
                contains: "text",
                inpprops:{},
            },
            {
             
                title: "Pre Closure Charges",
                type: "text",
                name: "closurecharges",
                contains: "text",
                inpprops:{},
            },
            {
             
                title: "Late Payment Charges",
                type: "text",
                name: "latecharges",
                contains: "text",
                inpprops:{},
            },
            {
             
                title: "Grace Period",
                type: "text",
                name: "grace",
                contains: "text",
                inpprops:{},
            },
            {
             
                title: "TDS%",
                type: "text",
                name: "tds",
                contains: "text",
                inpprops:{},
            },
            {
             
                title: "GDT%",
                type: "text",
                name: "gst",
                contains: "text",
                inpprops:{},
            },
            {
             
                title: "Nature of Facility",
                type: "text",
                name: "nature",
                contains: "text",
                inpprops:{},
            },
            {
        type: "hidden",
        name: "uomId",
        contains: "text",
        inpprops: {
         
        },
      },
      
       ],
      };
    
      
      

  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;

    if (
      watchValues.some(
        (value, index) =>
          value !== prevWatchValues[index] &&
          value !== "" &&
          value !== undefined
      )
    ) {
    //  validateValues(watchValues[0]);
      setPrevWatchValues([...watchValues]);
    }
  }
    
    
     
    async function onSubmit(values) {
         props.saveFunction({...values});
     
      }
    
    return (
        <div className={classes.container}>
            <Popupcard
                title="Edit Loan Terms"

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   // rowcolumns={rowcolumns}
                  
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={props.selectedItem}
                    buttonName="Save"

                ></CreateForm>
            </Popupcard>

        </div>
    );
}

export default VerifyPopup;


