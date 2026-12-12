from unittest.mock import MagicMock, patch
from uuid import uuid4

import pytest


@pytest.fixture
def escenario():
    """Cliente que escribe a un profesor. Devuelve (servicio, solicitud, cliente_id, profesor_id)."""
    from services.mensaje_service import MensajeService

    svc = MensajeService.__new__(MensajeService)
    svc.mensaje_repository = MagicMock()
    svc.solicitud_repository = MagicMock()
    svc.servicio_repository = MagicMock()
    svc.notificacion_push_service = MagicMock()
    svc.notificacion_email_service = MagicMock()

    cliente_id, profesor_id = uuid4(), uuid4()
    solicitud = MagicMock(id=uuid4(), cliente_id=cliente_id, estado="negociando")
    svc.solicitud_repository.get_by_id.return_value = solicitud
    svc.mensaje_repository.hay_aviso_reciente.return_value = False

    with patch("repositories.proveedor_repository.ProveedorRepository") as proveedores, \
         patch("repositories.bloqueo_repository.BloqueoRepository") as bloqueos:
        proveedores.return_value.get_by_id.return_value = MagicMock(usuario_id=profesor_id)
        bloqueos.return_value.existe_bloqueo_entre.return_value = False
        yield svc, solicitud, cliente_id, profesor_id


def test_avisa_por_correo_al_otro(escenario):
    svc, solicitud, cliente_id, profesor_id = escenario

    svc.enviar(solicitud.id, cliente_id, "Hola")

    aviso = svc.notificacion_email_service.enviar.call_args.kwargs
    assert aviso["usuario_id"] == profesor_id
    assert "Hola" in aviso["cuerpo_html"]


def test_el_texto_del_mensaje_se_escapa_en_el_correo(escenario):
    svc, solicitud, cliente_id, _ = escenario

    svc.enviar(solicitud.id, cliente_id, '<a href="https://malo.example">Pulsa</a>')

    cuerpo = svc.notificacion_email_service.enviar.call_args.kwargs["cuerpo_html"]
    assert "<a href=\"https://malo.example\"" not in cuerpo
    assert "&lt;a href=" in cuerpo


def test_no_repite_el_correo_si_ya_se_aviso_hace_poco(escenario):
    svc, solicitud, cliente_id, _ = escenario
    svc.mensaje_repository.hay_aviso_reciente.return_value = True

    svc.enviar(solicitud.id, cliente_id, "Otro mensaje")

    svc.notificacion_email_service.enviar.assert_not_called()
    # El push no se limita: solo el correo.
    svc.notificacion_push_service.enviar.assert_called_once()


def test_el_aviso_reciente_se_mira_antes_de_guardar(escenario):
    """Si se mirara después, el propio mensaje contaría como aviso y nunca saldría el correo."""
    svc, solicitud, cliente_id, _ = escenario

    svc.enviar(solicitud.id, cliente_id, "Hola")

    orden = [c[0] for c in svc.mensaje_repository.method_calls]
    assert orden.index("hay_aviso_reciente") < orden.index("crear")


def test_si_falla_la_consulta_se_envia_el_correo(escenario):
    svc, solicitud, cliente_id, _ = escenario
    svc.mensaje_repository.hay_aviso_reciente.side_effect = RuntimeError("bd")

    svc.enviar(solicitud.id, cliente_id, "Hola")

    svc.mensaje_repository.crear.assert_called_once()
    svc.notificacion_email_service.enviar.assert_called_once()
