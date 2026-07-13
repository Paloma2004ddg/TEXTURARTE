// src/pages/DashboardPage.jsx
import { Box, Typography, Paper, Stack } from "@mui/material";
import BusinessIcon from "@mui/icons-material/Business";
import EngineeringIcon from "@mui/icons-material/Engineering";
import InventoryIcon from "@mui/icons-material/Inventory";
import HandymanIcon from "@mui/icons-material/Handyman";
import AssessmentIcon from "@mui/icons-material/Assessment";

const sections = [
  {
    title: "Gestión de obras",
    description:
      "Administrá las obras, constructoras, fiscales y contratistas desde un solo lugar.",
    icon: <BusinessIcon sx={{ fontSize: 32 }} />,
  },
  {
    title: "Contratistas y personal",
    description:
      "Control del personal, especialidades y asignaciones en las obras.",
    icon: <EngineeringIcon sx={{ fontSize: 32 }} />,
  },
  {
    title: "Materiales",
    description:
      "Registro de materiales, uso en obras y control de stock.",
    icon: <InventoryIcon sx={{ fontSize: 32 }} />,
  },
  {
    title: "Herramientas",
    description:
      "Gestión de herramientas, movimientos y responsables.",
    icon: <HandymanIcon sx={{ fontSize: 32 }} />,
  },
  {
    title: "Reportes y producción",
    description:
      "Visualización de reportes generales y seguimiento de producción.",
    icon: <AssessmentIcon sx={{ fontSize: 32 }} />,
  },
];

function SectionCard({ icon, title, description }) {
  return (
    <Paper
      sx={{
        width: "100%",
        maxWidth: 720,
        p: 3,
        display: "flex",
        alignItems: "center",
        gap: 3,
      }}
    >
      <Box
        sx={{
          width: 56,
          height: 56,
          borderRadius: "50%",
          bgcolor: "primary.main",
          color: "primary.contrastText",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {icon}
      </Box>

      <Box textAlign="left">
        <Typography variant="h6">{title}</Typography>
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      </Box>
    </Paper>
  );
}

export default function DashboardPage() {
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* TÍTULO */}
      <Box textAlign="center" mb={5}>
        <Typography variant="h4" fontWeight={700}>
          Bienvenido al sistema Texturarte
        </Typography>
        <Typography color="text.secondary" mt={1}>
          Panel principal de administración y control del sistema
        </Typography>
      </Box>

      {/* CARDS CENTRADAS */}
      <Stack spacing={3} width="100%" alignItems="center">
        {sections.map((sec) => (
          <SectionCard
            key={sec.title}
            icon={sec.icon}
            title={sec.title}
            description={sec.description}
          />
        ))}
      </Stack>
    </Box>
  );
}
