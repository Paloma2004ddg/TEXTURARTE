import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Box,
  Button,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

import {
  getDetallesByNota,
  deleteDetalleNota,
} from "../services/detalleNotaInternaService";

export default function DetalleNotaInternaDialog({
  open,
  onClose,
  notaId, // 🔥 ahora solo el ID
}) {
  const [rows, setRows] = useState([]);

  const loadData = async () => {
    if (!notaId) return;

    const res = await getDetallesByNota(notaId);

    const mapped = res.data.map((d) => ({
      idDetalleNota: d.idDetalleNota,
      materialNombre: d.materialNombre || "",
      herramientaNombre: d.herramientaNombre || "",
      herramientaPersonalNombre: d.herramientaPersonalNombre || "",
      cantidad: d.cantidad,
    }));

    setRows(mapped);
  };

  useEffect(() => {
    loadData();
  }, [notaId]);

  const columns = [
    { field: "materialNombre", headerName: "Material", flex: 1 },
    { field: "herramientaNombre", headerName: "Herramienta", flex: 1 },
    {
      field: "herramientaPersonalNombre",
      headerName: "Herr. personal",
      flex: 1,
    },
    { field: "cantidad", headerName: "Cantidad", width: 120 },
    {
      field: "acciones",
      headerName: "Acciones",
      width: 100,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Button
          color="error"
          size="small"
          onClick={async () => {
            await deleteDetalleNota(params.row.idDetalleNota);
            loadData();
          }}
        >
          Eliminar
        </Button>
      ),
    },
  ];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        Detalle de nota interna #{notaId}
      </DialogTitle>

      <DialogContent>
        <Box mt={2}>
          <DataGrid
            rows={rows}
            columns={columns}
            autoHeight
            getRowId={(row) => row.idDetalleNota}
            pageSizeOptions={[5]}
            disableRowSelectionOnClick
          />
        </Box>
      </DialogContent>
    </Dialog>
  );
}
