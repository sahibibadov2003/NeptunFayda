
// import { useEffect, useState } from "react";
// import { DatePicker, ConfigProvider } from "antd";
// import styles from "./style.module.scss";
// import dayjs from "dayjs";
// import { isMobile, isTablet, isIOS, isAndroid } from "react-device-detect";

// const CustomDateInput = ({
//   required,
//   name,
//   label,
//   value,
//   onChange = () => {},
//   errorMessage = "",
//   infoMessage = "",
//   error = false,
//   disabled,
//   placeholder = "",
// }) => {
//   const [isEdited, setIsEdited] = useState(false);
//   const [showError, setShowError] = useState(error);
//   const [showInfo, setShowInfo] = useState(!error);

//   const handleKeyDown = (e) => {
//     const input = e.target;
//     const { value, selectionStart } = input;

//     if (e.key === "Backspace") {
//       if (selectionStart > 0 && value[selectionStart - 2] === "/") {
//         e.preventDefault();
//         const newValue =
//           value.substring(0, selectionStart - 2) +
//           value.substring(selectionStart);
//         input.value = newValue;
//         input.setSelectionRange(selectionStart - 2, selectionStart - 2);
//       }
//       return;
//     }

//     if (!/\d|\//.test(e.key)) {
//       e.preventDefault();
//       return;
//     }

//     if (value.length >= 10) {
//       e.preventDefault();
//       return;
//     }

//     if (value.length === 2 || value.length === 5) {
//       input.value = value + "/";
//     }
//   };

//   const isDesktop =
//     !isMobile && !isTablet && !(isIOS && isTablet) && !(isAndroid && isTablet);

//   const handleChange = (newValue) => {
//     setIsEdited(true);
//     setShowError(false);
//     setShowInfo(false);
//     onChange({
//       target: {
//         name,
//         value: newValue?.$d?.toLocaleDateString("en-CA") ?? null,
//       },
//     });
//   };

//   const pickerClass = error
//     ? styles.error
//     : isEdited
//     ? styles.edited
//     : styles.default;

//   useEffect(() => {
//     if (error) {
//       setShowError(true);
//       setShowInfo(false);
//     }
//   }, [error]);

//   return (
//     <div className={styles.wrapper}>
//       {label && (
//         <label htmlFor={name}>
//           {label}
//           {required ? <span>*</span> : ""}
//         </label>
//       )}
//       <ConfigProvider
//         theme={{
//           token: {
//             colorPrimary: "#ff8300",
//           },
//         }}
//       >
//         <DatePicker
//           id={name}
//           name={name}
//           value={value ? dayjs(value) : null}
//           onKeyDown={handleKeyDown}
//           onChange={handleChange}
//           disabled={disabled}
//           placeholder={placeholder}
//           format="DD/MM/YYYY"
//           className={`${styles.datepicker} ${pickerClass}`}
//           inputReadOnly={!isDesktop}
//         />
//       </ConfigProvider>
//       {showError && <i className={styles.error_message}>{errorMessage}</i>}
//       {showInfo && <i className={styles.info}>{infoMessage}</i>}
//     </div>
//   );
// };

// export default CustomDateInput;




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




// 
// import { useEffect, useState } from "react";
// import { DatePicker, ConfigProvider } from "antd";
// import styles from "./style.module.scss";
// import dayjs from "dayjs";
// import { isMobile, isTablet, isIOS, isAndroid } from "react-device-detect";

// const CustomDateInput = ({
//   required,
//   name,
//   label,
//   value,
//   onChange = () => {},
//   errorMessage = "",
//   infoMessage = "",
//   error = false,
//   disabled,
//   placeholder = "",
//   onKeyDown,
// }) => {
//   const [isEdited, setIsEdited] = useState(false);
//   const [showError, setShowError] = useState(error);
//   const [showInfo, setShowInfo] = useState(!error);

//   const isDesktop =
//     !isMobile && !isTablet && !(isIOS && isTablet) && !(isAndroid && isTablet);

//   const handleKeyDown = (e) => {
//     if (e.key === "Enter") {
//       e.preventDefault();
//       return;
//     }

//     const input = e.target;
//     const { value, selectionStart } = input;

//     if (e.key === "Backspace") {
//       if (selectionStart > 0 && value[selectionStart - 2] === "/") {
//         e.preventDefault();
//         const newValue =
//           value.substring(0, selectionStart - 2) +
//           value.substring(selectionStart);
//         input.value = newValue;
//         input.setSelectionRange(selectionStart - 2, selectionStart - 2);
//       }
//       return;
//     }

//     if (!/\d|\//.test(e.key)) {
//       e.preventDefault();
//       return;
//     }

//     if (value.length >= 10) {
//       e.preventDefault();
//       return;
//     }

//     if (value.length === 2 || value.length === 5) {
//       input.value = value + "/";
//     }
//   };

//   const handleChange = (date) => {
//     setIsEdited(true);
//     setShowError(false);
//     setShowInfo(false);

//     const event = {
//       target: {
//         name,
//         value: date ? dayjs(date).format("YYYY-MM-DD") : null,
//       },
//     };
//     onChange(event);
//   };

//   useEffect(() => {
//     if (error) {
//       setShowError(true);
//       setShowInfo(false);
//     }
//   }, [error]);

//   const minAllowedDate = dayjs().subtract(80, "year").startOf("day"); // 1946
//   const maxAllowedDate = dayjs().subtract(15, "year").endOf("day");   // 2010

//   const defaultPickerDate = maxAllowedDate;

//   const [pickerValue, setPickerValue] = useState(
//     value ? dayjs(value, "YYYY-MM-DD") : defaultPickerDate
//   );

//   const [open, setOpen] = useState(false);

//   const handlePanelChange = (val) => {
//     const max = maxAllowedDate.endOf("month");
//     const min = minAllowedDate.startOf("month");

//     if (val.isAfter(max, "month")) {
//       setPickerValue(max);
//     } else if (val.isBefore(min, "month")) {
//       setPickerValue(min);
//     } else {
//       setPickerValue(val);
//     }
//   };

//   useEffect(() => {
//     if (value) {
//       setPickerValue(dayjs(value, "YYYY-MM-DD"));
//     } else {
//       setPickerValue(defaultPickerDate);
//     }
//   }, [value]);

//   const pickerClass = error
//     ? styles.error
//     : isEdited
//     ? styles.edited
//     : styles.default;

//   return (
//     <div className={styles.wrapper} style={{ position: "relative" }}>
//       {label && (
//         <label htmlFor={name}>
//           {label}
//           {required ? <span>*</span> : ""}
//         </label>
//       )}
//       <ConfigProvider
//         theme={{
//           token: {
//             colorPrimary: "#ff8300",
//           },
//         }}
//       >
//         <DatePicker
//           id={name}
//           name={name}
//           value={value ? dayjs(value, "YYYY-MM-DD") : null}
//           defaultPickerValue={defaultPickerDate}
//           pickerValue={pickerValue}
//           onKeyDown={handleKeyDown}
//           onChange={handleChange}
//           onPanelChange={handlePanelChange}
//           open={open}
//           onOpenChange={setOpen}
//           disabled={disabled}
//           placeholder={placeholder}
//           format="DD/MM/YYYY"
//           mode="date"
//           showToday={false}
//           showTime={false}
//           className={`${styles.datepicker} ${pickerClass}`}
//           inputReadOnly={!isDesktop}
//           getPopupContainer={(trigger) => trigger.parentNode}
//           popupStyle={{ position: "absolute" }}
//           popupClassName={styles.datePickerPopup}
//           disabledDate={(current) => {
//             if (!current) return false;
//             const date = current.startOf("day");
//             return (
//               date.isBefore(minAllowedDate) || date.isAfter(maxAllowedDate)
//             );
//           }}
//         />
//       </ConfigProvider>
//       {showError && <i className={styles.error_message2}>{errorMessage}</i>}
//       {showInfo && <i className={styles.info}>{infoMessage}</i>}
//     </div>
//   );
// };

// export default CustomDateInput;
