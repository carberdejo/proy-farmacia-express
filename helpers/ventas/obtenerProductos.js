import ProductoModelo from "../../models/productos.js";

export const obtenerProductos = async (detalles, session) => {
  const productosIds = detalles.map((d) => d.productoId);
  return await ProductoModelo.getAll(
    { _id: { $in: productosIds } },
    { session }
  );
}