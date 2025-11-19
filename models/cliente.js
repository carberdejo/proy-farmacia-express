import mongoose from "mongoose";
import Cliente from '../schemas/cliente.js';

class ClientesModelo{
    async create( data ){
        return await Cliente.create( data );
    }
    async getAll(){
        return await Cliente.find({});
    }
    async getById( id ){
        return await Cliente.findById( {_id: new mongoose.Types.ObjectId(id)} );
    }
    async getOne( filtro ){
        return await Cliente.findOne( filtro );
    }
    async Update( id,data ){
        return await Cliente.findOneAndUpdate({_id:new mongoose.Types.ObjectId(id)}, data , { new:true });
    }
}
export default new ClientesModelo();