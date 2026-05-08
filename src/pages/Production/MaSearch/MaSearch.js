import React, { useState } from "react";
import {
  NewTable,
  classes
} from "../../../Components/CommonImports/CommonImports";

import ViewEntry from "./Popup/ViewEntry";
import MAentry from "./Popup/MAentry";
import MaSearchTable from "./Table/MaSearchTable";
import Spinner from "../../../Components/tables/Spinner";
import styles from "./MaSearch.module.css";

function MaSearch() {

  const data = [
    {
      unit: "PM 1",
      clientName: "Sreshta Premium Developers Pvt Ltd",
      clientCode: "SPD001",
      panNo: "ABCDE1234F",
      status: "Active"
    },
    {
      unit: "PM 2",
      clientName: "XYZ Infrastructure Ltd",
      clientCode: "XYZ009",
      panNo: "PQRSX5678K",
      status: "InActive"
    }
  ];

  const [waiting] = useState(false);

  /* ================= UI STATE ================= */
  const [slider, setSlider] = useState({
    open: false,
    action: null,
    item: null
  });

  const actions = ["View", "edit"];

  const showFormHandler = (item, action) => () => {
    setSlider({
      open: true,
      action,
      item
    });
  };

  const closeSlider = () => {
    setSlider({
      open: false,
      action: null,
      item: null
    });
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
          {waiting && <Spinner />}
 <div style={{ width: '98%', margin: '25px auto 0 auto' }}> 
          <NewTable
            title="View Client Master"
            cols={MaSearchTable(showFormHandler, actions)}
            data={data}
            rows={25}
          />
          </div>
        </div>

        {/* ================= SLIDER ================= */}
        <div
          className={`${styles.sliderArea} ${
            slider.open ? styles.sliderOpen : ""
          }`}
        >
          {slider.action === "edit" && (
            <MAentry
              selectedItems={slider.item ? [slider.item] : []}
              onCancel={closeSlider}
            />
          )}

          {slider.action === "View" && (
            <ViewEntry
              selectedItems={slider.item ? [slider.item] : []}
              onCancel={closeSlider}
            />
          )}
        </div>

      </div>
    </div>
  );
}

export default MaSearch;
