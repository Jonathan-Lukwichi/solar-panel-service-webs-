// ════════════════════════════════════════════════════════════════════════
//  BRIGHTVOLT SOLAR — solar installer demo. English + French, pan-African.
//  Two messages, everywhere: (1) cut your electricity bill for the long term,
//  and (2) keep constant power where the grid is unstable. No country-specific
//  names. ⚠ Set brand.whatsapp before launch.
// ════════════════════════════════════════════════════════════════════════

const brand = {
  name: 'BRIGHTVOLT SOLAR',
  monogram: 'B',
  whatsapp: '27000000000', // ← real number, digits only, incl. country code
  email: 'hello@brightvolt.solar',
  instagram: 'https://instagram.com',
}
const media = { heroImage: '/sys-hero.jpg', detailImage: '/sys-detail.jpg', beforeImg: '/before-roof.jpg', afterImg: '/after-roof.jpg' }

// 7-chapter film: sunrise → technicians → roof done → battery → day → night → constant power.
export const scrub = { frameCount: 546, ext: 'webp', heightVh: 1150 }

export const CONTENT = {
  // ─────────────────────────────── ENGLISH ───────────────────────────────
  en: {
    lang: 'en',
    brand: { ...brand, tagline: 'Own your power.' },
    heroBeats: [
      { tag: 'BrightVolt Solar', title: 'The sun shows up every day.', p: 'Free power falls on your roof — while your electricity bill climbs every year.' },
      { tag: 'The Install', title: 'So we put it to work.', p: 'Our qualified team fits your system in a day — clean and neat.' },
      { tag: 'Premium Panels', title: 'Panels built to last.', p: 'Top-tier panels, properly installed, backed by a 25-year performance warranty.' },
      { tag: 'Storage', title: 'Store what you don’t use.', p: 'A home battery banks your daytime power for the evening — and for when the grid goes down.' },
      { tag: 'Lower Bills', title: 'Watch your bill shrink.', p: 'The sun runs your home, so you buy less power — month after month, year after year.' },
      { tag: 'Always On', title: 'Power you can count on.', p: 'Where the grid is unstable, your home stays bright — day and night.' },
      { tag: 'Get Started', title: 'Own your power.', p: 'Cut your electricity bill for good. Get your free quote on WhatsApp.', cta: true },
    ],
    beforeAfter: {
      eyebrow: 'The difference', title: 'Before. After.',
      beforeLabel: 'BEFORE', beforeText: 'A bare roof — and a bill that climbs every single year.',
      afterLabel: 'AFTER', afterText: 'A full solar roof — lower bills, and power you can rely on.',
    },
    how: {
      eyebrow: 'How it works', title: 'Four simple steps.', intro: 'From your first message to switch-on, we handle everything.',
      list: [
        ['1 · Site visit', 'We assess your roof and your usage — free.'],
        ['2 · Design', 'A system sized to your home and your needs.'],
        ['3 · Install', 'Fitted in a day by our qualified team.'],
        ['4 · Switch on', 'Your home starts running on the sun.'],
      ],
    },
    system: {
      ...media,
      eyebrow: 'A typical system', name: 'The Home Package', sub: 'Solar + battery, fully installed',
      price: 'Flexible monthly financing',
      desc: 'A complete solar-and-battery system for a family home — enough to run your essentials day and night, steadily cut your electricity bill, and keep the lights on when the grid is not.',
      stats: [['5 kW', 'Solar power'], ['12', 'Panels'], ['10 kWh', 'Battery'], ['25 yr', 'Warranty']],
    },
    quote: {
      eyebrow: 'Free quote', title: 'Cut your bill for good.',
      sub: 'Tell us what you’d like to power and message us on WhatsApp — we’ll send a free, no-obligation quote.',
      note: 'No pressure. Just honest advice for your home.',
      billLabel: 'What do you want to power?',
      bills: ['My essentials', 'My whole home', 'Home + air-con', 'Not sure yet'],
    },
    ui: {
      quote: 'Get a quote', watchFilm: 'Watch the film', getQuote: 'Get your quote on WhatsApp', seeHow: 'How it works',
      preferEmail: 'Prefer email?', scroll: 'Scroll', rights: 'All rights reserved.', emailSubject: 'Solar quote',
      footer: { difference: 'The difference', how: 'How it works', system: 'The package', quote: 'Get a quote' },
      wa: { hello: 'Hi', want: 'I’d like a free solar quote.', bill: 'I want to power', billTBD: 'not sure yet', confirm: 'Please send me a quote for my home.' },
    },
  },

  // ─────────────────────────────── FRANÇAIS ──────────────────────────────
  fr: {
    lang: 'fr',
    brand: { ...brand, tagline: 'Votre propre énergie.' },
    heroBeats: [
      { tag: 'BrightVolt Solar', title: 'Le soleil est là chaque jour.', p: 'Une énergie gratuite tombe sur votre toit — pendant que votre facture, elle, grimpe chaque année.' },
      { tag: 'L’Installation', title: 'Alors on le met au travail.', p: 'Notre équipe qualifiée installe votre système en une journée — propre et net.' },
      { tag: 'Panneaux Premium', title: 'Des panneaux qui durent.', p: 'Des panneaux haut de gamme, bien installés, garantis 25 ans.' },
      { tag: 'Stockage', title: 'Stockez ce que vous n’utilisez pas.', p: 'Une batterie garde l’énergie du jour pour la soirée — et pour les coupures.' },
      { tag: 'Facture Réduite', title: 'Votre facture baisse.', p: 'Le soleil alimente votre maison : vous achetez moins d’électricité, mois après mois.' },
      { tag: 'Toujours Allumé', title: 'Une énergie constante.', p: 'Là où le réseau est instable, votre maison reste allumée — jour et nuit.' },
      { tag: 'Commencez', title: 'Votre propre énergie.', p: 'Réduisez votre facture pour de bon. Recevez votre devis gratuit sur WhatsApp.', cta: true },
    ],
    beforeAfter: {
      eyebrow: 'La différence', title: 'Avant. Après.',
      beforeLabel: 'AVANT', beforeText: 'Un toit nu — et une facture qui grimpe chaque année.',
      afterLabel: 'APRÈS', afterText: 'Un toit solaire — une facture réduite et une énergie fiable.',
    },
    how: {
      eyebrow: 'Comment ça marche', title: 'Quatre étapes simples.', intro: 'Du premier message à la mise en service, on s’occupe de tout.',
      list: [
        ['1 · Visite', 'On évalue votre toit et vos besoins — gratuitement.'],
        ['2 · Étude', 'Un système adapté à votre maison.'],
        ['3 · Installation', 'Posé en une journée par notre équipe.'],
        ['4 · Mise en marche', 'Votre maison tourne au soleil.'],
      ],
    },
    system: {
      ...media,
      eyebrow: 'Un système type', name: 'Le Pack Maison', sub: 'Solaire + batterie, installé',
      price: 'Financement mensuel flexible',
      desc: 'Un système solaire complet avec batterie pour une maison familiale — de quoi alimenter l’essentiel jour et nuit, réduire votre facture, et rester allumé quand le réseau tombe.',
      stats: [['5 kW', 'Puissance'], ['12', 'Panneaux'], ['10 kWh', 'Batterie'], ['25 ans', 'Garantie']],
    },
    quote: {
      eyebrow: 'Devis gratuit', title: 'Réduisez votre facture pour de bon.',
      sub: 'Dites-nous ce que vous voulez alimenter et écrivez-nous sur WhatsApp — devis gratuit et sans engagement.',
      note: 'Sans pression. Des conseils honnêtes pour votre maison.',
      billLabel: 'Que voulez-vous alimenter ?',
      bills: ['L’essentiel', 'Toute la maison', 'Maison + climatisation', 'Je ne sais pas encore'],
    },
    ui: {
      quote: 'Devis', watchFilm: 'Voir le film', getQuote: 'Recevez votre devis sur WhatsApp', seeHow: 'Comment ça marche',
      preferEmail: 'Préférez l’email ?', scroll: 'Défiler', rights: 'Tous droits réservés.', emailSubject: 'Devis solaire',
      footer: { difference: 'La différence', how: 'Comment ça marche', system: 'Le pack', quote: 'Devis' },
      wa: { hello: 'Bonjour', want: 'Je souhaite un devis solaire gratuit.', bill: 'Je veux alimenter', billTBD: 'à préciser', confirm: 'Merci de m’envoyer un devis pour ma maison.' },
    },
  },
}
