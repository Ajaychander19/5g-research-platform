# 5G Research Experimentation Platform

A comprehensive platform for 5G network research using OpenAirInterface (OAI) 5G Core and UERANSIM.

## Project Structure

5g-research-platform/
├── oai-core-network/ # OAI 5G Core Network (Docker)
│ ├── docker-compose-basic-nrf.yaml
│ └── database/
├── ueransim-config/ # UERANSIM gNodeB + UE configuration
│ ├── gnb.yaml
│ └── ue.yaml
├── web-dashboard/ # Web dashboard (React/Node.js)
│ ├── frontend/
│ ├── backend/
│ └── docker-compose.yaml
├── scripts/ # Deployment and utility scripts
│ ├── deploy.sh
│ ├── test-connectivity.sh
│ └── collect-metrics.sh
├── docs/ # Documentation
│ ├── SETUP.md
│ ├── DEPLOYMENT.md
│ └── API.md
└── README.md

text

## Prerequisites

- Docker & Docker Compose
- Git
- Linux/Ubuntu 20.04+
- Python 3.8+
- Node.js 14+ (for web dashboard)

## Quick Start

### Deploy OAI 5G Core Network

cd oai-core-network
docker-compose -f docker-compose-basic-nrf.yaml up -d

text

### Deploy UERANSIM

Build UERANSIM (first time only)
cd ~/UERANSIM
mkdir build && cd build
cmake .. && make -j$(nproc)

Run gNodeB
./nr-gnb -c ~/5g-research-platform/ueransim-config/gnb.yaml

In another terminal, run UE
sudo ./nr-ue -c ~/5g-research-platform/ueransim-config/ue.yaml

text

## Testing

### Verify Connectivity

./scripts/test-connectivity.sh

text

### Measure Throughput

iperf3 -s # On host
iperf3 -c <host-ip> -t 10 # On UE

text

## Configuration

Edit these files for your network:

1. **MCC/MNC Settings:**
   - `oai-core-network/docker-compose-basic-nrf.yaml` (MCC=230, MNC=36)
   - `ueransim-config/gnb.yaml` (mcc: '230', mnc: '36')
   - `ueransim-config/ue.yaml` (mcc: '230', mnc: '36')

2. **UE Database:**
   - `oai-core-network/database/oai_db.sql` - Add IMSI, Ki, OPC

## Documentation

- [Setup Guide](docs/SETUP.md)
- [Deployment Instructions](docs/DEPLOYMENT.md)
- [Web Dashboard API](docs/API.md)

## Authors

- Ajay Chander Ravichandran

## License

MIT License
