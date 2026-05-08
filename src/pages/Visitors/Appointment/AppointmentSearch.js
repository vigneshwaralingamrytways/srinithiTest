import React, { useState, useEffect, useCallback } from 'react';
import SearchCard from '../../../UI/cards/SearchCard';
import CreateForm from '../../../Components/Forms/CreateForm';
import Table from '../../../Components/tables/Table';
import SimpleCard from '../../../UI/cards/SimpleCard';
import classes from '../Visitors.module.css'
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, { downloadLink } from '../../../Api';
import useFetch, { Provider } from "use-http";
import AppointmentSearchTable from './Table/AppointmentSearchTable';
import { Row, Col, Button, Alert } from "react-bootstrap";
import NewAppointment from './Popup/NewAppointment'
import { ApprovalForm } from "../../../Components/CommonImports/CommonImports"
import saveAs from "file-saver"
import LoadingPopup from '../../../Components/SearchViewPopup/LoadingPopup';
import WebcamCapture from './Popup/WebCamCapture';
import QRScanner from './QrScanner';
import { FaSearchLocation } from 'react-icons/fa';

const rowWiseFields = 4;

function AppointmentSearch(props) {

  const gateId = localStorage.getItem("gateId")
  const role = localStorage.getItem("roleId")
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [data, setData] = useState([])
  const [showPopup, setShowPopup] = useState(false)
  const [visitors, setVisitors] = useState([]);
  const [type, setType] = useState([{ value: "", label: "Select" }]);
  const [gate, setGate] = useState([{ value: "", label: "Select" }]);
  const [mode, setMode] = useState([{ value: "", label: "Select" }]);
  const [units, setUnits] = useState([{ value: "", label: "Select" }])
  const loadInitialData = useCallback(async () => {
    const initialdata = await post(api + "/visitorsPass/listAll", { "id": Math.random(), "loadTime": Date().toLocaleString() });
    const loadedUnits = await post(api + "/unitmaster/loadOptionsDto", {});
    const loadedType = await post(api + "/loadCategories/loadOptions", { catName: "Visitor Type" });
    const loadedMode = await post(api + "/loadCategories/loadOptions", { catName: "Purchase Gate Entry Mode" });
    const gateMaster = await post(api + "/gateMaster/getAllGateMasters", { "id": Math.random() });

    if (response.ok) {
      const dataArray = Array.isArray(initialdata)
        ? initialdata
        : Array.isArray(initialdata?.data)
          ? initialdata.data
          : Array.isArray(initialdata?.content)
            ? initialdata.content
            : [];

      const todayDate = new Date().toISOString().split("T")[0];

      const filteredDataByEntryDate = dataArray.filter(p => {
        const rawDate = p?.visitingDate ? p?.visitingDate : p?.entryDate ? p?.entryDate : "";
        if (!rawDate) return false;
        const visitingDate = new Date(rawDate).toISOString().split("T")[0];
        return visitingDate === todayDate && (role == 1 || p.gateId == gateId);
      });

      setVisitors(filteredDataByEntryDate);

      const unitsArray = Array.isArray(loadedUnits) ? loadedUnits : loadedUnits?.data ?? [];
      setUnits([{ value: "", label: "Select" }, ...unitsArray]);

      const modeArray = Array.isArray(loadedMode) ? loadedMode : loadedMode?.data ?? [];
      setMode([...modeArray]);

      const typeArray = Array.isArray(loadedType) ? loadedType : loadedType?.data ?? [];
      setType([{ value: "", label: "Select" }, ...typeArray]);

      const gateMasterArray = Array.isArray(gateMaster) ? gateMaster : gateMaster?.data ?? [];
      const mappedData = gateMasterArray.map(({ gateId, gateName }) => ({
        value: gateId,
        label: gateName,
      }));
      setGate([{ value: "", label: "Select" }, ...mappedData]);
    }
  }, [post, response, role, gateId]);

  useEffect(() => {
    loadInitialData();

  }, []);



  const saveDetails = async (entry) => {
    //  procMaps
    const gateEntryapi = entry.visitorId ? "/visitorsPass/update" : "/visitorsPass/create";
    const returnObject = await post(api + gateEntryapi, entry);
    console.log("create==", returnObject)
    console.log("Values==", entry)
    if (response.ok) {
      if (entry.visitorId) {
        setVisitors(
          visitors.map((purchase) =>
            purchase.visitorId === returnObject.visitorId
              ? returnObject
              : purchase
          )
        );
        dispatch(modalActions.hideModalHandler());
        if (entry?.priorAppointment == "No")
          AlertHandler("Visitor Pass Updated Successfully", "success");
        else
          AlertHandler("Appointment Updated Successfully", "success");
      } else if (returnObject.visitorId > 0) {
        setVisitors([returnObject, ...visitors]);
        dispatch(modalActions.hideModalHandler());
        if (entry?.priorAppointment == "No")
          AlertHandler("Visitor Pass Saved Successfully", "success");
        else
          AlertHandler("Appointment Saved Successfully", "success");
      }
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Failed to Save the Details", "danger");
    }
  };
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

  const updateTimeOnClick = async (values, action) => {
    // Capture the current date-time when the button is clicked
    var differenceInMillis = 0;
    const currentTime = new Date().toISOString();
    const getLocalDate = new Date()
    const getInTime = values.inTime;
    const getOutTime = values.outTime

    if (action === "inTime" && values.inTime != null && values.inTime != "") {
      differenceInMillis = getLocalDate - new Date(values.inTime);
      values.inTime = currentTime;
    }
    if (action === "outTime" && values.outTime != null && values.outTime != "") {
      differenceInMillis = getLocalDate - new Date(values.outTime);
      values.outTime = currentTime;
    }
    const differenceInMinutes = differenceInMillis / (1000 * 60);
    if (differenceInMinutes <= 30) {
      const ac = action == "inTime" ? "intime" : "outtime"
      const returnObject = await post(api + "/visitorsPass/" + ac, values);
      setVisitors(
        visitors.map((purchase) =>
          purchase.visitorId === returnObject.visitorId
            ? returnObject
            : purchase
        )
      );
    }
    else {
      values.inTime = getInTime;
      values.outTime = getOutTime
      AlertHandler("Cant update the time after 30 minutes", "danger");
    }
  }


  const handleSendSms = async (rowData) => {
    const passNo = rowData.passNo
    const val = {
      passNo: passNo
    }
    try {
      const orderapi = "/visitorsPass/sendSms";

      const returnObject = await post(api + orderapi, val);
      console.log(" result for sent sms", returnObject)
      if (response.ok) {
        AlertHandler("Sms Sent SuccusFully", "succuss")
        setShowPopup(false)
      }
      else {
        AlertHandler("Sms Sent Failed", "danger")
        setShowPopup(false)
      }
    }
    catch (error) {
      console.error('Error during Send Sms:', error);
    }
  }

  const handleSendEmail = async (rowData) => {
    const passNo = rowData.passNo
    const val = {
      passNo: passNo
    }
    try {
      const orderapi = "/visitorsPass/sendEmail";

      const returnObject = await post(api + orderapi, val);
      console.log(" result for sent sms", returnObject)
      if (response.ok) {
        AlertHandler("Email Sent SuccusFully", "succuss")
        setShowPopup(false)
      }
      else {
        AlertHandler("Email Sent Failed", "danger")
        setShowPopup(false)
      }
    }
    catch (error) {
      console.error('Error during Send Sms:', error);
    }
  }

  const handleSendWhatsAppMessage = async (rowData) => {
    const passNo = rowData.passNo
    const val = {
      passNo: passNo
    }
    try {
      const orderapi = "/visitorsPass/sendWhatsApp";

      const returnObject = await post(api + orderapi, val);
      console.log(" result for sent sms", returnObject)
      if (response.ok) {
        AlertHandler("WhatsAppMessage  Sent SuccusFully", "succuss")
        setShowPopup(false)
      }
      else {
        AlertHandler("WhatsAppMessage  Sent Failed", "danger")
        setShowPopup(false)
      }
    }
    catch (error) {
      console.error('Error during Send Sms:', error);
    }
  }
  const handleQrScaning = async (rowData) => {
    const passNo = rowData.passNo
    try {
      const val = {
        passNo: passNo,
        visitorId: rowData.visitorId
      }
      console.log(" val:", val)
      console.log(" pass nO:", rowData)
      const result = await post(api + "/visitorsPass/scanQr", val);

      console.log(" result for the Scan Qr", result)
      if (response.ok) {

        AlertHandler(result, "success");
        dispatch(modalActions.hideModalHandler());
      } else {
        console.log("failed qr scaning", response)
        AlertHandler("Scan failed", "danger");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDownload = async (rowData) => {
    try {
      const orderapi = "/jasperReports/reportVisitorGatePass";

      const returnObject = await post(api + orderapi, rowData);

      // Log the entire response object for debugging

      console.log(" print", rowData)
      if (response.ok) {
        // console.log("docReport",docReport)

        const blob = await response.blob();
        const now = new Date();
        const formattedDate = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getFullYear()).slice(-2)}_${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}-${String(now.getSeconds()).padStart(2, '0')}`;

        // Generate the file name with the date
        const fileName = `VisitorPass_${formattedDate}.pdf`;
        console.log("genereatedfile", fileName)
        saveAs(blob, fileName)
        setShowPopup(false)
      } else {
        setShowPopup(false)
        AlertHandler('Error downloading the document: Response data is undefined.', "danger");
      }
    } catch (error) {
      console.error('Error during download:', error);
    }
  }

  const actions = ["edit", "intime", "outtime", "Add", "print", "sendSms", "WhatsApp", "email"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "edit") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <NewAppointment
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={item}
              saveDetails={saveDetails}
              gate={gate}
              units={units}
              mode={mode}
              type={type}
            />
          ),
          showModal: true,
        })
      );
    }
    else if (action === "inTime" || action === "outTime") {
      updateTimeOnClick(item, action)
    }
    // else if (action === "intime") {
    //   dispatch(
    //     modalActions.showModalHandler({
    //       selectedData: { ...item },
    //       modalWidth: '24%',
    //       modalLeft: '38%',
    //       selectedForm: (
    //         <InTime
    //           onCancel={() => dispatch(modalActions.hideModalHandler())}
    //           selectedItem={item}
    //           saveDetails={saveDetails}
    //           units={units}
    //           mode={mode}
    //           type={type}
    //         />
    //       ),
    //       showModal: true,
    //     })
    //   );
    // }
    // else if (action === "outtime") {
    //   dispatch(
    //     modalActions.showModalHandler({
    //       selectedData: { ...item },
    //       modalWidth: '24%',
    //       modalLeft: '38%',
    //       selectedForm: (
    //         <OutTime
    //           onCancel={() => dispatch(modalActions.hideModalHandler())}
    //           selectedItem={item}
    //         //   saveDetails = {editDetails}
    //         />
    //       ),
    //       showModal: true,
    //     })
    //   );
    // }
    else if (action === "approval") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '46%',
          modalLeft: '26%',
          selectedForm: (
            <ApprovalForm
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              processName="Visitor Entry"
              processId={item.visitorId}
            />
          ),
          showModal: true,
        })
      );
    }
    else if (action === "Add") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '66%',
          modalLeft: '17%',
          selectedForm: (
            <NewAppointment
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={item}
              saveDetails={saveDetails}
              gate={gate}
              units={units}
              mode={mode}
              type={type}
            />
          ),
          showModal: true,
        })
      );
    }
    else if (action === "print") {
      setShowPopup(true)
      handleDownload(item)
    }
    else if (action === "sendSms") {
      setShowPopup(true)
      handleSendSms(item)
    }
    else if (action === "sendEmail") {
      setShowPopup(true)
      handleSendEmail(item)
    }
    else if (action === "sendWhatsApp") {
      setShowPopup(true)
      handleSendWhatsAppMessage(item)
    }
    else if (action === "scanQR") {
      dispatch(
        modalActions.showModalHandler({
          modalWidth: '45%',
          modalLeft: '25%',
          selectedForm: (
            <div style={{ minHeight: "90vh" }}>
              <QRScanner
                onScanSuccess={handleQrScaning(item)}
                onClose={() => dispatch(modalActions.hideModalHandler())}
              />
            </div>
          ),
          showModal: true,
        })
      );
    }
    else if (action === "photo") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '45%',
          modalLeft: '25%',
          selectedForm: (
            <div style={{ minHeight: "90vh" }}>
              <WebcamCapture
                onCancel={() => dispatch(modalActions.hideModalHandler())}
                selectedItem={item}
              />
            </div>
          ),
          showModal: true,
        })
      );
    }
  };
  const template = {
    fields: [
      {
        title: "From Date",
        type: "date",
        name: "fromDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
        },
      }, {
        title: "To Date",
        type: "date",
        name: "toDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
        },
      },
      {
        title: "Created By",
        type: "text",
        name: "createBy",
        contains: "text",
        inpprops: {},
      },
      {
        title: "Department",
        type: "text",
        name: "department",
        contains: "text",
        inpprops: {},
      },

    ],
  };


  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;

  }

  async function onSubmit(values) {
    const obj = await post(api + `/visitorsPass/search`, values);
    if (obj.length > 0) {
      setVisitors(obj)
    }
    else {
      setVisitors([])
    }

  }

  return (
    <div className={classes.container}>
      <LoadingPopup showPopup={showPopup} />
      <FaSearchLocation style={{ cursor: 'pointer', fontSize: '24px', color: '#007bff', marginBottom: '10px' }}
        onClick={showFormHandler({}, "scanQR")}
      />
      <SearchCard
        title="Appointment search"
        buttonName="Add Appointment"
        onHeaderClick={showFormHandler({}, "Add")}
        bottonShow={showModal}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Search"

        ></CreateForm>

      </SearchCard>

      <SimpleCard md={12}>
        {/* <Row>
          <Col md={1}>
                      <Button
              variant="secondary"
             
              onClick={showFormHandler({}, "intime")} 
             //  disabled 
            >
              In Time
            </Button> 
            </Col>
            <Col md={2}>
            <Button
            variant="primary"
           
            onClick={showFormHandler({}, "outtime")} 
          >
            Out Time
          </Button>

          </Col>
  </Row> */}
        <Table cols={AppointmentSearchTable(showFormHandler, actions)}
          data={visitors} striped
          rows={10} />

      </SimpleCard>
    </div>
  );
}

export default AppointmentSearch;


