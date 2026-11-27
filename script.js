// Data games


const GAMES = [
  {
    id: "eldens-ring",
    title: "Elden Ring",
    genre: "RPG",
    platform: "PC",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch 2"],
    releaseYear: 2022,
    rating: 9.4,
    developer: "FromSoftware",
    coverImage: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/ss_3c41384a24d86dddd58a8f61db77f9dc0bfda8b5.1920x1080.jpg?t=1790290043",
    detailUrl: "https://store.steampowered.com/app/1245620/ELDEN_RING/",
    description:
      "An epic fantasy action RPG set in the sprawling Lands Between. Explore a vast, interconnected world, build your own character, and face formidable foes at your own pace.",
    systemReq:
      "OS: Windows 10 64-bit · CPU: Core i5-8400 · RAM: 12 GB · GPU: GTX 1060 · Storage: 60 GB SSD",
  },
  {
    id: "the-legend-of-zelda-breath-of-the-wild",
    title: "The Legend of Zelda: Breath of the Wild",
    genre: "RPG",
    platform: "Switch",
    platforms: ["Switch", "Wii U"],
    releaseYear: 2017,
    rating: 9.3,
    developer: "Nintendo EPD",
    coverImage: "https://img-eshop.cdn.nintendo.net/i/7c8f2e897c9e025649f97d4c9d5e1f92497bd6217bd442d6de8de17c46142e78.jpg",
    detailUrl: "https://www.nintendo.com/us/store/products/the-legend-of-zelda-breath-of-the-wild-switch/",
    description:
      "A wild open-world adventure across the ruined kingdom of Hyrule. Climb, glide, cook, and experiment your way through a world that rewards curiosity.",
    systemReq:
      "Platform: Nintendo Switch / Wii U · Storage: 13.4 GB · Input: Joy-Con or Pro Controller",
  },
  {
    id: "baldurs-gate-3",
    title: "Baldur's Gate 3",
    genre: "RPG",
    platform: "PC",
    platforms: ["PC", "PS5", "Xbox Series X"],
    releaseYear: 2023,
    rating: 9.5,
    developer: "Larian Studios",
    coverImage: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1086940/ss_c73bc54415178c07fef85f54ee26621728c77504.1920x1080.jpg?t=1777363040",
    detailUrl: "https://store.steampowered.com/app/1086940/Baldurs_Gate_3/",
    description:
      "A deep party-based role-playing adventure built on Dungeons & Dragons. Your choices ripple through a richly reactive story full of companions, consequences, and memorable moments.",
    systemReq:
      "OS: Windows 10 64-bit · CPU: Core i7-8700 · RAM: 16 GB · GPU: GTX 1060 · Storage: 150 GB SSD",
  },
  {
    id: "hollow-knight",
    title: "Hollow Knight",
    genre: "Indie",
    platform: "PC",
    platforms: ["PC", "Switch", "PS5", "Xbox Series X"],
    releaseYear: 2017,
    rating: 9.1,
    developer: "Team Cherry",
    coverImage: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/367520/ss_a81e4231cc8d55f58b51a4a938898af46503cae5.1920x1080.jpg?t=1776125684",
    detailUrl: "https://store.steampowered.com/app/367520/Hollow_Knight/",
    description:
      "A hand-drawn metroidvania set in the haunting underground kingdom of Hallownest. Discover hidden paths, challenge fierce insects, and piece together a forgotten world.",
    systemReq:
      "OS: Windows 7 64-bit · CPU: Core 2 Duo E6600 · RAM: 4 GB · GPU: GTX 560 · Storage: 9 GB",
  },
  {
    id: "celeste",
    title: "Celeste",
    genre: "Indie",
    platform: "PC",
    platforms: ["PC", "Switch", "PS4", "Xbox One"],
    releaseYear: 2018,
    rating: 9.0,
    developer: "Maddy Makes Games",
    coverImage: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/504230/ss_4b0f0222341b64a37114033aca9994551f27c161.1920x1080.jpg?t=1714089525",
    detailUrl: "https://store.steampowered.com/app/504230/Celeste/",
    description:
      "A precision platformer about climbing a mountain and facing your own doubts. Tight, responsive controls meet a heartfelt story about perseverance and self-acceptance.",
    systemReq:
      "OS: Windows 10 · CPU: Intel Core i3 · RAM: 4 GB · GPU: Intel HD 520 · Storage: 1.2 GB",
  },
  {
    id: "hades",
    title: "Hades",
    genre: "Action",
    platform: "PC",
    platforms: ["PC", "Switch", "PS5", "Xbox Series X"],
    releaseYear: 2020,
    rating: 9.2,
    developer: "Supergiant Games",
    coverImage: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1145360/ss_bcb499a0dd001f4101823f99ec5094d2872ba6ee.1920x1080.jpg?t=1758127023",
    detailUrl: "https://store.steampowered.com/app/1145360/Hades/",
    description:
      "A fast, stylish roguelike dungeon crawler in the underworld. Every escape attempt reshapes your build and deepens your relationships with a memorable cast of gods and shades.",
    systemReq:
      "OS: Windows 7 64-bit · CPU: Core i5-2500K · RAM: 8 GB · GPU: GTX 950 · Storage: 15 GB",
  },
  {
    id: "doom-eternal",
    title: "Doom Eternal",
    genre: "Action",
    platform: "PC",
    platforms: ["PC", "PS5", "Xbox Series X", "Switch"],
    releaseYear: 2020,
    rating: 8.9,
    developer: "id Software",
    coverImage: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/782330/ss_c836f889d696fa2b81d5fe9f20f75dd925c1b499.1920x1080.jpg?t=1783432602",
    detailUrl: "https://store.steampowered.com/app/782330/DOOM_Eternal/",
    description:
      "A relentless first-person shooter built around speed, mobility, and resource management. Chain together brutal combos as you push back the demonic invasion across Earth and beyond.",
    systemReq:
      "OS: Windows 10 64-bit · CPU: Core i7-6700K · RAM: 16 GB · GPU: GTX 1060 · Storage: 70 GB SSD",
  },
  {
    id: "civilization-vi",
    title: "Sid Meier's Civilization VI",
    genre: "Strategy",
    platform: "PC",
    platforms: ["PC", "Switch", "PS4", "Xbox One"],
    releaseYear: 2016,
    rating: 8.8,
    developer: "Firaxis Games",
    coverImage: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/289070/ss_7f598198526afc260d939a98af4d76d95f5349e4.1920x1080.jpg?t=1792718069",
    detailUrl: "https://store.steampowered.com/app/289070/Sid_Meiers_Civilization_VI/",
    description:
      "A grand strategy game about building an empire from the dawn of civilization to the stars. Expand your cities, advance technology, and win through war, culture, or diplomacy.",
    systemReq:
      "OS: Windows 7 64-bit · CPU: Core i3-530 · RAM: 4 GB · GPU: GTX 300 · Storage: 12 GB",
  },
  {
    id: "into-the-breach",
    title: "Into the Breach",
    genre: "Strategy",
    platform: "PC",
    platforms: ["PC", "Switch"],
    releaseYear: 2018,
    rating: 8.7,
    developer: "Subset Games",
    coverImage: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/590380/ss_567488bb66f15710b4fd40eb57446e5d652717f5.1920x1080.jpg?t=1755610784",
    detailUrl: "https://store.steampowered.com/app/590380/Into_the_Breach/",
    description:
      "A compact tactical strategy game about defending islands from giant insects. Every move is deliberate, every unit matters, and victory comes from smart positioning rather than luck.",
    systemReq:
      "OS: Windows 7 · CPU: Core 2 Duo · RAM: 2 GB · GPU: Intel HD 3000 · Storage: 500 MB",
  },
  {
    id: "mass-effect-2",
    title: "Mass Effect 2",
    genre: "Sci-Fi",
    platform: "PC",
    platforms: ["PC", "PS3", "Xbox 360"],
    releaseYear: 2010,
    rating: 9.0,
    developer: "BioWare",
    coverImage: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/24980/ss_ea98e876311678b5452bf017e41af704dc791448.1920x1080.jpg?t=1684169109",
    detailUrl: "https://store.steampowered.com/app/24980/Mass_Effect_2/",
    description:
      "A character-driven sci-fi RPG about assembling a crew for a dangerous mission across the galaxy. Recruit specialists, build loyalty, and face choices that carry real weight.",
    systemReq:
      "OS: Windows 7 · CPU: Core 2 Duo 2.4 GHz · RAM: 2 GB · GPU: GTX 260 · Storage: 25 GB",
  },
  {
    id: "outer-wilds",
    title: "Outer Wilds",
    genre: "Sci-Fi",
    platform: "PC",
    platforms: ["PC", "Switch", "PS5", "Xbox Series X"],
    releaseYear: 2019,
    rating: 9.2,
    developer: "Mobius Digital",
    coverImage: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/753640/ss_ec95a283483f0438be40d033f08b9d956e748d54.1920x1080.jpg?t=1785424341",
    detailUrl: "https://store.steampowered.com/app/753640/Outer_Wilds/",
    description:
      "An exploratory space mystery set in a tiny solar system trapped in a 22-minute time loop. Read ancient notes, follow clues, and learn the truth one loop at a time.",
    systemReq:
      "OS: Windows 10 64-bit · CPU: Core i5-8400 · RAM: 8 GB · GPU: GTX 1050 Ti · Storage: 11 GB",
  },
  {
    id: "subnautica",
    title: "Subnautica",
    genre: "Sci-Fi",
    platform: "PC",
    platforms: ["PC", "Switch", "PS5", "Xbox Series X"],
    releaseYear: 2018,
    rating: 8.9,
    developer: "Unknown Worlds Entertainment",
    coverImage: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/264710/ss_970a13f246e33e0df26d93baf9f8e975732adb4b.1920x1080.jpg?t=1777456112",
    detailUrl: "https://store.steampowered.com/app/264710/Subnautica/",
    description:
      "An underwater survival adventure on an alien ocean planet. Build a base, scan strange creatures, and explore the depths while managing oxygen, hunger, and wonder.",
    systemReq:
      "OS: Windows 10 64-bit · CPU: Core i5-8600 · RAM: 16 GB · GPU: GTX 1050 Ti · Storage: 30 GB",
  },
];

// masukan card ke card container explore.html
const card_container = document.getElementById("card-container");

const cardsHTML = GAMES.map(
  (item) => `
      <div class="h-full flex flex-col bg-surface hover:-translate-y-2 hover:shadow-xl/30 transition-all duration-350 rounded-xl overflow-hidden border-1 border-ink/20">
        <article
          class=" flex flex-col bg-surface"
        >
          <div class="relative aspect-[7/8] w-full overflow-hidden bg-ink/5">
            <img
              src="${item.coverImage}"
              alt="${item.id}"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-300"
            />

            <div
              class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/20"
            ></div>
            <div
              class="absolute top-3 inset-x-3 flex items-center justify-between"
            >
              <span
                class="px-2 py-0.5 text-[10px] font-mono font-medium uppercase tracking-wider bg-black/60 text-white backdrop-blur-xs rounded"
              >
                ${item.genre}
              </span>
              <span
                class="px-2 py-0.5 text-[10px] font-mono font-medium bg-black/60 text-white/90 backdrop-blur-xs rounded"
              >
                ${item.releaseYear}
              </span>
            </div>

            <div class="absolute bottom-3 left-3.5 right-3.5 flex flex-col">
              <span
                class="font-mono text-[10px] uppercase tracking-widest text-white/70"
              >
                Developer · ${item.developer}
              </span>
              <span
                class="font-display text-3xl font-bold text-white/40 mt-0.5 select-none"
              >
                ${item.title.split(" ").slice(0, 2).map((word) => word[0]).join("")}
              </span>
            </div>
          </div>

          <div class="flex flex-1 flex-col p-4">
            <div class="flex items-start justify-between gap-2">
              <h3
                class="font-display text-base font-bold text-ink leading-snug"
              >
                ${item.title}
              </h3>
              <span class="font-mono text-xs font-medium text-ink/70 shrink-0">
                ★ ${item.rating}
              </span>
            </div>

            <div class="flex flex-wrap gap-1 my-1">
              ${item.platforms
                .map(
                  (platform) =>
                    `<span class="text-xs font-mono px-1 border-1 border-ink/40 rounded-sm self-start text-ink/80 select-none">${platform}</span>`,
                )
                .join("")}
            </div>
            <p
              class="font-sans text-xs text-ink/65 line-clamp-2  leading-relaxed"
            >
              ${item.description}
            </p>

            <div
              class="mt-auto pt-4 flex items-center justify-between border-t border-ink/10"
            >
              <a
                href="${item.detailUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="font-mono text-[11px] font-medium uppercase tracking-wider text-ink hover:text-accent transition-colors"
              >
                VIEW DETAILS →
              </a>
            </div>
          </div>
        </article>

      </div>`,
).join("");

if (card_container) card_container.innerHTML = cardsHTML;

// editor picks index.html
const editor_picks = [GAMES[0],GAMES[1],GAMES[2],GAMES[3]]

const editor_picks_container = document.getElementById("editor-picks");
const editor_picks_html = editor_picks.map(
  (item) => `
      <div class="h-full flex flex-col bg-surface hover:-translate-y-2 border-2 border-transparent hover:border-accent transition-all duration-350 rounded-xl overflow-hidden border-1 border-ink/20">
        <article
          class=" flex flex-col bg-surface"
        >
          <div class="relative aspect-[7/8] w-full overflow-hidden bg-ink/5">
            <img
              src="${item.coverImage}"
              alt="${item.id}"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-300"
            />

            <div
              class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/20"
            ></div>
            <div
              class="absolute top-3 inset-x-3 flex items-center justify-between"
            >
              <span
                class="px-2 py-0.5 text-[10px] font-mono font-medium uppercase tracking-wider bg-black/60 text-white backdrop-blur-xs rounded"
              >
                ${item.genre}
              </span>
              <span
                class="px-2 py-0.5 text-[10px] font-mono font-medium bg-black/60 text-white/90 backdrop-blur-xs rounded"
              >
                ${item.releaseYear}
              </span>
            </div>

            <div class="absolute bottom-3 left-3.5 right-3.5 flex flex-col">
              <span
                class="font-mono text-[10px] uppercase tracking-widest text-white/70"
              >
                Developer · ${item.developer}
              </span>
              <span
                class="font-display text-3xl font-bold text-white/40 mt-0.5 select-none"
              >
                ${item.title.split(" ").slice(0, 2).map((word) => word[0]).join("")}
              </span>
            </div>
          </div>

          <div class="flex flex-1 flex-col p-4">
            <div class="flex items-start justify-between gap-2">
              <h3
                class="font-display text-base font-bold text-ink leading-snug"
              >
                ${item.title}
              </h3>
              <span class="font-mono text-xs font-medium text-ink/70 shrink-0">
                ★ ${item.rating}
              </span>
            </div>

            <div class="flex flex-wrap gap-1 my-1">
              ${item.platforms
                .map(
                  (platform) =>
                    `<span class="text-xs font-mono px-1 border-1 border-ink/40 rounded-sm self-start text-ink/80 select-none">${platform}</span>`,
                )
                .join("")}
            </div>
            <p
              class="font-sans text-xs text-ink/65 line-clamp-2  leading-relaxed"
            >
              ${item.description}
            </p>

            <div
              class="mt-auto pt-4 flex items-center justify-between border-t border-ink/10"
            >
              <a
                href="${item.detailUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="font-mono text-[11px] font-medium uppercase tracking-wider text-ink hover:text-accent transition-colors"
              >
                VIEW DETAILS →
              </a>
            </div>
          </div>
        </article>

      </div>`,
).join("");

if (editor_picks_container) editor_picks_container.innerHTML = editor_picks_html;



// nav bar
const mobileNav = document.getElementById('mobile-nav');
const navToggle = document.getElementById('nav-toggle');
const mobileMenu = document.getElementById('mobile-menu');

function setMenuState(isOpen) {
  mobileNav.dataset.open = isOpen;
  navToggle.setAttribute('aria-expanded', isOpen);
}

if (mobileNav && navToggle && mobileMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = mobileNav.dataset.open === 'true';
    setMenuState(!isOpen);
  });

  // Tutup menu otomatis kalau klik link atau klik di luar nav
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('click', (e) => {
    if (!mobileNav.contains(e.target) && mobileNav.dataset.open === 'true') {
      setMenuState(false);
    }
  });
}
