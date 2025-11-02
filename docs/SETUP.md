# Setup Guide

## Prerequisites Installation

### Ubuntu/Debian

sudo apt update
sudo apt install -y docker.io docker-compose git build-essential
sudo usermod -aG docker $USER
newgrp docker
### Enable IP Forwarding
sudo sysctl net.ipv4.conf.all.forwarding=1
sudo iptables -P FORWARD ACCEPT

text

## OAI 5G Core Network Setup

### Clone Repository

git clone https://gitlab.eurecom.fr/oai/cn5g/oai-cn5g-fed.git ~/oai-cn5g-fed

text

### Configure Network Parameters

Edit `oai-core-network/docker-compose-basic-nrf.yaml`:

- MCC: Your Mobile Country Code
- MNC: Your Mobile Network Code
- TAC: Tracking Area Code

### Deploy

cd oai-core-network
docker-compose -f docker-compose-basic-nrf.yaml up -d

text

### Verify Deployment

docker-compose ps -a
docker logs oai-amf

text

## UERANSIM Setup

### Build UERANSIM

cd ~/UERANSIM
mkdir build && cd build
cmake .. && make -j$(nproc)

text

### Configure gNodeB and UE

Edit configuration files in `ueransim-config/`:
- `gnb.yaml` - gNodeB parameters
- `ue.yaml` - UE parameters (IMSI, Ki, OPC)

### Run

Terminal 1:
cd ~/UERANSIM/build
./nr-gnb -c ~/5g-research-platform/ueransim-config/gnb.yaml

text

Terminal 2:
cd ~/UERANSIM/build
sudo ./nr-ue -c ~/5g-research-platform/ueransim-config/ue.yaml
