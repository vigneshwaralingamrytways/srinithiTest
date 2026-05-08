import React, { useRef, useState } from 'react';
import Webcam from 'react-webcam';
import useFetch from 'use-http';
import api from '../../../../Api';
import { modalActions } from '../../../../store/modal-Slice';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { alertActions } from '../../../../store/alert-slice';
import Popupcard from '../../../../UI/cards/Popupcard';
import { Button } from 'react-bootstrap';

const WebcamCapture = (props) => {

  const { get, post, response, loading, error } = useFetch({ data: [] });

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

  const webcamRef = useRef(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [isWebcamReady, setIsWebcamReady] = useState(false);

  const capture = () => {
    if (isWebcamReady && webcamRef.current) {
      const image = webcamRef.current.getScreenshot();
      setImageSrc(image);
    } else {
      alert("Webcam not ready yet!");
    }
  };

  const videoConstraints = {
    width: 300,
    height: 300,
    facingMode: "user",
  };

  const handleDownload = async () => {
    const response = await fetch(imageSrc);
    const blob = await response.blob();
    const file = new File([blob], 'captured-image.png', { type: 'image/png' });

    const formData = new FormData();
    formData.append('file', file);
    formData.append('visitorId', props?.selectedItem?.visitorId);
    try {
      const result = await post(api + '/visitorsPass/upload', formData);
      console.log("res upload", result)
       console.log("data upload", formData)
      if (response.ok) {
        AlertHandler('Image saved successfully', "success");
        dispatch(modalActions.hideModalHandler());
      } else {
        AlertHandler('Error saving image', "danger");
        dispatch(modalActions.hideModalHandler());
      }
    } catch (err) {
      console.error('Error:', err);
    }
  }

  return (
    <Popupcard title="Visitor Photo">
      <div className="p-4 space-y-4">
        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/png"
          width={200}
          height={200}
          videoConstraints={videoConstraints}
          screenshotWidth={512}
          screenshotHeight={512}
          mirrored={true}
          onUserMedia={() => setIsWebcamReady(true)}
          onUserMediaError={(err) => {
            console.error("Webcam access error:", err);
            alert("Webcam access denied or not available");
          }}
        />

        <Button
          onClick={capture}
          disabled={!isWebcamReady}
          variant='secondary'
          style={{ fontWeight: "bold" }}
        >
          {isWebcamReady ? "Capture Photo" : "Waiting for Webcam..."}
        </Button>

        {imageSrc && (
          <div>
            <img src={imageSrc} alt="Captured" className="border mt-2" width="200px" height="200px" />
          </div>
        )}

        {imageSrc && (
          <>
            <Button onClick={() => handleDownload()} variant="primary" style={{ margin: "5px" }}>Save</Button>
            <Button onClick={props.onCancel} variant="danger">Cancel</Button>
          </>
        )}
      </div>
    </Popupcard>
  );
};

export default WebcamCapture;