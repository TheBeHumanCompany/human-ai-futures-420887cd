<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

<!-- OPENWIKI:START -->

## OpenWiki

This repository has a generated `openwiki/` evidence index. It is optional just-in-time context, not required startup reading.

- Treat source code and tests as authoritative. A brief's unknowns and review items are verification gaps, not automatic requirements.
- Prefer the narrowest quiet validation that proves the changed behavior. Preserve complete failure output.

The scheduled OpenWiki GitHub Actions workflow refreshes the repository wiki. Do not hand-edit generated OpenWiki pages unless explicitly asked; prefer updating source code/docs and letting OpenWiki regenerate.

<!-- OPENWIKI:END -->

- Scope CEO desktop editorial refinements under `.ceo-editorial` at widths of 1024px and above; this preserves mobile styling and other pages' typography.
- Apply the CEO major/supporting section hierarchy and compact video/CTA treatments only at 1200px and above to preserve the existing smaller-desktop layout.
- Use the shared CEO content shell for the centered desktop grid; keep section backgrounds full-bleed and typography alignment independent of container alignment.
- The CEO experience section uses named desktop grid areas in its existing shell for heading, paragraph and portraits; the 1200px boundary preserves smaller-screen paragraph placement.
- At 1200px and above, keep the operator heading full-width with two nonwrapping spans and the experience heading on one line; this avoids inherited narrow heading limits.
- At 1200px and above, use one CEO case-study grid with the quote above its image on the left and all story/results blocks in one right column; smaller screens retain the original order.
- Keep Blueprint assessment composition in its own desktop-only styling scope so deliverables and smaller-screen layouts remain independent.
- Resolve CEO asset-pointer photos through the public Lovable deployment origin because the custom domain does not proxy `/__l5e/assets-v1/` paths.
- Derive every CEO enrollment deadline label from the route's single ISO date using UTC formatting so sections stay consistent across time zones.
- Keep public canonicals and social URLs self-referencing on leaf routes using the shared origin; root image tags must not override page-specific share photos.
- Read sitemap membership from the public Sanity API in stable ID cursor pages with published perspective and a five-minute HTTP cache; reject partial or malformed results so publication growth cannot silently remove URLs.
- Keep podcast archive page and batch size in validated URL search state with server-rendered links; crawlers must reach older episodes without button-only interactions.
- Share only a sized rendition of the episode hero's existing photo, and derive missing excerpts from existing summary text for metadata only; this preserves authored content and avoids unrelated share imagery.
- Treat related-episode reads as optional independently of the main episode read; secondary outages must not make a valid episode unavailable.
- The Sanity episode schema now permits approved direct remote management; keep its Books definition consistent with the local Studio source so authored link labels remain portable across deployment methods.
