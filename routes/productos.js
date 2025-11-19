import express from "express";
const route = express.Router();

import productosController from "../controllers/productos.js";
import { verifyToken } from "../middlewares/auth.js";

route.get("/", productosController.getAll);
route.get('/:id', productosController.getById);
route.post('/', productosController.create);
route.put('/:id',verifyToken, productosController.put);
route.delete('/:id', productosController.delete);

export default route;