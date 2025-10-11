import React, { useState, useEffect, useCallback } from 'react';

import {

  SearchCard,SimpleCard,Col,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../Components/CommonImports/CommonImports'

import Table2 from './Table/Table2';
import Table3 from './Table/Table3';

import './AgingDashboard.css';
import AgingreelDashboardTable from './Table/AgingreelDashboardTable';

const rowWiseFields = 2;

function AgingreelDashboard(props) {

  const { get, post, cache,response, loading, error } = useFetch({ data: [] });

  const [initialData,setInitialData] = useState ([]);
  const [data, setData] = useState ([]);
const [data2, setData2] = useState ([]);
const [data3, setData3] = useState ([]);
const [titleDay,setTitleDay] = useState({"startDay":0,"endDay":10})

 
 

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


const productIinit = (rowData) => {

  // Filter initialData for the selected productName
  const filteredData = initialData.filter(item => item.productMaster.quality === rowData.productMaster.quality);
  
  // Use reduce to aggregate by gsm and weight and balanceReams for the specified date ranges
  const aggregatedData = filteredData.reduce((acc, item) => {
    const existingEntry = acc.find(entry => entry.gsm === item.gsm);
    const RealsWithinRange = getRealsWithinRange(item, 0, 10);

    if (existingEntry) {
      existingEntry.FirstTenDaysWeight += RealsWithinRange.weight;
      
      existingEntry.ElevenToThirtyDaysWeight += getRealsWithinRange(item, 11, 30).weight;
     
      existingEntry.ThirtyToFourtyfiveDaysWeight += getRealsWithinRange(item, 31, 45).weight;
     
      existingEntry.FourtyFiveToSixtyDaysWeight += getRealsWithinRange(item, 46, 60).weight;
      
      existingEntry.SixtyToNinetyDaysWeight += getRealsWithinRange(item, 61, 90).weight;
      
      existingEntry.NinetyToOneTwentyDaysWeight += getRealsWithinRange(item, 91, 120).weight;
      
      existingEntry.GreaterThanOneTwentyDaysWeight += getRealsWithinRange(item, 121, null).weight;
      
    } else {
      acc.push({
        gsm: item.gsm,
        productMaster: { quality: item.productMaster.quality },
        FirstTenDaysWeight: getRealsWithinRange(item, 0, 10).weight,
        
        ElevenToThirtyDaysWeight: getRealsWithinRange(item, 11, 30).weight,
       
        ThirtyToFourtyfiveDaysWeight: getRealsWithinRange(item, 31, 45).weight,
        
        FourtyFiveToSixtyDaysWeight: getRealsWithinRange(item, 46, 60).weight,
        
        SixtyToNinetyDaysWeight: getRealsWithinRange(item, 61, 90).weight,
        
        NinetyToOneTwentyDaysWeight: getRealsWithinRange(item, 91, 120).weight,
        
        GreaterThanOneTwentyDaysWeight: getRealsWithinRange(item, 121, null).weight,
        
      });
    }
    return acc;
  }, []);

  // Set the processed data to state
  setData2(aggregatedData);
  gsmInit(aggregatedData[0])
}


const gsmInit =async(rowData)=>{

  // Filter initialData for the selected productName and gsm
  const filteredData = initialData.filter(item => item.productMaster.quality === rowData.productMaster.quality && item.gsm === rowData.gsm);
 
      // Further filter the data based on the date range
      const allArrayofData = await getallDatas(filteredData, 0, 10);
  
      // Set the filtered data to state
      setData3(allArrayofData);
}

const actions = ["productName","gsmDaysBundles",'size'];
const showFormHandler = (rowData, action, startDays, endDays) => async () => {
    if (action === "productName") {
       // Filter initialData for the selected productName
  const filteredData = initialData.filter(item => item.productMaster.quality === rowData.productMaster.quality);
  
  // Use reduce to aggregate by gsm and weight and balanceReams for the specified date ranges
  const aggregatedData = filteredData.reduce((acc, item) => {
    const existingEntry = acc.find(entry => entry.gsm === item.gsm);
    const RealsWithinRange = getRealsWithinRange(item, 0, 10);

    if (existingEntry) {
      existingEntry.FirstTenDaysWeight += RealsWithinRange.weight;
      
      existingEntry.ElevenToThirtyDaysWeight += getRealsWithinRange(item, 11, 30).weight;
     
      existingEntry.ThirtyToFourtyfiveDaysWeight += getRealsWithinRange(item, 31, 45).weight;
     
      existingEntry.FourtyFiveToSixtyDaysWeight += getRealsWithinRange(item, 46, 60).weight;
      
      existingEntry.SixtyToNinetyDaysWeight += getRealsWithinRange(item, 61, 90).weight;
      
      existingEntry.NinetyToOneTwentyDaysWeight += getRealsWithinRange(item, 91, 120).weight;
      
      existingEntry.GreaterThanOneTwentyDaysWeight += getRealsWithinRange(item, 121, null).weight;
      
    } else {
      acc.push({
        gsm: item.gsm,
        productMaster: { quality: item.productMaster.quality },
        FirstTenDaysWeight: getRealsWithinRange(item, 0, 10).weight,
        
        ElevenToThirtyDaysWeight: getRealsWithinRange(item, 11, 30).weight,
       
        ThirtyToFourtyfiveDaysWeight: getRealsWithinRange(item, 31, 45).weight,
        
        FourtyFiveToSixtyDaysWeight: getRealsWithinRange(item, 46, 60).weight,
        
        SixtyToNinetyDaysWeight: getRealsWithinRange(item, 61, 90).weight,
        
        NinetyToOneTwentyDaysWeight: getRealsWithinRange(item, 91, 120).weight,
        
        GreaterThanOneTwentyDaysWeight: getRealsWithinRange(item, 121, null).weight,
        
      });
    }
    return acc;
  }, []);

  // Set the processed data to state
  setData2(aggregatedData);
  setData3([])
}else if (action === "gsmDaysBundles") {
  console.log("gsmDaysBundles")

  // Filter initialData for the selected productName and gsm
  const filteredData = initialData.filter(item => item.productMaster.quality === rowData.productMaster.quality && item.gsm === rowData.gsm);
  console.log("filteredData",filteredData)
      // Further filter the data based on the date range
      const allArrayofData = await getallDatas(filteredData, startDays, endDays);
      console.log("allArrayofData",allArrayofData)
      setTitleDay({"startDay":startDays,"endDay":endDays})
      // Set the filtered data to state
      setData3(allArrayofData);

    }

    };

   
    
// Helper function to get Weight within a specific date range
const getRealsWithinRange = (item, startDaysAgo, endDaysAgo) => {

    
  const today = new Date();
  const startDate = new Date(today);
  let endDate = new Date(today);
  startDate.setDate(today.getDate() - endDaysAgo);

  if (endDaysAgo === null) {
    endDate = null;
  } else {
    endDate.setDate(today.getDate() - startDaysAgo);
  }

  const mafDate = new Date(item.mafDate);
  let weight = 0;
  

  if (endDate) {
    if (mafDate >= startDate && mafDate <= endDate) {
      weight = item.weight || 0;
    
    }
  } else {
    if (mafDate <= startDate) {
      weight = item.weight || 0;
     
    }
  }
  

  return { weight };
};

 // Implement the getallDatas function
 const getallDatas = (data, startDays, endDays) => {
  // Convert the current date to a JavaScript Date object
  const currentDate = new Date();
  
  // Calculate the start and end dates for the filter range
  const startDate = new Date(currentDate);
  startDate.setDate(startDate.getDate() - endDays); // Set end date as current date minus endDays
  const endDate = new Date(currentDate);
  endDate.setDate(endDate.getDate() - startDays); // Set start date as current date minus startDays

  // Filter the data based on mafDate within the specified range
  return data.filter(item => {
    // Convert mafDate to a Date object
    const mafDate = new Date(item.mafDate);
    
    // Check if mafDate is within the specified range
    return mafDate >= startDate && mafDate <= endDate;
  });
};

  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  }
 
  
  
  return (
    <div className={classes.container} >

<SearchCard
        title="Aging-Reel Dashboard"
        buttonName="Unit"
        
      >
       
      </SearchCard>
            <SimpleCard md={12}>

              <Row >
                <Col md={5}>
               <br></br><br></br><br></br>
               <SimpleCard> 
                    
<Table cols={AgingreelDashboardTable(showFormHandler, actions)}
          data={data} 
       
          hideSNo={true} 
          hideSearchIcon={true}
         /></SimpleCard>  
         </Col>
       

          <Col md={7}>
          <SearchCard title={` Product-${data2[0]?.productMaster.quality ?? "N/A"} `}
        buttonName=""
        bottonShow={true}
           >
        
<Table cols={Table2(showFormHandler, actions)}
          data={data2} 
          striped
          hideSNo={true}
          hideSearchIcon={true}
          /> </SearchCard>
          </Col>
          </Row></SimpleCard>
        
          <SimpleCard md={12}>
            <Row>
        
        
          <Col md={12}>
          <SearchCard title={` Days - ${titleDay?.startDay ?? "N/A"} To ${titleDay?.endDay ?? "N/A"} `}
        buttonName=""
        bottonShow={true}
           >
<Table cols={Table3(showFormHandler, actions)}
          data={data3} 
          striped
          hideSNo={true}
          hideSearchIcon={true}
          /></SearchCard> </Col>
            
          </Row> 
          
      </SimpleCard>
    </div>
  );
}

export default AgingreelDashboard;


