import React, { useState } from 'react';
import {
  NewTable,
  alertActions,
  useSelector,
  useDispatch,
  classes,
  Button
} from '../../../Components/CommonImports/CommonImports';
import { moduleActions } from "../../../store/module-slice";
import AddCategories from './AddCategories';
import UploadCategoryDocument from './DisbursementSignedPopup';
import RoleTable from './RoleTable';

/* ================= STATIC DATA ================= */
const STATIC_DATA = [
  {
    applicationNo: "APP001",
    groupName: "ABC Manufacturing Pvt Ltd",
    countryName: "Individual",
  },
  {
    applicationNo: "APP002",
    groupName: "XYZ Auto Components",
    countryName: "Firm",
  },
];

function RoleSearch() {
  const dispatch = useDispatch();
  const showAlert = useSelector((state) => state.alertProps.showAlert);

  const [data] = useState(STATIC_DATA);

  /* ================= SLIDER STATE ================= */
  const [showSlider, setShowSlider] = useState(false);
  const [sliderContent, setSliderContent] = useState(null);

  /* ================= ALERT ================= */
  const AlertHandler = (msg, type) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: !showAlert,
        alertMessage: msg,
        alertVariant: type,
      })
    );
  };

  /* ================= ACTION HANDLER ================= */
  const showFormHandler = (item, action) => () => {

    if (action === "Add") {
      setSliderContent(
        <AddCategories
          selectedItem={item}
          saveFunction={() => {
            AlertHandler("Saved Successfully", "success");
            setShowSlider(false);
            dispatch(moduleActions.setPopupOpen(false));
          }}
          onCancel={() => {
            setShowSlider(false);
            dispatch(moduleActions.setPopupOpen(false));
          }}


        />
      );
      setShowSlider(true);
      dispatch(moduleActions.setPopupOpen(true));
    }

    if (action === "Upload") {
      setSliderContent(
        <UploadCategoryDocument
          selectedItem={item}
          onCancel={() => {
            setShowSlider(false);
            dispatch(moduleActions.setPopupOpen(false));
          }}

        />
      );
      setShowSlider(true);
      dispatch(moduleActions.setPopupOpen(true));
    }
  };

  /* ================= RENDER ================= */
  return (
    <div className={classes.container}>

      {/* ================= TABLE ================= */}
      <div style={{

        width: '98%',
        height: '100vh',
        margin: '25px  auto'
      }}
      >
        {!showSlider && (
          <NewTable
            title="Loan Disbursement"
            cols={RoleTable(showFormHandler)}
            data={data}
            rows={10}
            striped
          />

        )}
      </div>

      {/* ================= SLIDER ================= */}
      {showSlider && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            right: 0,
            width: '82%',
            height: '100vh',
            background: '#fff',
            zIndex: 3000,
            animation: 'slideIn 0.35s ease-out',
            overflowY: 'auto',
          }}
        >


          {/* Content */}
          <div style={{ padding: '20px' }}>
            {sliderContent}
          </div>
        </div>
      )}

      {/* ================= SLIDE ANIMATION ================= */}
      <style>
        {`
          @keyframes slideIn {
            from {
              transform: translateX(100%);
            }
            to {
              transform: translateX(0);
            }
          }
        `}
      </style>

    </div>
  );
}

export default RoleSearch;
