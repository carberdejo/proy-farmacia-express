import Venta from "../schemas/venta.js";
import mongoose from "mongoose";
class VentasModelo{

    async create(data, options = {}) {
        return await Venta.create(data, { session: options.session || null });
    }

    async getAll(){
        return await Venta.find({});
    }       

    async getById( id ){
        return await Venta.findById( {_id: new mongoose.Types.ObjectId(id)} );
    }   
    async Update( id,data ){
        return await Venta.findOneAndUpdate({_id:new mongoose.Types.ObjectId(id)}, data , { new:true });
    }   
}
export default new VentasModelo();