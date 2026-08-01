import json
from pathlib import Path

from data_loader import build_snapshot_from_csv

base = Path(__file__).resolve().parent
payload = build_snapshot_from_csv("/workspace/iris_f2969952-46fb-4737-a0f6-5f2ae11892a2/churn-reason.csv")
(base / "static" / "fallback-data.json").write_text(
    json.dumps(payload, ensure_ascii=False, indent=2),
    encoding="utf-8",
)
print(base / "static" / "fallback-data.json")
