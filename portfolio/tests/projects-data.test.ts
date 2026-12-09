// Data rules for the shared project list (Node's built-in test runner, no extra packages).
// Run: npm run test:data
import { test } from "node:test";
import assert from "node:assert/strict";
import { MAX_FEATURED, projects, publishedProjects, selectCategories, selectFeatured, selectPublished } from "../lib/projects.ts";
import { coverShot, isPerformance, isProduct, liveUrl, type Project } from "../lib/types.ts";
import { assets } from "../lib/assets.ts";

// Test fixtures: copies of a real project with only the shared fields under test changed.
type Shared = Partial<Pick<Project, "published" | "featured" | "category">>;
const base = projects[0];
const make = (slug: string, extra: Shared): Project => ({ ...base, slug, ...extra });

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
    make("fifth", { published: true, featured: 5 }),
  ];
  assert.deepEqual(selectFeatured(list).map((p) => p.slug), ["first", "second", "third", "fourth"]);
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

test("real data: Project 02 (Morrow Forms) is a published product, featured second", () => {
  const morrow = projects.find((p) => p.slug === "morrow-forms");
  assert.ok(morrow && morrow.published, "Morrow Forms is published");
  assert.ok(isProduct(morrow), "Morrow Forms uses the product format");
  assert.deepEqual(selectFeatured(projects).map((p) => p.slug).slice(0, 2), ["kestrel-key-real-estate-redesign", "morrow-forms"]);
});

test("real data: Kestrel Key stays a redesign with BEFORE and AFTER links", () => {
  const kestrel = projects.find((p) => p.slug === "kestrel-key-real-estate-redesign")!;
  assert.ok(!isProduct(kestrel) && !isPerformance(kestrel));
  if (!isProduct(kestrel) && !isPerformance(kestrel)) {
    assert.ok(kestrel.links.before.startsWith("https://") && kestrel.links.after.startsWith("https://"));
    assert.equal(coverShot(kestrel), kestrel.cover.after);
  }
});

test("real data: two categories, so the Work filter is shown", () => {
  assert.deepEqual([...selectCategories(projects)].sort(), ["SaaS product", "Website redesign"]);
});

test("real data: a product project has no BEFORE/AFTER fields", () => {
  for (const p of projects.filter(isProduct)) {
    assert.ok(!("before" in p.cover) && !("before" in p.links) && !("comparisons" in p), `${p.slug} mixes in redesign fields`);
    assert.ok(p.demoNotice.length > 40, `${p.slug} states its demo limitations`);
  }
});

test("real data: Project 03 (Kitaloop) is a published performance redesign, featured third", () => {
  const k = projects.find((p) => p.slug === "kitaloop-ewaste-redesign");
  assert.ok(k && k.published && isPerformance(k), "Kitaloop is a published performance project");
  assert.deepEqual(selectFeatured(projects).map((p) => p.slug).slice(0, 3), ["kestrel-key-real-estate-redesign", "morrow-forms", "kitaloop-ewaste-redesign"]);
  if (isPerformance(k)) {
    assert.equal(liveUrl(k), "https://kitaloop-ewaste-redesign.vercel.app/");
    assert.ok(k.links.reference.startsWith("https://") && k.links.repo.includes("github.com/alamgir-ahmed/"));
    assert.equal(k.psi.reports.length, 2, "redesign and reference reports");
    assert.ok(k.disclosure.includes("fictional") && k.disclosure.includes("no connection"), "states it is fictional and unaffiliated");
    assert.equal(coverShot(k), k.cover.after);
  }
});

test("real data: projects are listed newest first", () => {
  assert.deepEqual(projects.map((p) => p.number), ["04", "03", "02", "01"]);
});

test("real data: Slotwise is a published product, featured fourth, with real links", () => {
  const s = projects.find((p) => p.slug === "slotwise-appointment-booking-saas");
  assert.ok(s && s.published && isProduct(s), "Slotwise is a published product");
  assert.equal(s.featured, 4, "Slotwise is the fourth project on Home");
  assert.deepEqual(selectFeatured(projects).map((p) => p.slug)[3], "slotwise-appointment-booking-saas");
  if (isProduct(s)) {
    assert.equal(liveUrl(s), "https://slotwise-booking-saas.vercel.app/");
    assert.ok(s.links.repo.startsWith("https://github.com/alamgir-ahmed/"));
    assert.ok(s.disclosure.includes("fictional"), "states the business is fictional");
    for (const shot of [s.cover.main, s.cover.mobile, ...s.tour.flatMap((t) => (t.shot ? [t.shot] : []))]) assert.ok(assets[shot.asset], `asset ${shot.asset} is registered`);
  }
});
