import mongoose from 'mongoose';
import Producto from '../schemas/productos.js';
class ProductosModelo{

    async create( data ){
        return await Producto.create( data );
    }
    async getAll(){
        return await Producto.find({});
    }

    async getById( id ){
        return await Producto.findById( {_id:new mongoose.Types.ObjectId(id)} );
    }
    async getOne( filtro ){
        return await Producto.findOne( filtro );
    }

    async Update( id,data ){
        return await Producto.findOneAndUpdate({_id:new mongoose.Types.ObjectId(id)}, data , { new:true });
    }

    async Delete( id ){
        return await Producto.findOneAndDelete( {_id:new mongoose.Types.ObjectId(id)} );
    }
}
export default new ProductosModelo();