import * as React from "react";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import styles from "./style.module.scss";
import { useTranslation } from "react-i18next";
import { IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(3),
    minWidth: "500px",
    width: "500px",
  },
  "& .MuiPaper-root": {
    borderRadius: "16px",
  },
  "@media (max-width: 660px)": {
    "& .MuiDialogContent-root": {
      minWidth: "80vw",
      width: "80vw",
    },
  },
}));

export default function CustomizedDialogs({
  open,
  handleClose,
  os,
  googleWalletGetLink,
  appleWalletGetLink,
  currentCard,
}) {
  const formatCardNumber = (number) => {
    return (number ?? "")?.match(/.{1,4}/g)?.join("-");
  };
  const { t } = useTranslation();
  return (
    <React.Fragment>
      {open && (
        <BootstrapDialog
          onClose={handleClose}
          aria-labelledby="customized-dialog-title"
          open={true}
          sx={{ borderRadius: "16px" }}
        >
          <DialogContent className={styles.content}>
            <header>
              <h1>{t("congratulations")}</h1>
              <IconButton
                aria-label="close"
                onClick={handleClose}
                sx={(theme) => ({
                  color: theme.palette.grey[500],
                })}
              >
                <CloseIcon />
              </IconButton>
            </header>
            <p>
              {t("add_to_wallet", {
                card: currentCard ? formatCardNumber(currentCard.cardNo) : "",
                cardType:
                  currentCard.cardType == "SIMPLE"
                    ? t("standart")
                    : t("classic"),
                wallet: os == "iOS" || os == "MacOS" ? " Apple " : " Google ",
              })}
            </p>
            {os == "iOS" || os == "MacOS" ? (
              <img
                src="/apple-wallet.svg"
                alt=""
                height={33}
                onClick={appleWalletGetLink}
              />
            ) : (
              <img
                src="/google-wallet.svg"
                height={33}
                alt=""
                onClick={googleWalletGetLink}
              />
            )}
          </DialogContent>
        </BootstrapDialog>
      )}
    </React.Fragment>
  );
}
