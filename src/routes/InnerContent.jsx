/* eslint-disable react-hooks/exhaustive-deps */
import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/admin/header";
import Sidebar from "../components/admin/sidebar";
import Main from "../components/admin/main";
import { useDispatch } from "react-redux";
import { GetMyInformation } from "../redux/actions/authAction";
import { useEffect } from "react";
const InnerContent = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(GetMyInformation());
  }, []);

  return (
    <div id="inner-content" >
      <Header />
      <Sidebar />
      <Main>
        <Outlet />
      </Main>
    </div>
  );
};

export default InnerContent;
