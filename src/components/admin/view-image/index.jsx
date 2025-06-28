import Dialog from "@mui/material/Dialog";
import styles from "./style.module.scss";
const ViewImage = ({ handleClose, currentItem }) => {
  return (
    <Dialog
      onClose={handleClose}
      open={!!currentItem.cardType}
      sx={{
        "& .MuiPaper-root": {
          borderRadius: "12px",
          backgroundColor: "transparent",
          boxShadow: "none",
          padding: "8px",
        },
      }}
      className={styles.dialog}
    >
      <div className={styles.close_div} onClick={handleClose}>
        <img src="/quit.svg" alt="" onClick={handleClose} />
      </div>

      <div className={styles.content}>
        <img
          src={
            currentItem.cardType == "SIMPLE"
              ? "/standart-card.svg"
              : currentItem.cardType == "CLASSIC"
              ? "/classic-card.svg"
              : ""
          }
          alt=""
        />
        <img src={currentItem.file} alt="" />
      </div>
    </Dialog>
  );
};

export default ViewImage;
