import  z  from "zod";

const ventaSchema = z.object({
    clienteId: z.string().regex(/^[a-f\d]{24}$/i, "El clienteId debe ser un ID válido de MongoDB"),
    empleadoId: z.string().regex(/^[a-f\d]{24}$/i, "El empleadoId debe ser un ID válido de MongoDB"),
    detalles: z.array(
        z.object({
            productoId: z.string().regex(/^[a-f\d]{24}$/i, "El productoId debe ser un ID válido de MongoDB"),
            cantidad: z.number().int().min(1, "La cantidad debe ser al menos 1"),
            precioUnitario: z.number().min(0, "El precioUnitario debe ser mayor o igual a 0"),
        }).strict()
    ).min(1, "Debe haber al menos un detalle en la venta"),
}).strict();

export const validateVenta = (data) => {
    return ventaSchema.safeParse(data); //? retorna un objeto con success y data o error
}
