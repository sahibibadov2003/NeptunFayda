import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const PublicOnlyRoute = () => {
  const { auth } = useSelector((store) => store.auth);
  return auth ? <Navigate to="/admn/notifications" replace /> : <Outlet />;
};

export default PublicOnlyRoute;
