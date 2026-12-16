"""Reduz public/gtfs/routes.json para um tamanho razoável de download.

O arquivo é baixado no cliente em toda visita à home, antes do mapa renderizar.
A versão original trazia 27 mil vértices com 5 casas decimais (~1 m de precisão)
para um mapa de visão geral da cidade, onde um pixel cobre dezenas de metros.

Duas reduções, nesta ordem:
  1. Ramer-Douglas-Peucker com tolerância em graus, removendo vértices que não
     alteram o traçado na escala em que ele é exibido.
  2. Arredondamento para 5 casas decimais, que é o limite útil depois do passo 1.

Uso:  python scripts/simplify_routes.py [--tolerance 0.00008] [--check]
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path

ROUTES = Path(__file__).resolve().parent.parent / "public" / "gtfs" / "routes.json"

# ~4,5 m. Uberlândia está a ~18,9°S, onde 1e-4° de longitude ≈ 10,5 m. Tolerâncias
# maiores cortam mais bytes (0,00015 chega a 8% do original), mas 0,00004 já reduz
# o arquivo em 87% sem diferença visível no traçado em nenhum nível de zoom do mapa.
DEFAULT_TOLERANCE = 0.00004
DECIMALS = 5


def _perpendicular_distance(
    point: tuple[float, float], start: tuple[float, float], end: tuple[float, float]
) -> float:
    if start == end:
        return ((point[0] - start[0]) ** 2 + (point[1] - start[1]) ** 2) ** 0.5

    dx, dy = end[0] - start[0], end[1] - start[1]
    # Área do paralelogramo dividida pela base — distância do ponto à reta.
    return abs(dy * point[0] - dx * point[1] + end[0] * start[1] - end[1] * start[0]) / (
        (dx * dx + dy * dy) ** 0.5
    )


def simplify(points: list[list[float]], tolerance: float) -> list[list[float]]:
    """Ramer-Douglas-Peucker iterativo (recursão estoura em rotas de 800 pontos)."""
    if len(points) < 3:
        return points

    keep = [False] * len(points)
    keep[0] = keep[-1] = True
    stack = [(0, len(points) - 1)]

    while stack:
        first, last = stack.pop()
        if last <= first + 1:
            continue

        worst_index, worst = first, 0.0
        for i in range(first + 1, last):
            d = _perpendicular_distance(
                (points[i][0], points[i][1]),
                (points[first][0], points[first][1]),
                (points[last][0], points[last][1]),
            )
            if d > worst:
                worst_index, worst = i, d

        if worst > tolerance:
            keep[worst_index] = True
            stack.append((first, worst_index))
            stack.append((worst_index, last))

    return [p for p, k in zip(points, keep) if k]


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--tolerance", type=float, default=DEFAULT_TOLERANCE)
    parser.add_argument(
        "--check", action="store_true", help="só relata o ganho, não escreve o arquivo"
    )
    args = parser.parse_args()

    before_bytes = ROUTES.stat().st_size
    routes = json.loads(ROUTES.read_text(encoding="utf-8"))
    before_points = sum(len(r["coordinates"]) for r in routes)

    for route in routes:
        simplified = simplify(route["coordinates"], args.tolerance)
        route["coordinates"] = [[round(lat, DECIMALS), round(lng, DECIMALS)] for lat, lng in simplified]

    payload = json.dumps(routes, ensure_ascii=False, separators=(",", ":"))
    after_points = sum(len(r["coordinates"]) for r in routes)

    # Sem setas nem acentos: o console do Windows usa cp1252 por padrão.
    after_bytes = len(payload.encode("utf-8"))
    print(f"vertices: {before_points} -> {after_points} ({100 * after_points / before_points:.0f}%)")
    print(f"bytes:    {before_bytes} -> {after_bytes} ({100 * after_bytes / before_bytes:.0f}%)")

    if args.check:
        print("(--check: arquivo não modificado)")
        return

    ROUTES.write_text(payload, encoding="utf-8")
    print(f"escrito em {ROUTES}")


if __name__ == "__main__":
    main()
