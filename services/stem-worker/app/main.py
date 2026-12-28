from fastapi import FastAPI, HTTPException, Header
from pydantic import BaseModel, Field
import os

app = FastAPI(title="WonderNest STEM Worker", version="1.0.0")
INTERNAL_TOKEN = os.getenv("WORKER_SHARED_TOKEN", "")


class ContentSignal(BaseModel):
    item_id: str
    subject: str
    views: int = Field(ge=0, default=0)
    likes: int = Field(ge=0, default=0)
    dislikes: int = Field(ge=0, default=0)
    completions: int = Field(ge=0, default=0)
    downloads: int = Field(ge=0, default=0)


class RankRequest(BaseModel):
    favourite_subjects: list[str] = Field(default_factory=list)
    items: list[ContentSignal]


def verify_internal_caller(x_worker_token: str | None) -> None:
    if INTERNAL_TOKEN and x_worker_token != INTERNAL_TOKEN:
        raise HTTPException(status_code=401, detail="Unauthorized internal caller")


@app.get("/healthz")
def healthz():
    return {"status": "ok", "service": "stem-worker"}


@app.post("/v1/rank")
def rank_content(
    payload: RankRequest,
    x_worker_token: str | None = Header(default=None),
):
    verify_internal_caller(x_worker_token)
    favs = {s.lower() for s in payload.favourite_subjects}
    ranked = []
    for item in payload.items:
        score = (
            item.views * 1.0
            + item.likes * 3.0
            + item.completions * 5.0
            + item.downloads * 2.0
            - item.dislikes * 2.5
        )
        if item.subject.lower() in favs:
            score += 4.0
        ranked.append({"item_id": item.item_id, "subject": item.subject, "score": round(score, 2)})
    ranked.sort(key=lambda r: r["score"], reverse=True)
    return {"ranked": ranked}
