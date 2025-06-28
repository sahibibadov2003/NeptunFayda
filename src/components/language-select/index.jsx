import * as React from "react";
import { Select as BaseSelect } from "@mui/base/Select";
import { Option as BaseOption, optionClasses } from "@mui/base/Option";
import { styled } from "@mui/system";
import { CssTransition } from "@mui/base/Transitions";
import { PopupContext } from "@mui/base/Unstable_Popup";
import KeyboardArrowUp from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";
export default function LanguageSelector({ value, setValue }) {
  const languages = [
    { code: "az", label: "Azərbaycanca", flag: "aze.svg", name: "AZ" },
    { code: "ru", label: "Русский", flag: "rus.svg", name: "RU" },
    { code: "en", label: "English", flag: "eng.svg", name: "EN" },
  ];
  return (
    <Select
      onChange={(_, newValue) => setValue(newValue)}
      value={value}
      renderValue={() => {
        const currentLanguage =
          languages.find(
            (lang) => lang.code === (value ?? "").toLowerCase().slice(0, 2)
          ) || languages[0];
        return (
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <img
              src={`/${currentLanguage.flag}`}
              style={{ width: "20px" }}
              alt=""
            />
            {currentLanguage.name}
          </div>
        );
      }}
    >
      {languages.map((lang) => (
        <Option key={lang.code} value={lang.code}>
          <img src={`/${lang.flag}`} height={20} alt="" />
          <span>{lang.label}</span>
        </Option>
      ))}
    </Select>
  );
}

const Select = React.forwardRef(function CustomSelect(props, ref) {
  const slots = {
    root: StyledButton,
    listbox: AnimatedListbox,
    popup: Popup,
    ...props.slots,
  };

  return <BaseSelect {...props} ref={ref} slots={slots} />;
});

const grey = {
  50: "#F3F6F9",
  100: "#E5EAF2",
  200: "#DAE2ED",
  300: "#C7D0DD",
  400: "#B0B8C4",
  500: "#9DA8B7",
  600: "#6B7A90",
  700: "#434D5B",
  800: "#303740",
  900: "#1C2025",
};

const Button = React.forwardRef(function Button(props, ref) {
  const { ownerState, ...other } = props;
  const open = ownerState.open;

  return (
    <button type="button" {...other} ref={ref}>
      {other.children}
      {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
    </button>
  );
});

const StyledButton = styled(Button, { shouldForwardProp: () => true })(
  () => `
  font-family: 'IBM Plex Sans', sans-serif;
  font-size: 18px;
  box-sizing: border-box;
  min-width: 64px;
  cursor: pointer;
  border-radius: 8px;
  text-align: left;
  line-height: 1.5;
  border: none;
  color: #3A3A3A;
  background-color: transparent;
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 120ms;
  display:flex;
  & > svg {
    font-size: 20px;
    height: 100%;
  }
  `
);

const Listbox = styled("ul")(
  ({ theme }) => `
  font-family: 'IBM Plex Sans', sans-serif;
  font-size: 0.875rem;
  box-sizing: border-box;
  padding: 6px 0;
  margin: 12px 0;
  min-width: 194px;
  border-radius: 12px;
  overflow: auto;
  outline: 0;
  background: ${theme.palette.mode === "dark" ? grey[900] : "#fff"};
  border: 1px solid ${theme.palette.mode === "dark" ? grey[700] : grey[200]};
  color: ${theme.palette.mode === "dark" ? grey[300] : grey[900]};
  box-shadow: 0 2px 4px ${
    theme.palette.mode === "dark" ? "rgba(0,0,0, 0.5)" : "rgba(0,0,0, 0.05)"
  };
  
  .closed & {
    opacity: 0;
    transform: scale(0.95, 0.8);
    transition: opacity 200ms ease-in, transform 200ms ease-in;
  }
  
  .open & {
    opacity: 1;
    transform: scale(1, 1);
    transition: opacity 100ms ease-out, transform 100ms cubic-bezier(0.43, 0.29, 0.37, 1.48);
  }

  .placement-top & {
    transform-origin: bottom;
  }

  .placement-bottom & {
    transform-origin: top;
  }
  `
);

const AnimatedListbox = React.forwardRef(function AnimatedListbox(props, ref) {
  // eslint-disable-next-line no-unused-vars
  const { ownerState, ...other } = props;
  const popupContext = React.useContext(PopupContext);

  if (popupContext == null) {
    throw new Error(
      "The `AnimatedListbox` component cannot be rendered outside a `Popup` component"
    );
  }

  const verticalPlacement = popupContext.placement.split("-")[0];

  return (
    <CssTransition
      className={`placement-${verticalPlacement}`}
      enterClassName="open"
      exitClassName="closed"
    >
      <Listbox {...other} ref={ref} />
    </CssTransition>
  );
});

const Option = styled(BaseOption)(
  ({ theme }) => `
  list-style: none;
  padding: 0 16px;
  height: 52px;
  font-size: 15px;
  cursor: default;
  display: flex;
  align-items: center;
  gap:8px;
  &:last-of-type {
    border-bottom: none;
  }
  &:hover:not(.${optionClasses.disabled}) {
    background-color: ${theme.palette.mode === "dark" ? grey[800] : grey[100]};
    color: ${theme.palette.mode === "dark" ? grey[300] : grey[900]};
  }
  `
);

const Popup = styled("div")`
  z-index: 1;
`;
