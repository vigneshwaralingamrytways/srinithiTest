import React, { useState, useEffect, useCallback } from 'react';
import {
    SearchCard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm, MaterialItemForm
} from '../../../Components/CommonImports/CommonImports'
import CoDetailTable from './Table/CoDetailTable';
import StatusTrackingForCO from './StatusTrackingForCO';
import { filterActions } from '../../../store/filter-slice';
import OrderQty from './Popup/OrderQty';
import { useHistory } from "react-router-dom";
import NewTable from "../../../Components/NewTable/NewTable"

const rowWiseFields = 4;

function CoDetailSearch(props) {
  const [data, setData] = useState([])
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
  const history = useHistory();

  const AlertHandler = (alertContent, alertType) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: !showAlert,
        alertMessage: alertContent,
        alertVariant: alertType,
      })
    );
  };

  // Filter state management
  const [filters, setFilters] = useState({
    fromDate: '',
    toDate: '',
    random: Math.random()
  });

  const customerSave = async (Customer) => {
    const newCustomer = await post(api + '/ordNotStarted/create', Customer)
    if (response.ok) {
      if (Customer.rowId) {
        setData(data.map((cust) => cust.rowId === Customer.rowId ? Customer : cust))
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Customer Updated Successfully", "success")
      } else {
        setData([...data, newCustomer])
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Customer Created Succesfully", "success")
      }
    } else {
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Customer Details Failed To Save", "danger")
    }
  }

  const actions = ["Edit"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "Edit") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '38%',
          modalLeft: '31%',
          selectedForm: (
            <OrderQty
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              customerSave={customerSave}
            />
          ),
          showModal: true,
        })
      );
    }
  };

  // Plus icon navigation handler
  const handleAddClick = () => {
    // Navigate to next page - change path as needed
    history.push('/your-next-page-path');
  };

  const template = {
    fields: [
      {
        title: "From Date",
        type: "date",
        name: "fromDate",
        contains: "date",
        required: false,
        inpprops: {
          format: "dd/mm/yy",
        },
      },
      {
        title: "To Date",
        type: "date",
        name: "toDate",
        contains: "date",
        required: false,
        inpprops: {
          format: "dd/mm/yy",
        },
      },
    ],
  };

  // Load initial unprocessed data
  const loadInitialUnProcess = useCallback(async () => {
    const initialUnProcess = await get(api + "/ordNotStarted/ordNotStarted");
    if (response.ok && Array.isArray(initialUnProcess)) {
      setData(initialUnProcess);
    } else {
      setData([]);
    }
    console.log("Initial data:", initialUnProcess);
  }, [get, response]);

  useEffect(() => {
    loadInitialUnProcess();
  }, [loadInitialUnProcess]);

  // Filter change handler
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Validation function for NewTable
  const validate = (watchValues, errorMethods) => {
    let { errors, setError, clearErrors } = errorMethods;
    const newErrors = {};

    // Validate date range
    if (watchValues.fromDate && watchValues.toDate) {
      const from = new Date(watchValues.fromDate);
      const to = new Date(watchValues.toDate);
      if (from > to) {
        newErrors.toDate = "To Date must be greater than From Date";
      }
    }

    // Clear previous errors and set new ones
    Object.keys(errors).forEach(key => clearErrors(key));
    Object.keys(newErrors).forEach(key => setError(key, { message: newErrors[key] }));

    return newErrors;
  };

  // Search submission handler
  const onSubmit = async (values) => {
    const payload = {
      ...filters,
      ...values,
      random: Math.random()
    };
    
    console.log("Search payload:", payload);
    await searchDetails(payload);
  };

  // Search API call
  const searchDetails = async (values) => {
    try {
      const orderapi = "/orderDetails/searchOrderDetails";
      const returnObject = await post(api + orderapi, values);
      
      if (returnObject && Array.isArray(returnObject) && returnObject.length > 0) {
        setData(returnObject);
        AlertHandler("Search completed successfully", "success");
      } else {
        setData([]);
        AlertHandler("No records found for the selected criteria", "info");
      }
    } catch (error) {
      console.error("Search error:", error);
      setData([]);
      AlertHandler("Search failed. Please try again.", "danger");
    }
  };

  return (
    <div className={classes.container}>
      <NewTable
        cols={CoDetailTable(showFormHandler, actions)}
        data={data}
        striped
        rows={25}
        title="Application - Company"
        showPlusCircle={true}
        handleAddClick={handleAddClick}  // ? Plus icon navigation FIXED
        // template={template}
        // rowwise={rowWiseFields}
        // validate={validate}
        // onSubmit={onSubmit}
        // onChange={handleFilterChange}    // ? Filter changes handled
        // onCancel={props.onCancel}
        // buttonName="Search"
        // initialValues={filters}          // ? Initial filter values
        // loading={loading}                // ? Show loading state
      />
    </div>
  );
}

export default CoDetailSearch;
