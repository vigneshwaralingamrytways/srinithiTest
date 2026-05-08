import React, { useState } from "react";
import {
  Popupcard,
  Button,
  classes
} from "../../../../Components/CommonImports/CommonImports";
import styles from "./MAentry.module.css";

function MAentry(props) {

  const [values, setValues] = useState({
    clientType: "Individual",
    clientName: "ABC Pvt Ltd",
    panNo: "ABCDE1234F",
    address1: "123, MG Road",
    address2: "Near Central Park",
    address3: "Block A",
    city: "Bangalore",
    state: "Karnataka",
    pinCode: "560001",
    emailId: "abc@example.com",
    phoneNo: "9876543210"
  });

  const handleChange = (key, val) => {
    setValues(prev => ({ ...prev, [key]: val }));
  };

  const onSave = () => {
    console.log("Saved:", values);
    props.onCancel();
  };

  return (
    <div className={classes.container}>
      <Popupcard title="Client Master" showBack onBack={props.onCancel}>

        {/* ===== ORDER SPECIFICATION FORM ===== */}
        <div className={styles.specGrid}>

          {/* ===== ROW 1 ===== */}
          <div className={styles.label}>Client Type</div>
          <div className={styles.value}>
            <select
              value={values.clientType}
              onChange={e => handleChange("clientType", e.target.value)}
            >
              <option value="Individual">Individual</option>
              <option value="Firm">Firm</option>
              <option value="Company">Company</option>
            </select>
          </div>

          <div className={styles.label}>Client Name</div>
          <div className={styles.value}>
            <input
              value={values.clientName}
              onChange={e => handleChange("clientName", e.target.value)}
            />
          </div>

          {/* ===== ROW 2 ===== */}
          <div className={styles.label}>PAN No</div>
          <div className={styles.value}>
            <input
              value={values.panNo}
              onChange={e => handleChange("panNo", e.target.value)}
            />
          </div>

          <div className={styles.label}>City</div>
          <div className={styles.value}>
            <input
              value={values.city}
              onChange={e => handleChange("city", e.target.value)}
            />
          </div>

          {/* ===== ROW 3 ===== */}
          <div className={styles.label}>State</div>
          <div className={styles.value}>
            <input
              value={values.state}
              onChange={e => handleChange("state", e.target.value)}
            />
          </div>

          <div className={styles.label}>Pin Code</div>
          <div className={styles.value}>
            <input
              value={values.pinCode}
              onChange={e => handleChange("pinCode", e.target.value)}
            />
          </div>

          {/* ===== ROW 4 ===== */}
          <div className={styles.label}>Email Id</div>
          <div className={styles.value}>
            <input
              value={values.emailId}
              onChange={e => handleChange("emailId", e.target.value)}
            />
          </div>

          <div className={styles.label}>Phone No</div>
          <div className={styles.value}>
            <input
              value={values.phoneNo}
              onChange={e => handleChange("phoneNo", e.target.value)}
            />
          </div>

          {/* ===== FULL WIDTH ADDRESS ===== */}
          <div className={styles.label}>Address</div>
          <div className={`${styles.value} ${styles.full}`}>
            <input
              placeholder="Address Line 1"
              value={values.address1}
              onChange={e => handleChange("address1", e.target.value)}
            />
            <input
              placeholder="Address Line 2"
              value={values.address2}
              onChange={e => handleChange("address2", e.target.value)}
            />
            <input
              placeholder="Address Line 3"
              value={values.address3}
              onChange={e => handleChange("address3", e.target.value)}
            />
          </div>

        </div>

        {/* ===== FOOTER ===== */}
        <div className={styles.footer}>
          <Button variant="primary" onClick={onSave}>Save</Button>
          <Button variant="danger" onClick={props.onCancel}>Cancel</Button>
        </div>

      </Popupcard>
    </div>
  );
}

export default MAentry;
