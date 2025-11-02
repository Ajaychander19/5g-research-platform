#!/bin/bash

echo "=== Testing 5G Platform API ==="
echo ""

# Test 1: Health
echo "1. Testing /api/health"
curl -s http://localhost:5000/api/health | python -m json.tool
echo ""

# Test 2: Network Status
echo "2. Testing /api/network/status"
curl -s http://localhost:5000/api/network/status | python -m json.tool
echo ""

# Test 3: Config
echo "3. Testing /api/config"
curl -s http://localhost:5000/api/config | python -m json.tool
echo ""

# Test 4: Metrics
echo "4. Testing /api/metrics/realtime"
curl -s http://localhost:5000/api/metrics/realtime | python -m json.tool
echo ""

echo "=== All tests complete ==="
