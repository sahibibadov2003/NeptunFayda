import LanguageSelector from "../language-select";
import styles from "./style.module.scss";
import { FiPhone } from "react-icons/fi";
import { useTranslation } from "react-i18next";

const Header = ({ reset }) => {
  const { i18n } = useTranslation();
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };
  return (
    <header className={styles.header}>
      <img src="/logo.png" alt="" onClick={reset} />
      <div>
        <a href="tel:162">
          <FiPhone />
          <span>162</span>
        </a>
        <LanguageSelector value={i18n.language} setValue={changeLanguage} />
      </div>
    </header>
  );
};

export default Header;
