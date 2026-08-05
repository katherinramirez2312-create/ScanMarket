import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./../estilos/Login.css";

import logo from "../imagenes/logo-scanmarket.png";

import {
  FaUser,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

function Login({ irRegistro }) {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [mostrar, setMostrar] = useState(false);

  const navigate = useNavigate();

  const iniciarSesion = async () => {
    try {
      const respuesta = await axios.post(
        "http://localhost:3001/login",
        {
          usuario,
          password,
        }
      );

      setMensaje(respuesta.data.mensaje);

      // Ir directamente a Productos
      navigate("/productos");

    } catch (error) {
      setMensaje(
        error.response?.data?.mensaje ||
        "Error al conectar con el servidor"
      );
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <img
          src={logo}
          alt="ScanMarket"
          className="logo"
        />

        <h2 className="titulo">
          Bienvenido
        </h2>

        <p className="subtitulo">
          Inicia sesión para continuar
        </p>

        <div className="input-group">
          <FaUser className="icono" />

          <input
            type="text"
            placeholder="Usuario"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
          />
        </div>

        <div className="input-group">
          <FaLock className="icono" />

          <input
            type={mostrar ? "text" : "password"}
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div
            className="ojo"
            onClick={() => setMostrar(!mostrar)}
          >
            {mostrar ? <FaEyeSlash /> : <FaEye />}
          </div>
        </div>

        <button
          className="btn-login"
          onClick={iniciarSesion}
        >
          Ingresar
        </button>

        <div className="olvido">
          ¿Olvidaste tu contraseña?
        </div>

        <p
          style={{
            marginTop: "18px",
            color: "#555",
            fontSize: "15px",
          }}
        >
          ¿No tienes una cuenta?{" "}
          <span
            onClick={irRegistro}
            style={{
              color: "#2563EB",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Regístrate
          </span>
        </p>

        <p className="mensaje">
          {mensaje}
        </p>

        <div className="footer-login">
          © 2026 ScanMarket
        </div>

      </div>
    </div>
  );
}

export default Login;
