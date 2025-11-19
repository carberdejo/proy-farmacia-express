import express from "express";
const route = express.Router();

import categoriasController from "../controllers/categorias.js";
import { verifyToken } from "../middlewares/auth.js";

route.get("/", categoriasController.getAll);
route.get('/:id', categoriasController.getById);
route.post('/',verifyToken, categoriasController.create);
route.put('/:id',verifyToken, categoriasController.put);
route.delete('/:id',verifyToken, categoriasController.delete);

export default route;