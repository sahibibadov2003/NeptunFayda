

  // import React, { forwardRef } from "react";
  // import styles from "./style.module.scss";
  // import { useTranslation } from "react-i18next"; // Əlavə etdik

  // const CustomFormInput = forwardRef(({
  //   required,
  //   name,
  //   label,
  //   value,
  //   inputProps = {},
  //   onChange = () => {},
  //   errorMessage = "", // Bu artıq translation key olacaq
  //   infoMessage = "", 
  //   error = false,
  //   disabled,
  //   type = "text",
  //   placeholder = "",
  //   width,
  //   height,
  //   onKeyDown
  // }, ref) => {
  //   const { t } = useTranslation(); // Tərcümə funksiyasını əldə etdik
    
  //   let inputClass = "";

  //   if (error) {
  //     inputClass = "error";
  //   } else if (value) {
  //     inputClass = "active";
  //   }

  //   return (
  //     <div className={styles.wrapper} style={{ width, height }}>
  //       {label && (
  //         <label htmlFor={name}>
  //           {t(label)} {/* Label-i də tərcümə etmək üçün */}
  //           {required ? <span>*</span> : ""}
  //         </label>
  //       )}
  //       <input
  //         ref={ref}
  //         className={styles[inputClass]}
  //         type={type}
  //         id={name}
  //         name={name}
  //         value={value}
  //         onChange={onChange}
  //         disabled={disabled}
  //         onKeyDown={onKeyDown}
  //         placeholder={t(placeholder)}
  //         {...inputProps}
  //       />
  //       {error ? (
  //         <i className={styles.error_message}>{t(errorMessage)}</i> 
  //       ) : (
  //         <i className={styles.info}>{t(infoMessage)}</i> 
  //       )}
  //     </div>
  //   );
  // });

  // export default CustomFormInput;

  import React, { forwardRef, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import styles from "./style.module.scss";
import { useTranslation } from "react-i18next";

const CustomFormInput = forwardRef(({
  required,
  name,
  label,
  value,
  inputProps = {},
  onChange = () => {},
  errorMessage = "",
  infoMessage = "",
  error = false,
  disabled,
  type = "text",
  placeholder = "",
  width,
  height,
  onKeyDown
}, ref) => {
  const { t } = useTranslation();
  const location = useLocation();

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 441);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 441);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isUserProfilePage = location.pathname === "/admn/userprofile";

  let inputClass = "";
  if (error) {
    inputClass = "error";
  } else if (value) {
    inputClass = "active";
  }

  // 🔹 Yalnız userprofile səhifəsində və 441px və aşağıda 370px olsun
  const dynamicWidth =
    isUserProfilePage && isMobile ? "370px" : width || "100%";

  return (
    <div
      className={styles.wrapper}
      style={{ width: dynamicWidth, height }}
    >
      {label && (
        <label htmlFor={name}>
          {t(label)}
          {required ? <span>*</span> : ""}
        </label>
      )}
      <input
        ref={ref}
        className={styles[inputClass]}
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        onKeyDown={onKeyDown}
        placeholder={t(placeholder)}
        {...inputProps}
      />
      {error ? (
        <i className={styles.error_message}>{t(errorMessage)}</i>
      ) : (
        <i className={styles.info}>{t(infoMessage)}</i>
      )}
    </div>
  );
});

export default CustomFormInput;
