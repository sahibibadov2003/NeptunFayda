// import React, { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { IoSearchOutline } from "react-icons/io5";
// import styles from "./style.module.scss";

// import FormFooter from "../../../components/admin/form-footer";
// import FormHeader from "../../../components/admin/form-header";
// import SimpleBackdrop from "../../../components/loader";
// import CustomFormInput from "../../../components/custom-form-input";
// import CustomDateInput from "../../../components/custom-date-input";
// import CustomPhoneInput from "../../../components/custom-phone-input";
// import CustomSelect from "../../../components/custom-select";
// import CustomRadio from "../../../components/custom-radio";
// import AdminSuccessModal from "../../../components/admin/admin-success-modal";

// import {
//   resetFormInputsAdmin,
//   setFormInputsAdmin,
//   setIsEdit,
// } from "../../../redux/reducers/homeSlice";
// import {
//   GetCustomerDetailsForAdmin,
//   UpdateCustomerForAdmin,
// } from "../../../redux/actions/homeAction";

// const UserProfile = () => {
//   const dispatch = useDispatch();

//   const { formInputsAdmin, isEditTrue } = useSelector((store) => store.home);
//   const [searchCard, setSearchCard] = useState("");
//   const [touched, setTouched] = useState({});
//   const [isSubmit, setIsSubmit] = useState(false);
//   const [isUserEditVisible, setIsUserEditVisible] = useState(false);
//   const [localLoading, setLocalLoading] = useState(false);
//   const [isSearchFocused, setIsSearchFocused] = useState(false);
//   const [isCardFind, setIsCardFind] = useState(true);
//   const [isSearched, setIsSearched] = useState(false);

//   // Initialize error states
//   const [errorStates, setErrorStates] = useState(() => {
//     const savedErrors = localStorage.getItem('adminErrorStates');
//     return savedErrors ? JSON.parse(savedErrors) : {
//       showEmptyError: false,
//       nameError: false,
//       surnameError: false,
//       mobileErrors: {
//         mobile: false,
//         mobile2: false,
//         mobile3: false
//       },
//       finError: false,
//       genderError: false,
//       emailError: false,
//       cityError: false,
//       addressError: false,
//       birthdayError: false,
//       showErrors: false
//     };
//   });

//   const {
//     showEmptyError,
//     mobileErrors,
//     finError,
//     genderError,
//     emailError,
//     cityError,
//     addressError,
//     birthdayError,
//     showErrors,
//     nameError,
//     surnameError
//   } = errorStates;

//   const setErrorState = (key, value) => {
//     setErrorStates(prev => {
//       const newState = { ...prev, [key]: value };
//       localStorage.setItem('adminErrorStates', JSON.stringify(newState));
//       return newState;
//     });
//   };

//   const setMobileErrorState = (key, value) => {
//     setErrorStates(prev => {
//       const newState = {
//         ...prev,
//         mobileErrors: {
//           ...prev.mobileErrors,
//           [key]: value
//         }
//       };
//       localStorage.setItem('adminErrorStates', JSON.stringify(newState));
//       return newState;
//     });
//   };

//   const resetAllErrors = () => {
//     setTouched({});
//     setErrorStates({
//       showEmptyError: false,
//       nameError: false,
//       surnameError: false,
//       mobileErrors: {
//         mobile: false,
//         mobile2: false,
//         mobile3: false
//       },
//       finError: false,
//       genderError: false,
//       emailError: false,
//       cityError: false,
//       addressError: false,
//       birthdayError: false,
//       showErrors: false
//     });
//     localStorage.removeItem('adminErrorStates');
//   };

//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       const isDropdownOrInput =
//         e.target.closest('.MuiSelect-select') ||
//         e.target.closest('.MuiPopover-root') ||
//         e.target.closest('.react-tel-input') ||
//         e.target.closest('.custom-select-dropdown') ||
//         e.target.closest('.react-select__menu');

//       if (formInputsAdmin?.ozCode4 &&
//         !isDropdownOrInput &&
//         !e.target.closest(`.${styles.userProfileBox}`)) {
//         dispatch(resetFormInputsAdmin());
//         setIsUserEditVisible(false);
//         setSearchCard("");
//         resetAllErrors();
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, [formInputsAdmin?.ozCode4, dispatch]);

//   const validate = (field, value) => {
//     if (field === "gender") return !value ? 1 : 0;
//     if (field === "email" && value) {
//       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//       return !emailRegex.test(value) ? 2 : 0;
//     }
//     if (field === "mobile" && (!value || !value.trim())) {
//       return 2;
//     }
//     if (!value || (typeof value === "string" && !value.trim())) {
//       return 1;
//     }
//     return 0;
//   };

//   const validateMobile = (field, value) => {
//     if (!value) return false;
//     return value.length !== 7;
//   };

//   const handleChange = (e) => {
//     let { name, value } = e.target;

//     if (value && value.trim() !== "") {
//       if (name === "name") setErrorState('nameError', false);
//       if (name === "surname") setErrorState('surnameError', false);
//       if (name === "fin") setErrorState('finError', false);
//       if (name === "address") setErrorState('addressError', false);
//       if (name === "birthday") setErrorState('birthdayError', false);
//       if (name === "city" && value !== 'ŞƏHƏR') setErrorState('cityError', false);
//     }

//     if (name === "name" || name === "surname") {
//       value = value.replace(/[^a-zA-ZƏəĞğİıÖöŞşÜüÇç\s]/g, '');

//       value = value
//         .toUpperCase()
//         .replace(/ı/g, "I")
//         .replace(/i/g, "İ")
//         .replace(/ğ/g, "Ğ")
//         .replace(/ü/g, "Ü")
//         .replace(/ö/g, "Ö")
//         .replace(/ş/g, "Ş")
//         .replace(/ç/g, "Ç")
//         .replace(/ə/g, "Ə");
//     }

//     if (name === "address") {
//       const updatedInputs = { ...formInputsAdmin, [name]: value };
//       dispatch(setFormInputsAdmin(updatedInputs));
//       return;
//     }

//     if (name === "email") {
//       const updatedInputs = { ...formInputsAdmin, [name]: value };
//       dispatch(setFormInputsAdmin(updatedInputs));

//       if (value) {
//         const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
//         setErrorState('emailError', !isValid);
//       } else {
//         setErrorState('emailError', false);
//       }
//       return;
//     }

//     if (name === "city") {
//       if (value === 'ŞƏHƏR') {
//         setErrorState('cityError', true);
//         return;
//       } else {
//         const updatedInputs = { ...formInputsAdmin, [name]: value };
//         dispatch(setFormInputsAdmin(updatedInputs));
//         return;
//       }
//     }

//     if (name === "cardType") return;

//     if (name === "mobile" || name === "mobile2" || name === "mobile3") {
//       const onlyNumbers = value.replace(/\D/g, "").slice(0, 7);
//       const updatedInputs = { ...formInputsAdmin, [name]: onlyNumbers };
//       dispatch(setFormInputsAdmin(updatedInputs));

//       if (onlyNumbers && onlyNumbers.length !== 7) {
//         setMobileErrorState(name, true);
//       } else {
//         setMobileErrorState(name, false);
//       }
//     } else if (name === "pin") {
//       const rawValue = value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 7);
//       const updatedInputs = { ...formInputsAdmin, [name]: rawValue };
//       dispatch(setFormInputsAdmin(updatedInputs));

//       if (rawValue.length === 7) {
//         const hasLetters = /[A-Z]/.test(rawValue);
//         const hasNumbers = /[0-9]/.test(rawValue);
//         setErrorState('finError', !(hasLetters && hasNumbers));
//       } else {
//         setErrorState('finError', true);
//       }
//     } else if (name === "gender") {
//       const updatedInputs = { ...formInputsAdmin, [name]: value };
//       dispatch(setFormInputsAdmin(updatedInputs));
//       setErrorState('genderError', false);
//     } else {
//       const updatedInputs = { ...formInputsAdmin, [name]: value };
//       dispatch(setFormInputsAdmin(updatedInputs));
//     }
//   };

//   const handleGenderBlur = () => {
//     if (!formInputsAdmin.gender) {
//       setErrorState('genderError', true);
//     }
//   };

//   function convertRussianToAzerbaijani(input) {
//     if (!input) return '';

//     const cyrillicToLatin = {
//       а: "a", б: "b", в: "v", г: "q", д: "d", е: "e", ё: "e", ж: "j",
//       з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o",
//       п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "x", ц: "ts",
//       ч: "ç", ш: "ş", щ: "ş", ъ: "", ы: "ı", ь: "", э: "e", ю: "ü", я: "yə",
//       А: "A", Б: "B", В: "V", Г: "Q", Д: "D", Е: "E", Ё: "E", Ж: "J",
//       З: "Z", И: "İ", Й: "Y", К: "K", Л: "L", М: "M", Н: "N", О: "O",
//       П: "P", Р: "R", С: "S", Т: "T", У: "U", Ф: "F", Х: "X", Ц: "Ts",
//       Ч: "Ç", Ш: "Ş", Щ: "Ş", Ъ: "", Ы: "I", Ь: "", Э: "E", Ю: "Ü", Я: "Yə"
//     };

//     const specialCharsMap = {
//       ı: "I", i: "İ", ç: "Ç", ü: "Ü", ö: "Ö", ğ: "Ğ", ə: "Ə"
//     };

//     return input
//       .split("")
//       .map((char) => specialCharsMap[char] || cyrillicToLatin[char] || char)
//       .join("");
//   }

//   const handleSubmit2 = async (e) => {
//     e.preventDefault();
//     if (localLoading) return;

//     setErrorState('showErrors', true);

//     let hasErrors = false;

//     const mobileValidation = {
//       mobile: !formInputsAdmin.mobile || formInputsAdmin.mobile.length !== 7,
//       mobile2: formInputsAdmin.mobile2 && formInputsAdmin.mobile2.length !== 7,
//       mobile3: formInputsAdmin.mobile3 && formInputsAdmin.mobile3.length !== 7
//     };

//     if (mobileValidation.mobile || mobileValidation.mobile2 || mobileValidation.mobile3) {
//       setErrorState('mobileErrors', mobileValidation);
//       hasErrors = true;
//     }

//     const requiredFields = formInputsAdmin.cardType === "CLASSIC"
//       ? ["name", "surname", "cardType", "groupCode", "birthday", "mobile", "address", "city", "pin"]
//       : ["name", "surname", "cardType", "groupCode", "birthday", "mobile", "address", "city"];

//     requiredFields.forEach((field) => {
//       if (field === "name" && (!formInputsAdmin[field] || !formInputsAdmin[field].trim())) {
//         setErrorState('nameError', true);
//         hasErrors = true;
//       }
//       if (field === "surname" && (!formInputsAdmin[field] || !formInputsAdmin[field].trim())) {
//         setErrorState('surnameError', true);
//         hasErrors = true;
//       }
//       if (field === "address" && (!formInputsAdmin[field] || !formInputsAdmin[field].trim())) {
//         setErrorState('addressError', true);
//         hasErrors = true;
//       }
//       if (field === "birthday" && !formInputsAdmin[field]) {
//         setErrorState('birthdayError', true);
//         hasErrors = true;
//       }
//       if (field === "city" && (!formInputsAdmin[field] || formInputsAdmin[field] === 'ŞƏHƏR')) {
//         setErrorState('cityError', true);
//         hasErrors = true;
//       }
//     });

//     if (formInputsAdmin.cardType === "CLASSIC") {
//       const hasLetters = /[A-Z]/.test(formInputsAdmin.pin);
//       const hasNumbers = /[0-9]/.test(formInputsAdmin.pin);
//       const isFinValid = formInputsAdmin.pin &&
//         formInputsAdmin.pin.length === 7 &&
//         hasLetters &&
//         hasNumbers;

//       if (!isFinValid) {
//         setErrorState('finError', true);
//         hasErrors = true;
//       }
//     }

//     if (!formInputsAdmin.gender) {
//       setErrorState('genderError', true);
//       hasErrors = true;
//     }

//     if (formInputsAdmin.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formInputsAdmin.email)) {
//       setErrorState('emailError', true);
//       hasErrors = true;
//     }

//     if (hasErrors) {
//       return;
//     }

//     setLocalLoading(true);

//     try {
//       await new Promise((resolve) => setTimeout(resolve, 1000));

//       const processedName = formInputsAdmin.name;
//       const processedSurname = formInputsAdmin.surname;

//       const filteredFormInputs = {
//         name: convertRussianToAzerbaijani(processedName),
//         surname: convertRussianToAzerbaijani(processedSurname),
//         cardType: formInputsAdmin.cardType,
//         groupCode: formInputsAdmin.groupCode,
//         birthday: formInputsAdmin.birthday,
//         mobile: "994" + formInputsAdmin.mobileIndex + formInputsAdmin.mobile,
//         city: formInputsAdmin.city,
//         address: formInputsAdmin.address,
//         gender: formInputsAdmin.gender,
//       };

//       if (formInputsAdmin.cardType === "CLASSIC") {
//         filteredFormInputs.pin = formInputsAdmin.pin.toUpperCase();
//       }

//       filteredFormInputs.mobile2 = formInputsAdmin.mobile2
//         ? "994" + formInputsAdmin.mobileIndex2 + formInputsAdmin.mobile2
//         : "";

//       filteredFormInputs.mobile3 = formInputsAdmin.mobile3
//         ? "994" + formInputsAdmin.mobileIndex3 + formInputsAdmin.mobile3
//         : "";

//       filteredFormInputs.email = formInputsAdmin.email || "";

//       const adminToken = localStorage.getItem("admin_access_token");

//       await dispatch(
//         UpdateCustomerForAdmin([
//           { ...filteredFormInputs, cardNo: formInputsAdmin.cardNo },
//           adminToken,
//         ])
//       );

//       setIsSubmit(true);
//       setIsUserEditVisible(true);
//       resetAllErrors();
//     } finally {
//       setLocalLoading(false);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (localLoading) return;

//     setLocalLoading(true);
//     resetAllErrors();

//     try {
//       if (searchCard.trim() === "") {
//         setErrorState('showEmptyError', true);
//         return;
//       }
//       setErrorState('showEmptyError', false);
//       const adminToken = localStorage.getItem("admin_access_token");
//       await new Promise((resolve) => setTimeout(resolve, 1000));

//       const res = await dispatch(
//         GetCustomerDetailsForAdmin([searchCard, adminToken])
//       );

//       if (
//         res.payload == "Kart nömrəsi mövcud deyil." ||
//         res.payload == "Номер карты не существует." ||
//         res.payload == "Card number does not exist."
//       ) {
//         setIsCardFind(false);
//         setIsUserEditVisible(false);
//         setTimeout(() => {
//           setIsCardFind(true);
//         }, 5000);
//       } else {
//         setIsSubmit(true);
//         setIsCardFind(true);
//         setIsUserEditVisible(true);
//       }
//     } finally {
//       setLocalLoading(false);
//     }
//   };

//   const getSearchBorderColor = () => {
//     if (isSearchFocused && !searchCard) {
//       return "1px solid red";
//     }
//     return "";
//   };

//   const handleModalClose = () => {
//     dispatch(setIsEdit(false));
//     setIsUserEditVisible(false);
//     setSearchCard("");
//     dispatch(resetFormInputsAdmin());
//     resetAllErrors();
//     setIsSubmit(false);
//   };

//   const getCardTypeDisplayValue = (cardType) => {
//     return cardType === "SIMPLE" ? "Standart" :
//       cardType === "CLASSIC" ? "Klassik" :
//         cardType;
//   };

//   return (
//     <>
//       <div className={styles.userProfileBox}>
//         <FormHeader headingText="Müştəri Profili" />
//         <div className={styles.userProfile}>
//           <div className={styles.outline_div}></div>
//           <div className={styles.userProfileTop}>
//             <form
//               className={styles.form}
//               onSubmit={(e) => {
//                 handleSubmit(e);
//               }}
//             >
//               <div
//                 style={{
//                   border:
//                     showEmptyError || (isSearched && !isCardFind)
//                       ? "1px solid red"
//                       : !searchCard
//                         ? "1px solid #ccc"
//                         : isSearched && isCardFind
//                           ? "1px solid #ccc"
//                           : "1px solid orange",
//                   borderRadius: "8px",
//                   display: "flex",
//                   alignItems: "center",
//                   padding: "0 10px",
//                   marginBottom: !isCardFind || showEmptyError ? "0" : "24px",
//                 }}
//               >
//                 <button
//                   type="submit"
//                   disabled={localLoading}
//                   style={{
//                     cursor: localLoading ? "not-allowed" : "pointer",
//                     background: "none",
//                     border: "none",
//                     borderLeft: "1px solid #ccc",
//                     outline: "none",
//                     padding: "4px 0 4px 4px",
//                     marginRight: "8px",
//                   }}
//                   onClick={() => setIsSearched(true)}
//                 >
//                   <IoSearchOutline size={18} />
//                 </button>

//                 <input
//                   type="tel"
//                   value={searchCard}
//                   onChange={(e) => {
//                     const onlyNumbers = e.target.value.replace(/\D/g, "");
//                     setSearchCard(onlyNumbers);
//                     setIsSearched(false);
//                     resetAllErrors();
//                     if (onlyNumbers === "") {
//                       dispatch(resetFormInputsAdmin());
//                       setIsUserEditVisible(false);
//                       resetAllErrors();
//                     }
//                   }}
//                   placeholder="Kart nömrəsini axtarın"
//                   disabled={localLoading}
//                   style={{
//                     border: "none",
//                     outline: "none",
//                     width: "100%",
//                     padding: "8px 0",
//                     background: "transparent",
//                     borderRadius: "4px",
//                   }}
//                 />
//               </div>

//               {showEmptyError && (
//                 <small
//                   style={{
//                     color: "red",
//                     fontSize: "12px",
//                     marginTop: "4px",
//                     display: "block",
//                   }}
//                 >
//                   <i>Kart nömrəsini daxil edin</i>
//                 </small>
//               )}

//               {!isCardFind && searchCard && isSearched && (
//                 <div className={styles.errormes}>
//                   <span>Kart nömrəsi mövcud deyil</span>
//                   <span
//                     style={{ fontSize: "18px", cursor: "pointer" }}
//                     onClick={() => {
//                       setIsCardFind(true);
//                       setSearchCard("");
//                     }}
//                   >
//                     ✕
//                   </span>
//                 </div>
//               )}

//               {formInputsAdmin?.ozCode4 && isCardFind && (
//                 <div
//                   className={
//                     formInputsAdmin.ozCode5.startsWith("2023")
//                       ? styles.ozCode52023
//                       : styles.ozCode52003
//                   }
//                 >
//                   <img src="/usertrasfericon.svg" alt="icon" />
//                   {formInputsAdmin.ozCode5}
//                 </div>
//               )}
//             </form>



//             {!formInputsAdmin?.ozCode4 && isUserEditVisible && (
//               <h1 className={styles.userProfiletitle}>Müştəri Məlumatları</h1>
//             )}
//           </div>
//           {isUserEditVisible && (
//             <form
//               className={styles.userForm}
//               onSubmit={handleSubmit2}
//               onKeyDown={(e) => {
//                 if (e.key === 'Enter') {
//                   e.preventDefault();
//                 }
//               }}
//             >
//               {formInputsAdmin.cardType == "SIMPLE" ? (
//                 <>
//                   {isSubmit && (
//                     <div className={styles.inputRow}>
//                       <div className={styles.inputContainer} style={{ position: "relative",}}>
//                         <CustomFormInput
//                           id="cardType"
//                           name="cardType"
//                           label="Kart növü"
//                           value={getCardTypeDisplayValue(formInputsAdmin.cardType)}
//                           onChange={() => { }}
//                           readOnly
//                           inputProps={{
//                             style: {
//                               backgroundColor: "#F04438",
//                               cursor: "default",
//                               pointerEvents: "none",
//                              backgroundColor:"#f5f5f5"
//                             },
//                           }}
//                         />
//                         <div
//                           style={{
//                             position: "absolute",
//                             inset: 0,
//                             zIndex: 10,
//                             cursor: "default",
//                             pointerEvents: "auto",
//                             backgroundColor: "transparent",
                            
//                           }}
//                         />
//                       </div>

//                       <div className={styles.inputContainer}>
//                         <CustomFormInput
//                           id="groupCode"
//                           name="groupCode"
//                           label="Qrup kodu"
//                           value={formInputsAdmin.groupCode || ''}
//                           onChange={() => { }}
//                           readOnly
//                           disabled
//                           inputProps={{
//                             style: {
//                               backgroundColor: "#f5f5f5",
//                               cursor: "default",
//                             },
//                           }}
//                         />
//                       </div>
//                     </div>
//                   )}
//                   <div className={styles.inputRow}>
//                     <div className={styles.inputContainer}>
//                       <CustomFormInput
//                         id="name"
//                         name="name"
//                         label="Ad"
//                         value={formInputsAdmin.name}
//                         onChange={(e) => {
//                           const raw = e.target.value;
//                           const modified = raw
//                             .replace(/i/g, "İ")
//                             .replace(/ı/g, "I");
//                           const event = {
//                             target: {
//                               name: "name",
//                               value: modified,
//                             },
//                           };
//                           handleChange(event);
//                         }}
//                         error={nameError}
//                         errorMessage="Adı daxil edin"
//                         placeholder="Ad"
//                         required
//                         onKeyDown={(e) => {
//                           if (e.key === 'Enter') {
//                             e.preventDefault();
//                           }
//                         }}
//                       />
//                     </div>

//                     <div className={styles.inputContainer}>
//                       <CustomFormInput
//                         id="surname"
//                         name="surname"
//                         label="Soyad"
//                         value={formInputsAdmin.surname}
//                         onChange={(e) => {
//                           const raw = e.target.value;
//                           const modified = raw
//                             .replace(/i/g, "İ")
//                             .replace(/ı/g, "I");
//                           const event = {
//                             target: {
//                               name: "surname",
//                               value: modified,
//                             },
//                           };
//                           handleChange(event);
//                         }}
//                         error={surnameError}
//                         errorMessage="Soyadı daxil edin"
//                         placeholder="Soyad"
//                         required
//                         onKeyDown={(e) => {
//                           if (e.key === 'Enter') {
//                             e.preventDefault();
//                           }
//                         }}
//                       />
//                     </div>
//                   </div>

//                   <div className={styles.inputRow}>
//                     <div className={styles.inputContainer}>
//                       <CustomDateInput
//                         id="birthday"
//                         name="birthday"
//                         label="Doğum tarixi"
//                         value={formInputsAdmin.birthday}
//                         onChange={handleChange}
//                         error={birthdayError}
//                         errorMessage="Doğum tarixini daxil edin"
//                         placeholder="gg/aa/il"
//                         required
//                         onKeyDown={(e) => {
//                           if (e.key === 'Enter') {
//                             e.preventDefault();
//                           }
//                         }}
//                       />
//                     </div>

//                     <div className={styles.inputContainer}>
//                       <CustomPhoneInput
//                         name="mobile"
//                         label="Mobil nömrə"
//                         value={formInputsAdmin.mobile}
//                         onChange={handleChange}
//                         error={showErrors && (mobileErrors.mobile || (formInputsAdmin.mobile && formInputsAdmin.mobile.length !== 7))}

//                         errorMessage={
//                           !formInputsAdmin.mobile
//                             ? "Mobil nömrəni daxil edin"
//                             : mobileErrors.mobile
//                               ? "Mobil nömrə mövcud deyil"
//                               : ""
//                         }
//                         placeholder="Mobil nömrə"
//                         indexValue={formInputsAdmin.mobileIndex}
//                         indexChange={handleChange}
//                         indexName="mobileIndex"
//                         required
//                         onKeyDown={(e) => {
//                           if (e.key === 'Enter') {
//                             e.preventDefault();
//                           }
//                         }}
//                       />


//                     </div>
//                   </div>

//                   <div className={styles.inputRow}>
//                     <div className={styles.inputContainer}>
//                       <CustomPhoneInput
//                         name="mobile2"
//                         label="Mobil nömrə 2"
//                         value={formInputsAdmin.mobile2}
//                         onChange={handleChange}
//                         error={showErrors && (mobileErrors.mobile2 || (formInputsAdmin.mobile2 && formInputsAdmin.mobile2.length !== 7))}
//                         errorMessage={
//                           formInputsAdmin.mobile2 && formInputsAdmin.mobile2.length !== 7
//                             ? "Mobil nömrə mövcud deyil"
//                             : "Mobil nömrə mövcud deyil"
//                         }
//                         placeholder="Mobil nömrə 2"
//                         indexValue={formInputsAdmin.mobileIndex2}
//                         indexChange={handleChange}
//                         indexName="mobileIndex2"
//                         onKeyDown={(e) => {
//                           if (e.key === 'Enter') {
//                             e.preventDefault();
//                           }
//                         }}
//                       />
//                     </div>
//                     <div className={styles.inputContainer}>
//                       <CustomPhoneInput
//                         id="mobile3"
//                         name="mobile3"
//                         label="Mobil nömrə 3"
//                         value={formInputsAdmin.mobile3}
//                         onChange={handleChange}
//                         error={showErrors && (mobileErrors.mobile3 || (formInputsAdmin.mobile3 && formInputsAdmin.mobile3.length !== 7))}
//                         errorMessage={
//                           formInputsAdmin.mobile3 && formInputsAdmin.mobile3.length !== 7
//                             ? "Mobil nömrə mövcud deyil"
//                             : "Mobil nömrə mövcud deyil"
//                         }
//                         placeholder="Mobil nömrə 3"
//                         indexValue={formInputsAdmin.mobileIndex3}
//                         indexChange={handleChange}
//                         indexName="mobileIndex3"
//                         onKeyDown={(e) => {
//                           if (e.key === 'Enter') {
//                             e.preventDefault();
//                           }
//                         }}
//                       />
//                     </div>
//                   </div>

//                   <div className={styles.inputRow}>
//                     <div className={styles.inputContainer}>
//                       <CustomSelect
//                         value={formInputsAdmin.city}
//                         onChange={handleChange}
//                         label="Şəhər"
//                         name="city"
//                         errorMessage="Şəhəri seçin"
//                         error={cityError}
//                         placeholder="Şəhər"
//                         required
//                         onKeyDown={(e) => {
//                           if (e.key === 'Enter') {
//                             e.preventDefault();
//                           }
//                         }}
//                       />
//                     </div>
//                     <div className={styles.inputContainer}>
//                       <CustomFormInput
//                         id="address"
//                         name="address"
//                         label="Ünvan"
//                         value={formInputsAdmin.address}
//                         onChange={handleChange}
//                         error={addressError}
//                         errorMessage="Ünvanı daxil edin"
//                         placeholder="Ünvan"
//                         required
//                         onKeyDown={(e) => {
//                           if (e.key === 'Enter') {
//                             e.preventDefault();
//                           }
//                         }}
//                       />
//                     </div>
//                   </div>

//                   <CustomFormInput
//                     id="email"
//                     name="email"
//                     label="E-poçt"
//                     value={formInputsAdmin.email}
//                     onChange={handleChange}
//                     error={emailError}
//                     errorMessage="Daxil etdiyiniz e-poçt yanlışdır"
//                     placeholder="E-poçt ünvanı"
//                     inputMode="email"
//                     onKeyDown={(e) => {
//                       if (e.key === 'Enter') {
//                         e.preventDefault();
//                       }
//                     }}
//                   />

//                   <div className={`${styles.inputContainer} ${styles.fullWidth}`}>
//                     <CustomRadio
//                       id="gender"
//                       name="gender"
//                       value={formInputsAdmin.gender}
//                       onChange={handleChange}
//                       onBlur={handleGenderBlur}
//                       error={genderError}
//                       errorMessage="Cinsiyyəti seçin"
//                       required
//                     />
//                   </div>
//                 </>
//               ) : (
//                 <>
//                   {isSubmit && (
//                     <div className={styles.inputRow}>
//                       <div className={styles.inputContainer} style={{ position: "relative" }}>
//                         <CustomFormInput
//                           id="cardType"
//                           name="cardType"
//                           label="Kart növü"
//                           value={getCardTypeDisplayValue(formInputsAdmin.cardType)}
//                           onChange={() => { }}
//                           readOnly
//                           inputProps={{
//                             style: {
//                               backgroundColor: "#F04438",
//                               pointerEvents: "none",
//                               cursor: "default",
//                             },
//                           }}
//                         />
//                         <div
//                           style={{
//                             position: "absolute",
//                             inset: 0,
//                             zIndex: 10,
//                             backgroundColor: "transparent",
//                             pointerEvents: "auto",
//                             cursor: "default",
//                           }}
//                         />
//                       </div>
//                       <div className={styles.inputContainer}>
//                         <CustomFormInput
//                           id="groupCode"
//                           name="groupCode"
//                           label="Qrup kodu"
//                           value={formInputsAdmin.groupCode || ''}
//                           onChange={() => { }}
//                           readOnly
//                           disabled
//                           inputProps={{
//                             style: {
//                               backgroundColor: "#f5f5f5",
//                               cursor: "not-allowed",
//                             },
//                           }}
//                         />
//                       </div>
//                     </div>
//                   )}
//                   <div className={styles.inputRow}>
//                     <div className={styles.inputContainer}>
//                       <CustomFormInput
//                         id="name"
//                         name="name"
//                         label="Ad"
//                         value={formInputsAdmin.name}
//                         onChange={(e) => {
//                           const raw = e.target.value;
//                           const modified = raw
//                             .replace(/i/g, "İ")
//                             .replace(/ı/g, "I");
//                           const event = {
//                             target: {
//                               name: "name",
//                               value: modified,
//                             },
//                           };
//                           handleChange(event);
//                         }}
//                         error={nameError}
//                         errorMessage="Adı daxil edin"
//                         placeholder="Ad"
//                         required
//                         onKeyDown={(e) => {
//                           if (e.key === 'Enter') {
//                             e.preventDefault();
//                           }
//                         }}
//                       />
//                     </div>

//                     <div className={styles.inputContainer}>
//                       <CustomFormInput
//                         id="surname"
//                         name="surname"
//                         label="Soyad"
//                         value={formInputsAdmin.surname}
//                         onChange={(e) => {
//                           const raw = e.target.value;
//                           const modified = raw
//                             .replace(/i/g, "İ")
//                             .replace(/ı/g, "I");
//                           const event = {
//                             target: {
//                               name: "surname",
//                               value: modified,
//                             },
//                           };
//                           handleChange(event);
//                         }}
//                         error={surnameError}
//                         errorMessage="Soyadı daxil edin"
//                         placeholder="Soyad"
//                         required
//                         onKeyDown={(e) => {
//                           if (e.key === 'Enter') {
//                             e.preventDefault();
//                           }
//                         }}
//                       />
//                     </div>
//                   </div>

//                   <div className={styles.inputRow}>
//                     <div className={styles.inputContainer}>
//                       <div className={styles.inputWrapper}>
//                         <CustomFormInput
//                           id="pin"
//                           name="pin"
//                           label="FİN kod"
//                           value={formInputsAdmin.pin || ""}
//                           onChange={(e) => {
//                             const rawValue = e.target.value
//                               .toUpperCase()
//                               .replace(/[^A-Z0-9]/g, "")
//                               .replace(/O/g, "")
//                               .slice(0, 7);

//                             handleChange({
//                               target: {
//                                 name: "pin",
//                                 value: rawValue,
//                               },
//                             });

//                             if (rawValue.length === 0) {
//                               setErrorState("finError", false);
//                             } else if (rawValue.length === 7) {
//                               const hasLetters = /[A-Z]/.test(rawValue);
//                               const hasNumbers = /[0-9]/.test(rawValue);
//                               setErrorState("finError", !(hasLetters && hasNumbers));
//                             } else {
//                               setErrorState("finError", true);
//                             }
//                           }}
//                           error={finError}
//                           // errorMessage={
//                           //   finError ? "Daxil etdiyiniz FİN kod yanlışdır" : ""
//                           // }
//                           errorMessage={
//                             !formInputsAdmin.pin
//                               ? "FİN kodunuzu daxil edin"
//                               : finError
//                                 ? "Daxil etdiyiniz FİN kod yanlışdır"
//                                 : ""
//                           }

//                           placeholder="FİN kod"
//                           required
//                           maxLength={7}
//                           onKeyDown={(e) => {
//                             if (e.key === "Enter") {
//                               e.preventDefault();
//                             }
//                           }}
//                         />
//                       </div>
//                     </div>

//                     <div className={styles.inputContainer}>
//                       <div className={styles.inputWrapper}>
//                         <CustomDateInput
//                           id="birthday"
//                           name="birthday"
//                           label="Doğum tarixi"
//                           value={formInputsAdmin.birthday}
//                           onChange={handleChange}
//                           error={birthdayError}
//                           errorMessage="Doğum tarixini daxil edin"
//                           placeholder="gg/aa/il"
//                           required
//                           onKeyDown={(e) => {
//                             if (e.key === 'Enter') {
//                               e.preventDefault();
//                             }
//                           }}
//                         />
//                       </div>
//                     </div>
//                   </div>

//                   <div className={styles.inputRow}>
//                     <div className={styles.inputContainer}>
//                       <CustomPhoneInput
//                         name="mobile"
//                         label="Mobil nömrə"
//                         value={formInputsAdmin.mobile}
//                         onChange={handleChange}
//                         // error={
//                         //   showErrors && (
//                         //     !formInputsAdmin.mobile ||
//                         //     (formInputsAdmin.mobile && mobileErrors.mobile)
//                         //   )
//                         // }
//                         error={showErrors && (mobileErrors.mobile || (formInputsAdmin.mobile && formInputsAdmin.mobile.length !== 7))}
//                         errorMessage={
//                           !formInputsAdmin.mobile
//                             ? "Mobil nömrəni daxil edin"
//                             : mobileErrors.mobile
//                               ? "Mobil nömrə mövcud deyil"
//                               : ""
//                         }

//                         placeholder="Mobil nömrə"
//                         indexValue={formInputsAdmin.mobileIndex}
//                         indexChange={handleChange}
//                         indexName="mobileIndex"
//                         required
//                         className={styles.classicPhoneInput}
//                         onKeyDown={(e) => {
//                           if (e.key === 'Enter') {
//                             e.preventDefault();
//                           }
//                         }}
//                       />


//                     </div>
//                     <div className={styles.inputContainer}>
//                       <CustomPhoneInput
//                         name="mobile2"
//                         label="Mobil nömrə 2"
//                         value={formInputsAdmin.mobile2}
//                         onChange={handleChange}
//                         error={showErrors && (mobileErrors.mobile2 || (formInputsAdmin.mobile2 && formInputsAdmin.mobile2.length !== 7))}
//                         errorMessage={
//                           formInputsAdmin.mobile2 && formInputsAdmin.mobile2.length !== 7
//                             ? "Mobil nömrə mövcud deyil"
//                             : "Mobil nömrə mövcud deyil"
//                         }
//                         placeholder="Mobil nömrə 2"
//                         indexValue={formInputsAdmin.mobileIndex2}
//                         indexChange={handleChange}
//                         indexName="mobileIndex2"
//                         className={styles.classicPhoneInput}
//                         onKeyDown={(e) => {
//                           if (e.key === 'Enter') {
//                             e.preventDefault();
//                           }
//                         }}
//                       />
//                     </div>
//                   </div>

//                   <div className={styles.inputRow}>
//                     <div className={styles.inputContainer}>
//                       <CustomPhoneInput
//                         id="mobile3"
//                         name="mobile3"
//                         label="Mobil nömrə 3"
//                         value={formInputsAdmin.mobile3}
//                         onChange={handleChange}
//                         error={showErrors && (mobileErrors.mobile3 || (formInputsAdmin.mobile3 && formInputsAdmin.mobile3.length !== 7))}
//                         errorMessage={
//                           formInputsAdmin.mobile3 && formInputsAdmin.mobile3.length !== 7
//                             ? "Mobil nömrə mövcud deyil"
//                             : "Mobil nömrə mövcud deyil"
//                         }
//                         placeholder="Mobil nömrə 3"
//                         indexValue={formInputsAdmin.mobileIndex3}
//                         indexChange={handleChange}
//                         indexName="mobileIndex3"
//                         className={styles.classicPhoneInput}
//                         onKeyDown={(e) => {
//                           if (e.key === 'Enter') {
//                             e.preventDefault();
//                           }
//                         }}
//                       />
//                     </div>

//                     <div className={styles.inputContainer}>
//                       <CustomSelect
//                         value={formInputsAdmin.city}
//                         onChange={handleChange}
//                         label="Şəhər"
//                         name="city"
//                         errorMessage="Şəhəri seçin"
//                         error={cityError}
//                         placeholder="Şəhər"
//                         required
//                         onKeyDown={(e) => {
//                           if (e.key === 'Enter') {
//                             e.preventDefault();
//                           }
//                         }}
//                       />
//                     </div>
//                     <div className={styles.inputContainer}>
//                       <CustomFormInput
//                         id="address"
//                         name="address"
//                         label="Ünvan"
//                         value={formInputsAdmin.address}
//                         onChange={handleChange}
//                         error={addressError}
//                         errorMessage="Rayon, küçə daxil edin"
//                         placeholder="Ünvan"
//                         required
//                         onKeyDown={(e) => {
//                           if (e.key === 'Enter') {
//                             e.preventDefault();
//                           }
//                         }}
//                       />
//                     </div>
//                     <div className={`${styles.inputContainer}`}>
//                       <CustomFormInput
//                         id="email"
//                         name="email"
//                         label="E-poçt"
//                         value={formInputsAdmin.email}
//                         onChange={handleChange}
//                         error={emailError || (formInputsAdmin.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formInputsAdmin.email))}
//                         errorMessage="Daxil etdiyiniz e-poçt yanlışdır"
//                         placeholder="E-poçt ünvanı"
//                         inputMode="email"
//                         onKeyDown={(e) => {
//                           if (e.key === 'Enter') {
//                             e.preventDefault();
//                           }
//                         }}
//                       />
//                     </div>
//                   </div>

//                   <div className={`${styles.inputContainer} ${styles.fullWidth}`}>
//                     <CustomRadio
//                       id="gender"
//                       name="gender"
//                       value={formInputsAdmin.gender}
//                       onChange={handleChange}
//                       onBlur={handleGenderBlur}
//                       error={genderError}
//                       errorMessage="Cinsiyyəti seçin"
//                       required
//                     />
//                   </div>
//                 </>
//               )}

//               <FormFooter loading={localLoading} />
//             </form>
//           )}
//         </div>
//         <AdminSuccessModal
//           open={isEditTrue}
//           handleClose={handleModalClose}
//           handleOkay={handleModalClose}
//         />
//       </div>
//       <SimpleBackdrop loading={localLoading} />
//     </>
//   );
// };

// export default UserProfile;




import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { IoSearchOutline } from "react-icons/io5";
import styles from "./style.module.scss";
import { useLocation } from "react-router-dom";

import FormFooter from "../../../components/admin/form-footer";
import FormHeader from "../../../components/admin/form-header";
import SimpleBackdrop from "../../../components/loader";
import CustomFormInput from "../../../components/custom-form-input";
import CustomDateInput from "../../../components/custom-date-input";
import CustomPhoneInput from "../../../components/custom-phone-input";
import CustomSelect from "../../../components/custom-select";
import CustomRadio from "../../../components/custom-radio";
import AdminSuccessModal from "../../../components/admin/admin-success-modal";

import {
  resetFormInputsAdmin,
  setFormInputsAdmin,
  setIsEdit,
} from "../../../redux/reducers/homeSlice";
import {
  GetCustomerDetailsForAdmin,
  UpdateCustomerForAdmin,
} from "../../../redux/actions/homeAction";

const UserProfile = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  const { formInputsAdmin, isEditTrue } = useSelector((store) => store.home);
  const [searchCard, setSearchCard] = useState("");
  const [touched, setTouched] = useState({});
  const [isSubmit, setIsSubmit] = useState(false);
  const [isUserEditVisible, setIsUserEditVisible] = useState(false);
  const [localLoading, setLocalLoading] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isCardFind, setIsCardFind] = useState(true);
  const [isSearched, setIsSearched] = useState(false);

  // Initialize error states
  const [errorStates, setErrorStates] = useState({
    showEmptyError: false,
    nameError: false,
    surnameError: false,
    mobileErrors: {
      mobile: false,
      mobile2: false,
      mobile3: false
    },
    finError: false,
    genderError: false,
    emailError: false,
    cityError: false,
    addressError: false,
    birthdayError: false,
    showErrors: false
  });

  const {
    showEmptyError,
    mobileErrors,
    finError,
    genderError,
    emailError,
    cityError,
    addressError,
    birthdayError,
    showErrors,
    nameError,
    surnameError
  } = errorStates;

  const setErrorState = (key, value) => {
    setErrorStates(prev => ({ ...prev, [key]: value }));
  };

  const setMobileErrorState = (key, value) => {
    setErrorStates(prev => ({
      ...prev,
      mobileErrors: {
        ...prev.mobileErrors,
        [key]: value
      }
    }));
  };

  const resetAllErrors = () => {
    setTouched({});
    setErrorStates({
      showEmptyError: false,
      nameError: false,
      surnameError: false,
      mobileErrors: {
        mobile: false,
        mobile2: false,
        mobile3: false
      },
      finError: false,
      genderError: false,
      emailError: false,
      cityError: false,
      addressError: false,
      birthdayError: false,
      showErrors: false
    });
  };

  // Cleanup on unmount or route change
  useEffect(() => {
    return () => {
      dispatch(resetFormInputsAdmin());
      setIsUserEditVisible(false);
      setSearchCard("");
      resetAllErrors();
    };
  }, [dispatch]);

  useEffect(() => {
    // Cleanup when route changes
    dispatch(resetFormInputsAdmin());
    setIsUserEditVisible(false);
    setSearchCard("");
    resetAllErrors();
    setIsSearched(false);
  }, [location.pathname, dispatch]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      const isDropdownOrInput =
        e.target.closest('.MuiSelect-select') ||
        e.target.closest('.MuiPopover-root') ||
        e.target.closest('.react-tel-input') ||
        e.target.closest('.custom-select-dropdown') ||
        e.target.closest('.react-select__menu');

      if (formInputsAdmin?.ozCode4 &&
        !isDropdownOrInput &&
        !e.target.closest(`.${styles.userProfileBox}`)) {
        dispatch(resetFormInputsAdmin());
        setIsUserEditVisible(false);
        setSearchCard("");
        resetAllErrors();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [formInputsAdmin?.ozCode4, dispatch]);

  const validate = (field, value) => {
    if (field === "gender") return !value ? 1 : 0;
    if (field === "email" && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return !emailRegex.test(value) ? 2 : 0;
    }
    if (field === "mobile" && (!value || !value.trim())) {
      return 2;
    }
    if (!value || (typeof value === "string" && !value.trim())) {
      return 1;
    }
    return 0;
  };

  const validateMobile = (field, value) => {
    if (!value) return false;
    return value.length !== 7;
  };

  const handleChange = (e) => {
    let { name, value } = e.target;

    if (value && value.trim() !== "") {
      if (name === "name") setErrorState('nameError', false);
      if (name === "surname") setErrorState('surnameError', false);
      if (name === "fin") setErrorState('finError', false);
      if (name === "address") setErrorState('addressError', false);
      if (name === "birthday") setErrorState('birthdayError', false);
      if (name === "city" && value !== 'ŞƏHƏR') setErrorState('cityError', false);
    }

    if (name === "name" || name === "surname") {
      value = value.replace(/[^a-zA-ZƏəĞğİıÖöŞşÜüÇç\s]/g, '');

      value = value
        .toUpperCase()
        .replace(/ı/g, "I")
        .replace(/i/g, "İ")
        .replace(/ğ/g, "Ğ")
        .replace(/ü/g, "Ü")
        .replace(/ö/g, "Ö")
        .replace(/ş/g, "Ş")
        .replace(/ç/g, "Ç")
        .replace(/ə/g, "Ə");
    }

    if (name === "address") {
      const updatedInputs = { ...formInputsAdmin, [name]: value };
      dispatch(setFormInputsAdmin(updatedInputs));
      return;
    }

    if (name === "email") {
      const updatedInputs = { ...formInputsAdmin, [name]: value };
      dispatch(setFormInputsAdmin(updatedInputs));

      if (value) {
        const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        setErrorState('emailError', !isValid);
      } else {
        setErrorState('emailError', false);
      }
      return;
    }

    if (name === "city") {
      if (value === 'ŞƏHƏR') {
        setErrorState('cityError', true);
        return;
      } else {
        const updatedInputs = { ...formInputsAdmin, [name]: value };
        dispatch(setFormInputsAdmin(updatedInputs));
        return;
      }
    }

    if (name === "cardType") return;

    if (name === "mobile" || name === "mobile2" || name === "mobile3") {
      const onlyNumbers = value.replace(/\D/g, "").slice(0, 7);
      const updatedInputs = { ...formInputsAdmin, [name]: onlyNumbers };
      dispatch(setFormInputsAdmin(updatedInputs));

      if (onlyNumbers && onlyNumbers.length !== 7) {
        setMobileErrorState(name, true);
      } else {
        setMobileErrorState(name, false);
      }
    } else if (name === "pin") {
      const rawValue = value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 7);
      const updatedInputs = { ...formInputsAdmin, [name]: rawValue };
      dispatch(setFormInputsAdmin(updatedInputs));

      if (rawValue.length === 7) {
        const hasLetters = /[A-Z]/.test(rawValue);
        const hasNumbers = /[0-9]/.test(rawValue);
        setErrorState('finError', !(hasLetters && hasNumbers));
      } else {
        setErrorState('finError', true);
      }
    } else if (name === "gender") {
      const updatedInputs = { ...formInputsAdmin, [name]: value };
      dispatch(setFormInputsAdmin(updatedInputs));
      setErrorState('genderError', false);
    } else {
      const updatedInputs = { ...formInputsAdmin, [name]: value };
      dispatch(setFormInputsAdmin(updatedInputs));
    }
  };

  const handleGenderBlur = () => {
    if (!formInputsAdmin.gender) {
      setErrorState('genderError', true);
    }
  };

  function convertRussianToAzerbaijani(input) {
    if (!input) return '';

    const cyrillicToLatin = {
      а: "a", б: "b", в: "v", г: "q", д: "d", е: "e", ё: "e", ж: "j",
      з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o",
      п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "x", ц: "ts",
      ч: "ç", ш: "ş", щ: "ş", ъ: "", ы: "ı", ь: "", э: "e", ю: "ü", я: "yə",
      А: "A", Б: "B", В: "V", Г: "Q", Д: "D", Е: "E", Ё: "E", Ж: "J",
      З: "Z", И: "İ", Й: "Y", К: "K", Л: "L", М: "M", Н: "N", О: "O",
      П: "P", Р: "R", С: "S", Т: "T", У: "U", Ф: "F", Х: "X", Ц: "Ts",
      Ч: "Ç", Ш: "Ş", Щ: "Ş", Ъ: "", Ы: "I", Ь: "", Э: "E", Ю: "Ü", Я: "Yə"
    };

    const specialCharsMap = {
      ı: "I", i: "İ", ç: "Ç", ü: "Ü", ö: "Ö", ğ: "Ğ", ə: "Ə"
    };

    return input
      .split("")
      .map((char) => specialCharsMap[char] || cyrillicToLatin[char] || char)
      .join("");
  }

  const handleSubmit2 = async (e) => {
    e.preventDefault();
    if (localLoading) return;

    setErrorState('showErrors', true);

    let hasErrors = false;

    const mobileValidation = {
      mobile: !formInputsAdmin.mobile || formInputsAdmin.mobile.length !== 7,
      mobile2: formInputsAdmin.mobile2 && formInputsAdmin.mobile2.length !== 7,
      mobile3: formInputsAdmin.mobile3 && formInputsAdmin.mobile3.length !== 7
    };

    if (mobileValidation.mobile || mobileValidation.mobile2 || mobileValidation.mobile3) {
      setErrorState('mobileErrors', mobileValidation);
      hasErrors = true;
    }

    const requiredFields = formInputsAdmin.cardType === "CLASSIC"
      ? ["name", "surname", "cardType", "groupCode", "birthday", "mobile", "address", "city", "pin"]
      : ["name", "surname", "cardType", "groupCode", "birthday", "mobile", "address", "city"];

    requiredFields.forEach((field) => {
      if (field === "name" && (!formInputsAdmin[field] || !formInputsAdmin[field].trim())) {
        setErrorState('nameError', true);
        hasErrors = true;
      }
      if (field === "surname" && (!formInputsAdmin[field] || !formInputsAdmin[field].trim())) {
        setErrorState('surnameError', true);
        hasErrors = true;
      }
      if (field === "address" && (!formInputsAdmin[field] || !formInputsAdmin[field].trim())) {
        setErrorState('addressError', true);
        hasErrors = true;
      }
      if (field === "birthday" && !formInputsAdmin[field]) {
        setErrorState('birthdayError', true);
        hasErrors = true;
      }
      if (field === "city" && (!formInputsAdmin[field] || formInputsAdmin[field] === 'ŞƏHƏR')) {
        setErrorState('cityError', true);
        hasErrors = true;
      }
    });

    if (formInputsAdmin.cardType === "CLASSIC") {
      const hasLetters = /[A-Z]/.test(formInputsAdmin.pin);
      const hasNumbers = /[0-9]/.test(formInputsAdmin.pin);
      const isFinValid = formInputsAdmin.pin &&
        formInputsAdmin.pin.length === 7 &&
        hasLetters &&
        hasNumbers;

      if (!isFinValid) {
        setErrorState('finError', true);
        hasErrors = true;
      }
    }

    if (!formInputsAdmin.gender) {
      setErrorState('genderError', true);
      hasErrors = true;
    }

    if (formInputsAdmin.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formInputsAdmin.email)) {
      setErrorState('emailError', true);
      hasErrors = true;
    }

    if (hasErrors) {
      return;
    }

    setLocalLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const processedName = formInputsAdmin.name;
      const processedSurname = formInputsAdmin.surname;

      const filteredFormInputs = {
        name: convertRussianToAzerbaijani(processedName),
        surname: convertRussianToAzerbaijani(processedSurname),
        cardType: formInputsAdmin.cardType,
        groupCode: formInputsAdmin.groupCode,
        birthday: formInputsAdmin.birthday,
        mobile: "994" + formInputsAdmin.mobileIndex + formInputsAdmin.mobile,
        city: formInputsAdmin.city,
        address: formInputsAdmin.address,
        gender: formInputsAdmin.gender,
      };

      if (formInputsAdmin.cardType === "CLASSIC") {
        filteredFormInputs.pin = formInputsAdmin.pin.toUpperCase();
      }

      filteredFormInputs.mobile2 = formInputsAdmin.mobile2
        ? "994" + formInputsAdmin.mobileIndex2 + formInputsAdmin.mobile2
        : "";

      filteredFormInputs.mobile3 = formInputsAdmin.mobile3
        ? "994" + formInputsAdmin.mobileIndex3 + formInputsAdmin.mobile3
        : "";

      filteredFormInputs.email = formInputsAdmin.email || "";

      const adminToken = localStorage.getItem("admin_access_token");

      await dispatch(
        UpdateCustomerForAdmin([
          { ...filteredFormInputs, cardNo: formInputsAdmin.cardNo },
          adminToken,
        ])
      );

      setIsSubmit(true);
      setIsUserEditVisible(true);
      resetAllErrors();
    } finally {
      setLocalLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (localLoading) return;

    setLocalLoading(true);
    resetAllErrors();
    setIsSearched(false);

    try {
      if (searchCard.trim() === "") {
        setErrorState('showEmptyError', true);
        return;
      }
      setErrorState('showEmptyError', false);
      const adminToken = localStorage.getItem("admin_access_token");
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const res = await dispatch(
        GetCustomerDetailsForAdmin([searchCard, adminToken])
      );

      if (
        res.payload == "Kart nömrəsi mövcud deyil." ||
        res.payload == "Номер карты не существует." ||
        res.payload == "Card number does not exist."
      ) {
        setIsCardFind(false);
        setIsUserEditVisible(false);
        setTimeout(() => {
          setIsCardFind(true);
        }, 5000);
      } else {
        setIsSubmit(true);
        setIsCardFind(true);
        setIsUserEditVisible(true);
      }
    } finally {
      setLocalLoading(false);
    }
  };

  const getSearchBorderColor = () => {
    if (isSearchFocused && !searchCard) {
      return "1px solid red";
    }
    return "";
  };

  const handleModalClose = () => {
    dispatch(setIsEdit(false));
    setIsUserEditVisible(false);
    setSearchCard("");
    dispatch(resetFormInputsAdmin());
    resetAllErrors();
    setIsSubmit(false);
    setIsSearched(false);
  };

  const getCardTypeDisplayValue = (cardType) => {
    return cardType === "SIMPLE" ? "Standart" :
      cardType === "CLASSIC" ? "Klassik" :
        cardType;
  };

  return (
    <>
      <div className={styles.userProfileBox}>
        <FormHeader headingText="Müştəri Profili" />
        <div className={styles.userProfile}>
          <div className={styles.outline_div}></div>
          <div className={styles.userProfileTop}>
            <form
              className={styles.form}
              onSubmit={(e) => {
                handleSubmit(e);
              }}
            >
              <div
                style={{
                  border:
                    showEmptyError || (isSearched && !isCardFind)
                      ? "1px solid red"
                      : !searchCard
                        ? "1px solid #ccc"
                        : isSearched && isCardFind
                          ? "1px solid #ccc"
                          : "1px solid orange",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  padding: "0 10px",
                  marginBottom: !isCardFind || showEmptyError ? "0" : "24px",
                }}
              >
                <button
                  type="submit"
                  disabled={localLoading}
                  style={{
                    cursor: localLoading ? "not-allowed" : "pointer",
                    background: "none",
                    border: "none",
                    borderLeft: "1px solid #ccc",
                    outline: "none",
                    padding: "4px 0 4px 4px",
                    marginRight: "8px",
                  }}
                  onClick={() => setIsSearched(true)}
                >
                  <IoSearchOutline size={18} />
                </button>

                <input
                  type="tel"
                  value={searchCard}
                  onChange={(e) => {
                    const onlyNumbers = e.target.value.replace(/\D/g, "");
                    setSearchCard(onlyNumbers);
                    setIsSearched(false);
                    resetAllErrors();
                    if (onlyNumbers === "") {
                      dispatch(resetFormInputsAdmin());
                      setIsUserEditVisible(false);
                      resetAllErrors();
                    }
                  }}
                  placeholder="Kart nömrəsini axtarın"
                  disabled={localLoading}
                  style={{
                    border: "none",
                    outline: "none",
                    width: "100%",
                    padding: "8px 0",
                    background: "transparent",
                    borderRadius: "4px",
                  }}
                />
              </div>

              {showEmptyError && (
                <small
                  style={{
                    color: "red",
                    fontSize: "12px",
                    marginTop: "4px",
                    display: "block",
                  }}
                >
                  <i>Kart nömrəsini daxil edin</i>
                </small>
              )}

              {!isCardFind && searchCard && isSearched && (
                <div className={styles.errormes}>
                  <span>Kart nömrəsi mövcud deyil</span>
                  <span
                    style={{ fontSize: "18px", cursor: "pointer" }}
                    onClick={() => {
                      setIsCardFind(true);
                      setSearchCard("");
                    }}
                  >
                    ✕
                  </span>
                </div>
              )}

              {formInputsAdmin?.ozCode4 && isCardFind && (
                <div
                  className={
                    formInputsAdmin.ozCode5.startsWith("2023")
                      ? styles.ozCode52023
                      : styles.ozCode52003
                  }
                >
                  <img src="/usertrasfericon.svg" alt="icon" />
                  {formInputsAdmin.ozCode5}
                </div>
              )}
            </form>

            {!formInputsAdmin?.ozCode4 && isUserEditVisible && (
              <h1 className={styles.userProfiletitle}>Müştəri Məlumatları</h1>
            )}
          </div>
          {isUserEditVisible && (
            <form
              className={styles.userForm}
              onSubmit={handleSubmit2}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                }
              }}
            >
              {formInputsAdmin.cardType == "SIMPLE" ? (
                <>
                  {isSubmit && (
                    <div className={styles.inputRow}>
                      <div className={styles.inputContainer} style={{ position: "relative",}}>
                        <CustomFormInput
                          id="cardType"
                          name="cardType"
                          label="Kart növü"
                          value={getCardTypeDisplayValue(formInputsAdmin.cardType)}
                          onChange={() => { }}
                          readOnly
                          inputProps={{
                            style: {
                              backgroundColor: "#F04438",
                              cursor: "default",
                              pointerEvents: "none",
                             backgroundColor:"#f5f5f5"
                            },
                          }}
                        />
                        <div
                          style={{
                            position: "absolute",
                            inset: 0,
                            zIndex: 10,
                            cursor: "default",
                            pointerEvents: "auto",
                            backgroundColor: "transparent",
                            
                          }}
                        />
                      </div>

                      <div className={styles.inputContainer}>
                        <CustomFormInput
                          id="groupCode"
                          name="groupCode"
                          label="Qrup kodu"
                          value={formInputsAdmin.groupCode || ''}
                          onChange={() => { }}
                          readOnly
                          disabled
                          inputProps={{
                            style: {
                              backgroundColor: "#f5f5f5",
                              cursor: "default",
                            },
                          }}
                        />
                      </div>
                    </div>
                  )}
                  <div className={styles.inputRow}>
                    <div className={styles.inputContainer}>
                      <CustomFormInput
                        id="name"
                        name="name"
                        label="Ad"
                        value={formInputsAdmin.name}
                        onChange={(e) => {
                          const raw = e.target.value;
                          const modified = raw
                            .replace(/i/g, "İ")
                            .replace(/ı/g, "I");
                          const event = {
                            target: {
                              name: "name",
                              value: modified,
                            },
                          };
                          handleChange(event);
                        }}
                        error={nameError}
                        errorMessage="Adı daxil edin"
                        placeholder="Ad"
                        required
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                          }
                        }}
                      />
                    </div>

                    <div className={styles.inputContainer}>
                      <CustomFormInput
                        id="surname"
                        name="surname"
                        label="Soyad"
                        value={formInputsAdmin.surname}
                        onChange={(e) => {
                          const raw = e.target.value;
                          const modified = raw
                            .replace(/i/g, "İ")
                            .replace(/ı/g, "I");
                          const event = {
                            target: {
                              name: "surname",
                              value: modified,
                            },
                          };
                          handleChange(event);
                        }}
                        error={surnameError}
                        errorMessage="Soyadı daxil edin"
                        placeholder="Soyad"
                        required
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                          }
                        }}
                      />
                    </div>
                  </div>

                  <div className={styles.inputRow}>
                    <div className={styles.inputContainer}>
                      <CustomDateInput
                        id="birthday"
                        name="birthday"
                        label="Doğum tarixi"
                        value={formInputsAdmin.birthday}
                        onChange={handleChange}
                        error={birthdayError}
                        errorMessage="Doğum tarixini daxil edin"
                        placeholder="gg/aa/il"
                        required
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                          }
                        }}
                      />
                    </div>

                    <div className={styles.inputContainer}>
                      <CustomPhoneInput
                        name="mobile"
                        label="Mobil nömrə"
                        value={formInputsAdmin.mobile}
                        onChange={handleChange}
                        error={showErrors && (mobileErrors.mobile || (formInputsAdmin.mobile && formInputsAdmin.mobile.length !== 7))}

                        errorMessage={
                          !formInputsAdmin.mobile
                            ? "Mobil nömrəni daxil edin"
                            : mobileErrors.mobile
                              ? "Mobil nömrə mövcud deyil"
                              : ""
                        }
                        placeholder="Mobil nömrə"
                        indexValue={formInputsAdmin.mobileIndex}
                        indexChange={handleChange}
                        indexName="mobileIndex"
                        required
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                          }
                        }}
                      />


                    </div>
                  </div>

                  <div className={styles.inputRow}>
                    <div className={styles.inputContainer}>
                      <CustomPhoneInput
                        name="mobile2"
                        label="Mobil nömrə 2"
                        value={formInputsAdmin.mobile2}
                        onChange={handleChange}
                        error={showErrors && (mobileErrors.mobile2 || (formInputsAdmin.mobile2 && formInputsAdmin.mobile2.length !== 7))}
                        errorMessage={
                          formInputsAdmin.mobile2 && formInputsAdmin.mobile2.length !== 7
                            ? "Mobil nömrə mövcud deyil"
                            : "Mobil nömrə mövcud deyil"
                        }
                        placeholder="Mobil nömrə 2"
                        indexValue={formInputsAdmin.mobileIndex2}
                        indexChange={handleChange}
                        indexName="mobileIndex2"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                          }
                        }}
                      />
                    </div>
                    <div className={styles.inputContainer}>
                      <CustomPhoneInput
                        id="mobile3"
                        name="mobile3"
                        label="Mobil nömrə 3"
                        value={formInputsAdmin.mobile3}
                        onChange={handleChange}
                        error={showErrors && (mobileErrors.mobile3 || (formInputsAdmin.mobile3 && formInputsAdmin.mobile3.length !== 7))}
                        errorMessage={
                          formInputsAdmin.mobile3 && formInputsAdmin.mobile3.length !== 7
                            ? "Mobil nömrə mövcud deyil"
                            : "Mobil nömrə mövcud deyil"
                        }
                        placeholder="Mobil nömrə 3"
                        indexValue={formInputsAdmin.mobileIndex3}
                        indexChange={handleChange}
                        indexName="mobileIndex3"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                          }
                        }}
                      />
                    </div>
                  </div>

                  <div className={styles.inputRow}>
                    <div className={styles.inputContainer}>
                      <CustomSelect
                        value={formInputsAdmin.city}
                        onChange={handleChange}
                        label="Şəhər"
                        name="city"
                        errorMessage="Şəhəri seçin"
                        error={cityError}
                        placeholder="Şəhər"
                        required
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                          }
                        }}
                      />
                    </div>
                    <div className={styles.inputContainer}>
                      <CustomFormInput
                        id="address"
                        name="address"
                        label="Ünvan"
                        value={formInputsAdmin.address}
                        onChange={handleChange}
                        error={addressError}
                        errorMessage="Ünvanı daxil edin"
                        placeholder="Ünvan"
                        required
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                          }
                        }}
                      />
                    </div>
                  </div>

                  <CustomFormInput
                    id="email"
                    name="email"
                    label="E-poçt"
                    value={formInputsAdmin.email}
                    onChange={handleChange}
                    error={emailError}
                    errorMessage="Daxil etdiyiniz e-poçt yanlışdır"
                    placeholder="E-poçt ünvanı"
                    inputMode="email"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                      }
                    }}
                  />

                  <div className={`${styles.inputContainer} ${styles.fullWidth}`}>
                    <CustomRadio
                      id="gender"
                      name="gender"
                      value={formInputsAdmin.gender}
                      onChange={handleChange}
                      onBlur={handleGenderBlur}
                      error={genderError}
                      errorMessage="Cinsiyyəti seçin"
                      required
                    />
                  </div>
                </>
              ) : (
                <>
                  {isSubmit && (
                    <div className={styles.inputRow}>
                      <div className={styles.inputContainer} style={{ position: "relative" }}>
                        <CustomFormInput
                          id="cardType"
                          name="cardType"
                          label="Kart növü"
                          value={getCardTypeDisplayValue(formInputsAdmin.cardType)}
                          onChange={() => { }}
                          readOnly
                          inputProps={{
                            style: {
                              backgroundColor: "#F04438",
                              pointerEvents: "none",
                              cursor: "default",
                            },
                          }}
                        />
                        <div
                          style={{
                            position: "absolute",
                            inset: 0,
                            zIndex: 10,
                            backgroundColor: "transparent",
                            pointerEvents: "auto",
                            cursor: "default",
                          }}
                        />
                      </div>
                      <div className={styles.inputContainer}>
                        <CustomFormInput
                          id="groupCode"
                          name="groupCode"
                          label="Qrup kodu"
                          value={formInputsAdmin.groupCode || ''}
                          onChange={() => { }}
                          readOnly
                          disabled
                          inputProps={{
                            style: {
                              backgroundColor: "#f5f5f5",
                              cursor: "not-allowed",
                            },
                          }}
                        />
                      </div>
                    </div>
                  )}
                  <div className={styles.inputRow}>
                    <div className={styles.inputContainer}>
                      <CustomFormInput
                        id="name"
                        name="name"
                        label="Ad"
                        value={formInputsAdmin.name}
                        onChange={(e) => {
                          const raw = e.target.value;
                          const modified = raw
                            .replace(/i/g, "İ")
                            .replace(/ı/g, "I");
                          const event = {
                            target: {
                              name: "name",
                              value: modified,
                            },
                          };
                          handleChange(event);
                        }}
                        error={nameError}
                        errorMessage="Adı daxil edin"
                        placeholder="Ad"
                        required
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                          }
                        }}
                      />
                    </div>

                    <div className={styles.inputContainer}>
                      <CustomFormInput
                        id="surname"
                        name="surname"
                        label="Soyad"
                        value={formInputsAdmin.surname}
                        onChange={(e) => {
                          const raw = e.target.value;
                          const modified = raw
                            .replace(/i/g, "İ")
                            .replace(/ı/g, "I");
                          const event = {
                            target: {
                              name: "surname",
                              value: modified,
                            },
                          };
                          handleChange(event);
                        }}
                        error={surnameError}
                        errorMessage="Soyadı daxil edin"
                        placeholder="Soyad"
                        required
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                          }
                        }}
                      />
                    </div>
                  </div>

                  <div className={styles.inputRow}>
                    <div className={styles.inputContainer}>
                      <div className={styles.inputWrapper}>
                        <CustomFormInput
                          id="pin"
                          name="pin"
                          label="FİN kod"
                          value={formInputsAdmin.pin || ""}
                          onChange={(e) => {
                            const rawValue = e.target.value
                              .toUpperCase()
                              .replace(/[^A-Z0-9]/g, "")
                              .replace(/O/g, "")
                              .slice(0, 7);

                            handleChange({
                              target: {
                                name: "pin",
                                value: rawValue,
                              },
                            });

                            if (rawValue.length === 0) {
                              setErrorState("finError", false);
                            } else if (rawValue.length === 7) {
                              const hasLetters = /[A-Z]/.test(rawValue);
                              const hasNumbers = /[0-9]/.test(rawValue);
                              setErrorState("finError", !(hasLetters && hasNumbers));
                            } else {
                              setErrorState("finError", true);
                            }
                          }}
                          error={finError}
                          // errorMessage={
                          //   finError ? "Daxil etdiyiniz FİN kod yanlışdır" : ""
                          // }
                          errorMessage={
                            !formInputsAdmin.pin
                              ? "FİN kodunuzu daxil edin"
                              : finError
                                ? "Daxil etdiyiniz FİN kod yanlışdır"
                                : ""
                          }

                          placeholder="FİN kod"
                          required
                          maxLength={7}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                            }
                          }}
                        />
                      </div>
                    </div>

                    <div className={styles.inputContainer}>
                      <div className={styles.inputWrapper}>
                        <CustomDateInput
                          id="birthday"
                          name="birthday"
                          label="Doğum tarixi"
                          value={formInputsAdmin.birthday}
                          onChange={handleChange}
                          error={birthdayError}
                          errorMessage="Doğum tarixini daxil edin"
                          placeholder="gg/aa/il"
                          required
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                            }
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className={styles.inputRow}>
                    <div className={styles.inputContainer}>
                      <CustomPhoneInput
                        name="mobile"
                        label="Mobil nömrə"
                        value={formInputsAdmin.mobile}
                        onChange={handleChange}
                        // error={
                        //   showErrors && (
                        //     !formInputsAdmin.mobile ||
                        //     (formInputsAdmin.mobile && mobileErrors.mobile)
                        //   )
                        // }
                        error={showErrors && (mobileErrors.mobile || (formInputsAdmin.mobile && formInputsAdmin.mobile.length !== 7))}
                        errorMessage={
                          !formInputsAdmin.mobile
                            ? "Mobil nömrəni daxil edin"
                            : mobileErrors.mobile
                              ? "Mobil nömrə mövcud deyil"
                              : ""
                        }

                        placeholder="Mobil nömrə"
                        indexValue={formInputsAdmin.mobileIndex}
                        indexChange={handleChange}
                        indexName="mobileIndex"
                        required
                        className={styles.classicPhoneInput}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                          }
                        }}
                      />


                    </div>
                    <div className={styles.inputContainer}>
                      <CustomPhoneInput
                        name="mobile2"
                        label="Mobil nömrə 2"
                        value={formInputsAdmin.mobile2}
                        onChange={handleChange}
                        error={showErrors && (mobileErrors.mobile2 || (formInputsAdmin.mobile2 && formInputsAdmin.mobile2.length !== 7))}
                        errorMessage={
                          formInputsAdmin.mobile2 && formInputsAdmin.mobile2.length !== 7
                            ? "Mobil nömrə mövcud deyil"
                            : "Mobil nömrə mövcud deyil"
                        }
                        placeholder="Mobil nömrə 2"
                        indexValue={formInputsAdmin.mobileIndex2}
                        indexChange={handleChange}
                        indexName="mobileIndex2"
                        className={styles.classicPhoneInput}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                          }
                        }}
                      />
                    </div>
                  </div>

                  <div className={styles.inputRow}>
                    <div className={styles.inputContainer}>
                      <CustomPhoneInput
                        id="mobile3"
                        name="mobile3"
                        label="Mobil nömrə 3"
                        value={formInputsAdmin.mobile3}
                        onChange={handleChange}
                        error={showErrors && (mobileErrors.mobile3 || (formInputsAdmin.mobile3 && formInputsAdmin.mobile3.length !== 7))}
                        errorMessage={
                          formInputsAdmin.mobile3 && formInputsAdmin.mobile3.length !== 7
                            ? "Mobil nömrə mövcud deyil"
                            : "Mobil nömrə mövcud deyil"
                        }
                        placeholder="Mobil nömrə 3"
                        indexValue={formInputsAdmin.mobileIndex3}
                        indexChange={handleChange}
                        indexName="mobileIndex3"
                        className={styles.classicPhoneInput}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                          }
                        }}
                      />
                    </div>

                    <div className={styles.inputContainer}>
                      <CustomSelect
                        value={formInputsAdmin.city}
                        onChange={handleChange}
                        label="Şəhər"
                        name="city"
                        errorMessage="Şəhəri seçin"
                        error={cityError}
                        placeholder="Şəhər"
                        required
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                          }
                        }}
                      />
                    </div>
                    <div className={styles.inputContainer}>
                      <CustomFormInput
                        id="address"
                        name="address"
                        label="Ünvan"
                        value={formInputsAdmin.address}
                        onChange={handleChange}
                        error={addressError}
                        errorMessage="Rayon, küçə daxil edin"
                        placeholder="Ünvan"
                        required
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                          }
                        }}
                      />
                    </div>
                    <div className={`${styles.inputContainer}`}>
                      <CustomFormInput
                        id="email"
                        name="email"
                        label="E-poçt"
                        value={formInputsAdmin.email}
                        onChange={handleChange}
                        error={emailError || (formInputsAdmin.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formInputsAdmin.email))}
                        errorMessage="Daxil etdiyiniz e-poçt yanlışdır"
                        placeholder="E-poçt ünvanı"
                        inputMode="email"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                          }
                        }}
                      />
                    </div>
                  </div>

                  <div className={`${styles.inputContainer} ${styles.fullWidth}`}>
                    <CustomRadio
                      id="gender"
                      name="gender"
                      value={formInputsAdmin.gender}
                      onChange={handleChange}
                      onBlur={handleGenderBlur}
                      error={genderError}
                      errorMessage="Cinsiyyəti seçin"
                      required
                    />
                  </div>
                </>
              )}

              <FormFooter loading={localLoading} />
            </form>
          )}
        </div>
        <AdminSuccessModal
          open={isEditTrue}
          handleClose={handleModalClose}
          handleOkay={handleModalClose}
        />
      </div>
      <SimpleBackdrop loading={localLoading} />
    </>
  );
};

export default UserProfile;