import React from "react";
import Paper from "@mui/material/Paper";
import { useRef } from "react";
import { useClickAway } from "react-use";

function CustomMenu({ children, width = "116px", open, setOpen }) {
  const menuRef = useRef();
  useClickAway(menuRef, () => {
    setOpen((prev) => {
      if (prev) {
        return false;
      }
      return prev;
    });
  });

  return (
    <Paper
      ref={menuRef}
      sx={{
        width,
        position: "absolute",
        display: open ? "block" : "none",
        zIndex: "100",
        borderRadius: "12px",
        top: "36px",
        boxShadow: "0px 20px 24px -4px #10182814",
      }}
    >
      {children}
    </Paper>
  );
}

export default React.memo(CustomMenu);
