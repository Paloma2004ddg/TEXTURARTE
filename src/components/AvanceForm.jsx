import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Autocomplete,
  Box,
  CircularProgress,
} from "@mui/material";
import axios from "axios";

// Normaliza fecha dd/MM/yyyy → yyyy-MM-dd
const normalizeDate = (value) => {
  if (!value) return "";
  if (value.includes("/")) {
    const [d, m, y] = value.split("/");
    return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
  }
  return value;
};

export default function AvanceForm({ open, onClose, onSubmit, defaultValue }) {
  const isEdit = Boolean(defaultValue);

  const [obras, setObras] = useState([]);
  const [fiscales, setFiscales] = useState([]);
  const [etapas, setEtapas] = useState([]);
  const [uploading, setUploading] = useState(false);

  const [form, setForm] = useState({
    obra_id: "",
    idFiscal: "",
    etapa_id: "",
    piso_sector: "",
    porcentaje_avance: "",
    fecha: "",
    foto: "",
  });

  // Cargar obras y fiscales
  useEffect(() => {
    axios.get("http://localhost:8080/api/obras").then((res) => setObras(res.data));
    axios.get("http://localhost:8080/api/fiscales").then((res) => setFiscales(res.data));
  }, []);

  // Cargar etapas según obra
  useEffect(() => {
    if (form.obra_id) {
      axios
        .get(`http://localhost:8080/etapas/obra/${form.obra_id}`)
        .then((res) => setEtapas(res.data))
        .catch((err) => console.error("Error carga etapas", err));
    } else {
      setEtapas([]);
    }
  }, [form.obra_id]);

  // Cargar valores al EDITAR
  useEffect(() => {
    if (defaultValue) {
      setForm({
        obra_id: defaultValue.obra_id,
        idFiscal: defaultValue.idFiscal,
        etapa_id: defaultValue.etapa_id,
        piso_sector: defaultValue.piso_sector,
        porcentaje_avance: defaultValue.porcentaje_avance,
        fecha: normalizeDate(defaultValue.fecha),
        foto: defaultValue.foto,
      });
    }
  }, [defaultValue]);

  // SUBIR FOTO
  const uploadPhoto = async (e) => {
  const file = e.target.files[0];
  if (!file) return;   // ✔ CORRECTO

    setUploading(true);

    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "texturarte");
    data.append("folder", "avances");

    const res = await fetch(
      "https://api.cloudinary.com/v1_1/dakqj6g69/image/upload",
      { method: "POST", body: data }
    );

    const cloud = await res.json();
    setForm({ ...form, foto: cloud.secure_url });
    setUploading(false);
  };

  const handleSubmit = () => {
    if (!form.obra_id || !form.idFiscal || !form.etapa_id) return;
    onSubmit(form);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>{isEdit ? "Editar avance" : "Registrar avance"}</DialogTitle>

      <DialogContent dividers sx={{ display: "flex", flexDirection: "column", gap: 2 }}>

        {/* OBRA */}
        <Autocomplete
          options={obras}
          getOptionLabel={(o) => o.nombre}
          value={obras.find((o) => o.idObra === form.obra_id) || null}
          onChange={(_, v) => setForm({ ...form, obra_id: v?.idObra || "" })}
          renderInput={(params) => <TextField {...params} label="Obra" />}
        />

        {/* FISCAL */}
        <Autocomplete
          options={fiscales}
          getOptionLabel={(o) => o.nombre}
          value={fiscales.find((o) => o.idFiscal === form.idFiscal) || null}
          onChange={(_, v) => setForm({ ...form, idFiscal: v?.idFiscal || "" })}
          renderInput={(params) => <TextField {...params} label="Fiscal" />}
        />

        {/* ETAPA */}
        <Autocomplete
          options={etapas}
          getOptionLabel={(o) => o.nombre_etapa}
          value={etapas.find((e) => e.id_etapa === form.etapa_id) || null}
          onChange={(_, v) => setForm({ ...form, etapa_id: v?.id_etapa || "" })}
          renderInput={(params) => <TextField {...params} label="Etapa" />}
        />

        <TextField
          label="Piso / Sector"
          value={form.piso_sector}
          onChange={(e) => setForm({ ...form, piso_sector: e.target.value })}
        />

        <TextField
          label="Porcentaje avance"
          type="number"
          value={form.porcentaje_avance}
          onChange={(e) =>
            setForm({ ...form, porcentaje_avance: e.target.value })
          }
        />

        <TextField
          label="Fecha"
          type="date"
          value={normalizeDate(form.fecha)}
          InputLabelProps={{ shrink: true }}
          onChange={(e) => setForm({ ...form, fecha: normalizeDate(e.target.value) })}
        />

        {/* FOTO */}
        <Box>
          <Button variant="outlined" component="label">
            Subir foto
            <input type="file" hidden onChange={uploadPhoto} />
          </Button>

          {uploading && <CircularProgress size={24} sx={{ ml: 2 }} />}

          {form.foto && (
            <Box mt={2}>
              <img src={form.foto} alt="avance" style={{ width: 200, borderRadius: 8 }} />
            </Box>
          )}
        </Box>
      </DialogContent>

      <DialogActions>
        <Button color="secondary" onClick={onClose}>Cancelar</Button>
        <Button variant="contained" onClick={handleSubmit}>
          {isEdit ? "Guardar cambios" : "Registrar avance"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
