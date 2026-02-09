import { Container, Stack, Typography } from "@mui/material";
import ProductsTable from "./containers/ProductsTable";

const App = () => {
  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Stack spacing={3}>
        <Typography variant="h1" align="center" sx={{ fontSize: 28, fontWeight: "bold" }}>
          Editable Table
        </Typography>
        <Typography variant="body2" color="text.secondary" align="center">
          Click a cell to edit. Enter applies changes, Esc cancels. Visual states: normal cell, highlight while editing, highlight for modified, red highlight on error.
        </Typography>
        <ProductsTable />
      </Stack>
    </Container>
  );
};

export default App;
