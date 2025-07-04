



import { useEffect, useState } from "react";
import { DatePicker, ConfigProvider } from "antd";
import styles from "./style.module.scss";
import dayjs from "dayjs";
import { isMobile, isTablet, isIOS, isAndroid } from "react-device-detect";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";

const MIN_DATE = "1946-01-01";
const MAX_DATE = "2010-12-31";
const DEFAULT_START_DATE = "2010-01-01";

const CustomDateInput = ({
  required,
  name,
  label,
  value,
  onChange = () => {},
  errorMessage = "",
  infoMessage = "",
  error = false,
  disabled,
}) => {
  const { i18n } = useTranslation();
  const location = useLocation();

  // Başlanğıc placeholder-u pathə görə təyin et
  const getInitialPlaceholder = () => {
    if (location.pathname === "/admin/userprofile") return "gg/aa/iiii";
    if (i18n.language === "az") return "gg/aa/iiii";
    if (i18n.language === "ru") return "дд/мм/гггг";
    if (i18n.language === "en") return "dd/mm/yyyy";
    return "";
  };

  const [placeholder, setPlaceholder] = useState(getInitialPlaceholder);

  const [isEdited, setIsEdited] = useState(false);
  const [showError, setShowError] = useState(error);
  const [showInfo, setShowInfo] = useState(!error);

  const isDesktop =
    !isMobile && !isTablet && !(isIOS && isTablet) && !(isAndroid && isTablet);

  useEffect(() => {
  if (location.pathname === "/admin/userprofile") {
    setPlaceholder("gg/aa/iiii");
  } else {
    if (i18n.language === "az") {
      setPlaceholder("gg/aa/iiii");
    } else if (i18n.language === "ru") {
      setPlaceholder("дд/мм/гггг");
    } else if (i18n.language === "en") {
      setPlaceholder("dd/mm/yyyy");
    } else {
      
      setPlaceholder("gg/aa/iiii");
    }
  }
}, [location.pathname, i18n.language]);


  const handleChange = (date) => {
    setIsEdited(true);
    setShowError(false);
    setShowInfo(false);

    onChange({
      target: {
        name,
        value: date ? dayjs(date).format("YYYY-MM-DD") : null,
      },
    });
  };

  const pickerClass = error
    ? styles.error
    : isEdited
    ? styles.edited
    : styles.default;

  useEffect(() => {
    if (error) {
      setShowError(true);
      setShowInfo(false);
    }
  }, [error]);

  return (
    <div className={styles.wrapper} style={{ position: "relative" }}>
      {label && (
        <label htmlFor={name}>
          {label}
          {required ? <span>*</span> : ""}
        </label>
      )}

      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#ff8300",
          },
        }}
      >
        <DatePicker
          id={name}
          name={name}
          value={value ? dayjs(value, "YYYY-MM-DD") : null}
          onChange={handleChange}
          disabled={disabled}
          placeholder={placeholder}
          format="DD/MM/YYYY"
          defaultPickerValue={
            value
              ? dayjs(value, "YYYY-MM-DD")
              : dayjs(DEFAULT_START_DATE, "YYYY-MM-DD")
          }
          className={`${styles.datepicker} ${pickerClass}`}
          inputReadOnly={!isDesktop}
          getPopupContainer={(trigger) => trigger.parentNode}
          popupStyle={{ position: "absolute" }}
          popupClassName={styles.datePickerPopup}
          disabledDate={(current) => {
            if (!current) return false;
            const minDate = dayjs(MIN_DATE);
            const maxDate = dayjs(MAX_DATE);
            return current.isBefore(minDate) || current.isAfter(maxDate);
          }}
        />
      </ConfigProvider>

      {showError && <i className={styles.error_message2}>{errorMessage}</i>}
      {showInfo && <i className={styles.info}>{infoMessage}</i>}
    </div>
  );
};

export default CustomDateInput;



