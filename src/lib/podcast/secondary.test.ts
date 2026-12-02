import { expect, test } from "bun:test";
import { relatedOrEmpty } from "./secondary";

test("a related-query outage does not remove an otherwise available episode", async () => {
  await expect(relatedOrEmpty(async () => { throw new Error("Related API unavailable"); })).resolves.toEqual([]);
});

test("successful related results are preserved", async () => {
  await expect(relatedOrEmpty(async () => ["existing-episode"])).resolves.toEqual(["existing-episode"]);
});