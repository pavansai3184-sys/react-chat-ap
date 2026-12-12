
import React, { useState } from "react";
import "./App.css";

const user_list = ["Alan", "Bob", "Carol", "Dean", "Elin"];

function App() {
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [showUsers, setShowUsers] = useState(false);

  const emojis = ["😀", "😂", "❤️", "🔥", "👍", "🎉"];

  const sendMessage = () => {
    if (!message.trim()) return;

    const randomUser =
      user_list[Math.floor(Math.random() * user_list.length)];

    const newMessage = {
      id: Date.now() + Math.random(),
      username: randomUser,
      text: message.trim(),
      likes: 0,
    };

    setMessages((prev) => [...prev, newMessage]);
    setMessage("");
    setShowUsers(false);
  };

  const likeMessage = (id) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === id
          ? { ...msg, likes: msg.likes + 1 }
          : msg
      )
    );
  };

  const addEmoji = (emoji) => {
    setMessage((prev) => prev + emoji);
  };

  const addMention = (username) => {
    setMessage((prev) => prev + username + " ");
    setShowUsers(false);
  };

  const handleChange = (value) => {
    setMessage(value);
    setShowUsers(value.endsWith("@"));
  };

  return (
    <div className="app">
      <div className="chat-container">

        <div className="chat-header">
          <h2>💬 React Chat App</h2>
          <span>Online Chat Room</span>
        </div>

        <div className="message-area">
          {messages.length === 0 && (
            <div className="empty-message">
              <h3>Welcome to Chat!</h3>
              <p>Start sending your messages.</p>
            </div>
          )}

          {messages.map((msg) => (
            <div className="message-card" key={msg.id}>
              <div className="message-content">
                <strong>{msg.username}</strong>
                <p>{msg.text}</p>
              </div>

              <button
                className="like-button"
                onClick={() => likeMessage(msg.id)}
              >
                ❤️ {msg.likes}
              </button>
            </div>
          ))}
        </div>

        <div className="input-section">

          {showUsers && (
            <div className="mention-list">
              {user_list.map((user) => (
                <button
                  key={user}
                  onClick={() => addMention(user)}
                >
                  @{user}
                </button>
              ))}
            </div>
          )}

          <div className="emoji-list">
            {emojis.map((emoji) => (
              <button
                key={emoji}
                onClick={() => addEmoji(emoji)}
              >
                {emoji}
              </button>
            ))}
          </div>

          <div className="chat-input">
            <input
              type="text"
              placeholder="Type your message... (use @ to mention)"
              value={message}
              onChange={(e) => handleChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
            />

            <button onClick={sendMessage}>
              Send ➤
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;
