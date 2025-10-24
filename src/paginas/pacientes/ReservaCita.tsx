export default function ReservaCita() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-800 via-purple-700 to-indigo-600 flex flex-col items-center justify-center text-white">
      <h1 className="text-3xl font-bold mb-6">Reserva tu Cita</h1>
      <form className="bg-white/10 p-6 rounded-lg shadow-md w-full max-w-md backdrop-blur-md">
        <input
          type="text"
          placeholder="Nombre del paciente"
          className="border-none bg-white/20 text-white placeholder-white/70 rounded-md p-3 w-full mb-4"
        />
        <input
          type="email"
          placeholder="Correo electrónico"
          className="border-none bg-white/20 text-white placeholder-white/70 rounded-md p-3 w-full mb-4"
        />
        <input
          type="date"
          className="border-none bg-white/20 text-white rounded-md p-3 w-full mb-4"
        />
        <button className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white w-full py-2 rounded-md hover:opacity-90 transition">
          Reservar
        </button>
      </form>
    </div>
  );
}
