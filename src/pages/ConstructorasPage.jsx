// src/pages/ConstructorasPage.jsx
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

export default function ConstructorasPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);

  const [nombre, setNombre] = useState("");
  const [ruc, setRuc] = useState("");
  const [direccion, setDireccion] = useState("");
  const [contacto, setContacto] = useState("");

  const [search, setSearch] = useState("");

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showMessage = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () =>
    setSnackbar((s) => ({ ...s, open: false }));

  const limpiarForm = () => {
    setEditId(null);
    setNombre("");
    setRuc("");
    setDireccion("");
    setContacto("");
  };

  const cargar = async () => {
    try {
      setLoading(true);
      const res = await api.get("/api/constructoras");
      setRows(res.data || []);
    } catch (e) {
      console.error(e);
      showMessage("Error al cargar constructoras", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const abrirNueva = () => {
    limpiarForm();
    setOpen(true);
  };

  const abrirEditar = (row) => {
    setEditId(row.id);
    setNombre(row.nombre || "");
    setRuc(row.ruc || "");
    setDireccion(row.direccion || "");
    setContacto(row.contacto || "");
    setOpen(true);
  };

  const guardar = async () => {
    if (!nombre.trim()) {
      showMessage("El nombre es obligatorio", "warning");
      return;
    }
    if (!ruc.trim()) {
      showMessage("El RUC es obligatorio", "warning");
      return;
    }

    const duplicado = rows.some((c) => {
      const mismoRegistro = editId && c.id === editId;
      if (mismoRegistro) return false;

      const nombreIgual =
        c.nombre?.trim().toLowerCase() === nombre.trim().toLowerCase();
      const rucIgual =
        c.ruc?.trim().toLowerCase() === ruc.trim().toLowerCase();

      return nombreIgual || rucIgual;
    });

    if (duplicado) {
      showMessage("Ya existe una constructora con ese nombre o RUC", "warning");
      return;
    }

    const data = {
      nombre: nombre.trim(),
      ruc: ruc.trim(),
      direccion: direccion.trim(),
      contacto: contacto.trim(),
    };

    try {
      if (editId === null) {
        await api.post("/api/constructoras", data);
        showMessage("Constructora creada correctamente");
      } else {
        await api.put(`/api/constructoras/${editId}`, data);
        showMessage("Constructora actualizada correctamente");
      }
      setOpen(false);
      limpiarForm();
      cargar();
    } catch (e) {
      console.error(e);
      showMessage("Error al guardar constructora", "error");
    }
  };

  const eliminar = async (row) => {
    if (!window.confirm(`¿Eliminar la constructora "${row.nombre}"?`)) return;

    try {
      await api.delete(`/api/constructoras/${row.id}`);
      showMessage("Constructora eliminada");
      cargar();
    } catch (e) {
      console.error(e);
      showMessage(
        "No se pudo eliminar (puede estar asociada a obras u otro módulo)",
        "error"
      );
    }
  };

  const filteredRows = rows.filter((c) => {
    if (!search.trim()) return true;
    const term = search.trim().toLowerCase();

    const idStr = String(c.id || "").toLowerCase();
    const nombreStr = (c.nombre || "").toLowerCase();
    const rucStr = (c.ruc || "").toLowerCase();

    return (
      idStr.includes(term) ||
      nombreStr.includes(term) ||
      rucStr.includes(term)
    );
  });

  const columns = [
    { field: "id", headerName: "ID", width: 80 },
    {
      field: "nombre",
      headerName: "Nombre",
      flex: 1,
      minWidth: 180,
    },
    {
      field: "ruc",
      headerName: "RUC",
      width: 150,
    },
    {
      field: "direccion",
      headerName: "Dirección",
      flex: 1,
      minWidth: 200,
    },
    {
      field: "contacto",
      headerName: "Contacto",
      width: 200,
    },
    {
      field: "acciones",
      headerName: "Acciones",
      width: 160,
      sortable: false,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <IconButton
            size="small"
            color="primary"
            onClick={() => abrirEditar(params.row)}
          >
            <Edit fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            color="error"
            onClick={() => eliminar(params.row)}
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
            <Typography variant="h6">CONSTRUCTORA</Typography>
            <Typography variant="body2" color="text.secondary">
              Gestiona las empresas constructoras (alta, edición, búsqueda y
              eliminación).
            </Typography>
          </Box>

          <Stack direction="row" spacing={2}>
            <TextField
              size="small"
              placeholder="Buscar por ID, nombre o RUC..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={abrirNueva}
              sx={{
                backgroundColor: "#1976d2",
                borderRadius: 2,
                textTransform: "none",
                px: 3,
              }}
            >
              Nueva constructora
            </Button>
          </Stack>
        </Stack>

        {/* Tabla */}
        <div style={{ height: 520, width: "100%" }}>
          <DataGrid
            rows={filteredRows}
            columns={columns}
            getRowId={(row) => row.id}
            loading={loading}
            pageSizeOptions={[5, 10, 20]}
            initialState={{
              pagination: { paginationModel: { pageSize: 10 } },
            }}
          />
        </div>
      </Paper>

      {/* Dialog Alta/Edición */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>
          {editId === null ? "Nueva constructora" : "Editar constructora"}
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              fullWidth
              required
            />
            <TextField
              label="RUC"
              value={ruc}
              onChange={(e) => setRuc(e.target.value)}
              fullWidth
              required
            />
            <TextField
              label="Dirección"
              value={direccion}
              onChange={(e) => setDireccion(e.target.value)}
              fullWidth
            />
            <TextField
              label="Contacto"
              value={contacto}
              onChange={(e) => setContacto(e.target.value)}
              fullWidth
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancelar</Button>
          <Button
            variant="contained"
            onClick={guardar}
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
        onClose={handleCloseSnackbar}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
