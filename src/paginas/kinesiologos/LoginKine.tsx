import { motion } from "framer-motion";

export default function LoginKine() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-800 via-purple-700 to-indigo-600 text-white px-6">
            <motion.h1
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="text-5xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-white to-purple-300 text-center"
            >
                Ingreso de Kinesiólogos
            </motion.h1>

            <motion.form
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="bg-white/10 backdrop-blur-md p-10 rounded-2xl shadow-lg w-full max-w-md"
            >
                <div className="mb-6 text-left">
                    <label className="block text-sm font-semibold mb-2">Correo electrónico</label>
                    <input
                        type="email"
                        placeholder="tuemail@ejemplo.com"
                        className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                <div className="mb-8 text-left">
                    <label className="block text-sm font-semibold mb-2">Contraseña</label>
                    <input
                        type="password"
                        placeholder="********"
                        className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-400 to-purple-500 py-3 rounded-lg font-semibold hover:opacity-90 transition"
                >
                    Ingresar
                </button>

                <p className="mt-6 text-sm opacity-80 text-center">
                    ¿Aún no eres parte?{" "}
                    <a href="/kinesiologo" className="text-blue-300 hover:underline">
                        Más información
                    </a>
                </p>
            </motion.form>
        </div>
    );
}
