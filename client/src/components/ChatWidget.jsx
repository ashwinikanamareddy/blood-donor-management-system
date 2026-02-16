import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

const ChatWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hi! I'm the BloodPing Assistant. Ask me how to register or raise a request.", sender: 'bot' }
    ]);
    const [input, setInput] = useState("");
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = input;
        setMessages(prev => [...prev, { text: userMsg, sender: 'user' }]);
        setInput("");

        // Simulate API Call to Backend
        try {
            // const res = await fetch('http://localhost:5000/api/chat/message', { ... });
            // const data = await res.json();

            // Mock Response for now
            setTimeout(() => {
                let reply = "I'm still learning. Try asking about 'register' or 'emergency'.";
                const lower = userMsg.toLowerCase();
                if (lower.includes('register')) reply = "You can register by clicking the 'Register as Donor' button on the home page.";
                if (lower.includes('emergency')) reply = "For emergencies, please use the Patient Dashboard to raise an alert immediately!";

                setMessages(prev => [...prev, { text: reply, sender: 'bot' }]);
            }, 1000);

        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="h-14 w-14 bg-blood-600 rounded-full flex items-center justify-center shadow-lg shadow-blood-600/40 hover:bg-blood-500 transition animate-bounce"
                >
                    <MessageCircle className="h-7 w-7 text-white" />
                </button>
            )}

            {isOpen && (
                <div className="bg-white w-80 h-96 rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden">
                    {/* Header */}
                    <div className="bg-blood-600 p-4 flex justify-between items-center text-white">
                        <h3 className="font-bold flex items-center gap-2">
                            <MessageCircle className="h-4 w-4" /> Assistant
                        </h3>
                        <button onClick={() => setIsOpen(false)}>
                            <X className="h-5 w-5 hover:text-gray-200" />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-gray-50">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] px-3 py-2 rounded-xl text-sm ${msg.sender === 'user' ? 'bg-blood-600 text-white rounded-br-none' : 'bg-white border border-gray-200 text-gray-700 rounded-bl-none shadow-sm'}`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-100 flex gap-2">
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type a message..."
                            className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blood-500 text-gray-900"
                        />
                        <button type="submit" className="p-2 bg-blood-600 rounded-lg text-white hover:bg-blood-500 transition">
                            <Send className="h-4 w-4" />
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default ChatWidget;
