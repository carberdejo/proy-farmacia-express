import mongoose from "mongoose";
import StockError  from "../errors/StockError.js";
import VentaModelo from "../models/venta.js";
import DetalleVentasModelo from "../models/detalleVenta.js";
import { validateVenta } from "../validator/validarVenta.js";
import { validarStock } from "../helpers/ventas/validarStock.js";
import { obtenerProductos } from "../helpers/ventas/obtenerProductos.js";
import { calcularTotal } from "../helpers/ventas/calcularTotal.js";
import { construirDetalles } from "../helpers/ventas/construirDetalles.js";
import { actualizarStock } from "../helpers/ventas/actualizarStock.js";

class ventaController{
    constructor(){}

    async create(req,res){

        const validation = validateVenta(req.body);
        if (!validation.success) {
            return res.status(400).json({ errors: validation.error.issues });
        }
        
        const { clienteId, detalles , empleadoId} = req.body;

        const session = await mongoose.startSession();
            
        try {
            let ventaCreada;
            let detallesCreados;
            await session.withTransaction(async () => {
            
            const productos = await obtenerProductos(detalles, session);

            const erroresStock = validarStock(detalles, productos);
            if (erroresStock.length > 0) {
                throw new StockError(erroresStock);
            }

            const total = calcularTotal(detalles);

            const newVenta = {
                clienteId,
                empleadoId,
                fecha: new Date(),
                total: total,
                estado: 'PENDIENTE'
            };

            const [venta] = await VentaModelo.create([newVenta],{session});
            ventaCreada = venta;

            const detallesConVentaId = construirDetalles(detalles, venta._id);

            detallesCreados = await DetalleVentasModelo.create(detallesConVentaId, {session});

            // Actualizar el stock de los productos vendidos
            await actualizarStock(detalles, session);

            });

            res.status(201).json({venta: ventaCreada, detalles: detallesCreados});
        } catch (error) {
            if (error instanceof StockError) {
                return res.status(400).json({
                message: error.message,
                errores: error.errores,
                });
            }
        
            console.error("Error al crear la venta:", error);
            return res.status(500).json({
                message: "Error al crear la venta",
                error: error.message,
            });
        }finally {
            session.endSession();
        }
    }

    // async verificarStock(detalles, session) {
    //     const productosIds = detalles.map((detalle) => detalle.productoId);
    //     const productos = await ProductoModelo.getAll({ _id: { $in: productosIds } }, { session });

    //     const errores = [];
    //     for (const detalle of detalles) {
    //         const producto = productos.find((p) => p._id.toString() === detalle.productoId);

    //         if (!producto) {
    //             errores.push(`El producto con ID ${detalle.productoId} no existe`);
    //             continue;
    //         }

    //         if (producto.stock < detalle.cantidad) {
    //             errores.push(
    //                 `Stock insuficiente para el producto ${producto.nombre}. Disponible: ${producto.stock}, solicitado: ${detalle.cantidad}`
    //             );
    //         }
    //     }
    //     return errores;
    // }
}

export default new ventaController();