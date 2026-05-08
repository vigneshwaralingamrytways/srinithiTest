import React from 'react';
import CreateForm from '../../../Components/Forms/CreateForm';
import classes from '../../../../src/pages/Master/Master.module.css';
import { useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import Popupcard from '../../../UI/cards/Popupcard';

const rowWiseFields = 2;

function ViewPopup(props) {

  const dispatch = useDispatch();
  const isViewMode = props.mode === "VIEW";

  const AlertHandler = (alertContent, alertType) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: alertContent,
        alertVariant: alertType,
      })
    );
  };

  /* ===== FORM TEMPLATE ===== */
  const template = {
    fields: [
      {
        title: "Application No",
        type: "text",
        name: "regionName",
        inpprops: { disabled: isViewMode },
      },
      {
        title: "Customer Name",
        type: "text",
        name: "groupName",
        inpprops: { disabled: true },
      },
      {
        title: "Remarks",
        type: "text",
        name: "remarks",
        inpprops: {},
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
        ],
        inpprops: { disabled: isViewMode },
      },
      {
        type: "hidden",
        name: "id",
      },
    ],
  };

  function validate(watchValues, errorMethods) {
    // optional
  }

  /* ===== SUBMIT ===== */
  function onSubmit(values) {
    if (isViewMode) return;

    try {
      props.regionSave(values);   // ? updates parent table
      AlertHandler("Loan Updated Successfully", "success");
      props.onCancel();
    } catch (err) {
      AlertHandler("Failed to update loan", "error");
    }
  }

  return (
    <div className={classes.container}>
      <Popupcard title={isViewMode ? "View Loan Details" : "Edit Loan"} showBack
                onBack={props.onCancel}>
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          defaultValues={props.selectedItem}
          buttonName={isViewMode ? "Close" : "Save"}
          hideSubmit={isViewMode}
        />
      </Popupcard>
    </div>
  );
}

export default ViewPopup;
