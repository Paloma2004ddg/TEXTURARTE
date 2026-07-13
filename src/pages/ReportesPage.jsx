import { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  MenuItem,
  Grid,
  Button,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import {
  getCompras,
  getUsoMateriales,
  getProveedores,
  getObras,
  getMateriales,
} from "../services/reporteService";

export default function ReportesPage() {
  const [compras, setCompras] = useState([]);
  const [usos, setUsos] = useState([]);
  const [proveedores, setProveedores] = useState([]);
  const [obras, setObras] = useState([]);
  const [materiales, setMateriales] = useState([]);

  const [filtros, setFiltros] = useState({
    desde: "",
    hasta: "",
    proveedorId: "",
    obraId: "",
  });

  useEffect(() => {
    Promise.all([
      getCompras(),
      getUsoMateriales(),
      getProveedores(),
      getObras(),
      getMateriales(),
    ]).then(([c, u, p, o, m]) => {
      setCompras(c.data);
      setUsos(u.data);
      setProveedores(p.data);
      setObras(o.data);
      setMateriales(m.data);
    });
  }, []);

  // 🔹 FILTROS
  const comprasFiltradas = compras.filter((c) => {
    if (filtros.proveedorId && c.proveedorId !== filtros.proveedorId)
      return false;
    if (filtros.desde && c.fecha < filtros.desde) return false;
    if (filtros.hasta && c.fecha > filtros.hasta) return false;
    return true;
  });

  const usoFiltrado = usos.filter((u) => {
    if (filtros.obraId && u.obraId !== filtros.obraId) return false;
    if (filtros.desde && u.fecha < filtros.desde) return false;
    if (filtros.hasta && u.fecha > filtros.hasta) return false;
    return true;
  });

  // 1️⃣ TOTAL COMPRADO POR PROVEEDOR
  const totalPorProveedor = proveedores.map((p) => {
    const total = comprasFiltradas
      .filter((c) => c.proveedorId === p.idProveedor)
      .reduce((sum, c) => sum + Number(c.total), 0);

    return {
      id: p.idProveedor,
      proveedor: p.nombre,
      total,
    };
  });

  // 2️⃣ MATERIALES MÁS COMPRADOS
  const materialCompras = {};
  compras.forEach((c) =>
    c.detalles?.forEach((d) => {
      materialCompras[d.materialNombre] =
        (materialCompras[d.materialNombre] || 0) + Number(d.cantidad);
    })
  );

  const materialesMasComprados = Object.entries(materialCompras).map(
    ([nombre, cantidad], i) => ({
      id: i,
      material: nombre,
      cantidad,
    })
  );

  // 3️⃣ USO DE MATERIALES POR OBRA
  const usoPorObra = obras.map((o) => {
    const total = usoFiltrado
      .filter((u) => u.obraId === o.idObra)
      .reduce((sum, u) => sum + Number(u.cantidadUsada), 0);

    return {
      id: o.idObra,
      obra: o.nombre,
      total,
    };
  });

  // 📄 PDF - COMPRAS POR PROVEEDOR
  const exportarPDFCompras = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Reporte - Total comprado por proveedor", 14, 20);

    autoTable(doc, {
      startY: 30,
      head: [["Proveedor", "Total"]],
      body: totalPorProveedor.map((r) => [
        r.proveedor,
        `Gs. ${r.total.toLocaleString()}`,
      ]),
    });

    doc.save("reporte_compras_por_proveedor.pdf");
  };

  // 📄 PDF - USO POR OBRA
  const exportarPDFUsoPorObra = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Reporte - Uso de materiales por obra", 14, 20);

    autoTable(doc, {
      startY: 30,
      head: [["Obra", "Cantidad usada"]],
      body: usoPorObra.map((r) => [
        r.obra,
        r.total.toLocaleString(),
      ]),
    });

    doc.save("reporte_uso_por_obra.pdf");
  };

  return (
    <Box p={3}>
      <Paper
        elevation={2}
        sx={{
          p: 3,
          borderRadius: 3,
          backgroundColor: "background.paper",
          boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
        }}
      >
        {/* Header visual igual a los otros */}
        <Box mb={3}>
          <Typography variant="h6">Reportes</Typography>
          <Typography variant="body2" color="text.secondary">
            Análisis de compras y uso de materiales
          </Typography>
        </Box>

        {/* 🔹 FILTROS */}
        <Paper sx={{ p: 2, mb: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={3}>
              <TextField
                type="date"
                label="Desde"
                InputLabelProps={{ shrink: true }}
                fullWidth
                value={filtros.desde}
                onChange={(e) =>
                  setFiltros({ ...filtros, desde: e.target.value })
                }
              />
            </Grid>

            <Grid item xs={12} md={3}>
              <TextField
                type="date"
                label="Hasta"
                InputLabelProps={{ shrink: true }}
                fullWidth
                value={filtros.hasta}
                onChange={(e) =>
                  setFiltros({ ...filtros, hasta: e.target.value })
                }
              />
            </Grid>

            <Grid item xs={12} md={3}>
              <TextField
                select
                label="Proveedor"
                fullWidth
                value={filtros.proveedorId}
                onChange={(e) =>
                  setFiltros({
                    ...filtros,
                    proveedorId: Number(e.target.value),
                  })
                }
              >
                <MenuItem value="">Todos</MenuItem>
                {proveedores.map((p) => (
                  <MenuItem key={p.idProveedor} value={p.idProveedor}>
                    {p.nombre}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12} md={3}>
              <Button
                variant="contained"
                color="secondary"
                fullWidth
                sx={{ height: "56px", mb: 1 }}
                onClick={exportarPDFCompras}
              >
                PDF compras por proveedor
              </Button>

              <Button
                variant="outlined"
                color="secondary"
                fullWidth
                sx={{ height: "56px" }}
                onClick={exportarPDFUsoPorObra}
              >
                PDF uso por obra
              </Button>
            </Grid>
          </Grid>
        </Paper>

        {/* 🔹 REPORTE 1 */}
        <Paper sx={{ p: 2, mb: 3 }}>
          <Typography variant="h6">
            Total comprado por proveedor
          </Typography>
          <DataGrid
            rows={totalPorProveedor}
            getRowId={(row) => row.id ?? row.proveedor}
            columns={[
              { field: "proveedor", headerName: "Proveedor", flex: 1 },
              { field: "total", headerName: "Total", width: 150 },
            ]}
            autoHeight
          />
        </Paper>

        {/* 🔹 REPORTE 2 */}
        <Paper sx={{ p: 2, mb: 3 }}>
          <Typography variant="h6">Materiales más comprados</Typography>
          <DataGrid
            rows={materialesMasComprados}
            columns={[
              { field: "material", headerName: "Material", flex: 1 },
              { field: "cantidad", headerName: "Cantidad", width: 150 },
            ]}
            autoHeight
          />
        </Paper>

        {/* 🔹 REPORTE 3 */}
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6">Uso de materiales por obra</Typography>
          <DataGrid
            rows={usoPorObra}
            columns={[
              { field: "obra", headerName: "Obra", flex: 1 },
              { field: "total", headerName: "Cantidad usada", width: 180 },
            ]}
            autoHeight
          />
        </Paper>
      </Paper>
    </Box>
  );
}
