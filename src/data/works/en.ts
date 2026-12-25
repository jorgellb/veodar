// English text of the works, with the same keys as ./es.ts. Structure, screenshots and
// relations are in ../works.ts, with the rules of this copy.
import type { WorkTexts } from '../works';

const START = 'Where it started';
const WHAT = 'What it is';
const WHERE = 'Where';
const LANGUAGES = 'Languages';
const MADE = 'Built with';

export const worksEn: WorkTexts = {
  'actualidad-almanzora': {
    name: 'Actualidad Almanzora',
    kind: 'Newspaper and radio · Almería, Spain',
    card: 'The newsroom still publishes in WordPress. Readers get a new website and an AI assistant that explains, reads out and translates each story.',
    shotAlt: 'Front page of Actualidad Almanzora with the lead story, the sections and the live radio player.',
    title: 'Actualidad Almanzora: a digital newspaper with AI',
    description: 'The Actualidad Almanzora website: the newsroom stays in WordPress, and readers can question, listen to or translate each story with an AI assistant.',
    h1: 'A digital newspaper with an AI assistant that answers from what was published',
    lead: 'Actualidad Almanzora is a newspaper and radio station in Almería, in southern Spain, founded in 1994. We changed the website readers see without changing the tool the newsroom works with, and added an assistant that explains, reads out and translates each story.',
    facts: [
      [WHAT, 'Digital newspaper with live radio and podcasts'],
      [WHERE, 'Almanzora Valley and eastern Almería, Spain'],
      [MADE, 'WordPress, Astro, React and Claude'],
    ],
    start: {
      h: START,
      p: [
        'The newsroom publishes in WordPress: the stories, the photos, the audio and the order of the front page. The whole archive was there too. That system did not need replacing; what the newsroom uses had to be separated from what the reader sees.',
        'A newspaper also has a demand of its own: if you give it AI, that AI cannot credit the paper with something it never published. That was the starting rule for the assistant.',
      ],
    },
    built: {
      h: 'What we built',
      items: [
        { h: 'WordPress behind, Astro in front', p: 'The newsroom writes where it always has. The website reads what is published and turns it into pages of the new design, with nothing else for anyone to do before a story goes out.' },
        { h: 'The “Redactor de guardia”', p: 'A button on every story to listen to it, read it in plain language, translate it into four languages or ask it a question. It also answers from the whole archive and says which story each fact comes from.' },
        { h: 'Written rules for the AI', p: 'The assistant works with the text of the stories and nothing else. It may not add figures, names or dates and, if nothing has been published about the question, it says so. It runs on Claude, with a limit on questions per reader.' },
        { h: 'Radio and podcasts', p: 'The live signal of Radio Actualidad has its own player on the website, and each story carries the podcast from the same day.' },
        { h: 'Advertising, from the editor', p: 'The paper changes its ads on a map of the slots on the page: which image shows, between which dates, and how many views and clicks it has had.' },
      ],
    },
    detail: {
      alt: 'A story on Actualidad Almanzora with the assistant open: listen, plain language, translate and a box to ask a question.',
      caption: 'The assistant, open over a story. It says that it answers only with what the paper has published.',
    },
  },

  'oveja-bohemia': {
    name: 'Oveja Bohemia',
    kind: 'Online store · Vera, Spain',
    card: 'From WooCommerce to a store of its own in seven languages, with an AI stylist and a connection that lets assistants look up the catalog.',
    shotAlt: 'Home page of Oveja Bohemia: fringed cowboy boots in the desert and the headline “Ropa con alma libre”.',
    title: 'Oveja Bohemia: an online store in Next.js with AI',
    description: 'Oveja Bohemia moved from WooCommerce to its own store in Next.js and Vendure: seven languages, on-site payment and an MCP connection for AI assistants.',
    h1: 'An online store in seven languages that AI assistants understand too',
    lead: 'Oveja Bohemia sells boho clothing, footwear and accessories from Vera, in southern Spain. We moved it from WooCommerce to a custom-built store, with an AI stylist inside and a connection that lets assistants such as Claude or ChatGPT search the catalog.',
    facts: [
      [WHAT, 'Fashion and accessories store'],
      [LANGUAGES, 'Spanish, English, French, Italian, German, Dutch and Portuguese'],
      [MADE, 'Next.js, React, Vendure, PostgreSQL and MCP'],
    ],
    start: {
      h: START,
      p: [
        'The store ran on WooCommerce, with hundreds of products whose addresses search engines already knew. Changing platform without looking after that means losing, overnight, the visits that were already coming in.',
        'So the move began with an inventory of addresses. The ones that could stay the same did, and the others redirect to their new page.',
      ],
    },
    built: {
      h: 'What we built',
      items: [
        { h: 'A custom catalog and checkout', p: 'What shoppers see is built in Next.js. Products, sizes, stock and orders live in Vendure, an open-source commerce engine that adapts to the store.' },
        { h: 'Seven languages', p: 'Each language has its own addresses and its own text, from the home page to the payment. It is not a translator laid on top of the page.' },
        { h: 'A connection for AI assistants', p: 'A public, read-only MCP server lets an assistant search products, check which sizes are left and prepare a purchase link. The shopper confirms it and pays in the store, as always.' },
        { h: 'The AI stylist', p: 'A conversation that suggests pieces for the occasion. It chooses only from products in stock, and the photos and prices come from the store, not from the model.' },
        { h: 'Payment and pickup', p: 'Shoppers pay with a PayPal account, by card or in installments without leaving the store, and collect the order at the InPost point they choose.' },
      ],
    },
    detail: {
      alt: 'The cowboy boots collection page at Oveja Bohemia, with the collection text, the filters and the first pieces.',
      caption: 'A collection in the store. At the bottom right, the button that opens the stylist.',
    },
  },

  veodardental: {
    name: 'VeodarDental',
    kind: 'Our own desktop program',
    card: 'Our practice management program for dental clinics: schedule, tooth chart, imaging and VERI*FACTU invoices. Free, for Windows, macOS and Linux.',
    shotAlt: 'The VeodarDental schedule with the day’s appointments laid out by treatment room. The data is invented.',
  },

  'pets-drawings': {
    name: 'Pets Drawings',
    kind: 'Artist · store and commissions',
    card: 'The work, the store and the commissions of a pet portrait artist, in two languages and with a panel of its own to run it all.',
    shotAlt: 'Home page of Pets Drawings with several pencil portraits of pets held up with tape and the headline “Su mirada, para siempre”.',
    title: 'Pets Drawings: an artist’s store and commissions',
    description: 'Pets Drawings brings together the work, the store and the commissions of artist Meili Stringfellow on a custom website in English and Spanish.',
    h1: 'An artist’s store and commissions, on the same website',
    lead: 'Meili Stringfellow draws pencil portraits of pets from photographs. Her website brings together the work, the store and the commissions in English and Spanish, all run from a panel made for the way she works.',
    facts: [
      [WHAT, 'An artist’s gallery, store and commissions'],
      [LANGUAGES, 'English and Spanish'],
      [MADE, 'Astro, PostgreSQL, Stripe and PayPal'],
    ],
    start: {
      h: START,
      p: [
        'A mug or a card sells itself: price, stock and payment. A portrait does not. It starts with a photo and a conversation, its price depends on the size and the detail, and it is drawn by hand.',
        'The previous store was on WooCommerce, which treats anything as one more product. It needed a website that could handle both ways of selling, and also the markets where the artist sets up her stall.',
      ],
    },
    built: {
      h: 'What we built',
      items: [
        { h: 'Commissions, step by step', p: 'The page explains the sizes, which photo works and how the price is agreed. The request reaches the panel, and the quote goes out from there with a link to pay it.' },
        { h: 'A store that never sells the same piece twice', p: 'The piece is reserved at checkout and becomes available again if the payment does not go through. Payment is by card, on Stripe, or with PayPal.' },
        { h: 'A panel for the artist', p: 'Products, stock, orders, commissions and coupons in one place, with the text in both languages.' },
        { h: 'The market stall', p: 'A public calendar of markets and a quick sale screen to log what is sold there. An order from the website can also be picked up at the stall.' },
      ],
    },
    detail: {
      alt: 'The Pets Drawings store, drawn as a stall with its awning, with a row of dog breed portraits to choose from.',
      caption: 'The store looks like the market stall. Choose a portrait and the pieces that carry it appear.',
    },
  },

  'clinica-dental-koral': {
    name: 'Clínica Dental Koral',
    kind: 'Dental clinic · Vera, Spain',
    card: 'A website in five languages for a clinic that speaks all five, with a page and a drawing of its own for each treatment.',
    shotAlt: 'The dental implants page of Clínica Dental Koral in German, with an illustration of an implant and the button to book.',
    title: 'Clínica Dental Koral: a website in five languages',
    description: 'The website of Clínica Dental Koral, in Vera, Spain: nine specialties explained in Spanish, English, German, Dutch and French, with booking one step away.',
    h1: 'The website of a dental clinic that works in five languages',
    lead: 'Clínica Dental Koral is in Vera, on a stretch of coast with many residents from other countries. Its website explains each treatment in the five languages the clinic works in and lets people book from any page.',
    facts: [
      [WHAT, 'Website of a dental clinic'],
      [LANGUAGES, 'Spanish, English, German, Dutch and French'],
      [MADE, 'Astro, Tailwind CSS and Cloudflare'],
    ],
    start: {
      h: START,
      p: [
        'On the eastern coast of Almería, people looking for a dentist do not always search in Spanish. The clinic already worked in five languages and the website had to do the same: not with a translate button, but with pages each person finds when searching in their own.',
        'Dental treatment also comes with doubts. Each page had to settle the most common ones before asking anyone to book.',
      ],
    },
    built: {
      h: 'What we built',
      items: [
        { h: 'Five complete versions', p: 'Each language has its own pages, and search engines are told how they relate, so they can show each person the right one.' },
        { h: 'One page per specialty', p: 'Implants, orthodontics, root canals, children’s dentistry and the rest of the nine specialties, each with its frequently asked questions and related treatments.' },
        { h: 'A drawing for each treatment', p: 'The implant, the aligners and the coral that gives the clinic its name are illustrations made for this website.' },
        { h: 'Booking always at hand', p: 'The booking button, the phone number and WhatsApp stay within reach on every page, and the form goes to the clinic’s inbox.' },
      ],
    },
    detail: {
      alt: 'The orthodontics page of Clínica Dental Koral in French, with an illustration of braces and an aligner.',
      caption: 'The orthodontics page, in French. The switch at the top leads to the same page in the other languages.',
    },
  },

  'oteo-dental': {
    name: 'Oteo Dental',
    kind: 'Dental clinic · Alcorcón, Madrid',
    card: 'A website in Spanish and English for a family clinic, with a page per treatment, guides for patients and appointment requests.',
    shotAlt: 'Home page of Oteo Dental with the headline “Tu dentista de confianza en Alcorcón” on dark gray and bronze.',
  },
  'taller-el-pinon': {
    name: 'Taller El Piñón',
    kind: 'Car repair shop · Purchena, Spain',
    card: 'What someone with a broken-down car is looking for: what they fix, where they are, opening hours and a button to write on WhatsApp.',
    shotAlt: 'Home page of Taller El Piñón with a technical drawing of a car and a headline about leaving your car in good hands.',
  },
  'excavaciones-tripiana': {
    name: 'Excavaciones Tripiana',
    kind: 'Earthworks · Almería, Spain',
    card: 'The services, the machinery and the working area of an excavation company, with the quote and the phone number always in view.',
    shotAlt: 'Home page of Excavaciones Tripiana with a drawing of an excavator digging a trench, in yellow on black.',
  },
  'murcia-production-service': {
    name: 'Murcia Production Service',
    kind: 'Film production · Murcia, Spain',
    card: 'A website in English for crews coming to shoot in Murcia: sound stages, local crew, locations and post-production, with a film look.',
    shotAlt: 'Home page of Murcia Production Service with the headline “Uncompromising Murcia” over a dark film set.',
  },
};
