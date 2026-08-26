import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import axios from "axios";

import Sidebar from "./sidebar/Sidebar.jsx";
import QueryInput from "./input/QueryInput.jsx";
import WelcomeDashboard from "./chat/WelcomeDashboard.jsx";
import ChatMessages from "./chat/ChatMessages.jsx";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:9090";

const Dashboard = ({ initialChatId }) => {
    const router = useRouter();
    const [currentChatId, setCurrentChatId] = useState(initialChatId || null);

    const [userInput, setUserInput] = useState("");
    const [chats, setChats] = useState([]);
    const [allChats, setAllChats] = useState([]);
    const [chatStarted, setChatStarted] = useState(false);
    const [loading, setLoading] = useState(false);

    const fetchAllChats = () => {
        axios.get(`${backendUrl}/chat/all`)
            .then((res) => {
                setAllChats(res.data || []);
            })
            .catch((err) => {
                console.error("Failed to load all chats:", err);
            });
    };

    useEffect(() => {
        fetchAllChats();
    }, []);

    const loadChat = (id) => {
        if (!id) return;
        setLoading(true);
        axios.get(`${backendUrl}/chat/${id}`)
            .then((res) => {
                if (res.data?.messages?.length > 0) {
                    setChats(res.data.messages);
                    setChatStarted(true);
                    setCurrentChatId(id);
                }
            })
            .catch((err) => {
                console.error("Failed to load chat:", err);
            })
            .finally(() => {
                setLoading(false);
            });
    };

    useEffect(() => {
        const id = initialChatId || router.query?.chatId;
        if (id) {
            loadChat(id);
        }
    }, [initialChatId, router.query?.chatId]);

    const handleSubmit = async () => {
        if (!userInput.trim()) {
            return;
        }
        const newChat = { role: "user", content: userInput };
        const updatedChats = [...chats, newChat];
        setChats(updatedChats);

        setLoading(true);
        setChatStarted(true);

        axios
            .post(`${backendUrl}/chat/new`, { userInput, chatId: currentChatId })
            .then((response) => {
                const output = response.data;
                const newChatId = output.chatId;
                if (newChatId && newChatId !== currentChatId) {
                    setCurrentChatId(newChatId);
                    window.history.pushState(null, "", `/chat/${newChatId}`);
                    fetchAllChats();
                }

                const assistantChat = { role: output.role || "assistant", content: output.content };
                setChats((prev) => [...prev, assistantChat]);
            })
            .catch((error) => {
                console.error("Chat error:", error);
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

    const handleSelectChat = (selectedId) => {
        if (selectedId === currentChatId) return;
        window.history.pushState(null, "", `/chat/${selectedId}`);
        loadChat(selectedId);
    };

    const handleNewChat = () => {
        setChatStarted(false);
        setChats([]);
        setCurrentChatId(null);
        window.history.pushState(null, "", "/");
    };

    return (
        <>
            <Sidebar 
                allChats={allChats} 
                activeChatId={currentChatId}
                handleSelectChat={handleSelectChat}
                handleNewChat={handleNewChat} 
            />
            <div className="chat-dashboard">
                {chatStarted ? <ChatMessages chats={chats} loading={loading} /> : <WelcomeDashboard setUserInput={setUserInput} />}
                <QueryInput userInput={userInput} setUserInput={setUserInput} handleSubmit={handleSubmit} />
            </div>
        </>
    );
};

export default Dashboard;