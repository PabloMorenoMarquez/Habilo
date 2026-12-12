import html
from uuid import UUID
from fastapi import HTTPException
from repositories.mensaje_repository import MensajeRepository
from repositories.solicitud_repository import SolicitudRepository
from repositories.servicio_repository import ServicioRepository
from services.notificacion_push_service import NotificacionPushService
from services.notificacion_email_service import NotificacionEmailService
from config import Config
from utils.paginacion import paginar
import logging

logger = logging.getLogger(__name__)

MINUTOS_ENTRE_CORREOS = 15
class MensajeService:
    def __init__(self):
        self.mensaje_repository = MensajeRepository()
        self.solicitud_repository = SolicitudRepository()
        self.servicio_repository = ServicioRepository()
        self.notificacion_push_service = NotificacionPushService()
        self.notificacion_email_service = NotificacionEmailService()

    def _verificar_acceso(self, solicitud_id:UUID, usuario_id:UUID):
        solicitud = self.solicitud_repository.get_by_id(solicitud_id)
        if not solicitud:
            raise HTTPException(status_code=404, detail="Solicitud no encontrada")
        if str(solicitud.cliente_id) == str(usuario_id):
            return solicitud
        servicio = self.servicio_repository.get_by_id(solicitud.servicio_id)
        if servicio:
            from repositories.proveedor_repository import ProveedorRepository
            repo = ProveedorRepository()
            perfil = repo.get_by_usuario_id(usuario_id)
            if perfil and str(servicio.proveedor_id) == str(perfil.id):
                return solicitud
        raise HTTPException(status_code=403, detail="Sin acceso a esta conversación")

    def enviar(self, solicitud_id:UUID, remitente_id:UUID, contenido:str):
        solicitud = self._verificar_acceso(solicitud_id, remitente_id)

        # Averiguar quién es la otra persona de esta conversación
        servicio = self.servicio_repository.get_by_id(solicitud.servicio_id)
        from repositories.proveedor_repository import ProveedorRepository
        perfil_proveedor = ProveedorRepository().get_by_id(servicio.proveedor_id)

        if str(remitente_id) == str(solicitud.cliente_id):
            otro_usuario_id = perfil_proveedor.usuario_id
        else:
            otro_usuario_id = solicitud.cliente_id

        from repositories.bloqueo_repository import BloqueoRepository
        if BloqueoRepository().existe_bloqueo_entre(remitente_id, otro_usuario_id):
            raise HTTPException(status_code=403, detail="No puedes enviar mensajes en esta conversación")

        if solicitud.estado not in ("negociando", "pendiente", "aceptada"):
            raise HTTPException(status_code=400, detail="No puedes hablar con una solicitud cancelada, rechazada o bloqueada")

        # Antes de guardar: después, este mismo mensaje contaría como aviso.
        avisar_por_email = not self._ya_avisado(solicitud_id, remitente_id)

        mensaje = self.mensaje_repository.crear(solicitud_id, remitente_id, contenido)
        
        self.solicitud_repository.actualizar_ultima_actividad(solicitud_id)
        
        try:
            self.notificacion_push_service.enviar(
                usuario_id=otro_usuario_id,
                titulo="Nuevo mensaje",
                cuerpo=contenido[:80],
                url=f"/chats?solicitud={solicitud_id}"
            )
        except Exception as e:
            logger.error(f"Fallo enviando push a {otro_usuario_id}: {e}", exc_info=True)
        
        if avisar_por_email:
            self.notificacion_email_service.enviar(
                usuario_id=otro_usuario_id,
                asunto="Nuevo mensaje en Habilo",
                cuerpo_html=f"""
                    <p>Tienes un nuevo mensaje en Habilo:</p>
                    <p><em>{html.escape(contenido[:200])}</em></p>
                    <p><a href="{Config.FRONTEND_URL}/chats?solicitud={solicitud_id}">Ver conversación</a></p>
                """,
            )

        return mensaje

    def _ya_avisado(self, solicitud_id: UUID, remitente_id: UUID) -> bool:
        """True si el otro ya tiene un mensaje reciente sin leer: ya recibió el correo."""
        try:
            return self.mensaje_repository.hay_aviso_reciente(
                solicitud_id, remitente_id, MINUTOS_ENTRE_CORREOS)
        except Exception:
            # Ante la duda, mejor un correo de más que un mensaje sin aviso.
            logger.warning("No se pudo mirar el último aviso de la solicitud %s", solicitud_id, exc_info=True)
            return False

    def historial(self, solicitud_id:UUID, usuario_id:UUID, limit: int = 20, offset: int = 0):
        self._verificar_acceso(solicitud_id, usuario_id)
        mensajes = self.mensaje_repository.listar_por_solicitud(solicitud_id, limit=limit, offset=offset)
        mensajes, has_more = paginar(mensajes, limit)
        return mensajes, has_more
    
    def verificar_acceso(self, solicitud_id: UUID, usuario_id: UUID):
        return self._verificar_acceso(solicitud_id, usuario_id)
    
    def marcar_leidos(self, solicitud_id: UUID, usuario_id: UUID):
        solicitud = self._verificar_acceso(solicitud_id, usuario_id)
        self.mensaje_repository.marcar_leidos(solicitud_id, usuario_id)

        quien = "cliente" if str(solicitud.cliente_id) == str(usuario_id) else "proveedor"
        self.solicitud_repository.marcar_visto(solicitud_id, quien)
