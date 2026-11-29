#!/bin/bash
# Seeds the demo persona (sample data) into a local backend.
B=${1:-http://localhost:8000/api/v1}
E=partha@demo.ghostwriterai.site; P='DemoPass#2026'
curl -s -X POST $B/auth/register -H 'content-type: application/json' -d "{\"email\":\"$E\",\"password\":\"$P\",\"name\":\"Partha Saradhi Munakala\"}" >/dev/null
T=$(curl -s -X POST $B/auth/login -H 'content-type: application/json' -d "{\"email\":\"$E\",\"password\":\"$P\"}" | python3 -c "import sys,json;print(json.load(sys.stdin)['access_token'])")
curl -s -X POST $B/brand-profile/ -H "authorization: Bearer $T" -H 'content-type: application/json' -d @profile.json | head -c 200
