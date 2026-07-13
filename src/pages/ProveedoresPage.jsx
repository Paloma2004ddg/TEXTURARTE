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
import DeleteIcon from "@mui/icons-material/Delete";

import {
  getProveedores,
  createProveedor,
  updateProveedor,
  deleteProveedor,
} from "../services/proveedorService";
import ProveedorForm from "../components/ProveedorForm";

export default function ProveedoresPage() {
  const [rows, setRows] = useState([]);
  const [open, setOpen] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    msg: "",
    type: "success",
  });

  const loadProveedores = async () => {
    try {
      const res = await getProveedores();
      setRows([...res.data]);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadProveedores();
  }, []);

  const handleSave = async (data) => {
    try {
      if (editRow) {
        await updateProveedor(editRow.id, data);
        setSnackbar({
          open: true,
          msg: "Proveedor actualizado",
          type: "success",
        });
      } else {
        await createProveedor(data);
        setSnackbar({
          open: true,
          msg: "Proveedor creado",
          type: "success",
        });
      }
      setOpen(false);
      setEditRow(null);
      loadProveedores();
    } catch (e) {
      setSnackbar({
        open: true,
        msg: e.response?.data?.message || "Error",
        type: "error",
      });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar proveedor?")) return;
    try {
      await deleteProveedor(id);
      setSnackbar({
        open: true,
        msg: "Proveedor eliminado",
        type: "success",
      });
      loadProveedores();
    } catch (e) {
      setSnackbar({
        open: true,
        msg: e.response?.data?.message || "No se puede eliminar",
        type: "error",
      });
    }
  };

  const columns = [
    { field: "id", headerName: "ID", width: 90 },
    { field: "nombre", headerName: "Nombre", flex: 1 },
    { field: "ruc", headerName: "RUC", flex: 1 },
    { field: "telefono", headerName: "Teléfono", flex: 1 },
    {
      field: "acciones",
      headerName: "Acciones",
      width: 120,
      renderCell: (params) => (
        <>
          {/* EDITAR — COLOR PRIMARY (AZUL DEL THEME) */}
          <IconButton
            size="small"
            color="primary"
            onClick={() => {
              setEditRow(params.row);
              setOpen(true);
            }}
          >
            <EditIcon fontSize="small" />
          </IconButton>

          {/* ELIMINAR — ROJO */}
          <IconButton
            size="small"
            color="error"
            onClick={() => handleDelete(params.row.id)}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </>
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
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={3}
        >
          <Box>
            <Typography variant="h6">Proveedores</Typography>
            <Typography variant="body2" color="text.secondary">
              Gestión de proveedores y datos de contacto
            </Typography>
          </Box>

          <Button variant="contained" onClick={() => setOpen(true)}>
            Nuevo proveedor
          </Button>
        </Box>

        <DataGrid
          rows={rows}
          columns={columns}
          autoHeight
          getRowId={(row) => row.id}
        />
      </Paper>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>
          {editRow ? "Editar proveedor" : "Nuevo proveedor"}
        </DialogTitle>
        <DialogContent>
          <ProveedorForm
            initialData={editRow}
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
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.type}>{snackbar.msg}</Alert>
      </Snackbar>
    </Box>
  );
}
