import { useState, useEffect } from "react";
import axios from "axios";

// Imágenes
import leche from "../imagenes/leche.png";
import yogurt from "../imagenes/yogurt.png";
import arroz from "../imagenes/arroz.png";
import aceite from "../imagenes/aceite.png";

// Componentes
import MenuPrincipal from "./MenuPrincipal";
import Buscador from "./Buscador";
import Mensaje from "./mensaje";
import TarjetaProducto from "./Tarjetadeproducto";
import Historial from "./Historial";
import Dashboard from "./Dashboard";

function ProductosContenido() {
  const [codigo, setCodigo] = useState("");
  const [producto, setProducto] = useState(null);
  const [mensaje, setMensaje] = useState("");
  const [historial, setHistorial] = useState([]);
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    obtenerProductos();
  }, []);

  const obtenerProductos = async () => {
    try {
      const respuesta = await axios.get("http://localhost:3001/productos");

      const productosConImagen = respuesta.data.map((producto) => ({
        ...producto,
        imagen:
          producto.codigo === "12345"
            ? leche
            : producto.codigo === "00000"
            ? yogurt
            : producto.codigo === "11111"
            ? arroz
            : producto.codigo === "22222"
            ? aceite
            : null,
      }));

      setProductos(productosConImagen);
    } catch (error) {
      console.error("Error al obtener productos:", error);
    }
  };

  // Buscar producto
  const buscarProducto = (codigoBuscar = codigo) => {
    const codigoFinal = codigoBuscar.trim();

    const encontrado = productos.find(
      (p) => p.codigo === codigoFinal
    );

    if (encontrado) {
      setProducto(encontrado);

      setHistorial((prev) => [
        ...prev,
        {
          ...encontrado,
          fecha: new Date().toLocaleDateString(),
          hora: new Date().toLocaleTimeString(),
        },
      ]);

      setMensaje("✅ Producto encontrado correctamente");
    } else {
      setProducto(null);
      setMensaje("❌ Producto no encontrado");
    }
  };

  // Limpiar búsqueda
  const limpiar = () => {
    setCodigo("");
    setProducto(null);
    setMensaje("");
  };

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "950px",
        margin: "0 auto",
        fontFamily: "Arial",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #eef5ff, #dbeafe)",
      }}
    >
      <MenuPrincipal
        usuario="admin"
        cerrarSesion={limpiar}
      />

      <Dashboard
        totalProductos={productos.length}
        totalConsultas={historial.length}
      />

      <Buscador
        codigo={codigo}
        setCodigo={setCodigo}
        buscarProducto={buscarProducto}
        limpiar={limpiar}
      />

      <Mensaje mensaje={mensaje} />

      <TarjetaProducto producto={producto} />

      <Historial historial={historial} />
    </div>
  );
}

export default ProductosContenido;



