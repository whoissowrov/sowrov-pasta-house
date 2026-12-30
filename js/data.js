/* ==========================================================================
   SOWROV PASTA — Data Store
   10 signature pasta worlds: 6 SOWROV classics + 4 new house creations.
   Every dish owns its palette, typography polarity, medallion style,
   plate photo, floating ingredient cut-outs, and editorial copy.
   ========================================================================== */

window.SOWROV_DATA = {
  brand: {
    name: 'SOWROV',
    fullName: 'SOWROV PASTA HOUSE',
    tagline: 'FRESH DOUGH · SERVED HOT',
    year: 2026,
    address: ['14 Via del Forno', 'Your City, 00100'],
    phone: '+00 000 000 0000',
    email: 'tavola@sowrov.example',
    hours: [
      { day: 'Tue–Thu', time: '12:00–22:30' },
      { day: 'Fri–Sat', time: '12:00–23:30' },
      { day: 'Sun', time: '12:00–21:00' },
      { day: 'Mon', time: 'Closed · Prep day' }
    ]
  },

  stats: [
    { prefix: '', target: 6, suffix: 'am', from: 2, label: 'FRESH DOUGH MIXED EVERY MORNING' },
    { prefix: '', target: 55, suffix: 'kg', from: 15, label: 'HAND-CUT PASTA SHAPED DAILY' },
    { prefix: '', target: 10, suffix: '', from: 3, label: 'SIGNATURE BOWLS ON ONE BOARD' },
    { prefix: '', target: 100, suffix: '%', from: 40, label: 'COOKED FRESH TO ORDER' }
  ],

  /* Ingredient cut-out registry (populated by assets/img/ing-*.png) */
  ingredients: {
    tomatoVine:  { src: 'assets/img/ing-tomato-vine.png',  alt: 'Cherry tomato vine' },
    basil:       { src: 'assets/img/ing-basil.png',        alt: 'Genovese basil sprig' },
    parm:        { src: 'assets/img/ing-parmigiano.png',   alt: 'Aged Parmigiano wedge' },
    garlic:      { src: 'assets/img/ing-garlic.png',       alt: 'Whole garlic bulb' },
    tomatoHalf:  { src: 'assets/img/ing-tomato-half.png',  alt: 'Halved San Marzano tomato' },
    pineNuts:    { src: 'assets/img/ing-pine-nuts.png',    alt: 'Toasted pine nuts' },
    lemonHalf:   { src: 'assets/img/ing-lemon-half.png',   alt: 'Amalfi lemon half with leaf' },
    lemonSlice:  { src: 'assets/img/ing-lemon-slice.png',  alt: 'Fresh lemon slice' },
    pepper:      { src: 'assets/img/ing-pepper.png',       alt: 'Black Tellicherry peppercorns' },
    truffle:     { src: 'assets/img/ing-truffle.png',      alt: 'Black Norcia truffle' },
    porcini:     { src: 'assets/img/ing-porcini.png',      alt: 'Italian porcini mushroom' },
    eggYolk:     { src: 'assets/img/ing-egg-yolk.png',     alt: 'Golden egg yolk in shell' },
    prawn:       { src: 'assets/img/ing-prawn.png',        alt: 'Adriatic red prawn' },
    chilli:      { src: 'assets/img/ing-chilli.png',       alt: 'Calabrian red chilli' },
    guanciale:   { src: 'assets/img/ing-guanciale.png',    alt: 'Crisp guanciale cubes' },
    burrata:     { src: 'assets/img/ing-burrata.png',      alt: 'Torn Pugliese burrata' },
    pistachio:   { src: 'assets/img/ing-pistachio.png',    alt: 'Bronte green pistachios' },
    eggplant:    { src: 'assets/img/ing-eggplant.png',     alt: 'Sicilian eggplant & mint' },
    saffron:     { src: 'assets/img/ing-saffron.png',      alt: 'Sardinian saffron threads' },
    mortadella:  { src: 'assets/img/ing-mortadella.png',   alt: 'Folded Bologna mortadella' },
    ricotta:     { src: 'assets/img/ing-ricotta.png',      alt: 'Aged ricotta salata' },
    crab:        { src: 'assets/img/ing-crab.png',         alt: 'Sweet picked crab meat' }
  },

  /* 10 Signature Pasta Worlds */
  dishes: [
    {
      id: 'pomodoro',
      num: '01',
      word: 'POMODORO',
      name: 'Spaghetti al Pomodoro',
      eyebrow: 'SOWROV CLASSIC · HOUSE FAVORITE',
      region: 'POMODORO · SAN MARZANO',
      verticalTag: 'pomodoro · san marzano',
      headline: 'Slow tomato warmth,\nall week long.',
      description: 'Ridged spaghetti folded into blistered plum tomatoes simmered low with sweet shallots, fresh basil leaves, aged cheese snow, and cold-pressed olive oil.',
      price: 16,
      isNew: false,
      vegetarian: true,
      tags: ['STONE-MILLED', 'SLOW SIMMER', 'VEGETARIAN'],
      plate: 'assets/img/pasta-pomodoro.png',
      theme: {
        bg: '#B83412',
        word: '#F9F4E8',
        ink: '#F9F4E8',
        muted: 'rgba(249, 244, 232, 0.78)',
        hair: 'rgba(249, 244, 232, 0.30)',
        btnBg: '#F9F4E8',
        btnInk: '#1A140E',
        accent: '#F5C97B',
        light: false,
        medallion: 'cobalt',
        oilHighlight: '#E36B42',
        shadow: '#7D1E07'
      },
      ingredientList: [
        { key: 'tomatoHalf', name: 'San Marzano tomato' },
        { key: 'basil',      name: 'Genovese basil' },
        { key: 'parm',       name: 'Parmigiano 24 mesi' },
        { key: 'garlic',     name: 'Sweet garlic' }
      ],
      floats: [
        'tomatoVine', 'parm', 'garlic', 'basil', 'basil', 'tomatoHalf', 'tomatoHalf'
      ],
      panelFloats: ['tomatoVine', 'basil']
    },

    {
      id: 'basilico',
      num: '02',
      word: 'BASILICO',
      name: 'Farfalle al Pesto',
      eyebrow: 'SOWROV CLASSIC · HOUSE FAVORITE',
      region: 'BASILICO · LIGURIA',
      verticalTag: 'basilico · liguria',
      headline: 'Fresh crushed basil,\nstraight to the bowl.',
      description: 'Pinched farfalle glazed in mortar-crushed sweet basil, juicy halved cherry tomatoes, toasted pine nuts, aged cheese, and silky orchard olive oil.',
      price: 17,
      isNew: false,
      vegetarian: true,
      tags: ['MORTAR PESTO', 'TOASTED NUTS', 'VEGETARIAN'],
      plate: 'assets/img/pasta-basilico.png',
      theme: {
        bg: '#355317',
        word: '#F9F4E8',
        ink: '#F9F4E8',
        muted: 'rgba(249, 244, 232, 0.78)',
        hair: 'rgba(249, 244, 232, 0.30)',
        btnBg: '#F9F4E8',
        btnInk: '#1A140E',
        accent: '#D9E89E',
        light: false,
        medallion: 'cobalt',
        oilHighlight: '#679134',
        shadow: '#1E330B'
      },
      ingredientList: [
        { key: 'basil',    name: 'Young basil' },
        { key: 'pineNuts', name: 'Toasted pine nuts' },
        { key: 'parm',     name: 'Pecorino & Parmigiano' },
        { key: 'garlic',   name: 'Garlic' }
      ],
      floats: [
        'basil', 'garlic', 'basil', 'pineNuts', 'basil', 'pineNuts', 'parm'
      ],
      panelFloats: ['basil', 'pineNuts']
    },

    {
      id: 'limone',
      num: '03',
      word: 'LIMONE',
      name: 'Tagliolini al Limone',
      eyebrow: 'SOWROV CLASSIC · HOUSE FAVORITE',
      region: 'LIMONE · AMALFI COAST',
      verticalTag: 'limone · amalfi',
      headline: 'Sun-warmed citrus\nin every twirl.',
      description: 'Delicate egg ribbons whisked into sweet butter, bright Amalfi lemon juice, fragrant grated zest, crushed black pepper, and salty aged cheese.',
      price: 18,
      isNew: false,
      vegetarian: true,
      tags: ['FRESH EGG DOUGH', 'COASTAL CITRUS', 'VEGETARIAN'],
      plate: 'assets/img/pasta-limone.png',
      theme: {
        bg: '#F7CD28',
        word: '#0C3CB8',
        ink: '#1A150E',
        muted: 'rgba(26, 21, 14, 0.76)',
        hair: 'rgba(26, 21, 14, 0.28)',
        btnBg: '#1A150E',
        btnInk: '#FCFBE9',
        accent: '#0C3CB8',
        light: true,
        medallion: 'cobalt',
        oilHighlight: '#FFE875',
        shadow: '#082678'
      },
      ingredientList: [
        { key: 'lemonHalf',  name: 'Amalfi lemon' },
        { key: 'lemonSlice', name: 'Candied zest' },
        { key: 'pepper',     name: 'Tellicherry pepper' },
        { key: 'parm',       name: 'Parmigiano' }
      ],
      floats: [
        'lemonHalf', 'parm', 'lemonSlice', 'lemonSlice', 'lemonHalf', 'lemonSlice', 'pepper'
      ],
      panelFloats: ['lemonHalf', 'lemonSlice']
    },

    {
      id: 'tartufo',
      num: '04',
      word: 'TARTUFO',
      name: 'Tagliatelle al Tartufo',
      eyebrow: 'SOWROV CLASSIC · HOUSE FAVORITE',
      region: 'TARTUFO NERO · NORCIA',
      verticalTag: 'tartufo nero · norcia',
      headline: 'Deep forest aroma,\nvelvet finish.',
      description: 'Wide golden egg tagliatelle dressed in browned butter and roasted woodland porcini, crowned table-side with fragrant shaved black truffle and warm yolk.',
      price: 29,
      isNew: false,
      vegetarian: true,
      tags: ['WOODLAND PORCINI', 'SHAVED TRUFFLE'],
      plate: 'assets/img/pasta-tartufo.png',
      theme: {
        bg: '#4B2A14',
        word: '#F9F4E8',
        ink: '#F9F4E8',
        muted: 'rgba(249, 244, 232, 0.76)',
        hair: 'rgba(249, 244, 232, 0.28)',
        btnBg: '#F9F4E8',
        btnInk: '#1A140E',
        accent: '#F5C97B',
        light: false,
        medallion: 'cobalt',
        oilHighlight: '#85522D',
        shadow: '#271306'
      },
      ingredientList: [
        { key: 'truffle', name: 'Black Norcia truffle' },
        { key: 'porcini', name: 'Porcini' },
        { key: 'eggYolk', name: 'Free-range yolk' },
        { key: 'parm',    name: 'Parmigiano' }
      ],
      floats: [
        'truffle', 'parm', 'truffle', 'porcini', 'truffle', 'porcini', 'eggYolk'
      ],
      panelFloats: ['truffle', 'porcini']
    },

    {
      id: 'nero',
      num: '05',
      word: 'NERO',
      name: 'Linguine al Nero',
      eyebrow: 'SOWROV CLASSIC · HOUSE FAVORITE',
      region: 'NERO DI SEPPIA · ADRIATIC',
      verticalTag: 'nero di seppia · adriatic',
      headline: 'Inky coastal heat,\nfinished crisp.',
      description: 'Jet-black squid-ink linguine tossed with sweet seared red prawns, crushed Calabrian chili flakes, golden garlic oil, and a lively splash of lemon.',
      price: 26,
      isNew: false,
      vegetarian: false,
      tags: ['SQUID-INK DOUGH', 'SEARED PRAWNS', 'SPICY KICK'],
      plate: 'assets/img/pasta-nero.png',
      theme: {
        bg: '#07142C',
        word: '#F8F6EE',
        ink: '#F9F4E8',
        muted: 'rgba(249, 244, 232, 0.76)',
        hair: 'rgba(249, 244, 232, 0.28)',
        btnBg: '#F9F4E8',
        btnInk: '#07142C',
        accent: '#E06B47',
        light: false,
        medallion: 'terracotta',
        oilHighlight: '#1E3C6E',
        shadow: '#020712'
      },
      ingredientList: [
        { key: 'prawn',     name: 'Adriatic red prawn' },
        { key: 'chilli',    name: 'Calabrian chilli' },
        { key: 'garlic',    name: 'Garlic' },
        { key: 'lemonHalf', name: 'Lemon' }
      ],
      floats: [
        'prawn', 'garlic', 'chilli', 'chilli', 'chilli', 'prawn', 'lemonHalf'
      ],
      panelFloats: ['prawn', 'chilli']
    },

    {
      id: 'carbonara',
      num: '06',
      word: 'CARBONARA',
      name: 'Spaghetti alla Carbonara',
      eyebrow: 'SOWROV CLASSIC · HOUSE FAVORITE',
      region: 'CARBONARA · ROMA',
      verticalTag: 'carbonara · roma',
      headline: 'Golden crunch,\nRoman precision.',
      description: 'Twirled spaghetti coated off the flame in glossy egg yolks and sharp Pecorino Romano, piled high with crispy cured guanciale and cracked peppercorns.',
      price: 19,
      isNew: false,
      vegetarian: false,
      tags: ['PURE YOLK SAUCE', 'CRISPY GUANCIALE', 'NO CREAM'],
      plate: 'assets/img/pasta-carbonara.png',
      theme: {
        bg: '#C67205',
        word: '#F9F4E8',
        ink: '#F9F4E8',
        muted: 'rgba(249, 244, 232, 0.80)',
        hair: 'rgba(249, 244, 232, 0.30)',
        btnBg: '#F9F4E8',
        btnInk: '#1A140E',
        accent: '#FFF0C2',
        light: false,
        medallion: 'cobalt',
        oilHighlight: '#F0A430',
        shadow: '#7C4200'
      },
      ingredientList: [
        { key: 'eggYolk',   name: 'Golden yolks' },
        { key: 'guanciale', name: 'Guanciale' },
        { key: 'parm',      name: 'Pecorino Romano' },
        { key: 'pepper',    name: 'Black pepper' }
      ],
      floats: [
        'eggYolk', 'parm', 'guanciale', 'guanciale', 'eggYolk', 'parm', 'pepper'
      ],
      panelFloats: ['eggYolk', 'guanciale']
    },

    /* ---------------- 4 NEW HOUSE CREATIONS ---------------- */

    {
      id: 'burrata',
      num: '07',
      word: 'BURRATA',
      name: "Paccheri alla Burrata e 'Nduja",
      eyebrow: "SOWROV ORIGINAL · CHEF'S DROP",
      region: 'BURRATA · PUGLIA & CALABRIA',
      verticalTag: "burrata · 'nduja",
      headline: 'Soft cream meets\nCalabrian fire.',
      description: "Wide ribbed paccheri folded into smoky spiced 'nduja tomato crema, crowned with torn Pugliese burrata, ruby chilli oil and crushed green pistachios.",
      price: 22,
      isNew: true,
      vegetarian: false,
      tags: ['NEW CREATION', "SPICY 'NDUJA", 'FRESH BURRATA'],
      plate: 'assets/img/pasta-burrata.png',
      theme: {
        bg: '#8E1B3A',
        word: '#FCF4EC',
        ink: '#FCF4EC',
        muted: 'rgba(252, 244, 236, 0.78)',
        hair: 'rgba(252, 244, 236, 0.30)',
        btnBg: '#FCF4EC',
        btnInk: '#3D0716',
        accent: '#F7C2D0',
        light: false,
        medallion: 'cobalt',
        oilHighlight: '#C73E63',
        shadow: '#540B1F'
      },
      ingredientList: [
        { key: 'burrata',   name: 'Pugliese burrata' },
        { key: 'chilli',    name: "Calabrian 'nduja chilli" },
        { key: 'pistachio', name: 'Crushed pistachios' },
        { key: 'basil',     name: 'Torn basil' }
      ],
      floats: [
        'burrata', 'chilli', 'tomatoHalf', 'pistachio', 'chilli', 'burrata', 'tomatoVine'
      ],
      panelFloats: ['burrata', 'pistachio']
    },

    {
      id: 'zafferano',
      num: '08',
      word: 'ZAFFERANO',
      name: 'Tagliolini allo Zafferano e Granchio',
      eyebrow: "SOWROV ORIGINAL · CHEF'S DROP",
      region: 'ZAFFERANO · SARDEGNA',
      verticalTag: 'zafferano · granchio',
      headline: 'Gold threads from\na coastal dawn.',
      description: 'Fine tagliolini swirled in Sardinian saffron butter with sweet picked crab meat, charred fennel fronds, toasted sourdough crumbs and bright lemon oil.',
      price: 27,
      isNew: true,
      vegetarian: false,
      tags: ['NEW CREATION', 'SAFFRON BUTTER', 'SWEET CRAB'],
      plate: 'assets/img/pasta-zafferano.png',
      theme: {
        bg: '#0D5B62',
        word: '#FFF4D6',
        ink: '#FFF4D6',
        muted: 'rgba(255, 244, 214, 0.78)',
        hair: 'rgba(255, 244, 214, 0.30)',
        btnBg: '#FFF4D6',
        btnInk: '#063337',
        accent: '#F7C957',
        light: false,
        medallion: 'terracotta',
        oilHighlight: '#248D96',
        shadow: '#053136'
      },
      ingredientList: [
        { key: 'saffron',    name: 'Sardinian saffron' },
        { key: 'crab',       name: 'Picked crab meat' },
        { key: 'lemonSlice', name: 'Amalfi lemon oil' },
        { key: 'garlic',     name: 'Confit garlic' }
      ],
      floats: [
        'crab', 'saffron', 'lemonSlice', 'saffron', 'lemonHalf', 'crab', 'lemonSlice'
      ],
      panelFloats: ['crab', 'saffron']
    },

    {
      id: 'norma',
      num: '09',
      word: 'NORMA',
      name: 'Casarecce alla Norma',
      eyebrow: "SOWROV ORIGINAL · CHEF'S DROP",
      region: 'MELANZANA · CATANIA',
      verticalTag: 'alla norma · catania',
      headline: 'Sicily at dusk,\nstill humming.',
      description: 'Twisted casarecce wrapped in roasted plum tomato sauce, golden fried eggplant, a snowfall of aged ricotta salata and fragrant torn mint leaves.',
      price: 19,
      isNew: true,
      vegetarian: true,
      tags: ['NEW CREATION', 'RICOTTA SALATA', 'VEGETARIAN'],
      plate: 'assets/img/pasta-norma.png',
      theme: {
        bg: '#3C1B4E',
        word: '#F9F3E7',
        ink: '#F9F3E7',
        muted: 'rgba(249, 243, 231, 0.78)',
        hair: 'rgba(249, 243, 231, 0.30)',
        btnBg: '#F9F3E7',
        btnInk: '#210B2C',
        accent: '#F5C97B',
        light: false,
        medallion: 'terracotta',
        oilHighlight: '#6B348A',
        shadow: '#1F0B2B'
      },
      ingredientList: [
        { key: 'eggplant',   name: 'Sicilian eggplant' },
        { key: 'ricotta',    name: 'Ricotta salata' },
        { key: 'tomatoHalf', name: 'Roasted plum tomato' },
        { key: 'basil',      name: 'Mint & basil' }
      ],
      floats: [
        'eggplant', 'ricotta', 'tomatoHalf', 'tomatoVine', 'basil', 'eggplant', 'ricotta'
      ],
      panelFloats: ['eggplant', 'ricotta']
    },

    {
      id: 'pistacchio',
      num: '10',
      word: 'PISTACCHIO',
      name: 'Pappardelle al Pistacchio e Mortadella',
      eyebrow: "SOWROV ORIGINAL · CHEF'S DROP",
      region: 'PISTACCHIO · BRONTE',
      verticalTag: 'pistacchio · bronte',
      headline: 'Velvet pistachio,\nsilky mortadella.',
      description: 'Wide artisan pappardelle folded into bright Bronte pistachio cream, topped with snowy Parmigiano, ruffled mortadella ribbons, and crushed green pistachios.',
      price: 24,
      isNew: true,
      vegetarian: false,
      tags: ['NEW CREATION', 'BRONTE PISTACHIO', 'MORTADELLA'],
      plate: 'assets/img/pasta-pistacchio.png',
      theme: {
        bg: '#DDE7BA',
        word: '#163B27',
        ink: '#182414',
        muted: 'rgba(24, 36, 20, 0.76)',
        hair: 'rgba(24, 36, 20, 0.28)',
        btnBg: '#163B27',
        btnInk: '#FCFBE9',
        accent: '#0C3CB8',
        light: true,
        medallion: 'cobalt',
        oilHighlight: '#F1F7DA',
        shadow: '#0D2618'
      },
      ingredientList: [
        { key: 'pistachio',  name: 'Bronte pistachios' },
        { key: 'mortadella', name: 'Bologna mortadella' },
        { key: 'parm',       name: 'Aged Parmigiano' },
        { key: 'lemonSlice', name: 'Micro lemon zest' }
      ],
      floats: [
        'pistachio', 'mortadella', 'lemonSlice', 'mortadella', 'pistachio', 'parm', 'pistachio'
      ],
      panelFloats: ['pistachio', 'mortadella']
    }
  ]
};
