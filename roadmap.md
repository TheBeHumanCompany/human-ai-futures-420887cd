# Roadmap

## Open
- Publish and verify approved SEO fixes on thebehumancompany.ca — Maya approved publication; live verification in progress.
- Google indexing audit — blocked until the connected Search Console account exposes a verified property for thebehumancompany.ca.
- New episode summary wording for Anya & Niki — the page already mirrors Sanity word for word; waiting on Maya's new text (or the field she wrote it in).
- Studio redeploy: Maya runs `npm run deploy` in `studio/` so the new `companyName`, `books` and `customLinks` fields appear in the hosted episode editor.

## Found in headline-width audit — reported, not changed (Maya's scope limit)
- `/be-human-ai` "Canadian trust / Human accountability": heading box is 199px wide but its text needs 314px, so the last word is cut off. Real overflow, not just wrapping.
- `/next-generation-ceo` "Why $3,500, and why only eight": 4 lines at 72px in a 352px column, with "WHY" and "$3,500," each alone on a line.
- `/next-generation-ceo` "Does any of this sound familiar?": 3 lines, "FAMILIAR?" orphaned.
- `/next-generation-ceo` "Three live calls every week, and a direct line to me": 4 lines, "ME" orphaned.
- `/next-generation-ceo` "We don't start with AI. We start with your business": breaks mid-sentence instead of between the two sentences.
- Judged fine, left alone: "Where this fits" (2 lines), "Technology will keep advancing. Humanity has to advance with it." (deliberate stanzas), all `/about-the-founder` chapter headings (2 lines each).

## Done
- Approved nonvisual SEO fixes: URL-addressable archive links (12 desktop / 18 mobile pages cover all 106 episodes), summary-based missing-description fallback, matching sized Sanity share photos, leaf public-page canonicals, fresh cursor-paginated sitemap with a five-minute cache and fail-closed validation, public CEO sitemap replacement and related-query resilience. All 106 preview episode pages and all static sitemap destinations verified; 177 regression tests pass, desktop/mobile navigation and canonical updates checked, build OK. No CMS content or existing episode URLs changed; live deployment awaiting approval.
- CEO desktop cleanup at 1200px and above: wider 1520px shared shell, calmer heading scale and section rhythm, centered experience text above equal portraits, quote anchored above its image beside four aligned story blocks, 840px intro video and same-row payment actions. Checked at 1200/1440/1920 and smaller widths 393/822/1199; payment tests and video/accordion flows pass. All eight original images load on the custom-domain live page. Layout refinements not yet published.
- Verified all eight original CEO image instances on `https://thebehumancompany.ca/next-generation-ceo`; the corrected absolute photo URLs are now live and all photos decode successfully.
- Experience desktop order reinforced with named grid areas: one-line heading, left-aligned 720px paragraph and centered equal portraits with 28px/36px gaps; smaller-screen layout preserved.
- Desktop heading wrap correction: full-width two-line operator heading and single-line experience heading at 1200px and above; preserve heading fonts and smaller-screen layouts.
- All Y’alls desktop composition: quote aligned with stacked changes/results in a centered 1200px grid with 52/42 columns and 6% gap; preserve copy and smaller-screen layout.
- Experience section desktop-only composition: one centered 1200px wrapper, two-line left-aligned heading, unchanged paragraph above centered equal portraits, 28px/36px text-to-image spacing and 16px caption spacing. Verified at eight widths; other section dimensions and all layouts below 1200px unchanged. Not yet published.
- CEO calmer large-desktop refinement: major/supporting heading hierarchy, tighter supporting-section rhythm, centered 960px video, balanced compact portraits, streamlined lists/curriculum, smaller lower-page payment buttons and aligned value columns. Checked at 1200px, 1440px, 1600px and 1920px; all copy retained, controls tested and layouts unchanged at 393px, 820px, 1168px and 1199px. Not yet published.
- CEO desktop content alignment: all section wrappers share a centered 1360px maximum-width grid with balanced horizontal padding and full-width backgrounds. Heading typography and wording preserved; mobile/tablet dimensions unchanged at 393px and 820px. Verified at 1168px, 1440px and 1600px with no horizontal overflow.
- Blueprint assessment desktop composition: centered 1240px inner group, stacked step labels above headings, equal assessment columns with consistent padding and lighter dividers. Wording and accordion interaction preserved; mobile/tablet dimensions unchanged at 393px and 820px. Verified desktop at 1168px, 1440px and 1600px.
- CEO desktop editorial refinement: reduced heading scale and section padding, compacted lists and curriculum, retained original portraits and payment destinations, separated curriculum label/title and corrected $1,850 installments and footer grammar. Checked 35 headings and accordion interaction at 1168, 1440 and 1920px; mobile section dimensions unchanged at 393px before interaction.
- Published the current website with Maya's approval. Verified all eight image instances on `/next-generation-ceo` at 1440px and 393px on the published site, including original Shane/Kane portraits, Curves truck, teaching photo, video cover, Brett portrait and both boardroom placements. No files were missing; existing photo references and layouts were preserved.
- Closing-section enrollment note: simplified to two plain lines of body text — "Enrollment closes Friday, December 11, or sooner when the eight seats fill." (medium weight, 18px desktop, date bold and lime) and "Your assessments start the day you join." (regular weight), 12px apart, aligned with the body paragraphs. The vertical lime line, oversized date and uppercase label were removed. Verified at 1440, 820 and 393.
- Closing headline: added the final period and verified 32px desktop / 24px mobile statement spacing at 1440px, 1920px and 393px; typography, line breaks and underline unchanged.
- Episode 78 (Poet Comeau): her Instagram link — already in the Guest Instagram field, pointing at the company account — is labelled "Lake City Cider on Instagram". Account-level names (`GuestProfile.linkNames`) let one page name two brands without relabelling Darty Brewing's links.
- Dynamic guest/company link labels: platform read from the URL itself, company links named after the business (Sanity `companyName` first, on-file profile as fallback), domain/handle fallbacks instead of generic "Company Instagram".
- Schema: added optional `companyName`, repeatable `books` (title, url, subtitle, displayLabel, coverImage) and `customLinks` (label, url) to the episode type; all projected into the episode query.
- Books render as "Explore [title]" links (display label overrides); custom links show their authored label; duplicate destinations are listed once.
- Episode 76 (Adam Silvertown): Pace Pharmacy named as the business; VetMeds links keep their own names.
