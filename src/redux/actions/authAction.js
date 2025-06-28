import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../services/admin-api";

export const LoginRequest = createAsyncThunk(
  "auth/LoginRequest",
  async (data, thunkApi) => {
    try {
      const response = await axiosInstance.post("/public/admin/auth/login", {
        username: data.userName,
        password: data.password,
        
      });
      const responseData = response.data.data.token;
      return responseData;
    } catch (err) {
      return thunkApi.rejectWithValue(
        err.response?.data?.message || err.message || "Xəta baş verdi"
      );
    }
  }
);

// export const LoginRequest = createAsyncThunk(
//   "auth/LoginRequest",
//   async (data, thunkApi) => {
//     try {
//       const response = await axiosInstance.post(
//         "/public/admin/auth/login",
//         {
//           username: data.userName,
//           password: data.password,
//         },
//         {
//           headers: {
//             "Accept-Language": "az", // Dil başlığı Azərbaycan dili kimi göndərilir
//           },
//         }
//       );

//       const responseData = response.data.data.token;
//       return responseData;
//     } catch (err) {
//       return thunkApi.rejectWithValue(
//         err.response?.data?.message || err.message || "Xəta baş verdi"
//       );
//     }
//   }
// );

export const GetMyInformation = createAsyncThunk(
  "auth/GetMyInformation",
  async (_, thunkApi) => {
    try {
      const response = await axiosInstance.get("/admin/admins/my-information");
      const responseData = response.data.data;
      return responseData;
    } catch (err) {
      return thunkApi.rejectWithValue(
        err.response?.data?.message || err.message || "Xəta baş verdi"
      );
    }
  }
);
export const CheckAuth = createAsyncThunk(
  "auth/CheckAuth",
  async (_, thunkApi) => {
    try {
      if (!localStorage.getItem("admin_access_token")) {
        return false;
      }
      return true;
    } catch (err) {
      return thunkApi.rejectWithValue(err);
    }
  }
);
