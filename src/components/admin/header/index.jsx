import styles from "./style.module.scss";

import { useDispatch, useSelector } from "react-redux";
import { setAuth } from "../../../redux/reducers/authSlice";
import { Dropdown, Space } from "antd";
const Header = ({ onMenuClick }) => {
  const { userInfo } = useSelector((store) => store.auth);
  const dispatch = useDispatch();

  const logOut = () => {
    dispatch(setAuth(false));
  };

  const items = [
    {
      label: (
        <div onClick={logOut} className={styles.logout}>
          <img src="/logout.svg" alt="" />
          <span>Çıxış</span>
        </div>
      ),
      key: "0",
    },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.tion}>
        <div className={styles.hamburger} onClick={onMenuClick}>
          <img src="/menu.svg" alt="Hamburger Menu" />
        </div>
        <img src="/logo.png" alt="Neptun Logo" className={styles.logo} />
      </div>

      <Dropdown menu={{ items }} trigger={["click"]} overlayClassName="custom-dropdown">
        <Space>
          <div className={styles.profile_menu}>
            {(userInfo.name ?? "").slice(0, 1)}
            {(userInfo.surname ?? "").slice(0, 1)}
          </div>
        </Space>
      </Dropdown>
    </header>
  );
};

export default Header;
