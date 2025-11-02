import React, { useState, useEffect } from 'react';

function Dashboard() {
  const [status, setStatus] = useState({});
  const [metrics, setMetrics] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statusRes = await fetch('http://localhost:5000/api/network/status');
        const metricsRes = await fetch('http://localhost:5000/api/metrics/realtime');
        
        setStatus(await statusRes.json());
        setMetrics(await metricsRes.json());
      } catch (error) {
        console.error('Error:', error);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="dashboard">
      <h2>Network Status Overview</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px', marginTop: '20px' }}>
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px' }}>
          <h3>AMF</h3>
          <p style={{ fontSize: '16px', color: '#667eea', fontWeight: 'bold' }}>
            {status.core?.['oai-amf']?.health || 'Loading'}
          </p>
        </div>
        
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px' }}>
          <h3>SMF</h3>
          <p style={{ fontSize: '16px', color: '#667eea', fontWeight: 'bold' }}>
            {status.core?.['oai-smf']?.health || 'Loading'}
          </p>
        </div>
        
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px' }}>
          <h3>UPF</h3>
          <p style={{ fontSize: '16px', color: '#667eea', fontWeight: 'bold' }}>
            {status.core?.['oai-spgwu']?.health || 'Loading'}
          </p>
        </div>
        
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px' }}>
          <h3>NRF</h3>
          <p style={{ fontSize: '16px', color: '#667eea', fontWeight: 'bold' }}>
            {status.core?.['oai-nrf']?.health || 'Loading'}
          </p>
        </div>
      </div>

      <div style={{ marginTop: '30px', background: 'white', padding: '20px', borderRadius: '8px' }}>
        <h3>Live Metrics</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px', marginTop: '15px' }}>
          <div>
            <p>DL Throughput</p>
            <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#667eea' }}>
              {metrics.throughput?.downlink_mbps?.toFixed(1) || '0'} Mbps
            </p>
          </div>
          <div>
            <p>UL Throughput</p>
            <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#667eea' }}>
              {metrics.throughput?.uplink_mbps?.toFixed(1) || '0'} Mbps
            </p>
          </div>
          <div>
            <p>Latency</p>
            <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#667eea' }}>
              {metrics.latency?.rtt_ms?.toFixed(1) || '0'} ms
            </p>
          </div>
          <div>
            <p>Connected UEs</p>
            <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#667eea' }}>
              {metrics.connection?.ues_connected || '0'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
