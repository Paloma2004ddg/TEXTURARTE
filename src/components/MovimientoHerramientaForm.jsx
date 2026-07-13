import { useEffect, useState } from "react";
import {
  Box,
  Button,
  TextField,
  MenuItem,
  Stack,
} from "@mui/material";

export default function MovimientoHerramientaForm({
  initialData,
  herramientas,
  obras,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState({
    herramientaId: "",
    obraId: "",
    receptorId: "",
    fechaSalida: "",
    fechaRetorno: "",
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        herramientaId: initialData.herramientaId || "",
        obraId: initialData.obraId || "",
        receptorId: initialData.receptorId || "",
        fechaSalida: initialData.fechaSalida || "",
        fechaRetorno: initialData.fechaRetorno || "",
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
          label="Herramienta"
          name="herramientaId"
          value={form.herramientaId}
          onChange={handleChange}
          required
        >
          {herramientas.map((h) => (
            <MenuItem key={h.idHerramienta} value={h.idHerramienta}>
              {h.nombre}
            </MenuItem>
          ))}
        </TextField>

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
          label="Receptor ID"
          name="receptorId"
          value={form.receptorId}
          onChange={handleChange}
        />

        <TextField
          type="date"
          label="Fecha salida"
          name="fechaSalida"
          value={form.fechaSalida}
          onChange={handleChange}
          InputLabelProps={{ shrink: true }}
        />

        <TextField
          type="date"
          label="Fecha retorno"
          name="fechaRetorno"
          value={form.fechaRetorno}
          onChange={handleChange}
          InputLabelProps={{ shrink: true }}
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
