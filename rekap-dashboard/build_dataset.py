from __future__ import annotations

import json
import sys
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
WORKSPACE = ROOT.parent
CSV_CANDIDATES = [
    WORKSPACE / "churn-reason-latest.csv",
    WORKSPACE / "churn-reason.csv",
]

sys.path.append(str(ROOT / "dashboard-api"))
from data_loader import build_snapshot_from_csv  # noqa: E402


def pick_csv() -> Path:
    for candidate in CSV_CANDIDATES:
        if candidate.exists():
            return candidate
    raise FileNotFoundError("No churn reason CSV export found")


def to_number(value):
    try:
        if isinstance(value, str) and "." in value:
            return float(value)
        return int(value)
    except Exception:
        return value


def build_dashboard_payload(snapshot: dict) -> dict:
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

    details = []
    for item in detail_summary["rows"]:
        details.append(
            {
                "name": item["Detail Reason"],
                "count": int(item["Jumlah"]),
                "share": float(str(item["Share"]).replace("%", "")),
            }
        )

    kpi_map = {item["label"]: item for item in snapshot["kpis"]}
    total_numbered = int(kpi_map["Total Baris Bernomor"]["value"])
    with_reason = int(kpi_map["Baris Dengan Reason"]["value"])
    unique_reasons = int(kpi_map["Reason Unik"]["value"])
    detail_filled = int(kpi_map["Detail Reason Terisi"]["value"])
    coverage = float(kpi_map["Coverage Reason"]["value"])
    without_reason = max(total_numbered - with_reason, 0)

    top3_share = round(sum(item["share"] for item in reasons[:3]), 1)
    dominant_gap = round(reasons[0]["share"] - reasons[1]["share"], 1) if len(reasons) > 1 else reasons[0]["share"]

    insight_cards = [
        {
            "title": "3 alasan teratas",
            "value": f"{top3_share}%",
            "description": "Porsi churn yang sudah terkonsentrasi pada tiga kategori utama.",
        },
        {
            "title": "Gap alasan #1 vs #2",
            "value": f"{dominant_gap}%",
            "description": "Selisih share antara alasan paling dominan dan runner-up.",
        },
        {
            "title": "Baris tanpa reason",
            "value": without_reason,
            "description": "Item bernomor yang masih kosong dan perlu tindak lanjut input.",
        },
        {
            "title": "Detail reason terisi",
            "value": detail_filled,
            "description": "Jumlah baris yang sudah memiliki penjelasan detail tambahan.",
        },
    ]

    completion = [
        {"label": "Sudah terisi", "value": with_reason},
        {"label": "Belum terisi", "value": without_reason},
    ]

    active_columns = snapshot["metadata"].get("non_empty_columns", [])[:6]
    active_columns = [{"name": item["name"], "value": int(item["value"])} for item in active_columns]

    return {
        "source": snapshot["source"],
        "fetchedAt": snapshot["fetched_at"],
        "headers": snapshot["metadata"].get("headers", []),
        "detectedStructure": snapshot["metadata"].get("detected_structure", "-"),
        "kpis": [
            {"label": "Total item", "value": total_numbered, "description": "Jumlah baris bernomor pada sheet."},
            {"label": "Sudah ada reason", "value": with_reason, "description": "Baris yang sudah memiliki alasan churn."},
            {"label": "Coverage input", "value": coverage, "suffix": "%", "description": "Persentase item yang reason-nya sudah terisi."},
            {"label": "Kategori reason", "value": unique_reasons, "description": "Jumlah kategori alasan unik yang terdeteksi."},
        ],
        "summary": {
            "coverage": coverage,
            "total": total_numbered,
            "withReason": with_reason,
            "withoutReason": without_reason,
            "detailFilled": detail_filled,
            "topReason": reasons[0]["name"] if reasons else "-",
            "topReasonCount": reasons[0]["count"] if reasons else 0,
            "topReasonShare": reasons[0]["share"] if reasons else 0,
        },
        "insights": insight_cards,
        "reasons": reasons,
        "details": details,
        "completion": completion,
        "reasonDetailMatrix": [
            {
                "reason": reason["name"],
                "total": reason["count"],
                "topDetail": reason["topDetail"],
                "topDetailCount": reason["topDetailCount"],
                "share": reason["share"],
            }
            for reason in reasons
        ],
        "activeColumns": active_columns,
        "rows": rows,
        "tablePreview": rows[:80],
    }


def main() -> None:
    csv_path = pick_csv()
    snapshot = build_snapshot_from_csv(str(csv_path))
    payload = build_dashboard_payload(snapshot)
    target = Path(__file__).resolve().parent / "dashboard-data.js"
    target.write_text(
        "window.DASHBOARD_DATA = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
    print(target)


if __name__ == "__main__":
    main()
