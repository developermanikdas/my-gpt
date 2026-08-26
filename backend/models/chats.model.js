import mongoose from "mongoose";

const ChatShema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    messages: [
        {
            role: {
                type: String,
                required: true
            },
            content: {
                type: String,
                required: true
            }
        }
    ]
})

const Chat = new mongoose.model("Chat", ChatShema);

export default Chat;