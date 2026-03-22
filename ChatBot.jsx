import { useState, useRef, useEffect } from "react";

function ChatBot({ isOpen, setIsOpen }) {
  const [messages, setMessages] = useState([
    { role: "bot", content: "Hey 👋 I am your AI assistant!" }
  ]);
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", content: input };

    setMessages(prev => [...prev, userMsg]);
    setInput("");

    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: input,
        }),
      });

      const data = await res.json();

      setMessages(prev => [
        ...prev,
        { role: "bot", content: data.reply }
      ]);

    } catch (error) {
      console.error("ERROR:", error);

      setMessages(prev => [
        ...prev,
        { role: "bot", content: "❌ Cannot connect to server" }
      ]);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-20 right-6 w-96 h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col z-50">

      {/* HEADER */}
      <div className="flex justify-between items-center p-4 border-b">
        <h2 className="font-semibold">AI Assistant 🤖</h2>
        <button onClick={() => setIsOpen(false)}>✖</button>
      </div>

      {/* CHAT */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`px-4 py-2 rounded-xl max-w-[75%] text-sm ${
                msg.role === "user"
                  ? "bg-blue-500 text-white"
                  : "bg-white border"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        <div ref={chatEndRef}></div>
      </div>

      {/* INPUT */}
      <div className="p-3 border-t flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something..."
          className="flex-1 border rounded-lg px-3 py-2 outline-none"
        />

        <button
          onClick={sendMessage}
          className="bg-black text-white px-4 rounded-lg"
        >
          Send
        </button>
      </div>

    </div>
  );
}

export default ChatBot;