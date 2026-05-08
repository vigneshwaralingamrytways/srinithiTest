import { useState, useEffect, useCallback, useRef } from 'react';
import useFetch from "use-http";
import 'bootstrap/dist/css/bootstrap.css';
import { Form, Button, Row, Col } from "react-bootstrap";
import { useForm } from "react-hook-form";
import classes from '../../../Components/Forms/CreateForm.module.css';
import { differenceInDays } from 'date-fns';
import api from '../../../Api';

function OrderItemsForm(props) {
  const { selectedItem, selectedPODate, handleEdit, quality, minvalueRange, selectedCategory, custDetails } = props
  const [selectedQuality, setSelectedQuality] = useState("");
  const [lastId, setLastId] = useState(0);
  const [defValues, setDefValues] = useState(props.selectedItem ? props?.selectedItem : {});
  const [sizeBvalue, setSizeBValue] = useState(true);
  const [finalRange, setFinalRange] = useState(props?.products?.filter(p => p.status === "Active")
    // ?.find(data => data.quality === selectedItem?.productQuality)
  );
  const [sheetOrReelValue, setSheetOrReelValue] = useState(selectedItem?.modeOfPacking == "Reel" ? "Reel" : "Sheet");
  const [calculatedValues, setCcalulatedValues] = useState({ "reamWeight": 0, "sheets": 0 });
  const [prevWatchValues, setPrevWatchValues] = useState([]);
  const [products, setProducts] = useState(props.products?.filter(p => p.status === "Active"))

  const [formFields, setFormFields] = useState({})
  const { get, post, response, put } = useFetch({ data: [] });

  let {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setError,
    clearErrors,
    setValue,
    reset,
  } = useForm({
    defaultValues: { ...defValues }, // Pass default values to useForm
  });
  useEffect(() => {
    console.log("props.selectedItem", props.selectedItem)
    setDefValues(props.selectedItem)
    reset(props.selectedItem)
  }, [props.selectedItem,props?.changedNo])
  let watchValues = watch(["productQuality", "gsm", "sizeA", "sizeB", "crDate", "colorShade", "modeOfPacking"]);

  // useEffect(() => {
  //     loadInitialData();
  // }, [custDetails?.orderType, custDetails?.productCategoryId, defValues?.modeOfPacking])

  const loadInitialData = useCallback(async (mop) => {
    const obj = await post(api + `/orderSpecification/getSpecsBasedOnOrderType`, {
      orderType: custDetails.orderType,
      productCategoryId: custDetails.productCategoryId,
      modeOfPacking: mop,
      random: Math.random()
    })
    if (response.ok) {
      setFormFields({ ...obj })
    } else {
      setFormFields({})
    }
  }, [])

  const prevParamOne = useRef(null);
  const prevCrdValue = useRef(null);
  const prevParamSeven = useRef(null);
  const validateFuntion = (param1, param2, param3, param4, param5, param6, param7) => {
    if (param1 && param1 !== prevParamOne.current) {
      setSelectedQuality(param1);
      const selectedUnitData = products.find(data => data.quality === param1);
      setFinalRange(selectedUnitData)
    }

    if (((param4 || 0) >= 0 && param3)) {
      const sizeA = parseFloat(param3);
      const sizeB = parseFloat(param4) || 0;
      // const grainValue = sizeB > sizeA ? "Long Grain" :sizeB<=0?"" : "Short Grain";
      const grainValue = sizeB <= 0
        ? ""
        : sizeB > sizeA
          ? "Long Grain"
          : "Short Grain";
      const mop = sizeB > 0 ? "Sheet" : "Reel";
      setValue("grain", grainValue);
      // setValue("modeOfPacking", mop)
      loadInitialData(mop)
    }
    if (param5 && param5 !== prevCrdValue.current) {
      const podate = new Date(selectedPODate);
      const crDate = new Date(param5);
      const noOfDays = differenceInDays(crDate, podate);
      if (noOfDays < 7) {
        setError("crDate", {
          type: "manual",
          message: `CR date should be at least 7 days From PO date`,
        });
      } else {
        clearErrors("crDate");
      }
      prevCrdValue.current = param5;
    }

    console.log("sizeb=======>", param7, prevParamSeven.current)
    if (param7 && param7 !== prevParamSeven.current) {

      setSheetOrReelValue(param7 === "Reel" ? "Reel" : "Sheet");
      { setSizeBValue(param7 === "Sheet" ? false : true) }
      if (param7 === "Reel") {
        reset({ sizeB: 0 }); // Reset Size B value when switching to Reel
      }
      prevParamSeven.current = param7;
    }
  }

  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;

    if (
      watchValues.some(
        (value, index) =>
          value !== prevWatchValues[index] &&
          value !== "" &&
          value !== undefined
      )
    ) {
      validateFuntion(watchValues[0], watchValues[1], watchValues[2], watchValues[3], watchValues[4], watchValues[5], watchValues[6]);
      calculateReamWeight(watchValues)
      setPrevWatchValues([...watchValues]);
    }
  }


  useEffect(() => {

  }, [minvalueRange]);

  useEffect(() => {
    validate(watchValues, { setError, clearErrors });
  }, [watchValues, setError, clearErrors]);

  const validateQuantity = (value) => {
    if (!value || isNaN(value) || Number(value) <= 0) {
      return !value ? "Quantity is required" : "Quantity should be a positive number";
    }
    return true;
  };

  const calculateReamWeight = (watchValues) => {
    const sizeA = parseFloat(watchValues[2] ? watchValues[2] : 0);
    const sizeB = parseFloat(watchValues[3] > 0 ? watchValues[3] : 1);
    const gsm = parseFloat(watchValues[1] ? watchValues[1] : 0);
    const noOfSheets = formFields?.noOfSheets?.split(",")[0];
    console.log("noof===>", noOfSheets, formFields)
    const reamWeightCalculation = parseFloat(Math.round((sizeA * sizeB * gsm * noOfSheets) / 10000000 * 10) / 10).toFixed(1);

    setCcalulatedValues((prevState) => ({
      ...prevState,
      reamWeight: reamWeightCalculation,
      sheets: noOfSheets,
    }));
  };

  const validateField = (value, minValue, maxValue, fieldName) => {

    if (!value || isNaN(value) || Number(value) <= 0) {
      return `Please enter a valid ${fieldName}`;
    }

    const intValue = 
    // fieldName === "Quantity" ?
    value  
    //: parseInt(value);
    if (minValue === maxValue) {
      if (intValue < minValue) {
        return `Please enter a minimum value of ${minValue} for ${fieldName}`;
      }
    } else if (intValue < minValue || intValue > maxValue) {
      return `Please enter a ${fieldName} between ${minValue} and ${maxValue}`;
    }

    return true;
  };

  const addOrder = (values) => {
    const reamWeight = calculatedValues.reamWeight;
    const sheets = calculatedValues.sheets;
    values.modeOfPacking = custDetails?.productCategoryId == 3 ? "Reel" : values.modeOfPacking;
    values.reamWeight = values?.modeOfPacking == "Reel" ? "" : reamWeight;
    values.noOfSheets = values?.modeOfPacking == "Reel" ? "" : sheets;
    console.log("valu===>", values.noOfSheets, calculatedValues)
    values.unit = finalRange?.machineName
    const coreId = formFields?.coreID?.split(",")[0];
    values.coreID = values?.modeOfPacking == "Reel" ? coreId.split(" ")[0] : ""
    const reamOd = formFields?.reamOD?.split(",")[0];
    values.reamOD = values?.modeOfPacking == "Reel" ? reamOd.split(" ")[0] : ""
    values.pckType = values?.modeOfPacking == "Sheet" ? formFields?.pckType?.split(",")[0] : ""
    values.sizeB = values?.sizeB || 0;
    if (!selectedItem?.uniqueId) {
      setLastId(prevId => prevId + 1);
      values.uniqueId = lastId + 1;
      handleEdit("Add", values)
    } else {
      values.uniqueId = selectedItem?.uniqueId;
      console.log("valu===>inside", values.noOfSheets)
      // handleEdit("Edit", { ...defValues, ...values, specStatus: "Pending" })
       handleEdit("Edit", { ...defValues, ...values, specStatus:(props.selectedItem?.modeOfPacking === values.modeOfPacking && values.specStatus === "Completed")? "Completed" : "Pending" })
    }
    reset({
      productQuality: "",
      gsm: "",
      sizeA: "",
      sizeB: 0,
      quantity: "",
      crDate: "",
      reamWeight: "",
      noOfSheets: "",
    });
    clearErrors("sizeA");
    clearErrors("sizeB");
    clearErrors("qty");
    // setFinalRange({})
  };


  return (
    <div className={classes.formcon}>
      <Form >
        <Row style={{ borderRadius: "0 .5rem", paddingTop: "1rem", margin: "0rem .5rem" }}>
          <Col md={2}>
            <Form.Group key="productQuality">
              <Form.Label htmlFor="productQuality">Product</Form.Label>
              <Form.Control
                as="select"
                id="productQuality"
                name="productQuality"
                {...register("productQuality", { required: "Product is Required" })
                }
                className={classes.formBorder}
              >
                {quality.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Form.Control>
              {errors["productQuality"] && (
                <Form.Text className="text-danger">
                  {errors["productQuality"]['message']}
                </Form.Text>
              )}
            </Form.Group>
          </Col>
          <Form.Control
            type="hidden"
            id="unit"
            name="unit"
            value={finalRange?.machineName}
            disabled
            className={classes.formBorder}
          />
          {/* <Form.Control
            type="hidden"
            id="modeOfPacking"
            name="modeOfPacking"
            className={classes.formBorder}
            value={e => { console.log("e", e); return e.target.value }}
          >
          </Form.Control> */}
          {custDetails.productCategoryId != 3 && <Col md={1}>
            <Form.Group key="modeOfPacking">
              <Form.Label htmlFor="modeOfPacking">MOP</Form.Label>
              <Form.Control
                as="select"
                id="modeOfPacking"
                name="modeOfPacking"
                {...register("modeOfPacking", { required: "Mode of Packing is Required" })}

                className={classes.formBorder}
              >
                <option value="Reel">Reel</option>
                <option value="Sheet">Sheet</option>

              </Form.Control>
              {errors["modeOfPacking"] && (
                <Form.Text className="text-danger">
                  {errors["modeOfPacking"]['message']}
                </Form.Text>
              )}
            </Form.Group>
          </Col>}
          <Col md={custDetails.productCategoryId != 3 ? 1 : 2}>
            <Form.Group key="gsm">
              <Form.Label htmlFor="gsm">GSM</Form.Label>
              <Form.Control
                as="select"
                id="gsm"
                name="gsm"
                {...register("gsm", { required: "GSM is Required" })
                }
                className={classes.formBorder}
              >
                <option value="">Select</option>
                {finalRange?.gsmValues?.split(",").map((option, index) => (
                  <option key={index} value={option}>
                    {option}
                  </option>
                ))}
              </Form.Control>
              {/* <Form.Control
                type="text"
                id="gsm"
                name="gsm"
                {...register("gsm", {
                  pattern: {
                    value: /^\d+$/, // only integers
                    message: "GSM must be an integer"
                  },
                  ...(finalRange &&
                    typeof finalRange === "object" &&
                    Object.keys(finalRange).length > 0 && {
                    validate: {
                      isValid: (value) => validateField(value, finalRange.gsmMin, finalRange.gsmMax, "gsm"),
                    },
                  }),
                })}
                className={classes.formBorder}
              /> */}
              {errors["gsm"] && (
                <Form.Text className="text-danger">
                  {errors["gsm"]['message']}
                </Form.Text>
              )}
            </Form.Group>
          </Col>
          <Col md={2}>
            <Form.Group key="sizeA">
              <Form.Label htmlFor="sizeA">Size A (in cm)</Form.Label>
              <Form.Control
                type="text"
                id="sizeA"
                name="sizeA"
                {...register("sizeA", {
                  pattern: {
                    value: /^\d+(\.\d{1})?$/, // only one decimal place allowed
                    message: "Size A must have at most one decimal place"
                  },
                  ...(finalRange &&
                    typeof finalRange === "object" &&
                    Object.keys(finalRange).length > 0 && {
                    validate: {
                      isValid: (value) => {
                        const minValue = sheetOrReelValue === "Sheet" ? finalRange.sizeaMin : finalRange.sizeaMin;
                        const maxValue = sheetOrReelValue === "Sheet" ? finalRange.sizeaMax : finalRange.sizeaMax;
                        return validateField(value, minValue, maxValue, "Size A");
                      },
                    },
                  }),
                })}
                className={classes.formBorder} />
              {errors["sizeA"] && (
                <Form.Text className="text-danger">
                  {errors["sizeA"]['message']}
                </Form.Text>
              )}
            </Form.Group>
          </Col>
          {(custDetails.productCategoryId != 3 && !sizeBvalue) && (<Col md={2}>
            <Form.Group key="sizeB">
              <Form.Label htmlFor="sizeB">Size B (in cm)</Form.Label>
              <Form.Control
                type={"number"}
                id="sizeB"
                name="sizeB"
                {...register("sizeB", {
                  pattern: {
                    value: /^\d+(\.\d{1})?$/, // only one decimal place allowed
                    message: "Size B must have at most one decimal place"
                  },
                  validate: {
                    nonNegative: (value) =>
                      custDetails?.productCategoryId == 3 || parseFloat(value) >= 0 || "Size B cannot be negative",
                    ...(finalRange &&
                      typeof finalRange === "object" &&
                      Object.keys(finalRange).length > 0 &&
                      !sizeBvalue && {
                      isInRange: (value) =>
                        validateField(value, finalRange.sizebMin, finalRange.sizebMax, "Size B"),
                    }),
                  },
                })}
                defaultValue={0}
                className={classes.formBorder}
              />
              {errors["sizeB"] && (
                <Form.Text className="text-danger">
                  {errors["sizeB"].message}
                </Form.Text>
              )}
            </Form.Group>
          </Col>)
          }
          <Col md={2}>
            <Form.Group key="quantity">
              <Form.Label htmlFor="quantity">Quantity (MT)</Form.Label>
              <Form.Control
                type="text"
                id="quantity"
                name="quantity"
                {...register("quantity", {
                  ...(finalRange &&
                    typeof finalRange === "object" &&
                    Object.keys(finalRange).length > 0 && {

                    validate: {
                      isValid: (value) => {
                        const minValue = sheetOrReelValue === "Sheet" ? (finalRange.minSheetQty) : (finalRange.minReelQty);

                        return validateField(value, minValue, minValue, "Quantity");
                      },
                    },
                  }),
                })}
                className={classes.formBorder}
              />
              {errors["quantity"] && (
                <Form.Text className="text-danger">
                  {errors["quantity"]['message']}
                </Form.Text>
              )}
            </Form.Group>
          </Col>
          <Col md={2}>
            <Form.Group key="crDate">
              <Form.Label htmlFor="crDate">CRDD </Form.Label>
              <Form.Control
                type="date"
                id="crDate"
                name="crDate"
                {...register("crDate", {
                  required: "CRDD is Required",
                  validate: (value) => {
                    const po = new Date(selectedPODate);
                    const cr = new Date(value);
                    const noOfDays = differenceInDays(cr, po);
                    return noOfDays >= 7 || "CRDD should be at least 7 days from PO date";
                  }
                })}
                className={classes.formBorder} />
              {errors["crDate"] && (
                <Form.Text className="text-danger">
                  {errors["crDate"]['message']}
                </Form.Text>
              )}
            </Form.Group>
          </Col>
          <Form.Control
            type="hidden"
            id="noOfSheets"
            name="noOfSheets"
            value={calculatedValues.sheets}
            disabled
            className={classes.formBorder}
          />
          <Form.Control
            type="hidden"
            id="reamWeight"
            name="reamWeight"
            {...register("reamWeight")}
            value={calculatedValues.reamWeight}
            disabled
            className={classes.formBorder}
          />
          <Col md={12}>
            <div className="d-flex justify-content-between align-items-center">

              {/* Left Side - Notes */}
              <p style={{ color: "red", marginTop: "10px", fontWeight: "bold" }}>
                Notes : <span style={{ color: "black", fontWeight: "normal" }}>
                  Customer Request Delivery Date (CRDD)
                </span>
              </p>

              {/* Right Side - Button */}
              <Button variant="primary" onClick={handleSubmit(addOrder)}>
                Add Details
              </Button>

            </div>
          </Col>
        </Row>
      </Form>
    </div>
  );
}

export default OrderItemsForm;