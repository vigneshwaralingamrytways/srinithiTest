import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Clock } from "lucide-react";
import styles from "./ConfirmedOrder.module.css"; // Import CSS module
import { Button } from "react-bootstrap";
import api from "../../../Api";
import { alertActions, useDispatch, useFetch, useHistory, useSelector } from "../../../Components/CommonImports/CommonImports";

export default function ConfirmedOrder(props) {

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

  const history = useHistory();
  const { get, post, response, loading, error, put } = useFetch({ data: [] });
  const [approved, setApproved] = useState(props?.selectedItem?.orderStatusId >= 4);
  const [defaultValue, setDefaultValue] = useState(props?.selectedItem ? props?.selectedItem : {})

  const handleApprove = async () => {
    const obj = await post(api + `/api/orders/confirmOrder`, { ...defaultValue, "Id": Math.random() })
    if (response.ok) {
      setDefaultValue({ ...obj });
      AlertHandler("Your Order is Confirmed","success")
       const getHtml = props.generateEmailHTML(defaultValue, props.orderItems)
        const ob1 = await post(api + `/api/orders/sendEmail`, { html: getHtml, to:defaultValue?.dealers?.emailId });
        // 
       setTimeout(() => {
         props?.setSelectedDevPath("/sales/sendToProduction")
      }, 1000);
      setApproved(true)
    }else{
      AlertHandler("Failed To Confirm","danger")
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className={`min-h-screen flex items-center justify-center p-4 relative overflow-hidden ${styles.animatedBg}`}
    >
      {/* Floating particles */}
      <div className="absolute w-full h-full pointer-events-none z-0">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className={styles.floatingCircle}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${3 + Math.random() * 3}s`,
              animationDelay: `${Math.random()}s`,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center"
      >
        {!approved ? (
          <>
            <div className="flex justify-center mb-15 text-purple-700">
              <Clock className="w-12 h-12 animate-pulse" />
            </div>
            <h1 className="text-2xl font-bold text-purple-800 mb-3">
              Order Not Yet Confirmed
            </h1>
            {/* {userType=="ClientUser"?(<></>):( */}
            <><p className="text-gray-700 text-md mb-6">
              Please review and Confirm the order.
            </p>
              <Button variant="primary"
                onClick={handleApprove}
                disabled={props?.selectedItem ? (props?.selectedItem?.orderStatusId > 2 ? false : true) : true}
              >
                Confirm Order
              </Button></>
            {/* )} */}
          </>
        ) : (
          <>
            <div className="flex justify-center mb-4 text-green-600">
              <CheckCircle className="w-14 h-14 animate-bounce " />
            </div>
            <h1 className="text-2xl font-bold text-green-700 mb-3">
              Order Confirmed!
            </h1>
            <p className="text-gray-700 text-md mb-2 mr-15]">
              <span className="font-semibold">Confirmed By:</span>{defaultValue?.confirmedBy}
            </p>
            <p className="text-gray-700 text-md">
              <span className="font-semibold">Confirmed Date:</span>{" "}
              {new Date(defaultValue?.confirmedDate).toLocaleDateString("en-IN", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </>
        )}

      </motion.div>
    </motion.div>
  );
}