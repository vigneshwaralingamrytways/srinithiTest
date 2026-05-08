import React, { useState, useEffect, useCallback } from 'react';

import {

  SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../../Components/CommonImports/CommonImports'
import GrnSearchTable from './Table/GrnSearchTable';
import AddGrn from '../GrnEntry/AddGrn';
import GrnApproval from './GrnApproval';
import Csapproval from '../../../ApprovalPageCommon/Approval';
import StockInwardForm from './StockInwardForm';

import NewTable from "../../../../Components/NewTable/NewTable";








const rowWiseFields = 4;

function GrnSearch(props) {

  
  const [data, setData] = useState ([
    {
      "unit": "PM 1",
      "grnNo": "GRN001",
      "poNo": "PO12345",
      "phoneNo": "9876543210",
      "grnDate": "2024-12-10",
      "supplierName": "Supplier A",
      "supplierAddress": "12, MG Road, Bengaluru, Karnataka - 560001",
      "approval":"Partially_Approved"
    },
    {
      "unit": "PM 2",
      "grnNo": "GRN002",
      "poNo": "PO67890",
      "phoneNo": "9988776655",
      "grnDate": "2024-12-11",
      "supplierName": "Supplier B",
      "supplierAddress": "45, Anna Salai, Chennai, Tamil Nadu - 600002",
      "approval":"HO_Approved"
    },
    {
      "unit": "PM 3",
      "grnNo": "GRN003",
      "poNo": "PO11223",
      "phoneNo": "9123456789",
      "grnDate": "2024-12-12",
      "supplierName": "Supplier C",
      "supplierAddress": "78, Park Street, Kolkata, West Bengal - 700016",
      "approval":"Partially_Approved"
    },
    {
      "unit": "PM 4",
      "grnNo": "GRN004",
      "poNo": "PO44556",
      "phoneNo": "9871234560",
      "grnDate": "2024-12-13",
      "supplierName": "Supplier D",
      "supplierAddress": "101, Connaught Place, New Delhi - 110001",
      "approval":"HO_Approved"
    },
    {
      "unit": "PM 5",
      "grnNo": "GRN005",
      "poNo": "PO77889",
      "phoneNo": "9012345678",
      "grnDate": "2024-12-14",
      "supplierName": "Supplier E",
      "supplierAddress": "202, FC Road, Pune, Maharashtra - 411004",
      "approval":"Partially_Approved"
    }
  ]
  );
  const [prevWatchValues, setPrevWatchValues] = useState([]);
 const [suppliers,setSuppliers] =useState([])
 const [company,setCompany] = useState([])
 const [po,setPo] = useState([]);
const { get, post, cache,response, loading, error } = useFetch({ data: [] });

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
  const loadInitialData = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialOrders = await post(api + "/grnEntry/listAll" ,{
      "id":Math.random(),"loadTime":Date().toLocaleString()});
    const loadedsuppliers = await get(api + "/supplier/loadOptions");
    const loadedCompany =await get(api + "/company/loadOptions")
    console.log(initialOrders)
   
    if (response.ok){
      setPo(initialOrders);  
      setSuppliers([...suppliers,...loadedsuppliers])
      setCompany([...company,...loadedCompany])
    }
    
        //  console.log(initialCusts)
  }, [get, response]);

  useEffect(() => {
       loadInitialData();
    
  }, []); // componentDidMount


const  saveFunction = async (pallet)=>{

  const newTransac = await post(api+"/palletTransaction/edit"  , pallet)
 
 if (response.ok) {



   
   
   if(pallet.transactionId > 0){
     
// setData(updatedPallet);

    //
 
     dispatch(modalActions.hideModalHandler())
     AlertHandler("Pallet Transaction Updated Successfully","success")
   }else{
   //  setData([...data, newTransaction])
     dispatch(modalActions.hideModalHandler())
     AlertHandler("Pallet Transaction Created Succesfully","success")
   }
 }else{
   dispatch(modalActions.hideModalHandler())
   AlertHandler("Pallet Transaction Details Failed To Save","danger")
 } 
//  setProduct([{ value: "", label: "Select" }])
}

  const actions = ["AddGrn","approvalForm","inward"];
  const showFormHandler = (item, action) => () => {
    if (action === "AddGrn") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '84%',
            modalLeft: '11%',
                     selectedForm: (
              <AddGrn
            
              />
            ),
            showModal: true,
          })
        );
      } else  if (action == "approvalForm") {
        console.log("item",item)
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '84%',
            modalLeft: '11%',
            selectedForm: (
                <>
                  {(
                    <Csapproval
                    processName = {"Grn Entry"}
                    processId = {item.grnId}
                    approvalForm = { <GrnApproval
                      selected={item}
                    //  saveApprovalStatus={saveApproval}
                      onCancel = {() => dispatch(modalActions.hideModalHandler())}
                     // loadState={loadState}
                    ></GrnApproval>}
                      selected={item}
                    
                      onCancel = {() => dispatch(modalActions.hideModalHandler())}
                   
                    ></Csapproval>
                  ) }
                </>
            ),
            showModal: true,
          })
        );
      }else  if (action == "inward") {
        console.log("item",item)
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '92%',
            modalLeft: '6.5%',
            selectedForm: (
                <>
                  {(
                    <StockInwardForm
                    processName = {"Grn Request"}
                    processId = {1}
                   
                      selected={item}
                    
                      onCancel = {() => dispatch(modalActions.hideModalHandler())}
                   
                    ></StockInwardForm>
                  ) }
                </>
            ),
            showModal: true,
          })
        );
      }
    };
    

  const template = {
    
    fields: [
     
      {
        title: "GRN No",
        type: "text",
        name: "grnNo",
        contains: "text",
        inpprops: {
        
        },
      },{
        title: "Invoice No",
        type: "text",
        name: "grnNo",
        contains: "text",
        inpprops: {
        
        },
      },{
        title: "PO No",
        type: "text",
        name: "grnNo",
        contains: "text",
        inpprops: {
        
        },
      },{
        title: 'Supplier Name',
        type: 'select',
        name: 'supplierName',
        contains: 'Select',
        options: [
            { value: '', label: 'Select' },
          { value: 'Supplier 1', label: 'Supplier 1' },
          { value: 'Supplier 2', label: 'Supplier 2' },
          
        ]
      },
    ],
  };

  const searchTemplate = {
    heading: "search",
    fields: [
     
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
    //  validateValues(watchValues[0],watchValues[1]);
      setPrevWatchValues([...watchValues]);
    }
  }

  function onSubmit(values) {
console.log(values)
   
    searchDetails(values);
  }
  const searchDetails = async (values) => {
    if(values.clicked=="Search"){
      const orderapi ="/test/test";

    const returnObject = await post(api + orderapi, values);
    
        if(returnObject.length>0){
      setData(returnObject);
    }else{
      setData([])
    }
  }

  };
  
  
  return (
    <div className={classes.container} >

        {/* <SearchCard
        title="Search GRN Entry"
     
        buttonName=""
       
        bottonShow={true}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
         // watchFields={["palTrStatusId","unitName"]}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Search"
         
          /> </SearchCard>
            
            <SimpleCard md={12}>
<Table cols={GrnSearchTable(showFormHandler, actions)}t5
          data={po} 
          striped
          rows={10} /> 
      </SimpleCard> */}

      <NewTable
        cols={GrnSearchTable(
          showFormHandler,
          actions

        )}
        data={po}

        striped

        rows={25}
        title="Search GRN Entry"
        // showPlusCircle={true}
        // handleAddClick={showFormHandler({}, "productForm", [0, 1, 2, 3, 4])}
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

export default GrnSearch;


