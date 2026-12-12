"""Las opiniones que el profesor ve en su panel."""
from datetime import datetime, timezone
from unittest.mock import MagicMock
from uuid import uuid4


def _service(perfil):
    from services.proveedor_service import ProveedorService
    svc = ProveedorService.__new__(ProveedorService)
    svc.proveedor_repository = MagicMock()
    svc.proveedor_repository.get_by_usuario_id.return_value = perfil
    svc.valoracion_repository = MagicMock()
    svc.valoracion_repository.listar_publicas_por_destinatario.return_value = []
    svc.resena_alumno_repository = MagicMock()
    svc.resena_alumno_repository.listar_aprobadas.return_value = [{
        "puntuacion": 5, "comentario": "Muy buena", "fecha": datetime(2026, 12, 1, tzinfo=timezone.utc),
        "autor_nombre": "Marta G.", "relacion": "alumno", "antiguedad": "3_12_meses",
        "contacto": "privado@example.com",
    }]
    return svc


def test_un_perfil_privado_tambien_ve_sus_opiniones():
    perfil = MagicMock(id=uuid4(), usuario_id=uuid4(), perfil_publico=False)
    resenas = _service(perfil).listar_mis_resenas(perfil.usuario_id)
    assert [r["comentario"] for r in resenas] == ["Muy buena"]


def test_el_contacto_de_quien_opina_no_sale():
    perfil = MagicMock(id=uuid4(), usuario_id=uuid4())
    assert "contacto" not in _service(perfil).listar_mis_resenas(perfil.usuario_id)[0]


def test_sin_perfil_de_profesor_devuelve_none():
    assert _service(None).listar_mis_resenas(uuid4()) is None


def _cliente(monkeypatch, resultado):
    from fastapi import FastAPI
    from fastapi.testclient import TestClient
    from routers import proveedores
    servicio = MagicMock()
    servicio.return_value.listar_mis_resenas.return_value = resultado
    monkeypatch.setattr(proveedores, "ProveedorService", servicio)
    app = FastAPI()
    app.include_router(proveedores.router)
    return app, TestClient(app), servicio


def test_ruta_usa_el_usuario_de_la_sesion(monkeypatch):
    from utils.auth_middleware import get_current_user
    app, cliente, servicio = _cliente(monkeypatch, [{
        "puntuacion": 4, "comentario": "Bien", "fecha": None, "autor_nombre": "Ana", "origen": "alumno",
        "relacion": None, "antiguedad": None, "contacto": "privado@example.com"}])
    usuario = uuid4()
    app.dependency_overrides[get_current_user] = lambda: {"user_id": usuario}

    respuesta = cliente.get("/proveedor/me/resenas")

    assert respuesta.status_code == 200
    assert respuesta.json()[0]["comentario"] == "Bien"
    assert "contacto" not in respuesta.json()[0]
    servicio.return_value.listar_mis_resenas.assert_called_once_with(usuario)


def test_ruta_404_sin_perfil(monkeypatch):
    from utils.auth_middleware import get_current_user
    app, cliente, _ = _cliente(monkeypatch, None)
    app.dependency_overrides[get_current_user] = lambda: {"user_id": uuid4()}
    assert cliente.get("/proveedor/me/resenas").status_code == 404


def test_ruta_exige_sesion(monkeypatch):
    _, cliente, _ = _cliente(monkeypatch, [])
    assert cliente.get("/proveedor/me/resenas").status_code in (401, 403)
