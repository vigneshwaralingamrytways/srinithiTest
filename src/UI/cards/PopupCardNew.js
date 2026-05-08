// PopupCardNew.jsx
import React from "react";
import classes from "../../pages/Production/QualitySearch/Popup/FGform.module.css";
import { FaTimes } from "react-icons/fa";

export default function PopupCardNew({
  title,
  subtitle,
  children,
  onClose,
  maxWidth = 980,
  footer,
  actions,
  style = {},
}) {
  return (
    <div className={classes.popupBackdrop}>
      <div
        className={classes.popupCard}
        style={{ maxWidth: `${maxWidth}px`, ...style }}
        role="dialog"
        aria-modal="true"
        aria-label={title || "popup"}
      >
        <div className={classes.popupHeader}>
          <div>
            <div className={classes.popupTitle}>{title}</div>
            {subtitle && <div className={classes.popupSubtitle}>{subtitle}</div>}
          </div>

          <div className={classes.headerActions}>
            {actions &&
              actions.map((act, idx) => (
                <button key={idx} className={classes.headerBtn} onClick={act.onClick}>
                  {act.node || act.label}
                </button>
              ))}

            <button
              aria-label="close"
              className={classes.closeBtn}
              onClick={onClose}
              title="Close"
            >
              <FaTimes />
            </button>
          </div>
        </div>

        <div className={classes.popupBody}>{children}</div>

        {footer && <div className={classes.popupFooter}>{footer}</div>}
      </div>
    </div>
  );
}
