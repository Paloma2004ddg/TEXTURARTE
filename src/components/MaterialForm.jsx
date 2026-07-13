import { useEffect, useState } from "react";
import {
  Box,
  Button,
  TextField,
  Stack,
  DialogActions,
} from "@mui/material";

export default function MaterialForm({ initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    nombre: "",
    unidadMedida: "",
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        nombre: initialData.nombre,
        unidadMedida: initialData.unidadMedida,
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
          label="Nombre"
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
          required
          fullWidth
        />

        <TextField
          label="Unidad de medida"
          name="unidadMedida"
          value={form.unidadMedida}
          onChange={handleChange}
          required
          fullWidth
        />

        <DialogActions>
          <Button onClick={onCancel}>Cancelar</Button>
          <Button type="submit" variant="contained">
            Guardar
          </Button>
        </DialogActions>
      </Stack>
    </Box>
  );
}
