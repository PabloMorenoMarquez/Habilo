"""Cambiar la foto de perfil: la ruta es siempre la misma, así que hay que poder sobrescribir."""
from unittest.mock import MagicMock, patch

RESPUESTA = {"signed_url": "https://x/firma", "token": "t"}


def _cliente(bucket):
    client = MagicMock()
    client.storage.from_.return_value = bucket
    return client


def test_la_foto_de_perfil_se_puede_sobrescribir():
    from fastapi import FastAPI
    from fastapi.testclient import TestClient
    from routers import usuarios
    from utils.auth_middleware import get_current_user
    from utils.rate_limiter import limiter

    app = FastAPI()
    app.state.limiter = limiter
    app.include_router(usuarios.router)
    app.dependency_overrides[get_current_user] = lambda: {"user_id": "u1"}

    bucket = MagicMock()
    bucket.create_signed_upload_url.return_value = RESPUESTA
    with patch("utils.storage.get_supabase", return_value=_cliente(bucket)):
        respuesta = TestClient(app).post("/usuarios/me/foto/signed-url")

    assert respuesta.status_code == 200
    ruta, opciones = bucket.create_signed_upload_url.call_args.args
    assert ruta == "avatares/u1/foto"
    assert opciones.upsert == "true"


async def test_por_defecto_no_se_sobrescribe():
    from utils.storage import generar_signed_upload_url
    bucket = MagicMock()
    bucket.create_signed_upload_url.return_value = RESPUESTA
    with patch("utils.storage.get_supabase", return_value=_cliente(bucket)):
        await generar_signed_upload_url("servicios", "p/s/uuid")

    bucket.create_signed_upload_url.assert_called_once_with("p/s/uuid", None)
