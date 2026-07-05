import { motion } from 'framer-motion';
import { Heart, MessageCircle, Send, ShieldCheck, Home, Search, PlusSquare, Film, User, ChevronRight } from 'lucide-react';
import { AppGlyph, Pill } from '../components/ui';
import { TEEN_MODE_RESTRICTIONS, TEEN_FEED_ITEMS, DEMO_PARENT } from '../data/mock';

interface TeenHomeScreenProps {
  onViewParentDashboard: () => void;
}

export function TeenHomeScreen({ onViewParentDashboard }: TeenHomeScreenProps) {
  return (
    <div className="flex h-full flex-col bg-white">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 pt-[52px] pb-2.5">
        <div className="flex items-center gap-2">
          <AppGlyph size={26} />
          <span className="text-[17px] font-bold text-ig-ink">Instagram</span>
        </div>
        <Pill tone="shield">
          <ShieldCheck size={11} /> Teen Mode
        </Pill>
      </div>

      <div className="flex-1 overflow-hidden">
        {/* Teen mode guardrail banner */}
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mx-4 mt-1 rounded-xl bg-shield-050 px-3.5 py-3"
        >
          <p className="text-[12px] font-semibold text-shield-700">Protections active on this account</p>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {TEEN_MODE_RESTRICTIONS.map((r) => (
              <div key={r.id} className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-consent-500" />
                <span className="text-[11px] leading-tight text-shield-700/80">{r.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Entry point to parent's side of the experience */}
        <motion.button
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.3 }}
          onClick={onViewParentDashboard}
          className="mx-4 mt-2.5 flex w-[calc(100%-2rem)] items-center gap-2.5 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-left"
        >
          <div className="h-7 w-7 shrink-0 rounded-full bg-gradient-to-br from-shield-400 to-shield-700" />
          <span className="flex-1 text-[12px] font-medium text-gray-600">
            See how {DEMO_PARENT.defaultName} manages this account
          </span>
          <ChevronRight size={15} className="text-gray-300" />
        </motion.button>

        {/* Feed */}
        <div className="mt-3 flex flex-col gap-4 overflow-y-auto pb-4" style={{ maxHeight: 'calc(100% - 90px)' }}>
          {TEEN_FEED_ITEMS.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="px-4"
            >
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-shield-400 to-shield-700" />
                <span className="text-[13px] font-semibold text-ig-ink">{item.author}</span>
              </div>
              <div
                className="mt-2 flex aspect-[4/3] w-full items-center justify-center rounded-xl"
                style={{ background: 'linear-gradient(135deg, var(--color-shield-100), var(--color-gray-100))' }}
              >
                <Film size={26} className="text-gray-400" />
              </div>
              <div className="mt-2 flex items-center gap-4">
                <Heart size={20} className="text-ig-ink" />
                <MessageCircle size={20} className="text-ig-ink" />
                <Send size={19} className="text-ig-ink" />
              </div>
              <p className="mt-1.5 text-[12px] font-semibold text-ig-ink">{item.likes} likes</p>
              <p className="text-[12px] text-gray-600">
                <span className="font-semibold text-ig-ink">{item.author}</span> {item.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom tab bar */}
      <div className="flex items-center justify-between border-t border-gray-100 px-6 py-3.5">
        <Home size={24} className="text-ig-ink" />
        <Search size={24} className="text-gray-400" />
        <PlusSquare size={24} className="text-gray-400" />
        <Film size={24} className="text-gray-400" />
        <User size={24} className="text-gray-400" />
      </div>
    </div>
  );
}
