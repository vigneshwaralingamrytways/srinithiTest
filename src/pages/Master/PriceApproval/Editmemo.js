import React, { useState } from 'react';
import {
  SearchCard,
  SimpleCard,
  CreateForm,
  ApprovalForm,
  Table,
  alertActions,
  modalActions,
  useSelector,
  useDispatch,
  api,
  downloadLink,
  useFetch,
  Provider,
  classes,
  Row,
  Button,
  NavCreateForm,
  Popupcard
} from '../../../Components/CommonImports/CommonImports';

const rowWiseFields = 3;
const rowcolumns = [2, 2, 3, 3, 3];

function Editmemo(props) {

  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [prevWatchValues, setPrevWatchValues] = useState([]);

  /* ================= STATIC DATA ================= */
  const staticBankData = {
    feefixed: props.selectedItem?.groupName || "ABC Manufacturing Pvt Ltd", // Customer Name
    feevariable: "HDFC Bank",                                                // Bank Name
    repayment: "123456789012",                                               // Account No
    code: "HDFC0001234",                                                     // IFSC Code
  };

  /* ================= DEFAULT VALUES ================= */
  const [defaultValues, setDefaultValues] = useState({
    ...props.selectedItem,
    ...staticBankData,
  });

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

  /* ================= FORM TEMPLATE ================= */
  const template = {
    fields: [
     
      {
        title: "Disbursment Identifier (Ref No)",
        type: "text",
        name: "refno",
        contains: "text",
        inpprops: {},
      },
      {
        title: "Disbursment Desc",
        type: "text",
        name: "uomName",
        contains: "text",
        inpprops: {},
      },
      {
        title: "Use of Funds for Sanc Limit",
        type: "text",
        name: "type",
        contains: "text",
        inpprops: {},
      },
      {
        title: "Security",
        type: "text",
        name: "amount",
        contains: "text",
        inpprops: {},
      },
      {
        title: "Current Disbursed Amt",
        type: "text",
        name: "loanno",
        contains: "text",
        inpprops: {},
      },
      {
        title: "Remarks",
        type: "text",
        name: "loantype",
        contains: "text",
        inpprops: {},
      },
       {
        title: "Customer Name",
        type: "text",
        name: "feefixed",
        contains: "text",
        inpprops: {},
      },
      {
        title: "Bank Name",
        type: "text",
        name: "feevariable",
        contains: "text",
        inpprops: {},
      },
      {
        title: "Account No",
        type: "text",
        name: "repayment",
        contains: "text",
        inpprops: {},
      },
      {
        title: "IFSC Code",
        type: "text",
        name: "code",
        contains: "text",
        inpprops: {},
      },
      {
        type: "hidden",
        name: "categoryId",
        contains: "text",
        inpprops: {},
      },
    ],
  };

  /* ================= VALIDATION ================= */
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
      setPrevWatchValues([...watchValues]);
    }
  }

  /* ================= SUBMIT ================= */
  async function onSubmit(values) {
    props.saveFunction({ ...values });
  }

  return (
    <div className={classes.container}>
      <Popupcard title="Edit Internal Memo" showBack onBack={props.onCancel}>
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          defaultValues={defaultValues}
          buttonName="Save"
        />
      </Popupcard>
    </div>
  );
}

export default Editmemo;
