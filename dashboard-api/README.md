# GTL Bali Churn Dashboard

Public web dashboard for the Lark sheet tab `Churn Reason`.

## What it does
- Serves a mobile-friendly Bahasa Indonesia dashboard
- Exposes `GET /api/dashboard`
- On refresh, re-exports the latest Lark sheet data and returns fresh JSON
- Falls back to a bundled snapshot if the live Lark export fails

## Local run
```bash
cd dashboard-api
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000
```

## API
- `GET /api/dashboard` → cached/snapshot data
- `GET /api/dashboard?refresh=true` → force refresh from Lark

## Deployment
### Render
This repo includes [render.yaml](../render.yaml). Root directory should be `dashboard-api` and start command is already defined.

### Generic Python hosts
Use:
```bash
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port $PORT
```

## Notes
- The app currently uses `lark-cli sheets +workbook-export` at runtime to fetch the latest CSV from the source sheet.
- If the host environment does not include authenticated `lark-cli`, live refresh will not work until that credential path is replaced with direct Lark OpenAPI access.
