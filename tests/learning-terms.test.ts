import assert from "node:assert/strict";
import test from "node:test";
import {
  annotateLesson,
  createTermAnnotator,
  glossarySlug,
  learningTerms,
} from "../src/lib/learning-terms";
import { lessons } from "../src/data/lessons";
import { glossary } from "../src/data/glossary";

test("first-use expansion is consistent within a lesson and restarts for another lesson", () => {
  const annotate = createTermAnnotator();
  assert.equal(
    annotate("Management of Change and MOC")
      .map((p) => p.text)
      .join(""),
    "Management of Change (MOC) and MOC",
  );
  assert.deepEqual(annotate("Later MOC remains controlled."), [
    { text: "Later MOC remains controlled." },
  ]);
  assert.equal(
    createTermAnnotator()("MOC applies here.")[0]!.text,
    "Management of Change (MOC)",
  );
  const lifecycle = annotateLesson(lessons.find((l) => l.id === "lifecycle")!);
  assert.ok(
    lifecycle.sections
      .flat()
      .some(
        (p) =>
          p.text === "Management of Change (MOC)" &&
          p.term === "Management of Change",
      ),
  );
});
test("existing expansions, plural acronyms and equipment identifiers retain their meaning", () => {
  const annotate = createTermAnnotator();
  assert.equal(
    annotate("Management of Change (MOC) applies.")
      .map((p) => p.text)
      .join(""),
    "Management of Change (MOC) applies.",
  );
  assert.equal(
    createTermAnnotator()("HMIs support operators.")[0]!.text,
    "Human-machine interfaces (HMIs)",
  );
  assert.equal(
    createTermAnnotator()("Human-machine interfaces support operators.")[0]!
      .text,
    "Human-machine interfaces (HMIs)",
  );
  assert.deepEqual(createTermAnnotator()("AHU-01 uses ISA-101 references."), [
    { text: "AHU-01 uses ISA-101 references." },
  ]);
});
test("every lesson term link resolves to a unique glossary entry and stable slug", () => {
  for (const term of learningTerms)
    assert.ok(
      glossary.some((item) => item[0] === term.glossary),
      term.glossary,
    );
  const slugs = glossary.map((item) => glossarySlug(item[0]!));
  assert.equal(new Set(slugs).size, glossary.length);
  assert.equal(glossarySlug("Management of Change"), "management-of-change");
});
