import { motion } from "framer-motion";
import { FaCrown, FaCalendarAlt, FaCheckCircle } from "react-icons/fa";

export default function SuscripcionPago() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-800 via-purple-700 to-indigo-600 text-white flex flex-col items-center justify-center px-6 py-16 text-center">
            <motion.h1
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="text-5xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-white to-purple-300"
            >
                Plan de Suscripción
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="max-w-2xl text-lg mb-12"
            >
                Accede a todas las herramientas de KineAyuda: visibilidad profesional, gestión de citas, videollamadas y soporte exclusivo.
                Escoge el plan que más se adapte a ti:
            </motion.p>

            {/* PLANES */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl">
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-white/10 backdrop-blur-md p-10 rounded-2xl shadow-lg flex flex-col items-center"
                >
                    <FaCalendarAlt size={50} className="mb-4 text-blue-300" />
                    <h3 className="text-2xl font-bold mb-2">Plan Mensual</h3>
                    <p className="text-lg mb-4 opacity-80">$9.990 CLP / mes</p>
                    <ul className="text-left space-y-2 mb-6">
                        <li><FaCheckCircle className="inline text-green-400 mr-2" /> Perfil Profesional</li>
                        <li><FaCheckCircle className="inline text-green-400 mr-2" /> Gestión de Citas</li>
                        <li><FaCheckCircle className="inline text-green-400 mr-2" /> Soporte Prioritario</li>
                    </ul>
                    <a href="#" className="bg-gradient-to-r from-blue-400 to-purple-500 px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition">
                        Suscribirme ahora
                    </a>
                </motion.div>

                <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-white/10 backdrop-blur-md p-10 rounded-2xl shadow-lg flex flex-col items-center border border-yellow-300"
                >
                    <FaCrown size={50} className="mb-4 text-yellow-400" />
                    <h3 className="text-2xl font-bold mb-2">Plan Anual</h3>
                    <p className="text-lg mb-4 opacity-80">$99.990 CLP / año</p>
                    <ul className="text-left space-y-2 mb-6">
                        <li><FaCheckCircle className="inline text-green-400 mr-2" /> Todo el Plan Mensual</li>
                        <li><FaCheckCircle className="inline text-green-400 mr-2" /> 2 Meses Gratis</li>
                        <li><FaCheckCircle className="inline text-green-400 mr-2" /> Prioridad de Búsqueda</li>
                    </ul>
                    <a href="#" className="bg-gradient-to-r from-yellow-400 to-orange-500 px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition">
                        Suscribirme ahora
                    </a>
                </motion.div>
            </div>
        </div>
    );
}
