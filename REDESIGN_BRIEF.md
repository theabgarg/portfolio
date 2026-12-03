# Portfolio redesign brief — theabgarg.com

Context for Claude Code. Read this whole file before changing anything.

## Who I am and what the site must do

I'm Abhishek Garg, a frontend engineer (~5 years) building real-time trading UIs at SMC Global Securities
(React, TypeScript, WebSockets, Web Workers, TradingView charts). I also write Go.

The site has one job: within 10 seconds, a hiring manager should know
1. I'm a **real-time / high-frequency frontend specialist**, and
2. they can **see proof**: live demos, public code with numbers, and technical writing.

Positioning line (draft): "Frontend engineer building real-time trading interfaces — React, TypeScript, Web Workers."

## What's wrong with the current site (from a review)

- The GitHub contributions section has a heading but renders nothing.
- The tech stack lists every item twice.
- "Let's connect" appears twice, with a repeated LinkedIn link.
- The blog (blog.theabgarg.com) isn't featured. No post titles appear on the homepage.
- The resume link points to Google Drive. Replace it with a PDF served from the site, e.g. `/resume.pdf`.
- The meta description ("high-performance web applications") doesn't match the About section ("financial applications and trading platforms").
- The projects section lists company work (the trading platform, the influencer platform) with no public link or demo. A visitor can't verify any of it.

## Target structure (homepage, in this order)

1. **Hero**: name, the positioning line, links (GitHub, LinkedIn, email, resume PDF). No tech-stack carousel.
2. **Featured writing**: "From Lag to Liquid: How We Unclogged Our Real-Time App with Web Workers" first, then other posts.
   Pull titles, dates and URLs from the blog (RSS or a static list).
3. **Projects**: 3–4 cards, only things with a public link. Each card has a one-line pitch, a real number
   (stars, weekly npm downloads, msgs/sec), and links to the repo and live demo.
   - minifyimg (npm)
   - accessibility widget (npm)
   - Go market-data aggregator
   - PR preview environments pipeline
   - (planned) open-source real-time order-book / Web Worker streaming library with a live demo
4. **Experience**: short. Company, role, dates, and one or two lines with the best number for each role.
   The full detail lives in the resume.
5. **Contact**: one line, one email link.

## Signature element

Add one small live demo on the homepage that proves the niche, e.g. a fake order book or ticker
streaming a few thousand updates/sec through a Web Worker, with an on-screen FPS / main-thread meter
and a toggle for "worker on / off". It should stay smooth on a mid-range phone and respect `prefers-reduced-motion`.

## Constraints

- Keep the existing framework (Next.js). Don't add heavy dependencies.
- Performance is part of the pitch: target Lighthouse 95+ on mobile and a small JS bundle. Lazy-load the demo.
- Accessible: semantic HTML, keyboard navigation, visible focus, good contrast.
- Correct metadata: title, description, Open Graph image, canonical URL.
- No invented numbers anywhere. Use `TODO` placeholders where I still need to supply a real figure.

## How to work

1. First, explore the repo and summarize the current structure. Propose a plan and wait for my OK.
2. Fix the bugs listed above first, in a separate commit.
3. Then restructure section by section. Run the dev server and check each change.
4. Finish with a Lighthouse run and a list of remaining TODOs (numbers or links I need to provide).
