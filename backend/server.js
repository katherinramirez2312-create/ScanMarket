const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3001;

// CORS
app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// JSON
app.use(express.json());

// Logger
app.use((req, res, next) => {
  console.log("Método:", req.method, "Ruta:", req.url);
  next();
});

// Rutas
const loginRoutes = require("./routes/login");
const registroRoutes = require("./routes/registro");
const productosRoutes = require("./routes/productos");

app.use("/", loginRoutes);
app.use("/", registroRoutes);
app.use("/", productosRoutes);

// Ruta base
app.get("/", (req, res) => {
  res.send("Servidor funcionando");
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
