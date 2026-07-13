import { useEffect, useState } from "react";
import { Box, Button, MenuItem, Stack, TextField } from "@mui/material";

export default function NotaInternaForm({ choferes, obras, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    choferId: "",
    obraOrigenId: "",
    obraDestinoId: "",
    receptorId: "",
    fecha: "",
  });

  useEffect(() => {
    // por si querés que por defecto sea hoy
    if (!form.fecha) {
      const today = new Date().toISOString().slice(0, 10);
      setForm((prev) => ({ ...prev, fecha: today }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // backend recibe Date: mandamos string ISO (YYYY-MM-DD) y Jackson lo interpreta bien
    const payload = {
      ...form,
      receptorId: form.receptorId === "" ? null : Number(form.receptorId),
    };

    onSubmit(payload);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
      <Stack spacing={2}>
        <TextField
          select
          label="Chofer"
          name="choferId"
          value={form.choferId}
          onChange={handleChange}
          required
          fullWidth
        >
          {choferes.map((c) => (
            <MenuItem key={c.idChofer} value={c.idChofer}>
              {c.nombre}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          label="Obra origen"
          name="obraOrigenId"
          value={form.obraOrigenId}
          onChange={handleChange}
          required
          fullWidth
        >
          {obras.map((o) => (
            <MenuItem key={o.idObra} value={o.idObra}>
              {o.nombre}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          label="Obra destino"
          name="obraDestinoId"
          value={form.obraDestinoId}
          onChange={handleChange}
          required
          fullWidth
        >
          {obras.map((o) => (
            <MenuItem key={o.idObra} value={o.idObra}>
              {o.nombre}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          label="Receptor ID (solo número)"
          name="receptorId"
          value={form.receptorId}
          onChange={handleChange}
          fullWidth
        />

        <TextField
          type="date"
          label="Fecha"
          name="fecha"
          value={form.fecha}
          onChange={handleChange}
          InputLabelProps={{ shrink: true }}
          fullWidth
          required
        />

        <Stack direction="row" spacing={2} justifyContent="flex-end">
          <Button onClick={onCancel}>Cancelar</Button>
          <Button variant="contained" type="submit">
            Guardar
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
