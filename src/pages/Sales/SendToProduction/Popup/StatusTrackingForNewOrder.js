import React, { useState, useEffect, useCallback } from 'react';
import useFetch from 'use-http';
import * as FaIcons from 'react-icons/fa';
import classes from "../../CoDetails/StatusTracking.module.css";
import bookingImg from '../../../../images/bookingImg.jpg'
import PlannedImg from '../../../../images/PlannedImg2.png'
import ProducedImg from '../../../../images/Jumbo_roll.jpg'
import ConvertedImg from '../../../../images/Converted.jpg'
import DispatchedImg from '../../../../images/DispatchImg.png'
import Spinner from '../../../../Components/loader/Spinner';

function StatusTrackingForNewOrder({ selectedItem, changedNo }) {
  const [data, setData] = useState([]);
  const [waiting, setWaiting] = useState(false);
  const { post } = useFetch({ data: [] });

  useEffect(() => {
    loadInitialData();
  }, [changedNo]);

  const defaultSteps = [
  { status: "Booked", totalKgs: selectedItem?.quantity || 0 },
  { status: "Planned", totalKgs: 0 },
  { status: "Produced", totalKgs: 0 },
  { status: "Converted", totalKgs: 0 },
  { status: "Dispatched", totalKgs: 0 }
];

const loadInitialData = useCallback(async () => {
  setWaiting(true);
  setTimeout(() => {
     setData(defaultSteps);
  setWaiting(false);
  }, 1000);
}, [changedNo, selectedItem, post]);

//   const loadInitialData = useCallback(async () => {
//     setWaiting(true);
//     const obj = await post(`/soHdr/getAllOrderItemStatusByIndentNoAndItemCodeForCo`, {
//       ...selectedItem,
//       random: Math.random()
//     });
//     if (obj.length>0) setData([{status:"Booked",totalKgs:selectedItem?.qty},...obj].filter(p=>p.status !== "Wherehouse-FG" && p.status !== "Finished"));
//     setWaiting(false);
//   }, [changedNo, selectedItem, post]);

  // Assign default icons dynamically if your data doesn't contain them
  const getStepIcon = (status) => {
    switch(status.toLowerCase()) {
      case "booked": return <img src ={bookingImg} width={"65px"} height={"50px"} style={{borderRadius:"10px"}}/>;
      case "planned": return <img src ={PlannedImg} width={"65px"} height={"50px"} style={{borderRadius:"10px"}}/>;
      case "produced": return <img src ={ProducedImg} width={"65px"} height={"50px"} style={{borderRadius:"10px"}}/>;
      case "converted": return <img src ={ConvertedImg} width={"65px"} height={"50px"} style={{borderRadius:"10px"}}/>;
      case "dispatched": return <img src ={DispatchedImg} width={"65px"} height={"50px"} style={{borderRadius:"10px"}}/>;
      default: return <FaIcons.FaClipboardList />; // fallback icon
    }
  };

  // Assign random/light colors dynamically
  const getRandomColor = (index) => {
    const colors = ["#ff6b6b","#6bc1ff","#6bff95","#ffd36b","#c56bff","#ffa36b"];
    return colors[index % colors.length];
  };

  return (
    <>
      {waiting ? <Spinner /> : (
        <div className={classes.statusWrapper}>
          <h4 className={classes.title}>
            {`Item-${selectedItem?.product?.quality} || GSM-${selectedItem?.gsm} || SizeA-${selectedItem?.sizeA} || SizeB-${selectedItem?.sizeB}`}
          </h4>
          <div className={classes.trackingContainer}>
            {data && data.map((step, index) => {
              const active = step.totalKgs > 0;
              const color = getRandomColor(index);

              return (
                <div key={step.status} className={`${classes.step} ${classes.activeStep }`}>
                  <div className={classes.iconWrapper} >
                    {getStepIcon(step.status)}
                  </div>
                  <div className={classes.stepContent}>
                    <h5>{step.status.toUpperCase()}</h5>
                    <p className={classes.kgs}>
                      Total MT : {step.totalKgs}
                    </p>
                    {active ? <p className={classes.completed} style={{color:"green",fontWeight:"bold"}}>Completed</p> : <p>Pending</p>}
                  </div>
                  {index < data.length - 1 && <div className={classes.verticalLine}></div>}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}

export default StatusTrackingForNewOrder;