import React, { useState } from 'react';
import {
  PopupSimpleCard,
  Popupcard,
  CreateForm,
  Table,
  classes
} from '../../../../Components/CommonImports/CommonImports';
import * as FaIcons from 'react-icons/fa';

// ================= Table Columns =================
export const Masearchpopuptable = (showFormHandler, actions) => {
  return [
    { title: 'Client Type', align: 'left', render: rowData => <span>{rowData.clientType}</span> },
    { title: 'Client Name', align: 'left', render: rowData => <span>{rowData.clientName}</span> },
    { title: 'PAN No', align: 'left', render: rowData => <span>{rowData.panNo}</span> },
    { title: 'Address 1', align: 'left', render: rowData => <span>{rowData.address1}</span> },
    { title: 'Address 2', align: 'left', render: rowData => <span>{rowData.address2}</span> },
    { title: 'Address 3', align: 'left', render: rowData => <span>{rowData.address3}</span> },
    { title: 'City', align: 'left', render: rowData => <span>{rowData.city}</span> },
    { title: 'State', align: 'left', render: rowData => <span>{rowData.state}</span> },
    { title: 'PinCode', align: 'left', render: rowData => <span>{rowData.pinCode}</span> },
    { title: 'Email Id', align: 'left', render: rowData => <span>{rowData.emailId}</span> },
    { title: 'Phone No', align: 'left', render: rowData => <span>{rowData.phoneNo}</span> },
    { title: 'Status', align: 'center', render: rowData => <span>{rowData.status}</span> },
    {
      title: 'Actions',
      align: 'center',
      render: rowData => (
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
          {/* <FaIcons.FaEdit style={{ cursor: 'pointer', color: '#0d6efd' }} onClick={showFormHandler(rowData, 'edit')} /> */}
          <FaIcons.FaTrashAlt style={{ cursor: 'pointer', color: '#dc3545' }} onClick={showFormHandler(rowData, 'delete')} />
        </div>
      )
    }
  ];
};

// ================= Static Table Data =================
export const staticClientData = [
  {
    clientType: "Individual",
    clientName: "John Doe",
    panNo: "ABCDE1234F",
    address1: "123 Main Street",
    address2: "Apt 4B",
    address3: "Near Park",
    city: "Mumbai",
    state: "Maharashtra",
    pinCode: "400001",
    emailId: "john@example.com",
    phoneNo: "9876543210",
    status: "Active",
    id: 1
  },
  // {
  //   clientType: "Firm",
  //   clientName: "XYZ Traders",
  //   panNo: "XYZDE5678K",
  //   address1: "456 Business Road",
  //   address2: "Suite 12",
  //   address3: "",
  //   city: "Delhi",
  //   state: "Delhi",
  //   pinCode: "110001",
  //   emailId: "contact@xyztraders.com",
  //   phoneNo: "9123456780",
  //   status: "Inactive",
  //   id: 2
  // }
];

// ================= Component =================
const Dispathpopup = (props) => {
  // Prefill the form with the first client as static values
  const [defaultValues, setDefaultValues] = useState(staticClientData[0]);
  const [data, setData] = useState(staticClientData);

  // ================= TEMPLATE FIELDS =================
  const template = {
    fields: [
      { title: "Client Type", type: "select", name: "clientType", contains: "select", options: [{ value: "", label: "Select" }, { value: "Individual", label: "Individual" }, { value: "Firm", label: "Firm" }, { value: "Company", label: "Company" }] },
      { title: "Client Name", type: "text", name: "clientName", contains: "text" },
      { title: "PAN No", type: "text", name: "panNo", contains: "text" },
      { title: "Address 1", type: "text", name: "address1", contains: "text" },
      { title: "Address 2", type: "text", name: "address2", contains: "text" },
      { title: "Address 3", type: "text", name: "address3", contains: "text" },
      { title: "City", type: "text", name: "city", contains: "text" },
      { title: "State", type: "text", name: "state", contains: "text" },
      { title: "PinCode", type: "text", name: "pinCode", contains: "text" },
      { title: "Email Id", type: "text", name: "emailId", contains: "text" },
      { title: "Phone No", type: "text", name: "phoneNo", contains: "text" }
    ]
  };

  // ================= VALIDATE FUNCTION =================
  function validate(watchValues, errorMethods) { }

  // ================= ADD HANDLER =================
  const onSubmit = (values) => {
    setData(prev => [...prev, { ...values, status: "Active", id: prev.length + 1 }]);
    setDefaultValues({}); // reset form
    console.log("Saved:", values);
  };

  const actions = ["Add", "edit", "delete"];
  const showFormHandler = (rowData, action) => () => {
    console.log(action, rowData);
    if(action === 'edit') {
      setDefaultValues(rowData); // load row values into form for editing
    }
    if(action === 'delete') {
      setData(prev => prev.filter(d => d.id !== rowData.id));
    }
  };

  return (
    <div className={classes.container}>
      <Popupcard title="Client Master">
        <CreateForm
          template={template}
          rowwise={3}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          defaultValues={defaultValues}
          buttonName="Update"
        />
        <PopupSimpleCard>
          <Table
            cols={Masearchpopuptable(showFormHandler, actions)}
            data={data}
            striped
          />
        </PopupSimpleCard>
      </Popupcard>
    </div>
  );
};

export default Dispathpopup;
