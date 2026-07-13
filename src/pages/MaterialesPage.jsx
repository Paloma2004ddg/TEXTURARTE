import { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Stack,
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
import { Add, Edit, Delete } from "@mui/icons-material";

import {
  getMateriales,
  createMaterial,
  updateMaterial,
  deleteMaterial,
} from "../services/materialService";
import MaterialForm from "../components/MaterialForm";

export default function MaterialesPage() {
  const [rows, setRows] = useState([]);
  const [open, setOpen] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    msg: "",
    type: "success",
  });

  const loadMateriales = async () => {
    try {
      const res = await getMateriales();
      setRows(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadMateriales();
  }, []);

  const handleSave = async (data) => {
    try {
      if (editRow) {
        await updateMaterial(editRow.idMaterial, data);
        setSnackbar({
          open: true,
          msg: "Material actualizado",
          type: "success",
        });
      } else {
        await createMaterial(data);
        setSnackbar({
          open: true,
          msg: "Material creado",
          type: "success",
        });
      }
      setOpen(false);
      setEditRow(null);
      loadMateriales();
    } catch (e) {
      setSnackbar({
        open: true,
        msg: e.response?.data?.message || "Error",
        type: "error",
      });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar material?")) return;
    try {
      await deleteMaterial(id);
      setSnackbar({
        open: true,
        msg: "Material eliminado",
        type: "success",
      });
      loadMateriales();
    } catch (e) {
      setSnackbar({
        open: true,
        msg: e.response?.data?.message || "No se puede eliminar",
        type: "error",
      });
    }
  };

  const columns = [
    { field: "idMaterial", headerName: "ID", width: 80 },
    {
      field: "nombre",
      headerName: "Nombre",
      flex: 1,
      minWidth: 180,
    },
    {
      field: "unidadMedida",
      headerName: "Unidad de medida",
      flex: 1,
      minWidth: 180,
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
            onClick={() => {
              setEditRow(params.row);
              setOpen(true);
            }}
          >
            <Edit fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            color="error"
            onClick={() => handleDelete(params.row.idMaterial)}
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
            <Typography variant="h6">Materiales</Typography>
            <Typography variant="body2" color="text.secondary">
              Gestión de materiales y unidades de medida
            </Typography>
          </Box>

          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setOpen(true)}
          >
            Nuevo material
          </Button>
        </Stack>

        {/* Tabla */}
        <Box sx={{ height: 520 }}>
          <DataGrid
            rows={rows}
            columns={columns}
            getRowId={(row) => row.idMaterial}
            pageSizeOptions={[5, 10, 20]}
            initialState={{
              pagination: { paginationModel: { pageSize: 10 } },
            }}
          />
        </Box>
      </Paper>

      {/* Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: 600 }}>
          {editRow ? "Editar material" : "Nuevo material"}
        </DialogTitle>
        <DialogContent>
          <MaterialForm
            initialData={editRow}
            onSubmit={handleSave}
            onCancel={() => {
              setOpen(false);
              setEditRow(null);
            }}
          />
        </DialogContent>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.type} variant="filled">
          {snackbar.msg}
        </Alert>
      </Snackbar>
    </Box>
  );
}
