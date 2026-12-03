import { createServer } from "node:http";
import { readFileSync, readdirSync } from "node:fs";
import { once } from "node:events";
import { expect, test } from "@playwright/test";

test("production assets and workflow state work under a repository subpath", async ({ page }) => {
  const files = new Map([["/BoFA/", { body: readFileSync("dist/index.html"), type: "text/html" }]]);
  for (const name of readdirSync("dist/assets")) {
    files.set(`/BoFA/assets/${name}`, { body: readFileSync(`dist/assets/${name}`), type: name.endsWith(".css") ? "text/css" : "text/javascript" });
  }
  const server = createServer((req, res) => {
    const file = files.get(req.url ?? "");
    if (!file) { res.writeHead(404); res.end("Not found"); return; }
    res.writeHead(200, { "Content-Type": file.type });
    res.end(file.body);
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("Expected an ephemeral TCP port.");
  const responses: { url: string; status: number }[] = [];
  page.on("response", (response) => responses.push({ url: response.url(), status: response.status() }));
  try {
    await page.goto(`http://127.0.0.1:${address.port}/BoFA/`);
    await expect(page).toHaveTitle("Bank of America Demo");
    await expect(page.getByRole("tab", { name: /Release evidence/ })).toHaveAttribute("aria-selected", "true");
    await page.getByRole("tab", { name: /Close variance/ }).click();
    for (let i = 0; i < 3; i++) await page.getByRole("button", { name: "Next step", exact: true }).click();
    await expect(page.locator(".reconciliation dd")).toHaveText(["$120,000", "$110,000", "$80,000", "$30,000", "$10,000"]);
    expect(responses.some((r) => r.url.endsWith(".css"))).toBe(true);
    expect(responses.some((r) => r.url.endsWith(".js"))).toBe(true);
    expect(responses.every((r) => r.status === 200 && new URL(r.url).pathname.startsWith("/BoFA/"))).toBe(true);
    expect(await page.locator(".demo-frame").evaluate((element) => getComputedStyle(element).display)).toBe("grid");
  } finally {
    await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
});
