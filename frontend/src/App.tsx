import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios';

interface Message {
  id: number;
  sender: 'user' | 'bot';
  content: string;
  createdAt: string;
  summary?: string;
  department?: string;
}

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    axios.get<Message[]>('/messages').then(res => setMessages(res.data));
  }, []);
0
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const res = await axios.post<Message[]>('/messages', { content: input });
    setMessages(prev => [...prev, ...res.data]);
    setInput('');
  };

  return (
    <div style={{ maxWidth: 480, margin: '40px auto', border: '1px solid #ccc', borderRadius: 8, padding: 24, background: '#fff', boxShadow: '0 2px 8px #0001' }}>
      <h2>Agente de Triagem Inteligente</h2>
      <div style={{ minHeight: 320, maxHeight: 400, overflowY: 'auto', marginBottom: 16, background: '#f9f9f9', padding: 12, borderRadius: 6 }}>
        {messages.map(msg => (
          <div key={msg.id} style={{ textAlign: msg.sender === 'user' ? 'right' : 'left', margin: '8px 0' }}>
            <div style={{ display: 'inline-block', background: msg.sender === 'user' ? '#d1e7dd' : '#e2e3e5', color: '#222', padding: '8px 14px', borderRadius: 16, maxWidth: 320 }}>
              {msg.content}
              {msg.sender === 'bot' && msg.summary && (
                <div style={{ fontSize: 12, color: '#555', marginTop: 4 }}>
                  <b>Resumo:</b> {msg.summary}<br />
                  <b>Setor:</b> {msg.department}
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={sendMessage} style={{ display: 'flex', gap: 8 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Digite sua mensagem..."
          style={{ flex: 1, padding: 10, borderRadius: 6, border: '1px solid #bbb' }}
        />
        <button type="submit" style={{ padding: '0 18px', borderRadius: 6, background: '#198754', color: '#fff', border: 'none' }}>
          Enviar
        </button>
      </form>
    </div>
  );
};

export default App;
