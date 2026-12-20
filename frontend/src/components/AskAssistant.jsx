import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, Bot } from 'lucide-react';
import { PRESET_QUESTIONS } from '../data/portfolioData';
import { askAssistant } from '../utils/api';

export default function AskAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: "Hi! I'm J Puneeth's portfolio assistant. Ask me about my flagship projects, tech stack, SGPA, or internship availability."
    }
  ]);

  const sendQuestion = async (questionText) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setInput('');
    setLoading(true);

    const answer = await askAssistant(trimmed);
    setMessages((prev) => [...prev, { role: 'assistant', text: answer }]);
    setLoading(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuestion(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mb-3 w-[calc(100vw-2.5rem)] sm:w-96 hud-card bg-white/95 dark:bg-[#0b1220]/95 shadow-2xl overflow-hidden flex flex-col max-h-[70vh]"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-cyan-500" />
                <span className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                  Ask About My Work
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant drawer"
                className="p-1 rounded text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="p-4 space-y-3 overflow-y-auto flex-1 text-xs sm:text-sm">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-lg leading-relaxed ${
                    msg.role === 'user'
                      ? 'ml-8 bg-cyan-600 dark:bg-cyan-500/20 text-white dark:text-cyan-100 border border-cyan-500/30'
                      : 'mr-6 bg-slate-100 dark:bg-slate-900/90 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {msg.text}
                </div>
              ))}
              {loading && (
                <div className="mr-6 p-3 rounded-lg bg-slate-100 dark:bg-slate-900/90 text-slate-500 text-xs font-mono">
                  Thinking...
                </div>
              )}
            </div>

            {/* Preset Chips */}
            <div className="px-4 pb-2 flex flex-wrap gap-1.5">
              {PRESET_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendQuestion(q)}
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/20 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                aria-label="Ask a question about J Puneeth's work"
                className="flex-1 px-3 py-2 text-xs sm:text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-cyan-500"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send question"
                className="p-2 rounded-lg bg-cyan-600 dark:bg-cyan-400 text-white dark:text-slate-950 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="hud-chip inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-mono font-semibold bg-cyan-600 hover:bg-cyan-500 dark:bg-slate-900/95 dark:hover:bg-slate-800 text-white dark:text-cyan-300 border border-cyan-400/50 shadow-lg shadow-cyan-500/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
      >
        <Sparkles className="w-4 h-4 text-amber-300 dark:text-amber-400" />
        <span>Ask About My Work</span>
      </button>
    </div>
  );
}
