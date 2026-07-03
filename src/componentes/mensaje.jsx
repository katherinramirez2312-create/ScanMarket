// Componente que muestra mensajes de éxito o error
function Mensaje({ mensaje }) {
  if (!mensaje) return null;

  return (
    <div
      style={{
        backgroundColor: mensaje.includes("✅") ? "#d4edda" : "#f8d7da",
        color: mensaje.includes("✅") ? "#155724" : "#721c24",
        padding: "12px",
        borderRadius: "8px",
        marginBottom: "20px",
        textAlign: "center",
        fontWeight: "bold"
      }}
    >
      {mensaje}
    </div>
  );
}

export default Mensaje;
