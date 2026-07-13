import { Dialog, DialogTitle, DialogContent, Box, Button } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

import { createPagoFactura } from "../services/pagoFacturaService";

export default function PagosFacturaDialog({ open, onClose, factura, reload }) {
  if (!factura) return null;

  const columns = [
    { field: "fecha", headerName: "Fecha", width: 120 },
    {
      field: "montoPagado",
      headerName: "Monto",
      width: 130,
      valueFormatter: ({ value }) =>
        value != null ? value.toLocaleString() : "0",
    },
    {
      field: "saldoRestante",
      headerName: "Saldo",
      width: 130,
      valueFormatter: ({ value }) =>
        value != null ? value.toLocaleString() : "0",
    },
  ];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        Cobros — Factura #{factura.numeroFactura}
      </DialogTitle>

      <DialogContent>
        <Box mt={2}>
          <DataGrid
            rows={factura.pagos || []}
            columns={columns}
            autoHeight
            getRowId={(row) => row.idPagoFactura}
            pageSizeOptions={[5]}
          />
        </Box>

        <Box mt={2} display="flex" justifyContent="flex-end">
          <Button
            variant="contained"
            onClick={async () => {
              const totalPagado =
                factura.pagos.reduce(
                  (acc, p) => acc + p.montoPagado,
                  0
                ) || 0;

              const saldo =
                factura.montoTotal - totalPagado;

              await createPagoFactura({
                facturaId: factura.idFactura,
                fecha: new Date(),
                montoPagado: saldo,
                saldoRestante: 0,
              });

              reload();
              onClose();
            }}
          >
            Pagar todo
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
