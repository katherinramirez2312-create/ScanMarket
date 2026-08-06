import { useEffect, useState } from "react";
import axios from "axios";

function GestionProductos() {

  const [productos, setProductos] = useState([]);

  const [idEditar, setIdEditar] = useState(null);

  const [codigo, setCodigo] = useState("");
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [disponibilidad, setDisponibilidad] = useState("Disponible");

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {

    try {

      const respuesta = await axios.get(
        "http://localhost:3001/productos"
      );

      setProductos(respuesta.data);

    } catch (error) {

      console.error(error);

      alert("Error al cargar productos");

    }

  };

  const limpiarFormulario = () => {

    setIdEditar(null);

    setCodigo("");

    setNombre("");

    setPrecio("");

    setDisponibilidad("Disponible");

  };

  const guardarProducto = async () => {

    if (!codigo || !nombre || !precio) {

      alert("Complete todos los campos");

      return;

    }

    try {

      if (idEditar === null) {

        await axios.post(
          "http://localhost:3001/productos",
          {
            codigo,
            nombre,
            precio,
            disponibilidad,
          }
        );

        alert("Producto agregado correctamente");

      } else {

        await axios.put(
          `http://localhost:3001/productos/${idEditar}`,
          {
            codigo,
            nombre,
            precio,
            disponibilidad,
          }
        );

        alert("Producto actualizado correctamente");

      }

      limpiarFormulario();

      cargarProductos();

    } catch (error) {

      console.error(error);

      alert("Error al guardar");

    }

  };

  const editarProducto = (producto) => {

    setIdEditar(producto.id);

    setCodigo(producto.codigo);

    setNombre(producto.nombre);

    setPrecio(producto.precio);

    setDisponibilidad(producto.disponibilidad);

  };

  const eliminarProducto = async (id) => {

    const confirmar = window.confirm(
      "¿Desea eliminar este producto?"
    );

    if (!confirmar) return;

    try {

      await axios.delete(
        `http://localhost:3001/productos/${id}`
      );

      alert("Producto eliminado");

      cargarProductos();

    } catch (error) {

      console.error(error);

      alert("Error al eliminar");

    }

  };

  return (

    <div
      style={{
        maxWidth: "1100px",
        margin: "40px auto",
        background: "#fff",
        padding: "30px",
        borderRadius: "12px",
        boxShadow: "0 0 10px rgba(0,0,0,.15)"
      }}
    >

      <h2>Gestión de Productos</h2>
            <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "10px",
          marginBottom: "20px",
        }}
      >
        <input
          placeholder="Código"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
        />

        <input
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          type="number"
          placeholder="Precio"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
        />

        <select
          value={disponibilidad}
          onChange={(e) => setDisponibilidad(e.target.value)}
        >
          <option value="Disponible">Disponible</option>
          <option value="Agotado">Agotado</option>
        </select>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={guardarProducto}
          style={{
            background: "#2563EB",
            color: "white",
            border: "none",
            padding: "10px 18px",
            borderRadius: "6px",
            cursor: "pointer",
            marginRight: "10px",
          }}
        >
          {idEditar === null ? "Guardar Producto" : "Actualizar Producto"}
        </button>

        <button
          onClick={limpiarFormulario}
          style={{
            background: "#6B7280",
            color: "white",
            border: "none",
            padding: "10px 18px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Limpiar
        </button>
      </div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead
          style={{
            background: "#2563EB",
            color: "white",
          }}
        >
          <tr>
            <th>ID</th>
            <th>Código</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Disponibilidad</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {productos.map((producto) => (
            <tr key={producto.id}>
              <td>{producto.id}</td>
              <td>{producto.codigo}</td>
              <td>{producto.nombre}</td>
              <td>${producto.precio}</td>
              <td>{producto.disponibilidad}</td>

              <td>
                <button
                  onClick={() => editarProducto(producto)}
                  style={{
                    background: "#F59E0B",
                    color: "white",
                    border: "none",
                    padding: "6px 10px",
                    borderRadius: "5px",
                    cursor: "pointer",
                    marginRight: "8px",
                  }}
                >
                  ✏️
                </button>

                <button
                  onClick={() => eliminarProducto(producto.id)}
                  style={{
                    background: "#DC2626",
                    color: "white",
                    border: "none",
                    padding: "6px 10px",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
       </div>

  );
}

export default GestionProductos;

