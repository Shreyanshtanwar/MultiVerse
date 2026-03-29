export const dcCharacters = [
  {
    id: 101,
    name: "Batman",
    universe: "DC",
    image: "https://www.baltana.com/files/wallpapers-36/The-Batman-Desktop-Wallpaper-126616.jpg",
    power: 85,
    strength: 70,
    speed: 75,
    intelligence: 100,
    description: "The Dark Knight of Gotham, master strategist and detective."
  },
  {
    id: 102,
    name: "Superman",
    universe: "DC",
    image: "https://images4.alphacoders.com/138/thumb-1920-1385846.jpg",
    power: 100,
    strength: 100,
    speed: 95,
    intelligence: 85,
    description: "Man of Steel with immense strength and heat vision."
  },
  {
    id: 103,
    name: "Wonder Woman",
    universe: "DC",
    image: "https://c4.wallpaperflare.com/wallpaper/46/238/363/gal-gadot-wonder-woman-hd-wallpaper-preview.jpg",
    power: 95,
    strength: 95,
    speed: 85,
    intelligence: 90,
    description: "Amazonian warrior princess with divine powers."
  },
  {
    id: 104,
    name: "Flash",
    universe: "DC",
    image: "https://images.wallpapersden.com/image/download/flash-art_a2trZ2mUmZqaraWkpJRmbmdlrWZlbWU.jpg",
    power: 95,
    strength: 70,
    speed: 100,
    intelligence: 85,
    description: "Fastest man alive with access to the Speed Force."
  },
  {
    id: 105,
    name: "Aquaman",
    universe: "DC",
    image: "https://c4.wallpaperflare.com/wallpaper/905/1/271/movie-aquaman-jason-momoa-wallpaper-preview.jpg",
    power: 90,
    strength: 90,
    speed: 80,
    intelligence: 80,
    description: "King of Atlantis with control over the oceans."
  },
  {
    id: 106,
    name: "Cyborg",
    universe: "DC",
    image: "https://c4.wallpaperflare.com/wallpaper/561/386/371/movie-justice-league-2017-cyborg-dc-comics-dc-comics-wallpaper-preview.jpg",
    power: 88,
    strength: 85,
    speed: 75,
    intelligence: 90,
    description: "Half-human, half-machine with advanced tech abilities."
  },
  {
    id: 107,
    name: "Green Lantern",
    universe: "DC",
    image: "https://wallpapers.com/images/hd/green-lantern-in-planet-oa-ahwdoghr9b3gybpm.jpg",
    power: 93,
    strength: 80,
    speed: 85,
    intelligence: 85,
    description: "Wields a power ring fueled by willpower."
  },
  {
    id: 108,
    name: "Shazam",
    universe: "DC",
    image: "https://cdn.fondecranvip.com/2026/02/yDrwE1pu-fond-decran-Shazam-69.webp",
    power: 96,
    strength: 95,
    speed: 90,
    intelligence: 75,
    description: "Magic-powered hero with strength of gods."
  },
  {
    id: 109,
    name: "Joker",
    universe: "DC",
    image: "https://www.pixelstalk.net/wp-content/uploads/images6/Joker-Wallpaper-4K-Phoenix.jpg",
    power: 80,
    strength: 60,
    speed: 65,
    intelligence: 95,
    description: "Insane criminal mastermind and Batman’s greatest enemy."
  },
  {
    id: 110,
    name: "Harley Quinn",
    universe: "DC",
    image: "https://www.chromethemer.com/wallpapers/chromebook-wallpapers/images/960/harley-quinn-chromebook-wallpaper.jpg",
    power: 78,
    strength: 70,
    speed: 75,
    intelligence: 85,
    description: "Unpredictable fighter with acrobatic skills."
  },
  {
    id: 111,
    name: "Darkseid",
    universe: "DC",
    image: "https://images.wallpapersden.com/image/download/darkseid-dc-villain_bGdram2UmZqaraWkpJRobWllrWdma2U.jpg",
    power: 100,
    strength: 100,
    speed: 80,
    intelligence: 95,
    description: "God-like tyrant with Omega Beams."
  },
  {
    id: 112,
    name: "Lex Luthor",
    universe: "DC",
    image: "https://pbs.twimg.com/media/CD3JRprVEAEaurA.jpg",
    power: 85,
    strength: 65,
    speed: 60,
    intelligence: 100,
    description: "Genius billionaire and Superman’s greatest enemy."
  }
];

const dcEmojiMap = {
  "Batman": "🦇",
  "Superman": "🦸",
  "Wonder Woman": "🗡️",
  "Flash": "⚡",
  "Aquaman": "🌊",
  "Cyborg": "🦾",
  "Green Lantern": "💚",
  "Shazam": "⚡",
  "Joker": "🃏",
  "Harley Quinn": "🔨",
  "Darkseid": "🪨",
  "Lex Luthor": "🧠",
};

const dcData = dcCharacters.map((char) => ({
  id: char.id,
  name: char.name,
  series: "DC",
  power: char.power,
  emoji: dcEmojiMap[char.name] || "✨",
  barFrom: "#3b82f6",
  barTo: "#ef4444",
  bio: char.description,
  image: char.image,
  strength: char.strength,
  speed: char.speed,
  intelligence: char.intelligence,
}));

export default dcData;
