import React, { useState, useEffect, useCallback } from 'react';

import {

  SearchCard,SimpleCard,Col,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../Components/CommonImports/CommonImports'

import Table2 from './Table/Table2';
import Table3 from './Table/Table3';
import Table4 from './Table/Table4';
import SheetDashboardTable from './Table/SheetDashboardTable';
import LocationWiseProduct from './LocationWiseProduct';


const rowWiseFields = 4;

function SheetDashboard(props) {
  const { get, post, cache,response, loading, error } = useFetch({ data: [] });

  const [initialData,setInitialData] = useState ([]);
  const [data, setData] = useState ([]);
const [data2, setData2] = useState ([]);
const [data3, setData3] = useState ([]);
const [data4, setData4] = useState ([]);
 

const loadInitialData = useCallback(async () => {
  // const { ok } = response // BAD, DO NOT DO THIS
 const loadedPalTransacton = await post(api + "/palletTransaction/palletTransaction",{random:Math.random(),"loadTime":Date().toLocaleString()});

  

  if (response.ok){
    
   
    if(loadedPalTransacton.length > 0){
          
     // const updatedPalet = loadedPalTransacton.filter(rack => !isNaN(parseFloat(rack.rackId)) || parseFloat(rack.rackId) > 0);
     const updatedPalet = loadedPalTransacton
      console.log(updatedPalet)
      setInitialData(updatedPalet)}
    
       
  }
  
      //  console.log(initialCusts)
}, [get, post, response]);

useEffect(() => {
  loadInitialData();

}, []);


/* 
useEffect(() => {
  const processedData = initialData.reduce((acc, item) => {
    const existingProductIndex = acc.findIndex(product => product.productMaster.quality === item.productMaster.quality);

    
    if (existingProductIndex !== -1) {
      acc[existingProductIndex].balanceBundles += item.balanceBundles;
      acc[existingProductIndex].balanceReams += item.balanceReams;
      acc[existingProductIndex].totalWeight = (
        (parseFloat(acc[existingProductIndex].totalWeight) || 0) + parseFloat(item.totalWeight)
      ).toFixed(2); // Format to 2 decimal places
    } else {
      acc.push({ productMaster:{quality: item.productMaster.quality}, balanceBundles: item.balanceBundles, balanceReams: item.balanceReams,  totalWeight: parseFloat(item.totalWeight).toFixed(2),totalWeight: parseFloat(item.totalWeight).toFixed(2) });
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

  // Initialize product with the first item in the sorted list, if available
  if (orderedByQuality.length > 0) {
    productIinit(orderedByQuality[0]);
  }

}, [initialData]);
 */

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
          productId:item.productId,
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
      productIinit(orderedByQuality[0]);
    }
  }
}, [initialData]);

const productIinit = (props) => {

  const filteredData = initialData.filter(item => item.productMaster.quality === props.productMaster.quality);
  
  // Use reduce to aggregate by gsm
  const aggregatedData = filteredData.reduce((acc, item) => {
    const existingEntry = acc.find(entry => entry.gsm === item.gsm);
    if (existingEntry) {
      existingEntry.balanceBundles += item.balanceBundles;
      existingEntry.balanceReams += item.balanceReams;
        existingEntry.totalWeight = (
        (parseFloat(existingEntry.totalWeight) || 0) + parseFloat(item.totalWeight)
      ).toFixed(2);
      
    } else {
      acc.push({ productMaster:{quality: item.productMaster.quality}, gsm: item.gsm, balanceBundles: item.balanceBundles, balanceReams: item.balanceReams,  totalWeight: parseFloat(item.totalWeight).toFixed(2) });
    }
    return acc;
  }, []);

   // Sort the aggregated data by gsm in descending order
   const orderedByGsm = aggregatedData.sort((a, b) => a.gsm - b.gsm);
   // Set the processed data to state
   setData2(orderedByGsm); 

  gsmInit(orderedByGsm[0])
}

const gsmInit =(rowData)=>{

  // Filter initialData for the selected productName and gsm
  const filteredData = initialData.filter(item => item.productMaster.quality === rowData.productMaster.quality && item.gsm === rowData.gsm);
  
  
  // Use reduce to aggregate by sizeA and sizeB
  const aggregatedData = filteredData.reduce((acc, item) => {
    const existingEntry = acc.find(entry => entry.sizeA === item.sizeA && entry.sizeB === item.sizeB);
    if (existingEntry) {
      existingEntry.balanceBundles += item.balanceBundles;
      existingEntry.balanceReams += item.balanceReams;
        existingEntry.totalWeight = (
        (parseFloat(existingEntry.totalWeight) || 0) + parseFloat(item.totalWeight)
      ).toFixed(2);
    } else {
      acc.push({ productMaster:{quality: item.productMaster.quality}, gsm: item.gsm, sizeA: item.sizeA, sizeB: item.sizeB, balanceBundles: item.balanceBundles, balanceReams: item.balanceReams,  totalWeight: parseFloat(item.totalWeight).toFixed(2) });
    }
    return acc;
  }, []);
 
 // Sort the aggregated data by sizeA and sizeB in ascending order
 const orderedBySize = aggregatedData.sort((a, b) => {
  if (a.sizeA === b.sizeA) {
    return a.sizeB - b.sizeB;
  }
  return a.sizeA - b.sizeA;
});

// Set the processed data to state
setData3(orderedBySize);
  sizeInit(orderedBySize[0])
}

  const sizeInit =(rowData)=>{
// Filter initialData for the selected productName, gsm, sizeA, and sizeB
const filteredData = initialData.filter(item => 
  item.productMaster.quality === rowData.productMaster.quality && 
  item.gsm === rowData.gsm && 
  item.sizeA === rowData.sizeA && 
  item.sizeB === rowData.sizeB
);

// Use reduce to aggregate by palletNumber, loadingDate, and rackno
const aggregatedData = filteredData.reduce((acc, item) => {
  const existingEntry = acc.find(entry => 
    entry.palletMaster.palletNumber === item.palletMaster.palletNumber &&
    entry.mafDate === item.mafDate &&
    entry.rackMaster?.rackNumber === item.rackMaster?.rackNumber
  );
  if (existingEntry) {
    existingEntry.balanceBundles += item.balanceBundles;
    existingEntry.balanceReams += item.balanceReams;
      existingEntry.totalWeight = (
        (parseFloat(existingEntry.totalWeight) || 0) + parseFloat(item.totalWeight)
      ).toFixed(2);
  } else {
    acc.push({ 
      productMaster:{quality: item.productMaster.quality},
      gsm: item.gsm, 
      sizeA: item.sizeA, 
      sizeB: item.sizeB,
      mafDate: item.mafDate,
      palletMaster:{palletNumber:item.palletMaster.palletNumber}, 
      loadingDate: item.loadingDate, 
      rackMaster:{rackNumber:item.rackMaster?.rackNumber},
      balanceBundles: item.balanceBundles, balanceReams: item.balanceReams,  totalWeight: parseFloat(item.totalWeight).toFixed(2) 
    });
  }
  return acc;
}, []);

 // Sort the aggregated data by mafDate in ascending order
 const orderedByMafDate = aggregatedData.sort((a, b) => new Date(a.mafDate) - new Date(b.mafDate));
 // Set the processed data to state
 setData4(orderedByMafDate);
  }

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


  const actions = ["productName","gsm","size","location"];
  const showFormHandler = (rowData, action) => async() => {
    if(action==="productName"){
    // Filter initialData for the selected productName
    const filteredData = initialData.filter(item => item.productMaster.quality === rowData.productMaster.quality);
  
    // Use reduce to aggregate by gsm
    const aggregatedData = filteredData.reduce((acc, item) => {
      const existingEntry = acc.find(entry => entry.gsm === item.gsm);
      if (existingEntry) {
        existingEntry.balanceBundles += item.balanceBundles;
        existingEntry.balanceReams += item.balanceReams;
          existingEntry.totalWeight = (
        (parseFloat(existingEntry.totalWeight) || 0) + parseFloat(item.totalWeight)
      ).toFixed(2);
        
      } else {
        acc.push({ productMaster:{quality: item.productMaster.quality}, gsm: item.gsm, balanceBundles: item.balanceBundles, balanceReams: item.balanceReams,  totalWeight: parseFloat(item.totalWeight).toFixed(2)  });
      }
      return acc;
    }, []);
  
    // Sort the aggregated data by gsm in descending order
  const orderedByGsm = aggregatedData.sort((a, b) => a.gsm - b.gsm);
    // Set the processed data to state
    setData2(orderedByGsm); 
    setData3([])
    setData4([])
  } else if(action==="gsm") {
    // Filter initialData for the selected productName and gsm
    const filteredData = initialData.filter(item => item.productMaster.quality === rowData.productMaster.quality && item.gsm === rowData.gsm);
  
  
   // Use reduce to aggregate by sizeA and sizeB
   const aggregatedData = filteredData.reduce((acc, item) => {
     const existingEntry = acc.find(entry => entry.sizeA === item.sizeA && entry.sizeB === item.sizeB);
     if (existingEntry) {
       existingEntry.balanceBundles += item.balanceBundles;
       existingEntry.balanceReams += item.balanceReams;
         existingEntry.totalWeight = (
        (parseFloat(existingEntry.totalWeight) || 0) + parseFloat(item.totalWeight)
      ).toFixed(2);
       
     } else {
       acc.push({ productMaster:{quality: item.productMaster.quality}, gsm: item.gsm, sizeA: item.sizeA, sizeB: item.sizeB, balanceBundles: item.balanceBundles, balanceReams: item.balanceReams,  totalWeight: parseFloat(item.totalWeight).toFixed(2)  });
     }
     return acc;
   }, []);
  
  // Sort the aggregated data by sizeA and sizeB in ascending order
  const orderedBySize = aggregatedData.sort((a, b) => {
    if (a.sizeA === b.sizeA) {
      return a.sizeB - b.sizeB;
    }
    return a.sizeA - b.sizeA;
  });

  // Set the processed data to state
  setData3(orderedBySize);
   setData4([])
    } else if(action === "size") {
      // Filter initialData for the selected productName, gsm, sizeA, and sizeB
      const filteredData = initialData.filter(item => 
        item.productMaster.quality === rowData.productMaster.quality && 
        item.gsm === rowData.gsm && 
        item.sizeA === rowData.sizeA && 
        item.sizeB === rowData.sizeB
      );
  
      // Use reduce to aggregate by palletNumber, loadingDate, and rackno
      const aggregatedData = filteredData.reduce((acc, item) => {
        console.log("item.palletMaster.palletNumber",item.palletMaster.palletNumber)
        const existingEntry = acc.find(entry => 
          entry.palletMaster.palletNumber === item.palletMaster.palletNumber &&
          entry.mafDate === item.mafDate &&
          entry.rackMaster?.rackNumber === item.rackMaster?.rackNumber
        );
        if (existingEntry) {
          existingEntry.balanceBundles += item.balanceBundles;
          existingEntry.balanceReams += item.balanceReams;
            existingEntry.totalWeight = (
        (parseFloat(existingEntry.totalWeight) || 0) + parseFloat(item.totalWeight)
      ).toFixed(2);
          
        } else {
          acc.push({ 
            productMaster:{quality: item.productMaster.quality},
            gsm: item.gsm, 
            sizeA: item.sizeA, 
            sizeB: item.sizeB,
            palletMaster:{palletNumber:item.palletMaster.palletNumber}, 
            mafDate: item.mafDate, 
            rackMaster:{rackNumber:item.rackMaster?.rackNumber}, 
            balanceBundles: item.balanceBundles, balanceReams: item.balanceReams,  totalWeight: parseFloat(item.totalWeight).toFixed(2)  
          });
        }
        return acc;
      }, []);
  // Sort the aggregated data by mafDate in ascending order
  const orderedByMafDate = aggregatedData.sort((a, b) => new Date(a.mafDate) - new Date(b.mafDate));
      // Set the processed data to state
      setData4(orderedByMafDate);
    }else if(action === "location") {
      // Filter initialData for the selected productName, gsm, sizeA, and sizeB
      const loadedPalTransacton = await post(api + "/palletTransaction/groupByLocation",{random:Math.random(),"loadTime":Date().toLocaleString(),productId:rowData.productId});
console.log("rowdata",rowData)
console.log("rowdata",loadedPalTransacton)
  if(response.ok){
    // After aggregation is completed, dispatch the action
    console.log("loadedPalTransacton",loadedPalTransacton)
    dispatch(
      modalActions.showModalHandler({
       
        // modalWidth: '24%',
        // modalLeft: '38%',
        selectedForm: (
          <LocationWiseProduct
            onCancel={()=>dispatch(modalActions.hideModalHandler())}
          
            aggregatedData={loadedPalTransacton}
        
          />
        ),
        showModal: true,
      })
    );
  }
      
    
  }
  };
  

  const template = {
    
    fields: [
      {
        title: "Unit",
        type: "select",
        name: "unit",
        contains: "select",
      options:[
        {value: "",label:"select"},
            {value:"PM 1",label:"PM 1"},
            {value:"PM 2",label:"PM 2"},
            {value:"PM 3",label:"PM 3"},
            {value:"PM 4",label:"PM 4"},
            {value:"PM 5",label:"PM 5"},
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
  }
  
  
  return (
    <div className={classes.container} >

<SearchCard
        title="Sheet Dashboard"
        buttonName="Unit"
      
      
      >
      </SearchCard>
            <SimpleCard md={12}>
            <Row>
          <Col md={6}>
            <br></br><br></br>
           <SimpleCard>
            <Table cols={SheetDashboardTable(showFormHandler, actions)}
              data={data}
              rows={25}
              striped
              
            /></SimpleCard>
          </Col>
      
          <Col md={6}>
           <SearchCard title={` Product-${data2[0]?.productMaster.quality ?? "N/A"} `}
        buttonName=""
        bottonShow={true}
           >
            <Table  cols={Table2(showFormHandler, actions)}
              data={data2}
              rows={25}
              striped
            /></SearchCard>
          </Col>
        </Row>
         </SimpleCard>
       
       
        

<SimpleCard md={12}>
              <Row >
               

          <Col md={6}>
            <SearchCard title={` GSM ${data3[0]?.gsm ?? "N/A"} `}
        buttonName=""
        bottonShow={true}>
<Table cols={Table3(showFormHandler, actions)}
          data={data3} 
          rows={10}
          striped
          
          /> </SearchCard> </Col>
           
          <Col md={6}>
         <SearchCard title={`Size A ${data4[0]?.sizeA ?? "N/A"} -  Size B ${data4[0]?.sizeB ?? "N/A"}`}

        buttonName=""
        bottonShow={true}>
            
<Table cols={Table4(showFormHandler, actions)}
          data={data4} 
          rows={10}
          striped
          
          /></SearchCard>
          </Col>
          
          </Row> 
          
      </SimpleCard>
    </div>
  );
}

export default SheetDashboard;


