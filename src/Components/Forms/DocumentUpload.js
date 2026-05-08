import React, { useState, useRef, useCallback } from "react";
import * as FaIcons from "react-icons/fa";

const DocumentUpload = ({ 
  name, 
  value, 
  onChange, 
  accept = ".pdf,.jpg,.jpeg,.png", 
  validationProps,
  title 
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  const handleDragEvents = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave" || e.type === "drop") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      handleFileChange(file);
    }
  }, []);

  const handleFileChange = useCallback((file) => {
    // Validate file type
    const validTypes = accept.split(",").map(t => t.trim().replace(".", ""));
    if (!validTypes.some(type => file.name.toLowerCase().endsWith(type))) {
      setError(`Only ${accept} files allowed`);
      return;
    }

    // Create FileList for form compatibility
    const dt = new DataTransfer();
    dt.items.add(file);
    inputRef.current.files = dt.files;
    
    // Trigger onChange with proper event format
    const event = {
      target: { 
        name, 
        files: dt.files,
        value: file.name 
      }
    };
    onChange(event);
    setError("");
  }, [accept, name, onChange]);

  const openFileDialog = () => {
    inputRef.current?.click();
  };

  return (
    <div className="position-relative">
      <input
        ref={inputRef}
        className="d-none"
        id={`docFile-${name}`}
        type="file"
        name={name}
        accept={accept}
        onChange={(e) => handleFileChange(e.target.files[0])}
      />
      
      <div
        className={`p-4 border rounded document-upload-area cursor-pointer ${
          dragActive 
            ? "border-primary bg-primary-subtle shadow-lg" 
            : "border-dashed border-secondary hover:border-primary"
        }`}
        onDragEnter={handleDragEvents}
        onDragLeave={handleDragEvents}
        onDragOver={handleDragEvents}
        onDrop={handleDrop}
        onClick={openFileDialog}
        style={{
          minHeight: "140px",
          transition: "all 0.3s ease",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: "12px"
        }}
      >
        {value ? (
          // ? File selected - show name
          <div className="text-center">
            <FaIcons.FaFile size={56} className="mb-3 text-success" />
            <div className="fw-bold text-truncate" style={{ 
              maxWidth: "280px", 
              fontSize: "16px",
              color: "#28a745"
            }}>
              {value.name || value}
            </div>
            <small className="text-muted">
              {(value.size / 1024).toFixed(1)} KB
            </small>
          </div>
        ) : (
          // ? Drag & Drop area
          <>
            <FaIcons.FaCloudUploadAlt 
              size={56} 
              className={`mb-3 ${dragActive ? "text-primary fs-1" : "text-muted"}`} 
            />
            <div>
              <div className="fw-bold fs-5 mb-1">
                {dragActive ? "Drop file here!" : "Drag & drop your file here"}
              </div>
              <small className="text-muted">or click to browse</small>
            </div>
            <small className="text-muted border rounded px-2 py-1">
              {accept.replaceAll(".", "").toUpperCase()}
            </small>
          </>
        )}
      </div>

      {error && (
        <div className="alert alert-danger mt-2 p-2 small">{error}</div>
      )}
      
      {validationProps && !value && (
        <small className="text-muted d-block mt-1">{validationProps}</small>
      )}
    </div>
  );
};

export default DocumentUpload;
