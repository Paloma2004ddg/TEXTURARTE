import { useEffect, useState } from "react";
import { Box, Button, TextField } from "@mui/material";

export default function ChoferForm({ initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    nombre: "",
    telefono: "",
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        nombre: initialData.nombre || "",
        telefono: initialData.telefono || "",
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
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
      <TextField
        label="Nombre"
        name="nombre"
        fullWidth
        margin="normal"
        value={form.nombre}
        onChange={handleChange}
        required
      />

      <TextField
        label="Teléfono"
        name="telefono"
        fullWidth
        margin="normal"
        value={form.telefono}
        onChange={handleChange}
      />

      <Box display="flex" justifyContent="flex-end" gap={2} mt={3}>
        <Button onClick={onCancel}>Cancelar</Button>
        <Button type="submit" variant="contained">
          Guardar
        </Button>
      </Box>
    </Box>
  );
}
