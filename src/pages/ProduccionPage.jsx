import { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

import { getProduccion, createProduccion } from "../services/produccionService";
import { getObras } from "../services/obraService";
import ProduccionForm from "../components/ProduccionForm";

export default function ProduccionPage() {
  const [rows, setRows] = useState([]);
  const [obras, setObras] = useState([]);
  const [open, setOpen] = useState(false);

  const loadData = async () => {
    const [pRes, oRes] = await Promise.all([
      getProduccion(),
      getObras(),
    ]);
    setRows(pRes.data);
    setObras(oRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const columns = [
    { field: "idProduccion", headerName: "ID", width: 80 },
    { field: "obraNombre", headerName: "Obra", flex: 1 },
    { field: "fecha", headerName: "Fecha", width: 120 },
    { field: "metrosCuadrados", headerName: "m²", width: 100 },
    { field: "tipoTrabajo", headerName: "Trabajo", flex: 1 },
    { field: "porcentajeAvance", headerName: "% Avance", width: 120 },
    {
      field: "certificado",
      headerName: "Cert.",
      width: 90,
      renderCell: (p) => (p.value ? "Sí" : "No"),
    },
    { field: "montoCertificado", headerName: "Monto", width: 120 },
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
        {/* Header visual igual a los otros */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={3}
        >
          <Box>
            <Typography variant="h6">Producción</Typography>
            <Typography variant="body2" color="text.secondary">
              Registro de producción y certificaciones por obra
            </Typography>
          </Box>

          <Button variant="contained" onClick={() => setOpen(true)}>
            Nueva producción
          </Button>
        </Box>

        <DataGrid
          rows={rows}
          columns={columns}
          autoHeight
          getRowId={(row) => row.idProduccion}
          pageSizeOptions={[5, 10]}
        />
      </Paper>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Nueva producción</DialogTitle>
        <DialogContent>
          <ProduccionForm
            obras={obras}
            onSubmit={async (data) => {
              await createProduccion(data);
              setOpen(false);
              loadData();
            }}
            onCancel={() => setOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </Box>
  );
}
