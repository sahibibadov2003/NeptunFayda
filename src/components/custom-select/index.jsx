
  // import * as React from "react";
  // import { useTranslation } from "react-i18next";
  // import styles from "./style.module.scss";
  // import { FormControl, MenuItem, Select } from "@mui/material";
  // import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
  // import { useLocation } from "react-router-dom";

  // export default function UnstyledSelectControlled({
  //   required,
  //   name,
  //   label,
  //   value,
  //   onChange = () => {},
  //   errorMessage = "",
  //   infoMessage = "",
  //   error = false,
  //   disabled,
  //   children,
  //   popupHeight,
  //   width,
  //   errorBorder,
  //   cardType,
  //   activeSelect,
  //   onKeyDown
  // }) {
  //   const [open, setOpen] = React.useState(false);
  //   const handleClose = () => setOpen(false);
  //   const handleOpen = () => setOpen(true);
  //   const { t, i18n } = useTranslation();
  //   const location = useLocation();

  //   React.useEffect(() => {
  //   }, [t]);

  //   const getGroupCodeOptions = () => {
  //     if (cardType === "CLASSIC") {
  //       return ["0PUAN", "2PUAN", "YENIPUAN2"];
  //     } else {
  //       return ["0PUAN", "1PUAN", "YENIPUAN1"];
  //     }
  //   };

  //   const groupCodeOptions = getGroupCodeOptions();

  //   const getSortedCities = () => {
  //     const cities = t("cities", { returnObjects: true });
  //     const cityKeys = Object.keys(cities);
      
  //     // console.log("Before sorting:", cityKeys);
      
  //     const sorted = cityKeys.sort((a, b) => {
  //       const aLower = a.replace(/İ/g, "i").toLowerCase();
  //       const bLower = b.replace(/İ/g, "i").toLowerCase();
  //       return aLower.localeCompare(bLower, "az");
  //     });
      
  //     // console.log("After sorting:", sorted);
  //     return sorted;
  //   };

  //   return (
  //     <div className={styles.wrapper} style={{ width }}>
  //       <label htmlFor={name}>
  //         {label}
  //         {required ? <span>*</span> : ""}
  //       </label>
  //       <FormControl
  //         sx={{
  //           "& .MuiInputBase-root": {
  //             height: "44px",
  //             borderRadius: "8px",
  //             border: `1px solid ${
  //               errorBorder ? "#eb5757" : open ? "#ff830080" : activeSelect ? "#ff830080" : "#d0d5dd"
  //             }`,
  //             color: "#667085",
  //           },
  //           "& .MuiOutlinedInput-notchedOutline": {
  //             border: "none",
  //           },
  //         }}
  //       >
  //         <Select
  //           labelId="demo-controlled-open-select-label"
  //           id="demo-controlled-open-select"
  //           open={open}
  //           onClose={handleClose}
  //           onOpen={handleOpen}
  //           disabled={disabled}
  //           displayEmpty
  //           value={value}
  //           onChange={onChange}
  //           onKeyDown={onKeyDown}
  //           name={name}
  //           MenuProps={{
  //             disableAutoFocusItem: true,
  //             PaperProps: {
  //               style: {
  //                 height: popupHeight ?? 150,
  //                 marginTop: 2,
  //                 borderRadius: "8px",
  //                 padding: "0 4px",
  //                 display: "flex",
  //                 alignItems: "center",
  //               },
  //             },
  //             MenuListProps: {
  //               sx: {
  //                 height: "96%",
  //                 width: "100%",
  //                 padding: "0",
  //                 overflowY: "auto",
  //                 "&::-webkit-scrollbar": {
  //                   width: "8px",
  //                 },
  //                 "&::-webkit-scrollbar-thumb": {
  //                   backgroundColor: "#EAECF0",
  //                   borderRadius: "4px",
  //                 },
  //                 "&::-webkit-scrollbar-thumb:hover": {
  //                   backgroundColor: "#EAECF0",
  //                 },
  //               },
  //             },
  //           }}
  //           sx={{
  //             width: "100%",
  //             "& .MuiSelect-icon": {
  //               transition: "transform 0.3s ease-in-out",
  //               transform: open ? "rotate(180deg)" : "rotate(0deg)",
  //               color: "#6B7280",
  //             },
  //           }}
  //           IconComponent={KeyboardArrowDownIcon}
  //         >
  //           {name === "groupCode" &&
  //             groupCodeOptions.map((option) => (
  //               <MenuItem
  //                 sx={{
  //                   height: "44px",
  //                   backgroundColor: "transparent",
  //                   color: "#101828",
  //                   borderRadius: "6px",
  //                   "&:hover": {
  //                     backgroundColor: "#F9FAFB",
  //                   },
  //                   "&.Mui-selected": {
  //                     backgroundColor: "#F9FAFB",
  //                   },
  //                   "&.Mui-selected:hover": {
  //                     backgroundColor: "#F9FAFB",
  //                   },
  //                 }}
  //                 key={option}
  //                 value={option}
  //                 disabled={option === "YENIPUAN1" || option === "YENIPUAN2"}
  //               >
  //                 {option}
  //               </MenuItem>
  //             ))}

  //           {(name === "city" || label?.toLowerCase()?.includes("şəhər")) &&
  //             name !== "groupCode" && (
  //               <MenuItem
  //                 key="default-city"
  //                 value=""
  //                 disabled
  //                 sx={{
  //                   height: "44px",
  //                   backgroundColor: "transparent",
  //                   color: "#98A2B3",
  //                 }}
  //               >
  //                 {location.pathname === '/admn/userprofile' ? t(`cities.ŞƏHƏR`, { lng: 'az' }) : t(`cities.ŞƏHƏR`)}
                 
  //               </MenuItem>
              
                
  //             )}
  //           {!children &&
  //             (name === "city" || label?.toLowerCase()?.includes("şəhər")) &&
  //             name !== "groupCode" &&
  //             getSortedCities().map((cityKey) => {
  //               // console.log("Rendering city:", cityKey); 
                
  //               return (
  //                 <MenuItem
  //                   sx={{
  //                     height: "44px",
  //                     backgroundColor: "transparent",
  //                     color: "#101828",
  //                     borderRadius: "6px",
  //                     display: cityKey === "ŞƏHƏR" && "none",
  //                     "&:hover": {
  //                       backgroundColor: "#F9FAFB",
  //                     },
  //                     "&.Mui-selected": {
  //                       backgroundColor: "#F9FAFB",
  //                     },
  //                     "&.Mui-selected:hover": {
  //                       backgroundColor: "#F9FAFB",
  //                     },
  //                   }}
  //                   key={cityKey}
  //                   value={cityKey}
  //                 >
  //                   {location.pathname === '/admn/userprofile' ? t(`cities.${cityKey}`, { lng: 'az' }) : t(`cities.${cityKey}`)}
  //                 </MenuItem>
  //               );
  //             })}

  //           {children}
  //         </Select>
  //       </FormControl>
  //       {error ? (
  //         <i className={styles.error_message}>{errorMessage}</i>
  //       ) : (
  //         <i className={styles.info}>{infoMessage}</i>
  //       )}
  //     </div>
  //   );
  // }


















  import * as React from "react";
import { useTranslation } from "react-i18next";
import styles from "./style.module.scss";
import { FormControl, MenuItem, Select } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useLocation } from "react-router-dom";

export default function UnstyledSelectControlled({
  required,
  name,
  label,
  value,
  onChange = () => {},
  errorMessage = "",
  infoMessage = "",
  error = false,
  disabled,
  children,
  popupHeight,
  width,
  errorBorder,
  cardType,
  activeSelect,
  onKeyDown,
}) {
  const [open, setOpen] = React.useState(false);
  const [localError, setLocalError] = React.useState(error);
  const handleClose = () => setOpen(false);
  const handleOpen = () => setOpen(true);
  const { t } = useTranslation();
  const location = useLocation();

  // Error prop dəyişəndə localError-u yenilə
  React.useEffect(() => {
    setLocalError(error);
  }, [error]);

  // OnChange zamanı localError-u təmizlə (error border getsin)
  const handleChange = (event) => {
    if (localError) setLocalError(false);
    onChange(event);
  };

  const getGroupCodeOptions = () => {
    if (cardType === "CLASSIC") {
      return ["0PUAN", "2PUAN", "YENIPUAN2"];
    } else {
      return ["0PUAN", "1PUAN", "YENIPUAN1"];
    }
  };

  const groupCodeOptions = getGroupCodeOptions();

  const getSortedCities = () => {
    const cities = t("cities", { returnObjects: true });
    const cityKeys = Object.keys(cities);

    const sorted = cityKeys.sort((a, b) => {
      const aLower = a.replace(/İ/g, "i").toLowerCase();
      const bLower = b.replace(/İ/g, "i").toLowerCase();
      return aLower.localeCompare(bLower, "az");
    });

    return sorted;
  };

  // Border rəngini təyin et
  const borderColor = localError
    ? "#eb5757" // error qırmızı üstünlükdə
    : open // dropdown açıqdırsa narıncı (seçərkən narıncı border)
    ? "#ff8300"
    : name === "city" && value
    ? "#d0d5dd" // şəhər seçilibsə narıncı
    : errorBorder
    ? "#eb5757"
    : activeSelect
    ? "#ff830080"
    : "#d0d5dd"; // normal boz

  return (
    <div className={styles.wrapper} style={{ width }}>
      <label htmlFor={name}>
        {label}
        {required ? <span>*</span> : ""}
      </label>
      <FormControl
        sx={{
          "& .MuiInputBase-root": {
            height: "44px",
            borderRadius: "8px",
            border: `1px solid ${borderColor}`,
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
          disabled={disabled}
          displayEmpty
          value={value}
          onChange={handleChange}
          onKeyDown={onKeyDown}
          name={name}
          MenuProps={{
            disableAutoFocusItem: true,
            PaperProps: {
              style: {
                height: popupHeight ?? 150,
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
          sx={{
            width: "100%",
            "& .MuiSelect-icon": {
              transition: "transform 0.3s ease-in-out",
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
              color: "#6B7280",
            },
          }}
          IconComponent={KeyboardArrowDownIcon}
        >
          {name === "groupCode" &&
            groupCodeOptions.map((option) => (
              <MenuItem
                sx={{
                  height: "44px",
                  backgroundColor: "transparent",
                  color: "#101828",
                  borderRadius: "6px",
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
                key={option}
                value={option}
                disabled={option === "YENIPUAN1" || option === "YENIPUAN2"}
              >
                {option}
              </MenuItem>
            ))}

          {(name === "city" || label?.toLowerCase()?.includes("şəhər")) &&
            name !== "groupCode" && (
              <MenuItem
                key="default-city"
                value=""
                disabled
                sx={{
                  height: "44px",
                  backgroundColor: "transparent",
                  color: "#98A2B3",
                }}
              >
                {location.pathname === "/admn/userprofile"
                  ? t(`cities.ŞƏHƏR`, { lng: "az" })
                  : t(`cities.ŞƏHƏR`)}
              </MenuItem>
            )}
          {!children &&
            (name === "city" || label?.toLowerCase()?.includes("şəhər")) &&
            name !== "groupCode" &&
            getSortedCities().map((cityKey) => (
              <MenuItem
                sx={{
                  height: "44px",
                  backgroundColor: "transparent",
                  color: "#101828",
                  borderRadius: "6px",
                  display: cityKey === "ŞƏHƏR" && "none",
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
                key={cityKey}
                value={cityKey}
              >
                {location.pathname === "/admn/userprofile"
                  ? t(`cities.${cityKey}`, { lng: "az" })
                  : t(`cities.${cityKey}`)}
              </MenuItem>
            ))}

          {children}
        </Select>
      </FormControl>
      {localError ? (
        <i className={styles.error_message}>{errorMessage}</i>
      ) : (
        <i className={styles.info}>{infoMessage}</i>
      )}
    </div>
  );
}




