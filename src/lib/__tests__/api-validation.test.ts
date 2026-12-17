import assert from "node:assert/strict";
import test from "node:test";
import { signAdminToken, verifyAdminToken } from "../auth";
import { checkRateLimit, isLikelyBotSubmission } from "../spam";
import { enquiryCreateSchema, loginSchema } from "../validation";

test("enquiryCreateSchema accepts valid quote submission", () => {
  const result = enquiryCreateSchema.safeParse({
    type: "quote",
    name: "Priya Sharma",
    email: "priya@enterprise.io",
    company: "Enterprise Corp",
    serviceSlug: "cloud-devops-solutions",
    budgetRange: "$15,000 – $40,000",
    timeline: "1 – 2 Months",
    message: "We want to migrate our monolith to Kubernetes on AWS with CI/CD.",
  });
  assert.equal(result.success, true);
});

test("enquiryCreateSchema rejects short message or invalid email", () => {
  const result = enquiryCreateSchema.safeParse({
    type: "contact",
    name: "A",
    email: "not-an-email",
    message: "Hi",
  });
  assert.equal(result.success, false);
});

test("loginSchema enforces valid email and password length", () => {
  assert.equal(
    loginSchema.safeParse({ email: "admin@serabtech.in", password: "ChangeMe!2026" }).success,
    true
  );
  assert.equal(
    loginSchema.safeParse({ email: "bad", password: "123" }).success,
    false
  );
});

test("spam protection detects honeypot and super-fast bot submissions", () => {
  assert.equal(isLikelyBotSubmission({ website: "http://spam.example" }).isSpam, true);
  assert.equal(
    isLikelyBotSubmission({ website: "", formStartedAt: Date.now() - 200 }).isSpam,
    true
  );
  assert.equal(
    isLikelyBotSubmission({ website: "", formStartedAt: Date.now() - 5000 }).isSpam,
    false
  );
});

test("rate limiter blocks after exceeding threshold", () => {
  const key = `test-ip-${Date.now()}`;
  assert.equal(checkRateLimit(key, 2, 60_000).allowed, true);
  assert.equal(checkRateLimit(key, 2, 60_000).allowed, true);
  assert.equal(checkRateLimit(key, 2, 60_000).allowed, false);
});

test("admin JWT signing and verification round-trip", async () => {
  const token = await signAdminToken({
    userId: 1,
    email: "admin@serabtech.in",
    name: "Platform Administrator",
    role: "ADMIN",
  });
  const verified = await verifyAdminToken(token);
  assert.ok(verified);
  assert.equal(verified.email, "admin@serabtech.in");
  assert.equal(verified.role, "ADMIN");
});
