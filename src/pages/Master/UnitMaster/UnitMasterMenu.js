import React, { useState } from 'react';
import classes from '../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api from '../../../Api';
import useFetch from "use-http";
import { format } from 'date-fns';
import { NewTable } from '../../../Components/CommonImports/CommonImports';
import UnitMasterTable from './Table/UnitMasterTable';
import PriceUpload from './PopUp/PriceUpload';
import NewStatus from '../PriceApproval/NewStatus';
// import NewTable from "../../../Components/NewTable/NewTable";

const rowWiseFields = 4;

function UnitMasterMenu(props) {

  const dispatch = useDispatch();
  const { post, response } = useFetch();

  /* =======================
     STATIC TABLE DATA
     ======================= */
  const [regions] = useState([
    {
      loanno: "LN-001",
      unitname: "PM 1",
      pricedate: "01-04-2024 to 31-03-2025",
      termsLastDate: " 8,50,000",
      catchup: " 25,000",
      ppldue: " 1,20,000",
      interestdue: " 18,500",
      duedays: 12,
      totaldue: " 1,63,500",
      intrate: "10.5%",
      Frequency: "Monthly",
      duedate: "15-12-2025",
      tenure: "24 Months",
    },
    {
      loanno: "LN-002",
      unitname: "PM 2",
      pricedate: "01-06-2024 to 31-05-2026",
      termsLastDate: " 12,00,000",
      catchup: " 40,000",
      ppldue: " 2,10,000",
      interestdue: " 32,000",
      duedays: 0,
      totaldue: " 2,42,000",
      intrate: "11%",
      Frequency: "Quarterly",
      duedate: "01-01-2026",
      tenure: "36 Months",
    },
    {
      loanno: "LN-003",
      unitname: "PM 3",
      pricedate: "01-01-2025 to 31-12-2027",
      termsLastDate: " 5,75,000",
      catchup: " 10,000",
      ppldue: " 75,000",
      interestdue: " 8,750",
      duedays: 5,
      totaldue: " 93,750",
      intrate: "9.75%",
      Frequency: "Monthly",
      duedate: "20-12-2025",
      tenure: "18 Months",
    },
    {
      loanno: "LN-004",
      unitname: "PM 4",
      pricedate: "01-07-2024 to 30-06-2026",
      termsLastDate: " 9,00,000",
      catchup: " 30,000",
      ppldue: " 1,50,000",
      interestdue: " 21,000",
      duedays: 30,
      totaldue: " 2,01,000",
      intrate: "10%",
      Frequency: "Monthly",
      duedate: "10-12-2025",
      tenure: "24 Months",
    },
    // {
    //   loanno: "LN-005",
    //   unitname: "Export",
    //   pricedate: "01-10-2024 to 30-09-2027",
    //   termsLastDate: "? 15,00,000",
    //   catchup: "? 60,000",
    //   ppldue: "? 3,00,000",
    //   interestdue: "? 45,000",
    //   duedays: 0,
    //   totaldue: "? 3,45,000",
    //   intrate: "12%",
    //   Frequency: "Half-Yearly",
    //   duedate: "31-12-2025",
    //   tenure: "48 Months",
    // },
  ]);

  /* =======================
     ALERT HANDLER
     ======================= */
  const AlertHandler = (msg, type) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: msg,
        alertVariant: type,
      })
    );
  };

  /* =======================
     FILE UPLOAD HANDLER
     ======================= */
  const saveDetails = async (order, action) => {
    const apiPath =
      action === "Priceupload"
        ? "/regionrates/upload"
        : "/discountMaster/upload";

    const formData = new FormData();
    formData.append("month", format(new Date(), 'MMMM-yy'));
    formData.append("file", order.file[0]);

    dispatch(modalActions.hideModalHandler());
    AlertHandler("Uploading file. Please wait...", "info");

    await post(api + apiPath, formData);

    if (response.ok) {
      AlertHandler("File uploaded successfully", "success");
    } else {
      AlertHandler("Upload failed", "danger");
    }
  };

  /* =======================
     ACTIONS & MODALS
     ======================= */
  const actions = ["Priceupload", "TermsUpload", "NewStatus"];

  const showFormHandler = (item, action) => () => {
    if (action === "Priceupload" || action === "TermsUpload") {
      dispatch(
        modalActions.showModalHandler({
          showModal: true,
          modalWidth: '48%',
          modalLeft: '26%',
          selectedData: item,
          selectedForm: (
            <PriceUpload
              selectedItem={item}
              saveDetails={saveDetails}
              action={action}
              uploadTitle={action === "Priceupload" ? "Price Upload" : "Terms Upload"}
              onCancel={() => dispatch(modalActions.hideModalHandler())}
            />
          ),
        })
      );
    }

    if (action === "NewStatus") {
      dispatch(
        modalActions.showModalHandler({
          showModal: true,
          modalWidth: '48%',
          modalLeft: '26%',
          selectedData: item,
          selectedForm: (
            <NewStatus
              selectedItem={item}
              onCancel={() => dispatch(modalActions.hideModalHandler())}
            />
          ),
        })
      );
    }
  };

  /* =======================
     SEARCH TEMPLATE
     ======================= */
  const template = {
    fields: [
      {
        title: "Client Name",
        type: "text",
        name: "unitname",
        contains: "text",
      },
    ],
  };

  const validate = () => {};
  const onSubmit = (values) => console.log(values);

  return (
    <div className={classes.container}>
      <NewTable
        title="View Loan Dashboard"
        cols={UnitMasterTable(showFormHandler, actions)}
        data={regions}
        rows={25}
        striped
        template={template}
        rowwise={rowWiseFields}
        validate={validate}
        onSubmit={onSubmit}
        onCancel={props.onCancel}
        buttonName="Search"
      />
    </div>
  );
}

export default UnitMasterMenu;
