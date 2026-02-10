// src/types/index.ts

// --- Enums & Unions ---

export type House =
  | "COMEDY"
  | "GLAMOUR"
  | "VILLAINS"
  | "CUNT"
  | "ODDITIES"
  | "ASSASSINS";

export type ActionType =
  | "MAIN_STAGE" // Triggers Voting (Tribal Council)
  | "LIPSTICK" // Required to vote (Vote Card)
  | "IMMUNITY" // Golden Chocolate Bar
  | "NEGATE" // Not Today Satan (Nope)
  | "STEAL_RANDOM" // Go Back to Party City (Steal)
  | "TRAP_STEAL" // The Library Is Open (Camp Raid)
  | "SKIP" // Keep It On (Skip Turn)
  | "PEEK" // The Edit (See The Future)
  | "EXTRA_VOTE" // Shady Edit (Double Vote)
  | "STEAL_VOTE" // Producer Meddling (Control Vote)
  | "MINI_GAME_MATCH" // Reading Challenge (Power Pair)
  | "MINI_GAME_DUEL"; // Snatch Game (Rock Paper Scissors)

export type GamePhase =
  | "SETUP"
  | "SELECTION"
  | "READING" // Start of turn: Steal a card
  | "SLAYING" // Mid turn: Play a card (optional)
  | "DRAWING" // End of turn: Draw a card
  | "VOTING" // Main Stage event
  | "GAME_OVER";

// --- Card Interfaces ---

export interface QueenCard {
  id: string;
  name: string;
  house: House;
  activeQuote: string;
  sashayQuote: string;
  image: string; // Path to asset
  isEliminated: boolean;
}

export interface ActionCard {
  id: string; // Unique ID for every single card instance in the deck
  defId: string; // Definition ID (e.g., 'lipstick', 'immunity') to group types
  name: string;
  type: ActionType;
  description: string;
  flavorText?: string;
}

// --- Player & Game Interfaces ---

export interface Player {
  id: string;
  name: string;
  isHuman: boolean;
  house: House;
  hand: ActionCard[];
  queens: QueenCard[];
  isEliminated: boolean;
  isImmune?: boolean; // <--- ADDED: Immunity flag
}

export interface Vote {
  voterId: string;
  targetId: string;
  count: number; // Usually 1, but 2 if 'Shady Edit' is played
}

export interface GameState {
  players: Player[];
  deck: ActionCard[];
  discardPile: ActionCard[];
  currentTurnIndex: number; // Index of the player in the players array
  phase: GamePhase;

  // Voting State
  activeMainStagePlayerId: string | null; // Who drew the Main Stage card
  votes: Vote[];

  // Stacking/Traps
  traps: Record<string, boolean>; // e.g., { 'playerId': true } if 'Library Is Open' is active on them

  // UI State
  viewingCards: ActionCard[] | null; // <--- ADDED: For 'The Edit' (Peek)
}
