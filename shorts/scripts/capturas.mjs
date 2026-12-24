// Capturas de habilo.es para los shorts. Ejecutar desde shorts/: node scripts/capturas.mjs
// Usa el Playwright instalado en ../frontend.
// Los nombres y las fotos de los profesores se difuminan: tienen perfil público,
// pero no han dado consentimiento para aparecer en redes (consentimiento_marketing).
import { createRequire } from "node:module"
import { fileURLToPath } from "node:url"
import path from "node:path"

const aqui = path.dirname(fileURLToPath(import.meta.url))
const require = createRequire(path.join(aqui, "../../frontend/package.json"))
const { chromium } = require("@playwright/test")

const OUT = path.join(aqui, "../public/")
// Servicio de un perfil privado: aparece como "Profesional de Habilo".
const SERVICIO = "https://habilo.es/home/service/bfdbf812-7977-4923-8892-dd974b5bae5f"

const CSS = `
  main img { filter: blur(22px) !important; }
  main a[href*="/home/service/"] span.text-sm.text-muted-foreground { filter: blur(7px) !important; }
  button.fixed.bottom-5 { display: none !important; }
`

const browser = await chromium.launch()
const ctx = await browser.newContext({
  viewport: { width: 390, height: 780 },
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
  locale: "es-ES",
})
const page = await ctx.newPage()

async function preparar() {
  for (let i = 0; i < 2; i++) {
    for (const nombre of ["Solo esenciales", "Saltar"]) {
      const b = page.getByRole("button", { name: nombre })
      if (await b.count()) await b.first().click().catch(() => {})
      await page.waitForTimeout(400)
    }
  }
  await page.addStyleTag({ content: CSS })
  // Recorre la página para que carguen las imágenes diferidas.
  const alto = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < alto; y += 600) {
    await page.evaluate((v) => window.scrollTo(0, v), y)
    await page.waitForTimeout(250)
  }
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForLoadState("networkidle")
  await page.waitForTimeout(500)
}

await page.goto("https://habilo.es/", { waitUntil: "networkidle" })
await preparar()
await page.screenshot({ path: OUT + "portada.png" })

await page.goto("https://habilo.es/home?q=clases%20particulares", { waitUntil: "networkidle" })
await preparar()
await page.screenshot({ path: OUT + "busqueda-larga.png", fullPage: true })

await page.goto(SERVICIO, { waitUntil: "networkidle" })
await preparar()
await page.screenshot({ path: OUT + "servicio-largo.png", fullPage: true })

await browser.close()
console.log("capturas listas en", OUT)
