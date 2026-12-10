# Sprechtexte für die Trickfilme vertonen (Aufruf durch make-cartoon.mjs: <python> werkzeuge/stimme.py auftrag.json).
# Zwei Wege je nach Auftrag:
#  - VoiceStudio (Eintrag hat "url"): POST <url>/generate mit Stimmbeschreibung "instruct" (oder Stimmprobe "klon"), Modell VoxCPM2.
#    Der Dienst muss laufen (siehe Skill); <python> ist das VoiceStudio-venv, weil dort faster-whisper zum Gegenhören liegt.
#  - Chatterbox (Eintrag hat "ref"): lokal, Stimmprobe als Referenz.
# Jede Zeile bekommt bis zu vier Anläufe; gegengehört (faster-whisper) gewinnt die verständlichste, die in die Lücke passt.
# Vorhandene Dateien bleiben (Zwischenspeicher .cache/stimmen/zeilen/): gleicher Text = gleiche Aufnahme.
import difflib, json, os, re, subprocess, sys, urllib.request, uuid
auftrag = [z for z in json.load(open(sys.argv[1])) if not os.path.exists(z["aus"])]
if not auftrag: sys.exit(0)
try:
    from faster_whisper import WhisperModel
    ohr = WhisperModel("Systran/faster-whisper-small", device="cpu", compute_type="int8")
except Exception:
    ohr = None
norm = lambda t: re.sub(r"[^a-zäöüß0-9 ]", "", t.lower())
dauer = lambda f: float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).decode())

def voicestudio(z, seed, ziel):
    felder = {"text": z["text"], "language": "de", "engine": "voxcpm2", "seed": str(seed), "speed": "0.92"}
    if not z.get("klon"): felder["instruct"] = z["instruct"]
    g = uuid.uuid4().hex; teile = []
    for k, v in felder.items(): teile.append(f'--{g}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode())
    if z.get("klon"): teile.append(f'--{g}\r\nContent-Disposition: form-data; name="ref_audio"; filename="ref.wav"\r\nContent-Type: audio/wav\r\n\r\n'.encode() + open(z["klon"], "rb").read() + b"\r\n")
    teile.append(f"--{g}--\r\n".encode())
    req = urllib.request.Request(z["url"] + "/generate", data=b"".join(teile), headers={"Content-Type": f"multipart/form-data; boundary={g}"})
    daten = urllib.request.build_opener(urllib.request.ProxyHandler({})).open(req, timeout=600).read()  # ohne Proxy: der Dienst läuft lokal
    if daten[:4] != b"RIFF": raise RuntimeError("VoiceStudio lieferte kein Audio: " + daten[:200].decode("utf-8", "replace"))
    open(ziel, "wb").write(daten)

cb = None
def chatterbox(z, seed, ziel):
    global cb
    import torch, torchaudio as ta
    if cb is None:
        from chatterbox.mtl_tts import ChatterboxMultilingualTTS
        cb = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
    torch.manual_seed(seed)
    a = cb.generate(z["text"], language_id="de", audio_prompt_path=z["ref"], exaggeration=z.get("ex", 0.7), cfg_weight=0.3, temperature=0.9)
    ta.save(ziel, a, cb.sr)

for z in auftrag:
    beste = None
    for k in range(z.get("versuche", 4)):
        tmp = z["aus"] + f".{k}.wav"
        (voicestudio if z.get("url") else chatterbox)(z, z.get("seed", 1) + 100 * k, tmp)
        d = dauer(tmp)
        gehoert = " ".join(s.text.strip() for s in ohr.transcribe(tmp, language="de")[0]) if ohr else ""
        note = difflib.SequenceMatcher(None, norm(z["text"]), norm(gehoert)).ratio() if ohr else 1
        passt = not z.get("max") or d <= z["max"] * 1.3
        wert = note - (0 if passt else 0.4)
        if beste is None or wert > beste[0]:
            if beste: os.remove(beste[1])
            beste = (wert, tmp, d, gehoert)
        else: os.remove(tmp)
        if note > 0.85 and passt: break
    os.replace(beste[1], z["aus"])
    print(f'   Stimme: „{z["text"]}“ {beste[2]:.2f} s  Note {beste[0]:.2f}  gehört: „{beste[3]}“', flush=True)
