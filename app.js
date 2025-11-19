import express from "express";
import "dotenv/config";
import RoutesProductos from "./routes/productos.js";
import RoutesUsuarios from "./routes/usuarios.js";
import RouteCategorias from "./routes/categorias.js";
import RouteClientes from "./routes/cliente.js";
import RoutesVenta from "./routes/venta.js";

import DbClient from "./config/dbClient.js";

const app = express();

app.use(express.json());

app.use('/productos',RoutesProductos)
app.use('/users',RoutesUsuarios)
app.use('/categorias',RouteCategorias)
app.use('/clientes',RouteClientes)
app.use('/ventas', RoutesVenta);

try {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en el puerto ${PORT}`);
    });
} catch (error) {
    console.log(error)
}

process.on('SIGINT', () => {
    DbClient.desconectarBD();
    console.log("Cerrando la aplicacion");
    process.exit(0);
}   );