const faqContent = require('./faq-content.json');
// Plan facts rechecked on 30 November 2026; feedback snapshots retain their own dates.
module.exports = {
  "checked": "2026-11-19",
  "providers": [
    {
      "id": "bigcloudy",
      "name": "BigCloudy",
      "plan": "Essential",
      "market": "Global",
      "official": "https://www.bigcloudy.com/",
      "documents": [
        [
          "Shared hosting terms and backup exclusions",
          "https://www.bigcloudy.com/terms-of-service"
        ]
      ],
      "summary": "An entry-level option for one website, with LiteSpeed and a listed Cloudflare integration. Review the backup exclusions and obtain a renewal quote before committing.",
      "overview": "BigCloudy offers shared hosting, WordPress, reseller products and server hosting. The global Essential offer is listed on its .com homepage.",
      "fit": "A personal portfolio, blog or small business website whose owner wants managed shared hosting and one mailbox. Check your current disk usage and expected growth before selecting a long billing term.",
      "tradeoff": "Essential has 20 GB NVMe storage and one mailbox. Check the global order and renewal quote; a third-party Essential listing describes a different allocation.",
      "features": [
        "1 website",
        "20 GB NVMe storage",
        "LiteSpeed web server",
        "Cloudflare integration",
        "1 email account"
      ],
      "featureNotes": [
        "Suitable for one production site; confirm any staging requirements.",
        "Allow space for the database and future uploads as well as the existing site.",
        "Ask which caching settings are enabled for your chosen application.",
        "Confirm activation, account ownership and which CDN settings you can manage.",
        "Check mailbox capacity and the price of additional addresses if your team grows."
      ],
      "prices": [
        [
          "Introductory rate",
          "US$1.79/month"
        ],
        [
          "Advertised term",
          "36 months"
        ],
        [
          "Calculated first-term base",
          "US$64.44 for 36 months"
        ],
        [
          "Renewal total",
          "Quote required"
        ]
      ],
      "priceNote": "The first-term base is US$1.79 multiplied by 36. The global card also lists bonus months; confirm eligibility, service dates, taxes and the final invoice. The crossed-out reference price is not a confirmed renewal rate.",
      "compactIntro": "US$1.79/mo · 36 months",
      "compactRenewal": "Quote required",
      "capacity": "1 site · 20 GB NVMe",
      "backup": "Daily database / weekly site; exclusions apply",
      "cautionTitle": "Confirm the backup coverage in writing",
      "caution": "The terms exclude media and email from the complimentary backup policy, while the homepage now describes JetBackup access for files, databases and email. Confirm the service and retention included with your account in writing. Keep independent copies of the data your website needs.",
      "questions": faqContent["review-bigcloudy-faq"],
      "trustpilot": {
        "url": "https://www.trustpilot.com/review/bigcloudy.com",
        "score": "4.1",
        "count": "21",
        "positive": "Individual customers describe helpful WordPress migration assistance and PHP troubleshooting.",
        "negative": "Other posts report downtime or migration problems, including a reseller-hosting complaint. The small company-wide sample cannot show how reliable Essential will be for your website."
      },
      "hostadvice": {
        "url": "https://hostadvice.com/hosting-company/bigcloudy-reviews/",
        "scope": "Expert review · Linux VPS Premium in Germany",
        "finding": "The reviewer tested a Linux VPS and recorded one first support reply after 16 minutes.",
        "limit": "That was one VPS support request. It does not show the usual waiting time or how a shared plan will perform."
      },
      "hostingseekers": {
        "url": "https://www.hostingseekers.com/company/bigcloudy-internt-services-pvt-ltd/detail",
        "scope": "Sponsored company profile and product directory",
        "finding": "The listing describes the hosting services and help with moving a site. Its Essential storage limit differs from the official global card.",
        "limit": "Use the official card for this plan’s limits. The listing’s own rating and its customer reviews are different measures."
      },
      "planChecked": "2026-11-30",
      "reviewChecked": "2026-11-19"
    },
    {
      "id": "bigrock",
      "name": "BigRock",
      "plan": "Global hosting",
      "market": "Global · quote pending",
      "official": "https://www.bigrock.com/",
      "documents": [],
      "summary": "BigRock provides hosting and related services. Current global plan entitlements and invoices need confirmation from its .com sales channel.",
      "overview": "This page covers BigRock’s global company offering. No regional plan allocation or converted local price is presented as a verified global offer.",
      "fit": "Compare the required hosting product, application support, management scope and recovery service with a written global quote.",
      "tradeoff": "A current global offer could not be verified. Obtain the plan name, term, capacity, inclusions and renewal total before purchasing.",
      "features": [],
      "featureNotes": [],
      "prices": [
        [
          "Global introductory rate",
          "Not verified"
        ],
        [
          "Global renewal rate",
          "Not verified"
        ],
        [
          "Billing term",
          "Confirm with provider"
        ],
        [
          "Full invoice",
          "Written quote required"
        ]
      ],
      "priceNote": "The .com site redirects to a regional storefront from this research location. We have removed the earlier regional prices and allocations. A current global invoice and tier specifications remain unverified.",
      "compactIntro": "Global quote required",
      "compactRenewal": "Not verified",
      "capacity": "Confirm global tier",
      "backup": "Confirm selected product",
      "cautionTitle": "Request a global plan specification",
      "caution": "Ask for the .com product name, selected currency, service location, billing term, full first and renewal payments, resource limits, email and backup coverage in writing.",
      "questions": faqContent["review-bigrock-faq"],
      "trustpilot": {
        "url": "https://www.trustpilot.com/review/www.bigrock.com",
        "score": null,
        "count": null,
        "status": "Global profile not verified",
        "positive": "A separate current .com-profile score and review count could not be verified.",
        "negative": "The previously shown regional profile score has been removed. Do not treat it as a verified global score."
      },
      "hostadvice": {
        "url": "https://gb.hostadvice.com/hosting-company/bigrock-reviews/",
        "scope": "Expert review · Linux Pro signup in the USA region",
        "finding": "The signup guide shows 60 months already selected. Choosing another payment period changed the order total.",
        "limit": "The guide used Linux Pro with a USA location. Its price and date do not confirm the full cost of a current global order."
      },
      "hostingseekers": {
        "url": "https://www.hostingseekers.com/blog/1-dollar-web-hosting-providers/",
        "scope": "Budget-hosting editorial roundup",
        "finding": "The article describes an older basic Linux offer with one website and 20 GB of storage.",
        "limit": "These older figures do not confirm what a current global plan includes. Get a current written quote."
      },
      "planChecked": "2026-11-30",
      "reviewChecked": "2026-11-19"
    },
    {
      "id": "bluehost",
      "name": "Bluehost",
      "plan": "Starter",
      "market": "Global",
      "official": "https://www.bluehost.com/web-hosting",
      "documents": [],
      "summary": "A WordPress-oriented starter plan with several site slots, a modest shared storage allowance and chat support. Check backup frequency and the renewal cost before buying.",
      "overview": "Bluehost offers shared web hosting, WordPress products and server hosting. This review covers Starter on the web-hosting page. Broader company support guides and VPS tests do not describe every feature included with Starter.",
      "fit": "A first WordPress site or a small collection of lightweight sites. Consider how much media each project will store rather than choosing solely by the maximum number of websites.",
      "tradeoff": "The site allowance is shared across a relatively small storage allocation. Starter lists weekly backups and chat support; the plan table explicitly excludes phone support.",
      "features": [
        "Up to 10 websites",
        "10 GB NVMe storage",
        "Managed WordPress updates",
        "Weekly website backups",
        "CDN included"
      ],
      "featureNotes": [
        "Size the combined workload rather than treating every slot as a separate resource allocation.",
        "Check your upload library and database sizes before moving multiple sites.",
        "Clarify responsibility for theme and plugin updates and compatibility checks.",
        "Ask how many restore points are available and how to recover a single site.",
        "Confirm that it is active for the domain and check its cache settings."
      ],
      "prices": [
        [
          "Introductory rate",
          "US$4.24/month"
        ],
        [
          "Offer term",
          "12 months"
        ],
        [
          "Calculated first-term base",
          "US$50.88"
        ],
        [
          "Advertised renewal rate",
          "US$13.79/month"
        ]
      ],
      "priceNote": "The first-term base is $4.24 × 12. The page states that VAT/GST is excluded. Domain renewals, email after a trial and optional services may add to the bill; confirm the complete renewal term and total in the cart.",
      "compactIntro": "US$4.24/mo · 12 months",
      "compactRenewal": "US$13.79/mo advertised",
      "capacity": "10 sites · 10 GB NVMe",
      "backup": "Weekly website backups",
      "cautionTitle": "Starter support is through chat",
      "caution": "The Starter feature table lists 24/7 chat and says phone support is not included. If phone access is essential to your business, compare the support entitlement of the specific higher tier you are considering.",
      "questions": faqContent["review-bluehost-faq"],
      "trustpilot": {
        "url": "https://www.trustpilot.com/review/www.bluehost.com",
        "score": "4.4",
        "count": "32,356",
        "positive": "Trustpilot’s summary of reviews highlights patient help with website setup, migration and technical problems.",
        "negative": "It also mentions outages, difficulty reaching support during busy periods and unwanted subscription charges. These are company-wide reports."
      },
      "hostadvice": {
        "url": "https://hostadvice.com/hosting-company/blue-host-reviews/",
        "scope": "Expert review · managed WordPress and self-managed VPS",
        "finding": "The reviewer explains the dashboard and found a paid Domain Privacy option already selected during WordPress signup.",
        "limit": "Check extra services in your own order. The article’s VPS tests do not tell us how Starter will perform."
      },
      "hostingseekers": {
        "url": "https://www.hostingseekers.com/blog/hostinger-vs-bluehost-difference/",
        "scope": "Company and product comparison",
        "finding": "The article compares WordPress website tools and the main types of hosting the two companies sell.",
        "limit": "Its starting prices differ from the offer shown here. Use the named plan’s table to check current support and backups."
      },
      "planChecked": "2026-11-30",
      "reviewChecked": "2026-11-19"
    },
    {
      "id": "dreamhost",
      "name": "DreamHost",
      "plan": "Web Hosting Launch",
      "market": "Global",
      "official": "https://www.dreamhost.com/hosting/web-hosting/",
      "documents": [
        [
          "Web Hosting overview and email policy",
          "https://help.dreamhost.com/hc/en-us/articles/41728738370068-Web-Hosting-overview"
        ],
        [
          "Current service and refund terms",
          "https://www.dreamhost.com/legal/terms-of-service/"
        ]
      ],
      "summary": "A shared hosting option for several small sites, with daily backups and a four-year promotional commitment. Budget for email after its introductory period.",
      "overview": "DreamHost sells shared hosting, managed WordPress and server products. Web Hosting Launch is a shared plan, separate from DreamPress. Results from DreamPress Pro or an older VPS product should not be read as Launch performance results.",
      "fit": "A creator or small business managing several modest sites. Evaluate the combined storage and maintenance workload before using every available website slot.",
      "tradeoff": "The displayed promotion requires four years paid upfront, while the email offer lasts only three months. The website allowance remains subject to shared storage and resource limits.",
      "features": [
        "Up to 25 websites",
        "25 GB NVMe storage",
        "Daily automated backups",
        "Unmetered bandwidth",
        "SSL certificates included"
      ],
      "featureNotes": [
        "Check the needs of the whole portfolio before migrating several projects.",
        "Allow headroom for new uploads and database growth.",
        "Confirm shared-plan retention and the process for restoring the required site.",
        "Resource and acceptable-use limits still matter for busy applications.",
        "Verify HTTPS after each domain is connected or migrated."
      ],
      "prices": [
        [
          "Introductory rate",
          "US$1.79/month"
        ],
        [
          "Offer term",
          "48 months"
        ],
        [
          "Calculated first-term base",
          "US$85.92"
        ],
        [
          "Advertised renewal rate",
          "US$7.99/month after four years"
        ]
      ],
      "priceNote": "The displayed Black Friday offer is US$1.79 multiplied by 48 months, giving a US$85.92 base before taxes or extras. The sale is advertised through 30 November 2026. Professional Email is billed separately after three free months; confirm the final order and renewal period.",
      "compactIntro": "US$1.79/mo · 48 months",
      "compactRenewal": "US$7.99/mo after four years",
      "capacity": "25 sites · 25 GB NVMe",
      "backup": "Daily automated backups",
      "cautionTitle": "Email and refund terms need a separate check",
      "caution": "The current website-hosting terms specify a 30-day cancellation/refund window for eligible services, with exclusions. Older articles still mention 97 days. Read the current terms and the email continuation policy before paying.",
      "questions": faqContent["review-dreamhost-faq"],
      "trustpilot": {
        "url": "https://www.trustpilot.com/review/www.dreamhost.com",
        "score": "4.6",
        "count": "8,316",
        "positive": "Trustpilot’s summary of reviews describes helpful technical guidance, clear communication and responsive staff.",
        "negative": "It also records reports of downtime and slower assistance with urgent faults. The profile spans DreamHost services, not only Launch."
      },
      "hostadvice": {
        "url": "https://hostadvice.com/hosting-company/dreamhost-reviews/",
        "scope": "Expert review · DreamPress Pro and a previous VPS lineup",
        "finding": "The review keeps its DreamPress tests separate from results for an older VPS range.",
        "limit": "Those are different services from Launch. Use the guide for background, rather than treating those results as Launch speed tests."
      },
      "hostingseekers": {
        "url": "https://www.hostingseekers.com/blog/bluehost-alternatives-and-competitors/",
        "scope": "Alternatives roundup · DreamHost section",
        "finding": "The article lists DreamHost as a WordPress option and discusses refunds.",
        "limit": "Its 97-day refund figure differs from the current terms. The checked terms allow 30 days for eligible website-hosting purchases."
      },
      "planChecked": "2026-11-30",
      "reviewChecked": "2026-11-19"
    },
    {
      "id": "godaddy",
      "name": "GoDaddy",
      "plan": "Economy",
      "market": "Global",
      "official": "https://www.godaddy.com/hosting/web-hosting",
      "documents": [],
      "summary": "A one-site hosting plan with cPanel and listed Node.js support. Compare the three-year commitment, renewal quote and SSL options as part of the full running cost.",
      "overview": "GoDaddy offers domains, websites, email and several types of hosting. This review covers Economy web hosting on the page. Its Managed WordPress and website-builder subscriptions are separate products with different management tools.",
      "fit": "A single business website whose owner wants cPanel, or a small application that matches the plan’s supported runtime and resource limits. Confirm the deployment process before paying for a long term.",
      "tradeoff": "The promotional rate requires a three-year term. The plan card advertises a one-year SSL certificate, while the same page describes AutoSSL as an included alternative; confirm the setup available to your account.",
      "features": [
        "1 website",
        "25 GB NVMe storage",
        "cPanel dashboard",
        "Node.js support listed",
        "Automatic daily account backups"
      ],
      "featureNotes": [
        "Use a separate plan or suitable higher tier if you need distinct production sites.",
        "Include uploads and databases when estimating your capacity.",
        "Check which tasks you can manage yourself and which require support.",
        "Confirm framework, build, memory and process limits for the application.",
        "The product page describes recovering the entire account from the previous day."
      ],
      "prices": [
        [
          "Introductory rate",
          "US$5.99/month"
        ],
        [
          "Offer term",
          "36 months"
        ],
        [
          "Calculated first-term base",
          "US$215.64"
        ],
        [
          "Renewal total",
          "Quote required"
        ]
      ],
      "priceNote": "The base is $5.99 × 36, before applicable taxes or extras. The crossed-out $11.99 is not treated here as a confirmed renewal quote. Review domain, email, security trials and any paid certificate selections in the cart.",
      "compactIntro": "US$5.99/mo · 36 months",
      "compactRenewal": "Quote required",
      "capacity": "1 site · 25 GB NVMe",
      "backup": "Daily account rollback advertised",
      "cautionTitle": "Confirm the SSL option after the first year",
      "caution": "The Economy card lists a one-year SSL certificate. The page’s AutoSSL FAQ also describes free, automatically renewed domain-validation certificates for current hosting accounts. Check eligibility and configuration rather than assuming a paid certificate is compulsory.",
      "questions": faqContent["review-godaddy-faq"],
      "trustpilot": {
        "url": "https://www.trustpilot.com/review/www.godaddy.com",
        "score": "4.4",
        "count": "145,647",
        "positive": "Trustpilot’s summary of reviews highlights knowledgeable representatives and assistance with setup and technical issues.",
        "negative": "It also describes phone-system delays, waiting times and billing concerns. Domain and other product experiences contribute to this company-wide score."
      },
      "hostadvice": {
        "url": "https://hostadvice.com/hosting-company/godaddy-reviews/",
        "scope": "Expert walkthrough · Managed WordPress Deluxe",
        "finding": "The reviewer bought Managed WordPress Deluxe and looked at signup, the dashboard and hosting controls.",
        "limit": "Deluxe WordPress is a different service from Economy web hosting. This guide does not test Economy’s speed or time online."
      },
      "hostingseekers": {
        "url": "https://www.hostingseekers.com/blog/namecheap-vs-godaddy/",
        "scope": "Domain and hosting comparison",
        "finding": "The article compares domains, shared hosting and WordPress services at both companies.",
        "limit": "The prices are from the article’s own check date. Compare the current global product and payment period, and keep domain costs separate."
      },
      "planChecked": "2026-11-30",
      "reviewChecked": "2026-11-19"
    },
    {
      "id": "hosting",
      "name": "Hosting.com",
      "plan": "Starter",
      "market": "Global",
      "official": "https://hosting.com/hosting/",
      "documents": [
        [
          "Current package and control-panel matrix",
          "https://hosting.com/package-comparison/"
        ],
        [
          "Current one-year promotional prices",
          "https://hosting.com/black-friday/"
        ]
      ],
      "summary": "A shared plan for a small collection of sites using the Hosting Panel. Confirm the control panel, migration scope and current checkout price before ordering.",
      "overview": "Hosting.com provides shared hosting and server products, with company history that includes the A2 Hosting brand. This review covers Starter using the Hosting Panel. cPanel Starter and historical A2 Turbo plans are different offers.",
      "fit": "A site owner moving several small projects into one account who wants managed migration assistance. Review total storage and panel compatibility before requesting a transfer.",
      "tradeoff": "The current package matrix identifies the Hosting Panel as the standard interface. Anyone expecting cPanel should select that product explicitly. Confirm a current price for the selected panel and billing term.",
      "features": [
        "Up to 5 websites",
        "15 GB NVMe storage",
        "Daily backups",
        "SSL certificate included",
        "Managed migration included"
      ],
      "featureNotes": [
        "Add up the requirements of all projects before moving them together.",
        "Keep capacity for databases and new content as well as existing files.",
        "Ask for the retention period and file/database recovery procedure.",
        "Verify certificate activation after changing the domain’s DNS.",
        "Confirm coverage for each site, mailbox and configuration you need transferred."
      ],
      "prices": [
        [
          "Advertised introductory rate",
          "US$1.49/month"
        ],
        [
          "Offer term",
          "12 months"
        ],
        [
          "Published upfront bill",
          "US$17.88"
        ],
        [
          "Advertised renewal rate",
          "US$13.99/month"
        ]
      ],
      "priceNote": "The one-year promotional Starter card explicitly states a US$17.88 first payment and US$13.99 monthly renewal. The promotion says Marketing Suite is automatically added in checkout; inspect its cost and terms before paying.",
      "compactIntro": "US$1.49/mo · 12 months",
      "compactRenewal": "US$13.99/mo advertised",
      "capacity": "5 sites · 15 GB NVMe",
      "backup": "Daily; confirm retention",
      "cautionTitle": "Choose the panel before comparing prices",
      "caution": "The official matrix lists the Hosting Panel for the reviewed Starter package and points cPanel/Plesk buyers to separate products. Staging is listed on Pro. Confirm the exact package and how you will preview changes before migrating.",
      "questions": faqContent["review-hosting-faq"],
      "trustpilot": {
        "url": "https://www.trustpilot.com/review/hosting.com",
        "score": "4.8",
        "count": "7,332",
        "positive": "Trustpilot’s summary of reviews highlights helpful technical staff, migration experiences and prompt assistance.",
        "negative": "It also mentions lengthy ticket resolutions, automated-chat frustration and price changes. The profile includes customers referring to the former A2 brand."
      },
      "hostadvice": {
        "url": "https://hostadvice.com/hosting-company/hosting-com-reviews/hosting-com-cpanel-hosting-review/",
        "scope": "Expert review · cPanel Pro",
        "finding": "The reviewer chose cPanel Pro and described signup and account setup.",
        "limit": "Its cPanel Starter allows one website. Hosting Panel Starter is a different product, so check the panel and plan name before comparing prices."
      },
      "hostingseekers": {
        "url": "https://www.hostingseekers.com/blog/bluehost-alternatives-and-competitors/",
        "scope": "Alternatives roundup · A2 Hosting section",
        "finding": "The article covers older A 2 Turbo plans and their LiteSpeed and caching tools.",
        "limit": "That is background on an older product range. It does not show which Turbo features or speeds come with today’s Starter plan."
      },
      "planChecked": "2026-11-30",
      "reviewChecked": "2026-11-19"
    },
    {
      "id": "hostinger",
      "name": "Hostinger",
      "plan": "Premium",
      "market": "Global",
      "official": "https://www.hostinger.com/web-hosting",
      "documents": [],
      "summary": "A global website-hosting offer for up to three websites, with SSD storage and weekly backups. Compare the four-year upfront payment with its higher renewal rate.",
      "overview": "Hostinger’s global web-hosting page lists Premium, Unlimited and Cloud Startup. VPS, web-app and automation products have separate pricing and resource models.",
      "fit": "A portfolio or a few small business sites when a four-year prepaid term and weekly recovery points fit the project.",
      "tradeoff": "The introductory rate requires 48 months paid upfront. Weekly recovery points can leave several days of recent changes unprotected, so consider how frequently the site will change.",
      "features": [
        "3 websites",
        "20 GB SSD storage",
        "Weekly backups",
        "First-year domain offer",
        "2 mailboxes/site free for one year"
      ],
      "featureNotes": [
        "Plan combined resource use across the three sites.",
        "Premium lists SSD; the higher tiers list NVMe.",
        "Keep separate copies of recent changes.",
        "Check domain eligibility and the later renewal.",
        "Budget for email after the first year."
      ],
      "prices": [
        [
          "Introductory rate",
          "US$1.99/month"
        ],
        [
          "Published upfront bill",
          "US$95.52 for 48 months"
        ],
        [
          "Advertised renewal rate",
          "US$10.99/month"
        ],
        [
          "Calculated renewal base",
          "US$527.52 for 48 months"
        ]
      ],
      "priceNote": "The global offer specifies 48 months paid upfront and renewal for the same term. US$10.99 multiplied by 48 gives a US$527.52 renewal base before applicable taxes and separately renewed services. Confirm the final order.",
      "compactIntro": "US$1.99/mo · 48 months",
      "compactRenewal": "US$10.99/mo · same 48-month term",
      "capacity": "3 sites · 20 GB SSD",
      "backup": "Weekly backups",
      "cautionTitle": "Choose backup frequency around your content",
      "caution": "Premium lists weekly backups. Match recovery frequency to how often your website changes, and check a restore before relying on the service.",
      "questions": faqContent["review-hostinger-faq"],
      "trustpilot": {
        "url": "https://www.trustpilot.com/review/hostinger.com",
        "score": "4.6",
        "count": "74,239",
        "positive": "Trustpilot’s summary of reviews highlights an approachable interface and useful technical assistance.",
        "negative": "It also mentions difficulty reaching a person through automated chat and delays with billing, migration or account changes. The score spans products and markets."
      },
      "hostadvice": {
        "url": "https://hostadvice.com/hosting-company/hostinger-reviews/",
        "scope": "Expert review · larger shared configuration and KVM VPS tiers",
        "finding": "The review tested a larger shared setup with 100 GB of storage and separate KVM 1,2 and 4 servers.",
        "limit": "Those tests cover different plans from the global 20 GB Premium offer. They cannot tell us how this exact plan will run your site."
      },
      "planChecked": "2026-11-30",
      "reviewChecked": "2026-11-19"
    },
    {
      "id": "namecheap",
      "name": "Namecheap",
      "plan": "Stellar",
      "market": "Global",
      "official": "https://www.namecheap.com/hosting/shared/",
      "documents": [],
      "summary": "A cPanel shared plan for a few small sites with included mailboxes. Its entry-tier backup policy and the difference between a trial, a promotion and standard pricing need careful review.",
      "overview": "Namecheap sells domains, shared hosting, managed WordPress and server products. Stellar is shared hosting with cPanel, separate from its EasyWP managed WordPress service. Registrar feedback is useful company context, but does not measure hosting performance.",
      "fit": "An owner managing a few lightweight sites who prefers cPanel and can maintain independent backups. Check the combined disk usage rather than treating each site as a separate storage allocation.",
      "tradeoff": "Stellar’s internal backups are best effort. The AutoBackup feature advertised for Stellar Plus and Stellar Business should not be assumed to be included on the entry plan.",
      "features": [
        "Up to 3 websites",
        "20 GB SSD storage",
        "30 email accounts",
        "Unmetered bandwidth",
        "cPanel dashboard"
      ],
      "featureNotes": [
        "Check how domains, subdomains and separate installations are counted.",
        "Estimate the storage used by sites, databases and mail together.",
        "Confirm mailbox storage and sending limits for your business needs.",
        "CPU, memory, inode and acceptable-use limits still apply.",
        "Confirm migration eligibility if moving from another cPanel provider."
      ],
      "prices": [
        [
          "Advertised first-year payment",
          "US$26.88 for 12 months"
        ],
        [
          "Advertised promotional equivalent",
          "US$2.28/month"
        ],
        [
          "Standard one-month price",
          "US$5.88"
        ],
        [
          "Standard one-year price",
          "US$55.88"
        ],
        [
          "Standard two-year price",
          "US$102.88"
        ]
      ],
      "priceNote": "The selected US yearly Stellar card states US$26.88 for the first year. Its US$2.28 monthly label does not multiply to that amount. Use the displayed annual payment, then confirm taxes, any coupon and the current renewal invoice in checkout. A separate Black Friday coupon is advertised; its final checkout price is unverified. The sale terms exclude purchases at the sale price from the usual hosting money-back guarantee.",
      "compactIntro": "US$2.28/mo label · US$26.88 first year",
      "compactRenewal": "US$55.88 standard annual price; verify renewal",
      "capacity": "3 sites · 20 GB SSD",
      "backup": "Best-effort internal backups",
      "cautionTitle": "Use your own backup schedule on Stellar",
      "caution": "Namecheap says Stellar internal backups are ideally taken twice a week, without a guarantee. Its cPanel AutoBackup tool is listed on Stellar Plus and Business. Compare the cost of reliable recovery alongside the hosting subscription.",
      "questions": faqContent["review-namecheap-faq"],
      "trustpilot": {
        "url": "https://www.trustpilot.com/review/www.namecheap.com",
        "score": "4.2",
        "count": "22,260",
        "positive": "Trustpilot’s summary of reviews highlights helpful support, managing domains and billing or refund assistance.",
        "negative": "It also mentions difficult migrations, configuration problems and frustrating support interactions. Domain customers contribute to the company-wide score."
      },
      "hostadvice": {
        "url": "https://ca.hostadvice.com/hosting-company/namecheap-reviews/",
        "scope": "Expert review · Stellar signup walkthrough",
        "finding": "The reviewer chose Stellar to describe buying the basic plan and setting it up.",
        "limit": "The article shows Canadian-dollar prices and covers several products. Check the current official plan, trial and payment period for your own order."
      },
      "hostingseekers": {
        "url": "https://www.hostingseekers.com/blog/namecheap-vs-godaddy/",
        "scope": "Domain, shared-hosting and WordPress comparison",
        "finding": "The article explains the difference between domain services, shared hosting and managed WordPress.",
        "limit": "Its price examples were checked at a different time. Compare the same product and payment period, rather than a general company starting price."
      },
      "planChecked": "2026-11-30",
      "reviewChecked": "2026-11-19"
    },
    {
      "id": "ultahost",
      "name": "UltaHost",
      "plan": "Shared Starter",
      "market": "Global",
      "official": "https://ultahost.com/shared-hosting",
      "documents": [],
      "summary": "A one-domain shared plan with NVMe storage and daily account backups. Confirm the initial term, restore history and selected location before choosing the offer.",
      "overview": "UltaHost sells shared hosting alongside VPS, dedicated and specialist products. This review focuses on Shared Starter. A review of its VPS infrastructure or a company-wide expansion announcement cannot establish the resources or location available on this shared tier.",
      "fit": "A single website whose owner wants an included SSL certificate and advertised account backups. Check the migration process, account limits and restore procedure before moving a working site.",
      "tradeoff": "The listing identifies a two-year renewal term, but the exact initial bill still needs confirmation in checkout. Backup retention is described as multiple recovery points without a precise duration on the checked page.",
      "features": [
        "1 domain",
        "30 GB NVMe SSD",
        "Unlimited bandwidth, terms apply",
        "Daily account backups",
        "SSL certificate included"
      ],
      "featureNotes": [
        "Confirm whether a separate staging site or subdomain meets your workflow.",
        "Check whether mailbox or backup usage counts towards the storage allowance.",
        "Ask about CPU, memory and acceptable-use restrictions for sustained traffic.",
        "Confirm the retention window and how to recover individual files or databases.",
        "Verify issuance after migration and the process for automatic renewal."
      ],
      "prices": [
        [
          "Advertised introductory rate",
          "US$2.75/month"
        ],
        [
          "Initial term and upfront bill",
          "Confirm at checkout"
        ],
        [
          "Advertised renewal rate",
          "US$3.44/month for 24 months"
        ],
        [
          "Calculated renewal base",
          "US$82.56 for 24 months"
        ]
      ],
      "priceNote": "The renewal base is $3.44 × 24, before applicable taxes or extras. The checked card identifies a two-year renewal, while the page offers several initial billing choices. Confirm the initial period, discount and total before paying.",
      "compactIntro": "US$2.75/mo · confirm initial term",
      "compactRenewal": "US$3.44/mo · 24-month renewal",
      "capacity": "1 domain · 30 GB NVMe",
      "backup": "Daily; exact retention not specified",
      "cautionTitle": "Ask for the backup retention period",
      "caution": "The shared-hosting page says accounts are backed up daily with multiple recovery points. It does not specify a precise retention duration in that description. Get the restore window and recovery procedure for Shared Starter in writing.",
      "questions": faqContent["review-ultahost-faq"],
      "trustpilot": {
        "url": "https://www.trustpilot.com/review/ultahost.com",
        "score": "3.7",
        "count": "1,954",
        "positive": "Trustpilot’s summary of reviews describes helpful technicians and positive hosting experiences.",
        "negative": "It also mentions downtime, problems taking a long time to fix, account issues and billing concerns. Several visible reviews concern VPS or dedicated services rather than Shared Starter."
      },
      "hostadvice": {
        "url": "https://au.hostadvice.com/hosting-company/ultahost-reviews/",
        "scope": "Expert review · Linux VPS Business and web hosting",
        "finding": "The reviewer used Linux VPS Business in Frankfurt and also monitored a hosted website.",
        "limit": "The shared website plan is not named as Shared Starter. These results do not test the exact entry plan compared here."
      },
      "hostingseekers": {
        "url": "https://www.hostingseekers.com/blog/ultahost-the-fastest-growing-web-hosting-provider/",
        "scope": "Business news · updated 6 October 2023",
        "finding": "The older report describes new server locations in Mumbai and parts of the USA.",
        "limit": "This is company news from 2023. Ask which location is available for the plan you want; the report is not a Shared Starter speed test."
      },
      "planChecked": "2026-11-30",
      "reviewChecked": "2026-11-19"
    }
  ]
};
