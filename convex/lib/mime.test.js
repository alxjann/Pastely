import assert from "node:assert/strict";
import test from "node:test";
import { resolveMime, validateMime } from "./mime.js";

test("missing browser types are resolved from the extension", () => {
  for (const name of ["notes.md", "Report.DOCX", "photo.heic", "a.b.csv"]) {
    assert.equal(validateMime(resolveMime("", name), name), null, name);
  }
  assert.equal(resolveMime("application/octet-stream", "a.pdf"), "application/pdf");
  assert.equal(resolveMime("image/png", "a.pdf"), "image/png");
});

test("unsupported files stay rejected", () => {
  for (const name of ["setup.exe", "noextension", "clip.mp4", "x.constructor"]) {
    assert.notEqual(validateMime(resolveMime("", name), name), null, name);
  }
});
