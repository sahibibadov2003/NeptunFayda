// import React, { useEffect, useRef, useState } from "react";
// import CustomTable from "../../../components/admin/custom-table";
// import axiosInstance from "../../../services/admin-api";
// import toast from "react-hot-toast";
// import CustomAlertPopup from "../../../components/admin/custom-alert-popup";
// import { useNavigate } from "react-router-dom";
// import SimpleBackdrop from "../../../components/loader";
// import { Checkbox, ConfigProvider, Input, Modal } from "antd";
// import CustomMenu from "../../../components/admin/custom-menu";
// import styles from "./style.module.scss";


// const themeConfig = {
//   token: {
//     color: "#fff",
//     colorPrimary: "#FFF",
//   },
//   components: {
//     Checkbox: {
//       borderRadius: 4,
//       colorPrimary: "#f27d02",
//       colorPrimaryHover: "#f27d02",
//       colorBorder: "#d9d9d9",
//       colorBgContainerDisabled: "#f27d02",
//     },
//   },
// };

// const Notifications = () => {
//   const navigate = useNavigate();

//   const [statusMenu, setStatusMenu] = useState(false);
//   const [appleGoogleMenu, setAppleGoogleMenu] = useState(false);

//   const statusThRef = useRef(null);
//   const appleGoogleThRef = useRef(null);

//   const [statusCheckboxValue, setStatusCheckboxValue] = useState([]);
//   const [appleGoogleCheckboxValue, setAppleGoogleCheckboxValue] = useState([]);

//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [currentItem, setCurrentItem] = useState(null);
//   const [pagination, setPagination] = useState({
//     pageNumber: 1,
//     totalPages: 1,
//   });

//   const [viewModalOpen, setViewModalOpen] = useState(false);
//   const [modalData, setModalData] = useState(null);

//   const [charCount, setCharCount] = useState(0);

//   const openModal = (item) => {
//     const messageText = item.message?.split(";").map(line => line.trim()).join("\n") || "";
//     setCharCount(messageText.length);
//     setModalData(item);
//     setViewModalOpen(true);
//   };

//   const closeModal = () => {
//     setViewModalOpen(false);
//     setModalData(null);
//   };

//   const changeStatusCheckbox = (checkedValues) => {
//     setStatusCheckboxValue(checkedValues);
//     setStatusMenu(false);
//   };

//   const changeAppleGoogleCheckbox = (checkedValues) => {
//     setAppleGoogleCheckboxValue(checkedValues);
//     setAppleGoogleMenu(false);
//   };

//   const TableHeading = () => (
//     <>
//       <tr className={styles.notHeading}>
//         <th style={{ width: "5%" }}>№</th>
//         <th style={{ width: "10%" }}>Tarix</th>
//         <th style={{ width: "10%" }}>Kampaniya</th>
//         <th style={{ width: "10%" }}>
//           <span
//             ref={appleGoogleThRef}
//             onClick={(e) => {
//               e.preventDefault();
//               setAppleGoogleMenu(!appleGoogleMenu);
//             }}
//             style={{ display: "inline-flex", gap: "4px", alignItems: "center" }}
//           >
//             Apple/Google
//             <img
//               src="/arrow-down.svg"
//               alt=""
//               style={{
//                 transform: appleGoogleMenu ? "rotate(180deg)" : "rotate(0deg)",
//                 cursor: "pointer",
//               }}
//             />
//           </span>
//           <CustomMenu open={appleGoogleMenu} setOpen={setAppleGoogleMenu}>
//             <Checkbox.Group
//               style={{
//                 height: "84px",
//                 display: "flex",
//                 flexDirection: "column",
//                 gap: "12px",
//                 justifyContent: "center",
//                 alignContent: "center",
//               }}
//               onChange={changeAppleGoogleCheckbox}
//               value={appleGoogleCheckboxValue}
//             >
//               <ConfigProvider theme={themeConfig}>
//                 <Checkbox
//                   style={{ fontSize: "14px", color: "#344054" }}
//                   value="APPLE"
//                 >
//                   Apple
//                 </Checkbox>
//               </ConfigProvider>
//               <ConfigProvider theme={themeConfig}>
//                 <Checkbox
//                   style={{ fontSize: "14px", color: "#344054" }}
//                   value="GOOGLE"
//                 >
//                   Google
//                 </Checkbox>
//               </ConfigProvider>
//             </Checkbox.Group>
//           </CustomMenu>
//         </th>
//         <th style={{ width: "10%" }}>Mətn</th>
//         <th style={{ width: "6%" }}>
//           <span
//             ref={statusThRef}
//             onClick={(e) => {
//               e.preventDefault();
//               setStatusMenu(!statusMenu);
//             }}
//             style={{ display: "inline-flex", gap: "4px", alignItems: "center" }}
//           >
//             Status
//             <img
//               src="/arrow-down.svg"
//               alt=""
//               style={{
//                 transform: statusMenu ? "rotate(180deg)" : "rotate(0deg)",
//                 cursor: "pointer",
//               }}
//             />
//           </span>
//           <CustomMenu open={statusMenu} setOpen={setStatusMenu}>
//             <Checkbox.Group
//               style={{
//                 height: "84px",
//                 display: "flex",
//                 flexDirection: "column",
//                 gap: "12px",
//                 justifyContent: "center",
//                 alignContent: "center",
//               }}
//               onChange={changeStatusCheckbox}
//               value={statusCheckboxValue}
//             >
//               <ConfigProvider theme={themeConfig}>
//                 <Checkbox style={{ fontSize: "14px", color: "#344054" }} value={1}>
//                   Göndərilib
//                 </Checkbox>
//               </ConfigProvider>
//               <ConfigProvider theme={themeConfig}>
//                 <Checkbox style={{ fontSize: "14px", color: "#344054" }} value={2}>
//                   Gözləmədə
//                 </Checkbox>
//               </ConfigProvider>
//             </Checkbox.Group>
//           </CustomMenu>
//         </th>
//         <th style={{ width: "7%" }}></th>
//       </tr>

//       <div className={styles.mobileFilters}>
//         <div className={styles.filterGroupBox}>
//           <span
//             onClick={(e) => {
//               e.preventDefault();
//               setStatusMenu(!statusMenu);
//             }}
//           >
//             Status
//             <img
//               src="/arrow-down.svg"
//               alt="arrow"
//               style={{
//                 transform: statusMenu ? "rotate(180deg)" : "rotate(0deg)",
//                 cursor: "pointer",
//               }}
//             />
//           </span>
//           <CustomMenu open={statusMenu} setOpen={setStatusMenu}>
//             <Checkbox.Group
//               onChange={changeStatusCheckbox}
//               value={statusCheckboxValue}
//               style={{
//                 display: "flex",
//                 flexDirection: "column",
//                 gap: "12px",
//                 justifyContent: "center",
//               }}
//             >
//               <ConfigProvider theme={themeConfig}>
//                 <Checkbox style={{ fontSize: "14px", color: "#344054" }} value={1}>
//                   Göndərilib
//                 </Checkbox>
//               </ConfigProvider>
//               <ConfigProvider theme={themeConfig}>
//                 <Checkbox style={{ fontSize: "14px", color: "#344054" }} value={2}>
//                   Gözləmədə
//                 </Checkbox>
//               </ConfigProvider>
//             </Checkbox.Group>
//           </CustomMenu>
//         </div>

//         <div className={styles.filterGroupBox}>
//           <span
//             onClick={(e) => {
//               e.preventDefault();
//               setAppleGoogleMenu(!appleGoogleMenu);
//             }}
//           >
//             Apple/Google
//             <img
//               src="/arrow-down.svg"
//               alt="arrow"
//               style={{
//                 transform: appleGoogleMenu ? "rotate(180deg)" : "rotate(0deg)",
//                 cursor: "pointer",
//               }}
//             />
//           </span>
//           <CustomMenu open={appleGoogleMenu} setOpen={setAppleGoogleMenu}>
//             <Checkbox.Group
//               onChange={changeAppleGoogleCheckbox}
//               value={appleGoogleCheckboxValue}
//               style={{
//                 display: "flex",
//                 flexDirection: "column",
//                 gap: "12px",
//                 justifyContent: "center",
//               }}
//             >
//               <ConfigProvider theme={themeConfig}>
//                 <Checkbox style={{ fontSize: "14px", color: "#344054" }} value="APPLE">
//                   Apple
//                 </Checkbox>
//               </ConfigProvider>
//               <ConfigProvider theme={themeConfig}>
//                 <Checkbox style={{ fontSize: "14px", color: "#344054" }} value="GOOGLE">
//                   Google
//                 </Checkbox>
//               </ConfigProvider>
//             </Checkbox.Group>
//           </CustomMenu>
//         </div>
//       </div>


//     </>
//   );

//   const TableBody = () => {
//     return data.map((item, index) => (
//       <React.Fragment key={index}>
//         <tr key={index} className={styles.cardBody} style={{ verticalAlign: "middle", height: "40px" }}>
//           <td>{index + 1}</td>
//           <td>{item.createdAt}</td>
//           <td title={item.campaign} style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", paddingRight: "12px" }}>
//             {item.campaign}
//           </td>
//           <td style={{ paddingRight: "12px" }}>{item.wallet}</td>
//           <td title={item.message} style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", paddingRight: "12px" }}>
//             {item.message}
//           </td>
//           <td>
//             <div
//               style={{
//                 display: "inline-flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 height: "22px",
//                 padding: "0 8px",
//                 border: `1px solid ${item.sent ? "#ABEFC6" : "#EAECF0"}`,
//                 borderRadius: "12px",
//                 backgroundColor: item.sent ? "#ECFDF3" : "#F9FAFB",
//                 cursor: !item.sent ? "pointer" : "default",
//               }}
//               onClick={() => !item.sent && setCurrentItem({ ...item, itemType: "send" })}
//             >
//               <span style={{ color: item.sent ? "#067647" : "#344054", fontSize: "12px" }}>
//                 {item.sent ? "Göndərilib" : "Gözləmədə"}
//               </span>
//             </div>
//           </td>
//           <td>
//             <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
//               <img
//                 src="/eye.svg"
//                 alt="view"
//                 width={23}
//                 onClick={() => openModal(item)}
//                 style={{ cursor: "pointer" }}
//               />
//               {!item.sent && (
//                 <>
//                   <img
//                     src="/delete.svg"
//                     alt="delete"
//                     width={17}
//                     onClick={() => setCurrentItem({ ...item, itemType: "delete" })}
//                     style={{ cursor: "pointer" }}
//                   />
//                   <img
//                     src="/edit.svg"
//                     alt="edit"
//                     width={17}
//                     onClick={() => navigate(`/admn/notifications/${item.id}`)}
//                     style={{ cursor: "pointer" }}
//                   />
//                 </>
//               )}
//             </div>
//           </td>
//         </tr>

//         <div className={styles.cardWrapper}>
//           <div key={`mobile-${index}`} className={styles.mobileCard}>
//             <div className={styles.cardContent}>
//               <div className={styles.infoColumn}>
//                 <div className={styles.infoRow}>
//                   <span className={styles.label}>Tarix</span>
//                   <span className={styles.value}>{item.createdAt}</span>
//                 </div>

//                 <div className={styles.infoRow}>
//                   <span className={styles.label}>Kampaniya</span>
//                   <span className={styles.value}>{item.campaign}</span>
//                 </div>

//                 <div className={styles.infoRow}>
//                   <span className={styles.label}>Wallet</span>
//                   <span className={styles.value}>{item.wallet}</span>
//                 </div>

//                 <div className={styles.infoRow}>
//                   <span className={styles.label}>Mətn</span>
//                   <span className={styles.value} >{item.message}</span>
//                 </div>

//                 <div className={styles.infoRow}>
//                   <span className={styles.label}>Status</span>
//                   <div
//                     style={{
//                       display: "inline-flex",
//                       alignItems: "center",
//                       height: "22px",
//                       padding: "0 8px",
//                       border: `1px solid ${item.sent ? "#ABEFC6" : "#EAECF0"}`,
//                       borderRadius: "12px",
//                       backgroundColor: item.sent ? "#ECFDF3" : "#F9FAFB",
//                     }}
//                     onClick={() => !item.sent && setCurrentItem({ ...item, itemType: "send" })}
//                   >
//                     <span style={{ color: item.sent ? "#067647" : "#344054", fontSize: "12px" }}>
//                       {item.sent ? "Göndərilib" : "Gözləmədə"}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//               <div className={styles.actionsColumn}>
//                 <img
//                   src="/eye.svg"
//                   alt="view"
//                   width={23}
//                   onClick={() => openModal(item)}
//                   style={{ cursor: "pointer" }}
//                 />
//                 {!item.sent && (
//                   <>
//                     <img
//                       src="/delete.svg"
//                       alt="delete"
//                       width={17}
//                       onClick={() => setCurrentItem({ ...item, itemType: "delete" })}
//                       style={{ cursor: "pointer" }}
//                     />
//                     <img
//                       src="/edit.svg"
//                       alt="edit"
//                       width={17}
//                       onClick={() => navigate(`/admn/notifications/${item.id}`)}
//                       style={{ cursor: "pointer" }}
//                     />
//                   </>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </React.Fragment>
//     ));
//   };

//   const getData = async (url) => {
//     let urlToSend = url;
//     try {
//       setLoading(true);
//       if (statusCheckboxValue.length === 1) {
//         urlToSend += `&sent=${statusCheckboxValue[0] === 1}`;
//       }
//       if (appleGoogleCheckboxValue.length === 1) {
//         urlToSend += `&wallet=${appleGoogleCheckboxValue[0]}`;
//       }
//       const res = await axiosInstance.get(`/admin/notifications?${urlToSend}`);
//       setData(res.data.data ?? []);
//       setPagination({
//         pageNumber: res.data.number,
//         totalPages: res.data.totalPages,
//       });
//     } catch (err) {
//       toast.error(
//         err.response?.data?.message || err.message || "Xəta baş verdi",
//         { id: "notifications-get-data-error" }
//       );
//       setData([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const deleteNotification = async () => {
//     try {
//       if (loading) return;
//       setLoading(true);
//       await axiosInstance.delete(`/admin/notifications/${currentItem.id}`);
//       setCurrentItem(null);
//       getData("pageNumber=1&pageSize=10");
//     } catch (err) {
//       toast.error(
//         err.response?.data?.message || err.message || "Xəta baş verdi",
//         { id: "notifications-delete-notification-error" }
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const sendNotification = async () => {
//     try {
//       if (loading) return;
//       setLoading(true);
//       await axiosInstance.post(`/admin/notifications/${currentItem.id}/sending`);
//       setCurrentItem(null);
//       getData(`pageNumber=${pagination.pageNumber}&pageSize=10`);
//     } catch (err) {
//       toast.error(
//         err.response?.data?.message || err.message || "Xəta baş verdi",
//         { id: "notifications-send-notification-error" }
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getData("pageNumber=1&pageSize=10");
//   }, [statusCheckboxValue, appleGoogleCheckboxValue]);

//   return (
//     <>
//       <CustomTable
//         headingText={
//           <>
//             <span >Bildirişlər</span>
//             <span className={styles.bildislersapan}  style={{ fontSize: "14px", position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}>
//               Gündəlik 3 bildiriş göndərmə limiti var
//             </span>
//           </>
//         }


//         TableHeading={TableHeading}
//         TableBody={TableBody}
//         pagination={pagination}
//         getData={getData}
//         addButtonLink="/admn/notifications/add"
//       />

//       <CustomAlertPopup
//         item={currentItem?.itemType === "delete"}
//         handleClose={() => setCurrentItem(null)}
//         handleSubmit={deleteNotification}
//       />
//       <CustomAlertPopup
//         item={currentItem?.itemType === "send"}
//         handleClose={() => setCurrentItem(null)}
//         handleSubmit={sendNotification}
//         headingText="Göndərməkdə əminsiniz?"
//         buttonText="Göndər"
//       />
//       <Modal
//         open={viewModalOpen}
//         onCancel={closeModal}
//         footer={null}
//         centered
//         closeIcon={null}
//         width={609}
//         height={399}
//         top={245}
//         left={556}
//       >
//         {modalData ? (
//           <div style={{ display: "flex", border: "12px", flexDirection: "column", gap: "1px", }}>
//             <div style={{ paddingBottom: "8px", marginBottom: "20px" }}>
//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "start",
//                   width: "100%",
//                 }}
//               >
//                 <div
//                   style={{
//                     fontWeight: 600,
//                     color: "#101828",
//                     fontSize: "18px",
//                     top: "24px",
//                     left: "24px",
//                     height: "28px"
//                   }}
//                 >
//                   {modalData.campaign}
//                 </div>

//                 <span
//                   onClick={closeModal}
//                   style={{
//                     position: "absolute",
//                     top: "12px",
//                     right: "16px",
//                     width: "40px",
//                     height: "40px",
//                     fontSize: "16px",
//                     color: "#475467",
//                     padding: "7px 13px",
//                     borderRadius: "60px",
//                     backgroundColor: "#EAECF0",
//                     cursor: "pointer",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     left: "552x"
//                   }}
//                   onMouseOver={(e) => {
//                     e.currentTarget.style.backgroundColor = "#E4E7EC";
//                     e.currentTarget.style.color = "#101828";
//                   }}
//                   onMouseOut={(e) => {
//                     e.currentTarget.style.backgroundColor = "#F9FAFB";
//                     e.currentTarget.style.color = "#667085";
//                   }}
//                 >
//                   ✕
//                 </span>

//               </div>

//               {/* Alt xətt */}
//               <div
//                 style={{
//                   marginTop: "10px",
//                   height: "1px",
//                   backgroundColor: "#EAECF0",
//                   marginLeft: "-24px",
//                   marginRight: "-24px",
//                 }}
//               />
//             </div>

//             {modalData.wallet !== "APPLE" && (
//               <div style={{ marginBottom: "20px" }}>
//                 <strong
//                   style={{
//                     fontWeight: 600,
//                     color: "#344054",
//                     fontSize: "14px",
//                   }}
//                 >
//                   Başlıq
//                 </strong>
//                 <Input
//                   value={modalData.title || ""}
//                   readOnly
//                   style={{
//                     marginTop: 4,
//                     borderRadius: 6,
//                     border: "1px solid #d0d5dd",
//                     color: "#667085",
//                     height: "44px",
//                     fontSize: "16px",



//                   }}
//                 />
//               </div>
//             )}

//             <div>
//               <strong
//                 style={{
//                   fontWeight: 600,
//                   color: "#344054",
//                   fontSize: "14px",
//                 }}
//               >
//                 Mətn
//               </strong>
//             </div>
//             <div style={{ position: "relative" }}>
//               <textarea
//                 readOnly
//                 value={
//                   modalData.message
//                     ?.split(";")
//                     .map((line) => line.trim())
//                     .join("\n") || ""
//                 }
//                 style={{
//                   resize: "none",
//                   width: "100%",
//                   minHeight: "120px",
//                   padding: "8px",
//                   borderRadius: "8px",
//                   border: "1px solid #d0d5dd",
//                   color: "#667085",
//                   fontSize: "14px",
//                   lineHeight: "1.5",
//                   boxSizing: "border-box",
//                   outline: "none",
//                   boxShadow: "none",
//                   height: "154px",
//                   fontSize: "16px",
//                   font: "Inter"
//                 }}
//               />
//               <span
//                 style={{
//                   position: "absolute",
//                   bottom: "6px",
//                   right: "10px",
//                   fontSize: "12px",
//                   color: "#98A2B3",
//                   right: "14px",
//                   bottom: "14px"

//                 }}
//               >
//                 <i>{charCount}/150</i>
//               </span>
//             </div>
//           </div>
//         ) : (
//           <p>Məlumat tapılmadı.</p>
//         )}
//       </Modal>
//       <SimpleBackdrop loading={loading} />
//     </>
//   );
// };

// export default Notifications;


import React, { useEffect, useRef, useState } from "react";
import CustomTable from "../../../components/admin/custom-table";
import axiosInstance from "../../../services/admin-api";
import toast from "react-hot-toast";
import CustomAlertPopup from "../../../components/admin/custom-alert-popup";
import { useNavigate } from "react-router-dom";
import SimpleBackdrop from "../../../components/loader";
import { Checkbox, ConfigProvider, Input, Modal } from "antd";
import CustomMenu from "../../../components/admin/custom-menu";
import styles from "./style.module.scss";

const themeConfig = {
  token: { color: "#fff", colorPrimary: "#FFF" },
  components: {
    Checkbox: {
      borderRadius: 4,
      colorPrimary: "#f27d02",
      colorPrimaryHover: "#f27d02",
      colorBorder: "#d9d9d9",
      colorBgContainerDisabled: "#f27d02",
    },
  },
};

const PAGE_SIZE = 10;

// Tək-seçim üçün util: son kliklənəni saxla, eyni dəyəri 2-ci dəfə klikləsə boşalt.
const normalizeSingleSelect = (prev, next) => {
  if (next.length === 0) return [];
  if (next.length === 1) return next;
  const added = next.find((v) => !prev.includes(v));
  return added != null ? [added] : [];
};

const Notifications = () => {
  const navigate = useNavigate();

  const [statusMenu, setStatusMenu] = useState(false);
  const [statusMenuRes, setStatusMenuRes] = useState(false);
  const [appleGoogleMenu, setAppleGoogleMenu] = useState(false);
  const [appleGoogleMenuRes, setAppleGoogleMenuRes] = useState(false);

  const statusThRef = useRef(null);
  const appleGoogleThRef = useRef(null);

  // [ "1" ] => sent=true, [ "2" ] => sent=false  (coercion buildUrlWithFilters-də edilir)
  const [statusCheckboxValue, setStatusCheckboxValue] = useState([]);
  // [ "APPLE" ] | [ "GOOGLE" ]
  const [appleGoogleCheckboxValue, setAppleGoogleCheckboxValue] = useState([]);

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [pagination, setPagination] = useState({ pageNumber: 1, totalPages: 1 });

  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [modalData, setModalData] = useState(null);
  const [charCount, setCharCount] = useState(0);

  const openModal = (item) => {
    const messageText =
      item?.message?.split(";").map((l) => l.trim()).join("\n") || "";
    setCharCount(messageText.length);
    setModalData(item);
    setViewModalOpen(true);
  };

  const closeModal = () => {
    setViewModalOpen(false);
    setModalData(null);
  };

  // ---- FILTER HANDLERS (header + mobil üçün eyni) ----
  const changeStatusCheckbox = (checkedValues) => {
    setStatusCheckboxValue((prev) => normalizeSingleSelect(prev, checkedValues.map(String)));
    setStatusMenu(false);
  };

  const changeAppleGoogleCheckbox = (checkedValues) => {
    setAppleGoogleCheckboxValue((prev) => normalizeSingleSelect(prev, checkedValues.map(String)));
    setAppleGoogleMenu(false);
  };


  // Menyuları qarşılıqlı bağla
  const toggleStatusMenu = () => {
    setStatusMenu((p) => {
      const next = !p;
      if (next) setAppleGoogleMenu(false);
      return next;
    });
  };
  const toggleStatusMenuRes = () => {
    setStatusMenuRes((p) => {
      const next = !p;
      if (next) setAppleGoogleMenuRes(false);
      return next;
    });
  };
  const toggleAppleGoogleMenuRes = () => {
    setAppleGoogleMenuRes((p) => {
      const next = !p;
      if (next) setStatusMenuRes(false);
      return next;
    });
  };

  const toggleAppleGoogleMenu = () => {
    setAppleGoogleMenu((p) => {
      const next = !p;
      if (next) setStatusMenu(false);
      return next;
    });
  };

  const buildUrlWithFilters = (base) => {
    const extra = [];
    if (statusCheckboxValue.length === 1) {
      const v = String(statusCheckboxValue[0]); // "1" | "2"
      extra.push(`sent=${v === "1"}`); // "1" → true, "2" → false
    }
    if (appleGoogleCheckboxValue.length === 1) {
      extra.push(`wallet=${String(appleGoogleCheckboxValue[0])}`);
    }
    return [base, ...extra].join("&");
  };

  const TableHeading = () => (
    <>
      <tr className={styles.notHeading}>
        <th style={{ width: "5%" }}>№</th>
        <th style={{ width: "10%" }}>Tarix</th>
        <th style={{ width: "10%" }}>Kampaniya</th>

        <th style={{ width: "10%" }}>
          <span
            ref={appleGoogleThRef}
            onClick={(e) => {
              e.preventDefault();
              toggleAppleGoogleMenu();
            }}
            style={{ display: "inline-flex", gap: "4px", alignItems: "center" }}
          >
            Apple/Google
            <img
              src="/arrow-down.svg"
              alt=""
              style={{
                transform: appleGoogleMenu ? "rotate(180deg)" : "rotate(0deg)",
                cursor: "pointer",
              }}
            />
          </span>
          <CustomMenu open={appleGoogleMenu} setOpen={setAppleGoogleMenu}>
            <Checkbox.Group
              style={{
                height: 84,
                display: "flex",
                flexDirection: "column",
                gap: 12,
                justifyContent: "center",
                alignContent: "center",
              }}
              onChange={changeAppleGoogleCheckbox}
              value={appleGoogleCheckboxValue}
            >
              <ConfigProvider theme={themeConfig}>
                <Checkbox style={{ fontSize: 14, color: "#344054" }} value="APPLE">
                  Apple
                </Checkbox>
              </ConfigProvider>
              <ConfigProvider theme={themeConfig}>
                <Checkbox style={{ fontSize: 14, color: "#344054" }} value="GOOGLE">
                  Google
                </Checkbox>
              </ConfigProvider>
            </Checkbox.Group>
          </CustomMenu>
        </th>

        <th style={{ width: "10%" }}>Mətn</th>

        <th style={{ width: "6%" }}>
          <span
            ref={statusThRef}
            onClick={(e) => {
              e.preventDefault();
              toggleStatusMenu();
            }}
            style={{ display: "inline-flex", gap: "4px", alignItems: "center" }}
          >
            Status
            <img
              src="/arrow-down.svg"
              alt=""
              style={{
                transform: statusMenu ? "rotate(180deg)" : "rotate(0deg)",
                cursor: "pointer",
              }}
            />
          </span>
          <CustomMenu open={statusMenu} setOpen={setStatusMenu}>
            <Checkbox.Group
              style={{
                height: 84,
                display: "flex",
                flexDirection: "column",
                gap: 12,
                justifyContent: "center",
                alignContent: "center",
              }}
              onChange={changeStatusCheckbox}
              value={statusCheckboxValue}
            >
              <ConfigProvider theme={themeConfig}>
                <Checkbox style={{ fontSize: 14, color: "#344054" }} value="1">
                  Göndərilib
                </Checkbox>
              </ConfigProvider>
              <ConfigProvider theme={themeConfig}>
                <Checkbox style={{ fontSize: 14, color: "#344054" }} value="2">
                  Gözləmədə
                </Checkbox>
              </ConfigProvider>
            </Checkbox.Group>
          </CustomMenu>
        </th>

        <th style={{ width: "7%" }}></th>
      </tr>

      {/* Mobil filterlər – dizayn saxlanılıb */}
      <div className={styles.mobileFilters}>

        <div className={styles.filterGroupBox}>
          <span className={styles.mobilenotification1}
            onClick={(e) => {
              e.preventDefault();
              toggleAppleGoogleMenuRes();
            }}
          >
            Apple/Google
            <img
              src="/arrow-down.svg"
              alt="arrow"
              style={{
                transform: appleGoogleMenu ? "rotate(180deg)" : "rotate(0deg)",
                cursor: "pointer",
              }}
            />
          </span>
          <CustomMenu open={appleGoogleMenuRes} setOpen={setAppleGoogleMenuRes}>
            <Checkbox.Group
              onChange={changeAppleGoogleCheckbox}
              value={appleGoogleCheckboxValue}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
                justifyContent: "center",
                padding: "8px 8px",
              }}
            >
              <ConfigProvider theme={themeConfig}>
                <Checkbox style={{ fontSize: 14, color: "#344054" }} value="APPLE">
                  Apple
                </Checkbox>
              </ConfigProvider>
              <ConfigProvider theme={themeConfig}>
                <Checkbox style={{ fontSize: 14, color: "#344054" }} value="GOOGLE">
                  Google
                </Checkbox>
              </ConfigProvider>
            </Checkbox.Group>
          </CustomMenu>
        </div>
        <div className={styles.filterGroupBox}>
          <span className={styles.mobilenotification}
            onClick={(e) => {
              e.preventDefault();
              toggleStatusMenuRes();
            }}
          >
            Status
            <img
              src="/arrow-down.svg"
              alt="arrow"
              style={{
                transform: statusMenuRes ? "rotate(180deg)" : "rotate(0deg)",
                cursor: "pointer",
              }}
            />
          </span>
          <CustomMenu open={statusMenuRes} setOpen={setStatusMenuRes}>
            <Checkbox.Group
              onChange={changeStatusCheckbox}
              value={statusCheckboxValue}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
                justifyContent: "center",
                padding: "8px 8px",
              }}
            >
              <ConfigProvider theme={themeConfig}>
                <Checkbox style={{ fontSize: 14, color: "#344054" }} value="1">
                  Göndərilib
                </Checkbox>
              </ConfigProvider>
              <ConfigProvider theme={themeConfig}>
                <Checkbox style={{ fontSize: 14, color: "#344054" }} value="2">
                  Gözləmədə
                </Checkbox>
              </ConfigProvider>
            </Checkbox.Group>
          </CustomMenu>
        </div>


      </div>
    </>
  );

  const TableBody = () => {
    if (!Array.isArray(data) || data.length === 0) {
      return (
        <tr>
          <td colSpan={7} style={{ textAlign: "center", padding: 20 }}>
            Məlumat tapılmadı
          </td>
        </tr>
      );
    }

    return data.map((item, index) => (
      <React.Fragment key={item.id ?? index}>
        {/* Desktop sətir */}
        <tr className={styles.cardBody} style={{ verticalAlign: "middle", height: 40 }}>
          <td>{(pagination.pageNumber - 1) * PAGE_SIZE + (index + 1)}</td>
          <td>{item.createdAt}</td>
          <td
            title={item.campaign}
            style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", paddingRight: 12 }}
          >
            {item.campaign}
          </td>
          <td style={{ paddingRight: 12 }}>{item.wallet}</td>
          <td
            title={item.message}
            style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", paddingRight: 12 }}
          >
            {item.message}
          </td>
          <td>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                height: 22,
                padding: "0 8px",
                border: `1px solid ${item.sent ? "#ABEFC6" : "#EAECF0"}`,
                borderRadius: 12,
                backgroundColor: item.sent ? "#ECFDF3" : "#F9FAFB",
                cursor: !item.sent ? "pointer" : "default",
              }}
              onClick={() => !item.sent && setCurrentItem({ ...item, itemType: "send" })}
            >
              <span style={{ color: item.sent ? "#067647" : "#344054", fontSize: 12 }}>
                {item.sent ? "Göndərilib" : "Gözləmədə"}
              </span>
            </div>
          </td>
          <td>
            <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
              <img
                src="/eye.svg"
                alt="view"
                width={23}
                onClick={() => openModal(item)}
                style={{ cursor: "pointer" }}
              />
              {!item.sent && (
                <>
                  <img
                    src="/delete.svg"
                    alt="delete"
                    width={17}
                    onClick={() => setCurrentItem({ ...item, itemType: "delete" })}
                    style={{ cursor: "pointer" }}
                  />
                  <img
                    src="/edit.svg"
                    alt="edit"
                    width={17}
                    onClick={() => navigate(`/admn/notifications/${item.id}`)}
                    style={{ cursor: "pointer" }}
                  />
                </>
              )}
            </div>
          </td>
        </tr>

        {/* Mobil kart */}
        <div className={styles.cardWrapper}>
          <div className={styles.mobileCard}>
            <div className={styles.cardContent}>
              <div className={styles.infoColumn}>
                <div className={styles.infoRow}>
                  <span className={styles.label}>Tarix</span>
                  <span className={styles.value}>{item.createdAt}</span>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.label}>Kampaniya</span>
                  <span className={styles.value}>{item.campaign}</span>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.label}>Wallet</span>
                  <span className={styles.value}>{item.wallet}</span>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.label}>Mətn</span>
                  <span className={styles.value}>{item.message}</span>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.label}>Status</span>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      height: 22,
                      padding: "0 8px",
                      border: `1px solid ${item.sent ? "#ABEFC6" : "#EAECF0"}`,
                      borderRadius: 12,
                      backgroundColor: item.sent ? "#ECFDF3" : "#F9FAFB",
                    }}
                    onClick={() => !item.sent && setCurrentItem({ ...item, itemType: "send" })}
                  >
                    <span style={{ color: item.sent ? "#067647" : "#344054", fontSize: 12 }}>
                      {item.sent ? "Göndərilib" : "Gözləmədə"}
                    </span>
                  </div>
                </div>
              </div>
              <div className={styles.actionsColumn}>
                <img
                  src="/eye.svg"
                  alt="view"
                  width={23}
                  onClick={() => openModal(item)}
                  style={{ cursor: "pointer" }}
                />
                {!item.sent && (
                  <>
                    <img
                      src="/delete.svg"
                      alt="delete"
                      width={17}
                      onClick={() => setCurrentItem({ ...item, itemType: "delete" })}
                      style={{ cursor: "pointer" }}
                    />
                    <img
                      src="/edit.svg"
                      alt="edit"
                      width={17}
                      onClick={() => navigate(`/admn/notifications/${item.id}`)}
                      style={{ cursor: "pointer" }}
                    />
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </React.Fragment>
    ));
  };

  const getData = async (url) => {
    const base = url || `pageNumber=1&pageSize=${PAGE_SIZE}`;
    const urlToSend = buildUrlWithFilters(base);

    try {
      setLoading(true);
      const res = await axiosInstance.get(`/admin/notifications?${urlToSend}`);

      const list =
        res?.data?.data?.data ||
        res?.data?.data ||
        res?.data ||
        [];

      setData(Array.isArray(list) ? list : []);
      setPagination({
        pageNumber: res?.data?.number ?? res?.data?.currentPage ?? 1,
        totalPages: res?.data?.totalPages ?? 1,
      });
    } catch (err) {
      toast.error(
        err?.response?.data?.message || err?.message || "Xəta baş verdi",
        { id: "notifications-get-data-error" }
      );
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  const deleteNotification = async () => {
    try {
      if (loading || !currentItem?.id) return;
      setLoading(true);
      await axiosInstance.delete(`/admin/notifications/${currentItem.id}`);
      setCurrentItem(null);
      await getData(pageNumber = $`{pagination.pageNumber}&pageSize=${PAGE_SIZE}`);
    } catch (err) {
      toast.error(
        err?.response?.data?.message || err?.message || "Xəta baş verdi",
        { id: "notifications-delete-notification-error" }
      );
    } finally {
      setLoading(false);
    }
  };

  const sendNotification = async () => {
    try {
      if (loading || !currentItem?.id) return;
      setLoading(true);
      await axiosInstance.post(`/admin/notifications/${currentItem.id}/sending`);
      setCurrentItem(null);
      await getData(pageNumber = $`{pagination.pageNumber}&pageSize=${PAGE_SIZE}`);
    } catch (err) {
      toast.error(
        err?.response?.data?.message || err?.message || "Xəta baş verdi",
        { id: "notifications-send-notification-error" }
      );
    } finally {
      setLoading(false);
    }
  };

  // İlk yükləmə + filtr dəyişəndə 1-ci səhifədən çək
  useEffect(() => {
    getData(`pageNumber=1&pageSize=${PAGE_SIZE}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusCheckboxValue, appleGoogleCheckboxValue]);

  return (
    <>
      <CustomTable
        headingText={
          <>
            <span>Bildirİşlər</span>
            <span
              className={styles.bildislersapan}
              style={{
                fontSize: 14,
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}
            >
              Gündəlik 3 bildiriş göndərmə limiti var
            </span>
          </>
        }
        TableHeading={TableHeading}
        TableBody={TableBody}
        pagination={pagination}
        getData={getData}
        addButtonLink="/admn/notifications/add"
      />

      <CustomAlertPopup
        item={currentItem?.itemType === "delete"}
        handleClose={() => setCurrentItem(null)}
        handleSubmit={deleteNotification}
      />
      <CustomAlertPopup
        item={currentItem?.itemType === "send"}
        handleClose={() => setCurrentItem(null)}
        handleSubmit={sendNotification}
        headingText="Göndərməkdə əminsiniz?"
        buttonText="Göndər"
      />

      <Modal
        open={viewModalOpen}
        onCancel={closeModal}
        footer={null}
        centered
        closeIcon={null}
        width={609}
      >
        {modalData ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ paddingBottom: 8, marginBottom: 20 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "start",
                  width: "100%",
                }}
              >
                <div
                  style={{
                    fontWeight: 600,
                    color: "#101828",
                    fontSize: 18,
                    lineHeight: "28px",
                  }}
                >
                  {modalData.campaign}
                </div>

                <span
                  onClick={closeModal}
                  style={{
                    position: "absolute",
                    top: 12,
                    right: 16,
                    width: 40,
                    height: 40,
                    fontSize: 16,
                    color: "#475467",
                    borderRadius: 60,
                    backgroundColor: "#EAECF0",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = "#E4E7EC";
                    e.currentTarget.style.color = "#101828";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = "#EAECF0";
                    e.currentTarget.style.color = "#475467";
                  }}
                >
                  ✕
                </span>
              </div>

              <div
                style={{
                  marginTop: 10,
                  height: 1,
                  backgroundColor: "#EAECF0",
                  marginLeft: -24,
                  marginRight: -24,
                }}
              />
            </div>

            {modalData.wallet !== "APPLE" && (
              <div style={{ marginBottom: 20 }}>
                <strong style={{ fontWeight: 600, color: "#344054", fontSize: 14 }}>
                  Başlıq
                </strong>
                <Input
                  value={modalData.title || ""}
                  readOnly
                  style={{
                    marginTop: 4,
                    borderRadius: 6,
                    border: "1px solid #d0d5dd",
                    color: "#667085",
                    height: 44,
                    fontSize: 16,
                  }}
                />
              </div>
            )}

            <div>
              <strong style={{ fontWeight: 600, color: "#344054", fontSize: 14 }}>
                Mətn
              </strong>
            </div>
            <div style={{ position: "relative" }}>
              <textarea
                readOnly
                value={
                  modalData.message
                    ?.split(";")
                    .map((line) => line.trim())
                    .join("\n") || ""
                }
                style={{
                  resize: "none",
                  width: "100%",
                  minHeight: 120,
                  padding: 8,
                  borderRadius: 8,
                  border: "1px solid #d0d5dd",
                  color: "#667085",
                  fontSize: 16,
                  lineHeight: 1.5,
                  boxSizing: "border-box",
                  outline: "none",
                  boxShadow: "none",
                  height: 154,
                  fontFamily: "Inter, sans-serif",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  bottom: 14,
                  right: 14,
                  fontSize: 12,
                  color: "#98A2B3",
                }}
              >
                <i>{charCount}/150</i>
              </span>
            </div>
          </div>
        ) : (
          <p>Məlumat tapılmadı.</p>
        )}
      </Modal>

      <SimpleBackdrop open={loading} />
    </>
  );
};

export default Notifications;
