import React, { useState } from "react";
import classes from "./orders.module.css";
import { NewTable } from "../../../Components/CommonImports/CommonImports";
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from "../../../store/alert-slice";
import SupplierTable from "./SupplierTable";
import SupplierForm from "./SupplierForm";
import SupplierDetails from "./SupplierDetails";
import { motion } from "framer-motion";

function SupplierSearch() {
  const dispatch = useDispatch();
  const showAlert = useSelector((state) => state.alertProps.showAlert);

  /* ================= STATIC DATA ================= */
  const staticSuppliers = [
    { supplierId: 1, rowId: 1, applicationNo: "SUP-10021", groupName: "Ramesh Traders", countryName: "Domestic", loanStatus: "PENDING", verifiedBy: "Check Status", Remarks: "New supplier registration", AppNo: "SUP-10021" },
    { supplierId: 2, rowId: 2, applicationNo: "SUP-10022", groupName: "Suresh Industries", countryName: "Export", loanStatus: "APPROVED", verifiedBy: "Check Status", Remarks: "Documents verified", AppNo: "SUP-10022" },
    { supplierId: 3, rowId: 3, applicationNo: "SUP-10023", groupName: "Kumar Enterprises", countryName: "Domestic", loanStatus: "REJECTED", verifiedBy: "Check Status", Remarks: "Insufficient documents", AppNo: "SUP-10023" },
  ];

  const [suppliers, setSuppliers] = useState(staticSuppliers);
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

  /* ================= SAVE STATUS ================= */
  const saveSupplier = (supplier) => {
    setSuppliers((prev) =>
      prev.map((row) =>
        row.supplierId === supplier.supplierId
          ? {
            ...row,
            loanStatus: supplier.loanStatus,
            Remarks: supplier.Remarks,
            verifiedBy: "You",
          }
          : row
      )
    );

    AlertHandler("Supplier status updated successfully", "success");
    closeSlider();
  };

  /* ================= SLIDER HANDLERS ================= */
  const showFormHandler = (item, action) => () => {
    if (action === "Verify") {
      setSuppliers((prev) =>
        prev.map((row) =>
          row.supplierId === item.supplierId
            ? { ...row, loanStatus: "APPROVED", verifiedBy: "You" }
            : row
        )
      );
      AlertHandler(`${item.applicationNo} verified successfully`, "success");
      return;
    }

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

  /* ================= FILTER ================= */
  const template = {
    fields: [
      { title: "Application No", type: "text", name: "applicationNo" },
      { title: "Supplier Name", type: "text", name: "groupName" },
      {
        title: "Country",
        type: "select",
        name: "countryName",
        options: [
          { value: "Domestic", label: "Domestic" },
          { value: "Export", label: "Export" },
        ],
      },
      {
        title: "Status",
        type: "select",
        name: "loanStatus",
        options: [
          { value: "PENDING", label: "PENDING" },
          { value: "APPROVED", label: "APPROVED" },
          { value: "REJECTED", label: "REJECTED" },
        ],
      },
    ],
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleApplyFilter = () => {
    const filtered = staticSuppliers.filter((row) =>
      Object.entries(filters).every(([key, value]) => {
        if (!value) return true;
        return row[key]?.toString().toLowerCase().includes(value.toLowerCase());
      })
    );
    setSuppliers(filtered);
  };

  const handleResetFilters = () => {
    setFilters({});
    setSuppliers(staticSuppliers);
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
          width: "98%",        // ? minimized width
          margin: "25px auto",    // ? centered
        }}
      >

        <NewTable
          title="Approve Internal Memo"
          cols={SupplierTable(showFormHandler)}
          data={suppliers}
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
          top: '15px',
          right: '10px',
          width: "98%",        // ? reduced popup width
          height: "100%",
          background: "#fff",
          boxShadow: "-6px 0 16px rgba(0,0,0,0.15)",
          zIndex: 1000,
          overflowY: "auto",
        }}
      >


        {slider.open && slider.action === "STATUS_EDIT" && (
          <SupplierForm
            selectedItem={slider.item}
            suppliersave={saveSupplier}
            onCancel={closeSlider}
          />
        )}

        {slider.open &&
          (slider.action === "edit" || slider.action === "EDIT") && (
            <SupplierDetails item={slider.item} onClose={closeSlider} />
          )}
      </motion.div>
    </div>
  );
}

export default SupplierSearch;
