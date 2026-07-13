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
  getHerramientasPersonales,
  createHerramientaPersonal,
  updateHerramientaPersonal,
} from "../services/herramientaPersonalService";

import { getContratistas } from "../services/contratistaService";
import HerramientaPersonalForm from "../components/HerramientaPersonalForm";

export default function HerramientasPersonalesPage() {
  const [rows, setRows] = useState([]);
  const [contratistas, setContratistas] = useState([]);
  const [open, setOpen] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    msg: "",
    type: "success",
  });

  // ✅ CARGA DE DATOS (INTACTA)
  const loadData = async () => {
    try {
      const hp = await getHerramientasPersonales();
      setRows(hp.data);
    } catch (e) {
      console.error("Error cargando herramientas personales", e);
    }

    try {
      const c = await getContratistas();
      setContratistas(c.data);
    } catch (e) {
      console.error("Error cargando contratistas", e);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSave = async (data) => {
    try {
      if (editRow) {
        await updateHerramientaPersonal(
          editRow.idHerramientaPersonal,
          data
        );
        setSnackbar({
          open: true,
          msg: "Herramienta personal actualizada",
          type: "success",
        });
      } else {
        await createHerramientaPersonal(data);
        setSnackbar({
          open: true,
          msg: "Herramienta personal creada",
          type: "success",
        });
      }

      setOpen(false);
      setEditRow(null);
      loadData();
    } catch (e) {
      setSnackbar({
        open: true,
        msg: "Error al guardar",
        type: "error",
      });
    }
  };

  const columns = [
    { field: "idHerramientaPersonal", headerName: "ID", width: 90 },
    { field: "contratistaNombre", headerName: "Contratista", flex: 1 },
    { field: "descripcion", headerName: "Descripción", flex: 2 },
    { field: "fecha", headerName: "Fecha", width: 120 },
    {
      field: "monto",
      headerName: "Monto",
      width: 120,
      valueFormatter: (params) =>
        params.value?.toLocaleString("es-PY"),
    },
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
              Herramientas personales
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Registro de herramientas adquiridas para contratistas
            </Typography>
          </Box>

          <Button variant="contained" onClick={() => setOpen(true)}>
            Nueva
          </Button>
        </Box>

        <DataGrid
          rows={rows}
          columns={columns}
          autoHeight
          pageSizeOptions={[10, 25, 50]}
          getRowId={(row) => row.idHerramientaPersonal}
        />
      </Paper>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editRow
            ? "Editar herramienta personal"
            : "Nueva herramienta personal"}
        </DialogTitle>
        <DialogContent>
          <HerramientaPersonalForm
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
