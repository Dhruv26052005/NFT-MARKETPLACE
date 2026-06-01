import { describe, expect, test } from "bun:test";
import { SUBMITTED_PROGRAM_ID } from "../constants";

describe("program id", () => {
  test("uses the submitted program id", () => {
    expect(SUBMITTED_PROGRAM_ID.toBase58()).toEqual(
      "3ZP2ry4cDRCCbH6V5eXmguDDoSubtYfAfTp3m86q1KCU",
    );
  });
});
