import React from 'react';
import {
  CreateForm,
  Popupcard,
  alertActions,
  useDispatch,
  classes,
} from '../../../Components/CommonImports/CommonImports';

const rowWiseFields = 2;

function ApprovalFormPopup(props) {
  const { selectedItem, onCancel, onSave } = props;
  const dispatch = useDispatch();

  /* ?? REQUIRED: empty validate function */
  const validate = () => {};

  /* ?? Approval Form Template */
  const template = {
    fields: [
      {
        title: 'Approval Status',
        type: 'select',
        name: 'approvalStatus',
        contains: 'select',
        options: [
          { value: '', label: 'Select' },
          { value: 'Verified', label: 'Verified' },
          { value: 'Auto Verified', label: 'Auto Verified' },
          { value: 'Rejected', label: 'Rejected' },
        ],
        validationProps: 'Approval Status is required',
        inpprops: {},
      },
      {
        title: 'Approved By',
        type: 'select',
        name: 'approvedBy',
        contains: 'select',
        options: [
          { value: '', label: 'Select' },
          { value: 'Magesh', label: 'Magesh' },
          { value: 'Renuka', label: 'Renuka' },
          { value: 'Ramnaryan', label: 'Ramnaryan' },
        ],
        validationProps: 'Approver is required',
        inpprops: {},
      },
      {
        title: 'Remarks',
        type: 'text',
        name: 'remarks',
        contains: 'text',
        inpprops: { md: 12 },
      },
    ],
  };

  /* ?? Submit Handler */
  const onSubmit = async (values) => {
    // update selected row
    selectedItem.approvalStatus = values.approvalStatus;
    selectedItem.approvedBy = values.approvedBy;

    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: 'Approval saved successfully',
        alertVariant: 'success',
      })
    );

    if (onSave) {
      onSave(selectedItem);
    }

    onCancel();
  };

  return (
    <div className={classes.container}>
      <Popupcard title="Approved Status" showBack onBack={onCancel}>
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}                
          defaultValues={{
            approvalStatus: selectedItem?.approvalStatus || '',
            approvedBy: selectedItem?.approvedBy || '',
            remarks: '',
          }}
          onSubmit={onSubmit}
          onCancel={onCancel}
          buttonName="Approve"
        />
      </Popupcard>
    </div>
  );
}

export default ApprovalFormPopup;
