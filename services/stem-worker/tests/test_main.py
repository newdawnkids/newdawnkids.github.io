from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_healthz():
    r = client.get("/healthz")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"


def test_rank_content():
    r = client.post("/v1/rank", json={
        "favourite_subjects": ["Chemistry"],
        "items": [
            {"item_id": "exp-01", "subject": "Chemistry", "views": 10, "likes": 2},
            {"item_id": "exp-03", "subject": "Physics", "views": 5, "likes": 0}
        ]
    })
    assert r.status_code == 200
    data = r.json()["ranked"]
    assert data[0]["item_id"] == "exp-01"
