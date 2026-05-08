import React, { useState } from 'react';
import Popupcard from '../../../UI/cards/Popupcard';
import classes from './Approve.module.css'; // New CSS
import { useDispatch, alertActions } from '../../../Components/CommonImports/CommonImports';

const rowWiseFields = 2;

function ApprovalFormPopup({ selectedItem, onCancel, onSave }) {
  const dispatch = useDispatch();

  const [formValues, setFormValues] = useState({
    approvalStatus: selectedItem?.approvalStatus || '',
    approvedBy: selectedItem?.approvedBy || '',
    remarks: '',
  });

  const handleChange = (key, value) => {
    setFormValues((prev) => ({ ...prev, [key]: value }));
  };

  const onSubmit = () => {
    // Update selected item
    selectedItem.approvalStatus = formValues.approvalStatus;
    selectedItem.approvedBy = formValues.approvedBy;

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
    <div>
      <Popupcard title="Execution Approval" showBack onBack={onCancel} className={classes.popup90}>
        <div className={classes.responsiveTable}>
          <div className={classes.labelCell}>Approval Status</div>
          <div className={classes.valueCell}>
            <select
              value={formValues.approvalStatus}
              onChange={(e) => handleChange('approvalStatus', e.target.value)}
            >
              <option value="">Select</option>
              <option value="Verified">Verified</option>
              <option value="Auto Verified">Auto Verified</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div className={classes.labelCell}>Approved By</div>
          <div className={classes.valueCell}>
            <select
              value={formValues.approvedBy}
              onChange={(e) => handleChange('approvedBy', e.target.value)}
            >
              <option value="">Select</option>
              <option value="Magesh">Magesh</option>
              <option value="Renuka">Renuka</option>
              <option value="Ramnaryan">Ramnaryan</option>
            </select>
          </div>

          <div className={classes.fullRow}>
            <div className={classes.fullRowLabel}>Remarks</div>
            <div className={classes.fullRowValue}>
              <textarea
                value={formValues.remarks}
                onChange={(e) => handleChange('remarks', e.target.value)}
              />
            </div>
          </div>

          <div className={classes.actionRow}>
            <button className={classes.actionButton} onClick={onSubmit}>
              Approve
            </button>
          </div>
        </div>
      </Popupcard>
    </div>
  );
}

export default ApprovalFormPopup;
