import express from "express";
import VentaController from "../controllers/venta.js";
import { verifyToken } from "../middlewares/auth.js";
import { validateVentaMiddleware } from "../middlewares/validateVenta.js";


const router = express.Router();

router.post('/', verifyToken, validateVentaMiddleware, VentaController.create);

export default router;