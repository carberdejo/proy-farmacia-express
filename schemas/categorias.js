import mongoose from "mongoose";

const categoriaSchema = new mongoose.Schema(
    {
        nombre: {type: String, required: true},
        disponible: {type: Boolean, required: true, default: true}
    },
    { timestamps: true }
);
const Categoria = mongoose.model('categorias', categoriaSchema);
export default Categoria;