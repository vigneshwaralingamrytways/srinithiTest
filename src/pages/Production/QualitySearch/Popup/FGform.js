// FGform.jsx
import React, { useState } from "react";
import PopupCardNew from "../../../../UI/cards/PopupCardNew";
import {
  CreateForm,
  Table,
  useSelector,
  useDispatch,
  alertActions,
  PopupSimpleCard,
} from "../../../../Components/CommonImports/CommonImports";
import FGqtytable from "../Table/FGqtytable";
import styles from "./FGform.module.css";
import { Button } from "../../../../Components/CommonImports/CommonImports";

const rowWiseFields = 2;

function FGform(props) {
  const { defvalues } = props;

  // Sample data: keep real data logic intact
  const [data, setData] = useState([
    {
      approvedby: "Rahul",
      approvedon: "2025-04-01",
      remark: "Qty adjusted",
      quantity: 120,
    },
  ]);

  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const [showModal, selectedForm, selectedData] = useSelector((state) => [
    state.modalProps.showModal,
    state.modalProps.selectedForm,
    state.modalProps.selectedData,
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

  const actions = ["Status"];

  const showFormHandler = (item, action) => () => {
    // preserve original behaviour (you can expand)
    console.log("Row action", action, item);
  };

  const template = {
    fields: [
      {
        sectionTitle: "Production Info",
      },
      {
        title: "Production Date",
        type: "date",
        name: "productiondate",
        contains: "date",
        inpprops: {
          placeholder: "Select production date",
        },
      },
      {
        title: "Quantity",
        type: "number",
        name: "quantity",
        contains: "number",
        inpprops: {
          placeholder: "Enter qty",
        },
      },
      {
        title: "Batch / Lot No",
        type: "text",
        name: "batchno",
        contains: "text",
        inpprops: {
          placeholder: "Optional batch number",
        },
      },
      {
        title: "Remarks",
        type: "textarea",
        name: "remarks",
        contains: "text",
        inpprops: {
          rows: 2,
          placeholder: "Short remarks",
        },
      },
    ],
  };

  function validate(values, errorMethods) {
    // keep your validation logic; placeholder here
    let { setError, clearErrors } = errorMethods || {};
    // Example: if no production date, setError('productiondate', ...)
    return true;
  }

  function onSubmit(values) {
    // reuse your orderSave call
    if (props.orderSave) {
      props.orderSave(
        {
          id: values.id,
          orderStatusId: values.orderStatusId,
          remarks: values.remarks,
        },
        "status"
      );
    }
    AlertHandler("Saved FG quantity", "success");
    if (props.onCancel) props.onCancel();
  }

  const footer = (
    <div className={styles.footerRow}>
      <div style={{ display: "flex", gap: 8 }}>
        <Button variant="outline" onClick={props.onCancel}>
          Close
        </Button>
      </div>
      <div>
        <Button onClick={() => console.log("Add row")}>Add Row</Button>
      </div>
    </div>
  );

  return (
    <div className={styles.wrapper}>
      <PopupCardNew
        title="Finished Goods  Quantity"
        subtitle="Record production quantities & approvals"
        onClose={props.onCancel}
        footer={footer}
        maxWidth={980}
        actions={[
          { label: "Export", onClick: () => console.log("export") },
          { label: "Help", onClick: () => console.log("help") },
        ]}
      >
        <div className={styles.grid}>
          <div className={styles.formArea}>
            <CreateForm
              template={template}
              rowwise={rowWiseFields}
              defaultValues={defvalues}
              validate={validate}
              onSubmit={onSubmit}
              onCancel={props.onCancel}
              buttonName="Save"
            />
          </div>

          <div className={styles.tableArea}>
            <PopupSimpleCard className={styles.cardWrap}>
              <div className={styles.tableHeader}>
                <div>
                  <div className={styles.tableTitle}>Approval Log</div>
                  <div className={styles.tableSub}>
                    Recent approval history and remarks
                  </div>
                </div>
                <div className={styles.tableActions}>
                  <Button variant="ghost" onClick={() => console.log("filter")}>
                    Filter
                  </Button>
                </div>
              </div>

              <Table
                cols={FGqtytable(showFormHandler, actions)}
                data={data}
                striped
                className={styles.customTable}
              />
            </PopupSimpleCard>
          </div>
        </div>
      </PopupCardNew>
    </div>
  );
}

export default FGform;
