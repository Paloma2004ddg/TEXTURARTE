import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layout/MainLayout";

import DashboardPage from "./pages/DashboardPage";
import ObrasPage from "./pages/ObrasPage";
import AvancesPage from "./pages/AvancesPage";
import ConstructorasPage from "./pages/ConstructorasPage";
import FiscalesPage from "./pages/FiscalesPage"; 
import ContratistasPage from "./pages/ContratistasPage";
import MaterialesPage from "./pages/MaterialesPage";
import UsoMaterialesPage from "./pages/UsoMaterialesPage"
import ComprasPage from "./pages/ComprasPage";
import ProveedoresPage from "./pages/ProveedoresPage";
import HerramientasPage from "./pages/HerramientasPage";
import HerramientasPersonalesPage from "./pages/HerramientasPersonalesPage";
import EtapasPage from "../features/etapas/EtapasPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout principal */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/obras" element={<ObrasPage />} />
          <Route path="/avances" element={<AvancesPage />} />
          <Route path="/constructoras" element={<ConstructorasPage />} />
          <Route path="/contratistas" element={<ContratistasPage />} />
          <Route path="/fiscales" element={<FiscalesPage/>}/>
          <Route path="/materiales" element={<MaterialesPage />} />
          <Route path="/usoMateriales" element={<UsoMaterialesPage/>} />
          <Route path="/compras" element={<ComprasPage />} />
          <Route path="/proveedores" element={<ProveedoresPage />} />
          <Route path="/herramientas" element={<HerramientasPage />} />
          <Route
            path="/herramientas-personales"
            element={<HerramientasPersonalesPage />}
          />
          <Route path="/etapas" element={<EtapasPage />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
