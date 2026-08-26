import { useRouter } from "next/router";
import Dashboard from "../../components/dashboard/page.jsx";

export default function ChatPage() {
    const router = useRouter();
    const { chatId } = router.query;

    return (
        <main>
            <Dashboard initialChatId={chatId} />
        </main>
    );
}