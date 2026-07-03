// Importación de React y useState
import { useState } from "react";

// Importación de imágenes
import leche from "./Imagenes/leche.png";
import yogurt from "./Imagenes/yogurt.png";
import arroz from "./Imagenes/arroz.png";
import aceite from "./Imagenes/aceite.png";

// Importación de componentes
import MenuPrincipal from "./componentes/MenuPrincipal";
import Buscador from "./componentes/Buscador";
import Mensaje from "./componentes/mensaje";
import TarjetaProducto from "./componentes/Tarjetadeproducto";
import Historial from "./componentes/Historial";
import Dashboard from "./componentes/Dashboard";
import Login from "./componentes/Login";
import Registro from "./componentes/Registro";

function App() {
  const [codigo, setCodigo] = useState("");
  const [producto, setProducto] = useState(null);
  const [mensaje, setMensaje] = useState("");
  const [historial, setHistorial] = useState([]);
  const [autenticado, setAutenticado] = useState(false);
  const [usuarioActual, setUsuarioActual] = useState("");
  const [mostrarRegistro, setMostrarRegistro] = useState(false);

  // Base de datos simulada de productos
  const productos = [
    {
      codigo: "12345",
      nombre: "Leche Alpina",
      precio: "$4.500",
      vencimiento: "15/07/2026",
      disponibilidad: "Disponible",
      imagen: leche,
    },
    {
      codigo: "00000",
      nombre: "Yogurt Alpina",
      precio: "$3.000",
      vencimiento: "20/07/2026",
      disponibilidad: "Disponible",
      imagen: yogurt,
    },
    {
      codigo: "11111",
      nombre: "Arroz Diana",
      precio: "$5.500",
      vencimiento: "30/12/2026",
      disponibilidad: "Disponible",
      imagen: arroz,
    },
    {
      codigo: "22222",
      nombre: "Aceite Premier",
      precio: "$12.000",
      vencimiento: "15/10/2026",
      disponibilidad: "Agotado",
      imagen: aceite,
    },
  ];

  // Buscar producto
  const buscarProducto = (codigoBuscar = codigo) => {
    const encontrado = productos.find(
      (p) => p.codigo === codigoBuscar
    );

    if (encontrado) {
      setProducto(encontrado);

      setHistorial([
        ...historial,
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

  // Login / Registro
  if (!autenticado) {
    return mostrarRegistro ? (
      <Registro
        volverLogin={() => setMostrarRegistro(false)}
      />
    ) : (
      <Login
        onLogin={(usuario) => {
          setUsuarioActual(usuario);
          setAutenticado(true);
        }}
        irRegistro={() => setMostrarRegistro(true)}
      />
    );
  }

  // Pantalla principal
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
        usuario={usuarioActual}
        cerrarSesion={() => {
          setAutenticado(false);
          setUsuarioActual("");
        }}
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

export default App;
