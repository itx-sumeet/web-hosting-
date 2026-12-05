const faqContent = require('./faq-content.json');
module.exports = {
  "windows": {
    "label": "Windows hosting",
    "short": "Windows",
    "icon": "server",
    "section": "hosting",
    "aliases": [
      "windows",
      "windows vps",
      "asp.net",
      "plesk"
    ],
    "description": "Do you need Windows hosting? Learn when it helps, how shared plans and Windows VPS differ, and which software, licences and support to check.",
    "summary": "Hosting for websites or apps that need Windows Server software.",
    "intro": [
      "Windows hosting runs Windows Server, an operating system used by some websites and business apps. You can buy a shared Windows account or a virtual server, depending on the control you need.",
      "Choose it because your app needs it. Using a Windows laptop does not mean your website needs a Windows server. Check the app’s software versions, paid licences and the work the provider will handle."
    ],
    "variants": [
      [
        "Windows shared hosting",
        "The provider runs the server, while you manage a hosting account. Check supported app software, database access and the controls included with the plan."
      ],
      [
        "Windows VPS",
        "You get a separate virtual server space running Windows. It may give more access and control, but someone must maintain its software, security and backups."
      ],
      [
        "Managed Windows services",
        "The provider handles the Windows tasks named in the agreement. Ask whether this includes the operating system, control panel, database and your own app."
      ]
    ],
    "criteria": [
      [
        "App support",
        "The server must support the software your app uses.",
        "Which Windows, framework and database versions are supported?"
      ],
      [
        "Licence charges",
        "Windows and other software can add paid licences.",
        "Which licences are included in the full price?"
      ],
      [
        "Access and support",
        "More control can mean more work for your team.",
        "What can I change, and which tasks does the provider handle?"
      ],
      [
        "Backups",
        "Your app needs saved copies of files, settings and data.",
        "What is copied, and how do I restore the app?"
      ]
    ],
    "checklist": [
      "Decide whether you need Windows web hosting for a website or a Windows VPS for a supported desktop program.",
      "Choose a shared account or a server with enough control.",
      "Confirm licences, access, support and the full cost.",
      "Test the app and a backup restore before moving fully."
    ],
    "faq": faqContent["category-windows-faq"],
    "sources": [
      [
        "BigCloudy Windows VPS",
        "https://www.bigcloudy.com/windows-vps-hosting"
      ],
      [
        "GoDaddy VPS operating systems",
        "https://www.godaddy.com/en/hosting/vps-hosting"
      ],
      [
        "UltaHost Windows hosting",
        "https://ultahost.com/windows-hosting"
      ]
    ],
    "checked": "2026-11-20"
  },
  "applications": {
    "label": "Applications and automation",
    "short": "Application",
    "icon": "document",
    "section": "hosting",
    "aliases": [
      "applications",
      "node.js",
      "nodejs",
      "laravel",
      "django",
      "docker",
      "n8n",
      "openclaw",
      "ai hosting",
      "agents"
    ],
    "description": "Where should you host a web app or automation workflow? Learn about app hosting, VPS setups, runtime requirements, data storage and usage costs.",
    "summary": "Services for running web apps, background tasks and tools that carry out repeated jobs.",
    "explanationTitle": "What do application and automation services include?",
    "intro": [
      "An app is software that does a job, such as taking bookings or running a member area. App hosting gives that software a place to run. Automation tools carry out repeated tasks, such as sending information between business systems.",
      "These services are not all the same. Some manage the setup for you; others provide a server you look after. Check the app’s runtime, database and saved-data needs before comparing prices."
    ],
    "variants": [
      [
        "Managed app hosting",
        "The service handles an agreed part of running the app. Check the software it supports, how you publish changes and what happens if a task fails."
      ],
      [
        "Apps on a VPS",
        "You can set up an app on a suitable virtual server. A ready-made installer may help at the start, but the app and server still need care."
      ],
      [
        "Hosted automation and AI tools",
        "These may run repeated tasks or AI helpers for you. Check the tools they connect to, usage limits and charges. A tool subscription may not include a hosting server."
      ]
    ],
    "criteria": [
      [
        "Software needs",
        "The service must run the app and the tools it uses.",
        "Does it support the required runtime, database and background tasks?"
      ],
      [
        "Saved data",
        "Important files must remain available after an update.",
        "Which data is kept when I update or restart the app?"
      ],
      [
        "Ongoing care",
        "A quick setup does not cover every later problem.",
        "Who updates the software and handles failed tasks?"
      ],
      [
        "Usage and price",
        "Requests, AI credits or running time can add costs.",
        "What usage is included, and what happens at the limits?"
      ]
    ],
    "checklist": [
      "Write down the app and tools you want to run.",
      "Check the required application environment, connections and saved data.",
      "Choose who will maintain the app and server.",
      "Test updates, failed tasks, backups and the full bill."
    ],
    "faq": faqContent["category-applications-faq"],
    "sources": [
      [
        "Bluehost agent hosting",
        "https://www.bluehost.com/agent-hosting"
      ],
      [
        "Hostinger application hosting",
        "https://www.hostinger.com/web-apps-hosting"
      ],
      [
        "Hosting.com AI application hosting",
        "https://hosting.com/hosting/platforms/ai-application-hosting/"
      ]
    ],
    "checked": "2026-11-20"
  },
  "gaming": {
    "label": "Game server hosting",
    "short": "Game server",
    "icon": "server",
    "section": "hosting",
    "aliases": [
      "gaming",
      "game server",
      "minecraft",
      "minecraft hosting"
    ],
    "description": "How does game server hosting work? Compare supported games, mods, player needs, server control and backups before choosing a game hosting service.",
    "summary": "Hosting for a supported multiplayer game, chosen around the game, players and tools you need.",
    "intro": [
      "A game server is a computer service that runs a multiplayer game for players to join. Game hosting provides a place to run it. Some plans include a game dashboard; others give you a server to set up yourself.",
      "Check the exact game edition and any mods, which are changes or additions to a game. Player activity and world size affect the resources needed. A game-making tool is different from a server that runs multiplayer sessions."
    ],
    "variants": [
      [
        "Game-specific server plans",
        "These focus on named games and may include a dashboard for common tasks. Check supported editions, updates, backups and what the support team handles."
      ],
      [
        "A game server on a VPS",
        "A suitable VPS can run supported game-server software. You may need to install it, protect the server and manage updates yourself."
      ],
      [
        "Servers with mods or custom settings",
        "A modified game may need extra memory, files or access. Check the exact mod setup and game version rather than choosing only by a player number."
      ]
    ],
    "criteria": [
      [
        "Game support",
        "Different editions and mods can need different software.",
        "Does the plan support my exact game and mod setup?"
      ],
      [
        "Server resources",
        "World size and player activity affect the work the server does.",
        "What processing power, memory and storage are included?"
      ],
      [
        "Control and access",
        "You may need to change files, settings or game versions.",
        "Which settings and files can I manage?"
      ],
      [
        "Backups",
        "A saved world needs a reliable recovery plan.",
        "How are worlds and settings copied and restored?"
      ]
    ],
    "checklist": [
      "Choose the game, edition and any required mods.",
      "Estimate player activity and world size.",
      "Check server access, location and ongoing care.",
      "Test importing a world and restoring a backup."
    ],
    "faq": faqContent["category-gaming-faq"],
    "sources": [
      [
        "Hostinger Minecraft hosting",
        "https://www.hostinger.com/vps/minecraft-hosting"
      ],
      [
        "UltaHost game hosting",
        "https://ultahost.com/gaming-hosting"
      ]
    ],
    "checked": "2026-11-20"
  },
  "email": {
    "label": "Business email",
    "short": "Business email",
    "icon": "document",
    "section": "website",
    "aliases": [
      "email",
      "mailboxes",
      "business email",
      "google workspace",
      "private email"
    ],
    "description": "What is business email? Compare mailboxes at your own domain, storage, team tools, moving support and ongoing costs before choosing an email provider.",
    "summary": "Email addresses that use your own domain name, with storage and team tools that vary by plan.",
    "explanationTitle": "How does business email work?",
    "intro": [
      "Business email lets you use an address at your own domain, such as hello@yourbusiness.com. A mailbox is the account that stores your messages. You can buy email on its own, with hosting or through a team suite such as Google Workspace.",
      "Check how many people need accounts and how much space they need. Website hosting, business mailboxes and email marketing do different jobs. One company may sell all three without including them in the same plan."
    ],
    "variants": [
      [
        "Email included with hosting",
        "Some hosting plans include mailboxes or a free period. Check the account limit, storage and price after that period ends."
      ],
      [
        "Email bought separately",
        "A standalone email plan can work alongside website hosting from another company. Compare mailbox space, account controls and tools for moving old messages."
      ],
      [
        "Team and email tools",
        "Some services add shared calendars, documents or tools for sending messages through apps. Check what each product does and how its accounts or usage are billed."
      ]
    ],
    "criteria": [
      [
        "Mailbox space",
        "Staff may need different amounts of space for messages.",
        "How much storage does each mailbox have?"
      ],
      [
        "Setup and moving messages",
        "Changing email needs a plan for old mail and new delivery.",
        "Can you move messages and help set up domain records?"
      ],
      [
        "Security and recovery",
        "Accounts need safe access and a way to recover after a problem.",
        "Which login protections and recovery tools are included?"
      ],
      [
        "Ongoing price",
        "A free period or per-person charge can change the bill.",
        "What will every mailbox cost after any offer ends?"
      ]
    ],
    "checklist": [
      "Count the mailboxes and shared addresses you need.",
      "Compare storage, calendars and account controls.",
      "Plan the move of old messages and delivery settings.",
      "Check the full cost for every user after any free period."
    ],
    "faq": faqContent["category-email-faq"],
    "sources": [
      [
        "Bluehost professional email",
        "https://www.bluehost.com/professional-email"
      ],
      [
        "DreamHost email",
        "https://www.dreamhost.com/products/email/"
      ],
      [
        "Namecheap Private Email",
        "https://www.namecheap.com/hosting/email/"
      ]
    ],
    "checked": "2026-11-20"
  },
  "domains": {
    "label": "Domains and DNS",
    "short": "Domain",
    "icon": "grid",
    "section": "website",
    "aliases": [
      "domains",
      "domain registration",
      "domain transfer",
      "dns",
      "premium domains"
    ],
    "description": "What are domains and DNS? Learn how website names, registration, transfers and renewal costs work, and what to check when choosing a domain service.",
    "summary": "Register a website name and use DNS settings to connect it to your website and email.",
    "explanationTitle": "What are domain and DNS services?",
    "intro": [
      "A domain is a name such as yourbusiness.com. Registration gives you the right to use an available name for a set period. DNS means Domain Name System. Its records tell internet services where to find your website and email.",
      "Registering a name, moving it to another registrar and buying DNS hosting are different services. A registrar is the company that manages your registration. Check the domain ending, next renewal price and control of the account."
    ],
    "variants": [
      [
        "Domain registration and renewal",
        "You register an available name for a stated period and renew it to keep using it. The first offer price and later renewal price can differ."
      ],
      [
        "Transfers and domain sales",
        "A transfer changes the company managing a registration. A marketplace sells names that already have owners. Check the process, fees and terms for the service you need."
      ],
      [
        "DNS and privacy tools",
        "DNS records connect a domain to services. Privacy tools can hide some public contact details where allowed. Check the supported settings and rules for your domain ending."
      ]
    ],
    "criteria": [
      [
        "Ownership and account access",
        "Your business needs control of its own name.",
        "Who holds the registration, and who can access the account?"
      ],
      [
        "Full price",
        "Later renewals or extra services can cost more.",
        "What are the registration, renewal and transfer charges?"
      ],
      [
        "DNS settings",
        "Your website and email may need different records.",
        "Can I create the records my services require?"
      ],
      [
        "Privacy and account safety",
        "Privacy rules vary by domain ending.",
        "Which privacy and login protections are available?"
      ]
    ],
    "checklist": [
      "Choose the domain name and ending you need.",
      "Keep registration details and account access under your control.",
      "Check renewal prices, transfer rules and DNS tools.",
      "Save existing DNS records before changing services."
    ],
    "faq": faqContent["category-domains-faq"],
    "sources": [
      [
        "Namecheap domain registration",
        "https://www.namecheap.com/domains/domain-name-search/"
      ],
      [
        "GoDaddy domain transfers",
        "https://www.godaddy.com/en/domains/domain-transfer"
      ],
      [
        "Namecheap DNS hosting",
        "https://www.namecheap.com/domains/freedns/"
      ]
    ],
    "checked": "2026-11-20"
  },
  "builders": {
    "label": "Website builders",
    "short": "Website builder",
    "icon": "panel",
    "section": "website",
    "aliases": [
      "builders",
      "website builder",
      "ai builder",
      "site maker",
      "remixer"
    ],
    "description": "How do website builders work? Compare editing tools, online-store features, publishing costs and export options before choosing a website builder.",
    "summary": "Tools for building and editing a website through visual controls, AI prompts or both.",
    "explanationTitle": "What does a website builder include?",
    "intro": [
      "A website builder lets you create pages through a screen instead of writing every file yourself. Some builders use drag-and-drop editing. Others use AI prompts, which are instructions you type to help create a design or content.",
      "Check what you can publish with the subscription. A custom domain, email, shop tools and website hosting may have separate terms. Also check whether you can move your finished website to another service."
    ],
    "variants": [
      [
        "Visual website builders",
        "You choose layouts and edit pages through visual controls. Try adding real text and images to see how easily you can create the pages you need."
      ],
      [
        "AI website and app builders",
        "You describe what you want, and the tool helps create it. Review the result carefully. Check usage credits, editing controls and what is needed to publish."
      ],
      [
        "Shop and booking builders",
        "Some builders include tools for products, payments or appointments. Compare the features with how your business works and check any extra transaction or service charges."
      ]
    ],
    "criteria": [
      [
        "Publishing",
        "A free design tool may require payment to put a site online.",
        "What can I publish, and can I use my own domain?"
      ],
      [
        "Editing and moving",
        "You may want to change the design or leave later.",
        "Can I edit all needed parts and export the finished site?"
      ],
      [
        "Forms and customer data",
        "Enquiries and orders need working tools and safe access.",
        "Where do forms, bookings and customer records go?"
      ],
      [
        "Ongoing cost",
        "Domains, email and extra tools can add to the price.",
        "What will the complete setup cost after any offer ends?"
      ]
    ],
    "checklist": [
      "List the pages and tools your website needs.",
      "Try editing with your own text and images.",
      "Check forms, mobile pages and any shop features.",
      "Compare publishing, domain, email and moving costs."
    ],
    "faq": faqContent["category-builders-faq"],
    "sources": [
      [
        "DreamHost Remixer",
        "https://www.dreamhost.com/remixer-website-builder/"
      ],
      [
        "Namecheap Site Maker",
        "https://www.namecheap.com/visual/site-maker/"
      ],
      [
        "Bluehost AI Builder",
        "https://www.bluehost.com/ai-builder"
      ]
    ],
    "checked": "2026-11-20"
  },
  "security": {
    "label": "Website security",
    "short": "Security",
    "icon": "panel",
    "section": "website",
    "aliases": [
      "security",
      "ssl",
      "malware",
      "vpn",
      "website protection"
    ],
    "description": "Which website security tools do you need? Learn how SSL, malware scanning, firewalls and cleanup differ, then compare coverage, support and costs.",
    "summary": "Tools and services for protecting website connections, finding problems and helping a site recover.",
    "explanationTitle": "Which security service does your website need?",
    "intro": [
      "Website security covers several jobs. An SSL certificate helps enable HTTPS, which protects data travelling between a visitor’s browser and your site. Malware tools look for harmful code. Other services may block unwanted requests or help repair a hacked website.",
      "Start with the problem you need to solve. A scan may not include cleanup, and a VPN protects a user’s connection rather than fixing a website. Check the job each product does and who responds when it finds a problem."
    ],
    "variants": [
      [
        "SSL certificates",
        "A certificate helps your site use an encrypted HTTPS connection. Check the domains covered, installation and renewal. It does not prove that the website is free of harmful code."
      ],
      [
        "Website protection and cleanup",
        "A service may scan for harmful code, filter requests or repair a hacked site. Those are different jobs. Check what the selected product includes and what costs extra."
      ],
      [
        "Other protection products",
        "A company may also sell VPNs, insurance or related tools. Read the exact purpose, conditions and limits. These products do not replace website updates, safe access and backups."
      ]
    ],
    "criteria": [
      [
        "What is protected",
        "Each tool covers particular websites, accounts or problems.",
        "Which parts of my setup does this product cover?"
      ],
      [
        "Actions and limits",
        "Finding a problem is different from fixing it.",
        "Does the service scan, block, clean up or provide advice?"
      ],
      [
        "Recovery help",
        "You need a clear next step after an attack.",
        "Who helps repair the site, and what is excluded?"
      ],
      [
        "Price and renewal",
        "Introductory offers and extra sites can change the bill.",
        "What will it cost now, later and for every website?"
      ]
    ],
    "checklist": [
      "Identify the security gap you need to close.",
      "Compare what each tool actually monitors or fixes.",
      "Agree who will respond to alerts and recover the site.",
      "Check limits, extra charges and renewal terms."
    ],
    "faq": faqContent["category-security-faq"],
    "sources": [
      [
        "Bluehost website security",
        "https://www.bluehost.com/website-security"
      ],
      [
        "Namecheap website recovery",
        "https://www.namecheap.com/security/fix-hacked-website/"
      ],
      [
        "GoDaddy SSL",
        "https://www.godaddy.com/en/web-security/ssl-certificate"
      ]
    ],
    "checked": "2026-11-20"
  },
  "professional": {
    "label": "Website and marketing services",
    "short": "Website services",
    "icon": "accounts",
    "section": "website",
    "aliases": [
      "professional",
      "web design",
      "migration",
      "seo services",
      "marketing",
      "website maintenance"
    ],
    "description": "Need help with your website? Compare design, migration, maintenance and marketing services. Learn what work, ownership, support and costs to agree.",
    "summary": "Help with designing, moving, maintaining or promoting a website, plus tools for business tasks.",
    "explanationTitle": "How do website and marketing services differ?",
    "intro": [
      "Website services can provide people to do work for you, such as building pages, moving a site or installing updates. Companies also sell software for marketing and other business tasks. Each listing names the service or tool being offered.",
      "Decide what result you need before comparing suppliers. A migration moves an existing site; a redesign changes it. A marketing tool may suggest jobs without providing a person to do them. Get the included work and price in writing."
    ],
    "variants": [
      [
        "Website design and development",
        "Agree the pages, features, text, images and rounds of changes. Check who owns the finished work and what happens when the site is handed over."
      ],
      [
        "Website moves and maintenance",
        "A move may cover files, databases and email. Maintenance may cover updates and other regular tasks. Check the included work, tests and backup plan for each service."
      ],
      [
        "Marketing and business tools",
        "Compare software you use yourself with a team doing work for you. Advertising spend, extra tools and ongoing subscriptions can have separate charges."
      ]
    ],
    "criteria": [
      [
        "Included work",
        "A service name does not describe every task.",
        "What exact work or tools will I receive?"
      ],
      [
        "Ownership and access",
        "Your business needs control of its website and accounts.",
        "Who owns the site, content, domain and logins?"
      ],
      [
        "Checking and handover",
        "You need to review the work and know how to use it.",
        "How do changes, testing and handover work?"
      ],
      [
        "Full cost",
        "Regular fees and outside charges may be separate.",
        "Are adverts, licences, renewals and later edits included?"
      ]
    ],
    "checklist": [
      "Write down the work or tools you need.",
      "Agree the included tasks, price and ownership.",
      "Confirm testing, handover and later support.",
      "Separate subscription fees from advertising and outside costs."
    ],
    "faq": faqContent["category-professional-faq"],
    "sources": [
      [
        "DreamHost professional services",
        "https://www.dreamhost.com/pro-services/"
      ],
      [
        "Hosting.com Marketing Suite",
        "https://hosting.com/grow/marketing-suite/"
      ],
      [
        "Bluehost website services",
        "https://www.bluehost.com/professional-website-services"
      ]
    ],
    "checked": "2026-11-20"
  },
  "storage": {
    "label": "Backups and cloud storage",
    "short": "Backup and storage",
    "icon": "cloud",
    "section": "website",
    "aliases": [
      "storage",
      "backups",
      "backup hosting",
      "object storage",
      "dreamobjects",
      "restore"
    ],
    "description": "Are cloud storage and website backups the same? Learn what each does, how restores work, and which data, saved dates and charges to compare.",
    "summary": "Storage keeps files; backups keep copies you can use to recover after a mistake or problem.",
    "explanationTitle": "Is cloud storage the same as a backup service?",
    "intro": [
      "Cloud storage gives you a place to keep data on a provider’s systems. A backup is a saved copy made so you can recover after a problem. A restore puts that saved data back where you need it.",
      "Storage alone does not copy your website automatically. Check whether you are buying storage space, scheduled website backups or help with a one-time recovery. Each involves different tools, charges and jobs for your team."
    ],
    "variants": [
      [
        "Website backup services",
        "These copy the website data named in the plan. Check how often copies run, how long they are kept and whether email and images are included."
      ],
      [
        "Cloud object storage",
        "Object storage holds files as separate items reached through software. Your app or backup tool must upload and retrieve them. Check storage, request and transfer charges."
      ],
      [
        "Recovery services",
        "A recovery service helps restore agreed data after a problem. Ask what copies are available and what can be recovered before depending on it."
      ]
    ],
    "criteria": [
      [
        "Covered data",
        "Missing files or messages can leave a restore incomplete.",
        "Are website files, databases, email and settings included?"
      ],
      [
        "How long copies are kept",
        "You may discover a problem days after it starts.",
        "Which saved dates can I restore, and when are copies deleted?"
      ],
      [
        "Restore steps",
        "You need to know what a recovery changes.",
        "Who runs the restore, and which sites or data does it affect?"
      ],
      [
        "Charges and access",
        "Storing and downloading data may have separate costs.",
        "What fees, access controls and export options apply?"
      ]
    ],
    "checklist": [
      "List the files, data and settings you need to recover.",
      "Check backup times, saved dates and excluded data.",
      "Keep a suitable copy away from the live hosting account.",
      "Test a full restore and save the steps."
    ],
    "faq": faqContent["category-storage-faq"],
    "sources": [
      [
        "DreamHost Cloud FAQs",
        "https://help.dreamhost.com/hc/en-us/articles/360001331446-Cloud-FAQs"
      ],
      [
        "Bluehost website backup",
        "https://www.bluehost.com/website-backup"
      ]
    ],
    "checked": "2026-11-20"
  },
  "performance": {
    "label": "CDN and performance tools",
    "short": "CDN and performance",
    "icon": "cloud",
    "section": "website",
    "aliases": [
      "performance",
      "cdn",
      "caching",
      "wp rocket",
      "bunny",
      "supersonic"
    ],
    "description": "What does a CDN do? Learn how caching, image tools and compression can help a website, then compare setup, plan limits, tests and ongoing costs.",
    "summary": "CDNs and other tools can change how your website saves, prepares and delivers pages to visitors.",
    "explanationTitle": "What do CDN and performance tools do?",
    "intro": [
      "A content delivery network, or CDN, is a group of servers in different places. It can keep copies of suitable website files nearer to visitors. Caching means saving a copy so it can be reused instead of prepared again.",
      "Other tools can shrink images or reduce the data sent when a page loads. They work alongside your hosting. Check which tools are included, who changes the settings and how new content replaces old copies."
    ],
    "variants": [
      [
        "CDN services",
        "These can deliver suitable content through a network of locations. Check which files are covered, how you connect the site and which usage charges apply."
      ],
      [
        "Caching and image tools",
        "These may reuse saved pages or reduce file sizes. Check that they work with your site. Test logins, forms and checkout after changing the settings."
      ],
      [
        "Tools included with hosting",
        "A plan may already include a CDN or other tools. Check the exact tier and what needs to be switched on before paying for another service."
      ]
    ],
    "criteria": [
      [
        "Supported content",
        "Different tools work on different files or pages.",
        "Which parts of my website does this tool handle?"
      ],
      [
        "Settings and fresh content",
        "Old saved copies may need clearing after a change.",
        "Who sets up the tool and refreshes its copies?"
      ],
      [
        "Ongoing charges",
        "Usage or software licences can add to the bill.",
        "What limits, transfer charges and renewal costs apply?"
      ],
      [
        "Testing results",
        "A tool’s name does not show its effect on your site.",
        "Can I test the same pages before and after setup?"
      ]
    ],
    "checklist": [
      "Find the pages or files that need improvement.",
      "Check that the tool supports your host and website software.",
      "Compare included features, licences and usage costs.",
      "Test the same pages, forms, logins and checkout after changes."
    ],
    "faq": faqContent["category-performance-faq"],
    "sources": [
      [
        "Namecheap Supersonic CDN",
        "https://www.namecheap.com/supersonic-cdn/"
      ],
      [
        "DreamHost CDN",
        "https://www.dreamhost.com/features/cdn/"
      ],
      [
        "Hosting.com WP Rocket",
        "https://hosting.com/hosting/platforms/hosting-for-wordpress/wp-rocket/"
      ]
    ],
    "checked": "2026-11-20"
  }
};
