// Service definitions, terminology, alternatives and sources. Review copy is supplied by service-review-focus.js.
module.exports = {
  "updated": "2026-11-30",
  "guides": {
    "vps": {
      "intro": [
        "VPS stands for virtual private server. Software divides a physical server into separate virtual machines. Your VPS has its own operating system and a plan that sets its processing power, memory and storage."
      ],
      "terms": [
        [
          "vCPU",
          "A unit of virtual processing capacity; the sharing policy varies by plan."
        ],
        [
          "RAM",
          "Working memory used while the server runs applications."
        ],
        [
          "Root access",
          "Administrator access that lets you change the server setup."
        ]
      ],
      "comparisonTitle": "VPS, shared hosting or a dedicated server?",
      "alternatives": [
        {
          "slug": "shared",
          "text": "For a straightforward website, shared hosting may cover your needs with less server work."
        },
        {
          "slug": "dedicated",
          "text": "Compare dedicated hosting when a whole physical machine or a specific hardware setup is part of the requirement."
        }
      ],
      "mistake": [
        "Buying memory without checking management",
        "A well-sized VPS still needs maintenance. Ask who updates the operating system, fixes faults and restores a failed application."
      ],
      "typesTitle": "Choose a VPS management model",
      "featuresTitle": "VPS resources and support to compare",
      "buyingNote": "Request a quote for the VPS itself, plus any control panel, operating-system licence, backup service and management work. Shared-plan prices do not cover these items.",
      "relatedSlugs": [
        "shared",
        "dedicated",
        "cloud",
        "windows",
        "applications",
        "storage"
      ],
      "references": [
        [
          "AWS: how virtual private servers work",
          "https://aws.amazon.com/what-is/vps/"
        ]
      ]
    },
    "dedicated": {
      "intro": [
        "Dedicated hosting assigns a physical server to your account. Other hosting customers do not run their workloads on that same machine. You choose from the hardware and support options the provider offers."
      ],
      "terms": [
        [
          "Bare metal",
          "A physical server you use directly rather than a rented virtual machine."
        ],
        [
          "RAID",
          "A drive arrangement that can improve resilience or performance; it is not a separate backup."
        ],
        [
          "Hardware replacement",
          "The provider’s process for changing a failed physical component."
        ]
      ],
      "comparisonTitle": "Do you need a whole physical server?",
      "alternatives": [
        {
          "slug": "vps",
          "text": "A VPS may be enough when you need server control but not a whole machine."
        },
        {
          "slug": "cloud",
          "text": "A cloud service may suit projects that need to create or change computing resources more often."
        }
      ],
      "mistake": [
        "Treating spare drives as a complete recovery plan",
        "A drive mirror does not protect you from every deletion, application error or machine-wide failure. Test a backup stored elsewhere."
      ],
      "typesTitle": "Dedicated server setups and management options",
      "featuresTitle": "Hardware and recovery questions to ask",
      "buyingNote": "Compare setup charges, replacement arrangements, remote support, management and backup storage. Size the machine from measured application needs, then document the recovery plan.",
      "relatedSlugs": [
        "vps",
        "cloud",
        "storage",
        "security",
        "applications"
      ],
      "references": [
        [
          "AWS: virtual and dedicated hosting differences",
          "https://aws.amazon.com/what-is/vps/"
        ]
      ]
    },
    "cpanel": {
      "intro": [
        "cPanel is a control panel for a hosting account. It puts tools for files, email, domains and databases into a browser dashboard. You can use it to manage the account without typing every server command."
      ],
      "terms": [
        [
          "Control panel",
          "A dashboard for managing hosting settings."
        ],
        [
          "WHM",
          "A separate management interface used for server or multiple-account administration."
        ],
        [
          "Database",
          "Structured information used by a website, such as posts or customer records."
        ]
      ],
      "comparisonTitle": "cPanel, WordPress and reseller tools do different jobs",
      "alternatives": [
        {
          "slug": "wordpress",
          "text": "WordPress manages the pages and content visitors see. It may run on an account that also has cPanel."
        },
        {
          "slug": "reseller",
          "text": "Reseller hosting may add separate client accounts and WHM access. A normal cPanel login does not establish those rights."
        }
      ],
      "mistake": [
        "Assuming every cPanel account has the same tools",
        "A screenshot of the dashboard is not a feature list. Confirm email limits, backup access and any paid licences for the plan you order."
      ],
      "typesTitle": "Where cPanel fits into different hosting plans",
      "featuresTitle": "cPanel features and account limits to verify",
      "buyingNote": "Ask for the enabled tool list and a clear restore procedure. On a VPS or dedicated server, check whether the cPanel licence and its maintenance cost extra.",
      "relatedSlugs": [
        "shared",
        "wordpress",
        "reseller",
        "email",
        "storage"
      ],
      "references": [
        [
          "cPanel: account interface and provider-controlled features",
          "https://docs.cpanel.net/cpanel/the-cpanel-interface/the-cpanel-interface/"
        ]
      ]
    },
    "ecommerce": {
      "intro": [
        "eCommerce hosting is the hosting used to run an online shop. The service must support your store platform and the work it performs, from showing product pages to saving orders. The label alone does not describe a fixed server type."
      ],
      "terms": [
        [
          "Checkout",
          "The steps a shopper follows to place and pay for an order."
        ],
        [
          "Staging",
          "A separate test copy used to try updates before publishing."
        ],
        [
          "Payment gateway",
          "The service that connects the shop to payment processing."
        ]
      ],
      "comparisonTitle": "Choose hosting around the store platform",
      "alternatives": [
        {
          "slug": "wordpress",
          "text": "For a WooCommerce shop, compare WordPress maintenance alongside the store’s own requirements and resource needs."
        },
        {
          "slug": "magento",
          "text": "For a Magento store, check its version-specific database, search and server requirements before selecting a plan."
        }
      ],
      "mistake": [
        "Choosing by the number of products alone",
        "A large catalogue and a busy checkout use resources differently. Test the actions shoppers perform, not just a quiet product page."
      ],
      "typesTitle": "Hosting options for different online stores",
      "featuresTitle": "Store compatibility, checkout and recovery checks",
      "buyingNote": "Include payment-service charges, paid extensions, store maintenance and backup work in the budget. Confirm which jobs your host handles and test a complete order before moving the shop.",
      "relatedSlugs": [
        "wordpress",
        "magento",
        "storage",
        "security",
        "performance"
      ],
      "references": [
        [
          "WooCommerce: hosting and server recommendations",
          "https://woocommerce.com/document/server-requirements/"
        ]
      ]
    },
    "shared": {
      "intro": [
        "Shared hosting places several customers’ website accounts on one server. The provider runs that server. You manage your own website through the account tools and within the limits of the plan."
      ],
      "terms": [
        [
          "Account limit",
          "A restriction that applies to the hosting account as a whole."
        ],
        [
          "Inodes",
          "A file-system count that can limit how many files and folders an account holds."
        ],
        [
          "Renewal",
          "The price charged when the current paid hosting term ends."
        ]
      ],
      "comparisonTitle": "When to compare shared hosting with another option",
      "alternatives": [
        {
          "slug": "wordpress",
          "text": "A WordPress-focused plan may add useful update, staging or support tools for a WordPress site."
        },
        {
          "slug": "vps",
          "text": "Compare a VPS when you need a custom server setup or have measured a resource limit that the shared plan cannot meet."
        }
      ],
      "mistake": [
        "Reading unlimited as a promise of unlimited resources",
        "Check the fair-use policy and account limits. A plan can advertise unlimited traffic while still restricting CPU, memory or stored files."
      ],
      "typesTitle": "Shared hosting options for one site or several",
      "featuresTitle": "Shared account limits worth checking",
      "buyingNote": "Compare the amount due now, the renewal term, email costs and the restore process. Start with the plan your website needs rather than the highest advertised website count.",
      "relatedSlugs": [
        "wordpress",
        "cpanel",
        "builders",
        "vps",
        "email"
      ],
      "references": [
        [
          "AWS: shared hosting and VPS differences",
          "https://aws.amazon.com/what-is/vps/"
        ]
      ]
    },
    "wordpress": {
      "intro": [
        "WordPress hosting provides an environment for the WordPress website platform. A plan may include installation tools, backups or help with updates. A managed label does not explain all the work included."
      ],
      "terms": [
        [
          "Theme",
          "The WordPress files and settings that shape the website’s design."
        ],
        [
          "Plugin",
          "An add-on that gives WordPress extra functions."
        ],
        [
          "Staging",
          "A separate copy where you can test changes before they go live."
        ]
      ],
      "comparisonTitle": "WordPress hosting, a website builder or store hosting?",
      "alternatives": [
        {
          "slug": "builders",
          "text": "Compare a website builder if you want an integrated editor and subscription with a different maintenance workflow."
        },
        {
          "slug": "ecommerce",
          "text": "If the WordPress site takes orders, add checkout, order recovery and store-extension checks to the hosting comparison."
        }
      ],
      "mistake": [
        "Assuming managed support covers every plugin problem",
        "Ask whether the host will repair a broken plugin, restore a backup or only confirm that the server is running."
      ],
      "typesTitle": "WordPress plans and levels of management",
      "featuresTitle": "WordPress updates, staging and recovery to compare",
      "buyingNote": "Compare backup scope, restore access, staging and the named maintenance tasks. Budget separately for any paid themes, plugins or development work your website needs.",
      "relatedSlugs": [
        "shared",
        "cpanel",
        "ecommerce",
        "builders",
        "storage",
        "performance"
      ],
      "references": [
        [
          "WordPress: supported hosting requirements",
          "https://wordpress.org/about/requirements/"
        ]
      ]
    },
    "cloud": {
      "intro": [
        "Cloud hosting uses a provider’s computing infrastructure to run a website or app. You rent the resources instead of buying the hardware. The product might be a managed website plan, a virtual server or an application platform."
      ],
      "terms": [
        [
          "Scaling",
          "Changing computing capacity to meet a different level of demand."
        ],
        [
          "Usage billing",
          "Charges based on measured consumption, such as storage or data transfer."
        ],
        [
          "Availability",
          "Whether a service remains usable; this depends on its design and operation."
        ]
      ],
      "comparisonTitle": "Compare cloud hosting with your actual alternatives",
      "alternatives": [
        {
          "slug": "vps",
          "text": "A VPS is a virtual server, and it may itself run on cloud infrastructure. Compare management and resources rather than treating the labels as opposites."
        },
        {
          "slug": "shared",
          "text": "A simple website may fit a shared plan without needing flexible cloud resources or usage-based billing."
        }
      ],
      "mistake": [
        "Assuming cloud means automatic recovery",
        "Ask what happens if the application’s server or database fails. A single running instance still needs a recovery plan."
      ],
      "typesTitle": "Managed cloud plans, servers and app platforms",
      "featuresTitle": "Cloud scaling, spending and recovery questions",
      "buyingNote": "Write down the bill at normal usage and at a busier level. Include storage, transfer, backups and support, and ask how to set spending alerts or limits.",
      "relatedSlugs": [
        "vps",
        "dedicated",
        "applications",
        "storage",
        "performance"
      ],
      "references": [
        [
          "AWS: cloud hosting services and resources",
          "https://aws.amazon.com/what-is/cloud-hosting/"
        ]
      ]
    },
    "reseller": {
      "intro": [
        "Reseller hosting lets you create or sell hosting accounts within an agreed allowance. Agency hosting often focuses on managing several client websites through one workspace. The two labels do not guarantee the same account structure."
      ],
      "terms": [
        [
          "Reseller account",
          "An account with permission and tools to provide hosting to other customers."
        ],
        [
          "White label",
          "A service presented under your branding, within the supplier’s terms."
        ],
        [
          "Client isolation",
          "The way one client’s access and resources are separated from another’s."
        ]
      ],
      "comparisonTitle": "Which setup matches your client work?",
      "alternatives": [
        {
          "slug": "cpanel",
          "text": "Learn how cPanel and WHM differ before choosing a reseller plan based on its dashboard."
        },
        {
          "slug": "vps",
          "text": "A VPS may support a custom agency setup, but your team must arrange account separation, licences and server care."
        }
      ],
      "mistake": [
        "Selling support that your supplier does not provide",
        "A reseller plan may cover server faults without covering client website repairs. Price the support your team actually promises."
      ],
      "typesTitle": "Reseller accounts and agency workflows",
      "featuresTitle": "Client account, licence and ownership checks",
      "buyingNote": "Count accounts, storage and panel licences together. Put client access, support hours, renewals and exit arrangements into a written service agreement.",
      "relatedSlugs": [
        "cpanel",
        "wordpress",
        "vps",
        "professional",
        "storage"
      ],
      "references": [
        [
          "cPanel: interface features and account administration",
          "https://docs.cpanel.net/cpanel/the-cpanel-interface/the-cpanel-interface/"
        ]
      ]
    },
    "windows": {
      "intro": [
        "Windows web hosting runs websites and web applications on Windows Server, often using IIS. It can suit applications that depend on Windows-specific components, including older ASP.NET Framework sites. Modern ASP.NET Core can also run on supported Linux hosting."
      ],
      "terms": [
        [
          "IIS",
          "Microsoft’s web server for Windows websites and web applications."
        ],
        [
          "Runtime",
          "The environment that executes an application’s code."
        ],
        [
          "RDP",
          "Remote Desktop Protocol, used to access a Windows desktop when the service permits it."
        ]
      ],
      "comparisonTitle": "Windows web hosting or a Windows VPS?",
      "alternatives": [
        {
          "slug": "applications",
          "text": "If the app supports several operating systems, compare app platforms and deployment tools before choosing Windows."
        },
        {
          "slug": "vps",
          "text": "Read the VPS guide to compare resources and management independently of the operating system."
        }
      ],
      "mistake": [
        "Assuming Windows web hosting includes a remote desktop",
        "A Windows hosting account is not automatically a full Windows computer. Confirm VPS access, permitted programs and licences if you need to install a desktop application."
      ],
      "typesTitle": "Shared Windows accounts and Windows servers",
      "featuresTitle": "Website support, desktop access and licence checks",
      "buyingNote": "For a website or web app, confirm the supported runtime and database. For a desktop program, confirm a suitable Windows VPS, installation rights, remote access and licences. Include maintenance in the full quote.",
      "relatedSlugs": [
        "vps",
        "applications",
        "forex-vps",
        "storage"
      ],
      "references": [
        [
          "Microsoft: ASP.NET Core hosting options",
          "https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/"
        ],
        [
          "Microsoft: remote desktops and hosted applications",
          "https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/overview"
        ],
        [
          "Microsoft: SQL Server on Linux",
          "https://learn.microsoft.com/en-us/sql/linux/sql-server-linux-overview"
        ]
      ]
    },
    "applications": {
      "intro": [
        "Application hosting runs web applications, such as booking systems, customer portals and automation workflows. These may need a database, scheduled jobs and an environment beyond a basic website account."
      ],
      "terms": [
        [
          "Runtime",
          "The environment that runs code, such as Node.js or a Python interpreter."
        ],
        [
          "Background worker",
          "A process that performs work outside a visitor’s page request."
        ],
        [
          "Persistent storage",
          "Storage designed to keep data beyond a process restart or deployment."
        ]
      ],
      "comparisonTitle": "An app platform, a VPS or n8n hosting?",
      "alternatives": [
        {
          "slug": "vps",
          "text": "A VPS gives control over server software when your team can maintain the application environment."
        },
        {
          "slug": "n8n-vps",
          "text": "For n8n workflows, compare its database, credentials, execution load and upgrade needs separately."
        }
      ],
      "mistake": [
        "Deploying the code without a data plan",
        "A successful build does not prove that records and uploads will survive a new deployment. Test a saved record through a restart and redeploy."
      ],
      "typesTitle": "App platforms, installers and configurable servers",
      "featuresTitle": "Application runtime, storage and job checks",
      "buyingNote": "Budget for the app runtime, database, permanent file storage and connected APIs. Confirm which processes can stay running and who handles application failures.",
      "relatedSlugs": [
        "vps",
        "cloud",
        "n8n-vps",
        "storage",
        "security"
      ],
      "references": [
        [
          "Vercel: function runtimes and temporary file storage",
          "https://vercel.com/docs/functions/runtimes"
        ]
      ]
    },
    "gaming": {
      "intro": [
        "Game server hosting runs the server software for a multiplayer game. Players connect to that hosted service to share a session or world. Some plans include game controls, while others supply a general server you configure."
      ],
      "terms": [
        [
          "Mod",
          "An addition or change to the original game."
        ],
        [
          "Latency",
          "The time data takes to travel across a connection."
        ],
        [
          "World backup",
          "A saved copy of the game’s world and related server data."
        ]
      ],
      "comparisonTitle": "A game plan or a general-purpose server?",
      "alternatives": [
        {
          "slug": "vps",
          "text": "A general VPS may suit a supported game when you can install and maintain its server software."
        },
        {
          "slug": "dedicated",
          "text": "Compare dedicated hardware when your game network has measured needs that justify managing a whole machine."
        }
      ],
      "mistake": [
        "Taking a player-slot count as a performance guarantee",
        "Mods, world activity and server settings change the workload. Test your own game setup instead of comparing slot counts alone."
      ],
      "typesTitle": "Game panels and servers you configure yourself",
      "featuresTitle": "Game compatibility and world-recovery checks",
      "buyingNote": "Confirm mod support, control-panel access, backup retention and upgrade rules. Choose around active gameplay and test the connection before committing to a long term.",
      "relatedSlugs": [
        "vps",
        "dedicated",
        "storage",
        "security"
      ],
      "references": [
        [
          "Hostinger: game hosting and supported server options",
          "https://www.hostinger.com/vps/minecraft-hosting"
        ]
      ]
    },
    "email": {
      "intro": [
        "Business email uses your domain in an address, such as hello@yourbusiness.com. The mailbox stores messages and gives a person or team access to them. You can buy it separately from your website hosting."
      ],
      "terms": [
        [
          "Mailbox",
          "An account that stores messages and provides access to them."
        ],
        [
          "Alias",
          "An additional address associated with an existing mailbox or delivery route."
        ],
        [
          "MX record",
          "A DNS record that identifies where incoming email should be delivered."
        ]
      ],
      "comparisonTitle": "Email, domain registration and website hosting",
      "alternatives": [
        {
          "slug": "domains",
          "text": "Use the domain and DNS guide to understand the records that connect your name to the email provider."
        },
        {
          "slug": "shared",
          "text": "If hosting includes mailboxes, compare their limits and renewal terms against a separate email service."
        }
      ],
      "mistake": [
        "Counting addresses instead of usable mailboxes",
        "Ten aliases may still point to one inbox. Confirm how many separate users, logins and storage allowances the subscription includes."
      ],
      "typesTitle": "Standalone mailboxes, bundled email and team suites",
      "featuresTitle": "Mailbox, delivery and staff-access checks",
      "buyingNote": "Compare per-user charges, storage, aliases, migration help and renewal prices. Confirm who controls the domain records and how a departing staff member’s messages can be retained.",
      "relatedSlugs": [
        "domains",
        "shared",
        "security",
        "professional"
      ],
      "references": [
        [
          "Google Workspace: business email and domain accounts",
          "https://workspace.google.com/solutions/business-email/"
        ]
      ]
    },
    "domains": {
      "intro": [
        "A domain is a name such as yourbusiness.com. Registration gives you the right to use an available name for a set period. It does not automatically include a website, hosting or email."
      ],
      "terms": [
        [
          "Registrar",
          "The company through which a domain registration is managed."
        ],
        [
          "Nameserver",
          "A server that provides DNS information for a domain."
        ],
        [
          "DNS record",
          "An entry connecting a name to information such as a website address or mail service."
        ]
      ],
      "comparisonTitle": "A domain name is separate from its connected services",
      "alternatives": [
        {
          "slug": "shared",
          "text": "Website hosting supplies the environment for your site’s files and web application; registering the name is a separate job."
        },
        {
          "slug": "email",
          "text": "Business email supplies mailboxes. Its DNS records can point to a different company from the web host."
        }
      ],
      "mistake": [
        "Changing nameservers without saving the email records",
        "A nameserver move can replace the DNS settings your mail relies on. Copy and check the complete record set before making a change."
      ],
      "typesTitle": "Registration, transfers and DNS hosting",
      "featuresTitle": "Domain ownership, renewal and DNS controls",
      "buyingNote": "Check registration and renewal separately. Confirm account ownership, transfer access and the existing website and mail records before moving the domain or its DNS.",
      "relatedSlugs": [
        "email",
        "shared",
        "builders",
        "security"
      ],
      "references": [
        [
          "Cloudflare: DNS and domain records",
          "https://www.cloudflare.com/learning/dns/what-is-dns/"
        ]
      ]
    },
    "builders": {
      "intro": [
        "A website builder lets you create and edit pages through visual tools. Some use templates and drag-and-drop controls; others also use AI prompts. The subscription determines what you can publish and which features are included."
      ],
      "terms": [
        [
          "Template",
          "A starting layout you adapt for your website."
        ],
        [
          "Custom domain",
          "Your own domain connected to the website instead of a platform subdomain."
        ],
        [
          "Export",
          "A way to download supported content or files for use elsewhere."
        ]
      ],
      "comparisonTitle": "A website builder or a WordPress website?",
      "alternatives": [
        {
          "slug": "wordpress",
          "text": "Compare WordPress when you want its theme and plugin system and can arrange ongoing website care."
        },
        {
          "slug": "ecommerce",
          "text": "For a shop, check store features, checkout costs and order exports rather than choosing on the page editor alone."
        }
      ],
      "mistake": [
        "Choosing a template before testing a required feature",
        "An attractive demo may not include the form, booking tool or shop function you need. Try the important task before paying for a long term."
      ],
      "typesTitle": "Visual editors, AI builders and shop tools",
      "featuresTitle": "Builder features and subscription limits",
      "buyingNote": "Check the cost after any trial or introductory offer. Include the domain, email, required add-ons and the effort of moving the finished site later.",
      "relatedSlugs": [
        "wordpress",
        "ecommerce",
        "domains",
        "professional"
      ],
      "references": [
        [
          "Google: creating useful, reliable website content",
          "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
        ]
      ]
    },
    "security": {
      "intro": [
        "Website security covers several different jobs. HTTPS protects information travelling between a browser and a website. Other tools inspect requests, look for harmful code or help recover a damaged site."
      ],
      "terms": [
        [
          "HTTPS",
          "A protected connection between a browser and a website."
        ],
        [
          "WAF",
          "A web application firewall that filters web requests using security rules."
        ],
        [
          "Malware cleanup",
          "Work to remove harmful code and address the affected website."
        ]
      ],
      "comparisonTitle": "Security services work alongside maintenance and backups",
      "alternatives": [
        {
          "slug": "storage",
          "text": "Backups help recover data after a problem. They do not by themselves stop an attack or identify its cause."
        },
        {
          "slug": "professional",
          "text": "A maintenance or repair service may provide the people needed to apply updates and fix website problems."
        }
      ],
      "mistake": [
        "Buying a scan when you need a repair",
        "Check whether the price includes investigation, removal, follow-up checks and help restoring access. Detection alone may leave the website broken."
      ],
      "typesTitle": "Connection protection, detection and repair services",
      "featuresTitle": "Security coverage and response questions",
      "buyingNote": "Write down the threats and tasks covered, response arrangements and exclusions. Keep updates, access controls and recovery in the plan even when a security product is installed.",
      "relatedSlugs": [
        "storage",
        "professional",
        "wordpress",
        "ecommerce",
        "domains"
      ],
      "references": [
        [
          "Cloudflare: web application firewall basics",
          "https://www.cloudflare.com/en-gb/learning/ddos/glossary/web-application-firewall-waf/"
        ]
      ]
    },
    "professional": {
      "intro": [
        "Website and marketing services help with tasks such as design, migration, updates and promotion. Some products supply a team to do the work. Others provide online tools that help you do it yourself."
      ],
      "terms": [
        [
          "Scope of work",
          "The written list of tasks and deliverables included in the agreement."
        ],
        [
          "Migration",
          "Moving an existing website or service to a different environment."
        ],
        [
          "Retainer",
          "An ongoing payment for a defined amount or type of service."
        ]
      ],
      "comparisonTitle": "Hire help, use a builder or manage the tools yourself?",
      "alternatives": [
        {
          "slug": "builders",
          "text": "A builder can suit a team that wants to create and edit its own pages using an integrated tool."
        },
        {
          "slug": "wordpress",
          "text": "For a WordPress site, separate hosting support from the theme, plugin and content work a website team may need to perform."
        }
      ],
      "mistake": [
        "Accepting a vague monthly service description",
        "Replace phrases such as full support with named tasks, response arrangements, deliverables and exclusions. Do not rely on a promise of search rankings or sales."
      ],
      "typesTitle": "Design, migration, maintenance and marketing work",
      "featuresTitle": "Deliverables, access and ongoing charges to compare",
      "buyingNote": "Approve a written scope, payment stages, ownership and handover. Confirm who pays for hosting, domains and online tools, and what remains available when the service ends.",
      "relatedSlugs": [
        "builders",
        "wordpress",
        "domains",
        "security",
        "email"
      ],
      "references": [
        [
          "Google: people-first content and trustworthy information",
          "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
        ]
      ]
    },
    "storage": {
      "intro": [
        "Cloud storage gives you somewhere to keep data. A website backup is a saved copy made so you can recover after a problem. Buying storage space does not automatically copy your site or create a working restore process."
      ],
      "terms": [
        [
          "Retention",
          "How long saved backup versions remain available."
        ],
        [
          "Restore",
          "Putting saved data back into a usable website or system."
        ],
        [
          "Object storage",
          "Storage that keeps data as individual objects accessed through a service."
        ]
      ],
      "comparisonTitle": "Backups, hosting storage and shop recovery",
      "alternatives": [
        {
          "slug": "ecommerce",
          "text": "For a store, set backup timing around orders and check payment and stock records after recovery."
        },
        {
          "slug": "applications",
          "text": "For a custom app, identify database and file-storage requirements alongside the application code."
        }
      ],
      "mistake": [
        "Confusing a synchronised copy with older recovery points",
        "A sync tool may copy a deletion or a damaged file. Check whether earlier versions remain available and test how to retrieve one."
      ],
      "typesTitle": "Scheduled backups, storage services and restore help",
      "featuresTitle": "Backup coverage, retention and restore costs",
      "buyingNote": "Ask for file and database coverage, copy frequency, retention and restore steps. Include storage, transfer and recovery charges, and keep a record of a successful test restore.",
      "relatedSlugs": [
        "applications",
        "ecommerce",
        "wordpress",
        "security",
        "cloud"
      ],
      "references": [
        [
          "AWS: object storage and how it stores data",
          "https://aws.amazon.com/what-is/object-storage/"
        ]
      ]
    },
    "performance": {
      "intro": [
        "A CDN, or content delivery network, uses servers in different places to deliver suitable website content closer to visitors. Caching saves a copy so it can be reused. Compression reduces the amount of data sent for supported files."
      ],
      "terms": [
        [
          "Cache",
          "A saved response or file reused for later requests."
        ],
        [
          "Origin",
          "The server or service from which a CDN gets the website content."
        ],
        [
          "Compression",
          "Encoding supported content so fewer bytes need to travel."
        ]
      ],
      "comparisonTitle": "Delivery tools or a change of hosting?",
      "alternatives": [
        {
          "slug": "cloud",
          "text": "A cloud upgrade may change available resources, but first establish whether server capacity is the actual bottleneck."
        },
        {
          "slug": "wordpress",
          "text": "For WordPress, compare plugin behaviour, page caching and hosting support together before adding another optimisation tool."
        }
      ],
      "mistake": [
        "Comparing unrelated speed scores",
        "A different page, location, cache state or test time can change the result. Compare the same task before and after one meaningful change."
      ],
      "typesTitle": "CDNs, page caches and optimisation tools",
      "featuresTitle": "Caching rules, delivery limits and testing checks",
      "buyingNote": "Confirm the included features and who configures them. Check traffic charges and cache controls, then record repeatable results for your own pages and audience.",
      "relatedSlugs": [
        "wordpress",
        "cloud",
        "ecommerce",
        "security",
        "applications"
      ],
      "references": [
        [
          "Cloudflare: how a CDN delivers content",
          "https://www.cloudflare.com/learning/cdn/what-is-a-cdn/"
        ]
      ]
    },
    "forex-vps": {
      "intro": [
        "A forex VPS runs trading-terminal software on a remote virtual server. Closing your own laptop does not close that remote application. The server, network connection and terminal still need to remain working."
      ],
      "terms": [
        [
          "Trading terminal",
          "The application used to connect to a broker and manage trading activity."
        ],
        [
          "Latency",
          "Connection delay between the server and the relevant destination."
        ],
        [
          "Remote desktop",
          "A way to use the graphical desktop of another computer over a network."
        ]
      ],
      "comparisonTitle": "A forex VPS or a general Windows server?",
      "alternatives": [
        {
          "slug": "windows",
          "text": "Use the Windows hosting guide to check licences, desktop access and operating-system support."
        },
        {
          "slug": "vps",
          "text": "Compare ordinary VPS resources and management before paying extra for a trading-related product label."
        }
      ],
      "mistake": [
        "Treating the nearest data centre as a latency guarantee",
        "The relevant destination is the broker server your terminal uses. Check that connection and the application behaviour rather than relying on a location label."
      ],
      "typesTitle": "Trading-platform hosting and full remote servers",
      "featuresTitle": "Terminal, connection and server-care checks",
      "buyingNote": "Confirm the terminal setup, operating-system licence, backup coverage and support scope. Keep application and connection testing separate from any claim about trading performance.",
      "relatedSlugs": [
        "windows",
        "vps",
        "applications",
        "storage"
      ],
      "references": [
        [
          "MetaTrader 5: platform-specific virtual hosting",
          "https://www.metatrader5.com/en/terminal/help/virtual_hosting"
        ]
      ]
    },
    "seo-vps": {
      "intro": [
        "SEO VPS hosting is a virtual-server product marketed for websites, reporting tools or other SEO workloads. Its useful specifications are the same practical ones as another VPS: CPU, memory, storage, networking and supported applications."
      ],
      "terms": [
        [
          "IP address",
          "A network address used to reach a service or device."
        ],
        [
          "IP reputation",
          "Information about an address’s observed history; it can change."
        ],
        [
          "Software licence",
          "Permission to use a particular application under its own terms."
        ]
      ],
      "comparisonTitle": "Compare the VPS before the SEO label",
      "alternatives": [
        {
          "slug": "vps",
          "text": "A standard VPS may run the same supported tools. Compare the actual resources, licences and maintenance work."
        },
        {
          "slug": "performance",
          "text": "If the problem is slow page delivery, examine caching, file size and application behaviour before buying a server marketed for SEO."
        }
      ],
      "mistake": [
        "Paying for IP wording instead of a documented allocation",
        "Ask how many usable addresses are included, what checks support the reputation claim and how replacement works. More addresses do not guarantee rankings."
      ],
      "typesTitle": "Website, reporting and audit workloads",
      "featuresTitle": "SEO applications, IP allocation and resource checks",
      "buyingNote": "Request the resource allocation, IP count, paid-tool licences and management scope in writing. Keep hosting costs separate from the work of improving useful website content.",
      "relatedSlugs": [
        "vps",
        "performance",
        "domains",
        "security",
        "professional"
      ],
      "references": [
        [
          "Google: useful content and search quality",
          "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
        ]
      ]
    },
    "n8n-vps": {
      "intro": [
        "n8n connects applications through workflows made from individual steps. Running it on a VPS means you supply the hosting environment instead of using an n8n Cloud account. The application and its saved data still need care."
      ],
      "terms": [
        [
          "Workflow",
          "A series of connected steps that carries out a job."
        ],
        [
          "Execution",
          "One run of a workflow."
        ],
        [
          "Encryption key",
          "The secret used to protect saved credentials and needed for their recovery."
        ]
      ],
      "comparisonTitle": "n8n hosting or a broader application platform?",
      "alternatives": [
        {
          "slug": "applications",
          "text": "Compare runtimes, background jobs and permanent storage if the project includes more than n8n."
        },
        {
          "slug": "storage",
          "text": "Use the backup guide to check whether you can restore the entire instance, not just a workflow export."
        }
      ],
      "mistake": [
        "Backing up workflow files but missing recovery secrets",
        "An export alone may not recover a working instance. Follow n8n’s current backup guidance and protect the data and key needed to use saved credentials."
      ],
      "typesTitle": "Self-managed servers and n8n maintenance options",
      "featuresTitle": "Workflow load, saved data and support checks",
      "buyingNote": "Confirm who maintains n8n, its database and the server. Include connected-service fees and required application features, then test both an upgrade and a full restore.",
      "relatedSlugs": [
        "applications",
        "vps",
        "storage",
        "security"
      ],
      "references": [
        [
          "n8n: self-hosting options",
          "https://docs.n8n.io/deploy/host-n8n.md"
        ],
        [
          "n8n: backup and restore requirements",
          "https://docs.n8n.io/deploy/host-n8n/keep-n8n-running/backup-and-restore.md"
        ]
      ]
    },
    "dmca-ignored-vps": {
      "intro": [
        "DMCA-ignored VPS is a marketing label about handling copyright complaints. It does not describe a special kind of server or establish permission for a particular use. The DMCA is a United States copyright law with a notice-and-takedown framework."
      ],
      "terms": [
        [
          "DMCA",
          "The United States Digital Millennium Copyright Act."
        ],
        [
          "Acceptable-use policy",
          "The provider’s written rules for permitted and prohibited service use."
        ],
        [
          "Jurisdiction",
          "The legal authority relevant to a location, company or dispute."
        ]
      ],
      "comparisonTitle": "Policy wording and server specifications are separate",
      "alternatives": [
        {
          "slug": "vps",
          "text": "Use the general VPS guide to assess resources and management without relying on a policy-related marketing label."
        },
        {
          "slug": "storage",
          "text": "Plan an independent recovery copy and a way to export data if access to the server ends."
        }
      ],
      "mistake": [
        "Treating a product headline as a contract exception",
        "A claim on a sales page may conflict with published restrictions. Get clarification tied to the exact product, supplier and location."
      ],
      "typesTitle": "Policy claims and the actual VPS service",
      "featuresTitle": "Contract, complaint-handling and recovery checks",
      "buyingNote": "Resolve conflicting policy statements before paying. The guide compares published service terms; it does not determine whether a proposed use is lawful in a particular jurisdiction.",
      "relatedSlugs": [
        "vps",
        "security",
        "storage"
      ],
      "references": [
        [
          "U.S. Copyright Office: the DMCA and notice-and-takedown framework",
          "https://www.copyright.gov/dmca/"
        ]
      ]
    },
    "magento": {
      "intro": [
        "Magento hosting supplies an environment for a Magento-based online store. The server must support the store’s exact release, extensions and required services. Check the version-specific requirements before comparing plan names."
      ],
      "terms": [
        [
          "Software stack",
          "The application and supporting services needed to run it."
        ],
        [
          "Search service",
          "The component that supports product-search functions in a compatible store setup."
        ],
        [
          "Scheduled task",
          "A job that runs at a planned time, such as processing or updating store data."
        ]
      ],
      "comparisonTitle": "Magento requirements or general store hosting?",
      "alternatives": [
        {
          "slug": "ecommerce",
          "text": "Use the broader eCommerce guide for checkout, order records and the business tasks around an online shop."
        },
        {
          "slug": "vps",
          "text": "A configurable VPS may support a suitable stack, but the server quote must include enough resources and a clear maintenance agreement."
        }
      ],
      "mistake": [
        "Choosing a Magento plan by storage alone",
        "A large disk does not establish enough memory, search capacity or a compatible application environment. Ask for the actual allocation and test the complete store."
      ],
      "typesTitle": "Managed Magento plans and configurable environments",
      "featuresTitle": "Magento compatibility, workload and backup checks",
      "buyingNote": "Confirm the exact supported stack and management work. Resolve backup exclusions, include application-maintenance costs and test checkout after an update or restore.",
      "relatedSlugs": [
        "ecommerce",
        "vps",
        "cloud",
        "storage",
        "security"
      ],
      "references": [
        [
          "Adobe Commerce: release-specific system requirements",
          "https://experienceleague.adobe.com/en/docs/commerce-operations/installation-guide/system-requirements"
        ]
      ]
    }
  }
};

for (const [slug, focus] of Object.entries(require('./service-review-focus'))) {
  const guide = module.exports.guides[slug];
  if (!guide) throw new Error('Missing comparison guide: ' + slug);
  Object.assign(guide, {title: focus.title, description: focus.description, summary: focus.summary,
    intro: [guide.intro[0], focus.lead], howTitle: focus.howTitle, how: focus.steps});
}
