export const marvelCharacters = [
  {
    id: 201,
    name: "Iron Man",
    universe: "Marvel",
    image: "https://www.baltana.com/files/wallpapers-26/Iron-Man-4K-High-Definition-Wallpaper-83209.jpg",
    power: 90,
    strength: 75,
    speed: 80,
    intelligence: 100,
    description: "Genius billionaire with advanced armored suit."
  },
  {
    id: 202,
    name: "Captain America",
    universe: "Marvel",
    image: "https://images.hdqwalls.com/wallpapers/captain-america-infinity-war-4k-0c.jpg",
    power: 85,
    strength: 85,
    speed: 80,
    intelligence: 85,
    description: "Super soldier with unmatched leadership and shield skills."
  },
  {
    id: 203,
    name: "Thor",
    universe: "Marvel",
    image: "https://images7.alphacoders.com/973/973877.jpg",
    power: 98,
    strength: 100,
    speed: 85,
    intelligence: 80,
    description: "God of Thunder wielding Mjolnir and Stormbreaker."
  },
  {
    id: 204,
    name: "Hulk",
    universe: "Marvel",
    image: "https://images.wallpapersden.com/image/download/angry-hulk-4k_bWxoamyUmZqaraWkpJRobWllrWdma2U.jpg",
    power: 100,
    strength: 100,
    speed: 70,
    intelligence: 70,
    description: "Green giant with limitless strength."
  },
  {
    id: 205,
    name: "Spider-Man",
    universe: "Marvel",
    image: "https://wallpapers-clan.com/wp-content/uploads/2024/07/spiderman-red-background-desktop-wallpaper-cover.jpg",
    power: 88,
    strength: 85,
    speed: 95,
    intelligence: 90,
    description: "Friendly neighborhood hero with spider-sense."
  },
  {
    id: 206,
    name: "Doctor Strange",
    universe: "Marvel",
    image: "https://images7.alphacoders.com/994/thumb-1920-994433.jpg",
    power: 97,
    strength: 70,
    speed: 75,
    intelligence: 95,
    description: "Master of mystic arts and time manipulation."
  },
  {
    id: 207,
    name: "Black Panther",
    universe: "Marvel",
    image: "https://4kwallpapers.com/images/wallpapers/black-panther-2560x1440-13195.jpg",
    power: 90,
    strength: 85,
    speed: 85,
    intelligence: 90,
    description: "King of Wakanda with enhanced abilities and vibranium suit."
  },
  {
    id: 208,
    name: "Scarlet Witch",
    universe: "Marvel",
    image: "https://images.wallpapersden.com/image/download/scarlet-witch-wanda-vision-full-power_bGtrbWmUmZqaraWkpJRqZmdlrWdtbWU.jpg",
    power: 100,
    strength: 70,
    speed: 75,
    intelligence: 95,
    description: "Reality-warping sorceress with chaos magic."
  },
  {
    id: 209,
    name: "Deadpool",
    universe: "Marvel",
    image: "https://i.pinimg.com/736x/bc/fb/fc/bcfbfc12ff4ae8a43926cdf08e403560.jpg",
    power: 85,
    strength: 80,
    speed: 85,
    intelligence: 85,
    description: "Regenerating anti-hero with insane humor."
  },
  {
    id: 210,
    name: "Wolverine",
    universe: "Marvel",
    image: "https://i.pinimg.com/736x/2b/a8/0b/2ba80b7f366e8a0d8c576331067c3458.jpg",
    power: 88,
    strength: 85,
    speed: 80,
    intelligence: 75,
    description: "Mutant with adamantium claws and healing factor."
  },
  {
    id: 211,
    name: "Thanos",
    universe: "Marvel",
    image: "https://wallpapers.com/images/hd/thanos-4k-digital-zgqanq4vmx7vdmug.jpg",
    power: 100,
    strength: 100,
    speed: 80,
    intelligence: 95,
    description: "Mad Titan seeking balance with Infinity Stones."
  },
  {
    id: 212,
    name: "Loki",
    universe: "Marvel",
    image: "https://cdn.fondecranvip.com/2025/07/xIteH5L3-fond-decran-Loki-75.webp",
    power: 92,
    strength: 75,
    speed: 80,
    intelligence: 100,
    description: "God of Mischief with illusion and magic powers."
  }
];

const marvelEmojiMap = {
  "Iron Man": "🤖",
  "Captain America": "🛡️",
  "Thor": "🔨",
  "Hulk": "💚",
  "Spider-Man": "🕷️",
  "Doctor Strange": "🔮",
  "Black Panther": "🐾",
  "Scarlet Witch": "🟥",
  "Deadpool": "🗡️",
  "Wolverine": "🐺",
  "Thanos": "🪐",
  "Loki": "🟢",
};

const marvelData = marvelCharacters.map((char) => ({
  id: char.id,
  name: char.name,
  series: "Marvel",
  power: char.power,
  emoji: marvelEmojiMap[char.name] || "✨",
  barFrom: "#ef4444",
  barTo: "#f59e0b",
  bio: char.description,
  image: char.image,
  strength: char.strength,
  speed: char.speed,
  intelligence: char.intelligence,
}));

export default marvelData;
