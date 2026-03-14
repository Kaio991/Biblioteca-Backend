import mongoose from "mongoose";

 
const livroSchema = new mongoose.Schema(
    {
        id: {type: mongoose.Schema.Types.ObjectId},
        titulo: String,
        autor: String,
        ndp: Number
    }
);

const livro = mongoose.model("livro",livroSchema);

export default livro;
