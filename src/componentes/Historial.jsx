// Componente que muestra el historial de consultas realizadas
function Historial({ historial = [] }) {
  return (
    <>
      <h2
        style={{
          color: "#0d6efd",
          marginTop: "35px",
          marginBottom: "15px",
          textAlign: "center",
          fontSize: "28px"
        }}
      >
        📋 Historial de Consultas
      </h2>

      <table
        style={{
          width: "100%",
          backgroundColor: "white",
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          borderCollapse: "collapse"
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#0d6efd", color: "white" }}>
            <th style={{ padding: "12px" }}>Producto</th>
            <th style={{ padding: "12px" }}>Código</th>
            <th style={{ padding: "12px" }}>📅 Fecha de consulta</th>
          </tr>
        </thead>

        <tbody>
          {(historial || []).map((item, index) => (
            <tr key={index}>
              <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                {item.nombre}
              </td>

              <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                {item.codigo}
              </td>

              <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                <div>{item.fecha}</div>
                <small style={{ color: "gray" }}>{item.hora}</small>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default Historial;
