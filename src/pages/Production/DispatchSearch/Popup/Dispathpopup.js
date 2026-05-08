import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Button, Popupcard, Table, classes } from '../../../../Components/CommonImports/CommonImports';
import { alertActions } from '../../../../store/alert-slice';
import Dispathpopuptable from '../Table/Dispathpopuptable';
import styles from './Dispathpopup.module.css';

function Dispathpopup(props) {
  const dispatch = useDispatch();
  const [values, setValues] = useState(props.selectedItem || {});
  const [data, setData] = useState([]);

  const handleChange = (key, val) => {
    setValues(prev => ({ ...prev, [key]: val }));
  };

  const onSave = () => {
    setData(prev => [...prev, { ...values, id: prev.length + 1 }]);
    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: 'Client added successfully',
        alertVariant: 'success',
      })
    );
    setValues({});
  };

  const actions = ['edit'];
  const showFormHandler = (rowData, action) => () => setValues(rowData);

  return (
    <div className={classes.container}>
      <Popupcard title="Client Master" showBack onBack={props.onCancel}>

        {/* ===== Form Section ===== */}
        <div className={styles.responsiveTable}>

          {/* ===== Row 1 ===== */}
          <div className={styles.labelCell}>Client Name</div>
          <div className={styles.valueCell}>
            <input value={values.clientName || ''} onChange={e => handleChange('clientName', e.target.value)} />
          </div>

          <div className={styles.labelCell}>Client Type</div>
          <div className={styles.valueCell}>
            <select value={values.clientType || ''} onChange={e => handleChange('clientType', e.target.value)}>
              <option value="">Select</option>
              <option value="Individual">Individual</option>
              <option value="Firm">Firm</option>
              <option value="Company">Company</option>
            </select>
          </div>

          {/* ===== Row 2 ===== */}
          <div className={styles.labelCell}>PAN No</div>
          <div className={styles.valueCell}>
            <input value={values.panNo || ''} onChange={e => handleChange('panNo', e.target.value)} />
          </div>

          <div className={styles.labelCell}>City</div>
          <div className={styles.valueCell}>
            <input value={values.city || ''} onChange={e => handleChange('city', e.target.value)} />
          </div>

          {/* ===== Row 3 ===== */}
          <div className={styles.labelCell}>State</div>
          <div className={styles.valueCell}>
            <input value={values.state || ''} onChange={e => handleChange('state', e.target.value)} />
          </div>

          <div className={styles.labelCell}>PinCode</div>
          <div className={styles.valueCell}>
            <input value={values.pinCode || ''} onChange={e => handleChange('pinCode', e.target.value)} />
          </div>

          {/* ===== Row 4 ===== */}
          <div className={styles.labelCell}>Email Id</div>
          <div className={styles.valueCell}>
            <input value={values.emailId || ''} onChange={e => handleChange('emailId', e.target.value)} />
          </div>

          <div className={styles.labelCell}>Phone No</div>
          <div className={styles.valueCell}>
            <input value={values.phoneNo || ''} onChange={e => handleChange('phoneNo', e.target.value)} />
          </div>

          {/* ===== Row 5: Full-width Address ===== */}
          <div className={styles.labelCell}>Address</div>
          <div className={styles.valueCell} style={{ gridColumn: 'span 3' }}>
            <input value={values.address1 || ''} onChange={e => handleChange('address1', e.target.value)} placeholder="Address Line 1" />
            <input value={values.address2 || ''} onChange={e => handleChange('address2', e.target.value)} placeholder="Address Line 2" />
            <input value={values.address3 || ''} onChange={e => handleChange('address3', e.target.value)} placeholder="Address Line 3" />
          </div>
        </div>

        {/* ===== Footer Buttons ===== */}
        <div className={styles.popupFooter}>
          <Button variant="primary" onClick={onSave}>Save</Button>
          <Button variant="danger" onClick={props.onCancel}>Cancel</Button>
        </div>

        {/* ===== Table Section ===== */}
        {/* <div className={styles.tableWrapper}>
          <Table
            cols={Dispathpopuptable(showFormHandler, actions)}
            data={data}
            striped
            title="Client List"
            rows={5}
          />
        </div> */}

      </Popupcard>
    </div>
  );
}

export default Dispathpopup;
