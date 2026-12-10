#!/bin/sh
# VoiceStudio-Dienst (ohne Oberfläche) starten, falls er nicht läuft, und warten, bis er bereit ist; wählt VoxCPM2.
# Aufruf: sh werkzeuge/voicestudio-start.sh [Ordner des VoiceStudio-Klons, Standard /home/user/VoiceStudio]
VS="${1:-/home/user/VoiceStudio}"; URL="${VOICESTUDIO_URL:-http://127.0.0.1:3900}"
if ! curl -s -m 3 --noproxy '*' "$URL/health" | grep -q '"ok"'; then
  (cd "$VS" && OMNIVOICE_BIND_HOST=127.0.0.1 setsid nohup .venv/bin/python backend/docker_entrypoint.py > /tmp/voicestudio.log 2>&1 < /dev/null &)
  for i in $(seq 1 60); do sleep 3; curl -s -m 3 --noproxy '*' "$URL/health" | grep -q '"ok"' && break; done
fi
curl -s -m 30 --noproxy '*' -X POST "$URL/engines/select" -H 'Content-Type: application/json' -d '{"family":"tts","backend_id":"voxcpm2"}' | grep -o '"active":"[a-z0-9]*"'
