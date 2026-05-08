// src/Pages/LocationMaster/LocationMaster.jsx
import React, { useState } from 'react';
import {
  NewTable,
  modalActions,
  useSelector,
  useDispatch, actions,
  classes,
} from '../../../Components/CommonImports/CommonImports';

import PrizelistTable from './Table/PrizelistTable';
import ViewDocument from './ViewDocument';
import ApprovalFormPopup from './ApprovalFormPopup';
import InvoiceDetailsPopup from './InvoiceDetailsPopup';
const rowWiseFields = 3;

function ProductkPrizeList(props) {
  const { selectedItem } = props;

  const [defaultValues] = useState(
    selectedItem && selectedItem.id ? selectedItem : {}
  );

  const [selectedItems, setSelectedItems] = useState([]);

  // Static, bank-style data for the search table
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


  const [showModal, selectedForm, selectedData, modalWidth, modalLeft] = useSelector((state) => [
    state.modalProps.showModal,
    state.modalProps.selectedForm,
    state.modalProps.selectedData,
    state.modalProps.modalWidth,
    state.modalProps.modalLeft,
  ]);

  const dispatch = useDispatch();
  const actions = ['Add', 'viewDocuments', 'Rejection'];  // ? Defined here


  const showFormHandler = (item, action) => () => {
    // if (action === "Add") {
    //   dispatch(modalActions.showModalHandler({
    //     modalWidth: '50%',
    //     modalLeft: '30%',
    //     modalRight: '25%',
    //     selectedForm: (
    //       <FGform
    //         selectedItem={item}
    //         onCancel={() => dispatch(modalActions.hideModalHandler())}
    //       />
    //     ),
    //     showModal: true,
    //   }));
    // }
    if (action === 'approve') {
  dispatch(
    modalActions.showModalHandler({
      modalWidth: '35%',
      modalLeft: '32%',
      selectedForm: (
        <ApprovalFormPopup
          selectedItem={item}
          onCancel={() => dispatch(modalActions.hideModalHandler())}
        />
      ),
      showModal: true,
    })
  );
}

    if (action === 'viewDocuments') {
      dispatch(modalActions.showModalHandler({
        selectedForm: (
          <ViewDocument
            selectedItem={item}
            onCancel={() => dispatch(modalActions.hideModalHandler())}
          />
        ),
        showModal: true,
        modalWidth: '60%',     // ? Consistent width
        modalLeft: '25%',      // ? Same positioning for both modals
        modalRight: '25%',     // ? Right alignment
      }));
    }
    if (action === 'allocate') {
      dispatch(modalActions.showModalHandler({
        selectedForm: (
          <InvoiceDetailsPopup
            selectedItem={item}
            onCancel={() => dispatch(modalActions.hideModalHandler())}
          />
        ),
        showModal: true,
        modalWidth: '60%',     // ? Consistent width
        modalLeft: '25%',      // ? Same positioning for both modals
        modalRight: '25%',     // ? Right alignment
      }));
    }



  };


  return (
    <div className={classes.container}>
      <NewTable
        cols={PrizelistTable(showFormHandler, actions)}
        data={data}
        striped
        rows={25}
        title="Allocate Loan For Receipts"
      />

    </div>
  );
}

export default ProductkPrizeList;
