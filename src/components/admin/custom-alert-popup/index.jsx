// import Dialog from "@mui/material/Dialog";
// import styles from "./style.module.scss";
// import { Button, createTheme, ThemeProvider } from "@mui/material";
// const themeDontDelete = createTheme({
//   palette: {
//     ochre: {
//       main: "#FF8300",
//       light: "#FF8300",
//       dark: "#FF8300",
//       contrastText: "#FFF",
//     },
//   },
// });
// const themeDelete = createTheme({
//   palette: {
//     ochre: {
//       main: "#FF8300",
//       light: "#FF8300",
//       dark: "#FF8300",
//       contrastText: "#FFF",
//     },
//   },
// });
// const CustomAlertPopup = ({
//   item,
//   headingText = "Silməkdə əminsiniz?",
//   buttonText = "Sil",
//   handleClose,
//   handleSubmit,
// }) => {
//   return (
//     <Dialog
//       onClose={handleClose}
//       open={!!item}
//       sx={{ "& .MuiPaper-root": { borderRadius: "12px" } }}
//     >
//       <div className={styles.main}>
//         <div className={styles.quit} onClick={handleClose}>
//           {/* <img  src="/quit.svg" alt=""/> */}
//           <img
//             src="/quit.svg"
//             alt="Çıxış"
//             style={{
//               backgroundColor: "#06060614",
//               padding: "12px",
//               borderRadius: "60px",
//               width: "40px",
//               height: "40px",
//               color:"#3A3A3A"
//             }}
//           />

//         </div>
//         <h1>{headingText}</h1>
//         <div className={styles.buttons}>
//           <ThemeProvider theme={themeDontDelete}>
//             <Button
//               onClick={handleClose}
//               color="ochre"
//               variant="outlined"
//               sx={{
//                 textTransform: "none",
//                 minWidth: "187px",
//                 fontFamily: "'Inter', serif",
//                 height: "56px",
//                 fontSize: "16px",
//                 fontWeight: "700",
//                 display: "flex",
//                 alignItems: "center",
//                 borderRadius: "12px",

//               }}
//             >
//               <span>Ləğv et</span>
//             </Button>
//           </ThemeProvider>
//           <ThemeProvider theme={themeDelete}>
//             <Button
//               color="ochre"
//               variant="contained"
//               sx={{
//                 textTransform: "none",
//                 minWidth: "187px",
//                 fontFamily: "'Inter', serif",
//                 height: "56px",
//                 fontSize: "16px",
//                 fontWeight: "700",
//                 display: "flex",
//                 alignItems: "center",
//                 borderRadius: "12px",
//               }}
//               onClick={handleSubmit}
//             >
//               <span>{buttonText}</span>
//             </Button>
//           </ThemeProvider>
//         </div>
//       </div>
//     </Dialog>
//   );
// };

// export default CustomAlertPopup;




import Dialog from "@mui/material/Dialog";
import styles from "./style.module.scss";
import { Button, createTheme, ThemeProvider } from "@mui/material";

const themeDontDelete = createTheme({
  palette: {
    ochre: {
      main: "#FF8300",
      light: "#FF8300",
      dark: "#FF8300",
      contrastText: "#FFF",
    },
  },
});
const themeDelete = createTheme({
  palette: {
    ochre: {
      main: "#FF8300",
      light: "#FF8300",
      dark: "#FF8300",
      contrastText: "#FFF",
    },
  },
});

const CustomAlertPopup = ({
  item,
  headingText = "Silməkdə əminsiniz?",
  buttonText = "Sil",
  handleClose,
  handleSubmit,
}) => {
  return (
    <Dialog
      onClose={handleClose}
      open={!!item}
      sx={{
        "& .MuiPaper-root": {
          borderRadius: "12px",
          maxWidth: "unset",   // ✅ MUI default limitini silirik
          margin: 0,           // ✅ kiçik ekranda tam ortada olsun
        },
      }}
    >
      <div className={styles.main}>
        <div className={styles.quit} onClick={handleClose}>
          <img
            src="/quit.svg"
            alt="Çıxış"
            style={{
              backgroundColor: "#06060614",
              padding: "12px",
              borderRadius: "60px",
              width: "40px",
              height: "40px",
              color: "#3A3A3A",
            }}
          />
        </div>
        <h1>{headingText}</h1>
        <div className={styles.buttons}>
          <ThemeProvider theme={themeDontDelete}>
            <Button
              onClick={handleClose}
              color="ochre"
              variant="outlined"
              sx={{
                textTransform: "none",
                minWidth: "187px",
                fontFamily: "'Inter', serif",
                height: "56px",
                fontSize: "16px",
                fontWeight: "700",
                display: "flex",
                alignItems: "center",
                borderRadius: "12px",
              }}
            >
              <span>Ləğv et</span>
            </Button>
          </ThemeProvider>
          <ThemeProvider theme={themeDelete}>
            <Button
              color="ochre"
              variant="contained"
              sx={{
                textTransform: "none",
                minWidth: "187px",
                fontFamily: "'Inter', serif",
                height: "56px",
                fontSize: "16px",
                fontWeight: "700",
                display: "flex",
                alignItems: "center",
                borderRadius: "12px",
              }}
              onClick={handleSubmit}
            >
              <span>{buttonText}</span>
            </Button>
          </ThemeProvider>
        </div>
      </div>
    </Dialog>
  );
};

export default CustomAlertPopup;
