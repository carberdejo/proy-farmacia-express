import clientesModelo from '../models/cliente.js';

class clientesController{
    constructor(){}

    async create(req,res){
        try {
            const data = await clientesModelo.create(req.body);
            res.status(201).json({data});
        } catch (error) {
            res.status(500).json({message: "Error al crear el cliente", error: error.message});
        }
    }
    async put(req,res){
        try {
            const {id} = req.params;
            const data =  await clientesModelo.Update( id , req.body);
            res.status(200).json({ data });
        } catch (error) {
            res.status(500).json({message: "Error al actualizar el cliente", error: error.message});
        }   
    }

    async getAll(req,res){
        try {
            const data = await clientesModelo.getAll();
            res.status(200).json({data});
        } catch (error) {
            res.status(500).json({message: "Error al obtener los clientes", error: error.message});
        }       
    }

    async getById(req,res){
        try {
            const {id} = req.params;
            const data = await clientesModelo.getById(id);
            res.status(200).json({data});
        } catch (error) {
            res.status(500).json({message: "Error al obtener el cliente", error: error.message});
        }       
    }
}
export default new clientesController();