import { useState } from "react";
import Escaner from "./Escaner";

// Componente para buscar productos por código de barras
function Buscador({
  codigo,
  setCodigo,
  buscarProducto,
  limpiar,
}) {
  const [mostrarCamara, setMostrarCamara] = useState(false);

  return (
    <>
      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          placeholder="Ingrese código de barras"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
          style={{
            padding: "10px",
            width: "300px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        <button
          onClick={() => buscarProducto(codigo)}
          style={{
            marginLeft: "10px",
            padding: "10px 20px",
            backgroundColor: "#0d6efd",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          🔍 Buscar
        </button>

        <button
          onClick={limpiar}
          style={{
            marginLeft: "10px",
            padding: "10px 20px",
            backgroundColor: "#dc3545",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          🗑 Limpiar
        </button>

        <button
          onClick={() => setMostrarCamara(true)}
          style={{
            marginLeft: "10px",
            padding: "10px 20px",
            backgroundColor: "#198754",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          📷 Escanear
        </button>
      </div>

      {mostrarCamara && (
        <Escaner
          onDetectar={(codigoLeido) => {
            setCodigo(codigoLeido);
            setMostrarCamara(false);
            buscarProducto(codigoLeido);
          }}
          onCerrar={() => setMostrarCamara(false)}
        />
      )}
    </>
  );
}

export default Buscador;

