// src/features/etapas/EtapasPage.tsx
import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  MenuItem,
  Stack,
  TextField,
  Toolbar,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RefreshIcon from "@mui/icons-material/Refresh";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";

import {
  EtapaPintura,
  createEtapa,
  getEtapas,
  getEtapasByObra,
} from "./etapasService";
import { getObras } from "../obras/obrasService"; // usando el mismo servicio de Obras

interface ObraOption {
  id: number;
  nombre: string;
}

interface FormState {
  obraId: number | "";
  nombreEtapa: string;
  orden: number | "";
}

const emptyForm: FormState = {
  obraId: "",
  nombreEtapa: "",
  orden: "",
};

export default function EtapasPage() {
  const [loading, setLoading] = useState(false);
  const [etapas, setEtapas] = useState<EtapaPintura[]>([]);
  const [obras, setObras] = useState<ObraOption[]>([]);
  const [obraFiltro, setObraFiltro] = useState<number | "">("");

  const [openDialog, setOpenDialog] = useState(false);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<{ [k in keyof FormState]?: string }>({});

  // ---------- CARGA INICIAL ----------
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const [etapasData, obrasData] = await Promise.all([
          getEtapas(),
          getObras(),
        ]);

        setEtapas(etapasData);
        setObras(
          obrasData.map((o: any) => ({
            id: o.id,
            nombre: o.nombre,
          }))
        );
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  // ---------- HANDLERS DE FILTRO ----------
  const handleChangeObraFiltro = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = event.target.value === "" ? "" : Number(event.target.value);
    setObraFiltro(value);

    setLoading(true);
    try {
      if (value === "") {
        const all = await getEtapas();
        setEtapas(all);
      } else {
        const filtered = await getEtapasByObra(value);
        setEtapas(filtered);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleReload = async () => {
    setLoading(true);
    try {
      const data = await getEtapas();
      setEtapas(data);
      setObraFiltro("");
    } finally {
      setLoading(false);
    }
  };

  // ---------- FORM ----------
  const validate = (): boolean => {
    const newErrors: { [k in keyof FormState]?: string } = {};

    if (!form.obraId) newErrors.obraId = "Selecciona una obra";
    if (!form.nombreEtapa.trim())
      newErrors.nombreEtapa = "El nombre de la etapa es obligatorio";
    if (form.orden === "" || Number(form.orden) <= 0)
      newErrors.orden = "El orden debe ser un número mayor a 0";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleOpenDialog = () => {
    setForm(emptyForm);
    setErrors({});
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleFormChange = (
    field: keyof FormState,
    value: string | number
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      setLoading(true);

      const payload: Omit<EtapaPintura, "id"> = {
        obraId: Number(form.obraId),
        nombreEtapa: form.nombreEtapa.trim(),
        orden: Number(form.orden),
      };

      const nueva = await createEtapa(payload);
      setEtapas((prev) => [...prev, nueva]);
      setOpenDialog(false);
    } finally {
      setLoading(false);
    }
  };

  // ---------- DERIVADOS ----------
  const obrasMap = useMemo(
    () =>
      obras.reduce<Record<number, string>>((acc, o) => {
        acc[o.id] = o.nombre;
        return acc;
      }, {}),
    [obras]
  );

  return (
    <Box sx={{ p: 3 }}>
      {/* HEADER */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Box>
          <Typography variant="h5" fontWeight={600}>
            Etapas de pintura
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Define el flujo de etapas para cada obra (orden, nombre, etc.).
          </Typography>
        </Box>

        <Stack direction="row" spacing={1}>
          <IconButton
            onClick={handleReload}
            disabled={loading}
            size="small"
            title="Recargar"
          >
            <RefreshIcon />
          </IconButton>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleOpenDialog}
          >
            Nueva etapa
          </Button>
        </Stack>
      </Stack>

      {/* FILTROS */}
      <Card sx={{ mb: 2 }}>
        <Toolbar>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                select
                fullWidth
                size="small"
                label="Filtrar por obra"
                value={obraFiltro}
                onChange={handleChangeObraFiltro}
              >
                <MenuItem value="">Todas</MenuItem>
                {obras.map((obra) => (
                  <MenuItem key={obra.id} value={obra.id}>
                    {obra.nombre}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
        </Toolbar>
      </Card>

      {/* TABLA */}
      <Card>
        <CardContent>
          {loading && (
            <Typography variant="body2" color="text.secondary" mb={2}>
              Cargando...
            </Typography>
          )}

          {etapas.length === 0 && !loading ? (
            <Typography variant="body2" color="text.secondary">
              No hay etapas registradas todavía.
            </Typography>
          ) : (
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Orden</TableCell>
                  <TableCell>Nombre de etapa</TableCell>
                  <TableCell>Obra</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {etapas
                  .slice()
                  .sort((a, b) => a.orden - b.orden)
                  .map((etapa) => (
                    <TableRow key={etapa.id}>
                      <TableCell>{etapa.orden}</TableCell>
                      <TableCell>{etapa.nombreEtapa}</TableCell>
                      <TableCell>
                        {etapa.obraId
                          ? obrasMap[etapa.obraId] || `Obra #${etapa.obraId}`
                          : "-"}
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* DIALOGO NUEVA ETAPA */}
      <Dialog open={openDialog} onClose={handleCloseDialog} fullWidth maxWidth="sm">
        <DialogTitle>Nueva etapa de pintura</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={2} mt={1}>
            <TextField
              select
              label="Obra"
              fullWidth
              size="small"
              value={form.obraId}
              onChange={(e) =>
                handleFormChange(
                  "obraId",
                  e.target.value === "" ? "" : Number(e.target.value)
                )
              }
              error={Boolean(errors.obraId)}
              helperText={errors.obraId}
            >
              <MenuItem value="">Selecciona una obra</MenuItem>
              {obras.map((obra) => (
                <MenuItem key={obra.id} value={obra.id}>
                  {obra.nombre}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              label="Nombre de la etapa"
              fullWidth
              size="small"
              value={form.nombreEtapa}
              onChange={(e) => handleFormChange("nombreEtapa", e.target.value)}
              error={Boolean(errors.nombreEtapa)}
              helperText={errors.nombreEtapa}
            />

            <TextField
              label="Orden"
              type="number"
              fullWidth
              size="small"
              value={form.orden}
              onChange={(e) => handleFormChange("orden", e.target.value)}
              error={Boolean(errors.orden)}
              helperText={errors.orden}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancelar</Button>
          <Button variant="contained" onClick={handleSubmit} disabled={loading}>
            Guardar
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
