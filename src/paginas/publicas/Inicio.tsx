import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import ServiciosCarrusel from "../../componentes/ServiciosCarrusel";

const slides = [
    { titulo: "Reserva tu cita fácilmente", descripcion: "Agenda tu atención desde casa en segundos." },
    { titulo: "Profesionales certificados", descripcion: "Kinesiólogos verificados para tu seguridad." },
    { titulo: "Atención en línea o presencial", descripcion: "Tú eliges la forma más cómoda para ti." },
    { titulo: "Crecemos contigo", descripcion: "Conectamos bienestar, tecnología y salud." },
];

export default function Inicio() {
    const [index, setIndex] = useState(0);
    const siguiente = () => setIndex((prev) => (prev + 1) % slides.length);
    const anterior = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);

    useEffect(() => {
        const intervalo = setInterval(siguiente, 6000);
        return () => clearInterval(intervalo);
    }, []);

    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-indigo-800 via-purple-700 to-indigo-600 text-white overflow-y-auto">
            {/* HERO */}
            <section className="relative h-[90vh] flex flex-col justify-center items-center text-center">
                <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
                    Bienvenido a{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-200">
                        KineAyuda
                    </span>
                </h1>

                {/* Carrusel de mensajes */}
                <div className="relative w-full max-w-3xl px-10">
                    <button
                        onClick={anterior}
                        className="absolute left-0 text-3xl top-1/2 -translate-y-1/2 hover:text-gray-300"
                    >
                        <FaArrowLeft />
                    </button>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -30 }}
                            transition={{ duration: 0.6 }}
                            className="px-6"
                        >
                            <h2 className="text-2xl font-semibold mb-2">
                                {slides[index].titulo}
                            </h2>
                            <p className="text-lg opacity-90">{slides[index].descripcion}</p>
                        </motion.div>
                    </AnimatePresence>

                    <button
                        onClick={siguiente}
                        className="absolute right-0 text-3xl top-1/2 -translate-y-1/2 hover:text-gray-300"
                    >
                        <FaArrowRight />
                    </button>
                </div>
            </section>

            {/* NUESTROS SERVICIOS */}
            <section className="py-16 text-center">
                <h2 className="text-3xl font-bold mb-10">Nuestros Servicios</h2>
                <ServiciosCarrusel />
            </section>

            {/* ERES KINESIÓLOGO */}
            <section className="w-full py-16 flex flex-col items-center justify-center bg-gradient-to-br from-indigo-800 via-purple-700 to-indigo-600 text-white text-center px-6 md:px-12 rounded-2xl mt-10">
                <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-white to-purple-300">
                    ¿Eres Kinesiólogo?
                </h2>
                <p className="max-w-2xl mx-auto mb-8 text-sm sm:text-base md:text-lg leading-relaxed">
                    Únete a <span className="font-semibold text-white">KineAyuda</span> y forma parte de la red que conecta a profesionales
                    de la salud con pacientes que buscan atención kinésica de calidad.
                    Ofrece tus servicios, administra tus citas y genera ingresos desde cualquier lugar 🌍.
                </p>
                <a
                    href="/kinesiologo"
                    className="bg-gradient-to-r from-green-400 to-emerald-500 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition"
                >
                    Más información
                </a>
            </section>



            {/* REDES SOCIALES */}
            <section className="py-10 text-center bg-white/10 backdrop-blur-md">
                <h2 className="text-2xl font-semibold mb-4">
                    Síguenos en nuestras redes sociales
                </h2>
                <div className="flex justify-center gap-6 text-3xl">
                    <a href="#" className="hover:text-blue-400"><i className="fab fa-facebook"></i></a>
                    <a href="#" className="hover:text-pink-400"><i className="fab fa-instagram"></i></a>
                    <a href="#" className="hover:text-blue-300"><i className="fab fa-twitter"></i></a>
                    <a href="#" className="hover:text-black"><i className="fab fa-tiktok"></i></a>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="text-center py-4 bg-slate-900 text-white/70 text-sm">
                © 2025 KineAyuda — Todos los derechos reservados.
            </footer>
        </div>
    );
}
