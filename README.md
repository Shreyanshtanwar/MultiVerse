# Multiverse Clash
A React + Vite web app to explore and compare character power levels from Anime, Marvel, and DC universes.

## Preview
- Anime, Marvel, and DC character galleries
- Character profile pages with stats
- Head-to-head comparison mode
- Dynamic themed navbar and custom hero visuals

## Tech Stack
- React
- Vite
- React Router DOM
- CSS (custom styling + animations)

## Features
- Universe-based browsing (`/`, `/marvel`, `/dc`)
- Character cards with image fallback support
- Character detail pages (`/character/:id`)
- Compare page (`/compare`) for side-by-side power comparison
- Route-aware navbar active styles

## Project Structure
```bash
src/
  components/
    Navbar.jsx
    CharacterCard.jsx
  pages/
    Anime.jsx
    Marvel.jsx
    DC.jsx
    Compare.jsx
    CharacterProfile.jsx
  data/
    animeData.js
    marvelData.js
    dcData.js
  App.jsx
  App.css
  main.jsx  
```

## Routes
- `/` -> Anime Universe
- `/marvel` -> Marvel Universe
- `/dc` -> DC Universe
- `/compare` -> Compare Characters
- `/character/:id` -> Character Profile

## Future Improvements
- Search and filter by power/series
- Sorting (highest power first, etc.)
- Better mobile responsiveness
- Dark/light theme toggle
- Persistent compare list

## Author
- Shreyansh Tanwar
- GitHub: [@Shreyanshtanwar](https://github.com/Shreyanshtanwar)
