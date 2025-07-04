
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
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [roles, setRoles] = useState([]);

  const navigate = useNavigate();

  const initialFormState = {
    name: "",
    surname: "",
    role: null,
    username: "",
    password: "",
    status: true,
  };

  const [formInputs, setFormInputs] = useState(initialFormState);
  const [selectIn, setSelectIn] = useState(false);
  const [selectIn2, setSelectIn2] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        const rolesResponse = await axiosInstance.get("/admin/roles");
        const rolesData = Array.isArray(rolesResponse.data?.data) 
          ? rolesResponse.data.data 
          : Array.isArray(rolesResponse.data) 
            ? rolesResponse.data 
            : [];
        setRoles(rolesData);

        if (id) {
          const userResponse = await axiosInstance.get(`/admin/admins/${id}`);
          const userData = userResponse.data.data;
          
          const userRole = rolesData.find(r => r.id === userData.role?.id) || null;
          
          setFormInputs({
            name: userData.name || "",
            surname: userData.surname || "",
            role: userRole,
            username: userData.username || "",
            password: "",
            status: userData.status !== undefined ? userData.status : true,
          });

          if (userRole) {
            setSelectIn2(true);
          }
        }
      } catch (err) {
        console.error("Data loading error:", err);
        toast.error(
          err.response?.data?.message || err.message || "Xəta baş verdi",
          { id: "admins-init-error" }
        );
        navigate(-1);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const validateForm = () => {
    return {
      name: !formInputs.name,
      surname: !formInputs.surname,
      role: !formInputs.role,
      username: !formInputs.username,
      password: !formInputs.password && !id,
    };
  };

  const handleChangeFormInputValue = (e) => {
    const { name, value } = e.target;

    if (name === "role") {
      if (value === "select") {
        setFormInputs(prev => ({
          ...prev,
          role: null
        }));
        setSelectIn2(false);
      } else {
        const selectedRole = roles.find(role => role.name === value);
        setFormInputs(prev => ({
          ...prev,
          role: selectedRole || null
        }));
        
        if (selectedRole) {
          setSelectIn(false);
          setSelectIn2(true);
        } else {
          setSelectIn2(false);
        }
      }
    } else {
      setFormInputs(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    const errors = validateForm();

    if (errors.role) {
      setSelectIn(true);
    }

    if (Object.values(errors).some(error => error)) {
      return;
    }

    try {
      setLoading(true);
      
      const postData = {
        name: formInputs.name,
        surname: formInputs.surname,
        username: formInputs.username,
        roleId: formInputs.role?.id || null,
        status: formInputs.status,
      };

      if (formInputs.password || !id) {
        postData.password = formInputs.password;
      }

      let response;
      if (id) {
        response = await axiosInstance.patch(`/admin/admins/${id}`, postData);
        toast.success("Admin uğurla yeniləndi");
      } else {
        response = await axiosInstance.post("/admin/admins", postData);
        toast.success("Admin uğurla əlavə edildi");
      }

      navigate("/admn/admins");
    } catch (err) {
      console.error("Submission error:", {
        message: err.message,
        response: err.response?.data,
        stack: err.stack
      });
      toast.error(
        err.response?.data?.message || err.message || "Xəta baş verdi",
        { id: "admins-submit-error" }
      );
    } finally {
      setLoading(false);
    }
  };

  const getInputClass = (field) => {
    if (!submitted) return "";
    return field === "role" 
      ? (formInputs.role ? styles.activeInput : styles.errorInput)
      : (formInputs[field] ? styles.activeInput : styles.errorInput);
  };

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
          <div className={clsx(styles.inputGroup, getInputClass("name"))}>
            <CustomFormInput
              value={formInputs.name}
              onChange={handleChangeFormInputValue}
              label="Ad"
              name="name"
              placeholder="Ad"
              width="100%"
            />
          </div>

          <div className={clsx(styles.inputGroup, getInputClass("surname"))}>
            <CustomFormInput
              value={formInputs.surname}
              onChange={handleChangeFormInputValue}
              label="Soyad"
              name="surname"
              placeholder="Soyad"
              width="100%"
            />
          </div>

          <div className={clsx(styles.inputGroup, getInputClass("role"))}>
            <CustomSelect
              value={formInputs.role?.name || "select"}
              onChange={handleChangeFormInputValue}
              label="İstifadəçi qrupu"
              name="role"
              activeSelect={selectIn2 ? 1 : 0}
              errorBorder={selectIn ? 1 : 0}
              placeholder="İstifadəçi qrupu"
              width="100%"
              popupHeight="92px"
            >
              <MenuItem value="select" sx={{ display: "none" }}>
                İstifadəçi qrupu
              </MenuItem>
              {roles.map((role) => (
                <MenuItem key={role.id} value={role.name}>
                  {role.name}
                </MenuItem>
              ))}
            </CustomSelect>
          </div>

          <div className={clsx(styles.inputGroup, getInputClass("username"))}>
            <CustomFormInput
              value={formInputs.username}
              onChange={handleChangeFormInputValue}
              label="İstifadəçi adı"
              name="username"
              placeholder="İstifadəçi adı"
              width="100%"
            />
          </div>

          <div
            className={clsx(
              styles.inputGroup,
              getInputClass("password"),
              styles.inputWrapper
            )}
          >
            <CustomFormInput
              value={formInputs.password}
              onChange={handleChangeFormInputValue}
              label="Şifrə"
              name="password"
              placeholder={id ? "*****" : "*****"}
              type={showPassword ? "text" : "password"}
            />
            <img
              src={showPassword ? "/eye-closed.svg" : "/eye-open.svg"}
              alt="Şifrəni göstər/gizlət"
              onClick={() => setShowPassword(!showPassword)}
              className={styles.eyeIcon}
            />
          </div>

          <FormFooter />
        </form>
      </div>
      <SimpleBackdrop loading={loading} />
    </>
  );
};

export default AddAdmin;






























