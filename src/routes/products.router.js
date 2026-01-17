const express = require("express");
const router = express.Router();
const ProductManager = require("../managers/ProductManager");

// Instancia del manager apuntando al archivo
const manager = new ProductManager("./src/data/products.json");

// GET /api/products/
router.get("/", async (req, res) => {
  try {
    const products = await manager.getProducts();
    // Soporte básico para query param ?limit=
    const limit = req.query.limit;
    if (limit) {
      return res.json(products.slice(0, limit));
    }
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener productos" });
  }
});

// GET /api/products/:pid
router.get("/:pid", async (req, res) => {
  try {
    const pid = parseInt(req.params.pid);
    const product = await manager.getProductById(pid);
    if (!product)
      return res.status(404).json({ error: "Producto no encontrado" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Error del servidor" });
  }
});

// POST /api/products/
router.post("/", async (req, res) => {
  try {
    const newProduct = req.body;
    const result = await manager.addProduct(newProduct);

    if (typeof result === "string") {
      // Si devuelve un string, es un mensaje de error de validación
      return res.status(400).json({ error: result });
    }

    res.status(201).json({ message: "Producto creado", product: result });
  } catch (error) {
    res.status(500).json({ error: "Error al crear producto" });
  }
});

// PUT /api/products/:pid
router.put("/:pid", async (req, res) => {
  try {
    const pid = parseInt(req.params.pid);
    const updatedProduct = await manager.updateProduct(pid, req.body);
    if (!updatedProduct)
      return res.status(404).json({ error: "Producto no encontrado" });

    res.json({ message: "Producto actualizado", product: updatedProduct });
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar" });
  }
});

// DELETE /api/products/:pid
router.delete("/:pid", async (req, res) => {
  try {
    const pid = parseInt(req.params.pid);
    const isDeleted = await manager.deleteProduct(pid);
    if (!isDeleted)
      return res.status(404).json({ error: "Producto no encontrado" });

    res.json({ message: "Producto eliminado" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar" });
  }
});

module.exports = router;
