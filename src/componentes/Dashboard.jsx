// Componente que muestra estadísticas generales del sistema
function Dashboard({ totalProductos, totalConsultas }) {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        marginBottom: "25px",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
          width: "220px",
          textAlign: "center",
        }}
      >
        <h3 style={{ margin: 0 }}>📦 Productos</h3>

        <h1 style={{ color: "#0d6efd", margin: "15px 0" }}>
          {totalProductos}
        </h1>

        <p style={{ color: "gray" }}>
          Registrados
        </p>
      </div>

      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
          width: "220px",
          textAlign: "center",
        }}
      >
        <h3 style={{ margin: 0 }}>🔍 Consultas</h3>

        <h1 style={{ color: "#198754", margin: "15px 0" }}>
          {totalConsultas}
        </h1>

        <p style={{ color: "gray" }}>
          Realizadas
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
