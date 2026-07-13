// src/App.js
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layout/MainLayout";

// páginas
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import ObrasPage from "./pages/ObrasPage";
import ConstructorasPage from "./pages/ConstructorasPage";
import ContratistasPage from "./pages/ContratistasPage";
import FiscalesPage from "./pages/FiscalesPage";
import EtapasPage from "./pages/EtapasPage";
import AvancesPage from "./pages/AvancesPage";
import MaterialesPage from "./pages/MaterialesPage";
import ProveedoresPage from "./pages/ProveedoresPage";
import ComprasPage from "./pages/ComprasPage";
import UsoMaterialesPage from "./pages/UsoMaterialesPage";
import ReportesPage from "./pages/ReportesPage";
import HerramientasPage from "./pages/HerramientasPage";
import HerramientasPersonalesPage from "./pages/HerramientasPersonalesPage";
import MovimientosHerramientasPage from "./pages/MovimientosHerramientasPage";
import ChoferesPage from "./pages/ChoferesPage";
import NotasInternasPage from "./pages/NotasInternasPage";
import ProduccionPage from "./pages/ProduccionPage";
import PagosContratistasPage from "./pages/PagoContratistaPage";
import FacturasPage from "./pages/FacturasPage";
import CuentasPorPagarPage from "./pages/CuentasPorPagarPage";
import MovimientosFinancierosPage from "./pages/MovimientosFinancierosPage";
import NotFoundPage from "./pages/NotFoundPage";

import ProtectedRoute from "./routes/ProtectedRoute";

function App({ mode, setMode }) {
  return (
    <BrowserRouter>
      <Routes>
        {/* 🔐 LOGIN SIN LAYOUT */}
        <Route path="/login" element={<LoginPage />} />

        {/* 🔒 SISTEMA PROTEGIDO */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <MainLayout mode={mode} setMode={setMode}>
                <Routes>
                  <Route path="/" element={<DashboardPage />} />
                  <Route path="/obras" element={<ObrasPage />} />
                  <Route path="/constructoras" element={<ConstructorasPage />} />
                  <Route path="/contratistas" element={<ContratistasPage />} />
                  <Route path="/fiscales" element={<FiscalesPage />} />
                  <Route path="/etapas" element={<EtapasPage />} />
                  <Route path="/avances" element={<AvancesPage />} />
                  <Route path="/materiales" element={<MaterialesPage />} />
                  <Route path="/proveedores" element={<ProveedoresPage />} />
                  <Route path="/compras" element={<ComprasPage />} />
                  <Route path="/usoMateriales" element={<UsoMaterialesPage />} />
                  <Route path="/reportesPage" element={<ReportesPage />} />
                  <Route path="/herramientas" element={<HerramientasPage />} />
                  <Route
                    path="/herramientaspersonales"
                    element={<HerramientasPersonalesPage />}
                  />
                  <Route
                    path="/movimientos-herramientas"
                    element={<MovimientosHerramientasPage />}
                  />
                  <Route path="/choferes" element={<ChoferesPage />} />
                  <Route path="/notas-internas" element={<NotasInternasPage />} />
                  <Route path="/produccion" element={<ProduccionPage />} />
                  <Route
                    path="/pagos-contratistas"
                    element={<PagosContratistasPage />}
                  />
                  <Route path="/facturas" element={<FacturasPage />} />
                  <Route
                    path="/cuentas-por-pagar"
                    element={<CuentasPorPagarPage />}
                  />
                  <Route
                    path="/movimientos-financieros"
                    element={<MovimientosFinancierosPage />}
                  />

                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </MainLayout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
