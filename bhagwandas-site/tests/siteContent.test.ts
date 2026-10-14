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

test("project specifications are optional, bounded and preserve verified metadata", () => {
  const spec = { location: "Client-supplied location", scope: "Client-supplied scope", scale: "Client-supplied area", status: "Client-supplied status" };
  const parsed = parseSiteContent({ ...content, projects: [{ ...fallbackProjects[0], isConcept: false, spec }] }, "example", "production");
  assert.deepEqual(parsed?.projects[0].spec, spec);
  assert.equal(parsed?.projects[0].isConcept, false);
  assert.equal(parseSiteContent({ ...content, projects: [{ ...fallbackProjects[0], spec: { scale: "x".repeat(101) } }] }, "example", "production"), null);
  assert.equal(parseSiteContent({ ...content, projects: [{ ...fallbackProjects[0], spec: { status: "Completed\n2025" } }] }, "example", "production"), null);
  assert.equal(parseSiteContent({ ...content, projects: [{ ...fallbackProjects[0], isConcept: "false" }] }, "example", "production"), null);
});

test("legacy CMS documents and empty optional fields remain compatible and illustrative", () => {
  const { title, label, image, alt } = fallbackProjects[0];
  const legacyProject = { title, label, image, alt };
  const legacy = parseSiteContent({ ...content, projects: [legacyProject] }, "example", "production");
  assert.ok(legacy);
  assert.equal(legacy.projects[0].isConcept, true);
  assert.equal(legacy.projects[0].spec, undefined);
  const empty = parseSiteContent({ ...content, projects: [{ ...legacyProject, isConcept: null, position: null, spec: { location: null, scale: "  " } }] }, "example", "production");
  assert.ok(empty);
  assert.equal(empty.projects[0].spec?.location, undefined);
  assert.equal(empty.projects[0].spec?.scale, undefined);
  assert.equal(empty.projects[0].isConcept, true);
});

test("invalid CMS project specifications preserve the complete bundled collection", async () => {
  const result = await getSiteContent({ projectId: "example", fetcher: async () => Response.json({
    result: { ...content, projects: [{ ...fallbackProjects[0], spec: { location: { invalid: "object" } } }] },
  }) });
  assert.deepEqual(result, content);
  assert.equal(result.process.length, 3);
  assert.ok(result.projects.every((project) => project.isConcept && project.spec?.status === "Illustrative study"));
  assert.ok(result.projects.every((project) => project.spec?.location?.endsWith("(Sample)") && project.spec?.scale?.endsWith("(Sample)")));
});
