// src/store/gameStore.ts
import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";
import { GameState, Player, House, QueenCard } from "../types";
import { generateDeck } from "../data/deck";
import { QUEENS_DATA } from "../data/queens";

// --- Constants ---
const HUMAN_PLAYER_ID = "player-human";
const INITIAL_HAND_SIZE = 3;

// --- Helper: Shuffle Array ---
function shuffle<T>(array: T[]): T[] {
  let currentIndex = array.length,
    randomIndex;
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

// --- Store Interface ---
interface GameStore extends GameState {
  initializeGame: () => void;
  selectHouse: (house: House, playerCount?: number) => void;

  startTurn: () => void;
  stealCard: (targetPlayerId: string) => void;
  playCard: (cardId: string, targetPlayerId?: string) => void;
  passTurn: () => void;
  drawCard: () => void;
  castVote: (voterId: string, targetPlayerId: string) => void;
  resolveMainStage: () => void;

  // New Helpers
  closePeek: () => void; // Close the "The Edit" modal

  getWinner: () => Player | null;
  addLog: (message: string) => void;
  logs: string[];
}

export const useGameStore = create<GameStore>((set, get) => ({
  // --- Initial State ---
  players: [],
  deck: [],
  discardPile: [],
  currentTurnIndex: 0,
  phase: "SETUP",
  activeMainStagePlayerId: null,
  votes: [],
  traps: {},
  viewingCards: null, // <--- Init viewingCards
  logs: [],

  // --- Initialize ---
  initializeGame: () => {
    set({
      players: [],
      deck: [],
      discardPile: [],
      votes: [],
      logs: [],
      viewingCards: null,
      phase: "SELECTION",
    });
  },

  // --- Select House ---
  selectHouse: (userHouse: House, playerCount = 4) => {
    const deck = generateDeck();
    const players: Player[] = [];

    // Group Queens by House
    const queensByHouse: Record<string, QueenCard[]> = {};
    QUEENS_DATA.forEach((q) => {
      if (!queensByHouse[q.house]) queensByHouse[q.house] = [];
      queensByHouse[q.house].push({ ...q, id: uuidv4(), isEliminated: false });
    });

    // 1. Setup Human
    players.push({
      id: HUMAN_PLAYER_ID,
      name: "You (Human)",
      isHuman: true,
      house: userHouse,
      hand: [],
      queens: queensByHouse[userHouse],
      isEliminated: false,
    });

    // 2. Setup Bots
    const availableHouses = Object.keys(queensByHouse).filter(
      (h) => h !== userHouse,
    ) as House[];
    const shuffledHouses = shuffle(availableHouses);

    for (let i = 0; i < playerCount - 1; i++) {
      if (i >= shuffledHouses.length) break;
      const botHouse = shuffledHouses[i];
      players.push({
        id: `bot-${i}`,
        name: `${queensByHouse[botHouse][0].name} & ${queensByHouse[botHouse][1].name}`,
        isHuman: false,
        house: botHouse,
        hand: [],
        queens: queensByHouse[botHouse],
        isEliminated: false,
      });
    }

    // 3. Deal Hands
    players.forEach((player) => {
      for (let i = 0; i < INITIAL_HAND_SIZE; i++) {
        const card = deck.pop();
        if (card) player.hand.push(card);
      }
    });

    // 4. Start
    set({
      players,
      deck,
      phase: "READING",
      currentTurnIndex: 0,
      logs: [`You chose House ${userHouse}! May the best Drag Queen win!`],
    });
  },

  // --- Turn Loop ---
  startTurn: () => {
    const { players, currentTurnIndex } = get();
    const currentPlayer = players[currentTurnIndex];

    // Reset Immunity for the current player at start of their turn
    if (currentPlayer.isImmune) {
      currentPlayer.isImmune = false;
    }

    if (currentPlayer.isEliminated) {
      get().passTurn();
      return;
    }

    if (!currentPlayer.isHuman) {
      get().addLog(`🤖 ${currentPlayer.name} is thinking...`);
      setTimeout(() => {
        // AI Logic (Simplified)
        const targets = players.filter(
          (p) => p.id !== currentPlayer.id && !p.isEliminated,
        );
        if (targets.length > 0) {
          const randomTarget =
            targets[Math.floor(Math.random() * targets.length)];
          get().stealCard(randomTarget.id);
        } else {
          set({ phase: "SLAYING" });
        }

        setTimeout(() => {
          get().passTurn();
          setTimeout(() => get().drawCard(), 1500);
        }, 1500);
      }, 1500);
    }
  },

  stealCard: (targetPlayerId) => {
    const { players, currentTurnIndex } = get();
    const currentPlayer = players[currentTurnIndex];
    const targetPlayer = players.find((p) => p.id === targetPlayerId);

    if (!targetPlayer || targetPlayer.hand.length === 0) {
      get().addLog(
        `${currentPlayer.name} tried to read ${targetPlayer?.name}, but they had no cards!`,
      );
      set({ phase: "SLAYING" });
      return;
    }

    const randomCardIndex = Math.floor(
      Math.random() * targetPlayer.hand.length,
    );
    const stolenCard = targetPlayer.hand.splice(randomCardIndex, 1)[0];
    currentPlayer.hand.push(stolenCard);

    get().addLog(
      `👀 ${currentPlayer.name} READ ${targetPlayer.name} and stole a card!`,
    );
    set({ players: [...players], phase: "SLAYING" });
  },

  // --- Updated PlayCard Logic ---
  playCard: (cardId, targetPlayerId) => {
    const { players, currentTurnIndex, discardPile, deck } = get();
    const currentPlayer = players[currentTurnIndex];
    const cardIndex = currentPlayer.hand.findIndex((c) => c.id === cardId);

    if (cardIndex === -1) return;

    // Remove card from hand
    const card = currentPlayer.hand.splice(cardIndex, 1)[0];
    const newDiscard = [card, ...discardPile];

    // Log the play
    get().addLog(`🔥 ${currentPlayer.name} played ${card.name}!`);

    // --- HANDLE CARD EFFECTS ---
    switch (card.type) {
      case "SKIP":
        // 1. SKIP: End turn immediately without drawing
        get().addLog(
          `💨 ${currentPlayer.name} keeps it on and skips the drama!`,
        );

        set({
          players: [...players],
          discardPile: newDiscard,
        });

        // Advance turn immediately (Logic extracted from drawCard)
        const nextIndex = (currentTurnIndex + 1) % players.length;
        set({ currentTurnIndex: nextIndex, phase: "READING" });
        setTimeout(() => get().startTurn(), 1000);
        return; // Exit function, do not go to DRAWING

      case "PEEK":
        // 2. PEEK: View top 3 cards
        // Don't remove them, just show them.
        // "The deck" is a stack, so the "top" is the end of the array.
        const topCards = deck.slice(-3).reverse();
        get().addLog(`🔮 ${currentPlayer.name} is looking at the edit...`);

        set({
          players: [...players],
          discardPile: newDiscard,
          viewingCards: topCards, // Open modal
          // Note: Phase stays 'SLAYING', player can still play more cards or pass
        });
        return;

      case "STEAL_RANDOM":
        // 3. STEAL_RANDOM: Trigger steal logic
        if (targetPlayerId) {
          // Reuse stealCard logic but force it even if phase isn't READING
          const target = players.find((p) => p.id === targetPlayerId);
          if (target && target.hand.length > 0) {
            const rIdx = Math.floor(Math.random() * target.hand.length);
            const stolen = target.hand.splice(rIdx, 1)[0];
            currentPlayer.hand.push(stolen);
            get().addLog(
              `😈 ${currentPlayer.name} sent ${target.name} back to Party City and stole a card!`,
            );
          } else {
            get().addLog(`...but ${target?.name} had nothing to steal!`);
          }
        }
        // Move to Drawing after stealing (simplified for now)
        set({
          players: [...players],
          discardPile: newDiscard,
          phase: "DRAWING",
        });
        return;

      case "IMMUNITY":
        // 4. IMMUNITY: Set flag
        currentPlayer.isImmune = true;
        get().addLog(`🍫 ${currentPlayer.name} is safe for this turn!`);

        set({
          players: [...players],
          discardPile: newDiscard,
          phase: "DRAWING",
        });
        return;

      default:
        // Default behavior: Discard and move to Drawing
        set({
          players: [...players],
          discardPile: newDiscard,
          phase: "DRAWING",
        });
        break;
    }
  },

  closePeek: () => {
    set({ viewingCards: null });
  },

  passTurn: () => {
    set({ phase: "DRAWING" });
  },

  drawCard: () => {
    const { deck, players, currentTurnIndex, discardPile } = get();
    const currentPlayer = players[currentTurnIndex];

    if (deck.length === 0) {
      get().addLog("Deck empty! Reshuffling (Mock)...");
      return;
    }

    const drawnCard = deck.pop();

    if (drawnCard && drawnCard.type === "MAIN_STAGE") {
      get().addLog(
        `🚨 ${currentPlayer.name} drew THE MAIN STAGE! It's time to vote!`,
      );

      set({
        deck: [...deck],
        discardPile: [drawnCard, ...discardPile],
        phase: "VOTING",
        activeMainStagePlayerId: currentPlayer.id,
        votes: [],
      });

      // Bots Vote
      setTimeout(() => {
        const state = get();
        state.players.forEach((p) => {
          if (!p.isHuman && !p.isEliminated) {
            const targets = state.players.filter(
              (t) => t.id !== p.id && !t.isEliminated,
            );
            const target = targets[Math.floor(Math.random() * targets.length)];
            if (target) get().castVote(p.id, target.id);
          }
        });
      }, 1500);

      // Failsafe
      setTimeout(() => {
        const fresh = get();
        if (fresh.phase === "VOTING") {
          fresh.players
            .filter((p) => !p.isEliminated)
            .forEach((p) => {
              if (!fresh.votes.find((v) => v.voterId === p.id)) {
                const t = fresh.players.find((t) => t.id !== p.id);
                if (t) get().castVote(p.id, t.id);
              }
            });
        }
      }, 10000);
    } else if (drawnCard) {
      currentPlayer.hand.push(drawnCard);
      get().addLog(`${currentPlayer.name} sips some tea.`);

      const nextIndex = (currentTurnIndex + 1) % players.length;
      set({
        players: [...players],
        deck: [...deck],
        currentTurnIndex: nextIndex,
        phase: "READING",
      });

      setTimeout(() => get().startTurn(), 1000);
    }
  },

  castVote: (voterId, targetPlayerId) => {
    set((state) => {
      if (state.votes.find((v) => v.voterId === voterId)) return state;
      return {
        votes: [
          ...state.votes,
          { voterId, targetId: targetPlayerId, count: 1 },
        ],
      };
    });

    const { votes, players } = get();
    const active = players.filter((p) => !p.isEliminated).length;

    if (votes.length >= active) {
      setTimeout(() => get().resolveMainStage(), 2000);
    }
  },

  resolveMainStage: () => {
    const { votes, players, currentTurnIndex } = get();
    const tally: Record<string, number> = {};

    // Check Immunity (Golden Chocolate Bar)
    // Any vote AGAINST an immune player does NOT count
    const validVotes = votes.filter((v) => {
      const target = players.find((p) => p.id === v.targetId);
      if (target?.isImmune) {
        get().addLog(`🛡️ Vote against ${target.name} blocked by Immunity!`);
        return false;
      }
      return true;
    });

    validVotes.forEach((v) => {
      tally[v.targetId] = (tally[v.targetId] || 0) + v.count;
    });

    let maxVotes = 0;
    let loserId: string | null = null;
    let isTie = false;

    Object.entries(tally).forEach(([id, count]) => {
      if (count > maxVotes) {
        maxVotes = count;
        loserId = id;
        isTie = false;
      } else if (count === maxVotes) {
        isTie = true;
      }
    });

    if (isTie) {
      get().addLog("It's a tie! RuPaul saves everyone this time.");
    } else if (loserId) {
      const loser = players.find((p) => p.id === loserId);
      if (loser) {
        const activeQueen = loser.queens.find((q) => !q.isEliminated);
        if (activeQueen) {
          activeQueen.isEliminated = true;
          get().addLog(
            `💄 The tribe has spoken. ${activeQueen.name} sashays away.`,
          );
        }
        if (loser.queens.every((q) => q.isEliminated)) {
          loser.isEliminated = true;
          get().addLog(
            `💀 ${loser.name} has lost all their queens! They are out!`,
          );
        }
      }
    }

    // Clear Immunity for everyone after voting
    players.forEach((p) => (p.isImmune = false));

    const nextIndex = (currentTurnIndex + 1) % players.length;
    set({
      votes: [],
      phase: "READING",
      activeMainStagePlayerId: null,
      players: [...players],
      currentTurnIndex: nextIndex,
    });

    setTimeout(() => get().startTurn(), 1000);
  },

  getWinner: () => {
    const { players } = get();
    const active = players.filter((p) => !p.isEliminated);
    if (active.length === 1 && players.length > 1) return active[0];
    return null;
  },

  addLog: (msg) =>
    set((state) => ({ logs: [msg, ...state.logs].slice(0, 50) })),
}));
