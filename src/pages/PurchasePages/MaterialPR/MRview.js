
// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
// import styles from "./MRview.module.css";

// const initialData = {
//   // PERSONAL DETAILS
//   firstName: "",
//   lastName: "",
//   gender: "",
//   dob: "",
//   maritalStatus: "",
//   nationality: "",
//   aadhaar: "",
//   pan: "",

//   // CONTACT DETAILS
//   email: "",
//   phone: "",
//   alternatePhone: "",
//   address: "",
//   city: "",
//   state: "",
//   pincode: "",

//   // EMPLOYMENT DETAILS
//   employmentType: "",
//   companyName: "",
//   designation: "",
//   experience: "",
//   monthlyIncome: "",
//   officeAddress: "",

//   // LOAN DETAILS
//   loanType: "",
//   loanAmount: "",
//   tenure: "",
//   purpose: "",

//   // BANK DETAILS
//   bankName: "",
//   accountNumber: "",
//   ifsc: "",

//   // REFERENCES
//   refName: "",
//   refRelation: "",
//   refPhone: ""
// };

// function StepOne({ formData, setFormData }) {
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   return (
//     <div className={styles.wrapper}>
//       <h2 className={styles.heading}>Bank Loan Application - Step 1</h2>

//       <div className={styles.formGrid}>
//         <h3 className={styles.sectionTitle}>Personal Information</h3>
//         <input name="firstName" placeholder="First Name" onChange={handleChange} />
//         <input name="lastName" placeholder="Last Name" onChange={handleChange} />
//         <select name="gender" onChange={handleChange}>
//           <option value="">Gender</option>
//           <option>Male</option>
//           <option>Female</option>
//           <option>Other</option>
//         </select>
//         <input type="date" name="dob" onChange={handleChange} />
//         <select name="maritalStatus" onChange={handleChange}>
//           <option value="">Marital Status</option>
//           <option>Single</option>
//           <option>Married</option>
//         </select>
//         <input name="nationality" placeholder="Nationality" onChange={handleChange} />
//         <input name="aadhaar" placeholder="Aadhaar Number" onChange={handleChange} />
//         <input name="pan" placeholder="PAN Number" onChange={handleChange} />

//         <h3 className={styles.sectionTitle}>Contact Details</h3>
//         <input name="email" placeholder="Email" onChange={handleChange} />
//         <input name="phone" placeholder="Mobile Number" onChange={handleChange} />
//         <input name="alternatePhone" placeholder="Alternate Phone" onChange={handleChange} />
//         <textarea name="address" placeholder="Residential Address" onChange={handleChange}></textarea>
//         <input name="city" placeholder="City" onChange={handleChange} />
//         <input name="state" placeholder="State" onChange={handleChange} />
//         <input name="pincode" placeholder="Pincode" onChange={handleChange} />
//       </div>

//       <button className={styles.nextBtn} onClick={() => navigate('/step-two')}>
//         Next 
//       </button>
//     </div>
//   );
// }

// function StepTwo({ formData, setFormData }) {
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = () => {
//     console.log("Final Loan Application Data:", formData);
//     alert("Loan Application Submitted Successfully!");
//   };

//   return (
//     <div className={styles.wrapper}>
//       <h2 className={styles.heading}>Bank Loan Application - Step 2</h2>

//       <div className={styles.formGrid}>
//         <h3 className={styles.sectionTitle}>Employment Details</h3>
//         <select name="employmentType" onChange={handleChange}>
//           <option value="">Employment Type</option>
//           <option>Salaried</option>
//           <option>Self Employed</option>
//         </select>
//         <input name="companyName" placeholder="Company Name" onChange={handleChange} />
//         <input name="designation" placeholder="Designation" onChange={handleChange} />
//         <input name="experience" placeholder="Experience (Years)" onChange={handleChange} />
//         <input name="monthlyIncome" placeholder="Monthly Income" onChange={handleChange} />
//         <textarea name="officeAddress" placeholder="Office Address" onChange={handleChange}></textarea>

//         <h3 className={styles.sectionTitle}>Loan Details</h3>
//         <select name="loanType" onChange={handleChange}>
//           <option value="">Loan Type</option>
//           <option>Home Loan</option>
//           <option>Personal Loan</option>
//           <option>Car Loan</option>
//         </select>
//         <input name="loanAmount" placeholder="Required Loan Amount" onChange={handleChange} />
//         <input name="tenure" placeholder="Tenure (Months)" onChange={handleChange} />
//         <input name="purpose" placeholder="Purpose of Loan" onChange={handleChange} />

//         <h3 className={styles.sectionTitle}>Bank & Reference Details</h3>
//         <input name="bankName" placeholder="Bank Name" onChange={handleChange} />
//         <input name="accountNumber" placeholder="Account Number" onChange={handleChange} />
//         <input name="ifsc" placeholder="IFSC Code" onChange={handleChange} />
//         <input name="refName" placeholder="Reference Name" onChange={handleChange} />
//         <input name="refRelation" placeholder="Relation" onChange={handleChange} />
//         <input name="refPhone" placeholder="Reference Phone" onChange={handleChange} />
//       </div>

//       <div className={styles.actionRow}>
//         <button className={styles.backBtn} onClick={() => navigate('/')}> Back</button>
//         <button className={styles.submitBtn} onClick={handleSubmit}>Submit Application</button>
//       </div>
//     </div>
//   );
// }

// export default function MRview() {
//   const [formData, setFormData] = useState(initialData);

//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<StepOne formData={formData} setFormData={setFormData} />} />
//         <Route path="/step-two" element={<StepTwo formData={formData} setFormData={setFormData} />} />
//       </Routes>
//     </Router>
//   );
// }


