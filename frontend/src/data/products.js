// Product data with 10-12 images each (SVG placeholders + real image)

const generateProductImages = (baseColor, accentColor, count = 12) => {
  const images = [];
  
  // First image - real placeholder photo
  images.push(`<img src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&h=800&fit=crop" alt="Product" style="width: 100%; height: 100%; object-fit: contain;" />`);
  
  // Different SVG variations for remaining images
  const svgTemplates = [
    // Tote bag
    `<svg viewBox="0 0 120 120" fill="none"><rect x="20" y="50" width="80" height="60" rx="6" fill="${baseColor}"/><path d="M35 50 Q30 30 40 22" stroke="${accentColor}" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M85 50 Q90 30 80 22" stroke="${accentColor}" stroke-width="6" stroke-linecap="round" fill="none"/><rect x="38" y="20" width="44" height="6" rx="3" fill="${accentColor}"/><line x1="20" y1="75" x2="100" y2="75" stroke="${accentColor}" stroke-width="1" opacity="0.5"/></svg>`,
    
    // Pouch with zipper
    `<svg viewBox="0 0 120 120" fill="none"><rect x="25" y="40" width="70" height="65" rx="8" fill="${baseColor}"/><path d="M40 40 Q60 20 80 40" stroke="${accentColor}" stroke-width="5" stroke-linecap="round" fill="none"/><rect x="50" y="60" width="20" height="14" rx="3" fill="none" stroke="${accentColor}" stroke-width="1.5"/><circle cx="60" cy="59" r="3" fill="${accentColor}"/></svg>`,
    
    // Bucket bag
    `<svg viewBox="0 0 120 120" fill="none"><path d="M30 55 Q25 90 25 105 L95 105 Q95 90 90 55 Z" fill="${baseColor}"/><path d="M30 55 Q60 40 90 55" stroke="${accentColor}" stroke-width="2" fill="none"/><path d="M50 55 Q45 35 50 25 Q60 18 70 25 Q75 35 70 55" stroke="${accentColor}" stroke-width="5" stroke-linecap="round" fill="none"/></svg>`,
    
    // Coin purse
    `<svg viewBox="0 0 120 120" fill="none"><ellipse cx="60" cy="72" rx="38" ry="32" fill="${baseColor}"/><path d="M22 72 Q60 35 98 72" stroke="${accentColor}" stroke-width="2" stroke-dasharray="4 3" fill="none"/><circle cx="60" cy="44" r="6" fill="${accentColor}" opacity="0.7"/></svg>`,
    
    // Shoulder bag detail
    `<svg viewBox="0 0 120 120" fill="none"><rect x="15" y="48" width="90" height="62" rx="4" fill="${baseColor}"/><path d="M28 48 L28 28" stroke="${accentColor}" stroke-width="5" stroke-linecap="round"/><path d="M92 48 L92 28" stroke="${accentColor}" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="70" r="12" fill="${accentColor}" opacity="0.4"/></svg>`,
    
    // Toiletry pouch
    `<svg viewBox="0 0 120 120" fill="none"><rect x="20" y="35" width="80" height="70" rx="10" fill="${baseColor}"/><rect x="40" y="32" width="40" height="10" rx="5" fill="${accentColor}"/><rect x="35" y="58" width="50" height="30" rx="5" fill="none" stroke="${accentColor}" stroke-width="1.5"/></svg>`,
    
    // Market basket
    `<svg viewBox="0 0 120 120" fill="none"><rect x="18" y="50" width="84" height="58" rx="5" fill="${baseColor}"/><path d="M32 50 Q25 30 38 20 Q60 14 82 20 Q95 30 88 50" stroke="${accentColor}" stroke-width="5" stroke-linecap="round" fill="none"/><line x1="18" y1="70" x2="102" y2="70" stroke="${accentColor}" stroke-width="1.5" opacity="0.6"/></svg>`,
    
    // Jewelry pouch
    `<svg viewBox="0 0 120 120" fill="none"><rect x="28" y="38" width="64" height="68" rx="6" fill="${baseColor}"/><path d="M44 38 Q44 24 60 22 Q76 24 76 38" stroke="${accentColor}" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="60" cy="38" r="5" fill="${accentColor}" opacity="0.7"/></svg>`,
    
    // Tote with pattern
    `<svg viewBox="0 0 120 120" fill="none"><rect x="25" y="45" width="70" height="65" rx="5" fill="${baseColor}"/><path d="M40 45 Q35 25 45 15 Q60 10 75 15 Q85 25 80 45" stroke="${accentColor}" stroke-width="5" fill="none"/><circle cx="45" cy="65" r="4" fill="${accentColor}" opacity="0.5"/><circle cx="60" cy="65" r="4" fill="${accentColor}" opacity="0.5"/><circle cx="75" cy="65" r="4" fill="${accentColor}" opacity="0.5"/></svg>`,
    
    // Clutch
    `<svg viewBox="0 0 120 120" fill="none"><rect x="15" y="50" width="90" height="45" rx="4" fill="${baseColor}"/><rect x="50" y="45" width="20" height="8" rx="4" fill="${accentColor}"/><line x1="15" y1="72" x2="105" y2="72" stroke="${accentColor}" stroke-width="1" opacity="0.4"/></svg>`,
    
    // Drawstring bag
    `<svg viewBox="0 0 120 120" fill="none"><path d="M30 40 L30 90 Q30 100 40 100 L80 100 Q90 100 90 90 L90 40" fill="${baseColor}"/><path d="M30 40 Q30 30 40 30 L80 30 Q90 30 90 40" stroke="${accentColor}" stroke-width="3" fill="none"/><circle cx="45" cy="35" r="3" fill="${accentColor}"/><circle cx="75" cy="35" r="3" fill="${accentColor}"/></svg>`,
    
    // Crossbody
    `<svg viewBox="0 0 120 120" fill="none"><rect x="25" y="55" width="70" height="50" rx="6" fill="${baseColor}"/><path d="M40 55 Q20 30 40 20" stroke="${accentColor}" stroke-width="6" stroke-linecap="round" fill="none"/><rect x="45" y="70" width="30" height="20" rx="3" fill="none" stroke="${accentColor}" stroke-width="1.5"/></svg>`
  ];
  
  // Generate remaining images by cycling through templates (count - 1 because we have one real image)
  for (let i = 1; i < count; i++) {
    images.push(svgTemplates[(i - 1) % svgTemplates.length]);
  }
  
  return images;
};

export const productsData = [
  {
    id: 1,
    name: 'Łąkowa kosmetyczka',
    category: 'pouch',
    price: 72,
    description: 'Miękki lniany zewnętrzny materiał z bawełnianą podszewką. Idealna na codzienne drobiazgi.',
    badge: 'Nowość',
    thumbnail: `<svg viewBox="0 0 120 120" fill="none"><rect x="25" y="40" width="70" height="65" rx="8" fill="#E8D5B5"/><rect x="30" y="45" width="60" height="55" rx="6" fill="#C8A97A" opacity="0.4"/><path d="M40 40 Q60 20 80 40" stroke="#8B6A3A" stroke-width="5" stroke-linecap="round" fill="none"/><rect x="50" y="60" width="20" height="14" rx="3" fill="none" stroke="#8B6A3A" stroke-width="1.5"/><circle cx="60" cy="59" r="3" fill="#8B6A3A"/></svg>`,
    images: generateProductImages('#E8D5B5', '#8B6A3A', 12)
  },
  {
    id: 2,
    name: 'Torba na ramię Harvest',
    category: 'bag',
    price: 192,
    description: 'Wytrzymałe płótno z paskiem przypominającym skórę. Wystarczająco przestronna na cały dzień.',
    badge: null,
    thumbnail: `<svg viewBox="0 0 120 120" fill="none"><rect x="20" y="50" width="80" height="60" rx="6" fill="#E8D5B5"/><path d="M35 50 Q30 30 40 22" stroke="#8B6A3A" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M85 50 Q90 30 80 22" stroke="#8B6A3A" stroke-width="6" stroke-linecap="round" fill="none"/><rect x="38" y="20" width="44" height="6" rx="3" fill="#8B6A3A"/><line x1="20" y1="75" x2="100" y2="75" stroke="#C8A97A" stroke-width="1"/><rect x="42" y="80" width="36" height="22" rx="3" fill="none" stroke="#8B6A3A" stroke-width="1.5"/></svg>`,
    images: generateProductImages('#E8D5B5', '#8B6A3A', 12)
  },
  {
    id: 3,
    name: 'Portmonetka Zachód Słońca',
    category: 'pouch',
    price: 48,
    description: 'Mała, okrągła, nieodparta. Ręcznie szyte zamknięcie z mosiężną zawieszką.',
    badge: null,
    thumbnail: `<svg viewBox="0 0 120 120" fill="none"><ellipse cx="60" cy="72" rx="38" ry="32" fill="#E8D5B5"/><ellipse cx="60" cy="72" rx="34" ry="28" fill="#C8A97A" opacity="0.3"/><path d="M22 72 Q60 35 98 72" stroke="#8B6A3A" stroke-width="2" stroke-dasharray="4 3" fill="none"/><circle cx="60" cy="44" r="6" fill="#8B6A3A" opacity="0.7"/><line x1="60" y1="38" x2="60" y2="28" stroke="#8B6A3A" stroke-width="2"/></svg>`,
    images: generateProductImages('#E8D5B5', '#8B6A3A', 10)
  },
  {
    id: 4,
    name: 'Lniana torba Owsiana',
    category: 'tote',
    price: 136,
    description: 'Codzienna torba. Len nadający się do prania, mocne szwy, z czasem staje się jeszcze piękniejsza.',
    badge: 'Popularny',
    thumbnail: `<svg viewBox="0 0 120 120" fill="none"><rect x="15" y="48" width="90" height="62" rx="4" fill="#E8D5B5"/><path d="M28 48 L28 28" stroke="#8B6A3A" stroke-width="5" stroke-linecap="round"/><path d="M92 48 L92 28" stroke="#8B6A3A" stroke-width="5" stroke-linecap="round"/><rect x="25" y="24" width="70" height="8" rx="4" fill="#8B6A3A" opacity="0.7"/><line x1="15" y1="72" x2="105" y2="72" stroke="#C8A97A" stroke-width="1.5"/><circle cx="60" cy="60" r="10" fill="#C8A97A" opacity="0.5"/><circle cx="60" cy="60" r="5" fill="#8B6A3A" opacity="0.5"/></svg>`,
    images: generateProductImages('#E8D5B5', '#8B6A3A', 12)
  },
  {
    id: 5,
    name: 'Kosmetyczka podróżna Las',
    category: 'pouch',
    price: 96,
    description: 'Wodoodporne wnętrze, szerokie otwarcie. Podróżuj lekko, podróżuj dobrze.',
    badge: null,
    thumbnail: `<svg viewBox="0 0 120 120" fill="none"><rect x="20" y="35" width="80" height="70" rx="10" fill="#E8D5B5"/><rect x="25" y="40" width="70" height="60" rx="8" fill="#C8A97A" opacity="0.25"/><rect x="40" y="32" width="40" height="10" rx="5" fill="#8B6A3A"/><rect x="35" y="58" width="50" height="30" rx="5" fill="none" stroke="#8B6A3A" stroke-width="1.5"/><path d="M45 73 L55 80 L75 65" stroke="#8B6A3A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    images: generateProductImages('#E8D5B5', '#8B6A3A', 11)
  },
  {
    id: 6,
    name: 'Torebka worek Bursztyn',
    category: 'bag',
    price: 224,
    description: 'Ustrukturyzowane dno, luźna górna część. Kształt, który sprawia, że wszystko wygląda zamierzenie.',
    badge: null,
    thumbnail: `<svg viewBox="0 0 120 120" fill="none"><path d="M30 55 Q25 90 25 105 L95 105 Q95 90 90 55 Z" fill="#E8D5B5"/><path d="M30 55 Q60 40 90 55" stroke="#8B6A3A" stroke-width="2" fill="none"/><path d="M50 55 Q45 35 50 25 Q60 18 70 25 Q75 35 70 55" stroke="#8B6A3A" stroke-width="5" stroke-linecap="round" fill="none"/><rect x="45" y="72" width="30" height="20" rx="3" fill="none" stroke="#C8A97A" stroke-width="2"/><circle cx="60" cy="71" r="3.5" fill="#8B6A3A"/></svg>`,
    images: generateProductImages('#E8D5B5', '#8B6A3A', 12)
  },
  {
    id: 7,
    name: 'Duża torba targowa',
    category: 'tote',
    price: 152,
    description: 'Przewymiarowana i dumna z tego. Na targ, na plażę lub po prostu do życia na wielką skalę.',
    badge: null,
    thumbnail: `<svg viewBox="0 0 120 120" fill="none"><rect x="18" y="50" width="84" height="58" rx="5" fill="#E8D5B5"/><path d="M32 50 Q25 30 38 20 Q60 14 82 20 Q95 30 88 50" stroke="#8B6A3A" stroke-width="5" stroke-linecap="round" fill="none"/><line x1="18" y1="70" x2="102" y2="70" stroke="#C8A97A" stroke-width="1.5"/><text x="60" y="92" font-size="11" fill="#8B6A3A" opacity="0.6" text-anchor="middle" font-family="serif" font-style="italic">ręcznie</text></svg>`,
    images: generateProductImages('#E8D5B5', '#8B6A3A', 12)
  },
  {
    id: 8,
    name: 'Saszetka na biżuterię Warkocz',
    category: 'pouch',
    price: 64,
    description: 'Chroni pierścionki i kolczyki przed plątaniem. Miękko wyściełana, ze sznurkiem.',
    badge: 'Na zamówienie',
    thumbnail: `<svg viewBox="0 0 120 120" fill="none"><rect x="28" y="38" width="64" height="68" rx="6" fill="#E8D5B5"/><path d="M44 38 Q44 24 60 22 Q76 24 76 38" stroke="#8B6A3A" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="60" cy="38" r="5" fill="#C8A97A"/><path d="M38 62 Q60 55 82 62" stroke="#C8A97A" stroke-width="1.5" fill="none"/><path d="M38 70 Q60 63 82 70" stroke="#C8A97A" stroke-width="1.5" fill="none"/><path d="M38 78 Q60 71 82 78" stroke="#C8A97A" stroke-width="1.5" fill="none"/></svg>`,
    images: generateProductImages('#E8D5B5', '#8B6A3A', 10)
  }
];