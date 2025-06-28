
import styles from "./style.module.scss";

const CustomFormInput = ({
  required,
  name,
  label,
  value,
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
}) => {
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
        className={styles[inputClass]}
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
      />
      {error ? (
        <i className={styles.error_message}>{errorMessage}</i>
      ) : (
        <i className={styles.info}>{infoMessage}</i>
      )}
    </div>
  );
};

export default CustomFormInput;

