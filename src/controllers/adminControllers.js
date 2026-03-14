import admin from "../models/modelAdmin.js";
import livro from "../models/modelLivro.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

class Administrador {
    static CadastrarLivros = async(req,res) =>{
        const {id,titulo,autor,ndp} = req.body
        if (!titulo || !autor || !ndp) {
            return res.status(403).send("por favor verificar ")
        }
        const livroCriado = await new livro(req.body)
        await livroCriado.save()
        return res.status(200).send("livro adicionado com sucesso parabens !")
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

    static atualizarLivro = async (req,res) => {
      try {
         const {id} = req.params
          if (!id) {
            return res.status(403).send("por favor inserir id valido")
        }
      const livroAtualizado = await livro.findByIdAndUpdate(id,{$set:req.body})

        return res.status(200).json(
            {
                message: `livro atualizado com sucesso`
            }
        )
      } catch (error) {
        return res.status(403).send("erro pra atualizar livro", error)
      }
    }

    static deletarLivro = async (req,res) => {
        try {
            const {id} = req.params
            if (!id) {
                return res.status(403).send("livro nao encontrado")
            }
            const livroDeletado = await livro.findByIdAndDelete(id, {$set: req.params})

            return res.status(200).json(
                {
                    message: "livro deletado com sucesso",
                    livro: livroDeletado
                }
            )
        } catch (error) {
            return res.status(401).send("erro ao deletar livro")
        }
    }
    
}

export default Administrador