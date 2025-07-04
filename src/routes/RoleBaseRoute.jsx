// import { useSelector } from "react-redux";
// import { Navigate } from "react-router-dom";

// const RoleBasedRoute = ({ children, allowedRoles }) => {
  
//   const { userInfo, userInfoLoading } = useSelector((store) => store.auth);

//   if (userInfoLoading) {
//     return <></>;
//   }

//   if (!allowedRoles.includes(userInfo?.role)) {
//     return <Navigate to="/admn/notifications" replace />;
//   }

//   return children;

// };

// export default RoleBasedRoute;
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const RoleBasedRoute = ({ children, allowedRoles }) => {
  const { userInfo, userInfoLoading } = useSelector((store) => store.auth);

  

  if (userInfoLoading || !userInfo || !userInfo.role || !userInfo.role.permissions) {
    return <></>; 
  }

  const hasPermission = allowedRoles.some((role) =>
    userInfo.role.permissions.includes(role)
  );
  if (!hasPermission) {
    return <Navigate to="/admn/notifications" replace />;
  }

  return children;
};

export default RoleBasedRoute;

