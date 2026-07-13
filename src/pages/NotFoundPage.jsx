import { Box, Typography } from "@mui/material";

export default function NotFoundPage() {
  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Página no encontrada
      </Typography>
      <Typography>
        La ruta que intentas acceder no existe.
      </Typography>
    </Box>
  );
}
