import { useEffect, useRef, useState } from "react";

export default function Chat() {
  const socketRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    socketRef.current = new WebSocket("wss://echo.websocket.org");

    socketRef.current.onmessage = (event) => {
      setMessages((prev) => [...prev, event.data]);
    };

    return () => {
      socketRef.current.close();
    };
  }, []);

  const sendMessage = () => {
    socketRef.current.send(input);
    setInput("");
  };

  return (
    <div>
      <h2>Chat</h2>

      {messages.map((msg, i) => (
        <p key={i}>{msg}</p>
      ))}

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}