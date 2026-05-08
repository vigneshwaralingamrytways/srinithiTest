import React, { useState, useEffect, useCallback } from "react";
import { useHistory } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import SearchCard from "../../../UI/cards/SearchCard";
import NavCreateForm from "../../../Components/Forms/NavCreateForm";
import Table from "../../../Components/tables/Table";
import SimpleCard from "../../../UI/cards/SimpleCard";
import classes from "../Main.module.css";
import { alertActions } from "../../../store/alert-slice";
import { modalActions } from "../../../store/modal-Slice";
import api from "../../../Api";
import useFetch from "use-http";
import OrderTable from "./Table/OrderTable";
import AddOrder from "./AddOrder";
import Status from "./popup/Status";
import EditOrder from "../OrderEdit/EditOrder";
import CcdFrom from "./popup/CcdFrom";
import CreateForm from "../../../Components/Forms/CreateForm";
import OrderItemSearch from "../OrderItem/OrderItemSearch";
import Popupcard from "../../../UI/cards/Popupcard";
import PopupSimpleCard from "../../../UI/cards/PopupSimpleCard";
import FilterComponent from "./FilterComponent";
import * as FaIcons from "react-icons/fa";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { Button } from "react-bootstrap";
import { Popover, TextField, Toolbar } from "@mui/material";
import NewTable from "../../../Components/NewTable/NewTable";
import { filterActions } from "../../../store/filter-slice";

const rowWiseFields = 4;

// template used by NewTable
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

function OrderSearch(props) {
  const machineNames = localStorage.getItem("machineName");
  const machineNamesArray = machineNames
    ? machineNames.split(",").map((machine) => ({
      value: machine,
      label: machine,
    }))
    : [];

  const [unit, setUnit] = useState([
    { value: "", label: "Select" },
    ...machineNamesArray,
  ]);
  const [customerName, setCustomerName] = useState([
    { value: "", label: "Select" },
  ]);
  const [consigneName, setConsigneName] = useState([
    { value: "", label: "Select" },
  ]);
  const [payTerms, setPayTerms] = useState([
    { value: "", label: "Select" },
  ]);
  const [quality, setQuality] = useState([
    { value: "", label: "Select" },
  ]);
  const [loadState, setLoadState] = useState(Math.random());
  const [showSearchBar, setShowSearchBar] = useState(false);
  const [showDrop, setShowDrop] = useState(true);
  const [showFilter, setShowFilter] = useState(false);
  const userType = localStorage.getItem("userType");
  const [searchText, setSearchText] = useState("");
  const [anchorEl, setAnchorEl] = useState(null);
  const activityId = useSelector((state) => state.sideBar.activityId);
  const filtersData = useSelector((state) =>
    state.filter.filters
      ? state.filter.filters.find((p) => p.activityId === activityId)
      : undefined
  );

  const [filters, setFilters] = useState(
    filtersData
      ? {
        fromDate: filtersData?.fromDate || "",
        toDate: filtersData?.toDate || "",
        activityId: filtersData?.activityId || "",
      }
      : {
        fromDate: "",
        toDate: "",
        activityId: activityId || "",
      }
  );

  const [data, setData] = useState([]);

  const { get, post, put, response, loading, error } = useFetch({ data: [] });

  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const [showModal, selectedForm, selectedData, modalWidth, modalLeft] =
    useSelector((state) => [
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

  // load initial data using current filters / last 2 months
  const loadInitialData = useCallback(async () => {
    const orderApi =
      filtersData &&
        filtersData?.activityId === activityId &&
        filtersData?.fromDate
        ? "/soHdr/searchOldOrders"
        : `/soHdr/getLastTwoMonthsHeaderDetails`;

    const values =
      filtersData &&
        filtersData?.activityId === activityId &&
        filtersData?.fromDate
        ? { ...filters, rand: Math.random() }
        : { rand: Math.random() };

    const obj1 = await post(api + orderApi, values);
    if (Array.isArray(obj1) && obj1.length > 0) {
      setData(obj1);
    } else {
      setData([]);
    }
  }, [post, filtersData, activityId, filters]);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  const orderSave = async (updatedValues) => {
    const newOrder = await put(api + "/api/orders/update", updatedValues);
    console.log("updatedValues", updatedValues);
    if (response.ok) {
      if (updatedValues.rowId) {
        setData((prev) =>
          prev.map((dat) =>
            dat.rowId === updatedValues.rowId ? updatedValues : dat
          )
        );
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Order Updated Successfully", "success");
      } else {
        setData((prev) => [...prev, newOrder]);
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Order Created Succesfully", "success");
      }
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Customer Details Failed To Save", "danger");
    }
  };

  const updateFunction = async (updatedValues, apiCall) => {
    const commentsapi = "/api/orders/updatecommentsandccdate";
    const statusapi = "/api/orders/updatestatusandremarks";
    const saveApi = apiCall === "comments" ? commentsapi : statusapi;
    const newOrder = await put(api + saveApi, updatedValues);
    console.log("saveapi", saveApi);
    if (response.ok) {
      if (updatedValues.status === "Cancel") {
        setData((prev) =>
          prev.filter((dat) => dat.rowId !== updatedValues.rowId)
        );
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Order Successfully Canceled", "success");
      } else {
        if (updatedValues.rowId) {
          setData((prev) =>
            prev.map((dat) =>
              dat.rowId === updatedValues.rowId ? newOrder : dat
            )
          );
          dispatch(modalActions.hideModalHandler());
          AlertHandler("Order Updated Successfully", "success");
        } else {
          setData((prev) => [...prev, newOrder]);
          dispatch(modalActions.hideModalHandler());
          AlertHandler("Order Created Succesfully", "success");
        }
      }
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Order Details Failed To Save", "danger");
    }
  };

  const actions = ["Edit", "Add", "status", "CcDate"];

  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "Add") {
      history.push({
        pathname: "/sales/neworder",
        state: { selectedItem: JSON.stringify({ ...item }), orderSave },
      });
    } else if (action === "Edit") {
      const { orderItems, ...rest } = item;
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: "78%",
          modalLeft: "14%",
          selectedForm: (
            <EditOrder
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              orderSave={orderSave}
              unit={unit}
              customerName={customerName}
              consigneName={consigneName}
              payTerms={payTerms}
              quality={quality}
              orderItems={orderItems}
              reset={rest}
            />
          ),
          showModal: true,
        })
      );
    } else if (action === "status") {
      const { orderItems, ...rest } = item;
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: "24%",
          modalLeft: "38%",
          selectedForm: (
            <Status
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              orderSave={updateFunction}
              orderItems={orderItems}
              defvalues={rest}
            />
          ),
          showModal: true,
        })
      );
    } else if (action === "CcDate") {
      const { orderItems, ...rest } = item;
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: "30%",
          modalLeft: "35%",
          selectedForm: (
            <CcdFrom
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              orderSave={updateFunction}
              orderItems={orderItems}
              defvalues={rest}
            />
          ),
          showModal: true,
        })
      );
    } else if (action === "items") {
      const { orderItems, ...rest } = item;
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: "88%",
          modalLeft: "8%",
          selectedForm: (
            <OrderItemSearch
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
            />
          ),
          showModal: true,
        })
      );
    }
  };

  // filter input change used by NewTable (if you want to sync with Redux)
  const handleFilterChange = (e) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // validate for NewTable
  const validate = (values) => {
    const errors = {};
    if (values.fromDate && values.toDate) {
      const from = new Date(values.fromDate);
      const to = new Date(values.toDate);
      if (from > to) {
        errors.toDate =
          "To Date should be greater than or equal to From Date";
      }
    }
    return errors;
  };

  // onSubmit for NewTable Search button
  const onSubmit = async (values) => {
    const payload = {
      ...filters,
      ...values,
      activityId: activityId,
      rand: Math.random(),
    };

    const orderApi = "/soHdr/searchOldOrders";
    const returnObject = await post(api + orderApi, payload);
    if (Array.isArray(returnObject) && returnObject.length > 0) {
      setData(returnObject);
    } else {
      setData([]);
    }

    dispatch(
      filterActions.setFilters({
        ...payload,
        activityId: activityId,
      })
    );
  };

  // plus icon -> new order page
  const handleAddClick = () => {
    // Navigate to next page - change path as needed
    history.push('/your-next-page-path');
  };


  return (
    <div className={classes.container}>
      <NewTable
        cols={OrderTable(showFormHandler, actions)}
        data={data}
        striped
        rows={25}
        title="Create Loan Application - Individual"
        showPlusCircle={true}
        handleAddClick={handleAddClick}
        // template={template}
        // rowwise={rowWiseFields}
        // validate={validate}
        // onSubmit={onSubmit}
        // onChange={handleFilterChange}
        // onCancel={props.onCancel}
        // buttonName="Search"
        // initialValues={filters}
      />

    </div>
  );
}

export default OrderSearch;
