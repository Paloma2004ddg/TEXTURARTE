import { useEffect, useState } from "react";
import {
  Box,
  TextField,
  Button,
  Stack,
  MenuItem,
  DialogActions,
} from "@mui/material";

export default function HerramientaForm({ initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    nombre: "",
    tipo: "",
    estado: "",
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        nombre: initialData.nombre,
        tipo: initialData.tipo,
        estado: initialData.estado,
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
          select
          label="Tipo"
          name="tipo"
          value={form.tipo}
          onChange={handleChange}
          required
        >
          <MenuItem value="EMPRESA">Empresa</MenuItem>
          <MenuItem value="PERSONAL">Personal</MenuItem>
        </TextField>

        <TextField
          select
          label="Estado"
          name="estado"
          value={form.estado}
          onChange={handleChange}
          required
        >
          <MenuItem value="DISPONIBLE">Disponible</MenuItem>
          <MenuItem value="PRESTADA">Prestada</MenuItem>
          <MenuItem value="EN_REPARACION">En reparación</MenuItem>
        </TextField>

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
