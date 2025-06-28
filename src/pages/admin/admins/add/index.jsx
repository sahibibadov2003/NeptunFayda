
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

  const navigate = useNavigate();

  const initialFormState = {
    name: "",
    surname: "",
    role: "",
    username: "",
    password: "",
    status: true,
  };

  const [formInputs, setFormInputs] = useState(initialFormState);
  const [selectIn, setSelectIn] = useState(false)
  const [selectIn2, setSelectIn2] = useState(false)
  useEffect(() => {
    if (id) {
      getUser(id);
    }
  }, []);

  const getUser = async (userId) => {
    try {
      setLoading(true);
      const res = await axiosInstance.get(`/admin/admins/${userId}`);
      const data = res.data.data;

      const updatedInputs = Object.keys(initialFormState).reduce((acc, key) => {
        acc[key] = data[key] ?? initialFormState[key];
        return acc;
      }, {});

      // updatedInputs.username = "";
      updatedInputs.password = "";

      setFormInputs(updatedInputs);
    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Xəta baş verdi",
        { id: "admins-get-admin-error" }
      );
      navigate(-1);
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    return {
      name: !formInputs.name,
      surname: !formInputs.surname,
      role: !formInputs.role || formInputs.role === "select",
      username: !formInputs.username,
      password: !formInputs.password,
    };
  };
  const errors = validateForm()

  const handleChangeFormInputValue = (e) => {

    if (e.target.name == 'role') {
      if (formInputs.role !== "" || formInputs.role !== 'select') {
        setSelectIn(false)
        setSelectIn2(true)
      } else {
        selectIn2(false)
      }
    }
    setFormInputs({ ...formInputs, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    const newErrors = validateForm();

    for (let key in newErrors) {
      if (errors.role == 1) {
        setSelectIn(true)
      }
      if (newErrors[key]) return;
    }

    id ? await editUser() : await addUser();
  };

  const addUser = async () => {
    try {
      if (loading) return;
      setLoading(true);
      await axiosInstance.post(`/admin/admins`, formInputs);

      setFormInputs(initialFormState);
      setSubmitted(false);

      toast.success("Uğurla əlavə edildi");

      navigate("/admn/admins");

    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Xəta baş verdi",
        { id: "admins-add-admin-error" }
      );
    } finally {
      setLoading(false);
    }
  };

  const editUser = async () => {
    try {
      if (loading) return;
      setLoading(true);
      await axiosInstance.patch(`/admin/admins/${id}`, formInputs);


      setFormInputs(initialFormState);
      setSubmitted(false);

      toast.success("Uğurla redaktə edildi");



    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Xəta baş verdi",
        { id: "admins-edit-admin-error" }
      );
    } finally {
      setLoading(false);
    }
  };

  const getInputClass = (field) => {
    if (!submitted) return "";
    return formInputs[field] ? styles.activeInput : styles.errorInput;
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
              value={formInputs.role || "select"}
              onChange={handleChangeFormInputValue}
              label="İstifadəçi qrupu"
              name="role"
              activeSelect={selectIn2 ? 1 : 0}
              errorBorder={
                selectIn ? 1 : 0
              }
              placeholder="İstifadəçi qrupu"
              width="100%"
              popupHeight="92px"
            >
              <MenuItem value="select" sx={{ display: "none" }}>
                İstifadəçi qrupu
              </MenuItem>
              <MenuItem value="ADMIN">Admin</MenuItem>
              <MenuItem value="MANAGER">Manager</MenuItem>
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
              placeholder="*****"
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
