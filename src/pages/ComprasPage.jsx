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

import { getCompras, createCompra } from "../services/compraService";
import { getProveedores } from "../services/proveedorService";
import { getMateriales } from "../services/materialService";
import CompraForm from "../components/CompraForm";
import DetalleCompraDialog from "../components/DetalleCompraDialog";

export default function ComprasPage() {
  const [rows, setRows] = useState([]);
  const [proveedores, setProveedores] = useState([]);
  const [materiales, setMateriales] = useState([]);

  const [open, setOpen] = useState(false);

  // 🔹 estados para el diálogo de detalles
  const [openDetalle, setOpenDetalle] = useState(false);
  const [selectedCompra, setSelectedCompra] = useState(null);

  const loadData = async () => {
    const [c, p, m] = await Promise.all([
      getCompras(),
      getProveedores(),
      getMateriales(),
    ]);
    setRows([...c.data]);
    setProveedores(p.data);
    setMateriales(m.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSave = async (data) => {
    await createCompra(data);
    setOpen(false);
    loadData();
  };

  const columns = [
    { field: "idCompra", headerName: "ID", width: 90, align: "center",
headerAlign: "center"},
    { field: "proveedorNombre", headerName: "Proveedor", flex: 1, align: "center",
headerAlign: "center"
 },
    { field: "fecha", headerName: "Fecha", width: 120, align: "center",
headerAlign: "center"
 },
    { field: "total", headerName: "Total", width: 150, align: "center",
headerAlign: "center"
 },
    {
      field: "acciones",
      headerName: "Acciones",
      width: 160,align: "center",
headerAlign: "center",
 
      renderCell: (params) => (
        <Button
          size="small"
          variant="outlined"
          color="primary"   // ✅ mismo color que los otros módulos
          onClick={() => {
            setSelectedCompra(params.row);
            setOpenDetalle(true);
          }}
        >
          Ver detalles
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
            <Typography variant="h6">Compras</Typography>
            <Typography variant="body2" color="text.secondary">
              Registro de compras a proveedores
            </Typography>
          </Box>

          <Button variant="contained" onClick={() => setOpen(true)}>
            Nueva compra
          </Button>
        </Box>

        <DataGrid
          rows={rows}
          columns={columns}
          autoHeight
          getRowId={(row) => row.idCompra}
        />
      </Paper>

      {/* 🔹 Diálogo para crear compra */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Nueva compra</DialogTitle>
        <DialogContent>
          <CompraForm
            proveedores={proveedores}
            materiales={materiales}
            onSubmit={handleSave}
            onCancel={() => setOpen(false)}
          />
        </DialogContent>
      </Dialog>

      {/* 🔹 Diálogo para ver / agregar / eliminar detalles */}
      <DetalleCompraDialog
        open={openDetalle}
        onClose={() => setOpenDetalle(false)}
        compra={selectedCompra}
        materiales={materiales}
      />
    </Box>
  );
}
