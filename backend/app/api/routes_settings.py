import json
from pathlib import Path

from fastapi import APIRouter, HTTPException

router = APIRouter(tags=["settings"])

_CONFIG_PATH = Path(__file__).resolve().parents[1] / "content" / "jurisdictions.json"


def _load_config() -> dict:
    if not _CONFIG_PATH.exists():
        return {"default_state": None, "states": {}}
    return json.loads(_CONFIG_PATH.read_text(encoding="utf-8"))


@router.get("/settings/jurisdictions")
def get_jurisdictions():
    """Return available state/locality customization config.
    Edit backend/app/content/jurisdictions.json to adapt for any state/county.
    """
    cfg = _load_config()
    # Don't expose template_for_new_state as a selectable state; include it separately for admins/devs.
    return {
        "default_state": cfg.get("default_state"),
        "states": cfg.get("states", {}),
        "template_for_new_state": cfg.get("template_for_new_state"),
    }


@router.get("/settings/jurisdictions/{state_code}")
def get_jurisdiction(state_code: str, locality: str | None = None):
    cfg = _load_config()
    states = cfg.get("states", {})
    state = states.get(state_code.upper())
    if not state:
        raise HTTPException(status_code=404, detail=f"No configuration found for state '{state_code}'. Add it to jurisdictions.json.")
    result = {
        "state_code": state_code.upper(),
        "name": state.get("name"),
        "disclaimer": state.get("disclaimer"),
        "resources": state.get("resources", []),
        "localities": list((state.get("localities") or {}).keys()),
        "selected_locality": None,
    }
    if locality:
        loc = (state.get("localities") or {}).get(locality)
        if loc:
            result["selected_locality"] = {"name": loc.get("name", locality), **loc}
    return result
