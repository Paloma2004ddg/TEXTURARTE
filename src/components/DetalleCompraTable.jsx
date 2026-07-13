import { DataGrid } from "@mui/x-data-grid";
import { IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

export default function DetalleCompraTable({ rows, onDelete }) {
  const columns = [
    { field: "id", headerName: "ID", width: 80 },
    { field: "materialNombre", headerName: "Material", flex: 1 },
    { field: "unidadMedida", headerName: "Unidad", width: 120 },
    { field: "cantidad", headerName: "Cantidad", width: 120 },
    { field: "precioUnitario", headerName: "Precio", width: 120 },
    { field: "subtotal", headerName: "Subtotal", width: 120 },
    {
      field: "acciones",
      headerName: "Acciones",
      width: 100,
      renderCell: (params) => (
        <IconButton
          color="error"
          onClick={() => onDelete(params.row.id)}
        >
          <DeleteIcon />
        </IconButton>
      ),
    },
  ];

  return (
    <DataGrid
      rows={rows}
      columns={columns}
      autoHeight
      getRowId={(row) => row.id}
      hideFooter
    />
  );
}
