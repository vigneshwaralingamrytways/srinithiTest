import React, { useState } from "react";
import { useDispatch } from "react-redux";
import {
  Popupcard,
  Table,
  Button,
  classes,
} from "../../../Components/CommonImports/CommonImports";
import * as FaIcons from "react-icons/fa";
import UploadPopup from "./UploadPopup";
import styles from "./Upload.module.css";
import { motion, AnimatePresence } from "framer-motion";

function DisbursmentPopup({ selectedItem = {}, onCancel, saveFunction }) {
  const dispatch = useDispatch();

  /* ================= STATE ================= */
  const [showUpload, setShowUpload] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [values, setValues] = useState(selectedItem);

  const handleChange = (key, val) => {
    setValues((prev) => ({ ...prev, [key]: val }));
  };

  /* ================= TABLE DATA ================= */
  const [data, setData] = useState([
    {
      id: 1,
      date: "23-09-2025",
      type: "Disbursement",
      paid: "52000000.00",
      balance: "28000000.00",
      urtNo: "CIUBH25266407078",
    },
    {
      id: 2,
      date: "24-09-2025",
      type: "Disbursement",
      paid: "20000000.00",
      balance: "8000000.00",
      urtNo: "CIUBH25267403417",
    },
    {
      id: 3,
      date: "29-09-2025",
      type: "Disbursement",
      paid: "2500000.00",
      balance: "5500000.00",
      urtNo: "CIUBH25272404717",
    },
  ]);

  /* ================= ADD ================= */
  const onAdd = () => {
    saveFunction && saveFunction(values);
    setData((prev) => [
      ...prev,
      {
        id: Date.now(),
        date: values.disbursdate || "-",
        type: values.type,
        paid: values.amount,
        balance: "0.00",
        urtNo: values.urtNo,
      },
    ]);
  };

  /* ================= ACTIONS ================= */
  const handleUploadClick = (row) => {
    setSelectedRow(row);
    setShowUpload(true);
  };

  const handleDelete = (row) => {
    setData((prev) => prev.filter((r) => r.id !== row.id));
  };

  /* ================= SLIDE VARIANTS ================= */
  const slideVariants = {
    initial: { x: "100%", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: "-100%", opacity: 0 },
  };

  /* ================= TABLE COLS ================= */
  const cols = [
    { title: "Date", render: (row) => row.date },
    { title: "Paid", render: (row) => row.paid },
    { title: "Balance", render: (row) => row.balance },
    { title: "UTR No", render: (row) => row.urtNo },
    {
      title: "Upload",
      align: "center",
      render: (row) => (
        <FaIcons.FaUpload
          style={{ cursor: "pointer" }}
          onClick={() => handleUploadClick(row)}
        />
      ),
    },
    {
      title: "Actions",
      render: (row) => (
        <FaIcons.FaTrash
          style={{ cursor: "pointer", color: "#dc3545" }}
          onClick={() => handleDelete(row)}
        />
      ),
    },
  ];

  return (
    <div className={classes.container}>
      <AnimatePresence mode="wait">
        {/* ================= MAIN POPUP ================= */}
        {!showUpload && (
          <motion.div
            key="main-popup"
            variants={slideVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            <Popupcard
              title="First Disbursement Details"
              showBack
              onBack={onCancel}
            >
              <div className={styles.responsiveTable}>
                <div className={styles.labelCell}>Date of Disbursement</div>
                <div className={styles.valueCell}>
                  <input
                    type="date"
                    value={values.disbursdate || ""}
                    onChange={(e) =>
                      handleChange("disbursdate", e.target.value)
                    }
                  />
                </div>

                <div className={styles.labelCell}>Disbursement Type</div>
                <div className={styles.valueCell}>
                  <select
                    value={values.type || ""}
                    onChange={(e) => handleChange("type", e.target.value)}
                  >
                    <option value="">Select</option>
                    <option value="Disbursement">Disbursement</option>
                  </select>
                </div>

                <div className={styles.labelCell}>Disbursement Amount</div>
                <div className={styles.valueCell}>
                  <input
                    value={values.amount || ""}
                    onChange={(e) =>
                      handleChange("amount", e.target.value)
                    }
                  />
                </div>

                <div className={styles.labelCell}>UTR Number</div>
                <div className={styles.valueCell}>
                  <input
                    value={values.urtNo || ""}
                    onChange={(e) =>
                      handleChange("urtNo", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className={styles.popupFooter}>
                <Button variant="primary" onClick={onAdd}>
                  Add
                </Button>
                <Button variant="danger" onClick={onCancel}>
                  Cancel
                </Button>
              </div>

              <div style={{ marginTop: 20 }}>
                <Table cols={cols} data={data} striped />
              </div>
            </Popupcard>
          </motion.div>
        )}

        {/* ================= UPLOAD POPUP ================= */}
        {showUpload && (
          <motion.div
            key="upload-popup"
            variants={slideVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            
              <UploadPopup
                document={{ name: selectedRow?.urtNo }}
                onClose={() => {
                  setShowUpload(false);
                  setSelectedRow(null);
                }}
                onSave={() => {
                  setShowUpload(false);
                  setSelectedRow(null);
                }}
              />
            
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default DisbursmentPopup;
