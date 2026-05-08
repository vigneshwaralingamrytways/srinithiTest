import React, { useState } from 'react';
import {
  CreateForm,
  ApprovalForm,
  UploadForm,
  NewTable,
  classes
} from '../../../Components/CommonImports/CommonImports';

import Dispathpopup from './Popup/Dispathpopup';
import DispathslipForm from './Popup/DispathslipForm';
import DispatchSearchTable from './Table/DispatchSearchTable';
import styles from "./DispatchSearch.module.css";
import { useDispatch } from "react-redux";
import { moduleActions } from "../../../store/module-slice"; 

function DispatchSearch() {

  /* ================= STATE ================= */
  const [slider, setSlider] = useState({
    open: false,
    action: null,
    item: null
  });

  /* ================= STATIC DATA ================= */
  const [data] = useState([
    {
      unit: "PM 1",
      dispatchDate: "2024-04-19",
      dispatchNumber: "DS001",
      clientName: "Sreshta Premium Developers Pvt Ltd",
      clientCode: "SPD001",
      panNo: "ABCDE1234F",
      status: "Active",
      remarks: "Fragile items, handle with care"
    },
    {
      unit: "PM 2",
      dispatchDate: "2023-05-20",
      dispatchNumber: "DS0388",
      clientName: "XYZ Infrastructure Ltd",
      clientCode: "XYZ009",
      panNo: "PQRSX5678K",
      status: "InActive",
      remarks: "Handle with caution"
    }
  ]);
  const dispatch = useDispatch();

  /* ================= ACTIONS ================= */
  const actions = ["DispatchSlip", "Add", "edit", "approval", "upload"];

  const showFormHandler = (row, action) => () => {
    setSlider({
      open: true,
      action,
      item: row
    });
    dispatch(moduleActions.setPopupOpen(true)); 
  };

  const closeSlider = () => {
    setSlider({
      open: false,
      action: null,
      item: null
    });
     dispatch(moduleActions.setPopupOpen(false));
  };

  /* ================= SLIDER CONTENT ================= */
  const renderSliderContent = () => {
    switch (slider.action) {
      case "Add":
      case "edit":
        return <Dispathpopup onCancel={closeSlider} selectedItems={[slider.item]} />;

      case "DispatchSlip":
        return <DispathslipForm onCancel={closeSlider} selectedItems={[slider.item]} />;

      case "approval":
        return <ApprovalForm onCancel={closeSlider} selectedItems={[slider.item]} />;

      case "upload":
        return <UploadForm onCancel={closeSlider} selectedItems={[slider.item]} />;

      default:
        return null;
    }
  };

  return (
    <div className={classes.container}>
      <div className={styles.wrapper}>

        {/* ================= TABLE ================= */}
        <div
          className={`${styles.tableArea} ${
            slider.open ? styles.tableHidden : ""
          }`}
        >
          <div style={{ width: '98%', margin: '25px auto 0 auto' }}> 
          <NewTable
            cols={DispatchSearchTable(showFormHandler, actions)}
            data={data}
            striped
            rows={25}
            title="Client Search"
            showPlusCircle
            handleAddClick={showFormHandler({}, "Add")}
          />
          </div>
        </div>

        {/* ================= SLIDER ================= */}
        <div
          className={`${styles.sliderArea} ${
            slider.open ? styles.sliderOpen : ""
          }`}
        >
          {renderSliderContent()}
        </div>

      </div>
    </div>
  );
}

export default DispatchSearch;
