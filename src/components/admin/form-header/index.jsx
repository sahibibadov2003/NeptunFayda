import { createTheme, ThemeProvider } from "@mui/material/styles";
import { Button } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import styles from "./style.module.scss";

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
const FormHeader = ({
  headingText,
  buttonText,
  buttonImage,
  width,
  buttonLink,
}) => {
  const loaction = useLocation()
  const navigate = useNavigate();
  return (
    <header className={styles.header}>
      <h3>{headingText}</h3>
      <p style={{
        display: loaction.pathname == '/admn/banner/add' ? 'flex' : 'none'

      }} className={styles.bannerAddP}>Banner ölçüsü: 1125x432</p>

      {buttonLink && (
        <ThemeProvider theme={themeSubmit}>
          <Button
            onClick={() => navigate(buttonLink)}
            color="ochre"
            variant="contained"
            sx={{
              textTransform: "none",
              // minWidth: width,
              fontFamily: "'Inter', serif",
              height: "40px",
              fontSize: "14px",
              fontWeight: "600",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              borderRadius: "8px",
              
            }}
          >
            <img src={buttonImage} alt="" />
            <span className={styles.customBtn}>{buttonText}</span>

          </Button>
        </ThemeProvider>
      )}
    </header>
  );
};

export default FormHeader;
