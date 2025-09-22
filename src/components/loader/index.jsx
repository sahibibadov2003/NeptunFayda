import { Backdrop, CircularProgress } from "@mui/material";

export default function SimpleBackdrop({
  loading,
  color = "orange",
  background = "",
}) {
  return (
    <>
      {loading && (
        <Backdrop
          sx={{
            color: color,
            background,
            zIndex: (theme) => theme.zIndex.drawer + 10000,
          }}
          open={loading}
        >
          <CircularProgress color="inherit" />
        </Backdrop>
      )}
    </>
  );
}
 