import React from 'react';

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <div className="logo">
            <div className="logo-icon">☁️</div>
            <h1>Timeweb Cloud</h1>
          </div>
          <div className="badge">MCP Server</div>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <div className="hero">
            <h2 className="hero-title">
              Деплой приложений стал еще проще!
            </h2>
            <p className="hero-subtitle">
              Timeweb Cloud теперь поддерживает MCP (Model Context Protocol) 
              для автоматизированного деплоя приложений в Apps
            </p>
          </div>

          <div className="features">
            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Быстрый деплой</h3>
              <p>Развертывайте приложения одним кликом через MCP сервер</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Автоматизация</h3>
              <p>Полная автоматизация процесса деплоя без ручного вмешательства</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🔧</div>
              <h3>Простая интеграция</h3>
              <p>Легко интегрируйте MCP сервер в ваши существующие проекты</p>
            </div>
          </div>

          <div className="cta-section">
            <h3>Готовы попробовать?</h3>
            <p>Начните использовать MCP сервер Timeweb Cloud уже сегодня</p>
            <div className="cta-buttons">
              <button className="btn btn-primary">Начать деплой</button>
              <button className="btn btn-secondary">Документация</button>
            </div>
          </div>

          <div className="info-section">
            <div className="info-card">
              <h4>Что такое MCP?</h4>
              <p>
                Model Context Protocol (MCP) — это открытый стандарт для интеграции 
                AI-моделей с внешними системами и инструментами. Timeweb Cloud использует 
                MCP для обеспечения простого и надежного деплоя приложений.
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Timeweb Cloud. Все права защищены.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;