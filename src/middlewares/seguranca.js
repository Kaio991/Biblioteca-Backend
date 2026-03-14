import jwt from "jsonwebtoken"

function avaliarTokens(req,res,next) {

    try {
        const tokenRecebido = req.headers.authorization
        if (!tokenRecebido) {
            return res.status(403).json({message: "token invalido!"})
        }
        const tokenLimpo = tokenRecebido.split(" ")[1] || tokenRecebido
        jwt.verify(tokenLimpo,process.env.SECRET,(err,decoded)=>{
            if (err) {
                return res.status(401).json({message: "seu token esta invalido"})
            }
            req.usuarioId = decoded.id
            next()
        })
    } catch (error) {
        return res.status(403).json({message: "nao foi possivel acessar essa area verificar token"})
    }
}

export default avaliarTokens