from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_current_user, get_db
from app.models.models import Simulation, SimulationAttempt, User
from app.schemas.schemas import SimulationOut, SimulationSubmitIn

router = APIRouter(prefix="/simulations", tags=["simulations"])


@router.get("", response_model=list[SimulationOut])
def list_simulations(db: Session = Depends(get_db)):
    sims = db.query(Simulation).filter(Simulation.status == "published").order_by(Simulation.title).all()
    return [
        SimulationOut(
            id=s.id, title=s.title, category=s.category, description=s.description,
            scenario_json=s.scenario_json, rubric_json=s.rubric_json,
        ) for s in sims
    ]


@router.get("/{simulation_id}", response_model=SimulationOut)
def get_simulation(simulation_id: str, db: Session = Depends(get_db)):
    s = db.get(Simulation, simulation_id)
    if not s or s.status != "published":
        raise HTTPException(status_code=404, detail="Simulation not found")
    return SimulationOut(
        id=s.id, title=s.title, category=s.category, description=s.description,
        scenario_json=s.scenario_json, rubric_json=s.rubric_json,
    )


@router.post("/{simulation_id}/submit")
def submit_simulation(simulation_id: str, payload: SimulationSubmitIn, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    s = db.get(Simulation, simulation_id)
    if not s or s.status != "published":
        raise HTTPException(status_code=404, detail="Simulation not found")
    # Score: rubric_json.expected is {step_id: correct_option_id}
    expected = (s.rubric_json or {}).get("expected", {})
    feedback_map = (s.rubric_json or {}).get("feedback", {})
    total = len(expected) if expected else 0
    correct = 0
    details = {}
    for step_id, correct_option in expected.items():
        chosen = (payload.responses or {}).get(step_id)
        ok = chosen == correct_option
        if ok:
            correct += 1
        details[step_id] = {
            "chosen": chosen,
            "correct": correct_option,
            "is_correct": ok,
            "feedback": (feedback_map.get(step_id, {}) or {}).get(chosen) or (feedback_map.get(step_id, {}) or {}).get("_default", ""),
        }
    score = round((correct / total * 100), 1) if total else 0.0
    attempt = SimulationAttempt(
        user_id=current_user.id,
        simulation_id=simulation_id,
        responses_json=payload.responses,
        score=score,
        feedback_json={"details": details, "correct": correct, "total": total},
        completed_at=datetime.now(timezone.utc),
    )
    db.add(attempt)
    db.commit()
    return {"score": score, "correct": correct, "total": total, "details": details}
