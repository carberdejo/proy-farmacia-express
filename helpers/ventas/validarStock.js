export const validarStock = (detalles, productos) => {
  const errores = [];

  for (const detalle of detalles) {
    const producto = productos.find(
      (p) => p._id.toString() === detalle.productoId
    );

    if (!producto) {
      errores.push(`El producto con ID ${detalle.productoId} no existe`);
      continue;
    }

    if (producto.stock < detalle.cantidad) {
      errores.push(
        `Stock insuficiente para el producto ${producto.nombre}. Disponible: ${producto.stock}, solicitado: ${detalle.cantidad}`
      );
    }
  }
  return errores;
}
