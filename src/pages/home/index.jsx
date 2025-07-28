
// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { useTranslation } from 'react-i18next';
// import { isAndroid, isIOS, isWindows, isMacOs } from 'react-device-detect';

// import CustomFormInput from '../../components/custom-form-input';
// import CustomForm from '../../components/custom-form';
// import Header from '../../components/header';
// import AddWalletPopup from '../../components/add-wallet';
// import ClassicCardPopup from '../../components/classic-card';
// import SimpleBackdrop from '../../components/loader';
// import CustomSelect from '../../components/custom-select';
// import CustomDateInput from '../../components/custom-date-input';
// import CustomPhoneInput from '../../components/custom-phone-input';
// import CustomRadio from '../../components/custom-radio';
// import SearchForm from '../../components/search-form';
// import Footer from '../../components/footer';
// import OtpPopup from '../../components/otp';
// import WrongNumberPopup from '../../components/wrong-number';
// import InfoChanged from '../../components/info-changed';

// import {
//   setFormInputs,
//   resetFormInputs,
//   setErrors,
//   setAddWalletPopup,
//   setOs,
//   setClassicCardPopup,
//   setClassicCardForm,
//   setOtp,
//   setWrongNumberPopup,
//   setOtpScreen,
//   setOtpError,
//   setInfoChangedPopup,
// } from '../../redux/reducers/homeSlice';
// import {
//   AppleWalletGetLink,
//   SendOtp,
//   GoogleWalletGetLink,
//   CreateCustomerWithOtpVerification,
//   UpdateCustomerWithOtpVerification,
//   GetCustomerDetailsWithOtpVerification,
// } from '../../redux/actions/homeAction';
// import { resetStates } from '../../redux/reset';

// import '../../pages/home/test.css';
// import styles from './style.module.scss';

// const Home = () => {
//   const { t, i18n } = useTranslation();
//   const dispatch = useDispatch();

//   const {
//     formInputs,
//     errors,
//     addWalletPopup,
//     os,
//     loading,
//     currentCard,
//     classicCardPopup,
//     classicCardForm,
//     otpScreen,
//     otp,
//     wrongNumberPopup,
//     infoChangedPopup,
//     searchInput,
//     otpError,
//   } = useSelector((store) => store.home);
//   useEffect(() => {
//     let newOs = 'Unknown OS';
//     if (isAndroid) newOs = 'Android';
//     if (isIOS) newOs = 'iOS';
//     if (isWindows) newOs = 'Windows';
//     if (isMacOs) newOs = 'MacOS';
//     dispatch(setOs(newOs));
//   }, [dispatch]);

//   const handleChangeFormInputValue = (e) => {

//     const { name, value } = e.target;

//     if (name === 'pin') {
//       const rawValue = value.toUpperCase()
//         .replace(/[^A-Z0-9]/g, '')
//         .replace(/O/gi, '')
//         .slice(0, 7);

//       const updatedInputs = { ...formInputs, [name]: rawValue };
//       dispatch(setFormInputs(updatedInputs));

//       if (errors.pin) {
//         dispatch(setErrors({ ...errors, pin: 0 }));
//       }
//       return;
//     }

//     if (name === 'name' || name === 'surname') {
//       // const regex = /^[\u0041-\u005A\u0061-\u007A\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF\u0100-\u017F\u0180-\u024F\u0250-\u02AF\u0131\u0130\u015E\u015F\u011E\u011F\u00E7\u00C7\u0020]+$/;
//       const regex = /^[\p{L}\s'-]+$/u;

//       let processedValue = '';
//       for (let i = 0; i < value.length; i++) {
//         const char = value[i];
//         if (regex.test(char)) {
//           processedValue += char;
//         }
//       }

//       processedValue = processedValue
//         .replace(/ı/g, "I")
//         .replace(/i/g, "İ")
//         .toUpperCase();

//       const updatedInputs = { ...formInputs, [name]: processedValue };
//       dispatch(setFormInputs(updatedInputs));
//     } else {
//       const updatedInputs = { ...formInputs, [name]: value };
//       dispatch(setFormInputs(updatedInputs));
//     }

//     if (errors[name]) {
//       dispatch(setErrors({ ...errors, [name]: 0 }));
//     }
//   };

//   const validateForm = (formInputs, classicCardForm) => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     const nameRegex = (str) => /^[\p{L}\s]+$/u.test(str);

//     return {
//       name: formInputs.name.length === 0 ? 1 : !nameRegex(formInputs.name) ? 2 : 0,
//       surname: formInputs.surname.length === 0 ? 1 : !nameRegex(formInputs.surname) ? 2 : 0,
//       pin: classicCardForm
//         ? formInputs.pin.length === 0
//           ? 1
//           : formInputs.pin.length !== 7
//             ? 2
//             : !(/[A-Z]/.test(formInputs.pin) && /[0-9]/.test(formInputs.pin))
//               ? 3
//               : 0
//         : 0,
//       birthday: (formInputs.birthday ?? '').length === 0,
//       mobile: formInputs.mobile.length === 0
//         ? 1
//         : formInputs.mobile.length !== 7
//           ? 2
//           : 0,
//       city: formInputs.city.length === 0 || formInputs.city === 'ŞƏHƏR',
//       address: formInputs.address.length === 0 && !classicCardForm,
//       email: !emailRegex.test(formInputs.email) && formInputs.email !== '',
//       gender: !formInputs.gender,
//     };
//   };

//   const handleSubmitForm = () => {
//     const newErrors = validateForm(formInputs, classicCardForm);
//     dispatch(setErrors(newErrors));

//     for (const key in newErrors) {
//       if (newErrors[key]) {
//         return;
//       }
//     }

//     const otpMobileNumber = `994${formInputs.mobileIndex}${formInputs.mobile}`;
//     const methodAfterVerify =
//       (currentCard.cardNo && currentCard.cardType === 'SIMPLE' && !classicCardForm) ||
//         (currentCard.cardNo && currentCard.cardType === 'CLASSIC')
//         ? 2
//         : 1;

//     dispatch(
//       SendOtp([
//         {
//           msisdn: otpMobileNumber,
//           type:
//             (currentCard.cardNo && currentCard.cardType === 'SIMPLE' && !classicCardForm) ||
//               (currentCard.cardNo && currentCard.cardType === 'CLASSIC')
//               ? 'SAVE_INFORMATION'
//               : 'REGISTER',
//         },
//         methodAfterVerify,
//       ])
//     );
//   };

//   const sendOtpForDigitalCardActivation = () => {
//     const newErrors = validateForm(formInputs, classicCardForm);
//     dispatch(setErrors(newErrors));

//     for (const key in newErrors) {
//       if (newErrors[key]) {
//         return;
//       }
//     }

//     const otpMobileNumber = `994${formInputs.mobileIndex}${formInputs.mobile}`;
//     const methodAfterVerify = currentCard.canBeChangedToOnlineCard ? 5 : 4;

//     dispatch(
//       SendOtp([
//         {
//           msisdn: otpMobileNumber,
//           type: 'ACTIVATE_DIGITAL_CARD',
//         },
//         methodAfterVerify,
//       ])
//     );
//   };

//   // const replaceTurkishI = (text) => {
//   //   return text
//   //     .toUpperCase()
//   //     .replace(/[Iİ]/g, (match) =>
//   //       (i18n.language ?? '').slice(0, 2).toLowerCase() === 'az'
//   //         ? match === 'I'
//   //           ? 'I'
//   //           : 'İ'
//   //         : match === 'İ'
//   //           ? 'İ'
//   //           : 'I'
//   //     );
//   // };
//   const replaceTurkishI = (text) => {
//     return text
//       .toUpperCase()
//       .replace(/[Iİ]/g, (match) =>
//         (i18n.language ?? '').slice(0, 2).toLowerCase() === 'az'
//           ? match === 'I'
//             ? 'I'
//             : 'İ'
//           : match === 'İ'
//             ? 'İ'
//             : 'I'
//       );
//   };

//   const convertRussianToAzerbaijani = (input) => {
//     const cyrillicToLatin = {
//       а: 'a', б: 'b', в: 'v', г: 'q', д: 'd', е: 'e', ё: 'e', ж: 'j', з: 'z',
//       и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r',
//       с: 's', т: 't', у: 'u', ф: 'f', х: 'x', ц: 'ts', ч: 'ç', ш: 'ş', щ: 'ş',
//       ъ: '', ы: 'ı', ь: '', э: 'e', ю: 'ü', я: 'yə',
//       А: 'A', Б: 'B', В: 'V', Г: 'Q', Д: 'D', Е: 'E', Ё: 'E', Ж: 'J', З: 'Z',
//       И: 'İ', Й: 'Y', К: 'K', Л: 'L', М: 'M', Н: 'N', О: 'O', П: 'P', Р: 'R',
//       С: 'S', Т: 'T', У: 'U', Ф: 'F', Х: 'X', Ц: 'Ts', Ч: 'Ç', Ш: 'Ş', Щ: 'Ş',
//       Ъ: '', Ы: 'I', Ь: '', Э: 'E', Ю: 'Ü', Я: 'Yə',
//     };

//     return input
//       .split('')
//       .map((char) => cyrillicToLatin[char] || char)
//       .join('');
//   };

//   const CreateCard = async () => {
//     const filteredFormInputs = {
//       cardType: classicCardForm ? 'CLASSIC' : 'SIMPLE',
//       ...((classicCardForm || currentCard.canBeChangedToOnlineCard) && {
//         cardNo: currentCard.cardNo,
//       }),
//       name: convertRussianToAzerbaijani(replaceTurkishI(formInputs.name)),
//       surname: convertRussianToAzerbaijani(replaceTurkishI(formInputs.surname)),
//       ...(classicCardForm && {
//         pin: formInputs.pin.toUpperCase().replace(/I/g, 'İ'),
//       }),
//       birthday: formInputs.birthday,
//       mobile: `994${formInputs.mobileIndex}${formInputs.mobile}`,
//       city: formInputs.city,
//       address: convertRussianToAzerbaijani(formInputs.address),
//       email: formInputs.email,
//       gender: formInputs.gender,
//       ...(currentCard?.canBeChangedToOnlineCard && {
//         canBeChangedToOnlineCard: true,
//       }),
//     };

//     const otpMobileNumber = `994${formInputs.mobileIndex}${formInputs.mobile}`;
//     const otpData = {
//       msisdn: otpMobileNumber,
//       otp: otp,
//     };

//     dispatch(CreateCustomerWithOtpVerification([filteredFormInputs, otpData]));
//   };

//   const UpdateCard = async () => {
//     const filteredFormInputs = {
//       name: convertRussianToAzerbaijani(replaceTurkishI(formInputs.name)),
//       surname: convertRussianToAzerbaijani(replaceTurkishI(formInputs.surname)),
//       ...(classicCardForm && {
//         pin: formInputs.pin.toUpperCase().replace(/I/g, 'İ'),
//       }),
//       birthday: formInputs.birthday,
//       mobile: `994${formInputs.mobileIndex}${formInputs.mobile}`,
//       city: formInputs.city,
//       address: convertRussianToAzerbaijani(formInputs.address),
//       email: formInputs.email,
//       gender: formInputs.gender,
//     };

//     const otpMobileNumber = `994${formInputs.mobileIndex}${formInputs.mobile}`;
//     const otpData = {
//       msisdn: otpMobileNumber,
//       otp: otp,
//     };

//     dispatch(
//       UpdateCustomerWithOtpVerification([
//         { ...filteredFormInputs, cardNo: currentCard.cardNo },
//         otpData,
//       ])
//     );
//   };

//   const handleCloseAddWalletPopup = () => {
//     dispatch(setAddWalletPopup(false));
//     dispatch(resetStates());
//   };

//   const handleCloseClassicCardPopup = () => {
//     dispatch(setClassicCardPopup(false));
//   };

//   const handleOtpChange = (updater) => {
//     const newValue = typeof updater === 'function' ? updater(otp) : updater;
//     dispatch(setOtp(newValue));
//   };

//   const handleChangeWrongNumberPopup = (value) => {
//     dispatch(setWrongNumberPopup(value));
//   };

//   const resendCode = () => {
//     const otpMobileNumber = `994${formInputs.mobileIndex}${formInputs.mobile}`;
//     const type =
//       otpScreen === 1 ? 'REGISTER' :
//         otpScreen === 2 ? 'SAVE_INFORMATION' :
//           otpScreen === 5 || otpScreen === 4 ? 'ACTIVATE_DIGITAL_CARD' : 'GET_INFORMATION';

//     dispatch(SendOtp([{ msisdn: otpMobileNumber, type }, otpScreen]));
//   };

//   const SearchCard = () => {
//     const otpMobileNumber = `994${formInputs.mobileIndex}${formInputs.mobile}`;
//     const otpData = {
//       msisdn: otpMobileNumber,
//       otp: otp,
//     };

//     dispatch(GetCustomerDetailsWithOtpVerification([searchInput, otpData]));
//   };

//   const handleWrongNumberPopupOk = () => {
//     handleChangeWrongNumberPopup(false);
//     dispatch(setOtpScreen(false));
//     dispatch(setOtp(''));
//     dispatch(setOtpError({}));
//   };

//   return (
//     <>
//       <main className={styles.wrapper}>
//         <div>
//           <Header reset={() => dispatch(resetStates())} />
//           {otpScreen ? (
//             <OtpPopup
//               otp={otp}
//               otpError={otpError}
//               resendCode={resendCode}
//               loading={loading}
//               disabled={
//                 loading ||
//                 addWalletPopup ||
//                 classicCardPopup ||
//                 String(otp ?? '').length !== 6
//               }
//               setOtp={handleOtpChange}
//               onSubmit={
//                 otpScreen === 1 || otpScreen === 5
//                   ? CreateCard
//                   : otpScreen === 2 || otpScreen === 4
//                     ? UpdateCard
//                     : SearchCard
//               }
//               mobileNumber={
//                 `994 ${formInputs.mobileIndex ?? ''} ${formInputs.mobile ?? ''}`
//               }
//               openWrongNumberPopup={() => handleChangeWrongNumberPopup(true)}
//             />
//           ) : (
//             <>
//               <SearchForm />
//               <CustomForm
//                 onSubmit={handleSubmitForm}
//                 disabled={loading || addWalletPopup || classicCardPopup}
//                 handleClear={() => dispatch(resetFormInputs())}
//                 currentCard={currentCard}
//                 updateCard={
//                   (currentCard?.cardNo &&
//                     currentCard?.cardType === 'SIMPLE' &&
//                     !classicCardForm) ||
//                   (currentCard?.cardNo && currentCard?.cardType === 'CLASSIC')
//                 }
//                 canBeChangedToOnlineCard={
//                   currentCard?.cardNo &&
//                   !(currentCard?.cardType === 'SIMPLE' && classicCardForm)
//                 }
//                 sendOtpForDigitalCardActivation={sendOtpForDigitalCardActivation}
//               >
//                 <CustomFormInput
//                   value={formInputs.name}
//                   onChange={handleChangeFormInputValue}
//                   label={t('name')}
//                   name="name"
//                   error={errors.name}
//                   errorMessage={
//                     errors.name === 1 ? t('enter_your_name') : t('name_is_wrong')
//                   }
//                   placeholder={t('your_name')}
//                   required
//                   style={{ textTransform: 'uppercase' }}
//                   onKeyDown={(e) => {

//                     if (e.key === 'Enter') {
//                       e.preventDefault();
//                     }
//                   }}
//                 />
//                 <CustomFormInput
//                   value={formInputs.surname}
//                   onChange={handleChangeFormInputValue}
//                   label={t('surname')}
//                   name="surname"
//                   error={errors.surname}
//                   errorMessage={
//                     errors.surname === 1
//                       ? t('enter_your_surname')
//                       : t('surname_is_wrong')
//                   }
//                   placeholder={t('your_surname')}
//                   required
//                   style={{ textTransform: 'uppercase' }}
//                   onKeyDown={(e) => {

//                     if (e.key === 'Enter') {
//                       e.preventDefault();
//                     }
//                   }}
//                 />
//                 {classicCardForm && (
//                   // <CustomFormInput
//                   //   value={formInputs.pin || ''}
//                   //   onChange={handleChangeFormInputValue}
//                   //   label={t('FİN kod')}
//                   //   name="pin"
//                   //   placeholder={t('FİN kodunuz')}
//                   //   error={errors.pin}
//                   //   errorMessage={
//                   //     errors.pin === 1
//                   //       ? t('FİN kodunuzu daxil edin')
//                   //       : errors.pin === 2
//                   //         ? t('Daxil etdiyiniz FİN kod yanlışdır')
//                   //         : t('Daxil etdiyiniz FİN kod yanlışdır')
//                   //   }
//                   //   required
//                   //   maxLength={7}
//                   //   onKeyDown={(e) => {

//                   //     if (e.key === 'Enter') {
//                   //       e.preventDefault();
//                   //     }
//                   //   }}
//                   // />
//                      <CustomFormInput
//                     value={formInputs.pin}
//                     onChange={handleChangeFormInputValue}
//                     label={t("personal_number")}
//                     name="pin"
//                     placeholder={t("your_personal_number")}
//                     error={errors.pin}
//                     errorMessage={
//                       errors.pin === 1
//                         ? t("enter_your_personal_number")
//                         : t("pin_not_found")
//                     }
//                     required
//                   />
//                 )}
//                 <CustomDateInput
//                   value={formInputs.birthday}
//                   onChange={handleChangeFormInputValue}
//                   label={t('birth_date')}
//                   name="birthday"
//                   placeholder={t('dd/mm/yyyy')}
//                   error={errors.birthday}
//                   errorMessage={t('enter_your_birth_date')}
//                   required
//                   onKeyDown={(e) => {

//                     if (e.key === 'Enter') {
//                       e.preventDefault();
//                     }
//                   }}
//                 />
//                 <CustomPhoneInput
//                   value={formInputs.mobile}
//                   onChange={handleChangeFormInputValue}
//                   indexValue={formInputs.mobileIndex}
//                   indexChange={handleChangeFormInputValue}
//                   label={t('mobile_number')}
//                   name="mobile"
//                   indexName="mobileIndex"
//                   placeholder=""
//                   error={errors.mobile}
//                   errorMessage={
//                     errors.mobile === 1
//                       ? t('enter_your_mobile_number')
//                       : t('mobile_number_not_exist')
//                   }
//                   onKeyDown={(e) => {

//                     if (e.key === 'Enter') {
//                       e.preventDefault();
//                     }
//                   }}
//                   required
//                 />
//                 <CustomSelect
//                   value={formInputs.city}
//                   onChange={handleChangeFormInputValue}
//                   label={t('city')}
//                   name="city"
//                   error={errors.city}
//                   errorMessage={t('enter_your_city')}
//                   required
//                   onKeyDown={(e) => {

//                     if (e.key === 'Enter') {
//                       e.preventDefault();
//                     }
//                   }}
//                 />
//                 <CustomFormInput
//                   value={formInputs.address}
//                   onChange={handleChangeFormInputValue}
//                   label={t('address')}
//                   name="address"
//                   placeholder={t('your_address')}
//                   error={errors.address}
//                   infoMessage={t('district_street')}
//                   errorMessage={t('enter_district_street')}
//                   onKeyDown={(e) => {

//                     if (e.key === 'Enter') {
//                       e.preventDefault();
//                     }
//                   }}
//                   required
//                 />
//                 <CustomFormInput
//                   value={formInputs.email}
//                   onChange={handleChangeFormInputValue}
//                   label={t('e_mail')}
//                   placeholder={t('your_e_mail')}
//                   name="email"
//                   error={errors.email}
//                   errorMessage={t('e_mail_invalid')}
//                   onKeyDown={(e) => {

//                     if (e.key === 'Enter') {
//                       e.preventDefault();
//                     }
//                   }}
//                 />
//                 <CustomRadio
//                   value={formInputs.gender}
//                   onChange={handleChangeFormInputValue}
//                   name="gender"
//                   error={errors.gender}
//                   onKeyDown={(e) => {

//                     if (e.key === 'Enter') {
//                       e.preventDefault();
//                     }
//                   }}
//                   errorMessage={t('select_gender')}
//                 />
//               </CustomForm>
//             </>
//           )}
//           <Footer />
//         </div>

//         <div className={styles.imageWrapper}>
//           <img src="/home-right.png" alt="Background" />
//         </div>
//       </main>
//       <AddWalletPopup
//         open={addWalletPopup}
//         handleClose={handleCloseAddWalletPopup}
//         os={os}
//         googleWalletGetLink={() =>
//           dispatch(GoogleWalletGetLink(currentCard.cardNo))
//         }
//         appleWalletGetLink={() =>
//           dispatch(AppleWalletGetLink(currentCard.cardNo))
//         }
//         currentCard={currentCard}
//       />
//       <ClassicCardPopup
//         open={classicCardPopup}
//         handleClose={handleCloseClassicCardPopup}
//         switchClassicCardForm={() => {
//           dispatch(setClassicCardForm(true));
//           handleCloseClassicCardPopup();
//         }}
//       />
//       <WrongNumberPopup
//         open={wrongNumberPopup}
//         handleClose={() => handleChangeWrongNumberPopup(false)}
//         handleOkay={handleWrongNumberPopupOk}
//       />
//       <InfoChanged
//         open={infoChangedPopup}
//         handleClose={() => dispatch(setInfoChangedPopup(false))}
//       />
//       <SimpleBackdrop loading={loading} />
//     </>
//   );
// };

// export default Home;





// yuxardaki klassik karda otpden sonra rayon errorun verdim ora kimmidi assgindakinda duzelib








// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { useTranslation } from 'react-i18next';
// import { isAndroid, isIOS, isWindows, isMacOs } from 'react-device-detect';

// import CustomFormInput from '../../components/custom-form-input';
// import CustomForm from '../../components/custom-form';
// import Header from '../../components/header';
// import AddWalletPopup from '../../components/add-wallet';
// import ClassicCardPopup from '../../components/classic-card';
// import SimpleBackdrop from '../../components/loader';
// import CustomSelect from '../../components/custom-select';
// import CustomDateInput from '../../components/custom-date-input';
// import CustomPhoneInput from '../../components/custom-phone-input';
// import CustomRadio from '../../components/custom-radio';
// import SearchForm from '../../components/search-form';
// import Footer from '../../components/footer';
// import OtpPopup from '../../components/otp';
// import WrongNumberPopup from '../../components/wrong-number';
// import InfoChanged from '../../components/info-changed';

// import {
//   setFormInputs,
//   resetFormInputs,
//   setErrors,
//   setAddWalletPopup,
//   setOs,
//   setClassicCardPopup,
//   setClassicCardForm,
//   setOtp,
//   setWrongNumberPopup,
//   setOtpScreen,
//   setOtpError,
//   setInfoChangedPopup,
// } from '../../redux/reducers/homeSlice';
// import {
//   AppleWalletGetLink,
//   SendOtp,
//   GoogleWalletGetLink,
//   CreateCustomerWithOtpVerification,
//   UpdateCustomerWithOtpVerification,
//   GetCustomerDetailsWithOtpVerification,
// } from '../../redux/actions/homeAction';
// import { resetStates } from '../../redux/reset';

// import '../../pages/home/test.css';
// import styles from './style.module.scss';

// const Home = () => {
//   const { t, i18n } = useTranslation();
//   const dispatch = useDispatch();

//   const {
//     formInputs,
//     errors,
//     addWalletPopup,
//     os,
//     loading,
//     currentCard,
//     classicCardPopup,
//     classicCardForm,
//     otpScreen,
//     otp,
//     wrongNumberPopup,
//     infoChangedPopup,
//     searchInput,
//     otpError,
//   } = useSelector((store) => store.home);
//   useEffect(() => {
//     let newOs = 'Unknown OS';
//     if (isAndroid) newOs = 'Android';
//     if (isIOS) newOs = 'iOS';
//     if (isWindows) newOs = 'Windows';
//     if (isMacOs) newOs = 'MacOS';
//     dispatch(setOs(newOs));
//   }, [dispatch]);

//   const handleChangeFormInputValue = (e) => {
//     const { name, value } = e.target;

//     if (name === 'pin') {
//       const rawValue = value.toUpperCase()
//         .replace(/[^A-Z0-9]/g, '')
//         .replace(/O/gi, '')
//         .slice(0, 7);

//       const updatedInputs = { ...formInputs, [name]: rawValue };
//       dispatch(setFormInputs(updatedInputs));

//       if (errors.pin) {
//         dispatch(setErrors({ ...errors, pin: 0 }));
//       }
//       return;
//     }

//     if (name === 'name' || name === 'surname') {
//       const regex = /^[\p{L}\s'-]+$/u;

//       let processedValue = '';
//       for (let i = 0; i < value.length; i++) {
//         const char = value[i];
//         if (regex.test(char)) {
//           processedValue += char;
//         }
//       }

//       processedValue = processedValue
//         .replace(/ı/g, "I")
//         .replace(/i/g, "İ")
//         .toUpperCase();

//       const updatedInputs = { ...formInputs, [name]: processedValue };
//       dispatch(setFormInputs(updatedInputs));
//     } else {
//       const updatedInputs = { ...formInputs, [name]: value };
//       dispatch(setFormInputs(updatedInputs));
//     }

//     if (errors[name]) {
//       dispatch(setErrors({ ...errors, [name]: 0 }));
//     }
//   };

//   const validateForm = (formInputs, classicCardForm) => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     const nameRegex = (str) => /^[\p{L}\s]+$/u.test(str);

//     return {
//       name: formInputs.name.length === 0 ? 1 : !nameRegex(formInputs.name) ? 2 : 0,
//       surname: formInputs.surname.length === 0 ? 1 : !nameRegex(formInputs.surname) ? 2 : 0,
//       pin: classicCardForm
//         ? formInputs.pin.length === 0
//           ? 1
//           : formInputs.pin.length !== 7
//             ? 2
//             : !(/[A-Z]/.test(formInputs.pin) && /[0-9]/.test(formInputs.pin))
//               ? 3
//               : 0
//         : 0,
//       birthday: (formInputs.birthday ?? '').length === 0,
//       mobile: formInputs.mobile.length === 0
//         ? 1
//         : formInputs.mobile.length !== 7
//           ? 2
//           : 0,
//       city: formInputs.city.length === 0 || formInputs.city === 'ŞƏHƏR',
//       address: formInputs.address.length === 0, // Always required for both card types
//       email: !emailRegex.test(formInputs.email) && formInputs.email !== '',
//       gender: !formInputs.gender,
//     };
//   };

//   const handleSubmitForm = () => {
//     const newErrors = validateForm(formInputs, classicCardForm);
//     dispatch(setErrors(newErrors));

//     for (const key in newErrors) {
//       if (newErrors[key]) {
//         return;
//       }
//     }

//     const otpMobileNumber = `994${formInputs.mobileIndex}${formInputs.mobile}`;
//     const methodAfterVerify =
//       (currentCard.cardNo && currentCard.cardType === 'SIMPLE' && !classicCardForm) ||
//         (currentCard.cardNo && currentCard.cardType === 'CLASSIC')
//         ? 2
//         : 1;

//     dispatch(
//       SendOtp([
//         {
//           msisdn: otpMobileNumber,
//           type:
//             (currentCard.cardNo && currentCard.cardType === 'SIMPLE' && !classicCardForm) ||
//               (currentCard.cardNo && currentCard.cardType === 'CLASSIC')
//               ? 'SAVE_INFORMATION'
//               : 'REGISTER',
//         },
//         methodAfterVerify,
//       ])
//     );
//   };

//   const sendOtpForDigitalCardActivation = () => {
//     const newErrors = validateForm(formInputs, classicCardForm);
//     dispatch(setErrors(newErrors));

//     for (const key in newErrors) {
//       if (newErrors[key]) {
//         return;
//       }
//     }

//     const otpMobileNumber = `994${formInputs.mobileIndex}${formInputs.mobile}`;
//     const methodAfterVerify = currentCard.canBeChangedToOnlineCard ? 5 : 4;

//     dispatch(
//       SendOtp([
//         {
//           msisdn: otpMobileNumber,
//           type: 'ACTIVATE_DIGITAL_CARD',
//         },
//         methodAfterVerify,
//       ])
//     );
//   };

//   const replaceTurkishI = (text) => {
//     return text
//       .toUpperCase()
//       .replace(/[Iİ]/g, (match) =>
//         (i18n.language ?? '').slice(0, 2).toLowerCase() === 'az'
//           ? match === 'I'
//             ? 'I'
//             : 'İ'
//           : match === 'İ'
//             ? 'İ'
//             : 'I'
//       );
//   };

//   const convertRussianToAzerbaijani = (input) => {
//     const cyrillicToLatin = {
//       а: 'a', б: 'b', в: 'v', г: 'q', д: 'd', е: 'e', ё: 'e', ж: 'j', з: 'z',
//       и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r',
//       с: 's', т: 't', у: 'u', ф: 'f', х: 'x', ц: 'ts', ч: 'ç', ш: 'ş', щ: 'ş',
//       ъ: '', ы: 'ı', ь: '', э: 'e', ю: 'ü', я: 'yə',
//       А: 'A', Б: 'B', В: 'V', Г: 'Q', Д: 'D', Е: 'E', Ё: 'E', Ж: 'J', З: 'Z',
//       И: 'İ', Й: 'Y', К: 'K', Л: 'L', М: 'M', Н: 'N', О: 'O', П: 'P', Р: 'R',
//       С: 'S', Т: 'T', У: 'U', Ф: 'F', Х: 'X', Ц: 'Ts', Ч: 'Ç', Ш: 'Ş', Щ: 'Ş',
//       Ъ: '', Ы: 'I', Ь: '', Э: 'E', Ю: 'Ü', Я: 'Yə',
//     };

//     return input
//       .split('')
//       .map((char) => cyrillicToLatin[char] || char)
//       .join('');
//   };

//   const CreateCard = async () => {
//     const filteredFormInputs = {
//       cardType: classicCardForm ? 'CLASSIC' : 'SIMPLE',
//       ...((classicCardForm || currentCard.canBeChangedToOnlineCard) && {
//         cardNo: currentCard.cardNo,
//       }),
//       name: convertRussianToAzerbaijani(replaceTurkishI(formInputs.name)),
//       surname: convertRussianToAzerbaijani(replaceTurkishI(formInputs.surname)),
//       ...(classicCardForm && {
//         pin: formInputs.pin.toUpperCase().replace(/I/g, 'İ'),
//       }),
//       birthday: formInputs.birthday,
//       mobile: `994${formInputs.mobileIndex}${formInputs.mobile}`,
//       city: formInputs.city,
//       address: convertRussianToAzerbaijani(formInputs.address),
//       email: formInputs.email,
//       gender: formInputs.gender,
//       ...(currentCard?.canBeChangedToOnlineCard && {
//         canBeChangedToOnlineCard: true,
//       }),
//     };

//     const otpMobileNumber = `994${formInputs.mobileIndex}${formInputs.mobile}`;
//     const otpData = {
//       msisdn: otpMobileNumber,
//       otp: otp,
//     };

//     dispatch(CreateCustomerWithOtpVerification([filteredFormInputs, otpData]));
//   };

//   const UpdateCard = async () => {
//     const filteredFormInputs = {
//       name: convertRussianToAzerbaijani(replaceTurkishI(formInputs.name)),
//       surname: convertRussianToAzerbaijani(replaceTurkishI(formInputs.surname)),
//       ...(classicCardForm && {
//         pin: formInputs.pin.toUpperCase().replace(/I/g, 'İ'),
//       }),
//       birthday: formInputs.birthday,
//       mobile: `994${formInputs.mobileIndex}${formInputs.mobile}`,
//       city: formInputs.city,
//       address: convertRussianToAzerbaijani(formInputs.address),
//       email: formInputs.email,
//       gender: formInputs.gender,
//     };

//     const otpMobileNumber = `994${formInputs.mobileIndex}${formInputs.mobile}`;
//     const otpData = {
//       msisdn: otpMobileNumber,
//       otp: otp,
//     };

//     dispatch(
//       UpdateCustomerWithOtpVerification([
//         { ...filteredFormInputs, cardNo: currentCard.cardNo },
//         otpData,
//       ])
//     );
//   };

//   const handleCloseAddWalletPopup = () => {
//     dispatch(setAddWalletPopup(false));
//     dispatch(resetStates());
//   };

//   const handleCloseClassicCardPopup = () => {
//     dispatch(setClassicCardPopup(false));
//   };

//   const handleOtpChange = (updater) => {
//     const newValue = typeof updater === 'function' ? updater(otp) : updater;
//     dispatch(setOtp(newValue));
//   };

//   const handleChangeWrongNumberPopup = (value) => {
//     dispatch(setWrongNumberPopup(value));
//   };

//   const resendCode = () => {
//     const otpMobileNumber = `994${formInputs.mobileIndex}${formInputs.mobile}`;
//     const type =
//       otpScreen === 1 ? 'REGISTER' :
//         otpScreen === 2 ? 'SAVE_INFORMATION' :
//           otpScreen === 5 || otpScreen === 4 ? 'ACTIVATE_DIGITAL_CARD' : 'GET_INFORMATION';

//     dispatch(SendOtp([{ msisdn: otpMobileNumber, type }, otpScreen]));
//   };

//   const SearchCard = () => {
//     const otpMobileNumber = `994${formInputs.mobileIndex}${formInputs.mobile}`;
//     const otpData = {
//       msisdn: otpMobileNumber,
//       otp: otp,
//     };

//     dispatch(GetCustomerDetailsWithOtpVerification([searchInput, otpData]));
//   };

//   const handleWrongNumberPopupOk = () => {
//     handleChangeWrongNumberPopup(false);
//     dispatch(setOtpScreen(false));
//     dispatch(setOtp(''));
//     dispatch(setOtpError({}));
//   };

//   return (
//     <>
//       <main className={styles.wrapper}>
//         <div>
//           <Header reset={() => dispatch(resetStates())} />
//           {otpScreen ? (
//             <OtpPopup
//               otp={otp}
//               otpError={otpError}
//               resendCode={resendCode}
//               loading={loading}
//               disabled={
//                 loading ||
//                 addWalletPopup ||
//                 classicCardPopup ||
//                 String(otp ?? '').length !== 6
//               }
//               setOtp={handleOtpChange}
//               onSubmit={
//                 otpScreen === 1 || otpScreen === 5
//                   ? CreateCard
//                   : otpScreen === 2 || otpScreen === 4
//                     ? UpdateCard
//                     : SearchCard
//               }
//               mobileNumber={
//                 `994 ${formInputs.mobileIndex ?? ''} ${formInputs.mobile ?? ''}`
//               }
//               openWrongNumberPopup={() => handleChangeWrongNumberPopup(true)}
//             />
//           ) : (
//             <>
//               <SearchForm />
//               <CustomForm
//                 onSubmit={handleSubmitForm}
//                 disabled={loading || addWalletPopup || classicCardPopup}
//                 handleClear={() => dispatch(resetFormInputs())}
//                 currentCard={currentCard}
//                 updateCard={
//                   (currentCard?.cardNo &&
//                     currentCard?.cardType === 'SIMPLE' &&
//                     !classicCardForm) ||
//                   (currentCard?.cardNo && currentCard?.cardType === 'CLASSIC')
//                 }
//                 canBeChangedToOnlineCard={
//                   currentCard?.cardNo &&
//                   !(currentCard?.cardType === 'SIMPLE' && classicCardForm)
//                 }
//                 sendOtpForDigitalCardActivation={sendOtpForDigitalCardActivation}
//               >
//                 <CustomFormInput
//                   value={formInputs.name}
//                   onChange={handleChangeFormInputValue}
//                   label={t('name')}
//                   name="name"
//                   error={errors.name}
//                   errorMessage={
//                     errors.name === 1 ? t('enter_your_name') : t('name_is_wrong')
//                   }
//                   placeholder={t('your_name')}
//                   required
//                   style={{ textTransform: 'uppercase' }}
//                   onKeyDown={(e) => {
//                     if (e.key === 'Enter') {
//                       e.preventDefault();
//                     }
//                   }}
//                 />
//                 <CustomFormInput
//                   value={formInputs.surname}
//                   onChange={handleChangeFormInputValue}
//                   label={t('surname')}
//                   name="surname"
//                   error={errors.surname}
//                   errorMessage={
//                     errors.surname === 1
//                       ? t('enter_your_surname')
//                       : t('surname_is_wrong')
//                   }
//                   placeholder={t('your_surname')}
//                   required
//                   style={{ textTransform: 'uppercase' }}
//                   onKeyDown={(e) => {
//                     if (e.key === 'Enter') {
//                       e.preventDefault();
//                     }
//                   }}
//                 />
//                 {classicCardForm && (
//                   <CustomFormInput
//                     value={formInputs.pin}
//                     onChange={handleChangeFormInputValue}
//                     label={t("personal_number")}
//                     name="pin"
//                     placeholder={t("your_personal_number")}
//                     error={errors.pin}
//                     errorMessage={
//                       errors.pin === 1
//                         ? t("enter_your_personal_number")
//                         : t("pin_not_found")
//                     }
//                     required
//                   />
//                 )}
//                 <CustomDateInput
//                   value={formInputs.birthday}
//                   onChange={handleChangeFormInputValue}
//                   label={t('birth_date')}
//                   name="birthday"
//                   placeholder={t('dd/mm/yyyy')}
//                   error={errors.birthday}
//                   errorMessage={t('enter_your_birth_date')}
//                   required
//                   onKeyDown={(e) => {
//                     if (e.key === 'Enter') {
//                       e.preventDefault();
//                     }
//                   }}
//                 />
//                 <CustomPhoneInput
//                   value={formInputs.mobile}
//                   onChange={handleChangeFormInputValue}
//                   indexValue={formInputs.mobileIndex}
//                   indexChange={handleChangeFormInputValue}
//                   label={t('mobile_number')}
//                   name="mobile"
//                   indexName="mobileIndex"
//                   placeholder=""
//                   error={errors.mobile}
//                   errorMessage={
//                     errors.mobile === 1
//                       ? t('enter_your_mobile_number')
//                       : t('mobile_number_not_exist')
//                   }
//                   onKeyDown={(e) => {
//                     if (e.key === 'Enter') {
//                       e.preventDefault();
//                     }
//                   }}
//                   required
//                 />
//                 <CustomSelect
//                   value={formInputs.city}
//                   onChange={handleChangeFormInputValue}
//                   label={t('city')}
//                   name="city"
//                   error={errors.city}
//                   errorMessage={t('enter_your_city')}
//                   required
//                   onKeyDown={(e) => {
//                     if (e.key === 'Enter') {
//                       e.preventDefault();
//                     }
//                   }}
//                 />
//                 <CustomFormInput
//                   value={formInputs.address}
//                   onChange={handleChangeFormInputValue}
//                   label={t('address')}
//                   name="address"
//                   placeholder={t('your_address')}
//                   error={errors.address}
//                   infoMessage={t('district_street')}
//                   errorMessage={t('enter_district_street')}
//                   onKeyDown={(e) => {
//                     if (e.key === 'Enter') {
//                       e.preventDefault();
//                     }
//                   }}
//                   required={true} // Always required for both card types
//                 />
//                 <CustomFormInput
//                   value={formInputs.email}
//                   onChange={handleChangeFormInputValue}
//                   label={t('e_mail')}
//                   placeholder={t('your_e_mail')}
//                   name="email"
//                   error={errors.email}
//                   errorMessage={t('e_mail_invalid')}
//                   onKeyDown={(e) => {
//                     if (e.key === 'Enter') {
//                       e.preventDefault();
//                     }
//                   }}
//                 />
//                 <CustomRadio
//                   value={formInputs.gender}
//                   onChange={handleChangeFormInputValue}
//                   name="gender"
//                   error={errors.gender}
//                   onKeyDown={(e) => {
//                     if (e.key === 'Enter') {
//                       e.preventDefault();
//                     }
//                   }}
//                   errorMessage={t('select_gender')}
//                 />
//               </CustomForm>
//             </>
//           )}
//           <Footer />
//         </div>

//         <div className={styles.imageWrapper}>
//           <img src="/home-right.png" alt="Background" />
//         </div>
//       </main>
//       <AddWalletPopup
//         open={addWalletPopup}
//         handleClose={handleCloseAddWalletPopup}
//         os={os}
//         googleWalletGetLink={() =>
//           dispatch(GoogleWalletGetLink(currentCard.cardNo))
//         }
//         appleWalletGetLink={() =>
//           dispatch(AppleWalletGetLink(currentCard.cardNo))
//         }
//         currentCard={currentCard}
//       />
//       <ClassicCardPopup
//         open={classicCardPopup}
//         handleClose={handleCloseClassicCardPopup}
//         switchClassicCardForm={() => {
//           dispatch(setClassicCardForm(true));
//           handleCloseClassicCardPopup();
//         }}
//       />
//       <WrongNumberPopup
//         open={wrongNumberPopup}
//         handleClose={() => handleChangeWrongNumberPopup(false)}
//         handleOkay={handleWrongNumberPopupOk}
//       />
//       <InfoChanged
//         open={infoChangedPopup}
//         handleClose={() => dispatch(setInfoChangedPopup(false))}
//       />
//       <SimpleBackdrop loading={loading} />
//     </>
//   );
// };

// export default Home;











// halhazirda isleyen

   



import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { isAndroid, isIOS, isWindows, isMacOs } from 'react-device-detect';

import CustomFormInput from '../../components/custom-form-input';
import CustomForm from '../../components/custom-form';
import Header from '../../components/header';
import AddWalletPopup from '../../components/add-wallet';
import ClassicCardPopup from '../../components/classic-card';
import SimpleBackdrop from '../../components/loader';
import CustomSelect from '../../components/custom-select';
import CustomDateInput from '../../components/custom-date-input';
import CustomPhoneInput from '../../components/custom-phone-input';
import CustomRadio from '../../components/custom-radio';
import SearchForm from '../../components/search-form';
import Footer from '../../components/footer';
import OtpPopup from '../../components/otp';
import WrongNumberPopup from '../../components/wrong-number';
import InfoChanged from '../../components/info-changed';

import {
  setFormInputs,
  resetFormInputs,
  setErrors,
  setAddWalletPopup,
  setOs,
  setClassicCardPopup,
  setClassicCardForm,
  setOtp,
  setWrongNumberPopup,
  setOtpScreen,
  setOtpError,
  setInfoChangedPopup,
} from '../../redux/reducers/homeSlice';
import {
  AppleWalletGetLink,
  SendOtp,
  GoogleWalletGetLink,
  CreateCustomerWithOtpVerification,
  UpdateCustomerWithOtpVerification,
  GetCustomerDetailsWithOtpVerification,
} from '../../redux/actions/homeAction';
import { resetStates } from '../../redux/reset';

import '../../pages/home/test.css';
import styles from './style.module.scss';

const Home = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();

  const {
    formInputs,
    errors,
    addWalletPopup,
    os,
    loading,
    currentCard,
    classicCardPopup,
    classicCardForm,
    otpScreen,
    otp,
    wrongNumberPopup,
    infoChangedPopup,
    searchInput,
    otpError,
  } = useSelector((store) => store.home);

  useEffect(() => {
    let newOs = 'Unknown OS';
    if (isAndroid) newOs = 'Android';
    if (isIOS) newOs = 'iOS';
    if (isWindows) newOs = 'Windows';
    if (isMacOs) newOs = 'MacOS';
    dispatch(setOs(newOs));
  }, [dispatch]);

  const handleChangeFormInputValue = (e) => {
    const { name, value } = e.target;

    if (name === 'pin') {
      const rawValue = value.toUpperCase()
        .replace(/[^A-Z0-9]/g, '')
        .replace(/O/gi, '')
        .slice(0, 7);

      const updatedInputs = { ...formInputs, [name]: rawValue };
      dispatch(setFormInputs(updatedInputs));

      if (errors.pin) {
        dispatch(setErrors({ ...errors, pin: 0 }));
      }
      return;
    }

    if (name === 'name' || name === 'surname') {
      const regex = /^[\p{L}\s'-]+$/u;

      let processedValue = '';
      for (let i = 0; i < value.length; i++) {
        const char = value[i];
        if (regex.test(char)) {
          processedValue += char;
        }
      }

      processedValue = processedValue
        .replace(/ı/g, "I")
        .replace(/i/g, "İ")
        .toUpperCase();

      const updatedInputs = { ...formInputs, [name]: processedValue };
      dispatch(setFormInputs(updatedInputs));
    } else {
      const updatedInputs = { ...formInputs, [name]: value };
      dispatch(setFormInputs(updatedInputs));
    }

    if (errors[name]) {
      dispatch(setErrors({ ...errors, [name]: 0 }));
    }
  };

  const validateForm = (formInputs, classicCardForm) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const nameRegex = (str) => /^[\p{L}\s]+$/u.test(str);

    return {
      name: formInputs.name.length === 0 ? 1 : !nameRegex(formInputs.name) ? 2 : 0,
      surname: formInputs.surname.length === 0 ? 1 : !nameRegex(formInputs.surname) ? 2 : 0,
      pin: classicCardForm
        ? formInputs.pin.length === 0
          ? 1
          : formInputs.pin.length !== 7
            ? 2
            : !(/[A-Z]/.test(formInputs.pin) && /[0-9]/.test(formInputs.pin))
              ? 3
              : 0
        : 0,
      birthday: (formInputs.birthday ?? '').length === 0 ? 1 : 0,
      mobile: formInputs.mobile.length === 0
        ? 1
        : formInputs.mobile.length !== 7
          ? 2
          : 0,
      city: formInputs.city.length === 0 || formInputs.city === 'ŞƏHƏR' ? 1 : 0,
      address: formInputs.address.length === 0 ? 1 : 0,
      email: !emailRegex.test(formInputs.email) && formInputs.email !== '' ? 1 : 0,
      gender: !formInputs.gender ? 1 : 0,
    };
  };

  const handleSubmitForm = () => {
    dispatch(setErrors({}));
    const newErrors = validateForm(formInputs, classicCardForm);
    dispatch(setErrors(newErrors));

    for (const key in newErrors) {
      if (newErrors[key]) {
        return;
      }
    }

    const otpMobileNumber = `994${formInputs.mobileIndex}${formInputs.mobile}`;
    const methodAfterVerify =
      (currentCard.cardNo && currentCard.cardType === 'SIMPLE' && !classicCardForm) ||
        (currentCard.cardNo && currentCard.cardType === 'CLASSIC')
        ? 2
        : 1;

    dispatch(
      SendOtp([
        {
          msisdn: otpMobileNumber,
          type:
            (currentCard.cardNo && currentCard.cardType === 'SIMPLE' && !classicCardForm) ||
              (currentCard.cardNo && currentCard.cardType === 'CLASSIC')
              ? 'SAVE_INFORMATION'
              : 'REGISTER',
        },
        methodAfterVerify,
      ])
    );
  };

  const sendOtpForDigitalCardActivation = () => {
    dispatch(setErrors({}));
    const newErrors = validateForm(formInputs, classicCardForm);
    dispatch(setErrors(newErrors));

    for (const key in newErrors) {
      if (newErrors[key]) {
        return;
      }
    }

    const otpMobileNumber = `994${formInputs.mobileIndex}${formInputs.mobile}`;
    const methodAfterVerify = currentCard.canBeChangedToOnlineCard ? 5 : 4;

    dispatch(
      SendOtp([
        {
          msisdn: otpMobileNumber,
          type: 'ACTIVATE_DIGITAL_CARD',
        },
        methodAfterVerify,
      ])
    );
  };

  const replaceTurkishI = (text) => {
    return text
      .toUpperCase()
      .replace(/[Iİ]/g, (match) =>
        (i18n.language ?? '').slice(0, 2).toLowerCase() === 'az'
          ? match === 'I'
            ? 'I'
            : 'İ'
          : match === 'İ'
            ? 'İ'
            : 'I'
      );
  };

  const convertRussianToAzerbaijani = (input) => {
    const cyrillicToLatin = {
      а: 'a', б: 'b', в: 'v', г: 'q', д: 'd', е: 'e', ё: 'e', ж: 'j', з: 'z',
      и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r',
      с: 's', т: 't', у: 'u', ф: 'f', х: 'x', ц: 'ts', ч: 'ç', ш: 'ş', щ: 'ş',
      ъ: '', ы: 'ı', ь: '', э: 'e', ю: 'ü', я: 'yə',
      А: 'A', Б: 'B', В: 'V', Г: 'Q', Д: 'D', Е: 'E', Ё: 'E', Ж: 'J', З: 'Z',
      И: 'İ', Й: 'Y', К: 'K', Л: 'L', М: 'M', Н: 'N', О: 'O', П: 'P', Р: 'R',
      С: 'S', Т: 'T', У: 'U', Ф: 'F', Х: 'X', Ц: 'Ts', Ч: 'Ç', Ш: 'Ş', Щ: 'Ş',
      Ъ: '', Ы: 'I', Ь: '', Э: 'E', Ю: 'Ü', Я: 'Yə',
    };

    return input
      .split('')
      .map((char) => cyrillicToLatin[char] || char)
      .join('');
  };

  const CreateCard = async () => {
    const filteredFormInputs = {
      cardType: classicCardForm ? 'CLASSIC' : 'SIMPLE',
      ...((classicCardForm || currentCard.canBeChangedToOnlineCard) && {
        cardNo: currentCard.cardNo,
      }),
      name: convertRussianToAzerbaijani(replaceTurkishI(formInputs.name)),
      surname: convertRussianToAzerbaijani(replaceTurkishI(formInputs.surname)),
      ...(classicCardForm && {
        pin: formInputs.pin.toUpperCase().replace(/I/g, 'İ'),
      }),
      birthday: formInputs.birthday,
      mobile: `994${formInputs.mobileIndex}${formInputs.mobile}`,
      city: formInputs.city,
      address: convertRussianToAzerbaijani(formInputs.address),
      email: formInputs.email,
      gender: formInputs.gender,
      ...(currentCard?.canBeChangedToOnlineCard && {
        canBeChangedToOnlineCard: true,
      }),
    };

    const otpMobileNumber = `994${formInputs.mobileIndex}${formInputs.mobile}`;
    const otpData = {
      msisdn: otpMobileNumber,
      otp: otp,
    };

    dispatch(CreateCustomerWithOtpVerification([filteredFormInputs, otpData]));
  };

  const UpdateCard = async () => {
    const filteredFormInputs = {
      name: convertRussianToAzerbaijani(replaceTurkishI(formInputs.name)),
      surname: convertRussianToAzerbaijani(replaceTurkishI(formInputs.surname)),
      ...(classicCardForm && {
        pin: formInputs.pin.toUpperCase().replace(/I/g, 'İ'),
      }),
      birthday: formInputs.birthday,
      mobile: `994${formInputs.mobileIndex}${formInputs.mobile}`,
      city: formInputs.city,
      address: convertRussianToAzerbaijani(formInputs.address),
      email: formInputs.email,
      gender: formInputs.gender,
    };

    const otpMobileNumber = `994${formInputs.mobileIndex}${formInputs.mobile}`;
    const otpData = {
      msisdn: otpMobileNumber,
      otp: otp,
    };

    dispatch(
      UpdateCustomerWithOtpVerification([
        { ...filteredFormInputs, cardNo: currentCard.cardNo },
        otpData,
      ])
    );
  };

  const handleCloseAddWalletPopup = () => {
    dispatch(setAddWalletPopup(false));
    dispatch(resetStates());
  };

  const handleCloseClassicCardPopup = () => {
    dispatch(setClassicCardPopup(false));
  };

  const handleOtpChange = (updater) => {
    const newValue = typeof updater === 'function' ? updater(otp) : updater;
    dispatch(setOtp(newValue));
  };

  const handleChangeWrongNumberPopup = (value) => {
    dispatch(setWrongNumberPopup(value));
  };

  const resendCode = () => {
    const otpMobileNumber = `994${formInputs.mobileIndex}${formInputs.mobile}`;
    const type =
      otpScreen === 1 ? 'REGISTER' :
        otpScreen === 2 ? 'SAVE_INFORMATION' :
          otpScreen === 5 || otpScreen === 4 ? 'ACTIVATE_DIGITAL_CARD' : 'GET_INFORMATION';

    dispatch(SendOtp([{ msisdn: otpMobileNumber, type }, otpScreen]));
  };

  const SearchCard = () => {
    const otpMobileNumber = `994${formInputs.mobileIndex}${formInputs.mobile}`;
    const otpData = {
      msisdn: otpMobileNumber,
      otp: otp,
    };

    dispatch(GetCustomerDetailsWithOtpVerification([searchInput, otpData]));
  };

  const handleWrongNumberPopupOk = () => {
    handleChangeWrongNumberPopup(false);
    dispatch(setOtpScreen(false));
    dispatch(setOtp(''));
    dispatch(setOtpError({}));
  };

  return (
    <>
      <main className={styles.wrapper}>
        <div>
          <Header reset={() => dispatch(resetStates())} />
          {otpScreen ? (
            <OtpPopup
              otp={otp}
              otpError={otpError}
              resendCode={resendCode}
              loading={loading}
              disabled={
                loading ||
                addWalletPopup ||
                classicCardPopup ||
                String(otp ?? '').length !== 6
              }
              setOtp={handleOtpChange}
              onSubmit={
                otpScreen === 1 || otpScreen === 5
                  ? CreateCard
                  : otpScreen === 2 || otpScreen === 4
                    ? UpdateCard
                    : SearchCard
              }
              mobileNumber={
                `994 ${formInputs.mobileIndex ?? ''} ${formInputs.mobile ?? ''}`
              }
              openWrongNumberPopup={() => handleChangeWrongNumberPopup(true)}
            />
          ) : (
            <>
              <SearchForm />
              <CustomForm
                onSubmit={handleSubmitForm}
                disabled={loading || addWalletPopup || classicCardPopup}
                handleClear={() => dispatch(resetFormInputs())}
                currentCard={currentCard}
                updateCard={
                  (currentCard?.cardNo &&
                    currentCard?.cardType === 'SIMPLE' &&
                    !classicCardForm) ||
                  (currentCard?.cardNo && currentCard?.cardType === 'CLASSIC')
                }
                canBeChangedToOnlineCard={
                  currentCard?.cardNo &&
                  !(currentCard?.cardType === 'SIMPLE' && classicCardForm)
                }
                sendOtpForDigitalCardActivation={sendOtpForDigitalCardActivation}
              >
                <CustomFormInput
                  value={formInputs.name}
                  onChange={handleChangeFormInputValue}
                  label={t('name')}
                  name="name"
                  error={errors.name}
                  errorMessage={
                    errors.name === 1 ? t('enter_your_name') : t('name_is_wrong')
                  }
                  placeholder={t('your_name')}
                  required
                  style={{ textTransform: 'uppercase' }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                    }
                  }}
                />
                <CustomFormInput
                  value={formInputs.surname}
                  onChange={handleChangeFormInputValue}
                  label={t('surname')}
                  name="surname"
                  error={errors.surname}
                  errorMessage={
                    errors.surname === 1
                      ? t('enter_your_surname')
                      : t('surname_is_wrong')
                  }
                  placeholder={t('your_surname')}
                  required
                  style={{ textTransform: 'uppercase' }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                    }
                  }}
                />
                {classicCardForm && (
                  <CustomFormInput
                    value={formInputs.pin}
                    onChange={handleChangeFormInputValue}
                    label={t("personal_number")}
                    name="pin"
                    placeholder={t("your_personal_number")}
                    error={errors.pin}
                    errorMessage={
                      errors.pin === 1
                        ? t("enter_your_personal_number")
                        : t("pin_not_found")
                    }
                    required
                  />
                )}
                <CustomDateInput
                  value={formInputs.birthday}
                  onChange={handleChangeFormInputValue}
                  label={t('birth_date')}
                  name="birthday"
                  placeholder={t('dd/mm/yyyy')}
                  error={errors.birthday}
                  errorMessage={t('enter_your_birth_date')}
                  required
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                    }
                  }}
                />
                <CustomPhoneInput
                  value={formInputs.mobile}
                  onChange={handleChangeFormInputValue}
                  indexValue={formInputs.mobileIndex}
                  indexChange={handleChangeFormInputValue}
                  label={t('mobile_number')}
                  name="mobile"
                  indexName="mobileIndex"
                  placeholder=""
                  error={errors.mobile}
                  errorMessage={
                    errors.mobile === 1
                      ? t('enter_your_mobile_number')
                      : t('mobile_number_not_exist')
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                    }
                  }}
                  required
                />
                <CustomSelect
                  value={formInputs.city}
                  onChange={handleChangeFormInputValue}
                  label={t('city')}
                  name="city"
                  error={errors.city}
                  errorMessage={t('enter_your_city')}
                  required
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                    }
                  }}
                />
                <CustomFormInput
                  value={formInputs.address}
                  onChange={handleChangeFormInputValue}
                  label={t('address')}
                  name="address"
                  placeholder={t('your_address')}
                  error={errors.address}
                  infoMessage={t('district_street')}
                  errorMessage={t('enter_district_street')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                    }
                  }}
                  required={true}
                />
                <CustomFormInput
                  value={formInputs.email}
                  onChange={handleChangeFormInputValue}
                  label={t('e_mail')}
                  placeholder={t('your_e_mail')}
                  name="email"
                  error={errors.email}
                  errorMessage={t('e_mail_invalid')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                    }
                  }}
                />
                <CustomRadio
                  value={formInputs.gender}
                  onChange={handleChangeFormInputValue}
                  name="gender"
                  error={errors.gender}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                    }
                  }}
                  errorMessage={t('select_gender')}
                />
              </CustomForm>
            </>
          )}
          <Footer />
        </div>

        <div className={styles.imageWrapper}>
          <img src="/home-right.png" alt="Background" />
        </div>
      </main>
      <AddWalletPopup
        open={addWalletPopup}
        handleClose={handleCloseAddWalletPopup}
        os={os}
        googleWalletGetLink={() =>
          dispatch(GoogleWalletGetLink(currentCard.cardNo))
        }
        appleWalletGetLink={() =>
          dispatch(AppleWalletGetLink(currentCard.cardNo))
        }
        currentCard={currentCard}
      />
      <ClassicCardPopup
        open={classicCardPopup}
        handleClose={handleCloseClassicCardPopup}
        switchClassicCardForm={() => {
          dispatch(setClassicCardForm(true));
          handleCloseClassicCardPopup();
        }}
      />
      <WrongNumberPopup
        open={wrongNumberPopup}
        handleClose={() => handleChangeWrongNumberPopup(false)}
        handleOkay={handleWrongNumberPopupOk}
      />
      <InfoChanged
        open={infoChangedPopup}
        handleClose={() => dispatch(setInfoChangedPopup(false))}
      />
      <SimpleBackdrop loading={loading} />
    </>
  );
};

export default Home;