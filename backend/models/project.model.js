import mongoose from "mongoose";

const ProjectShema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    chats: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Chat"
        }
    ]
})

const Project = mongoose.models.Project || mongoose.model("Project", ProjectShema);

export default Project; 