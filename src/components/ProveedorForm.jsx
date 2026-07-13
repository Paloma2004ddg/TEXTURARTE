import { useEffect, useState } from "react";
import {
  Box,
  TextField,
  Button,
  Stack,
  DialogActions,
} from "@mui/material";

export default function ProveedorForm({ initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    nombre: "",
    ruc: "",
    telefono: "",
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        nombre: initialData.nombre,
        ruc: initialData.ruc,
        telefono: initialData.telefono,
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
          label="RUC"
          name="ruc"
          value={form.ruc}
          onChange={handleChange}
          required
          fullWidth
        />

        <TextField
          label="Teléfono"
          name="telefono"
          value={form.telefono}
          onChange={handleChange}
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
