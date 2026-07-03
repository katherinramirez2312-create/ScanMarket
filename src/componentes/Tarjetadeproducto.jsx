// Componente que muestra la información del producto consultado
function TarjetaProducto({ producto }) {
  if (!producto) return null;

  return (
    <div
      style={{
        border: "2px solid #0d6efd",
        borderRadius: "12px",
        backgroundColor: "white",
        padding: "25px",
        marginTop: "20px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        textAlign: "center"
      }}
    >
      <img
        src={producto.imagen}
        alt={producto.nombre}
        style={{
          width: "180px",
          height: "180px",
          objectFit: "contain",
          marginBottom: "15px"
        }}
      />

      <h2 style={{ color: "#0d6efd" }}>
        📦 {producto.nombre}
      </h2>

      <p>
        <strong>💲 Precio:</strong> {producto.precio}
      </p>

      <p>
        <strong>📅 Fecha de vencimiento:</strong> {producto.vencimiento}
      </p>

      <p>
        <strong>📦 Disponibilidad:</strong>{" "}
        <span
          style={{
            backgroundColor:
              producto.disponibilidad === "Disponible"
                ? "#d4edda"
                : "#f8d7da",
            color:
              producto.disponibilidad === "Disponible"
                ? "#155724"
                : "#721c24",
            padding: "6px 12px",
            borderRadius: "20px",
            fontWeight: "bold"
          }}
        >
          {producto.disponibilidad}
        </span>
      </p>
    </div>
  );
}

export default TarjetaProducto;