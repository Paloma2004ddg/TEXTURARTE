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

import {
  getPagosContratistas,
  createPagoContratista,
  updatePagoContratista,
} from "../services/pagoContratistaService";

import { getContratistas } from "../services/contratistaService";

import PagoContratistaForm from "../components/PagoContratistaForm";

export default function PagoContratistaPage() {
  const [rows, setRows] = useState([]);
  const [contratistas, setContratistas] = useState([]);

  const [open, setOpen] = useState(false);
  const [editRow, setEditRow] = useState(null);

  const loadData = async () => {
  const [pagosRes, contratistasRes] = await Promise.all([
    getPagosContratistas(),
    getContratistas(),
  ]);

  // 👇 calculamos totalAPagar acá
  const rowsConTotal = pagosRes.data.map((p) => ({
    ...p,
    totalAPagar:
      Number(p.totalProduccion ?? 0) -
      Number(p.totalDescuentos ?? 0),
  }));

  setRows(rowsConTotal);
  setContratistas(contratistasRes.data);
};

  useEffect(() => {
    loadData();
  }, []);

  const handleSave = async (data) => {
    if (editRow) {
      await updatePagoContratista(editRow.idPago, data);
    } else {
      await createPagoContratista(data);
    }

    setOpen(false);
    setEditRow(null);
    loadData();
  };

  const columns = [
    { field: "idPago", headerName: "ID", width: 80 },
    {
      field: "contratistaNombre",
      headerName: "Contratista",
      flex: 1,
    },
    { field: "periodo", headerName: "Período", width: 120 },
    {
      field: "totalProduccion",
      headerName: "Producción",
      width: 130,
    },
    {
      field: "totalDescuentos",
      headerName: "Descuentos",
      width: 130,
    },
    {
      field: "totalAPagar",
      headerName: "Total a pagar",
      width: 130,
    },
    {
      field: "acciones",
      headerName: "Acciones",
      width: 120,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Button
          size="small"
          variant="outlined"
          color="primary"   // ✅ MISMO COLOR QUE TODO EL SISTEMA
          onClick={() => {
            setEditRow(params.row);
            setOpen(true);
          }}
        >
          Editar
        </Button>
      ),
    },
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
            <Typography variant="h6">Pagos a contratistas</Typography>
            <Typography variant="body2" color="text.secondary">
              Liquidación de pagos por producción y descuentos
            </Typography>
          </Box>

          <Button variant="contained" onClick={() => setOpen(true)}>
            Nuevo pago
          </Button>
        </Box>

        <DataGrid
          rows={rows}
          columns={columns}
          autoHeight
          getRowId={(row) => row.idPago}
          pageSizeOptions={[5, 10]}
        />
      </Paper>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editRow ? "Editar pago" : "Nuevo pago"}
        </DialogTitle>
        <DialogContent>
          <PagoContratistaForm
            initialData={editRow}
            contratistas={contratistas}
            onSubmit={handleSave}
            onCancel={() => {
              setOpen(false);
              setEditRow(null);
            }}
          />
        </DialogContent>
      </Dialog>
    </Box>
  );
}
