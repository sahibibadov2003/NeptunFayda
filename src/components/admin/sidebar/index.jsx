import { useNavigate, useLocation } from "react-router-dom";
import styles from "./style.module.scss";
import { useSelector } from "react-redux";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { userInfo } = useSelector((store) => store.auth);

  const menuItems = [
    userInfo.role === "ADMIN" && {
      icon: "/sidebar-user.svg",
      text: "Admin",
      link: "/admn/admins",
    },
    {
      icon: "/sidebar-bell.svg",
      text: "Bildirişlər",
      link: "/admn/notifications",
    },
    {
      icon: "/sidebar-document.svg",
      text: "Statik Məlumatlar",
      link: "/admn/static-data",
    },
    {
      icon: "/markets.svg",
      text: "Mağazalar",
      link: "/admn/markets",
    },
    {
      icon: "/picture.svg",
      text: "Banner",
      link: "/admn/banner",
    },
     {
      icon: "/usericon.svg",
      text: "Müştəri Profili",
      link: "/admn/userprofile",
    },

  ].filter(Boolean);

  return (
    <aside className={`${styles.sidebar} ${location.pathname == '/admn/userprofile' ? "overflowUserPage" : ""}`}>
      <img src="/logo.png" alt="Logo" />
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
