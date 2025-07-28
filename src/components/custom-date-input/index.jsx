

//  ilk halli erro silinirm basqa olmayan karti axtaranda

// import { useEffect, useState } from "react";
// import { DatePicker, ConfigProvider } from "antd";
// import styles from "./style.module.scss";
// import dayjs from "dayjs";
// import { isMobile, isTablet, isIOS, isAndroid } from "react-device-detect";
// import { useTranslation } from "react-i18next";
// import { useLocation } from "react-router-dom";

// const MIN_DATE = "1946-01-01";
// const MAX_DATE = "2010-12-31";
// const DEFAULT_START_DATE = "2010-01-01";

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
// }) => {
//   const { i18n } = useTranslation();
//   const location = useLocation();

//   // Başlanğıc placeholder-u pathə görə təyin et
//   const getInitialPlaceholder = () => {
//     if (location.pathname === "/admin/userprofile") return "gg/aa/iiii";
//     if (i18n.language === "az") return "gg/aa/iiii";
//     if (i18n.language === "ru") return "дд/мм/гггг";
//     if (i18n.language === "en") return "dd/mm/yyyy";
//     return "";
//   };

//   const [placeholder, setPlaceholder] = useState(getInitialPlaceholder);

//   const [isEdited, setIsEdited] = useState(false);
//   const [showError, setShowError] = useState(error);
//   const [showInfo, setShowInfo] = useState(!error);

//   const isDesktop =
//     !isMobile && !isTablet && !(isIOS && isTablet) && !(isAndroid && isTablet);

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


//   const handleChange = (date) => {
//     setIsEdited(true);
//     setShowError(false);
//     setShowInfo(false);

//     onChange({
//       target: {
//         name,
//         value: date ? dayjs(date).format("YYYY-MM-DD") : null,
//       },
//     });
//   };

//   const pickerClass = error
//     ? styles.error
//     : isEdited
//       ? styles.edited
//       : styles.default;

//   useEffect(() => {
//     if (error) {
//       setShowError(true);
//       setShowInfo(false);
//     }
//   }, [error]);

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
//           onChange={handleChange}
//           disabled={disabled}
//           placeholder={placeholder}
//           format="DD/MM/YYYY"
//           defaultPickerValue={
//             value
//               ? dayjs(value, "YYYY-MM-DD")
//               : dayjs(DEFAULT_START_DATE, "YYYY-MM-DD")
//           }
//           cassName={`${styles.datepicker} ${pickerClass}`}
//           inputReadOnly={!isDesktop}
//           getPopupContainer={(trigger) => trigger.parentNode}
//           popupStyle={{ position: "absolute" }}
//           popupClassName={styles.datePickerPopup}
//           disabledDate={(current) => {
//             if (!current) return false;
//             const minDate = dayjs(MIN_DATE);
//             const maxDate = dayjs(MAX_DATE);
//             return current.isBefore(minDate) || current.isAfter(maxDate);
//           }}
//         />
//       </ConfigProvider>

//       {showError && <i className={styles.error_message2}>{errorMessage}</i>}
//       {showInfo && <i className={styles.info}>{infoMessage}</i>}
//     </div>
//   );
// };

// export default CustomDateInput;





















// import { useEffect, useState } from "react";
// import { DatePicker, ConfigProvider } from "antd";
// import styles from "./style.module.scss";
// import dayjs from "dayjs";
// import { isMobile, isTablet, isIOS, isAndroid } from "react-device-detect";
// import { useTranslation } from "react-i18next";
// import { useLocation } from "react-router-dom";

// const MIN_DATE = "1946-01-01";
// const MAX_DATE = "2010-12-31";
// const DEFAULT_START_DATE = "2010-01-01";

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
//   const [isEdited, setIsEdited] = useState(false);
//   const [showError, setShowError] = useState(error);
//   const [showInfo, setShowInfo] = useState(!error);

//   const isDesktop =
//     !isMobile && !isTablet && !(isIOS && isTablet) && !(isAndroid && isTablet);

//   const getPlaceholder = () => {
//     if (location.pathname.toLowerCase().includes("userprofile")) {
//       return "gg/aa/iiii";
//     }
//     switch (i18n.language) {
//       case "az":
//         return "gg/aa/iiii";
//       case "ru":
//         return "дд/мм/гггг";
//       case "en":
//       default:
//         return "dd/mm/yyyy";
//     }
//   };

//   const [placeholder, setPlaceholder] = useState(() => getPlaceholder());

//   useEffect(() => {
//     const newPlaceholder = getPlaceholder();
//     if (newPlaceholder !== placeholder) {
//       setPlaceholder(newPlaceholder);
//     }
//   }, [i18n.language, location.pathname]);

//   const handleChange = (date) => {
//     setIsEdited(true);
//     setShowError(false);
//     setShowInfo(false);
//     onChange({
//       target: {
//         name,
//         value: date ? dayjs(date).format("YYYY-MM-DD") : null,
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
//           onChange={handleChange}
//           disabled={disabled}
//           placeholder={placeholder}
//           format="DD/MM/YYYY"
//           defaultPickerValue={
//             value
//               ? dayjs(value, "YYYY-MM-DD")
//               : dayjs(DEFAULT_START_DATE, "YYYY-MM-DD")
//           }
//           className={`${styles.datepicker} ${pickerClass}`}
//           inputReadOnly={!isDesktop}
//           getPopupContainer={(trigger) => trigger.parentNode}
//           popupStyle={{ position: "absolute" }}
//           popupClassName={styles.datePickerPopup}
//           disabledDate={(current) => {
//             if (!current) return false;
//             const minDate = dayjs(MIN_DATE);
//             const maxDate = dayjs(MAX_DATE);
//             return current.isBefore(minDate) || current.isAfter(maxDate);
//           }}
//         />
//       </ConfigProvider>

//       {showError && <i className={styles.error_message2}>{errorMessage}</i>}
//       {showInfo && <i className={styles.info}>{infoMessage}</i>}
//     </div>
//   );
// };

// export default CustomDateInput;



// error silinir assgindakinda 3 cu de yani amma border qalir 



// import { useEffect, useState } from "react";
// import { DatePicker, ConfigProvider } from "antd";
// import styles from "./style.module.scss";
// import dayjs from "dayjs";
// import { isMobile, isTablet } from "react-device-detect";
// import { useTranslation } from "react-i18next";
// import { useLocation } from "react-router-dom";

// const MIN_DATE = "1946-01-01";
// const MAX_DATE = "2010-12-31";
// const DEFAULT_START_DATE = "2010-01-01";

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

//   const [placeholder, setPlaceholder] = useState(
//     location.pathname === "/admin/userprofile" 
//       ? "gg/aa/iiii" 
//       : i18n.language === "az" 
//         ? "gg/aa/iiii" 
//         : i18n.language === "ru" 
//           ? "дд/мм/гггг" 
//           : "dd/mm/yyyy"
//   );

//   const [isEdited, setIsEdited] = useState(false);
//   const isDesktop = !isMobile && !isTablet;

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

//   const handleChange = (date) => {
//     setIsEdited(true);
//     onChange({
//       target: {
//         name,
//         value: date ? dayjs(date).format("YYYY-MM-DD") : null,
//       },
//     });
//   };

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
//           onChange={handleChange}
//           disabled={disabled}
//           placeholder={placeholder}
//           format="DD/MM/YYYY"
//           defaultPickerValue={
//             value
//               ? dayjs(value, "YYYY-MM-DD")
//               : dayjs(DEFAULT_START_DATE, "YYYY-MM-DD")
//           }
//           className={`${styles.datepicker} ${pickerClass}`}
//           inputReadOnly={!isDesktop}
//           getPopupContainer={(trigger) => trigger.parentNode}
//           popupStyle={{ position: "absolute" }}
//           popupClassName={styles.datePickerPopup}
//           disabledDate={(current) => {
//             if (!current) return false;
//             const minDate = dayjs(MIN_DATE);
//             const maxDate = dayjs(MAX_DATE);
//             return current.isBefore(minDate) || current.isAfter(maxDate);
//           }}
//         />
//       </ConfigProvider>

//       {error && errorMessage && (
//         <i className={styles.error_message2}>{errorMessage}</i>
//       )}
//       {!error && infoMessage && (
//         <i className={styles.info}>{infoMessage}</i>
//       )}
//     </div>
//   );
// };

// export default CustomDateInput;















// import { useEffect, useState } from "react";
// import { DatePicker, ConfigProvider } from "antd";
// import styles from "./style.module.scss";
// import dayjs from "dayjs";
// import { isMobile, isTablet } from "react-device-detect";
// import { useTranslation } from "react-i18next";
// import { useLocation } from "react-router-dom";

// const MIN_DATE = "1946-01-01";
// const MAX_DATE = "2010-12-31";
// const DEFAULT_START_DATE = "2010-01-01";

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

//   const [placeholder, setPlaceholder] = useState(
//     location.pathname === "/admin/userprofile" 
//       ? "gg/aa/iiii" 
//       : i18n.language === "az" 
//         ? "gg/aa/iiii" 
//         : i18n.language === "ru" 
//           ? "дд/мм/гггг" 
//           : "dd/mm/yyyy"
//   );

//   const isDesktop = !isMobile && !isTablet;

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

//   const handleChange = (date) => {
//     onChange({
//       target: {
//         name,
//         value: date ? dayjs(date).format("YYYY-MM-DD") : null,
//       },
//     });
//   };

//   return (
//     <div className={styles.wrapper}>
//       {label && (
//         <label htmlFor={name}>
//           {label}
//           {required && <span className={styles.requiredAsterisk}>*</span>}
//         </label>
//       )}

//       <ConfigProvider
//         theme={{
//           token: {
//             colorPrimary: "#ff8300",
//             colorError: "#eb5757",
//             colorBorder: "#d0d5dd",
//             borderRadius: 8,
//             fontSize: 16,
//           },
//           components: {
//             DatePicker: {
//               activeBorderColor: "#ff8300",
//               hoverBorderColor: "#ff8300",
//               paddingBlock: 10,
//               paddingInline: 12,
//               activeShadow: "none",
//             },
//           },
//         }}
//       >
//         <div className={`${styles.datepickerContainer} ${error ? styles.errorBorder : ''}`}>
//           <DatePicker
//             id={name}
//             name={name}
//             value={value ? dayjs(value, "YYYY-MM-DD") : null}
//             onChange={handleChange}
//             disabled={disabled}
//             placeholder={placeholder}
//             format="DD/MM/YYYY"
//             defaultPickerValue={
//               value
//                 ? dayjs(value, "YYYY-MM-DD")
//                 : dayjs(DEFAULT_START_DATE, "YYYY-MM-DD")
//             }
//             className={styles.datepickerInput}
//             inputReadOnly={!isDesktop}
//             getPopupContainer={(trigger) => trigger.parentNode}
//             popupStyle={{ position: "absolute" }}
//             popupClassName={styles.datePickerPopup}
//             disabledDate={(current) => {
//               if (!current) return false;
//               const minDate = dayjs(MIN_DATE);
//               const maxDate = dayjs(MAX_DATE);
//               return current.isBefore(minDate) || current.isAfter(maxDate);
//             }}
//           />
//         </div>
//       </ConfigProvider>

//       {error && errorMessage && (
//         <div className={styles.errorMessage}>{errorMessage}</div>
//       )}
//       {!error && infoMessage && (
//         <div className={styles.infoMessage}>{infoMessage}</div>
//       )}
//     </div>
//   );
// };

// export default CustomDateInput;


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