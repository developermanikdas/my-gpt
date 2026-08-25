import { useState } from "react";
import axios from "axios";

import Sidebar from "./sidebar/Sidebar.jsx";
import QueryInput from "./input/QueryInput.jsx";
import WelcomeDashboard from "./chat/WelcomeDashboard.jsx";
import ChatMessages from "./chat/ChatMessages.jsx";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:9090";



const Dashboard = () => {

    const [userInput, setUserInput] = useState("");
    const [chats, setChats] = useState([]);
    const [chatStarted, setChatStarted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {

        if (!userInput) {
            return;
        }

        const newChat = { role: "user", content: userInput }
        setChats((prev) => [...prev, newChat]);

        setLoading(true);
        setChatStarted(true);

        const response = axios
            .post(`${backendUrl}/chat/new`, { input: userInput })
            .then((response) => {
                const output = response.data; 
                const newChat = { role: output.role || "assistant", content: output.content }
                setChats((prev) => [...prev, newChat]);
            }).catch((error) => {
                console.log({ error: error.message });
                const errorChat = {
                    role: "assistant",
                    content: "Sorry, I encountered an issue connecting to the server. Please check the backend connection."
                };
                setChats((prev) => [...prev, errorChat]);
            }).finally(() => {
                setLoading(false);
            });

        setUserInput("");
    }





    return <>
        <Sidebar />
        <div className="chat-dashboard">
            {chatStarted ? <ChatMessages chats={chats} loading={loading} /> : <WelcomeDashboard />}
            <QueryInput userInput={userInput} setUserInput={setUserInput} handleSubmit={handleSubmit} />
        </div>
    </>
}

export default Dashboard; 