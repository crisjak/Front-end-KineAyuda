export default function Contacto() {
    return (
        <div className="md:ml-64 p-10">
            <h1 className="text-5xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-white to-purple-300">
                Contacto
            </h1>

            <form className="max-w-lg mx-auto flex flex-col gap-4">
                <input type="text" placeholder="Nombre" className="border p-3 rounded-md w-full" />
                <input type="email" placeholder="Correo electrónico" className="border p-3 rounded-md w-full" />
                <textarea placeholder="Mensaje" rows={5} className="border p-3 rounded-md w-full" />
                <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2 rounded-md">
                    Enviar
                </button>
            </form>
        </div>
    );
}
