import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Award, 
  Sparkles, 
  RotateCcw, 
  Search, 
  FileText, 
  Check, 
  Heart, 
  ChevronRight,
  Info,
  CheckCircle2,
  ListOrdered,
  HelpCircle
} from 'lucide-react';
import { 
  WORDS_DATABASE, 
  PART_1_QUESTIONS, 
  PART_2_QUESTIONS, 
  PART_3_WORDS, 
  PART_4_QUESTIONS, 
  PART_5_DIALOGUE 
} from './data';
import { WordPair } from './types';

export default function App() {
  // Navigation State: 'dictionary' | 'quiz' | 'answers'
  const [activeTab, setActiveTab] = useState<'dictionary' | 'quiz' | 'answers'>('dictionary');
  
  // Quiz Status: 'not_started' | 'in_progress' | 'submitted'
  const [quizStatus, setQuizStatus] = useState<'not_started' | 'in_progress' | 'submitted'>('not_started');
  
  // Section Navigation inside Quiz
  const [activeQuizSection, setActiveQuizSection] = useState<number>(1);

  // Search state for dictionary
  const [searchTerm, setSearchTerm] = useState('');
  const [articleFilter, setArticleFilter] = useState<'all' | 'el' | 'la'>('all');

  // Answers States
  const [answersPart1, setAnswersPart1] = useState<Record<number, string>>({});
  const [answersPart2, setAnswersPart2] = useState<Record<number, 'el' | 'la' | ''>>({});
  const [answersPart4, setAnswersPart4] = useState<Record<number, string>>({});
  const [answersPart5, setAnswersPart5] = useState<Record<number, string>>({});

  // Part 3 Matching Game State
  const [selectedSpanishId, setSelectedSpanishId] = useState<number | null>(null);
  const [selectedArmenianId, setSelectedArmenianId] = useState<number | null>(null);
  const [matchedIds, setMatchedIds] = useState<number[]>([]);
  const [matchError, setMatchError] = useState<{ spanishId: number; armenianId: number } | null>(null);

  // Mixed/shuffled items for Part 3 Matching
  const [shuffledSpanish, setShuffledSpanish] = useState<WordPair[]>([]);
  const [shuffledArmenian, setShuffledArmenian] = useState<WordPair[]>([]);

  // Initialize and Reset Part 3 Matching Game
  const initMatchingGame = () => {
    const spanishShuffled = [...PART_3_WORDS].sort(() => Math.random() - 0.5);
    const armenianShuffled = [...PART_3_WORDS].sort(() => Math.random() - 0.5);
    setShuffledSpanish(spanishShuffled);
    setShuffledArmenian(armenianShuffled);
    setMatchedIds([]);
    setSelectedSpanishId(null);
    setSelectedArmenianId(null);
    setMatchError(null);
  };

  useEffect(() => {
    initMatchingGame();
  }, []);

  // Filter words in dictionary
  const filteredWords = useMemo(() => {
    return WORDS_DATABASE.filter(w => {
      const matchesSearch = 
        w.spanish.toLowerCase().includes(searchTerm.toLowerCase()) ||
        w.armenian.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesArticle = articleFilter === 'all' || w.article === articleFilter;
      return matchesSearch && matchesArticle;
    });
  }, [searchTerm, articleFilter]);

  // Handle Spanish selection in matching game
  const handleSpanishClick = (id: number) => {
    if (matchedIds.includes(id)) return;
    setMatchError(null);
    
    if (selectedSpanishId === id) {
      setSelectedSpanishId(null);
      return;
    }

    setSelectedSpanishId(id);

    // If an Armenian card is already selected, check match
    if (selectedArmenianId !== null) {
      if (id === selectedArmenianId) {
        setMatchedIds(prev => [...prev, id]);
        setSelectedSpanishId(null);
        setSelectedArmenianId(null);
      } else {
        const prevArmenianId = selectedArmenianId;
        setMatchError({ spanishId: id, armenianId: prevArmenianId });
        setSelectedSpanishId(null);
        setSelectedArmenianId(null);
        setTimeout(() => {
          setMatchError(null);
        }, 1000);
      }
    }
  };

  // Handle Armenian selection in matching game
  const handleArmenianClick = (id: number) => {
    if (matchedIds.includes(id)) return;
    setMatchError(null);

    if (selectedArmenianId === id) {
      setSelectedArmenianId(null);
      return;
    }

    setSelectedArmenianId(id);

    // If a Spanish card is already selected, check match
    if (selectedSpanishId !== null) {
      if (id === selectedSpanishId) {
        setMatchedIds(prev => [...prev, id]);
        setSelectedSpanishId(null);
        setSelectedArmenianId(null);
      } else {
        const prevSpanishId = selectedSpanishId;
        setMatchError({ spanishId: prevSpanishId, armenianId: id });
        setSelectedSpanishId(null);
        setSelectedArmenianId(null);
        setTimeout(() => {
          setMatchError(null);
        }, 1000);
      }
    }
  };

  // Real-time progress tracker (out of 45)
  const answeredCount = useMemo(() => {
    const p1Count = Object.keys(answersPart1).length;
    const p2Count = Object.keys(answersPart2).filter(k => answersPart2[Number(k)] !== '').length;
    const p3Count = matchedIds.length;
    const p4Count = Object.keys(answersPart4).length;
    const p5Count = Object.keys(answersPart5).length;
    return p1Count + p2Count + p3Count + p4Count + p5Count;
  }, [answersPart1, answersPart2, matchedIds, answersPart4, answersPart5]);

  const progressPercentage = useMemo(() => {
    return Math.round((answeredCount / 45) * 100);
  }, [answeredCount]);

  // Score Calculation
  const scores = useMemo(() => {
    let part1Correct = 0;
    PART_1_QUESTIONS.forEach(q => {
      if (answersPart1[q.id] === q.correctAnswer) part1Correct++;
    });

    let part2Correct = 0;
    PART_2_QUESTIONS.forEach(q => {
      if (answersPart2[q.id] === q.correctAnswer) part2Correct++;
    });

    const part3Correct = matchedIds.length;

    let part4Correct = 0;
    PART_4_QUESTIONS.forEach(q => {
      if (answersPart4[q.id] === q.correctAnswer) part4Correct++;
    });

    let part5Correct = 0;
    PART_5_DIALOGUE.forEach(q => {
      if (answersPart5[q.blankId] === q.correctAnswer) part5Correct++;
    });

    const totalQuestions = 45;
    const totalCorrect = part1Correct + part2Correct + part3Correct + part4Correct + part5Correct;
    const percentage = Math.round((totalCorrect / totalQuestions) * 100);

    return {
      part1: part1Correct,
      part2: part2Correct,
      part3: part3Correct,
      part4: part4Correct,
      part5: part5Correct,
      total: totalCorrect,
      max: totalQuestions,
      percentage
    };
  }, [answersPart1, answersPart2, matchedIds, answersPart4, answersPart5]);

  // Reset entire quiz
  const resetQuiz = () => {
    setAnswersPart1({});
    setAnswersPart2({});
    setAnswersPart4({});
    setAnswersPart5({});
    initMatchingGame();
    setQuizStatus('in_progress');
    setActiveQuizSection(1);
  };

  // Submit test
  const submitQuiz = () => {
    setQuizStatus('submitted');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Custom function to find option label (A, B, C)
  const getOptionLabel = (idx: number) => {
    return ['A', 'B', 'C'][idx] || '';
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans flex flex-col selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Persistant Top Header in "Geometric Balance" style */}
      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-8 shrink-0 shadow-xs relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-xs">
            ES
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-bold leading-none font-display text-slate-900">
              Aventura de Español
            </h1>
            <p className="text-[10px] sm:text-xs text-slate-500 uppercase tracking-wider font-semibold">
              Թեստային աշխատանք: Սկսնակ մակարդակ
            </p>
          </div>
        </div>

        {/* Header Right: Real-time progress bar */}
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Քո Առաջընթացը ({progressPercentage}%)
            </span>
            <div className="w-48 h-2 bg-slate-200 rounded-full mt-1 overflow-hidden">
              <div 
                className="h-full bg-indigo-500 transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
          <div className="text-xs sm:text-sm font-semibold bg-slate-100 text-slate-700 px-3 py-1 rounded-full border border-slate-200">
            Լրացված է {answeredCount}՝ 45-ից
          </div>
        </div>
      </header>

      {/* Main Content Split Area */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden min-h-[calc(100vh-4rem)]">
        
        {/* Sidebar Navigation (Lists sections / Tip block) */}
        <aside className="w-full md:w-72 bg-white border-b md:border-b-0 md:border-r border-slate-200 p-5 flex flex-col gap-3 shrink-0">
          <div className="hidden md:block mb-2 px-1">
            <h2 className="text-[11px] font-extrabold text-slate-400 uppercase tracking-widest">
              Թեստի բաժինները
            </h2>
          </div>

          {/* Tab / Section Selectors */}
          <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
            
            {/* Dictionary Selector */}
            <button
              onClick={() => setActiveTab('dictionary')}
              className={`flex items-center gap-2.5 p-2.5 rounded-xl text-left text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'dictionary'
                  ? 'bg-indigo-50 text-indigo-700 border border-indigo-100 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
              }`}
            >
              <span className={`w-5 h-5 shrink-0 flex items-center justify-center rounded-full text-[10px] font-black ${
                activeTab === 'dictionary' ? 'bg-indigo-600 text-white' : 'bg-slate-100 border border-slate-200'
              }`}>
                📖
              </span>
              <span className="truncate">Ուսումնասիրել բառարանը</span>
            </button>

            {/* Quiz Sections (only visible active state if in quiz) */}
            <button
              onClick={() => {
                setActiveTab('quiz');
                if (quizStatus === 'not_started') setQuizStatus('in_progress');
              }}
              className={`flex items-center gap-2.5 p-2.5 rounded-xl text-left text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'quiz'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
              }`}
            >
              <span className={`w-5 h-5 shrink-0 flex items-center justify-center rounded-full text-[10px] font-black ${
                activeTab === 'quiz' ? 'bg-white text-indigo-700' : 'bg-slate-100 border border-slate-200'
              }`}>
                ✏️
              </span>
              <span className="truncate">Հանձնել թեստը</span>
            </button>

            {/* Answers Key Selector */}
            <button
              onClick={() => setActiveTab('answers')}
              className={`flex items-center gap-2.5 p-2.5 rounded-xl text-left text-xs sm:text-sm font-medium transition-all col-span-2 md:col-span-1 ${
                activeTab === 'answers'
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-100 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
              }`}
            >
              <span className={`w-5 h-5 shrink-0 flex items-center justify-center rounded-full text-[10px] font-black ${
                activeTab === 'answers' ? 'bg-emerald-600 text-white' : 'bg-slate-100 border border-slate-200'
              }`}>
                🔑
              </span>
              <span className="truncate">Պատասխանների տեղեկատու</span>
            </button>

          </div>

          {/* Sub-steps of Quiz when in progress */}
          {activeTab === 'quiz' && quizStatus === 'in_progress' && (
            <div className="hidden md:flex flex-col gap-1.5 mt-4 pt-4 border-t border-slate-150">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1 mb-1">Թեստի քայլերը</span>
              
              {[
                { id: 1, name: 'Ճիշտ թարգմանություն', count: 10, answered: Object.keys(answersPart1).length },
                { id: 2, name: 'el / la հոդերը', count: 10, answered: Object.keys(answersPart2).filter(k => answersPart2[Number(k)] !== '').length },
                { id: 3, name: 'Միացրու բառերը', count: 10, answered: matchedIds.length },
                { id: 4, name: 'Լրացրու բացթողումները', count: 10, answered: Object.keys(answersPart4).length },
                { id: 5, name: 'Մինի երկխոսություն', count: 5, answered: Object.keys(answersPart5).length }
              ].map((step) => {
                const isActive = activeQuizSection === step.id;
                const isCompleted = step.answered === step.count;

                return (
                  <button
                    key={step.id}
                    onClick={() => setActiveQuizSection(step.id)}
                    className={`flex items-center justify-between p-2 rounded-xl text-left text-xs transition-all ${
                      isActive
                        ? 'bg-slate-900 text-white font-semibold'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <span className={`w-5 h-5 flex items-center justify-center rounded-full text-[10px] font-bold ${
                        isActive
                          ? 'bg-indigo-500 text-white'
                          : isCompleted
                            ? 'bg-emerald-500 text-white'
                            : 'bg-slate-100 text-slate-500 border border-slate-200'
                      }`}>
                        {isCompleted ? '✓' : step.id}
                      </span>
                      <span className="truncate">{step.name}</span>
                    </div>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 shrink-0 font-mono">
                      {step.answered}/{step.count}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Educational Sidebar Tip */}
          <div className="mt-auto p-4 rounded-2xl bg-amber-50 border border-amber-100 shadow-xs">
            <p className="text-xs text-amber-800 leading-relaxed font-medium">
              💡 <strong>Խորհուրդ.</strong> Իսպաներենում <strong>-o</strong>-ով վերջացող գոյականները սովորաբար արական սեռի են (<span className="font-bold underline text-blue-800">el</span>), իսկ <strong>-a</strong>-ով վերջացողները՝ իգական (<span className="font-bold underline text-rose-800">la</span>):
            </p>
          </div>
        </aside>

        {/* Main Stage Panel Area */}
        <main className="flex-1 p-4 sm:p-8 lg:p-12 overflow-y-auto bg-slate-50">
          <div className="max-w-3xl mx-auto">
            
            <AnimatePresence mode="wait">
              
              {/* === TAB 1: DICTIONARY === */}
              {activeTab === 'dictionary' && (
                <motion.div
                  key="dictionary-view"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-6"
                >
                  {/* Hero Card for Dictionary */}
                  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full -mr-8 -mt-8"></div>
                    <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-lg text-xs font-bold uppercase tracking-wider">
                      Իսպաներեն բառարան
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">40 բառերի շտեմարան՝ հայերեն թարգմանությամբ</h3>
                    <p className="text-sm text-slate-500 leading-relaxed max-w-2xl">
                      Ուսումնասիրիր և կրկնիր բոլոր բառերը ինտերակտիվ թեստը հանձնելուց առաջ։ Բառերը բաժանված են ըստ սեռի հոդերի՝ <span className="font-semibold text-blue-700">el (արական)</span> և <span className="font-semibold text-rose-700">la (իգական)</span>: Դու կարող ես բառերը փնտրել իսպաներենով կամ հայերեն թարգմանությամբ։
                    </p>
                  </div>

                  {/* Search Controls */}
                  <div className="flex flex-col sm:flex-row gap-3 bg-white p-4 rounded-2xl shadow-xs border border-slate-200">
                    <div className="flex-1 relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        id="dictionary-search"
                        type="text"
                        placeholder="Որոնում իսպաներեն կամ հայերեն բառով..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-800 font-medium"
                      />
                    </div>
                    
                    <div className="flex gap-2 shrink-0">
                      <button
                        onClick={() => setArticleFilter('all')}
                        className={`px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                          articleFilter === 'all'
                            ? 'bg-slate-900 text-white shadow-xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200'
                        }`}
                      >
                        Բոլոր բառերը
                      </button>
                      <button
                        onClick={() => setArticleFilter('el')}
                        className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1 transition-all ${
                          articleFilter === 'el'
                            ? 'bg-blue-600 text-white shadow-xs'
                            : 'bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200'
                        }`}
                      >
                        <span className="font-mono text-[10px]">el</span> (Արական)
                      </button>
                      <button
                        onClick={() => setArticleFilter('la')}
                        className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1 transition-all ${
                          articleFilter === 'la'
                            ? 'bg-rose-600 text-white shadow-xs'
                            : 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200'
                        }`}
                      >
                        <span className="font-mono text-[10px]">la</span> (Իգական)
                      </button>
                    </div>
                  </div>

                  {/* Word Cards Grid */}
                  {filteredWords.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {filteredWords.map((word) => (
                        <motion.div
                          key={word.id}
                          layoutId={`word-card-${word.id}`}
                          className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                        >
                          <div className="flex justify-between items-start gap-2 mb-2">
                            <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase ${
                              word.article === 'el'
                                ? 'bg-blue-50 text-blue-700 border border-blue-100'
                                : 'bg-rose-50 text-rose-700 border border-rose-100'
                            }`}>
                              {word.article}
                            </span>
                            <span className="text-slate-300 font-mono text-[10px]">#{word.id}</span>
                          </div>
                          
                          <div className="space-y-1.5">
                            <h4 className="text-lg font-extrabold text-slate-950 tracking-tight font-display">
                              {word.spanish}
                            </h4>
                            <p className="text-indigo-600 font-bold text-xs flex items-center gap-1.5 bg-indigo-50 py-1 px-2.5 rounded-lg border border-indigo-100 w-fit">
                              <span className="text-[10px] text-indigo-400 uppercase font-extrabold tracking-wider font-mono">Հայ.</span> 
                              <span className="font-sans font-bold">{word.armenian}</span>
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 bg-white rounded-3xl border border-slate-200 shadow-xs">
                      <p className="text-slate-400 text-sm mb-2 font-medium">Բառեր չեն գտնվել</p>
                      <button 
                        onClick={() => { setSearchTerm(''); setArticleFilter('all'); }} 
                        className="text-indigo-600 hover:text-indigo-700 font-extrabold text-xs underline"
                      >
                        Մաքրել որոնման ֆիլտրերը
                      </button>
                    </div>
                  )}

                  {/* Start Button */}
                  <div className="text-center pt-6">
                    <button
                      onClick={() => {
                        setActiveTab('quiz');
                        if (quizStatus === 'not_started' || quizStatus === 'submitted') {
                          resetQuiz();
                        }
                      }}
                      className="inline-flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white font-extrabold rounded-2xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all cursor-pointer hover:scale-[1.01]"
                    >
                      <span>Սկսել ինտերակտիվ թեստը!</span>
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* === TAB 2: QUIZ === */}
              {activeTab === 'quiz' && (
                <motion.div
                  key="quiz-view"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-6"
                >
                  
                  {/* Test not started / Splash introduction screen */}
                  {quizStatus === 'not_started' && (
                    <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm text-center space-y-6">
                      <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto text-2xl font-black">
                        ✏️
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">Պատրա՞ստ ես ստուգել գիտելիքներդ:</h3>
                        <p className="text-slate-500 text-sm max-w-lg mx-auto leading-relaxed">
                          Թեստը բաղկացած է 45 պարզ և հետաքրքիր հարցերից, որոնք հատուկ մշակված են 12 տարեկան երեխաների համար։ Դու կստուգես բառերի թարգմանությունը, el/la հոդերը, բառերի օգտագործումը նախադասություններում և կվերլուծես զվարճալի երկխոսություն։
                        </p>
                      </div>
                      <button
                        onClick={() => setQuizStatus('in_progress')}
                        className="px-8 py-3.5 bg-indigo-600 text-white font-extrabold rounded-2xl shadow-md hover:bg-indigo-700 transition"
                      >
                        Սկսել թեստը հենց հիմա!
                      </button>
                    </div>
                  )}

                  {/* QUIZ IN PROGRESS VIEW */}
                  {quizStatus === 'in_progress' && (
                    <div className="space-y-6">
                      
                      {/* Step Indicator row for Mobile (when sidebar is flat/hidden) */}
                      <div className="flex md:hidden items-center justify-between bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs">
                        <span className="text-xs font-bold text-slate-500 uppercase">Քայլ {activeQuizSection}՝ 5-ից</span>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((sNum) => (
                            <button
                              key={sNum}
                              onClick={() => setActiveQuizSection(sNum)}
                              className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-bold border transition-all ${
                                activeQuizSection === sNum
                                  ? 'bg-indigo-600 text-white border-indigo-600'
                                  : 'bg-slate-50 text-slate-500 border-slate-200'
                              }`}
                            >
                              {sNum}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* --- SECTION 1: FIND CORRECT TRANSLATION --- */}
                      {activeQuizSection === 1 && (
                        <div className="space-y-6">
                          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                            <span className="px-2.5 py-1 bg-indigo-100 text-indigo-700 font-extrabold rounded-lg text-[10px] uppercase tracking-wider">
                              Բաժին 1: Գտնել ճիշտ թարգմանությունը (10 հարց)
                            </span>
                            <h3 className="text-2xl font-bold text-slate-950 font-display">Ինչպե՞ս է թարգմանվում իսպաներեն բառը:</h3>
                            <p className="text-xs text-slate-400">Ընտրիր մեկ ճիշտ հայերեն թարգմանություն յուրաքանչյուր առաջարկված հոդով իսպաներեն բառի համար:</p>
                          </div>

                          <div className="space-y-4">
                            {PART_1_QUESTIONS.map((q, idx) => (
                              <div key={q.id} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
                                <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                                  <span className="font-bold text-slate-400 text-xs font-mono">Հարց {idx + 1}՝ 10-ից</span>
                                  <span className="px-2.5 py-0.5 bg-slate-100 text-slate-700 rounded-md text-xs font-mono font-bold">🇪🇸 {q.word}</span>
                                </div>
                                <h4 className="text-xl font-bold text-slate-900 leading-snug">
                                  <span className="text-indigo-600 font-black italic">« {q.word} »</span> բառի ճիշտ թարգմանությունն է՝
                                </h4>
                                
                                <div className="grid grid-cols-1 gap-2.5 pt-1">
                                  {q.options.map((opt, optIdx) => {
                                    const isSelected = answersPart1[q.id] === opt;
                                    return (
                                      <button
                                        key={opt}
                                        onClick={() => setAnswersPart1(prev => ({ ...prev, [q.id]: opt }))}
                                        className={`group flex items-center justify-between p-4 border-2 rounded-2xl transition-all text-left cursor-pointer ${
                                          isSelected
                                            ? 'border-indigo-600 bg-indigo-50/50 text-indigo-950 shadow-xs'
                                            : 'border-slate-200 bg-white hover:border-indigo-500 hover:bg-slate-50'
                                        }`}
                                      >
                                        <div className="flex items-center gap-3">
                                          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition ${
                                            isSelected 
                                              ? 'bg-indigo-600 text-white' 
                                              : 'bg-slate-100 group-hover:bg-indigo-100 group-hover:text-indigo-700 text-slate-500'
                                          }`}>
                                            {getOptionLabel(optIdx)}
                                          </div>
                                          <span className="text-base font-bold text-slate-800">{opt}</span>
                                        </div>
                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition ${
                                          isSelected ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200'
                                        }`}>
                                          {isSelected && <span className="text-[10px]">✓</span>}
                                        </div>
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* --- SECTION 2: CHOOSE CORRECT ARTICLE EL / LA --- */}
                      {activeQuizSection === 2 && (
                        <div className="space-y-6">
                          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                            <span className="px-2.5 py-1 bg-indigo-100 text-indigo-700 font-extrabold rounded-lg text-[10px] uppercase tracking-wider">
                              Բաժին 2: el / la հոդերը (10 հարց)
                            </span>
                            <h3 className="text-2xl font-bold text-slate-950 font-display">Ընտրիր սեռի որոշյալ հոդը</h3>
                            <p className="text-xs text-slate-400">Նշիր ճիշտ հոդը՝ արական (el) կամ իգական (la), իսպաներեն գոյականի համար:</p>
                          </div>

                          <div className="space-y-4">
                            {PART_2_QUESTIONS.map((q, idx) => {
                              const trans = WORDS_DATABASE.find(w => w.spanishNoArticle === q.wordNoArticle)?.armenian;
                              return (
                                <div key={q.id} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
                                  <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                                    <span className="font-bold text-slate-400 text-xs font-mono">Հարց {idx + 1}՝ 10-ից</span>
                                    <span className="px-2.5 py-0.5 bg-slate-100 text-slate-600 rounded-md text-xs font-semibold">🇦🇲 Հայերեն թարգմանություն: {trans}</span>
                                  </div>
                                  
                                  <h4 className="text-xl font-bold text-slate-900 leading-snug">
                                    Ո՞ր հոդն ունի <span className="text-slate-900 font-black italic">« {q.wordNoArticle} »</span> բառը:
                                  </h4>
                                  
                                  <div className="grid grid-cols-2 gap-4 pt-1">
                                    {(['el', 'la'] as const).map((art) => {
                                      const isSelected = answersPart2[q.id] === art;
                                      return (
                                        <button
                                          key={art}
                                          onClick={() => setAnswersPart2(prev => ({ ...prev, [q.id]: art }))}
                                          className={`group py-4 px-6 border-2 rounded-2xl font-extrabold text-lg flex items-center justify-center gap-2.5 transition-all cursor-pointer ${
                                            isSelected
                                              ? art === 'el'
                                                ? 'border-blue-600 bg-blue-50 text-blue-950 shadow-xs'
                                                : 'border-rose-600 bg-rose-50 text-rose-950 shadow-xs'
                                              : 'border-slate-200 bg-white hover:border-indigo-500 hover:bg-slate-50 text-slate-700'
                                          }`}
                                        >
                                          <span className="font-mono text-xl">{art}</span>
                                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition ${
                                            isSelected 
                                              ? art === 'el' 
                                                ? 'border-blue-600 bg-blue-600 text-white' 
                                                : 'border-rose-600 bg-rose-600 text-white' 
                                              : 'border-slate-200'
                                          }`}>
                                            {isSelected && <span className="text-[10px]">✓</span>}
                                          </div>
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* --- SECTION 3: INTERACTIVE WORD PAIR MATCHING --- */}
                      {activeQuizSection === 3 && (
                        <div className="space-y-6">
                          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                            <span className="px-2.5 py-1 bg-indigo-100 text-indigo-700 font-extrabold rounded-lg text-[10px] uppercase tracking-wider">
                              Բաժին 3: Միացրու բառերը (10 զույգ)
                            </span>
                            <h3 className="text-2xl font-bold text-slate-950 font-display">Միացրու իսպաներեն բառը հայերենի հետ</h3>
                            <p className="text-xs text-slate-400">Ինտերակտիվ խաղ: Սկզբում ընտրիր իսպաներեն բառը ձախից, այնուհետև դրա թարգմանությունը աջից: Գտիր բոլոր 10 համապատասխանությունները։</p>
                          </div>

                          {/* Matching progress info bar */}
                          <div className="bg-slate-900 text-white rounded-2xl p-4 flex justify-between items-center shadow-xs">
                            <div className="flex items-center gap-2">
                              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                              <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">Զույգերի կարգավիճակը:</span>
                            </div>
                            <span className="text-sm font-black text-emerald-400 font-mono">
                              Միացված է {matchedIds.length}՝ 10 բառից
                            </span>
                          </div>

                          {/* Grid matching columns */}
                          <div className="grid grid-cols-2 gap-4">
                            {/* Spanish column */}
                            <div className="space-y-2">
                              <div className="text-center font-bold text-xs uppercase tracking-widest text-slate-400 mb-2 font-mono">🇪🇸 Իսպաներեն</div>
                              {shuffledSpanish.map((word) => {
                                const isMatched = matchedIds.includes(word.id);
                                const isSelected = selectedSpanishId === word.id;
                                const isError = matchError?.spanishId === word.id;

                                return (
                                  <button
                                    key={`span-${word.id}`}
                                    disabled={isMatched}
                                    onClick={() => handleSpanishClick(word.id)}
                                    className={`w-full py-3.5 px-4 rounded-xl border text-sm font-bold text-left transition-all duration-200 cursor-pointer flex justify-between items-center ${
                                      isMatched 
                                        ? 'bg-emerald-100/75 border-emerald-300 text-emerald-900 opacity-50 line-through cursor-not-allowed' 
                                        : isError
                                          ? 'bg-red-100 border-red-400 text-red-900 animate-shake'
                                          : isSelected
                                            ? 'bg-indigo-600 border-indigo-600 text-white ring-2 ring-indigo-300 transform scale-[1.01]'
                                            : 'bg-white hover:bg-indigo-50/50 border-slate-200 text-slate-800'
                                    }`}
                                  >
                                    <span>{word.spanish}</span>
                                    {isMatched && <span className="text-xs">✓</span>}
                                  </button>
                                );
                              })}
                            </div>

                            {/* Armenian column */}
                            <div className="space-y-2">
                              <div className="text-center font-bold text-xs uppercase tracking-widest text-slate-400 mb-2 font-mono">🇦🇲 Հայերեն</div>
                              {shuffledArmenian.map((word) => {
                                const isMatched = matchedIds.includes(word.id);
                                const isSelected = selectedArmenianId === word.id;
                                const isError = matchError?.armenianId === word.id;

                                return (
                                  <button
                                    key={`arm-${word.id}`}
                                    disabled={isMatched}
                                    onClick={() => handleArmenianClick(word.id)}
                                    className={`w-full py-3.5 px-4 rounded-xl border text-sm font-bold text-right transition-all duration-200 cursor-pointer flex justify-between items-center ${
                                      isMatched 
                                        ? 'bg-emerald-100/75 border-emerald-300 text-emerald-900 opacity-50 line-through cursor-not-allowed' 
                                        : isError
                                          ? 'bg-red-100 border-red-400 text-red-900 animate-shake'
                                          : isSelected
                                            ? 'bg-indigo-600 border-indigo-600 text-white ring-2 ring-indigo-300 transform scale-[1.01]'
                                            : 'bg-white hover:bg-indigo-50/50 border-slate-200 text-slate-800'
                                    }`}
                                  >
                                    {isMatched && <span className="text-xs">✓</span>}
                                    <span>{word.armenian}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div className="text-center">
                            <button
                              onClick={initMatchingGame}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-500 transition"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Բառերը նորից խառնել</span>
                            </button>
                          </div>
                        </div>
                      )}

                      {/* --- SECTION 4: FILL THE GAP IN SENTENCES --- */}
                      {activeQuizSection === 4 && (
                        <div className="space-y-6">
                          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                            <span className="px-2.5 py-1 bg-indigo-100 text-indigo-700 font-extrabold rounded-lg text-[10px] uppercase tracking-wider">
                              Բաժին 4: Լրացրու բացթողումը նախադասության մեջ (10 նախադասություն)
                            </span>
                            <h3 className="text-2xl font-bold text-slate-950 font-display">Ընտրիր իմաստով համապատասխանող բառը</h3>
                            <p className="text-xs text-slate-400">Կարդա պարզ նախադասությունը և տեղադրիր առաջարկվածներից ճիշտ իսպաներեն բառը:</p>
                          </div>

                          <div className="space-y-4">
                            {PART_4_QUESTIONS.map((q, idx) => (
                              <div key={q.id} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
                                <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                                  <span className="font-bold text-slate-400 text-xs font-mono">Նախադասություն {idx + 1}՝ 10-ից</span>
                                  <span className="text-[11px] font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded italic">
                                    Թարգմանություն: « {q.translation} »
                                  </span>
                                </div>
                                
                                <div className="text-lg font-bold text-slate-900 py-2 leading-relaxed">
                                  {q.sentenceBefore}
                                  <span className="px-3 py-0.5 mx-1 bg-indigo-100 text-indigo-700 rounded-lg font-black border border-indigo-200 inline-block min-w-[120px] text-center shadow-xs">
                                    {answersPart4[q.id] || '_______'}
                                  </span>
                                  {q.sentenceAfter}
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                                  {q.options.map((opt, optIdx) => {
                                    const isSelected = answersPart4[q.id] === opt;
                                    return (
                                      <button
                                        key={opt}
                                        onClick={() => setAnswersPart4(prev => ({ ...prev, [q.id]: opt }))}
                                        className={`group flex items-center justify-between p-3 border-2 rounded-xl transition text-left cursor-pointer ${
                                          isSelected
                                            ? 'border-indigo-600 bg-indigo-50/50 text-indigo-950 font-bold'
                                            : 'border-slate-200 bg-white hover:border-indigo-500 hover:bg-slate-50 text-slate-700'
                                        }`}
                                      >
                                        <div className="flex items-center gap-2">
                                          <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] transition ${
                                            isSelected 
                                              ? 'bg-indigo-600 text-white' 
                                              : 'bg-slate-100 text-slate-400'
                                          }`}>
                                            {getOptionLabel(optIdx)}
                                          </div>
                                          <span className="text-sm font-bold text-slate-800">{opt}</span>
                                        </div>
                                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition ${
                                          isSelected ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200'
                                        }`}>
                                          {isSelected && <span className="text-[8px]">✓</span>}
                                        </div>
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* --- SECTION 5: MINI-DIALOGUE --- */}
                      {activeQuizSection === 5 && (
                        <div className="space-y-6">
                          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                            <span className="px-2.5 py-1 bg-indigo-100 text-indigo-700 font-extrabold rounded-lg text-[10px] uppercase tracking-wider">
                              Բաժին 5: Մինի երկխոսություն (5 բացթողում)
                            </span>
                            <h3 className="text-2xl font-bold text-slate-950 font-display">Կարլոսի և Աննայի երկխոսությունը</h3>
                            <p className="text-xs text-slate-400">Օգնիր ընկերներին՝ Կարլոսին և Աննային, զրուցել իսպաներենով՝ երկխոսության ամպիկներում ընտրելով ճիշտ բառերը:</p>
                          </div>

                          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
                            {PART_5_DIALOGUE.map((line) => {
                              const isCarlos = line.speaker === 'Carlos';
                              return (
                                <div 
                                  key={line.id} 
                                  className={`flex gap-3.5 items-start ${isCarlos ? 'flex-row' : 'flex-row-reverse'}`}
                                >
                                  {/* Speaker Circle avatar */}
                                  <div className="w-11 h-11 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-2xl shrink-0 shadow-xs">
                                    {line.avatar}
                                  </div>

                                  <div className="space-y-1.5 max-w-[80%]">
                                    <span className={`text-[10px] font-bold block tracking-wider uppercase ${isCarlos ? 'text-indigo-600 text-left' : 'text-rose-600 text-right'}`}>
                                      {line.speaker}
                                    </span>

                                    {/* Dialogue Balloon bubble */}
                                    <div className={`p-4 rounded-2xl text-sm ${
                                      isCarlos 
                                        ? 'bg-indigo-50/70 text-indigo-950 rounded-tl-none border border-indigo-100' 
                                        : 'bg-rose-50/70 text-rose-950 rounded-tr-none border border-rose-100'
                                    }`}>
                                      <div className="font-bold text-slate-900 leading-relaxed text-base">
                                        {line.textBefore}
                                        <span className="inline-block px-3 py-0.5 mx-1.5 bg-white text-indigo-600 font-black rounded-lg border border-indigo-200 min-w-[110px] text-center shadow-xs">
                                          {answersPart5[line.blankId] || '_______'}
                                        </span>
                                        {line.textAfter}
                                      </div>
                                      
                                      <p className="text-[11px] text-slate-400 mt-2.5 border-t border-slate-200/50 pt-1.5 italic">
                                        Օգնություն: {line.translation}
                                      </p>
                                    </div>

                                    {/* Choice Buttons */}
                                    <div className={`flex flex-wrap gap-1.5 pt-1 ${isCarlos ? 'justify-start' : 'justify-end'}`}>
                                      {line.options.map((opt) => {
                                        const isSelected = answersPart5[line.blankId] === opt;
                                        return (
                                          <button
                                            key={opt}
                                            onClick={() => setAnswersPart5(prev => ({ ...prev, [line.blankId]: opt }))}
                                            className={`py-1.5 px-3 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                                              isSelected
                                                ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                                                : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-600'
                                            }`}
                                          >
                                            {opt}
                                          </button>
                                        );
                                      })}
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* QUIZ SECTION BOTTOM CONTROLS */}
                      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex justify-between items-center gap-3">
                        <button
                          disabled={activeQuizSection === 1}
                          onClick={() => setActiveQuizSection(prev => prev - 1)}
                          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition border cursor-pointer ${
                            activeQuizSection === 1
                              ? 'bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed'
                              : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                          }`}
                        >
                          Հետ
                        </button>

                        <div className="flex items-center gap-2">
                          {activeQuizSection < 5 ? (
                            <button
                              onClick={() => setActiveQuizSection(prev => prev + 1)}
                              className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold rounded-xl text-xs transition shadow-xs cursor-pointer flex items-center gap-1"
                            >
                              <span>Առաջ</span>
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          ) : (
                            <button
                              onClick={submitQuiz}
                              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl text-xs transition shadow-xs cursor-pointer animate-pulse"
                            >
                              Հանձնել թեստը 📝
                            </button>
                          )}
                        </div>
                      </div>

                    </div>
                  )}

                  {/* SUBMITTED RESULT VIEW */}
                  {quizStatus === 'submitted' && (
                    <motion.div
                      initial={{ scale: 0.97, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md text-center space-y-6"
                    >
                      <div className="inline-flex p-4 bg-indigo-50 text-indigo-600 rounded-full">
                        <Award className="w-12 h-12" />
                      </div>

                      <div className="space-y-2">
                        <h2 className="text-3xl font-bold text-slate-900 font-display">Թեստն ավարտվեց: Ապրե՛ս: 🎉</h2>
                        <p className="text-slate-500 max-w-md mx-auto text-sm leading-relaxed">
                          Դու հսկայական աշխատանք ես կատարել իսպաներեն բառեր սովորելու համար: Արի՛ ստուգենք քո արդյունքները:
                        </p>
                      </div>

                      {/* Circular/Linear Score Ring */}
                      <div className="py-4 max-w-xs mx-auto">
                        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-5 text-center">
                          <span className="text-5xl font-black text-indigo-700 block tracking-tight font-display">
                            {scores.percentage}%
                          </span>
                          <span className="text-[10px] text-indigo-400 font-extrabold uppercase tracking-widest block mt-1">
                            Ճիշտ պատասխաններ
                          </span>
                          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full mt-3 inline-block border border-emerald-100">
                            {scores.total}՝ {scores.max}-ից ճիշտ է
                          </span>
                        </div>
                      </div>

                      {/* Score breakdown list */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto text-left">
                        
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                          <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Բաժին 1: Թարգմանություն</span>
                          <div className="flex justify-between items-center text-slate-800">
                            <span className="font-semibold text-xs">Ճիշտ թարգմանություններ</span>
                            <span className="font-bold text-slate-900 bg-indigo-100/50 text-indigo-700 px-2.5 py-0.5 rounded text-xs">{scores.part1} / 10</span>
                          </div>
                        </div>

                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                          <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Բաժին 2: Հոդեր</span>
                          <div className="flex justify-between items-center text-slate-800">
                            <span className="font-semibold text-xs">el / la հոդերը</span>
                            <span className="font-bold text-slate-900 bg-indigo-100/50 text-indigo-700 px-2.5 py-0.5 rounded text-xs">{scores.part2} / 10</span>
                          </div>
                        </div>

                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                          <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Բաժին 3: Միացում</span>
                          <div className="flex justify-between items-center text-slate-800">
                            <span className="font-semibold text-xs">Բառերի զույգերի որոնում</span>
                            <span className="font-bold text-slate-900 bg-indigo-100/50 text-indigo-700 px-2.5 py-0.5 rounded text-xs">{scores.part3} / 10</span>
                          </div>
                        </div>

                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                          <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Բաժին 4: Բացթողումներ</span>
                          <div className="flex justify-between items-center text-slate-800">
                            <span className="font-semibold text-xs">Պարզ նախադասություններ</span>
                            <span className="font-bold text-slate-900 bg-indigo-100/50 text-indigo-700 px-2.5 py-0.5 rounded text-xs">{scores.part4} / 10</span>
                          </div>
                        </div>

                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 sm:col-span-2">
                          <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Բաժին 5: Երկխոսություն</span>
                          <div className="flex justify-between items-center text-slate-800">
                            <span className="font-semibold text-xs">Կարլոսի և Աննայի երկխոսությունը</span>
                            <span className="font-bold text-slate-900 bg-indigo-100/50 text-indigo-700 px-2.5 py-0.5 rounded text-xs">{scores.part5} / 5</span>
                          </div>
                        </div>

                      </div>

                      <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                        <button
                          onClick={resetQuiz}
                          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold rounded-xl transition shadow-xs cursor-pointer"
                        >
                          <RotateCcw className="w-4 h-4" />
                          <span>Հանձնել թեստը նորից</span>
                        </button>
                        <button
                          onClick={() => setActiveTab('answers')}
                          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-extrabold rounded-xl transition shadow-xs cursor-pointer"
                        >
                          <FileText className="w-4 h-4" />
                          <span>Դիտել հուշաթերթիկը</span>
                        </button>
                      </div>
                    </motion.div>
                  )}

                </motion.div>
              )}

              {/* === TAB 3: ANSWERS / STUDY SHEET === */}
              {activeTab === 'answers' && (
                <motion.div
                  key="answers-view"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-6"
                >
                  
                  {/* Informative Header Key */}
                  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
                    <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-bold uppercase tracking-wider">
                      Հուշաթերթիկ և պատասխաններ
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">Առաջադրանքների ճիշտ պատասխանները</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      Այստեղ հավաքված են թեստի բոլոր 5 բաժինների ճիշտ պատասխանները: Դու միշտ կարող ես օգտագործել այս էջը ինքնաստուգման, հոդերը հիշելու և պատրաստվելու համար։
                    </p>
                  </div>

                  {/* Part 1 Keys */}
                  <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
                    <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                      <span className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-700 font-bold text-xs flex items-center justify-center border border-indigo-100">1</span>
                      <h4 className="font-extrabold text-slate-900 text-base font-display">Բաժին 1: Բառերի թարգմանությունը հայերեն</h4>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      {PART_1_QUESTIONS.map((q) => (
                        <div key={`ans-key-p1-${q.id}`} className="flex justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                          <span className="font-bold text-slate-700">🇪🇸 {q.word}</span>
                          <span className="font-bold text-indigo-600">🇦🇲 {q.correctAnswer}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Part 2 Keys */}
                  <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
                    <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                      <span className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-700 font-bold text-xs flex items-center justify-center border border-indigo-100">2</span>
                      <h4 className="font-extrabold text-slate-900 text-base font-display">Բաժին 2: Սեռի հոդերը (el / la)</h4>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      {PART_2_QUESTIONS.map((q) => {
                        const arm = WORDS_DATABASE.find(w => w.spanishNoArticle === q.wordNoArticle)?.armenian;
                        return (
                          <div key={`ans-key-p2-${q.id}`} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-100">
                            <div>
                              <span className={`px-2 py-0.5 rounded font-mono font-black mr-2 text-xs uppercase ${
                                q.correctAnswer === 'el' ? 'bg-blue-50 text-blue-800' : 'bg-rose-50 text-rose-800'
                              }`}>
                                {q.correctAnswer}
                              </span>
                              <span className="font-bold text-slate-800">{q.wordNoArticle}</span>
                            </div>
                            <span className="text-slate-400 text-xs">({arm})</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Part 3 Keys */}
                  <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
                    <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                      <span className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-700 font-bold text-xs flex items-center justify-center border border-indigo-100">3</span>
                      <h4 className="font-extrabold text-slate-900 text-base font-display">Բաժին 3: Համապատասխանության զույգեր</h4>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      {PART_3_WORDS.map((w) => (
                        <div key={`ans-key-p3-${w.id}`} className="flex justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                          <span className="font-bold text-slate-800">🇪🇸 {w.spanish}</span>
                          <span className="text-emerald-600 font-bold">🇦🇲 {w.armenian}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Part 4 Keys */}
                  <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
                    <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                      <span className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-700 font-bold text-xs flex items-center justify-center border border-indigo-100">4</span>
                      <h4 className="font-extrabold text-slate-900 text-base font-display">Բաժին 4: Բաց թողնված բառերը նախադասություններում</h4>
                    </div>
                    <div className="space-y-3 text-sm">
                      {PART_4_QUESTIONS.map((q) => (
                        <div key={`ans-key-p4-${q.id}`} className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                          <div className="font-bold text-slate-900">
                            {q.sentenceBefore}
                            <span className="text-indigo-700 bg-indigo-100 px-2.5 py-0.5 rounded font-black border border-indigo-200">{q.correctAnswer}</span>
                            {q.sentenceAfter}
                          </div>
                          <div className="text-xs text-slate-400 italic">Թարգմանություն: « {q.translation} »</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Part 5 Keys */}
                  <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
                    <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                      <span className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-700 font-bold text-xs flex items-center justify-center border border-indigo-100">5</span>
                      <h4 className="font-extrabold text-slate-900 text-base font-display">Բաժին 5: Երկխոսության ռեպլիկներ</h4>
                    </div>
                    <div className="space-y-3.5 text-sm">
                      {PART_5_DIALOGUE.map((line) => (
                        <div key={`ans-key-p5-${line.id}`} className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 space-y-1.5 flex justify-between items-start gap-4">
                          <div className="space-y-1">
                            <span className="text-xs font-bold text-slate-400 block">{line.speaker}:</span>
                            <div className="font-bold text-slate-900">
                              ... {line.textBefore} <span className="text-indigo-700 bg-indigo-100 px-2.5 py-0.5 rounded font-black border border-indigo-200">{line.correctAnswer}</span> {line.textAfter}
                            </div>
                            <p className="text-xs text-slate-400 italic">« {line.translation} »</p>
                          </div>
                          <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded shrink-0">
                            Բացթողում #{line.blankId}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                </motion.div>
              )}

            </AnimatePresence>

          </div>
        </main>

      </div>

      {/* Styled Footer */}
      <footer className="mt-auto py-6 bg-white border-t border-slate-200 text-center text-slate-400 space-y-2 shrink-0 z-10">
        <div className="flex justify-center gap-2 text-xs sm:text-sm text-slate-500 font-semibold items-center">
          <span>Պատրաստված է 12 տարեկան աշակերտների համար</span>
          <span>•</span>
          <span className="flex items-center gap-1 text-indigo-600">
            <Heart className="w-4 h-4 fill-current text-rose-500" />
            Իսպաներեն և Հայերեն
          </span>
        </div>
        <p className="text-[10px] sm:text-xs max-w-md mx-auto leading-relaxed text-slate-400 px-4">
          Բոլոր հրահանգները գրված են հայերենով: Բառարանը պարունակում է առաջադրանքով թույլատրված 40 բառերը՝ հայերեն թարգմանությամբ:
        </p>
      </footer>

    </div>
  );
}
