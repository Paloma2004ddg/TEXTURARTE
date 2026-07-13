// src/pages/FiscalesPage.jsx
import { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Stack,
  Typography,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Snackbar,
  Alert,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { Add, Edit, Delete } from "@mui/icons-material";
import api from "../services/api";

const emptyFiscal = {
  nombre: "",
  cargo: "",
  telefono: "",
  estado: "",
};

export default function FiscalesPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const [openDialog, setOpenDialog] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyFiscal);

  const [search, setSearch] = useState("");

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showMessage = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const fetchFiscales = async (text = "") => {
    try {
      setLoading(true);
      const res = await api.get(`/api/fiscales?q=${text}`);
      setRows(res.data || []);
    } catch (err) {
      console.error(err);
      showMessage("Error al cargar fiscales", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiscales();
  }, []);

  const handleOpenNew = () => {
    setEditing(null);
    setForm(emptyFiscal);
    setOpenDialog(true);
  };

  const handleOpenEdit = (row) => {
    setEditing(row);
    setForm({
      nombre: row.nombre,
      cargo: row.cargo,
      telefono: row.telefono,
      estado: row.estado,
    });
    setOpenDialog(true);
  };

  const handleCloseDialog = () => setOpenDialog(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      if (!form.nombre.trim()) {
        showMessage("El nombre es obligatorio", "warning");
        return;
      }

      if (editing) {
        await api.put(`/api/fiscales/${editing.idFiscal}`, form);
        showMessage("Fiscal actualizado");
      } else {
        await api.post(`/api/fiscales`, form);
        showMessage("Fiscal creado");
      }

      setOpenDialog(false);
      fetchFiscales(search);
    } catch (err) {
      console.error(err);
      const msg =
        err.response?.data?.message ||
        "Error al guardar el fiscal (tal vez duplicado)";
      showMessage(msg, "error");
    }
  };

  const handleDelete = async (row) => {
    const ok = window.confirm(
      `¿Seguro que deseas eliminar al fiscal "${row.nombre}"?`
    );
    if (!ok) return;

    try {
      await api.delete(`/api/fiscales/${row.idFiscal}`);
      showMessage("Fiscal eliminado");
      fetchFiscales(search);
    } catch (err) {
      console.error(err);
      showMessage("No se pudo eliminar", "error");
    }
  };

  const columns = [
    { field: "idFiscal", headerName: "ID", width: 80 },
    { field: "nombre", headerName: "Nombre", flex: 1, minWidth: 180 },
    { field: "cargo", headerName: "Cargo", flex: 1, minWidth: 150 },
    { field: "telefono", headerName: "Teléfono", width: 140 },
    { field: "estado", headerName: "Estado", width: 120 },
    {
      field: "acciones",
      headerName: "Acciones",
      width: 150,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <IconButton
            size="small"
            color="primary"
            onClick={() => handleOpenEdit(params.row)}
          >
            <Edit fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            color="error"
            onClick={() => handleDelete(params.row)}
          >
            <Delete fontSize="small" />
          </IconButton>
        </Stack>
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
          backgroundColor: "white",
          boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
        }}
      >
        {/* Header */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          gap={2}
          mb={3}
        >
          <Box>
            <Typography variant="h6">Fiscales</Typography>
            <Typography variant="body2" color="text.secondary">
              Registro de fiscales con información de contacto.
            </Typography>
          </Box>

          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleOpenNew}
            sx={{
              backgroundColor: "#1976d2",
              borderRadius: 2,
              textTransform: "none",
              px: 3,
            }}
          >
            Nuevo fiscal
          </Button>
        </Stack>

        {/* Barra de búsqueda */}
        <TextField
          label="Buscar fiscal"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            fetchFiscales(e.target.value);
          }}
          fullWidth
          sx={{ mb: 2 }}
        />

        <div style={{ height: 520, width: "100%" }}>
          <DataGrid
            rows={rows}
            columns={columns}
            getRowId={(row) => row.idFiscal}
            loading={loading}
            pageSizeOptions={[5, 10, 20]}
          />
        </div>
      </Paper>

      {/* Dialog */}
      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          {editing ? "Editar fiscal" : "Nuevo fiscal"}
        </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={2} mt={1}>
            <TextField
              label="Nombre"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              fullWidth
              required
            />

            <TextField
              label="Cargo"
              name="cargo"
              value={form.cargo}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Teléfono"
              name="telefono"
              value={form.telefono}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Estado"
              name="estado"
              value={form.estado}
              onChange={handleChange}
              fullWidth
            />
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancelar</Button>
          <Button
            variant="contained"
            onClick={handleSave}
            sx={{
              backgroundColor: "#1976d2",
              borderRadius: 2,
              textTransform: "none",
              px: 3,
            }}
          >
            Guardar
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
      >
        <Alert
          onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
          severity={snackbar.severity}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
