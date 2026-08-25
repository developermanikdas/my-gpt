import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import getGroqResponse from "./services/groq.service.js";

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
    const { input } = req.body;
    const response = await getGroqResponse(input);
    const { role, content } = response.choices[0].message;
    res.send({ "role": role, "content": content })

});

const PORT = process.env.PORT || 9090;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
