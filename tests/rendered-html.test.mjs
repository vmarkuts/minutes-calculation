import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const projectRoot = new URL("../", import.meta.url);

async function renderRoot() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("redirects the app root to the calculator", async () => {
  const response = await renderRoot();
  assert.ok(response.status >= 300 && response.status < 400);
  assert.match(
    response.headers.get("location") ?? "",
    /\/call-credit-calculator\.html$/,
  );
});

test("publishes the simple calculator with its security boundary", async () => {
  const html = await readFile(
    new URL("public/call-credit-calculator.html", projectRoot),
    "utf8",
  );

  assert.match(html, /Content-Security-Policy/);
  assert.match(html, /<iframe sandbox="allow-scripts"/);
  assert.match(html, /Children on the call/);
  assert.match(html, /Parents on the call/);
  assert.match(html, /id=&quot;lcsc-children&quot; type=&quot;range&quot;/);
  assert.match(html, /id=&quot;lcsc-parents&quot; type=&quot;range&quot;/);
  assert.match(html, /id=&quot;lcsc-duration&quot; type=&quot;range&quot;/);
  assert.doesNotMatch(html, /Call phases/);
  assert.doesNotMatch(html, /Children charged/);
});

test("keeps the GitHub Pages entry point in sync", async () => {
  const [indexHtml, calculatorHtml] = await Promise.all([
    readFile(new URL("index.html", projectRoot), "utf8"),
    readFile(new URL("public/call-credit-calculator.html", projectRoot), "utf8"),
  ]);

  assert.equal(indexHtml, calculatorHtml);
});
