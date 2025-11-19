import mongoose from "mongoose";

const detalleVentaSchema = new mongoose.Schema(
    {
        ventaId: {type: mongoose.Schema.Types.ObjectId, ref: 'ventas', required: true},
        productoId: {type: mongoose.Schema.Types.ObjectId, ref: 'productos', required: true},
        cantidad: {type: Number, required: true, min:[1,'La cantidad debe ser al menos 1']},
        precioUnitario: {type: Number, required: true, min:[0,'El precio unitario no puede ser negativo']},
        subtotal: {type: Number, required: true, min:[0,'El subtotal no puede ser negativo']}
    },
    { timestamps: true }
);
const DetalleVenta = mongoose.model('detalleVentas', detalleVentaSchema);
export default DetalleVenta;