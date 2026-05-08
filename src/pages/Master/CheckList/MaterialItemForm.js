import React, { useState, useEffect, useCallback } from 'react';

import {
  Popupcard, SearchCard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm, PopupSimpleCard
} from '../../../Components/CommonImports/CommonImports'

const MaterialItemTable = (showFormHandler, actions) => {
  return [
    {
      title: 'From',
      align: 'left',
      render: rowData => <span>{rowData.from}</span>,
    },
    {
      title: 'To',
      align: 'left',
      render: rowData => <span>{rowData.to}</span>,
    },
    {
      title: 'Client Type',
      align: 'left',
      render: rowData => <span>{rowData.checkItem}</span>,
    },
    {
      title: 'Client Name',
      align: 'left',
      render: rowData => <span>{rowData.checkItemDesc}</span>,
    },
    {
      title: 'Receipt',
      align: 'left',
      render: rowData => <span>{rowData.orderNo}</span>,
    },
    {
      title: 'Allocated',
      align: 'left',
      render: rowData => <span>{rowData.allocated}</span>,
    },
    {
      title: 'Edit',
      align: 'center',
      render: rowData => {
        return <span style={{ cursor: "pointer", color: "#007bff" }} onClick={showFormHandler(rowData, "Edit")}>Edit</span>
      },
    },
    {
      title: 'Delete',
      align: 'center',
      render: rowData => {
        return <span style={{ cursor: "pointer", color: "#dc3545" }} onClick={showFormHandler(rowData, "delete")}>Delete</span>
      },
    }
  ];
};

const rowWiseFields = 2;

function MaterialItemForm(props) {
  const { orderItems, defvalues } = props;
  const [materials, setMaterials] = useState([
    {
      checkItemsId: 1,
      from: "2025-01-15",
      to: "2025-01-20",
      checkItem: "Corporate",
      checkItemDesc: "ABC Industries Pvt Ltd",
      orderNo: "REC001",
      allocated: "1,20,000",
      checkListId: props.checkListId || 123
    },
    {
      checkItemsId: 2,
      from: "2025-02-01",
      to: "2025-02-10",
      checkItem: "SME",
      checkItemDesc: "XYZ Manufacturing Co",
      orderNo: "REC002",
      allocated: "2,50,000",
      checkListId: props.checkListId || 123
    },
    {
      checkItemsId: 3,
      from: "2025-02-15",
      to: "2025-02-25",
      checkItem: "Corporate",
      checkItemDesc: "Lucas TVS Ltd",
      orderNo: "REC003",
      allocated: "4,60,000",
      checkListId: props.checkListId || 123
    },
    {
      checkItemsId: 4,
      from: "2025-03-01",
      to: "2025-03-15",
      checkItem: "SME",
      checkItemDesc: "Jayem Automotives",
      orderNo: "REC004",
      allocated: "1,75,000",
      checkListId: props.checkListId || 123
    },
    {
      checkItemsId: 5,
      from: "2025-03-20",
      to: "2025-04-05",
      checkItem: "Corporate",
      checkItemDesc: "PQR Auto Components",
      orderNo: "REC005",
      allocated: "2,95,000",
      checkListId: props.checkListId || 123
    }
  ]);
  
  const [mat, setMat] = useState({});
  const { get, post, response, loading, error } = useFetch({ data: [] });
  
  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const [showModal, selectedForm, selectedData, modalWidth, modalLeft] = useSelector((state) => [
    state.modalProps.showModal,
    state.modalProps.selectedForm,
    state.modalProps.selectedData,
    state.modalProps.modalWidth,
    state.modalProps.modalLeft,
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
    // Static save simulation
    setTimeout(() => {
      if (entry.checkItemsId) {
        // Update existing
        setMaterials(
          materials.map((material) =>
            material.checkItemsId === entry.checkItemsId
              ? { ...entry, checkItemsId: entry.checkItemsId }
              : material
          )
        );
        AlertHandler("Item Updated Successfully", "success");
      } else {
        // Add new
        const newItem = {
          ...entry,
          checkItemsId: Date.now(),
          checkListId: props.checkListId || 123
        };
        setMaterials([newItem, ...materials]);
        AlertHandler("Item Saved Successfully", "success");
      }
    }, 500);
  };

  const deleteDetails = async (entry) => {
    // Static delete simulation
    setTimeout(() => {
      setMaterials(
        materials.filter((material) => material.checkItemsId !== entry.checkItemsId)
      );
      AlertHandler("Item Deleted Successfully", "success");
    }, 300);
  };

  const loadInitialData = useCallback(async () => {
    // Static data already loaded
  }, []);

  useEffect(() => {
    loadInitialData();
  }, []);

  const actions = ["Status"];
  const showFormHandler = (item, action) => () => {
    if (action === "Edit") {
      setMat(item);
    } else if (action === "delete") {
      deleteDetails(item);
    }
  };

  const template = {
    fields: [
      {
        title: "From",
        type: "text",
        name: "from",
        contains: "text",
        inpprops: { md: 8 }
      },
      {
        title: "To",
        type: "text",
        name: "to",
        contains: "text",
        inpprops: { md: 8 }
      },
      {
        title: "Client Type",
        type: "select",
        name: "checkItem",
        contains: "text",
        options: [
          { value: "Corporate", label: "Corporate" },
          { value: "SME", label: "SME" },
          { value: "Individual", label: "Individual" }
        ],
        inpprops: { md: 8 }
      },
      {
        title: "Client Name",
        type: "text",
        name: "checkItemDesc",
        contains: "text",
        inpprops: { md: 4 }
      },
      {
        title: "Receipt",
        type: "select",
        name: "orderNo",
        contains: "text",
        options: [
          { value: "REC001", label: "REC001" },
          { value: "REC002", label: "REC002" },
          { value: "REC003", label: "REC003" },
          { value: "REC004", label: "REC004" },
          { value: "REC005", label: "REC005" }
        ],
        inpprops: { md: 4 }
      },
      {
        title: "Allocated",
        type: "text",
        name: "allocated",
        contains: "text",
        inpprops: { md: 4 }
      },
      {
        type: "hidden",
        name: "checkListId",
        value: props.checkListId || 123,
        inpprops: { md: 4 }
      },
    ],
  };

  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  }

  function onSubmit(values) {
    saveDetails(values);
    setMat({}); // Reset form
  }

  return (
    <div className={classes.container}>
      <Popupcard title="Loan Receipt">
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          defaultValues={mat}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={() => setMat({})}
          buttonName="Save"
        />
        <PopupSimpleCard>
          <Table
            cols={MaterialItemTable(showFormHandler, actions)}
            data={materials}
            striped
          />
        </PopupSimpleCard>
      </Popupcard>
    </div>
  );
}

export default MaterialItemForm;
