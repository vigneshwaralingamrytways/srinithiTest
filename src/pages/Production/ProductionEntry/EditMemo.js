import React, { useState } from 'react';
import styles from './EditMemo.module.css';
import { FaArrowLeft } from 'react-icons/fa';

function AddUom(props) {
  const { selectedItem } = props;

  const heading = selectedItem?.loanno
    ? `Add Loan Terms  ${selectedItem.loanno}`
    : 'Add Loan Terms';

  /* ================= STATIC FORM DATA ================= */
  const [formData, setFormData] = useState({
    sanctionedDate: '10-10-2024',
    sanctionAmount: '500000',
    processFeeVariable: '1.25%',
    processFeeFixed: '2500',
    natureOfFacility: 'Working Capital Loan',

    loanType: 'Term Loan',
    repaymentMode: 'EMI',
    interestFrequency: 'Monthly',
    loanTenure: '36 Months',

    interestRate: '12.5%',
    catchupInterest: '2%',
    penalInterestRate: '3%',
    gracePeriod: '15 Days',
    preClosureCharges: '2%',
    latePaymentCharges: '?500',

    tds: '10%',
    gst: '18%',
    loanNo: selectedItem?.loanno || 'LN-2024-001',
  });

  /* ================= HANDLER ================= */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className={` ${styles.page}`}>

      {/* ===== TOP HEADER ===== */}
      <div className={styles.header}>
        <span className={styles.back} onClick={props.onCancel}><FaArrowLeft /></span>
        <h4>{heading}</h4>
      </div>

      {/* ===== LOAN BASIC DETAILS ===== */}
      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionTitle}>Loan Basic Details</div>

          <div className={styles.loanNo}>
            Loan No:&nbsp;
            <span>
              {selectedItem?.loanno || 'LN001'}
            </span>
          </div>
        </div>


        <div className={styles.grid}>
          <div className={styles.field}>
            <label>Sanctioned Date</label>
            <input disabled value="10-10-2024" />
          </div>

          <div className={styles.field}>
            <label>Sanc Amt</label>
            <input />
          </div>

          <div className={styles.field}>
            <label>Process Fee Variable</label>
            <input />
          </div>

          <div className={styles.field}>
            <label>Process Fee Fixed</label>
            <input />
          </div>
          {/* Nature of Facility  2 columns */}
          <div className={`${styles.field} ${styles.span2}`}>
            <label>Nature of Facility</label>
            <select>
              <option value="">Select</option>
              <option value="SECURED">Secured</option>
              <option value="UNSECURED">Unsecured</option>
              <option value="TERM_LOAN">Term Loan</option>
              <option value="OD_CC">OD / CC</option>
            </select>
          </div>



        </div>
      </div>

      {/* ===== LOAN TERMS (GREY) ===== */}
      <div className={`${styles.section} ${styles.grey}`}>
        <div className={styles.sectionTitle}>Loan Terms</div>

        <div className={styles.grid}>
          <div className={styles.field}>
            <label>Loan Type</label>
            <select>
              <option value="">Select</option>
              <option value="TERM_LOAN">Term Loan</option>
              <option value="WORKING_CAPITAL">Working Capital</option>
              <option value="OVERDRAFT">Overdraft</option>
            </select>
          </div>


          <div className={styles.field}>
            <label>Repayment Mode</label>
            <select>
              <option value="">Select</option>
              <option value="EMI">EMI</option>
              <option value="EPI">EPI</option>
              <option value="BULLET">Bullet</option>
            </select>
          </div>


          <div className={styles.field}>
            <label>I-Frequency</label>
            <select>
              <option value="">Select</option>
              <option value="MONTHLY">Monthly</option>
              <option value="QUARTERLY">Quarterly</option>
              <option value="HALF_YEARLY">Half-Yearly</option>
              <option value="YEARLY">Yearly</option>
            </select>
          </div>

          <div className={styles.field}><label>Loan Tenure</label><input /></div>
          <div className={styles.field}><label>TDS%</label><input /></div>
          <div className={styles.field}><label>GST%</label><input /></div>


          {/* Loan Tenure  3 columns */}
          {/* <div className={`${styles.field} ${styles.span3}`}>
                <label>Loan Tenure</label>
                <input />
              </div> */}

        </div>
      </div>

      {/* ===== INTEREST & PENALTIES ===== */}
      <div className={styles.section}>
        <div className={styles.sectionTitle}>Interest & Penalties</div>

        <div className={styles.grid}>
          <div className={styles.field}><label>Int Rate</label><input /></div>
          <div className={styles.field}><label>Catchup Interest</label><input /></div>
          <div className={styles.field}><label>Penal Interest Rate</label><input /></div>
          <div className={styles.field}><label>Grace Period</label><input /></div>
          <div className={styles.field}><label>Pre Closure Charges</label><input /></div>
          <div className={styles.field}><label>Late Payment Charges</label><input /></div>
        </div>
      </div>

      {/* ===== CHARGES & FEES ===== */}
      {/* <div className={styles.section}>
            <div className={styles.sectionTitle}>Charges & Fees</div>
    
            <div className={styles.grid}>
              
              <div className={styles.field}><label>Loan No</label><input /></div>
    
            </div>
          </div> */}

      {/* ===== ACTION BUTTONS ===== */}
      <div className={styles.actions}>
        <button className={styles.cancel} onClick={props.onCancel}>Cancel</button>
        <button className={styles.save}>Save</button>
      </div>

    </div>
  );
}

export default AddUom;
