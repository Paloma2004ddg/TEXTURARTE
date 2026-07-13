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

import { getFacturas, createFactura } from "../services/facturaService";
import { getObras } from "../services/obraService";

import FacturaForm from "../components/FacturaForm";
import PagosFacturaDialog from "../components/PagosFacturaDialog";

export default function FacturasPage() {
  const [rows, setRows] = useState([]);
  const [obras, setObras] = useState([]);

  const [open, setOpen] = useState(false);
  const [openPagos, setOpenPagos] = useState(false);
  const [selectedFactura, setSelectedFactura] = useState(null);

  const loadData = async () => {
    const [facturasRes, obrasRes] = await Promise.all([
      getFacturas(),
      getObras(),
    ]);

    const mappedRows = facturasRes.data.map((f) => {
      const totalPagado = Array.isArray(f.pagos)
        ? f.pagos.reduce((acc, p) => acc + (p.montoPagado || 0), 0)
        : 0;

      const montoTotal = f.montoTotal || 0;
      const saldo = montoTotal - totalPagado;

      return {
        idFactura: f.idFactura,
        obraNombre: f.obraNombre || "",
        fecha: f.fecha,
        numeroFactura: f.numeroFactura,
        montoTotal,
        totalPagado,
        saldo,
        estado: saldo <= 0 ? "PAGADO" : "PENDIENTE",
        pagos: f.pagos || [],
      };
    });

    setRows(mappedRows);
    setObras(obrasRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const columns = [
    { field: "idFactura", headerName: "ID", width: 80 },
    { field: "numeroFactura", headerName: "Factura", flex: 1 },
    { field: "obraNombre", headerName: "Obra", flex: 1 },
    { field: "fecha", headerName: "Fecha", width: 120 },
    {
      field: "montoTotal",
      headerName: "Monto",
      width: 130,
      type: "number",
    },
    {
      field: "totalPagado",
      headerName: "Pagado",
      width: 130,
      type: "number",
    },
    {
      field: "saldo",
      headerName: "Saldo",
      width: 130,
      type: "number",
    },
    { field: "estado", headerName: "Estado", width: 120 },
    {
      field: "acciones",
      headerName: "Cobros",
      width: 120,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Button
          size="small"
          variant="outlined"
          color="primary"   // ✅ MISMO COLOR QUE TODO EL SISTEMA
          onClick={() => {
            setSelectedFactura(params.row);
            setOpenPagos(true);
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
            <Typography variant="h6">Facturas</Typography>
            <Typography variant="body2" color="text.secondary">
              Gestión de facturación y cobros por obra
            </Typography>
          </Box>

          <Button variant="contained" onClick={() => setOpen(true)}>
            Nueva factura
          </Button>
        </Box>

        <DataGrid
          rows={rows}
          columns={columns}
          autoHeight
          getRowId={(row) => row.idFactura}
          pageSizeOptions={[5, 10]}
        />
      </Paper>

      {/* Crear factura */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Nueva factura</DialogTitle>
        <DialogContent>
          <FacturaForm
            obras={obras}
            onSubmit={async (data) => {
              await createFactura(data);
              setOpen(false);
              loadData();
            }}
            onCancel={() => setOpen(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Cobros */}
      <PagosFacturaDialog
        open={openPagos}
        onClose={() => setOpenPagos(false)}
        factura={selectedFactura}
        reload={loadData}
      />
    </Box>
  );
}
