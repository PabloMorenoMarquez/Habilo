import { test, expect, type Page } from "@playwright/test"

// El panel del profesor no debe salirse de la pantalla en el móvil. API simulada.

const USUARIO = {
  id: "22222222-2222-2222-2222-222222222222",
  email: "profe@example.com",
  nombre: "Profe Prueba",
  foto_url: null,
  telefono: null,
  telefono_verificado: null,
  ciudad: "Talavera de la Reina",
  fecha_registro: "2026-11-21T15:05:57Z",
  es_admin: false,
}

const PERFIL = {
  id: "33333333-3333-3333-3333-333333333333",
  usuario_id: USUARIO.id,
  descripcion: "Clases de Primaria y ESO",
  experiencia_años: 3,
  radio_km_disponible: 10,
  valoracion_media: "0",
  num_valoraciones: 0,
  verificado: false,
  fecha_creacion: "2026-11-21T15:05:57Z",
  horario: null,
  destacado_hasta: null,
  url_documento: null,
  motivo_rechazo: null,
  codigo_referido: "ABCD1234",
  codigo_resenas: "abcd1234",
  ciudad: "Talavera de la Reina",
  zona: null,
  materias: ["Matemáticas"],
  niveles: ["ESO"],
  perfil_publico: true,
  consentimiento_marketing: false,
}

const CATEGORIA = { id: "44444444-4444-4444-4444-444444444444", nombre: "clases_particulares" }

const SERVICIO = {
  id: "55555555-5555-5555-5555-555555555555",
  proveedor_id: PERFIL.id,
  categoria_id: CATEGORIA.id,
  titulo: "Clases particulares de Bachillerato, programación y SMR en Talavera y online",
  descripcion: "Clases",
  precio: "10.00",
  tipo_precio: "hora",
  activo: true,
  fecha_creacion: "2026-11-21T15:05:57Z",
  imagen_url: null,
  online: true,
}

async function abrirPanel(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem("token", "jwt-de-prueba")
    localStorage.setItem("serviclick_role", "profesional")
    localStorage.setItem("onboarding_visto_v1_profesional", "1")
  })
  await page.route("http://localhost:8000/**", async (route) => {
    const { pathname } = new URL(route.request().url())
    const json = (body: unknown) =>
      route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(body) })
    if (pathname === "/usuarios/me") return json(USUARIO)
    if (pathname === "/proveedor/me") return json(PERFIL)
    if (pathname === "/proveedor/me/codigo-resenas") return json({ codigo: "abcd1234" })
    if (pathname === "/categorias/") return json([CATEGORIA])
    if (pathname.startsWith("/config")) return json({})
    if (pathname === "/servicio/mios") return json({ items: [SERVICIO], total: 1, limit: 20, offset: 0 })
    if (pathname === "/solicitudes/conversaciones") return json({ items: [], total: 0, limit: 50, offset: 0 })
    return json([])
  })
  await page.goto("/dashboard")
  await expect(page.getByText(SERVICIO.titulo)).toBeVisible()
  await page.getByRole("button", { name: "Solo esenciales" }).click()
}

for (const width of [320, 375, 1024, 1280]) {
  test(`el panel cabe en una pantalla de ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 812 })
    await abrirPanel(page)
    const sobresalen = await page.evaluate(() => {
      const ancho = document.documentElement.clientWidth
      const pagina = document.documentElement.scrollWidth
      const culpables = Array.from(document.querySelectorAll("main *"))
        .filter((e) => e.getBoundingClientRect().right > ancho + 0.5)
        .map((e) => `${e.tagName} «${(e.textContent ?? "").trim().slice(0, 40)}» ${Math.round(e.getBoundingClientRect().right)}`)
      return pagina > ancho ? [`página ${pagina} > ${ancho}`, ...culpables] : culpables
    })
    await page.screenshot({ path: test.info().outputPath(`panel-${width}.png`), fullPage: true })
    expect(sobresalen).toEqual([])

    // Dentro de su tarjeta, no solo dentro de la pantalla.
    const texto = page.getByText("Próximamente", { exact: true })
    const seSale = await texto.evaluate((e) => {
      const rango = document.createRange()
      rango.selectNodeContents(e)
      const tarjeta = e.parentElement!.parentElement!.getBoundingClientRect()
      return rango.getBoundingClientRect().right > tarjeta.right
    })
    expect(seSale).toBe(false)

    // El precio del anuncio no se mete debajo de «Pausar».
    const precio = (await page.getByText("10.00€/hora").boundingBox())!
    const pausar = (await page.getByRole("button", { name: "Pausar" }).boundingBox())!
    const separados = precio.x + precio.width <= pausar.x || precio.y + precio.height <= pausar.y
    expect(separados).toBe(true)
  })
}
