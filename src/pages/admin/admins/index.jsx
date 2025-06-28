// /* eslint-disable react-hooks/exhaustive-deps */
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
//                 cursor:"pointer"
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
//                 cursor:"pointer"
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
//     return data.map((item, index) => (
//       <tr key={index}>
//         <td>{index + 1}</td>
//         <td>{item.name}</td>
//         <td>{item.surname}</td>
//         <td>{item.username}</td>
//         <td>{item.role}</td>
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
//       const newUsers = res.data?.data?.filter((item) => item.id !== 1);
//       setData(newUsers ?? []);
//       setPagination({
//         pageNumber: res.data.number,
//         totalPages: res.data.totalPages,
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
//         // return toast.error("İstifadəçi öz statusunu dəyişə bilməz", {
//         //   id: "admins-user-cant-change-its-status",
//         // });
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

/* eslint-disable react-hooks/exhaustive-deps */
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

  const changeStatusCheckbox = (checkedValues) => {
    setStatusCheckboxValue(checkedValues);
    setStatusMenu(false);
  };
  const changeUserGroupCheckbox = (checkedValues) => {
    setUserGroupCheckboxValue(checkedValues);
    setUserGroupMenu(false);
  };

  const [statusMenu, setStatusMenu] = useState(false);
  const [userGroupMenu, setUserGroupMenu] = useState(false);

  const statusThRef = useRef(null);
  const userGroupThRef = useRef(null);

  const roleMapping = {
    ADMIN: "Admin",
    MANAGER: "Manager",
  };

  const TableHeading = () => {
    return (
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
              if (userGroupMenu) {
                setUserGroupMenu(false);
              } else {
                setUserGroupMenu(true);
              }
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
                height: "84px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                justifyContent: "center",
                alignContent: "center",
              }}
              onChange={changeUserGroupCheckbox}
              value={userGroupCheckboxValue}
            >
              <ConfigProvider theme={themeConfig}>
                <Checkbox
                  style={{
                    display: "flex",
                    alignItems: "center",
                    fontSize: "14px",
                    color: "#344054",
                  }}
                  value={1}
                >
                  Admin
                </Checkbox>
              </ConfigProvider>
              <ConfigProvider theme={themeConfig}>
                <Checkbox
                  style={{
                    display: "flex",
                    alignItems: "center",
                    fontSize: "14px",
                    color: "#344054",
                  }}
                  value={2}
                >
                  Manager
                </Checkbox>
              </ConfigProvider>
            </Checkbox.Group>
          </CustomMenu>
        </th>
        <th style={{ width: "10%", overflow: "hidden" }}>
          <span
            ref={statusThRef}
            onClick={(e) => {
              e.preventDefault();
              if (statusMenu) {
                setStatusMenu(false);
              } else {
                setStatusMenu(true);
              }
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
              style={{
                height: "84px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                justifyContent: "center",
                alignContent: "center",
              }}
              onChange={changeStatusCheckbox}
              value={statusCheckboxValue}
            >
              <ConfigProvider theme={themeConfig}>
                <Checkbox
                  style={{
                    display: "flex",
                    alignItems: "center",
                    fontSize: "14px",
                    color: "#344054",
                  }}
                  value={1}
                >
                  Aktiv
                </Checkbox>
              </ConfigProvider>
              <ConfigProvider theme={themeConfig}>
                <Checkbox
                  style={{
                    display: "flex",
                    alignItems: "center",
                    fontSize: "14px",
                    color: "#344054",
                  }}
                  value={2}
                >
                  Deaktiv
                </Checkbox>
              </ConfigProvider>
            </Checkbox.Group>
          </CustomMenu>
        </th>
        <th style={{ width: "7%" }}></th>
      </tr>
    );
  };

  const TableBody = () => {
    return data.map((item, index) => (
      <tr key={index}>
        <td>{index + 1}</td>
        <td>{item.name}</td>
        <td>{item.surname}</td>
        <td>{item.username}</td>
        <td>{roleMapping[item.role] || item.role}</td>
        <td>
          <div
            onClick={() => changeStatus(item)}
            className="status"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              height: "22px",
              padding: " 0 8px",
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
            ></span>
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
            {item.id !== userInfo.id && (
              <img
                src="/delete.svg"
                alt=""
                width={17}
                onClick={() => setDeleteItem(item.id)}
              />
            )}

            <img
              src="/edit.svg"
              alt=""
              width={17}
              onClick={() => navigate(`/admn/admins/${item.id}`)}
            />
          </div>
        </td>
      </tr>
    ));
  };

  const [pagination, setPagination] = useState({
    pageNumber: 1,
    totalPages: 1,
  });

  const [data, setData] = useState([]);

  const [loading, setLoading] = useState(false);

  const [cantChangeError, setCantChangeError] = useState(false);

  const getData = async (url) => {
    let urlToSend = url;
    try {
      setLoading(true);
      if (statusCheckboxValue.length == 1) {
        urlToSend += `&status=${statusCheckboxValue[0] == 1 ? true : false}`;
      }
      if (userGroupCheckboxValue.length == 1) {
        urlToSend += `&role=${
          userGroupCheckboxValue[0] == 1 ? "ADMIN" : "MANAGER"
        }`;
      }
      let res = await axiosInstance.get(`/admin/admins?${urlToSend}`);
      const newUsers = res.data?.data?.filter((item) => item.id !== 1);
      setData(newUsers ?? []);
      setPagination({
        pageNumber: res.data.number,
        totalPages: res.data.totalPages,
      });
    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Xəta baş verdi",
        { id: "admins-get-data-error" }
      );
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async () => {
    try {
      if (loading) return;
      if (userInfo.id === deleteItem) {
        return toast.error("İstifadəçi özünü silə bilməz", {
          id: "admins-user-cant-delete-itself",
        });
      }
      setLoading(true);
      await axiosInstance.delete(`/admin/admins/${deleteItem}`);
      setDeleteItem(null);
      let url = "pageNumber=1&pageSize=10";
      getData(url);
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

      if (userInfo.id === item.id) {
        setCantChangeError(true);
        return;
      }
      setLoading(true);
      await axiosInstance.patch(`/admin/admins/${item.id}`, {
        status: !item.status,
      });
      let url = `pageNumber=${pagination.pageNumber}&pageSize=10`;
      getData(url);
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
    let url = "pageNumber=1&pageSize=10";
    getData(url);
  }, [statusCheckboxValue, userGroupCheckboxValue]);

  const [deleteItem, setDeleteItem] = useState(null);

  return (
    <>
      <CustomTable
        headingText={
          <>
            <span>Adminlər</span>
            {cantChangeError && (
              <div
                className={styles.error_div}
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                }}
              >
                <p>İstifadəçi öz statusunu dəyişə bilməz</p>
                <img
                  src="/search-cancel-right.svg"
                  alt=""
                  onClick={() => setCantChangeError(false)}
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
      />
      <SimpleBackdrop loading={loading} />
    </>
  );
};

export default Admins;

