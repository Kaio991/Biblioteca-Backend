import leitor from "../models/modelLeitor.js"
import jwt from "jsonwebtoken"

const administradorBiblioteca = async (req,res,next)=> {
    const token = req.headers.authorization?.split(" ")[1]
    if (!token) {
        return res.status(401).json({message:"token nao fornecido"})
    }
    try {
        const decoded = jwt.verify(token,process.env.SECRET)
        
        const usuario = await leitor.findById(decoded.id)

        if (!usuario || usuario.role !== "admin") {
            return res.status(401).json({message: "role invalido area somente para administradores"})
        }
        req.usuarioId = decoded.id
        next()
    } catch (error) {
        return res.status(401).json({message:" token invalido ou expirado"})
    }
}

export default administradorBiblioteca