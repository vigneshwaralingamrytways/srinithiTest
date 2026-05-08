import React, { useState, useEffect, useCallback, useReducer } from "react";
import CreateForm from "../../../Components/Forms/CreateForm";
import SearchCard from "../../../UI/cards/SearchCard";
import Modal from "../../../UI/Modal/Modal";
import OrderTable from "./PoItemsTable";
import classes from "./orders.module.css";
import Table from "../../../Components/tables/Table";
import SimpleCard from "../../../UI/cards/SimpleCard";
import { Row, Col ,Button} from "react-bootstrap";
import Alert from "react-bootstrap/Alert";
import { useSelector, useDispatch } from "react-redux";
import { modalActions } from "../../../store/modal-Slice";
import { alertActions } from "../../../store/alert-slice";
import { Fa500Px } from "react-icons/fa";
import useFetch, { Provider } from "use-http";
import api,{downloadLink} from "../../../Api";
import { render } from "@testing-library/react";
import { loadStateActions } from "../../../store/loadState-Slice";
import { orderEntryActions } from "../../../store/loadStates/orderEntry-slice";
import PDFView from "../../PurchasePages/PoSearch/ViewPo/PDFView"
import { PDFDownloadLink, PDFViewer } from '@react-pdf/renderer';
import { Link } from 'react-router-dom'
import { usePost } from 'use-http';
import { saveAs } from 'file-saver';
import { useNavigate } from "react-router-dom";
import NewTable from "../../../Components/NewTable/NewTable";

//making sure the content reloads from db

const rowWiseFields = 4;

const actions = [
  "poForm",
  "grnEntry",
  "poApproval","viewQuotes"
];
function POSearch(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [po, setPo] = useState([]);
  const [selectedItems, setSelecetedItems] = useState([]);
  const [loadState, setLoadState] = useState(Math.random());
  const [selectedChecks, setSelectedChecks] = useState(0);
  const [suppliers,setSuppliers]=useState([{ value: "0", label: "Select" }])
  const [materials,setMaterials]=useState([{ value: "0", label: "Select" }])
  const [requestNo, setRequestNo] = useState(0);
  const [company,setCompany] = useState([{ value: "", label: "Select" }])
  const [poType,setPoType] = useState()
  const [costCenter,setCostCenter] = useState([{ value: "0", label: "Select" }])
  const [matcategory,setMatcategory]=useState([{ value: "0", label: "Select" }])
  const [suppId,setSuppId]=useState(0)
  const[defaultValue,setDefaultValue]=useState({"status":"HO_Approved"});
  const [showModal, selectedForm, selectedData] = useSelector((state) => [
    state.modalProps.showModal,
    state.modalProps.selectedForm,
    state.modalProps.selectedData,
  ]);
  
  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);
  const dispatch = useDispatch();





  
  const updateItems = (item, action) => {
    if (action == "update") {
      console.log("updated from selected");
      setSelecetedItems(
        selectedItems.map((matReq) =>
          matReq.purchaseRequestId === item.purchaseRequestId ? item : matReq
        )
      );
    } else {
    }
  };

  const loadInitialData = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    // const initialOrders = await post(api + "/poMaster/listAllPoItems" ,{"id":Math.random(),"loadTime":Date().toLocaleString()});
   

    const initialOrders = await post(api + "/poMaster/searchPoItems" ,{"id":Math.random(),"loadTime":Date().toLocaleString()});
    const loadedsuppliers = await get(api + "/supplier/loadOptions");
     const loadedCompany =await get(api + "/company/loadOptions")
    const loadedcosts = await get(api + "/costCenter/loadOptions");
    const loadedCats = await get(api+"/materialCategory/loadOptions")
    const loadedmaterials = await get(api + "/material/loadOptions");
    
    if (response.ok){
     // setPo(initialOrders.length >1 ? initialOrders : []);  
      setSuppliers([...suppliers,...loadedsuppliers])
      setMaterials([...materials,...loadedmaterials])
      setCompany([...company,...loadedCompany])
      setCostCenter([...costCenter,...loadedcosts])
      setMatcategory([...matcategory,...loadedCats])
      setMaterials([...materials,...loadedmaterials])
    }
    
        //  console.log(initialCusts)
  }, [get, response]);

  useEffect(() => {
       loadInitialData();
    
  }, []); // componentDidMount

  const AlertHandler = (alertContent, alertType) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: !showAlert,
        alertMessage: alertContent,
        alertVariant: alertType,
      })
    );
  };


  const handleDownload = async (documentName) => {
    
    window.open(`${downloadLink}Generated/${documentName}`,'_blank', 'noreferrer')
  };


  const template = {
    fields: [
      {
        title: "From Date",
        type: "date",
        name: "fromDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
                },
      },  {
        title: "To Date",
        type: "date",
        name: "toDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
                },
      },
      {
        title: "Supplier",
        type: "searchSingleSelect",
        name: "supplierId",
        contains: "searchSingleSelect",
        options: suppliers,
      }, {
        title: "PO Status",
        type: "select",
        name: "status",
        contains: "Select",
        options: [
          { value: "Created", label: "Created" },
          { value: "Purchase_Approved", label: "Purchase_Approved" },
          { value: "Commercial_Approved", label: "Commercial_Approved" },
          { value: "HO_Approved", label: "Ho Approved" },
          { value: "Finance_Approved", label: "Finance_Approved" },
          { value: "Approved", label: "Approved" },
          { value: "Closed", label: "Closed" },
          { value: "Rejected", label: "Rejected" },
          { value: "Cancelled", label: "Cancelled" },
          { value: "Commercial_And_Purchase_Approved", label: "Commercial And Purchase Approved" },
          { value: "Draft_Po", label: "Draft Po" },
          { value: "Select", label: "All" },
         
        ],
      },{
        title: "Company",
        type: "select",
        name: "companyId",
        contains: "Select",
        options: company,
      },{
        title: "Cost Center",
        type: "select",
        name: "costCenter",
        contains: "Select",
        options: costCenter,
      },{
        title: "Material Category",
        type: "searchSingleSelect",
        name: "category",
        contains: "searchSingleSelect",
        options: matcategory,
      },{
        title: "Materials",
        type: "searchSingleSelect",
        name: "materialId",
        contains: "searchSingleSelect",
        options: materials,
      },
    ],
  };

  const showFormHandler = (item, action,poType) => () => {
 if (action === "grnEntry") {
      if(item.poType=="PO" || item.poType == "Jo_Purchase_Order"){
      
      }else{
       
      }
    }else if (action === "viewPo") {


     handleDownload(item.fileName)
    }
  };

  const searchDetails = async (values) => {
    //  procMaps
    //values.department = "Select"
    if(values.clicked=="Search"){
    const orderapi =  "/poMaster/searchPoItems";
    console.log(orderapi);
    const returnObject = await post(api + orderapi, values);
    console.log(returnObject);
    if(returnObject.length>0){
      setPo(returnObject);
    }else{
      setPo([])
    }
  }else{
    const orderapi = `/grnEntry/excelReport`;
      console.log(orderapi)
      const returnObject = await post(api + orderapi,values);
      if(Number(returnObject.status)!=0){
        console.log(returnObject)
        window.open(`${downloadLink}excelDownloads/FY2023/grnEntries/${returnObject.fileLocation}`,'_blank', 'noreferrer')
      }
  }
  }
  
  function onSubmit(values) {
 //   console.log(values);
    const fromDate = values.fromDate ? values.fromDate : new Date(new Date().setDate(new Date().getDate() - 30)) .toISOString().split('T')[0];
  
    values.fromDate = fromDate
    values.random = Math.random()        
    searchDetails(values)
  }

  const loadMaterials = async (category) => {
    // console.log(materialId);
     const material = await post(api + "/material/loadOptionsByCategory", {
       category: category,
     });
     if (response.ok) {
       setMaterials([{ value: "", label: "Select" },...material])
     } 
     };


  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    console.log('logged')
   if(watchValues[0]!="" && Number(watchValues[0])!==Number(suppId) && watchValues[0]!== null && watchValues[0]!== undefined
   && watchValues[0]!== 0){
    setSuppId(Number(watchValues[0]))
    loadMaterials(Number(watchValues[0]))
   }
  }


  const filterFields = ["itemName","poMaster.poNo","poMaster.supplier.supplierName"]

  return (
    <div className={classes.container}>
      {/* <SearchCard
        title="PO Items Search"
        onHeaderClick={showFormHandler({}, "add", [0, 1, 2, 3, 4])}
        bottonShow={true}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          defaultValues={defaultValue}
          watchFields={["category"]}
          onCancel={props.onCancel}
          buttonName=""
          btButtons={
            <Row className="col-12 d-flex justify-content-end">
              <Button type="submit" name="Search" variant="primary" className={classes.btn}>
                Search
              </Button>
              
              <Button variant="danger" className={classes.btn}>
                Cancel
              </Button>
            </Row>
          }
        ></CreateForm>


      </SearchCard>
      <p style={{
      fontSize: "1.6rem",
      color: "#555", // Neutral color
      marginTop: "10px", // Adds spacing above the paragraph
      textAlign: "center", // Center aligns the text
      fontStyle: "italic", // Gives a subtle emphasis
    }}>
      Please Give Any of the Above Search Fields, then Click on the Search Button.
    </p>
      <SimpleCard md={12}>
        {<Table
        filterFields={filterFields}
          cols={OrderTable(showFormHandler, actions)}
          data={po}
          rows={10}
        />}
      </SimpleCard> */}


      <NewTable
        cols={OrderTable(
          showFormHandler,
          actions

        )}
        data={po}

        striped

        rows={25}
        title="PO Items Search"
        // showPlusCircle={true}
        // handleAddClick={showFormHandler({}, "add", [0, 1, 2, 3, 4])}
        template={template}
        rowwise={rowWiseFields}
        validate={validate}
        onSubmit={onSubmit}
        
        onCancel={props.onCancel}
        buttonName="Search"
      />
    </div>
  );
}
export default POSearch;



