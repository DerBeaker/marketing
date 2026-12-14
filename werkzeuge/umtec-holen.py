# UMTEC-Material aus Manuels Drive-Ordner „UMTEC ARBEITS VIDEOS UND FOTOS“ nach material/umtec/ holen (nicht im Repo).
# Der Ordner muss per Link freigegeben sein. Aufruf: python3 werkzeuge/umtec-holen.py <Ordner-ID>  (holt nur, was noch fehlt)
# Die Ordner-ID steht bewusst nicht hier: das Repo ist öffentlich, der Ordner per Link erreichbar.
# Liste aller Dateien: material/umtec/liste.json (id, name, pfad).
import html, json, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
ORDNER = os.environ.get("UMTEC_ORDNER") or (sys.argv[1] if len(sys.argv) > 1 else sys.exit("Ordner-ID fehlt: UMTEC_ORDNER=<id> oder als Argument (ID über die Drive-Suche nach dem Ordnernamen; nie ins Repo schreiben, das Repo ist öffentlich)"))
ZIEL = os.path.join(os.path.dirname(__file__), "..", "material", "umtec")
aus = []
def geh(fid, pfad):
    t = subprocess.run(["curl", "-sL", "-m", "60", f"https://drive.google.com/embeddedfolderview?id={fid}#list"], capture_output=True, text=True).stdout
    for m in re.finditer(r'<div class="flip-entry" id="entry-([^"]+)".*?<a href="([^"]+)".*?<div class="flip-entry-title">(.*?)</div>', t, re.S):
        i, link, name = m.group(1), m.group(2), html.unescape(m.group(3))
        if "/folders/" in link: geh(i, pfad + [name])
        else: aus.append({"id": i, "name": name, "pfad": "/".join(pfad)})
geh(ORDNER, [])
os.makedirs(ZIEL, exist_ok=True)
json.dump(aus, open(os.path.join(ZIEL, "liste.json"), "w"), ensure_ascii=False, indent=0)
def lade(x):
    d = os.path.join(ZIEL, x["pfad"]); os.makedirs(d, exist_ok=True); f = os.path.join(d, x["name"])
    if os.path.exists(f) and os.path.getsize(f) > 2000: return 0
    for _ in range(3):
        subprocess.run(["curl", "-sL", "-m", "900", "-o", f, f"https://drive.usercontent.google.com/download?id={x['id']}&export=download&confirm=t"], stdin=subprocess.DEVNULL)
        if os.path.exists(f) and os.path.getsize(f) > 2000 and open(f, "rb").read(15).lstrip()[:1] != b"<": return 1
    print("fehlgeschlagen:", x["pfad"], x["name"], flush=True); return 0
with ThreadPoolExecutor(6) as p: n = sum(p.map(lade, aus))
print(len(aus), "Dateien in der Liste,", n, "neu geladen")
