import { createTheme } from "@mui/material/styles";
import { common } from "@mui/material/colors";
import shadow from "./shadow";
import typography from "./typography";

const light = {
  palette: {
    mode: "light",
    background: {
      default: "#f2f4f1",
      paper: common.white,
    },
    primary: {
      contrastText: "#ffffff",
      main: "#17231c",
    },
    secondary: {
      contrastText: "#ffffff",
      main: "#3e7b4f",
    },
    error: {
      main: "#c2412d",
    },
    text: {
      primary: "#17231c",
      secondary: "#4f5d54",
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          textTransform: "none" as const,
          fontWeight: 600,
          borderRadius: 999,
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        html: { height: "100%" },
        body: {
          background: "#f2f4f1",
          minHeight: "100%",
        },
      },
    },
  },
  shadow,
  typography,
};

let theme = createTheme(light as any);
theme = createTheme(theme, {
  components: {
    MuiContainer: {
      styleOverrides: {
        maxWidthLg: {
          [theme.breakpoints.up("lg")]: {
            maxWidth: "1240px",
          },
        },
      },
    },
  },
});

export default theme;
