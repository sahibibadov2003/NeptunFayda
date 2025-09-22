// /* eslint-disable react-hooks/exhaustive-deps */
// import { Outlet, useLocation } from "react-router-dom";
// import Header from "../components/admin/header";
// import Sidebar from "../components/admin/sidebar";
// import Main from "../components/admin/main";
// import { useDispatch } from "react-redux";
// import { GetMyInformation } from "../redux/actions/authAction";
// import { useEffect } from "react";
// const InnerContent = () => {
//   const dispatch = useDispatch();
//   // const [showSidebar, setShowSidebar] = useState(false);

//   useEffect(() => {
//     dispatch(GetMyInformation());
//   }, []);

//   return (
//     <div id="inner-content" >
//        {/* <Sidebar showSidebar={showSidebar} onClose={() => setShowSidebar(false)} />
//       <div className={styles.mainContent}>
//         <Header onMenuClick={() => setShowSidebar(true)} />
//         <div className={styles.pageContent}>
//           <Main>
//           <Outlet />
//           </Main>
//         </div>
//       </div> */}
//       <Header />
//       <Sidebar />
//       <Main>
//         <Outlet />
//       </Main>
//     </div>
//   );
// }; 

// export default InnerContent;


import { Outlet } from "react-router-dom";
import Header from "../components/admin/header";
import Sidebar from "../components/admin/sidebar";
import styles from "./inner-content.module.scss";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { GetMyInformation } from "../redux/actions/authAction";

const InnerContent = () => {
  const dispatch = useDispatch();
  const [showSidebar, setShowSidebar] = useState(false);

  useEffect(() => {
    dispatch(GetMyInformation());
  }, []);

  return (
    <div className={styles.layout}>
      <Sidebar showSidebar={showSidebar} onClose={() => setShowSidebar(false)} />
      <div className={styles.mainContent}>
        <Header onMenuClick={() => setShowSidebar(true)} />
        <div className={styles.pageContent}>
          <Outlet />
        </div>
      </div>
    </div>
  );

};

export default InnerContent;
