// import React, { useState, useEffect, useCallback } from 'react';
// import styled from 'styled-components';
// import SubMenu from './SubMenu';
// import classes from './SideBar.modules.css'
// import api, { downloadLink } from '../Api';
// import useFetch, { Provider } from "use-http";
// import {Row,Col } from 'react-bootstrap';
// import { Masters } from './SidebarModulewise/Masters';
// import { sales } from './SidebarModulewise/Sales';
// import { Production } from './SidebarModulewise/Production';
// import { GateEntry } from './SidebarModulewise/GateEntry';
// import { Costing } from './SidebarModulewise/Costing';
// import { useSelector, useDispatch } from 'react-redux';
// import { moduleActions }from '../store/module-slice';
// import { Link, useHistory } from 'react-router-dom';
// import * as FaIcons from 'react-icons/fa'
// import Logo from '../images/sripathi white logo.png';
// import { maintenanceMasters } from './SidebarModulewise/MachineMaintenance';
// import { visitorsMenu} from './SidebarModulewise/Visitors';
// import { FGStockManagement } from './SidebarModulewise/FGStockManagement';
// import { Common} from './SidebarModulewise/Common';
// import { purchaseMenu } from './SidebarModulewise/purchase';
// import { AccountsMenu } from './SidebarModulewise/Accounts';
// import { storeMenu } from './SidebarModulewise/store';
// import { modalActions } from "../store/modal-Slice";
// import { PrPoView } from './SidebarModulewise/PrPoView';
// import { NewMaster } from './SidebarModulewise/NewMaster';
// import { PoView } from './SidebarModulewise/PoView';
// import { MatMaster } from './SidebarModulewise/MatMaster';
// import { Budget } from './SidebarModulewise/Budget';
// const MobileNavigator = styled(Row)`

//   font-size: 1.5em;
//   margin-right: 10px;
//   margin-top: 1rem;
//   background: ${({ sidebar }) => (sidebar ? 'none' : '#736b6b')};
//   top: ${({ sidebar }) => (sidebar ? '2vh' : '5.5vh')};
//   color: 'white';
//   width: 1.5rem;
//   height: 1.5rem;
//   padding: 0;
//   margin: 0;
//   display: flex;
//   position: fixed; 
//   align-items: center;
//   cursor: pointer;
//   left: ${({ sidebar }) => (sidebar ? '17.6%' : '9%')};
//   transition: left ${({ sidebar }) => (sidebar ? '350ms' : 'none')};
//   z-index: ${({ sidebar }) => (sidebar ? '1000' : '999')};
//   @media (max-width: 600px) {
//     left: ${({ sidebar }) => (sidebar ? '90.5%' : '1%')};
//   }
//   @media (min-width: 601px) {
//     display: none; // hide when the screen width is greater than 600px
//   }
// `;
// const FaCloseIcon = styled(FaIcons.FaTimes)`
//   padding: 0;
//    margin: 0;
//   height: 1.5rem; 
//   color: white !important;
// `;

// const FaBarIcon = styled(FaIcons.FaBars )`
//   padding: 0;
//   margin: 0;
//   height: 1rem;
// `;
// const Navigator = styled(Row)`
//   font-size: 1.5em;
//   margin-right: 10px;
//   margin-top: 2rem;
//   background: #736b6b;
//   top: 40vh;
//   color: 'white';
//   width: .5rem;
//   height: 2.5rem;
//   padding: 0;
//   margin: 0;
//   display: flex;
//   position: fixed; 
//   align-items: center;
//   cursor: pointer;
//   left: ${({ sidebar }) => (sidebar ? '17.6%' : '5%')};
//   transition: left ${({ sidebar }) => (sidebar ? '550ms' : '200ms')};
//   z-index: 999; 
//   @media (max-width: 600px) {
    
//     display:none;
//   }
// `;

// const ChevronLeftIcon = styled(FaIcons.FaChevronLeft)`
//   color: yellow;
//   padding: 0;
//   margin: 0;
//   height: 2.5rem;
// `;

// const ChevronRightIcon = styled(FaIcons.FaChevronRight)`
//   color: yellow;
//   padding: 0;
//   margin: 0;
//   height: 2.5rem;
// `;

// const NavHeader = styled(Row)`
//   display: flex;
//   height: 80px;
//   justify-content: center;
//   align-items: center;
//   vertical-align: middle;
//   color: #1E90FF;
//   text-decoration-thickness: 1200px;
//   font-family: sans-serif;
//   font-style: italic;
//   font-size: 2em;
//   font-weight: bold;
//   margin-left: 10px;
//   padding-top: 20px;
  
// `;
// const NavIcon = styled(Link)`
//   margin-left: 2rem;
//   font-size: 2rem;
//   height: 60px;
//   display: flex;
//   justify-content: flex-start;
//   align-items: center;
//   left: ${({ sidebar }) => (sidebar ? '0' : '10%')};
// `;
// /*      sidebar */
// const SidebarNav = styled(Col)`
//   background:  #1d2430;
//   height: calc(100vh - 0px);
//   display: block;
//   justify-content: center;
//   position: fixed;
//   top: 0px;
//   left: ${({ sidebar }) => (sidebar ? '0' : '0')};
//   width: ${({ sidebar }) => (sidebar ? '17.6%' : '5%')};
//   transition: 350ms;
//   border-radius : 0px;
//   padding-right:0px;
//   transition: width 350ms;
//   z-index: 999;
//   overflow-y: auto;
  
//   @media (max-width: 600px) {
   
//     width: 55%;
//     background:  #1d2430;
//     left: ${({ sidebar }) => (sidebar ? '0' : '-100%')};
//     width: ${({ sidebar }) => (sidebar ? '100%' : '-100%')};
//   }
// `;

// const SidebarWrap = styled(Row)`
//   width: 100%;
//   display:flex;
//   position:absolute;
 
 
  
// `;
// const SideMenu = styled(Row)`
 
// `;
// const LogoImage = styled.img`
//   width: 11rem;
//   height: 4.5rem;
//   padding-top: 0.5rem;
//   margin: 0rem;
//   cursor: pointer;
//   transition: all 0.3s ease; 

//   &:hover {
//     transform: scale(1.1); 
//   }
// `;
// const LogoHeader = styled.div`
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   margin:1.5rem 0;
  
//   ${({ sidebarOpen }) => !sidebarOpen && 'width: 90%;'}
// `;

// const FaHomeIcon = styled(FaIcons.FaHome)`
//   font-size: 2rem;
//   color: white;
//   display: flex;
//   cursor: pointer;


//   &:hover {
//     color: #ffffff;
//     cursor: pointer;
//   }
// `;

// function SideBar(props) {

//   const { get, post, response, loading, error } = useFetch({ data: [] });

//   const[menu, setMenu]=useState([])
 
// const userType = localStorage.getItem('userType')
// const roleId = parseFloat(localStorage.getItem('roleId'))
// const userId = parseFloat(localStorage.getItem('userId'))
// const departmentIds = parseFloat(localStorage.getItem('departmentIds'))
  
//   const moduleId = useSelector((state) => state.sideBar.moduleId);

//   const loadInitialMenues = useCallback(async () => {
//     // const { ok } = response // BAD, DO NOT DO THIS
//     const loadInitMenues = await post(api+"/moduleMenu/getMenusByModule",{"moduleId":moduleId, "roleId":roleId, "userId":userId});
   
//     if (response.ok){
// console.log("menues",loadInitMenues)
//      setMenu(loadInitMenues);
     

//     }
//   }, [get, response]);

//   useEffect(() => { loadInitialMenues() }, [loadInitialMenues])

//   console.log("module",moduleId)
//   const SideBarSalesData = sales(userType);
// let SideBarArrayData = [];
// let SideBarData;
//      if(moduleId===10){
//     SideBarArrayData= Masters;
//   }else if(moduleId===20){
//     SideBarArrayData = sales(userType, menu);
//   }
//   else if(moduleId===30){
//     SideBarArrayData= Production;
//   }
//   else if(moduleId===50){
//     SideBarArrayData=Costing;
 
//   }
//   else if(moduleId===60){
//     SideBarArrayData=GateEntry;
  
//   }else if(moduleId===70){
//     SideBarArrayData= purchaseMenu(roleId,userId,departmentIds);
//   }else if(moduleId===80){
//     SideBarArrayData= storeMenu;
//   }
//   else if(moduleId===90){
//     SideBarArrayData= visitorsMenu;
//   }
//   else if(moduleId===100){
//     SideBarArrayData= maintenanceMasters;
//   }
//   else if(moduleId===110){
//     SideBarArrayData=FGStockManagement;
  
//   }
//   else if(moduleId===120){
//     SideBarArrayData= Common;
//   }else if(moduleId===130){
//     SideBarArrayData= AccountsMenu;
//   }else if(moduleId===140){
//     SideBarArrayData= PrPoView;
//   }else if(moduleId===150){
//     SideBarArrayData= NewMaster;
//   }else if(moduleId===160){
//     SideBarArrayData= MatMaster;
//   }else if(moduleId===170){
//     SideBarArrayData= PoView;
//   }else if(moduleId===180){
//     SideBarArrayData= Budget;
//   }

//   SideBarData = userType === "Internal" ? SideBarArrayData : userType === "ClientUser" ? sales(userType) : [];

   
   
//   const history = useHistory();
//   const dispatch = useDispatch();
  

//   const setModuleId = () => {
//     props.onHide();
//     dispatch(
//       moduleActions.selectModuleId({
//         moduleId: '',
//       })
//           );
//     history.push('/modules');
//   };
 
    
 
//   return (
//     <SideMenu onClick={()=>dispatch(modalActions.hideModalHandler())}> 
   
// <MobileNavigator sidebar={props.sidebar} onClick={props.onIconClick}>
// {props.sidebar ?  <FaCloseIcon /> : <FaBarIcon />}
// </MobileNavigator>
        
// <Navigator sidebar={props.sidebar} onClick={props.onIconClick}>
// {props.sidebar ? <ChevronLeftIcon /> : <ChevronRightIcon />}
//       </Navigator>
      
//     <SidebarNav sidebar={props.sidebar}>
//     <LogoHeader>
//     {props.sidebar ? (
//   userType === "Internal" ? (
//     <LogoImage src={Logo} alt="Logo" onClick={setModuleId} />
//   ) : (
//     <LogoImage src={Logo} alt="Logo" />
//   )
// ) : (
//   userType === "Internal" ? (
//     <FaHomeIcon onClick={setModuleId} />
//   ) : (
//     <FaHomeIcon />
//   )
// )}

//   </LogoHeader>


//     <SidebarWrap>
//       {SideBarData.map((item, index) => {
//         return <SubMenu item={item} key={index} sidebarOpen={props.sidebar}/>;
//       })}
//     </SidebarWrap>
//   </SidebarNav>
//   </SideMenu>
//   )
// }

// export default SideBar

import React, { useState, useEffect, useCallback } from 'react';
import styled, { css, keyframes } from 'styled-components';
import SubMenu from './SubMenu';
import classes from './SideBar.modules.css'
import api, { downloadLink } from '../Api';
import useFetch, { Provider } from "use-http";
import {Row,Col } from 'react-bootstrap';
import { Masters } from './SidebarModulewise/Masters';
import { sales } from './SidebarModulewise/Sales';
import { Production } from './SidebarModulewise/Production';
import { GateEntry } from './SidebarModulewise/GateEntry';
import { Costing } from './SidebarModulewise/Costing';
import { useSelector, useDispatch } from 'react-redux';
import { moduleActions }from '../store/module-slice';
import { Link, useHistory } from 'react-router-dom';
import * as FaIcons from 'react-icons/fa'
import Logo from '../images/sripathi white logo.png';
import { maintenanceMasters } from './SidebarModulewise/MachineMaintenance';
import { visitorsMenu} from './SidebarModulewise/Visitors';
import { FGStockManagement } from './SidebarModulewise/FGStockManagement';
import { Common} from './SidebarModulewise/Common';
import { purchaseMenu } from './SidebarModulewise/purchase';
import { AccountsMenu } from './SidebarModulewise/Accounts';
import { storeMenu } from './SidebarModulewise/store';
import { modalActions } from "../store/modal-Slice";
import { PrPoView } from './SidebarModulewise/PrPoView';
import { NewMaster } from './SidebarModulewise/NewMaster';
import { PoView } from './SidebarModulewise/PoView';
import { MatMaster } from './SidebarModulewise/MatMaster';
import { Budget } from './SidebarModulewise/Budget';
import { SalesTwo } from './SidebarModulewise/SalesTwo';
const MobileNavigator = styled(Row)`

  font-size: 1.5em;
  margin-right: 10px;
  margin-top: 1rem;
  background: ${({ sidebar }) => (sidebar ? 'none' : '#736b6b')};
  top: ${({ sidebar }) => (sidebar ? '2vh' : '5.5vh')};
  color: 'white';
  width: 1.5rem;
  height: 1.5rem;
  padding: 0;
  margin: 0;
  display: flex;
  position: fixed; 
  align-items: center;
  cursor: pointer;
  left: ${({ sidebar }) => (sidebar ? '17.6%' : '9%')};
  transition: left ${({ sidebar }) => (sidebar ? '350ms' : 'none')};
  z-index: ${({ sidebar }) => (sidebar ? '1000' : '999')};
  @media (max-width: 600px) {
    left: ${({ sidebar }) => (sidebar ? '90.5%' : '1%')};
  }
  @media (min-width: 601px) {
    display: none; // hide when the screen width is greater than 600px
  }
`;
const FaCloseIcon = styled(FaIcons.FaTimes)`
  padding: 0;
   margin: 0;
  height: 1.5rem; 
  color: white !important;
`;

const FaBarIcon = styled(FaIcons.FaBars )`
  padding: 0;
  margin: 0;
  height: 1rem;
`;
const Navigator = styled(Row)`
  font-size: 1.5em;
  margin-right: 10px;
  margin-top: 2rem;
  background: #736b6b;
  top: 40vh;
  color: 'white';
  width: .5rem;
  height: 2.5rem;
  padding: 0;
  margin: 0;
  display: flex;
  position: fixed; 
  align-items: center;
  cursor: pointer;
  left: ${({ sidebar }) => (sidebar ? '17.6%' : '5%')};
  transition: left ${({ sidebar }) => (sidebar ? '550ms' : '200ms')};
  z-index: 999; 
  @media (max-width: 600px) {
    
    display:none;
  }
`;

const ChevronLeftIcon = styled(FaIcons.FaChevronLeft)`
  color: yellow;
  padding: 0;
  margin: 0;
  height: 2.5rem;
`;

const ChevronRightIcon = styled(FaIcons.FaChevronRight)`
  color: yellow;
  padding: 0;
  margin: 0;
  height: 2.5rem;
`;

const NavHeader = styled(Row)`
  display: flex;
  height: 80px;
  justify-content: center;
  align-items: center;
  vertical-align: middle;
  color: #1E90FF;
  text-decoration-thickness: 1200px;
  font-family: sans-serif;
  font-style: italic;
  font-size: 2em;
  font-weight: bold;
  margin-left: 10px;
  padding-top: 20px;
  
`;
const NavIcon = styled(Link)`
  margin-left: 2rem;
  font-size: 2rem;
  height: 60px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  left: ${({ sidebar }) => (sidebar ? '0' : '10%')};
`;
/*      sidebar */
const SidebarNav = styled(Col)`
  background:  #1d2430;
  height: calc(100vh - 0px);
  display: block;
  justify-content: center;
  position: fixed;
  top: 0px;
  left: ${({ sidebar }) => (sidebar ? '0' : '0')};
  width: ${({ sidebar }) => (sidebar ? '17.6%' : '5%')};
  transition: 350ms;
  border-radius : 0px;
  padding-right:0px;
  transition: width 350ms;
  z-index: 999;
  overflow-y: auto;
  
  @media (max-width: 600px) {
   
    width: 55%;
    background:  #1d2430;
    left: ${({ sidebar }) => (sidebar ? '0' : '-100%')};
    width: ${({ sidebar }) => (sidebar ? '100%' : '-100%')};
  }
`;

const SidebarWrap = styled(Row)`
  width: 100%;
  display:flex;
  position:absolute;
 
 
  
`;
const SideMenu = styled(Row)`
 
`;
const LogoImage = styled.img`
  width: 11rem;
  height: 4.5rem;
  padding-top: 0.5rem;
  margin: 0rem;
  cursor: pointer;
  transition: all 0.3s ease; 

  &:hover {
    transform: scale(1.1); 
  }
`;
const LogoHeader = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin:1.5rem 0;
  
  ${({ sidebarOpen }) => !sidebarOpen && 'width: 90%;'}
`;

const FaHomeIcon = styled(FaIcons.FaHome)`
  font-size: 2rem;
  color: white;
  display: flex;
  cursor: pointer;


  &:hover {
    color: #ffffff;
    cursor: pointer;
  }
`;

const BottomFixedContainer = styled.div`
  position: fixed;
  bottom: 0;
  left: 0;
  width: ${({ sidebarOpen }) => (sidebarOpen ? '17.6%' : '5%')};
  background-color: #d4fd52;
  z-index: 1001;
  padding: 0.5rem 0;
  display: flex;
  justify-content: center;

  @media (max-width: 600px) {
    width: ${({ sidebarOpen }) => (sidebarOpen ? '100%' : '0%')};
  }
`;
const hoverAnimation = keyframes`
  0% {
    background-color: #99aae4;
  }
  50% {
    background-color: #99aae4;
  }
  100% {
    background-color: #4662c9;
  }
`;

const SidebarLink = styled(Link)`
  display: flex;
  color: #e1e9fc;
  justify-content: space-between;
  align-items: center;
  list-style: none;
  min-height: 48px;
  text-decoration: none;
  background-color: transparent;
  transition: background-color 0s ease;
  padding:.2rem 0;


  ${({ isHovered }) =>
    isHovered &&
    css`
      animation: ${hoverAnimation} .2s;
      background-color: #4662c9;
      color: white;
     
      
      
    `}
    &:hover {
      color: #ffffff;
      
      cursor: pointer;
    }
`;

const SidebarLabel = styled.span`
display: flex;
  ${({ sidebarOpen }) => !sidebarOpen && 'justify-content: center;'}
  margin-left: ${({ sidebarOpen }) => (sidebarOpen ? '28px' : '0')};
  font-weight: 400;
  font-size: ${({ sidebarOpen }) => (sidebarOpen ? '1.2rem' : '0.9rem')};
  align-items: center;
color:black;
  
`;




const LinkContainer = styled.div`
  width: 100%;
  margin-right: 0px;
  border-right: 0px;
  display: flex;
  flex-direction: ${({ sidebarOpen }) => (sidebarOpen ? 'row' : 'column')};
  ${({ sidebarOpen }) => !sidebarOpen && 'justify-content: center;'};
  ${({ sidebarOpen }) => sidebarOpen && ' margin-left: 28px;'};
 
`;
const IconContainer = styled.div`
  font-size: ${({ sidebarOpen }) => (sidebarOpen ? '1rem' : '2rem')};
  transition: font-size 0.3s ease;
  margin: ${({ sidebarOpen }) => (sidebarOpen ? 'auto 0' : 'auto')};
  display: flex;
  ${({ sidebarOpen }) => !sidebarOpen && 'justify-content: center;'}
  align-items: center;
  ${({ sidebarOpen }) => !sidebarOpen && 'padding: .2rem 0;'}
`;

const CircleOutlineWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1em;
  height: 1em;
  background-color: black;
  color: white;
  padding: 0.6em;
  font-size: 0.7em;
  border-radius: 50%;
  font-weight: 900;
`;

const LetterIcon = ({ letter }) => (
  <CircleOutlineWrapper>
    {letter}
  </CircleOutlineWrapper>
);



function SideBar(props) {

  const { get, post, response, loading, error } = useFetch({ data: [] });

  const[menu, setMenu]=useState([])
 
const userType = localStorage.getItem('userType')
const roleId = parseFloat(localStorage.getItem('roleId'))
const userId = parseFloat(localStorage.getItem('userId'))
const departmentIds = parseFloat(localStorage.getItem('departmentIds'))
  
  const moduleId = useSelector((state) => state.sideBar.moduleId);
  const processId = useSelector((state) => state.sideBar.processId);
  const functionPath = useSelector((state) => state.sideBar.functionPath);
  const functionTittle = useSelector((state) => state.sideBar.functionTittle);
  console.log("userId ==>",userId)
  
  const getTitleSubstring = (title) => {
    // Apply substring(0, 6) first
    let substringResult = title.substring(0, 6);
  
    // Check if substring contains a space
    if (substringResult.includes(' ')) {
      // If yes, perform split and return the first part
      return props.sidebar ? title : substringResult.split(' ')[0];
    } else {
      // If no space, return the substring result
      return substringResult;
    }
  };
  
  

  /* const loadInitialMenues = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const loadInitMenues = await post(api+"/activityMaster/getActivityByFunction",{"functionId":moduleId, "roleId":roleId, "userId":userId});
   console.log("functionId",moduleId, "roleId",roleId, "userId",userId)
   console.log("menues",loadInitMenues)
    if (response.ok){
console.log("menues",loadInitMenues)
     setMenu(loadInitMenues);
     

    }
  }, [get, response]);

  useEffect(() => { loadInitialMenues() }, [loadInitialMenues]) */

  console.log("module",moduleId)
  const SideBarSalesData = sales(userType);
let SideBarArrayData = [];
let SideBarData;

  /* SideBarArrayData = SalesTwo(userType, menu);

SideBarData = SideBarArrayData */
      if(moduleId===10){
      SideBarArrayData = Masters;
  }else if(moduleId===20){
    SideBarArrayData = sales(userType, menu);
  }
  else if(moduleId===30){
    SideBarArrayData= Production;
  }
  else if(moduleId===50){
    SideBarArrayData=Costing;
 
  }
  else if(moduleId===60){
    SideBarArrayData=GateEntry;
  
  }else if(moduleId===70){
    SideBarArrayData= purchaseMenu(roleId,userId,departmentIds);
  }else if(moduleId===80){
    SideBarArrayData= storeMenu;
  }
  else if(moduleId===90){
    SideBarArrayData= visitorsMenu;
  }
  else if(moduleId===100){
    SideBarArrayData= maintenanceMasters;
  }
  else if(moduleId===110){
    SideBarArrayData=FGStockManagement;
  
  }
  else if(moduleId===120){
    SideBarArrayData= Common(roleId);
  }else if(moduleId===130){
    SideBarArrayData= AccountsMenu;
  }else if(moduleId===140){
    SideBarArrayData= PrPoView;
  }else if(moduleId===150){
    SideBarArrayData= NewMaster;
  }else if(moduleId===160){
    SideBarArrayData= MatMaster;
  }else if(moduleId===170){
    SideBarArrayData= PoView;
  }else if(moduleId===180){
    // SideBarArrayData= Budget;
    SideBarArrayData= Budget(roleId);
  }else if(moduleId===270){
    SideBarArrayData= Masters;
  }

  SideBarData = userType === "Internal" ? SideBarArrayData : userType === "ClientUser" ? sales(userType) : []; 

   
   
  const history = useHistory();
  const dispatch = useDispatch();
  

  const setModuleId = () => {
    props.onHide();
    dispatch(
      moduleActions.selectModuleId({
        moduleId: '',
      })
          );
    history.push('/modules');
  };
 
    
 
  return (
    <SideMenu onClick={()=>dispatch(modalActions.hideModalHandler())}> 
   
<MobileNavigator sidebar={props.sidebar} onClick={props.onIconClick}>
{props.sidebar ?  <FaCloseIcon /> : <FaBarIcon />}
</MobileNavigator>
        
<Navigator sidebar={props.sidebar} onClick={props.onIconClick}>
{props.sidebar ? <ChevronLeftIcon /> : <ChevronRightIcon />}
      </Navigator>
      
    <SidebarNav sidebar={props.sidebar}>
    <LogoHeader>
    {props.sidebar ? (
  userType === "Internal" ? (
    <LogoImage src={Logo} alt="Logo" onClick={setModuleId} />
  ) : (
    <LogoImage src={Logo} alt="Logo" />
  )
) : (
  userType === "Internal" ? (
    <FaHomeIcon onClick={setModuleId} />
  ) : (
    <FaHomeIcon />
  )
)}

  </LogoHeader>


    <SidebarWrap>
      {SideBarData.map((item, index) => {
        return <SubMenu item={item} key={index} sidebarOpen={props.sidebar}/>;
      })}
    </SidebarWrap>
  </SidebarNav>
  </SideMenu>
  )
}

export default SideBar