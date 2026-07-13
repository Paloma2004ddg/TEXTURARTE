import { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Snackbar,
  Alert,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import EditIcon from "@mui/icons-material/Edit";

import {
  getMovimientosHerramientas,
  createMovimientoHerramienta,
  updateMovimientoHerramienta,
} from "../services/movimientoHerramientaService";

import { getHerramientas } from "../services/herramientaService";
import { getObras } from "../services/obraService";

import MovimientoHerramientaForm from "../components/MovimientoHerramientaForm";

export default function MovimientosHerramientasPage() {
  const [rows, setRows] = useState([]);
  const [herramientas, setHerramientas] = useState([]);
  const [obras, setObras] = useState([]);
  const [open, setOpen] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    msg: "",
    type: "success",
  });

  const loadData = async () => {
    const [m, h, o] = await Promise.all([
      getMovimientosHerramientas(),
      getHerramientas(),
      getObras(),
    ]);
    setRows(m.data);
    setHerramientas(h.data);
    setObras(o.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSave = async (data) => {
    try {
      if (editRow) {
        await updateMovimientoHerramienta(
          editRow.idMovHerramienta,
          data
        );
        setSnackbar({
          open: true,
          msg: "Movimiento actualizado",
          type: "success",
        });
      } else {
        await createMovimientoHerramienta(data);
        setSnackbar({
          open: true,
          msg: "Movimiento creado",
          type: "success",
        });
      }
      setOpen(false);
      setEditRow(null);
      loadData();
    } catch {
      setSnackbar({
        open: true,
        msg: "Error al guardar",
        type: "error",
      });
    }
  };

  const columns = [
    { field: "idMovHerramienta", headerName: "ID", width: 90 },
    { field: "herramientaNombre", headerName: "Herramienta", flex: 1 },
    { field: "obraNombre", headerName: "Obra", flex: 1 },
    { field: "receptorId", headerName: "Receptor", width: 120 },
    { field: "fechaSalida", headerName: "Salida", width: 120 },
    { field: "fechaRetorno", headerName: "Retorno", width: 120 },
    {
      field: "acciones",
      headerName: "Acciones",
      width: 120,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <IconButton
          size="small"
          color="primary"   // ✅ MISMO COLOR QUE TODOS
          onClick={() => {
            setEditRow(params.row);
            setOpen(true);
          }}
        >
          <EditIcon fontSize="small" />
        </IconButton>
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
            <Typography variant="h6">
              Movimientos de herramientas
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Registro de préstamos y retornos de herramientas
            </Typography>
          </Box>

          <Button variant="contained" onClick={() => setOpen(true)}>
            Nuevo movimiento
          </Button>
        </Box>

        <DataGrid
          rows={rows}
          columns={columns}
          autoHeight
          getRowId={(row) => row.idMovHerramienta}
          pageSizeOptions={[5, 10, 25]}
        />
      </Paper>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editRow ? "Editar movimiento" : "Nuevo movimiento"}
        </DialogTitle>
        <DialogContent>
          <MovimientoHerramientaForm
            initialData={editRow}
            herramientas={herramientas}
            obras={obras}
            onSubmit={handleSave}
            onCancel={() => {
              setOpen(false);
              setEditRow(null);
            }}
          />
        </DialogContent>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() =>
          setSnackbar({ ...snackbar, open: false })
        }
      >
        <Alert severity={snackbar.type}>
          {snackbar.msg}
        </Alert>
      </Snackbar>
    </Box>
  );
}
