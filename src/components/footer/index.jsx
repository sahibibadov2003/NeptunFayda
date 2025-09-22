// import { useTranslation } from "react-i18next";
// import styles from "./style.module.scss";
// const Footer = () => {
//   const { t } = useTranslation();

//   return (
//     <footer className={styles.footer}>
//       <div>
//         <span>{t("powered_by_kalem")} </span>
//         <a href="https://kalemyazilim.com/" target="_blank">
//           <img src="/kalem.png" height={16} alt="" />
//         </a>
//       </div>
//       <div>
//         <p>{t("rights_reserved")}</p>
//         <p>
//           <a href="https://neptun.az/" target="_blank">
//             www.neptun.az
//           </a>
//         </p>
//       </div>
//     </footer>
//   );
// };

// export default Footer;



  import { useTranslation } from "react-i18next";
  import styles from "./style.module.scss";
  const Footer = () => {
    const { t } = useTranslation();

    return (
      <footer className={styles.footer}>
        <div className={styles.spanfooter}>
          <span>{t("powered_by_kalem")} </span>
          <a href="https://kalemyazilim.com/" target="_blank">
            <img className={styles.spanfooter} src="/kalem.png" height={16} alt="" />
          </a>
        </div>
        <div className={styles.footerrdiv}>
          <p>{t("rights_reserved")}</p>
          <p>
            <a href="https://neptun.az/" target="_blank">
              www.neptun.az
            </a>
          </p>
        </div>
      </footer>
    );
  };

  export default Footer;
