import React, { useState, useEffect, useCallback, Suspense } from 'react';
import {
  SearchCard, SimpleCard, CreateForm, NewTable, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm, ApprovalForm, UploadForm,
  useHistory
} from '../../../Components/CommonImports/CommonImports'
import CoHdrTable from './Table/CoHdrTable';
import Status from '../NewOrder/popup/Status';
import Comments from "../AddOrder/Comments/Comments";
import { useLocation } from 'react-router-dom/cjs/react-router-dom.min';
import StatusForCancel from "./StatusForCancel"
import DevPathLayout from '../../Release/DevPathLayout';
import Spinner from '../../../Components/loader/Spinner';
import { filterActions } from '../../../store/filter-slice';

function CoHdrSearch(props) {
  const userType = localStorage.getItem("userType")
  const location = useLocation();
  const { data1 } = location.state || {};
  const [data, setData] = useState(data1 ? data1 : []);
  const machineNames = localStorage.getItem('machineName');
  const machineNamesArray = machineNames ? machineNames.split(',').map(machine => ({
    value: machine,
    label: machine,
  })) : [];
  const [unit, setUnit] = useState([{ value: '', label: 'Select' }, ...machineNamesArray]);
  const [customerName, setCustomerName] = useState([{ value: "", label: "Select" }]);
  const [consigneName, setConsigneName] = useState([{ value: "", label: "Select" }]);
  // const [payTerms, setPayTerms] = useState([{ value: "", label: "Select" }]);
  const [quality, setQuality] = useState([{ value: "", label: "Select" }]);
  const { get, post, response, loading, error, put } = useFetch({ data: [] });
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedDevPath, setSelectedDevPath] = useState(null)
  const [componentProps, setComponentProps] = useState({})
  const searchFields = [
    { label: "From Date", name: "fromDate", type: "date", required: true, },
    { label: "To Date", name: "toDate", type: "date" },
    {
      label: "Dealer/Direct Cust",
      name: "dealerDirectCustomer",
      type: "select",
      // required:true,
      options: consigneName,
      onchange: (e) => {
        const dealerId = e.target.value;
        handleDealerChange(dealerId)
      }
    },
    {
      label: "Customer Name",
      name: "customer",
      type: "select",
      // required:true,
      options: customerName
    },
    {
      label: "Status",
      name: "orderStatusId",
      type: "select",
      options: [
        { value: "", label: "Select" },
        { value: 5, label: "Cancelled" }
      ]
    },
    {
      name: "activityId",
      type: "hidden",
    }
  ];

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
  
  const activityId = useSelector((state) => state.sideBar.activityId);
  const filtersData = useSelector((state) => state.filter.filters)?.find(p => p.activityId === activityId);

  const [filters, setFilters] = useState(filtersData ? {
    fromDate: filtersData?.fromDate || "",
    toDate: filtersData?.toDate || '',
    dealerDirectCustomer: filtersData?.dealerDirectCustomer || '',
    customer: filtersData?.customer || '',
    orderStatusId: filtersData?.orderStatusId || '',
    activityId: filtersData?.activityId || ''
  } : {
    fromDate: '',
    toDate: '',
    dealerDirectCustomer: '',
    customer: '',
    orderStatusId: "",
    activityId: activityId || ''
  });

  const handleDealerChange = async (dealerId) => {
    const customerList = await post(api + `/customerMaster/listByDearlerAndDirectId`, { "dealerId": dealerId });
    if (response.ok && customerList.length > 0) {
      setCustomerName([{ value: "", label: "Select" }, ...customerList])
    } else {
      setCustomerName([{ value: "", label: "Select" }])
    }
  }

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

  const loadInitialData = useCallback(async () => {
    const initialUnit = await get(api + "/unitmaster/loadOptions");
    const initialCust = await get(api + "/customerMaster/loadCustomerOptions");
    const initialConsignee = await get(api + "/customerMaster/loadDealerAndDirectOptions");
    // const initialPaymentTerms = await get(api + "/patmentTerms/loadOptions");
    const initialQuality = await get(api + "/productMaster/loadQualityOptions");

    if (response.ok) {
      setUnit([...unit, ...initialUnit])
      // setCustomerName([...customerName, ...initialCust])
      setConsigneName([...consigneName, ...initialConsignee])
      // setPayTerms([...payTerms, ...initialPaymentTerms])
      setQuality([...quality, ...initialQuality]);
    }
  }, [get, response]);

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    loadData()
  }, [])

  const loadData = useCallback(async () => {
    const obj = await post(api + "/api/orders/getAllOrderForCustomer", { "id": Math.random() })
    if (response.ok && obj.length > 0) {

      if (filtersData && filtersData?.activityId === activityId) {

        if (filtersData?.dealerDirectCustomer && filtersData?.dealerDirectCustomer > 0) {
          const customerList = await post(api + `/customerMaster/listByDearlerAndDirectId`, { "dealerId": filtersData?.dealerDirectCustomer });
          if (response.ok && customerList.length > 0) {
            setCustomerName([{ value: "", label: "Select" }, ...customerList])
          } else {
            setCustomerName([{ value: "", label: "Select" }])
          }
        }

        const filtered = obj.filter((item) => {

          const purchaseDate = new Date(item.purchaseDate);
          const from = filtersData.fromDate ? new Date(filtersData.fromDate) : null;
          const to = filtersData.toDate ? new Date(filtersData.toDate) : null;

          if (from && purchaseDate < from) return false;
          if (to && purchaseDate > to) return false;

          return Object.entries(filtersData).every(([key, value]) => {
            if (["activityId", "fromDate", "toDate"].includes(key)) return true;
            if (value === "" || value === null || value === undefined) return true;
            return item[key] == value;
          });
        });
        setData(filtered);
      }
      else {
        const updatedData = obj.filter(p => (p.orderStatusId === 0))
        setData(updatedData)
      }
    }
  }, [])

  const updateFunction = async (updatedValues, apiCall) => {
    const statusapi = updatedValues?.orderStatusId == 1 ? `/api/orders/updatestatus` : '/api/orders/cancelOrder'
    const newOrder = await post(api + statusapi, updatedValues);
    if (response.ok) {
      if (updatedValues?.orderStatusId == 1) {
        const updatedData = data.map(p => p.rowId == newOrder.rowId ? newOrder : p);
        AlertHandler("Order Updated Successfully", 'success')
        // setTimeout(() => {
        //   history.push({
        //     pathname: '/sales/reviewOrder',
        //     state: { data1: updatedData }
        //   });
        // }, 2000);
        setSelectedDevPath("/sales/reviewOrder")
        setComponentProps({})
      } else {
        setData(data.filter((dat) => dat.rowId !== updatedValues.rowId));
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Order Successfully Cancelled", "success")
      }
    } else {
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Order Failed To Cancel", "danger")
    }
  }


  // const history = useHistory();

  const showFormHandler = (item, action) => async () => {
    if (action === "Edit") {
      const { coDetails, ...rest } = item;
      // const coDetailIds = coDetails.map(p => p.rowId);
      // const scheduleItems = await post(api + `/schedule/getAllScheduleItemByCoDetailsId`, { coDetailIds:coDetailIds,id:Math.random() });
      // history.push({
      //   pathname: '/sales/neworder',
      //   state: { selectedItem: item, orderItems1: coDetails, reset: rest, orderData: data }
      // });
      setComponentProps({
        selectedItem: item,
        orderItems1: coDetails,
        reset: rest,
        orderData: data,
      });
      setSelectedDevPath("/sales/neworder");
    }

    else if (action === "status") {
      const { coDetails, ...rest } = item;
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '45%',
          modalLeft: '25%',
          selectedForm: (
            <Status
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item}}
              orderSave={updateFunction}
              orderItems={coDetails}
              defvalues={{...rest,orderStatusId:6 }}
            />
          ),
          showModal: true,
        })
      );
    }

    else if (action === "Comments") {
      dispatch(
        modalActions.showModalHandler({
          modalWidth: '35%',
          modalLeft: '33%',
          selectedForm: (
            <Comments
              selectedItem={{ ...item }}
              onCancel={() => dispatch(modalActions.hideModalHandler())}
            />
          ),
          showModal: true,
        })
      );
    }
    else if (action === "cancel") {
      const { coDetails, ...rest } = item;
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '40%',
          modalLeft: '25%',
          selectedForm: (
            <StatusForCancel
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              orderSave={updateFunction}
              orderItems={coDetails}
              defvalues={rest}
            />
          ),
          showModal: true,
        })
      );
    }
    else if (action === "updateStatus") {
      const prompt = window.confirm("Confirm You Want to Send");
      if (prompt)
        updateFunction({ ...item, orderStatusId: 1 })
    }
  };

  const handleFilterClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };


  const handleApplyFilter = async () => {
    const orderapi = "/api/orders/searchOrderDetailsForCustomer";
    const returnObject = await post(api + orderapi, { ...filters, orderStatusId: filters?.orderStatusId ? filters?.orderStatusId : 0, "id": Math.random() });
    if (returnObject.length > 0) {
      setData(returnObject)
    } else {
      setData([])
    }
    dispatch(
      filterActions.setFilters({
        ...filters, orderStatusId: filters?.orderStatusId ? filters?.orderStatusId : 0, activityId: activityId
      })
    )
    handleClose();
  };

  if (selectedDevPath && props?.componentMap[selectedDevPath]) {
    const SelectedComponent = props?.componentMap[selectedDevPath];
    return (
      <SelectedComponent selectedDevPath={selectedDevPath} componentMap={props?.componentMap} setSelectedDevPath={setSelectedDevPath} {...componentProps} />
    );
  }

  const handleAddClick = () => {
    setSelectedDevPath("/sales/neworder")
  }

  return (
    <div className={classes.container} >
      <SimpleCard md={12}>
        <NewTable cols={CoHdrTable(showFormHandler)}
          data={data}
          rows={25}
          striped
          showPlusCircle={true}
          title={data.length > 0 ? `Book For Customer` : `No New Orders`}
          searchFields={searchFields}
          handleFilterClick={handleFilterClick}
          anchorEl={anchorEl}
          handleClose={handleClose}
          filters={filters}
          handleFilterChange={handleFilterChange}
          setFilters={setFilters}
          handleApplyFilter={handleApplyFilter}
          handleAddClick={handleAddClick}
          handleDealerChange={handleDealerChange}
          filterColor={filters?.fromDate ? "red":"green"}
        />
      </SimpleCard>
    </div>
  );
}

export default CoHdrSearch;

