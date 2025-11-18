import productosModelo from "../models/productos.js";

class productosController{
    constructor(){}

    async create(req,res){
        try {
            const data = await productosModelo.create(req.body);
            res.status(201).json({data});
        } catch (error) {
            res.status(500).json({message: "Error al crear el producto", error});
        }
    }
    async put(req,res){
        try {
            const {id} = req.params;
            const data =  await productosModelo.Update( id , req.body);
            res.status(200).json({ data });
        } catch (error) {
            res.status(500).json({message: "Error al actualizar el producto"});
        }
    }
    async delete(req,res){
        try {
            const {id} = req.params;
            await productosModelo.Delete( id ); 
            res.status(200).json({message: "Producto eliminado"});
        } catch (error) {
            res.status(500).json({message: "Error al eliminar el producto"});
        }
    }
    async getAll(req,res){
        try {
            const data = await productosModelo.getAll();
            res.status(200).json({data});
        } catch (error) {
            res.status(500).json({message: "Error al obtener los productos"});
        }
    }
    async getById(req,res){
        try {
            const {id} = req.params;
            const data = await productosModelo.getById(id);
            res.status(200).json({data});
        } catch (error) {
            res.status(500).json({message: "Error al obtener el producto"});
        }
    }
}
export default new productosController();