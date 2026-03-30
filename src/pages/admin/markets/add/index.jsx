


/* eslint-disable react-hooks/exhaustive-deps */
import styles from "./style.module.scss";
import FormHeader from "../../../../components/admin/form-header";
import CustomFormInput from "../../../../components/custom-form-input";
import { useEffect, useState } from "react";
import FormFooter from "../../../../components/admin/form-footer";
import axiosInstance from "../../../../services/admin-api";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import SimpleBackdrop from "../../../../components/loader";

const AddMarket = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formInputs, setFormInputs] = useState({
    name: "",
    longitude: "",
    latitude: "",
  });

  const [touched, setTouched] = useState({
    name: false,
    longitude: false,
    latitude: false,
  });

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 441);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 441);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const inputWidth = isMobile ? "374px" : "48%";

  useEffect(() => {
    if (id) getMarket(id);
  }, []);

  const getMarket = async (userId) => {
    try {
      setLoading(true);
      const res = await axiosInstance.get(`/admin/branch-coordinates/${userId}`);
      const data = res.data.data;

      const updated = Object.keys(formInputs).reduce((acc, key) => {
        acc[key] = data[key] || "";
        return acc;
      }, {});
      setFormInputs(updated);
    } catch (err) {
      toast.error(err.response?.data?.message || "Xəta baş verdi");
      navigate(-1);
    } finally {
      setLoading(false);
    }
  };

  const handleChangeFormInputValue = (e) => {
    const { name, value } = e.target;
    setFormInputs((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));

    // Dinamik olaraq input-un border rəngini dəyiş
    const inputEl = document.querySelector(`input[name="${name}"]`);
    if (inputEl) {
      if (!value.trim()) {
        inputEl.style.border = "1px solid red";
      } else {
        inputEl.style.border = "1px solid orange";
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const emptyFields = Object.entries(formInputs).filter(([key, val]) => !val.trim());

    // boş sahələri qırmızı rəng et
    emptyFields.forEach(([key]) => {
      const inputEl = document.querySelector(`input[name="${key}"]`);
      if (inputEl) inputEl.style.border = "1px solid red";
    });

    if (emptyFields.length) return;

    id ? editMarket() : addMarket();
  };

  const addMarket = async () => {
    try {
      setLoading(true);
      await axiosInstance.post(`/admin/branch-coordinates`, formInputs);
      navigate(-1);
    } catch (err) {
      toast.error(err.response?.data?.message || "Xəta baş verdi");
    } finally {
      setLoading(false);
    }
  };

  const editMarket = async () => {
    try {
      setLoading(true);
      await axiosInstance.patch(`/admin/branch-coordinates/${id}`, formInputs);
      navigate(-1);
    } catch (err) {
      toast.error(err.response?.data?.message || "Xəta baş verdi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className={styles.container}>
        <FormHeader
          buttonText="Geri"
          buttonImage="/back.svg"
          width="85px"
          headingText={"Əlavə et"}
          buttonLink={-1}
        />
        <form onSubmit={handleSubmit}>
          <CustomFormInput
            value={formInputs.name}
            onChange={handleChangeFormInputValue}
            label={"Filial"}
            name={"name"}
            width="100%"
          />
          <CustomFormInput
            value={formInputs.longitude}
            onChange={handleChangeFormInputValue}
            label={"Longitude"}
            name={"longitude"}
            width={inputWidth}
          />
          <CustomFormInput
            value={formInputs.latitude}
            onChange={handleChangeFormInputValue}
            label={"Latitude"}
            name={"latitude"}
            width={inputWidth}
          />
          <FormFooter />
        </form>
      </div>
      <SimpleBackdrop loading={loading} />
    </>
  );
};

export default AddMarket;
