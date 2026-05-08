import { ChevronLeft, ChevronRight, User } from "lucide-react";
import React, { useCallback, useContext, useEffect, useState } from "react";
import {
  FaChartLine,
  FaCogs,
  FaIndustry,
  FaKey,
  FaMoneyBill,
  FaPallet,
  FaProjectDiagram,
  FaShippingFast,
  FaShoppingCart,
  FaSignOutAlt,
  FaTasks,
  FaUser,
  FaUsers,
  FaWarehouse,
} from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import useFetch from "use-http";
import { moduleActions } from "../../store/module-slice";
import CustomModal from "../SlidingMenu/CustomModal";
import SlidingChangePassword from "../SlidingMenu/SlidingChangePassword";
import Spinner from "../loader/Spinner";
import styles from "./Contact.module.css";
import AuthContext from "../../store/auth-context";
import { alertActions } from "../../store/alert-slice";
import api from "../../Api";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";

/* ---------------- ICON MAP ---------------- */
const keywordIcons = {
  customer: FaUser,
  relationship: FaUsers,
  crm: FaUsers,
  produce: FaPallet,
  production: FaIndustry,
  plan: FaProjectDiagram,
  supply: FaWarehouse,
  inventory: FaWarehouse,
  order: FaShoppingCart,
  finance: FaMoneyBill,
  financial: FaMoneyBill,
  sales: FaChartLine,
  task: FaTasks,
  workflow: FaCogs,
  logistics: FaShippingFast,
};

function Contacts() {
  const dispatch = useDispatch();
  const history = useHistory();
  const authCtx = useContext(AuthContext);
  const { post, get, response } = useFetch({ data: [] });

  const [menuItems, setMenuItems] = useState([]);
  const [openProcess, setOpenProcess] = useState(null);
  const [openFunction, setOpenFunction] = useState(null);
  const [activities, setActivities] = useState([]);

  const [functionSliderOpen, setFunctionSliderOpen] = useState(false);
  const [activitySliderOpen, setActivitySliderOpen] = useState(false);

  const [waiting, setWaiting] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);

  const roleId = Number(localStorage.getItem("roleId"));
  const role = localStorage.getItem("roleId");
  const userId = localStorage.getItem("userId");
  const userName = localStorage.userName;

  const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;

  /* ---------------- ALERT ---------------- */
  const [showAlert] = useSelector((state) => [state.alertProps.showAlert]);

  const AlertHandler = (msg, type) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: !showAlert,
        alertMessage: msg,
        alertVariant: type,
      })
    );
  };
  const navigateToActivity = (activity, func) => {
    history.push(activity.devPath || activity.actvityPath);

    dispatch(
      moduleActions.selectModuleId({
        processId: func.processId,
        moduleId: func.moduleId,
        activityId: activity.activityId,
        activityTittle: activity.activityName,
        functionTittle: func.title,
        processTittle: func.processName,
      })
    );
  };


  /* ---------------- ICON PICKER ---------------- */
  function getIconForProcess(name = "") {
    const lower = name.toLowerCase();
    for (const [key, Icon] of Object.entries(keywordIcons)) {
      if (lower.includes(key)) return Icon;
    }
    return FaCogs;
  }

  /* ---------------- LOAD PROCESS + FUNCTION ---------------- */
  const loadInitialData = useCallback(async () => {
    const features = await post(api + "/activityMaster/loadProcess", {
      roleId: role,
      userId: userId,
    });

    if (response.ok && Array.isArray(features)) {
      const processMap = {};
      const processPathMap = {};

      features.forEach((item) => {
        const processName = item?.process?.processName?.toUpperCase();
        const processPath = item?.process?.processPath;

        if (!processMap[processName]) {
          processMap[processName] = [];
          processPathMap[processName] = processPath;
        }

        processMap[processName].push({
          title: item.functionName.toUpperCase(),
          path: item.functionPath,
          moduleId: item.functionId,
          processId: item.processId,
          processName,
          icon: getIconForProcess(item.functionName),
        });
      });

      setMenuItems(
        Object.entries(processMap).map(([title, items]) => ({
          title,
          items,
          icon: getIconForProcess(title),
          processPath: processPathMap[title],
        }))
      );
    }
  }, [post, response, role, userId]);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  /* ---------------- PROCESS CLICK ---------------- */
  const handleProcessClick = (process) => {
    setOpenProcess(process);
    setOpenFunction(null);
    setActivities([]);
    if (isMobile) setFunctionSliderOpen(true);
  };

  /* ---------------- FUNCTION CLICK (LOAD ACTIVITIES) ---------------- */
  const handleFunctionClick = async (func) => {
    setWaiting(true);
    setOpenFunction(func);

    const res = await post(api + "/activityMaster/getActivityByFunction", {
      functionId: func.moduleId,
      roleId,
      userId,
    
    });

    if (response.ok && Array.isArray(res) && res.length > 0) {
      if (isMobile) {
        // ?? Mobile ? show activities module
        setActivities(res);
        setActivitySliderOpen(true);
      } else {

        navigateToActivity(res[0], func);
      }
    } else {
      AlertHandler("No activities found", "danger");
    }

    setWaiting(false);
  };


  /* ---------------- ACTIVITY CLICK ---------------- */
  // const handleActivityClick = (activity, func) => {
  //   history.push(activity.devPath || activity.actvityPath);

  //   dispatch(
  //     moduleActions.selectModuleId({
  //       processId: func.processId,
  //       moduleId: func.moduleId,
  //       activityId: activity.activityId,
  //       activityTittle: activity.activityName,
  //       functionTittle: func.title,
  //       processTittle: func.processName,
  //     })
  //   );
  // };

  const handleActivityClick = (activity, func) => {
    navigateToActivity(activity, func);
  };

  useEffect(() => {
    dispatch(
      moduleActions.selectModuleId({
        moduleId: ""
      })
    );
  }, []);
  useEffect(() => {
    loadInitialData();
  }, []);


  /* ---------------- LOGOUT ---------------- */
  const handleLogout = async () => {
    const logout = await get(api + "/logout");
    if (response.ok) authCtx.logout();
  };

  /* ======================= UI ======================= */
  return (
    <div className={styles.page}>
      {waiting && <Spinner />}

      {/* HEADER (RESTORED) */}
      <div className={styles.headerInfo}>
        <div className={styles.companySection}>
          <div className={styles.companyName}>
            SRINIDHI INVESTORS PVT LTD
          </div>
          <div className={styles.userInfo}>{userName}</div>
        </div>
      </div>

      <div className={styles.wrapper}>
        {/* PROCESS LIST */}
        {!(isMobile && functionSliderOpen) && (
          <div className={styles.container}>
            <h2 className={styles.heading}>ORGANIZATION PROCESS</h2>
            <table className={styles.table}>
              <tbody>
                {menuItems.map((p) => {
                  const Icon = p.icon;
                  return (
                    <tr
                      key={p.title}
                      className={styles.row}
                      onClick={() => handleProcessClick(p)}
                    >
                      <td className={styles.avatarCell}>
                        <Icon />
                      </td>
                      <td className={styles.nameCell}>
                        <strong>{p.title}</strong>
                      </td>
                      <td className={styles.actions}>
                        <ChevronRight />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* FUNCTION PANEL */}
        {openProcess && !(isMobile && activitySliderOpen) && (
          <div
            className={`${styles.submenu} ${isMobile && functionSliderOpen ? styles.active : ""
              }`}
          >
            {isMobile && (
              <button
                className={styles.actionBtn}
                onClick={() => setFunctionSliderOpen(false)}
              >
                <ChevronLeft />
              </button>
            )}

            <h3 className={styles.heading}>{openProcess.title}</h3>
            <div className={styles.buttonGroup}>
              {openProcess.items.map((f) => {
                const Icon = f.icon;
                return (
                  <button
                    key={f.moduleId}
                    className={styles.actionBtn}
                    onClick={() => handleFunctionClick(f)}
                  >
                    <Icon size={22} /> {f.title}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ACTIVITY PANEL */}
        {openFunction && isMobile && (

          <div
            className={`${styles.submenu} ${isMobile && activitySliderOpen ? styles.active : ""
              }`}
          >
            {isMobile && (
              <button
                className={styles.actionBtn}
                onClick={() => setActivitySliderOpen(false)}
              >
                <ChevronLeft />
              </button>
            )}

            <h3 className={styles.heading}>ACTIVITIES</h3>
            <div className={styles.buttonGroup}>
              {activities.map((a) => (
                <button
                  key={a.activityId}
                  className={styles.actionBtn}
                  onClick={() => handleActivityClick(a, openFunction)}
                >
                  <FaTasks size={20} /> {a.activityName}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* USER DROPDOWN (RESTORED) */}
        <div className={styles.logoutWrapper}>
          <User size={22} onClick={() => setShowDropdown(!showDropdown)} />
          {showDropdown && (
            <div className={styles.logoutDropdown}>
              <div
                className={styles.dropdownItem}
                onClick={() => setShowChangePasswordModal(true)}
              >
                <FaKey /> Change Password
              </div>
              <div className={styles.dropdownItem} onClick={handleLogout}>
                <FaSignOutAlt /> Logout
              </div>
            </div>
          )}
        </div>

        <CustomModal
          show={showChangePasswordModal}
          onHide={() => setShowChangePasswordModal(false)}
        >
          <SlidingChangePassword
            onSubmit={() => { }}
            setShowChangePasswordModal={() =>
              setShowChangePasswordModal(false)
            }
          />
        </CustomModal>
      </div>
    </div>
  );
}

export default Contacts;
