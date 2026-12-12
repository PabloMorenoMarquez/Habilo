"""Clases online: salen en cualquier búsqueda por zona, detrás de las cercanas."""
import secrets
import uuid

import pytest
from geoalchemy2.functions import ST_MakePoint, ST_SetSRID

pytestmark = pytest.mark.integration

VIGO = dict(lat=42.2406, lng=-8.7207)


@pytest.fixture(scope="module")
def online(Session):
    """Cerca (Vigo, presencial), lejos online (público y privado) y lejos presencial."""
    from models.perfil_proveedor import Perfil_Proveedor
    from models.servicio import Servicio
    from models.usuario import Usuario

    marca = secrets.token_hex(4)
    ids = {}
    with Session() as session:
        def crear(clave, publico, online, lat, lng, ciudad):
            u = Usuario(id=uuid.uuid4(), email=f"{clave}-{marca}@test.com", nombre=clave)
            session.add(u)
            session.flush()
            p = Perfil_Proveedor(id=uuid.uuid4(), usuario_id=u.id, radio_km_disponible=50, ciudad=ciudad,
                                 codigo_referido=secrets.token_hex(4).upper(),
                                 codigo_resenas=secrets.token_hex(4), perfil_publico=publico)
            session.add(p)
            session.flush()
            s = Servicio(id=uuid.uuid4(), proveedor_id=p.id, titulo=f"Clases {marca}", descripcion="x",
                         precio=10, tipo_precio="hora", online=online,
                         ubicacion=ST_SetSRID(ST_MakePoint(lng, lat), 4326))
            session.add(s)
            session.flush()
            ids[clave] = s.id

        crear("cerca", True, False, 42.2406, -8.7207, "Vigo")
        crear("online_publico", True, True, 39.96, -4.83, "Talavera de la Reina")
        crear("online_privado", False, True, 39.96, -4.83, "Talavera de la Reina")
        crear("lejos", True, False, 39.96, -4.83, "Talavera de la Reina")
        crear("privado_cerca", False, False, 42.2406, -8.7207, "Vigo")
        session.commit()
    return ids, f"Clases {marca}"


def _buscar(texto, **filtros):
    from repositories.servicio_repository import ServicioRepository
    base = dict(lat=None, lng=None, radio_km=50)
    return ServicioRepository().buscar_por_proximidad(**{**base, **filtros}, texto=texto)


def test_por_cercania_salen_los_online_detras_y_sin_distancia(online):
    ids, texto = online
    filas = _buscar(texto, **VIGO)
    assert filas[0]["id"] == ids["cerca"]
    assert {f["id"] for f in filas} == {ids["cerca"], ids["online_publico"], ids["online_privado"]}
    assert filas[0]["distancia_km"] is not None
    assert all(f["distancia_km"] is None for f in filas[1:])


def test_el_online_privado_no_revela_su_ciudad(online):
    ids, texto = online
    fila = next(f for f in _buscar(texto, **VIGO) if f["id"] == ids["online_privado"])
    assert fila["online"] is True
    assert fila["ciudad"] is None and fila["proveedor_ciudad"] is None


def test_filtro_online(online):
    ids, texto = online
    esperado = {ids["online_publico"], ids["online_privado"]}
    assert {f["id"] for f in _buscar(texto, online=True)} == esperado
    assert {f["id"] for f in _buscar(texto, online=True, **VIGO)} == esperado


def test_por_ciudad_tambien_salen_los_online(online):
    ids, texto = online
    filas = _buscar(texto, ciudad="Vigo")
    assert filas[0]["id"] == ids["cerca"]
    assert {f["id"] for f in filas} == {ids["cerca"], ids["online_publico"], ids["online_privado"]}


def test_un_privado_online_no_se_distingue_por_posicion(online):
    """Si un perfil privado online saliera entre los cercanos, se podría deducir dónde está."""
    ids, texto = online
    filas = _buscar(texto, lat=39.96, lng=-4.83)
    cercanos = [f["id"] for f in filas if f["distancia_km"] is not None]
    assert ids["online_privado"] not in cercanos
    assert ids["online_privado"] in [f["id"] for f in filas[len(cercanos):]]


def test_crear_y_editar_online(online, Session):
    from models.servicio import Servicio
    from repositories.servicio_repository import ServicioRepository
    ids, _ = online
    with Session() as session:
        proveedor_id = session.get(Servicio, ids["lejos"]).proveedor_id
    repo = ServicioRepository()
    nuevo = repo.crear(proveedor_id, None, "Aparte", "x", 10, "hora", online=True)
    assert nuevo.online is True
    assert repo.actualizar(nuevo.id, online=False).online is False
    assert repo.crear(proveedor_id, None, "Aparte", "x", 10, "hora").online is False
