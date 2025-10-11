import React, { useState, useEffect, useCallback } from 'react';
import {

  SearchCard,SimpleCard,Col,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../Components/CommonImports/CommonImports'
import ReelDashboardTable from './Table/ReelDashboardTable';
import Table2 from './Table/Table2';
import Table3 from './Table/Table3';
import Table4 from './Table/Table4';

const rowWiseFields = 4;

function ReelDashboard(props) {
 
  const { get, post, cache,response, loading, error } = useFetch({ data: [] });

  const [initialData,setInitialData] = useState ([]);
  const [data, setData] = useState([]);
  const [data2, setData2] = useState([]);
  const [data3, setData3] = useState([]);
  const [data4, setData4] = useState([]);

 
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
    const loadedPalTransacton = await post(api + "/reelTransaction/reelTransaction",{random:Math.random(),"loadTime":Date().toLocaleString()});
  
    if (response.ok){
      
     
      if(loadedPalTransacton.length > 0){
      
        setInitialData(loadedPalTransacton)}
      
         
    }
    
        //  console.log(initialCusts)
  }, [get, post, response]);
  
  useEffect(() => {
    loadInitialData();
  
  }, []);

  
useEffect(() => {
  const processedData = initialData.reduce((acc, item) => {
    const existingProductIndex = acc.findIndex(product => product.productMaster.quality === item.productMaster.quality);

    
    if (existingProductIndex !== -1) {
      acc[existingProductIndex].weight += item.weight;
    } else {
      acc.push({ productMaster:{quality: item.productMaster.quality}, weight: item.weight });
    }
    return acc;
  }, []);

  setData(processedData);
  productIinit(processedData[0])

}, [initialData]);


const productIinit = (props) => {

  const filteredData = initialData.filter(item => item.productMaster.quality === props.productMaster.quality);
  
  // Use reduce to aggregate by gsm
  const aggregatedData = filteredData.reduce((acc, item) => {
    const existingEntry = acc.find(entry => entry.gsm === item.gsm);
    if (existingEntry) {
      existingEntry.weight += item.weight;
    } else {
      acc.push({ productMaster:{quality: item.productMaster.quality}, gsm: item.gsm, weight: item.weight });
    }
    return acc;
  }, []);

  // Set the processed data to state
  setData2(aggregatedData); 

  gsmInit(aggregatedData[0])
}

const gsmInit =(rowData)=>{

  // Filter initialData for the selected productName and gsm
  const filteredData = initialData.filter(item => item.productMaster.quality === rowData.productMaster.quality && item.gsm === rowData.gsm);
  
  
  // Use reduce to aggregate by sizeA and sizeB
  const aggregatedData = filteredData.reduce((acc, item) => {
    const existingEntry = acc.find(entry => entry.sizeA === item.sizeA);
    if (existingEntry) {
      existingEntry.weight += item.weight;
    } else {
      acc.push({ productMaster:{quality: item.productMaster.quality}, gsm: item.gsm, sizeA: item.sizeA, weight: item.weight });
    }
    return acc;
  }, []);
 
  // Set the processed data to state
  setData3(aggregatedData);
  sizeInit(aggregatedData[0])
}

const sizeInit =(rowData)=>{
  // Filter initialData for the selected productName, gsm, sizeA, and sizeB
  const filteredData = initialData.filter(item => 
    item.productMaster.quality === rowData.productMaster.quality && 
    item.gsm === rowData.gsm && 
    item.sizeA === rowData.sizeA
  );
  
  // Use reduce to aggregate by palletNumber, loadingDate, and rackno
  const aggregatedData = filteredData.reduce((acc, item) => {
    const existingEntry = acc.find(entry => 
      entry.mafDate === item.mafDate &&
      entry.reelNumber === item.reelNumber &&
      entry.locationMaster?.locationName === item.locationMaster?.locationName &&
      entry.zoneMaster?.zoneName === item.zoneMaster?.zoneName
      
    );
    if (existingEntry) {
      existingEntry.weight += item.weight;
    } else {
      acc.push({ 
        sizeA: item.sizeA,
        mafDate: item.mafDate,
        reelNumber: item.reelNumber,
        locationMaster:{locationName:item.locationMaster?.locationName}, 
        zoneMaster:{zoneName:item.zoneMaster?.zoneName},
        weight: item.weight 
      });
    }
    return acc;
  }, []);
  
  // Set the processed data to state
     setData4(aggregatedData);
    }
  

    const actions = ["productName","gsm",'size'];
  const showFormHandler = (rowData, action) => () => {
    if(action==="productName"){
      const filteredData = initialData.filter(item => item.productMaster.quality === rowData.productMaster.quality);
  
  // Use reduce to aggregate by gsm
  const aggregatedData = filteredData.reduce((acc, item) => {
    const existingEntry = acc.find(entry => entry.gsm === item.gsm);
    if (existingEntry) {
      existingEntry.weight += item.weight;
    } else {
      acc.push({ productMaster:{quality: item.productMaster.quality}, gsm: item.gsm, weight: item.weight });
    }
    return acc;
  }, []);

  // Set the processed data to state
  setData2(aggregatedData); 
  setData3([])
    setData4([])
  } else if(action==="gsm") {
// Filter initialData for the selected productName and gsm
const filteredData = initialData.filter(item => item.productMaster.quality === rowData.productMaster.quality && item.gsm === rowData.gsm);
  
  
// Use reduce to aggregate by sizeA and sizeB
const aggregatedData = filteredData.reduce((acc, item) => {
  const existingEntry = acc.find(entry => entry.sizeA === item.sizeA);
  if (existingEntry) {
    existingEntry.weight += item.weight;
  } else {
    acc.push({ productMaster:{quality: item.productMaster.quality}, gsm: item.gsm, sizeA: item.sizeA, weight: item.weight });
  }
  return acc;
}, []);

// Set the processed data to state
setData3(aggregatedData);
setData4([])
} else if(action === "size") {


  // Filter initialData for the selected productName, gsm, sizeA, and sizeB
  const filteredData = initialData.filter(item => 
    item.productMaster.quality === rowData.productMaster.quality && 
    item.gsm === rowData.gsm && 
    item.sizeA === rowData.sizeA
  );
  
  // Use reduce to aggregate by palletNumber, loadingDate, and rackno
  const aggregatedData = filteredData.reduce((acc, item) => {
    const existingEntry = acc.find(entry => 
      entry.mafDate === item.mafDate &&
      entry.reelNumber === item.reelNumber &&
      entry.locationMaster?.locationName === item.locationMaster?.locationName &&
      entry.zoneMaster?.zoneName === item.zoneMaster?.zoneName
      
    );
    if (existingEntry) {
      existingEntry.weight += item.weight;
    } else {
      acc.push({ 
        sizeA: item.sizeA,
        mafDate: item.mafDate,
        reelNumber: item.reelNumber,
        locationMaster:{locationName:item.locationMaster?.locationName}, 
        zoneMaster:{zoneName:item.zoneMaster?.zoneName},
        weight: item.weight 
      });
    }
    return acc;
  }, []);
  
  // Set the processed data to state
     setData4(aggregatedData);

}
  };


  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  }

  function onSubmit(values) {
    console.log(values);
  }


  return (
    <div className={classes.container}>
       <SearchCard
        title="Reel Dashboard"
        buttonName="Unit"
      
      
      >
        
        
      </SearchCard>

      <SimpleCard md={12}>
        <Row>
          <Col md={6}>
            <br></br><br></br><br></br>
           <SimpleCard>
              <Table  cols={ReelDashboardTable(showFormHandler, actions)}
                data={data}
                rows={10}
                striped
                
              /></SimpleCard>
           
          </Col>

          <Col md={6}>
          <br></br>
            <SearchCard title={` Product-${data2[0]?.productMaster.quality ?? "N/A"} `}
              buttonName=""
       
              bottonShow={true}>
              <Table className="styled-table" cols={Table2(showFormHandler, actions)}
                data={data2}
                rows={10}
                striped
                
              />
            </SearchCard>
          </Col>
        </Row>
      </SimpleCard>


      <SimpleCard md={12}>
        <Row>
          <Col md={6}>
            <SearchCard title={` GSM ${data3[0]?.gsm ?? "N/A"} `}
             buttonName=""
             bottonShow={true}>
              <Table className="styled-table" cols={Table3(showFormHandler, actions)}
                data={data3}
                rows={10}
                striped
                
              />
            </SearchCard>
          </Col>

          <Col md={6}>
            <SearchCard title={`Size A ${data4[0]?.sizeA ?? "N/A"}`}
             buttonName=""
             bottonShow={true}>
              <Table className="styled-table" cols={Table4(showFormHandler, actions)}
                data={data4}
                rows={10}
                striped
                
              />
            </SearchCard>
          </Col>
        </Row>
      </SimpleCard>
    </div>
  );
}

export default ReelDashboard;
