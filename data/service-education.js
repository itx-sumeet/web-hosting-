// Service definitions, reasons and considerations. Provider-review priorities live in service-review-focus.js.
module.exports = {
  "vps": {
    "whatTitle": "What is VPS hosting?",
    "whyTitle": "Why would you choose a VPS?",
    "why": [
      "A VPS can help when your website needs settings or a web application environment that shared hosting does not allow. You get a separate place to set things up around your project.",
      "It can also mean more work. Choose a managed plan if you need help with server care. Check exactly which tasks that help covers."
    ],
    "consideration": "A bigger server will not fix every slow website. First find out whether the problem is your plan, your code or something else."
  },
  "dedicated": {
    "whatTitle": "What is dedicated hosting?",
    "whyTitle": "Why use a whole server?",
    "why": [
      "A dedicated server can suit a project that needs particular hardware or a machine used only by its own account. It gives a team clear control over how that machine is set up.",
      "That control brings work and cost. Compare hardware repairs, software care, backups and support together. The processor name alone does not tell you whether a plan fits."
    ],
    "consideration": "One server is still one machine. If it fails, your site may stop. Plan how to recover, and whether another server is needed to keep the service running."
  },
  "cpanel": {
    "whatTitle": "What is cPanel hosting?",
    "whyTitle": "Why use the cPanel dashboard?",
    "why": [
      "cPanel can make everyday hosting jobs easier to find. You can manage many tasks through a screen instead of typing server commands.",
      "It can also be familiar to a developer who helps with your site. Compare the hosting and support as well as the dashboard, because those decide what the account can do."
    ],
    "consideration": "Providers can turn particular tools on or off. Check the features and backup controls available in your chosen plan."
  },
  "ecommerce": {
    "whatTitle": "What is eCommerce hosting?",
    "whyTitle": "Why does store hosting need extra care?",
    "why": [
      "Customers need product pages, baskets and checkout to work. Your business also needs accurate records of orders and stock. These jobs make an online shop different from a simple information website.",
      "Suitable hosting supports the shop platform and a clear way to recover data. Choose around how your store works, its busy periods and the person who will maintain it."
    ],
    "consideration": "Hosting alone does not prove that your payment setup meets all security rules. Follow the requirements of your payment service and the rules that apply to your business."
  },
  "shared": {
    "whatTitle": "What is shared hosting?",
    "whyTitle": "Why start with shared hosting?",
    "why": [
      "Shared hosting can be a practical choice for a simple website. The provider looks after the server, so you can spend more time on the website itself.",
      "Choose a plan that supports your website platform and fits your expected use. If you want several sites, compare their total needs instead of choosing by the website limit alone."
    ],
    "consideration": "Shared plans usually give you less control over server software. Check the requirements first if your website needs a custom setup."
  },
  "wordpress": {
    "whatTitle": "What is WordPress hosting?",
    "whyTitle": "Why choose a WordPress-focused plan?",
    "why": [
      "A WordPress plan may make setup and routine care easier. Its value comes from the tools and help you will actually use, such as backups or a safe place to test updates.",
      "Read the task list before paying for managed help. Compare what the provider does with the work left to you, then check the full price."
    ],
    "consideration": "You still need to check that the website works. Confirm who fixes a problem if a theme, plugin or update breaks it."
  },
  "cloud": {
    "whatTitle": "What is cloud hosting?",
    "whyTitle": "Why consider cloud hosting?",
    "why": [
      "Cloud services let you rent computing resources without owning the hardware. A suitable product may make it easier to add resources or create another website or app setup.",
      "Choose the service around the work you can manage. A ready-to-use website plan and a server you maintain yourself can have very different costs and support."
    ],
    "consideration": "Ask about automatic upgrades and recovery after a fault. A single cloud server does not by itself keep an app running when that server fails."
  },
  "reseller": {
    "whatTitle": "What is reseller and agency hosting?",
    "whyTitle": "Why choose hosting for client work?",
    "why": [
      "Looking after client sites means managing access, resources and support for other people. A suitable service can help you keep those tasks organised.",
      "Choose the account setup that fits your work. Separate reseller accounts can suit hosting sales, while an agency dashboard may suit a team handling website care."
    ],
    "consideration": "The provider may support your agency rather than each client. Agree who answers clients and who handles server or website problems."
  },
  "windows": {
    "whatTitle": "What is Windows hosting?",
    "whyTitle": "Why choose a Windows server?",
    "why": [
      "Windows web hosting can suit a website or web app that needs a Windows environment. The operating system on your own laptop does not decide what hosting the website needs.",
      "A Windows VPS is a different service. It may also run supported Windows desktop programs when installation rights, remote access and licences are included or arranged. Check the exact plan."
    ],
    "consideration": "Some modern apps can run on more than one operating system. Ask the developer which parts of your app actually need Windows."
  },
  "applications": {
    "whatTitle": "What are app and automation services?",
    "whyTitle": "Why choose hosting around your app?",
    "why": [
      "An app may need a database, scheduled jobs or an application environment that a basic website plan does not support. Checking those needs first can save a difficult move later.",
      "A managed service may reduce some setup work. A server you manage yourself may give more control. Choose the balance that fits the project and the skills available."
    ],
    "consideration": "An installer gets the app started. You still need a plan for updates, passwords, backups and tasks that stop working."
  },
  "gaming": {
    "whatTitle": "What is game server hosting?",
    "whyTitle": "Why use a hosted game server?",
    "why": [
      "A hosted server gives players a separate place to join a shared game world. It can keep the game setup separate from one player’s home computer.",
      "Choose around the game and how your group plays. A game dashboard may simplify common jobs. A general server may offer more control and more work."
    ],
    "consideration": "A stated player limit is not a promise about every game setup. Mods, world size and player activity can change how much server power you need."
  },
  "email": {
    "whatTitle": "What is business email?",
    "whyTitle": "Why use an address at your own domain?",
    "why": [
      "A domain-based address gives customers a clear way to contact your business. It also helps you plan staff accounts and decide who controls them when people join or leave.",
      "Choose the tools around how your team works. A simple mailbox may be enough for one person. A team suite may add calendars or shared documents at a different price."
    ],
    "consideration": "An alias is an extra address that can send mail to an existing mailbox. It is not always a separate account. Check what you are paying for.",
    "references": [
      [
        "Google Workspace business email",
        "https://workspace.google.com/solutions/business-email/"
      ]
    ]
  },
  "domains": {
    "whatTitle": "What are domains and DNS?",
    "whyTitle": "Why do domain control and DNS matter?",
    "why": [
      "Your domain is the name people use to find you online. DNS connects that name to the right services. This can let you use one company for the website and another for email.",
      "Clear ownership and safe account access make changes easier later. Compare renewal terms and controls alongside the first registration price."
    ],
    "consideration": "Keep domain contact details current and protect the account login. A DNS change can affect both the website and email, so save the existing settings first.",
    "references": [
      [
        "Cloudflare explanation of DNS",
        "https://www.cloudflare.com/learning/dns/what-is-dns/"
      ]
    ]
  },
  "builders": {
    "whatTitle": "What is a website builder?",
    "whyTitle": "Why choose a website builder?",
    "why": [
      "A builder can make it easier to create pages and change them yourself. It may suit a team that wants to manage everyday website content without writing code.",
      "Start with what the finished site must do. Compare layouts, forms and any shop tools. Then check the subscription price and what happens if you move to another platform."
    ],
    "consideration": "Read AI-written text and check images before publishing. Ask about export tools too; moving to another builder may mean rebuilding parts of the site."
  },
  "security": {
    "whatTitle": "What do website security services do?",
    "whyTitle": "Why choose security tools by the job they do?",
    "why": [
      "Protecting a website involves safe logins, software updates, secure connections and a way to handle problems. Different tools help with different parts of that work.",
      "Choose around the gap in your current setup. Check what the provider will watch, block or fix, then decide which jobs remain with your team."
    ],
    "consideration": "HTTPS protects the connection, but a site with HTTPS can still contain harmful code. Keep software, account access and backups in the security plan too.",
    "references": [
      [
        "Cloudflare explanation of SSL and TLS",
        "https://www.cloudflare.com/learning/ssl/what-is-ssl/"
      ]
    ]
  },
  "professional": {
    "whatTitle": "What are website and marketing services?",
    "whyTitle": "When is outside help useful?",
    "why": [
      "Outside help can suit a job your team does not have the time or skills to do. That might be building a new website, moving it or keeping it updated.",
      "Choose around a clear result. A one-time project, a monthly service and a software subscription include different work. Compare the actual tasks and full cost."
    ],
    "consideration": "Keep ownership, account access and handover in the agreement. A marketing subscription cannot promise a particular number of visitors or sales."
  },
  "storage": {
    "whatTitle": "What are backups and cloud storage?",
    "whyTitle": "Why plan how to recover your data?",
    "why": [
      "A backup helps when you can get the right data back from it. Decide how much recent work you could afford to lose and how the website would be restored.",
      "Cloud storage may hold backup copies or other files. You still need a process for saving the data, protecting access and checking that a restore works."
    ],
    "consideration": "A tool that copies every change may also copy a mistake or deletion. Check whether older versions are saved and how long they remain available.",
    "references": [
      [
        "AWS explanation of object storage",
        "https://aws.amazon.com/what-is/object-storage/"
      ]
    ]
  },
  "performance": {
    "whatTitle": "What are CDNs and website speed tools?",
    "whyTitle": "When can a CDN or speed tool help?",
    "why": [
      "A CDN may deliver saved files from places closer to visitors. Other tools may make images smaller or reuse pages that would otherwise be prepared again.",
      "Start with a problem you can measure, such as large images or slow pages in a particular region. Choose a tool that addresses it, then check the result."
    ],
    "consideration": "Private pages and changing information need careful settings. Test accounts, baskets and checkout, and make sure you can refresh content after editing it.",
    "references": [
      [
        "Cloudflare explanation of content delivery networks",
        "https://www.cloudflare.com/learning/cdn/what-is-a-cdn/"
      ]
    ]
  }
};
