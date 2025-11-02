import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import Configuration from './components/Configuration';
import Monitoring from './components/Monitoring';
import Control from './components/Control';
import Logs from './components/Logs';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [networkStatus, setNetworkStatus] = useState({});

  // Fetch network status periodically
  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/network/status');
        const data = await response.json();
        setNetworkStatus(data);
      } catch (error) {
        console.error('Error fetching status:', error);
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>5G Research Experimentation Platform</h1>
        <div className="status-indicator">
          <span className={`status-dot ${networkStatus.overall}`}></span>
          <span>Network: {networkStatus.overall || 'Loading...'}</span>
        </div>
      </header>

      <nav className="app-nav">
        <button
          className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          📊 Dashboard
        </button>
        <button
          className={`nav-btn ${activeTab === 'configuration' ? 'active' : ''}`}
          onClick={() => setActiveTab('configuration')}
        >
          ⚙️ Configuration
        </button>
        <button
          className={`nav-btn ${activeTab === 'monitoring' ? 'active' : ''}`}
          onClick={() => setActiveTab('monitoring')}
        >
          📈 Monitoring
        </button>
        <button
          className={`nav-btn ${activeTab === 'control' ? 'active' : ''}`}
          onClick={() => setActiveTab('control')}
        >
          🎮 Control
        </button>
        <button
          className={`nav-btn ${activeTab === 'logs' ? 'active' : ''}`}
          onClick={() => setActiveTab('logs')}
        >
          📋 Logs
        </button>
      </nav>

      <main className="app-content">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'configuration' && <Configuration />}
        {activeTab === 'monitoring' && <Monitoring />}
        {activeTab === 'control' && <Control />}
        {activeTab === 'logs' && <Logs />}
      </main>
    </div>
  );
}

export default App;
