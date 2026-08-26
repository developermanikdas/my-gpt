import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import getGroqResponse from "./services/groq.service.js";
import Chat from "./models/chats.model.js";
import mongoose from "mongoose";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

app.get("/health-check", (req, res) => {
    res.status(200).send("OK");
});

app.get("/", (req, res) => {
    res.status(200).send("Welcome to My GPT");
});

app.post("/chat/new", async (req, res) => {
    const userInput = req.body.userInput;

    const newChat = new Chat({
        title: userInput,
        messages: [{ role: "user", content: userInput }]
    })
    const savedChats = await newChat.save();


    const messages = savedChats.messages.map((msg) => ({
        role: msg.role,
        content: msg.content
    }));


    const response = await getGroqResponse(messages);
    const { role, content } = response.choices[0].message;

    savedChats.messages.push({ role, content });
    await savedChats.save();

    res.send({ role, content, chatId: savedChats._id });
});


// 2. Add endpoint to load a chat by ID
app.get("/chat/:chatId", async (req, res) => {
    try {
        const chat = await Chat.findById(req.params.chatId);
        if (!chat) return res.status(404).json({ error: "Chat not found" });
        res.json(chat);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const PORT = process.env.PORT || 9090;

mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("Connected to MongoDB");
}).catch((err) => {
    console.log("Failed to connect to MongoDB", err);
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
