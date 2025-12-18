# tests/test_invalid_update.py
import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_update_task_invalid_status():
    # создаём задачу
    response = client.post("/tasks", json={"title": "task for invalid update"})
    assert response.status_code == 200
    task = response.json()
    task_id = task["id"]

    # пытаемся обновить статус на невалидный
    response = client.put(f"/tasks/{task_id}", json={"status": "not_a_status"})

    # ожидаем ошибку 422 или 400 (в зависимости от валидации Pydantic)
    assert response.status_code in (400, 422)
