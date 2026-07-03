import { useEffect, useRef } from "react";
import { BrowserMultiFormatReader } from "@zxing/browser";

function Escaner({ onDetectar, onCerrar }) {
  const videoRef = useRef(null);
  const controlsRef = useRef(null);

  useEffect(() => {
    const codeReader = new BrowserMultiFormatReader();

    const iniciarCamara = async () => {
      try {
        controlsRef.current = await codeReader.decodeFromVideoDevice(
          undefined,
          videoRef.current,
          (result) => {
            if (result) {
              onDetectar(result.getText());

              if (controlsRef.current) {
                controlsRef.current.stop();
              }
            }
          }
        );
      } catch (error) {
        console.error("Error al abrir la cámara:", error);
      }
    };

    iniciarCamara();

    return () => {
      if (controlsRef.current) {
        controlsRef.current.stop();
      }
    };
  }, [onDetectar]);

  const cerrar = () => {
    if (controlsRef.current) {
      controlsRef.current.stop();
    }
    onCerrar();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,.75)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
      }}
    >
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "15px",
          width: "500px",
          textAlign: "center",
        }}
      >
        <h2>📷 Escanear código de barras</h2>

        <video
          ref={videoRef}
          style={{
            width: "100%",
            borderRadius: "12px",
          }}
        />

        <p
          style={{
            color: "#666",
            marginTop: "10px",
          }}
        >
          Coloque el código de barras frente a la cámara.
        </p>

        <button
          onClick={cerrar}
          style={{
            marginTop: "20px",
            background: "#ef4444",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          ❌ Cancelar
        </button>
      </div>
    </div>
  );
}

export default Escaner;
