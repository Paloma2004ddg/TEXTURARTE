import {
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
} from "@mui/material";

export default function PagosCxpDialog({ open, onClose, cxp }) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        Pagos CXP #{cxp?.idCxp}
      </DialogTitle>

      <DialogContent>
        <Typography>
          (Acá después cargamos los pagos)
        </Typography>
      </DialogContent>
    </Dialog>
  );
}
