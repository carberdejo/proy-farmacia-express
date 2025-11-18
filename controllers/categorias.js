import categoriasModelo from "../models/categorias.js";

class categoriasController{
    constructor(){}

    async create(req,res){
        try {
            const data = await categoriasModelo.create(req.body);
            res.status(201).json({data});
        } catch (error) {
            res.status(500).json({message: "Error al crear la categoria", error});
        }
    }
    async put(req,res){
        try {
            const {id} = req.params;
            const data =  await categoriasModelo.Update( id , req.body);
            res.status(200).json({ data });
        } catch (error) {
            res.status(500).json({message: "Error al actualizar la categoria"});
        }
    }
    async delete(req,res){
        try {
            const {id} = req.params;
            await categoriasModelo.Delete( id ); 
            
            res.status(200).json({message: "Categoria eliminada"});
        } catch (error) {
            res.status(500).json({message: "Error al eliminar la categoria"});
        }
    }
    async getAll(req,res){
        try {
            const data = await categoriasModelo.getAll();
            res.status(200).json({data});
        } catch (error) {
            res.status(500).json({message: "Error al obtener las categorias"});
        }
    }
    async getById(req,res){
        try {
            const {id} = req.params;
            const data = await categoriasModelo.getById(id);
            res.status(200).json({data});
        } catch (error) {
            res.status(500).json({message: "Error al obtener la categoria"});
        }
    }
}
export default new categoriasController();