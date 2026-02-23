import { Button, ButtonBase, createTheme, CssBaseline, Grid, Paper, Stack, styled, ThemeProvider } from "@mui/material";
import AppBarr from "component/AppBarr";
import React, {useState } from "react";
import getDesignTokens from "styles/Theme";
const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#4D7BAF',
  }),
}));

function App() {
   const [mode, setMyMode] = useState(
    localStorage.getItem("currentMode") === null
      ? "dark"
      : localStorage.getItem("currentMode") === "light"
        ? "light"
        : "dark",
  );
    const theme = React.useMemo(() => 
    createTheme(getDesignTokens(mode)), [mode])
  return (
     <ThemeProvider  theme={theme}>
      <CssBaseline />
      <AppBarr/>
    <div className="App">
      <Button variant="text" color="primary"
      onClick={() => {
          localStorage.setItem("currentMode",
                theme.palette.mode === "light"? "dark" : "light"
              )
              setMyMode(theme.palette.mode === "light" ? "dark" : "light");
      }
      }>Change Theme</Button>







<Grid container spacing={2}>
  <Grid size={{ xs: 6, md: 12 }}>
    <Item>size=8</Item>
  </Grid>
  <Grid  size={{ xs: 6, md: 12 }}>
    <Item sx={{bgcolor: {md:"teal"}}}>size=4</Item>
  </Grid>
  <Grid size={{ xs: 6, md: 12 }}>
    <Item>size=4</Item>
  </Grid>
  <Grid  size={{ xs: 6, md: 12 }}>
    <Item>size=8</Item>
  </Grid>
</Grid>


    </div>
  </ThemeProvider>
  );
}

export default App;
