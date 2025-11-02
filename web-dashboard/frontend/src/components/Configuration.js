import React, { useState, useEffect } from 'react';

function Configuration() {
  const [config, setConfig] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/config');
        setConfig(await res.json());
      } catch (error) {
        console.error('Error:', error);
      }
    };
    fetchConfig();
  }, []);

  const handleChange = (section, key, value) => {
    setConfig({
      ...config,
      [section]: { ...config[section], [key]: value }
    });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch('http://localhost:5000/api/config/core', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config.core)
      });
      alert('Configuration saved!');
    } catch (error) {
      alert('Error saving configuration');
    }
    setSaving(false);
  };

  return (
    <div>
      <h2>Network Configuration</h2>
      
      <div style={{ background: 'white', padding: '20px', borderRadius: '8px', marginTop: '20px' }}>
        <h3>Core Network Parameters</h3>
        
        <div style={{ marginTop: '15px' }}>
          <label>MCC (Mobile Country Code)</label>
          <input
            type="text"
            value={config.core?.mcc || ''}
            onChange={(e) => handleChange('core', 'mcc', e.target.value)}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <div style={{ marginTop: '15px' }}>
          <label>MNC (Mobile Network Code)</label>
          <input
            type="text"
            value={config.core?.mnc || ''}
            onChange={(e) => handleChange('core', 'mnc', e.target.value)}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <div style={{ marginTop: '15px' }}>
          <label>TAC (Tracking Area Code)</label>
          <input
            type="number"
            value={config.core?.tac || ''}
            onChange={(e) => handleChange('core', 'tac', parseInt(e.target.value))}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>
      </div>

      <div style={{ background: 'white', padding: '20px', borderRadius: '8px', marginTop: '20px' }}>
        <h3>RAN Parameters</h3>
        
        <div style={{ marginTop: '15px' }}>
          <label>Frequency Band</label>
          <select
            value={config.ran?.frequency_band || 'n78'}
            onChange={(e) => handleChange('ran', 'frequency_band', e.target.value)}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          >
            <option>n77</option>
            <option>n78</option>
            <option>n79</option>
          </select>
        </div>

        <div style={{ marginTop: '15px' }}>
          <label>Bandwidth</label>
          <select
            value={config.ran?.bandwidth || '40MHz'}
            onChange={(e) => handleChange('ran', 'bandwidth', e.target.value)}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          >
            <option>10MHz</option>
            <option>20MHz</option>
            <option>40MHz</option>
            <option>100MHz</option>
          </select>
        </div>

        <div style={{ marginTop: '15px' }}>
          <label>TX Power: {config.ran?.tx_power || '0'} dBm</label>
          <input
            type="range"
            min="0"
            max="40"
            value={config.ran?.tx_power || '20'}
            onChange={(e) => handleChange('ran', 'tx_power', parseInt(e.target.value))}
            style={{ width: '100%', marginTop: '5px' }}
          />
        </div>
      </div>

      <button
        onClick={handleSave}
        disabled={saving}
        style={{
          marginTop: '20px',
          padding: '10px 20px',
          background: '#667eea',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '16px'
        }}
      >
        {saving ? 'Saving...' : 'Save Configuration'}
      </button>
    </div>
  );
}

export default Configuration;
