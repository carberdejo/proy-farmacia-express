
export const construirDetalles = (detalles, ventaId) => {
  return detalles.map((detalle) => ({
    ...detalle,
    ventaId,
    subtotal: detalle.precioUnitario * detalle.cantidad,
  }));
}