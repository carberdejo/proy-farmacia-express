import { Router } from "express";
import clienteController from "../controllers/cliente.js";
import { verifyToken } from "../middlewares/auth.js";

const router = Router();
router.post('/', verifyToken ,clienteController.create);
router.put('/:id', verifyToken ,clienteController.put);
router.get('/', clienteController.getAll);
router.get('/:id', clienteController.getById);

export default router;