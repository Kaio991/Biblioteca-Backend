import leitor from "../models/modelLeitor.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import avaliacao from "../models/modelAvaliacao.js";
import livro from "../models/modelLivro.js";

const SECRET = process.env.SECRET

class Leitor{

    static criarLeitor = async (req,res) => {
        const {nome,senha,role} = req.body
        if (!nome || !senha) {
            return res.status(401).send(`erro ao criar usuario verifique seu nome, ou idade`)

        }else if(role && role !== "leitor" && role !=="admin"){
            return res.status(401).json({message: "por favor no role digite admin ou leitor"})
        }

        try {
            const senhaSegura = await bcrypt.hash(senha,10)

            const novoUsuario = new leitor(
                {
                    nome: nome,
                    senha: senhaSegura,
                    role: role || "admin"
                }
            )
            await novoUsuario.save()

            return res.status(200).json(
                {
                    message: `usuario criado com sucesso parabens!`
                }
            )
        } catch (error) {
            return res.status(403).json({message: error.message})
        }
    }

    static loginLeitor = async (req,res) => {
        const {nome,senha} = req.body
        if (!nome || !senha) {
            return res.status(401).send("nome ou senha invalidos tente novamente!")
        }
        try {
            const usuarioProcurado = await leitor.findOne({nome:nome})
            if (!usuarioProcurado) {
                return res.status(403).send("usuario nao encontrado")
            }
            const senhaComparada = await bcrypt.compare(senha,usuarioProcurado.senha)

            if (!senhaComparada) {
                return res.status(401).send("senha incorreta")
            }
            
            const token = jwt.sign(
            {
                    id: usuarioProcurado._id,    
             },
             SECRET,
            { expiresIn: "1h" }
            ); 

            return res.status(200).json({
                     message: "usuario logado com sucesso",
                     token: token, 
                     usuario: usuarioProcurado
            });
                
        
        } catch (error) {
            return res.status(401).send("usuario nao existe")
        } 

    }

     static exibirLivros = async (req,res) => {
        const {titulo} = req.body
        if (!titulo) {
            return res.status(401).send("por favor verificar nome")
        }
        const livroAchado = await livro.findOne({titulo})
        if (!livroAchado) {
            return res.status(401).send("livro nao encontrado")
        }
        return res.status(200).json({livroAchado})
    }
//melhora a avaliarLivro amanha
    static AvaliarLivro = async (req,res) => {
     const {livroId,comentario,nota} = req.body
     const leitorId = req.usuarioId

    if (!comentario || !nota) {
         return res.status(401).json({message: "por favor verifique sua nota ou seu comentario"})
    }
    try {
        const novaAvaliacao = await avaliacao.create(
            {
                leitorId,
                livroId,
                comentario,
                nota
            }
        )
        await livro.findByIdAndUpdate(livroId,
            {
                $push:{avaliacoes:novaAvaliacao._id}
            }
        )

        return res.status(200).json(
            {
                message: "avaliacao enviada com sucesso",
                avaliacao: novaAvaliacao
            }
        )
        
    } catch (error) {
        return res.status(403).json({message : "falha ao publicar avaliacao"})
        }
    }

    static listarAvaliacoes = async (req,res) => {
        try {
            const listarTodaAsAvaliacoes = await avaliacao.find().populate("livroId")

             return res.status(200).json(
            {
                listarTodaAsAvaliacoes
            }
        )

        } catch (error) {
            return res.status(500).json({message: "erro ao listar avaliacoes"})
        }
       
    }
}
export default Leitor