
// import { createTheme, ThemeProvider } from "@mui/material/styles";
// import { Button } from "@mui/material";
// import { useLocation } from "react-router-dom";
// import { useEffect, useState } from "react";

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
//   const location = useLocation();
//   const [isMobile, setIsMobile] = useState(window.innerWidth <= 441);

//   useEffect(() => {
//     const handleResize = () => setIsMobile(window.innerWidth <= 441);
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const isUserProfilePage = location.pathname === "/admn/userprofile";

//   // Add page
//   const isMarketsAddPage = location.pathname === "/admn/markets/add";

//   // Edit page (istənilən id ilə)
//   const isMarketsEditPage = /^\/admn\/markets\/\d+$/.test(location.pathname);

//   const isAdminDetailPage = location.pathname.startsWith("/admn/admins/");

//   // ✅ 441px və aşağı ekran üçün ortada göstərmək
//   const shouldCenter =
//     isMobile &&
//     (isUserProfilePage || isMarketsAddPage || isMarketsEditPage || isAdminDetailPage);

//   return (
//     <footer
//       style={{
//         width: "100%",
//         display: "flex",
//         justifyContent: shouldCenter ? "center" : "flex-end",
//       }}
//     >
//       <ThemeProvider theme={themeSubmit}>
//         <Button
//           type="submit"
//           color="ochre"
//           variant="contained"
//           sx={{
//             textTransform: "none",
//             minWidth: shouldCenter ? "354px" : "114px",
//             height: shouldCenter ? "44px" : "40px",
//             fontSize: shouldCenter ? "16px" : "14px",
//             fontWeight: "600",
//             fontFamily: "'Inter', serif",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             gap: "8px",
//             borderRadius: "8px",
//           }}
//         >
//           <span>Yadda saxla</span>
//         </Button>
//       </ThemeProvider>
//     </footer>
//   );
// };

// export default FormFooter;


import { createTheme, ThemeProvider } from "@mui/material/styles";
import { Button } from "@mui/material";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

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
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 441);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 441);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isUserProfilePage = location.pathname === "/admn/userprofile";
  const isMarketsAddPage = location.pathname === "/admn/markets/add";
  const isMarketsEditPage = /^\/admn\/markets\/\d+$/.test(location.pathname);
  const isAdminDetailPage = location.pathname.startsWith("/admn/admins/");

  // 🔸 Yeni səhifələr üçün yoxlama
  const isNotificationAddApple = location.pathname === "/admn/notifications/add/apple";
  const isNotificationAddGoogle = location.pathname === "/admn/notifications/add/google";
  const isStaticDataAdd = location.pathname === "/admn/static-data/add";
  const isBannerAdd = location.pathname.startsWith("/admn/banner/add");

  const shouldCenter =
    (isUserProfilePage && true) ||
    (isMobile &&
      (isMarketsAddPage ||
        isMarketsEditPage ||
        isAdminDetailPage ||
        isNotificationAddApple ||
        isNotificationAddGoogle ||
        isStaticDataAdd ||
        isBannerAdd));

  let buttonWidth = "114px";
  if (isUserProfilePage) {
    buttonWidth = isMobile ? "370px" : "240px";
  } else if (shouldCenter) {
    buttonWidth = "354px";
  }

  const justifyContent = isUserProfilePage
    ? "center"
    : shouldCenter
    ? "center"
    : "flex-end";

  const marginLeft = isUserProfilePage && isMobile ? "26px" : "0";

  return (
    <footer
      style={{
        width: "100%",
        display: "flex",
        justifyContent,
      }}
    >
      <ThemeProvider theme={themeSubmit}>
        <Button
          type="submit"
          color="ochre"
          variant="contained"
          sx={{
            textTransform: "none",
            minWidth: buttonWidth,
            height: isUserProfilePage ? "44px" : shouldCenter ? "44px" : "40px",
            fontSize: shouldCenter ? "16px" : "14px",
            fontWeight: "600",
            fontFamily: "'Inter', serif",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            borderRadius: "8px",
            marginLeft,
          }}
        >
          <span>Yadda saxla</span>
        </Button>
      </ThemeProvider>
    </footer>
  );
};

export default FormFooter;
