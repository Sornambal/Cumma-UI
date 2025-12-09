import { useState } from "react";

export default function App() {
  const [isChat, setIsChat] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState("Idea Validation Agent");
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const agents = [
    "Idea Validation Agent",
    "Customer Sentiment Analysis Agent",
    "Value Proposition Design Agent",
    "Customer Identification Agent",
    "Legal Document Agent",
    "UI/UX Optimization Agent",
    "Bug Detection & Resolution Agent",
    "Financial Planning Agent",
    "Investor Discovery Agent",
    "Investor Relations Agent",
    "Mail Automation Agent"
  ];


  const sendMessage = () => {
    if (!message.trim()) return;

    setChat((prev) => [...prev, { role: "user", text: message }]);
    
    // Simulate agent response
    setTimeout(() => {
      setChat((prev) => [...prev, { 
        role: "agent", 
        text: `Thanks for reaching out to ${selectedAgent}. I'm here to help with your question: "${message}"`
      }]);
    }, 500);
    
    setMessage("");
  };

  const handleStartChat = () => {
    setChat([]);
    setIsChat(true);
  };

  if (isChat) {
    return (
      <div className="chat-layout">
        {/* Sidebar */}
        <div className="sidebar">
          <div className="sidebar-header">Cumma AI</div>
          <div className="sidebar-title">Select an Agent</div>
          {agents.map((agent) => (
            <button
              key={agent}
              onClick={() => {
                setSelectedAgent(agent);
                setChat([]);
              }}
              className={`agent-btn ${selectedAgent === agent ? "active" : ""}`}
            >
              {agent}
            </button>
          ))}
        </div>

        {/* Chat Area */}
        <div className="chat-container">
          <div className="chat-header">
            <h2>{selectedAgent}</h2>
            <button className="back-btn" onClick={() => setIsChat(false)}>← Back</button>
          </div>

          <div className="chat-messages">
            {chat.length === 0 && (
              <div className="empty-chat">
                Start chatting with {selectedAgent.split(" ")[0]}...
              </div>
            )}
            {chat.map((msg, index) => (
              <div key={index} className={`message ${msg.role}`}>
                <div className="message-content">{msg.text}</div>
              </div>
            ))}
          </div>

          <div className="chat-input-area">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), sendMessage())}
              placeholder="Type your message here... (Shift+Enter for new line)"
              className="message-input"
              rows="3"
            />
            <button onClick={sendMessage} className="send-btn">Send</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="landing-page">
      {/* Header */}
      <div className="landing-header">
        <h1>Cumma AI</h1>
      </div>

      {/* Agents Grid */}
      <div className="landing-agents">
        <div className="agents-container">
          {agents.map((agent) => (
            <div key={agent} className="agent-card-small">
              <div className="agent-icon-small">🤖</div>
              <div className="agent-name-small">{agent}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="cta-landing">
        <button className="cta-button-big" onClick={handleStartChat}>
          Start Chatting
        </button>
      </div>
    </div>
  );
}
