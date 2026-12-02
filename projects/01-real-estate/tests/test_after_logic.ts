/*
 * Unit tests for enquiry validation, the repayment formula and the buyer-rules content.
 * Run from projects/01-real-estate:  node tests/test_after_logic.ts
 */
import { buyerRules } from "../after/lib/buyer-rules.ts";
import { destinations } from "../after/lib/destinations.ts";
import { monthlyRepayment } from "../after/lib/mortgage.ts";
import { validateEnquiry } from "../after/lib/validation.ts";

const results: [string, boolean, string][] = [];
const check = (name: string, ok: boolean, detail = "") => results.push([name, ok, detail]);
const valid = { name: "Ana Silva", email: "ana@example.com", phone: "+351 912 345 678", topic: "viewing", message: "I'd like a video viewing next week.", listingId: "KK-PT-303" };

// Validation
const ok = validateEnquiry(valid);
check("Valid enquiry passes", ok.ok);
check("Valid enquiry keeps the listing reference", ok.ok && ok.data.listingId === "KK-PT-303");
const empty = validateEnquiry({});
check("Empty enquiry reports name, email, topic and message", !empty.ok && ["name", "email", "topic", "message"].every((f) => f in empty.errors) && !("phone" in empty.errors));
check("Phone is optional", validateEnquiry({ ...valid, phone: "" }).ok);
check("Bad email rejected", !validateEnquiry({ ...valid, email: "ana@" }).ok);
check("Bad phone rejected", !validateEnquiry({ ...valid, phone: "call me maybe" }).ok);
check("Unknown topic rejected", !validateEnquiry({ ...valid, topic: "spam" }).ok);
check("Too-short message rejected", !validateEnquiry({ ...valid, message: "Hi" }).ok);
check("Over-long message rejected", !validateEnquiry({ ...valid, message: "x".repeat(2001) }).ok);
check("Whitespace is trimmed", (() => { const r = validateEnquiry({ ...valid, name: "  Ana  " }); return r.ok && r.data.name === "Ana"; })());
check("Malformed listing reference is dropped, not trusted", (() => { const r = validateEnquiry({ ...valid, listingId: "<script>" }); return r.ok && r.data.listingId === undefined; })());
check("Non-string values are treated as empty", !validateEnquiry({ ...valid, name: 42 as unknown as string }).ok);

// Repayment formula (checked against the standard amortisation formula worked by hand)
const m = monthlyRepayment(100_000, 6, 30);
check("100,000 at 6% over 30 years ≈ 599.55 a month", Math.abs(m - 599.55) < 0.01, m.toFixed(2));
check("0% interest divides the loan evenly", monthlyRepayment(120_000, 0, 10) === 1000);
check("No loan means no repayment", monthlyRepayment(0, 5, 25) === 0);
check("Higher rate means higher repayment", monthlyRepayment(100_000, 7, 25) > monthlyRepayment(100_000, 5, 25));

// Buyer-rules content
check("Every destination has buyer rules", destinations.every((d) => buyerRules[d.slug] && buyerRules[d.slug].points.length >= 3));
check("Every rules section cites at least two HTTPS sources", destinations.every((d) => buyerRules[d.slug].sources.length >= 2 && buyerRules[d.slug].sources.every((s) => s.url.startsWith("https://"))));

for (const [name, pass, detail] of results) console.log(`${pass ? "PASS" : "FAIL"} ${name}${detail && !pass ? `  [${detail}]` : ""}`);
const passed = results.filter((r) => r[1]).length;
console.log(`\n${passed}/${results.length} checks passed`);
process.exitCode = passed === results.length ? 0 : 1;
