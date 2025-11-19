import DetalleVenta from "../schemas/detalleVenta.js";
import mongoose from "mongoose";
class DetalleVentasModelo{

    async create(data, options = {}) {
        return await DetalleVenta.create(data, { session: options.session || null, ordered: true });
    }

    async getByVentaId( ventaId){
        return await DetalleVenta.find({ventaId: new mongoose.Types.ObjectId(ventaId)});
    }
}
export default new DetalleVentasModelo();