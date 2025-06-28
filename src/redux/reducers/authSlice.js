  // import { createSlice } from "@reduxjs/toolkit";
  // import {
  //   CheckAuth,
  //   GetMyInformation,
  //   LoginRequest,
  // } from "../actions/authAction";
  // import toast from "react-hot-toast";
  // import { resetStates } from "../reset";

  // const initialState = {
  //   auth: false,
  //   loginInputs: {
  //     userName: "",
  //     password: "",
  //   },
  //   errors: {
  //     userName: false,
  //     password: false,
  //   },
  //   eye: true,
  //   userInfo: {},
  //   userInfoLoading: true,
  //   loading: false,
  // };



  // export const authSlice = createSlice({
  //   name: "auth",
  //   initialState,
  //   reducers: {
  //     setAuth: (state, action) => {
  //       state.auth = action.payload;
  //     },
  //     setErrors: (state, action) => {
  //       state.errors = action.payload;
  //     },
  //     setLoginInputs: (state, action) => {
  //       state.loginInputs = action.payload;
  //     },
  //     setEye: (state, action) => {
  //       state.eye = action.payload;
  //     },
  //   },
  //   extraReducers: (builder) => {
  //     builder.addCase(resetStates, (state) => {
  //       Object.assign(state, initialState);
  //     });
  //     builder.addCase(LoginRequest.fulfilled, (state, action) => {
  //       state.loading = false;
  //       if (action.payload) {
  //         localStorage.setItem("admin_access_token", action.payload);
  //         state.auth = true;
  //         state.loginInputs = initialState.loginInputs;
  //       } else {
  //         toast.error("Ad və ya şifrə yanlışdır", { id: "login-error" });
  //       }
  //     });
  //     builder.addCase(LoginRequest.pending, (state) => {
  //       state.loading = true;
  //     });
  //     builder.addCase(LoginRequest.rejected, (state, action) => {
  //       state.loading = false;
  //       toast.error(action.payload, { id: "login-error" });
  //     });

  //     builder.addCase(GetMyInformation.fulfilled, (state, action) => {
  //       state.userInfoLoading = false;
  //       if (action.payload) {
  //         state.userInfo = action.payload;
  //       }
  //     });
  //     builder.addCase(GetMyInformation.pending, (state) => {
  //       state.userInfoLoading = true;
  //     });
  //     builder.addCase(GetMyInformation.rejected, (state) => {
  //       state.userInfoLoading = false;
  //       toast.error("Xəta baş verdi", {
  //         id: "get-my-info",
  //       });
  //     });

  //     builder.addCase(CheckAuth.fulfilled, (state, action) => {
  //       if (action.payload) {
  //         state.auth = true;
  //       }
  //     });
  //     builder.addCase(CheckAuth.pending, () => {});
  //     builder.addCase(CheckAuth.rejected, () => {
  //       toast.error("Xəta baş verdi", {
  //         id: "check-auth",
  //       });
  //     });
  //   },
  // });

  // export const { setAuth, setLoginInputs, setErrors, setEye } = authSlice.actions;

  // export default authSlice.reducer;

  import { createSlice } from "@reduxjs/toolkit";
import {
  CheckAuth,
  GetMyInformation,
  LoginRequest,
} from "../actions/authAction";
import { resetStates } from "../reset";

const initialState = {
  auth: false,
  loginInputs: {
    userName: "",
    password: "",
  },
  errors: {
    userName: false,
    password: false,
    general: false,
  },
  eye: true,
  userInfo: {},
  userInfoLoading: true,
  loading: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuth: (state, action) => {
      state.auth = action.payload;
    },
    setErrors: (state, action) => {
      state.errors = action.payload;
    },
    setLoginInputs: (state, action) => {
      state.loginInputs = action.payload;
    },
    setEye: (state, action) => {
      state.eye = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(resetStates, (state) => {
      Object.assign(state, initialState);
    });

    builder.addCase(LoginRequest.fulfilled, (state, action) => {
      state.loading = false;
      state.errors.general = false;
      if (action.payload) {
        localStorage.setItem("admin_access_token", action.payload);
        state.auth = true;
        state.loginInputs = initialState.loginInputs;
      } else {
        state.errors.general = "Ad və ya şifrə yanlışdır";
      }
    });

    builder.addCase(LoginRequest.pending, (state) => {
      state.loading = true;
      state.errors.general = false;
    });

    builder.addCase(LoginRequest.rejected, (state, action) => {
      state.loading = false;
      state.errors.general = action.payload || "Giriş zamanı xəta baş verdi";
    });

    builder.addCase(GetMyInformation.fulfilled, (state, action) => {
      state.userInfoLoading = false;
      if (action.payload) {
        state.userInfo = action.payload;
      }
    });

    builder.addCase(GetMyInformation.pending, (state) => {
      state.userInfoLoading = true;
    });

    builder.addCase(GetMyInformation.rejected, (state) => {
      state.userInfoLoading = false;
    });

    builder.addCase(CheckAuth.fulfilled, (state, action) => {
      if (action.payload) {
        state.auth = true;
      }
    });

    builder.addCase(CheckAuth.pending, () => {});

    builder.addCase(CheckAuth.rejected, () => {
    });
  },
});

export const { setAuth, setLoginInputs, setErrors, setEye } = authSlice.actions;

export default authSlice.reducer;
