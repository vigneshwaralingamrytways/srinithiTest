import React, { useState } from "react";
import { useDispatch } from "react-redux";
import {
  CreateForm,
  Popupcard,
  Table,
  classes,
} from "../../../Components/CommonImports/CommonImports";
import { modalActions } from "../../../store/modal-Slice";
import * as FaIcons from "react-icons/fa";
import UploadPopup from "./UploadPopup";

/* ================= CONSTANTS ================= */
const rowWiseFields = 3;

function AddCategories({ selectedItem, onCancel, saveFunction }) {
  const dispatch = useDispatch();

  /* ================= VALIDATE ================= */
  const validate = () => ({});

  /* ================= FORM TEMPLATE ================= */
  const template = {
    fields: [
      {
        title: "Date of Disbursement",
        type: "disabled",
        name: "disbursdate",
        contains: "date",
      },
      {
        title: "Disbursement Type",
        type: "select",
        name: "type",
        contains: "select",
        options: [
          { value: "", label: "Select" },
          { value: "Disbursement", label: "Disbursement" },
        ],
      },
      {
        title: "Disbursement Amount",
        type: "text",
        name: "amount",
        contains: "text",
      },
      {
        title: "UTR Number",
        type: "text",
        name: "urtNo",
        contains: "text",
      },
    ],
  };

  /* ================= STATIC TABLE DATA ================= */
  const [data, setData] = useState([
    {
      id: 1,
      date: "23-09-2025",
      type: "Disbursement",
      paid: "52000000.00",
      balance: "28000000.00",
      urtNo: "CIUBH25266407078",
    },
    { id: 2, date: "24-09-2025", type: "Disbursement", paid: "20000000.00", balance: "8000000.00", urtNo: "CIUBH25267403417", }, { id: 3, date: "29-09-2025", type: "Disbursement", paid: "2500000.00", balance: "5500000.00", urtNo: "CIUBH25272404717", },
  ]);

  /* ================= FORM SUBMIT ================= */
  const onSubmit = (values) => {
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

  /* ================= DELETE ================= */
  const handleDelete = (row) => {
    setData((prev) => prev.filter((r) => r.id !== row.id));
  };

  /* ================= OPEN UPLOAD MODAL ================= */
  const handleUploadClick = (row) => {
    dispatch(
      modalActions.showModalHandler({
        modalWidth: "35%",
        modalLeft: "35%",
        modalTitle: "Upload Document",
        showModal: true,
        selectedForm: (
          <UploadPopup
            document={{ name: row.urtNo }}
            onClose={() =>
              dispatch(modalActions.hideModalHandler())
            }
            onSave={(fileData) => {
              console.log("Saved file:", fileData);
            }}
          />
        ),
      })
    );
  };


  /* ================= TABLE COLUMNS ================= */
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
      <Popupcard title="Disbursement Details" showBack onBack={onCancel}>
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={onCancel}
          defaultValues={selectedItem}
          buttonName="Add"
        />

        <div style={{ marginTop: 20 }}>
          <Table cols={cols} data={data} striped />
        </div>
      </Popupcard>
    </div>
  );
}

export default AddCategories;
