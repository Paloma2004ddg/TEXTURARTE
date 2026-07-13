// src/pages/ObrasPage.jsx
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
  MenuItem,
  Snackbar,
  Alert,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { Add, Edit, Delete } from "@mui/icons-material";
import api from "../services/api";

const emptyObra = {
  idObra: null,
  nombre: "",
  direccion: "",
  fechaInicio: "",
  fechaFinEstimada: "",
  estado: "en_proceso",
  constructoraId: "",
  fiscalId: "",
  contratistaId: "",
};

export default function ObrasPage() {
  const [rows, setRows] = useState([]);
  const [constructoras, setConstructoras] = useState([]);
  const [fiscales, setFiscales] = useState([]);
  const [contratistas, setContratistas] = useState([]);
  const [loading, setLoading] = useState(false);

  const [openDialog, setOpenDialog] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyObra);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showMessage = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  // =========================
  // FETCH OBRAS
  // =========================
  const fetchObras = async () => {
    try {
      setLoading(true);
      const res = await api.get("/api/obras");
      setRows(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      showMessage("Error al cargar obras", "error");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // FETCH MAESTROS
  // =========================
  const fetchMaestros = async () => {
    try {
      const [cRes, fRes, conRes] = await Promise.all([
        api.get("/api/constructoras"),
        api.get("/api/fiscales"),
        api.get("/api/contratistas"),
      ]);

      setConstructoras(cRes.data || []);
      setFiscales(fRes.data || []);
      setContratistas(conRes.data || []);
    } catch (err) {
      console.error(err);
      showMessage("Error al cargar datos de apoyo", "error");
    }
  };

  useEffect(() => {
    fetchObras();
    fetchMaestros();
  }, []);

  // =========================
  // NUEVA OBRA
  // =========================
  const handleOpenNew = () => {
    setEditing(null);
    setForm(emptyObra);
    setOpenDialog(true);
  };

  // =========================
  // EDITAR OBRA
  // =========================
  const handleOpenEdit = (obra) => {
    setEditing(obra);
    setForm({
      idObra: obra.idObra,
      nombre: obra.nombre || "",
      direccion: obra.direccion || "",
      fechaInicio: obra.fechaInicio || "",
      fechaFinEstimada: obra.fechaFinEstimada || "",
      estado: obra.estado || "",
      constructoraId: obra.constructoraId || "",
      fiscalId: obra.fiscalId || "",
      contratistaId: obra.contratistaId || "",
    });
    setOpenDialog(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // =========================
  // GUARDAR
  // =========================
  const handleSave = async () => {
    try {
      if (!form.nombre.trim()) {
        showMessage("El nombre es obligatorio", "warning");
        return;
      }

      const payload = {
        nombre: form.nombre,
        direccion: form.direccion,
        fechaInicio: form.fechaInicio || null,
        fechaFinEstimada: form.fechaFinEstimada || null,
        estado: form.estado,
        constructoraId: form.constructoraId || null,
        fiscalId: form.fiscalId || null,
        contratistaId: form.contratistaId || null,
      };

      if (editing) {
        await api.put(`/api/obras/${form.idObra}`, payload);
        showMessage("Obra actualizada");
      } else {
        await api.post("/api/obras", payload);
        showMessage("Obra creada");
      }

      setOpenDialog(false);
      fetchObras();
    } catch (err) {
      console.error(err);
      showMessage("Error al guardar", "error");
    }
  };

  // =========================
  // ELIMINAR
  // =========================
  const handleDelete = async (obra) => {
    if (!window.confirm(`¿Eliminar "${obra.nombre}"?`)) return;

    try {
      await api.delete(`/api/obras/${obra.idObra}`);
      showMessage("Obra eliminada");
      fetchObras();
    } catch (err) {
      console.error(err);
      showMessage("No se pudo eliminar", "error");
    }
  };

  // =========================
  // COLUMNAS
  // =========================
  const columns = [
    { field: "idObra", headerName: "ID", width: 80 },
    { field: "nombre", headerName: "Nombre", flex: 1 },
    { field: "direccion", headerName: "Dirección", flex: 1 },
    { field: "constructoraNombre", headerName: "Constructora", flex: 1 },
    { field: "fiscalNombre", headerName: "Fiscal", flex: 1 },
    { field: "contratistaNombre", headerName: "Contratista", flex: 1 },
    { field: "estado", headerName: "Estado", width: 130 },
    { field: "fechaInicio", headerName: "Inicio", width: 130 },
    { field: "fechaFinEstimada", headerName: "Fin estimada", width: 130 },
    {
      field: "acciones",
      headerName: "Acciones",
      width: 140,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <IconButton onClick={() => handleOpenEdit(params.row)}>
            <Edit fontSize="small" />
          </IconButton>
          <IconButton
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
      <Paper sx={{ p: 3, borderRadius: 3 }}>
        <Stack direction="row" justifyContent="space-between" mb={2}>
          <Typography variant="h6">Obras</Typography>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleOpenNew}
          >
            Nueva obra
          </Button>
        </Stack>

        <div style={{ height: 520 }}>
          <DataGrid
            rows={rows}
            columns={columns}
            getRowId={(row) => row.idObra}
            loading={loading}
            pageSizeOptions={[10]}
          />
        </div>
      </Paper>

      {/* DIALOG NUEVA / EDITAR */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        fullWidth
        maxWidth="md"
      >
        <DialogTitle>
          {editing ? "Editar obra" : "Nueva obra"}
        </DialogTitle>

        <DialogContent dividers>
          <Stack spacing={2}>
            <TextField
              label="Nombre"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Dirección"
              name="direccion"
              value={form.direccion}
              onChange={handleChange}
              fullWidth
            />

            <Stack direction="row" spacing={2}>
              <TextField
                label="Fecha inicio"
                name="fechaInicio"
                value={form.fechaInicio}
                onChange={handleChange}
                fullWidth
              />

              <TextField
                label="Fecha fin estimada"
                name="fechaFinEstimada"
                value={form.fechaFinEstimada}
                onChange={handleChange}
                fullWidth
              />
            </Stack>

            <TextField
              label="Estado"
              name="estado"
              value={form.estado}
              onChange={handleChange}
              fullWidth
            />

            <Stack direction="row" spacing={2}>
              <TextField
                select
                label="Constructora"
                name="constructoraId"
                value={form.constructoraId}
                onChange={handleChange}
                fullWidth
              >
                {constructoras.map((c) => (
                  <MenuItem key={c.id} value={c.id}>
                    {c.nombre}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select
                label="Fiscal"
                name="fiscalId"
                value={form.fiscalId}
                onChange={handleChange}
                fullWidth
              >
                {fiscales.map((f) => (
                  <MenuItem key={f.idFiscal} value={f.idFiscal}>
                    {f.nombre}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select
                label="Contratista"
                name="contratistaId"
                value={form.contratistaId}
                onChange={handleChange}
                fullWidth
              >
                {contratistas.map((c) => (
                  <MenuItem
                    key={c.idContratista}
                    value={c.idContratista}
                  >
                    {c.nombre}
                  </MenuItem>
                ))}
              </TextField>
            </Stack>
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancelar</Button>
          <Button variant="contained" onClick={handleSave}>
            Guardar
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
      >
        <Alert severity={snackbar.severity} variant="filled">
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
