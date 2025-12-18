import pytest
from fastapi.testclient import TestClient #тест автосоздания даты
from app.main import app

client = TestClient(app)


def test_created_at_and_status_filter():
    # создаём задачу без указания статуса
    response = client.post("/tasks", json={"title": "check date"})
    assert response.status_code == 200
    task = response.json()

    # проверяем, что created_at есть и это строка
    assert "created_at" in task
    assert isinstance(task["created_at"], str)

    # проверяем, что статус по умолчанию pending
    assert task["status"] == "pending"

    # проверяем фильтр по статусу
    response = client.get("/tasks?status=pending")
    assert response.status_code == 200
    tasks = response.json()
    assert any(t["id"] == task["id"] for t in tasks)

    # проверяем, что фильтр по другому статусу не возвращает эту задачу
    response = client.get("/tasks?status=done")
    assert response.status_code == 200
    tasks_done = response.json()
    assert all(t["id"] != task["id"] for t in tasks_done)
