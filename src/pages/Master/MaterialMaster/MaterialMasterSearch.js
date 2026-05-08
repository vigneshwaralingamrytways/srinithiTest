import React, { useState, useEffect } from "react";
import {
  NewTable,
  alertActions,
  useSelector,
  useDispatch,
  classes,
} from "../../../Components/CommonImports/CommonImports";
import { moduleActions } from "../../../store/module-slice";
import MaterialMasterTable from "./MaterialsMasterTable";
import MaterialMasterForm from "./MaterialMasterForm";
import UploadCategoryDocument from "./UploadCategoryDocument";

const STATIC_DATA = [
  {
    date: "2025-12-01 / 2025-12-31",
    applicationNo: "APP001",
    groupName: "ABC Manufacturing Pvt Ltd",
    countryName: "India",
    limit: "5,00,000",
    disperse: "4,50,000",
    loanStatus: "PENDING",
    verifiedBy: "Credit Officer",
    remarks: "Initial review completed",
    AppNo: "APP001",
    regionName: "North India",
  },
  {
    date: "2025-11-15 / 2025-12-15",
    applicationNo: "APP002",
    groupName: "XYZ Auto Components",
    countryName: "India",
    limit: "12,50,000",
    disperse: "10,00,000",
    loanStatus: "APPROVED",
    verifiedBy: "Rajesh Kumar",
    remarks: "Documents verified, limit sanctioned",
    AppNo: "APP002",
    regionName: "South India",
  },
  {
    date: "2025-12-10 / 2026-01-10",
    applicationNo: "APP003",
    groupName: "PQR Engineering Ltd",
    countryName: "USA",
    limit: "75,000",
    disperse: "0",
    loanStatus: "REJECTED",
    verifiedBy: "Suresh Patel",
    remarks: "Insufficient collateral",
    AppNo: "APP003",
    regionName: "North America",
  },
];

function MaterialMasterSearch() {
  const dispatch = useDispatch();
  const showAlert = useSelector((state) => state.alertProps.showAlert);

  const [data, setData] = useState(STATIC_DATA);
  const [filters, setFilters] = useState({});
  const [anchorEl, setAnchorEl] = useState(null);

  // Slider state
  const [activeView, setActiveView] = useState(null); // null | "ADD" | "UPLOAD"
  const [selectedRow, setSelectedRow] = useState(null);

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
  useEffect(() => {
    if (activeView) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [activeView]);


  /* ================= SAVE FUNCTION ================= */
  const saveFunction = (row) => {
    // Example: just log it
    console.log("Saved row:", row);
    AlertHandler("Saved successfully", "success");
    setActiveView(null); // close slider after save
    dispatch(moduleActions.setPopupOpen(false));
  };

  /* ================= FILTER TEMPLATE ================= */
  const template = {
    fields: [
      { title: "Loan No", type: "text", name: "applicationNo" },
      { title: "Customer Name", type: "text", name: "groupName" },
      {
        title: "Loan Country",
        type: "select",
        name: "countryName",
        options: [
          { value: "Individual", label: "Individual" },
          { value: "Firm", label: "Firm" },
          { value: "Company", label: "Company" },
        ],
      },
    ],
  };

  const handleFilterClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleApplyFilter = () => {
    const filteredData = STATIC_DATA.filter((row) =>
      Object.entries(filters).every(([key, value]) => {
        if (!value) return true;
        return row[key]?.toString().toLowerCase().includes(value.toLowerCase());
      })
    );
    setData(filteredData);
    handleClose();
  };

  const handleResetFilters = () => {
    setFilters({});
    setData([...STATIC_DATA]);
    handleClose();
  };

  /* ================= SHOW FORM HANDLER ================= */
  const showFormHandler = (row, action) => {
    return () => {
      setSelectedRow(row);

      if (action === "Add") {
        setActiveView("ADD");
        dispatch(moduleActions.setPopupOpen(true));
      }
      else if (action === "Upload") {
        setActiveView("UPLOAD");
        dispatch(moduleActions.setPopupOpen(true));
      }
    };
  };


  /* ================= RENDER SLIDER CONTENT ================= */
  const renderSliderContent = () => {
    if (!activeView) return null;

    if (activeView === "ADD") {
      return (
        <MaterialMasterForm
          selectedItem={selectedRow}
          saveFunction={saveFunction}
          onCancel={() => {
            setActiveView(null);
            dispatch(moduleActions.setPopupOpen(false));
          }}

        />
      );
    }

    if (activeView === "UPLOAD") {
      return (
        <UploadCategoryDocument
          selectedItem={selectedRow}
          onCancel={() => {
            setActiveView(null);
            dispatch(moduleActions.setPopupOpen(false));
          }}

        />
      );
    }

    return null;
  };

  return (
    <div className={classes.container} style={{ position: "relative" }}>
      {/* ================= TABLE ================= */}
      {!activeView && (
        <div style={{ width: "95%", margin: "25px auto 0px auto" }}>
          <NewTable
            title="Loan Closure"
            cols={MaterialMasterTable(showFormHandler)}
            data={data}
            striped
            rows={25}
            template={template}
            filters={filters}
            setFilters={setFilters}
            handleFilterChange={handleFilterChange}
            handleApplyFilter={handleApplyFilter}
            handleResetFilters={handleResetFilters}
            anchorEl={anchorEl}
            handleFilterClick={handleFilterClick}
            handleClose={handleClose}
            filterColor={Object.values(filters).some((f) => f) ? "red" : "green"}
          />
        </div>
      )}

      {/* ================= SLIDER ================= */}
      <div
        className="sliderContainer hideScrollbar"
        style={{
          position: "fixed",
          top: "25px",
          right: activeView ? "40px" : "-100%",
          width: "75%",
          height: "100vh",
          background: "#fff",
          boxShadow: "-4px 0 12px rgba(0,0,0,0.15)",
          transition: "right 0.35s ease-in-out",
          zIndex: 1000,
        }}
      >
        {renderSliderContent()}
      </div>


    </div>
  );
}

export default MaterialMasterSearch;
