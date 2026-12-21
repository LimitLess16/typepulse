# SEO Audit

## Summary

TypePulse was audited in the local repository and with the production build. The main issues found were:

- Sitemap and robots output used inconsistent fallback domains and the sitemap could include private or non-indexable pages in future changes.
- Page-level metadata was incomplete or missing on several public and private routes.
- The homepage introduced its call to action after descriptive content rather than presenting the typing test immediately.
- Search-focused content existed mainly under `/blog/*`, while the highest-priority keyword clusters lacked dedicated canonical resources.
- Private account, dashboard, result, and progress routes were not explicitly marked `noindex`.
- The typing test did not fully expose gross WPM, net WPM, delete count, and clear result guidance.
- Existing article URLs contain several overlapping WPM topics, creating potential cannibalization that should be consolidated with internal links and Search Console monitoring rather than deleted.

## Route inventory

### Public indexable routes

- `/`
- `/typing-test`
- `/1-minute-test`
- `/2-minute-test`
- `/3-minute-test`
- `/5-minute-test`
- `/wpm-test`
- `/typing-practice`
- `/average-typing-speed`
- `/what-is-a-good-wpm`
- `/how-to-improve-typing-speed`
- `/blog`
- `/about`
- `/contact`
- `/privacy`
- `/terms`
- Existing `/blog/[slug]` articles

### Private or personalized routes

- `/dashboard`
- `/history`
- `/progress`
- `/leaderboard`
- `/result`
- `/login`
- `/register`

These routes are disallowed in `robots.txt` and marked `noindex, nofollow` where metadata can be emitted.

## Keyword-to-page mapping

| Keyword cluster | Canonical page |
|---|---|
| Free typing test, typing speed test | `/` and `/typing-test` |
| Average typing speed, average WPM, average words per minute | `/average-typing-speed` |
| What is a good WPM, is 60/80/98/100/120 WPM good | `/what-is-a-good-wpm` |
| How to improve typing speed | `/how-to-improve-typing-speed` |
| 1/2/3/5-minute typing tests | Corresponding duration URLs |
| WPM calculator and online WPM test | `/wpm-test` |
| Typing practice | `/typing-practice` |

## HTTP and crawl findings

- The public routes checked returned HTTP 200.
- `/robots.txt` and `/sitemap.xml` return correct content types.
- Canonical metadata is rendered in server HTML for public pages.
- Private routes return `noindex, nofollow`.
- No forced localhost canonical is generated.
- The sitemap now uses only `https://typepulse-umber.vercel.app` and contains public indexable routes.

## Accessibility and UX findings

- The typing interface is keyboard-operable and provides visible metric cards.
- Mobile keyboard input remains supported through the textarea.
- Theme behavior has a dark-mode variant and the test container has focus styling.
- Private account routes should not be linked as SEO landing pages.

## Performance findings

No external Lighthouse run was available in this environment. The production build completed, and Next.js prerendered the important public routes.

## Remaining manual problems

- Confirm the live domain and DNS configuration in Vercel.
- Verify the actual Firebase sign-in and registration flows in a deployed browser session.
- Run Lighthouse and a real mobile typing test after deployment.
- Request removal or merging of historical duplicate article URLs only after confirming their Search Console and backlink value.
- Replace the placeholder or unverified owner identity details if a legal or organization identity is introduced.

## Highest-priority URLs to inspect in Google Search Console

1. `/`
2. `/typing-test`
3. `/average-typing-speed`
4. `/what-is-a-good-wpm`
5. `/how-to-improve-typing-speed`
6. `/blog/what-is-a-good-wpm`
7. `/blog/typing-speed-test-guide`
8. `/blog/how-to-improve-typing-speed`
9. `/1-minute-test`
10. `/5-minute-test`

