import { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Stack,
} from "@mui/material";

export default function CuentaPorPagarForm({ onSubmit, onCancel }) {
  const [form, setForm] = useState({
    proveedorId: "",
    fechaCreacion: "",
    montoTotal: "",
    estado: "PENDIENTE",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <Box component="form">
      <Stack spacing={2}>
        <TextField
          label="Proveedor ID"
          name="proveedorId"
          value={form.proveedorId}
          onChange={handleChange}
        />
        <TextField
          type="date"
          label="Fecha"
          name="fechaCreacion"
          InputLabelProps={{ shrink: true }}
          value={form.fechaCreacion}
          onChange={handleChange}
        />
        <TextField
          label="Monto total"
          name="montoTotal"
          type="number"
          value={form.montoTotal}
          onChange={handleChange}
        />

        <Stack direction="row" spacing={2}>
          <Button variant="contained" onClick={() => onSubmit(form)}>
            Guardar
          </Button>
          <Button onClick={onCancel}>Cancelar</Button>
        </Stack>
      </Stack>
    </Box>
  );
}
