import React, { useState } from 'react';

function Control() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleStartCore = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/network/start-core', {
        method: 'POST'
      });
      const data = await res.json();
      setMessage('✓ Core network started!');
    } catch (error) {
      setMessage('✗ Error starting core network');
    }
    setLoading(false);
    setTimeout(() => setMessage(''), 3000);
  };

  const handleStopCore = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/network/stop-core', {
        method: 'POST'
      });
      const data = await res.json();
      setMessage('✓ Core network stopped!');
    } catch (error) {
      setMessage('✗ Error stopping core network');
    }
    setLoading(false);
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div>
      <h2>Network Control</h2>
      
      {message && (
        <div style={{
          marginTop: '20px',
          padding: '10px 15px',
          background: '#e8f5e9',
          border: '1px solid #4caf50',
          borderRadius: '4px',
          color: '#2e7d32'
        }}>
          {message}
        </div>
      )}

      <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
        <button
          onClick={handleStartCore}
          disabled={loading}
          style={{
            padding: '12px 24px',
            background: '#4caf50',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold'
          }}
        >
          {loading ? 'Starting...' : '▶ Start Core Network'}
        </button>
        
        <button
          onClick={handleStopCore}
          disabled={loading}
          style={{
            padding: '12px 24px',
            background: '#f44336',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold'
          }}
        >
          {loading ? 'Stopping...' : '⏹ Stop Core Network'}
        </button>
      </div>
    </div>
  );
}

export default Control;
