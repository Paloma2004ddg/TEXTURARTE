import { useState, useEffect } from "react";
import {
  Box,
  Paper,
  Stack,
  Typography,
  Button,
  Snackbar,
  Alert,
  TextField,
  Autocomplete,
  Dialog,
  DialogContent,
  IconButton,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { Add, Edit, Delete, PictureAsPdf } from "@mui/icons-material";
import jsPDF from "jspdf";
import "jspdf-autotable";

import axios from "axios";
import AvanceForm from "../components/AvanceForm";
import { useAvances } from "../hooks/useAvances";

export default function AvancesPage() {
  const { rows, loading, addAvance, editAvance, removeAvance } = useAvances();

  const [openForm, setOpenForm] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    msg: "",
    type: "success",
  });

  const [obras, setObras] = useState([]);
  const [obraFiltro, setObraFiltro] = useState(null);

  const [fiscales, setFiscales] = useState([]);
  const [fiscalFiltro, setFiscalFiltro] = useState(null);

  const [fotoPreview, setFotoPreview] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:8080/api/obras").then((res) => setObras(res.data));
    axios.get("http://localhost:8080/api/fiscales").then((res) =>
      setFiscales(res.data)
    );
  }, []);

  // FILTROS
  let rowsFiltradas = [...rows];

  if (obraFiltro) {
    rowsFiltradas = rowsFiltradas.filter(
      (r) => r.obra_id === obraFiltro.idObra
    );
  }

  if (fiscalFiltro) {
    rowsFiltradas = rowsFiltradas.filter(
      (r) => r.idFiscal === fiscalFiltro.idFiscal
    );
  }

  rowsFiltradas.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

  // GUARDAR
  const handleSave = async (form) => {
    try {
      if (editRow) {
        await editAvance(editRow.id_avance, form);
      } else {
        await addAvance(form);
      }

      setSnackbar({ open: true, msg: "Guardado con éxito", type: "success" });
    } catch {
      setSnackbar({ open: true, msg: "Error al guardar", type: "error" });
    }

    setOpenForm(false);
    setEditRow(null);
  };

  // ELIMINAR
  const handleDelete = async (id) => {
    try {
      await removeAvance(id);
      setSnackbar({ open: true, msg: "Avance eliminado", type: "success" });
    } catch {
      setSnackbar({ open: true, msg: "Error al eliminar", type: "error" });
    }
  };

  // COLORES %
  const colorPorcentaje = (value) => {
    if (value < 30) return "red";
    if (value < 70) return "orange";
    return "green";
  };

  // PDF
  const exportarPDF = () => {
    const doc = new jsPDF("p", "pt");
    doc.text("Reporte de Avances de Obra", 40, 40);

    const tabla = rowsFiltradas.map((r) => [
      r.id_avance,
      r.obra_nombre,
      r.fiscal_nombre,
      r.etapa_nombre,
      r.piso_sector,
      r.porcentaje_avance + "%",
      r.fecha,
    ]);

    doc.autoTable({
      head: [["ID", "Obra", "Fiscal", "Etapa", "Sector", "%", "Fecha"]],
      body: tabla,
      startY: 70,
    });

    doc.save("avances.pdf");
  };

  // COLUMNAS
  const columns = [
    { field: "id_avance", headerName: "ID", width: 70, align: "center",
headerAlign: "center"
 },
    { field: "obra_nombre", headerName: "Obra", flex: 1, minWidth: 180, align: "center",
headerAlign: "center" },
    { field: "fiscal_nombre", headerName: "Fiscal", flex: 1, minWidth: 160,align: "center",
headerAlign: "center" },
    { field: "etapa_nombre", headerName: "Etapa", flex: 1, minWidth: 160,align: "center",
headerAlign: "center",
 },
    { field: "piso_sector", headerName: "Sector / Piso", flex: 1, align: "center",
headerAlign: "center",
},

    {
      field: "porcentaje_avance",
      headerName: "%",
      width: 90,align: "center",
headerAlign: "center",
      renderCell: (params) => (
        <strong style={{ color: colorPorcentaje(params.value) }}>
          {params.value}%
        </strong>
      ),
    },

    { field: "fecha", headerName: "Fecha", width: 130,align: "center",
headerAlign: "center",
 },

    {
      field: "foto",
      headerName: "Foto",
      width: 110, align: "center",
headerAlign: "center",
      renderCell: (params) =>
        params.value ? (
          <img
            src={params.value}
            alt="avance"
            style={{
              width: 60,
              height: 60,
              objectFit: "cover",
              borderRadius: 6,
              cursor: "pointer",
            }}
            onClick={() => setFotoPreview(params.value)}
          />
        ) : (
          "—"
        ),
    },

    {
      field: "acciones",
      headerName: "Acciones",
      width: 160, align: "center",
headerAlign: "center",

      sortable: false,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <IconButton
            size="small"
            color="primary"
            onClick={() => {
              const r = params.row;
              setEditRow({
                id_avance: r.id_avance,
                obra_id: r.obra_id,
                idFiscal: r.idFiscal,
                etapa_id: r.etapa_id,
                piso_sector: r.piso_sector,
                porcentaje_avance: r.porcentaje_avance,
                fecha: r.fecha,
                foto: r.foto,
              });
              setOpenForm(true);
            }}
          >
            <Edit fontSize="small" />
          </IconButton>

          <IconButton
            size="small"
            color="error"
            onClick={() => handleDelete(params.row.id_avance)}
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
            <Typography variant="h6">Avances de obra</Typography>
            <Typography variant="body2" color="text.secondary">
              Seguimiento del progreso de las obras
            </Typography>
          </Box>

          <Stack direction="row" spacing={2}>
            <Button
              variant="outlined"
              startIcon={<PictureAsPdf />}
              onClick={exportarPDF}
            >
              Exportar PDF
            </Button>

            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setOpenForm(true)}
            >
              Registrar avance
            </Button>
          </Stack>
        </Stack>

        {/* Filtros */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={2}
          mb={3}
        >
          <Autocomplete
            options={obras}
            getOptionLabel={(o) => o.nombre}
            value={obraFiltro}
            onChange={(_, v) => setObraFiltro(v)}
            renderInput={(params) => (
              <TextField {...params} label="Filtrar por obra" />
            )}
            sx={{ minWidth: 250 }}
          />

          <Autocomplete
            options={fiscales}
            getOptionLabel={(o) => o.nombre}
            value={fiscalFiltro}
            onChange={(_, v) => setFiscalFiltro(v)}
            renderInput={(params) => (
              <TextField {...params} label="Filtrar por fiscal" />
            )}
            sx={{ minWidth: 250 }}
          />
        </Stack>

        {/* Tabla */}
        <Box sx={{ height: 520 }}>
          <DataGrid
            rows={rowsFiltradas}
            columns={columns}
            loading={loading}
            getRowId={(row) => row.id_avance}
            pageSizeOptions={[10]}
          />
        </Box>
      </Paper>

      {(openForm || editRow) && (
        <AvanceForm
          open={openForm || !!editRow}
          onClose={() => {
            setOpenForm(false);
            setEditRow(null);
          }}
          onSubmit={handleSave}
          defaultValue={editRow}
        />
      )}

      {/* PREVIEW FOTO */}
      <Dialog open={Boolean(fotoPreview)} onClose={() => setFotoPreview(null)}>
        <DialogContent>
          <img
            src={fotoPreview}
            alt="preview"
            style={{ width: "100%", borderRadius: 10 }}
          />
        </DialogContent>
      </Dialog>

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
