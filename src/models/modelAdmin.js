import mongoose from "mongoose";

const AdminSchema = mongoose.Schema(
    {
        id:{type: mongoose.Schema.Types.ObjectId},
        nome: String,
        idade: Number,
        role: {
            type: String,
            default:"admin"
        }
    }
)

const admin = mongoose.model("admin",AdminSchema)

export default admin