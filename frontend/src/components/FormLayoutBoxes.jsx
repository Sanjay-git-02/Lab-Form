import { Box, styled } from "@mui/material";

export const OuterBox = styled(Box)({
  minHeight: "250px",
  width: "100%",
  border: "1px solid grey",
  borderRadius: "8px",
  marginBottom: "50px",
});

export const InnerBox = styled(Box)({
  backgroundColor: "#1E4A28",
  color: "white",
  padding: "10px",
  borderTopLeftRadius: "8px",
  borderTopRightRadius: "8px",
});
