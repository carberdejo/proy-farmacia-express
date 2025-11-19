import ProductoModelo from "../../models/productos.js";

export const actualizarStock = async (detalles, session) => {
  for (const detalle of detalles) {
    await ProductoModelo.Update(
       detalle.productoId ,
      { $inc: { stock: -detalle.cantidad } },
      { session }
    );
  }
}