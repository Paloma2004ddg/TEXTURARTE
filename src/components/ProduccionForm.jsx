import { useState } from "react";
import {
  Box,
  Button,
  TextField,
  MenuItem,
  Checkbox,
  FormControlLabel,
} from "@mui/material";

export default function ProduccionForm({
  obras,
  initialData,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState({
    obraId: initialData?.obraId || "",
    fecha: initialData?.fecha || "",
    metrosCuadrados: initialData?.metrosCuadrados || "",
    tipoTrabajo: initialData?.tipoTrabajo || "",
    porcentajeAvance: initialData?.porcentajeAvance || "",
    certificado: initialData?.certificado || false,
    montoCertificado: initialData?.montoCertificado || "",
  });

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = () => {
    onSubmit({
      ...form,
      obraId: Number(form.obraId),
    });
  };

  return (
    <Box display="flex" flexDirection="column" gap={2} mt={1}>
      <TextField
        select
        label="Obra"
        name="obraId"
        value={form.obraId}
        onChange={handleChange}
        fullWidth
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
      />

      <TextField
        label="Metros cuadrados"
        name="metrosCuadrados"
        value={form.metrosCuadrados}
        onChange={handleChange}
      />

      <TextField
        label="Tipo de trabajo"
        name="tipoTrabajo"
        value={form.tipoTrabajo}
        onChange={handleChange}
      />

      <TextField
        label="% Avance"
        name="porcentajeAvance"
        value={form.porcentajeAvance}
        onChange={handleChange}
      />

      <FormControlLabel
        control={
          <Checkbox
            name="certificado"
            checked={form.certificado}
            onChange={handleChange}
          />
        }
        label="Certificado"
      />

      <TextField
        label="Monto certificado"
        name="montoCertificado"
        value={form.montoCertificado}
        onChange={handleChange}
        disabled={!form.certificado}
      />

      <Box display="flex" justifyContent="flex-end" gap={1}>
        <Button onClick={onCancel}>Cancelar</Button>
        <Button variant="contained" onClick={handleSubmit}>
          Guardar
        </Button>
      </Box>
    </Box>
  );
}
