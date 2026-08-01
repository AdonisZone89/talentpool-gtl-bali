import os
from pathlib import Path

import uvicorn
from fastapi import FastAPI, Query
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from data_loader import load_dashboard_data

BASE_DIR = Path(__file__).resolve().parent
STATIC_DIR = BASE_DIR / "static"
FALLBACK_PATH = STATIC_DIR / "fallback-data.json"

app = FastAPI(
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    openapi_url="/api/openapi.json",
)
app.mount("/assets", StaticFiles(directory=str(STATIC_DIR)), name="assets")


@app.get("/api")
def index_handler():
    return {"message": "Talent Pool dashboard API is running"}


@app.get("/api/v1/ping")
def ping_handler():
    return {"status": "ok"}


@app.get("/api/dashboard")
def dashboard_handler(refresh: bool = Query(False)):
    return load_dashboard_data(force_refresh=refresh, fallback_path=str(FALLBACK_PATH))


@app.get("/")
def root_handler():
    return FileResponse(str(STATIC_DIR / "index.html"))


@app.get("/styles.css")
def styles_handler():
    return FileResponse(str(STATIC_DIR / "styles.css"), media_type="text/css")


@app.get("/app.js")
def app_handler():
    return FileResponse(str(STATIC_DIR / "app.js"), media_type="application/javascript")


if __name__ == "__main__":
    port = int(os.environ.get("_BYTEFAAS_RUNTIME_PORT", 8000))
    config = uvicorn.Config("main:app", port=port, log_level="info", host=None)
    server = uvicorn.Server(config)
    server.run()
