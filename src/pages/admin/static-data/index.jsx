import { useEffect, useState } from "react";
import React from "react";
import CustomTable from "../../../components/admin/custom-table";
import axiosInstance from "../../../services/admin-api";
import toast from "react-hot-toast";
import CustomAlertPopup from "../../../components/admin/custom-alert-popup";
import { useNavigate } from "react-router-dom";
import SimpleBackdrop from "../../../components/loader";
import styles from "./style.module.scss";


const StaticData = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const TableHeading = () => {
    return (

      <tr className={styles.tableHeading}>
        <th style={{ width: "5%" }}>№</th>
        <th style={{ width: "15%" }}>Başlıq</th>
        <th style={{ width: "32%" }}>Əlaqə vasitəsi</th>
        <th style={{ width: "7%" }}></th>
      </tr>

    );
  };

  const TableBody = () => {
    return data.map((item, index) => (
      <React.Fragment key={index}>
        <tr key={index} className={styles.desktopRow}>
          <td>{index + 1}</td>
          <td>{item.name}</td>
          <td>{item.value}</td>
          <td>
            <div
              style={{
                display: "flex",
                height: "100%",
                gap: "24px",
                alignItems: "center",
              }}
            >
              <img
                src="/delete.svg"
                alt=""
                width={17}
                onClick={() => setDeleteItem(item.id)}
              />
              <img
                src="/edit.svg"
                alt=""
                width={17}
                onClick={() =>
                  !item.sent && navigate(`/admn/static-data/${item.id}`)
                }
              />
            </div>
          </td>
        </tr>
        <div key={`mobile-${index}`} className={styles.headerCard}>
          <div className={styles.infoWrapper}>
            <div className={styles.infoRow}>
              <span className={styles.label}>Başlıq</span>
              <span className={styles.value}>{item.name}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.label}>Əlaqə vasitələri</span>
              <span className={styles.value}>{item.value}</span>
            </div>
              </div>
            <div className={styles.actions}>
              <img
                src="/delete.svg"
                alt=""
                width={17}
                onClick={() => setDeleteItem(item.id)}
              />
              <img
                src="/edit.svg"
                alt=""
                width={17}
                onClick={() =>
                  !item.sent && navigate(`/admn/static-data/${item.id}`)
                }
              />
            </div>
          </div>
      </React.Fragment>
    ));
  };

  const [pagination, setPagination] = useState({
    pageNumber: 1,
    totalPages: 1,
  });

  const [data, setData] = useState([]);

  const getData = async (url) => {
    let urlToSend = url;
    try {
      setLoading(true);
      let res = await axiosInstance.get(`/admin/static-data?${urlToSend}`);
      setData(res.data.data ?? []);
      setPagination({
        pageNumber: res.data.number,
        totalPages: res.data.totalPages,
      });
    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Xəta baş verdi",
        { id: "static-get-data-error" }
      );
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  const deleteStaticData = async () => {
    try {
      if (loading) return;
      setLoading(true);
      await axiosInstance.delete(`/admin/static-data/${deleteItem}`);
      setDeleteItem(null);
      let url = "pageNumber=1&pageSize=10";
      getData(url);
    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Xəta baş verdi",
        { id: "static-delete-static-error" }
      );
    } finally {
      setLoading(false);
    }
  };

  const [deleteItem, setDeleteItem] = useState(null);

  useEffect(() => {
    let url = "pageNumber=1&pageSize=10";
    getData(url);
  }, []);

  return (
    <>
      <CustomTable
        headingText="Statik Məlumatlar"
        TableHeading={TableHeading}
        TableBody={TableBody}
        pagination={pagination}
        getData={getData}
        addButtonLink="/admn/static-data/add"
      />
      <CustomAlertPopup
        item={deleteItem}
        handleClose={() => setDeleteItem(null)}
        handleSubmit={deleteStaticData}
      />
      <SimpleBackdrop loading={loading} />
    </>
  );
};

export default StaticData;

