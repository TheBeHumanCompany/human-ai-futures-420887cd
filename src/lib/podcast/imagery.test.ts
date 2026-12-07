import { describe, expect, test } from "bun:test";

import { episodeShareImage } from "./imagery";

const VENESSA_PHOTO = "image-e1d2614b68621175771ad43098cf7ac441ecf29f-1122x1402-webp";
const TWO_GUESTS_PHOTO = "image-620209302e6940e2cf26bec020f3c40409ed2fe4-1402x1122-png";

function episode(episodeNumber: number, guestPhoto: string | null) {
  return { episodeNumber, guestPhoto, coverArtwork: null };
}

function expectContainedShareCanvas(value: string | null): URL {
  expect(value).not.toBeNull();
  const url = new URL(value!);
  expect(url.origin).toBe("https://cdn.sanity.io");
  expect(url.searchParams.get("w")).toBe("1200");
  expect(url.searchParams.get("h")).toBe("627");
  expect(url.searchParams.get("fit")).toBe("fill");
  expect(url.searchParams.get("pad")).toBe("40");
  expect(url.searchParams.get("bg")).toBe("1c1b18");
  expect(url.searchParams.get("fm")).toBe("jpg");
  expect(url.searchParams.get("q")).toBe("85");
  expect(url.searchParams.has("auto")).toBe(false);
  return url;
}

describe("podcast Open Graph photographs", () => {
  test("episode 102 fits Venessa Stonehouse's whole portrait with headroom", () => {
    const url = expectContainedShareCanvas(episodeShareImage(episode(102, VENESSA_PHOTO)));
    expect(url.pathname).toContain("e1d2614b68621175771ad43098cf7ac441ecf29f-1122x1402.webp");
  });

  test("episode 82 keeps the two-guest photograph intact without cropping", () => {
    const url = expectContainedShareCanvas(episodeShareImage(episode(82, TWO_GUESTS_PHOTO)));
    expect(url.pathname).toContain("620209302e6940e2cf26bec020f3c40409ed2fe4-1402x1122.png");
  });

  test("all 40 supplied-portrait episodes have their own absolute share card", async () => {
    for (let episodeNumber = 1; episodeNumber <= 40; episodeNumber += 1) {
      const url = episodeShareImage(episode(episodeNumber, null));
      expect(url).toBe(`https://thebehumancompany.ca/og/episodes/episode-${episodeNumber}.jpg`);
      expect(await Bun.file(`public/og/episodes/episode-${episodeNumber}.jpg`).exists()).toBe(true);
    }
  });
});
