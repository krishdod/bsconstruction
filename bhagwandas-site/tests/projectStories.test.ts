import assert from "node:assert/strict";
import test from "node:test";
import { fallbackProjects } from "../src/lib/fallbackContent";
import { getProjectStory, getProjectStoryHref, projectStories } from "../src/lib/projectStories";

test("bundled project links resolve to a unique, statically generated concept story", () => {
  assert.equal(new Set(projectStories.map(({ slug }) => slug)).size, projectStories.length);
  for (const project of fallbackProjects) {
    const href = getProjectStoryHref(project);
    assert.ok(href);
    const slug = href.split("/")[2];
    assert.match(slug, /^[a-z]+(?:-[a-z]+)*$/);
    const story = getProjectStory(slug);
    assert.equal(story?.sourceTitle, project.title);
    assert.equal(story?.image, project.image);
  }
});

test("verified projects and unrelated CMS content cannot inherit illustrative narratives", () => {
  const project = fallbackProjects[0];
  assert.equal(getProjectStoryHref({ ...project, isConcept: false }), null);
  assert.equal(getProjectStoryHref({ ...project, title: "A real client project" }), null);
  assert.equal(getProjectStoryHref({ ...project, image: "/project-1.webp" }), null);
  assert.equal(getProjectStory("unknown-slug"), null);
});

test("every concept contains complete bilingual brief, drawing, stages and material decisions", () => {
  for (const story of projectStories) {
    for (const language of ["en", "hi"] as const) {
      const copy = story.copy[language];
      for (const value of [copy.title, copy.introduction, copy.brief, copy.drawing, copy.conclusion, story.imageAlt[language]]) {
        assert.ok(value.trim().length > 8, `${story.slug}/${language} contains an empty section`);
      }
      assert.equal(copy.priorities.length, 3);
      assert.equal(copy.stages.length, 3);
      assert.equal(copy.materials.length, 3);
      assert.ok(copy.stages.every(({ title, body, detail }) => title.length > 2 && body.length > 30 && detail.length > 20));
      assert.ok(copy.materials.every(({ name, reason }) => name.length > 2 && reason.length > 20));
      assert.match(copy.location, language === "en" ? /Sample/ : /नमूना/);
      assert.match(copy.scale, language === "en" ? /Sample/ : /नमूना/);
      assert.match(copy.conclusion, language === "en" ? /illustrative|sample/ : /उदाहरणात्मक|नमूना|संदर्भ/);
    }
  }
});
