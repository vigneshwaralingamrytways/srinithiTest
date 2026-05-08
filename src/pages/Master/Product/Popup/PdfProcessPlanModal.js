import React, { useRef, useState } from "react";
import PdfToolbar from "./PdfToolbar";
import PdfLayout from "./ PdfLayout";
import html2canvas from "html2canvas";
import { PDFDocument } from "pdf-lib";
import classes from "./pdfProcess.module.css";
import { FaArrowLeft, FaTimes } from "react-icons/fa";

const PdfProcessPlanModal = ({ onClose }) => {
  const pageRefs = useRef([]);
  const [activePage, setActivePage] = useState(0);

  const pages = [1, 2, 3];

  const savePdf = async () => {
    const pdfDoc = await PDFDocument.create();

    for (let i = 0; i < pages.length; i++) {
      const canvas = await html2canvas(pageRefs.current[i], { scale: 2 });
      const imgData = canvas.toDataURL("image/png");
      const image = await pdfDoc.embedPng(imgData);

      const page = pdfDoc.addPage([canvas.width, canvas.height]);
      page.drawImage(image, {
        x: 0,
        y: 0,
        width: canvas.width,
        height: canvas.height
      });
    }

    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([pdfBytes], { type: "application/pdf" });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Process_Planning.pdf";
    link.click();
  };

  return (
    <div className={classes.pdfContainer}>
      
      {/* HEADER */}
      <div className={classes.header}>
        <span>View PDF</span>
        <button className={classes.closeBtn} onClick={onClose}>
          <FaArrowLeft />
        </button>
      </div>

      {/* TOOLBAR */}
      <PdfToolbar onSave={savePdf} />

      {/* BODY */}
      <div className={classes.viewerWrapper}>

        {/* LEFT THUMBNAILS */}
        <div className={classes.thumbnailPanel}>
          {pages.map((page, index) => (
            <div
              key={page}
              className={`${classes.thumbnail} ${
                index === activePage ? classes.activeThumb : ""
              }`}
              onClick={() => setActivePage(index)}
            >
              Page {page}
            </div>
          ))}
        </div>

        {/* MAIN VIEW */}
        <div className={classes.mainViewer}>
          {pages.map((page, index) => (
            <div
              key={page}
              ref={(el) => (pageRefs.current[index] = el)}
              style={{ display: index === activePage ? "block" : "none" }}
            >
              <PdfLayout page={page} />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default PdfProcessPlanModal;
