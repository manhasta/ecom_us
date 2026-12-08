/* ==========================================================================
   EseLic Storefront — Complete Product, Currency, Asset & Review Data
   ========================================================================== */

const ESELIC_ASSETS = {
  favicon: 'https://cdn.bettamax.com/prod/2026-07-06/OO3KFW-dasdasdasd-removebg-preview.png',
  logo: 'https://cdn.bettamax.com/prod/2026-07-29/unknown-9.jpg',
  heroBanners: [
    {
      src: 'https://cdn.bettamax.com/prod/2026-07-06/b8a3ed53-027d-470e-ad53-fe2e00ba12b6.png',
      alt: "The Most Satisfying Click You'll Ever Carry — Frog Mechanical Switch Fidget Keychain",
      href: 'product.html?slug=keycap-fidgets-toy'
    },
    {
      src: 'https://cdn.bettamax.com/prod/2026-07-27/chatgptimage16_33_3227thg72026.png',
      alt: 'Crisp Tactile Feedback — Seagull Mechanical Switch Fidget Keychain',
      href: 'product.html?slug=switch-fidget'
    }
  ],
  featureIcons: {
    click: 'https://cdn.bettamax.com/prod/2026-07-10/photo_1_2026-07-10_14-56-33-removebg-preview.png',
    focus: 'https://cdn.bettamax.com/prod/2026-07-10/photo_2_2026-07-10_14-56-33-removebg-preview.png',
    stress: 'https://cdn.bettamax.com/prod/2026-07-10/photo_4_2026-07-10_14-56-33-removebg-preview.png',
    pocket: 'https://cdn.bettamax.com/prod/2026-07-10/photo_3_2026-07-10_14-56-33-removebg-preview.png'
  },
  communityPhotos: [
    { src: 'https://cdn.bettamax.com/prod/2026-07-29/_57.jpg', alt: 'Seagull Mechanical Switch Keychain community photo' },
    { src: 'https://cdn.bettamax.com/prod/2026-07-29/61lkgb5jkrl.jpg', alt: 'Duck Click Keychain community photo' },
    { src: 'https://cdn.bettamax.com/prod/2026-07-29/B676W1-048bf539-83cb-4779-82c2-bb5fca19c901.92c345b137393af1abca5878bea5cd59.png.webp', alt: 'Croaking Lizard Keychain on desk' },
    { src: 'https://cdn.bettamax.com/prod/2026-07-29/61xsd4tg39l._ac_uf8941000_ql80_.jpg', alt: 'Green Frog Keycap community photo' }
  ],
  socials: {
    instagram: 'https://cdn.bettamax.com/dev/2026-07-02/GRN0TU-image_canvas.png',
    facebook: 'https://cdn.bettamax.com/prod/2026-07-29/unknown-8.jpg'
  },
  youtubeId: 'C4vK48SLzFI',
  youtubePoster: 'https://i.ytimg.com/vi/C4vK48SLzFI/maxresdefault.jpg'
};

function getProxyUrl(directUrl, width = 1200) {
  return `https://eselic.us/api/proxy-fastimage?source=${encodeURIComponent(directUrl)}&width=${width}&quality=80`;
}

const ESELIC_CURRENCIES = [
  {
    code: 'USD',
    symbol: '$',
    label: '$ - USD',
    rate: 1,
    flagSvg: `<svg viewBox="0 0 18 13" xmlns="http://www.w3.org/2000/svg"><rect width="18" height="13" fill="#B22234"/><path d="M0 1.5h18M0 3.5h18M0 5.5h18M0 7.5h18M0 9.5h18M0 11.5h18" stroke="#fff" stroke-width="1"/><rect width="8" height="7" fill="#3C3B6E"/></svg>`
  },
  {
    code: 'GBP',
    symbol: '£',
    label: '£ - GBP',
    rate: 0.79,
    flagSvg: `<svg viewBox="0 0 18 13" xmlns="http://www.w3.org/2000/svg"><rect width="18" height="13" fill="#012169"/><path d="M0 0l18 13M18 0L0 13" stroke="#fff" stroke-width="2.2"/><path d="M0 0l18 13M18 0L0 13" stroke="#C8102E" stroke-width="1"/><path d="M9 0v13M0 6.5h18" stroke="#fff" stroke-width="3"/><path d="M9 0v13M0 6.5h18" stroke="#C8102E" stroke-width="1.8"/></svg>`
  },
  {
    code: 'EUR',
    symbol: '€',
    label: '€ - EUR',
    rate: 0.92,
    flagSvg: `<svg viewBox="0 0 18 13" xmlns="http://www.w3.org/2000/svg"><rect width="18" height="13" fill="#003399"/><circle cx="9" cy="6.5" r="3.6" fill="none" stroke="#FFCC00" stroke-width="1.2" stroke-dasharray="1 1.6"/></svg>`
  },
  {
    code: 'SEK',
    symbol: 'kr',
    label: 'kr - SEK',
    rate: 10.6,
    flagSvg: `<svg viewBox="0 0 18 13" xmlns="http://www.w3.org/2000/svg"><rect width="18" height="13" fill="#006AA7"/><path d="M6 0v13M0 6.5h18" stroke="#FECC00" stroke-width="2.4"/></svg>`
  },
  {
    code: 'CZK',
    symbol: 'Kč',
    label: 'Kč - CZK',
    rate: 23.2,
    flagSvg: `<svg viewBox="0 0 18 13" xmlns="http://www.w3.org/2000/svg"><rect width="18" height="6.5" fill="#fff"/><rect y="6.5" width="18" height="6.5" fill="#D7141A"/><polygon points="0,0 9,6.5 0,13" fill="#11457E"/></svg>`
  },
  {
    code: 'CAD',
    symbol: 'CA$',
    label: 'CA$ - CAD',
    rate: 1.38,
    flagSvg: `<svg viewBox="0 0 18 13" xmlns="http://www.w3.org/2000/svg"><rect width="18" height="13" fill="#fff"/><rect width="4.5" height="13" fill="#FF0000"/><rect x="13.5" width="4.5" height="13" fill="#FF0000"/><circle cx="9" cy="6.5" r="2.2" fill="#FF0000"/></svg>`
  },
  {
    code: 'AUD',
    symbol: 'AU$',
    label: 'AU$ - AUD',
    rate: 1.54,
    flagSvg: `<svg viewBox="0 0 18 13" xmlns="http://www.w3.org/2000/svg"><rect width="18" height="13" fill="#00008B"/><rect width="8" height="6" fill="#012169"/><path d="M4 0v6M0 3h8" stroke="#fff" stroke-width="1.5"/><path d="M4 0v6M0 3h8" stroke="#C8102E" stroke-width="0.8"/><circle cx="13.5" cy="4" r="0.9" fill="#fff"/><circle cx="15" cy="7.5" r="0.9" fill="#fff"/><circle cx="12.5" cy="9.5" r="0.9" fill="#fff"/></svg>`
  }
];

const BEST_SELLERS = [
  {
    slug: 'croaking-frog',
    title: 'Rechargeable Croaking Frog Keychain With LED Light Realistic Sound Funny Fidget',
    reviews: 6,
    price: 15.99,
    compareAt: 31.98,
    tagline: 'A playful, USB-rechargeable fidget keychain with a realistic croaking sound and glowing LED light.',
    highlights: [
      'Realistic croaking frog sound on every press',
      'Built-in bright LED light for fun night clicks',
      'USB rechargeable — no disposable batteries needed',
      'Compact pocket-friendly keychain clip',
      '30-day money-back guarantee & worldwide shipping'
    ],
    variants: [
      { label: 'Buy 1 (Yellow Only)', price: 15.99, compareAt: 31.98 },
      { label: 'Buy 2 (Yellow Only)', price: 25.99, compareAt: 64.97 },
      { label: 'Buy 3 (Yellow Only)', price: 35.99, compareAt: 119.96 }
    ],
    images: [
      'https://cdn.bettamax.com/prod/2026-08-04/yellowcroakingfrogkeychain-3.png',
      'https://cdn.bettamax.com/prod/2026-08-04/yellowcroakingfrogkeychain-2.png',
      'https://cdn.bettamax.com/prod/2026-08-04/yellowcroakingfrogkeychain-1.png',
      'https://cdn.bettamax.com/prod/2026-08-04/yellowcroakingfrogkeychain-4.png',
      'https://cdn.bettamax.com/prod/2026-08-04/yellowcroakingfrogkeychain-5.png'
    ]
  },
  {
    slug: 'switch-fidget',
    title: '🔥Seagull Mechanical Switch Fidget Keychain',
    reviews: 8,
    price: 14.9,
    compareAt: 30,
    tagline: 'Crisp tactile mechanical switch clicker topped with an adorable coastal seagull figurine.',
    highlights: [
      'Authentic clicky mechanical keyboard switch feel',
      'Smooth rebound engineered for thousands of clicks',
      'Relieves stress and boosts focus at desk or on-the-go',
      'Durable metal keyring attaches to bags or keys',
      'Loved by 10,000+ fidget enthusiasts worldwide'
    ],
    variants: [
      { label: 'Single Seagull Clicker', price: 14.9, compareAt: 30 },
      { label: '2-Pack Bundle (Save 18%)', price: 24.9, compareAt: 60 },
      { label: '3-Pack Gift Set', price: 33.9, compareAt: 90 }
    ],
    images: [
      'https://cdn.bettamax.com/prod/2026-06-22/4dec21834615ae242c330bf2c47d901d280863c7-1000.avif',
      'https://cdn.bettamax.com/prod/2026-06-22/4840a4860b4f729605b1106cdb6ea3ae8abe1ff2-1200.avif',
      'https://cdn.bettamax.com/prod/2026-06-22/c4ba023f56f04f4ceafd2e018401cfa8c0032b81-1000.avif',
      'https://cdn.bettamax.com/prod/2026-06-22/b1cc9995b4bfb488df4cf18e7b56c9072ed8ce4b-1000.avif',
      'https://cdn.bettamax.com/prod/2026-06-22/6db212cd52a134cc60cbf53e52d7443ea2e7a91b-1000.avif',
      'https://cdn.bettamax.com/prod/2026-06-22/1326416cd85f62a6b45d9f6b9dd75078ddf72da9-1000.avif'
    ]
  },
  {
    slug: 'lizard-keyboard',
    title: 'Funny Croaking Lizard Keychain With LED Light',
    reviews: 5,
    price: 15.99,
    compareAt: 31.98,
    tagline: 'Quirky clickable lizard fidget keychain with playful sound effects and glowing LED feedback.',
    highlights: [
      'Satisfying tactile button press with funny lizard sound',
      'Colorful LED light illuminates with every click',
      'USB rechargeable battery for endless daily play',
      'Lightweight, sturdy ABS shell for everyday carry',
      'Great conversation starter and desk stress reliever'
    ],
    variants: [
      { label: 'Buy 1 (Green Lizard)', price: 15.99, compareAt: 31.98 },
      { label: 'Buy 2 (Save More)', price: 26.99, compareAt: 63.96 },
      { label: 'Buy 3 (Best Value)', price: 36.99, compareAt: 95.94 }
    ],
    images: [
      'https://cdn.bettamax.com/prod/2026-08-03/croakinglizardkeychain1.png',
      'https://cdn.bettamax.com/prod/2026-08-03/croakinglizardkeychain6.png',
      'https://cdn.bettamax.com/prod/2026-08-03/croakinglizardkeychain2.png',
      'https://cdn.bettamax.com/prod/2026-08-03/croakinglizardkeychain3.png',
      'https://cdn.bettamax.com/prod/2026-08-03/croakinglizardkeychain8.png',
      'https://cdn.bettamax.com/prod/2026-08-03/croakinglizardkeychain9.png'
    ]
  },
  {
    slug: 'keycap-fidgets-toy',
    title: 'Eselic Frog Keycap',
    reviews: 5,
    price: 15.99,
    compareAt: 31.98,
    tagline: 'The signature Eselic olive-green frog mechanical keycap fidget designed for maximum tactile joy.',
    highlights: [
      'Custom sculpted frog keycap on a tactile switch',
      'Pocket-sized companion for study, work, and gaming',
      'Premium matte finish that feels great in hand',
      'Includes detachable stainless keychain clasp',
      '30-day return guarantee'
    ],
    variants: [
      { label: '1x Eselic Frog Keycap', price: 15.99, compareAt: 31.98 },
      { label: '2x Eselic Frog Keycap', price: 25.99, compareAt: 63.96 },
      { label: '3x Eselic Frog Keycap', price: 35.99, compareAt: 95.94 }
    ],
    images: [
      'https://cdn.bettamax.com/prod/2026-07-30/chatgptimage14_33_1730thg72026.png',
      'https://cdn.bettamax.com/prod/2026-07-30/chatgptimage14_54_2530thg72026.png',
      'https://cdn.bettamax.com/prod/2026-07-30/chatgptimage14_33_3530thg72026.png',
      'https://cdn.bettamax.com/prod/2026-07-30/chatgptimage14_33_4530thg72026.png',
      'https://cdn.bettamax.com/prod/2026-07-30/chatgptimage14_33_5530thg72026.png',
      'https://cdn.bettamax.com/prod/2026-07-30/chatgptimage14_48_2930thg72026.png'
    ]
  },
  {
    slug: 'keychain-decorative',
    title: 'Duck Click Keychain',
    reviews: 5,
    price: 15,
    compareAt: 30,
    tagline: 'Bright cheerful duck fidget clicker with ultra-crisp rebound for instant stress relief.',
    highlights: [
      'Adorable yellow duck design with crisp tactile snap',
      'Keeps restless fingers calm during meetings or class',
      'Compact, lightweight, and easy to clip anywhere',
      'Gift-ready packaging for friends and coworkers',
      'Fast worldwide shipping'
    ],
    variants: [
      { label: 'Buy 1 Duck Clicker', price: 15, compareAt: 30 },
      { label: 'Buy 2 Duck Clickers', price: 24.99, compareAt: 60 },
      { label: 'Buy 3 Duck Clickers', price: 34.99, compareAt: 90 }
    ],
    images: [
      'https://cdn.bettamax.com/prod/2026-08-04/duckclickkeychain2.png',
      'https://cdn.bettamax.com/prod/2026-08-04/duckclickkeychain1.png',
      'https://cdn.bettamax.com/prod/2026-08-04/duckclickkeychain4.png',
      'https://cdn.bettamax.com/prod/2026-08-04/duckclickkeychain3.png',
      'https://cdn.bettamax.com/prod/2026-05-09/tixung44.png',
      'https://cdn.bettamax.com/prod/2026-05-09/tixung45.png'
    ]
  },
  {
    slug: 'keychains',
    title: 'Light Up Keyboard Keychain Stress Relief Clickable LED Button Toy for People with Anxiety Office Desk Accessory',
    reviews: 5,
    price: 19.99,
    compareAt: 28.56,
    tagline: 'Multi-key clickable mechanical LED keyboard keychain crafted for deep anxiety relief and desk fun.',
    highlights: [
      'Clickable LED keys glow softly with each press',
      'Authentic mechanical switch acoustics & feel',
      'Helps calm anxious hands during busy workdays',
      'Includes matching lanyard & metal keyring',
      'Durable transparent housing built to last'
    ],
    variants: [
      { label: 'Standard 4-Key LED', price: 19.99, compareAt: 28.56 },
      { label: '2-Pack Office Bundle', price: 34.99, compareAt: 57.12 }
    ],
    images: [
      'https://cdn.bettamax.com/prod/2026-07-28/sc08a1c742a584828a4e55f0c2288ca1bw.jpg_960x960q75.jpg_.avif',
      'https://cdn.bettamax.com/prod/2026-07-28/sa82c090936954a8aa4db5093e4dd5225n.jpg_960x960q75.jpg_.avif',
      'https://cdn.bettamax.com/prod/2026-07-28/s736bf1adb9e84efeac4e0c413659ca9ba.avif',
      'https://cdn.bettamax.com/prod/2026-07-28/s4ba1414a94754adda2235356e9056ee2b.avif',
      'https://cdn.bettamax.com/prod/2026-07-28/s7e5f33914dcd42dc96bae7380d4cbbc1s.jpg_960x960q75.jpg_.avif',
      'https://cdn.bettamax.com/prod/2026-07-28/s7be28522f280435c977e299aefe094bay.avif'
    ]
  }
];

const CATALOG_PRODUCTS = [
  { slug: 'serpent-chain-choker', title: 'Serpent Chain Choker', reviews: 0, price: 19.99, compareAt: 39.98, images: ['https://cdn.bettamax.com/prod/2026-11-16/necklace-1.jpg'] },
  { slug: '6-layer-67-surprise-box', title: '6-Layer 67 Surprise Box', reviews: 0, price: 19.99, compareAt: 39.98, images: ['https://cdn.bettamax.com/prod/2026-11-13/67-box-1.jpg'] },
  { slug: 'magnetic-sensory-fidget-balls', title: 'Magnetic Sensory Fidget Balls', reviews: 0, price: 19.99, priceMax: 29.99, compareAt: 39.98, compareAtMax: 74.97, images: ['https://cdn.bettamax.com/prod/2026-10-29/magnetic-8pcs-purple.jpg'] },
  { slug: 'mini-coin-bank-keychain', title: 'Mini Coin Bank Keychain', reviews: 0, price: 14.9, compareAt: 25, images: ['https://cdn.bettamax.com/prod/2026-10-28/coin-keychain-1.jpg'] },
  { slug: 'fidget-roller-pistol-stress-toy', title: 'Fidget Roller Pistol Stress Toy', reviews: 0, price: 29.99, compareAt: 49.99, images: ['https://cdn.bettamax.com/prod/2026-10-24/fidget-1.webp'] },
  { slug: 'st-benedict-cross-keychain', title: 'St Benedict Cross Keychain', reviews: 0, price: 19, priceMax: 44, compareAt: 30, compareAtMax: 120, images: ['https://cdn.bettamax.com/prod/2026-10-08/1N3Z2K-sbbde1702d8c442ba884b6bf12a3c3150l.jpg_960x960q75.jpg'] },
  { slug: '6-layer-surprise-prank-box', title: '6-Layer Surprise Prank Box', reviews: 5, price: 19.99, compareAt: 39.98, images: ['https://cdn.bettamax.com/prod/2026-09-14/sa0e00e0f7df94165acbbe3aac815f71eh.jpg_960x960q75.jpg_.avif'] },
  { slug: 'multi-layer-nesting-surprise-gift-box', title: 'Multi-Layer Nesting Surprise Gift Box', reviews: 0, price: 19, compareAt: 30, images: ['https://cdn.bettamax.com/prod/2026-09-13/sc6e0d094b8d445eea449dbfff9166ab37.jpg_960x960q75.jpg'] },
  { slug: 'magnetic-sun-moon-stars-keychains', title: '3Pcs/set Fashion Magnetic Sun Moon Stars Keychains Best Friend Gifts Fashion Keyrings Women Men Stitching', reviews: 5, price: 24.99, priceMax: 44.99, compareAt: 41.64, compareAtMax: 112.47, images: ['https://cdn.bettamax.com/prod/2026-09-11/s3f31c3f75d1e4a26bc6d2a1d79d968b3f.jpg_960x960q75.jpg_.avif'] },
  { slug: 'novelty-boxing-husky-puppet', title: 'Novelty Boxing Husky Dog Puppet Interactive Pet Toy Funny Fighting Game Plush Doll Punching Toy', reviews: 3, price: 19, priceMax: 49, compareAt: 30, compareAtMax: 90, images: ['https://cdn.bettamax.com/prod/2026-09-09/imgi_10_sb0d3dd15674243ff96cd59d49d828afa8.jpg_960x960q75.jpg_.png'] },
  { slug: 'kid-kung-fu-animal-toy-husky', title: 'Kid Kung Fu Animal Toy Husky Glove Doll Game Plush Toy Boxer Hand Puppet Dog Action Interactive Toys Party', reviews: 5, price: 19, priceMax: 49, compareAt: 30, compareAtMax: 90, images: ['https://cdn.bettamax.com/prod/2026-08-28/s36111734cf934664b5061b3893b664855.jpg_960x960q75.jpg_.avif'] },
  { slug: 'funny-croaking-lizard-bundle', title: '🔥 Funny Croaking Lizard Keychain With LED Light', reviews: 5, price: 15.99, priceMax: 52.99, compareAt: 31.98, compareAtMax: 132.47, images: ['https://cdn.bettamax.com/prod/2026-05-04/imgi_36_s6e9f0898f9674ce29300dd2e0d832b0d6.jpeg_960x960q75.jpeg_.png'] },
  { slug: 'bundle-croaking-lizard-keyboard', title: 'Bundle-🔥🔥 Funny Croaking Lizard Keychain Rechargeable Lizard Keyboard Fidget Clicker Lizard Sound Keychain with LED Light', reviews: 5, price: 15.99, compareAt: 31.98, images: ['https://cdn.bettamax.com/prod/2026-05-04/imgi_36_s6e9f0898f9674ce29300dd2e0d832b0d6.jpeg_960x960q75.jpeg_.png'] },
  { slug: 'bundle-duck-click-keychain', title: 'Bundle-Duck Click Keychain', reviews: 5, price: 15, compareAt: 30, images: ['https://cdn.bettamax.com/prod/2026-05-09/tixung42.png'] }
];

const ALL_PRODUCTS = [...BEST_SELLERS, ...CATALOG_PRODUCTS];

const PDP_REVIEWS = [
  { name: 'Olivia W.', date: '2 weeks ago', text: 'Super cute and the croaking sound actually makes everyone laugh! The LED light is a great bonus and charging via USB is effortless.' },
  { name: 'Daniel K.', date: '3 weeks ago', text: 'Bought the 2-pack so I could keep one on my backpack and one at my office desk. The click feel is genuinely addictive and helps me focus.' },
  { name: 'Michael T.', date: '1 month ago', text: 'Arrived faster than expected and feels much sturdier than cheap keychains. Already ordered two more as gifts for my friends.' },
  { name: 'Hannah R.', date: '1 month ago', text: 'Literally cannot stop clicking it during Zoom calls. Pocket-sized and super well made.' },
  { name: 'Lucas M.', date: '2 months ago', text: 'My niece loves frogs and this became her favorite backpack charm instantly. Great quality!' },
  { name: 'Sophia B.', date: '2 months ago', text: 'Crisp sound, bright light, and really fun to fidget with whenever I feel anxious.' }
];
