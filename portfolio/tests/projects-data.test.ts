// Data rules for the shared project list (Node's built-in test runner, no extra packages).
// Run: npm run test:data
import { test } from "node:test";
import assert from "node:assert/strict";
import { MAX_FEATURED, projects, publishedProjects, selectCategories, selectFeatured, selectPublished } from "../lib/projects.ts";
import type { Project } from "../lib/types.ts";

// Test fixtures: copies of the real project with only the fields under test changed.
const base = projects[0];
const make = (slug: string, extra: Partial<Project>): Project => ({ ...base, slug, ...extra });

test("draft projects are hidden from the published list", () => {
  const list = [make("a", { published: true }), make("b", { published: false })];
  assert.deepEqual(selectPublished(list).map((p) => p.slug), ["a"]);
});

test("featured projects are published only, ordered by position and capped", () => {
  const list = [
    make("third", { published: true, featured: 3 }),
    make("first", { published: true, featured: 1 }),
    make("draft", { published: false, featured: 2 }),
    make("plain", { published: true, featured: undefined }),
    make("second", { published: true, featured: 2 }),
    make("fourth", { published: true, featured: 4 }),
  ];
  assert.deepEqual(selectFeatured(list).map((p) => p.slug), ["first", "second", "third"]);
  assert.equal(selectFeatured(list).length, MAX_FEATURED);
});

test("categories come from published projects only, without duplicates", () => {
  const list = [
    make("a", { published: true, category: "Website redesign" }),
    make("b", { published: true, category: "Website redesign" }),
    make("c", { published: false, category: "Web app" }),
  ];
  assert.deepEqual(selectCategories(list), ["Website redesign"]);
});

test("real data: slugs are unique and every project has a category", () => {
  const slugs = projects.map((p) => p.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const p of projects) assert.ok(p.category.trim().length > 0, `${p.slug} has no category`);
});

test("real data: Project 01 is published and featured first", () => {
  assert.ok(publishedProjects.some((p) => p.slug === "kestrel-key-real-estate-redesign"));
  assert.equal(selectFeatured(projects)[0]?.slug, "kestrel-key-real-estate-redesign");
});
