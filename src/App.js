import { Routes, Route, Navigate } from "react-router-dom";

import Inicio from "./pages/Inicio";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Productos from "./pages/Productos";
import GestionProductos from "./componentes/GestionProductos";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Registro />} />
      <Route path="/productos" element={<Productos />} />
      <Route
  path="/gestion-productos"
  element={<GestionProductos />}
/>


      {/* Si escriben una ruta que no existe */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
