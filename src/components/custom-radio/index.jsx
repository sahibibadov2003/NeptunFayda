import { useTranslation } from "react-i18next";
import styles from "./style.module.scss";
import { FormControlLabel, Radio } from "@mui/material";
import { useLocation } from "react-router-dom";

const CustomRadio = ({
  required,
  name,
  label,
  value,
  onChange = () => { },
  error,
  errorMessage,
  onKeyDown
}) => {
  const { t } = useTranslation();
  const location = useLocation()
  return (
    <div className={styles.wrapper}>
      {label && (
        <label htmlFor={name}>
          {label}
          {required ? <span>*</span> : ""}
        </label>
      )}
      <div>
        <FormControlLabel
          control={
            <Radio
              checked={value === "MALE"}
              onChange={onChange}
              onKeyDown={onKeyDown}
              value="MALE"
              name={name}
              sx={{
                color: "#3A3A3A",
                "&.Mui-checked": {
                  color: "orange",
                },
              }}
              inputProps={{ "aria-label": "FEMALE" }}
            />
          }
          label={location.pathname == '/admn/userprofile' ? "Kişi" : t("male")}
          sx={{
            color: "#667085",
            fontSize: "16px",
            "& .MuiFormControlLabel-label": {
              color: "#667085",
              fontSize: "16px",
            },
          }}
        />
        <FormControlLabel
          control={
            <Radio
              checked={value === "FEMALE"}
              onChange={onChange}
              onKeyDown={onKeyDown}
              value="FEMALE"
              name={name}
              sx={{
                color: "#3A3A3A",
                "&.Mui-checked": {
                  color: "orange",
                },
              }}
              inputProps={{ "aria-label": "FEMALE" }}
            />
          }
          label={location.pathname == '/admn/userprofile' ? "Qadın" : t("female")}

          sx={{
            color: "#667085",
            fontSize: "16px",
            "& .MuiFormControlLabel-label": {
              color: "#667085",
              fontSize: "16px",
            },
          }}
        />
      </div>

      {error ? (
        <i className={styles.error_message}>{errorMessage}</i>
      ) : (
        ""
      )}
    </div >
  );
};

export default CustomRadio;
