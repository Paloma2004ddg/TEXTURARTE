import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Autocomplete,
} from "@mui/material";
import axios from "axios";

export default function EtapasForm({
  open,
  onClose,
  onSubmit,
  defaultValue,
}) {
  const isEdit = Boolean(defaultValue);

  const [obras, setObras] = useState([]);
  const [form, setForm] = useState({
    obra_id: "",
    nombre_etapa: "",
    orden: "",
  });

  useEffect(() => {
    axios.get("http://localhost:8080/api/obras").then((res) => {
      setObras(res.data);
    });
  }, []);

  useEffect(() => {
    if (defaultValue) {
      setForm({
        obra_id: defaultValue.obra_id,
        nombre_etapa: defaultValue.nombre_etapa,
        orden: defaultValue.orden,
      });
    }
  }, [defaultValue]);

  const handleSubmit = () => {
    if (!form.obra_id || !form.nombre_etapa) return;

    onSubmit(form);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>
        {isEdit ? "Editar etapa" : "Nueva etapa"}
      </DialogTitle>

      <DialogContent dividers sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        
        <Autocomplete
          options={obras}
          getOptionLabel={(o) => o.nombre}
          value={obras.find((o) => o.idObra === form.obra_id) || null}
          onChange={(_, value) =>
            setForm({ ...form, obra_id: value?.idObra })
          }
          renderInput={(params) => (
            <TextField {...params} label="Obra" />
          )}
        />

        <TextField
          label="Nombre de etapa"
          value={form.nombre_etapa}
          onChange={(e) =>
            setForm({ ...form, nombre_etapa: e.target.value })
          }
          fullWidth
        />

        <TextField
          label="Orden"
          type="number"
          value={form.orden}
          onChange={(e) =>
            setForm({ ...form, orden: Number(e.target.value) })
          }
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} color="secondary">
          Cancelar
        </Button>
        <Button onClick={handleSubmit} variant="contained">
          {isEdit ? "Guardar cambios" : "Crear etapa"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
