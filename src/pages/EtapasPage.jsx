import { useState } from "react";
import {
  Box,
  Paper,
  Stack,
  Typography,
  Button,
  Snackbar,
  Alert,
  IconButton,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { Add, Edit, Delete } from "@mui/icons-material";
import EtapasForm from "../components/EtapasForm";
import { useEtapas } from "../hooks/useEtapas";

export default function EtapasPage() {
  const { rows, loading, addEtapa, editEtapa, removeEtapa } = useEtapas();

  const [openForm, setOpenForm] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    msg: "",
    type: "success",
  });

  const handleCreate = async (form) => {
    try {
      await addEtapa(form);
      setSnackbar({ open: true, msg: "Etapa creada", type: "success" });
    } catch {
      setSnackbar({ open: true, msg: "Error al crear", type: "error" });
    }
    setOpenForm(false);
  };

  const handleEdit = async (form) => {
    try {
      await editEtapa(editRow.id_etapa, form);
      setSnackbar({ open: true, msg: "Etapa actualizada", type: "success" });
    } catch {
      setSnackbar({ open: true, msg: "Error al actualizar", type: "error" });
    }
    setEditRow(null);
  };

  const handleDelete = async (row) => {
    if (!window.confirm(`¿Eliminar la etapa "${row.nombre_etapa}"?`)) return;

    try {
      await removeEtapa(row.id_etapa);
      setSnackbar({ open: true, msg: "Etapa eliminada", type: "success" });
    } catch {
      setSnackbar({ open: true, msg: "Error al eliminar", type: "error" });
    }
  };

  const columns = [
    { field: "id_etapa", headerName: "ID", width: 80 },
    {
      field: "nombre_etapa",
      headerName: "Nombre",
      flex: 1,
      minWidth: 180,
    },
    {
      field: "orden",
      headerName: "Orden",
      width: 120,
    },
    {
      field: "obra_nombre",
      headerName: "Obra",
      flex: 1,
      minWidth: 200,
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
            onClick={() => setEditRow(params.row)}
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
          backgroundColor: "background.paper",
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
            <Typography variant="h6">Etapas de pintura</Typography>
            <Typography variant="body2" color="text.secondary">
              Gestión de etapas asociadas a las obras
            </Typography>
          </Box>

          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setOpenForm(true)}
            sx={{ px: 3 }}
          >
            Nueva etapa
          </Button>
        </Stack>

        {/* Tabla */}
        <Box sx={{ height: 520 }}>
          <DataGrid
            rows={rows}
            columns={columns}
            loading={loading}
            getRowId={(row) => row.id_etapa}
            pageSizeOptions={[5, 10, 20]}
            initialState={{
              pagination: { paginationModel: { pageSize: 10 } },
            }}
          />
        </Box>
      </Paper>

      {/* FORMULARIO */}
      {(openForm || editRow) && (
        <EtapasForm
          open={openForm || !!editRow}
          onClose={() => {
            setOpenForm(false);
            setEditRow(null);
          }}
          onSubmit={editRow ? handleEdit : handleCreate}
          defaultValue={editRow}
        />
      )}

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.type} variant="filled">
          {snackbar.msg}
        </Alert>
      </Snackbar>
    </Box>
  );
}
