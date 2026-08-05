import { Link } from "react-router-dom";
import logo from "../imagenes/logo-scanmarket.png";

function Inicio() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#dbeafe,#eff6ff)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "50px",
          borderRadius: "20px",
          boxShadow: "0 10px 25px rgba(0,0,0,.15)",
          textAlign: "center",
          width: "500px",
        }}
      >
        <img
          src={logo}
          alt="ScanMarket"
          style={{ width: "220px", marginBottom: "20px" }}
        />

        <h1 style={{ color: "#1E3A8A" }}>
          Bienvenido a ScanMarket
        </h1>

        <p
          style={{
            color: "#555",
            marginBottom: "30px",
          }}
        >
          Sistema inteligente para consulta de productos
          mediante código de barras.
        </p>

        <Link to="/login">
          <button
            style={{
              background: "#2563EB",
              color: "white",
              border: "none",
              padding: "15px 35px",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "18px",
            }}
          >
            Iniciar sesión
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Inicio;
