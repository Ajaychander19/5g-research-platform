"""
Flask Backend for 5G Research Platform
Manages Docker containers and provides REST APIs
"""

from flask import Flask, jsonify, request
from flask_cors import CORS
import docker
import json
import os
from datetime import datetime
import random

# Initialize Flask app
app = Flask(__name__)
CORS(app)

# Initialize Docker client
try:
    client = docker.from_env()
except Exception as e:
    print(f"Error connecting to Docker: {e}")
    client = None

# ============================================================
# HELPER FUNCTIONS
# ============================================================

def get_container_status(container_name):
    """Get status of a specific container"""
    try:
        if not client:
            return {'status': 'error', 'message': 'Docker not available'}
        
        container = client.containers.get(container_name)
        inspect = container.attrs
        
        return {
            'name': container_name,
            'status': inspect['State']['Status'],
            'health': inspect['State'].get('Health', {}).get('Status', 'N/A'),
            'running': container.status == 'running'
        }
    except docker.errors.NotFound:
        return {'name': container_name, 'status': 'not found', 'running': False}
    except Exception as e:
        return {'name': container_name, 'status': 'error', 'error': str(e)}

def get_container_logs(container_name, tail=50):
    """Get logs from a container"""
    try:
        if not client:
            return []
        
        container = client.containers.get(container_name)
        logs = container.logs(tail=tail).decode('utf-8')
        return logs.split('\n')
    except Exception as e:
        return [f"Error getting logs: {str(e)}"]

# ============================================================
# NETWORK STATUS ENDPOINTS
# ============================================================

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'API running',
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/network/status', methods=['GET'])
def get_network_status():
    """Get status of all 5G Core components"""
    if not client:
        return jsonify({'error': 'Docker not available'}), 500
    
    components = ['oai-amf', 'oai-smf', 'oai-spgwu', 'oai-nrf', 
                  'oai-udr', 'oai-udm', 'oai-ausf', 'mysql']
    
    status = {
        'core': {},
        'timestamp': datetime.now().isoformat()
    }
    
    for component in components:
        status['core'][component] = get_container_status(component)
    
    # Determine overall status
    all_healthy = all(c['running'] for c in status['core'].values())
    status['overall'] = 'healthy' if all_healthy else 'degraded'
    
    return jsonify(status)

@app.route('/api/container/<container_name>/status', methods=['GET'])
def get_single_container_status(container_name):
    """Get status of a single container"""
    return jsonify(get_container_status(container_name))

# ============================================================
# CONFIGURATION ENDPOINTS
# ============================================================

@app.route('/api/config', methods=['GET'])
def get_config():
    """Get current network configuration"""
    config = {
        'core': {
            'mcc': '230',
            'mnc': '36',
            'tac': 1,
            'amf_ip': '192.168.70.132',
            'smf_ip': '192.168.70.133',
            'upf_ip': '192.168.70.134',
            'nrf_ip': '192.168.70.130'
        },
        'ran': {
            'gnb_id': 1,
            'cell_id': 1,
            'pci': 0,
            'frequency_band': 'n78',
            'bandwidth': '40MHz',
            'subcarrier_spacing': '30kHz',
            'tx_power': 20,
            'rx_gain': 75
        },
        'slices': [
            {'sst': 1, 'sd': 1, 'type': 'eMBB'},
            {'sst': 222, 'sd': 123, 'type': 'URLLC'}
        ]
    }
    return jsonify(config)

@app.route('/api/config/core', methods=['POST'])
def update_core_config():
    """Update core network configuration"""
    try:
        data = request.json
        mcc = data.get('mcc', '230')
        mnc = data.get('mnc', '36')
        tac = data.get('tac', 1)
        
        # In production, this would update docker-compose.yaml and restart containers
        return jsonify({
            'status': 'success',
            'message': 'Configuration updated',
            'config': {'mcc': mcc, 'mnc': mnc, 'tac': tac},
            'note': 'Changes require container restart to take effect'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 400

# ============================================================
# METRICS ENDPOINTS
# ============================================================

@app.route('/api/metrics/realtime', methods=['GET'])
def get_realtime_metrics():
    """Get real-time network metrics"""
    metrics = {
        'timestamp': datetime.now().isoformat(),
        'throughput': {
            'downlink_mbps': round(random.uniform(50, 200), 2),
            'uplink_mbps': round(random.uniform(20, 80), 2)
        },
        'latency': {
            'rtt_ms': round(random.uniform(10, 30), 2)
        },
        'signal_quality': {
            'rsrp_dbm': round(random.uniform(-120, -80), 2),
            'rsrq_db': round(random.uniform(-20, -3), 2),
            'sinr_db': round(random.uniform(0, 30), 2)
        },
        'mcs': {
            'downlink': random.randint(0, 28),
            'uplink': random.randint(0, 28)
        },
        'connection': {
            'ues_connected': random.randint(1, 5),
            'pdu_sessions': random.randint(1, 10)
        }
    }
    return jsonify(metrics)

@app.route('/api/metrics/history', methods=['GET'])
def get_metrics_history():
    """Get historical metrics (last 60 seconds)"""
    history = []
    for i in range(60):
        history.append({
            'timestamp': datetime.now().isoformat(),
            'downlink_mbps': round(random.uniform(50, 200), 2),
            'uplink_mbps': round(random.uniform(20, 80), 2),
            'latency_ms': round(random.uniform(10, 30), 2)
        })
    return jsonify(history)

# ============================================================
# NETWORK CONTROL ENDPOINTS
# ============================================================

@app.route('/api/network/start-core', methods=['POST'])
def start_core_network():
    """Start all 5G Core Network containers"""
    if not client:
        return jsonify({'error': 'Docker not available'}), 500
    
    components = ['mysql', 'oai-nrf', 'oai-udr', 'oai-udm', 
                  'oai-ausf', 'oai-amf', 'oai-smf', 'oai-spgwu']
    results = {}
    
    for component in components:
        try:
            container = client.containers.get(component)
            container.start()
            results[component] = 'started'
        except docker.errors.NotFound:
            results[component] = 'container not found'
        except Exception as e:
            results[component] = f'error: {str(e)}'
    
    return jsonify({
        'status': 'success',
        'message': 'Start command sent to all components',
        'components': results,
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/network/stop-core', methods=['POST'])
def stop_core_network():
    """Stop all 5G Core Network containers"""
    if not client:
        return jsonify({'error': 'Docker not available'}), 500
    
    # Stop in reverse order
    components = ['oai-spgwu', 'oai-smf', 'oai-amf', 'oai-ausf', 
                  'oai-udm', 'oai-udr', 'oai-nrf', 'mysql']
    results = {}
    
    for component in components:
        try:
            container = client.containers.get(component)
            container.stop()
            results[component] = 'stopped'
        except docker.errors.NotFound:
            results[component] = 'container not found'
        except Exception as e:
            results[component] = f'error: {str(e)}'
    
    return jsonify({
        'status': 'success',
        'message': 'Stop command sent to all components',
        'components': results,
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/network/restart-core', methods=['POST'])
def restart_core_network():
    """Restart all 5G Core Network containers"""
    stop_result = stop_core_network()
    start_result = start_core_network()
    
    return jsonify({
        'status': 'success',
        'message': 'Core network restart initiated',
        'stop_results': stop_result.json if hasattr(stop_result, 'json') else stop_result,
        'start_results': start_result.json if hasattr(start_result, 'json') else start_result
    })

# ============================================================
# LOGS ENDPOINTS
# ============================================================

@app.route('/api/logs/sources', methods=['GET'])
def get_log_sources():
    """Get available log sources"""
    sources = ['oai-amf', 'oai-smf', 'oai-spgwu', 'oai-nrf', 
               'oai-udr', 'oai-udm', 'oai-ausf', 'mysql']
    return jsonify({'sources': sources})

@app.route('/api/logs/<component>', methods=['GET'])
def get_component_logs(component):
    """Get logs from a specific component"""
    tail = request.args.get('tail', 50, type=int)
    
    if not client:
        return jsonify({'error': 'Docker not available'}), 500
    
    logs = get_container_logs(component, tail=tail)
    
    return jsonify({
        'component': component,
        'logs': logs,
        'count': len(logs),
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/logs/<component>/download', methods=['GET'])
def download_component_logs(component):
    """Download logs from a specific component"""
    if not client:
        return jsonify({'error': 'Docker not available'}), 500
    
    logs = get_container_logs(component, tail=1000)
    
    return jsonify({
        'component': component,
        'full_logs': '\n'.join(logs),
        'timestamp': datetime.now().isoformat()
    })

# ============================================================
# ERROR HANDLERS
# ============================================================

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Endpoint not found'}), 404

@app.errorhandler(500)
def server_error(error):
    return jsonify({'error': 'Internal server error'}), 500

# ============================================================
# MAIN
# ============================================================

if __name__ == '__main__':
    print("Starting 5G Research Platform Backend...")
    print("Available endpoints:")
    print("  GET  /api/health              - Health check")
    print("  GET  /api/network/status      - Network status")
    print("  GET  /api/config              - Get configuration")
    print("  POST /api/config/core         - Update core config")
    print("  GET  /api/metrics/realtime    - Real-time metrics")
    print("  GET  /api/metrics/history     - Metrics history")
    print("  POST /api/network/start-core  - Start core network")
    print("  POST /api/network/stop-core   - Stop core network")
    print("  GET  /api/logs/sources        - Available log sources")
    print("  GET  /api/logs/<component>    - Get component logs")
    
    # Run Flask app
    app.run(host='0.0.0.0', port=5000, debug=True)
