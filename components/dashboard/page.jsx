import Sidebar from "./sidebar/Sidebar.jsx"
import QueryInput from "./input/QueryInput.jsx";
import WelcomeDashboard from "./chat/WelcomeDashboard.jsx";
import ChatMessages from "./chat/ChatMessages.jsx";

const Dashboard = () => {
    const isChatActive = false;
    return <>
        <Sidebar />
        <div className="chat-dashboard">
            {isChatActive ? <ChatMessages /> : <WelcomeDashboard />}
            <QueryInput />
        </div>
    </>
}

export default Dashboard; 