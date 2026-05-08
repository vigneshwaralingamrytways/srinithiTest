import React, { useState } from 'react';
import {
  Popupcard,
  alertActions,
  useDispatch,
  classes,
} from '../../../Components/CommonImports/CommonImports';

import styles from './Check.module.css';

function ApprovalFormPopup(props) {
  const { selectedItem, onCancel, onSave } = props;
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    approvalStatus: selectedItem?.approvalStatus || '',
    approvedBy: selectedItem?.approvedBy || '',
    remarks: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = () => {
    selectedItem.approvalStatus = formData.approvalStatus;
    selectedItem.approvedBy = formData.approvedBy;

    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: 'Approval saved successfully',
        alertVariant: 'success',
      })
    );

    onSave && onSave(selectedItem);
    onCancel();
  };

  return (
    <div className={classes.container}>
      <Popupcard title="Execution Approval" showBack onBack={onCancel}>
        <div className={styles.responsiveTable}>

          {/* Approval Status */}
          <div className={styles.labelCell}>Approval Status</div>
          <div className={styles.valueCell}>
            <select
              name="approvalStatus"
              value={formData.approvalStatus}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="Verified">Verified</option>
              {/* <option value="Auto Verified">Auto Verified</option> */}
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          {/* Approved By */}
          <div className={styles.labelCell}>Approved By</div>
          <div className={styles.valueCell}>
            <select
              name="approvedBy"
              value={formData.approvedBy}
              onChange={handleChange}
            >
              {/* <option value="">Select</option> */}
              <option value="Magesh">Magesh</option>
              {/* <option value="Renuka">Renuka</option>
              <option value="Ramnaryan">Ramnaryan</option> */}
            </select>
          </div>

          {/* Remarks - Full Width */}
          <div className={styles.fullRow}>
            <div className={styles.fullRowLabel}>Remarks</div>
            <div className={styles.fullRowValue}>
              <textarea
                name="remarks"
                value={formData.remarks}
                onChange={handleChange}
                placeholder="Enter remarks"
              />
            </div>
          </div>

          {/* Action Button */}
          <div className={styles.actionRow}>
            <button
              className={styles.actionButton}
              onClick={onSubmit}
              disabled={!formData.approvalStatus || !formData.approvedBy}
            >
              Approve
            </button>
          </div>

        </div>
      </Popupcard>
    </div>
  );
}

export default ApprovalFormPopup;
