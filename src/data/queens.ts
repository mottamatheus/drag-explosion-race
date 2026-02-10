// data/queens.ts
import { QueenCard, House } from "../types";

export const QUEENS_DATA: Omit<QueenCard, "id" | "isEliminated">[] = [
  // 1. House of Comedy (Yellow)
  {
    name: "Bianca Del Rio",
    house: "COMEDY",
    activeQuote: "Need help packing? Beat it, Queen.",
    sashayQuote: "Baloney!",
    image: "/assets/queens/bianca.jpg",
  },
  {
    name: "Bob The Drag Queen",
    house: "COMEDY",
    activeQuote: "Walk into the room purse first!",
    sashayQuote: "Well... this is wild.",
    image: "/assets/queens/bob.jpg",
  },

  // 2. House of Glamour (Pink)
  {
    name: "Trixie Mattel",
    house: "GLAMOUR",
    activeQuote: "Oh honey! Thaaaaat's a lot of emotion for safe.",
    sashayQuote: "The pink one is so terrified.",
    image: "/assets/queens/trixie.jpg",
  },
  {
    name: "Sasha Colby",
    house: "GLAMOUR",
    activeQuote: "I am your favorite drag queen's favorite drag queen.",
    sashayQuote: "God is a woman, but she’s busy right now.",
    image: "/assets/queens/sasha.jpg",
  },

  // 3. House of Villains (Black)
  {
    name: "Phi Phi O'Hara",
    house: "VILLAINS",
    activeQuote: "Go back to Party City where you belong!",
    sashayQuote: "I said I felt!",
    image: "/assets/queens/phiphi.jpg",
  },
  {
    name: "Mistress Isabelle Brooks",
    house: "VILLAINS",
    activeQuote: "I’m in my era. My villain era? Maybe.",
    sashayQuote: "Drag delusion is a sickness... and I'm sick.",
    image: "/assets/queens/mistress.jpg",
  },

  // 4. House of C.U.N.T. (Purple)
  {
    name: "Alaska",
    house: "CUNT",
    activeQuote: "Hieeeee!",
    sashayQuote: "Anus.",
    image: "/assets/queens/alaska.jpg",
  },
  {
    name: "Shea Couleé",
    house: "CUNT",
    activeQuote: "I didn't come to play, I came to slay.",
    sashayQuote: "Look at the edges... they are snatched.",
    image: "/assets/queens/shea.jpg",
  },

  // 5. House of Oddities (Green)
  {
    name: "Yvie Oddly",
    house: "ODDITIES",
    activeQuote: "Huehuehue!",
    sashayQuote: "Oddly enough, I'm out.",
    image: "/assets/queens/yvie.jpg",
  },
  {
    name: "Willow Pill",
    house: "ODDITIES",
    activeQuote: "I love a little bit of chaos.",
    sashayQuote: "Where am I?",
    image: "/assets/queens/willow.jpg",
  },

  // 6. House of Lip Sync Assassins (Red)
  {
    name: "Alyssa Edwards",
    house: "ASSASSINS",
    activeQuote: "[Tongue Pop] Back rolls?!",
    sashayQuote: "Rigga Morris, girl!",
    image: "/assets/queens/alyssa.jpg",
  },
  {
    name: "Kennedy Davenport",
    house: "ASSASSINS",
    activeQuote: "F**k my drag, right?",
    sashayQuote: "But I'm beautiful!",
    image: "/assets/queens/kennedy.jpg",
  },
];
