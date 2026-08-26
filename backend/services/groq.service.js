import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();
const groq = new Groq();

const getGroqResponse = async (messages) => {
    return groq.chat.completions.create({
        messages: messages,
        model: "openai/gpt-oss-20b",
    });
};

// const main = async () => {
//   const data = await getGroqResponse("Hello");
//   console.log(data.choices[0].message)
// }

// main(); 

export default getGroqResponse; 

