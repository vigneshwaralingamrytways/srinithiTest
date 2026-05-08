// MCQtyPopup.js
import React from "react";
import {
  Popupcard,
  PopupSimpleCard,
  CreateForm,
  Table,
  classes
} from "../../../../Components/CommonImports/CommonImports";

import MCQtyTable from "../Table/MCQtyTable";

const rowWiseFields = 2;

function MCQtyPopup(props) {
  const { saveFunction, onCancel } = props;

  const template = {
    fields: [
      {
        title: "Applicant Type (Loan Type)",
        type: "text",
        name: "storeName",
        contains: "text"
      },
      {
        title: "Description",
        type: "text",
        name: "storeType",
        contains: "text",
        
      },
      // {
      //   title: "Status",
      //   type: "select",
      //   name: "storeStatus",
      //   contains: "Select",
      //   options: [
      //     { value: "Active", label: "Active" },
      //     { value: "Inactive", label: "Inactive" }
      //   ]
      // }
    ]
  };

  const onSubmit = (values) => {
    saveFunction(values);
    onCancel();
  };

  const validate = () => {};

  return (
    <div className={classes.container}>
      <Popupcard title="CheckList To LoanType" showBack onBack={props.onCancel}>
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={onCancel}
          buttonName="Save"
        />
      </Popupcard>
    </div>
  );
}

export default MCQtyPopup;
