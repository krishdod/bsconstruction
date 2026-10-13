import assert from "node:assert/strict";
import test from "node:test";
import { getSiteContent, parseSiteContent } from "../src/lib/siteContent";
import { fallbackProjects, fallbackProcess } from "../src/lib/fallbackContent";

const content = { projects: fallbackProjects, process: fallbackProcess };
test("unconfigured CMS uses complete bundled content without a request", async () => {
  const result = await getSiteContent({ projectId: "", fetcher: async () => { throw new Error("must not fetch"); } });
  assert.deepEqual(result, content);
});
test("published CMS content is fetched and validated at build time", async () => {
  const result = await getSiteContent({ projectId: "example", fetcher: async (input) => {
    const url = new URL(String(input));
    assert.equal(url.hostname, "example.apicdn.sanity.io");
    assert.equal(url.searchParams.get("perspective"), "published");
    return Response.json({ result: content });
  } });
  assert.deepEqual(result, content);
});
test("foreign image hosts, missing stages and oversized content are rejected", () => {
  assert.equal(parseSiteContent({ ...content, projects: [{ ...fallbackProjects[0], image: "https://evil.example/image.png" }] }, "example", "production"), null);
  assert.equal(parseSiteContent({ ...content, process: [] }, "example", "production"), null);
  assert.equal(parseSiteContent({ ...content, projects: [{ ...fallbackProjects[0], title: "x".repeat(1000) }] }, "example", "production"), null);
  assert.ok(parseSiteContent({ ...content, projects: [{ ...fallbackProjects[0], image: "https://cdn.sanity.io/images/example/production/asset.webp" }] }, "example", "production"));
});
test("bad CMS responses preserve the bundled site", async () => {
  for (const response of [Response.json({}, { status: 503 }), Response.json({ result: { projects: [] } })]) {
    assert.deepEqual(await getSiteContent({ projectId: "example", fetcher: async () => response }), content);
  }
});
