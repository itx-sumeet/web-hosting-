const faq = require('./faq-content.json');
const product = key => 'https://www.bigcloudy.com/'+key;
const terms = ['BigCloudy hosting terms and backup policy','https://www.bigcloudy.com/terms-of-service'];

module.exports = {
  'forex-vps': {
    label: 'Forex VPS hosting', short: 'Forex VPS', icon: 'server',
    aliases: ['forex VPS','MT4 VPS','MT5 VPS','trading VPS','remote trading terminal'],
    seoTitle: 'Forex VPS Hosting: MT4/MT5 Plans & Buying Guide',
    description: 'Learn how forex VPS hosting supports MT4 and MT5 terminals. Compare BigCloudy plans, server resources, billing terms, latency and Windows checks.',
    summary: 'Run supported trading terminals on a remote server, with resources and a network location chosen for the applications you actually use.',
    intro: [
      'A forex VPS is a virtual server used for trading terminals and related applications. It runs separately from your own computer, so a local power cut or closed laptop does not automatically stop the remote application. Server outages, application errors and network failures can still interrupt it.',
      'Start with the exact terminal, operating system and broker connection you need. CPU and RAM determine how much software can run together; a suitable location helps reduce the network journey to the broker’s server. Hosting is infrastructure, not a guarantee about execution quality or trading returns.'
    ],
    variants: [
      ['Windows VPS with remote desktop','A Windows environment may suit software that expects Windows. Check the actual version, administrator access, licence charges and remote-desktop connections. An advertised platform name does not establish that every required add-on is installed.'],
      ['A virtual service inside a trading platform','Platform-specific virtual hosting can work differently from a full remote computer. Check application restrictions, migration steps and whether you need a graphical Windows desktop before treating two products as equivalent.'],
      ['Several terminals on one server','Resource use changes with the number of terminals, charts and automated tasks. Test your own workload and leave spare memory. A higher plan can add capacity without proving a fixed number of accounts will run reliably.']
    ],
    criteria: [
      ['Operating system and licences','Your software must run on the selected environment.','Which Windows version, licences and administrator or RDP access are included?'],
      ['Broker-server latency','The useful connection is to your broker’s actual server.','Can I test the proposed location against that exact endpoint?'],
      ['CPU, RAM and terminals','Simultaneous applications compete for finite resources.','What resources are allocated, and how can I measure usage before expanding?'],
      ['Recovery and access','An unattended application still needs monitoring and recovery.','Who handles operating-system updates, failed applications and restores?'],
      ['Billing and transfer','The low monthly equivalent may require a full year paid at once.','What are the complete first payment, renewal, transfer limits and extra charges?']
    ],
    checklist: ['Name the trading applications, add-ons and operating system you need.','Test a proposed server location against the broker connection you will use.','Confirm licences, updates, monitoring and independent backups in writing.','Compare the full billing term and test the application before relying on unattended operation.'],
    faq: faq['category-forex-vps-faq'],
    sources: [['BigCloudy Forex VPS product and named plans',product('forex-vps-hosting')],['MetaTrader 5: virtual hosting for continuous platform operation','https://www.metatrader5.com/en/terminal/help/virtual_hosting'],terms],
    checked: '2026-11-21', specialistKey: 'forex-vps-hosting', parentSlug: 'vps', relatedSlugs: ['vps','windows','applications'],
    education: {
      whatTitle: 'What is forex VPS hosting?',
      whyTitle: 'Why use a separate server for trading software?',
      why: ['A remote server can separate terminal operation from the reliability of your personal computer and home connection. It can also provide an environment you can reach from more than one device, provided access is secured and the server remains available.','The useful benefit depends on your workload and broker connection. Compare actual network measurements, application compatibility and recovery support. Choose around those requirements rather than promises of instant execution or better financial results.'],
      consideration: 'BigCloudy lists remote-desktop and trading-platform features alongside general Linux wording. Confirm the exact Windows setup and licence. Its terms recommend paid backup solutions for VPS customers; do not assume a general backup claim covers this product.',

    }
  },
  'seo-vps': {
    label: 'SEO VPS hosting', short: 'SEO VPS', icon: 'server',
    aliases: ['SEO VPS','SEO server','SEO hosting','technical SEO tools','multi-site VPS','Class C IP','clean IP VPS','fresh IP hosting'],
    seoTitle: 'SEO VPS Hosting: Class C IPs, Clean IPs & Plans',
    description: 'Compare SEO VPS hosting, Class C IP claims and clean IP checks. See BigCloudy plans, billing, IP allocation questions and limits of fresh-IP promises.',
    summary: 'Compare SEO VPS resources, Class C IP allocation and clean IP claims, with practical checks for reputation, software, support and total cost.',
    intro: ['SEO VPS hosting is a virtual-server product marketed around websites, SEO software and related workloads. The important specifications are still CPU, memory, storage, networking, software compatibility and the agreement about who manages the server. The label is not a technical standard or a search-engine endorsement.','A suitable environment can support your own websites, scheduled reports and permitted technical audits. It cannot establish the usefulness of your content or guarantee a position in search results. IP-diversity and rapid-ranking claims should be considered separately from the resources included with an order.'],
    variants: [
      ['A server for your own websites','Compare site isolation, caching, application updates and backups. Several websites on one server still share the plan’s CPU, memory and storage; a high domain allowance does not create unlimited resources.'],
      ['A host for permitted audit software','Check the software’s operating system, licence and resource requirements. Automated tools also need to respect the services and sites they access, including relevant access policies and usage limits.'],
      ['A managed environment for client projects','Agree which maintenance tasks the provider handles and which belong to your team. Ask about separate access, restore procedures, control-panel licences and what happens when a client leaves.']
    ],
    criteria: [
      ['Actual resource allocation','The server must handle your real websites and tools.','What CPU, RAM, storage and network limits apply to the selected tier?'],
      ['Class C IP allocation','Several IP addresses can belong to the same /24 range.','How many dedicated IPv4 addresses and distinct /24 ranges are included, and what costs extra?'],
      ['Clean IP checks and replacement','A newly assigned address can have a history of previous use.','Which dated reputation checks are provided, and what happens if a supplied IP has existing abuse issues?'],
      ['Software and licences','An installer is different from a commercial software subscription.','Which operating systems and control panels are supported, and which licences are included?'],
      ['Maintenance and recovery','Client websites need a clear division of responsibility.','Who installs updates, monitors the server and restores a failed website?'],
      ['Acceptable use and search policies','Hosting marketing does not replace a search engine’s rules.','Are the intended tools and activities allowed by the host and the services they access?']
    ],
    checklist: ['List the websites and permitted software you need to run.','Confirm dedicated IP counts, distinct /24 ranges, extra charges and server locations.','Request dated IP reputation checks and written replacement terms for existing abuse issues.','Confirm licences, resource limits, maintenance and independent recovery arrangements.','Compare the full payment term; newly assigned IPs are not proof of an unused history or better rankings.'],
    ipGuide: {
      title: 'Class C, clean and fresh IPs: what to check',
      intro: 'BigCloudy lists C-Class Clean IP on all four SEO VPS plans and advertises multiple dedicated IPv4 ranges. Confirm the actual allocation and reputation checks for your order; we have not tested addresses assigned to customers.',
      definitions: [
        ['Class C and /24 ranges','Class C is legacy IPv4 terminology associated with a /24 block. Ask how many distinct /24 ranges are supplied. Different addresses can share the same range, and different ranges do not establish separate providers or server locations.'],
        ['Clean IPs','Ask which reputation services and relevant blocklists were checked, and when. A clear result on one service does not prove a complete usage history. Some blocklists contain policy entries for legitimate addresses, so the reason for any listing matters.'],
        ['Fresh IPs','An address newly assigned to your account may have previous users. Ask what fresh means in the order and request evidence for any claim that an address has never been used.']
      ],
      checks: [
        'How many dedicated IPv4 addresses and distinct /24 ranges does this plan include?',
        'Do extra IPs, different ranges or specific locations cost more?',
        'Which reputation and blocklist checks are performed on the actual supplied addresses, and on what date?',
        'What history or allocation evidence supports a fresh or never-used claim?',
        'Will the provider replace an IP with pre-existing abuse issues, and under which written terms?'
      ],
      note: 'Google says a dedicated IP is not required for SEO. Choose IP features around your actual network needs; clean IP claims and subnet diversity do not guarantee better rankings.'
    },
    faq: faq['category-seo-vps-faq'],
    sources: [['BigCloudy SEO VPS product and named plans',product('seo-vps-hosting')],['ARIN: CIDR and legacy IP class sizes','https://www.arin.net/reference/materials/cidr.pdf'],['Spamhaus: how IP reputation is assessed','https://www.spamhaus.org/ip-reputation/'],['Spamhaus: blocklists and their different purposes','https://www.spamhaus.org/blocklists/'],['ARIN: reassigned IPv4 blocks and previous reputation','https://www.arin.net/resources/guide/ipv4/blocks_cleared/'],['Google Search Central: shared hosting and dedicated IPs','https://www.youtube.com/watch?v=VQpRU8aqSZk'],['Google Search Central: spam policies, including link spam','https://developers.google.com/search/docs/essentials/spam-policies'],terms],
    checked: '2026-11-21', specialistKey: 'seo-vps-hosting', parentSlug: 'vps', relatedSlugs: ['vps','performance','domains','security'],
    education: {
      whatTitle: 'What is SEO VPS hosting?', whyTitle: 'Why choose a separate server for website and audit workloads?',
      why: ['A configurable server can help a team choose its own software, separate client environments and monitor resources. Those operational controls may be useful even when no special SEO label is attached to the product.','Compare the same features against an ordinary VPS. Paid tool subscriptions, a control panel and management support may cost extra. Google’s published spam policies remain relevant to links and automated activity regardless of which hosting service supplies the infrastructure.'],
      consideration: 'BigCloudy advertises C-Class Clean IP. Ask for the actual dedicated IP count, distinct /24 ranges, dated reputation checks and replacement terms. A newly assigned address is not proof it has never been used. Google does not require a dedicated IP for SEO.',

    }
  },
  'n8n-vps': {
    label: 'n8n VPS hosting', short: 'n8n VPS', icon: 'grid',
    aliases: ['n8n VPS','n8n hosting','self-hosted n8n','workflow automation','automation server'],
    seoTitle: 'n8n VPS Hosting: Self-Hosting, Plans & Resource Guide',
    description: 'Plan a self-hosted n8n deployment. Review BigCloudy VPS resources and billing, workflow capacity, server management, credential backups and support.',
    summary: 'Run n8n workflows on your own server, with capacity, updates and recovery planned around the jobs and connections your business depends on.',
    intro: ['n8n connects applications through workflows made from individual steps. A self-hosted deployment runs on infrastructure you control rather than a hosted n8n Cloud account. A VPS supplies the server; the application, database, credentials and connected services still need to be configured and maintained.','Capacity depends on the work being done. Concurrent executions, large files, complex transformations and retained execution history can consume memory and storage. A product advertised without per-execution hosting charges still has finite resources, while connected APIs may have their own limits and fees.'],
    variants: [
      ['A preinstalled self-managed VPS','An installer can shorten the initial setup. Confirm who updates n8n and its containers, maintains the database and secures access after installation. A ready-to-run application is not a complete ongoing management agreement.'],
      ['A server maintained by your team','A developer or administrator can choose the database, deployment method and update schedule. That flexibility also creates responsibility for access control, backups, monitoring and tested restoration.'],
      ['A larger deployment with workers','High-volume workloads may need a different architecture. n8n documents queue mode, concurrency controls and execution-data management. Compare the whole deployment rather than expecting more workflows to fit indefinitely on one small machine.']
    ],
    criteria: [
      ['Memory and concurrency','Several simultaneous or data-heavy jobs can exhaust a small server.','How will we measure workload memory and limit concurrent executions?'],
      ['Deployment and updates','A one-click install still needs ongoing maintenance.','Who updates n8n, containers, the database and operating system?'],
      ['Persistent data and credentials','A workflow export alone may not restore working connections.','Are the database, encryption configuration and required credentials recoverable?'],
      ['HTTPS and external connections','Webhooks and integrations need suitable secure access.','How are the hostname, TLS, inbound webhooks and outbound API limits configured?'],
      ['Software features and total cost','Hosting fees do not describe every application or API charge.','Which n8n features, management services and third-party costs are included?']
    ],
    checklist: ['List workflows, connected APIs, data sizes and expected concurrency.','Choose a deployment and database arrangement your team can maintain.','Secure access and back up persistent data and recovery configuration.','Test actual jobs, restores and alerting before making the server business-critical.'],
    faq: faq['category-n8n-vps-faq'],
    sources: [['BigCloudy n8n VPS product and named plans',product('n8n-vps-hosting')],['n8n: self-hosted Docker Compose deployment','https://docs.n8n.io/deploy/host-n8n/install-options/install-using-docker-compose.md'],['n8n: scaling, concurrency and execution data','https://docs.n8n.io/deploy/host-n8n/configure-n8n/scaling.md'],terms],
    checked: '2026-11-21', specialistKey: 'n8n-vps-hosting', parentSlug: 'vps', relatedSlugs: ['applications','vps','storage','security'],
    education: {
      whatTitle: 'What is n8n VPS hosting?', whyTitle: 'Why self-host n8n on a VPS?',
      why: ['A self-hosted environment can give a technically capable team control over its deployment, persistent data and connections. It can be useful when an integration needs a custom network arrangement or a configuration the team wants to maintain itself.','That control comes with operational work. n8n’s official documentation covers deployment and scaling; the correct setup depends on the components you use. For example, optional assistant and sandbox services can need more resources than a small core installation. Choose a plan around a tested deployment, not a universal minimum.'],
      consideration: 'BigCloudy’s plan cards say self managed. Its support description separates VPS issues from workflow questions. Confirm who maintains the application and database. Unlimited execution wording does not remove CPU, RAM, transfer, external API or software-feature limits.',

    }
  },
  'dmca-ignored-vps': {
    label: 'DMCA-ignored VPS hosting', short: 'DMCA-ignored VPS', icon: 'server',
    aliases: ['DMCA ignored VPS','DMCA hosting','copyright notices','offshore VPS policy'],
    seoTitle: 'DMCA-Ignored VPS Hosting: Policies, Plans & Limits',
    description: 'Understand the DMCA-ignored VPS label. Review BigCloudy plans, copyright-policy conflicts, server jurisdiction, acceptable use and backup questions.',
    summary: 'Examine the written notice-handling and acceptable-use rules behind a DMCA-ignored VPS label before comparing the advertised server resources.',
    intro: ['DMCA-ignored VPS is a marketing label about the handling of copyright complaints. It does not by itself define a technical server configuration or establish an exception from applicable rules. The DMCA is a United States copyright law; the Copyright Office explains its notice-and-takedown framework.','Read the provider’s contract and acceptable-use policy alongside its product page. Ask for the server jurisdiction, the entity supplying the service, complaint-handling procedure and any written product-specific exception. An overseas server address and a promise of privacy do not establish that a particular use is permitted.'],
    variants: [
      ['A VPS sold with a notice-handling claim','The resources may resemble an ordinary virtual server. What needs separate scrutiny is the written procedure for complaints, suspension, appeals and applicable contractual restrictions.'],
      ['An offshore server location','Offshore describes a location relative to a customer or business. It is separate from a provider’s copyright policy. Confirm the actual country and contractual terms rather than relying on a general location label.'],
      ['Hosting for material you are entitled to publish','Owners and authorised publishers should still plan a process for reviewing notices, documenting rights and contacting the host. A product label does not replace that evidence or the provider’s written conditions.']
    ],
    criteria: [
      ['Written acceptable-use policy','The contract may place limits on broader marketing language.','Which written terms govern copyright complaints and repeat infringement for this exact product?'],
      ['Jurisdiction and provider','A broad offshore claim does not identify the service arrangement.','Where is the actual server and which entity supplies the contract?'],
      ['Notice and suspension process','A complaint may affect availability even when a label suggests otherwise.','How are notices reviewed, customers contacted and disputed decisions handled?'],
      ['Resources and software','Policy branding does not create extra computing capacity.','Which CPU, RAM, storage, IP allocation and operating systems are included?'],
      ['Backup and recovery','Recovery promises need a clear scope and price.','Are backups included or paid, and what can be restored after suspension or failure?']
    ],
    checklist: ['Confirm that you have the necessary rights and permissions for the material you publish.','Obtain the exact jurisdiction and written product-specific conditions.','Resolve any mismatch between marketing, acceptable-use and backup terms.','Keep independent recovery copies and a contact process for notices and service problems.'],
    faq: faq['category-dmca-ignored-vps-faq'],
    sources: [['BigCloudy DMCA-ignored VPS product and named plans',product('dmca-ignored-vps-hosting')],['BigCloudy acceptable-use and copyright restrictions','https://www.bigcloudy.com/policy-aup'],['U.S. Copyright Office: the Digital Millennium Copyright Act','https://www.copyright.gov/dmca/'],terms],
    checked: '2026-11-21', specialistKey: 'dmca-ignored-vps-hosting', parentSlug: 'vps', relatedSlugs: ['vps','security','storage'],
    education: {
      whatTitle: 'What does DMCA-ignored VPS hosting mean?', whyTitle: 'Why compare the policy before the server?',
      why: ['The meaningful comparison is the written complaint-handling process, service agreement and actual infrastructure location. A reader considering hosting marketed around complaint policies needs those details to assess the product’s suitability.','We found a material mismatch: BigCloudy’s product marketing makes broad statements about copyright notices, while its acceptable-use policy restricts unauthorised use of protected material and describes termination for repeat infringement. This guide records both sources and does not present the marketing label as legal immunity.'],
      consideration: 'The marketing page does not establish permission to host infringing material. BigCloudy’s written copyright restrictions still need to be reconciled with any claimed exception. Ask for clarification tied to your product and location; the same source review also found conflicting VPS-backup wording.',

    }
  },
  magento: {
    label: 'Magento hosting', short: 'Magento', icon: 'cart',
    aliases: ['Magento hosting','Magento 2 hosting','Magento Open Source','Adobe Commerce hosting','Magento store'],
    seoTitle: 'Magento Hosting: Plans, Requirements & Backup Checks',
    description: 'Compare Magento hosting requirements with BigCloudy’s published plans. Check PHP, database and search compatibility, store resources, billing and backups.',
    summary: 'Choose hosting around your exact Magento release, store workload and recovery needs, then compare the provider’s published plans and management scope.',
    intro: ['Magento hosting is an environment intended to run a Magento-based online store. The product name is only the starting point: the server must support the exact application release, extensions and required services your shop uses. Adobe’s requirements matrix identifies compatible dependencies by release.','Storage and website counts are useful, but they do not describe CPU, RAM, search-service capacity or the work needed to keep a store secure. Plan for product images, databases, background jobs, checkout traffic and recovery. Confirm which tasks are included in a service advertised as managed and which remain with your developer.'],
    variants: [
      ['A Magento plan advertised as managed','Check whether management includes the operating system, Magento patches, extensions and the search service. A one-click installation and general support are different from a complete application-maintenance agreement.'],
      ['Magento on a configurable VPS','A VPS can provide more control over software and resources, but someone must maintain the stack. Compare the full deployment and support cost rather than assuming a server quote includes application administration.'],
      ['A separate development or staging store','A test environment can help you evaluate updates before changing the live shop. Confirm how copies are created, how customer data is protected and what a deployment or restore might overwrite.']
    ],
    criteria: [
      ['Application and stack versions','Magento releases require compatible software dependencies.','Which exact PHP, database and search-engine versions are supported for my release?'],
      ['CPU, memory and storage','A high site count is not a performance specification.','What CPU and RAM limits apply, and are search, cache and database resources included?'],
      ['Management responsibilities','Store software and server maintenance are separate jobs.','Who applies security patches, updates extensions and fixes application problems?'],
      ['Complete-store recovery','Images, orders, databases and configuration must be recoverable.','Are media files included, how long are copies kept and how quickly can we restore?'],
      ['Payment period and extras','Promotional equivalents can require a long commitment.','What is due today, what renews later and which licences or add-ons cost extra?']
    ],
    checklist: ['Identify your Magento release, extensions and required software versions.','Request actual CPU, RAM, search-service and store-storage limits.','Confirm application maintenance and complete-store backup coverage.','Test an update, restore and checkout before moving the live store or committing to a long term.'],
    faq: faq['category-magento-faq'],
    sources: [['BigCloudy Magento product and named plans',product('magento-hosting')],['Adobe Commerce: version-specific system requirements','https://experienceleague.adobe.com/en/docs/commerce-operations/installation-guide/system-requirements'],terms,['BigCloudy refund policy and exclusions','https://www.bigcloudy.com/refund-policy']],
    checked: '2026-11-21', specialistKey: 'magento-hosting', parentSlug: 'ecommerce', relatedSlugs: ['ecommerce','vps','cloud','cpanel'],
    education: {
      whatTitle: 'What is Magento hosting?', whyTitle: 'Why choose hosting around your store’s software?',
      why: ['A compatible environment brings together the application runtime, database, search service and tools a store needs. A host familiar with that stack may be useful, but the offer should identify the supported versions and actual responsibilities.','A shop also needs an operational plan: secure updates, protected customer information, recoverable order data and a tested checkout. Choose capacity around real store behaviour and documented limits rather than a website allowance or a general speed claim.'],
      consideration: 'BigCloudy’s named Magento cards publish websites, storage and email, but do not state CPU or RAM allowances. The product describes broad daily backups, while the general terms include narrower complimentary-backup exclusions. Confirm software compatibility, media-file coverage and the exact management agreement.',

    }
  }
};
