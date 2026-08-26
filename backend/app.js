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
    try {
        const { userInput, chatId } = req.body;
        if (!userInput) {
            return res.status(400).json({ error: "userInput is required" });
        }

        let chatDoc = null;
        if (chatId) {
            chatDoc = await Chat.findById(chatId);
        }

        if (!chatDoc) {
            chatDoc = new Chat({
                title: userInput.slice(0, 50),
                messages: [{ role: "user", content: userInput }]
            });
        } else {
            chatDoc.messages.push({ role: "user", content: userInput });
        }

        await chatDoc.save();

        const messages = chatDoc.messages.map((msg) => ({
            role: msg.role,
            content: msg.content
        }));

        const response = await getGroqResponse(messages);
        const { role, content } = response.choices[0].message;

        chatDoc.messages.push({ role, content });
        await chatDoc.save();

        res.send({ role, content, chatId: chatDoc._id });
    } catch (error) {
        console.error("Error in /chat/new:", error);
        res.status(500).json({ error: error.message || "Failed to process chat" });
    }
});


// Get all chats for sidebar
app.get("/chat/all", async (req, res) => {
    try {
        const chats = await Chat.find({}, "_id title").sort({ _id: -1 });
        res.json(chats);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Load a chat by ID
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
