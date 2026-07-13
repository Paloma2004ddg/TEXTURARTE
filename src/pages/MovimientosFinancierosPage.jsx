// src/pages/MovimientosFinancierosPage.jsx
import { useEffect, useState } from "react";
import { Box, Paper, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

import { getMovimientosFinancieros } from "../services/movimientosFinancierosService";

export default function MovimientosFinancierosPage() {
  const [rows, setRows] = useState([]);

  const loadData = async () => {
    const res = await getMovimientosFinancieros();
    setRows(res.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const columns = [
    { field: "idMovimiento", headerName: "ID", width: 80 },
    { field: "fecha", headerName: "Fecha", width: 120 },
    { field: "tipo", headerName: "Tipo", width: 120 },
    { field: "categoria", headerName: "Categoría", width: 150 },
    { field: "descripcion", headerName: "Descripción", flex: 1 },
    { field: "monto", headerName: "Monto", width: 130 },
    { field: "obraNombre", headerName: "Obra", flex: 1 },
    { field: "fuente", headerName: "Fuente", width: 120 },
  ];

  return (
    <Box p={3}>
      <Paper
        elevation={2}
        sx={{
          p: 3,
          borderRadius: 3,
          backgroundColor: "background.paper",
          boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
        }}
      >
        {/* Header igual a todo el sistema */}
        <Box mb={3}>
          <Typography variant="h6">
            Movimientos financieros
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Ingresos y egresos registrados en el sistema
          </Typography>
        </Box>

        <DataGrid
          rows={rows}
          columns={columns}
          autoHeight
          getRowId={(row) => row.idMovimiento}
          pageSizeOptions={[5, 10]}
        />
      </Paper>
    </Box>
  );
}
