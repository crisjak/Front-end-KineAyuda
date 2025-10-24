import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const slides = [
    {
        id: 1,
        title: "Bienvenido a KineAyuda",
        subtitle: "Tu bienestar, nuestra prioridad.",
        color: "from-indigo-800 via-purple-700 to-blue-600",
    },
    {
        id: 2,
        title: "Profesionales de confianza",
        subtitle: "Encuentra kinesiólogos certificados cerca de ti.",
        color: "from-blue-700 via-indigo-700 to-purple-600",
    },
    {
        id: 3,
        title: "Reserva tu cita fácilmente",
        subtitle: "Tu recuperación comienza con un clic.",
        color: "from-purple-700 via-indigo-600 to-blue-500",
    },
];

export default function HeroConCarrusel() {
    const [index, setIndex] = useState(0);
    const nextSlide = () => setIndex((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);

    return (
        <div className="relative w-full h-[90vh] overflow-hidden">
            <AnimatePresence mode="wait">
                <motion.div
                    key={slides[index].id}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.6 }}
                    className={`absolute inset-0 flex flex-col justify-center items-center text-center text-white bg-gradient-to-br ${slides[index].color}`}
                >
                    <h1 className="text-5xl font-extrabold mb-4 drop-shadow-lg">{slides[index].title}</h1>
                    <p className="text-lg opacity-90">{slides[index].subtitle}</p>
                </motion.div>
            </AnimatePresence>

            {/* Botones */}
            <button
                onClick={prevSlide}
                className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/20 p-3 rounded-full hover:bg-white/40 transition"
            >
                <FaArrowLeft className="text-white text-xl" />
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/20 p-3 rounded-full hover:bg-white/40 transition"
            >
                <FaArrowRight className="text-white text-xl" />
            </button>
        </div>
    );
}
