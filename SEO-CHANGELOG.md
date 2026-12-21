# SEO Changelog

## Implemented

### Technical SEO

- Set the production `metadataBase` to `https://typepulse-umber.vercel.app`.
- Fixed the homepage title and description around free typing tests.
- Added canonical URLs to public content pages.
- Added private-route `noindex, nofollow` metadata.
- Updated `robots.txt` to disallow account and personalized routes.
- Updated `sitemap.xml` to use the production domain and fixed implementation date.
- Added duration and practice routes to the sitemap.
- Preserved existing `/blog/[slug]` URLs.
- Added homepage WebSite, WebApplication, and FAQ JSON-LD.
- Added existing article, FAQ, and breadcrumb JSON-LD where applicable.

### Content architecture

- Added `/average-typing-speed`.
- Added `/what-is-a-good-wpm`.
- Added `/how-to-improve-typing-speed`.
- Added `/1-minute-test`, `/2-minute-test`, `/3-minute-test`, `/5-minute-test`.
- Added `/wpm-test`.
- Added `/typing-practice`.
- Added contextual resource links to the homepage and footer.

### Typing experience

- Moved the actual typing test to the main homepage experience.
- Added four duration options, including five minutes.
- Kept guest tests available without login.
- Added net WPM, gross WPM, delete count, backspace count, and a completion summary.
- Added difficulty selection and mobile textarea input.

### Existing pages improved

- `/typing-test`
- `/blog`
- `/about`
- `/contact`
- `/privacy`
- `/terms`
- Blog article renderer

## Files modified

- `app/layout.tsx`
- `app/page.tsx`
- `app/sitemap.ts`
- `app/robots.ts`
- `app/typing-test/typing-test-client.tsx`
- `app/typing-test/page.tsx`
- `app/blog/page.tsx`
- `app/blog/[slug]/page.tsx`
- `app/about/page.tsx`
- `app/contact/page.tsx`
- `app/privacy/page.tsx`
- `app/terms/page.tsx`
- `components/ResourcePage.tsx`
- `components/SiteFooter.tsx`
- Private route layouts and login/register metadata

## Files created

- `app/average-typing-speed/page.tsx`
- `app/what-is-a-good-wpm/page.tsx`
- `app/how-to-improve-typing-speed/page.tsx`
- `app/1-minute-test/page.tsx`
- `app/2-minute-test/page.tsx`
- `app/3-minute-test/page.tsx`
- `app/5-minute-test/page.tsx`
- `app/wpm-test/page.tsx`
- `app/typing-practice/page.tsx`
- `SEO-AUDIT.md`
- `SEO-CHANGELOG.md`

## Redirects

No existing valuable URLs were deleted or changed, so no redirects were required.

## Testing results

Successfully executed:

- `npm run build`
- `npm run lint`
- `npx tsc --noEmit`
- Local production HTTP checks for `/`, `/sitemap.xml`, `/robots.txt`, `/average-typing-speed`, `/what-is-a-good-wpm`, `/how-to-improve-typing-speed`, and all four duration test routes
- Rendered HTML checks for canonical, robots, and homepage H1 output

Not yet executed in this environment:

- Deployed-browser authentication tests
- Real-device mobile typing tests
- External Lighthouse measurement
- Structured-data Rich Results validation
- Google Search Console indexing actions

## Manual Google Search Console actions

1. Submit or revalidate `https://typepulse-umber.vercel.app/sitemap.xml`.
2. Inspect the highest-priority URLs listed in `SEO-AUDIT.md`.
3. Use URL Inspection for `/average-typing-speed`, `/what-is-a-good-wpm`, and `/how-to-improve-typing-speed`.
4. Confirm Google sees the homepage canonical and H1.
5. Check exclusions for `/dashboard`, `/history`, `/progress`, `/result`, `/login`, and `/register`.
6. Do not request indexing automatically for every URL.

## 30-day monitoring plan

- Week 1: Verify sitemap discovery, canonical selection, crawl stats, and no accidental de-indexing.
- Week 2: Compare impressions and average position for WPM, average typing speed, good WPM, and improvement queries.
- Week 3: Identify the strongest query-to-page match and improve internal links or snippets only where visible evidence supports it.
- Week 4: Compare CTR and rankings, and prioritize the pages closest to the first 20 positions for further content improvement.
