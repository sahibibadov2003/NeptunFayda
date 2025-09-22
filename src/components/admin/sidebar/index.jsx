
import { useNavigate, useLocation } from "react-router-dom";
import styles from "./style.module.scss";
import { useSelector } from "react-redux";

const Sidebar = ({showSidebar, onClose}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { userInfo } = useSelector((store) => store.auth);


  const menuItems = [{
    icon: "/sidebar-user.svg",
    text: "Admin",
    link: "/admn/admins",
    permission: "ADMIN",
  },
  {
    icon: "/sidebar-bell.svg",
    text: "Bildirişlər",
    link: "/admn/notifications",
    permission: "NOTIFICATIONS",
  },
  {
    icon: "/sidebar-document.svg",
    text: "Statik Məlumatlar",
    link: "/admn/static-data",
    permission: "STATIC_DATA",
  },
  {
    icon: "/markets.svg",
    text: "Mağazalar",
    link: "/admn/markets",
    permission: "BRANCH_COORDINATES",
  },
  {
    icon: "/picture.svg",
    text: "Banner",
    link: "/admn/banner",
    permission: "WALLET_FILE",
  },
  {
    icon: "/usericon.svg",
    text: "Müştəri Profili",
    link: "/admn/userprofile",
    permission: "CUSTOMER_INFORMATION",
  },
  ].filter(
    (item) => userInfo?.role?.permissions?.includes(item.permission)
  );

  return (
       <aside
      className={`${styles.sidebar} ${showSidebar ? styles.mobileOpen : ""} ${
        location.pathname === "/admn/userprofile" ? "overflowUserPage" : ""
      }`}
    >
      {/* <img src="/logo.png" alt="Logo" /> */}
      <div className={styles.logoClose}>
        <div className={styles.mobileCloseIcon} onClick={onClose}>
          <img src="../public/close.svg" alt="Close" />
        </div>
        <div className={styles.sidebarLogo}>
          <img className={styles.imagesidebar} src="/logo.png" alt="Logo" />
        </div>
      </div>
      <ul>
        {menuItems.map((item, index) => {
          const isActive = location.pathname.startsWith(item.link);
          return (
            <li
              key={index}
              onClick={() => navigate(item.link)}
              className={isActive ? styles.active : ""}
            >
              <img src={item.icon} alt={item.text} />
              <span>{item.text}</span>
            </li>
          );
        })}
      </ul>
    </aside>
  );
};

export default Sidebar;





