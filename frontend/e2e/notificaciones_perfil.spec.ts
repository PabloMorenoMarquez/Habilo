import { test, expect, type Page } from "@playwright/test"

// «Notificaciones push» en Mi perfil. En iPhone sin Habilo instalada no existen Notification
// ni PushManager: pulsar «Activar» lanzaba un error y el botón se quedaba en «Activando...».

const IPHONE =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1"

const USUARIO = {
  id: "11111111-1111-1111-1111-111111111111",
  email: "familia@example.com",
  nombre: "Familia Prueba",
  foto_url: null,
  telefono: null,
  telefono_verificado: null,
  ciudad: null,
  fecha_registro: "2026-11-21T15:05:57Z",
  es_admin: false,
}

async function abrirPerfil(page: Page, { conPush }: { conPush: boolean }) {
  const errores: string[] = []
  page.on("pageerror", (e) => errores.push(e.message))
  await page.addInitScript((push) => {
    localStorage.setItem("token", "jwt-de-prueba")
    localStorage.setItem("serviclick_role", "cliente")
    if (!push) {
      delete (window as any).Notification
      delete (window as any).PushManager
    }
  }, conPush)
  await page.route("**/usuarios/me", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(USUARIO) }),
  )
  await page.route("**/usuarios/bloqueados", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: "[]" }),
  )
  await page.goto("/profile")
  await expect(page.getByText("Notificaciones push")).toBeVisible()
  return errores
}

const botonActivar = (page: Page) => page.getByRole("button", { name: "Activar", exact: true })

test.describe("iPhone sin la app instalada", () => {
  test.use({ userAgent: IPHONE, viewport: { width: 375, height: 812 } })

  test("explica cómo instalar Habilo en vez de ofrecer un botón que falla", async ({ page }) => {
    const errores = await abrirPerfil(page, { conPush: false })
    await expect(page.getByText("instala antes Habilo")).toBeVisible()
    await expect(botonActivar(page)).toHaveCount(0)
    expect(errores.filter((e) => e.includes("Notification"))).toEqual([])
  })
})

test("otro navegador sin notificaciones: lo avisa y no muestra el botón", async ({ page }) => {
  await abrirPerfil(page, { conPush: false })
  await expect(page.getByText("Este navegador no permite recibir avisos")).toBeVisible()
  await expect(botonActivar(page)).toHaveCount(0)
})

test("navegador con notificaciones: mantiene el botón «Activar»", async ({ page }) => {
  // Chromium headless da el permiso por denegado; aquí interesa el caso «sin preguntar».
  await page.addInitScript(() => {
    Object.defineProperty(Notification, "permission", { get: () => "default" })
  })
  await abrirPerfil(page, { conPush: true })
  await expect(botonActivar(page)).toBeVisible()
})
