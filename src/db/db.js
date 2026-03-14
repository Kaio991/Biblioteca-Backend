import mongoose from "mongoose"

const db = mongoose.connect("mongodb://localhost:27017/Bibliboteca")
.then(()=>{
    console.log("conexao feita com sucesso");
})
.catch((error)=>{
    console.log("erro ao entrar no banco de dados");
});

export default db;

