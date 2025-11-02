import React, { useState, useEffect } from 'react';

function Monitoring() {
  const [metrics, setMetrics] = useState({});

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/metrics/realtime');
        setMetrics(await res.json());
      } catch (error) {
        console.error('Error:', error);
      }
    };

    fetchMetrics();
    const interval = setInterval(fetchMetrics, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h2>Real-time Monitoring</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', marginTop: '20px' }}>
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px' }}>
          <h3>Throughput</h3>
          <p>Downlink: <strong>{metrics.throughput?.downlink_mbps?.toFixed(1) || '0'} Mbps</strong></p>
          <p>Uplink: <strong>{metrics.throughput?.uplink_mbps?.toFixed(1) || '0'} Mbps</strong></p>
        </div>

        <div style={{ background: 'white', padding: '20px', borderRadius: '8px' }}>
          <h3>Signal Quality</h3>
          <p>RSRP: <strong>{metrics.signal_quality?.rsrp_dbm?.toFixed(1) || '0'} dBm</strong></p>
          <p>RSRQ: <strong>{metrics.signal_quality?.rsrq_db?.toFixed(1) || '0'} dB</strong></p>
          <p>SINR: <strong>{metrics.signal_quality?.sinr_db?.toFixed(1) || '0'} dB</strong></p>
        </div>

        <div style={{ background: 'white', padding: '20px', borderRadius: '8px' }}>
          <h3>Connection Stats</h3>
          <p>Connected UEs: <strong>{metrics.connection?.ues_connected || '0'}</strong></p>
          <p>PDU Sessions: <strong>{metrics.connection?.pdu_sessions || '0'}</strong></p>
        </div>

        <div style={{ background: 'white', padding: '20px', borderRadius: '8px' }}>
          <h3>Latency</h3>
          <p>RTT: <strong>{metrics.latency?.rtt_ms?.toFixed(1) || '0'} ms</strong></p>
        </div>
      </div>
    </div>
  );
}

export default Monitoring;
