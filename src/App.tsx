import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import BarraLateral from "./componentes/BarraLateral";
import Inicio from "./paginas/publicas/Inicio";
import Contacto from "./paginas/publicas/Contacto";
import Nosotros from "./paginas/publicas/Nosotros";
import ReservaCita from "./paginas/pacientes/ReservaCita";
import LoginKine from "./paginas/kinesiologos/LoginKine";
import SuscripcionPago from "./paginas/kinesiologos/SuscripcionPago";
import Kinesiologo from "./paginas/kinesiologos/Kinesiologo";

export default function App() {
  return (
    <Router>
      <div className="flex flex-col md:flex-row min-h-screen bg-gradient-to-br from-indigo-800 via-purple-700 to-indigo-600 text-white overflow-hidden">
        {/* Barra lateral fija */}
        <div className="w-64 flex-shrink-0">
          <BarraLateral />
        </div>

        {/* Contenido con scroll independiente */}
        <div className="flex-1 overflow-y-auto bg-gradient-to-br from-indigo-800 via-purple-700 to-indigo-600">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/reservar" element={<ReservaCita />} />
            <Route path="/kinesiologo" element={<Kinesiologo />} />
            <Route path="/loginkine" element={<LoginKine />} />
            <Route path="/suscripcion" element={<SuscripcionPago />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
