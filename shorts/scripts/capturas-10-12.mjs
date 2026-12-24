// Capturas para los shorts 10-12. Ejecutar desde shorts/: node scripts/capturas-10-12.mjs [url_blog_local]
// Búsqueda: producción. Post de Navidad: producción si ya está publicado; si no, el servidor local (next dev).
// Usa el Playwright instalado en ../frontend. Solo lee páginas públicas (no envía nada).
// Ningún profesor ha dado consentimiento de marketing: se difuminan TODAS las imágenes de main,
// la fila de autor de cada tarjeta (avatar + nombre) y cualquier texto que contenga un nombre,
// tanto de la lista fija como de los nombres que se leen de las tarjetas en el momento.
import { createRequire } from "node:module"
import { fileURLToPath } from "node:url"
import path from "node:path"

const aqui = path.dirname(fileURLToPath(import.meta.url))
const require = createRequire(path.join(aqui, "../../frontend/package.json"))
const { chromium } = require("@playwright/test")

const OUT = path.join(aqui, "../public/")
const NOMBRES = ["Julia", "Daniela", "Diego", "Estefan", "Brisa", "Jorge", "Sánchez", "Kaulitz", "Carrasco", "Echeverr", "Montalb", "Diaz", "Díaz", "Navarro", "Angélica", "Angelica"]

const CSS = `
  main img { filter: blur(22px) !important; }
  [data-slot="avatar"] { filter: blur(14px) !important; }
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

async function difuminar() {
  return page.evaluate((fijos) => {
    // 1) Fila de autor de cada tarjeta: el contenedor del avatar entero (foto + nombre).
    const filas = new Set()
    for (const av of document.querySelectorAll('[data-slot="avatar"]')) {
      const fila = av.parentElement
      if (fila) filas.add(fila)
    }
    const leidos = []
    for (const fila of filas) {
      const texto = fila.innerText.split("·")[0].trim()
      for (const parte of texto.split(/\s+/)) if (parte.length >= 3) leidos.push(parte)
      fila.style.filter = "blur(10px)"
      fila.dataset.difuminado = "1"
    }
    // 2) Cualquier texto con un nombre (fijo o leído), esté donde esté.
    const nombres = [...new Set([...fijos, ...leidos])].filter((x) => !["Profesional", "Habilo"].includes(x))
    let n = 0
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    const nodos = []
    while (walker.nextNode()) nodos.push(walker.currentNode)
    for (const t of nodos) {
      if (!nombres.some((x) => t.textContent.includes(x))) continue
      const el = t.parentElement
      if (!el || el.closest("[data-difuminado]")) continue
      const span = document.createElement("span")
      span.textContent = t.textContent
      span.style.filter = "blur(9px)"
      span.dataset.difuminado = "1"
      t.replaceWith(span)
      n++
    }
    return { filas: filas.size, textos: n }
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
  console.log(page.url(), "difuminado:", JSON.stringify(await difuminar()))
}

await page.goto("https://habilo.es/home?q=clases%20particulares", { waitUntil: "networkidle" })
await preparar()
await page.screenshot({ path: OUT + "s11-busqueda.png", fullPage: true })

// Post de Navidad (short 10): tabla del plan día a día.
const PROD = "https://habilo.es/blog/plan-estudio-vacaciones-navidad"
const r = await page.request.get(PROD)
const BLOG = r.ok() ? PROD : (process.argv[2] || "http://localhost:3107/blog/plan-estudio-vacaciones-navidad")
await page.goto(BLOG, { waitUntil: "networkidle" })
await preparar()
const caja = await page.evaluate(() => {
  const t = document.querySelector("article table") || document.querySelector("table")
  const h = [...document.querySelectorAll("h2")].find((x) => x.textContent.includes("día a día"))
  const y = (el) => el.getBoundingClientRect().top + window.scrollY
  return { h2: h ? y(h) : null, tabla: y(t), fin: y(t) + t.getBoundingClientRect().height }
})
const k = 660 / 390 // px CSS -> px de la captura escalada en Phone (660 de ancho)
console.log(BLOG, "en px escalados:", JSON.stringify(Object.fromEntries(Object.entries(caja).map(([a, b]) => [a, b && Math.round(b * k)]))))
await page.screenshot({ path: OUT + "s10-blog-plan.png", fullPage: true })

await browser.close()
console.log("capturas listas en", OUT)
