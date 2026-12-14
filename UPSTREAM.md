# Upstream dependency overrides

The three [pnpm overrides](./package.json) patch two CSS parsers used during
the static build. The site processes repository-controlled styles and images,
so exposure is limited to the build environment.

| Override | Upstream request | Pinned version |
| --- | --- | --- |
| `@tailwindcss/typography>postcss-selector-parser` | `6.0.10` | `6.1.6` |
| `css-select@6.0.0>css-what` | `^7.0.0` | `8.1.0` |
| `svgo@4.1.0>css-what` | `^7.0.0` | `8.1.0` |

## Tailwind Typography

`@tailwindcss/typography@0.5.20` pins the selector parser to an exact version,
so refreshing the lockfile alone cannot pick up the security fixes.
[`6.1.6`](https://github.com/postcss/postcss-selector-parser/releases/tag/6.1.6)
fixes CPU exhaustion during selector parsing while staying on the same major
version.

Review this override whenever Typography changes. It applies to every version
of the plugin and could hold a future release back. Remove it once the plugin
resolves a patched parser on its own or drops the dependency.

## Astro and SVGO

Astro uses SVGO for SVG optimization. SVGO imports `css-what` directly and
also uses it through `css-select`. Both paths request version 7, so overriding
only one leaves the other on a vulnerable release.

`css-what@8.1.0` fixes [CSS injection](https://github.com/advisories/GHSA-4x64-245j-54h4)
and stack exhaustion during [parsing](https://github.com/advisories/GHSA-2xp8-p559-r942)
and [serialization](https://github.com/advisories/GHSA-9j36-46c5-8qff).
Both overrides cross a major version boundary. During the Astro migration,
the optimized output matched byte for byte across 14 repository SVGs and a
CSS selector fixture. Other inputs may behave differently.

Review both paths when Astro, SVGO or `css-select` changes. The overrides
target exact parent versions, so a parent upgrade can stop them from applying.
Remove each override independently when its path resolves a patched version
on its own or disappears.

## Verifying removal

1. Remove the candidate override and run `pnpm install` to refresh the lockfile.
2. Run `pnpm why postcss-selector-parser` and `pnpm why css-what` to inspect
   every remaining path. Run `pnpm audit` to check for returning advisories.
3. Run `pnpm test` to rebuild the static site and run the browser tests.
   For Typography changes, check the legal pages. For SVG tooling changes,
   compare optimized SVGs before and after the update.
4. Commit [package.json](./package.json) and [pnpm-lock.yaml](./pnpm-lock.yaml)
   together and remove the corresponding entry from this file.
