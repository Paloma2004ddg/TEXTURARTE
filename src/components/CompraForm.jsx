import { useEffect, useState } from "react";
import {
  Box,
  Button,
  TextField,
  Stack,
  MenuItem,
  IconButton,
  Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

export default function CompraForm({
  proveedores,
  materiales,
  onSubmit,
  onCancel,
}) {
  const [proveedorId, setProveedorId] = useState("");
  const [fecha, setFecha] = useState("");
  const [detalles, setDetalles] = useState([]);

  const addDetalle = () => {
    setDetalles([
      ...detalles,
      { materialId: "", cantidad: 1, precioUnitario: 0 },
    ]);
  };

  const updateDetalle = (index, field, value) => {
    const copy = [...detalles];
    copy[index][field] = value;
    setDetalles(copy);
  };

  const removeDetalle = (index) => {
    setDetalles(detalles.filter((_, i) => i !== index));
  };

  const total = detalles.reduce(
    (sum, d) => sum + d.cantidad * d.precioUnitario,
    0
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      proveedorId,
      fecha,
      detalles,
    });
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Stack spacing={2}>
        <TextField
          select
          label="Proveedor"
          value={proveedorId}
          onChange={(e) => setProveedorId(e.target.value)}
          required
        >
          {proveedores.map((p) => (
            <MenuItem key={p.id} value={p.id}>
              {p.nombre}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          type="date"
          label="Fecha"
          InputLabelProps={{ shrink: true }}
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
          required
        />

        <Typography fontWeight="bold">Detalle de compra</Typography>

        {detalles.map((d, i) => (
          <Stack key={i} direction="row" spacing={1}>
            <TextField
              select
              label="Material"
              value={d.materialId}
              onChange={(e) =>
                updateDetalle(i, "materialId", e.target.value)
              }
              sx={{ flex: 2 }}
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
              value={d.cantidad}
              onChange={(e) =>
                updateDetalle(i, "cantidad", Number(e.target.value))
              }
              sx={{ flex: 1 }}
              required
            />

            <TextField
              type="number"
              label="Precio"
              value={d.precioUnitario}
              onChange={(e) =>
                updateDetalle(i, "precioUnitario", Number(e.target.value))
              }
              sx={{ flex: 1 }}
              required
            />

            <IconButton color="error" onClick={() => removeDetalle(i)}>
              <DeleteIcon />
            </IconButton>
          </Stack>
        ))}

        <Button onClick={addDetalle}>Agregar material</Button>

        <Typography variant="h6">
          Total: {total.toLocaleString()} Gs.
        </Typography>

        <Stack direction="row" justifyContent="flex-end" spacing={2}>
          <Button onClick={onCancel}>Cancelar</Button>
          <Button type="submit" variant="contained">
            Guardar compra
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
