import React from "react";
import {
  FaBold,
  FaItalic,
  FaSave,
  FaPrint,
  FaSearchPlus,
  FaSearchMinus,
  FaFont
} from "react-icons/fa";
import classes from "./pdfEditor.module.css";

const PdfToolbar = ({ setZoom, onSave }) => {

  const exec = (command, value = null) => {
    document.execCommand(command, false, value);
  };

  return (
    <div className={classes.toolbar}>

      {/* BOLD */}
      <button
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => exec("bold")}
      >
        <FaBold />
      </button>

      {/* ITALIC */}
      <button
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => exec("italic")}
      >
        <FaItalic />
      </button>

      {/* FONT */}
      <button
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => exec("fontName", "Arial")}
      >
        <FaFont />
      </button>

      {/* ZOOM IN */}
      <button
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => setZoom(z => z + 0.1)}
      >
        <FaSearchPlus />
      </button>

      {/* ZOOM OUT */}
      <button
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => setZoom(z => z - 0.1)}
      >
        <FaSearchMinus />
      </button>

      {/* PRINT */}
      <button
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => window.print()}
      >
        <FaPrint />
      </button>

      {/* SAVE */}
      <button
        onMouseDown={(e) => e.preventDefault()}
        onClick={onSave}
      >
        <FaSave />
      </button>

    </div>
  );
};

export default PdfToolbar;
