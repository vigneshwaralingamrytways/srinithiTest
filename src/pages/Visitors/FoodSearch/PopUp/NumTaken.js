import React, { useState, useEffect, useCallback } from "react";
import CreateForm from "../../../../Components/Forms/CreateForm";
import useFetch, { Provider } from "use-http";
import Popupcard from "../../../../UI/cards/Popupcard";
const rowWiseFields = 1;

function NumTaken(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [defaultValues, setDefaultValues] = useState(props?.selectedItem?props?.selectedItem:{})

  const template = {
    fields: [
      {
        title: "Number Taken",
        type: "text",
        name: "numberTaken",
        contains: "text",
        inpprops: {
          max:props?.selectedItem?.noOfPersons
        },
        validationProps:"Number Taken in Required",
      },
    ],
  };


  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  }

  function onSubmit(values) {
    const updatedValues={...props?.selectedItem,numberTaken:values.numberTaken}
    props.saveDetails(updatedValues);
  }

  return (<>
    <Popupcard
      title="Status"
    >
      <CreateForm
        template={template}
        rowwise={rowWiseFields}
        validate={validate}
        onSubmit={onSubmit}
        onCancel={props.onCancel}
        defaultValues={defaultValues}
        buttonName="Save"
      ></CreateForm>
    </Popupcard>
  </>
  );
}

export default NumTaken;
