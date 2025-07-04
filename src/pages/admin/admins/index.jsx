
// import { useEffect, useRef, useState } from "react";
// import CustomTable from "../../../components/admin/custom-table";
// import axiosInstance from "../../../services/admin-api";
// import toast from "react-hot-toast";
// import { Checkbox, ConfigProvider } from "antd";
// import CustomMenu from "../../../components/admin/custom-menu";
// import CustomAlertPopup from "../../../components/admin/custom-alert-popup";
// import { useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";
// import SimpleBackdrop from "../../../components/loader";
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

// const Admins = () => {
//   const navigate = useNavigate();
//   const { userInfo } = useSelector((store) => store.auth);

//   const [statusCheckboxValue, setStatusCheckboxValue] = useState([]);
//   const [userGroupCheckboxValue, setUserGroupCheckboxValue] = useState([]);

//   const changeStatusCheckbox = (checkedValues) => {
//     setStatusCheckboxValue(checkedValues);
//     setStatusMenu(false);
//   };
//   const changeUserGroupCheckbox = (checkedValues) => {
//     setUserGroupCheckboxValue(checkedValues);
//     setUserGroupMenu(false);
//   };

//   const [statusMenu, setStatusMenu] = useState(false);
//   const [userGroupMenu, setUserGroupMenu] = useState(false);

//   const statusThRef = useRef(null);
//   const userGroupThRef = useRef(null);

//   const roleMapping = {
//     ADMIN: "Admin",
//     MANAGER: "Manager",
//   };

//   const TableHeading = () => {
//     return (
//       <tr>
//         <th style={{ width: "5%" }}>№</th>
//         <th style={{ width: "15%" }}>Ad</th>
//         <th style={{ width: "15%" }}>Soyad</th>
//         <th style={{ width: "15%" }}>İstifadəçi Adı</th>
//         <th style={{ width: "15%", overflow: "hidden" }}>
//           <span
//             ref={userGroupThRef}
//             onClick={(e) => {
//               e.preventDefault();
//               if (userGroupMenu) {
//                 setUserGroupMenu(false);
//               } else {
//                 setUserGroupMenu(true);
//               }
//             }}
//             style={{ display: "inline-flex", gap: "4px", alignItems: "center" }}
//           >
//             İstifadəçi Qrupu
//             <img
//               src="/arrow-down.svg"
//               alt=""
//               style={{
//                 transform: userGroupMenu ? "rotate(180deg)" : "rotate(0deg)",
//                 cursor: "pointer",
//               }}
//             />
//           </span>
//           <CustomMenu open={userGroupMenu} setOpen={setUserGroupMenu}>
//             <Checkbox.Group
//               style={{
//                 height: "84px",
//                 display: "flex",
//                 flexDirection: "column",
//                 gap: "12px",
//                 justifyContent: "center",
//                 alignContent: "center",
//               }}
//               onChange={changeUserGroupCheckbox}
//               value={userGroupCheckboxValue}
//             >
//               <ConfigProvider theme={themeConfig}>
//                 <Checkbox
//                   style={{
//                     display: "flex",
//                     alignItems: "center",
//                     fontSize: "14px",
//                     color: "#344054",
//                   }}
//                   value={1}
//                 >
//                   Admin
//                 </Checkbox>
//               </ConfigProvider>
//               <ConfigProvider theme={themeConfig}>
//                 <Checkbox
//                   style={{
//                     display: "flex",
//                     alignItems: "center",
//                     fontSize: "14px",
//                     color: "#344054",
//                   }}
//                   value={2}
//                 >
//                   Manager
//                 </Checkbox>
//               </ConfigProvider>
//             </Checkbox.Group>
//           </CustomMenu>
//         </th>
//         <th style={{ width: "10%", overflow: "hidden" }}>
//           <span
//             ref={statusThRef}
//             onClick={(e) => {
//               e.preventDefault();
//               if (statusMenu) {
//                 setStatusMenu(false);
//               } else {
//                 setStatusMenu(true);
//               }
//             }}
//             style={{
//               display: "inline-flex",
//               gap: "4px",
//               alignItems: "center",
//             }}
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
//                 <Checkbox
//                   style={{
//                     display: "flex",
//                     alignItems: "center",
//                     fontSize: "14px",
//                     color: "#344054",
//                   }}
//                   value={1}
//                 >
//                   Aktiv
//                 </Checkbox>
//               </ConfigProvider>
//               <ConfigProvider theme={themeConfig}>
//                 <Checkbox
//                   style={{
//                     display: "flex",
//                     alignItems: "center",
//                     fontSize: "14px",
//                     color: "#344054",
//                   }}
//                   value={2}
//                 >
//                   Deaktiv
//                 </Checkbox>
//               </ConfigProvider>
//             </Checkbox.Group>
//           </CustomMenu>
//         </th>
//         <th style={{ width: "7%" }}></th>
//       </tr>
//     );
//   };

//   const TableBody = () => {
//     return data?.map((item, index) => (
//       <tr key={index}>
//         <td>{index + 1}</td>
//         <td>{item.name}</td>
//         <td>{item.surname}</td>
//         <td>{item.username}</td>
//         <td>{roleMapping[item.role] || item.role}</td>
//         <td>
//           <div
//             onClick={() => changeStatus(item)}
//             className="status"
//             style={{
//               display: "inline-flex",
//               alignItems: "center",
//               justifyContent: "center",
//               height: "22px",
//               padding: " 0 8px",
//               gap: "8px",
//               border: "1px solid #d0d5dd",
//               borderRadius: "6px",
//               cursor: "pointer",
//             }}
//           >
//             <span
//               style={{
//                 backgroundColor: item.status ? "#17b26a" : "#f04438",
//                 width: "6px",
//                 height: "6px",
//                 borderRadius: "3px",
//               }}
//             ></span>
//             <span>{item.status ? "Aktiv" : "Deaktiv"}</span>
//           </div>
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
//             {item.id !== userInfo.id && (
//               <img
//                 src="/delete.svg"
//                 alt=""
//                 width={17}
//                 onClick={() => setDeleteItem(item.id)}
//               />
//             )}

//             <img
//               src="/edit.svg"
//               alt=""
//               width={17}
//               onClick={() => navigate(`/admn/admins/${item.id}`)}
//             />
//           </div>
//         </td>
//       </tr>
//     ));
//   };

//   const [pagination, setPagination] = useState({
//     pageNumber: 1,
//     totalPages: 1,
//   });

//   const [data, setData] = useState([]);

//   const [loading, setLoading] = useState(false);

//   const [cantChangeError, setCantChangeError] = useState(false);

//   const getData = async (url) => {
//     let urlToSend = url;
//     try {
//       setLoading(true);
//       if (statusCheckboxValue.length == 1) {
//         urlToSend += `&status=${statusCheckboxValue[0] == 1 ? true : false}`;
//       }
//       if (userGroupCheckboxValue.length == 1) {
//         urlToSend += `&role=${
//           userGroupCheckboxValue[0] == 1 ? "ADMIN" : "MANAGER"
//         }`;
//       }
//       let res = await axiosInstance.get(`/admin/admins?${urlToSend}`);
//       console.log(res.data.data)
//       const newUsers = res.data?.data?.data?.filter((item) => item.id !== 1);
//       setData(newUsers ?? []);
//       setPagination({
//         pageNumber: res.data?.number,
//         totalPages: res.data?.totalPages,
//       });
//     } catch (err) {
//       toast.error(
//         err.response?.data?.
//       message || err.message || "Xəta baş verdi",
//         { id: "admins-get-data-error" }
//       );
//       setData([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const deleteUser = async () => {
//     try {
//       if (loading) return;
//       if (userInfo.id === deleteItem) {
//         return toast.error("İstifadəçi özünü silə bilməz", {
//           id: "admins-user-cant-delete-itself",
//         });
//       }
//       setLoading(true);
//       await axiosInstance.delete(`/admin/admins/${deleteItem}`);
//       setDeleteItem(null);
//       let url = "pageNumber=1&pageSize=10";
//       getData(url);
//     } catch (err) {
//       toast.error(
//         err.response?.data?.message || err.message || "Xəta baş verdi",
//         { id: "admins-delete-user-error" }
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const changeStatus = async (item) => {
//     try {
//       if (loading) return;

//       if (userInfo.id === item.id) {
//         setCantChangeError(true);
//         return;
//       }
//       setLoading(true);
//       await axiosInstance.patch(`/admin/admins/${item.id}`, {
//         status: !item.status,
//       });
//       let url = `pageNumber=${pagination.pageNumber}&pageSize=10`;
//       getData(url);
//     } catch (err) {
//       toast.error(
//         err.response?.data?.message || err.message || "Xəta baş verdi",
//         { id: "admins-change-status-error" }
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     let url = "pageNumber=1&pageSize=10";
//     getData(url);
//   }, [statusCheckboxValue, userGroupCheckboxValue]);

//   const [deleteItem, setDeleteItem] = useState(null);

//   return (
//     <>
//       <CustomTable
//         headingText={
//           <>
//             <span>Adminlər</span>
//             {cantChangeError && (
//               <div
//                 className={styles.error_div}
//                 style={{
//                   position: "absolute",
//                   top: "50%",
//                   left: "50%",
//                   transform: "translate(-50%, -50%)",
//                 }}
//               >
//                 <p>İstifadəçi öz statusunu dəyişə bilməz</p>
//                 <img
//                   src="/search-cancel-right.svg"
//                   alt=""
//                   onClick={() => setCantChangeError(false)}
//                 />
//               </div>
//             )}
//           </>
//         }
//         TableHeading={TableHeading}
//         TableBody={TableBody}
//         pagination={pagination}
//         getData={getData}
//         addButtonLink="/admn/admins/add"
//       />
//       <CustomAlertPopup
//         item={deleteItem}
//         handleClose={() => setDeleteItem(null)}
//         handleSubmit={deleteUser}
//       />
//       <SimpleBackdrop loading={loading} />
//     </>
//   );
// };

// export default Admins;






// import { useEffect, useRef, useState } from "react";
// import CustomTable from "../../../components/admin/custom-table";
// import axiosInstance from "../../../services/admin-api";
// import toast from "react-hot-toast";
// import { Checkbox, ConfigProvider } from "antd";
// import CustomMenu from "../../../components/admin/custom-menu";
// import CustomAlertPopup from "../../../components/admin/custom-alert-popup";
// import { useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";
// import SimpleBackdrop from "../../../components/loader";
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

// const Admins = () => {
//   const navigate = useNavigate();
//   const { userInfo } = useSelector((store) => store.auth);

//   const [statusCheckboxValue, setStatusCheckboxValue] = useState([]);
//   const [userGroupCheckboxValue, setUserGroupCheckboxValue] = useState([]);

//   const changeStatusCheckbox = (checkedValues) => {
//     setStatusCheckboxValue(checkedValues);
//     setStatusMenu(false);
//   };

//   const changeUserGroupCheckbox = (checkedValues) => {
//     setUserGroupCheckboxValue(checkedValues);
//     setUserGroupMenu(false);
//   };

//   const [statusMenu, setStatusMenu] = useState(false);
//   const [userGroupMenu, setUserGroupMenu] = useState(false);

//   const statusThRef = useRef(null);
//   const userGroupThRef = useRef(null);

//   // Role formatına uyğunlaşdırılmış funksiya
//   const formatRole = (role) => {
//     if (!role) return "-";
//     if (typeof role === 'string') return role;
//     if (typeof role === 'object') return role.name || role.title || JSON.stringify(role);
//     return "-";
//   };

//   const TableHeading = () => {
//     return (
//       <tr>
//         <th style={{ width: "5%" }}>№</th>
//         <th style={{ width: "15%" }}>Ad</th>
//         <th style={{ width: "15%" }}>Soyad</th>
//         <th style={{ width: "15%" }}>İstifadəçi Adı</th>
//         <th style={{ width: "15%", overflow: "hidden" }}>
//           <span
//             ref={userGroupThRef}
//             onClick={(e) => {
//               e.preventDefault();
//               setUserGroupMenu(!userGroupMenu);
//             }}
//             style={{ display: "inline-flex", gap: "4px", alignItems: "center" }}
//           >
//             İstifadəçi Qrupu
//             <img
//               src="/arrow-down.svg"
//               alt=""
//               style={{
//                 transform: userGroupMenu ? "rotate(180deg)" : "rotate(0deg)",
//                 cursor: "pointer",
//               }}
//             />
//           </span>
//           <CustomMenu open={userGroupMenu} setOpen={setUserGroupMenu}>
//             <Checkbox.Group
//               style={{
//                 height: "84px",
//                 display: "flex",
//                 flexDirection: "column",
//                 gap: "12px",
//                 justifyContent: "center",
//                 alignContent: "center",
//               }}
//               onChange={changeUserGroupCheckbox}
//               value={userGroupCheckboxValue}
//             >
//               <ConfigProvider theme={themeConfig}>
//                 <Checkbox value="ADMIN">Admin</Checkbox>
//               </ConfigProvider>
//               <ConfigProvider theme={themeConfig}>
//                 <Checkbox value="MANAGER">Manager</Checkbox>
//               </ConfigProvider>
//             </Checkbox.Group>
//           </CustomMenu>
//         </th>
//         <th style={{ width: "10%", overflow: "hidden" }}>
//           <span
//             ref={statusThRef}
//             onClick={(e) => {
//               e.preventDefault();
//               setStatusMenu(!statusMenu);
//             }}
//             style={{
//               display: "inline-flex",
//               gap: "4px",
//               alignItems: "center",
//             }}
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
//                 <Checkbox value={true}>Aktiv</Checkbox>
//               </ConfigProvider>
//               <ConfigProvider theme={themeConfig}>
//                 <Checkbox value={false}>Deaktiv</Checkbox>
//               </ConfigProvider>
//             </Checkbox.Group>
//           </CustomMenu>
//         </th>
//         <th style={{ width: "7%" }}></th>
//       </tr>
//     );
//   };

//   const TableBody = () => {
//     if (!data || data.length === 0) {
//       return (
//         <tr>
//           <td colSpan="7" style={{ textAlign: "center", padding: "20px" }}>
//             Məlumat tapılmadı
//           </td>
//         </tr>
//       );
//     }

//     return data.map((item, index) => (
//       <tr key={item.id || index}>
//         <td>{index + 1}</td>
//         <td>{item.name || "-"}</td>
//         <td>{item.surname || "-"}</td>
//         <td>{item.username || "-"}</td>
//         <td>{formatRole(item.role)}</td> {/* Formatlanmış role */}
//         <td>
//           <div
//             onClick={() => changeStatus(item)}
//             className="status"
//             style={{
//               display: "inline-flex",
//               alignItems: "center",
//               justifyContent: "center",
//               height: "22px",
//               padding: "0 8px",
//               gap: "8px",
//               border: "1px solid #d0d5dd",
//               borderRadius: "6px",
//               cursor: "pointer",
//             }}
//           >
//             <span
//               style={{
//                 backgroundColor: item.status ? "#17b26a" : "#f04438",
//                 width: "6px",
//                 height: "6px",
//                 borderRadius: "3px",
//               }}
//             />
//             <span>{item.status ? "Aktiv" : "Deaktiv"}</span>
//           </div>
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
//             {item.id !== userInfo?.id && (
//               <img
//                 src="/delete.svg"
//                 alt="Sil"
//                 width={17}
//                 onClick={() => setDeleteItem(item.id)}
//                 style={{ cursor: "pointer" }}
//               />
//             )}
//             <img
//               src="/edit.svg"
//               alt="Redaktə"
//               width={17}
//               onClick={() => navigate(`/admn/admins/${item.id}`)}
//               style={{ cursor: "pointer" }}
//             />
//           </div>
//         </td>
//       </tr>
//     ));
//   };

//   const [pagination, setPagination] = useState({
//     pageNumber: 1,
//     totalPages: 1,
//   });

//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [cantChangeError, setCantChangeError] = useState(false);
//   const [deleteItem, setDeleteItem] = useState(null);

//   const getData = async (url) => {
//     let urlToSend = url || "pageNumber=1&pageSize=10";

//     try {
//       setLoading(true);

//       // Status filteri
//       if (statusCheckboxValue.length === 1) {
//         urlToSend += `&status=${statusCheckboxValue[0]}`;
//       }

//       // Rol filteri
//       if (userGroupCheckboxValue.length === 1) {
//         urlToSend += `&role=${userGroupCheckboxValue[0]}`;
//       }

//       const res = await axiosInstance.get(`/admin/admins?${urlToSend}`);

//       // API strukturuna uyğun data çıxarışı
//       const responseData = res.data?.data?.data || res.data?.data || res.data || [];
//       const newUsers = Array.isArray(responseData) 
//         ? responseData.filter(item => item.id !== 1) 
//         : [];

//       setData(newUsers);
//       setPagination({
//         pageNumber: res.data?.currentPage || res.data?.number || 1,
//         totalPages: res.data?.totalPages || 1,
//       });

//     } catch (err) {
//       console.error("Admin məlumatları alınarkən xəta:", err);
//       toast.error(
//         err.response?.data?.message || err.message || "Xəta baş verdi",
//         { id: "admins-get-data-error" }
//       );
//       setData([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const deleteUser = async () => {
//     try {
//       if (loading) return;
//       if (userInfo?.id === deleteItem) {
//         return toast.error("İstifadəçi özünü silə bilməz", {
//           id: "admins-user-cant-delete-itself",
//         });
//       }

//       setLoading(true);
//       await axiosInstance.delete(`/admin/admins/${deleteItem}`);
//       setDeleteItem(null);
//       getData();

//     } catch (err) {
//       console.error("İstifadəçi silinərkən xəta:", err);
//       toast.error(
//         err.response?.data?.message || err.message || "Xəta baş verdi",
//         { id: "admins-delete-user-error" }
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const changeStatus = async (item) => {
//     try {
//       if (loading) return;

//       if (userInfo?.id === item.id) {
//         setCantChangeError(true);
//         return;
//       }

//       setLoading(true);
//       await axiosInstance.patch(`/admin/admins/${item.id}`, {
//         status: !item.status,
//       });
//       getData(`pageNumber=${pagination.pageNumber}&pageSize=10`);

//     } catch (err) {
//       console.error("Status dəyişdirilərkən xəta:", err);
//       toast.error(
//         err.response?.data?.message || err.message || "Xəta baş verdi",
//         { id: "admins-change-status-error" }
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getData();
//   }, [statusCheckboxValue, userGroupCheckboxValue]);

//   return (
//     <>
//       <CustomTable
//         headingText={
//           <>
//             <span>Adminlər</span>
//             {cantChangeError && (
//               <div
//                 className={styles.error_div}
//                 style={{
//                   position: "absolute",
//                   top: "50%",
//                   left: "50%",
//                   transform: "translate(-50%, -50%)",
//                 }}
//               >
//                 <p>İstifadəçi öz statusunu dəyişə bilməz</p>
//                 <img
//                   src="/search-cancel-right.svg"
//                   alt=""
//                   onClick={() => setCantChangeError(false)}
//                   style={{ cursor: "pointer" }}
//                 />
//               </div>
//             )}
//           </>
//         }
//         TableHeading={TableHeading}
//         TableBody={TableBody}
//         pagination={pagination}
//         getData={getData}
//         addButtonLink="/admn/admins/add"
//       />

//       <CustomAlertPopup
//         open={!!deleteItem}
//         onClose={() => setDeleteItem(null)}
//         onConfirm={deleteUser}
//         title="İstifadəçini silmək istədiyinizə əminsiniz?"
//       />

//       <SimpleBackdrop open={loading} />
//     </>
//   );
// };

// export default Admins;

















// import { useEffect, useRef, useState } from "react";
// import CustomTable from "../../../components/admin/custom-table";
// import axiosInstance from "../../../services/admin-api";
// import toast from "react-hot-toast";
// import { Checkbox, ConfigProvider } from "antd";
// import CustomMenu from "../../../components/admin/custom-menu";
// import CustomAlertPopup from "../../../components/admin/custom-alert-popup";
// import { useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";
// import SimpleBackdrop from "../../../components/loader";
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

// const Admins = () => {
//   const navigate = useNavigate();
//   const { userInfo } = useSelector((store) => store.auth);

//   const [statusCheckboxValue, setStatusCheckboxValue] = useState([]);
//   const [userGroupCheckboxValue, setUserGroupCheckboxValue] = useState([]);
//   const [statusMenu, setStatusMenu] = useState(false);
//   const [userGroupMenu, setUserGroupMenu] = useState(false);
//   const [pagination, setPagination] = useState({
//     pageNumber: 1,
//     totalPages: 1,
//   });
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [cantChangeError, setCantChangeError] = useState(false);
//   const [deleteItem, setDeleteItem] = useState(null);

//   const statusThRef = useRef(null);
//   const userGroupThRef = useRef(null);

//   const displayRole = (role) => {
//     if (!role) return "-";
//     if (typeof role === 'string') return role;
//     if (typeof role === 'object') {
//       return role.name || role.title || role.id || JSON.stringify(role);
//     }
//     return "-";
//   };

//   const changeStatusCheckbox = (checkedValues) => {
//     setStatusCheckboxValue(checkedValues);
//     setStatusMenu(false);
//   };

//   const changeUserGroupCheckbox = (checkedValues) => {
//     setUserGroupCheckboxValue(checkedValues);
//     setUserGroupMenu(false);
//   };

//   const TableHeading = () => {
//     return (
//       <tr>
//         <th style={{ width: "5%" }}>№</th>
//         <th style={{ width: "15%" }}>Ad</th>
//         <th style={{ width: "15%" }}>Soyad</th>
//         <th style={{ width: "15%" }}>İstifadəçi Adı</th>
//         <th style={{ width: "15%", overflow: "hidden" }}>
//           <span
//             ref={userGroupThRef}
//             onClick={(e) => {
//               e.preventDefault();
//               setUserGroupMenu(!userGroupMenu);
//             }}
//             style={{ display: "inline-flex", gap: "4px", alignItems: "center" }}
//           >
//             İstifadəçi Qrupu
//             <img
//               src="/arrow-down.svg"
//               alt=""
//               style={{
//                 transform: userGroupMenu ? "rotate(180deg)" : "rotate(0deg)",
//                 cursor: "pointer",
//               }}
//             />
//           </span>
//           <CustomMenu open={userGroupMenu} setOpen={setUserGroupMenu}>
//             <Checkbox.Group
//               style={{
//                 height: "100%",
//                 display: "flex",
//                 flexDirection: "column",
//                 gap: "12px",
//                 justifyContent: "center",
//                 alignContent: "center",
//                 padding:"20px"
//               }}
//               onChange={changeUserGroupCheckbox}
//               value={userGroupCheckboxValue}
//             >
//               <ConfigProvider theme={themeConfig}>
//                 <Checkbox value="ADMIN">Admin</Checkbox>
//               </ConfigProvider>
//               <ConfigProvider theme={themeConfig}>
//                 <Checkbox value="MANAGER">Manager</Checkbox>
//               </ConfigProvider>
               
              

              
              
//             </Checkbox.Group>
//           </CustomMenu>
//         </th>
//         <th style={{ width: "10%", overflow: "hidden" }}>
//           <span
//             ref={statusThRef}
//             onClick={(e) => {
//               e.preventDefault();
//               setStatusMenu(!statusMenu);
//             }}
//             style={{
//               display: "inline-flex",
//               gap: "4px",
//               alignItems: "center",
//             }}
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
//                 <Checkbox value={true}>Aktiv</Checkbox>
//               </ConfigProvider>
//               <ConfigProvider theme={themeConfig}>
//                 <Checkbox value={false}>Deaktiv</Checkbox>
//               </ConfigProvider>
//             </Checkbox.Group>
//           </CustomMenu>
//         </th>
//         <th style={{ width: "7%" }}></th>
//       </tr>
//     );
//   };

//   const TableBody = () => {
//     if (!data || data.length === 0) {
//       return (
//         <tr>
//           <td colSpan="7" style={{ textAlign: "center", padding: "20px" }}>
//             Məlumat tapılmadı
//           </td>
//         </tr>
//       );
//     }

//     return data.map((item, index) => (
//       <tr key={item.id || index}>
//         <td>{index + 1}</td>
//         <td>{item.name || "-"}</td>
//         <td>{item.surname || "-"}</td>
//         <td>{item.username || "-"}</td>
//         <td>{displayRole(item.role)}</td>
//         <td>
//           <div
//             onClick={() => changeStatus(item)}
//             className="status"
//             style={{
//               display: "inline-flex",
//               alignItems: "center",
//               justifyContent: "center",
//               height: "22px",
//               padding: "0 8px",
//               gap: "8px",
//               border: "1px solid #d0d5dd",
//               borderRadius: "6px",
//               cursor: "pointer",
//             }}
//           >
//             <span
//               style={{
//                 backgroundColor: item.status ? "#17b26a" : "#f04438",
//                 width: "6px",
//                 height: "6px",
//                 borderRadius: "3px",
//               }}
//             />
//             <span>{item.status ? "Aktiv" : "Deaktiv"}</span>
//           </div>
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
//             {item.id !== userInfo?.id && (
//               <img
//                 src="/delete.svg"
//                 alt="Sil"
//                 width={17}
//                 onClick={() => setDeleteItem(item.id)}
//                 style={{ cursor: "pointer" }}
//               />
//             )}
//             <img
//               src="/edit.svg"
//               alt="Redaktə"
//               width={17}
//               onClick={() => navigate(`/admn/admins/${item.id}`)}
//               style={{ cursor: "pointer" }}
//             />
//           </div>
//         </td>
//       </tr>
//     ));
//   };

//   const getData = async (url) => {
//     let urlToSend = url || "pageNumber=1&pageSize=10";

//     try {
//       setLoading(true);

//       if (statusCheckboxValue.length === 1) {
//         urlToSend += `&status=${statusCheckboxValue[0]}`;
//       }

//       if (userGroupCheckboxValue.length === 1) {
//         urlToSend += `&role=${userGroupCheckboxValue[0]}`;
//       }

//       const res = await axiosInstance.get(`/admin/admins?${urlToSend}`);

//       const responseData = res.data?.data?.data || res.data?.data || res.data || [];
//       const newUsers = Array.isArray(responseData)
//         ? responseData.filter(item => item.id !== 1)
//         : [];

//       setData(newUsers);
//       setPagination({
//         pageNumber: res.data?.currentPage || res.data?.number || 1,
//         totalPages: res.data?.totalPages || 1,
//       });

//     } catch (err) {
//       console.error("Admin məlumatları alınarkən xəta:", err);
//       toast.error(
//         err.response?.data?.message || err.message || "Xəta baş verdi",
//         { id: "admins-get-data-error" }
//       );
//       setData([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const deleteUser = async () => {
//     try {
//       if (loading) return;
//       if (userInfo?.id === deleteItem) {
//         return toast.error("İstifadəçi özünü silə bilməz", {
//           id: "admins-user-cant-delete-itself",
//         });
//       }

//       setLoading(true);
//       await axiosInstance.delete(`/admin/admins/${deleteItem}`);
//       setDeleteItem(null);
//       getData();

//     } catch (err) {
//       console.error("İstifadəçi silinərkən xəta:", err);
//       toast.error(
//         err.response?.data?.message || err.message || "Xəta baş verdi",
//         { id: "admins-delete-user-error" }
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const changeStatus = async (item) => {
//     try {
//       if (loading) return;

//       if (userInfo?.id === item.id) {
//         setCantChangeError(true);
//         return;
//       }

//       setLoading(true);
//       await axiosInstance.patch(`/admin/admins/${item.id}`, {
//         status: !item.status,
//       });
//       getData(`pageNumber=${pagination.pageNumber}&pageSize=10`);

//     } catch (err) {
//       console.error("Status dəyişdirilərkən xəta:", err);
//       toast.error(
//         err.response?.data?.message || err.message || "Xəta baş verdi",
//         { id: "admins-change-status-error" }
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getData();
//   }, [statusCheckboxValue, userGroupCheckboxValue]);

//   return (
//     <>
//       <CustomTable
//         headingText={
//           <>
//             <span>Adminlər</span>
//             {cantChangeError && (
//               <div
//                 className={styles.error_div}
//                 style={{
//                   position: "absolute",
//                   top: "50%",
//                   left: "50%",
//                   transform: "translate(-50%, -50%)",
//                 }}
//               >
//                 <p>İstifadəçi öz statusunu dəyişə bilməz</p>
//                 <img
//                   src="/search-cancel-right.svg"
//                   alt=""
//                   onClick={() => setCantChangeError(false)}
//                   style={{ cursor: "pointer" }}
//                 />
//               </div>
//             )}
//           </>
//         }
//         TableHeading={TableHeading}
//         TableBody={TableBody}
//         pagination={pagination}
//         getData={getData}
//         addButtonLink="/admn/admins/add"
//       />

//       {/* <CustomAlertPopup
      
//         open={!!deleteItem}
//         onClose={() => setDeleteItem(null)}
//         onConfirm={deleteUser}
//         title="İstifadəçini silmək istədiyinizə əminsiniz?"
//       /> */}
//        <CustomAlertPopup
//         item={deleteItem}
//         handleClose={() => setDeleteItem(null)}
//         handleSubmit={deleteUser}
//         headingText="Silməkdə əminsiniz?"
//         buttonText="Sil"
//       />

//       <SimpleBackdrop open={loading} />
//     </>
//   );
// };

// export default Admins;






// import { useEffect, useRef, useState } from "react";
// import CustomTable from "../../../components/admin/custom-table";
// import axiosInstance from "../../../services/admin-api";
// import toast from "react-hot-toast";
// import { Checkbox, ConfigProvider } from "antd";
// import CustomMenu from "../../../components/admin/custom-menu";
// import CustomAlertPopup from "../../../components/admin/custom-alert-popup";
// import { useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";
// import SimpleBackdrop from "../../../components/loader";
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

// const Admins = () => {
//   const navigate = useNavigate();
//   const { userInfo } = useSelector((store) => store.auth);

//   const [statusCheckboxValue, setStatusCheckboxValue] = useState([]);
//   const [userGroupCheckboxValue, setUserGroupCheckboxValue] = useState([]);
//   const [statusMenu, setStatusMenu] = useState(false);
//   const [userGroupMenu, setUserGroupMenu] = useState(false);
//   const [pagination, setPagination] = useState({ pageNumber: 1, totalPages: 1 });
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [cantChangeError, setCantChangeError] = useState(false);
//   const [deleteItem, setDeleteItem] = useState(null);
//   const [rolesOptions, setRolesOptions] = useState([]);

//   const statusThRef = useRef(null);
//   const userGroupThRef = useRef(null);

//   const displayRole = (role) => {
//     if (!role) return "-";
//     if (typeof role === "string") return role;
//     if (typeof role === "object") {
//       return role.name || role.title || role.code || JSON.stringify(role);
//     }
//     return "-";
//   };

//   const changeStatusCheckbox = (checkedValues) => {
//     setStatusCheckboxValue(checkedValues);
//     setStatusMenu(false);
//   };

//   const changeUserGroupCheckbox = (checkedValues) => {
//     setUserGroupCheckboxValue(checkedValues);
//     setUserGroupMenu(false);
//   };

//   const getRoles = async () => {
//     try {
//       const res = await axiosInstance.get("/admin/roles");
//       const roles = res.data?.data || [];
//       const options = roles.map((r) => ({
//         value: r.code || r.id,
//         label: r.name || r.title || r.code,
//       }));
//       setRolesOptions(options);
//     } catch (err) {
//       toast.error("Rollar yüklənə bilmədi");
//       console.error("Roles error:", err);
//     }
//   };

//   const getData = async (url) => {
//     let urlToSend = url || "pageNumber=1&pageSize=10";

//     try {
//       setLoading(true);

//       if (statusCheckboxValue.length === 1) {
//         urlToSend += `&status=${statusCheckboxValue[0]}`;
//       }

//       if (userGroupCheckboxValue.length === 1) {
//         urlToSend += `&role=${userGroupCheckboxValue[0]}`;
//       }

//       const res = await axiosInstance.get(`/admin/admins?${urlToSend}`);

//       const responseData = res.data?.data?.data || res.data?.data || res.data || [];
//       const newUsers = Array.isArray(responseData)
//         ? responseData.filter((item) => item.id !== 1)
//         : [];

//       setData(newUsers);
//       setPagination({
//         pageNumber: res.data?.currentPage || res.data?.number || 1,
//         totalPages: res.data?.totalPages || 1,
//       });
//     } catch (err) {
//       toast.error(
//         err.response?.data?.message || err.message || "Xəta baş verdi",
//         { id: "admins-get-data-error" }
//       );
//       setData([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const deleteUser = async () => {
//     try {
//       if (loading) return;
//       if (userInfo?.id === deleteItem) {
//         return toast.error("İstifadəçi özünü silə bilməz", {
//           id: "admins-user-cant-delete-itself",
//         });
//       }

//       setLoading(true);
//       await axiosInstance.delete(`/admin/admins/${deleteItem}`);
//       setDeleteItem(null);
//       getData();
//     } catch (err) {
//       toast.error(
//         err.response?.data?.message || err.message || "Xəta baş verdi",
//         { id: "admins-delete-user-error" }
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const changeStatus = async (item) => {
//     try {
//       if (loading) return;

//       if (userInfo?.id === item.id) {
//         setCantChangeError(true);
//         return;
//       }

//       setLoading(true);
//       await axiosInstance.patch(`/admin/admins/${item.id}`, {
//         status: !item.status,
//       });
//       getData(`pageNumber=${pagination.pageNumber}&pageSize=10`);
//     } catch (err) {
//       toast.error(
//         err.response?.data?.message || err.message || "Xəta baş verdi",
//         { id: "admins-change-status-error" }
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getData();
//     getRoles(); // ✅ Yükləyirik
//   }, [statusCheckboxValue, userGroupCheckboxValue]);

//   const TableHeading = () => (
//     <tr>
//       <th style={{ width: "5%" }}>№</th>
//       <th style={{ width: "15%" }}>Ad</th>
//       <th style={{ width: "15%" }}>Soyad</th>
//       <th style={{ width: "15%" }}>İstifadəçi Adı</th>
//       <th style={{ width: "15%", overflow: "hidden" }}>
//         <span
//           ref={userGroupThRef}
//           onClick={(e) => {
//             e.preventDefault();
//             setUserGroupMenu(!userGroupMenu);
//           }}
//           style={{ display: "inline-flex", gap: "4px", alignItems: "center" }}
//         >
//           İstifadəçi Qrupu
//           <img
//             src="/arrow-down.svg"
//             alt=""
//             style={{
//               transform: userGroupMenu ? "rotate(180deg)" : "rotate(0deg)",
//               cursor: "pointer",
//             }}
//           />
//         </span>
//         <CustomMenu open={userGroupMenu} setOpen={setUserGroupMenu}>
//           <Checkbox.Group
//             style={{ height: "100%",
//               width:"100%",
//                display: "flex",
//                 flexDirection: "column",
//                 padding:"20px",
//                  gap: "12px" }}
//             onChange={changeUserGroupCheckbox}
//             value={userGroupCheckboxValue}
//           >
//             {rolesOptions.map((opt) => (
//               <ConfigProvider theme={themeConfig} key={opt.value}>
//                 <Checkbox value={opt.value}>{opt.label}</Checkbox>
//               </ConfigProvider>
//             ))}
//           </Checkbox.Group>
//         </CustomMenu>
//       </th>
//       <th style={{ width: "10%", overflow: "hidden" }}>
//         <span
//           ref={statusThRef}
//           onClick={(e) => {
//             e.preventDefault();
//             setStatusMenu(!statusMenu);
//           }}
//           style={{
//             display: "inline-flex",
//             gap: "4px",
//             alignItems: "center",
//           }}
//         >
//           Status
//           <img
//             src="/arrow-down.svg"
//             alt=""
//             style={{
//               transform: statusMenu ? "rotate(180deg)" : "rotate(0deg)",
//               cursor: "pointer",
//             }}
//           />
//         </span>
//         <CustomMenu open={statusMenu} setOpen={setStatusMenu}>
//           <Checkbox.Group
//             style={{ height: "84px", display: "flex", flexDirection: "column", gap: "12px" }}
//             onChange={changeStatusCheckbox}
//             value={statusCheckboxValue}
//           >
//             <ConfigProvider theme={themeConfig}>
//               <Checkbox value={true}>Aktiv</Checkbox>
//             </ConfigProvider>
//             <ConfigProvider theme={themeConfig}>
//               <Checkbox value={false}>Deaktiv</Checkbox>
//             </ConfigProvider>
//           </Checkbox.Group>
//         </CustomMenu>
//       </th>
//       <th style={{ width: "7%" }}></th>
//     </tr>
//   );

//   const TableBody = () => {
//     if (!data || data.length === 0) {
//       return (
//         <tr>
//           <td colSpan="7" style={{ textAlign: "center", padding: "20px" }}>
//             Məlumat tapılmadı
//           </td>
//         </tr>
//       );
//     }

//     return data.map((item, index) => (
//       <tr key={item.id || index}>
//         <td>{index + 1}</td>
//         <td>{item.name || "-"}</td>
//         <td>{item.surname || "-"}</td>
//         <td>{item.username || "-"}</td>
//         <td>{displayRole(item.role)}</td>
//         <td>
//           <div
//             onClick={() => changeStatus(item)}
//             className="status"
//             style={{
//               display: "inline-flex",
//               alignItems: "center",
//               justifyContent: "center",
//               height: "22px",
//               padding: "0 8px",
//               gap: "8px",
//               border: "1px solid #d0d5dd",
//               borderRadius: "6px",
//               cursor: "pointer",
//             }}
//           >
//             <span
//               style={{
//                 backgroundColor: item.status ? "#17b26a" : "#f04438",
//                 width: "6px",
//                 height: "6px",
//                 borderRadius: "3px",
//               }}
//             />
//             <span>{item.status ? "Aktiv" : "Deaktiv"}</span>
//           </div>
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
//             {item.id !== userInfo?.id && (
//               <img
//                 src="/delete.svg"
//                 alt="Sil"
//                 width={17}
//                 onClick={() => setDeleteItem(item.id)}
//                 style={{ cursor: "pointer" }}
//               />
//             )}
//             <img
//               src="/edit.svg"
//               alt="Redaktə"
//               width={17}
//               onClick={() => navigate(`/admn/admins/${item.id}`)}
//               style={{ cursor: "pointer" }}
//             />
//           </div>
//         </td>
//       </tr>
//     ));
//   };

//   return (
//     <>
//       <CustomTable
//         headingText={
//           <>
//             <span>Adminlər</span>
//             {cantChangeError && (
//               <div className={styles.error_div}>
//                 <p>İstifadəçi öz statusunu dəyişə bilməz</p>
//                 <img
//                   src="/search-cancel-right.svg"
//                   alt=""
//                   onClick={() => setCantChangeError(false)}
//                   style={{ cursor: "pointer" }}
//                 />
//               </div>
//             )}
//           </>
//         }
//         TableHeading={TableHeading}
//         TableBody={TableBody}
//         pagination={pagination}
//         getData={getData}
//         addButtonLink="/admn/admins/add"
//       />

//       <CustomAlertPopup
//         item={deleteItem}
//         handleClose={() => setDeleteItem(null)}
//         handleSubmit={deleteUser}
//         headingText="Silməkdə əminsiniz?"
//         buttonText="Sil"
//       />

//       <SimpleBackdrop open={loading} />
//     </>
//   );
// };

// export default Admins;









import { useEffect, useRef, useState } from "react";
import CustomTable from "../../../components/admin/custom-table";
import axiosInstance from "../../../services/admin-api";
import toast from "react-hot-toast";
import { Checkbox, ConfigProvider } from "antd";
import CustomMenu from "../../../components/admin/custom-menu";
import CustomAlertPopup from "../../../components/admin/custom-alert-popup";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import SimpleBackdrop from "../../../components/loader";
import styles from "./style.module.scss";

const themeConfig = {
  token: {
    color: "#fff",
    colorPrimary: "#FFF",
  },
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

const Admins = () => {
  const navigate = useNavigate();
  const { userInfo } = useSelector((store) => store.auth);

  const [statusCheckboxValue, setStatusCheckboxValue] = useState([]);
  const [userGroupCheckboxValue, setUserGroupCheckboxValue] = useState([]);
  const [statusMenu, setStatusMenu] = useState(false);
  const [userGroupMenu, setUserGroupMenu] = useState(false);
  const [pagination, setPagination] = useState({ pageNumber: 1, totalPages: 1 });
  const [data, setData] = useState([]);
  const [originalData, setOriginalData] = useState([]); // Yeni əlavə edildi
  const [loading, setLoading] = useState(false);
  const [cantChangeError, setCantChangeError] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [rolesOptions, setRolesOptions] = useState([]);

  const statusThRef = useRef(null);
  const userGroupThRef = useRef(null);

  const displayRole = (role) => {
    if (!role) return "-";
    if (typeof role === "string") return role;
    if (typeof role === "object") {
      return role.name || role.title || role.code || JSON.stringify(role);
    }
    return "-";
  };

  const changeStatusCheckbox = (checkedValues) => {
    setStatusCheckboxValue(checkedValues);
    setStatusMenu(false);
    filterData(checkedValues, userGroupCheckboxValue);
  };

  const changeUserGroupCheckbox = (checkedValues) => {
    setUserGroupCheckboxValue(checkedValues);
    setUserGroupMenu(false);
    filterData(statusCheckboxValue, checkedValues);
  };

  const filterData = (statusValues, groupValues) => {
    let filtered = [...originalData];
    
    // Statusa görə filtrlə
    if (statusValues.length === 1) {
      filtered = filtered.filter(item => item.status === statusValues[0]);
    }
    
    // Qrupa görə filtrlə
    if (groupValues.length > 0) {
      filtered = filtered.filter(item => {
        const roleValue = item.role?.code || item.role?.id;
        return groupValues.includes(roleValue);
      });
    }
    
    setData(filtered);
  };

  const getRoles = async () => {
    try {
      const res = await axiosInstance.get("/admin/roles");
      const roles = res.data?.data || [];
      const options = roles.map((r) => ({
        value: r.code || r.id,
        label: r.name || r.title || r.code,
      }));
      setRolesOptions(options);
    } catch (err) {
      toast.error("Rollar yüklənə bilmədi");
      console.error("Roles error:", err);
    }
  };

  const getData = async (url) => {
    let urlToSend = url || "pageNumber=1&pageSize=10";

    try {
      setLoading(true);

      const res = await axiosInstance.get(`/admin/admins?${urlToSend}`);

      const responseData = res.data?.data?.data || res.data?.data || res.data || [];
      const newUsers = Array.isArray(responseData)
        ? responseData.filter((item) => item.id !== 1)
        : [];

      setData(newUsers);
      setOriginalData(newUsers); // Orijinal məlumatları saxla
      setPagination({
        pageNumber: res.data?.currentPage || res.data?.number || 1,
        totalPages: res.data?.totalPages || 1,
      });
    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Xəta baş verdi",
        { id: "admins-get-data-error" }
      );
      setData([]);
      setOriginalData([]);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async () => {
    try {
      if (loading) return;
      if (userInfo?.id === deleteItem) {
        return toast.error("İstifadəçi özünü silə bilməz", {
          id: "admins-user-cant-delete-itself",
        });
      }

      setLoading(true);
      await axiosInstance.delete(`/admin/admins/${deleteItem}`);
      setDeleteItem(null);
      getData();
    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Xəta baş verdi",
        { id: "admins-delete-user-error" }
      );
    } finally {
      setLoading(false);
    }
  };

  const changeStatus = async (item) => {
    try {
      if (loading) return;

      if (userInfo?.id === item.id) {
        setCantChangeError(true);
        return;
      }

      setLoading(true);
      await axiosInstance.patch(`/admin/admins/${item.id}`, {
        status: !item.status,
      });
      getData(`pageNumber=${pagination.pageNumber}&pageSize=10`);
    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Xəta baş verdi",
        { id: "admins-change-status-error" }
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
    getRoles();
  }, []);

  const TableHeading = () => (
    <tr>
      <th style={{ width: "5%" }}>№</th>
      <th style={{ width: "15%" }}>Ad</th>
      <th style={{ width: "15%" }}>Soyad</th>
      <th style={{ width: "15%" }}>İstifadəçi Adı</th>
      <th style={{ width: "15%", overflow: "hidden" }}>
        <span
          ref={userGroupThRef}
          onClick={(e) => {
            e.preventDefault();
            setUserGroupMenu(!userGroupMenu);
          }}
          style={{ display: "inline-flex", gap: "4px", alignItems: "center" }}
        >
          İstifadəçi Qrupu
          <img
            src="/arrow-down.svg"
            alt=""
            style={{
              transform: userGroupMenu ? "rotate(180deg)" : "rotate(0deg)",
              cursor: "pointer",
            }}
          />
        </span>
        <CustomMenu open={userGroupMenu} setOpen={setUserGroupMenu}>
          <Checkbox.Group
            style={{ 
              height: "100%",
              width: "100%",
              display: "flex",
              flexDirection: "column",
              padding: "20px",
              gap: "12px",
              
           
            }}
            onChange={changeUserGroupCheckbox}
            value={userGroupCheckboxValue}
          >
            {rolesOptions.map((opt) => (
              <ConfigProvider theme={themeConfig} key={opt.value}>
                <Checkbox value={opt.value}>{opt.label}</Checkbox>
              </ConfigProvider>
            ))}
          </Checkbox.Group>
        </CustomMenu>
      </th>
      <th style={{ width: "10%", overflow: "hidden" }}>
        <span
          ref={statusThRef}
          onClick={(e) => {
            e.preventDefault();
            setStatusMenu(!statusMenu);
          }}
          style={{
            display: "inline-flex",
            gap: "4px",
            alignItems: "center",
          }}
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
            style={{ height: "84px", display: "flex", flexDirection: "column", gap: "12px" }}
            onChange={changeStatusCheckbox}
            value={statusCheckboxValue}
          >
            <ConfigProvider theme={themeConfig}>
              <Checkbox value={true}>Aktiv</Checkbox>
            </ConfigProvider>
            <ConfigProvider theme={themeConfig}>
              <Checkbox value={false}>Deaktiv</Checkbox>
            </ConfigProvider>
          </Checkbox.Group>
        </CustomMenu>
      </th>
      <th style={{ width: "7%" }}></th>
    </tr>
  );

  const TableBody = () => {
    if (!data || data.length === 0) {
      return (
        <tr>
          <td colSpan="7" style={{ textAlign: "center", padding: "20px" }}>
            Məlumat tapılmadı
          </td>
        </tr>
      );
    }

    return data.map((item, index) => (
      <tr key={item.id || index}>
        <td>{index + 1}</td>
        <td>{item.name || "-"}</td>
        <td>{item.surname || "-"}</td>
        <td>{item.username || "-"}</td>
        <td>{displayRole(item.role)}</td>
        <td>
          <div
            onClick={() => changeStatus(item)}
            className="status"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              height: "22px",
              padding: "0 8px",
              gap: "8px",
              border: "1px solid #d0d5dd",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            <span
              style={{
                backgroundColor: item.status ? "#17b26a" : "#f04438",
                width: "6px",
                height: "6px",
                borderRadius: "3px",
              }}
            />
            <span>{item.status ? "Aktiv" : "Deaktiv"}</span>
          </div>
        </td>
        <td>
          <div
            style={{
              display: "flex",
              height: "100%",
              gap: "24px",
              alignItems: "center",
            }}
          >
            {item.id !== userInfo?.id && (
              <img
                src="/delete.svg"
                alt="Sil"
                width={17}
                onClick={() => setDeleteItem(item.id)}
                style={{ cursor: "pointer" }}
              />
            )}
            <img
              src="/edit.svg"
              alt="Redaktə"
              width={17}
              onClick={() => navigate(`/admn/admins/${item.id}`)}
              style={{ cursor: "pointer" }}
            />
          </div>
        </td>
      </tr>
    ));
  };

  return (
    <>
      <CustomTable
        headingText={
          <>
            <span>Adminlər</span>
            {cantChangeError && (
              <div className={styles.error_div}>
                <p>İstifadəçi öz statusunu dəyişə bilməz</p>
                <img
                  src="/search-cancel-right.svg"
                  alt=""
                  onClick={() => setCantChangeError(false)}
                  style={{ cursor: "pointer" }}
                />
              </div>
            )}
          </>
        }
        TableHeading={TableHeading}
        TableBody={TableBody}
        pagination={pagination}
        getData={getData}
        addButtonLink="/admn/admins/add"
      />

      <CustomAlertPopup
        item={deleteItem}
        handleClose={() => setDeleteItem(null)}
        handleSubmit={deleteUser}
        headingText="Silməkdə əminsiniz?"
        buttonText="Sil"
      />

      <SimpleBackdrop open={loading} />
    </>
  );
};

export default Admins;