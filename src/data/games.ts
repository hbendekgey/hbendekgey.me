export interface Game {
  name: string;
  /** Path under /public */
  image: string;
  /** BoardGameGeek weight */
  complexity: string;
  /** Favorite count, followed by all counts I enjoy in parentheses */
  players: string;
  tags: string[];
}

export interface GameSection {
  /** Anchor id, linked from the nav */
  id: string;
  /** Short label for the nav */
  navLabel: string;
  title: string;
  /** Tailwind background class for the section header (write it out in full so Tailwind sees it) */
  color: string;
  games: Game[];
}

export const sections: GameSection[] = [
  {
    id: "light",
    navLabel: "Lighter",
    title: "Lighter Games",
    color: "bg-blue-300",
    games: [
      // { name: "Onitama", image: "/images/games/onitama.png", complexity: "1.65", players: "2", tags: ["Capture the King", "Modular Setup"] },
      // { name: "7 Wonders: Duel", image: "/images/games/7_wonders_duel.jpg", complexity: "2.23", players: "2", tags: ["Drafting", "Engine Building", "Historical"] },
      // { name: "Castles of Mad King Ludwig", image: "/images/games/castles.png", complexity: "2.65", players: "4 (2-4)", tags: ["Price Setting", "Tile Placement", "Hilarious Architecture"] },
      // { name: "Betrayal at House on the Hill", image: "/images/games/betrayal.jpg", complexity: "2.33", players: "5 (4-6)", tags: ["One v Many", "Storytelling", "Spooky"] },
      { name: "Azul", image: "/images/games/azul.jpeg", complexity: "1.76", players: "2 (2-4)", tags: ["Drafting", "Pattern Building", "Abstract"] },
      { name: "Dominion", image: "/images/games/dominion.jpg", complexity: "2.41", players: "3 (2-4)", tags: ["Engine Building", "Deck Building", "Modular Setup"] },
      { name: "7 Wonders", image: "/images/games/7_wonders.jpg", complexity: "2.32", players: "4-5 (3-6)", tags: ["Drafting", "Engine Building", "Historical"] },
      { name: "Colt Express", image: "/images/games/colt.jpg", complexity: "1.83", players: "5 (4-6)", tags: ["Take That!", "Action Queuing", "Train Robbing"] },
    ],
  },
  {
    id: "heavy",
    navLabel: "Heavier",
    title: "Heavier Games",
    color: "bg-red-300",
    games: [
      { name: "Old King's Crown", image: "/images/games/okc.png", complexity: "3.72", players: "3 (2-4)", tags: ["Asymmetric", "Lane Battler", "Bluffing"] },
      { name: "Arcs", image: "/images/games/arcs.png", complexity: "3.39", players: "3 (3-4)", tags: ["Wargame", "Trick-Taking", "Space Opera"] },
      { name: "Root", image: "/images/games/root.jpg", complexity: "3.80", players: "4 (3-5)", tags: ["Wargame", "Asymmetric", "Alliances", "So Cute"] },
      { name: "Oath", image: "/images/games/oath.jpg", complexity: "4.12", players: "4 (3-5)", tags: ["Narrative-Driven", "Alliances", "Legacy", "Fantasy"] },
  //   ],
  // },
  // {
  //   id: "collabSocial",
  //   navLabel: "CollaborativeSocial",
  //   title: "Heavier Games (Collaborative + Social)", // + Eternal Decks
  //   color: "bg-red-300",
  //   games: [
      { name: "Spirit Island", image: "/images/games/spirit_island.jpg", complexity: "4.06", players: "2 (2-4)", tags: ["Cooperative", "Asymmetric", "Anti-Colonization"] },
      { name: "Blood on the Clocktower", image: "/images/games/blood.jpg", complexity: "3.01", players: "10-13 (8-16)", tags: ["Social Deduction", "Modular Setup"] },
    ],
  },
  {
    id: "historical",
    navLabel: "Historical",
    title: "Historical Games \n (Also Heavy)",
    color: "bg-orange-300",
    games: [
      // { name: "Chicago 68", image: "/images/games/chicago.png", complexity: "3.25", players: "2, 4 (2-4)", tags: ["Wargame", "Asymmetric"] },
      { name: "Molly House", image: "/images/games/mollyhouse.jpg", complexity: "3.66", players: "4 (2-5)", tags: ["Push-Your-Luck", "Bluffing", "Semi-Cooperative"] },
      { name: "Pax Pamir", image: "/images/games/pax_pamir.jpg", complexity: "3.85", players: "4 (3-5)", tags: ["Direct Conflict", "Alliances"] },
      { name: "John Company", image: "/images/games/john_company.jpg", complexity: "4.44", players: "5 (4-5)", tags: ["Push-Your-Luck", "Negotiations", "Semi-Cooperative"] },
    ],
  },
  {
    id: "party",
    navLabel: "Party",
    title: "Party Games",
    color: "bg-green-300",
    games: [
      { name: "Decrypto", image: "/images/games/decrypto.jpg", complexity: "1.81", players: "6 (4-8)", tags: ["Clue Master"] },
      { name: "One Night Ultimate Werewolf", image: "/images/games/one_night.png", complexity: "1.39", players: "7 (5-10)", tags: ["Social Deduction", "Lightning Rounds"] },
      { name: "Good Cop Bad Cop", image: "/images/games/good_cop.jpg", complexity: "1.25", players: "8 (6-8)", tags: ["Hidden Teams", "Take That!"] },
      { name: "Two Rooms and a Boom", image: "/images/games/two_rooms.jpg", complexity: "1.46", players: "14 (10+)", tags: ["Social Deduction", "Lightning Rounds"] },
    ],
  },
];
