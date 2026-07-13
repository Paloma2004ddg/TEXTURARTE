// src/pages/CuentasPorPagarPage.jsx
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
  getCuentasPorPagar,
  createCuentaPorPagar,
} from "../services/cuentasPorPagarService";
import { getProveedores } from "../services/proveedorService";

import CuentaPorPagarForm from "../components/CuentaPorPagarForm";
import PagosCxpDialog from "../components/PagosCxpDialog";

export default function CuentasPorPagarPage() {
  const [rows, setRows] = useState([]);
  const [proveedores, setProveedores] = useState([]);
  const [open, setOpen] = useState(false);
  const [openPagos, setOpenPagos] = useState(false);
  const [selectedCxp, setSelectedCxp] = useState(null);

  const loadData = async () => {
    const [cxpRes, provRes] = await Promise.all([
      getCuentasPorPagar(),
      getProveedores(),
    ]);

    const mapped = cxpRes.data.map((c) => {
      const totalPagado =
        c.pagos?.reduce((acc, p) => acc + (p.monto || 0), 0) || 0;

      return {
        idCxp: c.idCxp,
        proveedorNombre: c.proveedorNombre,
        fechaCreacion: c.fechaCreacion,
        montoTotal: c.montoTotal || 0,
        totalPagado,
        saldo: (c.montoTotal || 0) - totalPagado,
        estado:
          (c.montoTotal || 0) - totalPagado <= 0 ? "PAGADO" : "PENDIENTE",
        pagos: c.pagos || [],
      };
    });

    setRows(mapped);
    setProveedores(provRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const columns = [
    { field: "idCxp", headerName: "ID", width: 80 },
    { field: "proveedorNombre", headerName: "Proveedor", flex: 1 },
    { field: "fechaCreacion", headerName: "Fecha", width: 120 },
    { field: "montoTotal", headerName: "Monto", width: 130 },
    { field: "totalPagado", headerName: "Pagado", width: 130 },
    { field: "saldo", headerName: "Saldo", width: 130 },
    { field: "estado", headerName: "Estado", width: 120 },
    {
      field: "acciones",
      headerName: "Pagos",
      width: 120,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Button
          size="small"
          variant="outlined"
          color="primary"   // ✅ MISMO COLOR QUE TODO EL SISTEMA
          onClick={() => {
            setSelectedCxp(params.row);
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
            <Typography variant="h6">Cuentas por pagar</Typography>
            <Typography variant="body2" color="text.secondary">
              Seguimiento de obligaciones y pagos a proveedores
            </Typography>
          </Box>

          <Button variant="contained" onClick={() => setOpen(true)}>
            Nueva cuenta
          </Button>
        </Box>

        <DataGrid
          rows={rows}
          columns={columns}
          autoHeight
          getRowId={(row) => row.idCxp}
          pageSizeOptions={[5, 10]}
        />
      </Paper>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Nueva cuenta por pagar</DialogTitle>
        <DialogContent>
          <CuentaPorPagarForm
            proveedores={proveedores}
            onSubmit={async (data) => {
              await createCuentaPorPagar(data);
              setOpen(false);
              loadData();
            }}
            onCancel={() => setOpen(false)}
          />
        </DialogContent>
      </Dialog>

      <PagosCxpDialog
        open={openPagos}
        onClose={() => setOpenPagos(false)}
        cxp={selectedCxp}
        reload={loadData}
      />
    </Box>
  );
}
