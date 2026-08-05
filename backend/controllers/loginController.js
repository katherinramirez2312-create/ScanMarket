const conexion = require("../config/db");

const login = (req, res) => {
  const { usuario, password } = req.body;

  const sql =
    "SELECT * FROM usuarios WHERE usuario = ? AND password = ?";

  conexion.query(sql, [usuario, password], (error, resultados) => {
    if (error) {
      return res.status(500).json({
        mensaje: "Error en el servidor",
      });
    }

    if (resultados.length > 0) {
      return res.status(200).json({
        mensaje: "Autenticación satisfactoria",
      });
    }

    res.status(401).json({
      mensaje: "Usuario o contraseña incorrectos",
    });
  });
};

module.exports = {
  login,
};
