import { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Stack,
  MenuItem,
} from "@mui/material";

export default function DetalleCompraForm({
  materiales,
  onSubmit,
}) {
  const [form, setForm] = useState({
    materialId: "",
    cantidad: "",
    precioUnitario: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      materialId: Number(form.materialId),
      cantidad: Number(form.cantidad),
      precioUnitario: Number(form.precioUnitario),
    });
    setForm({ materialId: "", cantidad: "", precioUnitario: "" });
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Stack spacing={2}>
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
          label="Cantidad"
          name="cantidad"
          value={form.cantidad}
          onChange={handleChange}
          required
        />

        <TextField
          type="number"
          label="Precio unitario"
          name="precioUnitario"
          value={form.precioUnitario}
          onChange={handleChange}
          required
        />

        <Button type="submit" variant="contained">
          Agregar detalle
        </Button>
      </Stack>
    </Box>
  );
}
