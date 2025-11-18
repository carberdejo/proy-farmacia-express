import mongoose from 'mongoose';
import Usuarios from '../schemas/usuarios.js';
class UsuariosModelo{

    async create( data ){
        return await Usuarios.create( data );
    }
    async getAll(){
        return await Usuarios.find({});
    }

    async getById( id ){
        return await Usuarios.findById( id) ;
    }

    async getOne( filtro ){
            return await Usuarios.findOne( filtro );
        }

    async Update( id,data ){
        return await Usuarios.findOneAndUpdate({_id:new mongoose.Types.ObjectId(id)}, data , { new:true });
    }

    async Delete( id ){
        return await Usuarios.findOneAndDelete( {_id:new mongoose.Types.ObjectId(id)} );
    }
}
export default new UsuariosModelo();