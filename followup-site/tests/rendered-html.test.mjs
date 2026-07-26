import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("https://followup.example/", {
      headers: {
        accept: "text/html",
        "x-forwarded-host": "followup.example",
        "x-forwarded-proto": "https",
      },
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

test("フォローアップページに動画とGitHubリポジトリを掲載する", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /ご参加いただき/);
  assert.match(html, /H3EJzZGU7zg/);
  assert.match(
    html,
    /https:\/\/github\.com\/abel-works-lab\/20260725_Gaslab_webapp/,
  );
  assert.match(html, /https:\/\/followup\.example\/og\.png/);
  assert.doesNotMatch(html, /drive\.google\.com|fincs\.jp/i);
});

test("スターター用プレビューを残さない", async () => {
  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));

  const response = await render();
  const html = await response.text();
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/i);
});
