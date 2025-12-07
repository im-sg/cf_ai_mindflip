import React, { useState, useEffect } from 'react';
import { 
  Brain, 
  Sparkles, 
  BookOpen, 
  Loader2,
  ArrowLeft,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  Hash,
  ArrowRight,
  AlertTriangle
} from 'lucide-react';

// --- Types ---
interface Card {
  q: string;
  a: string;
}

interface Deck {
  id: number;
  title: string;
  count: number;
  date: string;
  color: string;
  cards: Card[];
}

// --- MOCK DATA ---
const MOCK_DECKS: Deck[] = [
  { 
    id: 1, 
    title: 'Python Basics', 
    count: 3, 
    date: '2 mins ago', 
    color: 'bg-blue-100 text-blue-700',
    cards: [
      { q: "What is a list in Python?", a: "A mutable, ordered sequence of elements." },
      { q: "How do you define a function?", a: "Using the 'def' keyword." },
      { q: "What is a dictionary?", a: "A collection of key-value pairs." }
    ]
  },
  { 
    id: 2, 
    title: 'Spanish Vocabulary', 
    count: 2, 
    date: '1 hour ago', 
    color: 'bg-green-100 text-green-700',
    cards: [
      { q: "Hello", a: "Hola" },
      { q: "Thank you", a: "Gracias" }
    ]
  },
];

// --- SMART SUGGESTION LOGIC ---
const TOPIC_SUGGESTIONS: Record<string, string[]> = {
  python: ['Python Lists', 'Python Loops', 'Python OOP', 'Pandas Basics'],
  span: ['Spanish Greetings', 'Spanish Verbs', 'Common Phrases', 'Numbers 1-100'],
  hist: ['World War II', 'Ancient Rome', 'The Cold War', 'Renaissance Art'],
  react: ['React Hooks', 'State Management', 'React Router', 'Tailwind CSS'],
  sci: ['Photosynthesis', 'Periodic Table', 'Newton\'s Laws', 'Solar System']
};

export default function MindFlip() {
  const [topic, setTopic] = useState('');
  const [numCards, setNumCards] = useState(5);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [decks, setDecks] = useState<Deck[]>(MOCK_DECKS);
  
  // Study Mode State
  const [activeDeck, setActiveDeck] = useState<Deck | null>(null);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Auto-suggest logic
  useEffect(() => {
    if (!topic.trim()) {
      setSuggestions([]);
      return;
    }
    const lowerTopic = topic.toLowerCase();
    // Find keys that match what user is typing
    const matchedKey = Object.keys(TOPIC_SUGGESTIONS).find(key => lowerTopic.includes(key));
    if (matchedKey) {
      setSuggestions(TOPIC_SUGGESTIONS[matchedKey]);
    } else {
      setSuggestions([]);
    }
  }, [topic]);

  // ---------------------------------------------------------
  // 🟢 Connects to your Real AI Backend
  // ---------------------------------------------------------
  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setIsGenerating(true);

    try {
      const response = await fetch("https://mindflip-backend.sboddeti.workers.dev", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          topic: topic, 
          count: numCards 
        }),
      });

      if (!response.ok) throw new Error("Backend connection failed");

      const data = await response.json();

      // Safety check: Ensure we actually got cards back
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const generatedCards = Array.isArray((data as any).cards) ? (data as any).cards : [];

      if (generatedCards.length === 0) {
        generatedCards.push({ 
          q: "AI Generation Error", 
          a: "The AI couldn't generate cards for this topic. Please try again with fewer cards." 
        });
      }

      const newDeck: Deck = {
        id: Date.now(),
        title: topic,
        count: generatedCards.length,
        date: 'Just now',
        color: 'bg-purple-100 text-purple-700',
        cards: generatedCards
      };
      
      setDecks([newDeck, ...decks]);
      setTopic('');
      setSuggestions([]);
      setActiveDeck(newDeck);
      setCurrentCardIndex(0);
      setIsFlipped(false);
      
    } catch (error) {
      console.error(error);
      alert("Failed to generate deck. Make sure your Backend Worker is running!");
    } finally {
      setIsGenerating(false);
    }
  };

  // --- VIEW: DASHBOARD ---
  if (!activeDeck) {
    return (
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
        {/* Header */}
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg shadow-lg shadow-indigo-200">
              <Brain className="text-white h-6 w-6" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">MindFlip AI</h1>
          </div>
        </div>

        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
          
          {/* Generation Hero Section */}
          <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-visible relative z-10">
            <div className="p-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-t-2xl"></div>
            <div className="p-8 md:p-10 text-center">
              <h2 className="text-3xl font-extrabold text-slate-900 mb-2">What do you want to learn?</h2>
              <p className="text-slate-500 mb-8">Enter a topic and choose how many cards you need.</p>
              
              <form onSubmit={handleGenerate} className="max-w-2xl mx-auto relative group">
                <div className="flex gap-3 relative z-20">
                  
                  {/* Topic Input */}
                  <div className="relative flex-1">
                    <Sparkles className={`absolute left-4 top-4 h-5 w-5 ${isGenerating ? 'text-indigo-500 animate-pulse' : 'text-slate-400'}`} />
                    <input
                      type="text"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      placeholder="e.g., 'Python', 'History', 'Spanish'..."
                      className="block w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl text-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all shadow-inner"
                    />
                  </div>

                  {/* Number Select */}
                  <div className="relative w-32 hidden sm:block">
                    <Hash className="absolute left-3 top-4 h-5 w-5 text-slate-400" />
                    <select 
                      value={numCards}
                      onChange={(e) => setNumCards(Number(e.target.value))}
                      className="appearance-none block w-full pl-10 pr-8 py-4 bg-slate-50 border border-slate-200 rounded-xl text-lg font-medium text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer hover:bg-slate-100 transition-colors"
                    >
                      <option value="5">5 Cards</option>
                      <option value="10">10 Cards</option>
                      <option value="20">20 Cards</option>
                      <option value="50">50 Cards</option>
                      <option value="100">100 Cards</option>
                    </select>
                  </div>

                  {/* Generate Button */}
                  <button
                    type="submit"
                    disabled={isGenerating || !topic.trim()}
                    className={`px-8 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-2 min-w-[140px]
                      ${isGenerating ? 'bg-slate-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 hover:-translate-y-0.5'}
                    `}
                  >
                    {isGenerating ? <Loader2 className="animate-spin h-5 w-5" /> : <span>Generate</span>}
                  </button>
                </div>

                {/* ✅ RESTORED SUGGESTIONS UI TO FIX ERROR */}
                {suggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-slate-100 p-4 animate-in fade-in slide-in-from-top-2 z-10">
                    <div className="flex items-center gap-2 text-xs font-bold text-indigo-500 uppercase tracking-wider mb-2">
                      <Lightbulb className="h-3 w-3" />
                      Suggested Topics
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {suggestions.map((sug, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setTopic(sug)}
                          className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg text-sm font-medium transition-colors border border-indigo-100"
                        >
                          {sug}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Library Grid */}
          <div>
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-6">
              <BookOpen className="text-indigo-600 h-5 w-5" /> Your Library
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {decks.map((deck) => (
                <div 
                  key={deck.id} 
                  onClick={() => {
                    setActiveDeck(deck);
                    setCurrentCardIndex(0);
                    setIsFlipped(false);
                  }}
                  className="group bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer relative overflow-hidden"
                >
                  <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mb-4 ${deck.color}`}>
                    {deck.count} Cards
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-indigo-600 transition-colors">
                    {deck.title}
                  </h4>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xs text-slate-400 font-medium">{deck.date}</span>
                    <ArrowRight className="h-5 w-5 text-slate-300 group-hover:text-indigo-600 transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  // --- VIEW: STUDY MODE (SAFE VERSION) ---
  
  // 🛡️ CRASH PREVENTION: Check if deck exists and has cards
  if (!activeDeck || !activeDeck.cards || activeDeck.cards.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-center">
        <AlertTriangle className="h-12 w-12 text-amber-500 mb-4" />
        <h2 className="text-xl font-bold text-slate-800 mb-2">Deck Error</h2>
        <p className="text-slate-500 mb-6">This deck appears to be empty or corrupted.</p>
        <button 
          onClick={() => setActiveDeck(null)}
          className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700"
        >
          Return to Library
        </button>
      </div>
    );
  }

  // 🛡️ SAFE ACCESS: Ensure we don't access an index that doesn't exist
  const safeIndex = Math.min(currentCardIndex, activeDeck.cards.length - 1);
  const currentCard = activeDeck.cards[safeIndex];
  
  if (!currentCard) {
    return <div>Loading card...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900 flex flex-col">
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <button 
          onClick={() => setActiveDeck(null)}
          className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-medium transition-colors"
        >
          <ArrowLeft className="h-5 w-5" /> Back to Library
        </button>
        <span className="font-bold text-lg text-slate-800 hidden sm:block">{activeDeck.title}</span>
        <div className="text-sm text-slate-400 font-medium">
          {safeIndex + 1} / {activeDeck.cards.length}
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6 overflow-y-auto">
        <div 
          onClick={() => setIsFlipped(!isFlipped)}
          className="relative w-full max-w-2xl aspect-video cursor-pointer perspective-1000 group"
        >
          <div className={`
            w-full h-full bg-white rounded-3xl shadow-xl border border-slate-200 
            flex flex-col items-center justify-center p-12 text-center transition-all duration-500 transform-style-3d
            ${isFlipped ? "rotate-y-180 bg-indigo-50 border-indigo-200" : "hover:shadow-2xl hover:-translate-y-1"}
          `}>
            
            {!isFlipped && (
              <div className="animate-in fade-in duration-300">
                <h3 className="text-indigo-500 uppercase tracking-widest text-xs font-bold mb-6">Question</h3>
                <p className="text-2xl md:text-4xl font-bold text-slate-800 leading-tight">
                  {currentCard.q}
                </p>
                <p className="mt-8 text-slate-400 text-sm flex items-center gap-2 justify-center">
                  <RotateCw className="h-4 w-4" /> Click to flip
                </p>
              </div>
            )}

            {isFlipped && (
              <div className="animate-in fade-in duration-300 rotate-y-180">
                <h3 className="text-emerald-500 uppercase tracking-widest text-xs font-bold mb-6">Answer</h3>
                <p className="text-xl md:text-3xl font-medium text-slate-700 leading-relaxed">
                  {currentCard.a}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 flex items-center gap-6">
          <button 
            onClick={() => {
              setCurrentCardIndex(Math.max(0, safeIndex - 1));
              setIsFlipped(false);
            }}
            disabled={safeIndex === 0}
            className="p-4 rounded-full bg-white shadow-md border border-slate-200 hover:bg-indigo-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft className="h-6 w-6 text-slate-600" />
          </button>

          <button 
            onClick={() => setIsFlipped(!isFlipped)}
            className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-95"
          >
            {isFlipped ? 'Show Question' : 'Show Answer'}
          </button>

          <button 
            onClick={() => {
              setCurrentCardIndex(Math.min(activeDeck.cards.length - 1, safeIndex + 1));
              setIsFlipped(false);
            }}
            disabled={safeIndex === activeDeck.cards.length - 1}
            className="p-4 rounded-full bg-white shadow-md border border-slate-200 hover:bg-indigo-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <ChevronRight className="h-6 w-6 text-slate-600" />
          </button>
        </div>
      </div>
    </div>
  );
}
