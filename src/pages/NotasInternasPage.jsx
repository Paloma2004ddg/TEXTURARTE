import { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

import {
  getNotasInternas,
  createNotaInterna,
} from "../services/notaInternaService";
import { getObras } from "../services/obraService";
import { getChoferes } from "../services/choferService";

import NotaInternaForm from "../components/NotaInternaForm";
import DetalleNotaInternaDialog from "../components/DetalleNotaInternaDialog";

export default function NotasInternasPage() {
  const [rows, setRows] = useState([]);
  const [obras, setObras] = useState([]);
  const [choferes, setChoferes] = useState([]);

  const [open, setOpen] = useState(false);

  // 🔹 detalle
  const [openDetalle, setOpenDetalle] = useState(false);
  const [selectedNotaId, setSelectedNotaId] = useState(null);

  const loadData = async () => {
    const [notasRes, obrasRes, choferesRes] = await Promise.all([
      getNotasInternas(),
      getObras(),
      getChoferes(),
    ]);

    const obrasMap = {};
    obrasRes.data.forEach((o) => {
      obrasMap[o.idObra] = o.nombre;
    });

    const choferesMap = {};
    choferesRes.data.forEach((c) => {
      choferesMap[c.idChofer] = c.nombre;
    });

    const mappedRows = notasRes.data.map((n) => ({
      id: n.idNota,          // DataGrid
      idNota: n.idNota,      // backend real
      fecha: n.fecha,
      receptorId: n.receptorId,
      choferNombre: choferesMap[n.choferId] || "",
      obraDestinoNombre: obrasMap[n.obraDestinoId] || "",
    }));

    setRows(mappedRows);
    setObras(obrasRes.data);
    setChoferes(choferesRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const columns = [
    { field: "idNota", headerName: "ID", width: 80 },
    { field: "fecha", headerName: "Fecha", width: 120 },
    { field: "choferNombre", headerName: "Chofer", flex: 1 },
    { field: "obraDestinoNombre", headerName: "Obra destino", flex: 1 },
    { field: "receptorId", headerName: "Receptor", width: 120 },
    {
      field: "detalle",
      headerName: "Detalle",
      width: 120,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Button
          size="small"
          variant="outlined"
          color="primary"   // ✅ MISMO COLOR QUE LOS OTROS
          onClick={() => {
            setSelectedNotaId(params.row.idNota);
            setOpenDetalle(true);
          }}
        >
          Ver
        </Button>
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
            <Typography variant="h6">Notas internas</Typography>
            <Typography variant="body2" color="text.secondary">
              Registro y seguimiento de notas internas de traslado
            </Typography>
          </Box>

          <Button variant="contained" onClick={() => setOpen(true)}>
            Nueva nota
          </Button>
        </Box>

        <DataGrid
          rows={rows}
          columns={columns}
          autoHeight
          pageSizeOptions={[5, 10]}
          disableRowSelectionOnClick
        />
      </Paper>

      {/* Crear */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Nueva nota interna</DialogTitle>
        <DialogContent>
          <NotaInternaForm
            obras={obras}
            choferes={choferes}
            onSubmit={async (data) => {
              await createNotaInterna(data);
              setOpen(false);
              loadData();
            }}
            onCancel={() => setOpen(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Detalle */}
      <DetalleNotaInternaDialog
        open={openDetalle}
        onClose={() => setOpenDetalle(false)}
        notaId={selectedNotaId}
      />
    </Box>
  );
}
