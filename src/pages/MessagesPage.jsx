import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export const MessagesPage = ({ messages, setMessages }) => {
  const [text, setText] = useState("");

  const send = () => {
    if (!text.trim()) return;
    setMessages((m) => [
      ...m,
      { id: uuidv4(), from: "You", text: text.trim(), time: new Date().toLocaleTimeString() },
    ]);
    setText("");
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 flex flex-col h-[60vh]">
      <div className="flex-1 overflow-auto space-y-3 mb-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`p-3 rounded-xl ${
              msg.from === "You" ? "bg-blue-50 self-end" : "bg-slate-100 self-start"
            } max-w-md`}
          >
            <div className="text-sm text-slate-700">{msg.text}</div>
            <div className="text-xs text-slate-400 mt-1">{msg.time}</div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <input
          className="flex-1 px-3 py-2 rounded-lg border"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
        />
        <button onClick={send} className="px-4 py-2 bg-blue-600 text-white rounded-lg">
          Send
        </button>
      </div>
    </div>
  );
};
