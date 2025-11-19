import { validateVenta } from "../validator/validarVenta.js";

export const validateVentaMiddleware = (req, res, next) => {
  const result = validateVenta(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Error en la validación del body",
      errors: result.error.issues
    });
  }

  next();
};