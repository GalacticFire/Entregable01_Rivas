const fs = require("fs");

class ProductManager {
  constructor(path) {
    this.path = path;
  }

  async getProducts() {
    try {
      if (fs.existsSync(this.path)) {
        const data = await fs.promises.readFile(this.path, "utf-8");
        return JSON.parse(data);
      }
      return [];
    } catch (error) {
      return [];
    }
  }

  async addProduct(product) {
    try {
      const products = await this.getProducts();

      // Validación básica
      if (
        !product.title ||
        !product.description ||
        !product.code ||
        !product.price ||
        !product.stock ||
        !product.category
      ) {
        return "Todos los campos son obligatorios";
      }

      // Validar code único
      if (products.some((p) => p.code === product.code)) {
        return "El código del producto ya existe";
      }

      // Generar ID autoincrementable
      const newId =
        products.length > 0 ? products[products.length - 1].id + 1 : 1;

      const newProduct = {
        id: newId,
        status: true, // Por defecto true
        thumbnails: product.thumbnails || [],
        ...product,
      };

      products.push(newProduct);
      await fs.promises.writeFile(
        this.path,
        JSON.stringify(products, null, "\t"),
      );
      return newProduct;
    } catch (error) {
      console.log(error);
    }
  }

  async getProductById(id) {
    const products = await this.getProducts();
    return products.find((p) => p.id === id);
  }

  async updateProduct(id, updatedFields) {
    const products = await this.getProducts();
    const index = products.findIndex((p) => p.id === id);

    if (index === -1) return null;

    // Evitar que se modifique el ID
    const updatedProduct = {
      ...products[index],
      ...updatedFields,
      id: products[index].id,
    };
    products[index] = updatedProduct;

    await fs.promises.writeFile(
      this.path,
      JSON.stringify(products, null, "\t"),
    );
    return updatedProduct;
  }

  async deleteProduct(id) {
    const products = await this.getProducts();
    const newProducts = products.filter((p) => p.id !== id);

    if (products.length === newProducts.length) return false; // No se borró nada

    await fs.promises.writeFile(
      this.path,
      JSON.stringify(newProducts, null, "\t"),
    );
    return true;
  }
}

module.exports = ProductManager;
