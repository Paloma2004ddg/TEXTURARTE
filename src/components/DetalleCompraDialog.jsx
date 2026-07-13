import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Stack,
  Typography,
} from "@mui/material";

import {
  getDetallesByCompra,
  createDetalleCompra,
  deleteDetalleCompra,
} from "../services/detalleCompraService";

import DetalleCompraTable from "./DetalleCompraTable";
import DetalleCompraForm from "./DetalleCompraForm";

export default function DetalleCompraDialog({
  open,
  onClose,
  compra,
  materiales,
}) {
  const [detalles, setDetalles] = useState([]);

  const loadDetalles = async () => {
    if (!compra) return;
    const res = await getDetallesByCompra(compra.idCompra);
    setDetalles(res.data);
  };

  useEffect(() => {
    if (open) loadDetalles();
  }, [open]);

  const handleAdd = async (data) => {
    await createDetalleCompra(compra.idCompra, data);
    loadDetalles();
  };

  const handleDelete = async (id) => {
    await deleteDetalleCompra(compra.idCompra, id);
    loadDetalles();
  };

  if (!compra) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        Detalles de compra #{compra.idCompra}
      </DialogTitle>

      <DialogContent>
        <Stack spacing={3}>
          <Typography>
            Proveedor: <b>{compra.proveedorNombre}</b>
          </Typography>

          <DetalleCompraTable
            rows={detalles}
            onDelete={handleDelete}
          />

          <DetalleCompraForm
            materiales={materiales}
            onSubmit={handleAdd}
          />
        </Stack>
      </DialogContent>
    </Dialog>
  );
}
