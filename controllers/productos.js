import productosModelo from "../models/productos.js";

class mascotasController{
    constructor(){}

    async create(req,res){
        try {
            const data = await productosModelo.create(req.body);
            res.status(201).json({data});
        } catch (error) {
            res.status(500).json({message: "Error al crear la mascota", error});
        }
    }
    async put(req,res){
        try {
            const {id} = req.params;
            const data =  await productosModelo.Update( id , req.body);
            res.status(200).json({ data });
        } catch (error) {
            res.status(500).json({message: "Error al actualizar la mascota"});
        }
    }
    async delete(req,res){
        try {
            const {id} = req.params;
            await productosModelo.Delete( id ); 
            res.status(200).json({message: "Mascota eliminada"});
        } catch (error) {
            res.status(500).json({message: "Error al eliminar la mascota"});
        }
    }
    async getAll(req,res){
        try {
            const data = await productosModelo.getAll();
            res.status(200).json({data});
        } catch (error) {
            res.status(500).json({message: "Error al obtener las mascotas"});
        }
    }
    async getById(req,res){
        try {
            const {id} = req.params;
            const data = await productosModelo.getById(id);
            res.status(200).json({data});
        } catch (error) {
            res.status(500).json({message: "Error al obtener la mascota"});
        }
    }
}
export default new mascotasController();