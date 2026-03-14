import mongoose from "mongoose";

const avaliacaoDoLivroSchema = mongoose.Schema(
    {

        livroId:{type:mongoose.Schema.Types.ObjectId,
        ref:'livro',
        required:true
    },
        comentario:{type:String, required: true},
        nota:{type: Number,required: true}
    }
)

const avaliacao = mongoose.model("avaliacao",avaliacaoDoLivroSchema)

export default avaliacao;