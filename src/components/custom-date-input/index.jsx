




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
  onChange = () => { },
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
          cassName={`${styles.datepicker} ${pickerClass}`}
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



// 22222222222222222222222222222222222





// import { useState, useEffect, useRef } from "react";
// import { DatePicker } from "antd";
// import styles from "./style.module.scss";
// import dayjs from "dayjs";
// import { useTranslation } from "react-i18next";
// import { useLocation } from "react-router-dom";
// import { CalendarOutlined } from "@ant-design/icons";

// const MIN_DATE = "1946-01-01";
// const MAX_DATE = "2010-12-31";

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
// }) => {
//   const { i18n } = useTranslation();
//   const location = useLocation();
//   const [displayValue, setDisplayValue] = useState("");
//   const [isEdited, setIsEdited] = useState(false);
//   const [showError, setShowError] = useState(error);
//   const [showInfo, setShowInfo] = useState(!error);
//   const [open, setOpen] = useState(false);
//   const [pickerMode, setPickerMode] = useState("date");
//   const inputRef = useRef(null);
//   const calendarRef = useRef(null);

//   // Placeholder configuration
//   const getInitialPlaceholder = () => {
//     if (location.pathname === "/admin/userprofile") return "gg/aa/iiii";
//     if (i18n.language === "az") return "gg/aa/iiii";
//     if (i18n.language === "ru") return "дд/мм/гггг";
//     if (i18n.language === "en") return "dd/mm/yyyy";
//     return "";
//   };

//   const [placeholder, setPlaceholder] = useState(getInitialPlaceholder());

//   // Update display value when value prop changes
//   useEffect(() => {
//     if (value) {
//       const formattedDate = dayjs(value).format("DD/MM/YYYY");
//       setDisplayValue(formattedDate);
//     } else {
//       setDisplayValue("");
//     }
//   }, [value]);

//   // Update placeholder when language or location changes
//   useEffect(() => {
//     if (location.pathname === "/admin/userprofile") {
//       setPlaceholder("gg/aa/iiii");
//     } else {
//       if (i18n.language === "az") {
//         setPlaceholder("gg/aa/iiii");
//       } else if (i18n.language === "ru") {
//         setPlaceholder("дд/мм/гггг");
//       } else if (i18n.language === "en") {
//         setPlaceholder("dd/mm/yyyy");
//       } else {
//         setPlaceholder("gg/aa/iiii");
//       }
//     }
//   }, [location.pathname, i18n.language]);

//   // Handle manual input changes
//   const handleInputChange = (e) => {
//     let inputValue = e.target.value.replace(/\D/g, "");
    
//     if (inputValue.length > 8) {
//       inputValue = inputValue.substring(0, 8);
//     }
    
//     let formattedValue = "";
//     if (inputValue.length > 0) {
//       formattedValue = inputValue.substring(0, 2);
//       if (inputValue.length > 2) {
//         formattedValue += "/" + inputValue.substring(2, 4);
//         if (inputValue.length > 4) {
//           formattedValue += "/" + inputValue.substring(4, 8);
//         }
//       }
//     }
    
//     setDisplayValue(formattedValue);
//     setIsEdited(true);
//     setShowError(false);
//     setShowInfo(false);
    
//     if (inputValue.length === 8) {
//       const day = parseInt(inputValue.substring(0, 2), 10);
//       const month = parseInt(inputValue.substring(2, 4), 10) - 1;
//       const year = parseInt(inputValue.substring(4, 8), 10);
      
//       const date = new Date(year, month, day);
      
//       if (
//         date.getFullYear() === year &&
//         date.getMonth() === month &&
//         date.getDate() === day
//       ) {
//         const isoDate = date.toISOString().split("T")[0];
//         onChange({
//           target: {
//             name,
//             value: isoDate,
//           },
//         });
//       }
//     }
//   };

//   // Handle calendar date selection
//   const handleCalendarChange = (date) => {
//     if (date) {
//       const formattedDate = date.format("DD/MM/YYYY");
//       setDisplayValue(formattedDate);
//       onChange({
//         target: {
//           name,
//           value: date.format("YYYY-MM-DD"),
//         },
//       });
//     } else {
//       setDisplayValue("");
//       onChange({
//         target: {
//           name,
//           value: null,
//         },
//       });
//     }
//     setOpen(false);
//     setPickerMode("date");
//   };

//   // Validate on blur
//   const handleBlur = () => {
//     if (displayValue && displayValue.length === 10) {
//       const [day, month, year] = displayValue.split("/");
//       const date = new Date(year, month - 1, day);
//       const minDate = new Date(MIN_DATE);
//       const maxDate = new Date(MAX_DATE);
      
//       if (date < minDate || date > maxDate) {
//         setShowError(true);
//         onChange({
//           target: {
//             name,
//             value: null,
//           },
//         });
//       }
//     }
//   };

//   // Handle clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (
//         inputRef.current && 
//         !inputRef.current.contains(event.target) &&
//         calendarRef.current && 
//         !calendarRef.current.contains(event.target)
//       ) {
//         setOpen(false);
//         setPickerMode("date");
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, []);

//   const inputClass = error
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

//       <div style={{ position: "relative" }}>
//         <input
//           ref={inputRef}
//           type="text"
//           id={name}
//           name={name}
//           value={displayValue}
//           onChange={handleInputChange}
//           onBlur={handleBlur}
//           disabled={disabled}
//           placeholder={placeholder}
//           className={`${styles.dateInput} ${inputClass}`}
//           maxLength={10}
//           // Remove onFocus handler to prevent calendar from opening on input click
//         />
        
//         <div ref={calendarRef}>
//           <CalendarOutlined 
//             className={styles.calendarIcon}
//             onClick={() => !disabled && setOpen(!open)}
//           />
          
//           <DatePicker
//             open={open}
//             onOpenChange={(open) => {
//               setOpen(open);
//               if (!open) setPickerMode("date");
//             }}
//             onChange={handleCalendarChange}
//             value={value ? dayjs(value, "YYYY-MM-DD") : null}
//             disabled={disabled}
//             style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
//             getPopupContainer={() => inputRef.current?.parentNode || document.body}
//             disabledDate={(current) => {
//               if (!current) return false;
//               const minDate = dayjs(MIN_DATE);
//               const maxDate = dayjs(MAX_DATE);
//               return current.isBefore(minDate) || current.isAfter(maxDate);
//             }}
//             picker={pickerMode}
//             onPanelChange={(value, mode) => {
//               setPickerMode(mode);
//               if (mode === "date") {
//                 handleCalendarChange(value);
//               }
//             }}
//           />
//         </div>
//       </div>

//       {showError && <i className={styles.error_message2}>{errorMessage}</i>}
//       {showInfo && <i className={styles.info}>{infoMessage}</i>}
//     </div>
//   );
// };

// export default CustomDateInput;



