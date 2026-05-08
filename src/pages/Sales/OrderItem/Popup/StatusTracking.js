import React, { useState, useEffect, useCallback } from 'react';
import useFetch from 'use-http';
import Spinner from "../../../../Components/loader/Spinner";
import * as FaIcons from 'react-icons/fa';
import classes from "../../CoDetails/StatusTracking.module.css";
import api from '../../../../Api';
import bookingImg from '../../../../images/bookingImg.jpg'
import PlannedImg from '../../../../images/PlannedImg2.png'
import ProducedImg from '../../../../images/Jumbo_roll.jpg'
import ConvertedImg from '../../../../images/Converted.jpg'
import DispatchedImg from '../../../../images/DispatchImg.png'

function StatusTracking({ selectedItem, changedNo, statusOrder }) {
  const [data, setData] = useState([]);
  const [waiting, setWaiting] = useState(false);
  const { post } = useFetch({ data: [] });

  useEffect(() => {
    loadInitialData();
  }, [changedNo]);

  const loadInitialData = useCallback(async () => {
    setWaiting(true);
    const obj = await post(api + `/soHdr/getAllOrderItemStatusByIndentNoAndItemCode`, {
      ...selectedItem,
      random: Math.random()
    });
    if (obj.length>0) setData([{status:"Booked",totalKgs:selectedItem?.qty},...obj].filter(p=>p.status !== "Wherehouse-FG" && p.status !== "Finished"));
    setWaiting(false);
  }, [changedNo, selectedItem, post]);

  // Assign default icons dynamically if your data doesn't contain them
  const getStepIcon = (status) => {
    switch(status.toLowerCase()) {
       case "booked": return <img src ={bookingImg} width={"65px"} height={"50px"} style={{borderRadius:"10px"}}/>;
      case "planned": return <img src ={PlannedImg} width={"65px"} height={"50px"} style={{borderRadius:"10px"}}/>;
      case "produced": return <img src ={ProducedImg} width={"65px"} height={"50px"} style={{borderRadius:"10px"}}/>;
      case "converted": return <img src ={ConvertedImg} width={"65px"} height={"50px"} style={{borderRadius:"10px"}}/>;
      case "dispatched": return <img src ={DispatchedImg} width={"65px"} height={"50px"} style={{borderRadius:"10px"}}/>;
      default: return <FaIcons.FaClipboardList />;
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
            {`Item-${selectedItem?.itemCode} || GSM-${selectedItem?.gsm} || SizeA-${selectedItem?.slength} || SizeB-${selectedItem?.sbreath}`}
          </h4>
          <div className={classes.trackingContainer}>
            {data && data.map((step, index) => {
              const active = step.totalKgs > 0;
              const color = getRandomColor(index);

              return (
                <div key={step.status} className={`${classes.step} ${classes.activeStep }`}>
                  <div className={classes.iconWrapper} style={{ backgroundColor: color }}>
                    {getStepIcon(step.status)}
                  </div>
                  <div className={classes.stepContent}>
                    <h5>{step.status.toUpperCase()}</h5>
                   <p className={classes.kgs}>
                      Total MT: {step.status === "Booked" ? ((step.totalKgs))?.toFixed(2) :
                      //  step.status === "Converted" ? (((step.totalKgs)/1000) > (findPlannedTotalKgs/1000)?.toFixed(2) ? (findPlannedTotalKgs/1000)?.toFixed(2) : (step.totalKgs/1000)?.toFixed(2) ): 
                       (step.totalKgs/1000)?.toFixed(2)}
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

export default StatusTracking;

// import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
// import 'react-vertical-timeline-component/style.min.css';
// import classes from "../../CoDetails/StatusTracking.module.css";
// import { useCallback, useEffect, useState } from 'react';
// import useFetch from 'use-http';
// import api from '../../../../Api';
// import { Col, Row } from 'react-bootstrap';
// import Spinner from "../../../../Components/Spinner"


// function StatusTracking(props) {

//     const [data, setData] = useState([])
//     const [order, setOrder] = useState(props?.statusOrder)
//     console.log("obj====<",order)
//     const [waiting, setWaiting] = useState(false)
//     const { get, post, cache, response, loading, error } = useFetch({ data: [] });
//     useEffect(() => {
//         loadInitialData()
//     }, [props.changedNo])

//     const loadInitialData = useCallback(async () => {
//         setWaiting(true)
//         const orderItem = props?.selectedItem;
//         const obj = await post(api + `/soHdr/getAllOrderItemStatusByIndentNoAndItemCode`, { ...orderItem, "random": Math.random() })
        
//         if (obj) {
//             setData(obj);
//             setWaiting(false)
//         } else {
//             setWaiting(false)
//         }
//     }, [props.changedNo])

//     return (
//         <>
//             {waiting ? <Spinner /> : 
//              (<div className={classes.border}>
//                 <div className={classes.compactTimeline}>
//                     <Row style={{ width: "100%" }} className={classes.topReduce}>

//                         <Col md={11}>
//                             <Row style={{ width: "118.5%" }}>
//                                 <Col md={22}>
//                                     <h4 className={classes.title} width={"180%"}> {`Item-${props?.selectedItem?.itemCode} || GSM-${props?.selectedItem?.gsm} || SizeA-${props?.selectedItem?.slength} || SizeB-${props?.selectedItem?.sbreath}`}</h4>
//                                 </Col>
//                             </Row>
//                             <VerticalTimeline layout="1-column-left" className={`${classes.customLine} compact-timeline`}>
//                                 {
//                                     (() => {
//                                         const grouped = new Map();

//                                         for (const status of order) {
//                                             const groupKey = status.statusGroupCp;
//                                             const matchingItem = data.find(d => d.status === status.statusGroupCp);

//                                             if (!grouped.has(groupKey)) {
//                                                 grouped.set(groupKey, { status, item: matchingItem });
//                                             } else {
//                                                 const existing = grouped.get(groupKey);
//                                                 if (!existing.item && matchingItem) {
//                                                     grouped.set(groupKey, { status, item: matchingItem });
//                                                 }
//                                             }
                                             
//                                         }

//                                         return Array.from(grouped.values())
//                                         .filter(({status})=>status.statusGroupCp !== "Wherehouse-FG")
//                                             .map(({ status, item }) => {
//                                                 const iconColors = {
//                                                     "Booked": "green",
//                                                     "Planned": "green",
//                                                     "Produced": "green",
//                                                     "Converted": "yellow",
//                                                     "Finished": "yellow",
//                                                     "Dispatched": "grey"
//                                                 };
//                                                 const background = iconColors[status.statusGroupCp] || "lightgray";
//                                                 const textColor = background === "yellow" ? "#000" : "#fff";

//                                                 return (
//                                                     <VerticalTimelineElement
//                                                         key={status.rowId}
//                                                         contentStyle={{
//                                                             marginTop: "-22px",
//                                                             width: "99%",
//                                                             height: "70px",
//                                                             border: "none",
//                                                             boxShadow: "none",
//                                                             backgroundColor: "rgb(246, 246, 246)"
//                                                         }}
//                                                         contentArrowStyle={{ borderRight: '2px solid  rgb(246, 246, 246)' }}
//                                                         iconStyle={{
//                                                             background,
//                                                             color: textColor,
//                                                             display: 'flex',
//                                                             justifyContent: 'center',
//                                                             alignItems: 'center',
//                                                             fontSize: '22px',
//                                                             fontWeight: 'bold',
//                                                             width: '34px',
//                                                             height: '34px',
//                                                         }}
//                                                         icon={<div>{status.statusGroupCp?.charAt(0).toUpperCase()}</div>}
//                                                     >
//                                                         <div style={{
//                                                             marginTop: "-15px",
//                                                             display: "flex",
//                                                             alignItems: "center",
//                                                             gap: "5px"
//                                                         }}>
//                                                             <h5 style={{
//                                                                 color: "#DC143C",
//                                                                 fontWeight: "bold",
//                                                                 margin: 0
//                                                             }}>
//                                                                 {status?.statusGroupCp}
//                                                             </h5>
//                                                             <p style={{
//                                                                 margin: 0,
//                                                                 fontWeight: "bold",
//                                                                 fontSize: "15px"
//                                                             }}>
//                                                                 :   {status.statusGroupCp === "Booked"
//                                                                     ? `${(props?.selectedItem?.qty)*1000} Kgs`
//                                                                     : `${(item?.totalKgs)?.toFixed(2) || "0.00"} Kgs`
//                                                                 }
//                                                             </p>
//                                                         </div>
//                                                     </VerticalTimelineElement>
//                                                 );
//                                             });
//                                     })()
//                                 }
//                             </VerticalTimeline>
//                         </Col>
//                     </Row>
//                 </div>
//             </div>)
//             }
//         </>
//     )
// }

// export default StatusTracking;

// import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
// import 'react-vertical-timeline-component/style.min.css';
// import classes from "../../CoDetails/StatusTracking.module.css";
// import { useCallback, useEffect, useState } from 'react';
// import useFetch from 'use-http';
// import api from '../../../../Api';
// import { Col, Row } from 'react-bootstrap';
// import Spinner from "../../../../Components/Spinner"


// function StatusTracking(props) {

//     const [data, setData] = useState([])
//     const [order, setOrder] = useState(props?.statusOrder)
//     const [waiting,setWaiting]=useState(false)
//     const { get, post, cache, response, loading, error } = useFetch({ data: [] });
//     useEffect(() => {
//         loadInitialData()
//     }, [props.changedNo])

//     const loadInitialData = useCallback(async () => {
//         setWaiting(true)
//         const orderItem = props?.selectedItem;
//         const obj = await post(api + `/soHdr/getAllOrderItemStatusByIndentNoAndItemCode`, { ...orderItem, "random": Math.random() })
//         if (response.ok) {
//             setData(obj);
//             setWaiting(false)
//         }else{
//           setWaiting(false)
//         }
//     }, [props.changedNo])

//     return (
//         <>
//         {waiting && <Spinner/>}
//         <div className={classes.border}>
//             <div className={classes.compactTimeline}>
//                 <Row style={{ width: "100%" }} className={classes.topReduce}>

//                     <Col md={11}>
//                         <Row style={{ width: "118.5%" }}>
//                             <Col md={22}>
//                                 <h4 className={classes.title} width={"180%"}> {`Item-${props?.selectedItem?.itemCode} || GSM-${props?.selectedItem?.gsm} || SizeA-${props?.selectedItem?.slength} || SizeB-${props?.selectedItem?.sbreath}`}</h4>
//                             </Col>
//                         </Row>
//                         <VerticalTimeline layout="1-column-left" className={`${classes.customLine} compact-timeline`}>
//                             {
//                                 (() => {
//                                     const grouped = new Map();

//                                     for (const status of order) {
//                                         const groupKey = status.statusGroup;
//                                         const matchingItem = data.find(d => d.status === status.statusGroup);
                                        

//                                         if (!grouped.has(groupKey)) {
//                                             grouped.set(groupKey, { status, item: matchingItem });
//                                         } else {
//                                             const existing = grouped.get(groupKey);
//                                             if (!existing.item && matchingItem) {
//                                                 grouped.set(groupKey, { status, item: matchingItem });
//                                             }
//                                         }
//                                     }
                                  
//                                     return Array.from(grouped.values())
//                                         .map(({ status, item }) => {
//                                             const iconColors = {
//                                                 "Order":"green",
//                                                 "Deckle Matched": "green",
//                                                 "Produced": "green",
//                                                 "Re-Winded": "yellow",
//                                                 "Sheating": "yellow",
//                                                 "Wherehouse-FG": "grey",
//                                                 "Dispatched": "grey"
//                                             };

//                                             const background = iconColors[status.statusGroup] || "lightgray";
//                                             const textColor = background === "yellow" ? "#000" : "#fff";

//                                             return (
//                                                 <VerticalTimelineElement
//                                                     key={status.rowId}
//                                                     contentStyle={{
//                                                         marginTop: "-22px",
//                                                         width: "99%",
//                                                         height: "70px",
//                                                         border: "none",
//                                                         boxShadow: "none",
//                                                         backgroundColor: "rgb(246, 246, 246)"
//                                                     }}
//                                                     contentArrowStyle={{ borderRight: '2px solid  rgb(246, 246, 246)' }}
//                                                     iconStyle={{
//                                                         background,
//                                                         color: textColor,
//                                                         display: 'flex',
//                                                         justifyContent: 'center',
//                                                         alignItems: 'center',
//                                                         fontSize: '22px',
//                                                         fontWeight: 'bold',
//                                                         width: '34px',
//                                                         height: '34px',
//                                                     }}
//                                                     icon={<div>{status.statusGroup === "Deckle Matched" ? "M" : status.statusGroup?.charAt(0).toUpperCase()}</div>}
//                                                 >
//                                                     <div style={{ marginTop: "-15px" }}>
//                                                         <h5 style={{ color: "#DC143C", fontWeight: "bold" }}>{status.statusGroup}</h5>
//                                                         <p style={{ marginTop: "-4px", fontWeight: "bold", fontSize: "15px", marginBottom: "5px" }}>
//                                                             Order : {
//                                                             `${(item?.totalKgs)?.toFixed(2) || 0.00} Kgs` 
//                                                             }
//                                                         </p>
//                                                        {
//                                                             status.statusGroup === "Dispatched"  &&
//                                                             <p style={{ marginTop: "-5px", fontWeight:"bold" }}>
//                                                                 Dispatch Date: {item?.dispatchDate ? new Date(item?.dispatchDate)?.toLocaleDateString("en-GB") : "N/A"}
//                                                             </p>
//                                                         } 
//                                                     </div>
//                                                 </VerticalTimelineElement>
//                                             );
//                                         });
//                                 })()
//                             }
//                         </VerticalTimeline>
//                     </Col>
//                 </Row>
//             </div>
//         </div>
//         </>
//     )
// }

// export default StatusTracking;




// import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
// import 'react-vertical-timeline-component/style.min.css';
// import classes from "../../CoDetails/StatusTracking.module.css";
// import { useCallback, useEffect, useState } from 'react';
// import useFetch from 'use-http';
// import api from '../../../../Api';
// import { Col, Row } from 'react-bootstrap';


// function StatusTracking(props) {

//     const [data, setData] = useState([])
//     const [order, setOrder] = useState(props?.statusOrder)
//     const { get, post, cache, response, loading, error } = useFetch({ data: [] });
//     useEffect(() => {
//         loadInitialData()
//     }, [props.changedNo])

//     const loadInitialData = useCallback(async () => {
//         const orderItem = props?.selectedItem;
//         const obj = await post(api + `/soHdr/getAllOrderItemStatusByIndentNoAndItemCode`, { ...orderItem, "random": Math.random() })
//         if (response.ok) {
//             setData(obj)
//         }
//     }, [props.changedNo])

//     return (
//         <div className={classes.border}>
//             <div className={classes.compactTimeline}>
//                 <Row style={{ width: "100%" }} className={classes.topReduce}>

//                     <Col md={11}>
//                         <Row style={{ width: "118.5%" }}>
//                             <Col md={22}>
//                                 <h4 className={classes.title} width={"180%"}> {`Item-${props?.selectedItem?.itemCode} || GSM-${props?.selectedItem?.gsm} || SizeA-${props?.selectedItem?.slength} || SizeB-${props?.selectedItem?.sbreath}`}</h4>
//                             </Col>
//                         </Row>
//                         <VerticalTimeline layout="1-column-left" className={`${classes.customLine} compact-timeline`}>
//                             {
//                                 (() => {
//                                     const grouped = new Map();

//                                     for (const status of order) {
//                                         const groupKey = status.statusGroup;
//                                         const matchingItem = data.find(d => d.status === status.status);

//                                         if (!grouped.has(groupKey)) {
//                                             grouped.set(groupKey, { status, item: matchingItem });
//                                         } else {
//                                             const existing = grouped.get(groupKey);
//                                             if (!existing.item && matchingItem) {
//                                                 grouped.set(groupKey, { status, item: matchingItem });
//                                             }
//                                         }
//                                     }

//                                     return Array.from(grouped.values()).map(({ status, item }) => {
//                                         const iconColors = {
//                                             "Order": "green",
//                                             "Deckle Matched": "green",
//                                             "Produced": "green",
//                                             "Re-Winded": "yellow",
//                                             "Sheating": "yellow",
//                                             "Wherehouse-FG": "grey",
//                                             "Dispatched": "grey"
//                                         };

//                                         const background = iconColors[status.statusGroup] || "lightgray";
//                                         const textColor = background === "yellow" ? "#000" : "#fff";

//                                         return (
//                                             <VerticalTimelineElement
//                                                 key={status.rowId}

//                                                 contentStyle={{
//                                                     marginTop: "-22px",
//                                                     width: "99%",
//                                                     height: "70px",
//                                                     border: "none",
//                                                     boxShadow: "none",
//                                                     backgroundColor: "rgb(246, 246, 246)"
//                                                 }}
//                                                 contentArrowStyle={{ borderRight: '2px solid  rgb(246, 246, 246)' }}
//                                                 // iconStyle={{
//                                                 //     background,
//                                                 //     color: textColor,
//                                                 //     display: 'flex',
//                                                 //     justifyContent: 'center',
//                                                 //     alignItems: 'center',
//                                                 //     fontSize: '25px',
//                                                 //     fontWeight: 'bold',
//                                                 // }}
//                                                 iconStyle={{
//                                                     background,
//                                                     color: textColor,
//                                                     display: 'flex',
//                                                     justifyContent: 'center',
//                                                     alignItems: 'center',
//                                                     fontSize: '22px',       // Icon text size
//                                                     fontWeight: 'bold',
//                                                     width: '34px',          // Smaller circle
//                                                     height: '34px',         // Smaller circle
//                                                     marginTop: '8px',       // Optional: Adjust position if needed
//                                                 }}
//                                                 icon={<div>{status.statusGroup === "Deckle Matched" ? "M" : status.statusGroup?.charAt(0).toUpperCase()}</div>}
//                                             >
//                                                 <div style={{ marginTop: "-15px" }}>
//                                                     <h5 style={{ color: "#DC143C", fontWeight: "bold" }}>{status.statusGroup}<span style={{ fontSize: "15px", color: "black" }}>{` : ${item?.status || "N/A"}`}</span></h5>

//                                                     <p style={{ marginTop: "-4px", fontWeight: "bold", fontSize: "15px", marginBottom: "5px" }}>
//                                                         {item?.remarks || "N/A"}
//                                                     </p>
//                                                 </div>
//                                             </VerticalTimelineElement>
//                                         );
//                                     });
//                                 })()
//                             }
//                         </VerticalTimeline>
//                     </Col>
//                 </Row>
//             </div>
//         </div>
//     )
// }

// export default StatusTracking;

