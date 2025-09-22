
import { useEffect, useState } from "react";
import { DatePicker, ConfigProvider } from "antd";
import styles from "./style.module.scss";
import dayjs from "dayjs";
import { isMobile, isTablet } from "react-device-detect";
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

  const [placeholder, setPlaceholder] = useState(
    location.pathname === "/admin/userprofile" 
      ? "gg/aa/iiii" 
      : i18n.language === "az" 
        ? "gg/aa/iiii" 
        : i18n.language === "ru" 
          ? "дд/мм/гггг" 
          : "dd/mm/yyyy"
  );

  const isDesktop = !isMobile && !isTablet;

  useEffect(() => {
    setPlaceholder(
      location.pathname === "/admin/userprofile"
        ? "gg/aa/iiii"
        : i18n.language === "az"
          ? "gg/aa/iiii"
          : i18n.language === "ru"
            ? "дд/мм/гггг"
            : "dd/mm/yyyy"
    );
  }, [location.pathname, i18n.language]);

  const handleChange = (date) => {
    onChange({
      target: {
        name,
        value: date ? dayjs(date).format("YYYY-MM-DD") : null,
      },
    });
  };


  const showError = error && errorMessage && errorMessage !== "0" && errorMessage.trim() !== "";

  return (
    <div className={styles.wrapper}>
      {label && (
        <label htmlFor={name}>
          {label}
          {required && <span className={styles.requiredAsterisk}>*</span>}
        </label>
      )}

      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#ff8300",
            colorError: "#eb5757",
            colorBorder: "#d0d5dd",
            borderRadius: 8,
            fontSize: 16,
          },
          components: {
            DatePicker: {
              activeBorderColor: "#ff8300",
              hoverBorderColor: "#ff8300",
              paddingBlock: 10,
              paddingInline: 12,
              activeShadow: "none",
            },
          },
        }}
      >
        <div className={`${styles.datepickerContainer} ${showError ? styles.errorBorder : ''}`}>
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
            className={styles.datepickerInput}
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
        </div>
      </ConfigProvider>

      {showError ? (
        <div className={styles.errorMessage}>
          {errorMessage}
        </div>
      ) : infoMessage && !error ? (
        <div className={styles.infoMessage}>{infoMessage}</div>
      ) : null}
    </div>
  );
};

export default CustomDateInput;












// 2 ci

// import React, { useState, useEffect, useRef } from "react";
// import dayjs from "dayjs";
// import styles from "./style.module.scss";
// import { CalendarOutlined } from "@ant-design/icons";
// import Calendar from "react-calendar";
// import "react-calendar/dist/Calendar.css";
// import { useTranslation } from "react-i18next";
// import { useLocation } from "react-router-dom";

// const MIN_DATE = new Date(1946, 0, 1);
// const MAX_DATE = new Date(2010, 11, 31);

// const CustomDateInput = ({
//   required,
//   name,
//   label,
//   value,
//   onChange = () => { },
//   errorMessage = "",
//   infoMessage = "",
//   error = false,
//   disabled,
//   widthPercent = 100,
// }) => {
//   const { i18n } = useTranslation();
//   const location = useLocation();
//   const wrapperRef = useRef(null);

//   const [placeholder, setPlaceholder] = useState(
//     location.pathname === "/admin/userprofile"
//       ? "gg/aa/iiii"
//       : i18n.language === "az"
//         ? "gg/aa/iiii"
//         : i18n.language === "ru"
//           ? "дд/мм/гггг"
//           : "dd/mm/yyyy"
//   );

//   const [inputValue, setInputValue] = useState(value ? dayjs(value).format("DD/MM/YYYY") : "");
//   const [calendarOpen, setCalendarOpen] = useState(false);
//   const [focused, setFocused] = useState(false);

//   useEffect(() => {
//     setPlaceholder(
//       location.pathname === "/admin/userprofile"
//         ? "gg/aa/iiii"
//         : i18n.language === "az"
//           ? "gg/aa/iiii"
//           : i18n.language === "ru"
//             ? "дд/мм/гггг"
//             : "dd/mm/yyyy"
//     );
//   }, [location.pathname, i18n.language]);

//   useEffect(() => {
//     if (value) {
//       setInputValue(dayjs(value).format("DD/MM/YYYY"));
//     } else {
//       setInputValue("");
//     }
//   }, [value]);

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
//         setCalendarOpen(false);
//         setFocused(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // Format dd/mm/yyyy with slashes as user types
//   const formatWithSlashes = (val) => {
//     const digits = val.replace(/\D/g, "").slice(0, 8);
//     if (digits.length >= 5) {
//       return digits.replace(/^(\d{2})(\d{2})(\d{0,4})$/, "$1/$2/$3");
//     } else if (digits.length >= 3) {
//       return digits.replace(/^(\d{2})(\d{0,2})$/, "$1/$2");
//     } else {
//       return digits;
//     }
//   };

//   const clampYear = (year) => {
//     if (year > 2010) return 2010;
//     if (year < 1946) return 1946;
//     return year;
//   };

//   const handleInputChange = (e) => {
//     let val = formatWithSlashes(e.target.value);
//     setInputValue(val);

//     if (val.length === 10) {
//       let [d, m, y] = val.split("/");
//       let year = parseInt(y, 10);
//       year = clampYear(year);

//       // Rebuild validated date string
//       const fixedDateStr = `${d}/${m}/${year}`;

//       // Validate using dayjs
//       const parsedDate = dayjs(`${year}-${m}-${d}`, "YYYY-MM-DD", true);
//       if (parsedDate.isValid() && parsedDate.isAfter(MIN_DATE) && parsedDate.isBefore(MAX_DATE)) {
//         setInputValue(fixedDateStr);
//         onChange({ target: { name, value: parsedDate.format("YYYY-MM-DD") } });
//         return;
//       }
//     }
//     onChange({ target: { name, value: null } });
   
//   };

//   const onCalendarChange = (date) => {
//     if (!date) return;
//     if (date < MIN_DATE || date > MAX_DATE) return;

//     const formatted = dayjs(date).format("DD/MM/YYYY");
//     setInputValue(formatted);
//     onChange({ target: { name, value: dayjs(date).format("YYYY-MM-DD") } });
//     setCalendarOpen(false);
//     setFocused(false);
//   };

//   const showError = error && errorMessage && errorMessage !== "0" && errorMessage.trim() !== "";

//   let borderClass = "";
//   if (showError) borderClass = styles.errorBorder;
//   else if (focused && inputValue) borderClass = styles.focusedOrange;
//   else if (!focused && inputValue) borderClass = styles.focusedGrey;

//   return (
//     <div
//       className={styles.wrapper}
//       ref={wrapperRef}
//       style={{ position: "relative", maxWidth: `${widthPercent}%` }}
//     >
//       {label && (
//         <label htmlFor={name} className={styles.label}>
//           {label}
//           {required && <span className={styles.requiredAsterisk}>*</span>}
//         </label>
        
//       )}

//       <div className={`${styles.datepickerContainer} ${borderClass}`}>
//         <input
//           type="text"
//           id={name}
//           name={name}
//           className={styles.datepickerInput}
//           placeholder={placeholder}
//           value={inputValue}
//           onChange={handleInputChange}
//           onClick={() => !disabled && setCalendarOpen(true)}
//           onFocus={() => setFocused(true)}
//           onBlur={() => setFocused(false)}
//           disabled={disabled}
//           maxLength={10}
//           autoComplete="off"  
//         />


//         <CalendarOutlined
//           onClick={() => !disabled && setCalendarOpen((prev) => !prev)}
//           className={styles.icon}
//         />    
//       </div>
     
      



//       {calendarOpen && !disabled && (
//         <div className={styles.calendarPopup}>
//           <Calendar
//             onChange={onCalendarChange}
//             value={value ? new Date(value) : null}
//             minDate={MIN_DATE}
//             maxDate={MAX_DATE}
//             locale={i18n.language}
//             defaultActiveStartDate={new Date(2010, 0, 1)}
//           />
//         </div>
//       )}

//       {showError ? (
//         <div className={styles.errorMessage}>{errorMessage}</div>
//       ) : infoMessage && !error ? (
//         <div className={styles.infoMessage}>{infoMessage}</div>
//       ) : null}

//     </div>


//   );


// };

// export default CustomDateInput;

















// 3 cu 

// import React, { useState, useEffect, useRef } from "react";
// import dayjs from "dayjs";
// import styles from "./style.module.scss";
// import { CalendarOutlined } from "@ant-design/icons";
// import Calendar from "react-calendar";
// import "react-calendar/dist/Calendar.css";
// import { useTranslation } from "react-i18next";
// import { useLocation } from "react-router-dom";

// const MIN_DATE = new Date(1946, 0, 1);
// const MAX_DATE = new Date(2010, 11, 31);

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
//   widthPercent = 100,
// }) => {
//   const { i18n } = useTranslation();
//   const location = useLocation();
//   const wrapperRef = useRef(null);

//   const [placeholder, setPlaceholder] = useState(
//     location.pathname === "/admin/userprofile"
//       ? "gg/aa/iiii"
//       : i18n.language === "az"
//       ? "gg/aa/iiii"
//       : i18n.language === "ru"
//       ? "дд/мм/гггг"
//       : "dd/mm/yyyy"
//   );

//   const [inputValue, setInputValue] = useState(
//     value ? dayjs(value).format("DD/MM/YYYY") : ""
//   );
//   const [calendarOpen, setCalendarOpen] = useState(false);
//   const [focused, setFocused] = useState(false);

//   useEffect(() => {
//     setPlaceholder(
//       location.pathname === "/admin/userprofile"
//         ? "gg/aa/iiii"
//         : i18n.language === "az"
//         ? "gg/aa/iiii"
//         : i18n.language === "ru"
//         ? "дд/мм/гггг"
//         : "dd/mm/yyyy"
//     );
//   }, [location.pathname, i18n.language]);

//   useEffect(() => {
//     if (value) {
//       setInputValue(dayjs(value).format("DD/MM/YYYY"));
//     } else {
//       setInputValue("");
//     }
//   }, [value]);

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
//         setCalendarOpen(false);
//         setFocused(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // Format dd/mm/yyyy with slashes as user types
//   const formatWithSlashes = (val) => {
//     const digits = val.replace(/\D/g, "").slice(0, 8);
//     if (digits.length >= 5) {
//       return digits.replace(/^(\d{2})(\d{2})(\d{0,4})$/, "$1/$2/$3");
//     } else if (digits.length >= 3) {
//       return digits.replace(/^(\d{2})(\d{0,2})$/, "$1/$2");
//     } else {
//       return digits;
//     }
//   };

//   const clampYear = (year) => {
//     if (year > 2010) return 2010;
//     if (year < 1946) return 1946;
//     return year;
//   };

//   const handleInputChange = (e) => {
//     let val = formatWithSlashes(e.target.value);
//     setInputValue(val);

//     if (val.length === 10) {
//       let [d, m, y] = val.split("/");
//       let year = parseInt(y, 10);
//       year = clampYear(year);

//       const fixedDateStr = `${d}/${m}/${year}`;
//       const parsedDate = dayjs(`${year}-${m}-${d}`, "YYYY-MM-DD", true);

//       if (
//         parsedDate.isValid() &&
//         !parsedDate.isBefore(MIN_DATE) &&
//         !parsedDate.isAfter(MAX_DATE)
//       ) {
//         setInputValue(fixedDateStr);
//         onChange({ target: { name, value: parsedDate.format("YYYY-MM-DD") } });
//         return;
//       }
//     } else if (val.length === 0) {
//       onChange({ target: { name, value: null } });
//     }
//   };

//   const onCalendarChange = (date) => {
//     if (!date) return;
//     if (date < MIN_DATE || date > MAX_DATE) return;

//     const formatted = dayjs(date).format("DD/MM/YYYY");
//     setInputValue(formatted);
//     onChange({ target: { name, value: dayjs(date).format("YYYY-MM-DD") } });
//     setCalendarOpen(false);
//     setFocused(false);
//   };

//   const showError =
//     error && errorMessage && errorMessage !== "0" && errorMessage.trim() !== "";

//   let borderClass = "";
//   if (showError) borderClass = styles.errorBorder;
//   else if (focused && inputValue) borderClass = styles.focusedOrange;
//   else if (!focused && inputValue) borderClass = styles.focusedGrey;

//   return (
//     <div
//       className={styles.wrapper}
//       ref={wrapperRef}
//       style={{ position: "relative", maxWidth: `${widthPercent}%` }}
//     >
//       {label && (
//         <label htmlFor={name} className={styles.label}>
//           {label}
//           {required && <span className={styles.requiredAsterisk}>*</span>}
//         </label>
//       )}

//       <div className={`${styles.datepickerContainer} ${borderClass}`}>
//         <input
//           type="text"
//           id={name}
//           name={name}
//           className={styles.datepickerInput}
//           placeholder={placeholder}
//           value={inputValue}
//           onChange={handleInputChange}
//           onClick={() => !disabled && setCalendarOpen(true)}
//           onFocus={() => setFocused(true)}
//           onBlur={() => setFocused(false)}
//           disabled={disabled}
//           maxLength={10}
//           autoComplete="off"
//         />

//         <CalendarOutlined
//           onClick={() => !disabled && setCalendarOpen((prev) => !prev)}
//           className={styles.icon}
//         />
//       </div>

//       {calendarOpen && !disabled && (
//         <div className={styles.calendarPopup}>
//           <Calendar
//             onChange={onCalendarChange}
//             value={value ? new Date(value) : null}
//             minDate={MIN_DATE}
//             maxDate={MAX_DATE}
//             locale={i18n.language}
//             defaultActiveStartDate={new Date(2010, 0, 1)}
//           />
//         </div>
//       )}

//       {showError ? (
//         <div className={styles.errorMessage}>{errorMessage}</div>
//       ) : infoMessage && !error ? (
//         <div className={styles.infoMessage}>{infoMessage}</div>
//       ) : null}
//     </div>
//   );
// };

// export default CustomDateInput;
