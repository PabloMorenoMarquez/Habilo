// Capturas de habilo.es para los shorts 04-06. Ejecutar desde shorts/: node scripts/capturas-04-06.mjs
// Usa el Playwright instalado en ../frontend.
// Ningún profesor ha dado consentimiento para aparecer en redes (consentimiento_marketing = false):
// se difuminan sus fotos y cualquier elemento cuyo texto contenga su nombre.
import { createRequire } from "node:module"
import { fileURLToPath } from "node:url"
import path from "node:path"

const aqui = path.dirname(fileURLToPath(import.meta.url))
const require = createRequire(path.join(aqui, "../../frontend/package.json"))
const { chromium } = require("@playwright/test")

const OUT = path.join(aqui, "../public/")
const SERVICIO = "https://habilo.es/home/service/bfdbf812-7977-4923-8892-dd974b5bae5f"
const OPINA = "https://habilo.es/opina/VEc5csWSQo"
const NOMBRES = ["Julia", "Daniela", "Diego", "Estefan", "Brisa", "Jorge", "Sánchez", "Kaulitz", "Carrasco", "Echeverr", "Montalb"]

const CSS = `
  main img { filter: blur(22px) !important; }
  button.fixed.bottom-5 { display: none !important; }
`

const browser = await chromium.launch()
const ctx = await browser.newContext({
  viewport: { width: 390, height: 780 },
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
  locale: "es-ES",
  serviceWorkers: "block",
})
const page = await ctx.newPage()

async function difuminarNombres() {
  return page.evaluate((nombres) => {
    let n = 0
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    const nodos = []
    while (walker.nextNode()) nodos.push(walker.currentNode)
    for (const t of nodos) {
      if (!nombres.some((x) => t.textContent.includes(x))) continue
      const el = t.parentElement
      if (!el) continue
      const span = document.createElement("span")
      span.textContent = t.textContent
      span.style.filter = "blur(9px)"
      span.dataset.difuminado = "1"
      t.replaceWith(span)
      n++
    }
    return n
  }, NOMBRES)
}

async function preparar() {
  for (let i = 0; i < 2; i++) {
    for (const nombre of ["Solo esenciales", "Saltar"]) {
      const b = page.getByRole("button", { name: nombre })
      if (await b.count()) await b.first().click().catch(() => {})
      await page.waitForTimeout(400)
    }
  }
  await page.addStyleTag({ content: CSS })
  const alto = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < alto; y += 600) {
    await page.evaluate((v) => window.scrollTo(0, v), y)
    await page.waitForTimeout(250)
  }
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForLoadState("networkidle")
  await page.waitForTimeout(500)
  const n = await difuminarNombres()
  console.log(page.url(), "nombres difuminados:", n)
}

await page.goto("https://habilo.es/da-clases", { waitUntil: "networkidle" })
await preparar()
await page.screenshot({ path: OUT + "da-clases-larga.png", fullPage: true })

await page.goto("https://habilo.es/home?q=clases%20particulares", { waitUntil: "networkidle" })
await preparar()
await page.screenshot({ path: OUT + "busqueda-2.png", fullPage: true })

await page.goto(SERVICIO, { waitUntil: "networkidle" })
await preparar()
await page.screenshot({ path: OUT + "servicio-2.png", fullPage: true })
// Formulario de contacto abierto (no se envía nada).
const contactar = page.getByRole("button", { name: /Contactar/ }).first()
if (await contactar.count()) {
  await contactar.click()
  await page.waitForTimeout(1200)
  await difuminarNombres()
  await page.screenshot({ path: OUT + "contacto.png" })
}

await page.goto(OPINA, { waitUntil: "networkidle" })
await preparar()
await page.screenshot({ path: OUT + "opina.png", fullPage: true })

await browser.close()
console.log("capturas listas en", OUT)
