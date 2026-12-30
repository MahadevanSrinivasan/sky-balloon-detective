(() => {
  "use strict";

  // =========================================================================
  // 1. DATA: 20 REAL COUNTRIES ACROSS ALL 6 INHABITED CONTINENTS
  // =========================================================================
  const CONTINENT_META = [
    { name: "North America", color: "#34d399" },
    { name: "South America", color: "#a3e635" },
    { name: "Europe", color: "#60a5fa" },
    { name: "Africa", color: "#fbbf24" },
    { name: "Asia", color: "#f472b6" },
    { name: "Oceania", color: "#fb923c" },
  ];

  const CONTINENT_COLORS = Object.fromEntries(CONTINENT_META.map((c) => [c.name, c.color]));

  const COUNTRIES = [
    {
      id: "usa",
      name: "United States",
      capital: "Washington, D.C.",
      continent: "North America",
      lat: 39.8,
      lon: -98.5,
      biome: "Prairies, Forests & Canyons",
      landmark: "Grand Canyon",
      dino: "Tyrannosaurus rex",
      fossilFact: "Many famous Tyrannosaurus rex skeletons—including 'Sue'—were unearthed in the badlands of Montana and South Dakota!",
      clues: [
        "Fly to a vast North American nation famous for the Grand Canyon, national parks, and Tyrannosaurus rex fossils!",
        "This country stretches from the Atlantic to the Pacific Ocean and is home to Montana's T-Rex bonebeds."
      ],
      flagSvg: `<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#b91c1c"/><g fill="#fff"><rect y="4" width="60" height="3.2"/><rect y="10.4" width="60" height="3.2"/><rect y="16.8" width="60" height="3.2"/><rect y="23.2" width="60" height="3.2"/><rect y="29.6" width="60" height="3.2"/><rect y="36" width="60" height="3.2"/></g><rect width="26" height="21" fill="#1e3a8a"/><g fill="#fff"><circle cx="5" cy="5" r="1.3"/><circle cx="13" cy="5" r="1.3"/><circle cx="21" cy="5" r="1.3"/><circle cx="9" cy="10.5" r="1.3"/><circle cx="17" cy="10.5" r="1.3"/><circle cx="5" cy="16" r="1.3"/><circle cx="13" cy="16" r="1.3"/><circle cx="21" cy="16" r="1.3"/></g></svg>`
    },
    {
      id: "canada",
      name: "Canada",
      capital: "Ottawa",
      continent: "North America",
      lat: 56.1,
      lon: -106.3,
      biome: "Boreal Forest & Tundra",
      landmark: "Niagara Falls",
      dino: "Albertosaurus",
      fossilFact: "Albertosaurus, a speedy cousin of T-Rex, was discovered in Alberta's Dinosaur Provincial Park where dozens of species are preserved!",
      clues: [
        "Fly north to the land of maple leaves, millions of lakes, Niagara Falls, and speedy Albertosaurus fossils!",
        "This huge northern country borders the Arctic Ocean and has a red maple leaf on its flag."
      ],
      flagSvg: `<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#fff"/><rect width="15" height="40" fill="#dc2626"/><rect x="45" width="15" height="40" fill="#dc2626"/><polygon points="30,8 33,17 39,15 35,22 39,25 32,26 31,33 29,33 28,26 21,25 25,22 21,15 27,17" fill="#dc2626"/></svg>`
    },
    {
      id: "mexico",
      name: "Mexico",
      capital: "Mexico City",
      continent: "North America",
      lat: 23.6,
      lon: -102.5,
      biome: "Desert & Tropical Jungle",
      landmark: "Chichen Itza Pyramid",
      dino: "Coahuilaceratops",
      fossilFact: "Coahuilaceratops, a horned dinosaur with huge brow horns, was discovered in northern Mexico—near where the Chicxulub asteroid also struck!",
      clues: [
        "Fly south of the United States to find ancient Mayan pyramids, monarch butterflies, and horned Coahuilaceratops fossils!",
        "This sunny country sits between the Pacific Ocean and the Gulf of Mexico, famous for Chichen Itza."
      ],
      flagSvg: `<svg viewBox="0 0 60 40"><rect width="20" height="40" fill="#15803d"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#dc2626"/><circle cx="30" cy="20" r="5" fill="#92400e"/><circle cx="30" cy="20" r="2.5" fill="#fbbf24"/></svg>`
    },
    {
      id: "brazil",
      name: "Brazil",
      capital: "Brasília",
      continent: "South America",
      lat: -14.2,
      lon: -51.9,
      biome: "Amazon Rainforest",
      landmark: "Amazon River & Rio",
      dino: "Irritator",
      fossilFact: "Irritator was a crocodile-snouted, fish-eating dinosaur discovered in northeastern Brazil's fossil-rich Araripe Basin!",
      clues: [
        "Fly to South America's biggest country, home to the mighty Amazon Rainforest, macaws, and fish-eating Irritator fossils!",
        "This vibrant Atlantic-coast nation speaks Portuguese and has a famous green, yellow, and blue flag."
      ],
      flagSvg: `<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#16a34a"/><polygon points="30,5 53,20 30,35 7,20" fill="#facc15"/><circle cx="30" cy="20" r="8" fill="#1d4ed8"/><path d="M22,19 Q30,16 38,21" stroke="#fff" stroke-width="1.6" fill="none"/></svg>`
    },
    {
      id: "argentina",
      name: "Argentina",
      capital: "Buenos Aires",
      continent: "South America",
      lat: -36.5,
      lon: -64.0,
      biome: "Patagonia Steppe & Andes",
      landmark: "Iguazu Falls & Patagonia",
      dino: "Argentinosaurus",
      fossilFact: "Argentinosaurus lived in Patagonia and may have weighed over 70 tons—as heavy as 10 African elephants put together!",
      clues: [
        "Fly to southern South America's Patagonia region, where the colossal long-necked Argentinosaurus once shook the ground!",
        "This country stretches down toward Antarctica along the Andes Mountains and has a sunny sky-blue flag."
      ],
      flagSvg: `<svg viewBox="0 0 60 40"><rect width="60" height="13.3" fill="#38bdf8"/><rect y="13.3" width="60" height="13.4" fill="#fff"/><rect y="26.7" width="60" height="13.3" fill="#38bdf8"/><circle cx="30" cy="20" r="4.5" fill="#f59e0b"/></svg>`
    },
    {
      id: "peru",
      name: "Peru",
      capital: "Lima",
      continent: "South America",
      lat: -9.2,
      lon: -75.0,
      biome: "Andes Peaks & Cloud Forest",
      landmark: "Machu Picchu",
      dino: "Perucetus",
      fossilFact: "Scientists in Peru's coastal desert discovered Perucetus, a colossal ancient whale with super-dense bones that swam 39 million years ago!",
      clues: [
        "Fly to the Pacific side of South America to visit the mountain city of Machu Picchu, fluffy llamas, and ancient Perucetus whale fossils!",
        "High in the Andes Mountains, this country was the heart of the Inca Empire."
      ],
      flagSvg: `<svg viewBox="0 0 60 40"><rect width="20" height="40" fill="#dc2626"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#dc2626"/></svg>`
    },
    {
      id: "uk",
      name: "United Kingdom",
      capital: "London",
      continent: "Europe",
      lat: 54.0,
      lon: -2.0,
      biome: "Green Hills & Sea Cliffs",
      landmark: "Big Ben & Stonehenge",
      dino: "Baryonyx",
      fossilFact: "Baryonyx—meaning 'heavy claw'—was discovered in a clay pit in England with a giant 12-inch thumb claw used for scooping fish!",
      clues: [
        "Fly to a European island nation famous for Big Ben, Stonehenge, red buses, and the fish-hunting dinosaur Baryonyx!",
        "This island kingdom sits just northwest of France across the English Channel."
      ],
      flagSvg: `<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#1e3a8a"/><path d="M0,0 L60,40 M60,0 L0,40" stroke="#fff" stroke-width="7"/><path d="M0,0 L60,40 M60,0 L0,40" stroke="#dc2626" stroke-width="3"/><path d="M30,0 V40 M0,20 H60" stroke="#fff" stroke-width="10"/><path d="M30,0 V40 M0,20 H60" stroke="#dc2626" stroke-width="6"/></svg>`
    },
    {
      id: "france",
      name: "France",
      capital: "Paris",
      continent: "Europe",
      lat: 46.2,
      lon: 2.2,
      biome: "Temperate Plains & Alps",
      landmark: "Eiffel Tower",
      dino: "Ampelosaurus",
      fossilFact: "Ampelosaurus was a long-necked dinosaur covered in bony armor plates, discovered near sunny vineyards in southern France!",
      clues: [
        "Fly to Western Europe to spot the sparkling Eiffel Tower, snowy Alps, and armored Ampelosaurus fossils!",
        "This country lies just south of the United Kingdom and is famous for croissants and cycling races."
      ],
      flagSvg: `<svg viewBox="0 0 60 40"><rect width="20" height="40" fill="#1d4ed8"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#dc2626"/></svg>`
    },
    {
      id: "italy",
      name: "Italy",
      capital: "Rome",
      continent: "Europe",
      lat: 42.5,
      lon: 12.5,
      biome: "Mediterranean Coast & Hills",
      landmark: "The Colosseum",
      dino: "Scipionyx",
      fossilFact: "Scipionyx was a tiny hatchling meat-eating dinosaur found in southern Italy with amazingly preserved fossil details!",
      clues: [
        "Fly to the boot-shaped country in the Mediterranean Sea famous for pizza, the Colosseum, and tiny Scipionyx fossils!",
        "This sunny European peninsula is home to Venice's canals and ancient Roman ruins."
      ],
      flagSvg: `<svg viewBox="0 0 60 40"><rect width="20" height="40" fill="#16a34a"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#dc2626"/></svg>`
    },
    {
      id: "norway",
      name: "Norway",
      capital: "Oslo",
      continent: "Europe",
      lat: 62.5,
      lon: 10.0,
      biome: "Glacial Fjords & Arctic",
      landmark: "Northern Lights & Fjords",
      dino: "Pliosaurus funkei",
      fossilFact: "In Norway's icy Svalbard islands, paleontologists unearthed Pliosaurus funkei—nicknamed 'Predator X', a giant prehistoric sea reptile!",
      clues: [
        "Fly to Northern Europe's land of deep blue fjords, glowing Northern Lights, and the giant sea reptile 'Predator X'!",
        "This long coastal Scandinavian country stretches way above the Arctic Circle."
      ],
      flagSvg: `<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#dc2626"/><path d="M20,0 V40 M0,20 H60" stroke="#fff" stroke-width="9"/><path d="M20,0 V40 M0,20 H60" stroke="#1e3a8a" stroke-width="5"/></svg>`
    },
    {
      id: "egypt",
      name: "Egypt",
      capital: "Cairo",
      continent: "Africa",
      lat: 26.8,
      lon: 30.8,
      biome: "Sahara Desert & Nile Valley",
      landmark: "Great Pyramids of Giza",
      dino: "Spinosaurus",
      fossilFact: "Spinosaurus—larger than T-Rex with a towering sail on its back and a paddle-like tail—was first discovered in Egypt's desert!",
      clues: [
        "Fly to northeastern Africa to see the Great Pyramids, the Nile River, and the giant sail-backed dinosaur Spinosaurus!",
        "Ancient pharaohs built stone monuments along the green river cutting through this golden desert nation."
      ],
      flagSvg: `<svg viewBox="0 0 60 40"><rect width="60" height="13.3" fill="#dc2626"/><rect y="13.3" width="60" height="13.4" fill="#fff"/><rect y="26.7" width="60" height="13.3" fill="#111827"/><polygon points="30,15 33,24 27,24" fill="#d97706"/></svg>`
    },
    {
      id: "kenya",
      name: "Kenya",
      capital: "Nairobi",
      continent: "Africa",
      lat: -0.5,
      lon: 37.9,
      biome: "Golden Savanna",
      landmark: "Maasai Mara & Mt. Kenya",
      dino: "Deinotherium",
      fossilFact: "Kenya's Great Rift Valley holds fossils of Deinotherium—a giant prehistoric elephant with downward-curving tusks—and today hosts giraffes and lions!",
      clues: [
        "Fly right to the Equator in East Africa to spot savanna giraffes, zebras, Mount Kenya, and prehistoric elephant fossils!",
        "This Indian Ocean country is famous for the Maasai Mara wildlife reserve."
      ],
      flagSvg: `<svg viewBox="0 0 60 40"><rect width="60" height="11" fill="#111827"/><rect y="11" width="60" height="2" fill="#fff"/><rect y="13" width="60" height="14" fill="#b91c1c"/><rect y="27" width="60" height="2" fill="#fff"/><rect y="29" width="60" height="11" fill="#15803d"/><ellipse cx="30" cy="20" rx="4.5" ry="9" fill="#991b1b" stroke="#fff" stroke-width="1.2"/></svg>`
    },
    {
      id: "south_africa",
      name: "South Africa",
      capital: "Pretoria",
      continent: "Africa",
      lat: -30.5,
      lon: 24.5,
      biome: "Karoo Scrubland & Coast",
      landmark: "Table Mountain",
      dino: "Heterodontosaurus",
      fossilFact: "Heterodontosaurus was a turkey-sized dinosaur from South Africa's Karoo region that had three different kinds of teeth—including tiny fangs!",
      clues: [
        "Fly to the very southern tip of Africa to see flat-topped Table Mountain, coastal penguins, and fanged Heterodontosaurus fossils!",
        "Here the Atlantic and Indian Oceans meet beneath dramatic southern cliffs."
      ],
      flagSvg: `<svg viewBox="0 0 60 40"><rect width="60" height="20" fill="#dc2626"/><rect y="20" width="60" height="20" fill="#1d4ed8"/><path d="M0,0 L26,20 L0,40" fill="#111827"/><path d="M0,4 L21,20 L0,36" fill="none" stroke="#facc15" stroke-width="3"/><path d="M0,0 L26,20 H60 M0,40 L26,20" fill="none" stroke="#fff" stroke-width="9"/><path d="M0,0 L26,20 H60 M0,40 L26,20" fill="none" stroke="#15803d" stroke-width="5.5"/></svg>`
    },
    {
      id: "morocco",
      name: "Morocco",
      capital: "Rabat",
      continent: "Africa",
      lat: 31.8,
      lon: -7.1,
      biome: "Atlas Mountains & Sahara",
      landmark: "Sahara Golden Dunes",
      dino: "Carcharodontosaurus",
      fossilFact: "Morocco's red sandstone Kem Kem beds revealed Carcharodontosaurus—the 'shark-toothed lizard' with serrated teeth as big as bananas!",
      clues: [
        "Fly to northwestern Africa where Atlas Mountains meet golden Sahara dunes and 'shark-toothed' Carcharodontosaurus fossils hide!",
        "This country sits right across the narrow strait from Spain in the northwest corner of Africa."
      ],
      flagSvg: `<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#b91c1c"/><polygon points="30,11 33,20 42,20 35,25 37,33 30,28 23,33 25,25 18,20 27,20" fill="none" stroke="#15803d" stroke-width="2.2"/></svg>`
    },
    {
      id: "japan",
      name: "Japan",
      capital: "Tokyo",
      continent: "Asia",
      lat: 36.2,
      lon: 138.2,
      biome: "Volcanic Islands & Bamboo",
      landmark: "Mount Fuji",
      dino: "Fukuisaurus",
      fossilFact: "Fukuisaurus was a sturdy plant-eating dinosaur discovered in Japan's Fukui Prefecture, now home to one of the world's greatest dinosaur museums!",
      clues: [
        "Fly to an island nation in East Asia famous for bullet trains, cherry blossoms, Mount Fuji, and Fukuisaurus fossils!",
        "Known as the 'Land of the Rising Sun', this Pacific archipelago has a bright red circle on its white flag."
      ],
      flagSvg: `<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#fff"/><circle cx="30" cy="20" r="10.5" fill="#dc2626"/></svg>`
    },
    {
      id: "china",
      name: "China",
      capital: "Beijing",
      continent: "Asia",
      lat: 35.8,
      lon: 104.2,
      biome: "Bamboo Mountains & Steppe",
      landmark: "Great Wall of China",
      dino: "Microraptor",
      fossilFact: "Microraptor was a crow-sized dinosaur with shiny black feathers on BOTH its arms and legs—making it a four-winged glider!",
      clues: [
        "Fly to East Asia to see the winding Great Wall, giant pandas, and four-winged feathered Microraptor fossils!",
        "This vast Asian country has a red flag with five golden stars in the top-left corner."
      ],
      flagSvg: `<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#dc2626"/><polygon points="12,7 14,13 20,13 15,16 17,22 12,18 7,22 9,16 4,13 10,13" fill="#facc15"/><circle cx="24" cy="8" r="1.5" fill="#facc15"/><circle cx="27" cy="12" r="1.5" fill="#facc15"/><circle cx="27" cy="17" r="1.5" fill="#facc15"/><circle cx="24" cy="21" r="1.5" fill="#facc15"/></svg>`
    },
    {
      id: "india",
      name: "India",
      capital: "New Delhi",
      continent: "Asia",
      lat: 21.5,
      lon: 78.9,
      biome: "Monsoon Jungle & Himalayas",
      landmark: "Taj Mahal",
      dino: "Rajasaurus",
      fossilFact: "Rajasaurus—meaning 'King Lizard'—was a fierce horned meat-eating dinosaur that roamed western India 67 million years ago!",
      clues: [
        "Fly to South Asia's triangular peninsula famous for the white marble Taj Mahal, Bengal tigers, and 'King Lizard' Rajasaurus fossils!",
        "The towering Himalayas rise along this country's northern border above the Indian Ocean."
      ],
      flagSvg: `<svg viewBox="0 0 60 40"><rect width="60" height="13.3" fill="#f97316"/><rect y="13.3" width="60" height="13.4" fill="#fff"/><rect y="26.7" width="60" height="13.3" fill="#15803d"/><circle cx="30" cy="20" r="4.5" fill="none" stroke="#1e3a8a" stroke-width="1.5"/><circle cx="30" cy="20" r="1.2" fill="#1e3a8a"/></svg>`
    },
    {
      id: "mongolia",
      name: "Mongolia",
      capital: "Ulaanbaatar",
      continent: "Asia",
      lat: 46.8,
      lon: 103.8,
      biome: "Gobi Desert & Grasslands",
      landmark: "Flaming Cliffs of the Gobi",
      dino: "Velociraptor",
      fossilFact: "Real Velociraptor fossils—about the size of a turkey and covered in feathers—were first found in Mongolia's red Flaming Cliffs!",
      clues: [
        "Fly to the wide grasslands and Gobi Desert north of China, where real feathered Velociraptor fossils were discovered!",
        "Nomadic families live in round tents called gers across this landlocked Central Asian country."
      ],
      flagSvg: `<svg viewBox="0 0 60 40"><rect width="20" height="40" fill="#dc2626"/><rect x="20" width="20" height="40" fill="#1d4ed8"/><rect x="40" width="20" height="40" fill="#dc2626"/><circle cx="10" cy="18" r="4" fill="#facc15"/><rect x="8" y="23" width="4" height="8" fill="#facc15"/></svg>`
    },
    {
      id: "australia",
      name: "Australia",
      capital: "Canberra",
      continent: "Oceania",
      lat: -25.3,
      lon: 133.8,
      biome: "Red Outback & Coral Reef",
      landmark: "Sydney Opera House & Great Barrier Reef",
      dino: "Muttaburrasaurus",
      fossilFact: "Muttaburrasaurus was a big plant-eating dinosaur from Queensland with a hollow bump on its snout that may have made booming honking sounds!",
      clues: [
        "Fly to the giant island-continent in the Southern Hemisphere famous for kangaroos, the Great Barrier Reef, and Muttaburrasaurus fossils!",
        "This sun-baked land features the glowing red Outback and the sail-shaped Sydney Opera House."
      ],
      flagSvg: `<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#1e3a8a"/><rect width="26" height="19" fill="#1e3a8a"/><path d="M0,0 L26,19 M26,0 L0,19" stroke="#fff" stroke-width="3.5"/><path d="M13,0 V19 M0,9.5 H26" stroke="#fff" stroke-width="5"/><path d="M13,0 V19 M0,9.5 H26" stroke="#dc2626" stroke-width="2.5"/><circle cx="13" cy="30" r="3" fill="#fff"/><circle cx="44" cy="12" r="2" fill="#fff"/><circle cx="50" cy="18" r="2" fill="#fff"/><circle cx="44" cy="28" r="2.2" fill="#fff"/><circle cx="38" cy="20" r="1.8" fill="#fff"/></svg>`
    },
    {
      id: "new_zealand",
      name: "New Zealand",
      capital: "Wellington",
      continent: "Oceania",
      lat: -41.5,
      lon: 173.0,
      biome: "Misty Fjords & Green Volcanoes",
      landmark: "Milford Sound",
      dino: "Giant Moa & Theropod Fossils",
      fossilFact: "Amateur fossil hunter Joan Wiffen proved dinosaurs lived in New Zealand, which was also later home to the 12-foot-tall flightless Giant Moa bird!",
      clues: [
        "Fly southeast of Australia to two emerald-green Pacific islands famous for kiwi birds, misty fjords, and Giant Moa fossils!",
        "Known as Aotearoa ('Land of the Long White Cloud'), this country sits near the bottom-right of the world map."
      ],
      flagSvg: `<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#1e3a8a"/><path d="M0,0 L26,19 M26,0 L0,19" stroke="#fff" stroke-width="3.5"/><path d="M13,0 V19 M0,9.5 H26" stroke="#fff" stroke-width="5"/><path d="M13,0 V19 M0,9.5 H26" stroke="#dc2626" stroke-width="2.5"/><circle cx="44" cy="11" r="2.2" fill="#dc2626" stroke="#fff" stroke-width="0.9"/><circle cx="50" cy="18" r="2" fill="#dc2626" stroke="#fff" stroke-width="0.9"/><circle cx="38" cy="19" r="2" fill="#dc2626" stroke="#fff" stroke-width="0.9"/><circle cx="44" cy="29" r="2.4" fill="#dc2626" stroke="#fff" stroke-width="0.9"/></svg>`
    }
  ];

  const COUNTRY_BY_ID = Object.fromEntries(COUNTRIES.map((c) => [c.id, c]));

  // =========================================================================
  // 2. CONTINENT & BIOME POLYGONS (LAT, LON IN DEGREES)
  // =========================================================================
  const LAND_POLYGONS = [
    // North America
    {
      fill: "#3ba363",
      stroke: "#236b41",
      pts: [
        [70, -162], [71, -135], [68, -110], [64, -88], [58, -78], [52, -56],
        [45, -62], [41, -70], [35, -75], [25, -80], [29, -84], [29, -95],
        [21, -97], [21, -87], [15, -83], [9, -78], [8, -82], [14, -92],
        [20, -105], [32, -117], [40, -124], [49, -125], [58, -136], [61, -150],
        [56, -161], [63, -166]
      ]
    },
    // Greenland
    {
      fill: "#d9eefc",
      stroke: "#9ec5e0",
      pts: [
        [82, -35], [76, -19], [67, -34], [60, -44], [66, -54], [76, -68], [81, -55]
      ]
    },
    // South America
    {
      fill: "#38a85c",
      stroke: "#1f6a39",
      pts: [
        [11, -74], [10, -62], [5, -52], [0, -49], [-6, -35], [-16, -39],
        [-23, -43], [-34, -53], [-42, -64], [-53, -68], [-55, -71], [-45, -74],
        [-30, -71], [-18, -71], [-5, -81], [4, -77]
      ]
    },
    // Europe
    {
      fill: "#4eb06b",
      stroke: "#2b7042",
      pts: [
        [36, -9], [43, -9], [44, -2], [48, -4], [51, 2], [54, 8], [58, 5],
        [63, 7], [70, 20], [70, 32], [65, 42], [55, 45], [46, 39], [42, 28],
        [38, 24], [40, 19], [45, 13], [40, 18], [38, 15], [44, 9], [43, 3], [37, -2]
      ]
    },
    // United Kingdom & Ireland
    {
      fill: "#4eb06b",
      stroke: "#2b7042",
      pts: [
        [58.5, -5], [57.5, -1.5], [53, 1.5], [50.5, -1], [50.5, -5.5], [54.5, -6], [56, -5.5]
      ]
    },
    // Africa
    {
      fill: "#48a45c",
      stroke: "#276637",
      pts: [
        [35, -6], [37, 10], [32, 15], [31, 32], [22, 37], [12, 44], [11, 51],
        [2, 45], [-10, 40], [-25, 33], [-34, 24], [-34, 18], [-22, 14],
        [-6, 12], [4, 9], [5, -4], [14, -17], [27, -13]
      ]
    },
    // Madagascar
    {
      fill: "#48a45c",
      stroke: "#276637",
      pts: [[-13, 49], [-18, 49], [-25, 46], [-23, 44], [-15, 46]]
    },
    // Asia
    {
      fill: "#45a664",
      stroke: "#25693d",
      pts: [
        [68, 42], [72, 72], [74, 105], [70, 140], [66, 172], [58, 162],
        [51, 141], [42, 131], [35, 129], [38, 121], [31, 122], [22, 114],
        [15, 109], [9, 105], [13, 100], [6, 101], [16, 97], [22, 90],
        [15, 80], [8, 77], [20, 72], [25, 67], [25, 56], [13, 44],
        [20, 40], [30, 35], [37, 27], [42, 29], [42, 41], [47, 44], [55, 45]
      ]
    },
    // Japan
    {
      fill: "#53b874",
      stroke: "#2b7345",
      pts: [
        [44, 144], [40, 142], [35, 140], [31, 131], [34, 131], [37, 137], [42, 140]
      ]
    },
    // Indonesia / Borneo / Sumatra stylized
    {
      fill: "#3ca15c",
      stroke: "#22663a",
      pts: [[5, 96], [-6, 106], [-8, 116], [-5, 115], [2, 102]]
    },
    {
      fill: "#3ca15c",
      stroke: "#22663a",
      pts: [[6, 116], [1, 119], [-3, 115], [1, 110]]
    },
    // Australia
    {
      fill: "#6eb05d",
      stroke: "#3b6e34",
      pts: [
        [-12, 131], [-12, 142], [-20, 149], [-28, 153], [-37, 150],
        [-38, 141], [-33, 135], [-34, 115], [-22, 114], [-15, 124]
      ]
    },
    // New Zealand
    {
      fill: "#4eb56f",
      stroke: "#266e3f",
      pts: [[-35, 173], [-39, 178], [-46, 168], [-44, 166], [-39, 173]]
    },
    // Antarctica
    {
      fill: "#e6f2fc",
      stroke: "#b5d2eb",
      pts: [
        [-68, -60], [-72, -10], [-70, 40], [-69, 90], [-71, 140],
        [-75, 175], [-74, -140], [-72, -100]
      ]
    }
  ];

  // Biome overlays (deserts, polar snow, mountain tones)
  const BIOME_PATCHES = [
    // Sahara Desert
    {
      fill: "rgba(232, 195, 110, 0.88)",
      pts: [[31, -10], [31, 12], [29, 32], [18, 36], [14, 24], [14, -4], [18, -15], [27, -12]]
    },
    // Arabian Desert
    {
      fill: "rgba(230, 190, 108, 0.85)",
      pts: [[29, 36], [28, 48], [22, 58], [14, 46], [21, 40]]
    },
    // Australian Outback
    {
      fill: "rgba(218, 136, 78, 0.82)",
      pts: [[-18, 123], [-19, 142], [-29, 144], [-31, 124], [-24, 118]]
    },
    // Gobi & Central Asian Steppe
    {
      fill: "rgba(212, 192, 122, 0.72)",
      pts: [[48, 86], [47, 112], [39, 110], [38, 82], [44, 78]]
    },
    // Arctic Canada & Siberia Snow
    {
      fill: "rgba(230, 244, 255, 0.75)",
      pts: [[70, -158], [71, -110], [64, -85], [60, -110], [63, -152]]
    },
    {
      fill: "rgba(230, 244, 255, 0.72)",
      pts: [[72, 65], [73, 145], [64, 165], [62, 110], [64, 65]]
    }
  ];

  // Procedural drifting cloud clusters (lat, lon, rx, ry)
  const CLOUDS = [
    { lat: 24, lon: -45, rx: 14, ry: 5, speed: 0.45 },
    { lat: -12, lon: -115, rx: 18, ry: 6, speed: 0.35 },
    { lat: 48, lon: -20, rx: 13, ry: 5, speed: 0.5 },
    { lat: -28, lon: 65, rx: 16, ry: 5, speed: 0.4 },
    { lat: 12, lon: 155, rx: 17, ry: 6, speed: 0.38 },
    { lat: 55, lon: 95, rx: 15, ry: 5, speed: 0.42 },
    { lat: -42, lon: -15, rx: 18, ry: 6, speed: 0.55 },
    { lat: 30, lon: 120, rx: 12, ry: 4.5, speed: 0.48 },
    { lat: -8, lon: 15, rx: 13, ry: 5, speed: 0.36 }
  ];

  // Pre-subdivide polygons so edges hug the sphere curvature smoothly
  function subdividePoly(pts, maxStepDeg = 5) {
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const [lat1, lon1] = pts[i];
      const [lat2, lon2] = pts[(i + 1) % pts.length];
      let dLon = lon2 - lon1;
      if (dLon > 180) dLon -= 360;
      if (dLon < -180) dLon += 360;
      const dLat = lat2 - lat1;
      const dist = Math.hypot(dLat, dLon);
      const steps = Math.max(1, Math.ceil(dist / maxStepDeg));
      for (let s = 0; s < steps; s++) {
        const t = s / steps;
        out.push([lat1 + dLat * t, lon1 + dLon * t]);
      }
    }
    return out;
  }

  const SUBDIVIDED_LANDS = LAND_POLYGONS.map((p) => ({
    fill: p.fill,
    stroke: p.stroke,
    pts: subdividePoly(p.pts, 4.5)
  }));

  const SUBDIVIDED_BIOMES = BIOME_PATCHES.map((p) => ({
    fill: p.fill,
    pts: subdividePoly(p.pts, 5)
  }));

  // =========================================================================
  // 3. WEBAUDIO PROCEDURAL SOUND ENGINE
  // =========================================================================
  const AudioFX = (() => {
    let ctx = null;
    let muted = false;

    function ensureCtx() {
      if (muted) return null;
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
      }
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function playTone(freq, duration, type = "sine", vol = 0.12, delay = 0) {
      const ac = ensureCtx();
      if (!ac) return;
      const now = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + duration + 0.03);
    }

    function playHover() {
      playTone(680, 0.06, "sine", 0.045);
    }

    function playBurnerWhoosh() {
      const ac = ensureCtx();
      if (!ac) return;
      const duration = 0.45;
      const bufferSize = Math.floor(ac.sampleRate * duration);
      const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
      }
      const noise = ac.createBufferSource();
      noise.buffer = buffer;

      const filter = ac.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(280, ac.currentTime);
      filter.frequency.exponentialRampToValueAtTime(620, ac.currentTime + 0.22);
      filter.frequency.exponentialRampToValueAtTime(240, ac.currentTime + duration);
      filter.Q.value = 1.4;

      const gain = ac.createGain();
      gain.gain.setValueAtTime(0.001, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.16, ac.currentTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ac.destination);
      noise.start();
    }

    function playHint() {
      playTone(523.25, 0.14, "triangle", 0.1, 0);
      playTone(783.99, 0.22, "triangle", 0.1, 0.09);
    }

    function playWrongGentle() {
      playTone(330, 0.14, "sine", 0.09, 0);
      playTone(277.18, 0.22, "sine", 0.08, 0.11);
    }

    function playFanfare() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((f, i) => {
        playTone(f, 0.28, "triangle", 0.12, i * 0.085);
        playTone(f * 2, 0.18, "sine", 0.04, i * 0.085 + 0.03);
      });
    }

    function playStamp() {
      playTone(150, 0.12, "triangle", 0.16, 0);
      playTone(880, 0.2, "sine", 0.08, 0.06);
    }

    function setMuted(m) {
      muted = !!m;
    }
    function isMuted() {
      return muted;
    }

    return {
      playHover,
      playBurnerWhoosh,
      playHint,
      playWrongGentle,
      playFanfare,
      playStamp,
      setMuted,
      isMuted
    };
  })();

  // =========================================================================
  // 4. SPHERICAL MATH HELPERS
  // =========================================================================
  const DEG = Math.PI / 180;
  const RAD = 180 / Math.PI;

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function normLon(lon) {
    let l = ((lon + 180) % 360 + 360) % 360 - 180;
    return l;
  }

  function latLonToVec3(lat, lon) {
    const phi = lat * DEG;
    const lam = lon * DEG;
    const cosPhi = Math.cos(phi);
    return {
      x: cosPhi * Math.sin(lam),
      y: Math.sin(phi),
      z: cosPhi * Math.cos(lam)
    };
  }

  function vec3ToLatLon(v) {
    const r = Math.hypot(v.x, v.y, v.z) || 1;
    const lat = Math.asin(clamp(v.y / r, -1, 1)) * RAD;
    const lon = Math.atan2(v.x, v.z) * RAD;
    return { lat, lon };
  }

  // Project lat/lon to camera-rotated unit sphere coordinates (x right, y up, z toward viewer)
  function projectLatLon(lat, lon, viewLat, viewLon) {
    const phi = lat * DEG;
    const dLam = (lon - viewLon) * DEG;
    const cosPhi = Math.cos(phi);
    const x0 = cosPhi * Math.sin(dLam);
    const y0 = Math.sin(phi);
    const z0 = cosPhi * Math.cos(dLam);

    // Rotate around X by viewLat
    const vPhi = viewLat * DEG;
    const cosV = Math.cos(vPhi);
    const sinV = Math.sin(vPhi);
    const y1 = y0 * cosV - z0 * sinV;
    const z1 = y0 * sinV + z0 * cosV;

    return { x: x0, y: y1, z: z1 };
  }

  function slerpLatLon(a, b, t) {
    const va = latLonToVec3(a.lat, a.lon);
    const vb = latLonToVec3(b.lat, b.lon);
    let dot = clamp(va.x * vb.x + va.y * vb.y + va.z * vb.z, -1, 1);
    const omega = Math.acos(dot);
    if (omega < 0.0001) {
      return { lat: a.lat, lon: a.lon };
    }
    const sinO = Math.sin(omega);
    const wA = Math.sin((1 - t) * omega) / sinO;
    const wB = Math.sin(t * omega) / sinO;
    return vec3ToLatLon({
      x: va.x * wA + vb.x * wB,
      y: va.y * wA + vb.y * wB,
      z: va.z * wA + vb.z * wB
    });
  }

  function cardinalDirectionHint(fromCountry, toCountry) {
    const dLat = toCountry.lat - fromCountry.lat;
    let dLon = normLon(toCountry.lon - fromCountry.lon);
    const ns = Math.abs(dLat) > 10 ? (dLat > 0 ? "north" : "south") : "";
    const ew = Math.abs(dLon) > 12 ? (dLon > 0 ? "east" : "west") : "";
    const dir = (ns + ew) || "nearby";
    return dir;
  }

  // =========================================================================
  // 5. GAME STATE & PERSISTENCE
  // =========================================================================
  const STORAGE_KEY = "sky_balloon_detective_v1";

  const state = {
    screen: "title", // 'title' | 'playing'
    mode: "detective", // 'detective' | 'explore'
    viewLat: 20,
    viewLon: -15,
    velLat: 0,
    velLon: 0,
    autoSpin: true,
    time: 0,
    frozenTime: null,

    // Progression
    stamped: new Set(),
    score: 0,
    streak: 0,
    caseNumber: 1,
    targetCountry: null,
    clueVariant: 0,
    hintLevel: 0, // 0 none, 1 continent, 2 capital, 3 radar beacon
    caseQueue: [],

    // Balloon & Flight
    balloonPos: { lat: 46.2, lon: 2.2 }, // Starts in France
    currentCountryId: "france",
    flight: null, // { from, to, t, duration, targetCountry, onArrive }

    // Interaction
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    lastPointerX: 0,
    lastPointerY: 0,
    dragMoved: 0,
    hoveredCountry: null,
    keys: {},

    // Modals & Effects
    discoveryOpen: false,
    passportOpen: false,
    confetti: [],
    stars: []
  };

  // Seed deterministic starfield
  (function initStars() {
    let seed = 42197;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    const tints = ["#ffffff", "#dbeafe", "#fef3c7", "#bae6fd", "#f5d0fe"];
    for (let i = 0; i < 160; i++) {
      state.stars.push({
        x: rand(),
        y: rand(),
        r: 0.6 + rand() * 1.8,
        phase: rand() * Math.PI * 2,
        speed: 0.8 + rand() * 2.2,
        color: tints[Math.floor(rand() * tints.length)]
      });
    }
  })();

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (Array.isArray(data.stamped)) {
        state.stamped = new Set(data.stamped.filter((id) => COUNTRY_BY_ID[id]));
      }
      if (typeof data.score === "number") state.score = data.score;
      if (typeof data.streak === "number") state.streak = data.streak;
      if (typeof data.caseNumber === "number") state.caseNumber = Math.max(1, data.caseNumber);
    } catch (_) {
      // Ignore storage errors
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          stamped: Array.from(state.stamped),
          score: state.score,
          streak: state.streak,
          caseNumber: state.caseNumber
        })
      );
    } catch (_) {
      // Ignore storage errors
    }
  }

  // =========================================================================
  // 6. DOM REFERENCES
  // =========================================================================
  const canvas = document.getElementById("globe-canvas");
  const ctx = canvas.getContext("2d");

  const elModeDetective = document.getElementById("mode-detective");
  const elModeExplore = document.getElementById("mode-explore");
  const elStatStreak = document.getElementById("stat-streak");
  const elStatScore = document.getElementById("stat-score");
  const elStatPassport = document.getElementById("stat-passport");
  const elBtnPassport = document.getElementById("btn-passport");
  const elBtnMute = document.getElementById("btn-mute");

  const elTitleOverlay = document.getElementById("title-overlay");
  const elBtnStartDetective = document.getElementById("btn-start-detective");
  const elBtnStartExplore = document.getElementById("btn-start-explore");

  const elCaseDock = document.getElementById("case-dock");
  const elCaseBadge = document.getElementById("case-badge");
  const elCaseClue = document.getElementById("case-clue");
  const elCaseHintsList = document.getElementById("case-hints-list");
  const elCaseFeedback = document.getElementById("case-feedback");
  const elBtnHint = document.getElementById("btn-hint");
  const elBtnSkip = document.getElementById("btn-skip");
  const elExploreDock = document.getElementById("explore-dock");

  const elDiscoveryModal = document.getElementById("discovery-modal");
  const elDiscFlag = document.getElementById("disc-flag");
  const elDiscCountry = document.getElementById("disc-country");
  const elDiscContinent = document.getElementById("disc-continent");
  const elDiscCapital = document.getElementById("disc-capital");
  const elDiscBiome = document.getElementById("disc-biome");
  const elDiscLandmark = document.getElementById("disc-landmark");
  const elDiscFossilName = document.getElementById("disc-fossil-name");
  const elDiscFossilFact = document.getElementById("disc-fossil-fact");
  const elDiscStampStatus = document.getElementById("disc-stamp-status");
  const elBtnDiscNext = document.getElementById("btn-disc-next");

  const elPassportModal = document.getElementById("passport-modal");
  const elPassportCount = document.getElementById("passport-count");
  const elPassportContinents = document.getElementById("passport-continents");
  const elPassportGrid = document.getElementById("passport-grid");
  const elBtnPassportClose = document.getElementById("btn-passport-close");

  // =========================================================================
  // 7. CANVAS GEOMETRY & RESIZING
  // =========================================================================
  let cw = window.innerWidth;
  let ch = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function getGlobeMetrics() {
    const topSpace = 66;
    const bottomSpace = state.screen === "playing" ? 132 : 24;
    const availH = Math.max(220, ch - topSpace - bottomSpace);
    const availW = Math.max(220, cw - 32);
    const radius = Math.min(availW * 0.44, availH * 0.46, 300);
    const cx = cw * 0.5;
    const cy = topSpace + availH * 0.5;
    return { cx, cy, r: radius };
  }

  function resizeCanvas() {
    cw = window.innerWidth;
    ch = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(cw * dpr);
    canvas.height = Math.floor(ch * dpr);
    canvas.style.width = cw + "px";
    canvas.style.height = ch + "px";
  }

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  // =========================================================================
  // 8. CONFETTI SYSTEM
  // =========================================================================
  function spawnConfetti(count = 75, deterministic = false) {
    const colors = ["#fbbf24", "#38bdf8", "#34d399", "#fb7185", "#a78bfa", "#f97316"];
    let seed = 918273;
    const rand = deterministic
      ? () => {
          seed = (seed * 1664525 + 1013904223) % 4294967296;
          return seed / 4294967296;
        }
      : Math.random;

    for (let i = 0; i < count; i++) {
      const angle = rand() * Math.PI * 2;
      const speed = 120 + rand() * 320;
      state.confetti.push({
        x: cw * 0.5 + (deterministic ? (rand() - 0.5) * cw * 0.65 : (rand() - 0.5) * 40),
        y: deterministic ? ch * 0.12 + rand() * ch * 0.72 : ch * 0.42 + (rand() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 130,
        size: 6 + rand() * 7,
        rot: rand() * Math.PI * 2,
        vRot: (rand() - 0.5) * 9,
        color: colors[Math.floor(rand() * colors.length)],
        life: deterministic ? 2.5 : 1.8 + rand() * 1.1
      });
    }
  }

  function updateConfetti(dt) {
    for (let i = state.confetti.length - 1; i >= 0; i--) {
      const p = state.confetti[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 380 * dt;
      p.vx *= 0.99;
      p.rot += p.vRot * dt;
      p.life -= dt;
      if (p.life <= 0) {
        state.confetti.splice(i, 1);
      }
    }
  }

  function drawConfetti() {
    for (const p of state.confetti) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = clamp(p.life, 0, 1);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.6);
      ctx.restore();
    }
  }

  // =========================================================================
  // 9. CASE GENERATION & UI SYNC
  // =========================================================================
  function pickNextCase(explicitId = null) {
    if (explicitId && COUNTRY_BY_ID[explicitId]) {
      state.targetCountry = COUNTRY_BY_ID[explicitId];
    } else {
      // Prioritize unstamped countries first
      let pool = COUNTRIES.filter(
        (c) => !state.stamped.has(c.id) && c.id !== state.currentCountryId
      );
      if (pool.length === 0) {
        pool = COUNTRIES.filter((c) => c.id !== state.currentCountryId);
      }
      if (state.caseQueue.length === 0) {
        state.caseQueue = pool.slice().sort(() => Math.random() - 0.5);
      }
      let next = state.caseQueue.pop();
      if (!next || next.id === state.currentCountryId) {
        next = pool[Math.floor(Math.random() * pool.length)];
      }
      state.targetCountry = next;
    }
    state.clueVariant = Math.floor(Math.random() * state.targetCountry.clues.length);
    state.hintLevel = 0;
    clearFeedback();
    syncUI();
  }

  function showFeedback(text, isInfo = false) {
    elCaseFeedback.textContent = text;
    elCaseFeedback.classList.toggle("info", isInfo);
    elCaseFeedback.classList.remove("hidden");
  }

  function clearFeedback() {
    elCaseFeedback.classList.add("hidden");
    elCaseFeedback.textContent = "";
  }

  function syncUI() {
    elStatStreak.textContent = String(state.streak);
    elStatScore.textContent = String(state.score);
    elStatPassport.textContent = `${state.stamped.size}/${COUNTRIES.length}`;

    elModeDetective.classList.toggle("active", state.mode === "detective");
    elModeExplore.classList.toggle("active", state.mode === "explore");

    const showTitle = state.screen === "title";
    elTitleOverlay.classList.toggle("hidden", !showTitle);
    elCaseDock.classList.toggle("hidden", showTitle || state.mode !== "detective");
    elExploreDock.classList.toggle("hidden", showTitle || state.mode !== "explore");

    if (state.targetCountry && state.mode === "detective") {
      elCaseBadge.textContent = `🔎 Case #${state.caseNumber}`;
      elCaseClue.textContent = state.targetCountry.clues[state.clueVariant];

      elCaseHintsList.innerHTML = "";
      if (state.hintLevel >= 1) {
        const chip = document.createElement("span");
        chip.className = "hint-chip";
        chip.textContent = `🌍 Continent: ${state.targetCountry.continent}`;
        elCaseHintsList.appendChild(chip);
      }
      if (state.hintLevel >= 2) {
        const chip = document.createElement("span");
        chip.className = "hint-chip";
        chip.textContent = `🏛️ Capital: ${state.targetCountry.capital}`;
        elCaseHintsList.appendChild(chip);
      }
      if (state.hintLevel >= 3) {
        const chip = document.createElement("span");
        chip.className = "hint-chip";
        chip.textContent = "📡 Radar Beacon Active on Globe!";
        elCaseHintsList.appendChild(chip);
      }

      if (state.hintLevel === 0) {
        elBtnHint.textContent = "💡 Hint: Continent";
        elBtnHint.disabled = false;
      } else if (state.hintLevel === 1) {
        elBtnHint.textContent = "💡 Hint: Capital";
        elBtnHint.disabled = false;
      } else if (state.hintLevel === 2) {
        elBtnHint.textContent = "📡 Hint: Radar Beacon";
        elBtnHint.disabled = false;
      } else {
        elBtnHint.textContent = "📡 Radar Active";
        elBtnHint.disabled = true;
      }
    }
  }

  function openDiscoveryModal(country, isNewStamp, fromPassport = false) {
    state.discoveryOpen = true;
    elDiscFlag.innerHTML = country.flagSvg;
    elDiscCountry.textContent = country.name;
    elDiscContinent.textContent = country.continent;
    elDiscCapital.textContent = country.capital;
    elDiscBiome.textContent = country.biome;
    elDiscLandmark.textContent = country.landmark;
    elDiscFossilName.textContent = country.dino;
    elDiscFossilFact.textContent = country.fossilFact;

    if (isNewStamp) {
      elDiscStampStatus.textContent = "★ NEW STAMP!";
    } else if (state.stamped.has(country.id)) {
      elDiscStampStatus.textContent = "✓ STAMPED";
    } else {
      elDiscStampStatus.textContent = "🧭 EXPLORED";
    }

    if (fromPassport) {
      elBtnDiscNext.textContent = "Back to Passport";
    } else if (state.mode === "detective") {
      elBtnDiscNext.textContent = "Next Detective Case →";
    } else {
      elBtnDiscNext.textContent = "Keep Exploring →";
    }

    elDiscoveryModal.dataset.fromPassport = fromPassport ? "1" : "0";
    elDiscoveryModal.classList.remove("hidden");
  }

  function closeDiscoveryModal() {
    const fromPassport = elDiscoveryModal.dataset.fromPassport === "1";
    state.discoveryOpen = false;
    elDiscoveryModal.classList.add("hidden");
    if (!fromPassport && state.mode === "detective") {
      state.caseNumber += 1;
      saveProgress();
      pickNextCase();
    }
  }

  function renderPassport() {
    elPassportCount.textContent = `${state.stamped.size} / ${COUNTRIES.length}`;

    // Continent progress bars
    elPassportContinents.innerHTML = "";
    for (const cm of CONTINENT_META) {
      const total = COUNTRIES.filter((c) => c.continent === cm.name).length;
      const have = COUNTRIES.filter(
        (c) => c.continent === cm.name && state.stamped.has(c.id)
      ).length;
      const pct = total ? Math.round((have / total) * 100) : 0;

      const item = document.createElement("div");
      item.className = "cont-bar-item";
      item.innerHTML = `
        <div class="cont-bar-top">
          <span>${cm.name.replace("North ", "N. ").replace("South ", "S. ")}</span>
          <span>${have}/${total}</span>
        </div>
        <div class="cont-track">
          <div class="cont-fill" style="width:${pct}%; background:${cm.color}"></div>
        </div>
      `;
      elPassportContinents.appendChild(item);
    }

    // 20 stamp grid
    elPassportGrid.innerHTML = "";
    for (const c of COUNTRIES) {
      const collected = state.stamped.has(c.id);
      const card = document.createElement("div");
      card.className = `stamp-card ${collected ? "collected" : "locked"}`;
      if (collected) {
        card.innerHTML = `
          <div class="stamp-seal">✓</div>
          <div class="stamp-flag">${c.flagSvg}</div>
          <div class="stamp-name">${c.name}</div>
          <div class="stamp-sub">${c.capital}</div>
        `;
        card.addEventListener("click", () => {
          openDiscoveryModal(c, false, true);
        });
      } else {
        card.innerHTML = `
          <div class="stamp-silhouette">?</div>
          <div class="stamp-name">Locked Stamp</div>
          <div class="stamp-sub">${c.continent}</div>
        `;
      }
      elPassportGrid.appendChild(card);
    }
  }

  function openPassport() {
    state.passportOpen = true;
    renderPassport();
    elPassportModal.classList.remove("hidden");
  }

  function closePassport() {
    state.passportOpen = false;
    elPassportModal.classList.add("hidden");
  }

  // =========================================================================
  // 10. BALLOON FLIGHT & GAMEPLAY ACTIONS
  // =========================================================================
  function flyToCountry(country) {
    if (state.flight) return; // Already flying
    state.autoSpin = false;
    AudioFX.playBurnerWhoosh();

    const from = { lat: state.balloonPos.lat, lon: state.balloonPos.lon };
    const to = { lat: country.lat, lon: country.lon };

    // Calculate angular distance to scale flight duration nicely
    const va = latLonToVec3(from.lat, from.lon);
    const vb = latLonToVec3(to.lat, to.lon);
    const ang = Math.acos(clamp(va.x * vb.x + va.y * vb.y + va.z * vb.z, -1, 1));
    const duration = clamp(0.65 + ang * 0.55, 0.7, 1.85);

    if (state.mode === "detective") {
      showFeedback(`🎈 Flying hot-air balloon to ${country.name}...`, true);
    }

    state.flight = {
      from,
      to,
      t: 0,
      duration,
      targetCountry: country,
      onArrive: () => handleArrival(country)
    };
  }

  function handleArrival(country) {
    state.currentCountryId = country.id;
    state.balloonPos = { lat: country.lat, lon: country.lon };

    if (state.mode === "explore") {
      const isNew = !state.stamped.has(country.id);
      if (isNew) {
        state.stamped.add(country.id);
        saveProgress();
        AudioFX.playStamp();
      } else {
        AudioFX.playHint();
      }
      syncUI();
      openDiscoveryModal(country, isNew, false);
      return;
    }

    // Detective mode check
    if (state.targetCountry && country.id === state.targetCountry.id) {
      const isNew = !state.stamped.has(country.id);
      state.stamped.add(country.id);
      state.streak += 1;
      const bonus = Math.max(50, 150 - state.hintLevel * 30) + state.streak * 10;
      state.score += bonus;
      saveProgress();
      clearFeedback();
      syncUI();
      AudioFX.playFanfare();
      spawnConfetti(85, false);
      openDiscoveryModal(country, isNew, false);
    } else if (state.targetCountry) {
      state.streak = 0;
      saveProgress();
      syncUI();
      AudioFX.playWrongGentle();
      const dir = cardinalDirectionHint(country, state.targetCountry);
      const sameContinent = country.continent === state.targetCountry.continent;
      const extra = sameContinent
        ? `You're in the right continent (${country.continent})! Try flying ${dir}.`
        : `Hint: spin the globe and look ${dir} across the map!`;
      showFeedback(`🎈 You landed in ${country.name} (${country.continent})! ${extra}`, false);
    }
  }

  function triggerHint() {
    if (!state.targetCountry || state.mode !== "detective") return;
    if (state.hintLevel < 3) {
      state.hintLevel += 1;
      AudioFX.playHint();
      if (state.hintLevel === 3) {
        // Gently rotate globe toward target region so radar beacon is easy to spot
        state.autoSpin = false;
        const dLon = normLon(state.targetCountry.lon - state.viewLon);
        state.velLon = clamp(dLon * 0.06, -3.5, 3.5);
        state.velLat = clamp((state.targetCountry.lat - state.viewLat) * 0.06, -2, 2);
      }
      syncUI();
    }
  }

  function startGame(mode) {
    state.screen = "playing";
    state.mode = mode;
    state.autoSpin = false;
    AudioFX.playHint();
    if (!state.targetCountry) {
      pickNextCase();
    } else {
      syncUI();
    }
  }

  // =========================================================================
  // 11. EVENT LISTENERS (MOUSE, TOUCH, KEYBOARD, BUTTONS)
  // =========================================================================
  function getPinAt(px, py) {
    const { cx, cy, r } = getGlobeMetrics();
    let best = null;
    let bestDist = 24; // generous 24px touch radius for 8-year-olds
    for (const c of COUNTRIES) {
      const p = projectLatLon(c.lat, c.lon, state.viewLat, state.viewLon);
      if (p.z < 0.08) continue;
      const sx = cx + p.x * r;
      const sy = cy - p.y * r;
      const d = Math.hypot(px - sx, py - sy);
      if (d < bestDist) {
        bestDist = d;
        best = c;
      }
    }
    return best;
  }

  canvas.addEventListener("pointerdown", (e) => {
    if (state.screen !== "playing" || state.discoveryOpen || state.passportOpen) return;
    state.isDragging = true;
    state.autoSpin = false;
    state.dragStartX = e.clientX;
    state.dragStartY = e.clientY;
    state.lastPointerX = e.clientX;
    state.lastPointerY = e.clientY;
    state.dragMoved = 0;
    state.velLon = 0;
    state.velLat = 0;
    canvas.classList.add("dragging");
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener("pointermove", (e) => {
    if (state.isDragging) {
      const dx = e.clientX - state.lastPointerX;
      const dy = e.clientY - state.lastPointerY;
      state.dragMoved += Math.hypot(dx, dy);
      state.lastPointerX = e.clientX;
      state.lastPointerY = e.clientY;

      const { r } = getGlobeMetrics();
      const degPerPx = 95 / Math.max(120, r);
      state.viewLon = normLon(state.viewLon - dx * degPerPx);
      state.viewLat = clamp(state.viewLat + dy * degPerPx, -72, 72);
      state.velLon = -dx * degPerPx * 0.45;
      state.velLat = dy * degPerPx * 0.45;
      return;
    }

    if (state.screen === "playing" && !state.discoveryOpen && !state.passportOpen) {
      const hit = getPinAt(e.clientX, e.clientY);
      if (hit !== state.hoveredCountry) {
        state.hoveredCountry = hit;
        if (hit) AudioFX.playHover();
      }
      canvas.classList.toggle("pointer", !!hit);
    }
  });

  canvas.addEventListener("pointerup", (e) => {
    if (!state.isDragging) return;
    state.isDragging = false;
    canvas.classList.remove("dragging");
    try {
      canvas.releasePointerCapture(e.pointerId);
    } catch (_) {}

    if (state.dragMoved < 9) {
      const hit = getPinAt(e.clientX, e.clientY);
      if (hit) {
        flyToCountry(hit);
      }
    }
  });

  canvas.addEventListener("pointercancel", () => {
    state.isDragging = false;
    canvas.classList.remove("dragging");
  });

  window.addEventListener("keydown", (e) => {
    state.keys[e.key.toLowerCase()] = true;
    if (e.key.toLowerCase() === "m") {
      const next = !AudioFX.isMuted();
      AudioFX.setMuted(next);
      elBtnMute.textContent = next ? "🔇" : "🔊";
    } else if (e.key.toLowerCase() === "h" && state.screen === "playing" && !state.discoveryOpen && !state.passportOpen) {
      triggerHint();
    } else if (e.key.toLowerCase() === "p" && state.screen === "playing" && !state.discoveryOpen) {
      if (state.passportOpen) closePassport();
      else openPassport();
    } else if (e.key === "Escape") {
      if (state.discoveryOpen) closeDiscoveryModal();
      else if (state.passportOpen) closePassport();
    }
  });

  window.addEventListener("keyup", (e) => {
    state.keys[e.key.toLowerCase()] = false;
  });

  elBtnStartDetective.addEventListener("click", () => startGame("detective"));
  elBtnStartExplore.addEventListener("click", () => startGame("explore"));

  elModeDetective.addEventListener("click", () => {
    state.mode = "detective";
    if (state.screen === "title") state.screen = "playing";
    if (!state.targetCountry) pickNextCase();
    syncUI();
  });

  elModeExplore.addEventListener("click", () => {
    state.mode = "explore";
    if (state.screen === "title") state.screen = "playing";
    clearFeedback();
    syncUI();
  });

  elBtnHint.addEventListener("click", triggerHint);
  elBtnSkip.addEventListener("click", () => {
    if (state.flight) return;
    state.streak = 0;
    state.caseNumber += 1;
    saveProgress();
    pickNextCase();
  });

  elBtnPassport.addEventListener("click", openPassport);
  elBtnPassportClose.addEventListener("click", closePassport);
  elBtnDiscNext.addEventListener("click", closeDiscoveryModal);

  elBtnMute.addEventListener("click", () => {
    const next = !AudioFX.isMuted();
    AudioFX.setMuted(next);
    elBtnMute.textContent = next ? "🔇" : "🔊";
  });

  // =========================================================================
  // 12. 3D GLOBE & BALLOON RENDERER
  // =========================================================================
  function drawStarfield(t) {
    const bgGrad = ctx.createRadialGradient(cw * 0.5, ch * 0.46, 40, cw * 0.5, ch * 0.5, Math.max(cw, ch) * 0.78);
    bgGrad.addColorStop(0, "#10224a");
    bgGrad.addColorStop(0.55, "#09132c");
    bgGrad.addColorStop(1, "#040814");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, cw, ch);

    // Subtle cosmic nebula glows
    const neb1 = ctx.createRadialGradient(cw * 0.2, ch * 0.25, 10, cw * 0.2, ch * 0.25, cw * 0.35);
    neb1.addColorStop(0, "rgba(56, 189, 248, 0.08)");
    neb1.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.fillStyle = neb1;
    ctx.fillRect(0, 0, cw, ch);

    const neb2 = ctx.createRadialGradient(cw * 0.82, ch * 0.72, 10, cw * 0.82, ch * 0.72, cw * 0.32);
    neb2.addColorStop(0, "rgba(167, 139, 250, 0.07)");
    neb2.addColorStop(1, "rgba(167, 139, 250, 0)");
    ctx.fillStyle = neb2;
    ctx.fillRect(0, 0, cw, ch);

    for (const s of state.stars) {
      const alpha = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
      ctx.globalAlpha = alpha;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x * cw, s.y * ch, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawSpherePolygon(pts, fill, stroke, cx, cy, r) {
    let anyVisible = false;
    const projected = [];
    for (let i = 0; i < pts.length; i++) {
      const p = projectLatLon(pts[i][0], pts[i][1], state.viewLat, state.viewLon);
      if (p.z > 0) anyVisible = true;
      projected.push(p);
    }
    if (!anyVisible) return;

    ctx.beginPath();
    for (let i = 0; i < projected.length; i++) {
      let { x, y, z } = projected[i];
      if (z < 0) {
        // Clamp back-hemisphere vertices cleanly to the horizon circle
        const len = Math.hypot(x, y) || 1;
        x /= len;
        y /= len;
      }
      const sx = cx + x * r;
      const sy = cy - y * r;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }

  function drawGraticule(cx, cy, r) {
    ctx.save();
    ctx.lineWidth = 0.9;

    // Latitude parallels
    for (let lat = -60; lat <= 60; lat += 30) {
      const isEquator = lat === 0;
      ctx.strokeStyle = isEquator ? "rgba(251, 191, 36, 0.34)" : "rgba(186, 230, 253, 0.14)";
      ctx.setLineDash(isEquator ? [6, 5] : []);
      ctx.beginPath();
      let started = false;
      for (let lon = -180; lon <= 180; lon += 5) {
        const p = projectLatLon(lat, lon, state.viewLat, state.viewLon);
        if (p.z > 0) {
          const sx = cx + p.x * r;
          const sy = cy - p.y * r;
          if (!started) {
            ctx.moveTo(sx, sy);
            started = true;
          } else {
            ctx.lineTo(sx, sy);
          }
        } else {
          started = false;
        }
      }
      ctx.stroke();
    }

    // Longitude meridians
    ctx.setLineDash([]);
    ctx.strokeStyle = "rgba(186, 230, 253, 0.13)";
    for (let lon = -180; lon < 180; lon += 30) {
      ctx.beginPath();
      let started = false;
      for (let lat = -85; lat <= 85; lat += 5) {
        const p = projectLatLon(lat, lon, state.viewLat, state.viewLon);
        if (p.z > 0) {
          const sx = cx + p.x * r;
          const sy = cy - p.y * r;
          if (!started) {
            ctx.moveTo(sx, sy);
            started = true;
          } else {
            ctx.lineTo(sx, sy);
          }
        } else {
          started = false;
        }
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawClouds(cx, cy, r, t) {
    ctx.save();
    for (const c of CLOUDS) {
      const lon = normLon(c.lon + t * c.speed);
      const p = projectLatLon(c.lat, lon, state.viewLat, state.viewLon);
      if (p.z <= 0.1) continue;
      const sx = cx + p.x * r;
      const sy = cy - p.y * r;
      const scale = Math.max(0.25, p.z);
      ctx.globalAlpha = 0.24 * p.z;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.ellipse(sx, sy, c.rx * scale * (r / 220), c.ry * scale * (r / 220), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(
        sx + c.rx * 0.45 * scale * (r / 220),
        sy - c.ry * 0.3 * scale * (r / 220),
        c.rx * 0.65 * scale * (r / 220),
        c.ry * 0.7 * scale * (r / 220),
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
    ctx.restore();
  }

  function drawRadarBeacon(cx, cy, r, t) {
    if (state.mode !== "detective" || state.hintLevel < 3 || !state.targetCountry) return;
    const p = projectLatLon(
      state.targetCountry.lat,
      state.targetCountry.lon,
      state.viewLat,
      state.viewLon
    );
    const pulse = (t * 1.6) % 1;
    if (p.z > 0.05) {
      const sx = cx + p.x * r;
      const sy = cy - p.y * r;
      ctx.save();
      ctx.strokeStyle = `rgba(251, 191, 36, ${1 - pulse})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(sx, sy, 14 + pulse * 42, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(251, 191, 36, 0.75)";
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.arc(sx, sy, 26, t, t + Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else {
      // Point along the rim toward the hidden hemisphere
      const len = Math.hypot(p.x, p.y) || 1;
      const nx = p.x / len;
      const ny = -p.y / len;
      const ax = cx + nx * (r + 22);
      const ay = cy + ny * (r + 22);
      const ang = Math.atan2(ny, nx);
      ctx.save();
      ctx.translate(ax, ay);
      ctx.rotate(ang);
      ctx.fillStyle = "#fbbf24";
      ctx.beginPath();
      ctx.moveTo(10, 0);
      ctx.lineTo(-7, -7);
      ctx.lineTo(-4, 0);
      ctx.lineTo(-7, 7);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  function drawCountryPins(cx, cy, r, t) {
    const visiblePins = [];
    for (const c of COUNTRIES) {
      const p = projectLatLon(c.lat, c.lon, state.viewLat, state.viewLon);
      if (p.z < 0.08) continue;
      visiblePins.push({
        country: c,
        sx: cx + p.x * r,
        sy: cy - p.y * r,
        z: p.z
      });
    }
    // Sort back-to-front
    visiblePins.sort((a, b) => a.z - b.z);

    for (const item of visiblePins) {
      const { country, sx, sy, z } = item;
      const isHovered = state.hoveredCountry && state.hoveredCountry.id === country.id;
      const isStamped = state.stamped.has(country.id);
      const isCurrent = state.currentCountryId === country.id;
      const accent = CONTINENT_COLORS[country.continent] || "#38bdf8";

      const baseR = (isHovered ? 8.5 : 6.2) * (0.72 + 0.28 * z);

      // Pulsing outer glow
      const pulse = 0.5 + 0.5 * Math.sin(t * 3.2 + country.lon * 0.1);
      ctx.save();
      ctx.beginPath();
      ctx.arc(sx, sy, baseR + 4 + pulse * 4, 0, Math.PI * 2);
      ctx.fillStyle = isStamped
        ? `rgba(251, 191, 36, ${0.24 + pulse * 0.18})`
        : `rgba(56, 189, 248, ${0.22 + pulse * 0.16})`;
      ctx.fill();

      // Pin core
      ctx.beginPath();
      ctx.arc(sx, sy, baseR, 0, Math.PI * 2);
      ctx.fillStyle = isStamped ? "#fbbf24" : accent;
      ctx.fill();
      ctx.lineWidth = isHovered ? 2.6 : 1.8;
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();

      // Inner dot or star
      ctx.beginPath();
      ctx.arc(sx, sy, baseR * 0.35, 0, Math.PI * 2);
      ctx.fillStyle = isCurrent ? "#ef4444" : "#ffffff";
      ctx.fill();

      // Show crisp label pill when hovered or when it's the current flight destination
      const isFlightDest = state.flight && state.flight.targetCountry.id === country.id;
      if (isHovered || isFlightDest) {
        const label = country.name;
        ctx.font = "700 13px 'Fredoka', 'Segoe UI', sans-serif";
        const tw = ctx.measureText(label).width;
        const padX = 10;
        const bw = tw + padX * 2;
        const bh = 24;
        const bx = sx - bw * 0.5;
        const by = sy - baseR - bh - 8;

        ctx.fillStyle = "rgba(8, 18, 42, 0.9)";
        ctx.strokeStyle = isStamped ? "#fbbf24" : "#7dd3fc";
        ctx.lineWidth = 1.4;
        roundRect(ctx, bx, by, bw, bh, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, sx, by + bh * 0.5 + 0.5);
      }
      ctx.restore();
    }
  }

  function roundRect(c, x, y, w, h, rad) {
    c.beginPath();
    c.moveTo(x + rad, y);
    c.lineTo(x + w - rad, y);
    c.quadraticCurveTo(x + w, y, x + w, y + rad);
    c.lineTo(x + w, y + h - rad);
    c.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    c.lineTo(x + rad, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - rad);
    c.lineTo(x, y + rad);
    c.quadraticCurveTo(x, y, x + rad, y);
    c.closePath();
  }

  function drawFlightArc(cx, cy, r) {
    if (!state.flight) return;
    const { from, to, t } = state.flight;
    const steps = 42;

    // Dotted golden arc along entire great-circle path
    ctx.save();
    for (let i = 0; i <= steps; i++) {
      const frac = i / steps;
      const pos = slerpLatLon(from, to, frac);
      const p = projectLatLon(pos.lat, pos.lon, state.viewLat, state.viewLon);
      if (p.z < -0.05) continue;
      const lift = 1.02 + 0.22 * Math.sin(Math.PI * frac);
      const sx = cx + p.x * r * lift;
      const sy = cy - p.y * r * lift;

      const traveled = frac <= t;
      ctx.beginPath();
      ctx.arc(sx, sy, traveled ? 3.2 : 2.1, 0, Math.PI * 2);
      ctx.fillStyle = traveled ? "rgba(251, 191, 36, 0.95)" : "rgba(254, 240, 138, 0.42)";
      ctx.fill();
    }
    ctx.restore();
  }

  function drawHotAirBalloon(cx, cy, r, t) {
    let pos = state.balloonPos;
    let altitude = 1.08 + 0.02 * Math.sin(t * 3.0);

    if (state.flight) {
      pos = slerpLatLon(state.flight.from, state.flight.to, state.flight.t);
      altitude = 1.08 + 0.22 * Math.sin(Math.PI * state.flight.t);
    }

    const p = projectLatLon(pos.lat, pos.lon, state.viewLat, state.viewLon);
    if (p.z < -0.08) return; // Behind Earth

    // Soft shadow on Earth surface
    const groundX = cx + p.x * r;
    const groundY = cy - p.y * r;
    if (p.z > 0.05) {
      ctx.save();
      ctx.fillStyle = "rgba(4, 10, 24, 0.35)";
      ctx.beginPath();
      ctx.ellipse(groundX, groundY, 9, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    const bx = cx + p.x * r * altitude;
    const by = cy - p.y * r * altitude;
    const scale = clamp(0.82 + 0.25 * p.z, 0.72, 1.15);
    const sway = Math.sin(t * 2.5) * 0.07;

    ctx.save();
    ctx.translate(bx, by);
    ctx.scale(scale, scale);
    ctx.rotate(sway);

    // Basket (wicker)
    ctx.fillStyle = "#b45309";
    ctx.strokeStyle = "#fde68a";
    ctx.lineWidth = 1.2;
    roundRect(ctx, -6, 12, 12, 9, 2.5);
    ctx.fill();
    ctx.stroke();

    // Suspension ropes
    ctx.strokeStyle = "rgba(248, 250, 252, 0.85)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-4, 12);
    ctx.lineTo(-7, 3);
    ctx.moveTo(4, 12);
    ctx.lineTo(7, 3);
    ctx.stroke();

    // Glowing burner flame!
    const flicker = 0.85 + 0.3 * Math.sin(t * 24);
    const flameGrad = ctx.createRadialGradient(0, 7, 1, 0, 7, 6 * flicker);
    flameGrad.addColorStop(0, "#ffffff");
    flameGrad.addColorStop(0.4, "#fde047");
    flameGrad.addColorStop(1, "rgba(249, 115, 22, 0)");
    ctx.fillStyle = flameGrad;
    ctx.beginPath();
    ctx.arc(0, 7, 6 * flicker, 0, Math.PI * 2);
    ctx.fill();

    // Balloon envelope silhouette
    ctx.beginPath();
    ctx.moveTo(-6, 4);
    ctx.bezierCurveTo(-18, -4, -22, -24, 0, -29);
    ctx.bezierCurveTo(22, -24, 18, -4, 6, 4);
    ctx.closePath();

    // Clip to envelope for colorful stripes
    ctx.save();
    ctx.clip();

    // Base red-coral fill
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(-24, -32, 48, 40);

    // Gold vertical curved panels
    ctx.fillStyle = "#fbbf24";
    ctx.beginPath();
    ctx.ellipse(-7, -13, 6, 19, 0.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(7, -13, 6, 19, -0.12, 0, Math.PI * 2);
    ctx.fill();

    // Cyan center stripe
    ctx.fillStyle = "#0ea5e9";
    ctx.beginPath();
    ctx.ellipse(0, -13, 5.2, 20, 0, 0, Math.PI * 2);
    ctx.fill();

    // Horizontal decorative gold band
    ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
    ctx.fillRect(-22, -16, 44, 4);

    // Specular highlight on top-left of balloon
    const sheen = ctx.createRadialGradient(-7, -20, 1, -7, -20, 16);
    sheen.addColorStop(0, "rgba(255, 255, 255, 0.55)");
    sheen.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = sheen;
    ctx.fillRect(-24, -32, 48, 40);
    ctx.restore();

    // Crisp envelope outline
    ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.restore();
  }

  function render() {
    ctx.save();
    ctx.scale(dpr, dpr);

    const t = state.frozenTime !== null ? state.frozenTime : state.time;
    drawStarfield(t);

    const { cx, cy, r } = getGlobeMetrics();

    // 1. Atmospheric outer cyan-blue limb halo
    const halo = ctx.createRadialGradient(cx, cy, r * 0.92, cx, cy, r * 1.24);
    halo.addColorStop(0, "rgba(56, 189, 248, 0.45)");
    halo.addColorStop(0.5, "rgba(14, 165, 233, 0.16)");
    halo.addColorStop(1, "rgba(14, 165, 233, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.24, 0, Math.PI * 2);
    ctx.fill();

    // 2. Globe surface (clipped to circle)
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();

    // Deep radiant ocean gradient
    const oceanGrad = ctx.createRadialGradient(cx - r * 0.32, cy - r * 0.32, r * 0.08, cx, cy, r * 1.05);
    oceanGrad.addColorStop(0, "#1d78c8");
    oceanGrad.addColorStop(0.5, "#114b92");
    oceanGrad.addColorStop(1, "#092552");
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

    // Continents
    for (const poly of SUBDIVIDED_LANDS) {
      drawSpherePolygon(poly.pts, poly.fill, poly.stroke, cx, cy, r);
    }

    // Biome patches (deserts, snow)
    for (const patch of SUBDIVIDED_BIOMES) {
      drawSpherePolygon(patch.pts, patch.fill, null, cx, cy, r);
    }

    // Lat/Lon Graticule
    drawGraticule(cx, cy, r);

    // Drifting clouds
    drawClouds(cx, cy, r, t);

    // 3D Spherical shading (limb darkening + sunlit top-left)
    const shadeGrad = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.35, r * 0.15, cx, cy, r);
    shadeGrad.addColorStop(0, "rgba(255, 255, 255, 0.14)");
    shadeGrad.addColorStop(0.55, "rgba(0, 0, 0, 0)");
    shadeGrad.addColorStop(1, "rgba(3, 10, 28, 0.56)");
    ctx.fillStyle = shadeGrad;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

    // Inner atmospheric rim
    const rimGrad = ctx.createRadialGradient(cx, cy, r * 0.84, cx, cy, r);
    rimGrad.addColorStop(0, "rgba(56, 189, 248, 0)");
    rimGrad.addColorStop(1, "rgba(125, 211, 252, 0.42)");
    ctx.fillStyle = rimGrad;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

    ctx.restore(); // End globe clip

    // Crisp thin outer rim
    ctx.strokeStyle = "rgba(125, 211, 252, 0.45)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    // 3. Radar hint beacon (if Hint level 3 active)
    drawRadarBeacon(cx, cy, r, t);

    // 4. Country pins
    drawCountryPins(cx, cy, r, t);

    // 5. Flight arc & Hot-Air Balloon
    drawFlightArc(cx, cy, r);
    drawHotAirBalloon(cx, cy, r, t);

    // 6. Confetti
    drawConfetti();

    ctx.restore();
  }

  // =========================================================================
  // 13. MAIN ANIMATION LOOP
  // =========================================================================
  let lastTs = performance.now();

  function tick(now) {
    const dt = Math.min((now - lastTs) / 1000, 0.05);
    lastTs = now;

    if (state.frozenTime === null) {
      state.time += dt;

      // Keyboard spin
      const spinSpeed = 72 * dt;
      if (state.screen === "playing" && !state.discoveryOpen && !state.passportOpen) {
        if (state.keys["arrowleft"] || state.keys["a"]) {
          state.autoSpin = false;
          state.viewLon = normLon(state.viewLon - spinSpeed);
        }
        if (state.keys["arrowright"] || state.keys["d"]) {
          state.autoSpin = false;
          state.viewLon = normLon(state.viewLon + spinSpeed);
        }
        if (state.keys["arrowup"] || state.keys["w"]) {
          state.autoSpin = false;
          state.viewLat = clamp(state.viewLat + spinSpeed * 0.75, -72, 72);
        }
        if (state.keys["arrowdown"] || state.keys["s"]) {
          state.autoSpin = false;
          state.viewLat = clamp(state.viewLat - spinSpeed * 0.75, -72, 72);
        }
      }

      // Gentle auto-spin on title screen
      if (state.autoSpin && !state.isDragging && !state.flight) {
        state.viewLon = normLon(state.viewLon + 9 * dt);
      }

      // Drag inertia
      if (!state.isDragging && !state.flight) {
        state.viewLon = normLon(state.viewLon + state.velLon);
        state.viewLat = clamp(state.viewLat + state.velLat, -72, 72);
        state.velLon *= 0.91;
        state.velLat *= 0.91;
        if (Math.abs(state.velLon) < 0.01) state.velLon = 0;
        if (Math.abs(state.velLat) < 0.01) state.velLat = 0;
      }

      // Balloon flight progression + camera tracking
      if (state.flight) {
        state.flight.t += dt / state.flight.duration;
        const tClamped = clamp(state.flight.t, 0, 1);
        const cur = slerpLatLon(state.flight.from, state.flight.to, tClamped);
        state.balloonPos = cur;

        // Smoothly rotate globe to follow balloon
        const dLon = normLon(cur.lon - state.viewLon);
        const dLat = cur.lat - state.viewLat;
        state.viewLon = normLon(state.viewLon + dLon * Math.min(1, dt * 6));
        state.viewLat = clamp(state.viewLat + dLat * Math.min(1, dt * 6), -72, 72);

        if (state.flight.t >= 1) {
          const cb = state.flight.onArrive;
          state.flight = null;
          if (cb) cb();
        }
      }

      updateConfetti(dt);
    }

    render();
    requestAnimationFrame(tick);
  }

  // =========================================================================
  // 14. DETERMINISTIC SCREENSHOT HOOKS (?shot=)
  // =========================================================================
  function applyScreenshotHook() {
    const params = new URLSearchParams(window.location.search);
    const shot = params.get("shot");
    if (!shot) return false;

    state.frozenTime = 2.4;
    state.autoSpin = false;

    if (shot === "title") {
      state.screen = "title";
      state.viewLat = 24;
      state.viewLon = -12;
      state.balloonPos = { lat: 36, lon: -18 };
      state.stamped = new Set(["usa", "uk", "japan"]);
      state.score = 450;
      state.streak = 2;
      syncUI();
      render();
      return true;
    }

    if (shot === "globe") {
      state.screen = "playing";
      state.mode = "detective";
      state.stamped = new Set(["usa", "brazil", "uk", "egypt", "australia", "argentina"]);
      state.score = 840;
      state.streak = 3;
      state.caseNumber = 7;
      state.targetCountry = COUNTRY_BY_ID["japan"];
      state.clueVariant = 0;
      state.hintLevel = 1;
      state.currentCountryId = "india";
      state.flight = {
        from: { lat: 21.5, lon: 78.9 }, // India
        to: { lat: 36.2, lon: 138.2 },  // Japan
        t: 0.56,
        duration: 1.4,
        targetCountry: COUNTRY_BY_ID["japan"],
        onArrive: null
      };
      state.balloonPos = slerpLatLon(state.flight.from, state.flight.to, state.flight.t);
      state.viewLat = 28;
      state.viewLon = 108;
      syncUI();
      render();
      return true;
    }

    if (shot === "discovery") {
      state.screen = "playing";
      state.mode = "detective";
      state.stamped = new Set(["usa", "brazil", "uk", "egypt", "australia", "argentina", "japan"]);
      state.score = 990;
      state.streak = 4;
      state.caseNumber = 7;
      state.targetCountry = COUNTRY_BY_ID["japan"];
      state.currentCountryId = "japan";
      state.balloonPos = { lat: 36.2, lon: 138.2 };
      state.viewLat = 32;
      state.viewLon = 135;
      syncUI();
      spawnConfetti(90, true);
      openDiscoveryModal(COUNTRY_BY_ID["japan"], true, false);
      render();
      return true;
    }

    if (shot === "passport") {
      state.screen = "playing";
      state.mode = "detective";
      state.stamped = new Set([
        "usa", "canada", "brazil", "argentina",
        "uk", "italy", "egypt", "japan", "mongolia", "australia"
      ]);
      state.score = 1420;
      state.streak = 5;
      state.caseNumber = 11;
      state.targetCountry = COUNTRY_BY_ID["kenya"];
      state.viewLat = 15;
      state.viewLon = 25;
      syncUI();
      openPassport();
      render();
      return true;
    }

    return false;
  }

  // =========================================================================
  // 15. BOOTSTRAP
  // =========================================================================
  loadProgress();
  if (!applyScreenshotHook()) {
    pickNextCase();
    syncUI();
  }
  requestAnimationFrame(tick);
})();
