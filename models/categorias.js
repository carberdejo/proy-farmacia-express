import mongoose from 'mongoose';
import Categoria from '../schemas/categorias.js';
class CategoriasModelo{

    async create( data ){
        return await Categoria.create( data );
    }
    async getAll(){
        return await Categoria.find({});
    }

    async getById( id ){
        return await Categoria.findById( {_id:new mongoose.Types.ObjectId(id)} );
    }
    async getOne( nombre ){
        return await Categoria.findOne( { nombre } );
    }

    async Update( id,data ){
        return await Categoria.findOneAndUpdate({_id:new mongoose.Types.ObjectId(id)}, data , { new:true });
    }

    async Delete( id ){
        return await Categoria.findOneAndDelete( {_id:new mongoose.Types.ObjectId(id)} );
    }
}
export default new CategoriasModelo();