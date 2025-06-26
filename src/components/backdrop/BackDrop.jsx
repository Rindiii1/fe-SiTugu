import { CircularProgress } from "@mui/material";
import Backdrop from "@mui/material/Backdrop";

export const SimpleBackdrop = ({ isLoading }) => {
  return (
    <Backdrop
      sx={(theme) => ({ color: "#fff", zIndex: theme.zIndex.drawer + 1 })}
      open={isLoading}
    >
      <CircularProgress color="inherit" />
    </Backdrop>
  );
}