import React, { useState, useEffect, useCallback } from 'react';

import {

  SearchCard,SimpleCard,Col,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../Components/CommonImports/CommonImports'

import Table2 from './Table/Table2';
import Table3 from './Table/Table3';
import AgingDashboardTable from './Table/AgingDashboardTable';
import './AgingDashboard.css';
import { FileDownload, Today } from '@mui/icons-material';

const rowWiseFields = 2;

function AgingDashboard(props) {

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
   const loadedPalTransacton = await post(api + "/palletTransaction/palletTransaction",{random:Math.random(),"loadTime":Date().toLocaleString()});

    

    if (response.ok){
      
     
      if(loadedPalTransacton.length > 0){
            
        const updatedPalet = loadedPalTransacton;
  
        console.log(updatedPalet)
        setInitialData(updatedPalet)}
      
         
    }
    
        //  console.log(initialCusts)
  }, [get, post, response]);
  
  useEffect(() => {
    loadInitialData();
  
  }, []);


  useEffect(() => {
    if (Array.isArray(initialData) && initialData.length > 0) {
      const processedData = initialData.reduce((acc, item) => {
        const existingProductIndex = acc.findIndex(product => product.productMaster.quality === item.productMaster.quality);
  
        // Handle null or NaN values for balanceReams, balanceBundles, and totalWeight
        const balanceReams = isNaN(item.balanceReams) || item.balanceReams === null ? 0 : item.balanceReams;
        const balanceBundles = isNaN(item.balanceBundles) || item.balanceBundles === null ? 0 : item.balanceBundles;
        const totalWeight = isNaN(item.totalWeight) || item.totalWeight === null ? 0 : item.totalWeight;
  
        if (existingProductIndex !== -1) {
          acc[existingProductIndex].balanceBundles += balanceBundles;
          acc[existingProductIndex].balanceReams += balanceReams;
          acc[existingProductIndex].totalWeight = (
            (parseFloat(acc[existingProductIndex].totalWeight) || 0) + totalWeight
          ).toFixed(2); // Format to 2 decimal places
        } else {
          acc.push({
            productMaster: { quality: item.productMaster.quality },
            balanceReams: balanceReams,
            balanceBundles: balanceBundles,
            totalWeight: totalWeight.toFixed(2) // Format to 2 decimal places
          });
        }
        return acc;
      }, []);
  
      
   // Sort the processed data by productMaster.quality
   const orderedByQuality = processedData.sort((a, b) => {
    // String comparison for sorting
    if (a.productMaster.quality < b.productMaster.quality) return -1;
    if (a.productMaster.quality > b.productMaster.quality) return 1;
    return 0;
  });

  // Set the processed and sorted data to state
  setData(orderedByQuality);
      // Uncomment and define productIinit if needed
      if (processedData.length > 0) {
        productInit(orderedByQuality[0]);
      }
    }
  }, [initialData]);
  
  const productInit = (rowData) => {
    // Filter initialData for the selected productName
    const filteredData = initialData.filter(item => item.productMaster.quality === rowData.productMaster.quality);
  
    // Use reduce to aggregate by gsm and other fields for the specified date ranges
    const aggregatedData = filteredData.reduce((acc, item) => {
      const existingEntry = acc.find(entry => entry.gsm === item.gsm);
      const bundlesWithinRange = getBundlesWithinRange(item, 0, 10);
  
      if (existingEntry) {
        // Accumulate values for the existing entry
        existingEntry.FirstTenDaysBundles += bundlesWithinRange.balanceBundles;
        existingEntry.FirstTenDaysReams += bundlesWithinRange.balanceReams;
        existingEntry.FirstTenDaysWeight += bundlesWithinRange.totalWeight;
  
        existingEntry.ElevenToThirtyDaysBundles += getBundlesWithinRange(item, 11, 30).balanceBundles;
        existingEntry.ElevenToThirtyDaysReams += getBundlesWithinRange(item, 11, 30).balanceReams;
        existingEntry.ElevenToThirtyDaysWeight += getBundlesWithinRange(item, 11, 30).totalWeight;
  
        existingEntry.ThirtyToFourtyfiveDaysBundles += getBundlesWithinRange(item, 31, 45).balanceBundles;
        existingEntry.ThirtyToFourtyfiveDaysReams += getBundlesWithinRange(item, 31, 45).balanceReams;
        existingEntry.ThirtyToFourtyfiveDaysWeight += getBundlesWithinRange(item, 31, 45).totalWeight;
  
        existingEntry.FourtyFiveToSixtyDaysBundles += getBundlesWithinRange(item, 46, 60).balanceBundles;
        existingEntry.FourtyFiveToSixtyDaysReams += getBundlesWithinRange(item, 46, 60).balanceReams;
        existingEntry.FourtyFiveToSixtyDaysWeight += getBundlesWithinRange(item, 46, 60).totalWeight;
  
        existingEntry.SixtyToNinetyDaysBundles += getBundlesWithinRange(item, 61, 90).balanceBundles;
        existingEntry.SixtyToNinetyDaysReams += getBundlesWithinRange(item, 61, 90).balanceReams;
        existingEntry.SixtyToNinetyDaysWeight += getBundlesWithinRange(item, 61, 90).totalWeight;
  
        existingEntry.NinetyToOneTwentyDaysBundles += getBundlesWithinRange(item, 91, 120).balanceBundles;
        existingEntry.NinetyToOneTwentyDaysReams += getBundlesWithinRange(item, 91, 120).balanceReams;
        existingEntry.NinetyToOneTwentyDaysWeight += getBundlesWithinRange(item, 91, 120).totalWeight;
  
        existingEntry.GreaterThanOneTwentyDaysBundles += getBundlesWithinRange(item, 121, null).balanceBundles;
        existingEntry.GreaterThanOneTwentyDaysReams += getBundlesWithinRange(item, 121, null).balanceReams;
        existingEntry.GreaterThanOneTwentyDaysWeight += getBundlesWithinRange(item, 121, null).totalWeight;
  
      } else {
        // Add new entry with initial values
        acc.push({
          gsm: item.gsm,
          productMaster: { quality: item.productMaster.quality },
          FirstTenDaysBundles: bundlesWithinRange.balanceBundles,
          FirstTenDaysReams: bundlesWithinRange.balanceReams,
          FirstTenDaysWeight: bundlesWithinRange.totalWeight,
  
          ElevenToThirtyDaysBundles: getBundlesWithinRange(item, 11, 30).balanceBundles,
          ElevenToThirtyDaysReams: getBundlesWithinRange(item, 11, 30).balanceReams,
          ElevenToThirtyDaysWeight: getBundlesWithinRange(item, 11, 30).totalWeight,
  
          ThirtyToFourtyfiveDaysBundles: getBundlesWithinRange(item, 31, 45).balanceBundles,
          ThirtyToFourtyfiveDaysReams: getBundlesWithinRange(item, 31, 45).balanceReams,
          ThirtyToFourtyfiveDaysWeight: getBundlesWithinRange(item, 31, 45).totalWeight,
  
          FourtyFiveToSixtyDaysBundles: getBundlesWithinRange(item, 46, 60).balanceBundles,
          FourtyFiveToSixtyDaysReams: getBundlesWithinRange(item, 46, 60).balanceReams,
          FourtyFiveToSixtyDaysWeight: getBundlesWithinRange(item, 46, 60).totalWeight,
  
          SixtyToNinetyDaysBundles: getBundlesWithinRange(item, 61, 90).balanceBundles,
          SixtyToNinetyDaysReams: getBundlesWithinRange(item, 61, 90).balanceReams,
          SixtyToNinetyDaysWeight: getBundlesWithinRange(item, 61, 90).totalWeight,
  
          NinetyToOneTwentyDaysBundles: getBundlesWithinRange(item, 91, 120).balanceBundles,
          NinetyToOneTwentyDaysReams: getBundlesWithinRange(item, 91, 120).balanceReams,
          NinetyToOneTwentyDaysWeight: getBundlesWithinRange(item, 91, 120).totalWeight,
  
          GreaterThanOneTwentyDaysBundles: getBundlesWithinRange(item, 121, null).balanceBundles,
          GreaterThanOneTwentyDaysReams: getBundlesWithinRange(item, 121, null).balanceReams,
          GreaterThanOneTwentyDaysWeight: getBundlesWithinRange(item, 121, null).totalWeight
        });
      }
      return acc;
    }, []);
  
    // Format the totalWeight values to two decimal places
    const formattedAggregatedData = aggregatedData.map(entry => ({
      ...entry,
      FirstTenDaysWeight: parseFloat(entry.FirstTenDaysWeight).toFixed(2),
      ElevenToThirtyDaysWeight: parseFloat(entry.ElevenToThirtyDaysWeight).toFixed(2),
      ThirtyToFourtyfiveDaysWeight: parseFloat(entry.ThirtyToFourtyfiveDaysWeight).toFixed(2),
      FourtyFiveToSixtyDaysWeight: parseFloat(entry.FourtyFiveToSixtyDaysWeight).toFixed(2),
      SixtyToNinetyDaysWeight: parseFloat(entry.SixtyToNinetyDaysWeight).toFixed(2),
      NinetyToOneTwentyDaysWeight: parseFloat(entry.NinetyToOneTwentyDaysWeight).toFixed(2),
      GreaterThanOneTwentyDaysWeight: parseFloat(entry.GreaterThanOneTwentyDaysWeight).toFixed(2)
    }));

    // Sort the aggregated data by gsm in descending order
   const orderedByGsm = formattedAggregatedData.sort((a, b) => a.gsm - b.gsm);
   // Set the processed data to state
   
  
    // Set the processed data to state
    setData2(orderedByGsm);
    gsmInit(orderedByGsm[0]);
  }
  const gsmInit =async(rowData)=>{

     // Filter initialData for the selected productName and gsm
     const filteredData = initialData.filter(item => item.productMaster.quality === rowData.productMaster.quality && item.gsm === rowData.gsm);
     console.log("filteredData",filteredData)
         // Further filter the data based on the date range
         const allArrayofData = await getallDatas(filteredData, 0, 10);
     
         const orderedBySize = allArrayofData.sort((a, b) => {
          if (a.sizeA === b.sizeA) {
            return a.sizeB - b.sizeB;
          }
          return a.sizeA - b.sizeA;
        });
        
        // Set the processed data to state
        setData3(orderedBySize);
  }

  const actions = ["productName","gsmDaysBundles",'size'];
  const showFormHandler = (rowData, action, startDays, endDays) => async () => {
    if (action === "productName") {
      // Filter initialData for the selected productName
      const filteredData = initialData.filter(item => item.productMaster.quality === rowData.productMaster.quality);
    
      // Use reduce to aggregate by gsm and balanceBundles and balanceReams for the specified date ranges
      // Use reduce to aggregate by gsm and other fields for the specified date ranges
    const aggregatedData = filteredData.reduce((acc, item) => {
      const existingEntry = acc.find(entry => entry.gsm === item.gsm);
      const bundlesWithinRange = getBundlesWithinRange(item, 0, 10);
  
      if (existingEntry) {
        // Accumulate values for the existing entry
        existingEntry.FirstTenDaysBundles += bundlesWithinRange.balanceBundles;
        existingEntry.FirstTenDaysReams += bundlesWithinRange.balanceReams;
        existingEntry.FirstTenDaysWeight += bundlesWithinRange.totalWeight;
  
        existingEntry.ElevenToThirtyDaysBundles += getBundlesWithinRange(item, 11, 30).balanceBundles;
        existingEntry.ElevenToThirtyDaysReams += getBundlesWithinRange(item, 11, 30).balanceReams;
        existingEntry.ElevenToThirtyDaysWeight += getBundlesWithinRange(item, 11, 30).totalWeight;
  
        existingEntry.ThirtyToFourtyfiveDaysBundles += getBundlesWithinRange(item, 31, 45).balanceBundles;
        existingEntry.ThirtyToFourtyfiveDaysReams += getBundlesWithinRange(item, 31, 45).balanceReams;
        existingEntry.ThirtyToFourtyfiveDaysWeight += getBundlesWithinRange(item, 31, 45).totalWeight;
  
        existingEntry.FourtyFiveToSixtyDaysBundles += getBundlesWithinRange(item, 46, 60).balanceBundles;
        existingEntry.FourtyFiveToSixtyDaysReams += getBundlesWithinRange(item, 46, 60).balanceReams;
        existingEntry.FourtyFiveToSixtyDaysWeight += getBundlesWithinRange(item, 46, 60).totalWeight;
  
        existingEntry.SixtyToNinetyDaysBundles += getBundlesWithinRange(item, 61, 90).balanceBundles;
        existingEntry.SixtyToNinetyDaysReams += getBundlesWithinRange(item, 61, 90).balanceReams;
        existingEntry.SixtyToNinetyDaysWeight += getBundlesWithinRange(item, 61, 90).totalWeight;
  
        existingEntry.NinetyToOneTwentyDaysBundles += getBundlesWithinRange(item, 91, 120).balanceBundles;
        existingEntry.NinetyToOneTwentyDaysReams += getBundlesWithinRange(item, 91, 120).balanceReams;
        existingEntry.NinetyToOneTwentyDaysWeight += getBundlesWithinRange(item, 91, 120).totalWeight;
  
        existingEntry.GreaterThanOneTwentyDaysBundles += getBundlesWithinRange(item, 121, null).balanceBundles;
        existingEntry.GreaterThanOneTwentyDaysReams += getBundlesWithinRange(item, 121, null).balanceReams;
        existingEntry.GreaterThanOneTwentyDaysWeight += getBundlesWithinRange(item, 121, null).totalWeight;
  
      } else {
        // Add new entry with initial values
        acc.push({
          gsm: item.gsm,
          productMaster: { quality: item.productMaster.quality },
          FirstTenDaysBundles: bundlesWithinRange.balanceBundles,
          FirstTenDaysReams: bundlesWithinRange.balanceReams,
          FirstTenDaysWeight: bundlesWithinRange.totalWeight,
  
          ElevenToThirtyDaysBundles: getBundlesWithinRange(item, 11, 30).balanceBundles,
          ElevenToThirtyDaysReams: getBundlesWithinRange(item, 11, 30).balanceReams,
          ElevenToThirtyDaysWeight: getBundlesWithinRange(item, 11, 30).totalWeight,
  
          ThirtyToFourtyfiveDaysBundles: getBundlesWithinRange(item, 31, 45).balanceBundles,
          ThirtyToFourtyfiveDaysReams: getBundlesWithinRange(item, 31, 45).balanceReams,
          ThirtyToFourtyfiveDaysWeight: getBundlesWithinRange(item, 31, 45).totalWeight,
  
          FourtyFiveToSixtyDaysBundles: getBundlesWithinRange(item, 46, 60).balanceBundles,
          FourtyFiveToSixtyDaysReams: getBundlesWithinRange(item, 46, 60).balanceReams,
          FourtyFiveToSixtyDaysWeight: getBundlesWithinRange(item, 46, 60).totalWeight,
  
          SixtyToNinetyDaysBundles: getBundlesWithinRange(item, 61, 90).balanceBundles,
          SixtyToNinetyDaysReams: getBundlesWithinRange(item, 61, 90).balanceReams,
          SixtyToNinetyDaysWeight: getBundlesWithinRange(item, 61, 90).totalWeight,
  
          NinetyToOneTwentyDaysBundles: getBundlesWithinRange(item, 91, 120).balanceBundles,
          NinetyToOneTwentyDaysReams: getBundlesWithinRange(item, 91, 120).balanceReams,
          NinetyToOneTwentyDaysWeight: getBundlesWithinRange(item, 91, 120).totalWeight,
  
          GreaterThanOneTwentyDaysBundles: getBundlesWithinRange(item, 121, null).balanceBundles,
          GreaterThanOneTwentyDaysReams: getBundlesWithinRange(item, 121, null).balanceReams,
          GreaterThanOneTwentyDaysWeight: getBundlesWithinRange(item, 121, null).totalWeight
        });
      }
      return acc;
    }, []);
  
    // Format the totalWeight values to two decimal places
    const formattedAggregatedData = aggregatedData.map(entry => ({
      ...entry,
      FirstTenDaysWeight: parseFloat(entry.FirstTenDaysWeight).toFixed(2),
      ElevenToThirtyDaysWeight: parseFloat(entry.ElevenToThirtyDaysWeight).toFixed(2),
      ThirtyToFourtyfiveDaysWeight: parseFloat(entry.ThirtyToFourtyfiveDaysWeight).toFixed(2),
      FourtyFiveToSixtyDaysWeight: parseFloat(entry.FourtyFiveToSixtyDaysWeight).toFixed(2),
      SixtyToNinetyDaysWeight: parseFloat(entry.SixtyToNinetyDaysWeight).toFixed(2),
      NinetyToOneTwentyDaysWeight: parseFloat(entry.NinetyToOneTwentyDaysWeight).toFixed(2),
      GreaterThanOneTwentyDaysWeight: parseFloat(entry.GreaterThanOneTwentyDaysWeight).toFixed(2)
    }));
  
    
    // Sort the aggregated data by gsm in descending order
   const orderedByGsm = formattedAggregatedData.sort((a, b) => a.gsm - b.gsm);
   
   
  
    // Set the processed data to state
    setData2(orderedByGsm);
      setData3([]);
    }else if (action === "gsmDaysBundles") {
      // Filter initialData for the selected productName and gsm
      const filteredData = initialData.filter(item => item.productMaster.quality === rowData.productMaster.quality && item.gsm === rowData.gsm);
  console.log("filteredData",filteredData)
      // Further filter the data based on the date range
      const allArrayofData = await getallDatas(filteredData, startDays, endDays);
      setTitleDay({"startDay":startDays,"endDay":endDays})
      // Sort the aggregated data by sizeA and sizeB in ascending order
 const orderedBySize = allArrayofData.sort((a, b) => {
  if (a.sizeA === b.sizeA) {
    return a.sizeB - b.sizeB;
  }
  return a.sizeA - b.sizeA;
});

// Set the processed data to state
setData3(orderedBySize);
    }
  };
  
  // Helper function to get bundles, reams, and weight within a specific date range
const getBundlesWithinRange = (item, startDaysAgo, endDaysAgo) => {
  const today = new Date();
  const startDate = new Date(today);
  let endDate = new Date(today);

  // Adjust the startDate and endDate based on the range
  if (endDaysAgo === null) {
    // For the "greater than 121 days" condition, we only adjust the startDate and ignore endDate
    startDate.setDate(today.getDate() - startDaysAgo);
    endDate = null; // No end date for 121+ range
  } else {
    // For other ranges, set the start and end dates accordingly
    startDate.setDate(today.getDate() - endDaysAgo);
    endDate.setDate(today.getDate() - startDaysAgo);
  }

  const mafDate = new Date(item.mafDate);
  let balanceBundles = 0;
  let balanceReams = 0;
  let totalWeight = 0;

  // Check if the item falls within the date range
  if (endDate) {
    // For ranges that have both start and end dates
    if (mafDate >= startDate && mafDate <= endDate) {
      balanceBundles = item.balanceBundles || 0;
      balanceReams = isNaN(item.balanceReams) || item.balanceReams === null ? 0 : item.balanceReams;
      totalWeight = isNaN(item.totalWeight) || item.totalWeight === null ? 0 : item.totalWeight;
    }
  } else {
    // For the "greater than 121 days" range, we only check if mafDate is <= startDate
    if (mafDate <= startDate) {
      balanceBundles = item.balanceBundles || 0;
      balanceReams = isNaN(item.balanceReams) || item.balanceReams === null ? 0 : item.balanceReams;
      totalWeight = isNaN(item.totalWeight) || item.totalWeight === null ? 0 : item.totalWeight;
    }
  }

  return { balanceBundles, balanceReams, totalWeight };
};


  /* // Helper function to get bundles, reams, and weight within a specific date range
  const getBundlesWithinRange = (item, startDaysAgo, endDaysAgo) => {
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
    let balanceBundles = 0;
    let balanceReams = 0;
    let totalWeight = 0;
  
    if (endDate) {
      if (mafDate >= startDate && mafDate <= endDate) {
        balanceBundles = item.balanceBundles || 0;
        balanceReams = isNaN(item.balanceReams) || item.balanceReams === null ? 0 : item.balanceReams;
        totalWeight = isNaN(item.totalWeight) || item.totalWeight === null ? 0 : item.totalWeight;
      }
    } else {
      if (mafDate <= startDate) {
        balanceBundles = item.balanceBundles || 0;
        balanceReams = isNaN(item.balanceReams) || item.balanceReams === null ? 0 : item.balanceReams;
        totalWeight = isNaN(item.totalWeight) || item.totalWeight === null ? 0 : item.totalWeight;
      }
    }
  
    return { balanceBundles, balanceReams, totalWeight };
  }; */
  
  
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
        title="Aging-Sheet Dashboard"
        buttonName="Unit"
        
      >
      
      </SearchCard>
            <SimpleCard md={12}>

              <Row >
                <Col md={5}>
               <br></br><br></br><br></br>
               <SimpleCard> 
                    
<Table cols={AgingDashboardTable(showFormHandler, actions)}
           data={data}
           rows={10}
           striped
           
         /></SimpleCard>  
         </Col>
       

          <Col md={7}>
          <SearchCard title={` Product-${data2[0]?.productMaster.quality ?? "N/A"} `}
        buttonName=""
        bottonShow={true}
           >
        
<Table cols={Table2(showFormHandler, actions)}
          data={data2} 
          rows={10}
          striped
          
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
          rows={10}
          striped
          
          /></SearchCard> </Col>
            
          </Row> 
          
      </SimpleCard>
    </div>
  );
}

export default AgingDashboard;


