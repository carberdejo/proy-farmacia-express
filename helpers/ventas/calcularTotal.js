
export const calcularTotal = (detalles) => {
  return detalles.reduce(
    (sum, item) => sum + item.precioUnitario * item.cantidad,
    0
  );
}