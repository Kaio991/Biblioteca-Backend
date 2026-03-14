import mongoose from "mongoose";

const leitorSchema = mongoose.Schema(
    {
        id: {type: mongoose.Schema.Types.ObjectId},
        nome: String,
        senha: String,
        role: String
        
    }
)

const leitor = mongoose.model("leitor",leitorSchema)

export default leitor