const express = require("express");
const router = express.Router();
const CartManager = require("../managers/CartManager");

const cartManager = new CartManager("./src/data/carts.json");

// POST /api/carts/ (Crear carrito)
router.post("/", async (req, res) => {
  try {
    const newCart = await cartManager.createCart();
    res.status(201).json({ message: "Carrito creado", cart: newCart });
  } catch (error) {
    res.status(500).json({ error: "Error al crear carrito" });
  }
});

// GET /api/carts/:cid (Listar productos de un carrito)
router.get("/:cid", async (req, res) => {
  try {
    const cid = parseInt(req.params.cid);
    const cart = await cartManager.getCartById(cid);
    if (!cart) return res.status(404).json({ error: "Carrito no encontrado" });

    res.json(cart.products);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener carrito" });
  }
});

// POST /api/carts/:cid/product/:pid (Agregar producto a carrito)
router.post("/:cid/product/:pid", async (req, res) => {
  try {
    const cid = parseInt(req.params.cid);
    const pid = parseInt(req.params.pid);

    const updatedCart = await cartManager.addProductToCart(cid, pid);
    if (!updatedCart)
      return res.status(404).json({ error: "Carrito no encontrado" });

    res.json({ message: "Producto agregado al carrito", cart: updatedCart });
  } catch (error) {
    res.status(500).json({ error: "Error al agregar producto" });
  }
});

module.exports = router;
