import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as FaIcons from 'react-icons/fa'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import AddAPhotoIcon from '@mui/icons-material/AddAPhoto';
import { MdEmail, MdSms, MdWhatsapp } from 'react-icons/md';

const AppointmentSearchTable = (showFormHandler, actions) => {
  return [
    {
      title: 'Unit',
      align: 'center',
      render: rowData => {
        return <span>{rowData?.unit}</span>;
      }
    },
    {
      title: 'Gate No',
      align: 'center',
      render: rowData => {
        return <span>{rowData?.gate?.gateName}</span>;
      }
    },
    {
      title: 'Visiting Date',
      align: 'center',
      render: rowData => {
        return <span>{rowData?.visitingDate ? rowData?.visitingDate : rowData?.entryDate ? rowData?.entryDate : "-"}</span>;
      },
    },
    {
      title: 'Created By',
      align: 'center',
      render: rowData => {
        return <span>{rowData?.createBy ? rowData?.createBy : "-"}</span>;
      },
    },
    {
      title: 'Department',
      align: 'center',
      render: rowData => {
        return <span>{rowData.department ? rowData.department : "-"}</span>;
      },
    },

    {
      title: 'Visitor Name',
      align: 'center',
      render: rowData => {
        return <span>{rowData.visitorName}</span>;
      },
    },
    {
      title: 'Company',
      align: 'center',
      render: rowData => {
        return <span>{rowData.visitorCompany}</span>;
      },
    },



    {
      title: 'Phone',
      align: 'center',
      render: rowData => {
        return <span>{rowData.phoneNo}</span>;
      },
    },

    {
      title: 'Email',
      align: 'center',
      render: rowData => {
        return <span>{rowData.emailId}</span>;
      },
    },
    {
      title: 'No.Persons',
      align: 'center',
      render: rowData => {
        return <span>{rowData.noOfPersons}</span>;
      },
    },

    {
      title: 'Visitor Type',
      align: 'center',
      render: rowData => {
        return rowData?.visitorTypeId != 0 ? <span>{rowData?.visitorType?.categoryName ? rowData?.visitorType?.categoryName : "-"}</span> : <span>-</span>;
      },
    },


    {
      title: 'Food',
      align: 'center',
      render: rowData => {
        return <span>{rowData.food}</span>;
      },
    },
    {
      title: 'Approval',
      align: 'center',
      val: "approval",
      render: rowData => {
        return (
          rowData?.priorAppointment == "Yes" ? <span onClick={showFormHandler(rowData, "approval")} style={{
            marginLeft: '5px',
            color: "blue", cursor: "pointer"
          }} >{rowData.status}</span> : <span>{rowData.status}</span>)
      }
    },
    {
      title: 'Actions',
      align: 'center',
      render: rowData => (
        <ActionMenu rowData={rowData} showFormHandler={showFormHandler} />
      )
    },
    // {
    //   title: 'Photo',
    //   align: 'center',
    //   render: rowData => {
    //     return <span>  <AddAPhotoIcon style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "photo")}></AddAPhotoIcon>
    //     </span>
    //   }
    // },
    // {
    //   title: 'Print',
    //   align: 'center',
    //   render: rowData => {
    //     return <span>  <FaIcons.FaPrint style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "print")}></FaIcons.FaPrint>
    //     </span>
    //   }
    // },
    // {
    //   title: 'Edit',
    //   align: 'center',
    //   render: rowData => {
    //     return <FaIcons.FaEdit style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "edit")}></FaIcons.FaEdit>
    //   },
    // },
    // {
    //   title: 'In Time',
    //   align: 'center',
    //   render: rowData => {
    //     return <span onClick={showFormHandler(rowData, "inTime")}>   {rowData.inTime == "" || rowData.inTime == null ?
    //       <FaIcons.FaBusinessTime style={{ cursor: "pointer" }}
    //       ></FaIcons.FaBusinessTime> : rowData.inTime.substring(0, 16).replace('T', ' ')
    //     }</span>
    //   },
    // },
    // {
    //   title: 'Out Time',
    //   align: 'center',
    //   render: rowData => {
    //     return <span onClick={showFormHandler(rowData, "outTime")}>   {rowData.outTime == "" || rowData.outTime == null ?
    //       <FaIcons.FaBusinessTime style={{ cursor: "pointer" }}
    //       ></FaIcons.FaBusinessTime> : rowData.outTime.substring(0, 16).replace('T', ' ')
    //     }</span>

    //   },
    // },


  ];
};
const ActionMenu = ({ rowData, showFormHandler }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  const closeMenu = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        closeMenu();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [closeMenu]);

  const handleAction = (action) => {
    closeMenu();
    showFormHandler(rowData, action)();
  };

  return (
    <div style={{ position: "relative" }} ref={menuRef}>
      <FaIcons.FaEllipsisV
        style={{ cursor: "pointer", padding: "5px" }}
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
      />

      {isOpen && (
        <div style={{
          position: "absolute",
          right: "50%",
          top: "25px",
          background: "#fff",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          borderRadius: "8px",
          padding: "8px 0",
          zIndex: 1000,
          minWidth: "140px",
          textAlign: "left"
        }}>
          <MenuItem icon={<AddAPhotoIcon style={{ fontSize: '18px' }} />} label="Photo" onClick={() => handleAction("photo")} />
          <MenuItem icon={<FaIcons.FaPrint />} label="Print" onClick={() => handleAction("print")} />
          <MenuItem icon={<FaIcons.FaEdit />} label="Edit" onClick={() => handleAction("edit")} />

          <hr style={{ margin: '4px 0', border: '0', borderTop: '1px solid #eee' }} />

          <MenuItem icon={<MdSms />} label="SMS" onClick={() => handleAction("sendSms")} />
          <MenuItem icon={<MdEmail />} label="Email" onClick={() => handleAction("sendEmail")} />
          <MenuItem icon={<FaIcons.FaWhatsapp style={{ color: '#25D366' }} />} label="WhatsApp" onClick={() => handleAction("sendWhatsApp")} />
          {/* In Time Logic */}
          <MenuItem
            icon={<FaIcons.FaBusinessTime />}
            label={rowData.inTime ? `In: ${rowData.inTime.substring(11, 16)}` : "Mark In-Time"}
            onClick={() => handleAction("inTime")}
          />

          {/* Out Time Logic */}
          <MenuItem
            icon={<FaIcons.FaBusinessTime />}
            label={rowData.outTime ? `Out: ${rowData.outTime.substring(11, 16)}` : "Mark Out-Time"}
            onClick={() => handleAction("outTime")}
          />
          <MenuItem
            icon={<FaIcons.FaQrcode />}
            label="Scan QR"
            onClick={() => handleAction("scanQR")}
          />
        </div>
      )}
    </div>
  );
};
const MenuItem = ({ icon, label, onClick }) => (
  <div
    onClick={onClick}
    style={{
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "10px 15px",
      cursor: "pointer",
      fontSize: "14px",
      color: "#333",
      transition: "background 0.2s"
    }}
    onMouseEnter={(e) => (e.currentTarget.style.background = "#f0f7ff")}
    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
  >
    <span style={{ color: "#555", display: "flex", alignItems: "center" }}>{icon}</span>
    {label}
  </div>
);


export default AppointmentSearchTable;
