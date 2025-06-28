import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

const PrivateRoute = () => {
  const { auth } = useSelector((store) => store.auth);
  return auth ? <Outlet /> : <Navigate to="/admn/login" replace />;
};
export default PrivateRoute;
