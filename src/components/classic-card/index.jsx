import * as React from "react";
import { createTheme, styled, ThemeProvider } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import styles from "./style.module.scss";
import { Button } from "@mui/material";
import { useTranslation } from "react-i18next";
const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(4),
    minWidth: "540px",
    width: "540px",
    borderRadius: "16px",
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
const themeSubmit = createTheme({
  palette: {
    ochre: {
      main: "#FF8300",
      light: "#FF8300",
      dark: "#FF8300",
      contrastText: "#FFF",
    },
  },
});
export default function ClassicCardPopup({
  open,
  handleClose,
  switchClassicCardForm,
}) {
  const { t } = useTranslation();
  return (
    <React.Fragment>
      {open && (
        <BootstrapDialog
          onClose={handleClose}
          aria-labelledby="customized-dialog-title"
          open={true}
        >
          <DialogContent className={styles.content}>
            <div className={styles.header}>
              <div>
                <img src="/approve.svg" width={32.5} alt="" />
              </div>
              <div>
                <h1>{t("congratulations")}</h1>
                <p>{t("classic_card_call_162")}</p>
              </div>
            </div>

            <ThemeProvider theme={themeSubmit}>
              <Button
                sx={{
                  textTransform: "none",
                  height: "56px",
                  borderRadius: "16px",
                  fontSize: "16px",
                  fontWeight: 600,
                  fontFamily: "'Inter', serif",
                }}
                color="ochre"
                variant="contained"
                onClick={switchClassicCardForm}
              >
                {t("get_classic_card")}
              </Button>
            </ThemeProvider>
          </DialogContent>
        </BootstrapDialog>
      )}
    </React.Fragment>
  );
}
