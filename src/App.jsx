/* eslint-disable react-hooks/exhaustive-deps */
import { Toaster } from "react-hot-toast";
import MainRoutes from "./routes/MainRoutes";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import SimpleBackdrop from "./components/loader";
import { CheckAuth } from "./redux/actions/authAction";
import { Helmet } from "react-helmet";

function App() {
  const [pageLoading, setPageLoading] = useState(true);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(CheckAuth()).finally(() => {
      setPageLoading(false);
    });
  }, []);
  return (
    <>
      {pageLoading ? (
        <SimpleBackdrop background="transparent" loading={true} />
      ) : (
        <MainRoutes />
      )}

      <Toaster />
      <Helmet>
        <link rel="icon" type="image/png" href="../public/favicon.png" sizes="56x56" />

      </Helmet>
    </>
  );
}

export default App;
