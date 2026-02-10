// src/components/modals/survival-guide-modal.tsx
import React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SurvivalGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SurvivalGuideModal: React.FC<SurvivalGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900 border-4 border-pink-500 rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex-none p-6 border-b border-white/10 bg-gradient-to-r from-purple-900 to-pink-900 flex justify-between items-center">
          <h2 className="text-3xl font-black uppercase italic text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-500">
            Survival Guide
          </h2>
          <Button variant="secondary" size="sm" onClick={onClose}>
            Close X
          </Button>
        </div>

        {/* Content (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-8 space-y-12">
          {/* Section 1: The Loop */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-white uppercase border-b border-pink-500/50 pb-2">
              How to Play: The Loop
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <div className="text-4xl mb-2">👀</div>
                <h4 className="font-bold text-pink-400 uppercase">1. READ</h4>
                <p className="text-sm text-gray-300 mt-1">
                  You <strong>MUST</strong> steal 1 card from another player's
                  hand. Click on their avatar to take it!
                </p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <div className="text-4xl mb-2">🔥</div>
                <h4 className="font-bold text-pink-400 uppercase">2. SLAY</h4>
                <p className="text-sm text-gray-300 mt-1">
                  You <strong>MAY</strong> play 1 action card from your hand.
                  Or, click "Skip Playing" to save your cards.
                </p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <div className="text-4xl mb-2">☕</div>
                <h4 className="font-bold text-pink-400 uppercase">3. TEA</h4>
                <p className="text-sm text-gray-300 mt-1">
                  End your turn by drawing a card. Watch out for the{" "}
                  <strong>Main Stage</strong>!
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: Card Glossary */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-white uppercase border-b border-pink-500/50 pb-2">
              Card Glossary
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <GlossaryItem
                title="The Main Stage"
                icon="🚨"
                desc="Triggers voting immediately. The player who drew it is the Challenge Winner."
              />
              <GlossaryItem
                title="Lipstick"
                icon="💄"
                desc="Your vote. You MUST have one to vote. Keep it hidden!"
              />
              <GlossaryItem
                title="Golden Chocolate Bar"
                icon="🍫"
                desc="Immunity. Play it to block all votes against you for one round."
              />
              <GlossaryItem
                title="Not Today Satan"
                icon="🙅‍♀️"
                desc="Cancels an action card played against you. Can be played anytime."
              />
              <GlossaryItem
                title="Go Back To Party City"
                icon="🤡"
                desc="Steal a random card from a rival's hand."
              />
              <GlossaryItem
                title="The Library Is Open"
                icon="👓"
                desc="Trap card. Steal the NEXT card a specific player draws."
              />
              <GlossaryItem
                title="I'd Like To Keep It On"
                icon="😷"
                desc="Skip your turn immediately (no drawing!). Useful to avoid the Main Stage."
              />
              <GlossaryItem
                title="The Edit"
                icon="🔮"
                desc="Peek at the top 3 cards of the deck to see if danger is coming."
              />
              <GlossaryItem
                title="Shady Edit"
                icon="🐍"
                desc="Play with your Lipstick. Your vote counts as 2 votes."
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

const GlossaryItem = ({
  title,
  icon,
  desc,
}: {
  title: string;
  icon: string;
  desc: string;
}) => (
  <div className="flex items-start gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors">
    <div className="text-2xl bg-black/50 w-12 h-12 flex items-center justify-center rounded-full border border-white/20">
      {icon}
    </div>
    <div>
      <h4 className="font-bold text-white uppercase text-sm">{title}</h4>
      <p className="text-xs text-gray-400 leading-relaxed">{desc}</p>
    </div>
  </div>
);
