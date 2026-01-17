const express = require("express");
const productsRouter = require("./routes/products.router");
const cartsRouter = require("./routes/carts.router");

const app = express();
const PORT = 8080;

// Middlewares
app.use(express.json()); // Permite recibir JSON en el body
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);

// Iniciar servidor 
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
