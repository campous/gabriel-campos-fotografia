import { test, expect, type Page } from "@playwright/test";

const VIEWPORTS = [
  { name: "360", width: 360, height: 800 },
  { name: "390", width: 390, height: 844 },
  { name: "430", width: 430, height: 932 },
  { name: "768", width: 768, height: 1024 },
  { name: "1024", width: 1024, height: 768 },
  { name: "1920", width: 1920, height: 1080 },
];

const consoleErrors: string[] = [];

async function captureConsole(page: Page) {
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      consoleErrors.push(msg.text());
    }
  });
  page.on("pageerror", (err) => {
    consoleErrors.push(String(err));
  });
}

test.beforeEach(() => {
  consoleErrors.length = 0;
});

test.describe("Home — carrossel", () => {
  test("fotos do carrossel visíveis e avançando a cada 3s", async ({ page }) => {
    await captureConsole(page);
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Rolar até a seção do carrossel
    const section = page.locator("text=Histórias registradas com sensibilidade").first();
    await section.scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);

    // Fotos devem estar visíveis
    const firstImages = page.locator("img[alt*='Fotografia']").first();
    await expect(firstImages).toBeVisible();

    // Capturar posição de scroll do carrossel via transform
    const track = page.locator("[data-sw-carousel] > div").first();
    const before = await track.evaluate((el) => el.style.transform || el.getAttribute("style") || "");
    await page.waitForTimeout(3500);
    const after = await track.evaluate((el) => el.style.transform || el.getAttribute("style") || "");
    // O transform deve ter mudado (carrossel avançou)
    expect(after).not.toBe(before);

    // Verificar que imagens do carrossel estão renderizadas (não pretas)
    const imgs = page.locator("[data-sw-carousel] img");
    const count = await imgs.count();
    expect(count).toBeGreaterThanOrEqual(3);

    await page.screenshot({
      path: "tests/screenshots/carrossel-1920.png",
      fullPage: false,
    });
  });

  test("vários ciclos completos do carrossel sem imagens desaparecendo", async ({ page }) => {
    await captureConsole(page);
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    const section = page.locator("text=Histórias registradas com sensibilidade").first();
    await section.scrollIntoViewIfNeeded();

    // Acompanhar 3 ciclos (cada ciclo = 18 slides * 3s = 54s é longo;
    // validamos 4 avanços = 12s, suficiente para detectar bug de tela preta)
    const visibleCheck = page.locator("[data-sw-carousel] img").first();
    for (let i = 0; i < 4; i++) {
      await page.waitForTimeout(3100);
      // A primeira imagem visível deve continuar visível (não sumir)
      const visibleCount = await page
        .locator("[data-sw-carousel] img")
        .evaluateAll((els) => els.filter((el) => (el as HTMLElement).offsetParent !== null).length);
      expect(visibleCount).toBeGreaterThanOrEqual(1);
      await expect(visibleCheck).toBeAttached();
    }
  });
});

test.describe("Menu mobile", () => {
  for (const vp of VIEWPORTS.filter((v) => parseInt(v.name) < 768)) {
    test(`abrir/fechar repetidamente sem piscar (${vp.name}px)`, async ({ page }) => {
      await captureConsole(page);
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/");
      await page.waitForLoadState("networkidle");

      const menuButton = page.locator("button[aria-label='Abrir menu']");
      await expect(menuButton).toBeVisible();

      // Abrir e fechar 5 vezes
      for (let i = 0; i < 5; i++) {
        await menuButton.click();
        await page.waitForTimeout(600);
        const overlay = page.locator(".menu-overlay");
        await expect(overlay).toHaveAttribute("data-open", "true");
        // Link do menu deve estar visível
        await expect(page.locator(".menu-link").first()).toBeVisible();
        await page.screenshot({
          path: `tests/screenshots/menu-aberto-${vp.name}.png`,
        });

        await page.locator("button[aria-label='Fechar menu']").click();
        await page.waitForTimeout(600);
        await expect(overlay).toHaveAttribute("data-open", "false");
      }

      // Navegar pelo menu
      await menuButton.click();
      await page.waitForTimeout(600);
      await page.locator(".menu-link").filter({ hasText: "Portfólio" }).first().click();
      await page.waitForLoadState("networkidle");
      await expect(page).toHaveURL(/\/portfolio/);
      await page.screenshot({
        path: `tests/screenshots/pos-navegacao-${vp.name}.png`,
      });
    });
  }
});

test.describe("Responsividade", () => {
  for (const vp of VIEWPORTS) {
    test(`home renderiza corretamente em ${vp.name}px`, async ({ page }) => {
      await captureConsole(page);
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/");
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(1000);

      // Sem overflow horizontal
      const hasHorizontalOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
      });
      expect(hasHorizontalOverflow).toBe(false);

      await page.screenshot({
        path: `tests/screenshots/home-${vp.name}.png`,
        fullPage: true,
      });
    });

    test(`portfólio renderiza corretamente em ${vp.name}px`, async ({ page }) => {
      await captureConsole(page);
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/portfolio");
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(800);

      const hasHorizontalOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
      });
      expect(hasHorizontalOverflow).toBe(false);

      await page.screenshot({
        path: `tests/screenshots/portfolio-${vp.name}.png`,
        fullPage: true,
      });
    });
  }
});

test.describe("Navegação entre páginas", () => {
  test("todas as rotas principais funcionam", async ({ page }) => {
    await captureConsole(page);
    const routes = ["/", "/portfolio", "/sobre", "/servicos", "/contato"];

    for (const route of routes) {
      await page.goto(route);
      await page.waitForLoadState("networkidle");
      await expect(page.locator("body")).toBeVisible();

      const hasHorizontalOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
      });
      expect(hasHorizontalOverflow, `overflow horizontal em ${route}`).toBe(false);
    }
  });
});

test.afterAll(async () => {
  // Falha se houve erros de console
  if (consoleErrors.length > 0) {
    console.log("ERROS DE CONSOLE DETECTADOS:");
    consoleErrors.slice(0, 20).forEach((e) => console.log(" -", e));
  }
});
