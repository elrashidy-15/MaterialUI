import logo from "./logo.svg";
import "./App.css";
import Material from "./Material";
import { createTheme, ThemeProvider, styled } from "@mui/material/styles";
import { orange, purple, green, blue, red } from "@mui/material/colors";
import Container from "@mui/material/Container";
import GridTest from "./GridTest";
import StackTest from "./StackTest";
import Trinning from "./Trinning";

const theme = createTheme({
  status: {
    danger: orange[500],
  },
  palette: {
    primary: {
      main: purple[500],
    },
    secondary: {
      main: green[500],
    },
    error: {
      main: red[900],
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <div className="App">
        {/* <Material /> */}
        {/* <GridTest /> */}
        {/* <StackTest /> */}
        <Trinning />
      </div>
    </ThemeProvider>
  );
}

export default App;
