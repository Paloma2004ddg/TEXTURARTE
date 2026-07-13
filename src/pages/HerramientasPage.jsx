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
  getHerramientas,
  createHerramienta,
  updateHerramienta,
} from "../services/herramientaService";
import HerramientaForm from "../components/HerramientaForm";

export default function HerramientasPage() {
  const [rows, setRows] = useState([]);
  const [open, setOpen] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    msg: "",
    type: "success",
  });

  const loadHerramientas = async () => {
    const res = await getHerramientas();
    setRows(res.data);
  };

  useEffect(() => {
    loadHerramientas();
  }, []);

  const handleSave = async (data) => {
    try {
      if (editRow) {
        await updateHerramienta(editRow.idHerramienta, data);
        setSnackbar({
          open: true,
          msg: "Herramienta actualizada",
          type: "success",
        });
      } else {
        await createHerramienta(data);
        setSnackbar({
          open: true,
          msg: "Herramienta creada",
          type: "success",
        });
      }
      setOpen(false);
      setEditRow(null);
      loadHerramientas();
    } catch (e) {
      setSnackbar({
        open: true,
        msg: "Error al guardar",
        type: "error",
      });
    }
  };

  const columns = [
    { field: "idHerramienta", headerName: "ID", width: 90 },
    { field: "nombre", headerName: "Nombre", flex: 1 },

    // ✅ TIPO FORMATEADO
    {
      field: "tipo",
      headerName: "Tipo",
      width: 140,
      valueFormatter: (params) => {
        switch (params.value) {
          case "EMPRESA":
            return "Empresa";
          case "PERSONAL":
            return "Personal";
          default:
            return params.value;
        }
      },
    },

    // ✅ ESTADO FORMATEADO
    {
      field: "estado",
      headerName: "Estado",
      width: 160,
      valueFormatter: (params) => {
        switch (params.value) {
          case "DISPONIBLE":
            return "Disponible";
          case "PRESTADA":
            return "Prestada";
          case "EN_REPARACION":
            return "En reparación";
          default:
            return params.value;
        }
      },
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
          color="primary"   // ✅ MISMO COLOR QUE LOS OTROS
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
            <Typography variant="h6">Herramientas</Typography>
            <Typography variant="body2" color="text.secondary">
              Gestión de herramientas de empresa y personales
            </Typography>
          </Box>

          <Button variant="contained" onClick={() => setOpen(true)}>
            Nueva herramienta
          </Button>
        </Box>

        <DataGrid
          rows={rows}
          columns={columns}
          autoHeight
          getRowId={(row) => row.idHerramienta}
        />
      </Paper>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>
          {editRow ? "Editar herramienta" : "Nueva herramienta"}
        </DialogTitle>
        <DialogContent>
          <HerramientaForm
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
