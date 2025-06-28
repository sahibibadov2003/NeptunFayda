import { useEffect, useRef, useState } from "react";
import CustomTable from "../../../components/admin/custom-table";
import axiosInstance from "../../../services/admin-api";
import toast from "react-hot-toast";
import CustomAlertPopup from "../../../components/admin/custom-alert-popup";
import { useNavigate } from "react-router-dom";
import SimpleBackdrop from "../../../components/loader";
import { Checkbox, ConfigProvider, Input, Modal } from "antd";
import CustomMenu from "../../../components/admin/custom-menu";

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

const Notifications = () => {
  const navigate = useNavigate();

  const [statusMenu, setStatusMenu] = useState(false);
  const [appleGoogleMenu, setAppleGoogleMenu] = useState(false);

  const statusThRef = useRef(null);
  const appleGoogleThRef = useRef(null);

  const [statusCheckboxValue, setStatusCheckboxValue] = useState([]);
  const [appleGoogleCheckboxValue, setAppleGoogleCheckboxValue] = useState([]);

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [pagination, setPagination] = useState({
    pageNumber: 1,
    totalPages: 1,
  });

  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [modalData, setModalData] = useState(null);

  const [charCount, setCharCount] = useState(0);

  const openModal = (item) => {
    const messageText = item.message?.split(";").map(line => line.trim()).join("\n") || "";
    setCharCount(messageText.length);
    setModalData(item);
    setViewModalOpen(true);
  };

  const closeModal = () => {
    setViewModalOpen(false);
    setModalData(null);
  };

  const changeStatusCheckbox = (checkedValues) => {
    setStatusCheckboxValue(checkedValues);
    setStatusMenu(false);
  };

  const changeAppleGoogleCheckbox = (checkedValues) => {
    setAppleGoogleCheckboxValue(checkedValues);
    setAppleGoogleMenu(false);
  };

  const TableHeading = () => (
    <tr>
      <th style={{ width: "5%" }}>№</th>
      <th style={{ width: "10%" }}>Tarix</th>
      <th style={{ width: "10%" }}>Kampaniya</th>
      <th style={{ width: "10%" }}>
        <span
          ref={appleGoogleThRef}
          onClick={(e) => {
            e.preventDefault();
            setAppleGoogleMenu(!appleGoogleMenu);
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
              height: "84px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              justifyContent: "center",
              alignContent: "center",
            }}
            onChange={changeAppleGoogleCheckbox}
            value={appleGoogleCheckboxValue}
          >
            <ConfigProvider theme={themeConfig}>
              <Checkbox
                style={{ fontSize: "14px", color: "#344054" }}
                value="APPLE"
              >
                Apple
              </Checkbox>
            </ConfigProvider>
            <ConfigProvider theme={themeConfig}>
              <Checkbox
                style={{ fontSize: "14px", color: "#344054" }}
                value="GOOGLE"
              >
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
            setStatusMenu(!statusMenu);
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
              <Checkbox style={{ fontSize: "14px", color: "#344054" }} value={1}>
                Göndərilib
              </Checkbox>
            </ConfigProvider>
            <ConfigProvider theme={themeConfig}>
              <Checkbox style={{ fontSize: "14px", color: "#344054" }} value={2}>
                Gözləmədə
              </Checkbox>
            </ConfigProvider>
          </Checkbox.Group>
        </CustomMenu>
      </th>
      <th style={{ width: "7%" }}></th>
    </tr>
  );

  const TableBody = () => {
    return data.map((item, index) => (
      <tr key={index} style={{ verticalAlign: "middle", height: "40px" }}>
        <td>{index + 1}</td>
        <td>{item.createdAt}</td>
        <td title={item.campaign} style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", paddingRight: "12px" }}>
          {item.campaign}
        </td>
        <td style={{ paddingRight: "12px" }}>{item.wallet}</td>
        <td title={item.message} style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", paddingRight: "12px" }}>
          {item.message}
        </td>
        <td>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              height: "22px",
              padding: "0 8px",
              border: `1px solid ${item.sent ? "#ABEFC6" : "#EAECF0"}`,
              borderRadius: "12px",
              backgroundColor: item.sent ? "#ECFDF3" : "#F9FAFB",
              cursor: !item.sent ? "pointer" : "default",
            }}
            onClick={() => !item.sent && setCurrentItem({ ...item, itemType: "send" })}
          >
            <span style={{ color: item.sent ? "#067647" : "#344054", fontSize: "12px" }}>
              {item.sent ? "Göndərilib" : "Gözləmədə"}
            </span>
          </div>
        </td>
        <td>
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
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
    ));
  };

  const getData = async (url) => {
    let urlToSend = url;
    try {
      setLoading(true);
      if (statusCheckboxValue.length === 1) {
        urlToSend += `&sent=${statusCheckboxValue[0] === 1}`;
      }
      if (appleGoogleCheckboxValue.length === 1) {
        urlToSend += `&wallet=${appleGoogleCheckboxValue[0]}`;
      }
      const res = await axiosInstance.get(`/admin/notifications?${urlToSend}`);
      setData(res.data.data ?? []);
      setPagination({
        pageNumber: res.data.number,
        totalPages: res.data.totalPages,
      });
    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Xəta baş verdi",
        { id: "notifications-get-data-error" }
      );
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  const deleteNotification = async () => {
    try {
      if (loading) return;
      setLoading(true);
      await axiosInstance.delete(`/admin/notifications/${currentItem.id}`);
      setCurrentItem(null);
      getData("pageNumber=1&pageSize=10");
    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Xəta baş verdi",
        { id: "notifications-delete-notification-error" }
      );
    } finally {
      setLoading(false);
    }
  };

  const sendNotification = async () => {
    try {
      if (loading) return;
      setLoading(true);
      await axiosInstance.post(`/admin/notifications/${currentItem.id}/sending`);
      setCurrentItem(null);
      getData(`pageNumber=${pagination.pageNumber}&pageSize=10`);
    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Xəta baş verdi",
        { id: "notifications-send-notification-error" }
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData("pageNumber=1&pageSize=10");
  }, [statusCheckboxValue, appleGoogleCheckboxValue]);

  return (
    <>
      <CustomTable
        headingText={
          <>
            <span>Bildirişlər</span>
            <span style={{ fontSize: "14px", position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}>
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
        height={399}
        top={245}
        left={556}
      >
        {modalData ? (
          <div style={{ display: "flex", border: "12px", flexDirection: "column", gap: "1px", }}>
            <div style={{ paddingBottom: "8px", marginBottom: "20px" }}>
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
                    fontSize: "18px",
                    top:"24px",
                    left:"24px",
                    height:"28px"
                  }}
                >
                  {modalData.campaign}
                </div>
               
                <span
                  onClick={closeModal}
                  style={{
                    position: "absolute",
                    top: "12px",
                    right: "16px",
                    width: "40px",
                    height: "40px",
                    fontSize: "16px",
                    color: "#475467",
                    padding: "7px 13px",
                    borderRadius: "60px",
                    backgroundColor: "#EAECF0",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    left:"552x"
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = "#E4E7EC";
                    e.currentTarget.style.color = "#101828";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = "#F9FAFB";
                    e.currentTarget.style.color = "#667085";
                  }}
                >
                  ✕
                </span>

              </div>

              {/* Alt xətt */}
              <div
                style={{
                  marginTop: "10px",
                  height: "1px",
                  backgroundColor: "#EAECF0",
                  marginLeft: "-24px",
                  marginRight: "-24px",
                }}
              />
            </div>

            {modalData.wallet !== "APPLE" && (
              <div style={{ marginBottom: "20px" }}>
                <strong
                  style={{
                    fontWeight: 600,
                    color: "#344054",
                    fontSize: "14px",
                  }}
                >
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
                    height: "44px",
                    fontSize: "16px",



                  }}
                />
              </div>
            )}

            <div>
              <strong
                style={{
                  fontWeight: 600,
                  color: "#344054",
                  fontSize: "14px",
                }}
              >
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
                  minHeight: "120px",
                  padding: "8px",
                  borderRadius: "8px",
                  border: "1px solid #d0d5dd",
                  color: "#667085",
                  fontSize: "14px",
                  lineHeight: "1.5",
                  boxSizing: "border-box",
                  outline: "none",
                  boxShadow: "none",
                  height: "154px",
                  fontSize: "16px",
                  font: "Inter"
                }}
              />
              <span
                style={{
                  position: "absolute",
                  bottom: "6px",
                  right: "10px",
                  fontSize: "12px",
                  color: "#98A2B3",
                  right:"14px",
                  bottom:"14px"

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





      <SimpleBackdrop loading={loading} />
    </>
  );
};

export default Notifications;
