import styles from "./style.module.scss";
import FormHeader from "../../../../components/admin/form-header";
import FormFooter from "../../../../components/admin/form-footer";
import axiosInstance from "../../../../services/admin-api";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import SimpleBackdrop from "../../../../components/loader";

const AddStaticData = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState({ name: false, value: false });

  const [formInputs, setFormInputs] = useState({
    name: "",
    value: "",
  });

  const getInputStyle = (name) => {
    const baseStyle = {
      width: "100%",
      padding: "10px 14px",
      borderRadius: "8px",
      outline: "none",
      border: "1px solid #EAECF0", 
      transition: "border-color 0.3s",
    };

    if (!touched[name]) return baseStyle;

    if (!formInputs[name].trim()) {
      return { ...baseStyle, border: "1px solid #FF0000" };
    } else {
      return { ...baseStyle, border: "1px solid #FFA500" }; 
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormInputs({ ...formInputs, [name]: value });
    if (!touched[name]) setTouched({ ...touched, [name]: true });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newTouched = { name: true, value: true };
    setTouched(newTouched);
    
    const hasEmptyFields = !formInputs.name.trim() || !formInputs.value.trim();
    
    if (hasEmptyFields) {
      return; 
    }

    try {
      setLoading(true);
      if (id) {
        await axiosInstance.patch(`/admin/static-data/${id}`, formInputs);
      } else {
        await axiosInstance.post(`/admin/static-data`, formInputs);
      }
      navigate(-1); 
    } catch (err) {
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      const fetchData = async () => {
        try {
          setLoading(true);
          const res = await axiosInstance.get(`/admin/static-data/${id}`);
          setFormInputs({
            name: res.data.data.name || "",
            value: res.data.data.value || "",
          });
        } catch (err) {
          navigate(-1);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }
  }, [id]);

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
        
        <form onSubmit={handleSubmit} className={styles.form}>
          <div style={{ width: "48%" }}>
            <label style={{ display: "block", marginBottom: "6px" }}>Başlıq</label>
            <input
              name="name"
              value={formInputs.name}
              onChange={handleChange}
              style={getInputStyle("name")}
            />
          </div>
          
          <div style={{ width: "48%" }}>
            <label style={{ display: "block", marginBottom: "6px" }}>Əlaqə vasitəsi</label>
            <input
              name="value"
              value={formInputs.value}
              onChange={handleChange}
              style={getInputStyle("value")}
            />
          </div>
          
          <FormFooter />
        </form>
      </div>
      <SimpleBackdrop loading={loading} />
    </>
  );
};

export default AddStaticData;



// /* eslint-disable react-hooks/exhaustive-deps */
// import styles from "./style.module.scss";
// import FormHeader from "../../../../components/admin/form-header";
// import FormFooter from "../../../../components/admin/form-footer";
// import axiosInstance from "../../../../services/admin-api";
// import { useNavigate, useParams } from "react-router-dom";
// import { useEffect, useState } from "react";
// import SimpleBackdrop from "../../../../components/loader";

// const AddStaticData = ({ onCloseModal }) => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [loading, setLoading] = useState(false);
//   const [touched, setTouched] = useState({ name: false, value: false });

//   const [formInputs, setFormInputs] = useState({
//     name: "",
//     value: "",
//   });

//   const isMobile = window.innerWidth <= 402;

//   const getInputStyle = (name) => {
//     const baseStyle = {
//       width: "100%",
//       padding: "10px 14px",
//       borderRadius: "8px",
//       outline: "none",
//       border: "1px solid #EAECF0",
//       transition: "border-color 0.3s",
//     };

//     if (!touched[name]) return baseStyle;

//     if (!formInputs[name].trim()) {
//       return { ...baseStyle, border: "1px solid #FF0000" };
//     } else {
//       return { ...baseStyle, border: "1px solid #FFA500" };
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormInputs({ ...formInputs, [name]: value });
//     if (!touched[name]) setTouched({ ...touched, [name]: true });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const newTouched = { name: true, value: true };
//     setTouched(newTouched);

//     const hasEmptyFields = !formInputs.name.trim() || !formInputs.value.trim();
//     if (hasEmptyFields) return;

//     try {
//       setLoading(true);
//       if (id) {
//         await axiosInstance.patch(`/admin/static-data/${id}`, formInputs);
//       } else {
//         await axiosInstance.post(`/admin/static-data`, formInputs);
//       }
//       if (onCloseModal) {
//         onCloseModal();
//       } else {
//         navigate(-1);
//       }
//     } catch (err) {
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (id) {
//       const fetchData = async () => {
//         try {
//           setLoading(true);
//           const res = await axiosInstance.get(`/admin/static-data/${id}`);
//           setFormInputs({
//             name: res.data.data.name || "",
//             value: res.data.data.value || "",
//           });
//         } catch (err) {
//           navigate(-1);
//         } finally {
//           setLoading(false);
//         }
//       };
//       fetchData();
//     }
//   }, [id]);

//   return (
//     <>
//       <div className={`${styles.container} ${isMobile ? styles.mobileModal : ""}`}>
//         <FormHeader
//           buttonText=""
//           buttonImage={isMobile ? "xclose.svg" : "/back.svg"}
//           width="40px"
//           headingText={id ? "Redaktə et" : "Əlavə et"}
//           buttonLink={isMobile ? onCloseModal : -1}
//         />

//         <form onSubmit={handleSubmit} className={styles.form}>
//           <div style={{ width: "48%" }}>
//             <label>Başlıq</label>
//             <input
//               name="name"
//               value={formInputs.name}
//               onChange={handleChange}
//               style={getInputStyle("name")}
//             />
//           </div>

//           <div style={{ width: "48%" }}>
//             <label>Əlaqə vasitəsi</label>
//             <input
//               name="value"
//               value={formInputs.value}
//               onChange={handleChange}
//               style={getInputStyle("value")}
//             />
//           </div>

//           <FormFooter />
//         </form>
//       </div>
//       <SimpleBackdrop loading={loading} />
//     </>
//   );
// };

// export default AddStaticData;
