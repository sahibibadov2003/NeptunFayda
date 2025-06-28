// import { createTheme, ThemeProvider } from "@mui/material/styles";
// import { Button } from "@mui/material";
// import { useLocation } from "react-router-dom";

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
// const FormFooter = () => {
//   const location = useLocation()
//   return (
//     <footer
//       style={{ width: "100%", display: "flex", justifyContent: location.pathname == "/admn/userprofile" ? "center" : "flex-end" }}
//     >
//       <ThemeProvider theme={themeSubmit}>
//         <Button
//           type="submit"
//           color="ochre"
//           variant="contained"
//           sx={{
//             textTransform: "none",
//             minWidth: "114px",
//             fontFamily: "'Inter', serif",
//             height: "40px",
//             fontSize: "14px",
//             fontWeight: "600",
//             display: "flex",
//             alignItems: "center",
//             gap: "8px",
//             borderRadius: "8px",
//           }}
//         >
//           <span>
//             {
//               "Yadda saxla"
//             }
//           </span>
//         </Button>
//       </ThemeProvider>
//     </footer>
//   );
// };

// export default FormFooter;
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { Button } from "@mui/material";
import { useLocation } from "react-router-dom";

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

const FormFooter = () => {
  const location = useLocation();
  const isUserProfilePage = location.pathname === "/admn/userprofile";

  return (
    <footer
      style={{
        width: "100%",
        display: "flex",
        justifyContent: isUserProfilePage ? "center" : "flex-end",
      }}
    >
      <ThemeProvider theme={themeSubmit}>
        <Button
          type="submit"
          color="ochre"
          variant="contained"
          sx={{
            textTransform: "none",
            minWidth: isUserProfilePage ? "240px" : "114px", // YALNIZ userprofile səhifəsində ölçü dəyişir
            height: isUserProfilePage ? "44px" : "40px",
            fontSize: isUserProfilePage ? "16px" : "14px",
            fontWeight: "600",
            fontFamily: "'Inter', serif",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            borderRadius: "8px",
          }}
        >
          <span>Yadda saxla</span>
        </Button>
      </ThemeProvider>
    </footer>
  );
};

export default FormFooter;
