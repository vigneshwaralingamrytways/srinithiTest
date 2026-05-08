import React, { useState } from 'react';
import { useDispatch } from 'react-redux'; 
import Popupcard from '../../../UI/cards/Popupcard';
import CreateForm from '../../../Components/Forms/CreateForm';
import Table from '../../../Components/tables/Table';
import PopupSimpleCard from '../../../UI/cards/PopupSimpleCard';
import * as FaIcons from 'react-icons/fa';
import EditAllocationForm from './EditAllocationForm';
import ViewTable from './ViewTable';
import InvoiceDetailsPopup from './InvoiceDetailsPopup';
import { modalActions } from '../../../store/modal-Slice'; // Add your modal actions import path

const rowWiseFields = 2;

function ViewDocument({
  productId,
  mode = "VIEW",
  existingDocs = [],
  onSave,
  onCancel,
  // showFormHandler
}) {
  const dispatch = useDispatch(); // Add dispatch hook
  const [docs, setDocs] = useState([
    {
      clientName: 'Sreshta Premium Developers Private Limited',
      voucherNo: '20230401-00171',
      date: '2023-04-04',
      bankRef: 'Bank Reff',
      received: 133151.0,
      adjusted: 133151.0,
      balance: 0.0,
      tds: 0.0,
      docName: 'Sanction Letter',
      docDate: '2023-04-04',
      fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      fileSize: '1.20 MB',
      uploadedBy: 'Admin User',
    },
    {
      clientName: 'Sreshta Premium Developers Private Limited',
      voucherNo: '20230401-00171_tds',
      date: '2023-04-04',
      bankRef: 'Bank Reff',
      received: 0.0,
      adjusted: 14795.0,
      balance: 0.0,
      tds: 14795.0,
      docName: 'TDS Certificate',
      docDate: '2023-04-04',
      fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      fileSize: '0.80 MB',
      uploadedBy: 'Finance User',
    },
    {
      clientName: 'PRABHU SANKAR',
      voucherNo: '20230401-00172',
      date: '2023-04-06',
      bankRef: 'Bank Reff',
      received: 173803.0,
      adjusted: 171746.0,
      balance: 2057.0,
      tds: 0.0,
      docName: 'Bank Statement',
      docDate: '2023-04-06',
      fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      fileSize: '0.95 MB',
      uploadedBy: 'Admin User',
    },
    ...existingDocs,
  ]);

  const template = {
    fields: [
      {
        title: 'Document Name',
        type: 'text',
        name: 'docName',
        validationProps: 'Document Name is required',
        inpprops: {},
      },
      {
        title: 'Document Date',
        type: 'date',
        name: 'docDate',
        validationProps: 'Document Date is required',
        inpprops: {},
      },
      {
        title: 'Upload File',
        type: 'Document',
        name: 'docFile',
        validationProps: 'Please upload a file',
        inpprops: {
          accept: '.pdf,.jpg,.jpeg,.png',
        },
      },
    ],
  };

  const validate = () => true;

  const onSubmit = (values) => {
    const fileInput = values.docFile;
    if (!fileInput || fileInput.length === 0) {
      alert('Please select a file to upload');
      return;
    }

    const fileObj = fileInput[0];

    const newDoc = {
      clientName: 'New Client',
      voucherNo: 'AUTO-' + Date.now(),
      date: values.docDate,
      bankRef: 'Bank Reff',
      received: 0.0,
      adjusted: 0.0,
      balance: 0.0,
      tds: 0.0,
      docName: values.docName,
      docDate: values.docDate,
      docFile: fileObj,
      fileUrl: URL.createObjectURL(fileObj),
      fileSize: `${(fileObj.size / 1024 / 1024).toFixed(2)} MB`,
      uploadedBy: 'Current User',
    };

    setDocs((prev) => [...prev, newDoc]);
    onSave && onSave(newDoc);
  };

  // Internal handler for showing modals - now properly defined
  const handleShowForm = (item, action) => {
    if (action === 'EDIT') {
      dispatch(
        modalActions.showModalHandler({
          modalWidth: '50%',
          modalLeft: '30%',
          selectedForm: (
            <EditAllocationForm
              selectedItem={item}
              onCancel={() => dispatch(modalActions.hideModalHandler())}
            />
          ),
          showModal: true,
          Mode: 'Edit'
        })
      );
    }

    if (action === 'VIEW') {
      dispatch(
        modalActions.showModalHandler({
          modalWidth: '60%',
          modalLeft: '30%',
          selectedForm: (
            <ViewTable
              selectedItem={item}
              onCancel={() => dispatch(modalActions.hideModalHandler())}
            />
          ),
          showModal: true,
        })
      );
    }

    if (action === 'INVOICE') {
      dispatch(
        modalActions.showModalHandler({
          modalWidth: '75%',
          modalLeft: '20%',
          selectedForm: (
            <InvoiceDetailsPopup
              selectedItem={item}
              onCancel={() => dispatch(modalActions.hideModalHandler())}
            />
          ),
          showModal: true,
        })
      );
    }
  };

  return (
    <Popupcard title={`Documents - ${productId}`}>
      {mode === 'UPLOAD' && (
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={onCancel}
          buttonName="Upload"
        />
      )}

      <PopupSimpleCard md={12}>
        <Table
          cols={[
            {
              title: 'Client Name\nVoucher No',
              render: (d) => (
                <div>
                  <div style={{ fontWeight: 500 }}>{d.clientName}</div>
                  <div style={{ fontSize: '0.85em', color: '#555' }}>
                    {d.voucherNo}
                  </div>
                </div>
              ),
            },
            {
              title: 'Date\nBank Ref No',
              render: (d) => (
                <div>
                  <div>{new Date(d.date).toLocaleDateString()}</div>
                  <div
                    style={{
                      color: '#0d6efd',
                      fontSize: '0.85em',
                      textDecoration: 'underline',
                      cursor: 'pointer',
                    }}
                  >
                    {d.bankRef}
                  </div>
                </div>
              ),
            },
            {
              title: 'Received',
              align: 'right',
              render: (d) => <span>{d.received.toFixed(2)}</span>,
            },
            {
              title: 'Adjusted',
              align: 'right',
              render: (d) => <span>{d.adjusted.toFixed(2)}</span>,
            },
            {
              title: 'Balance',
              align: 'right',
              render: (d) => <span>{d.balance.toFixed(2)}</span>,
            },
            {
              title: 'TDS',
              align: 'right',
              render: (d) => <span>{d.tds.toFixed(2)}</span>,
            },
            {
              title: 'Edit\nAdjustment Allocation',
              align: 'center',
              render: (d) => (
                <div
                  style={{
                    display: 'flex',
                    gap: 8,
                    justifyContent: 'center',
                  }}
                >
                  <FaIcons.FaEdit
                    style={{ cursor: 'pointer', color: '#0d6efd' }}
                    onClick={() => handleShowForm(d, 'EDIT')}
                  />
                  <FaIcons.FaEye
                    style={{ cursor: 'pointer', color: '#0d6efd' }}
                    onClick={() => handleShowForm(d, 'VIEW')}
                  />
                  <FaIcons.FaFileInvoiceDollar
                    style={{ cursor: 'pointer', color: '#0d6efd' }}
                    onClick={() => handleShowForm(d, 'INVOICE')}
                  />
                </div>
              ),
            },
          ]}
          data={docs}
          striped
        />
      </PopupSimpleCard>
    </Popupcard>
  );
}

export default ViewDocument;
