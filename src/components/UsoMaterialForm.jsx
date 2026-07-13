import { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Stack,
  MenuItem,
} from "@mui/material";

export default function UsoMaterialForm({
  obras,
  materiales,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState({
    obraId: "",
    materialId: "",
    cantidadUsada: "",
    fecha: "",
  });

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
          select
          label="Material"
          name="materialId"
          value={form.materialId}
          onChange={handleChange}
          required
        >
          {materiales.map((m) => (
            <MenuItem key={m.idMaterial} value={m.idMaterial}>
              {m.nombre}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          type="number"
          label="Cantidad usada"
          name="cantidadUsada"
          value={form.cantidadUsada}
          onChange={handleChange}
          required
        />

        <TextField
          type="date"
          label="Fecha"
          name="fecha"
          InputLabelProps={{ shrink: true }}
          value={form.fecha}
          onChange={handleChange}
          required
        />

        <Stack direction="row" justifyContent="flex-end" spacing={2}>
          <Button onClick={onCancel}>Cancelar</Button>
          <Button type="submit" variant="contained">
            Guardar
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
