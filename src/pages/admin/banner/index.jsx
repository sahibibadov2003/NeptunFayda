// import { useEffect, useState } from "react";
// import CustomTable from "../../../components/admin/custom-table";
// import axiosInstance from "../../../services/admin-api";
// import toast from "react-hot-toast";
// import { useNavigate } from "react-router-dom";
// import ViewImage from "../../../components/admin/view-image";
// import SimpleBackdrop from "../../../components/loader";

// const Banner = () => {
//   const navigate = useNavigate();

//   const TableHeading = () => {
//     return (
//       <tr>
//         <th style={{ width: "85%" }}>Kart növü</th>
//         <th style={{ width: "15%" }}></th>
//       </tr>
//     );
//   };

//   const TableBody = () => {
//     return data.map((item, index) => (
//       <tr key={index}>
//         <td>
//           {item.cardType == "SIMPLE"
//             ? "Standart"
//             : item.cardType == "CLASSIC"
//             ? "Klassik"
//             : item.cardType}
//         </td>
//         <td>
//           <div
//             style={{
//               display: "flex",
//               height: "100%",
//               gap: "24px",
//               alignItems: "center",
//             }}
//           >
//             <img
//               src="/eye.svg"
//               alt=""
//               width={23}
//               onClick={() => openModal(item)}
//             />
//             <img
//               src="/edit.svg"
//               alt=""
//               width={17}
//               onClick={() =>
//                 navigate(`/admn/banner/add?cardType=${item.cardType}`)
//               }
//             />
//           </div>
//         </td>
//       </tr>
//     ));
//   };
//   const [loading, setLoading] = useState(false);
//   const openModal = async (item) => {
//     try {
//       if (loading || currentItem.cardType) return;
//       setLoading(true);
//       let res = await axiosInstance.get(
//         `/admin/wallet-files/files/${item.id}`,
//         { responseType: "blob" }
//       );
//       if (res.data) {
//         const imageUrl = URL.createObjectURL(res.data);
//         setCurrentItem({ ...item, file: imageUrl });
//       } else {
//         setCurrentItem({});
//       }
//     } catch (err) {
//       toast.error(
//         err.response?.data?.message || err.message || "Xəta baş verdi",
//         { id: "banner-open-modal-error" }
//       );
//       setCurrentItem({});
//     } finally {
//       setLoading(false);
//     }
//   };

//   const [data, setData] = useState([]);

//   const getData = async () => {
//     try {
//       setLoading(true);
//       let res = await axiosInstance.get(`/admin/wallet-files`);
//       setData(res.data.data ?? []);
//     } catch (err) {
//       toast.error(
//         err.response?.data?.message || err.message || "Xəta baş verdi",
//         { id: "banner-get-data-error" }
//       );
//       setData([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getData();
//   }, []);

//   const [currentItem, setCurrentItem] = useState({});
//   return (
//     <>
//       <CustomTable
//         headingText={
//           <>
//             <span>Banner</span>
//             <span
//               style={{
//                 fontSize: "14px",
//                 position: "absolute",
//                 top: "50%",
//                 left: "50%",
//                 transform: "translate(-50%, -50%)",
//               }}
//             >
//              Banner ölçüsü: 1125x432
//             </span>
//           </>
//         }
//         TableHeading={TableHeading}
//         TableBody={TableBody}
//         getData={getData}

        
//       />
//       <ViewImage
//         currentItem={currentItem}
//         handleClose={() => setCurrentItem({})}
//       />
//       <SimpleBackdrop loading={loading} />
//     </>
//   );
// };

// export default Banner;


import React, { useEffect, useState } from "react";
import CustomTable from "../../../components/admin/custom-table";
import axiosInstance from "../../../services/admin-api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import ViewImage from "../../../components/admin/view-image";
import SimpleBackdrop from "../../../components/loader";
import styles from './style.module.scss';

const Banner = () => {
  const navigate = useNavigate();

  const TableHeading = () => {
    return (
      <tr className={styles.bannerCard} >
        <th style={{ width: "85%" }} className={styles.hideOnMobile}>Kart növü</th>
        <th style={{ width: "15%" }} className={styles.hideOnMobile}></th>
      </tr>
    );
  };

  const TableBody = () => {
    return data.map((item, index) => (
      <>
        <tr key={index} className={styles.mobileMessageRow}>
          <td colSpan={3}>
            {item.cardType === "SIMPLE"
              ? "Standart"
              : item.cardType === "CLASSIC"
                ? "Klassik"
                : item.cardType}
          </td>
          <td>
            <div className={styles.showIcon}>
              <img
                src="/eye.svg"
                alt="view"
                width={20}
                onClick={() => openModal(item)}
              />
              <img
                src="/edit.svg"
                alt="edit"
                width={17}
                onClick={() =>
                  navigate(`/admn/banner/add?cardType=${item.cardType}`)
                }
                 style={{marginRight:"15px"}}
              />
            </div>
          </td>
        </tr>
        <div key={`mobile-${index}`} className={styles.responsiveCard}>
            <div className={styles.cardTypeRow}>
              <p className={styles.showCard}>Kart növü</p>
              <span className={styles.cardType}>
                {item.cardType === "SIMPLE"
                  ? "Standart"
                  : item.cardType === "CLASSIC"
                    ? "Klassik"
                    : item.cardType}
              </span>
            </div>
            <div className={styles.showIcon}>
              <img
                src="/eye.svg"
                alt=""
                width={20}
                onClick={() => openModal(item)}
                style={{ cursor: "pointer" }}
              />
              <img
                src="/edit.svg"
                alt=""
                width={17}
                onClick={() =>
                  navigate(`/admn/banner/add?cardType=${item.cardType}`)
                }
                style={{ cursor: "pointer" }}
              />
            </div>
          </div>
      </>
    ));
  };

  const [loading, setLoading] = useState(false);

  const openModal = async (item) => {
    try {
      if (loading || currentItem.cardType) return;
      setLoading(true);
      let res = await axiosInstance.get(
        `/admin/wallet-files/files/${item.id}`,
        { responseType: "blob" }
      );
      if (res.data) {
        const imageUrl = URL.createObjectURL(res.data);
        setCurrentItem({ ...item, file: imageUrl });
      } else {
        setCurrentItem({});
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Xəta baş verdi",
        { id: "banner-open-modal-error" }
      );
      setCurrentItem({});
    } finally {
      setLoading(false);
    }
  };

  const [data, setData] = useState([]);

  const getData = async () => {
    try {
      setLoading(true);
      let res = await axiosInstance.get(`/admin/wallet-files`);
      setData(res.data.data ?? []);
    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Xəta baş verdi",
        { id: "banner-get-data-error" }
      );
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const [currentItem, setCurrentItem] = useState({});

  return (
    <>
      <CustomTable
        headingText={
          <>
            <span>Banner</span>
            <span
              style={{
                fontSize: "14px",
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}
            >
            </span>
          </>
        }
        TableHeading={TableHeading}
        TableBody={TableBody}
        getData={getData}
      />
      <ViewImage
        currentItem={currentItem}
        handleClose={() => setCurrentItem({})}
      />
      <SimpleBackdrop loading={loading} />
    </>
  );
};

export default Banner;
