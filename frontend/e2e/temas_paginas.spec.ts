import { test, expect } from "@playwright/test"
import { RUTA_TEMAS, TEMAS } from "../lib/temas"

// La portada y el sitemap deben llevar solo las páginas que se pueden indexar.

for (const tema of TEMAS) {
  test(`la página de ${tema.nombre} tiene título, encabezado y texto propios`, async ({
    request,
  }) => {
    const respuesta = await request.get(`${RUTA_TEMAS}/${tema.slug}`)
    const html = await respuesta.text()

    expect(respuesta.status()).toBe(200)
    expect(html).toMatch(/<title>Clases particulares de [^<]+ en Talavera \| Habilo<\/title>/)
    expect(html).toMatch(/<h1[^>]*>Clases particulares de [^<]+ en Talavera de la Reina<\/h1>/)
    expect(html).toContain(`<meta name="description" content="${tema.descripcion}"/>`)
    expect(html).toContain(tema.apartados[0].titulo)
    expect(html).toMatch(new RegExp(`rel="canonical" href="[^"]*${RUTA_TEMAS}/${tema.slug}"`))
  })
}

test("un tema que no existe da 404", async ({ request }) => {
  expect((await request.get(`${RUTA_TEMAS}/fontaneria`)).status()).toBe(404)
})

test("portada, /home y sitemap enlazan las páginas indexables y ninguna más", async ({
  request,
}) => {
  const [portada, home, sitemap] = await Promise.all(
    ["/", "/home", "/sitemap.xml"].map(async (ruta) => (await request.get(ruta)).text())
  )

  for (const tema of TEMAS) {
    const ruta = `${RUTA_TEMAS}/${tema.slug}`
    const html = await (await request.get(ruta)).text()
    const indexable = !/<meta name="robots" content="[^"]*noindex/.test(html)

    expect(portada.includes(`href="${ruta}"`), `portada ${tema.slug}`).toBe(indexable)
    expect(home.includes(`href="${ruta}"`), `home ${tema.slug}`).toBe(indexable)
    expect(sitemap.includes(`${ruta}</loc>`), `sitemap ${tema.slug}`).toBe(indexable)
  }
})

test("a 375 px la página no se desborda", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto(`${RUTA_TEMAS}/primaria-eso`)
  const sobra = await page
    .locator("main")
    .evaluate((main) => main.scrollWidth - document.documentElement.clientWidth)
  expect(sobra).toBeLessThanOrEqual(0)
})
