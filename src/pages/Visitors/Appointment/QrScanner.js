import React, { useState } from "react";
import { QrReader } from "react-qr-reader";
import Popupcard from "../../../UI/cards/Popupcard";

const QRScanner = ({ onScanSuccess, onClose }) => {
  const [scanned, setScanned] = useState(false);

  return (
    <Popupcard title="Scan QR Code">
      <div className="p-4">
        <QrReader
          constraints={{ facingMode: "user" }}
          onResult={(result, err) => {
            if (result && !scanned) {
              setScanned(true);
              onScanSuccess(result?.text);
            }
          }}
          style={{ width: "100%" }}
        />

        <button onClick={onClose}>Close</button>
      </div>
    </Popupcard>
  );
};

export default QRScanner;