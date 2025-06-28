import { useEffect, useState } from "react";
import CustomTable from "../../../components/admin/custom-table";
import axiosInstance from "../../../services/admin-api";
import toast from "react-hot-toast";
import CustomAlertPopup from "../../../components/admin/custom-alert-popup";
import { useNavigate } from "react-router-dom";
import SimpleBackdrop from "../../../components/loader";

const Markets = () => {
  const navigate = useNavigate();

  const TableHeading = () => {
    return (
      <tr>
        <th style={{ width: "35%" }}>Filial</th>
        <th style={{ width: "20%" }}>Longitude</th>
        <th style={{ width: "20%" }}>Latitude</th>
        <th style={{ width: "5%" }}></th>
      </tr>
    );
  };

  const TableBody = () => {
    return data.map((item, index) => (
      <tr key={index}>
        <td>{item.name}</td>
        <td>{item.longitude}</td>
        <td>{item.latitude}</td>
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
                !item.sent && navigate(`/admn/markets/${item.id}`)
              }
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
  const [loading, setLoading] = useState([]);

  const getData = async (url) => {
    let urlToSend = url;
    try {
      setLoading(true);
      let res = await axiosInstance.get(
        `/admin/branch-coordinates?${urlToSend}`
      );
      setData(res.data.data ?? []);
      setPagination({
        pageNumber: res.data.number,
        totalPages: res.data.totalPages,
      });
    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Xəta baş verdi",
        { id: "markets-get-data-error" }
      );
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  const deleteMarket = async () => {
    try {
      if (loading) return;
      setLoading(true);
      await axiosInstance.delete(`/admin/branch-coordinates/${deleteItem}`);
      setDeleteItem(null);
      let url = "pageNumber=1&pageSize=10";
      getData(url);
    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Xəta baş verdi",
        { id: "markets-delete-market-error" }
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
        headingText="Mağazalar"
        TableHeading={TableHeading}
        TableBody={TableBody}
        pagination={pagination}
        getData={getData}
        addButtonLink="/admn/markets/add"
      />
      <CustomAlertPopup
        item={deleteItem}
        handleClose={() => setDeleteItem(null)}
        handleSubmit={deleteMarket}
      />
      <SimpleBackdrop loading={loading} />
    </>
  );
};

export default Markets;
