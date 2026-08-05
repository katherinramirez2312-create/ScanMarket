import { useState } from "react";
import axios from "axios";
import { FaBarcode, FaUser, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Login({ onLogin }) {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const navigate = useNavigate();

  const iniciarSesion = async () => {
  try {
    const respuesta = await axios.post("http://localhost:3001/login", {
      usuario,
      password,
    });

    setMensaje(respuesta.data.mensaje);

    navigate("/productos");

  } catch (error) {

    setMensaje(
      error.response?.data?.mensaje ||
      "Error al conectar con el servidor"
    );

  }
};




  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg,#dbeafe,#eff6ff)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: "420px",
          background: "#fff",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0px 15px 35px rgba(0,0,0,.15)",
          textAlign: "center",
        }}
      >
        <FaBarcode
          size={70}
          color="#2563EB"
          style={{ marginBottom: "15px" }}
        />

        <h1
          style={{
            color: "#1E3A8A",
            marginBottom: "5px",
            fontSize: "40px",
          }}
        >
          ScanMarket
        </h1>

        <p
          style={{
            color: "#64748B",
            marginBottom: "35px",
          }}
        >
          Sistema inteligente de consulta de productos
        </p>

        {/* Usuario */}

        <div
          style={{
            position: "relative",
            marginBottom: "20px",
          }}
        >
          <FaUser
            style={{
              position: "absolute",
              left: "15px",
              top: "15px",
              color: "#2563EB",
            }}
          />

          <input
            type="text"
            placeholder="Usuario"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            style={{
              width: "100%",
              padding: "12px 12px 12px 45px",
              borderRadius: "10px",
              border: "1px solid #CBD5E1",
              fontSize: "16px",
              boxSizing: "border-box",
            }}
          />
        </div>

        {/* Contraseña */}

        <div
          style={{
            position: "relative",
            marginBottom: "25px",
          }}
        >
          <FaLock
            style={{
              position: "absolute",
              left: "15px",
              top: "15px",
              color: "#2563EB",
            }}
          />

          <input
            type={mostrarPassword ? "text" : "password"}
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "12px 45px 12px 45px",
              borderRadius: "10px",
              border: "1px solid #CBD5E1",
              fontSize: "16px",
              boxSizing: "border-box",
            }}
          />

          <span
            onClick={() => setMostrarPassword(!mostrarPassword)}
            style={{
              position: "absolute",
              right: "15px",
              top: "14px",
              cursor: "pointer",
              color: "#2563EB",
            }}
          >
            {mostrarPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <button
          onClick={iniciarSesion}
          style={{
            width: "100%",
            padding: "14px",
            backgroundColor: "#2563EB",
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            fontSize: "17px",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "0.3s",
          }}
          onMouseOver={(e) => (e.target.style.background = "#1D4ED8")}
          onMouseOut={(e) => (e.target.style.background = "#2563EB")}
        >
          Ingresar
        </button>

        <p
  style={{
    marginTop: "18px",
    color: "#2563EB",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: "bold",
  }}
  onClick={() => alert("Función en desarrollo")}
>
  ¿Olvidaste tu contraseña?
</p>

        {mensaje && (
          <p
            style={{
              marginTop: "20px",
              color: mensaje.includes("satisfactoria")
                ? "green"
                : "red",
              fontWeight: "bold",
            }}
          >
            {mensaje}
          </p>
        )}
      </div>
    </div>
  );
}

export default Login;
