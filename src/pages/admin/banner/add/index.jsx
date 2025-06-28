// import styles from "./style.module.scss";
// import FormHeader from "../../../../components/admin/form-header";
// import FormFooter from "../../../../components/admin/form-footer";
// import axiosInstance from "../../../../services/admin-api";
// import toast from "react-hot-toast";
// import { useNavigate, useSearchParams } from "react-router-dom";
// import { useState } from "react";
// import SimpleBackdrop from "../../../../components/loader";
// import { FiX } from "react-icons/fi";

// const AddBanner = () => {
//   const [searchParams] = useSearchParams();
//   const cardType = searchParams.get("cardType");
//   const navigate = useNavigate();

//   const [fileName, setFileName] = useState("");
//   const [error, setError] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       if (loading) return;
//       const formData = new FormData(e.target);
//       const file = formData.get("file");

//       if (!file || file.size === 0) {
//         setError(true);
//         return;
//       }

//       setError(false);
//       setLoading(true);
//       await axiosInstance.post(
//         `/admin/wallet-files?cardType=${cardType}`,
//         formData,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );
//       navigate(-1);
//     } catch (err) {
//       toast.error(
//         err.response?.data?.message || err.message || "Xəta baş verdi",
//         { id: "banner-add-banner-error" }
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setFileName(file.name);
//       setError(false);
//     }
//   };
//   const [isDragging, setIsDragging] = useState(false);

//   return (
//     <>
//       <div className={styles.container}>
//         <FormHeader
//           buttonText="Geri"
//           buttonImage="/back.svg"
//           width="85px"
//           headingText="Dəyiş"
//           buttonLink={-1}
        
//         />
            
//         <form onSubmit={handleSubmit}>
//           <label
//             htmlFor="file-upload"
//             className={styles.file_input}
//             onDragOver={(e) => {
//               e.preventDefault();
//               e.stopPropagation();
//               setIsDragging(true);
//             }}
//             onDragLeave={(e) => {
//               e.preventDefault();
//               e.stopPropagation();
//               setIsDragging(false);
//             }}
//             onDrop={(e) => {
//               e.preventDefault();
//               e.stopPropagation();
//               setIsDragging(false);

//               const file = e.dataTransfer.files[0];
//               if (file) {
//                 const dataTransfer = new DataTransfer();
//                 dataTransfer.items.add(file);
//                 document.getElementById("file-upload").files =
//                   dataTransfer.files;

//                 setFileName(file.name);
//                 setError(false);
//               }
//             }}
//             style={{
//               border: error ? "1px solid #eb5757" : undefined,
//               backgroundColor: isDragging ? "rgb(236, 236, 236)" : undefined,
//               transition: "0.2s",
//             }}
//           >
//             <div className={styles.upload_pic}>
//               <img src="/upload-file.svg" alt="" />
//             </div>

//             <p>
//               {fileName ? (
//                 <span className={styles.file_name}>
//                   <span>{fileName}</span>

//                   <FiX
//                     onClick={(e) => {
//                       e.preventDefault();
//                       setFileName("");
//                       const fileInput = document.getElementById("file-upload");
//                       if (fileInput) {
//                         fileInput.value = "";
//                       }
//                     }}
//                   />
//                 </span>
//               ) : (
//                 <>
//                   <span className={styles.add_image}>Şəkli yükləyin </span>
//                   <span className={styles.drag_image}>
//                     və ya şəkli sürüşdürüb atın
//                   </span>
//                 </>
//               )}
//             </p>
//           </label>

//           <input
//             type="file"
//             name="file"
//             id="file-upload"
//             style={{ display: "none" }}
//             onChange={handleFileChange}
//           />

//           <FormFooter />
//         </form>
//       </div>
//       <SimpleBackdrop loading={loading} />
//     </>
//   );
// };

// export default AddBanner;
import styles from "./style.module.scss";
import FormHeader from "../../../../components/admin/form-header";
import FormFooter from "../../../../components/admin/form-footer";
import axiosInstance from "../../../../services/admin-api";
import toast from "react-hot-toast";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useState } from "react";
import SimpleBackdrop from "../../../../components/loader";
import { FiX } from "react-icons/fi";

const AddBanner = () => {
  const [searchParams] = useSearchParams();
  const cardType = searchParams.get("cardType");
  const navigate = useNavigate();

  const [fileName, setFileName] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (loading) return;
      const formData = new FormData(e.target);
      const file = formData.get("file");

      if (!file || file.size === 0) {
        setError(true);
        return;
      }

      if (file.type !== "image/png") {
        toast.error("Yalnız PNG formatına icazə verilir");
        setError(true);
        return;
      }

      setError(false);
      setLoading(true);

      await axiosInstance.post(
        `/admin/wallet-files?cardType=${cardType}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      navigate(-1);
    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Xəta baş verdi",
        { id: "banner-add-banner-error" }
      );
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type !== "image/png") {
        toast.error("Yalnız PNG formatına icazə verilir");
        e.target.value = "";
        setFileName("");
        return;
      }

      setFileName(file.name);
      setError(false);
    }
  };

  return (
    <>
      <div className={styles.container}>
        
        <FormHeader
          buttonText="Geri"
          buttonImage="/back.svg"
          width="85px"
          headingText="Dəyiş"
          buttonLink={-1}
          
        />
       
 

        <form onSubmit={handleSubmit}>
          <label
            htmlFor="file-upload"
            className={styles.file_input}
            onDragOver={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsDragging(true);
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsDragging(false);
            }}
            onDrop={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsDragging(false);

              const file = e.dataTransfer.files[0];
              if (file) {
                if (file.type !== "image/png") {
                  toast.error("Yalnız PNG formatına icazə verilir");
                  return;
                }

                const dataTransfer = new DataTransfer();
                dataTransfer.items.add(file);
                document.getElementById("file-upload").files =
                  dataTransfer.files;

                setFileName(file.name);
                setError(false);
              }
            }}
            style={{
              border: error ? "1px solid #eb5757" : undefined,
              backgroundColor: isDragging ? "rgb(236, 236, 236)" : undefined,
              transition: "0.2s",
            }}
          >
            <div className={styles.upload_pic}>
              <img src="/upload-file.svg" alt="" />
            </div>

            <p>
              {fileName ? (
                <span className={styles.file_name}>
                  <span>{fileName}</span>

                  <FiX
                    onClick={(e) => {
                      e.preventDefault();
                      setFileName("");
                      const fileInput = document.getElementById("file-upload");
                      if (fileInput) {
                        fileInput.value = "";
                      }
                    }}
                  />
                </span>
              ) : (
                <>
                  <span className={styles.add_image}>Şəkli yükləyin </span>
                  <span className={styles.drag_image}>
                    və ya şəkli sürüşdürüb atın
                  </span>
                </>
              )}
            </p>
          </label>

          <input
            type="file"
            name="file"
            id="file-upload"
            accept="image/png"
            style={{ display: "none" }}
            onChange={handleFileChange}
          />

          <FormFooter />
        </form>
      </div>
      <SimpleBackdrop loading={loading} />
    </>
  );
};

export default AddBanner;

