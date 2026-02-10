// data/deck.ts
import { ActionCard, ActionType } from "../types";
import { v4 as uuidv4 } from "uuid"; // You'll need to install uuid: npm install uuid @types/uuid

interface CardDefinition {
  defId: string;
  name: string;
  type: ActionType;
  description: string;
  flavorText: string;
  count: number; // How many of this card are in the deck
}

const CARD_DEFINITIONS: CardDefinition[] = [
  // --- The Danger ---
  {
    defId: "main-stage",
    name: "The Main Stage",
    type: "MAIN_STAGE",
    description:
      "IMMEDIATE ACTION. Triggers the Voting Phase. You are the Challenge Winner.",
    flavorText: "The time has come... for you to vote for who should go home.",
    count: 6, // Variable based on player count usually, but fixed for this demo
  },

  // --- The Resources ---
  {
    defId: "lipstick",
    name: "Lipstick",
    type: "LIPSTICK",
    description:
      "REQUIRED TO VOTE. Keep hidden. Must be used during Main Stage.",
    flavorText: "Who are you choosing to get the chop?",
    count: 10, // 1 per player dealt at start + 4 extras in deck
  },

  // --- Defense ---
  {
    defId: "immunity",
    name: "Golden Chocolate Bar",
    type: "IMMUNITY",
    description:
      "Play AFTER votes are cast but BEFORE reveal. Negates all votes against you.",
    flavorText: "It's chocolate. (Wait... it's gold!)",
    count: 4,
  },
  {
    defId: "negate",
    name: "Not Today, Satan",
    type: "NEGATE",
    description: "Play anytime to STOP an action card played against you.",
    flavorText: "Not today, not tomorrow, not ever.",
    count: 7,
  },

  // --- Aggression ---
  {
    defId: "trap",
    name: "The Library Is Open",
    type: "TRAP_STEAL",
    description: "Place in front of a rival. Steal the NEXT card they draw.",
    flavorText: "Because reading is what? Fundamental!",
    count: 3,
  },
  {
    defId: "steal",
    name: "Go Back To Party City",
    type: "STEAL_RANDOM",
    description: "Steal 1 random card from another player's hand.",
    flavorText: "Where you belong!",
    count: 4,
  },

  // --- Strategy ---
  {
    defId: "skip",
    name: "I'd Like To Keep It On",
    type: "SKIP",
    description: "End your turn immediately without drawing a card.",
    flavorText: "This is just too much emotion for safe.",
    count: 4,
  },
  {
    defId: "peek",
    name: "The Edit",
    type: "PEEK",
    description: "Secretly view the top 3 cards of the deck.",
    flavorText: "Oh, y'all wanted a twist?",
    count: 4,
  },
  {
    defId: "extra-vote",
    name: "Shady Edit",
    type: "EXTRA_VOTE",
    description: "Play with your Lipstick. Counts as 2 votes.",
    flavorText: "*Rattle Snake Sound*",
    count: 2,
  },
  {
    defId: "steal-vote",
    name: "Producer Meddling",
    type: "STEAL_VOTE",
    description: "Play before voting. Steal another player's Lipstick.",
    flavorText: "I think we need to stir the pot.",
    count: 2,
  },

  // --- Mini Games ---
  {
    defId: "match",
    name: "Reading Challenge",
    type: "MINI_GAME_MATCH",
    description:
      "Pick 2 players. If you match fingers (1-3) with exactly one, you both steal from the third.",
    flavorText: "In the great tradition of Paris Is Burning...",
    count: 3,
  },
  {
    defId: "duel",
    name: "Snatch Game",
    type: "MINI_GAME_DUEL",
    description: "Rock Paper Scissors against a player. Winner steals 2 cards.",
    flavorText: "Make me laugh!",
    count: 3,
  },
];

export const generateDeck = (): ActionCard[] => {
  const deck: ActionCard[] = [];

  CARD_DEFINITIONS.forEach((def) => {
    for (let i = 0; i < def.count; i++) {
      deck.push({
        id: uuidv4(), // Unique ID for state tracking
        defId: def.defId,
        name: def.name,
        type: def.type,
        description: def.description,
        flavorText: def.flavorText,
      });
    }
  });

  return shuffle(deck);
};

// Fisher-Yates Shuffle Helper
function shuffle<T>(array: T[]): T[] {
  let currentIndex = array.length,
    randomIndex: number;

  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }

  return array;
}
