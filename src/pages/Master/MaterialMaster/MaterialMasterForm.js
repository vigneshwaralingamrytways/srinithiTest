import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  SearchCard, SimpleCard, CreateForm, ApprovalForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm, Popupcard
} from '../../../Components/CommonImports/CommonImports'
import * as FaIcons from "react-icons/fa";


const rowWiseFields = 3;
const rowcolumns = [2, 2, 3, 3, 3];
function NewMatCat(props) {


  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [prevWatchValues, setPrevWatchValues] = useState([]);
  const [defaultValues, setDefaultValues] = useState(props.selectedItem);
  const fileInputRef = useRef(null);
  const [selectedRow, setSelectedRow] = useState(null);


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

  const handleUploadClick = (row) => {
    setSelectedRow(row);
    fileInputRef.current.click();
  };
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && selectedRow) {
      console.log("Uploaded:", file.name, "for", selectedRow.urtNo);
    }
    e.target.value = "";
  };


  const template = {
    fields: [

      {

        title: "Closure Date",
        type: "disabled",
        name: "disbursdate",
        contains: "date",
        inpprops: {},
      },
      {
        title: "Staus",
        type: "select",
        name: "type",
        contains: "select",
        options: [
          { value: "", label: "Select" },
          { value: "NOC Pending", label: "NOC Pending" },
          { value: "NOC Completed", label: "NOC Completed" },

        ],
        inpprops: {},
      },

      {

        title: "Remarks",
        type: "text",
        name: "amount",
        contains: "text",
        inpprops: {},
      },
      {
        title: "Upload File",
        type: "Document", // ? SAME AS NewRegionRate
        name: "docFile",
        validationProps: "Please upload a file",
        inpprops: {
          accept: ".pdf,.jpg,.jpeg,.png",
        },
      },

      {
        type: "hidden",
        name: "categoryId",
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
    props.saveFunction({ ...values });

  }

  return (
    <div className={classes.container}>
      <Popupcard
        title="Add Closure Details"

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

export default NewMatCat;


