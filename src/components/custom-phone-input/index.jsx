import { useRef, useState } from "react";
import styles from "./style.module.scss";
import { FormControl, MenuItem, Select } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const CustomPhoneInput = ({
  required,
  indexName,
  indexValue,
  indexChange,
  name,
  label,
  value,
  onChange,
  errorMessage = "",
  infoMessage = "",
  placeholder = "",
  error = false,
  onKeyDown
}) => {
  const inputRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [isEdited, setIsEdited] = useState(false);

  const handleChange = (e) => {
    const rawValue = e.target.value.replace(/\D/g, "").slice(0, 7);
    if (rawValue === "0000000") return;
    onChange({ target: { name: e.target.name, value: rawValue } });

  };

  const handleClose = () => setOpen(false);
  const handleOpen = () => setOpen(true);

  const inputBorderColor = error
    ? "#eb5757"
    : isEdited
      ? "#ff830080"
      : "#d0d5dd";

  return (
    <div className={styles.wrapper}>
      {label && (
        <label htmlFor={name}>
          {label}
          {required ? <span>*</span> : ""}
        </label>
      )}
      <div>
        <div>
          <span>+994</span>
        </div>
        <div>
          <FormControl
            sx={{
              width: "100%",
              "& .MuiInputBase-root": {
                height: "44px",
                borderRadius: "8px",
                border: `1px solid ${open ? "#ff830080" : "#d0d5dd"}`,
                color: "#667085",
              },
              "& .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
            }}
          >
            <Select
              labelId="demo-controlled-open-select-label"
              id="demo-controlled-open-select"
              open={open}
              onClose={handleClose}
              onOpen={handleOpen}
              value={indexValue}
              onChange={indexChange}
              name={indexName}
              sx={{
                width: "100%",
                "& .MuiSelect-icon": {
                  right: "12px",
                  transition: "transform 0.3s ease-in-out",
                  transform: open ? "rotate(180deg)" : "rotate(0deg)",
                  color: "#6B7280",
                },
              }}
              IconComponent={KeyboardArrowDownIcon}
              MenuProps={{
                disableAutoFocusItem: true,
                PaperProps: {
                  style: {
                    height: 278,
                    marginTop: 2,
                    borderRadius: "8px",
                    padding: "0 4px",
                    display: "flex",
                    alignItems: "center",
                  },
                },
                MenuListProps: {
                  sx: {
                    height: "96%",
                    width: "100%",
                    padding: "0",
                    overflowY: "auto",
                    "&::-webkit-scrollbar": {
                      width: "8px",
                    },
                    "&::-webkit-scrollbar-thumb": {
                      backgroundColor: "#EAECF0",
                      borderRadius: "4px",
                    },
                    "&::-webkit-scrollbar-thumb:hover": {
                      backgroundColor: "#EAECF0",
                    },
                  },
                },
              }}
            >
              {["50", "51", "55", "70", "77", "99", "10", "60"].map((item) => (
                <MenuItem
                  sx={{
                    height: "44px",
                    backgroundColor: "transparent",
                    color: "#101828",
                    borderRadius: "6px",
                    paddingLeft: "8px",
                    "&:hover": {
                      backgroundColor: "#F9FAFB",
                    },
                    "&.Mui-selected": {
                      backgroundColor: "#F9FAFB",
                    },
                    "&.Mui-selected:hover": {
                      backgroundColor: "#F9FAFB",
                    },
                  }}
                  value={item}
                  key={item}
                >
                  {item}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </div>
        <div>
          <input
            type="tel"
            ref={inputRef}
            maxLength={7}
            id={name}
            name={name}
            value={value === "0000000" ? "" : value}
            placeholder={placeholder}
            onChange={handleChange}
            onKeyDown={onKeyDown}
            onFocus={() => setIsEdited(true)}    
            onBlur={() => setIsEdited(false)}
            style={{
              border: `1px solid ${inputBorderColor}`,
            }}
          />
        </div>
      </div>
      {error ? (
        <i className={styles.error_message}>{errorMessage}</i>
      ) : (
        <i className={styles.info}>{infoMessage}</i>
      )}
    </div>
  );
};

export default CustomPhoneInput;
