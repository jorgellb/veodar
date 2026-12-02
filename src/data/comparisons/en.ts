// English text of the comparisons, with the same keys and the same number of items as
// ./es.ts. US English. Same rules: it says what is commonly true and that it is, and gives
// no figure it cannot back and no price.
import type { ComparisonId, ComparisonText } from '../comparisons';

export const comparisonsEn: Record<ComparisonId, ComparisonText> = {
  'tauri-o-electron': {
    title: 'Tauri vs Electron: differences and which to pick',
    description: 'Tauri or Electron for your desktop app: size, memory, security, how it looks on each system and your team. When each one fits and how to migrate.',
    kicker: 'Comparison · Desktop apps',
    h1: 'Tauri vs Electron: which to choose for your desktop app',
    lead: 'Tauri and Electron do the same job: a desktop application for Windows, macOS and Linux with its interface built in web technology. The difference is what they carry inside. Electron ships a whole browser and Node.js; Tauri uses the browser the system already has and puts the logic in Rust.',
    options: ['Tauri', 'Electron'],
    short: {
      title: 'The short answer',
      text: 'For a new application that has to be small, use little memory or work with the files and devices of the machine, Tauri usually fits better. Electron is still reasonable if the application already exists and works, if the team only works in JavaScript, or if the interface must look identical on every system without exception.',
    },
    table: {
      title: 'Tauri and Electron, point by point',
      caption: 'Tauri and Electron compared by criterion',
      rows: [
        ['Window engine', 'The system’s own: WebView2 on Windows, WebKit on macOS and Linux', 'Its own Chromium, the same on every system'],
        ['Application logic', 'Rust', 'Node.js, in JavaScript or TypeScript'],
        ['Installer size', 'A few megabytes: no browser inside', 'Tens of megabytes: it carries Chromium and Node.js'],
        ['Memory in use', 'Usually lower', 'Usually higher, because of its own browser'],
        ['Look on each system', 'Can vary slightly: test on all three', 'Identical, because the engine is the same'],
        ['Window permissions', 'Only what is declared, command by command and folder by folder', 'Depends on the setup: isolation and the bridge'],
        ['Maturity', 'Version 2 stable since 2024', 'In use since 2013, with a very large ecosystem'],
        ['Mobile', 'Tauri 2 also builds iOS and Android apps', 'Desktop only'],
      ],
    },
    pick: [
      {
        title: 'Choose Tauri if…',
        items: ['The application is new, or still in time to change its base', 'Installer size or memory matters, for example on modest machines', 'It has to work with files, printers or devices on the machine', 'You want the interface to do only what it is allowed to'],
      },
      {
        title: 'Choose Electron if…',
        items: ['The application already exists in Electron and works', 'The team that will maintain it only works in JavaScript', 'It depends on Node.js modules with no Rust equivalent', 'You need the same engine, pixel for pixel, on every system'],
      },
    ],
    sections: [
      {
        h: 'Where the size difference comes from',
        p: [
          'Every Electron application carries its own copy of Chromium and Node.js. That is what makes it behave identically everywhere, and also what makes the installer weigh tens of megabytes and each open application, in practice, one more browser in memory.',
          'Tauri carries no browser: it asks the system for its own. The installer stays at a few megabytes and memory in use is usually lower. In exchange, the interface is drawn with each system’s engine, and that has to be kept in mind when testing.',
        ],
      },
      {
        h: 'The interface does not always look the same',
        p: [
          'With Tauri, Windows draws the window with WebView2, which is based on Chromium, and macOS and Linux with WebKit. For a business application the differences are small: a font, scrolling, a very recent CSS feature. They are dealt with by testing on all three systems from the start, not at the end.',
          'If the application depends on very new browser features or a pixel-exact look, Electron makes it easier, because the engine is always the same.',
        ],
      },
      {
        h: 'Moving from Electron to Tauri',
        p: [
          'The interface is kept almost whole: it is still HTML, CSS and JavaScript. What changes is the part that uses Node.js to reach the system, which is rewritten in Rust or replaced with Tauri plugins.',
          'Before deciding, it is worth reviewing which native modules the application uses, because they set the effort. Often the first step is not to migrate but to slim down and secure the application that already works.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is Tauri faster than Electron?',
        a: 'It starts lighter and usually uses less memory, because it carries no browser of its own. In interface speed the difference depends more on how the application is built than on its base. Where Tauri clearly wins is heavy work, which runs in Rust.',
      },
      {
        q: 'Do I need to know Rust to use Tauri?',
        a: 'Not for the interface: that is web technology. For what the application does with the system, yes, although it tends to be little code and very stable. We document it so your team knows which parts it can touch.',
      },
      {
        q: 'Is Electron insecure?',
        a: 'Not for being Electron. The risk lies in old setups that let the window reach the system directly and in dependencies left without updates. With the window isolated, a bridge with just the functions it needs and Electron kept current, it is as safe as any other application.',
      },
      {
        q: 'Can an Electron app be migrated to Tauri in stages?',
        a: 'Yes. The usual start is the screens and features that depend least on Node.js, with both versions comparable while the change lasts, so the people who use it notice nothing but the new installer.',
      },
      {
        q: 'What about automatic updates?',
        a: 'Both have automatic updates. In Tauri every update must be signed; in Electron it depends on how it is set up. In both cases it is worth signing the installer so Windows and macOS show no warnings.',
      },
    ],
    cta: { title: 'Is your application new or does it already exist?', text: 'Tell us what it does, which systems it is installed on and what it needs from the machine, and we will tell you which base suits it.' },
    card: 'Its own browser or the system’s, Node.js or Rust: when each one fits a desktop app.',
  },

  'app-nativa-o-multiplataforma': {
    title: 'Native vs cross-platform app: which to choose',
    description: 'A native app in Swift and Kotlin or a cross-platform one with React Native: cost, performance, maintenance and team. When each path makes sense.',
    kicker: 'Comparison · Mobile apps',
    h1: 'Native or cross-platform app: what suits your project',
    lead: 'A native app is written twice, in Swift for iPhone and in Kotlin for Android. A cross-platform one, with React Native, is written once for both systems and still uses each system’s own components. The choice depends on how much the app has to squeeze out of the phone and on who will maintain it.',
    options: ['Native (Swift and Kotlin)', 'Cross-platform (React Native)'],
    short: {
      title: 'The short answer',
      text: 'For most business, field and customer apps, a cross-platform base with React Native gives the same result with one codebase and less maintenance. A native app pays off when the core is the phone itself: demanding graphics, augmented reality, heavy hardware use or system features on the day they ship.',
    },
    table: {
      title: 'Native and cross-platform, point by point',
      caption: 'Native and cross-platform apps compared by criterion',
      rows: [
        ['Codebases', 'Two: Swift for iPhone and Kotlin for Android', 'One for both systems'],
        ['Interface', 'The system’s components, with its design', 'Also the system’s components, described from JavaScript'],
        ['New system features', 'Available from day one', 'Once a module exists, or by writing a native one'],
        ['Performance', 'The highest, with no layer in between', 'Enough for the vast majority of business and customer apps'],
        ['Cost of each change', 'Higher: it is done twice', 'Lower: one change serves both'],
        ['Updates', 'Always through the store', 'JavaScript changes can arrive without waiting for the store, with Expo'],
        ['Team', 'iOS and Android developers', 'A JavaScript or TypeScript team, with native work for specific pieces'],
        ['Relation to the web', 'Separate', 'Part of the logic is shared with a React website'],
      ],
    },
    pick: [
      {
        title: 'Choose native if…',
        items: ['The core of the app is graphics, camera, augmented reality or sensors', 'You need new system features on the day they ship', 'You will publish on only one of the two systems', 'You already have iOS and Android developers'],
      },
      {
        title: 'Choose cross-platform if…',
        items: ['The app has to be on iPhone and Android with the same features', 'It is a business, field-work or customer app', 'You want one team and one codebase to maintain', 'There is a React website to share logic with'],
      },
    ],
    sections: [
      {
        h: 'Cross-platform does not mean a website inside an app',
        p: [
          'React Native does not draw the interface in a browser: it uses each system’s buttons, lists and fields, so the app behaves like any other on the phone. What is written once is the logic and the description of the screens.',
          'When something has no module, such as a specific peripheral, that piece is written in Swift or Kotlin and the app uses it like any other function. It is not all or nothing.',
        ],
      },
      {
        h: 'Where the cost shows',
        p: [
          'The difference is less in the first version than in the years after: every screen, every fix and every system update is done twice in native and once in cross-platform.',
          'In exchange, a native app does not depend on the React Native community adapting modules to each new version of iOS or Android, which sometimes takes a few weeks.',
        ],
      },
      {
        h: 'What about Flutter?',
        p: [
          'Flutter is another serious cross-platform option, with its own language, Dart, and its own drawing engine. We work with React Native because it shares its language and way of working with the web, which lets the same team maintain the website and the app.',
          'If your app is already in Flutter, the reasonable thing is almost always to continue it, not to rebuild it.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is a React Native app slower?',
        a: 'For lists, forms, maps and most screens of a business app, the difference does not show. It shows in very demanding animations or graphics, and that part can be written natively inside the same app.',
      },
      {
        q: 'Do the stores accept cross-platform apps?',
        a: 'Yes. For the App Store and Google Play, a React Native app is just another app and goes through the same review. Many well-known apps use React Native in part or in full.',
      },
      {
        q: 'Can I move from native to cross-platform later?',
        a: 'You can, but it means rewriting the app. That is why it is worth deciding at the start, thinking about who will maintain it in a few years and whether it has to be on both systems.',
      },
      {
        q: 'What if I only need it on Android, or only on iPhone?',
        a: 'Then the main advantage of cross-platform, one codebase for two systems, goes away, and native is usually the most direct option. Unless you will need the other system later.',
      },
      {
        q: 'Does it work offline the same way in both cases?',
        a: 'Yes. In both, a database is kept on the phone, usually SQLite, and synced when coverage returns. It is a matter of app design, not of the technology chosen.',
      },
    ],
    cta: { title: 'On which phones, and for whom?', text: 'Tell us what the app has to do, on which systems and who will use it, and we will tell you which path suits it.' },
    card: 'Two codebases or one: when Swift and Kotlin pay off and when React Native does.',
  },

  'app-o-web-progresiva': {
    title: 'App vs progressive web app (PWA): which you need',
    description: 'A store app or a progressive web app (PWA): install, push notifications on iPhone, offline work, phone access and cost. When the web is enough.',
    kicker: 'Comparison · Apps and web',
    h1: 'App or progressive web app: when you need a real app',
    lead: 'A progressive web app, or PWA, is a website that can be installed on the phone, work offline and send notifications, without going through the stores. An app is published on the App Store and Google Play and has full access to the phone. For many projects the web is enough; for others, the app is the only thing that works.',
    options: ['Store app', 'Progressive web app (PWA)'],
    short: {
      title: 'The short answer',
      text: 'If it is used to look things up and for short tasks with coverage, a progressive web app is usually enough and costs less. If there is repeated work outside the office, notifications that must always arrive, offline use or Bluetooth or NFC devices, you need an app. On iPhone, the web has more limits than on Android.',
    },
    table: {
      title: 'App and progressive web app, point by point',
      caption: 'Store app and progressive web app compared by criterion',
      rows: [
        ['How it is installed', 'From the App Store and Google Play', 'From the browser, with no store'],
        ['Accounts and review', 'Developer accounts and a review of every version', 'None: it is published like a website'],
        ['Updates', 'Through the store, except JavaScript changes with Expo', 'Immediate, the next time it is opened'],
        ['Push notifications', 'Yes, on both systems', 'Yes on Android; on iPhone since iOS 16.4 and only from the home screen'],
        ['Offline work', 'Full, with a database on the phone', 'Possible; the browser may clear the data of a site that is not installed'],
        ['Phone access', 'Full: Bluetooth, NFC, background work', 'Limited and different per browser, with less in Safari'],
        ['Cost', 'Higher: stores and two systems', 'Lower: one website serves everyone'],
        ['How people find it', 'Search inside the stores', 'Search engines and links'],
      ],
    },
    pick: [
      {
        title: 'Choose an app if…',
        items: ['It is used daily outside the office, often without coverage', 'Notifications must always arrive, on iPhone too', 'It has to read devices over Bluetooth or NFC tags', 'Your customers will look for it in the store'],
      },
      {
        title: 'Choose a progressive web app if…',
        items: ['It is used to look things up and for short tasks', 'You want one version for every device', 'Updates have to arrive at once', 'You do not want to depend on store reviews'],
      },
    ],
    sections: [
      {
        h: 'What a progressive web app can already do',
        p: [
          'It installs from the browser and opens full screen, with its own icon, like an app. It keeps data to work offline, uses the camera and location, and on Android sends notifications just like an app.',
          'For a customer portal, an internal lookup tool or a catalog, that covers almost everything, with one version for phones, tablets and computers.',
        ],
      },
      {
        h: 'Where it falls short, especially on iPhone',
        p: [
          'On iPhone, notifications only arrive if the person has added the website to their home screen, which many people never do. The browser may also clear the stored data of a website that is not installed and has not been used for a while.',
          'Access to Bluetooth, NFC or background work is limited or missing depending on the browser. If the app lives on that, the web is not an option.',
        ],
      },
      {
        h: 'You do not have to choose forever',
        p: [
          'A common path is to start with a progressive web app to validate the use and move to an app when one of those needs appears. If the website is built in React, much of the logic carries over to a React Native app.',
          'You can also have both: the website for people who look things up now and then, and the app for those who work with it every day.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can a progressive web app be published on Google Play?',
        a: 'Yes, wrapped in a light app that opens it full screen. On the App Store it is harder: Apple asks that an app offer more than showing a website, so a real app is usually needed.',
      },
      {
        q: 'Do web notifications reach iPhone?',
        a: 'Since iOS 16.4 they do, but only if the person has added the website to their home screen and granted permission. If notifications are essential and your users have iPhones, that is a strong case for the app.',
      },
      {
        q: 'Does a progressive web app work without internet?',
        a: 'It can keep its screens and data to work offline and send them when the network returns. For heavy use without coverage for days, an app with a database on the phone is more reliable.',
      },
      {
        q: 'Which one is cheaper to maintain?',
        a: 'The progressive web app: one version, no stores and no reviews. The app adds developer accounts, reviews and adapting to every new version of iOS and Android.',
      },
      {
        q: 'Does a progressive web app help people find me on Google?',
        a: 'Yes, because it is still a website: its pages can be indexed and linked. An app’s content does not show up in search engines unless it also has a web version.',
      },
    ],
    cta: { title: 'Who will use it, and where?', text: 'Tell us what it has to do, on which phones and whether there will be coverage, and we will tell you whether a website is enough or an app is needed.' },
    card: 'When an installable website is enough and when you need to publish in the stores.',
  },

  'software-a-medida-o-estandar': {
    title: 'Custom vs off-the-shelf software: which fits',
    description: 'Custom software or an off-the-shelf program (SaaS or ERP): cost, fit with your process, code ownership, integrations and risks. When each one makes sense.',
    kicker: 'Comparison · Software',
    h1: 'Custom or off-the-shelf software: what suits your company',
    lead: 'An off-the-shelf program, whether SaaS or an ERP, is subscribed to and configured: quick to start, and the process adapts to it. Custom software is built for your process and belongs to you, but costs more at the start. In most companies the answer is not one or the other, but where to put each.',
    options: ['Off-the-shelf (SaaS or ERP)', 'Custom software'],
    short: {
      title: 'The short answer',
      text: 'Use off-the-shelf programs for what every company does the same way: accounting, payroll, email, invoicing. Keep custom development for what sets your business apart and for joining those programs together, which is where hours are lost today copying data. Rebuilding custom something an off-the-shelf program already does well rarely pays off.',
    },
    table: {
      title: 'Off-the-shelf and custom, point by point',
      caption: 'Off-the-shelf and custom software compared by criterion',
      rows: [
        ['Getting started', 'Quick: subscribe and configure', 'Slower: designed and built'],
        ['How you pay', 'A recurring fee, per user or per use', 'An upfront investment plus maintenance'],
        ['Fit with your process', 'The process adapts to the program', 'The program adapts to the process'],
        ['Ownership', 'The vendor’s: you hold a license to use it', 'The code and data, in your company’s name'],
        ['Evolution', 'Decided by the vendor, for all its customers', 'Decided by you, when you need it'],
        ['Integrations', 'Whatever it offers, usually through an API', 'Whatever you need'],
        ['Main risk', 'Price or product changes, or the vendor closing', 'Depending on whoever built it if there is no documentation or code access'],
        ['Where it fits', 'What every company does the same way', 'What sets yours apart, and the link between programs'],
      ],
    },
    pick: [
      {
        title: 'Choose off-the-shelf if…',
        items: ['The process is the same in any company in your industry', 'You need to start using it as soon as possible', 'You prefer a recurring fee to an investment', 'You do not mind adapting how you work to the program'],
      },
      {
        title: 'Choose custom software if…',
        items: ['The way you work is what sets you apart', 'The programs you use do not talk to each other', 'Per-user licenses have become expensive', 'You want the code and data to belong to your company'],
      },
    ],
    sections: [
      {
        h: 'The middle ground is usually right',
        p: [
          'The most common move is not replacing the ERP or the CRM but connecting them: an order is entered once and reaches invoicing, the warehouse and the customer by itself. That is done with custom integrations and automations on top of the programs you already have.',
          'It keeps what works, removes the work of copying data and puts the investment where it shows.',
        ],
      },
      {
        h: 'What to look for in an off-the-shelf program',
        p: [
          'A documented API to connect it to everything else, a way to export all your data in an open format, and how its price has moved in recent years. Those three decide whether you can leave it the day you need to.',
          'And how much of your process will have to change to fit it. If the answer is “almost all of it”, it is worth running the numbers on custom development.',
        ],
      },
      {
        h: 'What to demand from custom development',
        p: [
          'That the code, the servers and the accounts are in your company’s name, with enough documentation for another team to continue it. Without that, the risk of depending on the vendor is the same as with an off-the-shelf program, or greater.',
          'And that it starts with what hurts most, in a small version that is actually used, rather than with a huge project that takes long to pay off.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is custom software always more expensive?',
        a: 'At the start, yes. Over the years it depends: per-user licenses add up and custom work has no fee. For a common process with few users, off-the-shelf usually comes out cheaper; for your own process with many users, not always.',
      },
      {
        q: 'Can my ERP be connected to custom development?',
        a: 'Almost always, if the ERP has an API or allows file exchange. It is one of the most common jobs: data moving by itself between the ERP, the website, the store and the rest of the tools.',
      },
      {
        q: 'What if the development vendor disappears?',
        a: 'If the code, servers and accounts are in your name and there is documentation, another team can continue it. That is why it is the first thing to demand in any custom job.',
      },
      {
        q: 'What if the off-the-shelf program raises its price or shuts down?',
        a: 'That is the main risk. It is reduced by choosing programs that let you export all your data and by keeping integrations well documented, so changing programs does not mean rebuilding everything.',
      },
      {
        q: 'Where do you start?',
        a: 'With the work done by hand today between two programs: copying orders, matching invoices, redoing reports. Automating that is usually the first step with the most return, without touching what already works.',
      },
    ],
    cta: { title: 'Which programs do you use today, and where is time lost?', text: 'Tell us and we will say what to keep, what to connect and what, if anything, to build custom.' },
    card: 'What to leave to an off-the-shelf program, what to build custom and how to join the two.',
  },

  'wordpress-o-astro': {
    title: 'WordPress vs Astro: which to choose for your site',
    description: 'WordPress or Astro for your website: content editing, speed, security, maintenance and search rankings. When each one fits and how to combine them.',
    kicker: 'Comparison · Web development',
    h1: 'WordPress vs Astro: what suits your website',
    lead: 'WordPress is a content management system: it stores the text, gives your team an editor and builds each page on the server. Astro is a framework that builds the website as ready-made pages, served instantly and carrying very little JavaScript. They do not fully compete: they can be used together.',
    options: ['WordPress', 'Astro'],
    short: {
      title: 'The short answer',
      text: 'If your team publishes often and wants an editor it already knows, with a plugin for almost everything, WordPress is still a solid choice. If what matters is a fast site with few security issues and little upkeep, Astro usually fits better. If you want both, WordPress can store the content and Astro can show it.',
    },
    table: {
      title: 'WordPress and Astro, point by point',
      caption: 'WordPress and Astro compared by criterion',
      rows: [
        ['What it is', 'A complete content management system, in PHP', 'A framework that builds the website'],
        ['Content editing', 'A visual editor included', 'With files or a separate CMS, which can be WordPress'],
        ['How it serves pages', 'Builds them on the server, with caching', 'Ready-made, from a delivery network'],
        ['Load speed', 'Depends on the theme, the plugins and caching', 'High from the start: little JavaScript per page'],
        ['Security', 'Large surface: core, theme and plugins to update', 'Small surface: no database or exposed admin panel'],
        ['Maintenance', 'Frequent core and plugin updates', 'Little: what is published does not change by itself'],
        ['Extensions', 'Thousands of plugins, of very varied quality', 'Whatever is needed gets programmed'],
        ['Hosting', 'A server with PHP and a database', 'Static hosting, simple and cheap to maintain'],
      ],
    },
    pick: [
      {
        title: 'Choose WordPress if…',
        items: ['Your team already uses it and publishes often', 'You need features a well-known plugin covers', 'The site has a store or memberships with WooCommerce or another plugin', 'You want someone non-technical to control everything'],
      },
      {
        title: 'Choose Astro if…',
        items: ['Speed and your Core Web Vitals score matter', 'You want a site with little maintenance and a small attack surface', 'Content changes rarely or is edited in a separate CMS', 'It is a brand, documentation or catalog site'],
      },
    ],
    sections: [
      {
        h: 'Both at once',
        p: [
          'A common combination keeps WordPress as the CMS, where your team goes on writing as always, while Astro reads that content and builds the public site. The editor stays and the site gains speed and security.',
          'Check first the plugins that draw things on the site, such as forms or galleries: they will stop showing and need rebuilding in Astro.',
        ],
      },
      {
        h: 'Speed and search rankings',
        p: [
          'Astro makes it easy for pages to load fast and reach search engines complete, which are good starting conditions for rankings. A well-kept WordPress site can be fast too, although it takes more work to keep it that way over time.',
          'In both cases, rankings come down to content, structure and links. No tool does that on its own.',
        ],
      },
      {
        h: 'Switching from one to the other',
        p: [
          'Moving from WordPress to Astro is a technical redesign: page addresses have to be kept or redirected so you do not lose what you have earned on Google. With a redirect map prepared beforehand, the change does not show in search.',
          'The opposite move is rare: it happens when the team needs to edit a lot and does not want a separate CMS.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I keep editing the content if the site moves to Astro?',
        a: 'Yes. The content can stay in WordPress or another content management system, and Astro reads it to build the site. Your team writes where it already did and the public site gets faster.',
      },
      {
        q: 'Does an Astro site rank better than a WordPress one?',
        a: 'It starts with an advantage in speed and in how pages reach search engines. But rankings depend mostly on content, structure and links, and a well-built WordPress site can rank just as well.',
      },
      {
        q: 'Can Astro run an online store?',
        a: 'For a catalog with built-in payment, yes, connected to a payments or commerce platform. For a large store with heavy order management, a commerce platform or WooCommerce is usually more direct.',
      },
      {
        q: 'Is an Astro site cheaper to maintain?',
        a: 'Usually: there is no core or plugins to update every month and static hosting is simple. In exchange, adding a new feature means programming it, not installing a plugin.',
      },
      {
        q: 'What happens to my site’s addresses if I switch?',
        a: 'They are kept or redirected one by one to their new address, with a redirect map prepared before the change. That is what avoids losing the rankings the site already has.',
      },
    ],
    cta: { title: 'What site do you have today, and who edits it?', text: 'Tell us what it is built with, how often you publish and what worries you about it, and we will tell you which base suits it.' },
    card: 'A complete CMS or ready-made pages: when each one fits and how to combine them.',
  },

  'react-o-nextjs': {
    title: 'React vs Next.js: differences and which to use',
    description: 'React or Next.js for your app or website: what Next.js adds, search rankings, the server, hosting and your team. When React is enough and when Next.js pays off.',
    kicker: 'Comparison · Web development',
    h1: 'React vs Next.js: which one to use in your project',
    lead: 'React is the library the interface is built with. Next.js is a framework that uses React and adds routes, pages generated on the server and server functions. The question is not which of the two, but whether your project needs what Next.js adds.',
    options: ['React (with Vite)', 'Next.js'],
    short: {
      title: 'The short answer',
      text: 'For an application behind a sign-in, such as an internal dashboard or a management tool, React with Vite is usually enough and simpler to host. For a public website that has to rank, or an application mixing public pages with private areas, Next.js brings the server rendering and routing it needs.',
    },
    table: {
      title: 'React and Next.js, point by point',
      caption: 'React with Vite and Next.js compared by criterion',
      rows: [
        ['What it is', 'A library for the interface', 'A framework built on React'],
        ['Routes', 'Added with a separate library', 'Included, based on folders'],
        ['Where the page is built', 'In the browser of whoever opens it', 'On the server or at build time, then in the browser'],
        ['Search rankings', 'Harder: the search engine gets an almost empty page', 'Easier: the search engine gets the full page'],
        ['Server functions', 'A separate backend is needed', 'Included: forms, API and data access'],
        ['Hosting', 'Any static hosting', 'A server with Node.js or a compatible platform'],
        ['Complexity', 'Lower: fewer pieces to understand', 'Higher: you decide what is built where'],
        ['Typical use', 'Dashboards, internal tools, apps behind a sign-in', 'Public sites, commerce, portals with public and private parts'],
      ],
    },
    pick: [
      {
        title: 'Choose React with Vite if…',
        items: ['Everything sits behind a sign-in', 'You already have a backend serving the data', 'You want the simplest hosting possible', 'It is an internal tool or a dashboard'],
      },
      {
        title: 'Choose Next.js if…',
        items: ['There are public pages that have to rank', 'You mix a public part with a private area', 'You want the server functions in the same project', 'The first load has to be fast on modest phones'],
      },
    ],
    sections: [
      {
        h: 'Why it matters where the page is built',
        p: [
          'A plain React application is drawn in the browser: the server sends an almost empty page and JavaScript fills it in. For someone signed in that is no problem, but search engines take longer to see the content and the first load is slower.',
          'Next.js can build the page on the server or at build time, so it arrives complete. That is why it fits public websites, where first-load speed and rankings count.',
        ],
      },
      {
        h: 'What the convenience of Next.js costs',
        p: [
          'Next.js solves a lot out of the box but adds decisions: what is built at compile time, what on each request and what in the browser. Getting it right takes knowing it well, and a badly split application can end up slower than a simple React one.',
          'It also shapes hosting: it needs a server with Node.js or a platform prepared for it, while a React application can be hosted anywhere.',
        ],
      },
      {
        h: 'Moving from React to Next.js',
        p: [
          'An existing React application can be moved to Next.js in stages: the components are kept and what changes are the routes and the way data is fetched. It pays off when a public part appears that has to rank.',
          'If the application is private and works, there is no reason to migrate it just to be on Next.js.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does Next.js replace React?',
        a: 'No. A Next.js application is, on the inside, a React application. Next.js adds the routes, server rendering and server functions around it.',
      },
      {
        q: 'Can a React website rank on Google?',
        a: 'It can, because Google runs JavaScript, but with more difficulty and more slowly than a page that arrives complete. For a public site that lives on search, building pages on the server or at build time is the prudent choice.',
      },
      {
        q: 'Does using Next.js mean you will rank?',
        a: 'No. It gives good technical conditions, but rankings depend on content, structure and links. A slow or badly organized Next.js site ranks as poorly as one built with any other tool.',
      },
      {
        q: 'Does Next.js tie you to one hosting provider?',
        a: 'No. It runs on any server with Node.js and on several platforms. Some advanced features are more polished on some providers than others, and we check that before choosing where to host.',
      },
      {
        q: 'What about Astro instead of Next.js?',
        a: 'For a content site with little interaction, Astro is usually lighter and simpler. Next.js fits better when the site is also an application, with accounts, states and a lot of interaction.',
      },
    ],
    cta: { title: 'Is it a public site, a private app or both?', text: 'Tell us what it has to do and who will use it, and we will tell you whether React is enough or Next.js pays off.' },
    card: 'When React with Vite is enough and when what Next.js adds pays off.',
  },

  'nodejs-o-python': {
    title: 'Node.js vs Python: which to use for your backend',
    description: 'Node.js or Python for your backend, integrations or AI automations: performance, data, libraries and your team. When each one makes sense.',
    kicker: 'Comparison · Backend and automation',
    h1: 'Node.js vs Python: what suits your backend',
    lead: 'Node.js and Python do the same job in a backend: take requests, talk to other systems, store data. Node.js uses JavaScript, the language of the web, and shines at many connections at once. Python shines at processing data, producing reports and everything around AI.',
    options: ['Node.js', 'Python'],
    short: {
      title: 'The short answer',
      text: 'For an API, integrations between systems, real-time notifications or a backend that shares a team with a JavaScript website, Node.js usually fits better. For processing data, matching spreadsheets, producing reports or working with your own AI models, Python makes it easier. For calling an AI model by API, both work equally well, and they often live side by side.',
    },
    table: {
      title: 'Node.js and Python, point by point',
      caption: 'Node.js and Python compared by criterion',
      rows: [
        ['Language', 'JavaScript or TypeScript, the same as the web', 'Python, very readable'],
        ['Strength', 'Many connections and waits at once', 'Data, reports and calculation'],
        ['Real time', 'Natural: notifications, chats, open connections', 'Possible, with more pieces'],
        ['Data processing', 'Fine for the usual', 'The most complete ecosystem: pandas, NumPy'],
        ['AI', 'Official libraries to call the models', 'The same, plus the whole ecosystem to train and analyze'],
        ['Types', 'TypeScript checks types at compile time', 'Optional type annotations'],
        ['Team', 'The same one that builds the JavaScript website', 'Data and automation profiles'],
        ['Scripts and one-off tasks', 'Good', 'Very good: it is its home ground'],
      ],
    },
    pick: [
      {
        title: 'Choose Node.js if…',
        items: ['It is an API or a backend for a website or an app', 'Many connections or real-time notifications have to be handled', 'The team already works in JavaScript or TypeScript', 'You connect systems through webhooks and APIs'],
      },
      {
        title: 'Choose Python if…',
        items: ['The work is processing data, matching files or producing reports', 'There are spreadsheets, PDFs or databases to clean', 'You use or train AI models beyond calling them through an API', 'They are scheduled tasks that run by themselves every night'],
      },
    ],
    sections: [
      {
        h: 'In most projects they live together',
        p: [
          'The usual answer is not one for everything. A Node.js backend serves the website, takes notifications from other systems and handles permissions; a Python process prepares the documents, matches the data or produces the monthly report.',
          'They talk through a queue or an internal API, and each one does what it does best.',
        ],
      },
      {
        h: 'Artificial intelligence',
        p: [
          'To use a language model through its API, such as Claude, GPT or Gemini, both languages have official libraries and the result is the same. The difference appears when a lot of data has to be prepared first: extracting text from PDFs, cleaning tables, searching documents. There Python has more mature tools.',
          'For an assistant that lives inside a website and answers in real time, Node.js fits naturally.',
        ],
      },
      {
        h: 'Performance',
        p: [
          'Node.js handles many requests waiting on the network or the database with very few resources. Python is slower at pure calculation, but its data libraries are written in fast languages underneath, so processing large tables is still quick.',
          'When neither is enough, the critical part is written in a compiled language such as Rust and called from the one you already have.',
        ],
      },
    ],
    faq: [
      {
        q: 'Which is faster, Node.js or Python?',
        a: 'It depends on the work. Node.js handles many connections and waits with fewer resources; Python processes large volumes of data with libraries that are very fast underneath. For a normal backend, neither will be the bottleneck.',
      },
      {
        q: 'Which language is better for AI?',
        a: 'To call a model through its API, both work the same. To prepare data, analyze documents or train your own models, Python has the most complete ecosystem.',
      },
      {
        q: 'Can both be used in the same project?',
        a: 'Yes, and it is common: Node.js for the API and what the user sees, Python for data processing and reports. They talk through a queue or an internal API.',
      },
      {
        q: 'Which is easier to maintain?',
        a: 'The one the team that will maintain it knows. With TypeScript, Node.js catches many errors at compile time; Python is very readable. What decides it is tidy code, tests and documentation.',
      },
      {
        q: 'Can I automate my spreadsheets with either?',
        a: 'With both, but Python is the most comfortable for reading, matching and cleaning spreadsheets and producing reports in Excel or PDF. It is one of the most common automation jobs.',
      },
    ],
    cta: { title: 'What does your backend have to do?', text: 'Tell us which systems it connects, what data it handles and who will maintain it, and we will tell you which language suits it.' },
    card: 'Connections and real time or data and reports: when each one fits and when both do.',
  },

  'dotnet-o-tauri': {
    title: '.NET vs Tauri: what to use for a desktop app',
    description: '.NET or Tauri for your desktop application: operating systems, interface, reports, Windows integration and your team. When each one makes sense.',
    kicker: 'Comparison · Desktop apps',
    h1: '.NET vs Tauri: what suits your desktop application',
    lead: '.NET is Microsoft’s platform and the most direct way to build line-of-business applications for Windows. Tauri builds applications for Windows, macOS and Linux with the interface in web technology and the core in Rust. The choice mostly depends on the systems it runs on and on the interface.',
    options: ['.NET', 'Tauri'],
    short: {
      title: 'The short answer',
      text: 'If the application is only used on Windows, is line-of-business with many forms, grids and reports, and has to integrate with Office or company accounts, .NET is usually the most direct. If it also has to run on macOS or Linux, you want to reuse a web interface or you need a light installer, Tauri fits better.',
    },
    table: {
      title: '.NET and Tauri, point by point',
      caption: '.NET and Tauri compared by criterion',
      rows: [
        ['Systems', 'Designed for Windows; there are cross-platform options within .NET', 'Windows, macOS and Linux from the same code'],
        ['Interface', 'Windows controls: forms and grids', 'Web technology: HTML, CSS and JavaScript'],
        ['Language', 'C#', 'Rust for the core and JavaScript for the interface'],
        ['Reports and printing', 'Mature tools and Office integration', 'Built with web technology or from the core'],
        ['Windows integration', 'Deep: company accounts, services, legacy components', 'What is needed, from Rust'],
        ['Installer size', 'Depends on whether it bundles the .NET runtime', 'A few megabytes'],
        ['Legacy applications', 'The natural path to modernize Windows Forms or WPF', 'A rewrite of the interface'],
        ['Team', 'C# and .NET developers', 'A web team, with Rust for the core'],
      ],
    },
    pick: [
      {
        title: 'Choose .NET if…',
        items: ['It will only be used on Windows', 'It is a business application with many forms and reports', 'It has to integrate with Office, accounts or Windows services', 'It already exists in Windows Forms or WPF and needs modernizing'],
      },
      {
        title: 'Choose Tauri if…',
        items: ['It has to run on Windows, macOS and Linux', 'You want to reuse a web interface or the team is a web team', 'A small installer matters', 'The core needs speed or has to talk to devices'],
      },
    ],
    sections: [
      {
        h: 'The interface decides a lot',
        p: [
          'A business application with dozens of forms, editable grids and validations is built comfortably in .NET, which has controls made for that and years of tooling around them.',
          'An application with a more visual, branded interface, or one that already exists as a website, comes more naturally in Tauri, because the interface is web technology.',
        ],
      },
      {
        h: 'They can live together',
        p: [
          'You do not have to choose a single piece. A .NET application can call a library written in Rust for heavy calculation or for talking to a device, and keep its screens.',
          'And a company can keep its internal Windows tool in .NET and its customer-facing application, on several systems, in Tauri.',
        ],
      },
      {
        h: 'If you already have a .NET application',
        p: [
          'The usual path is to modernize it within .NET: move from .NET Framework to current .NET and replace unsupported components, module by module, with the application in use.',
          'Switching to Tauri only pays off if you really need to leave Windows or rebuild the interface for other reasons.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does .NET run on Mac and Linux?',
        a: 'Current .NET does, but the classic desktop interfaces, Windows Forms and WPF, are Windows only. For an application with an interface on several systems there are options inside .NET and outside it, such as Tauri, and we compare them with the case in front of us.',
      },
      {
        q: 'Is Tauri suitable for a business application with many forms?',
        a: 'Yes, web technology handles forms and tables with ease. What .NET adds is ready-made controls and Windows and Office integration, which in Tauri have to be built or covered with web libraries.',
      },
      {
        q: 'Which one is faster?',
        a: 'For a business application, both are more than enough. In heavy calculation, Rust and C# both perform well; the difference usually lies in how the application is built, not in the platform.',
      },
      {
        q: 'Can I move my Windows Forms application to Tauri?',
        a: 'You can, but it means rebuilding the whole interface. If the application is only used on Windows, modernizing it within .NET usually pays off more, keeping the business code and the screens.',
      },
      {
        q: 'What about Electron?',
        a: 'It is another cross-platform option with a web interface, heavier than Tauri because it carries its own browser. We compare them separately in Tauri vs Electron.',
      },
    ],
    cta: { title: 'On which systems, and for whom?', text: 'Tell us what the application does, which machines it runs on and whether it already exists, and we will tell you which base suits it.' },
    card: 'Business software on Windows or an app on all three systems: when .NET fits and when Tauri does.',
  },
};
