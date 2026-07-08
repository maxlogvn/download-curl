import { describe, it, expect } from "vitest";
import { greeting } from "../src";

describe("download-curl", () => {
  it("should export greeting", () => {
    expect(greeting).toBe("Hello from download-curl");
  });
});
