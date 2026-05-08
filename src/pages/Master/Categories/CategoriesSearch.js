import React, { useState } from "react";
import {
  NewTable,
  alertActions,
  useSelector,
  useDispatch,
  classes,
} from "../../../Components/CommonImports/CommonImports";

import CatSearchTable from "./CatSearchTable";
import AddCategories from "./AddCategories";
import UploadCategoryDocument from "./UploadDocument";
import { motion } from "framer-motion";

/* ================= STATIC DATA ================= */
const STATIC_DATA = [
  {
    applicationNo: "APP-1001",
    customerName: "Ramesh Traders",
    customerType: "Individual",
    sanctionAmount: 500000,
  },
  {
    applicationNo: "APP-1002",
    customerName: "Suresh Industries",
    customerType: "Corporate",
    sanctionAmount: 1200000,
  },
  {
    applicationNo: "APP-1003",
    customerName: "Kumar Enterprises",
    customerType: "Individual",
    sanctionAmount: 750000,
  },
];

function CategoriesSearch() {
  const dispatch = useDispatch();
  const showAlert = useSelector((state) => state.alertProps.showAlert);

  const [data, setData] = useState(STATIC_DATA);
  const [filters, setFilters] = useState({});

  /* ================= SLIDER STATE ================= */
  const [slider, setSlider] = useState({
    open: false,
    action: null,
    item: null,
  });

  /* ================= ALERT ================= */
  const AlertHandler = (msg, type) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: !showAlert,
        alertMessage: msg,
        alertVariant: type,
      })
    );
  };

  /* ================= SAVE CATEGORY ================= */
  const saveFunction = (category) => {
    if (category.categoryId) {
      setData((prev) =>
        prev.map((row) =>
          row.categoryId === category.categoryId ? category : row
        )
      );
      AlertHandler("Category Updated Successfully", "success");
    } else {
      setData((prev) => [
        ...prev,
        { ...category, categoryId: Date.now() },
      ]);
      AlertHandler("Category Created Successfully", "success");
    }
    closeSlider();
  };

  /* ================= SLIDER HANDLERS ================= */
  const showFormHandler = (item, action) => () => {
    setSlider({
      open: true,
      action,
      item,
    });
  };

  const closeSlider = () => {
    setSlider({
      open: false,
      action: null,
      item: null,
    });
  };

  /* ================= FILTER TEMPLATE ================= */
  const template = {
    fields: [
      { title: "Application No", type: "text", name: "applicationNo" },
      { title: "Customer Name", type: "text", name: "customerName" },
      {
        title: "Customer Type",
        type: "select",
        name: "customerType",
        options: [
          { value: "Individual", label: "Individual" },
          { value: "Corporate", label: "Corporate" },
        ],
      },
    ],
  };

  /* ================= FILTER HANDLERS ================= */
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleApplyFilter = () => {
    const filtered = STATIC_DATA.filter((row) =>
      Object.entries(filters).every(([key, value]) => {
        if (!value) return true;
        return row[key]
          ?.toString()
          .toLowerCase()
          .includes(value.toLowerCase());
      })
    );
    setData(filtered);
  };

  const handleResetFilters = () => {
    setFilters({});
    setData(STATIC_DATA);
  };

  /* ================= RENDER ================= */
  return (
    <div
      className={classes.container}
      style={{ position: "relative", overflow: "hidden", height: "100vh" }}
    >
      {/* ================= TABLE ================= */}
      <motion.div
        animate={{
          opacity: slider.open ? 0 : 1,
          scale: slider.open ? 0.98 : 1,
          pointerEvents: slider.open ? "none" : "auto",
        }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        style={{
          height: "100%",
          width: "100%",          // ? full width
          padding: "18px",        // ? spacing instead of margin
          boxSizing: "border-box",
        }}
      >


        <NewTable
          title="First Disbursement"
          cols={CatSearchTable(showFormHandler)}
          data={data}
          striped
          rows={10}
          template={template}
          filters={filters}
          setFilters={setFilters}
          handleFilterChange={handleFilterChange}
          handleApplyFilter={handleApplyFilter}
          handleResetFilters={handleResetFilters}
        />
      </motion.div>

      {/* ================= SLIDER ================= */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: slider.open ? 0 : "100%" }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        style={{
          position: "absolute",
          top: '25px',
          right: '10px',               // ? align exactly
          width: "98%",          // ? full width
          height: "100%",
          background: "#fff",
          boxShadow: "-6px 0 16px rgba(0,0,0,0.15)",
          zIndex: 1000,
          overflowY: "auto",
        }}
      >


        {slider.open && slider.action === "Add" && (
          <AddCategories
            selectedItem={slider.item}
            saveFunction={saveFunction}
            onCancel={closeSlider}
          />
        )}

        {slider.open && slider.action === "Upload" && (
          <UploadCategoryDocument
            selectedItem={slider.item}
            onCancel={closeSlider}
          />
        )}
      </motion.div>
    </div>
  );
}

export default CategoriesSearch;
