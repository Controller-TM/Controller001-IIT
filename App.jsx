import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import Scanner from './components/Scanner';
import Journal from './components/Journal';
import RiskCalculator from './components/RiskCalculator';
import Settings from './components/Settings';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [liveData, setLiveData] = useState({
    eurusd: 1.1577,
    gbpusd: 1.3394,
    gold: 4315.64,
    btc: 66047,
    fearGreed: 41,
  });

  useEffect(() => {
    // Simulate live data updates
    const interval = setInterval(() => {
      setLiveData(prev => ({
        eurusd: (Math.random() * 0.01 - 0.005 + prev.eurusd).toFixed(4),
        gbpusd: (Math.random() * 0.01 - 0.005 + prev.gbpusd).toFixed(4),
        gold: (Math.random() * 20 - 10 + prev.gold).toFixed(2),
        btc: (Math.random() * 500 - 250 + prev.btc).toFixed(0),
        fearGreed: prev.fearGreed,
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard':
        return <Dashboard liveData={liveData} />;
      case 'scanner':
        return <Scanner />;
      case 'journal':
        return <Journal />;
      case 'riskCalc':
        return <RiskCalculator />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard liveData={liveData} />;
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <h1>🎯 CONTROLLER-001 · IIT</h1>
          <p>Institutional ICT Intelligence Terminal</p>
        </div>
      </header>

      <nav className="app-nav">
        <div className="container">
          <div className="nav-tabs">
            <button 
              className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              📊 Dashboard
            </button>
            <button 
              className={`nav-tab ${activeTab === 'scanner' ? 'active' : ''}`}
              onClick={() => setActiveTab('scanner')}
            >
              🔍 Scanner
            </button>
            <button 
              className={`nav-tab ${activeTab === 'journal' ? 'active' : ''}`}
              onClick={() => setActiveTab('journal')}
            >
              📖 Journal
            </button>
            <button 
              className={`nav-tab ${activeTab === 'riskCalc' ? 'active' : ''}`}
              onClick={() => setActiveTab('riskCalc')}
            >
              💰 Risk Calc
            </button>
            <button 
              className={`nav-tab ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              ⚙️ Settings
            </button>
          </div>
        </div>
      </nav>

      <main className="app-content">
        <div className="container">
          {renderContent()}
        </div>
      </main>

      <footer className="app-footer">
        <p>Capital Preservation First. Opportunity Selection Second. Profit Third.</p>
      </footer>
    </div>
  );
}

export default App;
