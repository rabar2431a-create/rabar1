const test = require("node:test");
const assert = require("node:assert/strict");
const questions = require("../questions.js");

test("question bank is not empty and question IDs are unique", () => {
  assert.ok(questions.length >= 1);
  const ids = questions.map((question) => question.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("every question has complete metadata and a valid answer", () => {
  for (const question of questions) {
    assert.ok(question.id);
    assert.equal(question.grade, 8);
    assert.ok(["Physics", "Biology", "Chemistry"].includes(question.subject));
    assert.ok(question.topic);
    assert.ok(["Easy", "Medium", "Hard"].includes(question.difficulty));
    assert.ok(question.objective);
    assert.ok(question.question);
    assert.equal(question.options.length, 4);
    assert.ok(Number.isInteger(question.answer));
    assert.ok(question.answer >= 0 && question.answer < question.options.length);
    assert.ok(question.explanation.length > 20);
    assert.equal(new Set(question.options).size, question.options.length);
  }
});

test("question bank covers all three science subjects", () => {
  for (const subject of ["Physics", "Biology", "Chemistry"]) {
    assert.ok(questions.some((question) => question.subject === subject));
  }
});
