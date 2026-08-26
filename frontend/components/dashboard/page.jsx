import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import axios from "axios";

import Sidebar from "./sidebar/Sidebar.jsx";
import QueryInput from "./input/QueryInput.jsx";
import WelcomeDashboard from "./chat/WelcomeDashboard.jsx";
import ChatMessages from "./chat/ChatMessages.jsx";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:9090";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:9090";

const Dashboard = ({ initialChatId }) => {
    const router = useRouter();
    const chatId = initialChatId || router.query?.chatId;

    const [userInput, setUserInput] = useState("");
    const [chats, setChats] = useState([]);
    const [chatStarted, setChatStarted] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!chatId) return;

        setLoading(true);
        axios.get(`${backendUrl}/chat/${chatId}`)
            .then((res) => {
                if (res.data?.messages?.length > 0) {
                    setChats(res.data.messages);
                    setChatStarted(true);
                }
            })
            .catch((err) => {
                console.error("Failed to load chat:", err);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [chatId]);

    const handleSubmit = async () => {
        if (!userInput) {
            return;
        }
        const newChat = { role: "user", content: userInput };
        const updatedChats = [...chats, newChat];
        setChats(updatedChats);

        setLoading(true);
        setChatStarted(true);

        const response = axios
            .post("http://localhost:9090/chat/new", { input: userInput })
            .then((response) => {
                const output = response.data;
                const newChatId = output.chatId;
                if (newChatId) {
                    window.history.pushState(null, "", `/chat/${newChatId}`);
                }

                const assistantChat = { role: output.role || "assistant", content: output.content };
                setChats((prev) => [...prev, assistantChat]);
            })
            .catch((error) => {
                console.log({ error: error.message });
                const errorChat = {
                    role: "assistant",
                    content: "Sorry, I encountered an issue connecting to the server. Please check the backend connection."
                };
                setChats((prev) => [...prev, errorChat]);
            })
            .finally(() => {
                setLoading(false);
            });

        setUserInput("");
    };

    const handleNewChat = () => {
        setChatStarted(false);
        setChats([]);
        window.history.pushState(null, "", "/");
    };

    return (
        <>
            <Sidebar chats={chats} handleNewChat={handleNewChat} />
            <div className="chat-dashboard">
                {chatStarted ? <ChatMessages chats={chats} loading={loading} /> : <WelcomeDashboard setUserInput={setUserInput} />}
                <QueryInput userInput={userInput} setUserInput={setUserInput} handleSubmit={handleSubmit} />
            </div>
        </>
    );
};

export default Dashboard;