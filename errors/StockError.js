
class StockError extends Error {
  constructor(errores) {
    super("Errores en la validación de productos");
    this.name = "StockError";
    this.errores = errores;
  }
}

export default StockError;