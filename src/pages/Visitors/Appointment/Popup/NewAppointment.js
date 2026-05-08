import React, { useState, useEffect, useCallback } from 'react';
import CreateForm from '../../../../Components/Forms/CreateForm';
import classes from '../../Visitors.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import { modalActions } from '../../../../store/modal-Slice';
import api, { downloadLink } from '../../../../Api';
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../../UI/cards/Popupcard';


const rowWiseFields = 4;

function NewAppointment(props) {


  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [Purpose, setPurpose] = useState(props?.priorAppointment ? props?.priorAppointment : "No");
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

  const gateId = localStorage.getItem("gateId")

  const template = {
    fields: [
      ...(localStorage.getItem("roleId") != "30" ? [{
        title: "Prior Appointment",
        type: "select",
        name: "priorAppointment",
        contains: "select",
        options: [{ value: "No", label: "No" }, { value: "Yes", label: "Yes" }]
      },] : [
        {
          title: "Prior Appointment",
          type: "select",
          name: "priorAppointment",
          contains: "select",
          options: [{ value: "No", label: "No" }]
        },
      ]),
      {
        title: "Unit",
        type: "select",
        name: "unit",
        contains: "Select",
        // options: [{value:"",label:"Select"},...localStorage.machineName.split(',').map((item) => {
        //   return {
        //     value: item,
        //     label: item,
        //   };
        // })],
        options: props.units && props.units.length > 1
          ? props.units
          : [{ value: "", label: "Select" }],
      },
      // ...(Purpose == "No" ? [{
      //   title: "Date",
      //   type: "date",
      //   name: "entryDate",
      //   contains: "date",
      //   inpprops: {
      //     format: "dd/mm/yy",
      //   },
      //    validationProps:"Entry Date is Required"
      // },] : []),
      ...(Purpose == "Yes" && !props?.selectedItem?.visitorId ? [{
        title: "CreatedBy",
        type: "disabled",
        name: "createBy",
        contains: "disabled",
        inpprops: {},
        value: localStorage.getItem("userName")
      },] : Purpose == "Yes" ? [
        {
          title: "CreatedBy",
          type: "disabled",
          name: "createBy",
          contains: "disabled",
          inpprops: {},

        },
      ] : []),
      ...(Purpose == "Yes" ? [{
        title: "Department",
        type: "text",
        name: "department",
        contains: "text",
        inpprops: {},

      },] : []),
      {
        title: "Visitor Name",
        type: "text",
        name: "visitorName",
        contains: "text",
        inpprops: {},

      },
      {
        title: "Company Name",
        type: "text",
        name: "visitorCompany",
        contains: "text",
        inpprops: {},

      },
      {
        title: "Mode Of Vehicle",
        type: "select",
        name: "modeOfVehicle",
        contains: "select",
        options: [{ value: "", label: "Select" }, { value: "Bike", label: "Bike" }, { value: "Car", label: "Car" }]

      },
      {
        title: "Vehicle No",
        type: "text",
        name: "vehicleNo",
        contains: "text",
        inpprops: {},

      },
      {
        title: "Address",
        type: "text",
        name: "address",
        contains: "text",
        inpprops: {},

      },
      {
        title: "Phone No",
        type: "text",
        name: "phoneNo",
        contains: "text",
        inpprops: {},

      },
      {
        title: "Email Id",
        type: "text",
        name: "emailId",
        contains: "text",
        inpprops: {},

      },
      {
        title: "To Whom Meet",
        type: "text",
        name: "toWhomMeet",
        contains: "text",
        inpprops: {},

      },
      {
        title: "Department",
        type: "text",
        name: "toWhomMeetDepartment",
        contains: "text",
        inpprops: {},

      },
      {
        title: "Visitor Type",
        type: "select",
        name: "visitorTypeId",
        contains: "Select",
        options: props.type,
      },
      ...(Purpose == "Yes" ? [{
        title: "Visiting Date and Time",
        type: "time",
        name: "visitingDate",
        contains: "time",
        inpprops: {},
        validationProps: "Visiting Date is Required"
      },] : []),
      // {
      //   title: "Visiting Time",
      //   type: "text",
      //   name: "hour",
      //   contains: "text",
      //   inpprops: {},
      // },
      {
        title: "Food required",
        type: "select",
        name: "food",
        contains: "Select",
        options: [
          { value: "", label: "select" },
          { value: "Yes", label: "Yes" },
          { value: "No", label: "No" },
        ],
        validationProps: "Food is Required"
      },
      ...(Purpose == "No" && !props?.selectedItem?.visitorId ? [{
        title: "Entered By",
        type: "disabled",
        name: "enteredBy",
        contains: "disabled",
        inpprops: {},
        value: localStorage.getItem("userName")
      },] : Purpose == "No" ? [
        {
          title: "Entered By",
          type: "disabled",
          name: "enteredBy",
          contains: "disabled",
          inpprops: {},
        },
      ] : []),
      {
        title: "Number Of Person",
        type: "number",
        name: "noOfPersons",
        contains: "number",
        inpprops: { md: 3 },

      },
      {
        title: 'Name List',
        type: 'textarea',
        name: 'nameList',
        contains: "textarea",
        inpprops: {
          // maxlength: 128,
        },
      },
      {
        title: "Purpose",
        type: "textarea",
        name: "purpose",
        contains: "textarea",
        inpprops: { md: 12 },

      },
      {
        title: "Remarks",
        type: "textarea",
        name: "remarks",
        contains: "textarea",
        inpprops: { md: 12 },

      },
      {
        type: "hidden",
        name: "gateId",
        contains: "text",
        value: gateId,
        inpprops: {
        },
      },
    ],
  };


  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;

    if (watchValues[0] != "" && watchValues[0] != Purpose) {
      setPurpose(watchValues[0]);
    }
  }

  function onSubmit(values) {
    if (values.visitingDate) {
      const now = new Date(values.visitingDate);
      const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}${" "}${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
      values.visitingDate = formattedDate;
    }
    if (!props?.selectedItem?.createBy && values.priorAppointment == "Yes")
      values.createBy = localStorage.getItem("userName")
    if (!props?.selectedItem?.enteredBy && values.priorAppointment == "No")
      values.enteredBy = localStorage.getItem("userName")
    props.saveDetails(values);
  }

  return (
    <div className={classes.container}>
      <Popupcard
        title={Purpose == "No" ? "Visitor Pass" : "Add Appointment"}

      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          watchFields={["priorAppointment"]}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          defaultValues={props?.selectedItem}
          buttonName="Save"

        ></CreateForm>
      </Popupcard>

    </div>
  );
}

export default NewAppointment;


