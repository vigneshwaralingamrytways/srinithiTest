// src/Pages/LocationMaster/LocationMaster.jsx
import React, { useState } from 'react';
import {
  NewTable,
  classes,
  useDispatch,
  modalActions,
} from '../../../Components/CommonImports/CommonImports';
import { moduleActions } from "../../../store/module-slice";
import EditAllocationForm from './EditAllocationForm';
import ViewTable from './ViewTable';
import ApprovalFormPopup from './ApprovalFormPopup';
import InvoiceDetailsPopup from './InvoiceDetailsPopup';
import LocationMastertable from '../LocationMaster/Table/LocationMastertable';

function CheckListSearch(props) {
  const { selectedItem } = props;

  const [defaultValues] = useState(
    selectedItem && selectedItem.id ? selectedItem : {}
  );
  const [data, setData] = useState([
    {
      id: 1,
      AppNo: '20230401-00171',
      clientName: 'Sreshta Premium Developers Private Limited',
      voucherNo: '20230401-00171',
      date: '04-04-2023',
      bankRefNo: 'Bank Ref',
      received: 133151.0,
      adjusted: 133151.0,
      balance: 0.0,
      tds: 0.0,
      approvalStatus: 'Verified',
      approvedBy: 'Magesh',
    },
    {
      id: 2,
      AppNo: '20230401-00171_TDS',
      clientName: 'Sreshta Premium Developers Private Limited',
      voucherNo: '20230401-00171_TDS',
      date: '04-04-2023',
      bankRefNo: 'Bank Ref',
      received: 0.0,
      adjusted: 14795.0,
      balance: 0.0,
      tds: 14795.0,
      approvalStatus: 'Verified',
      approvedBy: 'Renuka',
    },
    {
      id: 3,
      AppNo: '20230401-00172',
      clientName: 'PRABHU SANKAR',
      voucherNo: '20230401-00172',
      date: '06-04-2023',
      bankRefNo: 'Bank Ref',
      received: 173803.0,
      adjusted: 171746.0,
      balance: 0.0,
      tds: 0.0,
      approvalStatus: 'Auto Verified',
      approvedBy: '',
    },
  ]);

  const dispatch = useDispatch();
  const actions = ['edit', 'approve', 'viewDocuments', 'allocate'];

  // ================= SLIDER STATE =================
  const [slider, setSlider] = useState({
    open: false,
    action: null,
    item: null,
    
  });

  const closeSlider = () => {
    setSlider({ open: false, action: null, item: null });
    dispatch(moduleActions.setPopupOpen(false));
  };

  const showFormHandler = (item, action) => () => {
    setSlider({ open: true, action, item });
    dispatch(moduleActions.setPopupOpen(true));
    
  };

  // ================= FILTER STATE =================
  const [filters, setFilters] = useState({});
  const [anchorEl, setAnchorEl] = useState(null);

  const template = {
    fields: [
      { title: 'Client Name', type: 'text', name: 'clientName' },
      { title: 'Voucher No', type: 'text', name: 'voucherNo' },
      {
        title: 'Approval Status',
        type: 'select',
        name: 'approvalStatus',
        options: [
          { value: 'Verified', label: 'Verified' },
          { value: 'Auto Verified', label: 'Auto Verified' },
        ],
      },
      { title: 'Approved By', type: 'text', name: 'approvedBy' },
    ],
  };

  const handleFilterClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };
  const handleApplyFilter = () => {
    const filteredData = data.filter((row) =>
      Object.entries(filters).every(([key, value]) => {
        if (!value) return true;
        return row[key]?.toString().toLowerCase().includes(value.toLowerCase());
      })
    );
    setData(filteredData);
    handleClose();
  };
  const handleResetFilters = () => {
    setFilters({});
    setData([...data]); // reset original data
    handleClose();
  };

  // ================= SLIDER CONTENT =================
  const renderSliderContent = () => {
    switch (slider.action) {
      case 'edit':
        return <EditAllocationForm selectedItem={slider.item} onCancel={closeSlider} />;
      case 'approve':
        return <ApprovalFormPopup selectedItem={slider.item} onCancel={closeSlider} />;
      case 'viewDocuments':
        return <ViewTable selectedItem={slider.item} onCancel={closeSlider} />;
      case 'allocate':
        return <InvoiceDetailsPopup selectedItem={slider.item} onCancel={closeSlider} />;
      default:
        return null;
    }
  };
  const tableColumns = LocationMastertable(showFormHandler, actions);

  return (
    <div className={classes.container} style={{ position: 'relative' }}>
      {/* ================= TABLE ================= */}
      {!slider.open && (
        <div style={{ width: '98%', margin: '25px auto 0 auto' }}> 
        <NewTable
          cols={tableColumns}
          data={data}
          striped
          rows={25}
          title="View Loan Receipt"
          template={template}
          filters={filters}
          setFilters={setFilters}
          handleFilterChange={handleFilterChange}
          handleApplyFilter={handleApplyFilter}
          handleResetFilters={handleResetFilters}
          anchorEl={anchorEl}
          handleFilterClick={handleFilterClick}
          handleClose={handleClose}
          filterColor={Object.values(filters).some((f) => f) ? 'red' : 'green'}
        />
        </div>
      )}

      {/* ================= SLIDER ================= */}
      <div
        style={{
          position: 'fixed',
          top: '15px',
          right: slider.open ? '15px' : '-100%',
          width: '80%',
          height: '68vh',
          background: '#fff',
          boxShadow: '-4px 0 10px rgba(0,0,0,0.15)',
          transition: 'right 0.35s ease-in-out',
          zIndex: 1000,
          overflowY: 'auto',
        }}
      >
        {renderSliderContent()}
      </div>
    </div>
  );
}

export default CheckListSearch;
