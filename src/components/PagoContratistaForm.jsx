import { useEffect, useMemo, useState } from "react";
import { Box, Button, TextField, MenuItem } from "@mui/material";

export default function PagoContratistaForm({
  initialData,
  contratistas,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState({
    contratistaId: "",
    periodo: "",
    totalProduccion: 0,
    totalDescuentos: 0,
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        contratistaId: initialData.contratistaId ?? "",
        periodo: initialData.periodo ?? "",
        totalProduccion: Number(initialData.totalProduccion ?? 0),
        totalDescuentos: Number(initialData.totalDescuentos ?? 0),
      });
    }
  }, [initialData]);

  const totalAPagarCalc = useMemo(() => {
    const prod = Number(form.totalProduccion ?? 0);
    const desc = Number(form.totalDescuentos ?? 0);
    return prod - desc;
  }, [form.totalProduccion, form.totalDescuentos]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // estos dos como número
    if (name === "totalProduccion" || name === "totalDescuentos") {
      setForm((prev) => ({ ...prev, [name]: Number(value) }));
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ mandamos totalAPagar calculado (aunque el backend lo ignore, no molesta)
    onSubmit({
      ...form,
      totalAPagar: totalAPagarCalc,
    });
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2, display: "grid", gap: 2 }}>
      <TextField
        select
        label="Contratista"
        name="contratistaId"
        value={form.contratistaId}
        onChange={handleChange}
        fullWidth
        required
      >
        {contratistas?.map((c) => (
          <MenuItem key={c.idContratista} value={c.idContratista}>
            {c.nombre}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        label="Período (ej: 04/2024)"
        name="periodo"
        value={form.periodo}
        onChange={handleChange}
        fullWidth
        required
      />

      <TextField
        label="Total producción"
        name="totalProduccion"
        type="number"
        value={form.totalProduccion}
        onChange={handleChange}
        fullWidth
      />

      <TextField
        label="Total descuentos"
        name="totalDescuentos"
        type="number"
        value={form.totalDescuentos}
        onChange={handleChange}
        fullWidth
      />

      {/* ✅ READ ONLY */}
      <TextField
        label="Total a pagar"
        value={totalAPagarCalc}
        fullWidth
        disabled
      />

      <Box sx={{ display: "flex", gap: 1, justifyContent: "flex-end" }}>
        <Button onClick={onCancel}>Cancelar</Button>
        <Button type="submit" variant="contained">
          Guardar
        </Button>
      </Box>
    </Box>
  );
}
