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
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { Add, Delete } from "@mui/icons-material";

import {
  getUsoMateriales,
  createUsoMaterial,
  deleteUsoMaterial,
} from "../services/usoMaterialService";
import { getMateriales } from "../services/materialService";
import { getObras } from "../services/obraService";
import UsoMaterialForm from "../components/UsoMaterialForm";

export default function UsoMaterialesPage() {
  const [rows, setRows] = useState([]);
  const [materiales, setMateriales] = useState([]);
  const [obras, setObras] = useState([]);
  const [open, setOpen] = useState(false);

  const loadData = async () => {
    const [u, m, o] = await Promise.all([
      getUsoMateriales(),
      getMateriales(),
      getObras(),
    ]);
    setRows(u.data);
    setMateriales(m.data);
    setObras(o.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSave = async (data) => {
    await createUsoMaterial(data);
    setOpen(false);
    loadData();
  };

  const columns = [
    { field: "idUsoMaterial", headerName: "ID", width: 80 },
    {
      field: "obraNombre",
      headerName: "Obra",
      flex: 1,
      minWidth: 180,
    },
    {
      field: "materialNombre",
      headerName: "Material",
      flex: 1,
      minWidth: 180,
    },
    {
      field: "cantidadUsada",
      headerName: "Cantidad",
      width: 120,
    },
    {
      field: "fecha",
      headerName: "Fecha",
      width: 130,
    },
    {
      field: "acciones",
      headerName: "Acciones",
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <IconButton
          size="small"
          color="error"
          onClick={() =>
            deleteUsoMaterial(params.row.idUsoMaterial).then(loadData)
          }
        >
          <Delete fontSize="small" />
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
        {/* Header */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          gap={2}
          mb={3}
        >
          <Box>
            <Typography variant="h6">Uso de materiales</Typography>
            <Typography variant="body2" color="text.secondary">
              Registro del consumo de materiales por obra
            </Typography>
          </Box>

          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setOpen(true)}
          >
            Registrar uso
          </Button>
        </Stack>

        {/* Tabla */}
        <Box sx={{ height: 520 }}>
          <DataGrid
            rows={rows}
            columns={columns}
            getRowId={(row) => row.idUsoMaterial}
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
          Registrar uso de material
        </DialogTitle>
        <DialogContent>
          <UsoMaterialForm
            obras={obras}
            materiales={materiales}
            onSubmit={handleSave}
            onCancel={() => setOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </Box>
  );
}
