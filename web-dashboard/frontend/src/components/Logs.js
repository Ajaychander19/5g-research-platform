import React, { useState, useEffect } from 'react';

function Logs() {
  const [selectedComponent, setSelectedComponent] = useState('oai-amf');
  const [logs, setLogs] = useState([]);
  const [autoRefresh, setAutoRefresh] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/logs/${selectedComponent}`);
        const data = await res.json();
        setLogs(data.logs);
      } catch (error) {
        console.error('Error:', error);
      }
    };

    fetchLogs();
    if (autoRefresh) {
      const interval = setInterval(fetchLogs, 3000);
      return () => clearInterval(interval);
    }
  }, [selectedComponent, autoRefresh]);

  return (
    <div>
      <h2>System Logs</h2>
      
      <div style={{ display: 'flex', gap: '15px', marginTop: '20px', alignItems: 'center' }}>
        <select
          value={selectedComponent}
          onChange={(e) => setSelectedComponent(e.target.value)}
          style={{ padding: '8px', fontSize: '14px' }}
        >
          <option>oai-amf</option>
          <option>oai-smf</option>
          <option>oai-spgwu</option>
          <option>oai-nrf</option>
          <option>oai-udr</option>
          <option>oai-udm</option>
          <option>oai-ausf</option>
          <option>mysql</option>
        </select>

        <label style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <input
            type="checkbox"
            checked={autoRefresh}
            onChange={(e) => setAutoRefresh(e.target.checked)}
          />
          Auto-refresh
        </label>
      </div>

      <div style={{
        marginTop: '20px',
        background: '#1e1e1e',
        color: '#00ff00',
        padding: '15px',
        borderRadius: '4px',
        fontFamily: 'monospace',
        fontSize: '12px',
        maxHeight: '500px',
        overflowY: 'auto'
      }}>
        {logs.length > 0 ? (
          logs.map((log, idx) => (
            <div key={idx}>{log}</div>
          ))
        ) : (
          <div>No logs available</div>
        )}
      </div>
    </div>
  );
}

export default Logs;
