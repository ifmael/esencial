import assert from "node:assert/strict";
import { test } from "node:test";

import {
  analyze,
  ciDecision,
  isApprovedStatus,
  parsePaths,
} from "./guard-ci.mjs";

const RULES = parsePaths("AGENTS.md\n.github/workflows/\n");

test("parsePaths entiende prefijos, exactos y no aprobables", () => {
  const rules = parsePaths(
    "# prueba\nAGENTS.md\norquestator-cli/\n!.github/workflows/\npackage.json\n",
  );
  assert.deepEqual(rules[0], {
    path: "AGENTS.md",
    prefix: false,
    noApprove: false,
  });
  assert.deepEqual(rules[1], {
    path: "orquestator-cli/",
    prefix: true,
    noApprove: false,
  });
  assert.deepEqual(rules[2], {
    path: ".github/workflows/",
    prefix: true,
    noApprove: true,
  });
});

test("analyze marca lo tocado y separa lo no aprobable", () => {
  const rules = parsePaths("AGENTS.md\n!.github/workflows/\n");
  assert.deepEqual(analyze(["AGENTS.md", "src/x.ts"], rules).touched, [
    "AGENTS.md",
  ]);
  assert.equal(analyze(["AGENTS.md", "src/x.ts"], rules).noApprove, false);
  assert.equal(analyze([".github/workflows/ci.yml"], rules).noApprove, true);
  assert.equal(analyze(["src/x.ts"], rules).needsApproval, false);
});

test("guard-ci solo acepta el contexto gh-guard en success", () => {
  assert.equal(
    isApprovedStatus([{ context: "guard", state: "success" }]),
    false,
  );
  assert.equal(
    isApprovedStatus([{ context: "gh-guard", state: "pending" }]),
    false,
  );
  assert.equal(
    isApprovedStatus([{ context: "gh-guard", state: "success" }]),
    true,
  );
});

test("guard-ci exige status para una ruta protegida normal", () => {
  const decision = ciDecision(["AGENTS.md", "README.md"], RULES);
  assert.deepEqual(decision.touched, ["AGENTS.md"]);
  assert.equal(decision.requiresGuard, true);
});

test("guard-ci no exige status si no hay rutas protegidas", () => {
  assert.equal(ciDecision(["README.md"], RULES).requiresGuard, false);
});

test("guard-ci deja pasar los cambios de CI para revisión humana", () => {
  const decision = ciDecision([".github/workflows/ci.yml"], RULES);
  assert.equal(decision.workflows, true);
  assert.equal(decision.requiresGuard, false);
});

test("guard-ci también deja la mezcla con CI a revisión humana", () => {
  const decision = ciDecision([".github/workflows/ci.yml", "AGENTS.md"], RULES);
  assert.equal(decision.requiresGuard, false);
});
