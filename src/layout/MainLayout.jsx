import {
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Button,
  IconButton,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import BuildIcon from "@mui/icons-material/Build";
import InventoryIcon from "@mui/icons-material/Inventory";
import LayersIcon from "@mui/icons-material/Layers";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AssessmentIcon from "@mui/icons-material/Assessment";
import HandymanIcon from "@mui/icons-material/Handyman";
import DescriptionIcon from "@mui/icons-material/Description";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";

import { Link, useLocation } from "react-router-dom";

const drawerWidth = 280;

const menuItems = [
  { text: "Inicio", icon: <DashboardIcon />, path: "/" },

  { text: "Gestión de obras", icon: <BuildIcon /> },
  { text: "Obras", path: "/obras" },
  { text: "Constructoras", path: "/constructoras" },
  { text: "Contratistas", path: "/contratistas" },
  { text: "Fiscales", path: "/fiscales" },

  { text: "Avances en obras", icon: <LayersIcon /> },
  { text: "Etapas de pintura", path: "/etapas" },
  { text: "Avances", path: "/avances" },

  { text: "Gestión de materiales", icon: <InventoryIcon /> },
  { text: "Materiales", path: "/materiales" },
  { text: "Uso de materiales", path: "/usoMateriales" },

  { text: "Compras y proveedores", icon: <ShoppingCartIcon /> },
  { text: "Proveedores", path: "/proveedores" },
  { text: "Compras", path: "/compras" },

  { text: "Reportes generales", icon: <AssessmentIcon />, path: "/reportesPage" },

  { text: "Gestión de herramientas", icon: <HandymanIcon /> },
  { text: "Herramientas", path: "/herramientas" },
  { text: "Herramientas personales", path: "/herramientaspersonales" },
  { text: "Movimientos de herramientas", path: "/movimientos-herramientas" },

  { text: "Notas internas y traslados", icon: <DescriptionIcon /> },
  { text: "Choferes", path: "/choferes" },
  { text: "Notas internas", path: "/notas-internas" },

  { text: "Finanzas", icon: <AccountBalanceIcon /> },
  { text: "Producción", path: "/produccion" },
  { text: "Pago a contratistas", path: "/pagos-contratistas" },
  { text: "Facturas", path: "/facturas" },
  { text: "Cuentas pendientes", path: "/cuentas-por-pagar" },
  { text: "Movimientos financieros", path: "/movimientos-financieros" },
];

export default function MainLayout({ children, mode, setMode }) {
  const location = useLocation();

  // 👤 usuario guardado al hacer login
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  const logout = () => {
    localStorage.removeItem("usuario");
    window.location.href = "/login";
  };

  const isDark = mode === "dark";

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      {/* 🔹 APP BAR */}
      <AppBar
        position="fixed"
        sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
         <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <img
            src="/logo.png"
            style={{
              height: 57,
              objectFit: "contain",
            }}
          />
       <Typography variant="h6" sx={{ fontWeight: 600 }}>
        Sistema de Gestión 
      </Typography>

          
        </Box>


          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <IconButton
              color="inherit"
              onClick={() => setMode(isDark ? "light" : "dark")}
            >
              {isDark ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>

            <Typography variant="body2">
              {usuario ? `Hola, ${usuario.nombreUsuario}` : ""}
            </Typography>

            <Button color="inherit" onClick={logout}>
              Salir
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* 🔹 DRAWER */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
      >
        <Toolbar />
        <List>
          {menuItems.map((item) =>
            item.path ? (
              <ListItemButton
                key={item.text}
                component={Link}
                to={item.path}
                selected={location.pathname === item.path}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            ) : (
              <ListItemText
                key={item.text}
                primary={item.text}
                sx={{ pl: 3, pt: 2, fontWeight: "bold", opacity: 0.7 }}
              />
            )
          )}
        </List>
      </Drawer>

      {/* 🔹 MAIN CONTENT */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          bgcolor: "background.default",
        }}
      >
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
}
