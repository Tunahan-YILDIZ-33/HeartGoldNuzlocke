import time
from pathlib import Path

import requests

BASE_URL = "https://play.pokemonshowdown.com/sprites/gen4/"
OUT_DIR = Path("pokemons")
OUT_DIR.mkdir(exist_ok=True)

NAMES = ["unown-a", "unown-b", "unown-c", "unown-d", "unown-e", "unown-f", "unown-g", "unown-h", "unown-i", "unown-j", "unown-k", "unown-l", "unown-m", "unown-n", "unown-o", "unown-p", "unown-q", "unown-r", "unown-s", "unown-t", "unown-u", "unown-v", "unown-w", "unown-x", "unown-y", "unown-z", "unown-question", "unown-exclamation", ]

for name in NAMES:
    target = OUT_DIR / f"{name}.png"

    if target.exists():
        continue

    response = requests.get(BASE_URL + name + ".png", timeout=10)

    if response.status_code == 200:
        target.write_bytes(response.content)
        print("saved", name)
    else:
        print("failed", name, response.status_code)

    time.sleep(0.3)