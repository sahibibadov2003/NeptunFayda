
// import styles from "./style.module.scss";

// const CustomFormInput = ({
//   required,
//   name,
//   label,
//   value,
//   inputProps = {},
//   onChange = () => {},
//   errorMessage = "",
//   infoMessage = "",
//   error = false,
//   disabled,
//   type = "text",
//   placeholder = "",
//   width,
//   height,
//   onKeyDown
// }) => {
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
//           {label}
//           {required ? <span>*</span> : ""}
//         </label>
//       )}
//       <input
//         className={styles[inputClass]}
//         type={type}
//         id={name}
//         name={name}
//         value={value}
//         onChange={onChange}
//         disabled={disabled}
//         onKeyDown={onKeyDown}
//         placeholder={placeholder}
//          {...inputProps} 
//       />
//       {error ? (
//         <i className={styles.error_message}>{errorMessage}</i>
//       ) : (
//         <i className={styles.info}>{infoMessage}</i>
//       )}
//     </div>
//   );
// };

// export default CustomFormInput;


// baglamisam logo id de 



import React, { forwardRef } from "react";
import styles from "./style.module.scss";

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
  let inputClass = "";

  if (error) {
    inputClass = "error";
  } else if (value) {
    inputClass = "active";
  }

  return (
    <div className={styles.wrapper} style={{ width, height }}>
      {label && (
        <label htmlFor={name}>
          {label}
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
        placeholder={placeholder}
        {...inputProps}
      />
      {error ? (
        <i className={styles.error_message}>{errorMessage}</i>
      ) : (
        <i className={styles.info}>{infoMessage}</i>
      )}
    </div>
  );
});

export default CustomFormInput;
