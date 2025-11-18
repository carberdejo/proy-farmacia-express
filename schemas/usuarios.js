import mongoose from "mongoose";

const usuariosSchema = new mongoose.Schema(
    {
        nombre: {type: String, required: true, trim: true},
        email: {type: String, required: true, unique: true, trim: true, lowercase: true},
        password: {type: String, required: true},
        rol: {type: String, required: true, enum:['admin','empleado'], default:'empleado'},
        activo: {type: Boolean, required: true, default: true}
    },
    { timestamps: true }
);
const Usuario = mongoose.model('usuarios', usuariosSchema);
export default Usuario;
