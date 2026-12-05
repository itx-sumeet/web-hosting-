const faqContent = require('./faq-content.json');
const categories = {
  "vps": {
    "label": "VPS hosting",
    "short": "VPS",
    "icon": "server",
    "aliases": [
      "vps",
      "virtual server",
      "virtual private server"
    ],
    "description": "What is VPS hosting, and when do you need it? Learn about managed plans, server control, backups and costs, then compare companies that offer VPS.",
    "summary": "A virtual server gives you more control over your website’s application environment, with limits set by your plan.",
    "intro": [
      "A VPS, or virtual private server, works like a separate computer on a shared hosting machine. Your plan sets its processing power (CPU), working memory (RAM) and storage.",
      "You can often change more settings than on shared hosting. Someone still needs to update the server, protect it and keep backups. Decide whether your team or the provider will do that work."
    ],
    "variants": [
      [
        "Managed VPS",
        "The provider handles the tasks named in its support agreement. These may include server updates and checks for problems. Ask whether help with your website software is included too."
      ],
      [
        "Self-managed VPS",
        "Your team sets up and looks after the server software. This can suit a developer who needs more control. Budget for that work, backups and any paid control panel."
      ],
      [
        "VPS with an app already installed",
        "A ready-made setup can help you get started. The app still needs updates and safe access. Find out who maintains it and how you would recover its data."
      ]
    ],
    "criteria": [
      [
        "CPU and RAM",
        "These affect how much work the server can handle.",
        "What processing power and memory does this plan include?"
      ],
      [
        "Storage and data transfer",
        "You need space for files and enough data transfer for visitors.",
        "What storage and transfer limits apply?"
      ],
      [
        "Server care",
        "You and the provider may handle different tasks.",
        "Who installs updates and fixes server problems?"
      ],
      [
        "Backups",
        "A saved copy helps only when you can restore it.",
        "What is copied, how long is it kept and who restores it?"
      ],
      [
        "Extra costs",
        "A control panel or other software may cost more.",
        "Which licences and services are included in the full price?"
      ]
    ],
    "checklist": [
      "List the website or web application you need to host and the space it uses.",
      "Choose who will update and look after the server.",
      "Check the full price, server location and plan limits.",
      "Save your own backup and test a restore before moving."
    ],
    "faq": faqContent["category-vps-faq"],
    "sources": [
      [
        "AWS explanation of virtual private servers",
        "https://aws.amazon.com/what-is/vps/"
      ],
      [
        "cPanel product features",
        "https://www.cpanel.net/products/cpanel-whm-features/"
      ]
    ],
    "section": "hosting",
    "checked": "2026-11-19"
  },
  "dedicated": {
    "label": "Dedicated hosting",
    "short": "Dedicated",
    "icon": "server",
    "aliases": [
      "dedicated",
      "dedicated server",
      "dedicated hosting"
    ],
    "description": "What is dedicated hosting? Find out when a whole server makes sense, which hardware and support to compare, and what to ask before choosing a provider.",
    "summary": "Rent a whole physical server for your project, with hardware and support chosen for the work you need to do.",
    "intro": [
      "Dedicated hosting gives you a whole physical server assigned to your account. A server is a computer that runs your website or app. Other customers do not use that same machine for their hosting.",
      "Compare its processor, working memory and storage. Then decide who will update its software, protect access and keep backups. Renting the hardware does not automatically include all of that work."
    ],
    "variants": [
      [
        "Managed dedicated servers",
        "You rent the machine with an agreed support service. Ask which updates and server problems the provider handles. Help with your own app may have separate limits."
      ],
      [
        "Self-managed dedicated servers",
        "Your team runs the server software. The provider supplies the machine and its location. Check how you can access it, reinstall software and report a hardware fault."
      ],
      [
        "Servers for different workloads",
        "A large database may need more working memory. A file-heavy project may need more storage. Choose hardware around your actual work, and keep backups away from the live server."
      ]
    ],
    "criteria": [
      [
        "Hardware",
        "The processor, memory and drives shape what the server can handle.",
        "What exact machine and drive setup will I get?"
      ],
      [
        "Network limits",
        "Transfer and connection limits can affect a busy project.",
        "What data transfer, connection speed and IP addresses are included?"
      ],
      [
        "Server care",
        "A managed plan covers an agreed set of tasks.",
        "Who updates the server, control panel and website software?"
      ],
      [
        "Hardware faults",
        "You need a clear process if a part breaks.",
        "How do you find and replace faulty hardware?"
      ],
      [
        "Backups and recovery",
        "A broken or deleted file may need an older saved copy.",
        "Which backups and restore help are included in the quote?"
      ]
    ],
    "checklist": [
      "Work out the processing power, memory and storage you need.",
      "Choose who will manage the server software.",
      "Get the hardware, extras and full price in writing.",
      "Test backups and the website move before switching."
    ],
    "faq": faqContent["category-dedicated-faq"],
    "sources": [
      [
        "AWS explanation of virtual private servers",
        "https://aws.amazon.com/what-is/vps/"
      ],
      [
        "AWS explanation of cloud hosting",
        "https://aws.amazon.com/what-is/cloud-hosting/"
      ]
    ],
    "section": "hosting",
    "checked": "2026-11-19"
  },
  "cpanel": {
    "label": "cPanel hosting",
    "short": "cPanel",
    "icon": "panel",
    "aliases": [
      "cpanel",
      "cpanel hosting",
      "control panel"
    ],
    "description": "What is cPanel hosting? Learn what the dashboard does, which hosting types can use it, and how to compare backups, support and licence costs.",
    "summary": "Manage website files, domains, databases and email through a dashboard, with limits set by your hosting plan.",
    "intro": [
      "cPanel is a dashboard for managing a hosting account. It brings tasks such as uploading files, setting up email and managing domains into one place. It can also help manage databases, which store website information.",
      "The hosting plan still sets your storage and other limits. Two plans with cPanel can include different backups and support. If you manage separate client accounts, ask about WHM, a tool for managing those accounts."
    ],
    "variants": [
      [
        "Shared hosting with cPanel",
        "The provider looks after the server. You manage your hosting account through cPanel. Check the total space available for your website, databases and email."
      ],
      [
        "A VPS with cPanel",
        "Some virtual servers can run cPanel and WHM. Check the supported setup, the panel’s price and who keeps the server software updated."
      ],
      [
        "A dedicated server with cPanel",
        "A whole physical server can also use cPanel and WHM. You still need to choose suitable hardware, support and backups. Confirm how many accounts the licence allows."
      ],
      [
        "Cloud servers with cPanel",
        "Some cloud-server products support cPanel. Check the exact service before buying. A cloud hosting label does not mean the plan uses this dashboard."
      ],
      [
        "Reseller and agency accounts",
        "A reseller may use WHM to manage separate client accounts. An agency dashboard may work differently. Check client logins, account ownership and individual-site backups."
      ],
      [
        "WordPress and online stores",
        "A suitable cPanel account can host WordPress or an online store. The app still needs compatible runtime and database versions, updates and backups. The dashboard does not handle every website task."
      ]
    ],
    "criteria": [
      [
        "Account type",
        "A website account and a server-management account give different controls.",
        "Do I get cPanel alone, reseller access or WHM too?"
      ],
      [
        "Storage and email",
        "Files, databases and messages can share the same space.",
        "What are the total storage and mailbox limits?"
      ],
      [
        "Backup access",
        "A backup button does not promise automatic copies.",
        "Which backups run automatically, and what can I restore?"
      ],
      [
        "Licence cost",
        "Server panel licences may have a separate charge.",
        "Is the licence included, and how many accounts does it allow?"
      ],
      [
        "Website platform",
        "The hosting must support the app you want to run.",
        "Does this plan support my website platform and required versions?"
      ]
    ],
    "checklist": [
      "Check which hosting service and dashboard you are buying.",
      "Add up space for website files, databases and email.",
      "Confirm licence costs, account limits and backup access.",
      "Test the website and a restore before moving fully."
    ],
    "faq": faqContent["category-cpanel-faq"],
    "sources": [
      [
        "cPanel product features",
        "https://www.cpanel.net/products/cpanel-whm-features/"
      ],
      [
        "cPanel backup documentation",
        "https://docs.cpanel.net/cpanel/files/backup-for-cpanel/"
      ],
      [
        "cPanel licensing options",
        "https://www.cpanel.net/pricing/"
      ],
      [
        "WordPress hosting requirements",
        "https://wordpress.org/about/requirements/"
      ]
    ],
    "section": "hosting",
    "checked": "2026-11-19"
  },
  "ecommerce": {
    "label": "eCommerce hosting",
    "short": "eCommerce",
    "icon": "cart",
    "aliases": [
      "ecommerce",
      "e-commerce",
      "online store",
      "woocommerce",
      "magento"
    ],
    "description": "What does an online store need from hosting? Compare shop software, backups, checkout needs and support, then explore eCommerce hosting providers.",
    "summary": "Hosting for an online shop, chosen around its store software, customer orders and day-to-day needs.",
    "intro": [
      "eCommerce hosting is hosting used to run an online shop. It may be a shared account, a managed store plan or a server. Start by checking what your chosen store platform needs.",
      "A shop changes as orders arrive and stock is updated. Check how this data is backed up and restored. A test copy of the site can help you try updates before shoppers see them."
    ],
    "variants": [
      [
        "Managed store hosting",
        "The provider handles the tasks named in the service. Check which store tools are included and who looks after updates, backups and problems with the shop."
      ],
      [
        "A shop on shared hosting",
        "A smaller store may run on a suitable shared plan. Check software support and account limits. The needs of your checkout and order data still matter."
      ],
      [
        "A shop on a VPS or cloud server",
        "A store may need more server control or resources as it grows. Someone must manage the setup, updates and recovery. Compare those jobs with the support offered."
      ]
    ],
    "criteria": [
      [
        "Store platform",
        "The hosting must support your chosen shop system.",
        "Does the plan support my store platform and required versions?"
      ],
      [
        "Order backups",
        "An old copy may miss recent purchases or stock changes.",
        "How often is order data copied, and how is it restored?"
      ],
      [
        "Safe updates",
        "A broken update can affect customers and checkout.",
        "Can I test changes on a separate copy first?"
      ],
      [
        "Busy periods",
        "Sales events can create extra work for the website.",
        "Which limits apply, and how can I add resources?"
      ],
      [
        "Help with the shop",
        "Hosting support and help with custom shop code may differ.",
        "Which store problems will your support team help fix?"
      ]
    ],
    "checklist": [
      "Check the needs of your shop platform and payment service.",
      "Plan how to protect orders, stock and customer data.",
      "Confirm the full cost and help included with the plan.",
      "Test orders, payments and backups before launch."
    ],
    "faq": faqContent["category-ecommerce-faq"],
    "sources": [
      [
        "WooCommerce server recommendations",
        "https://woocommerce.com/document/server-requirements/"
      ],
      [
        "WordPress hosting requirements",
        "https://wordpress.org/about/requirements/"
      ]
    ],
    "section": "hosting",
    "checked": "2026-11-19"
  },
  "shared": {
    "label": "Shared hosting",
    "short": "Shared",
    "icon": "grid",
    "aliases": [
      "shared",
      "shared hosting",
      "web hosting",
      "website hosting"
    ],
    "description": "How does shared hosting work? Learn who it suits, what plan limits mean and how to compare storage, email, backups and prices before choosing.",
    "summary": "A hosting account on a server shared with other customers, often used for smaller websites.",
    "intro": [
      "Shared hosting puts several customers’ website accounts on one server. The server is the computer that runs the sites. The provider looks after that machine, while you manage your website.",
      "Your plan sets limits for storage and other use. If you host several sites in one account, they share those limits. Check their combined needs, along with email, backups and support."
    ],
    "variants": [
      [
        "Hosting for one website",
        "A single-site plan can suit a small website when the website platform and limits fit. Check storage for pictures, website files and the database."
      ],
      [
        "Hosting for several websites",
        "A multi-site plan lets you manage more than one site in an account. Add up their storage and other needs. Each site does not get a new set of resources."
      ],
      [
        "Shared plans with app tools",
        "Some shared plans include installers, test copies or other website tools. Check which ones come with the chosen tier and who maintains the app itself."
      ]
    ],
    "criteria": [
      [
        "Total storage and resources",
        "All sites in the account use the same overall allowance.",
        "What limits apply to the whole account?"
      ],
      [
        "Number of websites",
        "A site allowance does not show how busy each site can be.",
        "How many sites can I add, and what other limits apply?"
      ],
      [
        "Email",
        "Mailboxes may be paid extras or a short introductory offer.",
        "How many mailboxes are included, and for how long?"
      ],
      [
        "Backups",
        "You need a way to recover after a mistake or problem.",
        "What is backed up, how often and for how long?"
      ],
      [
        "Payment period",
        "A low monthly price may need years paid in advance.",
        "What is due now, and what will the next payment cover?"
      ]
    ],
    "checklist": [
      "Check that the plan supports your website platform.",
      "Add up the needs of all sites and mailboxes.",
      "Read backup, support and payment terms.",
      "Keep your own backup before moving or changing the site."
    ],
    "faq": faqContent["category-shared-faq"],
    "sources": [
      [
        "AWS explanation of virtual private servers",
        "https://aws.amazon.com/what-is/vps/"
      ],
      [
        "WordPress hosting requirements",
        "https://wordpress.org/about/requirements/"
      ]
    ],
    "section": "hosting",
    "checked": "2026-11-19"
  },
  "wordpress": {
    "label": "WordPress hosting",
    "short": "WordPress",
    "icon": "document",
    "aliases": [
      "wordpress",
      "wordpress hosting",
      "managed wordpress",
      "dreamPress",
      "easywp"
    ],
    "description": "What is WordPress hosting? Compare setup tools, managed help, updates, backups and test sites, then find plans that fit your WordPress website.",
    "summary": "Hosting for WordPress sites, with setup, updates and other tools that vary between plans.",
    "intro": [
      "WordPress is software for building and updating a website. WordPress hosting provides a place to run it. Some plans offer basic setup tools; others include help with parts of its care.",
      "Check what that help covers. A theme controls the site’s design, and plugins add features. Those parts may need separate updates. A test copy, often called staging, lets you try changes before publishing."
    ],
    "variants": [
      [
        "Shared hosting that supports WordPress",
        "A suitable shared account can run WordPress. It may include an installer, but you may still need to handle updates, backups and website problems."
      ],
      [
        "Managed WordPress",
        "The provider handles an agreed set of WordPress tasks. Check core updates, plugin help, backups and test sites. The word managed does not cover every possible job."
      ],
      [
        "WordPress on a VPS or server",
        "A team can install WordPress on its own server setup. This offers more control, but the server and website both need care. Decide who will do that work."
      ]
    ],
    "criteria": [
      [
        "Supported software",
        "WordPress, themes and plugins need compatible software.",
        "Does the plan meet my site’s current requirements?"
      ],
      [
        "Updates",
        "Different parts of the website need regular care.",
        "Who updates WordPress, themes and plugins?"
      ],
      [
        "Testing changes",
        "A test copy helps protect the live website.",
        "Does this plan include staging, and how do I publish changes?"
      ],
      [
        "Backups",
        "You may need to undo a mistake or failed update.",
        "What is copied, how long is it kept and how do I restore it?"
      ],
      [
        "Help with the site",
        "Custom code and plugin problems may sit outside support.",
        "Which website problems will your team help investigate?"
      ]
    ],
    "checklist": [
      "Check the needs of WordPress, your theme and plugins.",
      "Choose the update tasks you want help with.",
      "Compare test-site tools, backups and support.",
      "Test the site and a restore before completing a move."
    ],
    "faq": faqContent["category-wordpress-faq"],
    "sources": [
      [
        "WordPress hosting requirements",
        "https://wordpress.org/about/requirements/"
      ],
      [
        "cPanel backup documentation",
        "https://docs.cpanel.net/cpanel/files/backup-for-cpanel/"
      ]
    ],
    "section": "hosting",
    "checked": "2026-11-19"
  },
  "cloud": {
    "label": "Cloud hosting",
    "short": "Cloud",
    "icon": "cloud",
    "aliases": [
      "cloud",
      "cloud hosting",
      "cloud server"
    ],
    "description": "What is cloud hosting? Learn how website plans, virtual servers and app platforms differ. Compare upgrades, costs, backups and support before buying.",
    "summary": "Website and app hosting on a provider’s computing system, with different levels of control and support.",
    "intro": [
      "Cloud hosting runs a website or app on a provider’s computing system. You rent the service instead of buying the hardware. It can be a managed website plan, a virtual server or a platform for apps.",
      "Those products work differently. Some let you change resources easily, while others have fixed limits. Ask what happens when your site gets busier and who looks after its software and backups."
    ],
    "variants": [
      [
        "Managed cloud website plans",
        "These focus on running websites with an agreed level of help. Check the storage, site limits and upgrade steps. Cloud does not automatically mean unlimited resources."
      ],
      [
        "Virtual cloud servers",
        "You rent a virtual server and choose a suitable setup. Depending on the plan, your team may handle the operating system, security, software and backups."
      ],
      [
        "Platforms for apps",
        "An app platform may handle more of the server work for you. Check supported software, how updates are published and which data stays safe between updates."
      ]
    ],
    "criteria": [
      [
        "Type of product",
        "A website plan and a server involve different jobs.",
        "Am I buying a managed website account, a server or an app platform?"
      ],
      [
        "Resources and upgrades",
        "The site needs enough power and storage for its work.",
        "What are the limits, and how can I change them?"
      ],
      [
        "Charges",
        "Fixed fees and usage-based charges work differently.",
        "What is included, and which usage can add to the bill?"
      ],
      [
        "Keeping the site online",
        "The cloud label alone does not explain failure recovery.",
        "What happens if the server or another part of the service fails?"
      ],
      [
        "Data recovery",
        "Your files and settings need usable backup copies.",
        "What is backed up, and how can I restore or export it?"
      ]
    ],
    "checklist": [
      "Choose the type of cloud product your project needs.",
      "Check its limits, upgrade steps and support.",
      "Add storage, transfer and optional tools to the full cost.",
      "Test how to publish, export data and restore a backup."
    ],
    "faq": faqContent["category-cloud-faq"],
    "sources": [
      [
        "AWS explanation of cloud hosting",
        "https://aws.amazon.com/what-is/cloud-hosting/"
      ],
      [
        "AWS explanation of virtual private servers",
        "https://aws.amazon.com/what-is/vps/"
      ]
    ],
    "section": "hosting",
    "checked": "2026-11-19"
  },
  "reseller": {
    "label": "Reseller and agency hosting",
    "short": "Reseller",
    "icon": "accounts",
    "aliases": [
      "reseller",
      "reseller hosting",
      "agency",
      "agency hosting"
    ],
    "description": "What is reseller hosting, and how does agency hosting differ? Compare client accounts, control panels, backups, support and costs before choosing.",
    "summary": "Hosting and tools for looking after client websites, with account setups that vary by product.",
    "intro": [
      "Reseller hosting can let you sell separate hosting accounts to clients. Agency hosting may instead help you manage several websites through one dashboard. Check how the accounts work before comparing the price.",
      "Decide who owns each account and answers client questions. Also find out how a client can move away later. Check panel costs, account limits and whether one website can be restored on its own."
    ],
    "variants": [
      [
        "Reseller account plans",
        "These give you an agreed amount of space and tools for creating client accounts. Check account limits, client logins and which server jobs the provider handles."
      ],
      [
        "Agency website plans",
        "These may focus on team access, updates and test sites across many projects. They may not create a separate resale account for each client."
      ],
      [
        "Client websites on a server",
        "An agency can run client sites on a suitable server. It must plan account separation, licences, security and recovery, with a clear support agreement."
      ]
    ],
    "criteria": [
      [
        "Account setup",
        "Separate client accounts and one shared dashboard work differently.",
        "Will each client have an independent account?"
      ],
      [
        "Limits and licences",
        "More clients can mean higher storage or panel costs.",
        "How many accounts, how much storage and which licences are included?"
      ],
      [
        "Client access",
        "Ownership matters when a client changes supplier.",
        "Who owns the account, and how can the client move it?"
      ],
      [
        "Individual-site recovery",
        "One client’s restore should have a clear effect on other sites.",
        "Can I restore one client without changing everyone else’s data?"
      ],
      [
        "Support duties",
        "Your agency and the provider may answer different requests.",
        "Who helps the end client, and which problems must our team handle?"
      ]
    ],
    "checklist": [
      "Choose separate client accounts or a shared agency workflow.",
      "Add up storage, account and panel-licence needs.",
      "Agree client ownership, access and moving arrangements.",
      "Test a backup and restore for one client website."
    ],
    "faq": faqContent["category-reseller-faq"],
    "sources": [
      [
        "cPanel product features",
        "https://www.cpanel.net/products/cpanel-whm-features/"
      ],
      [
        "cPanel licensing options",
        "https://www.cpanel.net/pricing/"
      ]
    ],
    "section": "hosting",
    "checked": "2026-11-19"
  }
};

Object.assign(categories, require('./service-categories'));
Object.assign(categories, require('./specialist-categories'));
const education = require('./service-education');
const guideContent = require('./service-guide-content');
const reviewFocus = require('./service-review-focus');
for (const [slug, category] of Object.entries(categories)) {
  if (!category.education && !education[slug]) throw new Error('Missing service education for '+slug);
  category.education ||= education[slug];
  category.reviewFocus = reviewFocus[slug];
  if (!category.reviewFocus) throw new Error('Missing service review criteria for '+slug);
  category.educationUpdated = '2026-11-21';
  const editorial = guideContent.guides[slug];
  if (!editorial) throw new Error('Missing guide content for '+slug);
  category.editorial = editorial;
  category.contentUpdated = guideContent.updated;
  category.seoTitle = editorial.title;
  category.description = editorial.description;
  category.summary = editorial.summary;
  category.intro = editorial.intro;
  category.relatedSlugs = editorial.relatedSlugs;
  category.slug = slug;
  category.icon = slug;
  category.section ||= 'hosting';
  category.checked ||= require('./service-categories')[slug] ? '2026-11-20' : '2026-11-19';
  category.path = '/hosting/'+slug;
  category.title = category.seoTitle || category.label+': uses, features and buying guide';
}
function providersFor(category, catalogue) {
  return Object.entries(catalogue).flatMap(([id,company])=>{
    const services=company.services.filter(service=>service.categories.includes(category.slug));
    return services.length?[{id,services}]:[];
  });
}
module.exports={categories,providersFor};
