import jwt from 'jsonwebtoken';

export const generateToken = (email) => {
    return jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '1h' });
}

export const verifyToken = ( req, res,next ) => {

    const requestToken = req.header('Authorization')?.replace('Bearer ','');
    console.log(requestToken)

    if(!requestToken){
        return res.status(401).json({message: "Token no proporcionado"});
    }

    try {
        const dataToken = jwt.verify(requestToken, process.env.JWT_SECRET);
        console.log(dataToken)
        req.emailConectado = dataToken.email;
        next();
    } catch (error) {
        console.log(error)
        return res.status(401).json({message: "Token invalido"});
    }   

}