export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  rating: number;
  reviews: number;
  badge?: string;
  desc: string;
  colors: string[];
  sizes?: string[];
  image: string;
}

export interface Game {
  id: string;
  title: string;
  genre: string;
  emoji: string;
  color: string;
  diff: string;
  players: string;
  desc: string;
  status: "play" | "soon";
}

export interface Content {
  id: number;
  title: string;
  type: "Movie" | "TV Show" | "Anime";
  year: number;
  genre: string;
  rating: number;
  duration: string;
  bgGrad: string;
  accentColor: string;
  desc: string;
}

export const products: Product[] = [
  { id: 1, name: "Quantum ANC Headphones", price: 299, originalPrice: 399, category: "Electronics", rating: 4.8, reviews: 2341, badge: "Best Seller", desc: "Premium noise-cancelling headphones with 30-hour battery life and studio-quality sound. Features adaptive EQ, seamless multi-device switching, and a foldable design for portability.", colors: ["#1a1a1a", "#f0f0e8", "#1e3a5f"], image: "https://picsum.photos/seed/nexhp01/400/300" },
  { id: 2, name: "Apex Pro Smart Watch", price: 449, originalPrice: 499, category: "Electronics", rating: 4.9, reviews: 1876, badge: "New", desc: "Advanced health tracking with 7-day battery, AMOLED always-on display, ECG monitor, and 100+ workout modes.", colors: ["#2a2a2a", "#c8a96e", "#1a2a3a"], image: "https://picsum.photos/seed/nexwt02/400/300" },
  { id: 3, name: "Storm MX Keyboard", price: 159, category: "Electronics", rating: 4.7, reviews: 987, desc: "Mechanical keyboard with custom hot-swap switches, per-key RGB lighting, aluminum chassis, and PBT keycaps.", colors: ["#1a1a1a", "#2a2a2a"], image: "https://picsum.photos/seed/nexkb03/400/300" },
  { id: 4, name: "AirPod Max Buds", price: 179, originalPrice: 229, category: "Electronics", rating: 4.6, reviews: 3412, badge: "Sale", desc: "True wireless earbuds with spatial audio, adaptive ANC, and 24h total battery with wireless charging case.", colors: ["#1a1a1a", "#f5f5f5", "#c8a96e"], image: "https://picsum.photos/seed/nexeb04/400/300" },
  { id: 5, name: "Obsidian Leather Jacket", price: 349, category: "Clothing", rating: 4.9, reviews: 543, badge: "Premium", desc: "Full-grain leather jacket with a classic silhouette. Lined with premium suede for ultimate comfort.", colors: ["#1a1a1a", "#5c3d2e", "#1a2040"], sizes: ["XS","S","M","L","XL"], image: "https://picsum.photos/seed/nexjk05/400/300" },
  { id: 6, name: "Urban Fleece Hoodie", price: 89, category: "Clothing", rating: 4.5, reviews: 2107, desc: "400gsm heavyweight French terry cotton hoodie. Pre-shrunk, garment-dyed for a lived-in feel.", colors: ["#2a2a2a", "#3d3d3d", "#1a2040", "#2d4a2a"], sizes: ["XS","S","M","L","XL","XXL"], image: "https://picsum.photos/seed/nexhd06/400/300" },
  { id: 7, name: "Zero-G Runners", price: 229, originalPrice: 279, category: "Clothing", rating: 4.7, reviews: 1654, badge: "Sale", desc: "Ultra-lightweight running shoes with embedded carbon plate and responsive nitrogen-infused foam.", colors: ["#1a1a1a", "#f5f5f5", "#0a3a2a"], sizes: ["6","7","8","9","10","11","12"], image: "https://picsum.photos/seed/nexsh07/400/300" },
  { id: 8, name: "Vertex Slim Backpack", price: 189, category: "Accessories", rating: 4.8, reviews: 876, desc: "Minimalist 20L daypack with dedicated 16\" laptop sleeve, TSA-friendly compartment, and waterproof 900D exterior.", colors: ["#1a1a1a", "#2a3a2a", "#2a2a3a"], image: "https://picsum.photos/seed/nexbp08/400/300" },
  { id: 9, name: "Gradient Shield Shades", price: 249, originalPrice: 299, category: "Accessories", rating: 4.6, reviews: 423, badge: "Sale", desc: "Polarized titanium frames with UV400 photochromic gradient lenses. Feather-light at 19g.", colors: ["#1a1a1a", "#2c1a0a", "#1a1a2a"], image: "https://picsum.photos/seed/nexsg09/400/300" },
  { id: 10, name: "Slim Bifold Wallet", price: 79, category: "Accessories", rating: 4.7, reviews: 1243, desc: "Full-grain vegetable-tanned leather bifold with RFID-blocking lining. 8mm slim profile.", colors: ["#2c1a0a", "#1a1a1a", "#4a3728"], image: "https://picsum.photos/seed/nexwl10/400/300" },
  { id: 11, name: "Arc Marble Floor Lamp", price: 299, category: "Home", rating: 4.8, reviews: 632, desc: "Weighted marble base arc floor lamp with adjustable color temperature (2700K–6500K), smart dimming.", colors: ["#f0f0e8", "#2a2a2a"], image: "https://picsum.photos/seed/nexlp11/400/300" },
  { id: 12, name: "Lumbar Mesh Chair", price: 549, originalPrice: 699, category: "Home", rating: 4.9, reviews: 987, badge: "Sale", desc: "Ergonomic task chair with breathable 3D mesh back, 4D armrests, adjustable lumbar support.", colors: ["#1a1a1a", "#2a2a2a", "#1a3a2a"], image: "https://picsum.photos/seed/nexch12/400/300" },
];

export const games: Game[] = [
  { id: "snake", title: "Neon Snake", genre: "Arcade", emoji: "🐍", color: "#9333ea", diff: "Medium", players: "1 Player", desc: "Grow your serpent, eat the glowing orbs, and avoid walls. How long can you survive?", status: "play" },
  { id: "memory", title: "Memory Matrix", genre: "Puzzle", emoji: "🧩", color: "#00d4a8", diff: "Easy", players: "1 Player", desc: "Flip cards to find matching pairs. Test your memory and beat your best time.", status: "play" },
  { id: "2048", title: "Grid 2048", genre: "Strategy", emoji: "🔢", color: "#f59e0b", diff: "Hard", players: "1 Player", desc: "Slide and merge tiles to reach the legendary 2048 tile. Simple rules, deep strategy.", status: "play" },
  { id: "bua", title: "Bua Pool", genre: "strategy", emoji: "📝", color: "#ec4879", diff: "Variable", players: "1-4 Players", desc: "A strategic 15-ball pool game with unique point values. First to clear wins!", status: "play"},
  { id: "dash", title: "Pixel Dash", genre: "Platformer", emoji: "🏃", color: "#ef4444", diff: "Hard", players: "1-2 Players", desc: "Run, jump, and dash through procedurally generated worlds.", status: "soon" },
  { id: "stars", title: "Star Command", genre: "Shooter", emoji: "🚀", color: "#3b82f6", diff: "Medium", players: "1-2 Players", desc: "Defend the galaxy from waves of alien invaders in this classic shoot-em-up reimagined.", status: "soon" },
  { id: "word", title: "Word Forge", genre: "Word", emoji: "📝", color: "#ec4899", diff: "Variable", players: "1 Player", desc: "Discover hidden words, chain letters, and challenge your vocabulary in this word puzzler.", status: "soon" },
  { id: "assault", title: "assault Forge", genre: "strategy", emoji: "📝", color: "#ec1899", diff: "Variable", players: "1-2 Player", desc: "Discover hidden words, chain letters, and challenge your vocabulary in this word puzzler.", status: "soon" },
  { id: "baseball", title: "Baseball", genre: "arcade", emoji: "📝", color: "#ec4819", diff: "Variable", players: "2 Player", desc: "Discover hidden words, chain letters, and challenge your vocabulary in this word puzzler.", status: "soon" },
  { id: "chess", title: "Chess", genre: "Strategy", emoji: "📝", color: "#ec4899", diff: "Variable", players: "2 Player", desc: "Discover hidden words, chain letters, and challenge your vocabulary in this word puzzler.", status: "soon" },
  { id: "football", title: "Football", genre: "arcade", emoji: "📝", color: "#ec9899", diff: "Variable", players: "2 Player", desc: "Discover hidden words, chain letters, and challenge your vocabulary in this word puzzler.", status: "soon" },
  { id: "horseRacing", title: "Horse Racing", genre: "strategy", emoji: "📝", color: "#ec4899", diff: "Variable", players: "1-4 Player", desc: "Discover hidden words, chain letters, and challenge your vocabulary in this word puzzler.", status: "soon" },
  { id: "ludo", title: "Ludo", genre: "strategy", emoji: "📝", color: "#ec2899", diff: "Variable", players: "1-4 Player", desc: "Discover hidden words, chain letters, and challenge your vocabulary in this word puzzler.", status: "soon" },
  { id: "majokers", title: "Majokers", genre: "arcade", emoji: "📝", color: "#ec6899", diff: "Variable", players: "1-4 Player", desc: "Discover hidden words, chain letters, and challenge your vocabulary in this word puzzler.", status: "soon" },
  { id: "racing", title: "Racers", genre: "Word", emoji: "📝", color: "#ec5899", diff: "Variable", players: "2 Player", desc: "Discover hidden words, chain letters, and challenge your vocabulary in this word puzzler.", status: "soon" },
  { id: "dart", title: "Dart", genre: "shooter", emoji: "📝", color: "#ec3899", diff: "Variable", players: "1 Player", desc: "Discover hidden words, chain letters, and challenge your vocabulary in this word puzzler.", status: "soon" }
];

export const contents: Content[] = [
  { id: 1, title: "Stellar Drift", type: "Movie", year: 2024, genre: "Sci-Fi", rating: 8.9, duration: "2h 18m", bgGrad: "linear-gradient(135deg,#0a1535 0%,#1a2a4a 100%)", accentColor: "#3b82f6", desc: "When a lone pilot discovers an ancient signal from the edge of the galaxy, she must choose between returning home and unraveling a mystery that could reshape humanity's understanding of the cosmos." },
  { id: 2, title: "The Last Algorithm", type: "Movie", year: 2024, genre: "Thriller", rating: 8.4, duration: "1h 52m", bgGrad: "linear-gradient(135deg,#1a0a0a 0%,#2a1515 100%)", accentColor: "#ef4444", desc: "A brilliant AI researcher goes rogue after uncovering a conspiracy buried deep within the world's most powerful neural network." },
  { id: 3, title: "Midnight Protocol", type: "Movie", year: 2023, genre: "Action", rating: 8.2, duration: "2h 3m", bgGrad: "linear-gradient(135deg,#1a0f0a 0%,#2a1a0f 100%)", accentColor: "#f59e0b", desc: "A covert operative must infiltrate a heavily-armed compound and recover a stolen bioweapon before dawn." },
  { id: 4, title: "Echoes of Forever", type: "Movie", year: 2024, genre: "Drama", rating: 7.8, duration: "1h 44m", bgGrad: "linear-gradient(135deg,#0a0a1a 0%,#1a1a2a 100%)", accentColor: "#a78bfa", desc: "A grieving composer finds unexpected connection through a collection of letters left by her late grandmother." },
  { id: 5, title: "Neon Requiem", type: "Movie", year: 2023, genre: "Neo-Noir", rating: 8.6, duration: "2h 11m", bgGrad: "linear-gradient(135deg,#0a0a12 0%,#14141e 100%)", accentColor: "#ec4899", desc: "In a rain-soaked cyberpunk metropolis, a disgraced detective takes one last case that drags him into the city's most dangerous secrets." },
  { id: 6, title: "Project Omega", type: "Movie", year: 2024, genre: "Sci-Fi", rating: 7.9, duration: "2h 25m", bgGrad: "linear-gradient(135deg,#0a1520 0%,#1a2530 100%)", accentColor: "#00d4a8", desc: "Earth's last defense force must destroy a dimension-warping weapon before it tears reality apart." },
  { id: 7, title: "Dark Cascade", type: "TV Show", year: 2024, genre: "Thriller", rating: 9.1, duration: "8 Episodes", bgGrad: "linear-gradient(135deg,#1a0a0a 0%,#200f0f 100%)", accentColor: "#ef4444", desc: "A small coastal town is upended when a series of mysterious disappearances reveal a decades-old conspiracy." },
  { id: 8, title: "The Architect's Code", type: "TV Show", year: 2024, genre: "Mystery", rating: 8.7, duration: "6 Episodes", bgGrad: "linear-gradient(135deg,#0a1220 0%,#101e30 100%)", accentColor: "#60a5fa", desc: "A forensic architect investigates impossible crimes that defy the laws of physics." },
  { id: 9, title: "Fractured Sky", type: "TV Show", year: 2023, genre: "Sci-Fi", rating: 8.3, duration: "10 Episodes", bgGrad: "linear-gradient(135deg,#0a1530 0%,#0f1e40 100%)", accentColor: "#818cf8", desc: "After a catastrophic event splits Earth into parallel realities, survivors must navigate shifting worlds." },
  { id: 10, title: "Quantum Drift", type: "TV Show", year: 2024, genre: "Drama", rating: 8.0, duration: "12 Episodes", bgGrad: "linear-gradient(135deg,#0a0a20 0%,#141428 100%)", accentColor: "#9333ea", desc: "A quantum physicist trapped in a recursive time loop must relive the worst day of her life — changing one detail at a time." },
  { id: 11, title: "Blade Protocol", type: "Anime", year: 2024, genre: "Action", rating: 9.0, duration: "24 Episodes", bgGrad: "linear-gradient(135deg,#1a0a0a 0%,#2a0f0f 100%)", accentColor: "#f43f5e", desc: "In a dystopia ruled by mega-corporations, a disgraced samurai wages a one-man war against the machine." },
  { id: 12, title: "Celestial Forge", type: "Anime", year: 2023, genre: "Fantasy", rating: 8.5, duration: "13 Episodes", bgGrad: "linear-gradient(135deg,#1a0a2a 0%,#2a1a3a 100%)", accentColor: "#c084fc", desc: "A young blacksmith discovers she can forge weapons imbued with the souls of ancient gods." },
];

export const featured: Content[] = [contents[0], contents[6], contents[10]];
