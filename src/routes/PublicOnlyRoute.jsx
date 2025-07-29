// import { useSelector } from "react-redux";
// import { Navigate, Outlet } from "react-router-dom";

// const PublicOnlyRoute = () => {
//   const { auth } = useSelector((store) => store.auth);
//   return auth ? <Navigate to="/admn/notifications" replace /> : <Outlet />;
// };

// export default PublicOnlyRoute;



// routerer duzledi artiq llogin seyfesine gedir ammma yuxardakilarda saxlayiram bir burd BIRDE LOGIN PAGENDE DEYISIKILI OLUB 



import { Outlet } from "react-router-dom";

const PublicOnlyRoute = () => {
  return <Outlet />;
};

export default PublicOnlyRoute;