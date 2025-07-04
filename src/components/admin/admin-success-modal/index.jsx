// import * as React from "react";
// import { createTheme, styled, ThemeProvider } from "@mui/material/styles";
// import Dialog from "@mui/material/Dialog";
// import DialogContent from "@mui/material/DialogContent";
// import styles from "./style.module.scss";
// import { Button } from "@mui/material";
// import { useTranslation } from "react-i18next";
// const BootstrapDialog = styled(Dialog)(({ theme }) => ({
//   "& .MuiDialogContent-root": {
//     padding: theme.spacing(4),
//     minWidth: "540px",
//     width: "540px",
//   },
//   "& .MuiPaper-root": {
//     borderRadius: "16px",
//   },
//   "@media (max-width: 660px)": {
//     "& .MuiDialogContent-root": {
//       minWidth: "80vw",
//       width: "80vw",
//     },
//   },
// }));
// const themeSubmit = createTheme({
//   palette: {
//     ochre: {
//       main: "#FF8300",
//       light: "#FF8300",
//       dark: "#FF8300",
//       contrastText: "#FFF",
//     },
//   },
// });
// export default function AdminSuccessModal({ open, handleClose, handleOkay }) {
//   const { t } = useTranslation();
//   return (
//     <React.Fragment>
//       {open && (
//         <BootstrapDialog
//           onClose={handleClose}
//           aria-labelledby="customized-dialog-title"
//           open={true}
//         >
//           <DialogContent className={styles.content}>
//             <div className={styles.header}>
//               <div>
//                 <img src="/admin-success.svg" width={33} alt="" />
//               </div>
//               <div>
//                 <h1>Təbriklər!</h1>
//                 <p>Məlumatlar uğurla yeniləndi.</p>
//               </div>
//             </div>

//             <ThemeProvider theme={themeSubmit}>
//               <Button
//                 sx={{
//                   textTransform: "none",
//                   height: "56px",
//                   borderRadius: "16px",
//                   fontSize: "16px",
//                   fontWeight: 600,
//                   fontFamily: "'Inter', serif",
//                 }}
//                 color="ochre"
//                 variant="contained"
//                 onClick={handleOkay}
//               >
//                 Tamam
//               </Button>
//             </ThemeProvider>
//           </DialogContent>
//         </BootstrapDialog>
//       )}
//     </React.Fragment>
//   );
// }
  


import * as React from "react";
import { createTheme, styled, ThemeProvider } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import styles from "./style.module.scss";
import { Button } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(4),
    minWidth: "540px",
    width: "540px",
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

export default function AdminSuccessModal({ open, handleClose, handleOkay }) {
  const { t, i18n } = useTranslation();
  const location = useLocation();

  React.useEffect(() => {
    if (location.pathname === "/admin/userprofile") {
      i18n.changeLanguage("az");
    }
  }, [location.pathname, i18n]);

  const handleDialogClose = (event, reason) => {
    if (reason === "backdropClick" || reason === "escapeKeyDown") {
      return;
    }
    handleClose();
  };

  return (
    <React.Fragment>
      {open && (
        <BootstrapDialog
          onClose={handleDialogClose}
          aria-labelledby="customized-dialog-title"
          open={true}
        >
          <DialogContent className={styles.content}>
            <div className={styles.header}>
              <div>
                <img src="/admin-success.svg" width={33} alt="" />
              </div>
              <div>
                <h1>{t("Təbriklər!")}</h1>
                <p>{t("Məlumatlar uğurla yeniləndi.")}</p>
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
                onClick={handleOkay}
              >
                {t("Tamam")}
              </Button>
            </ThemeProvider>
          </DialogContent>
        </BootstrapDialog>
      )}
    </React.Fragment>
  );
}
