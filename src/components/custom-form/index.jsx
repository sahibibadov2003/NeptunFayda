import { Button } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import styles from "./style.module.scss";
import { useTranslation } from "react-i18next";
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
const digitalize = createTheme({
  palette: {
    ochre: {
      main: "#800000",
      light: "#800000",
      dark: "#800000",
      contrastText: "#FFF",
    },
  },
});
const CustomForm = ({
  children,
  onSubmit,
  disabled,
  updateCard,
  canBeChangedToOnlineCard,
  sendOtpForDigitalCardActivation,
  currentCard,
}) => {
  const { t } = useTranslation();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      disabled={disabled}
      className={styles.form}
    >
      <h1>{updateCard ? t("my_info") : t("registration")}</h1>
      <p>{t("welcome")}</p>
      {updateCard && (
        <div
          className={`${styles.bonus_div} ${currentCard.cardType?.toUpperCase() === "CLASSIC"
            ? styles.classic
            : styles.standart
            }`}
        >
          <div>
            <span>Bonus</span>
            <span>
              {currentCard.point} <span>₼</span>
            </span>
          </div>
          <img
            src={
              currentCard.cardType?.toUpperCase() === "CLASSIC"
                ? "/percent_classic.svg"
                : "/percent_standart.svg"
            }
            alt=""
          />
        </div>


      )}
      {children}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          width: "100%",
        }}
      >
        <ThemeProvider theme={themeSubmit}>
          <Button
            type="submit"
            color="ochre"
            variant="contained"
            sx={{
              textTransform: "none",
              minWidth: "100%",
              fontFamily: "'Inter', serif",
              height: "44px",
              fontSize: "16px",
              fontWeight: "600",
            }}
            disabled={disabled}
          >
            {updateCard ? t("change_info") : t("create_new_card")}
          </Button>
        </ThemeProvider>
        {canBeChangedToOnlineCard && (
          <ThemeProvider theme={digitalize}>
            <Button
              color="ochre"
              variant="contained"
              onClick={sendOtpForDigitalCardActivation}
              sx={{
                textTransform: "none",
                minWidth: "100%",
                fontFamily: "'Inter', serif",
                height: "44px",
                fontSize: "16px",
                fontWeight: "600",
              }}
              disabled={disabled}
            >
              {t("activate_digital_card")}
            </Button>
          </ThemeProvider>
        )}
      </div>
    </form>
  );
};

export default CustomForm;
