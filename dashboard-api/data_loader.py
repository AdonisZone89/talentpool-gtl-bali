import csv
import json
import os
import subprocess
import tempfile
import time
from collections import Counter
from typing import Dict, List, Tuple

SOURCE_URL = "https://bytedance.larkoffice.com/wiki/PlPaw3UUCiOYF2koSd2cCADKnDc?sheet=ofkQKZ"
SHEET_ID = "ofkQKZ"
SHEET_NAME = "Churn Reason"
CACHE_TTL_SECONDS = 300

_CACHE = {
    "timestamp": 0.0,
    "payload": None,
}


def _safe_text(value):
    return str(value or "").strip()


def _run_export(output_path):
    command = [
        "lark-cli",
        "sheets",
        "+workbook-export",
        "--url",
        SOURCE_URL,
        "--file-extension",
        "csv",
        "--sheet-id",
        SHEET_ID,
        "--output-path",
        output_path,
    ]
    completed = subprocess.run(
        command,
        capture_output=True,
        text=True,
        check=False,
    )
    if completed.returncode != 0:
        raise RuntimeError(completed.stderr.strip() or completed.stdout.strip() or "Lark export failed")


def _extract_header_and_rows(csv_path):
    with open(csv_path, "r", encoding="utf-8-sig", newline="") as handle:
        raw_rows = list(csv.reader(handle))

    if not raw_rows:
        raise RuntimeError("CSV export is empty")

    header_row = raw_rows[0]
    first_data_index = 1
    column_names = []
    for index, value in enumerate(header_row):
        name = _safe_text(value)
        if not name:
            name = "Column_{0}".format(index + 1)
        column_names.append(name)

    data_rows = []
    for row_index, row in enumerate(raw_rows[first_data_index:], start=2):
        padded = list(row) + [""] * max(0, len(column_names) - len(row))
        record = {}
        for col_index, column_name in enumerate(column_names):
            record[column_name] = _safe_text(padded[col_index])
        if any(record.values()):
            data_rows.append((row_index, record))

    if data_rows:
        first_row = data_rows[0][1]
        looks_like_header = (
            first_row.get("Column_1") == "NO"
            and first_row.get("Column_15") == "Reason"
        )
        if looks_like_header:
            semantic_header = []
            for col_index, value in enumerate(data_rows[0][1].values()):
                text = _safe_text(value)
                semantic_header.append(text or "Column_{0}".format(col_index + 1))
            normalized_rows = []
            for row_index, record in data_rows[1:]:
                normalized = {}
                for col_index, original_column in enumerate(column_names):
                    normalized[semantic_header[col_index]] = record.get(original_column, "")
                if any(normalized.values()):
                    normalized_rows.append((row_index, normalized))
            return semantic_header, normalized_rows

    return column_names, data_rows


def _counter_to_rows(counter):
    total = sum(counter.values()) or 1
    rows = []
    for name, count in counter.most_common():
        rows.append({
            "name": name,
            "value": count,
            "share": round((float(count) / float(total)) * 100.0, 1),
        })
    return rows


def _build_payload(csv_path):
    headers, indexed_rows = _extract_header_and_rows(csv_path)

    total_numbered_rows = 0
    reason_filled_rows = 0
    detail_filled_rows = 0
    reason_counter = Counter()
    detail_counter = Counter()
    raw_table = []
    non_empty_columns = Counter()

    for row_number, record in indexed_rows:
        for key, value in record.items():
            if value:
                non_empty_columns[key] += 1

        row_label = record.get("NO") or record.get("Column_1")
        if row_label and row_label.isdigit():
            total_numbered_rows += 1

        reason = record.get("Reason") or record.get("Column_15")
        detail = record.get("Detail Reason") or record.get("Column_16")
        if reason and reason != "Reason":
            reason_counter[reason] += 1
            reason_filled_rows += 1
        if detail and detail != "Detail Reason":
            detail_counter[detail] += 1
            detail_filled_rows += 1

        if row_label and row_label.isdigit() and (reason or detail):
            raw_table.append({
                "no": row_label,
                "reason": reason,
                "detail_reason": detail,
                "row_number": row_number,
            })

    top_reason_rows = _counter_to_rows(reason_counter)
    detail_rows = _counter_to_rows(detail_counter)
    coverage_pct = round((float(reason_filled_rows) / float(total_numbered_rows or 1)) * 100.0, 1)
    dominant_reason = top_reason_rows[0]["name"] if top_reason_rows else "-"

    chart_blocks = []
    if top_reason_rows:
        chart_blocks.append({
            "id": "reason-bar",
            "title": "Distribusi Alasan Churn",
            "subtitle": "Kategori alasan paling sering muncul pada sheet sumber.",
            "chart_type": "bar",
            "dimension": "Alasan",
            "metric": "Jumlah",
            "items": top_reason_rows,
        })
        chart_blocks.append({
            "id": "reason-donut",
            "title": "Komposisi Alasan Churn",
            "subtitle": "Proporsi tiap alasan terhadap seluruh entri yang terisi.",
            "chart_type": "donut",
            "dimension": "Alasan",
            "metric": "Jumlah",
            "items": top_reason_rows[:6],
        })
    if detail_rows:
        chart_blocks.append({
            "id": "detail-bar",
            "title": "Detail Reason Teratas",
            "subtitle": "Granularitas alasan yang sudah diisi oleh tim operasional.",
            "chart_type": "horizontal-bar",
            "dimension": "Detail reason",
            "metric": "Jumlah",
            "items": detail_rows[:10],
        })

    return {
        "source": {
            "sheet_url": SOURCE_URL,
            "sheet_id": SHEET_ID,
            "sheet_name": SHEET_NAME,
        },
        "fetched_at": int(time.time()),
        "metadata": {
            "headers": headers,
            "non_empty_columns": [
                {"name": name, "value": value}
                for name, value in non_empty_columns.most_common()
            ],
            "detected_structure": "Sparse categorical sheet with numbered rows, reason labels, and optional detail reasons.",
        },
        "kpis": [
            {"label": "Total Baris Bernomor", "value": total_numbered_rows, "description": "Jumlah item bernomor yang terlihat pada sheet."},
            {"label": "Baris Dengan Reason", "value": reason_filled_rows, "description": "Baris yang kolom alasannya terisi."},
            {"label": "Reason Unik", "value": len(reason_counter), "description": "Banyaknya kategori alasan churn yang terdeteksi."},
            {"label": "Detail Reason Terisi", "value": detail_filled_rows, "description": "Baris yang memiliki detail reason tambahan."},
            {"label": "Coverage Reason", "value": coverage_pct, "description": "Persentase baris bernomor yang sudah memiliki reason.", "suffix": "%"},
            {"label": "Alasan Dominan", "value": dominant_reason, "description": "Kategori reason dengan frekuensi tertinggi."},
        ],
        "highlights": [
            {
                "title": "Alasan terbesar",
                "value": dominant_reason,
                "support": top_reason_rows[0]["value"] if top_reason_rows else 0,
            },
            {
                "title": "Detail reason unik",
                "value": len(detail_counter),
                "support": "kategori",
            },
            {
                "title": "Kolom paling aktif",
                "value": non_empty_columns.most_common(1)[0][0] if non_empty_columns else "-",
                "support": non_empty_columns.most_common(1)[0][1] if non_empty_columns else 0,
            },
        ],
        "charts": chart_blocks,
        "tables": [
            {
                "id": "reason-summary",
                "title": "Ringkasan Reason",
                "columns": ["Reason", "Jumlah", "Share"],
                "rows": [
                    {"Reason": item["name"], "Jumlah": item["value"], "Share": "{0}%".format(item["share"])}
                    for item in top_reason_rows
                ],
            },
            {
                "id": "detail-summary",
                "title": "Ringkasan Detail Reason",
                "columns": ["Detail Reason", "Jumlah", "Share"],
                "rows": [
                    {"Detail Reason": item["name"], "Jumlah": item["value"], "Share": "{0}%".format(item["share"])}
                    for item in detail_rows[:20]
                ],
            },
            {
                "id": "raw-rows",
                "title": "Daftar Baris Dengan Isian Reason",
                "columns": ["No", "Reason", "Detail Reason", "Row Sheet"],
                "rows": [
                    {
                        "No": item["no"],
                        "Reason": item["reason"] or "-",
                        "Detail Reason": item["detail_reason"] or "-",
                        "Row Sheet": item["row_number"],
                    }
                    for item in raw_table[:120]
                ],
            },
        ],
        "warnings": [],
    }


def load_dashboard_data(force_refresh=False, fallback_path=None):
    current_time = time.time()
    if (
        not force_refresh
        and _CACHE["payload"] is not None
        and current_time - _CACHE["timestamp"] < CACHE_TTL_SECONDS
    ):
        cached = dict(_CACHE["payload"])
        cached["cache"] = {"status": "hit", "ttl_seconds": CACHE_TTL_SECONDS}
        return cached

    if not force_refresh and fallback_path and os.path.exists(fallback_path):
        with open(fallback_path, "r", encoding="utf-8") as handle:
            payload = json.load(handle)
        payload["cache"] = {"status": "snapshot", "ttl_seconds": CACHE_TTL_SECONDS}
        _CACHE["timestamp"] = current_time
        _CACHE["payload"] = payload
        return payload

    temp_dir = tempfile.mkdtemp(prefix="lark-dashboard-")
    csv_path = os.path.join(temp_dir, "sheet.csv")
    try:
        _run_export(csv_path)
        payload = _build_payload(csv_path)
        payload["warnings"] = []
        _CACHE["timestamp"] = current_time
        _CACHE["payload"] = payload
        fresh = dict(payload)
        fresh["cache"] = {"status": "miss", "ttl_seconds": CACHE_TTL_SECONDS}
        return fresh
    except Exception as error:
        if fallback_path and os.path.exists(fallback_path):
            with open(fallback_path, "r", encoding="utf-8") as handle:
                payload = json.load(handle)
            payload["warnings"] = payload.get("warnings", []) + [
                "Live refresh gagal, dashboard menampilkan snapshot terakhir yang tersimpan.",
                str(error),
            ]
            payload["cache"] = {"status": "fallback", "ttl_seconds": CACHE_TTL_SECONDS}
            _CACHE["timestamp"] = current_time
            _CACHE["payload"] = payload
            return payload
        raise


def build_snapshot_from_csv(csv_path):
    return _build_payload(csv_path)
