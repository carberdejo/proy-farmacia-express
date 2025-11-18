import mongoose from "mongoose";

const productoSchema = new mongoose.Schema(
    {
        nombre: {type: String, required: true},
        descripcion: {type: String, required: true},
        precio: {type: Number, required: true},
        stock: {type: Number, required: true,min:[0,'El stock no puede ser negativo']},
        // 
        categoria:{ type: mongoose.Schema.Types.ObjectId, ref: 'categorias', required: true },
        disponible: {type: Boolean, required: true, default: true}
    },
    { timestamps: true }
);
const Producto = mongoose.model('productos', productoSchema);
export default Producto;