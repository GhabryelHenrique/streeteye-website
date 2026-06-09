#!/usr/bin/env python3
"""
Scraper de rotas de ônibus de Uberlândia via OpenTripPlanner (OTP)
API: https://otp.mobilibus.com/nZ6OCiFoheyRha

Estratégia:
  1. GET /otp/routers/default/index/routes          → lista de 131 rotas
  2. GET /otp/.../routes/{id}/patterns              → padrões por rota
  3. GET /otp/.../patterns/{id}/geometry            → polyline encoded Google Maps
  4. Decodifica polyline → [lat, lng][]
  5. Salva em public/gtfs/routes.json

Uso:
    python scrape_routes.py             # todas as 131 rotas
    python scrape_routes.py --max 20    # limita a 20 rotas (teste rápido)
    python scrape_routes.py --debug     # salva raw JSON em scripts/debug/
"""

import json
import sys
import time
import hashlib
import argparse
import unicodedata
from pathlib import Path

try:
    import requests
except ImportError:
    print("[ERR] 'requests' não instalado. Execute: pip install requests")
    sys.exit(1)

if sys.stdout.encoding and sys.stdout.encoding.lower() not in ("utf-8", "utf8"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

# ---------------------------------------------------------------------------
# Constantes
# ---------------------------------------------------------------------------

OTP_BASE  = "https://otp.mobilibus.com/nZ6OCiFoheyRha/otp/routers/default/index"
OUTPUT    = Path(__file__).parent.parent / "public" / "gtfs" / "routes.json"
DEBUG_DIR = Path(__file__).parent / "debug"

HEADERS = {
    "Accept": "application/json",
    "User-Agent": "StreetEye-Scraper/1.0",
}

# Cores para rotas sem cor definida
FALLBACK_COLORS = [
    "#F59E0B", "#2196F3", "#EF4444", "#10B981",
    "#8B5CF6", "#F97316", "#06B6D4", "#84CC16",
    "#EC4899", "#14B8A6", "#6366F1", "#F43F5E",
]

LAT_MIN, LAT_MAX = -19.20, -18.60
LNG_MIN, LNG_MAX = -48.60, -47.90


# ---------------------------------------------------------------------------
# Decodificador de Google Maps Encoded Polyline
# ---------------------------------------------------------------------------

def decode_polyline(encoded: str) -> list[list[float]]:
    """Decodifica um encoded polyline Google Maps em lista de [lat, lng]."""
    result = []
    index = 0
    n = len(encoded)
    lat = 0
    lng = 0

    while index < n:
        # latitude delta
        b = 0
        shift = 0
        while True:
            b = ord(encoded[index]) - 63
            index += 1
            lat |= (b & 0x1F) << shift
            shift += 5
            if b < 0x20:
                break
        lat = ~lat >> 1 if lat & 1 else lat >> 1

        # longitude delta
        b = 0
        shift = 0
        while True:
            b = ord(encoded[index]) - 63
            index += 1
            lng |= (b & 0x1F) << shift
            shift += 5
            if b < 0x20:
                break
        lng = ~lng >> 1 if lng & 1 else lng >> 1

        result.append([lat / 1e5, lng / 1e5])
        lat = result[-1][0] * 1e5
        lng = result[-1][1] * 1e5

    return result


def _reset_decode() -> None:
    """Reinicia o decoder (variáveis são locais - não necessário, aqui por clareza)."""
    pass


# ---------------------------------------------------------------------------
# Fix polyline decode (estado correto com acumulador como int × 1e5)
# ---------------------------------------------------------------------------

def decode_polyline_v2(encoded: str) -> list[list[float]]:
    """
    Decodificador correto de encoded polyline.
    Mantém lat_e5 / lng_e5 como acumuladores inteiros (× 1e5).
    """
    coords = []
    index = 0
    n = len(encoded)
    lat_e5 = 0
    lng_e5 = 0

    while index < n:
        # --- lat ---
        result = 0
        shift = 0
        while index < n:
            b = ord(encoded[index]) - 63
            index += 1
            result |= (b & 0x1F) << shift
            shift += 5
            if b < 0x20:
                break
        delta = ~(result >> 1) if result & 1 else result >> 1
        lat_e5 += delta

        # --- lng ---
        result = 0
        shift = 0
        while index < n:
            b = ord(encoded[index]) - 63
            index += 1
            result |= (b & 0x1F) << shift
            shift += 5
            if b < 0x20:
                break
        delta = ~(result >> 1) if result & 1 else result >> 1
        lng_e5 += delta

        coords.append([lat_e5 / 1e5, lng_e5 / 1e5])

    return coords


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def fix_encoding(s: str) -> str:
    """Corrige texto latin1 mal interpretado como UTF-8 (ex: ã→Ã£)."""
    try:
        return s.encode("latin1").decode("utf-8")
    except (UnicodeDecodeError, UnicodeEncodeError):
        return s


def fallback_color(ref: str) -> str:
    h = int(hashlib.md5(ref.encode()).hexdigest(), 16)
    return FALLBACK_COLORS[h % len(FALLBACK_COLORS)]


def in_bounds(lat: float, lng: float) -> bool:
    return LAT_MIN <= lat <= LAT_MAX and LNG_MIN <= lng <= LNG_MAX


def filter_coords(coords: list[list[float]]) -> list[list[float]]:
    """Remove pontos fora da bounding box de Uberlândia e duplicatas consecutivas."""
    seen_last = None
    out = []
    for c in coords:
        if in_bounds(c[0], c[1]) and c != seen_last:
            out.append(c)
            seen_last = c
    return out


# ---------------------------------------------------------------------------
# API calls
# ---------------------------------------------------------------------------

SESSION = requests.Session()
SESSION.headers.update(HEADERS)


def get_json(url: str, retries: int = 3) -> dict | list | None:
    for attempt in range(retries):
        try:
            r = SESSION.get(url, timeout=15)
            r.raise_for_status()
            return r.json()
        except requests.RequestException as e:
            if attempt == retries - 1:
                print(f"  [ERR] {url} → {e}")
                return None
            time.sleep(1.5)
    return None


def get_all_routes() -> list[dict]:
    data = get_json(f"{OTP_BASE}/routes")
    return data or []


def get_patterns_for_route(route_id: str) -> list[dict]:
    data = get_json(f"{OTP_BASE}/routes/{route_id}/patterns")
    return data or []


def get_pattern_geometry(pattern_id: str) -> list[list[float]]:
    data = get_json(f"{OTP_BASE}/patterns/{pattern_id}/geometry")
    if not data or not data.get("points"):
        return []
    try:
        coords = decode_polyline_v2(data["points"])
        return filter_coords(coords)
    except Exception as e:
        print(f"  [WARN] decode error for {pattern_id}: {e}")
        return []


def get_pattern_stops(pattern_id: str) -> list[list[float]]:
    """Fallback: usa posições dos stops se não houver geometry."""
    data = get_json(f"{OTP_BASE}/patterns/{pattern_id}")
    if not data or not data.get("stops"):
        return []
    coords = []
    for stop in data["stops"]:
        lat = stop.get("lat")
        lon = stop.get("lon")
        if lat and lon and in_bounds(lat, lon):
            coords.append([lat, lon])
    return coords


# ---------------------------------------------------------------------------
# Scraping
# ---------------------------------------------------------------------------

def scrape(args) -> list[dict]:
    if args.debug:
        DEBUG_DIR.mkdir(exist_ok=True)

    print(f"[+] Buscando lista de rotas de Uberlândia via OTP...")
    all_routes = get_all_routes()

    if not all_routes:
        print("[ERR] Nenhuma rota retornada pela API.")
        return []

    limit = min(len(all_routes), args.max) if args.max else len(all_routes)
    print(f"[+] {len(all_routes)} rotas encontradas — processando {limit}\n")

    if args.debug:
        (DEBUG_DIR / "raw_routes.json").write_text(
            json.dumps(all_routes, ensure_ascii=False, indent=2), encoding="utf-8"
        )

    routes_out = []
    route_id_counter = 1

    for idx, route in enumerate(all_routes[:limit], start=1):
        otp_id    = route.get("id", "")
        short     = fix_encoding(route.get("shortName", "") or "")
        long_name = fix_encoding(route.get("longName",  "") or "")
        color     = "#" + (route.get("color", "") or "").lstrip("#")
        if color == "#":
            color = fallback_color(short)

        display_name = f"{short} — {long_name}" if long_name else short
        print(f"[{idx:>3}/{limit}] {display_name[:60]:<60}", end=" ", flush=True)

        # Busca padrões da rota
        patterns = get_patterns_for_route(otp_id)
        if not patterns:
            print("sem padrões")
            continue

        # Pega o padrão com mais pontos (normalmente o percurso completo)
        best_coords: list[list[float]] = []
        for pattern in patterns:
            pat_id = pattern.get("id", "")
            coords = get_pattern_geometry(pat_id)
            if len(coords) > len(best_coords):
                best_coords = coords

        # Fallback: usa stops se geometry não funcionou
        if len(best_coords) < 2:
            for pattern in patterns:
                pat_id = pattern.get("id", "")
                coords = get_pattern_stops(pat_id)
                if len(coords) > len(best_coords):
                    best_coords = coords

        if len(best_coords) < 2:
            print("sem coordenadas")
            continue

        route_obj = {
            "id":          route_id_counter,
            "name":        display_name,
            "ref":         short,
            "operator":    fix_encoding(route.get("agencyName") or "SETTRAN"),
            "color":       color,
            "visible":     True,
            "coordinates": best_coords,
        }
        routes_out.append(route_obj)
        route_id_counter += 1
        print(f"{len(best_coords)} pts OK")

    if args.debug:
        (DEBUG_DIR / "routes_built.json").write_text(
            json.dumps(routes_out, ensure_ascii=False, indent=2), encoding="utf-8"
        )

    return routes_out


# ---------------------------------------------------------------------------
# Entry point
# ---------------------------------------------------------------------------

def main():
    parser = argparse.ArgumentParser(description="OTP → routes.json (StreetEye)")
    parser.add_argument("--max",    type=int, default=0,  help="Limitar rotas (0=todas)")
    parser.add_argument("--debug",  action="store_true",  help="Salva JSON brutos em debug/")
    parser.add_argument("--output", type=str, default="", help="Caminho de saída")
    args = parser.parse_args()

    out = Path(args.output) if args.output else OUTPUT

    routes = scrape(args)

    if not routes:
        print("\n[ERR] Nenhuma rota processada.")
        sys.exit(1)

    out.parent.mkdir(parents=True, exist_ok=True)
    with open(out, "w", encoding="utf-8") as f:
        json.dump(routes, f, ensure_ascii=False, indent=2)

    total_pts = sum(len(r["coordinates"]) for r in routes)
    print(f"\n[OK] {len(routes)} rotas / {total_pts} pontos")
    print(f"     Arquivo: {out}\n")


if __name__ == "__main__":
    main()
