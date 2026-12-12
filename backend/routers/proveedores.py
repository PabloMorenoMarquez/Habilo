from fastapi import APIRouter, HTTPException, Depends, Request
from uuid import UUID
from utils.auth_middleware import get_current_user
from schemas.proveedor_schema import CrearPerfilProveedor, ConfirmarDocumento, PerfilProveedorOut, ActualizarPerfilProveedor, PerfilProveedorPublicoOut, ResenaPublicaOut
from services.proveedor_service import ProveedorService
from utils.storage import generar_signed_upload_url
from config import Config
from utils.rate_limiter import limiter

router = APIRouter(prefix="/proveedor", tags=["proveedor"])


@router.post("/", response_model=PerfilProveedorOut)
@limiter.limit("10/minute")
async def crear_proveedor(request: Request, perfil: CrearPerfilProveedor, current_user=Depends(get_current_user)):
    user_id = current_user["user_id"]
    service = ProveedorService()
    resultado = service.create_or_update(
        usuario_id=user_id,
        descripcion=perfil.descripcion,
        radio_km_disponible=perfil.radio_km_disponible,
        experiencia_años=perfil.experiencia_años,
        codigo_referido=perfil.codigo_referido,
        ciudad=perfil.ciudad,
        zona=perfil.zona,
        materias=perfil.materias,
        niveles=perfil.niveles,
        perfil_publico=perfil.perfil_publico,
        consentimiento_marketing=perfil.consentimiento_marketing,
    )
    return resultado

@router.patch("/", response_model=PerfilProveedorOut)
@limiter.limit("20/minute")
async def actualizar_perfil(request: Request, datos: ActualizarPerfilProveedor, current_user=Depends(get_current_user)):
    usuario_id = current_user["user_id"]
    service = ProveedorService()
    perfil = service.obtener_por_usuario(usuario_id)
    if not perfil:
        raise HTTPException(status_code=404, detail="No tienes perfil de proveedor")
    return service.actualizar_perfil(perfil.id, **datos.model_dump(exclude_unset=True))


@router.get("/sitemap")
async def listar_perfiles_para_sitemap():
    return ProveedorService().listar_para_sitemap()


@router.get("/me", response_model=PerfilProveedorOut)
async def obtener_mi_perfil_proveedor(current_user=Depends(get_current_user)):
    user_id = current_user["user_id"]
    service = ProveedorService()
    perfil = service.obtener_por_usuario(user_id)
    if not perfil:
        raise HTTPException(status_code=404, detail="No tienes perfil de proveedor activo")
    return perfil


@router.get("/me/codigo-resenas")
async def obtener_mi_codigo_resenas(current_user=Depends(get_current_user)):
    # Declarada antes de /{perfil_id}: "me" no es un UUID.
    codigo = ProveedorService().obtener_codigo_resenas(current_user["user_id"])
    if not codigo:
        raise HTTPException(status_code=404, detail="No tienes perfil de proveedor")
    return {"codigo": codigo}


@router.get("/me/resenas", response_model=list[ResenaPublicaOut])
async def obtener_mis_resenas(current_user=Depends(get_current_user)):
    resenas = ProveedorService().listar_mis_resenas(current_user["user_id"])
    if resenas is None:
        raise HTTPException(status_code=404, detail="No tienes perfil de proveedor")
    return resenas


@router.get("/documento")
async def ver_mi_documento(current_user=Depends(get_current_user)):
    usuario_id = current_user["user_id"]
    service = ProveedorService()
    url = await service.obtener_url_documento_por_usuario(usuario_id)
    return {
        "url": url
    }

@router.get("/{perfil_id}", response_model=PerfilProveedorPublicoOut)
async def obtener_perfil_proveedor(perfil_id: UUID):
    service = ProveedorService()
    perfil = service.obtener_perfil_publico(perfil_id)
    if not perfil:
        raise HTTPException(status_code=404, detail="Perfil de proveedor no encontrado")
    return perfil


@router.post("/documento/signed-url")
@limiter.limit("5/minute")
async def signed_url_documento(request: Request, current_user=Depends(get_current_user)):
    if not Config.VERIFICACION_IDENTIDAD_HABILITADA:
        raise HTTPException(status_code=403, detail="La verificación de identidad no está disponible en esta fase")
    usuario_id = current_user["user_id"]
    service = ProveedorService()
    perfil = service.obtener_por_usuario(usuario_id)
    if not perfil:
        raise HTTPException(status_code=404, detail="No tienes perfil de proveedor")
    path = f"{usuario_id}/documento"
    return await generar_signed_upload_url(Config.STORAGE_BUCKET_DOCUMENTOS, path)


@router.patch("/documento/confirmar")
@limiter.limit("10/minute")
async def confirmar_documento(request: Request, datos: ConfirmarDocumento, current_user=Depends(get_current_user)):
    if not Config.VERIFICACION_IDENTIDAD_HABILITADA:
        raise HTTPException(status_code=403, detail="La verificación de identidad no está disponible en esta fase")
    usuario_id = current_user["user_id"]

    path_esperado = f"{usuario_id}/documento"
    if datos.path != path_esperado:
        raise HTTPException(status_code=400, detail="Path de documento no válido")

    service = ProveedorService()
    perfil = service.obtener_por_usuario(usuario_id)
    if not perfil:
        raise HTTPException(status_code=404, detail="No tienes perfil de proveedor")
    actualizado = service.actualizar_documento(perfil.id, datos.path)
    return {"path": actualizado.url_documento}

@router.post("/stripe/onboarding-link")
@limiter.limit("10/minute")
async def crear_link_onboarding(request: Request, current_user=Depends(get_current_user)):
    from repositories.user_repository import UserRepository

    usuario_id = current_user["user_id"]
    usuario = UserRepository().get_by_id(usuario_id)

    service = ProveedorService()
    url = await service.iniciar_onboarding_stripe(
        usuario_id,
        usuario.email,
        frontend_return_url=f"{Config.FRONTEND_URL}/dashboard?onboarding=completado",
        frontend_refresh_url=f"{Config.FRONTEND_URL}/dashboard?onboarding=refrescar",
    )
    return {"url": url}

@router.post("/verificacion-identidad")
@limiter.limit("5/minute")
async def iniciar_verificacion_identidad(request: Request, current_user=Depends(get_current_user)):
    if not Config.VERIFICACION_IDENTIDAD_HABILITADA:
        raise HTTPException(status_code=403, detail="La verificación de identidad no está disponible en esta fase")
    service = ProveedorService()
    client_secret = await service.iniciar_verificacion_identidad(current_user["user_id"])
    return {"client_secret": client_secret}

