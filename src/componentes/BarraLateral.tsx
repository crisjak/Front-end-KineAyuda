import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaUserMd,
  FaCalendarAlt,
  FaEnvelope,
  FaInfoCircle,
  FaBars,
} from "react-icons/fa";
import logo from "../assets/img/logo.png";

export default function BarraLateral() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { path: "/", label: "Inicio", icon: <FaHome /> },
    { path: "/reservar", label: "Reservar Cita", icon: <FaCalendarAlt /> },
    { path: "/kinesiologo", label: "Kinesiólogo", icon: <FaUserMd /> },
    { path: "/contacto", label: "Contacto", icon: <FaEnvelope /> },
    { path: "/nosotros", label: "Nosotros", icon: <FaInfoCircle /> },
  ];

  return (
    <>
      {/* 🔹 Encabezado móvil */}
      <div className="md:hidden bg-gradient-to-r from-indigo-800 via-purple-700 to-indigo-600 text-white flex justify-between items-center p-4 fixed w-full z-50 shadow-md">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2 transition-transform hover:scale-105"
        >
          <img src={logo} alt="KineAyuda" className="w-12 h-12" />
          <h1 className="text-2xl font-extrabold">KineAyuda</h1>
        </Link>

        <button onClick={() => setOpen(!open)}>
          <FaBars size={26} />
        </button>
      </div>

      {/* 🔹 Sidebar */}
      <div
        className={`fixed top-16 left-0 h-[calc(100%-4rem)] w-64 bg-gradient-to-b from-indigo-800 via-purple-700 to-indigo-600 text-white transform ${
          open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } transition-transform duration-300 z-40 md:top-0 md:h-full md:relative md:flex md:flex-col md:translate-x-0`}
      >
        {/* 🔸 Logo + nombre (solo visible en escritorio) */}
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="hidden md:flex flex-col items-center mt-6 group cursor-pointer transition-transform duration-300 hover:scale-105"
        >
          <div className="flex flex-col items-center -space-y-1">
            <img
              src={logo}
              alt="KineAyuda Logo"
              className="w-28 h-28 mb-1 transition-transform duration-300 group-hover:scale-110"
            />
            <h1 className="text-lg font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-300 via-white to-purple-300">
              KineAyuda
            </h1>
          </div>
        </Link>

        {/* 🔸 Menú de navegación */}
        <nav className="flex flex-col gap-3 px-4 mt-6">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 p-2 rounded-lg transition-all duration-300 hover:bg-white/20"
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
