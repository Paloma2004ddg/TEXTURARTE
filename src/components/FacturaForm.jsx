import { useEffect, useState } from "react";
import {
  Box,
  TextField,
  Button,
  MenuItem,
  Stack,
} from "@mui/material";

export default function FacturaForm({
  initialData,
  obras,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState({
    obraId: "",
    fecha: "",
    montoTotal: "",
    estado: "",
    numeroFactura: "",
    observacion: "",
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        obraId: initialData.obraId || "",
        fecha: initialData.fecha || "",
        montoTotal: initialData.montoTotal || "",
        estado: initialData.estado || "",
        numeroFactura: initialData.numeroFactura || "",
        observacion: initialData.observacion || "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Stack spacing={2}>
        <TextField
          select
          label="Obra"
          name="obraId"
          value={form.obraId}
          onChange={handleChange}
          required
        >
          {obras.map((o) => (
            <MenuItem key={o.idObra} value={o.idObra}>
              {o.nombre}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          type="date"
          label="Fecha"
          name="fecha"
          value={form.fecha}
          onChange={handleChange}
          InputLabelProps={{ shrink: true }}
          required
        />

        <TextField
          label="Número de factura"
          name="numeroFactura"
          value={form.numeroFactura}
          onChange={handleChange}
        />

        <TextField
          label="Monto total"
          name="montoTotal"
          type="number"
          value={form.montoTotal}
          onChange={handleChange}
          required
        />

        <TextField
          label="Estado"
          name="estado"
          value={form.estado}
          onChange={handleChange}
          placeholder="Pendiente / Pagada / Parcial"
        />

        <TextField
          label="Observación"
          name="observacion"
          value={form.observacion}
          onChange={handleChange}
          multiline
          rows={2}
        />

        <Stack direction="row" spacing={2} justifyContent="flex-end">
          <Button onClick={onCancel}>Cancelar</Button>
          <Button type="submit" variant="contained">
            Guardar
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
