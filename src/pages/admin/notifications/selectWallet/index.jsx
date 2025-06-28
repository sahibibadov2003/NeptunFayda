import styles from "./style.module.scss";
import FormHeader from "../../../../components/admin/form-header";
import { useNavigate } from "react-router-dom";

const SelectWallet = () => {
  
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <FormHeader
        buttonText="Geri"
        buttonImage="/back.svg"
        width="85px"
        headingText={"Əlavə et"}
        buttonLink={-1}
      />
      <div className={styles.wallets}>
        <div onClick={() => navigate("/admn/notifications/add/apple")}>
          <div className={styles.left}>
            <div className={styles.image}>
              <img src="/apple.svg" alt="" />
            </div>
            <span>Apple Wallet</span>
          </div>
          <img src="/right-arrow.svg" alt="" />
        </div>
        <div onClick={() => navigate("/admn/notifications/add/google")}>
          <div className={styles.left}>
            <div className={styles.image}>
              <img src="/google.svg" alt="" />
            </div>
            <span>Google Wallet</span>
          </div>
          <img src="/right-arrow.svg" alt="" />
        </div>
      </div>
    </div>
  );
};

export default SelectWallet;
