import mongoose from "mongoose";

const VentaSchema = new mongoose.Schema(
    {
        clienteId: {type: mongoose.Schema.Types.ObjectId, ref: 'clientes',required: true},
        empleadoId: {type: mongoose.Schema.Types.ObjectId,ref: 'usuarios', required: true},
        fecha: {type: Date, required: true},
        total: {type: Number, required: true, min:[0,'El total no puede ser negativo']},
        estado:{ type: String, required: true, enum: ['PENDIENTE', 'COMPLETADA', 'CANCELADA'], default: 'PENDIENTE' }
    },
    { timestamps: true }
);
const Venta = mongoose.model('ventas', VentaSchema);
export default Venta;