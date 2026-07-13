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
  getChoferes,
  createChofer,
  updateChofer,
} from "../services/choferService";

import ChoferForm from "../components/ChoferForm";

export default function ChoferesPage() {
  const [rows, setRows] = useState([]);
  const [open, setOpen] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    msg: "",
    type: "success",
  });

  const loadData = async () => {
    try {
      const res = await getChoferes();
      setRows(res.data);
    } catch {
      setSnackbar({
        open: true,
        msg: "Error cargando choferes",
        type: "error",
      });
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSave = async (data) => {
    try {
      if (editRow) {
        await updateChofer(editRow.idChofer, data);
        setSnackbar({
          open: true,
          msg: "Chofer actualizado",
          type: "success",
        });
      } else {
        await createChofer(data);
        setSnackbar({
          open: true,
          msg: "Chofer creado",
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
    { field: "idChofer", headerName: "ID", width: 90 },
    { field: "nombre", headerName: "Nombre", flex: 1 },
    { field: "telefono", headerName: "Teléfono", width: 160 },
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
            <Typography variant="h6">Choferes</Typography>
            <Typography variant="body2" color="text.secondary">
              Gestión de choferes y datos de contacto
            </Typography>
          </Box>

          <Button variant="contained" onClick={() => setOpen(true)}>
            Nuevo chofer
          </Button>
        </Box>

        <DataGrid
          rows={rows}
          columns={columns}
          autoHeight
          getRowId={(row) => row.idChofer}
        />
      </Paper>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editRow ? "Editar chofer" : "Nuevo chofer"}
        </DialogTitle>
        <DialogContent>
          <ChoferForm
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
