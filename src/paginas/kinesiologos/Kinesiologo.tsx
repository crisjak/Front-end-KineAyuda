import { motion } from "framer-motion";
import { FaMoneyBillWave, FaHome, FaCalendarCheck, FaUserMd } from "react-icons/fa";

export default function Kinesiologo() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-800 via-purple-700 to-indigo-600 text-white flex flex-col items-center px-6 pt-24 md:pt-16 pb-16 text-center">

            {/* TÍTULO */}
            <motion.h1
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-white to-purple-300 leading-snug mb-6"
            >
                ¿Eres Kinesiólogo?
            </motion.h1>

            {/* DESCRIPCIÓN */}
            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="max-w-2xl text-base sm:text-lg mb-12 text-white/90"
            >
                Únete a <span className="font-semibold text-white">KineAyuda</span> y forma parte de la red que conecta a profesionales de la salud con pacientes que buscan atención kinésica de calidad.
                Ofrece tus servicios, administra tus citas y genera ingresos desde cualquier lugar 🌍.
            </motion.p>

            {/* BENEFICIOS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl w-full">
                {[
                    {
                        icon: <FaMoneyBillWave size={36} />,
                        titulo: "Aumenta tus ingresos",
                        desc: "Llega a nuevos pacientes y trabaja más horas desde donde estés.",
                    },
                    {
                        icon: <FaHome size={36} />,
                        titulo: "Atiende desde casa",
                        desc: "Consulta online o presencial según tus tiempos y disponibilidad.",
                    },
                    {
                        icon: <FaCalendarCheck size={36} />,
                        titulo: "Gestión de citas",
                        desc: "Administra fácilmente tus horarios y reservas en un solo lugar.",
                    },
                    {
                        icon: <FaUserMd size={36} />,
                        titulo: "Presencia profesional",
                        desc: "Crea tu perfil, muestra tus especialidades y gana visibilidad.",
                    },
                ].map((item, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                        className="bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-lg text-center hover:scale-105 transition transform"
                    >
                        <div className="mb-4 flex justify-center text-blue-200">
                            {item.icon}
                        </div>
                        <h3 className="text-lg sm:text-xl font-semibold mb-2">{item.titulo}</h3>
                        <p className="text-sm opacity-90">{item.desc}</p>
                    </motion.div>
                ))}
            </div>

            {/* CTA FINAL */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mt-16"
            >
                <p className="text-base sm:text-lg mb-6">
                    Sé parte de la nueva generación de kinesiólogos digitales 💪.
                </p>
                <a
                    href="/suscripcion"
                    className="bg-gradient-to-r from-green-400 to-emerald-500 text-white px-8 py-3 rounded-lg font-semibold hover:scale-105 transition-transform duration-300"
                >
                    Quiero Unirme
                </a>
            </motion.div>
        </div>
    );
}
