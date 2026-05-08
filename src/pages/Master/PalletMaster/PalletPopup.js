import React, { useState, useEffect, useCallback } from "react";

import {
  Popupcard,
  CreateForm,
  Table,
  alertActions,
  useSelector,
  useDispatch,
  classes,
  PopupSimpleCard,
} from "../../../Components/CommonImports/CommonImports";

const PalletMasterItemTable = (showFormHandler, actions) => {
  return [
    {
      title: "Client Type",
      align: "left",
      render: (rowData) => <span>{rowData.clienttype}</span>,
    },
    {
      title: "Client",
      align: "left",
      render: (rowData) => <span>{rowData.client}</span>,
    },
    {
      title: "Loan No",
      align: "left",
      render: (rowData) => <span>{rowData.loanno}</span>,
    },
    {
      title: "Request Type",
      align: "left",
      render: (rowData) => <span>{rowData.requestType}</span>,
    },
    {
      title: "Request Date",
      align: "left",
      render: (rowData) => <span>{rowData.date}</span>,
    },
    {
      title: "Remarks",
      align: "left",
      render: (rowData) => <span>{rowData.remarks}</span>,
    },
    {
      title: "Edit",
      align: "center",
      render: (rowData) => (
        <span
          style={{ cursor: "pointer", color: "#007bff" }}
          onClick={showFormHandler(rowData, "Edit")}
        >
          Edit
        </span>
      ),
    },
    {
      title: "Delete",
      align: "center",
      render: (rowData) => (
        <span
          style={{ cursor: "pointer", color: "#dc3545" }}
          onClick={showFormHandler(rowData, "delete")}
        >
          Delete
        </span>
      ),
    },
  ];
};

const rowWiseFields = 4;

function PalletMasterItemForm(props) {
  const [items, setItems] = useState([
    {
      id: 1,
      clienttype: "A",
      client: "20240419",
      loanno: "Make A",
      requestType: "Type A",
      date: "2025-12-01",
      remarks: "First pallet remark",
    },
    {
      id: 2,
      clienttype: "B",
      client: "2084089",
      loanno: "Make B",
      requestType: "Type B",
      date: "2025-11-30",
      remarks: "Second pallet remark",
    },
    {
      id: 3,
      clienttype: "C",
      client: "8940419",
      loanno: "Make C",
      requestType: "Type C",
      date: "2025-12-05",
      remarks: "Third pallet remark",
    },
  ]);

  const [selectedItem, setSelectedItem] = useState({});

  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const dispatch = useDispatch();

  const AlertHandler = (alertContent, alertType) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: !showAlert,
        alertMessage: alertContent,
        alertVariant: alertType,
      })
    );
  };

  const saveDetails = async (entry) => {
    setTimeout(() => {
      if (entry.id) {
        setItems(
          items.map((itm) => (itm.id === entry.id ? { ...entry } : itm))
        );
        AlertHandler("Item Updated Successfully", "success");
      } else {
        const newItem = {
          ...entry,
          id: Date.now(),
        };
        setItems([newItem, ...items]);
        AlertHandler("Item Saved Successfully", "success");
      }
      setSelectedItem({});
    }, 500);
  };

  const deleteDetails = async (entry) => {
    setTimeout(() => {
      setItems(items.filter((itm) => itm.id !== entry.id));
      AlertHandler("Item Deleted Successfully", "success");
    }, 300);
  };

  const loadInitialData = useCallback(async () => {}, []);

  useEffect(() => {
    loadInitialData();
  }, []);

  const actions = ["Status"];
  const showFormHandler = (item, action) => () => {
    if (action === "Edit") {
      setSelectedItem(item);
    } else if (action === "delete") {
      deleteDetails(item);
    }
  };

  const template = {
    fields: [
      {
        title: "Client Type",
        type: "select",
        name: "clienttype",
        contains: "text",
        options: [
          { value: "A", label: "A" },
          { value: "B", label: "B" },
          { value: "C", label: "C" },
          { value: "D", label: "D" },
        ],
        inpprops: { md: 8 },
      },
      {
        title: "Client",
        type: "text",
        name: "client",
        contains: "text",
        inpprops: { md: 8 },
      },
      {
        title: "Loan No",
        type: "text",
        name: "loanno",
        contains: "text",
        inpprops: { md: 8 },
      },
      {
        title: "Request Type",
        type: "text",
        name: "requestType",
        contains: "text",
        inpprops: { md: 8 },
      },
      {
        title: "Request Date",
        type: "text",
        name: "date",
        contains: "text",
        inpprops: { md: 8 },
      },
      {
        title: "Remarks",
        type: "text",
        name: "remarks",
        contains: "text",
        inpprops: { md: 8 },
      },
      {
        type: "hidden",
        name: "id",
        value: selectedItem.id || null,
      },
    ],
  };

  function validate(watchValues, errorMethods) {
    // You can add validation logic here if needed
    let { errors, setError, clearErrors } = errorMethods;
  }

  function onSubmit(values) {
    saveDetails(values);
  }

  return (
    <div className={classes.container}>
      <Popupcard title="Customer IDL Details">
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          defaultValues={selectedItem}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={() => setSelectedItem({})}
          buttonName="Save"
        />
        <PopupSimpleCard>
          <Table cols={PalletMasterItemTable(showFormHandler, actions)} data={items} striped />
        </PopupSimpleCard>
      </Popupcard>
    </div>
  );
}

export default PalletMasterItemForm;
