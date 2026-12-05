# Website SEO audit and implementation

Local audit refreshed: 3 December 2026. Research-source dates remain displayed on the pages. Canonical domain: https://www.topwebhostingreviews101.com/. Local project: `D:\web-hosting-reviews-main`.

**Deployment status:** the changes in this report are implemented and tested locally. They have not been published to the live domain in this task. The live snapshot below records the older deployment, not the local fixes.

## Scope and evidence

- Inspected all 52 local public pages: homepage, review directory, service-guide directory, Top 10 Hosting, the separate USA comparison, twenty company reviews, 23 service guides, comparison, compression guide, research method and author/contact page.
- Checked all 52 public page URLs over HTTPS, plus robots and sitemap. 39 pages returned HTTP 200; 13 returned HTTP 404. Snapshot: `2026-12-03T13:11:28.227Z` in `data/seo-live-audit.json`.
- The current page-by-page structure and content review is SEO-STRUCTURE-REVIEW.md. npm run seo:check checks headings, unique metadata, canonical URLs, local links, discovery paths, images and whether collection schema matches visible links.
- A separate 3 December live crawl check confirmed HTTP 200 for the homepage, robots and sitemap, an allow-all robots policy and successful requests using OpenAI, Claude and Perplexity crawler names. See research/crawl-live-check-2026-12-03.json and research/crawl-bot-header-check-2026-12-03.json. The new explicit AI rules and llms.txt index are local changes awaiting deployment.
- Checked titles, descriptions, headings, canonical URLs, internal links, image paths, structured data, HTML size, HTTP status, indexing controls, compression and cache headers.
- Ran `npm test`, including local HTTP checks. JSON-LD was parsed and checked for consistency; Google Rich Results and Search Console validation have not been run against a deployed version.

## Priority findings

| Priority | Finding on the live site / earlier local version | Implemented locally | Remaining action |
| --- | --- | --- | --- |
| Resolved | The historical 19 November snapshot returned HTTP 500 for robots/sitemap. | Both endpoints returned HTTP 200 on 3 December; the live robots policy already allows all crawlers. The local project adds explicit AI crawler permissions and a maintained llms.txt index. | Deploy the new discovery changes and recheck the public llms.txt endpoint. |
| Checked | 39 successful public pages expose canonical URLs in the current snapshot. | One clean canonical per page; known case and trailing-slash variants redirect permanently. | Confirm host-level HTTPS and www/non-www redirects after deployment. |
| Checked | Hosting reviews use published plan information and identify the limits of outside reviews and testing. | Named sources, dated offers and explicit unknowns; no invented performance tests or review-star schema. | Reverify product facts when updating prices or features. |
| High | 13 new public page URLs return HTTP 404. | All 52 pages work locally and are reachable through HTML links. | Deploy the reviewed source and rerun the live check. |
| Medium | Earlier local titles ran 50–73 characters, with repeated branding. Some descriptions were long summaries. | Unique concise titles and page-specific descriptions. This is a presentation budget, not a fixed Google ranking rule. | Monitor real search snippets after indexing. |
| Medium | Earlier local homepage embedded image bytes in HTML. | Existing images moved unchanged to cacheable files; dimensions retained, async decoding and lazy archived screenshots. The homepage now leads with provider/category search. Gzip/Brotli and Vary negotiation added. | Measure deployed Core Web Vitals; image and HTML changes alone do not establish field performance. |
| Checked | Local collection schema must match visible listings. | Visible breadcrumbs, WebSite/WebPage/CollectionPage/Organization/ItemList/BreadcrumbList data; the homepage schema now covers all 20 company cards. | Validate deployed markup and social previews. |
| Medium | Author identity and research limits were hard to assess. | Editorial attribution to top web hosting reviews., owner-provided email, About/contact and research-method pages. | Confirm any relevant qualifications and commercial relationships before adding claims. |

## Editorial presentation update

- The website includes 9 company reviews, 23 service guides and 136 FAQ answers in plain English. The 30 November guide update adds distinct search titles, descriptions, introductions, setup explanations, key terms, relevant alternatives and buying advice for all 23 guides. The directory starts with reader goals; homepage and company-page summaries use the same maintained copy. Checked product facts and historical dates pass a protected-snapshot comparison. See CONTENT-REVIEW.md and research/service-guide-content-audit-2026-11-30.json.
- Browser verification checked all 23 service guides at 1280 px and 320 px, plus the directory at 320 px: 47 checks found no document-level horizontal overflow, missing main headings or incomplete process/comparison sections. See research/service-guide-browser-2026-11-30.json.
- Standardised layout spacing across the site: shared content width and responsive gutters, consistent section/card padding, 16-pixel provider-card gaps, aligned header/footer edges, and readable section-navigation gaps. Review headers use one set of element margins instead of adding grid gaps on top. Repeated summary/status text was removed from the compact introductory panels.
- Navigation uses separate pages at /reviews, /hosting-types and the nine company URLs. Cross-page links do not append section IDs. Old company/category paths redirect permanently, and old fragment bookmarks resolve to clean page URLs in the browser. In-page links move to the requested section while retaining the clean address.
- Rewrote the homepage, all nine company summaries and assessments, guide introductions, comparison explanations, research-method and author/contact copy in simpler English. Kept dated plan facts, platform attribution and unverified global details explicit. Revised page descriptions to reflect each page’s actual content.
- The local site uses the owner-domain identity Top Web Hosting Reviews 101 and the established cobalt/teal/amber palette. The refined design uses consistent sans-serif headings, a simpler masthead, a soft blue search introduction, aligned comparison rows, a navy coverage strip and compact mobile navigation.
- Company and service-category heroes use a consistent light-blue surface with navy summaries. Company names, review labels, metadata and actions have distinct sizes and spacing. Review-directory, service-directory, comparison, compression, method and about heroes have page-specific summary panels and useful next links. The home hero has an original server/globe illustration and clearer service shortcuts. The site stays in fixed light mode, with dark sections providing contrast.
- Rebuilt the three homepage learning cards with original decorative SVG illustrations, readable linked headings, distinct descriptions, specific topic labels and aligned guide links. The illustrations explain a control panel, a publishing editor and an online store; they are not provider screenshots or product-test evidence. Hero and card styles are kept in public/hero-design.css.
- Home, company, guide and method FAQs share a navy introduction and framed answer cards. All 136 answers contain 50–60 words and use one shared source, data/faq-content.json. Each group initially shows its first answer; opening another closes the previous answer. Named native details provide that behaviour, with a JavaScript fallback for older browsers. FAQ navigation retains clean URLs. Official plan prices and scoped features were separately rechecked on 30 November; third-party feedback retains its original date.
- The provider directory combines search and service filters, clearly attributed Trustpilot snapshots and direct review/compare links. Review totals are never represented as native site reviews.
- All nine company pages now include a provider-specific editorial assessment, strengths, considerations and an explanation of the plan choices. This is interpretation of linked published features, not a claim of first-hand testing.
- The homepage lists the actual research coverage: nine providers, 26 plan tiers, 23 service guides and three review platforms. Pending global quotes remain labelled.
- Reviewed the HostingSeekers homepage, cPanel/VPS category, company-profile and comparison templates as layout references. The service tabs, research note and guide structure contain original content; competitor provider counts, verification badges and customer reviews were not imported.
- 23 separate /hosting/ URLs cover hosting, servers, email, domains, builders, security, storage, performance and professional services. Each now explains what the service is, why to choose it and three specific use cases before listing relevant companies. The 54 scenarios include practical checks rather than unsupported provider recommendations. Educational copy is dated 21 November; the original service directory retains its 20 November date, seven Hostinger additions carry 21 November, and plan/review checks have separate dates. Service options, feature questions, buying steps, FAQs and primary references remain available below.
- Category ItemList schema is limited to the providers visibly matched on that category page. Category guides link to company products without reusing shared-plan prices as specialist-product quotes.

- On 21 November, checked all 18 updated service guides in the running localhost browser at desktop width and at 320 pixels. Every guide shows three practical scenarios before the matching companies, uses a single column on narrow screens and has no document-level horizontal overflow. Guide section links scroll within the clean page URL.

### Browser verification

- Earlier browser checks covered the retained editorial pages at desktop and mobile widths, the expanded services menu, company service accordions and direct category navigation. The USA comparison and representative new company reviews were separately checked at 1440-pixel desktop and 390-pixel mobile widths; see research/usa-hosting-page-2026-12-03.json. Feature and plan tables scroll inside their own frames.
- Verified the dedicated provider filter excludes GoDaddy and Hostinger, while agency/reseller filtering includes the documented Hosting.com, Hostinger and GoDaddy services. Category links retain clean URLs. Source and price dates remain separate.
- Exercised provider search, category-tab keyboard selection, hosting-menu open/Escape behavior and native FAQ keyboard expansion. All 35 pages render a fixed light appearance with no switch. Automated checks reject appearance controls or a restored appearance event binding.
- Automated HTTP checks cover all 52 local routes. These checks describe local behavior, not deployed field performance.

- Browser-checked the current company layouts across all 35 routes at 1280px and 320px, plus five representative company pages at 768px. No document-level horizontal overflow was found. Verified single-open FAQs, section links without URL fragments and Namecheap’s exact US$26.88 first-year payment in the interactive comparison.

- Checked the plain-English version on all 35 routes at desktop and mobile widths. New company reader questions, the nine beginner glossaries and the rewritten FAQs render correctly. The protected-fact check confirms prices, plan limits, source dates, ratings and service matches are unchanged by this wording edit.

## Live deployment snapshot

| Route | HTTP | Canonical found | Observed title |
| --- | --- | --- | --- |
| / | 200 | Yes | Web Hosting Reviews, Plans &amp; Features Compared |
| /top-10-hosting | 404 | No | Page not found |
| /top-10-web-hosting-providers-in-usa | 404 | No | Page not found |
| /reviews | 200 | Yes | Web Hosting Company Reviews: Compare 9 Providers |
| /hosting-types | 200 | Yes | Hosting Guides: Find the Right Service for Your Website |
| /bigcloudy | 200 | Yes | BigCloudy Review: Hosting Plans, Features &amp; Pricing |
| /bigrock | 200 | Yes | BigRock Review: Hosting Options &amp; Buying Guide |
| /bluehost | 200 | Yes | Bluehost Review: Hosting Plans, Features &amp; Pricing |
| /dreamhost | 200 | Yes | DreamHost Review: Hosting Plans, Features &amp; Pricing |
| /godaddy | 200 | Yes | GoDaddy Review: Hosting Plans, Features &amp; Pricing |
| /hosting | 200 | Yes | Hosting.com Review: Plans, Features &amp; Pricing |
| /hostinger | 200 | Yes | Hostinger Review: Hosting Plans, Features &amp; Pricing |
| /namecheap | 200 | Yes | Namecheap Review: Shared Hosting Plans &amp; Features |
| /ultahost | 200 | Yes | UltaHost Review: Shared Hosting Plans &amp; Features |
| /compare | 200 | Yes | Compare Web Hosting Plans, Prices &amp; Features |
| /compression | 200 | Yes | Gzip &amp; Brotli in Hosting Reviews: What to Compare |
| /how-we-review | 200 | Yes | How We Research Hosting Providers &amp; Plans |
| /about | 200 | Yes | About top web hosting reviews. &amp; Contact |
| /hosting/vps | 200 | Yes | VPS Hosting Guide: Plans, Costs &amp; Provider Reviews |
| /hosting/dedicated | 200 | Yes | Dedicated Hosting Guide: Servers, Support &amp; Costs |
| /hosting/cpanel | 200 | Yes | cPanel Hosting Guide: Features, Plans &amp; Provider Reviews |
| /hosting/ecommerce | 200 | Yes | eCommerce Hosting Guide: Store Features, Support &amp; Costs |
| /hosting/shared | 200 | Yes | Shared Hosting Guide: Plan Limits, Costs &amp; Reviews |
| /hosting/wordpress | 200 | Yes | WordPress Hosting Guide: Features, Costs &amp; Reviews |
| /hosting/cloud | 200 | Yes | Cloud Hosting Guide: Scaling, Billing &amp; Provider Reviews |
| /hosting/reseller | 200 | Yes | Reseller Hosting Guide: Client Accounts, Support &amp; Costs |
| /hosting/windows | 200 | Yes | Windows Hosting Guide: Web Plans, VPS Access &amp; Costs |
| /hosting/applications | 200 | Yes | App Hosting Guide: Runtimes, Data, Support &amp; Costs |
| /hosting/gaming | 200 | Yes | Game Hosting Guide: Servers, Locations &amp; Provider Reviews |
| /hosting/email | 200 | Yes | Business Email Guide: Mailboxes, Migration &amp; Costs |
| /hosting/domains | 200 | Yes | Domain Provider Guide: Renewals, Transfers &amp; DNS |
| /hosting/builders | 200 | Yes | Website Builder Guide: Features, Costs &amp; Hosting Reviews |
| /hosting/security | 200 | Yes | Website Security Guide: Hosting Features &amp; Extra Costs |
| /hosting/professional | 200 | Yes | Website Services Guide: Scope, Ownership &amp; Fees |
| /hosting/storage | 200 | Yes | Website Backup Guide: Coverage, Restores &amp; Costs |
| /hosting/performance | 200 | Yes | CDN &amp; Performance Guide: Features, Tests &amp; Costs |
| /hosting/forex-vps | 200 | Yes | Forex VPS Guide: Setup, Connection, Support &amp; Costs |
| /hosting/seo-vps | 200 | Yes | SEO VPS Guide: Resources, IP Details &amp; Running Costs |
| /hosting/n8n-vps | 200 | Yes | n8n VPS Guide: Hosting, Maintenance, Backups &amp; Costs |
| /hosting/dmca-ignored-vps | 200 | Yes | DMCA-Ignored VPS Guide: Policies, Hosting Terms &amp; Costs |
| /hosting/magento | 200 | Yes | Magento Hosting Guide: Compatibility, Support &amp; Costs |
| /siteground | 404 | No | Page not found |
| /inmotion-hosting | 404 | No | Page not found |
| /hostgator | 404 | No | Page not found |
| /wp-engine | 404 | No | Page not found |
| /greengeeks | 404 | No | Page not found |
| /kinsta | 404 | No | Page not found |
| /scalahosting | 404 | No | Page not found |
| /liquid-web | 404 | No | Page not found |
| /cloudways | 404 | No | Page not found |
| /hostwinds | 404 | No | Page not found |
| /ionos | 404 | No | Page not found |

The 13 public routes returning HTTP 404 are not published editorial pages. Their local versions pass the structure and content checks. Existing public pages contain canonical links and structured data; that does not establish indexing or rich-result eligibility.

## Page-by-page content and search intent

The existing company content is substantial. No minimum word count, keyword-density target or unsupported “best host” ranking has been imposed. Each page has a distinct purpose and links to the sources and next comparison step.

| Route | Primary purpose | Current title | Description characters | Approx. visible words |
| --- | --- | --- | --- | --- |
| / | Compare hosting companies, understand the main choices and start a shortlist. | Web Hosting Reviews, Plans & Features Compared | 147 | 3769 |
| /top-10-hosting | Browse hosting shortlist cards and open the separate comparison that fits your website. | Top 10 Hosting: Regional Provider Shortlists | 145 | 306 |
| /top-10-web-hosting-providers-in-usa | Compare the featured and additional USA hosting providers by product, price, commitment, features and U.S. location information. | Top 10 Web Hosting Providers in USA: Plans & Reviews | 157 | 1988 |
| /reviews | Compare company features, prices and customer feedback before opening a full review. | Web Hosting Company Reviews: Plans, Features & Costs | 156 | 3112 |
| /bigcloudy | Understand BigCloudy, who it may suit, plan prices, included features and important limits. | BigCloudy Review: Hosting Plans, Features & Pricing | 145 | 4061 |
| /bigrock | Understand BigRock, who it may suit, plan prices, included features and important limits. | BigRock Review: Hosting Options & Buying Guide | 137 | 3353 |
| /bluehost | Understand Bluehost, who it may suit, plan prices, included features and important limits. | Bluehost Review: Hosting Plans, Features & Pricing | 141 | 4017 |
| /dreamhost | Understand DreamHost, who it may suit, plan prices, included features and important limits. | DreamHost Review: Hosting Plans, Features & Pricing | 151 | 3748 |
| /godaddy | Understand GoDaddy, who it may suit, plan prices, included features and important limits. | GoDaddy Review: Hosting Plans, Features & Pricing | 149 | 3751 |
| /hosting | Understand Hosting.com, who it may suit, plan prices, included features and important limits. | Hosting.com Review: Plans, Features & Pricing | 132 | 3849 |
| /hostinger | Understand Hostinger, who it may suit, plan prices, included features and important limits. | Hostinger Review: Hosting Plans, Features & Pricing | 142 | 4187 |
| /namecheap | Understand Namecheap, who it may suit, plan prices, included features and important limits. | Namecheap Review: Shared Hosting Plans & Features | 144 | 3730 |
| /ultahost | Understand UltaHost, who it may suit, plan prices, included features and important limits. | UltaHost Review: Shared Hosting Plans & Features | 154 | 3957 |
| /siteground | Understand SiteGround plans, prices, management scope, U.S. locations and buying considerations. | SiteGround Review: U.S. Hosting Plans, Features & Costs | 136 | 812 |
| /inmotion-hosting | Understand InMotion Hosting plans, prices, management scope, U.S. locations and buying considerations. | InMotion Hosting Review: U.S. Hosting Plans, Features & Costs | 141 | 834 |
| /hostgator | Understand HostGator plans, prices, management scope, U.S. locations and buying considerations. | HostGator Review: U.S. Hosting Plans, Features & Costs | 137 | 864 |
| /wp-engine | Understand WP Engine plans, prices, management scope, U.S. locations and buying considerations. | WP Engine Review: U.S. Hosting Plans, Features & Costs | 146 | 881 |
| /greengeeks | Understand GreenGeeks plans, prices, management scope, U.S. locations and buying considerations. | GreenGeeks Review: U.S. Hosting Plans, Features & Costs | 133 | 826 |
| /kinsta | Understand Kinsta plans, prices, management scope, U.S. locations and buying considerations. | Kinsta Review: U.S. Hosting Plans, Features & Costs | 141 | 897 |
| /scalahosting | Understand ScalaHosting plans, prices, management scope, U.S. locations and buying considerations. | ScalaHosting Review: U.S. Hosting Plans, Features & Costs | 135 | 886 |
| /liquid-web | Understand Liquid Web plans, prices, management scope, U.S. locations and buying considerations. | Liquid Web Review: U.S. Hosting Plans, Features & Costs | 141 | 958 |
| /cloudways | Understand Cloudways plans, prices, management scope, U.S. locations and buying considerations. | Cloudways Review: U.S. Hosting Plans, Features & Costs | 165 | 964 |
| /hostwinds | Understand Hostwinds plans, prices, management scope, U.S. locations and buying considerations. | Hostwinds Review: U.S. Hosting Plans, Features & Costs | 148 | 928 |
| /ionos | Understand IONOS plans, prices, management scope, U.S. locations and buying considerations. | IONOS Review: U.S. Hosting Plans, Features & Costs | 133 | 925 |
| /compare | Compare the same plan details, full first payment and payment period side by side. | Compare Web Hosting Plans, Prices & Features | 158 | 1219 |
| /compression | Assess compression and performance claims by the tested plan, file, delivery path and conditions. | Gzip & Brotli in Hosting Reviews: What to Compare | 148 | 660 |
| /how-we-review | Understand the sources, check dates, author and limits of the research. | How We Research Hosting Providers & Plans | 145 | 1179 |
| /about | Learn about top web hosting reviews., understand the website and find a direct way to report a possible error. | About top web hosting reviews. & Contact | 130 | 417 |
| /hosting-types | Use service-specific review criteria to compare providers, assess plan claims and build a shortlist. | Hosting Guides: Find the Right Service for Your Website | 151 | 1212 |
| /hosting/vps | Two VPS plans can look similar until you read the support details. One may leave updates and troubleshooting to you, while another includes help with those jobs. That difference affects both the price and the time you need to spend looking after the server. | VPS Hosting Guide: Plans, Costs & Provider Reviews | 147 | 1720 |
| /hosting/dedicated | With dedicated hosting, small differences in the machine or support agreement can change the value of a quote. Hardware replacement, software maintenance and backups all need a clear owner before you commit to the server. | Dedicated Hosting Guide: Servers, Support & Costs | 141 | 1520 |
| /hosting/cpanel | A familiar dashboard can make hosting easier to manage, but it does not tell you how much storage you get or what happens if you need a backup. Look at the hosting plan and its support as well as the panel itself. | cPanel Hosting Guide: Features, Plans & Provider Reviews | 130 | 1713 |
| /hosting/ecommerce | Store hosting needs a closer look than a website count or storage figure. Your platform, checkout and order data all need support. It also helps to know who you can turn to when a problem affects the shop. | eCommerce Hosting Guide: Store Features, Support & Costs | 149 | 1531 |
| /hosting/shared | Low starting prices can make shared plans look alike. The differences become clearer when you count your websites, check what they share and see which services cost extra. A plan that covers those needs is a more useful starting point than the lowest advertised rate. | Shared Hosting Guide: Plan Limits, Costs & Reviews | 134 | 1565 |
| /hosting/wordpress | WordPress plans range from a place to install the software to a service that handles more of its upkeep. The right choice depends on which maintenance jobs you are comfortable doing and which you want the host to handle. | WordPress Hosting Guide: Features, Costs & Reviews | 144 | 1544 |
| /hosting/cloud | The cloud label covers several different services. Some have a fixed monthly fee, while others charge for usage. Knowing which kind you are looking at makes it easier to understand both the hosting and the bill. | Cloud Hosting Guide: Scaling, Billing & Provider Reviews | 127 | 1542 |
| /hosting/reseller | If you look after client websites, the cheapest package may leave you with more work than expected. Account access, billing tools and the support you get from the host all affect how you run the service for your clients. | Reseller Hosting Guide: Client Accounts, Support & Costs | 144 | 1525 |
| /hosting/windows | The useful question is which features your application needs from Windows. Some projects need particular Microsoft components; others run across operating systems. Once you know the requirements, you can narrow the choice to plans that support them. | Windows Hosting Guide: Web Plans, VPS Access & Costs | 144 | 1534 |
| /hosting/applications | A template or installer can make the first deployment easier. After that, your app still needs somewhere to save data and enough room to do its daily work. Check those needs alongside the runtime and deployment tools. | App Hosting Guide: Runtimes, Data, Support & Costs | 149 | 1620 |
| /hosting/gaming | A player-slot allowance gives you a starting point, but it cannot tell you how a busy server with mods will feel. The game setup, available resources and distance from your players all deserve a closer look. | Game Hosting Guide: Servers, Locations & Provider Reviews | 145 | 1336 |
| /hosting/email | Email offers can mean staff mailboxes, marketing campaigns or messages sent by an app. Choose the service for the job you need it to do, then check the storage, access and ongoing price for your team. | Business Email Guide: Mailboxes, Migration & Costs | 139 | 1438 |
| /hosting/domains | You can buy a domain and hosting from the same company, but they have separate costs and controls. Check what the domain offer includes and how you will manage it after registration, especially when renewal or a move comes around. | Domain Provider Guide: Renewals, Transfers & DNS | 141 | 1472 |
| /hosting/builders | A polished demo is useful inspiration, but it does not tell you which features come with a paid plan. Look at what your own site needs to do, what publishing will cost and what you can take with you if you leave. | Website Builder Guide: Features, Costs & Hosting Reviews | 140 | 1496 |
| /hosting/security | A hosting feature list may put certificates, scans and malware cleanup together. They each cover different needs. It helps to know what is included and who will act if a tool reports a problem. | Website Security Guide: Hosting Features & Extra Costs | 152 | 1465 |
| /hosting/professional | Hosting companies may sell website services as well as accounts and tools. Before choosing one, look at the agreed work, the fees and what access you keep when the job ends. Clear deliverables make the quotes easier to judge. | Website Services Guide: Scope, Ownership & Fees | 139 | 1531 |
| /hosting/storage | Storage space and a complete backup service are different things. The important questions are whether all the data you need is saved and how you would get it back after a mistake or outage. | Website Backup Guide: Coverage, Restores & Costs | 142 | 1384 |
| /hosting/performance | Speed tools often appear as badges on hosting plans. To judge their value, you need to know what they do for your site, what setup is involved and how any performance results were measured. | CDN & Performance Guide: Features, Tests & Costs | 140 | 1389 |
| /hosting/forex-vps | A forex VPS offer is easier to judge when it names the terminal environment and explains its connection tests. The server specifications can help you choose hosting, but they cannot tell you what trading results to expect. | Forex VPS Guide: Setup, Connection, Support & Costs | 138 | 1706 |
| /hosting/seo-vps | The SEO label does not tell you what a VPS can run or how it will affect search rankings. Look at the actual server and the tools supplied, then decide whether those extras are useful for your work. | SEO VPS Guide: Resources, IP Details & Running Costs | 143 | 2311 |
| /hosting/n8n-vps | The main choice is how much of the n8n setup you want to look after yourself. A ready-made installation can save initial work, while updates, stored workflow data and credentials still need care over time. | n8n VPS Guide: Hosting, Maintenance, Backups & Costs | 141 | 1745 |
| /hosting/dmca-ignored-vps | When a VPS is advertised around copyright complaints, the useful details are in the agreement: who supplies it, which rules apply and how complaints are handled. Resources, support and recovery still need the same attention as on another VPS. | DMCA-Ignored VPS Guide: Policies, Hosting Terms & Costs | 145 | 1708 |
| /hosting/magento | A Magento offer needs more detail than a website count or storage allowance. Your store release, search service and extensions need to work together. Find out whether the environment and support cover that whole setup. | Magento Hosting Guide: Compatibility, Support & Costs | 146 | 1700 |

### Company-content checks

- On 21 November, reviewed all nine company pages and confirmed 26 named global plan cards across eight companies. The 30 November recheck documents 52 separately scoped product offers, 45 with advertised rates. BigRock global specifications remain unconfirmed. Each review now has company background, company facts, term-specific pricing, product offers, feature rows and support/backup responsibilities. See COMPANY-RECHECK.md for sources and corrections.
- Added seven official Hostinger services and developer tools with their own dates and category tags. The current service directory contains 246 entries; older records retain their original check dates.
- All nine company pages retain product-specific features, service categories, source findings, check dates and practical buying considerations. They now include author/method links and contextual links to other company reviews.
- BigRock current global prices and tier specifications remain unverified. Their review pages explain that limitation; regional figures have not been relabelled as global offers.
- The requested renewal-rate row remains removed from company plan tables. The visible currency code requested for removal remains absent. Global .com research scope is preserved.
- Third-party findings remain attributed. Actual customer outcomes, uptime, typical response times and performance are not established by this website’s current research.

## Local HTML delivery measurements

Local rendered HTML before the SEO changes on 19 November 2026; these are not the live site's byte sizes.

Homepage HTML: 799.4 KB before, 180.7 KB after (77.4% smaller). Gzip HTML payload: 564.1 KB before, 34.3 KB after.

**These are HTML response sizes, not whole-page transfer sizes, load times or Core Web Vitals.** Images are now separate requests and still contribute to the initial page load; repeat visits can reuse cached image files.

| Route | Earlier HTML | Current HTML | Current Gzip HTML |
| --- | --- | --- | --- |
| / | 799.4 KB | 180.7 KB | 34.3 KB |
| /top-10-hosting | New page | 93.9 KB | 22.0 KB |
| /top-10-web-hosting-providers-in-usa | New page | 134.2 KB | 27.2 KB |
| /reviews | New page | 171.4 KB | 31.1 KB |
| /bigcloudy | 91.4 KB | 159.7 KB | 34.2 KB |
| /bigrock | 86.8 KB | 138.6 KB | 31.0 KB |
| /bluehost | 397.7 KB | 161.7 KB | 34.6 KB |
| /dreamhost | 301.3 KB | 153.6 KB | 33.1 KB |
| /godaddy | 343.7 KB | 151.1 KB | 33.7 KB |
| /hosting | 88.4 KB | 155.2 KB | 34.1 KB |
| /hostinger | 87.7 KB | 162.6 KB | 34.6 KB |
| /namecheap | 301.6 KB | 153.5 KB | 33.9 KB |
| /ultahost | 374.1 KB | 156.7 KB | 34.0 KB |
| /siteground | New page | 104.1 KB | 24.1 KB |
| /inmotion-hosting | New page | 104.4 KB | 24.1 KB |
| /hostgator | New page | 103.3 KB | 24.0 KB |
| /wp-engine | New page | 103.9 KB | 24.1 KB |
| /greengeeks | New page | 104.5 KB | 24.2 KB |
| /kinsta | New page | 104.6 KB | 24.3 KB |
| /scalahosting | New page | 104.8 KB | 24.2 KB |
| /liquid-web | New page | 103.9 KB | 24.1 KB |
| /cloudways | New page | 104.8 KB | 24.3 KB |
| /hostwinds | New page | 104.5 KB | 24.2 KB |
| /ionos | New page | 105.0 KB | 24.4 KB |
| /compare | 85.7 KB | 149.5 KB | 31.4 KB |
| /compression | 74.7 KB | 95.8 KB | 22.7 KB |
| /how-we-review | New page | 98.6 KB | 23.6 KB |
| /about | New page | 91.2 KB | 21.5 KB |
| /hosting-types | New page | 123.9 KB | 29.2 KB |
| /hosting/vps | New page | 122.4 KB | 28.2 KB |
| /hosting/dedicated | New page | 113.8 KB | 26.9 KB |
| /hosting/cpanel | New page | 118.4 KB | 28.6 KB |
| /hosting/ecommerce | New page | 116.4 KB | 27.9 KB |
| /hosting/shared | New page | 116.7 KB | 28.0 KB |
| /hosting/wordpress | New page | 120.6 KB | 29.0 KB |
| /hosting/cloud | New page | 115.3 KB | 27.5 KB |
| /hosting/reseller | New page | 116.8 KB | 28.2 KB |
| /hosting/windows | New page | 112.8 KB | 27.0 KB |
| /hosting/applications | New page | 122.9 KB | 28.6 KB |
| /hosting/gaming | New page | 107.6 KB | 25.9 KB |
| /hosting/email | New page | 113.2 KB | 26.7 KB |
| /hosting/domains | New page | 115.9 KB | 26.8 KB |
| /hosting/builders | New page | 116.1 KB | 27.5 KB |
| /hosting/security | New page | 116.6 KB | 27.6 KB |
| /hosting/professional | New page | 119.3 KB | 28.0 KB |
| /hosting/storage | New page | 110.5 KB | 27.0 KB |
| /hosting/performance | New page | 112.9 KB | 27.7 KB |
| /hosting/forex-vps | New page | 113.4 KB | 27.5 KB |
| /hosting/seo-vps | New page | 120.7 KB | 29.2 KB |
| /hosting/n8n-vps | New page | 115.1 KB | 28.4 KB |
| /hosting/dmca-ignored-vps | New page | 113.1 KB | 27.1 KB |
| /hosting/magento | New page | 113.7 KB | 27.6 KB |

## Indexing and structured-data decisions

- The sitemap contains only canonical public editorial URLs. Query parameters and section fragments are excluded. A fabricated current lastmod date is not generated on each request.
- Public-page HTML permits indexing. Localhost, Vercel previews and design prototypes carry noindex protection; robots rules distinguish previews from the public domain. Missing routes return HTTP 404 with noindex and links to useful pages.
- The website’s visible name remains Top Web Hosting Reviews 101, matching the WebSite data. The canonical domain is the domain confirmed by the owner.
- Structured data describes the actual page, author, provider subject, unordered directory and visible breadcrumb. There are no Product offers, native star ratings or FAQ rich-result claims derived from third-party ratings.
- The canonical origin is configured centrally in `data/site-settings.js`. Request Host headers are not used to construct canonical or sitemap URLs.

## Remaining work before calling the public site SEO-ready

1. Deploy this reviewed local version to the existing website, including `hosting-demo.html`, the SEO modules/data and generated `public/images` files. Publishing was not performed in this task.
2. Recheck public robots/sitemap status, all 52 pages, canonical tags, public indexing headers and domain redirects. Run `npm run seo:live` and regenerate this report.
3. Confirm Search Console ownership on the exact canonical property, submit `/sitemap.xml`, and inspect representative company pages. Existing verification tags were preserved; ownership was not independently verified.
4. Use deployed PageSpeed/field data to assess LCP, INP and CLS. No Lighthouse score or search ranking is claimed by this audit.
5. Resolve BigRock global quote/specification gaps with official evidence.
6. Confirm affiliate/commercial relationships. The owner provided author and contact details but did not confirm affiliate status; no “affiliate-free” statement or unsupported disclosure has been invented. If referral links are added, document the relationship and qualify those links appropriately.
7. Review the site’s analytics/privacy explanation for its actual operation. Existing Google tags remain in place. The audit did not determine Tag Manager contents or whether analytics events are duplicated.

## Maintenance and validation

- `npm run content:refresh`: regenerate editorial HTML from provider data and guides; retain dated source facts.
- `npm test`: content, links, metadata/schema, routes, robots/sitemap, compression, redirects and static assets.
- `npm run seo:audit`: regenerate this local audit from current pages and the stored live snapshot.
- `npm run seo:live`: read-only public HTTP audit; updates the timestamped live snapshot. It does not publish or request indexing.
- Update plan facts only after a new source check. Keep titles/descriptions aligned with visible content. Preserve explicit unknowns rather than implying certainty.

## Primary references

- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Canonical URL guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Breadcrumb structured data](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb)
- [Review-snippet rules, including third-party ratings](https://developers.google.com/search/docs/appearance/structured-data/review-snippet)
- [MDN HTTP compression](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Compression)
- [MDN HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)
