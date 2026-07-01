"use client";

import React from 'react';
import Link from 'next/link';
import "@/styles/login.css";

export default function LoginPage() {
  return (
    <div className="login-container">
      {/* Painel Esquerdo: Formulário */}
      <div className="login-left">
        <header className="login-header">
          <div className="login-logo">
            <Link href="/">UNIO</Link>
          </div>
        </header>

        <div className="login-form-wrapper">
          <h1 className="login-title">Acesse o Brand System</h1>
          <p className="login-subtitle">
            Seja bem-vindo ao portal oficial de diretrizes da Unio Comunicação e Marketing. Use suas credenciais corporativas.
          </p>

          <form className="login-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label className="form-label" htmlFor="email">E-mail corporativo</label>
              <input 
                className="form-input" 
                type="email" 
                id="email" 
                placeholder="seu-nome@unio.com.br" 
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">Senha de acesso</label>
              <input 
                className="form-input" 
                type="password" 
                id="password" 
                placeholder="••••••••" 
                required 
              />
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input type="checkbox" className="checkbox-input" />
                Lembrar de mim
              </label>
              <a href="#" className="forgot-link">Esqueceu a senha?</a>
            </div>

            <button type="submit" className="login-button">
              Entrar na plataforma
            </button>
          </form>
        </div>

        <footer className="login-footer">
          Unio Comunicação e Marketing &copy; {new Date().getFullYear()}. Todos os direitos reservados.
        </footer>
      </div>

      {/* Painel Direito: Animação de Gradiente */}
      <div className="login-right">
        <div className="gradient-bg">
          <div className="gradient-sphere sphere-1" />
          <div className="gradient-sphere sphere-2" />
          <div className="gradient-sphere sphere-3" />
          <div className="gradient-sphere sphere-4" />
        </div>
        <div className="glass-overlay" />
        
        <div className="brand-quote">
          <p className="quote-text">
            &ldquo;Autonomia, criação e responsabilidade. O ecossistema de criadores começa aqui.&rdquo;
          </p>
          <span className="quote-author">Unio Comunicação e Marketing</span>
        </div>
      </div>
    </div>
  );
}
