// import { IoSearchOutline } from "react-icons/io5";
// import styles from "./style.module.scss";
// import { useDispatch, useSelector } from "react-redux";
// import { setSearchInput, setSearchError } from "../../redux/reducers/homeSlice";
// import { GetCustomerDetailsWithoutOtpVerification } from "../../redux/actions/homeAction";
// import { useTranslation } from "react-i18next";

// const SearchForm = () => {
//   const { t } = useTranslation();
//   const dispatch = useDispatch();
//   const { searchInput, loading, addWalletPopup, searchError } = useSelector(
//     (store) => store.home
//   );
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (loading || addWalletPopup) {
//       return;
//     }
//     if (searchInput.trim().length === 0) {
//       return dispatch(
//         setSearchError({
//           backendError: false,
//           message: t("card_digits_not_matching"),
//         })
//       );
//     }
//     dispatch(GetCustomerDetailsWithoutOtpVerification([searchInput]));
//   };
//   return (
//     <form className={styles.form} onSubmit={handleSubmit}>
//       <div>
//         <button type="submit">
//           <IoSearchOutline />
//         </button>

//         <input className={styles.input}
//           type="tel"
//           value={searchInput}
//           disabled={loading || addWalletPopup}
//           onChange={(e) => {
//             dispatch(setSearchInput(e.target.value));
//             if (searchError.message) {
//               dispatch(setSearchError({}));
//             }
//           }}
//           placeholder={t("search_card_number")}
//           style={{
//             border:
//               searchError.message
//                 ? "1px solid red"
//                 : searchInput.trim().length
//                   ? "1px solid orange"
//                   : undefined,

//           }}
//         />


//         <span></span>
//       </div>
//       {searchError.backendError && (
//         <div className={styles.error_div}>
//           <p>{searchError.message}</p>
//           <img
//             src="/search-cancel-right.svg"
//             alt=""
//             onClick={() => dispatch(setSearchError({}))}
//           />
//         </div>
//       )}
//       {!searchError.backendError && searchError.message && (
//         <i className={styles.error_message}>{searchError.message}</i>
//       )}

//       <div className={styles.outline_div}></div>
//     </form>
//   );
// };

// export default SearchForm;
import { IoSearchOutline } from "react-icons/io5";
import styles from "./style.module.scss";
import { useDispatch, useSelector } from "react-redux";
import { setSearchInput, setSearchError } from "../../redux/reducers/homeSlice";
import { GetCustomerDetailsWithoutOtpVerification } from "../../redux/actions/homeAction";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";

const SearchForm = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const {
    searchInput,
    loading,
    addWalletPopup,
    searchError,
    customerDetails,
    otpVerified // Make sure this is properly set in your Redux store
  } = useSelector((store) => store.home);

  // State management
  const [isCardFind, setIsCardFind] = useState(true);
  const [isSearched, setIsSearched] = useState(false);
  const [borderState, setBorderState] = useState("default"); // "default", "typing", "error", "success"

  // Effect to handle OTP verification success
  useEffect(() => {
    if (otpVerified) {
      setBorderState("success");
      setIsSearched(true);
      setIsCardFind(true);
    }
  }, [otpVerified]);

  // Effect to handle search results
  useEffect(() => {
    if (isSearched) {
      setBorderState(isCardFind ? "success" : "error");
    }
  }, [isSearched, isCardFind]);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading || addWalletPopup) return;

    if (searchInput.trim().length === 0) {
      dispatch(setSearchError({
        backendError: false,
        message: t("card_digits_not_matching"),
      }));
      setBorderState("error");
      return;
    }

    setIsSearched(true);
    dispatch(GetCustomerDetailsWithoutOtpVerification([searchInput]))
      .then((action) => {
        setIsCardFind(action.payload?.success ?? false);
      });
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const onlyNumbers = e.target.value.replace(/\D/g, "");
    dispatch(setSearchInput(onlyNumbers));

    // Reset states when typing
    if (searchError.message) {
      dispatch(setSearchError({}));
    }
    if (!isCardFind) setIsCardFind(true);
    if (isSearched) setIsSearched(false);

    // Update border state based on input
    setBorderState(onlyNumbers.length > 0 ? "typing" : "default");
  };

  // Determine border style
  const getBorderStyle = () => {
    switch (borderState) {
      case "error":
        return "1px solid red";
      case "success":
        return "1px solid #d0d5dd";
      case "typing":
        return "1px solid orange";
      default:
        return "1px solid #d0d5dd";
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div style={{
        border: getBorderStyle(),
        borderRadius: "8px",
        display: "flex",
        alignItems: "center",
        padding: "0 10px",
        height: "48px",
        transition: "border-color 0.3s ease",
        marginBottom: borderState === "error" ? "0" : "24px"
      }}>
        <button
          type="submit"
          disabled={loading || addWalletPopup}
          style={{
            cursor: loading || addWalletPopup ? "not-allowed" : "pointer",
            background: "none",
            border: "none",
            outline: "none",
            padding: "8px 0",
            marginRight: "8px",
            display: "flex",
            alignItems: "center"
          }}
        >
          <IoSearchOutline size={18} />
        </button>

        <input
          type="tel"
          value={searchInput}
          onChange={handleInputChange}
          placeholder={t("search_card_number")}
          disabled={loading || addWalletPopup}
          style={{
            border: "none",
            outline: "none",
            width: "100%",
            padding: "8px 0",
            background: "transparent",
            fontSize: "16px"
          }}
        />
      </div>

      {/* Error messages */}
      {borderState === "error" && (
        <>
          {searchError.message && !searchError.backendError && (
            <small style={{
              color: "red",
              fontSize: "12px",
              marginTop: "4px",
              display: "block",
              fontStyle: "italic"
            }}>
              {searchError.message}
            </small>
          )}

          {/* {!isCardFind && isSearched && searchInput && (
            <div className={styles.errormes}>
              <span>{t("card_not_found")}</span>
              <span
                style={{ fontSize: "18px", cursor: "pointer" }}
                onClick={() => {
                  setIsCardFind(true);
                  dispatch(setSearchInput(""));
                  setIsSearched(false);
                  setBorderState("default");
                }}
              >
                ✕
              </span>
            </div>
          )} */}
          {searchError.backendError && (
            <div className={styles.error_div}>
              <p>{searchError.message}</p>
              <img
                src="/search-cancel-right.svg"
                alt=""
                onClick={() => dispatch(setSearchError({}))}
              />
            </div>
          )}

        </>
      )}

      {(borderState === "success" || otpVerified) && customerDetails?.ozCode4 && (
        <div
          className={`${customerDetails.ozCode5.slice(0, 4) === "2023"
            ? styles.ozCode52023
            : customerDetails.ozCode5.slice(0, 4) === "2003"
              ? styles.ozCode52003
              : ""
            }`}
        >
          <img src="/usertrasfericon.svg" alt="icon" />
          {customerDetails.ozCode5}
        </div>
      )}
    </form>
  );
};

export default SearchForm;


