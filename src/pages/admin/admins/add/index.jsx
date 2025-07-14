

// import styles from "./style.module.scss";
// import FormHeader from "../../../../components/admin/form-header";
// import CustomFormInput from "../../../../components/custom-form-input";
// import { useEffect, useState } from "react";
// import FormFooter from "../../../../components/admin/form-footer";
// import CustomSelect from "../../../../components/custom-select";
// import axiosInstance from "../../../../services/admin-api";
// import { MenuItem } from "@mui/material";
// import toast from "react-hot-toast";
// import { useNavigate, useParams } from "react-router-dom";
// import SimpleBackdrop from "../../../../components/loader";
// import clsx from "clsx";

// const AddAdmin = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [submitted, setSubmitted] = useState(false);
//   const [roles, setRoles] = useState([]);
//   const [foundUsername, setFoundUsername] = useState("");

//   const [logoIdToastShown, setLogoIdToastShown] = useState(false);
//   const [foundToastShown, setFoundToastShown] = useState(false);

//   const [formInputs, setFormInputs] = useState({
//     name: "",
//     surname: "",
//     role: null,
//     username: "",
//     password: "",
//     status: true,
//     logoId: "",
//   });

//   useEffect(() => {
//     const fetchData = async () => {
//       setLoading(true);
//       try {
//         const rolesResp = await axiosInstance.get("/admin/roles");
//         const rolesData = Array.isArray(rolesResp.data?.data) ? rolesResp.data.data : [];
//         setRoles(rolesData);

//         if (id) {
//           const userResp = await axiosInstance.get(`/admin/admins/${id}`);
//           const user = userResp.data.data;
//           const userRole = rolesData.find(r => r.id === user.role?.id) || null;

//           setFormInputs({
//             name: user.name || "",
//             surname: user.surname || "",
//             role: userRole,
//             username: user.username || "",
//             password: "",
//             status: user.status !== undefined ? user.status : true,
//             logoId: user.logoId?.toString() || "",
//           });

//           if (user.logoId) {
//             try {
//               const res = await axiosInstance.get(`/admin/admins/logo-username/${user.logoId}`);
//               const username = res.data?.data?.username || "";
//               setFoundUsername(username);
//             } catch {
//               setFoundUsername("");
//             }
//           }
//         }
//       } catch (err) {
//         const msg = err.response?.data?.message;
//         const translated = translateError(msg);
//         toast.error(translated);
//         navigate(-1);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [id, navigate]);

//   const translateError = (msg) => {
//     switch (msg) {
//       case "Logo Username is not found by this ID.":
//       case "User Logo ID not found.":
//         return "Bu ID-yə uyğun istifadəçi tapılmadı";
//       default:
//         return msg || "Xəta baş verdi";
//     }
//   };

//   const validateForm = () => {
//     const errors = {
//       name: !formInputs.name,
//       surname: !formInputs.surname,
//       role: !formInputs.role,
//       username: !formInputs.username,
//       password: !formInputs.password && !id,
//     };
//     return errors;
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     if (name === "role") {
//       const selected = roles.find(r => r.name === value) || null;
//       setFormInputs(prev => ({ ...prev, role: selected }));
//     } else if (name === "logoId") {
//       setFoundUsername("");
//       setLogoIdToastShown(false);
//       setFoundToastShown(false);
//       setFormInputs(prev => ({ ...prev, logoId: value }));
//     } else {
//       setFormInputs(prev => ({ ...prev, [name]: value }));
//     }
//   };

//   const handleSearchById = async () => {
//     if (!formInputs.logoId) {
//       if (!logoIdToastShown) {
//         toast.error("Zəhmət olmasa ID daxil edin");
//         setLogoIdToastShown(true);
//       }
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await axiosInstance.get(`/admin/admins/logo-username/${formInputs.logoId}`);
//       const usr = res.data?.data?.username || "";
//       setFoundUsername(usr);

//       if (usr && !foundToastShown) {
//         toast.success("İstifadəçi adı tapıldı");
//         setFoundToastShown(true);
//         setLogoIdToastShown(false);
//       } else if (!usr && !logoIdToastShown) {
//         toast.error("Bu ID-yə uyğun istifadəçi tapılmadı");
//         setLogoIdToastShown(true);
//       }
//     } catch (err) {
//       const message = err.response?.data?.message;
//       const translated = translateError(message);

//       if (!logoIdToastShown) {
//         toast.error(translated);
//         setLogoIdToastShown(true);
//       }
//       setFoundUsername("");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSubmitted(true);
//     const errors = validateForm();

//     if (Object.values(errors).some(Boolean)) return;

//     setLoading(true);
//     try {
//       const data = {
//         name: formInputs.name,
//         surname: formInputs.surname,
//         username: formInputs.username,
//         roleId: formInputs.role?.id || null,
//         status: formInputs.status,
//       };

//       if (formInputs.logoId !== "") {
//         data.logoId = formInputs.logoId;
//       }

//       if (formInputs.password || !id) data.password = formInputs.password;

//       if (id) {
//         await axiosInstance.put(`/admin/admins/${id}`, data);
//         toast.success("Admin uğurla yeniləndi");
//       } else {
//         await axiosInstance.post(`/admin/admins`, data);
//         toast.success("Admin uğurla əlavə edildi");
//       }

//       navigate("/admn/admins");
//     } catch (err) {
//       const msg = err.response?.data?.message;
//       const translated = translateError(msg);
//       toast.error(translated);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getClass = (field) =>
//     submitted && !formInputs[field] ? styles.errorInput : "";

//   return (
//     <>
//       <div className={styles.container}>
//         <FormHeader
//           buttonText="Geri"
//           buttonImage="/back.svg"
//           width="85px"
//           headingText={id ? "Redaktə et" : "Əlavə et"}
//           buttonLink={-1}
//         />
//         <form onSubmit={handleSubmit}>
//           <div className={clsx(styles.inputGroup, getClass("name"))}>
//             <CustomFormInput
//               name="name"
//               label="Ad"
//               value={formInputs.name}
//               onChange={handleChange}
//               placeholder="Ad"
//               width="100%"
//             />
//           </div>
//           <div className={clsx(styles.inputGroup, getClass("surname"))}>
//             <CustomFormInput
//               name="surname"
//               label="Soyad"
//               value={formInputs.surname}
//               onChange={handleChange}
//               placeholder="Soyad"
//               width="100%"
//             />
//           </div>
//           {/* <div className={clsx(styles.inputGroup, getClass("role"))}>
//             <CustomSelect
//               name="role"
//               value={formInputs.role?.name || "select"}
//               onChange={handleChange}
//               label="İstifadəçi qrupu"
//               activeSelect={formInputs.role ? 1 : 0}
//               placeholder="İstifadəçi qrupu"
//               width="100%"
//               popupHeight="92px"
//             >
//               <MenuItem value="select" sx={{ display: "none" }}>
//                 İstifadəçi qrupu
//               </MenuItem>
//               {roles.map((r) => (
//                 <MenuItem key={r.id} value={r.name}>
//                   {r.name}
//                 </MenuItem>
//               ))}
//             </CustomSelect>
//           </div> */}
//           <div className={clsx(styles.inputGroup)}>
//             <CustomSelect
//               name="role"
//               value={formInputs.role?.name || ""}
//               onChange={handleChange}
//               label="İstifadəçi qrupu"
//               activeSelect={formInputs.role ? 1 : 0}
//               placeholder="İstifadəçi qrupu"
//               width="100%"
//               popupHeight="92px"
//               errorBorder={submitted && !formInputs.role}
//             >
//               <MenuItem value="" sx={{ display: "none" }}>
//                 İstifadəçi qrupu
//               </MenuItem>
//               {roles.map((r) => (
//                 <MenuItem key={r.id} value={r.name}>
//                   {r.name}
//                 </MenuItem>
//               ))}
//             </CustomSelect>
//           </div>

//           <div className={clsx(styles.inputGroup, getClass("username"))}>
//             <CustomFormInput
//               name="username"
//               label="İstifadəçi adı"
//               value={formInputs.username}
//               onChange={handleChange}
//               placeholder="İstifadəçi adı"
//               width="100%"
//             />
//           </div>
//           <div className={clsx(styles.inputGroup, getClass("password"), styles.inputWrapper)}>
//             <CustomFormInput
//               name="password"
//               label="Şifrə"
//               value={formInputs.password}
//               onChange={handleChange}
//               placeholder="*****"
//               type={showPassword ? "text" : "password"}
//               width="100%"
//             />
//             <img
//               src={showPassword ? "/eye-closed.svg" : "/eye-open.svg"}
//               alt="Toggle pwd"
//               onClick={() => setShowPassword((v) => !v)}
//               className={styles.eyeIcon}
//             />
//           </div>
//           {/* <div className={clsx(styles.inputGroup)} style={{ display: "flex", gap: "10px" }}>
//             <div style={{ position: "relative" }}>
//               <CustomFormInput
//                 name="logoId"
//                 label="İstifadəçi ID-si"
//                 placeholder="ID"
//                 width="120px"
//                 value={formInputs.logoId}
//                 onChange={handleChange}
//               />
//               <img
//                 src="/search-line.svg"
//                 alt="Search"
//                 height="20px"
//                 width="20px"
//                 className={styles.inputIcon}
//                 onClick={handleSearchById}
//               />
//             </div>
//             <div className={styles.divCustom}>
//               <CustomFormInput
//                 value={foundUsername}
//                 disabled
//                 placeholder="İstifadəçi adı"
//               />
//             </div>
//           </div> */}
//           <div className={clsx(styles.inputGroup)} style={{ display: "flex", gap: "10px" }}>
//             <div style={{ position: "relative" }}>
//               <CustomFormInput
//                 name="logoId"
//                 label="İstifadəçi ID-si"
//                 placeholder="ID"
//                 width="120px"
//                 value={formInputs.logoId}
//                 onChange={handleChange}
//               />
//               <img
//                 src="/search-line.svg"
//                 alt="Search"
//                 height="20px"
//                 width="20px"
//                 className={styles.inputIcon}
//                 onClick={handleSearchById}
//               />
//             </div>

//             <div className={styles.divCustom}>
//               <CustomFormInput
//                 value={foundUsername}
//                 disabled
//                 placeholder="İstifadəçi adı"
//                 className={foundUsername ? styles.orangeBorder : ""}
//               />
//             </div>
//           </div>

//           <FormFooter />
//         </form>
//       </div>
//       <SimpleBackdrop loading={loading} />
//     </>
//   );
// };

// export default AddAdmin;


import styles from "./style.module.scss";
import FormHeader from "../../../../components/admin/form-header";
import CustomFormInput from "../../../../components/custom-form-input";
import { useEffect, useState } from "react";
import FormFooter from "../../../../components/admin/form-footer";
import CustomSelect from "../../../../components/custom-select";
import axiosInstance from "../../../../services/admin-api";
import { MenuItem } from "@mui/material";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import SimpleBackdrop from "../../../../components/loader";
import clsx from "clsx";

const AddAdmin = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [roles, setRoles] = useState([]);
  const [foundUsername, setFoundUsername] = useState("");

  const [logoIdToastShown, setLogoIdToastShown] = useState(false);
  const [foundToastShown, setFoundToastShown] = useState(false);

  const [roleTouched, setRoleTouched] = useState(false); // dəyişiklik izləmək üçün

  const [formInputs, setFormInputs] = useState({
    name: "",
    surname: "",
    role: null,
    username: "",
    password: "",
    status: true,
    logoId: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const rolesResp = await axiosInstance.get("/admin/roles");
        const rolesData = Array.isArray(rolesResp.data?.data) ? rolesResp.data.data : [];
        setRoles(rolesData);

        if (id) {
          const userResp = await axiosInstance.get(`/admin/admins/${id}`);
          const user = userResp.data.data;
          const userRole = rolesData.find(r => r.id === user.role?.id) || null;

          setFormInputs({
            name: user.name || "",
            surname: user.surname || "",
            role: userRole,
            username: user.username || "",
            password: "",
            status: user.status !== undefined ? user.status : true,
            logoId: user.logoId?.toString() || "",
          });

          if (user.logoId) {
            try {
              const res = await axiosInstance.get(`/admin/admins/logo-username/${user.logoId}`);
              const username = res.data?.data?.username || "";
              setFoundUsername(username);
            } catch {
              setFoundUsername("");
            }
          }
        }
      } catch (err) {
        const msg = err.response?.data?.message;
        const translated = translateError(msg);
        toast.error(translated);
        navigate(-1);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, navigate]);

  const translateError = (msg) => {
    switch (msg) {
      case "Logo Username is not found by this ID.":
      case "User Logo ID not found.":
        return "Bu ID-yə uyğun istifadəçi tapılmadı";
      default:
        return msg || "Xəta baş verdi";
    }
  };

  const validateForm = () => {
    const errors = {
      name: !formInputs.name,
      surname: !formInputs.surname,
      role: !formInputs.role,
      username: !formInputs.username,
      password: !formInputs.password && !id,
    };
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "role") {
      const selected = roles.find(r => r.name === value) || null;
      setFormInputs(prev => ({ ...prev, role: selected }));
      setRoleTouched(true); // dəyişiklik oldu
    } else if (name === "logoId") {
      setFoundUsername("");
      setLogoIdToastShown(false);
      setFoundToastShown(false);
      setFormInputs(prev => ({ ...prev, logoId: value }));
    } else {
      setFormInputs(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSearchById = async () => {
    if (!formInputs.logoId) {
      if (!logoIdToastShown) {
        toast.error("Zəhmət olmasa ID daxil edin");
        setLogoIdToastShown(true);
      }
      return;
    }

    setLoading(true);
    try {
      const res = await axiosInstance.get(`/admin/admins/logo-username/${formInputs.logoId}`);
      const usr = res.data?.data?.username || "";
      setFoundUsername(usr);

      if (usr && !foundToastShown) {
        toast.success("İstifadəçi adı tapıldı");
        setFoundToastShown(true);
        setLogoIdToastShown(false);
      } else if (!usr && !logoIdToastShown) {
        toast.error("Bu ID-yə uyğun istifadəçi tapılmadı");
        setLogoIdToastShown(true);
      }
    } catch (err) {
      const message = err.response?.data?.message;
      const translated = translateError(message);

      if (!logoIdToastShown) {
        toast.error(translated);
        setLogoIdToastShown(true);
      }
      setFoundUsername("");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    const errors = validateForm();

    if (Object.values(errors).some(Boolean)) return;

    setLoading(true);
    try {
      const data = {
        name: formInputs.name,
        surname: formInputs.surname,
        username: formInputs.username,
        roleId: formInputs.role?.id || null,
        status: formInputs.status,
      };

      if (formInputs.logoId !== "") {
        data.logoId = formInputs.logoId;
      }

      if (formInputs.password || !id) data.password = formInputs.password;

      if (id) {
        await axiosInstance.put(`/admin/admins/${id}`, data);
        toast.success("Admin uğurla yeniləndi");
      } else {
        await axiosInstance.post(`/admin/admins`, data);
        toast.success("Admin uğurla əlavə edildi");
      }

      navigate("/admn/admins");
    } catch (err) {
      const msg = err.response?.data?.message;
      const translated = translateError(msg);
      toast.error(translated);
    } finally {
      setLoading(false);
    }
  };

  const getClass = (field) =>
    submitted && !formInputs[field] ? styles.errorInput : "";

  return (
    <>
      <div className={styles.container}>
        <FormHeader
          buttonText="Geri"
          buttonImage="/back.svg"
          width="85px"
          headingText={id ? "Redaktə et" : "Əlavə et"}
          buttonLink={-1}
        />
        <form onSubmit={handleSubmit}>
          <div className={clsx(styles.inputGroup, getClass("name"))}>
            <CustomFormInput
              name="name"
              label="Ad"
              value={formInputs.name}
              onChange={handleChange}
              placeholder="Ad"
              width="100%"
            />
          </div>
          <div className={clsx(styles.inputGroup, getClass("surname"))}>
            <CustomFormInput
              name="surname"
              label="Soyad"
              value={formInputs.surname}
              onChange={handleChange}
              placeholder="Soyad"
              width="100%"
            />
          </div>

          <div className={clsx(styles.inputGroup)}>
            <CustomSelect
              name="role"
              value={formInputs.role?.name || ""}
              onChange={handleChange}
              label="İstifadəçi qrupu"
              activeSelect={roleTouched ? 1 : 0}  // dəyişiklik olanda narıncı border
              placeholder="İstifadəçi qrupu"
              width="100%"
              popupHeight="92px"
              errorBorder={submitted && !formInputs.role}
            >
              <MenuItem value="" sx={{ display: "none" }}>
                İstifadəçi qrupu
              </MenuItem>
              {roles.map((r) => (
                <MenuItem key={r.id} value={r.name}>
                  {r.name}
                </MenuItem>
              ))}
            </CustomSelect>
          </div>

          <div className={clsx(styles.inputGroup, getClass("username"))}>
            <CustomFormInput
              name="username"
              label="İstifadəçi adı"
              value={formInputs.username}
              onChange={handleChange}
              placeholder="İstifadəçi adı"
              width="100%"
            />
          </div>
          <div className={clsx(styles.inputGroup, getClass("password"), styles.inputWrapper)}>
            <CustomFormInput
              name="password"
              label="Şifrə"
              value={formInputs.password}
              onChange={handleChange}
              placeholder="*****"
              type={showPassword ? "text" : "password"}
              width="100%"
            />
            <img
              src={showPassword ? "/eye-closed.svg" : "/eye-open.svg"}
              alt="Toggle pwd"
              onClick={() => setShowPassword((v) => !v)}
              className={styles.eyeIcon}
            />
          </div>

          <div className={clsx(styles.inputGroup)} style={{ display: "flex", gap: "10px" }}>
            <div style={{ position: "relative" }}>
              <CustomFormInput
                name="logoId"
                label="İstifadəçi ID-si"
                placeholder="ID"
                width="120px"
                value={formInputs.logoId}
                onChange={handleChange}
              />
              <img
                src="/search-line.svg"
                alt="Search"
                height="20px"
                width="20px"
                className={styles.inputIcon}
                onClick={handleSearchById}
              />
            </div>

            <div className={styles.divCustom}>
              <CustomFormInput
                value={foundUsername}
                disabled
                placeholder="İstifadəçi adı"
                className={foundUsername ? styles.orangeBorder : ""}
              />
            </div>
          </div>

          <FormFooter />
        </form>
      </div>
      <SimpleBackdrop loading={loading} />
    </>
  );
};

export default AddAdmin;
