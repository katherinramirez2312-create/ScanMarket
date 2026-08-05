const mysql = require("mysql2");

console.log("🚀 Cargando conexión a MySQL...");

const conexion = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Kathy2026!",
  database: "scanmarket",
});

conexion.connect((error) => {
  if (error) {
    console.error("❌ Error al conectar con MySQL:");
    console.error(error);
    return;
  }

  console.log("✅ Conectado correctamente a MySQL");
});

module.exports = conexion;
