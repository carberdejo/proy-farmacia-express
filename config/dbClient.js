import {MongoClient} from 'mongodb';
import "dotenv/config";
import mongoose from 'mongoose';

class DBClient {

    constructor(){this.conectarBD()}

    async conectarBD(){
        try {
            const queryString = `mongodb+srv://${process.env.USER_DB}:${process.env.PASSWORD_DB}@${process.env.SERVER_DB}/boticaBD?retryWrites=true&w=majority`;
            // this.client = new MongoClient(queryString);
            await mongoose.connect(queryString); 
        } catch (error) {
            console.log(error)
        }
    }

    async desconectarBD(){
        try {
            await mongoose.disconnect();
            console.log("Conexion a la base de datos cerrada")
        } catch (error) {
            console.log(error)
        }
    }

    
}
export default new DBClient();

// const { MongoClient, ServerApiVersion } = require('mongodb');
// const uri = "mongodb+srv://darklopedia_db_user:<db_password>@clustercar.fjy6poj.mongodb.net/?appName=ClusterCar";
// // Create a MongoClient with a MongoClientOptions object to set the Stable API version
// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   }
// });
// async function run() {
//   try {
//     // Connect the client to the server	(optional starting in v4.7)
//     await client.connect();
//     // Send a ping to confirm a successful connection
//     await client.db("admin").command({ ping: 1 });
//     console.log("Pinged your deployment. You successfully connected to MongoDB!");
//   } finally {
//     // Ensures that the client will close when you finish/error
//     await client.close();
//   }
// }
// run().catch(console.dir);