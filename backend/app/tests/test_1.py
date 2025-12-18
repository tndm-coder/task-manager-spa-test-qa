import sys #тест круд
from pathlib import Path
sys.path.append(str(Path(__file__).resolve().parent.parent.parent))  # добавляем PythonProject/backend

from app.main import app
import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_create_and_get_task():
    # создаём новую задачу
    response = client.post("/tasks", json={"title": "unit test", "description": "check crud"})
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "unit test"
    task_id = data["id"]

    # проверяем, что GET возвращает эту задачу
    response = client.get("/tasks")
    assert response.status_code == 200
    tasks = response.json()
    assert any(t["id"] == task_id for t in tasks)

def test_update_and_delete_task():
    # создаём задачу для обновления
    response = client.post("/tasks", json={"title": "to update"})
    task_id = response.json()["id"]

    # обновляем её
    response = client.put(f"/tasks/{task_id}", json={"title": "updated title", "status": "done"})
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "updated title"
    assert data["status"] == "done"

    # удаляем задачу
    response = client.delete(f"/tasks/{task_id}")
    assert response.status_code == 200
    assert response.json()["detail"] == "Task deleted"
