import React, { useState, useRef, useEffect } from 'react';

const FAQBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hi! I am the Healthcare AI Assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const generateAIResponse = (userInput) => {
    const text = userInput.toLowerCase();
    
    if (text.includes('volunteer')) {
      return "To volunteer, click the 'Volunteer' link at the top and fill out the form. We'd love your help!";
    } else if (text.includes('free') || text.includes('cost') || text.includes('pay')) {
      return "Yes, all of our patient support services are 100% free of charge.";
    } else if (text.includes('time') || text.includes('long') || text.includes('when')) {
      return "Our team usually reviews requests and responds within 24 to 48 hours.";
    } else if (text.includes('hello') || text.includes('hi') || text.includes('hey')) {
      return "Hello! Let me know if you need help with registration or support.";
    } else if (text.includes('do') || text.includes('help') || text.includes('support')) {
      return "I can answer FAQs about volunteering, patient support costs, and response times. Try asking 'Is it free?' or 'How do I volunteer?'";
    } else if (text.includes('contact') || text.includes('reach')) {
      return "You can reach our team by clicking the 'Contact' link in the navigation bar.";
    } else {
      return "I'm a simple AI concept right now! Please use the Contact Form for more specific questions.";
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse = { sender: 'bot', text: generateAIResponse(userMessage.text) };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="faq-bot-container">
      {isOpen && (
        <div className="faq-window">
          <div className="faq-header">
            <h3>AI Assistant Concept</h3>
            <button onClick={() => setIsOpen(false)}>✖</button>
          </div>
          <div className="faq-content">
            {messages.map((msg, index) => (
              <div key={index} className={`message-bubble ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
            {isTyping && (
              <div className="message-bubble bot typing-indicator">
                <span></span><span></span><span></span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <form className="faq-input-area" onSubmit={handleSend}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
            />
            <button type="submit">Send</button>
          </form>
        </div>
      )}
      <button className="faq-toggle-btn" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? 'Close Chat' : '💬 Ask AI'}
      </button>
    </div>
  );
};

export default FAQBot;