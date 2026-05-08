import React, { useState } from 'react';
import {
  CreateForm,
  Popupcard,
  classes,
} from '../../../Components/CommonImports/CommonImports';
import styles from './Uom.module.css';

const rowWiseFields = 3;

function AddUom(props) {

  const [prevWatchValues, setPrevWatchValues] = useState([]);

  const template = {
    fields: [

      /* ===== CONTAINER 1 ===== */
      { title: "Sanctioned Date", type: "text", name: "date", legend: "grp1", bgOnly: true },
      { title: "Sanc Amt", type: "text", name: "amount", legend: "grp1", bgOnly: true },
      { title: "Process Fee Fixed", type: "text", name: "feefixed", legend: "grp1", bgOnly: true },
      { title: "Process Fee Variable", type: "text", name: "feevariable", legend: "grp1", bgOnly: true },
      
      

      /* ===== CONTAINER 2 ===== */
      { title: "Loan Type", type: "text", name: "loantype", legend: "grp2", bgOnly: true },
      { title: "Repayment Mode", type: "text", name: "repayment", legend: "grp2", bgOnly: true },
      { title: "I-frequency", type: "text", name: "frequency", legend: "grp2", bgOnly: true },
      { title: "Loan Tenure", type: "text", name: "tenure", legend: "grp2", bgOnly: true },
      
      /* ===== CONTAINER 3 ===== */
      { title: "Int Rate", type: "text", name: "intrate", legend: "grp3", bgOnly: true },
      { title: "Catchup Interest", type: "text", name: "catchupint", legend: "grp3", bgOnly: true },
      { title: "Penal Interest Rate", type: "text", name: "penalrate", legend: "grp3", bgOnly: true },
      { title: "Grace Period", type: "text", name: "grace", legend: "grp3", bgOnly: true },
      { title: "Pre Closure Charges", type: "text", name: "closurecharges", legend: "grp3", bgOnly: true },
      { title: "Late Payment Charges", type: "text", name: "latecharges", legend: "grp3", bgOnly: true },

      
      /* ===== CONTAINER 4 ===== */
      
      { title: "TDS%", type: "text", name: "tds", legend: "grp4", bgOnly: true },
      { title: "GST%", type: "text", name: "gst", legend: "grp4", bgOnly: true },
      { title: "Loan No", type: "text", name: "loanno", legend: "grp4", bgOnly: true },
      { title: "Nature of Facility", type: "text", name: "nature", legend: "grp4", bgOnly: true },

    ],
  };

  function validate(watchValues) {
    if (
      watchValues.some(
        (value, index) =>
          value !== prevWatchValues[index] &&
          value !== "" &&
          value !== undefined
      )
    ) {
      setPrevWatchValues([...watchValues]);
    }
  }

  function onSubmit(values) {
    props.saveFunction(values);
  }

  return (
    <div className={` ${styles.addUomContainer}`}>
      <Popupcard title="Add Loan Terms" showBack onBack={props.onCancel}>
        <CreateForm
          template={template}
          rowwise={3}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          defaultValues={props.selectedItem}
          buttonName={props.selectedItem ? "Update" : "Save"}
          rowColors={[
            "#ffffff",
            "#ededed",
            "#ffffff",
            "#ededed",
          ]}
        />
      </Popupcard>
    </div>
  );

}

export default AddUom;
