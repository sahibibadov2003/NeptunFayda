  // /* eslint-disable react-hooks/exhaustive-deps */
  // import styles from "./style.module.scss";
  // import FormHeader from "../../../../components/admin/form-header";
  // import CustomFormInput from "../../../../components/custom-form-input";
  // import { useEffect, useState } from "react";
  // import FormFooter from "../../../../components/admin/form-footer";
  // import axiosInstance from "../../../../services/admin-api";
  // import toast from "react-hot-toast";
  // import { useLocation, useNavigate, useParams } from "react-router-dom";
  // import SimpleBackdrop from "../../../../components/loader";

  // const AddNotification = () => {
  //   const { id } = useParams();
  //   const navigate = useNavigate();
  //   const location = useLocation();

  //   const [loading, setLoading] = useState(false);
  //   const [formInputs, setFormInputs] = useState({
  //     campaign: "",
  //     title: "",
  //     message: "",
  //     wallet: "",
  //   });

  //   const [errors, setErrors] = useState({
  //     campaign: false,
  //     title: false,
  //     message: false,
  //   });

  //   useEffect(() => {
  //     if (id) {
  //       getNotification(id);
  //     } else {
  //       const isGoogle = location.pathname.includes("/notifications/add/google");
  //       const isApple = location.pathname.includes("/notifications/add/apple");
  //       const wallet = isGoogle ? "google" : isApple ? "apple" : null;
  //       setFormInputs((prev) => ({ ...prev, wallet }));
  //     }
  //   }, []);

  //   const getNotification = async (notificationId) => {
  //     try {
  //       setLoading(true);
  //       const res = await axiosInstance.get(`/admin/notifications/${notificationId}`);
  //       const data = res.data.data;

  //       const updatedInputs = Object.keys(formInputs).reduce((acc, key) => {
  //         acc[key] = data[key] !== undefined ? data[key] : formInputs[key];
  //         return acc;
  //       }, {});

  //       setFormInputs(updatedInputs);
  //     } catch (err) {
  //       toast.error(
  //         err.response?.data?.message || err.message || "Xəta baş verdi",
  //         { id: "notifications-get-notification-error" }
  //       );
  //       navigate(-1);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   const validateForm = () => {
  //     return {
  //       campaign: !formInputs.campaign,
  //       ...(lowerCaseWallet() === "google" && { title: !formInputs.title }),
  //       message: !formInputs.message,
  //     };
  //   };

  //   const lowerCaseWallet = () => formInputs.wallet?.toLowerCase();

  //   const handleChangeFormInputValue = (e) => {
  //     const { name, value } = e.target;
  //     if (name === "message" && value.length > 150) return;
  //     setFormInputs({ ...formInputs, [name]: value });
  //     if (errors[name]) {
  //       setErrors({ ...errors, [name]: false });
  //     }
  //   };

  //   const handleSubmit = async (e) => {
  //     e.preventDefault();
  //     const newErrors = validateForm();
  //     setErrors(newErrors);

  //     if (Object.values(newErrors).some((err) => err)) return;

  //     id ? editUser() : addUser();
  //   };

  //   const addUser = async () => {
  //     try {
  //       if (loading) return;
  //       if (!["google", "apple"].includes(lowerCaseWallet())) {
  //         throw new Error("Wallet tipi tapılmadı");
  //       }
  //       setLoading(true);
  //       const payload = {
  //         message: formInputs.message,
  //         campaign: formInputs.campaign,
  //         ...(lowerCaseWallet() === "google" && { title: formInputs.title }),
  //       };
  //       await axiosInstance.post(`/admin/notifications/${lowerCaseWallet()}`, payload);
  //       navigate("/admn/notifications");
  //     } catch (err) {
  //       toast.error(
  //         err.response?.data?.message || err.message || "Xəta baş verdi",
  //         { id: "notifications-add-notification-error" }
  //       );
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   const editUser = async () => {
  //     try {
  //       if (loading) return;
  //       if (!["google", "apple"].includes(lowerCaseWallet())) {
  //         throw new Error("Wallet tipi tapılmadı");
  //       }
  //       setLoading(true);
  //       const payload = {
  //         message: formInputs.message,
  //         campaign: formInputs.campaign,
  //         ...(lowerCaseWallet() === "google" && { title: formInputs.title }),
  //       };
  //       await axiosInstance.patch(
  //         `/admin/notifications/${lowerCaseWallet()}/${id}`,
  //         payload
  //       );
  //       navigate(-1);
  //     } catch (err) {
  //       toast.error(
  //         err.response?.data?.message || err.message || "Xəta baş verdi",
  //         { id: "notifications-edit-notification-error" }
  //       );
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   const getInputClass = (field) => {
  //     if (errors[field]) return styles.error;
  //     if (formInputs[field]) return styles.success;
  //     return "";
  //   };

  //   return (
  //     <>
  //       <div className={styles.container}>
  //         <FormHeader
  //           buttonText="Geri"
  //           buttonImage="/back.svg"
  //           width="85px"
  //           headingText={id ? "" : "Əlavə et"}
  //           buttonLink={-1}
  //         />
  //         <form onSubmit={handleSubmit} className={styles.form}>
  //           <div className={`${styles.inputContainer} ${getInputClass("campaign")}`}>
  //             <CustomFormInput
  //               value={formInputs.campaign}
  //               onChange={handleChangeFormInputValue}
  //               label={"Kampaniya"}
  //               name={"campaign"}
  //               width={"100%"}
  //             />
  //           </div>

  //           {lowerCaseWallet() === "google" && (
  //             <div className={`${styles.inputContainer} ${getInputClass("title")}`}>
  //               <CustomFormInput
  //                 value={formInputs.title}
  //                 onChange={handleChangeFormInputValue}
  //                 label={"Başlıq"}
  //                 name={"title"}
  //                 width={"100%"}
  //               />
  //             </div>
  //           )}

  //           <div className={`${styles.textareaContainer} ${getInputClass("message")}`}>
  //             <label htmlFor="message">Mətn</label>
  //             <textarea
  //               value={formInputs.message}
  //               onChange={handleChangeFormInputValue}
  //               name="message"
  //               id="message"
  //               maxLength={150}
  //               className={styles.textarea}
  //             />
  //             <div
  //               className={styles.charLimit}
  //               style={{
  //                 color: formInputs.message.length >= 150 ? "red" : undefined,
  //               }}
  //             >
  //               {formInputs.message.length}/150
  //             </div>
  //           </div>

  //           <FormFooter />
  //         </form>
  //       </div>
  //       <SimpleBackdrop loading={loading} />
  //     </>
  //   );
  // };

  // export default AddNotification;

  /* eslint-disable react-hooks/exhaustive-deps */
import styles from "./style.module.scss";
import FormHeader from "../../../../components/admin/form-header";
import CustomFormInput from "../../../../components/custom-form-input";
import { useEffect, useState } from "react";
import FormFooter from "../../../../components/admin/form-footer";
import axiosInstance from "../../../../services/admin-api";
import toast from "react-hot-toast";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import SimpleBackdrop from "../../../../components/loader";

const AddNotification = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [loading, setLoading] = useState(false);
  const [formInputs, setFormInputs] = useState({
    campaign: "",
    title: "",
    message: "",
    wallet: "",
  });

  const [errors, setErrors] = useState({
    campaign: false,
    title: false,
    message: false,
  });

  useEffect(() => {
    if (id) {
      getNotification(id);
    } else {
      const isGoogle = location.pathname.includes("/notifications/add/google");
      const isApple = location.pathname.includes("/notifications/add/apple");
      const wallet = isGoogle ? "google" : isApple ? "apple" : null;
      setFormInputs((prev) => ({ ...prev, wallet }));
    }
  }, []);

  const getNotification = async (notificationId) => {
    try {
      setLoading(true);
      const res = await axiosInstance.get(`/admin/notifications/${notificationId}`);
      const data = res.data.data;

      const updatedInputs = Object.keys(formInputs).reduce((acc, key) => {
        acc[key] = data[key] !== undefined ? data[key] : formInputs[key];
        return acc;
      }, {});

      setFormInputs(updatedInputs);
    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Xəta baş verdi",
        { id: "notifications-get-notification-error" }
      );
      navigate(-1);
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    return {
      campaign: !formInputs.campaign,
      ...(lowerCaseWallet() === "google" && { title: !formInputs.title }),
      message: !formInputs.message,
    };
  };

  const lowerCaseWallet = () => formInputs.wallet?.toLowerCase();

  const handleChangeFormInputValue = (e) => {
    const { name, value } = e.target;
    if (name === "message" && value.length > 150) return;
    setFormInputs({ ...formInputs, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: false });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    setErrors(newErrors);

    if (Object.values(newErrors).some((err) => err)) return;

    id ? editUser() : addUser();
  };

  const addUser = async () => {
    try {
      if (loading) return;
      if (!["google", "apple"].includes(lowerCaseWallet())) {
        throw new Error("Wallet tipi tapılmadı");
      }
      setLoading(true);
      const payload = {
        message: formInputs.message,
        campaign: formInputs.campaign,
        ...(lowerCaseWallet() === "google" && { title: formInputs.title }),
      };
      await axiosInstance.post(`/admin/notifications/${lowerCaseWallet()}`, payload);
      navigate("/admn/notifications");
    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Xəta baş verdi",
        { id: "notifications-add-notification-error" }
      );
    } finally {
      setLoading(false);
    }
  };

  const editUser = async () => {
    try {
      if (loading) return;
      if (!["google", "apple"].includes(lowerCaseWallet())) {
        throw new Error("Wallet tipi tapılmadı");
      }
      setLoading(true);
      const payload = {
        message: formInputs.message,
        campaign: formInputs.campaign,
        ...(lowerCaseWallet() === "google" && { title: formInputs.title }),
      };
      await axiosInstance.patch(
        `/admin/notifications/${lowerCaseWallet()}/${id}`,
        payload
      );
      navigate(-1);
    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Xəta baş verdi",
        { id: "notifications-edit-notification-error" }
      );
    } finally {
      setLoading(false);
    }
  };

  const getInputClass = (field) => {
    if (id) return ""; // Edit rejimində heç bir border rəngi olmasın
    if (errors[field]) return styles.error;
    if (formInputs[field]) return styles.success;
    return "";
  };

  return (
    <>
      <div className={styles.container}>
        <FormHeader
          buttonText="Geri"
          buttonImage="/back.svg"
          width="85px"
          headingText={id ? "" : "Əlavə et"}
          buttonLink={-1}
        />
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={`${styles.inputContainer} ${getInputClass("campaign")}`}>
            <CustomFormInput
              value={formInputs.campaign}
              onChange={handleChangeFormInputValue}
              label={"Kampaniya"}
              name={"campaign"}
              width={"100%"}
            />
          </div>

          {lowerCaseWallet() === "google" && (
            <div className={`${styles.inputContainer} ${getInputClass("title")}`}>
              <CustomFormInput
                value={formInputs.title}
                onChange={handleChangeFormInputValue}
                label={"Başlıq"}
                name={"title"}
                width={"100%"}
              />
            </div>
          )}

          <div className={`${styles.textareaContainer} ${getInputClass("message")}`}>
            <label htmlFor="message">Mətn</label>
            <textarea
              value={formInputs.message}
              onChange={handleChangeFormInputValue}
              name="message"
              id="message"
              maxLength={150}
              className={styles.textarea}
            />
            <div
              className={styles.charLimit}
              style={{
                color: formInputs.message.length >= 150 ? "red" : undefined,
              }}
            >
              <i>{formInputs.message.length}/150</i>
            </div>
          </div>

          <FormFooter />
        </form>
      </div>
      <SimpleBackdrop loading={loading} />
    </>
  );
};

export default AddNotification;
