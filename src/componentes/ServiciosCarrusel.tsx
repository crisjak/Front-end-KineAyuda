import { useState, useEffect } from "react";
import { FaArrowLeft, FaArrowRight, FaDumbbell, FaLungs, FaRunning, FaUserMd } from "react-icons/fa";

const servicios = [
  { icon: <FaRunning size={40} />, titulo: "Rehabilitación Deportiva", descripcion: "Recupera tu movilidad y rendimiento óptimo." },
  { icon: <FaLungs size={40} />, titulo: "Kinesiología Respiratoria", descripcion: "Fortalece tu función pulmonar con terapias especializadas." },
  { icon: <FaUserMd size={40} />, titulo: "Atención a Domicilio", descripcion: "Tratamientos personalizados en la comodidad de tu hogar." },
  { icon: <FaDumbbell size={40} />, titulo: "Terapia Postural", descripcion: "Mejora tu postura y alivia dolores musculares." },
];

export default function ServiciosCarrusel() {
  const [index, setIndex] = useState(0);
  const siguiente = () => setIndex((prev) => (prev + 1) % servicios.length);
  const anterior = () => setIndex((prev) => (prev - 1 + servicios.length) % servicios.length);

  useEffect(() => {
    const intervalo = setInterval(siguiente, 5000);
    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="relative flex justify-center items-center h-[400px] perspective-1000">
      <button onClick={anterior} className="absolute left-10 text-3xl hover:text-gray-300 z-10">
        <FaArrowLeft />
      </button>

      <div className="relative flex justify-center items-center w-full max-w-5xl">
        {servicios.map((serv, i) => {
          const offset = (i - index + servicios.length) % servicios.length;
          let transform = "";
          let opacity = 1;
          let zIndex = 1;
          let scale = 1;

          if (offset === 0) {
            transform = "translateX(0px) translateZ(100px)";
            zIndex = 10;
            scale = 1.1;
          } else if (offset === 1) {
            transform = "translateX(250px) translateZ(-80px)";
            opacity = 0.7;
            scale = 0.9;
          } else if (offset === servicios.length - 1) {
            transform = "translateX(-250px) translateZ(-80px)";
            opacity = 0.7;
            scale = 0.9;
          } else {
            opacity = 0;
          }

          return (
            <div
              key={i}
              style={{
                transform,
                opacity,
                zIndex,
                scale,
                transition: "all 0.8s ease",
              }}
              className="absolute bg-white/10 backdrop-blur-md text-white p-10 rounded-2xl shadow-lg w-[260px] flex flex-col items-center text-center"
            >
              {serv.icon}
              <h3 className="text-xl font-semibold mt-4 mb-2">{serv.titulo}</h3>
              <p className="text-sm opacity-90">{serv.descripcion}</p>
            </div>
          );
        })}
      </div>

      <button onClick={siguiente} className="absolute right-10 text-3xl hover:text-gray-300 z-10">
        <FaArrowRight />
      </button>
    </div>
  );
}
