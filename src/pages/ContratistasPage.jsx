// src/pages/ContratistasPage.jsx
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
  Switch,
  FormControlLabel,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { Add, Edit, Delete } from "@mui/icons-material";
import api from "../services/api";

const emptyContratista = {
  idContratista: null,
  nombre: "",
  cedula: "",
  telefono: "",
  ruc: "",
  especialidad: "",
  activo: true,
};

export default function ContratistasPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const [openDialog, setOpenDialog] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyContratista);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showMessage = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  // -------------------- API CALLS -------------------- //

  const fetchContratistas = async () => {
    try {
      setLoading(true);
      const res = await api.get("/api/contratistas");
      setRows(res.data || []);
    } catch (error) {
      console.error(error);
      showMessage("Error al cargar contratistas", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContratistas();
  }, []);

  // -------------------- HANDLERS -------------------- //

  const handleOpenNew = () => {
    setEditing(null);
    setForm(emptyContratista);
    setOpenDialog(true);
  };

  const handleOpenEdit = (row) => {
    setEditing(row);
    setForm({
      idContratista: row.idContratista,
      nombre: row.nombre || "",
      cedula: row.cedula || "",
      telefono: row.telefono || "",
      ruc: row.ruc || "",
      especialidad: row.especialidad || "",
      activo: row.activo,
    });
    setOpenDialog(true);
  };

  const handleCloseDialog = () => setOpenDialog(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleToggleActivo = () => {
    setForm((prev) => ({ ...prev, activo: !prev.activo }));
  };

  const handleSave = async () => {
    try {
      if (!form.nombre.trim()) {
        showMessage("El nombre es obligatorio", "warning");
        return;
      }

      const payload = {
        nombre: form.nombre,
        cedula: form.cedula,
        telefono: form.telefono,
        ruc: form.ruc,
        especialidad: form.especialidad,
        activo: form.activo,
      };

      if (editing) {
        await api.put(`/api/contratistas/${form.idContratista}`, payload);
        showMessage("Contratista actualizado");
      } else {
        await api.post("/api/contratistas", payload);
        showMessage("Contratista creado");
      }

      setOpenDialog(false);
      fetchContratistas();
    } catch (err) {
      console.error(err);
      showMessage(err?.response?.data?.message || "Error al guardar", "error");
    }
  };

  const handleDelete = async (row) => {
    const ok = window.confirm(
      `¿Seguro que deseas eliminar a "${row.nombre}"?`
    );
    if (!ok) return;

    try {
      await api.delete(`/api/contratistas/${row.idContratista}`);
      showMessage("Contratista eliminado");
      fetchContratistas();
    } catch (err) {
      console.error(err);
      showMessage("No se pudo eliminar (puede estar en uso)", "error");
    }
  };

  // -------------------- COLUMNS -------------------- //

  const columns = [
    { field: "idContratista", headerName: "ID", width: 80 },
    { field: "nombre", headerName: "Nombre", flex: 1, minWidth: 180 },
    { field: "cedula", headerName: "Cédula", width: 140 },
    { field: "telefono", headerName: "Teléfono", width: 140 },
    { field: "ruc", headerName: "RUC", width: 150 },
    {
      field: "especialidad",
      headerName: "Especialidad",
      flex: 1,
      minWidth: 180,
    },
    {
      field: "activo",
      headerName: "Activo",
      width: 120,
      renderCell: (params) => (params.row.activo ? "Sí" : "No"),
    },
    {
      field: "acciones",
      headerName: "Acciones",
      width: 150,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <IconButton
            color="primary"
            size="small"
            onClick={() => handleOpenEdit(params.row)}
          >
            <Edit fontSize="small" />
          </IconButton>
          <IconButton
            color="error"
            size="small"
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
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          gap={2}
          mb={3}
        >
          <Box>
            <Typography variant="h6">Contratistas</Typography>
            <Typography variant="body2" color="text.secondary">
              Gestiona los contratistas asociados a las obras.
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
            Nuevo contratista
          </Button>
        </Stack>

        <div style={{ height: 520, width: "100%" }}>
          <DataGrid
            rows={rows}
            columns={columns}
            getRowId={(row) => row.idContratista}
            loading={loading}
            pageSizeOptions={[5, 10, 20]}
          />
        </div>
      </Paper>

      {/* diálogo */}
      <Dialog open={openDialog} onClose={handleCloseDialog} fullWidth maxWidth="md">
        <DialogTitle>{editing ? "Editar contratista" : "Nuevo contratista"}</DialogTitle>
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
              label="Cédula"
              name="cedula"
              value={form.cedula}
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
              label="RUC"
              name="ruc"
              value={form.ruc}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              label="Especialidad"
              name="especialidad"
              value={form.especialidad}
              onChange={handleChange}
              fullWidth
            />

            <FormControlLabel
              control={
                <Switch checked={form.activo} onChange={handleToggleActivo} />
              }
              label="Activo"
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

      {/* mensajes */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() =>
          setSnackbar((s) => ({
            ...s,
            open: false,
          }))
        }
      >
        <Alert severity={snackbar.severity} variant="filled">
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
