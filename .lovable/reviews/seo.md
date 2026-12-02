# The Be Human Company: technical SEO and podcast indexing audit

## Approved fixes: implementation status

Implemented December 2, 2026 after Maya's approval and published with her approval. **The updated Lovable-hosted publication is verified. The requested custom domain still serves the previous code from separate Vercel hosting, so final verification on that domain remains incomplete.**

- Archive controls now have real destination links and validated URL page state. Raw HTML across 12 desktop archive pages and 18 six-entry mobile archive pages covers all 106 published episodes.
- Missing or blank episode excerpts fall back to the existing summary for SEO, Open Graph, Twitter and JSON-LD only. All 106 preview episodes now have unique, populated metadata descriptions and titles.
- Sanity episode sharing images use the same intended guest-photo/artwork source as the actual hero, in 1200×630 JPEG renditions. All 66 explicitly tagged photos return HTTP 200 and are below 101 KB; the final compressed rendition is confirmed in the Lovable publication. Bundled portraits without an absolute sized rendition omit explicit image tags rather than sharing a different image. No visible imagery changed or new photos generated. Lovable hosting can inject its own screenshot when explicit image tags are omitted; this is distinct from application metadata.
- Every static sitemap destination now has a self-referencing custom-domain canonical and Open Graph URL. The podcast directory has its own Twitter metadata and PodcastSeries structured data. The stale root screenshot tags were removed.
- The sitemap reads the public, published Sanity API in stable ID cursor batches with a five-minute HTTP cache. It rejects malformed rows, duplicate slugs and partial failures, escapes XML, and only emits valid document-specific lastmod timestamps. The permanently redirecting Blueprint entry is replaced by its public CEO destination; existing redirects are unchanged.
- Optional related-episode fetch failures no longer fail the actual episode page. Main-content outage and unknown-slug handling remain intact.
- **177 targeted regression tests passed.** A broader available runtime suite passed 518 tests with two opt-in live-feed tests skipped. Three separate Studio checks could not load because Studio dependencies (`sanity` and `@sanity/ui/toast`) are not installed in this sandbox; no Studio code was changed. Preview and Lovable-publication verification passed for all 106 episode responses, canonicals, unique nonblank metadata, rendered guest/date content and PodcastEpisode data; complete archive discovery and desktop/mobile navigation were verified. All nine static sitemap destinations return HTTP 200 with correct canonicals. Build logs report success.
- No Sanity documents, visible podcast content, existing episode slugs or website styling were altered. Google indexing remains separately blocked on access to a verified Search Console property; the conversation-only account exposed no properties during the audit.
- Scanner domain-mismatch warnings remain unchanged: replacing the requested custom domain with the Lovable domain is not an appropriate correction.

### Remaining release and indexing blockers

- Domain status confirms `thebehumancompany.ca` is not connected as a custom domain to this Lovable project. Live responses identify Vercel hosting. A fresh, uncached episode response still has the old empty Chris Jones description; `/podcast?page=2` lacks its new canonical, and the cached sitemap retains the old one-hour cache and Blueprint entry. This is not merely sitemap cache lag: the uncached episode HTML is also the old version. The Vercel site needs the saved code deployed through its existing release process before this domain can pass final verification. No domain/DNS settings have been changed.
- The new publication at `https://intentional-humanity-ai.lovable.app` has passed full episode and archive coverage checks. Its canonical URLs and sitemap entries intentionally remain on `https://thebehumancompany.ca`; the public domain has not been replaced.
- Google Search Console exposed no verified properties through the connected account. Google's indexing status, crawl history, selected canonicals and sitemap-processing status therefore remain unknown. Access to the existing verified property is needed; no unsupported claim of full Google indexing is made.

**Original pre-change audit, December 2, 2026. Primary website: https://thebehumancompany.ca. The findings below describe the original live custom-domain version. Implementation and release status are recorded above.**

## Executive summary

The core system is already working: **all 106 published Sanity episodes are in the live sitemap, all 106 return HTTP 200 without redirects, and all 106 have a correct self-referencing canonical URL.** The live pages serve episode content and metadata in HTML without requiring JavaScript.

The main gaps are incomplete crawlable archive navigation, a missing description for one episode, generic episode sharing images, and missing canonical metadata on the main public pages. The sitemap also still lists the old Blueprint URL rather than its destination.

**Google indexing is not yet verified.** Maya's Google Search Console account connected successfully for this conversation, but Google's property-list API returned an empty response (`{}`), with no verified properties available to inspect. This does not mean the site or its episodes are absent from Google. It means this account currently exposes no usable property for this audit. We cannot report indexing counts, Google's selected canonicals, crawl history or sitemap-processing errors without access to the appropriate verified property.

## What is currently working

| Check | Verified result |
| --- | --- |
| Live robots.txt | HTTP 200. Googlebot, Bingbot, sharing crawlers and other crawlers are allowed. No accidental blocking rules. |
| Sitemap discovery | robots.txt points to `https://thebehumancompany.ca/sitemap.xml`, the correct requested domain. |
| Live sitemap | HTTP 200, valid XML, 115 URLs: 9 static pages and 106 episodes. |
| Published Sanity coverage | 106 published documents, 106 usable slugs, no missing or duplicate episode slugs. Exact match to the live sitemap; no extra episode URLs. |
| Automatic episode inclusion | The sitemap queries Sanity at request time rather than reading a hard-coded episode list. New published episodes with slugs are included automatically after cache refresh, without a source edit or new deployment. |
| Draft isolation | Sanity reads use the published perspective. Draft-only content is not included. |
| Episode HTTP responses | All 106 published episode URLs return HTTP 200 with no redirects. |
| Canonicals | All 106 episodes emit exactly one self-referencing canonical at `https://thebehumancompany.ca/podcast/<existing-slug>`. Their Open Graph URLs agree. |
| Indexing directives | No `noindex` meta tag or `X-Robots-Tag` blocking header on any of the 106 published episodes. |
| Server-rendered content | All episode pages contain a heading and publication date in raw HTML. All 103 populated guest names are present. Episode summaries are rendered as real paragraphs; existing formatting cleanup and the previously approved Mint Cleaning correction are retained. |
| Unique episode titles | All 106 rendered SEO titles are unique and populated from episode title and optional guest name. |
| Descriptions | 105 episodes have populated, unique meta descriptions from Sanity excerpts. One episode is missing its excerpt; see below. |
| Structured data | All 106 pages already emit `PodcastEpisode` JSON-LD, including title, URL, publication date, series and audio URL; episode number and positive duration are conditional. |
| Existing URLs | All 39 entries in the committed historical slug snapshot still exist among the 106 current episodes. No current published episode was removed or redirected. This does not establish preservation of every URL ever published outside that snapshot. |
| Unknown episode | A deliberately nonexistent slug returns a real HTTP 404 and `noindex`, not a soft 404 with HTTP 200. |
| Googlebot compatibility | Requests identifying as Googlebot to the sitemap, the newest episode and the missing-excerpt episode return HTTP 200; sampled episode HTML contains titles and content. This is a compatibility check, not evidence of an actual Google crawl. |
| Host consistency | HTTP redirects to HTTPS; the www podcast page redirects to the apex domain. The alternative Lovable-hosted episode correctly canonicalizes to the custom domain. |
| Sitemap modification dates | All 106 `lastmod` values match their specific Sanity document `_updatedAt`. Static pages have no invented dates. No current-date/build-time fallback was found. |
| Existing regression safeguards | 120 targeted tests passed across sitemap, episode route, metadata, query and transport tests. These are existing tests, not proof that Google has indexed a page. |

## Confirmed gaps and recommended fixes

| Finding | Priority | Evidence and recommended change |
| --- | --- | --- |
| Older archive episodes require button interactions | High | The initial `/podcast` HTML links directly to only 10 episodes: the featured episode and nine cards. Older episodes require “View all episodes” or mobile pagination buttons. These buttons have no destination URLs for crawlers to follow. Add URL-addressable archive pagination with server-rendered episode links and ordinary next/previous links, keeping the existing visual treatments. Keep `/podcast` and every existing episode path unchanged. Give archive pages appropriate self-referencing canonicals. Do not rely on hidden, search-engine-only links. |
| Chris Jones has no SEO description | Medium | `/podcast/chris-jones-cannabis-xpress` has a null Sanity `excerpt`. The rendered description, OG description, Twitter description and JSON-LD description are consequently empty/null. Its full summary is present. Add a metadata-only fallback using the existing Sanity summary when the excerpt is missing or blank, shared across all four outputs. Do not rewrite the page or mutate its CMS content. |
| Main public pages lack explicit canonicals | Medium | All nine static sitemap destinations, plus `/next-generation-ceo`, lack canonical tags. `/podcast` also lacks `og:url` and inherits unrelated company Twitter copy. Add self-referencing canonical and URL metadata per public content page, with podcast-specific Twitter metadata on `/podcast`. Do not put a homepage canonical in the shared root. |
| Episode social images usually ignore guest portraits | Medium | 105 of 106 episodes share `/og-default.png`; one shares Sanity artwork. OG and Twitter agree with each other, but their resolver ignores the guest portrait used on the page. Use the same intended existing episode photo for both formats in a 1200×630 rendition where a suitable photo exists. Preserve the visible photo, crop and layout. Do not generate or substitute people. Omit explicit image tags when no meaningful appropriate image is available. |
| Shared root contains a stale global screenshot | Medium | `/podcast` inherits an old preview screenshot from root metadata. Move page-specific sharing images to their own pages so unrelated pages do not inherit that screenshot. Preserve suitable existing assets; do not change visible imagery. |
| Sitemap lists a permanently redirecting URL | Medium | `/be-human-ai` redirects permanently to `/next-generation-ceo`, but the old URL remains in the sitemap and the public replacement is absent. Replace the sitemap entry with the public destination; preserve the existing redirect and original page source. No podcast redirects are needed. |
| Sitemap fetching is not paginated | Preventive | Current coverage is complete, but the query requests the entire catalogue in one response. Paginate published-document reads using stable ordering/cursors and surface failures rather than returning partial successful XML. Keep every currently published URL. |
| Publication freshness is cached | Preventive | Sitemap HTTP caching is one hour, in addition to Sanity CDN freshness. Automatic does not mean immediate. Use an explicitly documented short freshness window and an authoritative public-read path for sitemap membership. No publishing webhook or manual sitemap edits are necessary. Google's discovery/indexing schedule remains independent. |
| Sitemap output assumes valid fields | Preventive | Current slugs and dates are valid, but values are interpolated into XML without explicit escaping and item-level validation. Escape XML output and validate slug/date/result shapes; malformed or failed reads must not silently remove episodes. Preserve valid existing slugs, not regenerate them. Keep authoritative page-specific dates or omit them when unsupported. |
| Related-content failures can fail an otherwise valid episode | Preventive | An episode loader waits for a separate related-episode query. Consider allowing the episode itself to remain HTTP 200 when only this secondary query fails, while preserving the existing honest 503 behavior when the main episode fetch fails. Log/surface the secondary failure without changing successful-page design. |

`PodcastEpisode` structured data is already present; it does not need to be invented or duplicated. Fix its missing description through the shared fallback, and validate available fields. Optional guest attribution should use only accurate populated person data. This markup does not guarantee a Google rich result or indexing. No fabricated transcripts, guests, dates or content are recommended.

## Google indexing: access limitation and next step

The account connected in this conversation returned no Search Console properties. Someone with access to the verified `thebehumancompany.ca` property needs to make that property available to the connected account, or use the account that already owns it. There is no evidence here that a new property or new verification is required.

Once the property is accessible, the audit can read Google's sitemap status and inspect representative episode URLs: newest, older, multi-guest and the corrected missing-excerpt episode. Report each URL's indexed status, last crawl, coverage reason and Google-selected canonical separately. Do not extrapolate a few inspections to all 106 episodes or treat sitemap submission counts as indexed counts.

No Search Console sitemap submission, verification or indexing request has been performed. Ordinary live HTTP tests establish crawlability and technical eligibility, not Google's indexing decisions.

## Automated foundations scan

**2 findings are marked failing by the scanner. Both are domain-mismatch warnings, not confirmed defects on the requested custom domain.**

| Finding | Level | State |
| --- | --- | --- |
| Crawler rules need attention | mid | failing |
| Sitemap needs attention | mid | failing |
| Home page is reachable | low | passing |
| AI assistants can see your site as markdown | low | passing |
| Search engines see your fully-rendered pages | low | passing |
| Page basics are set | low | passing |
| Site icon is set up for search | low | passing |
| Home page search metadata is set | low | passing |
| Social preview basics are set | low | passing |

The scanner is checking the Lovable project domain and recommends replacing `thebehumancompany.ca` with `intentional-humanity-ai.lovable.app`. **Do not apply that recommendation:** the custom domain is the website requested for this audit, its sitemap works, and episode canonical URLs already agree with it. Those scanner rows have not been marked fixed. Approval below applies to the confirmed fixes above, not changing the domain away from `thebehumancompany.ca`.

## Implementation boundaries and verification after approval

- No redesign, visible copy rewrite, CMS mutation, slug change or replacement image generation.
- Preserve the existing Sanity integration, published-only reads, unknown-slug 404s and main-content outage protections.
- Add targeted regression tests for automatic inclusion of newly published episodes, complete paginated sitemap coverage, exclusion of drafts, nonblank metadata fallbacks, canonical correctness and accurate optional structured fields.
- Verify archive pagination through the browser and raw HTML, without changing its appearance.
- After publishing approved changes, compare the live sitemap against all published Sanity slugs again; require complete coverage and valid XML.
- Recheck all 106 existing URLs for HTTP 200, unchanged paths, correct canonicals and no blocking directives; inspect multiple existing pages' raw HTML and JSON-LD.
- Confirm new publications are reflected after the defined cache window using read-only checks; do not create or publish a fake episode in production for testing.
- Live changes require publication. Search Console verification remains separately dependent on access to the appropriate verified property.
