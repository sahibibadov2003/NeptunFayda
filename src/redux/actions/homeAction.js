import { createAsyncThunk } from "@reduxjs/toolkit";
import fetchInstance from "../../services/api";
import { saveAs } from "file-saver";

export const GetCustomerDetails = createAsyncThunk(
  "home/GetCustomerDetails",
  async ({ cardNo, token }, thunkApi) => {
    return fetchInstance(
      `/customers/details/${cardNo}`,
      {
        method: "GET",
        ...(token && {
          headers: {
            "X-Token": token,
          },
        }),
        noTokenSearchMethod: !token,
      },
      thunkApi
    );
  }
);
export const GetCustomerDetailsForAdmin = createAsyncThunk(
  "admin/GetCustomerDetailsForAdmin",

  async ([cardNo, token], thunkApi) => {

    return fetchInstance(
      `/admin/customers/details/${cardNo}`,
      {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token} `,
        },

      },
      thunkApi
    );


  }
);

export const UpdateCustomerForAdmin = createAsyncThunk(
  "admin/UpdateCustomerForAdmin",
  async ([data, token], thunkApi) => {
    return fetchInstance(
      "/admin/customers",
      {
        method: "PUT",
        body: JSON.stringify(data),
        headers: {
          "Authorization": `Bearer ${token} `,
        },
      },
      thunkApi
    );
  }
);
export const CreateCustomer = createAsyncThunk(
  "home/CreateCustomer",
  async ([data, token], thunkApi) => {
    return fetchInstance(
      "/customers",
      {
        method: "POST",
        body: JSON.stringify(data),
        returnSentData: data,
        headers: {
          "X-Token": token,
        },
      },
      thunkApi
    );
  }
);

export const UpdateCustomer = createAsyncThunk(
  "home/UpdateCustomer",
  async ([data, token], thunkApi) => {
    return fetchInstance(
      "/customers",
      {
        method: "PUT",
        body: JSON.stringify(data),
        headers: {
          "X-Token": token,
        },
      },
      thunkApi
    );
  }
);

export const GoogleWalletGetLink = createAsyncThunk(
  "home/GoogleWalletGetLink",
  async (cardNo, thunkApi) => {
    try {
      const response = await fetchInstance(
        `/cards/${cardNo}/google`,
        { method: "GET" },
        thunkApi
      );
      window.open(response.data, "_blank");
    } catch (err) {
      return thunkApi.rejectWithValue(
        err.payload || err.message || "Xəta baş verdi"
      );
    }
  }
);

export const AppleWalletGetLink = createAsyncThunk(
  "home/AppleWalletGetLink",
  async (cardNo, thunkApi) => {
    try {
      const response = await fetchInstance(
        `/cards/${cardNo}/apple`,
        {
          method: "GET",
          isBlobRequest: true,
        },
        thunkApi
      );
      const blob = await response.blob();
      const contentDisposition = response.headers.get("content-disposition");
      const filename = contentDisposition
        ? contentDisposition.split("filename=")[1].replace(/"/g, "")
        : `${Math.random().toString(36).substring(2, 8)}.pkpass`;

      saveAs(blob, filename);
    } catch (err) {
      return thunkApi.rejectWithValue(
        err.payload || err.message || "Xəta baş verdi"
      );
    }
  }
);

export const SendOtp = createAsyncThunk(
  "home/SendOtp",
  async ([data, methodAfterVerify], thunkApi) => {
    return fetchInstance(
      "/verification/otp",
      {
        method: "POST",
        body: JSON.stringify(data),
        returnSentData: methodAfterVerify,
      },
      thunkApi
    );
  }
);
export const VerifyOtp = createAsyncThunk(
  "home/VerifyOtp",
  async (data, thunkApi) => {
    return fetchInstance(
      "/verification",
      {
        method: "POST",
        body: JSON.stringify(data),
      },
      thunkApi
    );
  }
);

export const CreateCustomerWithOtpVerification = createAsyncThunk(
  "home/CreateCustomerWithOtpVerification",
  async ([customerData, otpData], thunkApi) => {
    try {
      const verifyOtpResponse = await thunkApi
        .dispatch(VerifyOtp(otpData))
        .unwrap();

      const token = verifyOtpResponse.data.uuid;
      const createCustomerResponse = await thunkApi
        .dispatch(CreateCustomer([customerData, token]))
        .unwrap();

      return createCustomerResponse;
    } catch (err) {
      return thunkApi.rejectWithValue(err.message || "Xəta baş verdi");
    }
  }
);

export const UpdateCustomerWithOtpVerification = createAsyncThunk(
  "home/UpdateCustomerWithOtpVerification",
  async ([customerData, otpData], thunkApi) => {
    try {
      const verifyOtpResponse = await thunkApi
        .dispatch(VerifyOtp(otpData))
        .unwrap();

      const token = verifyOtpResponse.data.uuid;
      const updateCustomerResponse = await thunkApi
        .dispatch(UpdateCustomer([customerData, token]))
        .unwrap();

      return updateCustomerResponse;
    } catch (err) {
      return thunkApi.rejectWithValue(err.message || "Xəta baş verdi");
    }
  }
);

export const GetCustomerDetailsWithoutOtpVerification = createAsyncThunk(
  "home/GetCustomerDetailsWithOtpVerification",
  async ([cardNo], thunkApi) => {
    try {
      const getMobileNumber = await thunkApi
        .dispatch(GetCustomerDetails({ cardNo, token: false }))
        .unwrap();

      const mobileNumber = getMobileNumber.data.mobile;
      const sendOtp = await thunkApi
        .dispatch(
          SendOtp([
            {
              msisdn: mobileNumber,
              type: "GET_INFORMATION",
            },
            3,
          ])
        )
        .unwrap();

      return sendOtp;
    } catch (err) {
      return thunkApi.rejectWithValue(err.message || "Xəta baş verdi");
    }
  }
);

export const GetCustomerDetailsWithOtpVerification = createAsyncThunk(
  "home/GetCustomerDetailsWithOtpVerification",
  async ([cardNo, otpData], thunkApi) => {
    try {
      const verifyOtpResponse = await thunkApi
        .dispatch(VerifyOtp(otpData))
        .unwrap();

      const token = verifyOtpResponse.data.uuid;
      const createCustomerResponse = await thunkApi
        .dispatch(GetCustomerDetails({ cardNo, token }))
        .unwrap();

      return createCustomerResponse;
    } catch (err) {
      return thunkApi.rejectWithValue(err.message || "Xəta baş verdi");
    }
  }
);

