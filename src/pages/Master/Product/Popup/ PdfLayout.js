import React from "react";
import classes from "./pdfProcess.module.css";
import Logoimg from "../../../../images/Srinidhi.jpeg";
const Editable = ({ children }) => (
    <div
        contentEditable
        suppressContentEditableWarning
        className={classes.edit}
    >
        {children}
    </div>
);

const PdfLayout = ({ page }) => {
    return (
        <div className={classes.page}>

            <div className={classes.pageNumber}>
                Page {page}
            </div>

            {/* HEADER */}
            <div className={classes.headerTable}>
                <div className={classes.logoBox}>
                    <img
                        src={Logoimg}
                        alt="Srinidhi Logo"
                        className={classes.logoImg}
                    />

                </div>

                <div className={classes.headerText}>
                    <Editable>
                        <b>SRINIDHI  GROUP PRIVATE LIMITED</b>
                    </Editable>
                    <Editable>SF No 22, 23...</Editable>
                </div>
            </div>

            {/* ACTIVITY TABLE */}
            <table className={classes.table}>
                <thead>
                    <tr>
                        <th>Activity</th>
                        <th>Description</th>
                        <th>Process</th>
                        <th>Function</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><Editable>Process planning</Editable></td>
                        <td>
                            <Editable>
                                Process flow charts, control plan and work instruction notes are
                                prepared as a part of APQP activities.
                            </Editable>
                        </td>
                        <td><Editable>Loan Management</Editable></td>
                        <td><Editable>Loan Process</Editable></td>
                    </tr>
                </tbody>
            </table>

            {/* CURRENT PROBLEM */}
            <div className={classes.sectionTitle}>Current Problem</div>
            <div className={classes.box}><Editable>N/A</Editable></div>

            {/* SOLUTION */}
            <div className={classes.sectionTitle}>Solution</div>
            <div className={classes.box}><Editable>N/A</Editable></div>

        </div>
    );
};

export default PdfLayout;
