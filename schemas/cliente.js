import mongoose from "mongoose";

const clienteSchema = new mongoose.Schema(
    {
        nombre: {type: String, required: true},
        apellido: {type: String, required: true},
        email: {type: String, required: true, unique: true},
        telefono: {type: String, required: true},
    },
    { timestamps: true }
);
const Cliente = mongoose.model('clientes', clienteSchema);
export default Cliente;