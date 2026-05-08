import React, { useState } from 'react';
import { FaArrowLeft, FaEye, FaDownload, FaFilePdf } from 'react-icons/fa';
import styles from './Filled.module.css';

function VerifyPopup(props) {
  const { selectedItem } = props;

  const title = selectedItem?.loanno
    ? `Generate Docs  ${selectedItem.loanno}`
    : 'Generate Docs';

  const [formData, setFormData] = useState({
    calculation: '',
    security: '',
    desc1: '',
    desc2: '',
    document: '',
    version: '',
  });

  const [rows, setRows] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setRows([...rows, formData]);
  };

  const handlePdf = () => {
    const blob = new Blob(['Loan Terms Dummy PDF'], {
      type: 'application/pdf',
    });
    const url = URL.createObjectURL(blob);
    window.open(url);
  };

  return (
    <div className={styles.page}>

      {/* ===== HEADER ===== */}
      <div className={styles.header}>
        <h4>{title}</h4>
        <span className={styles.back} onClick={props.onCancel}>
          <FaArrowLeft />
        </span>
      </div>

      {/* ===== SINGLE SECTION ===== */}
      <div className={styles.section}>
        <div className={styles.sectionTitle}>Document Details</div>

        {/* VERTICAL FIELDS */}
        <div className={styles.formGrid}>
          <div className={styles.field}>
            <label>Interest Calculation</label>
            <input name="calculation" onChange={handleChange} />
          </div>

          <div className={styles.field}>
            <label>Security</label>
            <input name="security" onChange={handleChange} />
          </div>

          <div className={styles.field}>
            <label>Default Int Rate (4.0%) Desc1</label>
            <input name="desc1" onChange={handleChange} />
          </div>

          <div className={styles.field}>
            <label>Default Int Rate Desc2</label>
            <input name="desc2" onChange={handleChange} />
          </div>

          <div className={styles.field}>
            <label>Documentation</label>
            <input name="document" onChange={handleChange} />
          </div>

          <div className={styles.field}>
            <label>Document Version</label>
            <select name="version" onChange={handleChange}>
              <option value="">Select</option>
              <option value="OLD">Old</option>
              <option value="UPDATED">Updated</option>
            </select>
          </div>

        </div>

      </div>

      {/* ===== ACTIONS ===== */}
      <div className={styles.actions}>
        <button className={styles.cancel} onClick={props.onCancel}>
          Cancel
        </button>
        <button className={styles.save} onClick={handleSave}>
          Save
        </button>
        <button className={styles.save} onClick={handlePdf}>
          Generate
        </button>
      </div>

      {/* ===== TABLE AFTER SAVE ===== */}
      {rows.length > 0 && (
        <div className={styles.section}>
          <div className={styles.sectionTitle}>Generated Documents</div>

          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th>Version</th>
                <th>File</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((row, i) => (
                <tr key={i}>
                  <td>{row.version}</td>
                  <td>Loan_Terms.pdf</td>
                  <td style={{ display: 'flex', gap: '12px' }}>
                    <FaEye onClick={handlePdf} />
                    <FaFilePdf onClick={handlePdf} />
                    <FaDownload onClick={handlePdf} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
}

export default VerifyPopup;
