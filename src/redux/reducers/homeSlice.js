import { createSlice } from "@reduxjs/toolkit";
import { resetStates } from "../reset";
import toast from "react-hot-toast";
import {
  AppleWalletGetLink,
  CreateCustomer,
  GetCustomerDetails,
  SendOtp,
  GoogleWalletGetLink,
  UpdateCustomer,
  VerifyOtp,
  GetCustomerDetailsForAdmin,
  UpdateCustomerForAdmin
} from "../actions/homeAction";
const initialInputs = {
  name: "",
  surname: "",
  pin: "",
  birthday: "",
  mobile: "",
  mobileIndex: "50",
  city: "ŞƏHƏR",
  address: "",
  email: "",
  gender: "",
};
const initialInputsAdmin = {
  name: "",
  surname: "",
  email: "",
  address: "",
  pin: "",
  birthday: "",
  mobile: "",
  mobile2: "",
  mobile3: "",
  mobileIndex: "50",
  mobileIndex2: "50",
  mobileIndex3: "50",
  city: "",
  gender: "",
};
const initialErrors = {
  name: false,
  surname: false,
  pin: false,
  birthday: false,
  mobile: false,
  city: false,
  address: false,
  email: false,
};
const initialState = {
  formInputs: initialInputs,
  formInputsAdmin: initialInputsAdmin,
  errors: initialErrors,
  addWalletPopup: false,
  os: "Unknown OS",
  loading: false,
  currentCard: {},
  searchInput: "",
  classicCardForm: false,
  classicCardPopup: false,
  otp: "",
  otpScreen: false,
  wrongNumberPopup: false,
  infoChangedPopup: false,
  searchError: {},
  otpError: {},
  isEditTrue: false
};

export const homeSlice = createSlice({
  name: "home",
  initialState,
  reducers: {
    setFormInputs: (state, action) => {
      state.formInputs = action.payload;
    },
    resetFormInputs: (state) => {
      state.formInputs = initialState.formInputs;
      if (state.currentCard.cardType == "SIMPLE" && !state.classicCardForm) {
        state.currentCard = initialState.currentCard;
        state.searchInput = initialState.searchInput;
      }
    },
    setFormInputsAdmin: (state, action) => {
      state.formInputsAdmin = action.payload;
    },
    resetFormInputsAdmin: (state) => {
      state.formInputsAdmin = initialState.formInputsAdmin;

    },
    setIsEdit: (state, action) => {
      state.isEditTrue = false
    },
    setErrors: (state, action) => {
      state.errors = action.payload;
    },
    setAddWalletPopup: (state, action) => {
      state.addWalletPopup = action.payload;
    },
    setOs: (state, action) => {
      state.os = action.payload;
    },
    setSearchInput: (state, action) => {
      state.searchInput = action.payload;

    },
    setClassicCardForm: (state, action) => {
      state.classicCardForm = action.payload;
    },
    setClassicCardPopup: (state, action) => {
      state.classicCardPopup = action.payload;
    },
    setOtp: (state, action) => {
      state.otp = action.payload;
    },
    setOtpScreen: (state, action) => {
      state.otpScreen = action.payload;
    },
    setWrongNumberPopup: (state, action) => {
      state.wrongNumberPopup = action.payload;
    },
    setInfoChangedPopup: (state, action) => {
      state.infoChangedPopup = action.payload;
    },
    setSearchError: (state, action) => {
      state.searchError = action.payload;
    },
    setOtpError: (state, action) => {
      state.otpError = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(resetStates, (state) => {
      const stateToPreserve = state.os;
      Object.assign(state, initialState);
      state.os = stateToPreserve;
    });
    builder.addCase(GetCustomerDetails.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.noTokenSearchMethod) {
        const mobile = action.payload.data.mobile;
        state.formInputs.mobileIndex = mobile.slice(3, 5);
        state.formInputs.mobile = mobile.slice(5);
      } else if (action.payload.data) {
        const {
          cardNo,
          cardType,
          isClassicCardAvailable,
          canBeChangedToOnlineCard,
          ...rest
        } = action.payload.data;
        state.currentCard = action.payload.data;
        const validIndices = ["50", "51", "55", "70", "77", "99", "10", "60"];
        const cities = [
          "ŞƏHƏR",
          "ABŞERON",
          "AĞCABƏDI",
          "AĞDAM",
          "AĞDAŞ",
          "AĞSTAFA",
          "AĞSU",
          "ASTARA",
          "BABƏK",
          "BAKI",
          "BALAKƏN",
          "BƏRDƏ",
          "BEYLƏQAN",
          "BILƏSUVAR",
          "CƏBRAYIL",
          "CƏLILABAD",
          "CULFA",
          "DAŞKƏSƏN",
          "DƏLIMƏMMƏDLI",
          "FÜZULI",
          "GƏDƏBƏY",
          "GƏNCƏ",
          "GORANBOY",
          "GÖYÇAY",
          "GÖYGÖL",
          "GÖYTƏPƏ",
          "HACIQABUL",
          "HORADIZ",
          "XAÇMAZ",
          "XANKƏNDI",
          "XIZI",
          "XOCALI",
          "XOCAVƏND",
          "XIRDALAN",
          "XUDAT",
          "İMIŞLI",
          "İSMAYILLI",
          "KƏLBƏCƏR",
          "KÜRDƏMIR",
          "QAX",
          "QAZAX",
          "QƏBƏLƏ",
          "QOBUSTAN",
          "QOVLAR",
          "QUBA",
          "QUBADLI",
          "QUSAR",
          "LAÇIN",
          "LERIK",
          "LƏNKƏRAN",
          "LIMAN",
          "MASALLI",
          "MINGƏÇEVIR",
          "NAFTALAN",
          "NAXÇIVAN",
          "NEFTÇALA",
          "OĞUZ",
          "ORDUBAD",
          "SAATLI",
          "SABIRABAD",
          "SALYAN",
          "SAMUX",
          "SIYƏZƏN",
          "SUMQAYIT",
          "ŞABRAN",
          "ŞAHBUZ",
          "ŞAMAXI",
          "ŞƏKI",
          "ŞƏMKIR",
          "ŞƏRUR",
          "ŞIRVAN",
          "ŞUŞA",
          "TƏRTƏR",
          "TOVUZ",
          "UCAR",
          "YARDIMLI",
          "YEVLAX",
          "ZAQATALA",
          "ZƏNGILAN",
          "ZƏRDAB",
        ];
        state.formInputs = {
          ...initialInputs,
          ...rest,
          mobileIndex: validIndices.includes((rest.mobile ?? "").slice(3, 5))
            ? (rest.mobile ?? "").slice(3, 5)
            : "50",
          mobile: (rest.mobile ?? "").slice(5),
          city: cities.includes(rest.city) ? rest.city : "ŞƏHƏR",
        };
        state.classicCardPopup = isClassicCardAvailable === true;
        state.classicCardForm = cardType === "CLASSIC";
        state.otpScreen = false;
        state.otp = initialState.otp;
      }
    });
    builder.addCase(GetCustomerDetails.pending, (state) => {
      state.loading = true;
      state.searchError = initialState.searchError;
      state.currentCard = initialState.currentCard;
      if (state.otpScreen !== 3) {
        state.formInputs = initialState.formInputs;
      }
      state.classicCardForm = initialState.classicCardForm;
      state.errors = initialState.errors;
    });
    builder.addCase(GetCustomerDetails.rejected, (state, action) => {
      state.loading = false;
      if (state.otpScreen !== 3) {
        state.searchError = { backendError: true, message: action.payload };
      } else {
        toast.error(action.payload, {
          id: "get-customer-details",
        });
      }
    });

    builder.addCase(GetCustomerDetailsForAdmin.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data) {


        const {
   
          cardNo,
          cardType,
          isClassicCardAvailable,
          // eslint-disable-next-line no-unused-vars
          canBeChangedToOnlineCard,
          ...rest
        } = action.payload.data;

        const validIndices = ["50", "51", "55", "70", "77", "99", "10", "60"];
        const cities = [
          "ŞƏHƏR",
          "ABŞERON",
          "AĞCABƏDI",
          "AĞDAM",
          "AĞDAŞ",
          "AĞSTAFA",
          "AĞSU",
          "ASTARA",
          "BABƏK",
          "BAKI",
          "BALAKƏN",
          "BƏRDƏ",
          "BEYLƏQAN",
          "BILƏSUVAR",
          "CƏBRAYIL",
          "CƏLILABAD",
          "CULFA",
          "DAŞKƏSƏN",
          "DƏLIMƏMMƏDLI",
          "FÜZULI",
          "GƏDƏBƏY",
          "GƏNCƏ",
          "GORANBOY",
          "GÖYÇAY",
          "GÖYGÖL",
          "GÖYTƏPƏ",
          "HACIQABUL",
          "HORADIZ",
          "XAÇMAZ",
          "XANKƏNDI",
          "XIZI",
          "XOCALI",
          "XOCAVƏND",
          "XIRDALAN",
          "XUDAT",
          "İMIŞLI",
          "İSMAYILLI",
          "KƏLBƏCƏR",
          "KÜRDƏMIR",
          "QAX",
          "QAZAX",
          "QƏBƏLƏ",
          "QOBUSTAN",
          "QOVLAR",
          "QUBA",
          "QUBADLI",
          "QUSAR",
          "LAÇIN",
          "LERIK",
          "LƏNKƏRAN",
          "LIMAN",
          "MASALLI",
          "MINGƏÇEVIR",
          "NAFTALAN",
          "NAXÇIVAN",
          "NEFTÇALA",
          "OĞUZ",
          "ORDUBAD",
          "SAATLI",
          "SABIRABAD",
          "SALYAN",
          "SAMUX",
          "SIYƏZƏN",
          "SUMQAYIT",
          "ŞABRAN",
          "ŞAHBUZ",
          "ŞAMAXI",
          "ŞƏKI",
          "ŞƏMKIR",
          "ŞƏRUR",
          "ŞIRVAN",
          "ŞUŞA",
          "TƏRTƏR",
          "TOVUZ",
          "UCAR",
          "YARDIMLI",
          "YEVLAX",
          "ZAQATALA",
          "ZƏNGILAN",
          "ZƏRDAB",
        ];
        state.formInputsAdmin = {
          ...action.payload.data,
          ...rest,
          mobileIndex: validIndices.includes((rest.mobile ?? "").slice(3, 5))
            ? (rest.mobile ?? "").slice(3, 5)
            : "50",
          mobile: (rest.mobile ?? "").slice(5),
          mobileIndex2: validIndices.includes((rest.mobile2 ?? "").slice(3, 5))
            ? (rest.mobile2 ?? "").slice(3, 5)
            : "50",
          mobile2: (rest.mobile2 ?? "").slice(5),
          mobileIndex3: validIndices.includes((rest.mobile3 ?? "").slice(3, 5))
            ? (rest.mobile3 ?? "").slice(3, 5)
            : "50",
          mobile3: (rest.mobile3 ?? "").slice(5),
          city: cities.includes(rest.city) ? rest.city : "ŞƏHƏR",
        };
        // state.classicCardPopup = isClassicCardAvailable === true;
        // state.classicCardForm = cardType === "CLASSIC";

      }
    });
    builder.addCase(GetCustomerDetailsForAdmin.pending, (state) => {
      state.loading = true;

      // if (state.otpScreen !== 3) {
      //   state.formInputs = initialState.formInputs;
      // }
      // state.errors = initialState.errors;
    });
    builder.addCase(GetCustomerDetailsForAdmin.rejected, (state, action) => {
      state.loading = false;
      // if (state.otpScreen !== 3) {
      //   state.searchError = { backendError: true, message: action.payload };
      // } else {

      // }
     
    });


    builder.addCase(UpdateCustomerForAdmin.fulfilled, (state) => {
      state.loading = false;
      state.isEditTrue = true
    });
    builder.addCase(UpdateCustomerForAdmin.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(UpdateCustomerForAdmin.rejected, (state, action) => {
      state.loading = false;
      toast.error(action.payload, {
        id: "update-customer",
      });
    });
    builder.addCase(CreateCustomer.fulfilled, (state, action) => {
      state.loading = false;
      state.addWalletPopup = true;
      state.searchInput = action.payload[0].data ?? "";
      state.currentCard = {
        ...action.payload[1],
        cardNo: action.payload[0].data,
        canBeChangedToOnlineCard: false,
      };
      state.otpScreen = false;
      state.otp = initialState.otp;
    });
    builder.addCase(CreateCustomer.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(CreateCustomer.rejected, (state, action) => {
      state.loading = false;
      toast.error(action.payload, { id: "create-customer" });
    });
    builder.addCase(UpdateCustomer.fulfilled, (state) => {
       state.loading = false;
      if (state.otpScreen == 4) {
        state.addWalletPopup = true;
      } else {
        const stateToPreserve = state.os;
        Object.assign(state, initialState);
        state.os = stateToPreserve;
        state.infoChangedPopup = true;
      }
    });
    builder.addCase(UpdateCustomer.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(UpdateCustomer.rejected, (state, action) => {
      state.loading = false;
      toast.error(action.payload, {
        id: "update-customer",
      });
    });
    builder.addCase(GoogleWalletGetLink.fulfilled, (state) => {
      state.loading = false;
    });
    builder.addCase(GoogleWalletGetLink.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(GoogleWalletGetLink.rejected, (state, action) => {
      state.loading = false;
      toast.error(action.payload, {
        id: "google-wallet-get-link",
      });
    });
    builder.addCase(AppleWalletGetLink.fulfilled, (state) => {
      state.loading = false;
    });
    builder.addCase(AppleWalletGetLink.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(AppleWalletGetLink.rejected, (state, action) => {
      state.loading = false;
      toast.error(action.payload, {
        id: "apple-wallet-get-link",
      });
    });
    builder.addCase(SendOtp.fulfilled, (state, action) => {
      state.loading = false;
      state.otpScreen = action.payload[1];
    });
    builder.addCase(SendOtp.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(SendOtp.rejected, (state, action) => {
      state.loading = false;
      toast.error(action.payload, {
        id: "send-otp",
      });
    });
    builder.addCase(VerifyOtp.fulfilled, (state) => {
      state.loading = false;
    });
    builder.addCase(VerifyOtp.pending, (state) => {
      state.loading = true;
      state.otpError = initialState.otpError;
    });
    builder.addCase(VerifyOtp.rejected, (state, action) => {
      state.loading = false;
      state.otpError = { backendError: true, message: action.payload };
      state.otp = initialState.otp;
    });
  },
});


export const {
  setFormInputs,
  resetFormInputs,
  setErrors,
  setAddWalletPopup,
  setOs,
  setSearchInput,
  setClassicCardForm,
  setClassicCardPopup,
  setOtp,
  setOtpScreen,
  setWrongNumberPopup,
  setInfoChangedPopup,
  setSearchError,
  setOtpError,
  setFormInputsAdmin,
  resetFormInputsAdmin,
  setIsEdit
} = homeSlice.actions;

export default homeSlice.reducer;