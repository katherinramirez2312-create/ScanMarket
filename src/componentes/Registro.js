import { useState } from "react";
import axios from "axios";
import "./../estilos/Login.css";

import logo from "../Imagenes/logo-scanmarket.png";

import {
  FaUser,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

function Registro({ volverLogin }) {

  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [mensaje, setMensaje] = useState("");

  const [mostrar1, setMostrar1] = useState(false);
  const [mostrar2, setMostrar2] = useState(false);

  const registrar = async () => {

    if (password !== confirmar) {
      setMensaje("❌ Las contraseñas no coinciden");
      return;
    }

    try {

      const respuesta = await axios.post(
        "http://localhost:3001/registro",
        {
          usuario,
          password,
        }
      );

      setMensaje(respuesta.data.mensaje);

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
          Crear Cuenta
        </h2>

        <p className="subtitulo">
          Regístrate para continuar
        </p>

        {/* Usuario */}

        <div className="input-group">
          <FaUser className="icono" />

          <input
            type="text"
            placeholder="Usuario"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
          />
        </div>

        {/* Contraseña */}

        <div className="input-group">
          <FaLock className="icono" />

          <input
            type={mostrar1 ? "text" : "password"}
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div
            className="ojo"
            onClick={() => setMostrar1(!mostrar1)}
          >
            {mostrar1 ? <FaEyeSlash /> : <FaEye />}
          </div>

        </div>

        {/* Confirmar contraseña */}

        <div className="input-group">
          <FaLock className="icono" />

          <input
            type={mostrar2 ? "text" : "password"}
            placeholder="Confirmar contraseña"
            value={confirmar}
            onChange={(e) => setConfirmar(e.target.value)}
          />

          <div
            className="ojo"
            onClick={() => setMostrar2(!mostrar2)}
          >
            {mostrar2 ? <FaEyeSlash /> : <FaEye />}
          </div>

        </div>

        <button
          className="btn-login"
          onClick={registrar}
        >
          Registrarse
        </button>

        <p className="mensaje">
          {mensaje}
        </p>

        <p
          style={{
            marginTop: "18px",
            color: "#555",
            fontSize: "15px",
          }}
        >
          ¿Ya tienes una cuenta?{" "}
          <span
            onClick={volverLogin}
            style={{
              color: "#2563EB",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Inicia sesión
          </span>
        </p>

        <div className="footer-login">
          © 2026 ScanMarket
        </div>

      </div>
    </div>
  );
}

export default Registro;
