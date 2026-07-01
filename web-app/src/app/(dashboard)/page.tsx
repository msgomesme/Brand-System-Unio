"use client";

import React, { useState, useRef, useEffect } from 'react';
import "@/styles/home.css";

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Olá! Sou o Assistente Inteligente da Unio. Você pode me fazer perguntas sobre o nosso Brand System (como cores, arquétipos, tom de voz, manifesto ou posicionamento) e eu trarei as definições oficiais das diretrizes em tempo real.'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatHistoryRef = useRef<HTMLDivElement>(null);

  // Auto scroll para a mensagem mais recente
  useEffect(() => {
    if (chatHistoryRef.current) {
      chatHistoryRef.current.scrollTop = chatHistoryRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMessage: Message = {
      id: `msg-${Date.now()}-user`,
      sender: 'user',
      text: textToSend
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simular resposta baseada em palavra-chave com delay natural
    setTimeout(() => {
      const promptLower = textToSend.toLowerCase();
      let reply = "";

      if (promptLower.includes("cor") || promptLower.includes("hex") || promptLower.includes("paleta")) {
        reply = "De acordo com a diretriz **22-Paleta-de-Cores**, a Unio adota um contraste editorial sofisticado:\n\n" +
                "- **Fundo Primário (Off-white/Claro):** `#ffffff` para alta legibilidade e espaço em branco generoso (respiro).\n" +
                "- **Texto Principal (Escuro):** `#111111` para forte contraste.\n" +
                "- **Acentos e Destaques:** tons neutros e o preto puro (`#000000`).\n\n" +
                "Esta escolha garante um aspecto premium de 'manual impresso' e alta legibilidade em qualquer dispositivo.";
      } else if (promptLower.includes("tom") || promptLower.includes("voz") || promptLower.includes("falar") || promptLower.includes("comunicar")) {
        reply = "Conforme detalhado na diretriz **14-Tom-e-Voz**, nossa comunicação verbal rege-se pelos seguintes pilares:\n\n" +
                "1. **Direta e Elegante:** Evitamos rodeios e floreios desnecessários. Falamos com autoridade técnica.\n" +
                "2. **Criativa e Autônoma:** Encorajamos a liberdade do criador, mas com responsabilidade.\n" +
                "3. **Inspiradora e Séria:** Conectamos o showroom de automóveis de luxo à tecnologia com precisão editorial.\n\n" +
                "Evitamos gírias banais ou termos corporativos excessivamente genéricos.";
      } else if (promptLower.includes("arquetipo") || promptLower.includes("arquétipo")) {
        reply = "Segundo a diretriz **12-Arquetipos-da-Marca**, a personalidade da Unio divide-se entre:\n\n" +
                "- **O Criador (Predominante):** Focado na autonomia, invenção artística, controle do próprio destino e entrega de estética excepcional.\n" +
                "- **O Governante (Apoio):** Traz o senso de ordem, liderança de mercado, segurança comercial e posicionamento de elite.\n\n" +
                "Essa união gera uma identidade que lidera por meio da inovação estética com processos sólidos.";
      } else if (promptLower.includes("circle") || promptLower.includes("círculo") || promptLower.includes("propósito") || promptLower.includes("proposito")) {
        reply = "Com base na diretriz **06-Golden-Circle**, definimos nossa essência em 3 níveis:\n\n" +
                "- **Por Que (Causa):** Libertar a autonomia e o potencial de criação dos profissionais do showroom automotivo premium.\n" +
                "- **Como (Processo):** Através da união cirúrgica de design de alto padrão (Visual de Elite) e inteligência de aquisição comercial.\n" +
                "- **O Que (Produto):** Uma plataforma de gestão e ecossistema de marcas que define o novo padrão de valor para revendas premium.";
      } else if (promptLower.includes("manifesto")) {
        reply = "Na diretriz **17-Manifesto**, nosso grito de guerra é sintetizado na busca pela autonomia:\n\n" +
                "*'Não vendemos apenas tráfego ou números. Nós unimos a intenção do showroom de elite à inteligência digital. Autonomia para o criador, responsabilidade para o gestor. Nós somos a Unio.'*";
      } else {
        reply = "Interessante pergunta! Essa resposta está sendo simulada localmente pela interface de testes.\n\n" +
                "Na próxima etapa, esta **Prompt Area** será conectada a uma API de inteligência artificial (Supabase & LLM) que analisará todas as 28 diretrizes documentadas do diretório para responder suas perguntas com dados contextualizados em tempo real.";
      }

      const assistantMessage: Message = {
        id: `msg-${Date.now()}-assistant`,
        sender: 'assistant',
        text: reply
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  const handleSuggestionClick = (suggestionText: string) => {
    handleSend(suggestionText);
  };

  return (
    <div className="assistant-container">
      <header className="assistant-header">
        <h1 className="assistant-title">
          Unio Brand Assistant
        </h1>
        <p className="assistant-description">
          Acesse a inteligência central da Unio Comunicação e Marketing. Explore e converse diretamente com as nossas diretrizes de marca e posicionamento.
        </p>
      </header>

      {/* Histórico do Chat */}
      <div className="chat-area">
        <div className="chat-history no-scrollbar" ref={chatHistoryRef}>
          {messages.map((msg) => (
            <div key={msg.id} className={`chat-message ${msg.sender}`}>
              <span className="message-sender">
                {msg.sender === 'user' ? 'Você' : 'Assistente Unio'}
              </span>
              <div className="message-bubble">
                {msg.text.split('\n').map((paragraph, index) => {
                  if (paragraph.startsWith('- ') || paragraph.startsWith('* ')) {
                    return <li key={index} style={{ marginLeft: '1rem', marginBottom: '0.25rem' }}>{paragraph.substring(2)}</li>;
                  }
                  if (paragraph.trim().match(/^\d+\./)) {
                    return <div key={index} style={{ marginLeft: '1rem', marginBottom: '0.25rem' }}>{paragraph}</div>;
                  }
                  return <p key={index} style={{ marginBottom: paragraph ? '0.75rem' : '0' }}>{paragraph}</p>;
                })}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="chat-message assistant">
              <span className="message-sender">Assistente Unio</span>
              <div className="message-bubble" style={{ opacity: 0.6 }}>
                Digitando resposta...
              </div>
            </div>
          )}
        </div>

        {/* Prompt Area (Formulário) */}
        <form onSubmit={handleSubmit} className="prompt-area-container">
          <textarea
            className="prompt-input"
            rows={2}
            placeholder="Pergunte sobre as diretrizes da Unio..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend(input);
              }
            }}
          />
          <button type="submit" className="prompt-submit-btn" aria-label="Enviar prompt">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </button>
          
          <div className="prompt-note">
            <span className="prompt-note-indicator"></span>
            aqui vamos conectar uma ia para conversar com o sistema
          </div>
        </form>
      </div>

      {/* Ideias de Prompts */}
      <div className="suggestions-wrapper">
        <h3 className="suggestions-title">Ideias de prompts</h3>
        <div className="suggestions-grid">
          <button 
            type="button" 
            className="suggestion-card"
            onClick={() => handleSuggestionClick("Quais são as cores oficiais da Unio e seus hexadecimais?")}
          >
            <span className="suggestion-tag">Visual Identity</span>
            <p className="suggestion-text">"Quais são as cores oficiais da Unio e seus hexadecimais?"</p>
          </button>
          <button 
            type="button" 
            className="suggestion-card"
            onClick={() => handleSuggestionClick("Qual é o Tom de Voz definido para a nossa marca?")}
          >
            <span className="suggestion-tag">Verbal Identity</span>
            <p className="suggestion-text">"Qual é o Tom de Voz definido para a nossa marca?"</p>
          </button>
          <button 
            type="button" 
            className="suggestion-card"
            onClick={() => handleSuggestionClick("Explique a essência e o propósito do Golden Circle.")}
          >
            <span className="suggestion-tag">Brand Strategy</span>
            <p className="suggestion-text">"Explique a essência e o propósito do Golden Circle."</p>
          </button>
        </div>
      </div>
    </div>
  );
}
