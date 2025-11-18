import usuariosModelo from "../models/usuarios.js";
import bcrypt from 'bcryptjs';
import { generateToken } from "../helpers/auth.js";

class usuariosController{
    constructor(){}

    async register(req,res){
        try {
            const {email,nombre,password,rol,activo} = req.body;

            const UsuarioExiste = await usuariosModelo.getOne( {email} );
            if (UsuarioExiste) {
                return  res.status(400).json({message: "El usuario ya existe"});
            }
            const encriptarPassword = await bcrypt.hash(password,10);
            const nuevoUsuario = {
                nombre, email, password: encriptarPassword, rol, activo
            };

            const data = await usuariosModelo.create(nuevoUsuario);
            res.status(201).json({data});
        } catch (error) {
            console.log(error)
            res.status(500).json({message: "Error al crear el usuario", error});
        }
    }

    async login(req,res){
        try {
            const {email, password} = req.body;
            const usuario = await usuariosModelo.getOne( {email} );
            if (!usuario) {
                return res.status(400).json({message: "Usuario no encontrado"});
            }
            
            const passwordValido = await bcrypt.compare(password, usuario.password);
            if (!passwordValido) {
                return res.status(400).json({message: "Contraseña incorrecta"});
            }
            
            const token =  generateToken(email);
            console.log(token)
            res.status(200).json({message: "Login exitoso", token});
        } catch (error) {
            console.log(error)
            res.status(500).json({message: "Error al iniciar sesion", error});
        }   
    }

    async profile(req,res){
        try {
            
            const usuario = await usuariosModelo.getOne({ email:req.emailConectado} );

            if (!usuario) {
                return res.status(400).json({message: "Usuario no encontrado"});
            }
            res.status(200).json({usuario});
        }
        catch (error) {
            console.log(error)
            res.status(500).json({message: "Error al obtener el perfil", error});
        }
    }
}
export default new usuariosController();