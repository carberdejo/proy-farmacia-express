import productosModelo from "../models/productos.js";
import categoriasModelo from "../models/categorias.js";

class productosController{
    constructor(){}

    async create(req,res){
        try {
            const {categoria} = req.body;
            
            // Verificar que la categoria exista
            const categoriaExistente = await categoriasModelo.getById(categoria);
            if (!categoriaExistente) {
                return res.status(400).json({message: "La categoria proporcionada no existe"});
            }

            const data = await productosModelo.create(req.body);
            res.status(201).json({data});
        } catch (error) {
            res.status(500).json({message: "Error al crear el producto", error: error.message} );
        }
    }
    async put(req,res){
        try {
            const {categoria} = req.body;
            
            // Verificar que la categoria exista
            const categoriaExistente = await categoriasModelo.getById(categoria);
            if (!categoriaExistente) {
                return res.status(400).json({message: "La categoria proporcionada no existe"});
            }

            const {id} = req.params;
            const idProducto = await productosModelo.getById(id);
            if(!idProducto){
                return  res.status(404).json({message: "Id de Producto no encontrado"});
            }
            const data =  await productosModelo.Update( id , req.body);
            res.status(200).json({ data });
        } catch (error) {
            res.status(500).json({message: "Error al actualizar el producto",error: error.message});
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

            const idProducto = await productosModelo.getById(id);
            if(!idProducto){
                return  res.status(404).json({message: "Id de Producto no encontrado"});
            }
            
            const data = await productosModelo.getById(id);
            res.status(200).json({data});
        } catch (error) {
            res.status(500).json({message: "Error al obtener el producto"});
        }
    }

    async getByCategoria(req,res){
        try {
            const { categoriaId } = req.params;
            const data = await productosModelo.getAll({ categoria: categoriaId });
            res.status(200).json({ data });
        } catch (error) {
            res.status(500).json({ message: "Error al obtener los productos por categoria" });
        }
    }

    
}
export default new productosController();