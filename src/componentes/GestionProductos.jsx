import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function GestionProductos() {
  const navigate = useNavigate();

  const [productos, setProductos] = useState([]);
  const [idEditar, setIdEditar] = useState(null);

  const [codigo, setCodigo] = useState("");
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [disponibilidad, setDisponibilidad] =
    useState("Disponible");

  const [imagen, setImagen] = useState(null);
  const [preview, setPreview] = useState(null);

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
    setImagen(null);
    setPreview(null);
  };

  const guardarProducto = async () => {
    if (!codigo || !nombre || !precio) {
      alert("Complete todos los campos");
      return;
    }

    const datos = new FormData();

    datos.append("codigo", codigo);
    datos.append("nombre", nombre);
    datos.append("precio", precio);
    datos.append(
      "disponibilidad",
      disponibilidad
    );

    if (imagen) {
      datos.append("imagen", imagen);
    }

    try {
      if (idEditar === null) {
        await axios.post(
          "http://localhost:3001/productos",
          datos
        );

        alert("Producto agregado correctamente");
      } else {
        await axios.put(
          `http://localhost:3001/productos/${idEditar}`,
          datos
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
    setDisponibilidad(
      producto.disponibilidad
    );

    if (producto.imagen) {
      setPreview(
        `http://localhost:3001/uploads/${producto.imagen}`
      );
    } else {
      setPreview(null);
    }
  };

  const eliminarProducto = async (id) => {
    if (
      !window.confirm(
        "¿Desea eliminar este producto?"
      )
    )
      return;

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
      boxShadow: "0 0 10px rgba(0,0,0,.15)",
    }}
  >
    <h2>📦 Gestión de Productos</h2>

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
        onChange={(e) =>
          setDisponibilidad(e.target.value)
        }
      >
        <option value="Disponible">
          Disponible
        </option>

        <option value="Agotado">
          Agotado
        </option>
      </select>
    </div>

    <div style={{ marginBottom: "20px" }}>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          setImagen(e.target.files[0]);

          if (e.target.files[0]) {
            setPreview(
              URL.createObjectURL(
                e.target.files[0]
              )
            );
          }
        }}
      />

      {preview && (
        <div style={{ marginTop: "15px" }}>
          <img
            src={preview}
            alt="Vista previa"
            style={{
              width: "150px",
              borderRadius: "10px",
              border: "1px solid #ddd",
            }}
          />
        </div>
      )}
    </div>

    <div style={{ marginBottom: "25px" }}>
      <button
        onClick={guardarProducto}
        style={{
          background: "#16A34A",
          color: "white",
          border: "none",
          padding: "10px 18px",
          borderRadius: "6px",
          cursor: "pointer",
          marginRight: "10px",
        }}
      >
        {idEditar === null
          ? "➕ Guardar Producto"
          : "💾 Actualizar Producto"}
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
          marginRight: "10px",
        }}
      >
        🧹 Limpiar
      </button>

      <button
        onClick={() =>
          navigate("/productos")
        }
        style={{
          background: "#2563EB",
          color: "white",
          border: "none",
          padding: "10px 18px",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        ⬅️ Volver al Sistema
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
          <th>Imagen</th>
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

            <td>
              {producto.imagen && (
                <img
                  src={`http://localhost:3001/uploads/${producto.imagen}`}
                  alt={producto.nombre}
                  style={{
                    width: "70px",
                    borderRadius: "8px",
                  }}
                />
              )}
            </td>

            <td>{producto.codigo}</td>
            <td>{producto.nombre}</td>
            <td>${producto.precio}</td>
            <td>{producto.disponibilidad}</td>

            <td>
              <button
                onClick={() =>
                  editarProducto(producto)
                }
              >
                ✏️
              </button>

              <button
                onClick={() =>
                  eliminarProducto(
                    producto.id
                  )
                }
                style={{
                  marginLeft: "8px",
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

