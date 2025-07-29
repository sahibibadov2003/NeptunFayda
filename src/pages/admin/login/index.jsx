
// import { useDispatch, useSelector } from "react-redux";
// import {
//   setErrors,
//   setEye,
//   setLoginInputs,
// } from "../../../redux/reducers/authSlice";
// import { LoginRequest, GetMyInformation } from "../../../redux/actions/authAction";
// import { useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { resetStates } from "../../../redux/reset";
// import styles from "./style.module.scss";
// import { Button } from "@mui/material";
// import { createTheme, ThemeProvider } from "@mui/material/styles";
// import SimpleBackdrop from "../../../components/loader/";
// import { Helmet } from "react-helmet";

// const themeSubmit = createTheme({
//   palette: {
//     ochre: {
//       main: "#FF8300", light: "#FF8300", dark: "#FF8300", contrastText: "#FFF",
//     },
//   },
// });

// const permissionRoutes = {
//   ADMIN: "/admn/admins",
//   NOTIFICATIONS: "/admn/notifications",
//   STATIC_DATA: "/admn/static-data",
//   BRANCH_COORDINATES: "/admn/markets",
//   WALLET_FILE: "/admn/banner",
//   CUSTOMER_INFORMATION: "/admn/userprofile",
// };

// const Login = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { loginInputs, loading, errors, eye } = useSelector((store) => store.auth);

//   const handleChangeInputValue = (e) => {
//     const { name, value } = e.target;
//     dispatch(setErrors({ ...errors, [name]: false }));
//     dispatch(setLoginInputs({ ...loginInputs, [name]: value }));
//   };

//   const loginRequest = async () => {
//     const newErrors = {
//       userName: !loginInputs.userName,
//       password: !loginInputs.password,
//     };
//     dispatch(setErrors(newErrors));
//     if (newErrors.userName || newErrors.password) return;

//     try {
//       const res = await dispatch(LoginRequest(loginInputs)).unwrap();
//       localStorage.setItem("admin_access_token", res);

//       const userInfo = await dispatch(GetMyInformation()).unwrap();
//       const permissions = userInfo?.role?.permissions || [];
//       const firstPerm = permissions.find((perm) => permissionRoutes[perm]);

//       if (firstPerm) {
//         navigate(permissionRoutes[firstPerm]);
//       } else {
//         dispatch(setErrors({ general: "İcazəniz yoxdur" }));
//       }
//     } catch (error) {
//       dispatch(setErrors({ general: error }));
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     loginRequest();
//   };

//   useEffect(() => {
//     dispatch(resetStates());
//     localStorage.clear();
//   }, [dispatch]);

//   return (
//     <div className={styles.loginStart}>
//       <Helmet>
//         <link rel="icon" type="image/png" href="/neptun-icon.png" sizes="512x512" />
//       </Helmet>
      
//       <div className={styles.main}>
//         <form onSubmit={handleSubmit} className={styles.login_wrapper}>
//           <img src="/logo.png" alt="" />
//           <h1>Daxil ol</h1>
//           <p>Xoş Gəlmişsiniz!</p>
//           {errors.general && <div className={styles.generalError}>{errors.general}</div>}
          
//           <div className={styles.input_wrapper}>
//             <label htmlFor="userName">İstifadəçi adı</label>
//             <input
//               type="text"
//               id="userName"
//               name="userName"
//               placeholder="İstifadəçi adı"
//               value={loginInputs.userName}
//               onChange={handleChangeInputValue}
//               className={`${styles.input} ${
//                 errors.userName ? styles.error : loginInputs.userName ? styles.active : ""
//               }`}
//             />
//             {errors.userName && <span className={styles.errorMessage}>İstifadəçi adını daxil edin</span>}
//           </div>

//           <div className={styles.input_wrapper}>
//             <label htmlFor="password">Şifrə</label>
//             <div className={styles.inner_wrapper}>
//               <input
//                 type={eye ? "password" : "text"}
//                 id="password"
//                 name="password"
//                 placeholder="••••••"
//                 value={loginInputs.password}
//                 onChange={handleChangeInputValue}
//                 className={`${styles.input} ${
//                   errors.password ? styles.error : loginInputs.password ? styles.active : ""
//                 }`}
//               />
//               <img src={eye ? "/eye-open.svg" : "/eye-closed.svg"} alt="eye" onClick={() => dispatch(setEye(!eye))} />
//             </div>
//             {errors.password && <span className={styles.errorMessage}>Şifrənizi daxil edin</span>}
//           </div>

//           <ThemeProvider theme={themeSubmit}>
//             <Button
//               type="submit"
//               color="ochre"
//               variant="contained"
//               sx={{
//                 textTransform: "none",
//                 minWidth: "100%",
//                 fontFamily: "'Inter', serif",
//                 height: "44px",
//                 fontSize: "16px",
//                 fontWeight: "600",
//                 borderRadius: "8px",
//               }}
//             >
//               Daxil ol
//             </Button>
//           </ThemeProvider>
//         </form>
//       </div>
//       <SimpleBackdrop loading={loading} />
//     </div>
//   );
// };

// export default Login;



import { useDispatch, useSelector } from "react-redux";
import {
  setErrors,
  setEye,
  setLoginInputs,
} from "../../../redux/reducers/authSlice";
import { LoginRequest, GetMyInformation } from "../../../redux/actions/authAction";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { resetStates } from "../../../redux/reset";
import styles from "./style.module.scss";
import { Button } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import SimpleBackdrop from "../../../components/loader/";
import { Helmet } from "react-helmet";

const themeSubmit = createTheme({
  palette: {
    ochre: {
      main: "#FF8300", light: "#FF8300", dark: "#FF8300", contrastText: "#FFF",
    },
  },
});

const permissionRoutes = {
  ADMIN: "/admn/admins",
  NOTIFICATIONS: "/admn/notifications",
  STATIC_DATA: "/admn/static-data",
  BRANCH_COORDINATES: "/admn/markets",
  WALLET_FILE: "/admn/banner",
  CUSTOMER_INFORMATION: "/admn/userprofile",
};

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loginInputs, loading, errors, eye, auth } = useSelector((store) => store.auth);

  const handleChangeInputValue = (e) => {
    const { name, value } = e.target;
    dispatch(setErrors({ ...errors, [name]: false }));
    dispatch(setLoginInputs({ ...loginInputs, [name]: value }));
  };

  const loginRequest = async () => {
    const newErrors = {
      userName: !loginInputs.userName,
      password: !loginInputs.password,
    };
    dispatch(setErrors(newErrors));
    if (newErrors.userName || newErrors.password) return;

    try {
      const res = await dispatch(LoginRequest(loginInputs)).unwrap();
      localStorage.setItem("admin_access_token", res);

      const userInfo = await dispatch(GetMyInformation()).unwrap();
      const permissions = userInfo?.role?.permissions || [];
      const firstPerm = permissions.find((perm) => permissionRoutes[perm]);

      if (firstPerm) {
        navigate(permissionRoutes[firstPerm]);
      } else {
        dispatch(setErrors({ general: "İcazəniz yoxdur" }));
      }
    } catch (error) {
      dispatch(setErrors({ general: error }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    loginRequest();
  };

  useEffect(() => {
    dispatch(resetStates());
    localStorage.clear();
  }, [dispatch]);

  return (
    <div className={styles.loginStart}>
      <Helmet>
        <link rel="icon" type="image/png" href="/neptun-icon.png" sizes="512x512" />
      </Helmet>
      
      <div className={styles.main}>
        <form onSubmit={handleSubmit} className={styles.login_wrapper}>
          <img src="/logo.png" alt="" />
          <h1>Daxil ol</h1>
          <p>Xoş Gəlmişsiniz!</p>
          {errors.general && <div className={styles.generalError}>{errors.general}</div>}
          
          <div className={styles.input_wrapper}>
            <label htmlFor="userName">İstifadəçi adı</label>
            <input
              type="text"
              id="userName"
              name="userName"
              placeholder="İstifadəçi adı"
              value={loginInputs.userName}
              onChange={handleChangeInputValue}
              className={`${styles.input} ${
                errors.userName ? styles.error : loginInputs.userName ? styles.active : ""
              }`}
            />
            {errors.userName && <span className={styles.errorMessage}>İstifadəçi adını daxil edin</span>}
          </div>

          <div className={styles.input_wrapper}>
            <label htmlFor="password">Şifrə</label>
            <div className={styles.inner_wrapper}>
              <input
                type={eye ? "password" : "text"}
                id="password"
                name="password"
                placeholder="••••••"
                value={loginInputs.password}
                onChange={handleChangeInputValue}
                className={`${styles.input} ${
                  errors.password ? styles.error : loginInputs.password ? styles.active : ""
                }`}
              />
              <img src={eye ? "/eye-open.svg" : "/eye-closed.svg"} alt="eye" onClick={() => dispatch(setEye(!eye))} />
            </div>
            {errors.password && <span className={styles.errorMessage}>Şifrənizi daxil edin</span>}
          </div>

          <ThemeProvider theme={themeSubmit}>
            <Button
              type="submit"
              color="ochre"
              variant="contained"
              sx={{
                textTransform: "none",
                minWidth: "100%",
                fontFamily: "'Inter', serif",
                height: "44px",
                fontSize: "16px",
                fontWeight: "600",
                borderRadius: "8px",
              }}
            >
              Daxil ol
            </Button>
          </ThemeProvider>
        </form>
      </div>
      <SimpleBackdrop loading={loading} />
    </div>
  );
};

export default Login;