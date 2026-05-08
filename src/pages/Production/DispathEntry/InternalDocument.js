import React, { useState } from "react";
import { useDispatch, classes } from "../../../Components/CommonImports/CommonImports";
import { modalActions } from "../../../store/modal-Slice";
import { motion, AnimatePresence } from "framer-motion";
import { CreateForm, Table, Popupcard } from "../../../Components/CommonImports/CommonImports";
import * as FaIcons from "react-icons/fa";

const rowWiseFields = 3;

function AnotherPopup({ selectedItem, onCancel, saveFunction }) {
  const dispatch = useDispatch();

  const template = {
    fields: [
      { title: "Checklist Name", type: "text", name: "Name" },
      { title: "Seq Number", type: "text", name: "urtNo" },
      {
        title: "Status",
        type: "select",
        name: "type",
        options: [
          { value: "", label: "Select" },
          { value: "Active", label: "Active" },
          { value: "In-Active", label: "In-Active" },
        ],
      },
    ],
  };

  const validate = (values) => {
    const errors = {};
    if (!values.Name) errors.Name = "Checklist Name is required";
    if (!values.urtNo) errors.urtNo = "Seq Number is required";
    if (!values.type) errors.type = "Status is required";
    return errors;
  };

  const [data, setData] = useState([
    { id: 1, Name: "Checklist A", urtNo: "001", type: "Active" },
    { id: 2, Name: "Checklist B", urtNo: "002", type: "In-Active" },
    { id: 3, Name: "Checklist C", urtNo: "003", type: "Active" },
  ]);

  const [activeEdit, setActiveEdit] = useState(null); // track edit popup

  const onSubmit = (values) => {
    if (values.id) {
      setData((prev) => prev.map((item) => (item.id === values.id ? { ...item, ...values } : item)));
    } else {
      setData((prev) => [...prev, { ...values, id: Date.now() }]);
    }
    saveFunction && saveFunction(values);
    dispatch(modalActions.hideModalHandler());
  };

  const handleDelete = (row) => {
    setData((prev) => prev.filter((r) => r.id !== row.id));
  };

  const handleEditClick = (row) => {
    setActiveEdit(
      <Popupcard
        title="Edit Internal Checklist"
        showBack
        onBack={() => setActiveEdit(null)}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          defaultValues={row}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={() => setActiveEdit(null)}
          buttonName="Update"
        />
        <div style={{ marginTop: 20 }}>
          <Table
            cols={editCols}
            data={data}
            striped
          />
        </div>
      </Popupcard>
    );
  };

  const cols = [
    { title: "Checklist Name", render: (row) => row.Name },
    { title: "Seq Number", render: (row) => row.urtNo },
    { title: "Status", render: (row) => row.type },
    {
      title: "Edit",
      render: (row) => (
        <FaIcons.FaEdit
          style={{ cursor: "pointer", color: "#007bff" }}
          onClick={() => handleEditClick(row)}
        />
      ),
    },
  ];

  const editCols = [
    { title: "Checklist Name", render: (row) => row.Name },
    { title: "Seq Number", render: (row) => row.urtNo },
    { title: "Status", render: (row) => row.type },
    {
      title: "Delete",
      render: (row) => (
        <FaIcons.FaTrash
          style={{ cursor: "pointer", color: "#dc3545" }}
          onClick={() => handleDelete(row)}
        />
      ),
    },
  ];

  return (
    <div className={classes.container} style={{ position: "relative", minHeight: "100vh" }}>
      
      {/* Main popup table */}
      <AnimatePresence>
        {!activeEdit && (
          <motion.div
            key="mainPopup"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              minHeight: "100%",
              background: "white",
              zIndex: 1000,
              padding: "20px",
              boxSizing: "border-box",
            }}
          >
            <Popupcard
              title="Internal Checklist Documents - Individual Secured"
              showBack
              onBack={onCancel}
            >
              <CreateForm
                template={template}
                rowwise={rowWiseFields}
                defaultValues={selectedItem}
                validate={validate}
                onSubmit={onSubmit}
                onCancel={onCancel}
                buttonName="Add"
              />
              <div style={{ marginTop: 20 }}>
                <Table cols={cols} data={data} striped />
              </div>
            </Popupcard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit popup slides over main popup */}
      <AnimatePresence>
        {activeEdit && (
          <motion.div
            key="editPopup"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              minHeight: "100%",
              background: "white",
              zIndex: 1100,
              padding: "20px",
              boxSizing: "border-box",
            }}
          >
            {activeEdit}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default AnotherPopup;
