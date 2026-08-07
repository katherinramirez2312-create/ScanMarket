import logo from "../imagenes/logo-scanmarket.png";
import { FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function MenuPrincipal({ usuario, cerrarSesion }) {
  const navigate = useNavigate();
  return (
    <header
      style={{
        background: "linear-gradient(90deg, #1E3A8A, #2563EB)",
        padding: "20px 35px",
        borderRadius: "18px",
        marginBottom: "30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 8px 20px rgba(0,0,0,.20)",
      }}
    >
      {/* Logo */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <img
          src={logo}
          alt="ScanMarket"
          style={{
            width: "170px",
          }}
        />

        <div>
          <h2
            style={{
              color: "white",
              margin: 0,
              fontSize: "30px",
            }}
          >
            Sistema de Consulta
          </h2>

          <p
            style={{
              color: "#DBEAFE",
              marginTop: "5px",
              fontSize: "16px",
            }}
          >
            Escaneo inteligente de productos
          </p>
        </div>
      </div>

      {/* Usuario */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
        }}
      >
        {/* Avatar */}
        <FaUserCircle
          size={65}
          color="white"
        />

        <div
          style={{
            color: "white",
            textAlign: "left",
          }}
        >
          <h3
            style={{
              margin: 0,
            }}
          >
            👋 Bienvenido
          </h3>

          <p
            style={{
              margin: "4px 0",
              fontWeight: "bold",
              fontSize: "20px",
            }}
          >
            {usuario}
          </p>

          <span
            style={{
              background: "#22C55E",
              padding: "4px 10px",
              borderRadius: "20px",
              fontSize: "12px",
              fontWeight: "bold",
            }}
          >
            🟢 Sesión activa
          </span>
        </div>
<button
  onClick={() => navigate("/gestion-productos")}
  style={{
    backgroundColor: "#2563EB",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
  }}
>
  📦 Gestión de Productos
</button>
        <button
          onClick={cerrarSesion}
          style={{
            marginLeft: "15px",
            backgroundColor: "#EF4444",
            color: "white",
            border: "none",
            padding: "10px 18px",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          🚪 Cerrar sesión
        </button>
      </div>
    </header>
  );
}

export default MenuPrincipal;
