import { useEffect, useState } from "react";
import {
  Box,
  Button,
  TextField,
  Stack,
} from "@mui/material";

export default function HerramientaPersonalForm({
  initialData,
  contratistas,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState({
    contratistaId: "",
    descripcion: "",
    fecha: "",
    monto: "",
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        contratistaId: initialData.contratistaId || "",
        descripcion: initialData.descripcion || "",
        fecha: initialData.fecha || "",
        monto: initialData.monto || "",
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
          label="Contratista"
          name="contratistaId"
          value={form.contratistaId}
          onChange={handleChange}
          SelectProps={{ native: true }}
          required
        >
          <option value=""></option>
          {contratistas.map((c) => (
            <option key={c.idContratista} value={c.idContratista}>
              {c.nombre}
            </option>
          ))}
        </TextField>

        <TextField
          label="Descripción"
          name="descripcion"
          value={form.descripcion}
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

        <TextField
          type="number"
          label="Monto"
          name="monto"
          value={form.monto}
          onChange={handleChange}
          required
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
