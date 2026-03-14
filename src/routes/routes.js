import express from "express"
import Administrador from "../controllers/adminControllers.js"
import Leitor from "../controllers/leitorControllers.js"
import administradorBiblioteca from "../middlewares/admin.js"
import avaliarTokens from "../middlewares/seguranca.js"

const Router = express.Router()

Router.post("/criarLivro",Administrador.CadastrarLivros,)
Router.get("/buscarLivro",Administrador.exibirLivros,)
Router.put("/atualizarLivro/:id",administradorBiblioteca,Administrador.atualizarLivro,)
Router.delete("/deletarLivro/:id",administradorBiblioteca,Administrador.deletarLivro,)
Router.post("/criarUsuario", Leitor.criarLeitor)
Router.post("/loginUsuario",Leitor.loginLeitor)
Router.post("/comentarios",avaliarTokens,Leitor.AvaliarLivro)
Router.get("/listarComentarios",Leitor.listarAvaliacoes)

export default Router