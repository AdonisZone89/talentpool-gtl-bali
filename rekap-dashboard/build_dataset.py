from __future__ import annotations

import csv
import json
import sys
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
WORKSPACE = ROOT.parent
CHURN_CSV_CANDIDATES = [
    WORKSPACE / "churn-reason-latest.csv",
    WORKSPACE / "churn-reason.csv",
]
OPS_CSV_CANDIDATES = [
    WORKSPACE / "ops-data-latest.csv",
]

sys.path.append(str(ROOT / "dashboard-api"))
from data_loader import build_snapshot_from_csv  # noqa: E402


PALETTE = ["#c96e35", "#8e4e2f", "#25685a", "#e7b562", "#9d7d5b", "#5f8f84", "#d68f5d"]


def pick_csv(candidates: list[Path], label: str) -> Path:
    for candidate in candidates:
        if candidate.exists():
            return candidate
    raise FileNotFoundError(f"No CSV export found for {label}")


def parse_int(value):
    text = str(value or "").strip().replace(",", "")
    if not text:
        return 0
    if text.lower() in {"true", "false", "d"}:
        return 0
    try:
        return int(float(text))
    except ValueError:
        return 0


def parse_pct(value):
    text = str(value or "").strip().replace("%", "").replace(",", "")
    if not text or text.lower() in {"true", "false", "d"}:
        return 0.0
    try:
        return float(text)
    except ValueError:
        return 0.0


# --- Churn tab ---

def build_churn_tab(snapshot: dict) -> dict:
    reason_summary = next(table for table in snapshot["tables"] if table["id"] == "reason-summary")
    detail_summary = next(table for table in snapshot["tables"] if table["id"] == "detail-summary")
    raw_rows = next(table for table in snapshot["tables"] if table["id"] == "raw-rows")

    rows = []
    detail_by_reason: dict[str, Counter] = defaultdict(Counter)
    for row in raw_rows["rows"]:
        reason = row["Reason"] if row["Reason"] != "-" else "Belum diisi"
        detail = row["Detail Reason"] if row["Detail Reason"] != "-" else "Tanpa detail"
        item = {
            "no": int(row["No"]),
            "reason": reason,
            "detail": detail,
            "sheetRow": int(row["Row Sheet"]),
        }
        rows.append(item)
        detail_by_reason[reason][detail] += 1

    reasons = []
    for item in reason_summary["rows"]:
        name = item["Reason"]
        count = int(item["Jumlah"])
        share = float(str(item["Share"]).replace("%", ""))
        top_detail = detail_by_reason[name].most_common(1)
        reasons.append(
            {
                "name": name,
                "count": count,
                "share": share,
                "topDetail": top_detail[0][0] if top_detail else "Tanpa detail",
                "topDetailCount": top_detail[0][1] if top_detail else 0,
            }
        )

    details = [
        {
            "name": item["Detail Reason"],
            "count": int(item["Jumlah"]),
            "share": float(str(item["Share"]).replace("%", "")),
        }
        for item in detail_summary["rows"]
    ]

    kpi_map = {item["label"]: item for item in snapshot["kpis"]}
    total_numbered = int(kpi_map["Total Baris Bernomor"]["value"])
    with_reason = int(kpi_map["Baris Dengan Reason"]["value"])
    unique_reasons = int(kpi_map["Reason Unik"]["value"])
    detail_filled = int(kpi_map["Detail Reason Terisi"]["value"])
    coverage = float(kpi_map["Coverage Reason"]["value"])
    without_reason = max(total_numbered - with_reason, 0)
    top3_share = round(sum(item["share"] for item in reasons[:3]), 1)
    dominant_gap = round(reasons[0]["share"] - reasons[1]["share"], 1) if len(reasons) > 1 else reasons[0]["share"]

    return {
        "id": "churn",
        "title": "Rekap Churn Reason",
        "description": "Dashboard publik tanpa backend. Data sheet Churn Reason sudah dibake ke bundle statis untuk monitoring cepat dan aman di GitHub Pages.",
        "source": snapshot["source"],
        "fetchedAt": snapshot["fetched_at"],
        "heroStats": [
            {"label": "Sumber", "value": snapshot["source"]["sheet_name"]},
            {"label": "Total item", "value": total_numbered},
            {"label": "Coverage", "value": coverage, "suffix": "%"},
            {"label": "Top reason", "value": reasons[0]["name"] if reasons else "-"},
        ],
        "kpis": [
            {"label": "Total item", "value": total_numbered, "description": "Jumlah baris bernomor pada sheet."},
            {"label": "Sudah ada reason", "value": with_reason, "description": "Baris yang sudah memiliki alasan churn."},
            {"label": "Coverage input", "value": coverage, "suffix": "%", "description": "Persentase item yang reason-nya sudah terisi."},
            {"label": "Kategori reason", "value": unique_reasons, "description": "Jumlah kategori alasan unik yang terdeteksi."},
        ],
        "insights": [
            {"title": "3 alasan teratas", "value": f"{top3_share}%", "description": "Porsi churn yang sudah terkonsentrasi pada tiga kategori utama."},
            {"title": "Gap alasan #1 vs #2", "value": f"{dominant_gap}%", "description": "Selisih share antara alasan paling dominan dan runner-up."},
            {"title": "Baris tanpa reason", "value": without_reason, "description": "Item bernomor yang masih kosong dan perlu tindak lanjut input."},
            {"title": "Detail reason terisi", "value": detail_filled, "description": "Jumlah baris yang sudah memiliki penjelasan detail tambahan."},
        ],
        "gauge": {
            "title": "Status pengisian reason",
            "aLabel": "Sudah terisi",
            "aValue": with_reason,
            "bLabel": "Belum terisi",
            "bValue": without_reason,
            "ratio": coverage,
            "ratioLabel": "coverage",
            "description": snapshot["metadata"].get("detected_structure", "-"),
        },
        "charts": [
            {
                "title": "Distribusi alasan churn",
                "subtitle": "Perbandingan jumlah per kategori reason utama.",
                "kind": "bar-horizontal",
                "items": [{"label": item["name"], "value": item["count"]} for item in reasons],
            },
            {
                "title": "Komposisi reason",
                "subtitle": "Share reason dari seluruh baris yang sudah terisi.",
                "kind": "donut",
                "items": [{"label": item["name"], "value": item["count"]} for item in reasons],
                "centerText": f"{coverage}%\ncoverage",
            },
            {
                "title": "Top detail reason",
                "subtitle": "Detail reason paling sering muncul pada data yang sudah diisi.",
                "kind": "bar-vertical",
                "items": [{"label": item["name"], "value": item["count"]} for item in details[:8]],
            },
        ],
        "matrixTitle": "Mapping reason",
        "matrixSubtitle": "Ringkasan kategori",
        "matrixItems": [
            {
                "pill": item["name"],
                "value": item["count"],
                "meta": f"Share {item['share']}%",
                "description": f"Top detail: {item['topDetail']} ({item['topDetailCount']})",
            }
            for item in reasons
        ],
        "columnsTitle": "Kolom yang terdeteksi",
        "columns": snapshot["metadata"].get("headers", []),
        "activeColumns": [
            {"name": item["name"], "value": int(item["value"])}
            for item in snapshot["metadata"].get("non_empty_columns", [])[:6]
        ],
        "filters": ["Semua", *[item["name"] for item in reasons]],
        "filterField": "reason",
        "searchFields": ["reason", "detail"],
        "searchPlaceholder": "Cari reason / detail reason",
        "emptyMessage": "Tidak ada data yang cocok dengan filter saat ini.",
        "table": {
            "countLabel": "Baris preview statis dari snapshot terbaru.",
            "columns": [
                {"key": "no", "label": "No"},
                {"key": "reason", "label": "Reason"},
                {"key": "detail", "label": "Detail Reason"},
                {"key": "sheetRow", "label": "Baris Sheet"},
            ],
            "rows": rows[:80],
        },
    }


# --- Ops tab ---

def read_ops_rows(csv_path: Path) -> list[list[str]]:
    with csv_path.open("r", encoding="utf-8-sig", newline="") as handle:
        rows = list(csv.reader(handle))
    width = max(len(row) for row in rows)
    return [row + [""] * (width - len(row)) for row in rows]


def normalize_hub_name(value: str) -> str:
    text = str(value or "").strip()
    return text.replace("GTL ", "").replace(" Hub", "") if text else text


def build_ops_tab(csv_path: Path) -> dict:
    rows = read_ops_rows(csv_path)
    header_primary = rows[1]
    data_rows = rows[3:]

    overall = None
    current_group = ""
    hub_totals = []
    destinations = []

    for row in data_rows:
        hub = str(row[0]).strip()
        destination = str(row[1]).strip()
        if hub == "Overall":
            overall = row
            continue
        if not hub and not destination:
            continue
        if hub and destination.startswith("TOTAL"):
            hub_totals.append(
                {
                    "hub": normalize_hub_name(hub),
                    "target": destination,
                    "volumePool": parse_int(row[8]),
                    "rampupTargetPct": parse_pct(row[9]),
                    "volumePlan": parse_int(row[10]),
                    "courierNeeded": parse_int(row[11]),
                    "courierExisting": parse_int(row[12]),
                    "courierGap": abs(parse_int(row[13])),
                    "w24Pct": parse_pct(row[4]),
                    "w25Pct": parse_pct(row[7]),
                    "existingVolume": parse_int(row[15]),
                    "week31Plan": parse_int(row[17]),
                    "week33Plan": parse_int(row[27]),
                    "week36Plan": parse_int(row[33]),
                    "week39Plan": parse_int(row[39]),
                }
            )
            current_group = normalize_hub_name(hub)
            continue
        if hub:
            current_group = normalize_hub_name(hub)
        if destination:
            destinations.append(
                {
                    "hub": current_group,
                    "destination": destination,
                    "volumePool": parse_int(row[8]),
                    "rampupTargetPct": parse_pct(row[9]),
                    "volumePlan": parse_int(row[10]),
                    "courierNeeded": parse_int(row[11]),
                    "courierExisting": parse_int(row[12]),
                    "courierGap": abs(parse_int(row[13])),
                    "w24Pct": parse_pct(row[4]),
                    "w25Pct": parse_pct(row[7]),
                    "existingVolume": parse_int(row[15]),
                    "week31Plan": parse_int(row[17]),
                    "week33Plan": parse_int(row[27]),
                    "week36Plan": parse_int(row[33]),
                    "week39Plan": parse_int(row[39]),
                }
            )

    if overall is None:
        raise RuntimeError("Overall row not found in Ops Data export")

    volume_pool = parse_int(overall[8])
    volume_plan = parse_int(overall[10])
    courier_needed = parse_int(overall[11])
    courier_existing = parse_int(overall[12])
    courier_gap = abs(parse_int(overall[13]))
    w24_pct = parse_pct(overall[4])
    w25_pct = parse_pct(overall[7])
    utilization = round((volume_plan / volume_pool) * 100, 1) if volume_pool else 0
    lm_delta = round(w25_pct - w24_pct, 1)
    largest_hub = max(hub_totals, key=lambda item: item["volumePool"])
    largest_gap_hub = max(hub_totals, key=lambda item: item["courierGap"])
    top_destination = max(destinations, key=lambda item: item["volumePlan"])

    week_labels = ["Existing", "Week 31", "Week 33", "Week 36", "Week 39"]
    hub_plan_series = []
    for item in hub_totals:
        hub_plan_series.append(
            {
                "label": item["hub"],
                "values": [
                    item["existingVolume"],
                    item["week31Plan"],
                    item["week33Plan"],
                    item["week36Plan"],
                    item["week39Plan"],
                ],
            }
        )

    return {
        "id": "ops",
        "title": "Ops Data Ramp-up",
        "description": "Sheet Ops Data menampilkan volume pool, target ramp-up, kebutuhan kurir, serta rencana bertahap per hub untuk beberapa wave minggu operasional.",
        "source": {
            "sheet_url": "https://bytedance.larkoffice.com/wiki/PlPaw3UUCiOYF2koSd2cCADKnDc?sheet=WUbOhU",
            "sheet_id": "WUbOhU",
            "sheet_name": "Ops Data",
        },
        "fetchedAt": int(csv_path.stat().st_mtime),
        "heroStats": [
            {"label": "Sumber", "value": "Ops Data"},
            {"label": "Volume pool", "value": volume_pool},
            {"label": "Volume plan", "value": volume_plan},
            {"label": "Gap kurir", "value": courier_gap},
        ],
        "kpis": [
            {"label": "Volume pool", "value": volume_pool, "description": "Total volume pool pada level overall."},
            {"label": "Volume plan", "value": volume_plan, "description": "Rencana volume yang ditargetkan untuk ramp-up."},
            {"label": "Kurir needed", "value": courier_needed, "description": "Kebutuhan total kurir untuk mencapai plan."},
            {"label": "Kurir existing", "value": courier_existing, "description": "Jumlah kurir existing pada snapshot saat ini."},
            {"label": "Gap kurir", "value": courier_gap, "description": "Kekurangan kurir terhadap kebutuhan total."},
            {"label": "LM Delivered W25", "value": w25_pct, "suffix": "%", "description": "Delivery rate overall pada minggu 25."},
        ],
        "insights": [
            {"title": "Hub volume terbesar", "value": largest_hub["hub"], "description": f"Volume pool {largest_hub['volumePool']:,}."},
            {"title": "Gap kurir terbesar", "value": largest_gap_hub["hub"], "description": f"Shortage {largest_gap_hub['courierGap']:,} kurir."},
            {"title": "Top destination plan", "value": top_destination["destination"], "description": f"Plan volume {top_destination['volumePlan']:,}."},
            {"title": "Perubahan LM rate", "value": f"{lm_delta:+.1f}%", "description": "Perubahan overall LM Delivered % dari W24 ke W25."},
        ],
        "gauge": {
            "title": "Plan vs volume pool",
            "aLabel": "Volume plan",
            "aValue": volume_plan,
            "bLabel": "Sisa pool",
            "bValue": max(volume_pool - volume_plan, 0),
            "ratio": utilization,
            "ratioLabel": "utilization",
            "description": f"Overall W24 LM Delivered {w24_pct:.1f}% dan W25 {w25_pct:.1f}%.",
        },
        "charts": [
            {
                "title": "Volume pool per hub",
                "subtitle": "Perbandingan volume pool pada total masing-masing hub.",
                "kind": "bar-horizontal",
                "items": [{"label": item["hub"], "value": item["volumePool"]} for item in hub_totals],
            },
            {
                "title": "Gap kurir per hub",
                "subtitle": "Shortage kurir terhadap kebutuhan plan di level total hub.",
                "kind": "bar-vertical",
                "items": [{"label": item["hub"], "value": item["courierGap"]} for item in hub_totals],
            },
            {
                "title": "Trajektori plan volume per hub",
                "subtitle": "Existing volume dibandingkan wave plan Week 31, 33, 36, dan 39.",
                "kind": "multi-line",
                "labels": week_labels,
                "series": hub_plan_series,
            },
        ],
        "matrixTitle": "Ringkasan hub total",
        "matrixSubtitle": "Hub total dan readiness ramp-up",
        "matrixItems": [
            {
                "pill": item["hub"],
                "value": item["volumePlan"],
                "meta": f"Target {item['rampupTargetPct']}% • Gap {item['courierGap']}",
                "description": f"Pool {item['volumePool']:,} • Kurir {item['courierExisting']}/{item['courierNeeded']}",
            }
            for item in hub_totals
        ],
        "columnsTitle": "Kolom Ops Data",
        "columns": [header for header in header_primary if header],
        "activeColumns": [
            {"name": "Hub total", "value": len(hub_totals)},
            {"name": "Destination", "value": len(destinations)},
            {"name": "Volume pool", "value": volume_pool},
            {"name": "Volume plan", "value": volume_plan},
            {"name": "Kurir needed", "value": courier_needed},
        ],
        "filters": ["Semua", *[item["hub"] for item in hub_totals]],
        "filterField": "hub",
        "searchFields": ["hub", "destination"],
        "searchPlaceholder": "Cari hub / destination",
        "emptyMessage": "Tidak ada destination yang cocok dengan filter saat ini.",
        "table": {
            "countLabel": "Preview destination dari sheet Ops Data terbaru.",
            "columns": [
                {"key": "hub", "label": "Hub"},
                {"key": "destination", "label": "Destination"},
                {"key": "volumePool", "label": "Volume Pool"},
                {"key": "volumePlan", "label": "Volume Plan"},
                {"key": "courierGap", "label": "Gap Kurir"},
                {"key": "w25Pct", "label": "LM W25 %", "suffix": "%"},
            ],
            "rows": sorted(destinations, key=lambda item: item["volumePlan"], reverse=True)[:80],
        },
    }


def build_payload() -> dict:
    churn_snapshot = build_snapshot_from_csv(str(pick_csv(CHURN_CSV_CANDIDATES, "churn")))
    ops_csv = pick_csv(OPS_CSV_CANDIDATES, "ops")
    churn_tab = build_churn_tab(churn_snapshot)
    ops_tab = build_ops_tab(ops_csv)
    return {
        "defaultTab": "churn",
        "tabs": {
            "churn": churn_tab,
            "ops": ops_tab,
        },
        "tabOrder": ["churn", "ops"],
        "palette": PALETTE,
    }


def main() -> None:
    payload = build_payload()
    target = Path(__file__).resolve().parent / "dashboard-data.js"
    target.write_text(
        "window.DASHBOARD_DATA = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
    print(target)


if __name__ == "__main__":
    main()
