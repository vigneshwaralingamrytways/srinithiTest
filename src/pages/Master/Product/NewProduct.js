import CreateForm from '../../../Components/Forms/CreateForm';
import classes from '../Master.module.css';
import Popupcard from '../../../UI/cards/Popupcard';
import { useState } from 'react';

const rowWiseFields = 3;

function NewProduct(props) {

  const [defaultValues] = useState(
    props.selectedItem
      ? {
          ...props.selectedItem,
          customerName: props.selectedItem?.productGroup?.groupName || ""
        }
      : {}
  );

  const template = {
    fields: [
      {
        title: 'Client Type',
        type: 'select',
        name: 'productCategoryId',
        contains: 'Select',
        options: [
          { value: "Individual", label: "Individual" },
          { value: "Firm", label: "Firm" },
          { value: "Company", label: "Company" }
        ]
      },
      {
        title: "Client Name",
        type: "text",
        name: "customerName",   // ? FIXED
        contains: "text",
      },
      {
        title: "Document Name",
        type: "text",
        name: "quality",
        contains: "text",
      },
      {
        title: "Document Date",
        type: "text",
        name: "gstPercentage",
        contains: "text",
      },
      
    ],
  };

  function validate() {}

  function onSubmit(values) {
    const payload = {
      ...values,
      productGroup: {
        groupName: values.customerName
      }
    };

    delete payload.customerName;

    props.ProductSave(payload);
  }

  return (
    <div className={classes.container}>
      <Popupcard title="Add Internal Doc">
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          defaultValues={defaultValues}
          buttonName="Save"
        />
      </Popupcard>
    </div>
  );
}

export default NewProduct;
