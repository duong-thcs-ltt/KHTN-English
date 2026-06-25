import { useState, FormEvent, useEffect } from "react";
import { 
  Globe, 
  BookOpen, 
  Sparkles, 
  HelpCircle, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Compass, 
  Award,
  RotateCcw,
  X,
  ArrowRight,
  GraduationCap,
  Lightbulb,
  Zap,
  Flame,
  ShieldCheck,
  Layers,
  FlaskConical,
  Cpu,
  Play,
  Check,
  AlertCircle,
  Timer,
  ChevronRight,
  Volume2
} from "lucide-react";

import { keyVocabList, scienceQuestions, assertionQuestions } from "./data";

// Types
interface WordCloudWord {
  text: string;
  count: number;
}

// keyVocabList is imported from ./data

export default function App() {
  // Global Bilingual Mode Toggle
  const [showEnglish, setShowEnglish] = useState(true);
  
  // Current step state (1 to 6)
  const [currentStep, setCurrentStep] = useState(1);

  // Vocabulary states
  const [activeVocabTab, setActiveVocabTab] = useState<"table" | "flashcards">("table");
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [flashcardFlipped, setFlashcardFlipped] = useState(false);
  const [vocabSearch, setVocabSearch] = useState("");

  // --- Step 1: Warm-up states ---
  const [customWord, setCustomWord] = useState("");
  const [brainstormedWords, setBrainstormedWords] = useState<WordCloudWord[]>([
    { text: "shiny", count: 3 },
    { text: "hot", count: 4 },
    { text: "electricity", count: 5 },
    { text: "malleable", count: 2 },
    { text: "heavy", count: 1 },
    { text: "hard", count: 3 },
    { text: "sáng bóng", count: 4 },
    { text: "dẫn điện", count: 5 },
    { text: "nóng", count: 3 },
    { text: "dẻo", count: 2 },
  ]);

  const addBrainstormWord = (word: string) => {
    const trimmed = word.trim().toLowerCase();
    if (!trimmed) return;
    setBrainstormedWords(prev => {
      const existing = prev.find(w => w.text.toLowerCase() === trimmed);
      if (existing) {
        return prev.map(w => w.text.toLowerCase() === trimmed ? { ...w, count: w.count + 1 } : w);
      }
      return [...prev, { text: trimmed, count: 1 }];
    });
  };

  // --- Step 2: New Content states ---
  const [revealedConcepts, setRevealedConcepts] = useState<string[]>([]);
  const toggleRevealConcept = (id: string) => {
    if (revealedConcepts.includes(id)) {
      setRevealedConcepts(prev => prev.filter(item => item !== id));
    } else {
      setRevealedConcepts(prev => [...prev, id]);
    }
  };

  // --- Step 3: Guided Practice states ---
  const [reactionStep, setReactionStep] = useState(0); // 0: empty, 1: Fe added, 2: HCl added (reaction begins), 3: full reaction
  const [guidedEquation, setGuidedEquation] = useState({ coeff: "", isCorrect: null as boolean | null });
  const [guidedFillIn, setGuidedFillIn] = useState({ p1: "", p2: "", isCorrect: null as boolean | null });

  // --- Step 4: Independent Practice states ---
  // Station 1: Circuit simulation
  const [selectedStation1Metal, setSelectedStation1Metal] = useState("");
  // Station 2: Zinc + CuSO4
  const [station2Step, setStation2Step] = useState(0); // 0: blue solution, 1: zinc added, 2: copper deposited
  // Lab reports
  const [labReport1, setLabReport1] = useState({ copper: "", wood: "" });
  const [labReport2, setLabReport2] = useState({ znCu: "", isCorrect: null as boolean | null });

  // --- Step 5: Output/Production states ---
  const [selectedPresentationProperty, setSelectedPresentationProperty] = useState("malleability");
  const [selectedPresentationMetal, setSelectedPresentationMetal] = useState("Gold");
  const [presentationApplication, setPresentationApplication] = useState("");
  const [presentationSlides, setPresentationSlides] = useState<Array<{property: string, metal: string, app: string, id: number}>>([]);
  const [timerCount, setTimerCount] = useState(120);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (timerRunning && timerCount > 0) {
      interval = setInterval(() => {
        setTimerCount(prev => prev - 1);
      }, 1000);
    } else if (timerCount === 0) {
      setTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [timerRunning, timerCount]);

  // --- Step 6: Assessment Exit Ticket states ---
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [assertionsAnswers, setAssertionsAnswers] = useState<Record<string, string>>({
    a: "",
    b: "",
    c: "",
    d: "",
    e: ""
  });
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  
  // Vocabulary matching
  const [matchingPairs, setMatchingPairs] = useState<Record<string, string>>({
    "metal": "",
    "malleable": "",
    "malleability": "",
    "conduct electricity": "",
    "conduct heat": "",
    "metallic lustre": "",
    "shiny": "",
    "bend": "",
    "hammer": "",
    "wire": "",
    "spoon": "",
    "jewellery": "",
  });
  const [vocabSubmitted, setVocabSubmitted] = useState(false);
  const [vocabScore, setVocabScore] = useState(0);

  const handleStepClick = (step: number) => {
    setCurrentStep(step);
  };

  const checkGuidedEquation = () => {
    if (guidedEquation.coeff === "2") {
      setGuidedEquation(prev => ({ ...prev, isCorrect: true }));
    } else {
      setGuidedEquation(prev => ({ ...prev, isCorrect: false }));
    }
  };

  const checkGuidedFillIn = () => {
    const isOk = guidedFillIn.p1.toLowerCase().trim() === "hydrogen" || guidedFillIn.p1.toLowerCase().trim() === "hidro" || guidedFillIn.p1.toLowerCase().trim() === "h2";
    setGuidedFillIn(prev => ({ ...prev, isCorrect: isOk }));
  };

  const handleStation1Select = (metal: string) => {
    setSelectedStation1Metal(metal);
  };

  const triggerStation2 = () => {
    if (station2Step < 2) {
      setStation2Step(prev => prev + 1);
    }
  };

  const checkLabReport2 = () => {
    if (labReport2.znCu === "zn_cu") {
      setLabReport2(prev => ({ ...prev, isCorrect: true }));
    } else {
      setLabReport2(prev => ({ ...prev, isCorrect: false }));
    }
  };

  const handleCreateSlide = (e: FormEvent) => {
    e.preventDefault();
    if (!presentationApplication.trim()) return;
    setPresentationSlides([
      ...presentationSlides,
      {
        property: selectedPresentationProperty,
        metal: selectedPresentationMetal,
        app: presentationApplication,
        id: Date.now()
      }
    ]);
    setPresentationApplication("");
  };

  // scienceQuestions and assertionQuestions are imported from ./data

  const handleQuizSubmit = () => {
    let score = 0;
    scienceQuestions.forEach(q => {
      if (quizAnswers[q.id] === q.correct) {
        score++;
      }
    });
    assertionQuestions.forEach(item => {
      if (assertionsAnswers[item.id] === item.correct) {
        score++;
      }
    });
    setQuizScore(score);
    setQuizSubmitted(true);
  };

  const handleVocabSubmit = () => {
    let score = 0;
    if (matchingPairs["metal"] === "kim loại") score++;
    if (matchingPairs["malleable"] === "có tính dẻo") score++;
    if (matchingPairs["malleability"] === "tính dẻo") score++;
    if (matchingPairs["conduct electricity"] === "dẫn điện") score++;
    if (matchingPairs["conduct heat"] === "dẫn nhiệt") score++;
    if (matchingPairs["metallic lustre"] === "ánh kim") score++;
    if (matchingPairs["shiny"] === "sáng bóng") score++;
    if (matchingPairs["bend"] === "uốn cong") score++;
    if (matchingPairs["hammer"] === "búa") score++;
    if (matchingPairs["wire"] === "dây điện") score++;
    if (matchingPairs["spoon"] === "thìa") score++;
    if (matchingPairs["jewellery"] === "trang sức") score++;
    setVocabScore(score);
    setVocabSubmitted(true);
  };

  return (
    <div id="main-container" className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-16 antialiased selection:bg-indigo-600/15 selection:text-indigo-950">
      
      {/* HEADER SECTION - Beautiful, Professional, Wide layout */}
      <header id="app-header" className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-600 text-white rounded-2xl shadow-md hidden sm:block">
              <GraduationCap className="w-8 h-8" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span id="badge-khtn" className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-100 text-indigo-800 rounded-lg font-bold border border-indigo-200 text-xs sm:text-sm">
                  <span>KHTN 9 • CLIL Lesson</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-100 text-emerald-850 rounded-lg font-bold border border-emerald-200 text-xs sm:text-sm">
                  <span>Trực quan hóa sinh động</span>
                </span>
              </div>
              <h1 id="title-app" className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
                Bài 18: Tính chất chung của kim loại
              </h1>
              <p id="subtitle-app" className="text-sm sm:text-base text-slate-500 font-medium">Lesson 18: General Physical & Chemical Properties of Metals</p>
            </div>
          </div>

          {/* Bilingual Toggle Button - Styled beautifully */}
          <div id="lang-toggle-box" className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 shadow-inner w-full md:w-auto justify-center">
            <button
              id="btn-bilingual"
              onClick={() => setShowEnglish(true)}
              className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 ${
                showEnglish 
                  ? "bg-white text-indigo-750 shadow-md border border-slate-200/80 scale-102" 
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              🇻🇳🇬🇧 Song ngữ / Bilingual
            </button>
            <button
              id="btn-vi-only"
              onClick={() => setShowEnglish(false)}
              className={`flex-1 md:flex-none px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 ${
                !showEnglish 
                  ? "bg-white text-indigo-755 shadow-md border border-slate-200/80 scale-102" 
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              🇻🇳 Tiếng Việt
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        
        {/* PREMIUM HERO BANNER - Matching user reference image exactly */}
        <section 
          id="hero-banner" 
          className="relative rounded-3xl overflow-hidden bg-slate-950 border border-slate-800 shadow-xl min-h-[380px] sm:min-h-[460px] flex flex-col justify-center px-6 py-10 sm:px-12 sm:py-16 md:px-16 md:py-20 bg-cover bg-center"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1920')` 
          }}
        >
          {/* Dark high-contrast overlay to ensure perfect text accessibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/40 to-slate-950/70 pointer-events-none" />
          
          <div className="relative z-10 space-y-6">
            {/* Top capsule badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-white font-black tracking-widest text-[10px] sm:text-xs uppercase max-w-max select-none animate-pulse">
              <span>✨ NATURAL SCIENCE · GRADE 9 · KHOA HỌC TỰ NHIÊN 9</span>
            </div>

            {/* Lesson Indicators */}
            <div className="space-y-1.5">
              <p className="text-xs sm:text-sm font-black text-white/95 uppercase tracking-wider leading-snug drop-shadow-sm">
                LESSON 18: GENERAL PROPERTIES OF METALS — I. PHYSICAL PROPERTIES
              </p>
              <p className="text-xs sm:text-sm font-bold text-white/70 leading-normal drop-shadow-sm">
                Bài 18: Tính chất chung của kim loại — I. Tính chất vật lý
              </p>
            </div>

            {/* Huge Main Title */}
            <div className="space-y-1">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-none tracking-tight drop-shadow-lg">
                Physical Properties
              </h1>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-none tracking-tight drop-shadow-lg">
                of Metals
              </h1>
            </div>

            {/* Gold/Orange Subtitle */}
            <p className="text-xl sm:text-2xl md:text-3xl font-extrabold text-amber-400 drop-shadow-md">
              Tính chất vật lí của kim loại
            </p>

            {/* Short Descriptions */}
            <div className="space-y-2 max-w-3xl border-t border-white/10 pt-6 mt-4">
              <p className="text-sm sm:text-base md:text-lg font-semibold text-white/95 leading-relaxed drop-shadow-sm">
                A bilingual interactive lesson for 9th graders. Discover why metals are essential to our everyday world.
              </p>
              <p className="text-xs sm:text-sm text-white/75 font-medium leading-relaxed drop-shadow-sm">
                Bài giảng tương tác song ngữ dành cho học sinh lớp 9. Cùng khám phá vì sao kim loại lại quan trọng trong cuộc sống.
              </p>
            </div>
          </div>
        </section>

        {/* PROGRESS STEP NAVIGATION - Huge, professional tabs */}
        <section id="progress-stepper" className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-extrabold text-slate-500 uppercase tracking-widest mb-4 px-2">
            <Compass className="w-5 h-5 text-indigo-600" />
            <span>Tiến trình bài học / Lesson Procedure Steps</span>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
            {[
              { num: 1, label_vi: "1. Khởi động", label_en: "1. Warm-up Hook" },
              { num: 2, label_vi: "2. Kiến thức mới", label_en: "2. New Knowledge" },
              { num: 3, label_vi: "3. Luyện tập chung", label_en: "3. Guided Labs" },
              { num: 4, label_vi: "4. Thực hành độc lập", label_en: "4. Indep. Practice" },
              { num: 5, label_vi: "5. Báo cáo nhóm", label_en: "5. Group Output" },
              { num: 6, label_vi: "6. Đánh giá cuối bài", label_en: "6. Assessment Match" }
            ].map((step) => {
              const isActive = currentStep === step.num;
              return (
                <button
                  key={step.num}
                  id={`btn-step-${step.num}`}
                  onClick={() => handleStepClick(step.num)}
                  className={`flex flex-col text-left p-4 rounded-2xl transition-all duration-300 border-2 relative overflow-hidden group shadow-xs ${
                    isActive 
                      ? "bg-indigo-650 border-indigo-600 text-white shadow-indigo-200 shadow-md translate-y-[-2px]" 
                      : "bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-slate-100/80 hover:border-slate-300"
                  }`}
                >
                  <span className={`text-[11px] font-extrabold tracking-widest uppercase mb-1.5 ${isActive ? "text-indigo-200" : "text-slate-400"}`}>
                    Bước {step.num} / Step 0{step.num}
                  </span>
                  <span className="font-bold text-sm sm:text-base leading-tight truncate">{step.label_vi}</span>
                  {showEnglish && (
                    <span className={`text-xs font-medium mt-0.5 truncate ${isActive ? "text-indigo-100/90" : "text-slate-400"}`}>
                      {step.label_en}
                    </span>
                  )}
                  {isActive && (
                    <div className="absolute right-2 top-2 w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* STEP CONTENT SWITCHBOARD */}
        <div id="step-content-box" className="min-h-[500px]">
          
          {/* STEP 1: WARM-UP / HOOK */}
          {currentStep === 1 && (
            <div id="step-1-content" className="max-w-4xl mx-auto space-y-8 animate-fade-in">
              
              <div className="bg-white border-2 border-slate-200 rounded-3xl p-8 shadow-sm space-y-6">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-black text-indigo-650 uppercase tracking-widest">
                  <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
                  <span>
                    {showEnglish ? (
                      <>
                        <strong className="text-indigo-900">WARM-UP ACTIVITY</strong>{" "}
                        <span className="text-slate-400 text-xs font-normal font-sans">(Hoạt động khởi động tương tác)</span>
                      </>
                    ) : (
                      "Hoạt động khởi động tương tác"
                    )}
                  </span>
                </div>

                <div>
                  {showEnglish && (
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-indigo-950 tracking-tight leading-tight mb-2">
                      Observe the real physical objects and brainstorm adjectives describing metals.
                    </h2>
                  )}
                  <p className="text-base sm:text-lg font-bold text-slate-500">
                    Quan sát mẫu vật thật và trả lời câu hỏi khởi động.
                  </p>
                </div>

                {/* Physical items grid - Large and beautiful cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 font-sans">
                  {/* Item 1 */}
                  <div className="bg-amber-50/50 border-2 border-amber-200/60 p-6 rounded-2xl flex flex-col items-center text-center space-y-3 shadow-xs hover:shadow-sm transition-all duration-300">
                    <div className="w-16 h-16 rounded-2xl bg-amber-100 flex items-center justify-center text-3xl shadow-xs">🔌</div>
                    {showEnglish ? (
                      <>
                        <span className="text-lg font-extrabold text-amber-950">Copper wire</span>
                        <span className="text-xs text-slate-500 font-bold">Dây đồng (Lõi dẫn điện chính)</span>
                      </>
                    ) : (
                      <>
                        <span className="text-base font-black text-amber-900">Dây đồng</span>
                        <span className="text-xs text-slate-400">Dùng làm lõi dẫn điện chính</span>
                      </>
                    )}
                  </div>

                  {/* Item 2 */}
                  <div className="bg-slate-100/50 border-2 border-slate-200 p-6 rounded-2xl flex flex-col items-center text-center space-y-3 shadow-xs hover:shadow-sm transition-all duration-300">
                    <div className="w-16 h-16 rounded-2xl bg-slate-200 flex items-center justify-center text-3xl shadow-xs">🍳</div>
                    {showEnglish ? (
                      <>
                        <span className="text-lg font-extrabold text-slate-950">Aluminum pot</span>
                        <span className="text-xs text-slate-500 font-bold">Nồi nhôm (Đun nấu thức ăn)</span>
                      </>
                    ) : (
                      <>
                        <span className="text-base font-black text-slate-900">Nồi nhôm</span>
                        <span className="text-xs text-slate-400">Dùng đun nấu thức ăn gia đình</span>
                      </>
                    )}
                  </div>

                  {/* Item 3 */}
                  <div className="bg-yellow-50/50 border-2 border-yellow-200/60 p-6 rounded-2xl flex flex-col items-center text-center space-y-3 shadow-xs hover:shadow-sm transition-all duration-300">
                    <div className="w-16 h-16 rounded-2xl bg-yellow-100 flex items-center justify-center text-3xl shadow-xs">💍</div>
                    {showEnglish ? (
                      <>
                        <span className="text-lg font-extrabold text-yellow-950">Gold ring</span>
                        <span className="text-xs text-slate-500 font-bold">Nhẫn vàng (Trang sức lấp lánh)</span>
                      </>
                    ) : (
                      <>
                        <span className="text-base font-black text-yellow-905">Nhẫn vàng</span>
                        <span className="text-xs text-slate-400">Trang sức quý giá lấp lánh</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Large high-contrast question blocks */}
                <div className="bg-slate-100/80 p-6 rounded-2xl space-y-6 border-l-8 border-indigo-600 shadow-xs">
                  {/* Question 1 */}
                  <div className="space-y-2">
                    <p className="text-xs sm:text-sm font-black text-indigo-700 uppercase tracking-widest">
                      {showEnglish ? "Question 1 / Câu hỏi 1:" : "Câu hỏi 1:"}
                    </p>
                    {showEnglish && (
                      <p className="text-lg sm:text-xl font-extrabold text-indigo-950 leading-relaxed">
                        "Why do we use copper for electrical wiring instead of iron?"
                      </p>
                    )}
                    <p className={`text-base sm:text-lg text-slate-600 font-medium ${showEnglish ? "pl-3 border-l-2 border-indigo-200 mt-1" : "font-extrabold text-slate-900"}`}>
                      "Tại sao chúng ta sử dụng đồng làm dây dẫn điện mà không sử dụng sắt?"
                    </p>
                  </div>

                  {/* Question 2 */}
                  <div className="space-y-2 border-t border-slate-250 pt-5">
                    <p className="text-xs sm:text-sm font-black text-indigo-700 uppercase tracking-widest">
                      {showEnglish ? "Question 2 / Câu hỏi 2:" : "Câu hỏi 2:"}
                    </p>
                    {showEnglish && (
                      <p className="text-lg sm:text-xl font-extrabold text-indigo-950 leading-relaxed">
                        "Why are jewelry pieces made of gold and silver so brilliantly shiny and reflective?"
                      </p>
                    )}
                    <p className={`text-base sm:text-lg text-slate-600 font-medium ${showEnglish ? "pl-3 border-l-2 border-indigo-200 mt-1" : "font-extrabold text-slate-900"}`}>
                      "Tại sao các món đồ trang sức chế tác bằng vàng, bạc lại sáng lấp lánh?"
                    </p>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* STEP 2: INTRODUCTION OF NEW CONTENT */}
          {currentStep === 2 && (
            <div id="step-2-content" className="space-y-8 animate-fade-in">
              
              {/* Core Presentation Section */}
              <div className="bg-white border-2 border-slate-200 rounded-3xl p-8 shadow-sm space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-black text-indigo-600 uppercase tracking-widest">
                    <BookOpen className="w-5 h-5 text-indigo-500" />
                    <span>Bài học mới / New Concepts Presentation</span>
                  </div>
                  <span className="text-xs bg-slate-100 border border-slate-200 px-3 py-1 rounded-lg text-slate-600 font-extrabold self-start">Bản đồ tư duy tương tác</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
                  Hệ thống Tính chất Vật lí và Hóa học của Kim loại
                </h2>
                {showEnglish && (
                  <p className="text-base text-slate-500 font-medium italic -mt-2">
                    Click each property card to reveal detailed key bilingual vocabulary, explanations, and chemical processes.
                  </p>
                )}

                {/* GRAPHIC ORGANIZER GRID - Spacious, Professional */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
                  
                  {/* Left block: 4 Physical Properties */}
                  <div className="space-y-5">
                    <h3 className="text-sm font-black text-indigo-700 uppercase tracking-wider flex items-center gap-2 pb-2 border-b-2 border-indigo-100">
                      <span className="w-3 h-3 rounded-full bg-indigo-600"></span>
                      I. TÍNH CHẤT VẬT LÍ CHUNG (Physical Properties)
                    </h3>

                    <div className="grid grid-cols-1 gap-4">
                      {[
                        {
                          id: "malleability",
                          title_vi: "1. Tính dẻo",
                          title_en: "Malleability",
                          desc_vi: "Kim loại có thể dát mỏng, kéo sợi nhờ sự trượt của các lớp tinh thể kim loại dưới ngoại lực tác động mà không bị vỡ vụn.",
                          desc_en: "Allows metals to be rolled into sheets or drawn into wires because lattice layers can slide without fracturing.",
                          vocab_vi: "Khả năng dát mỏng, uốn cong",
                          vocab_en: "Capable of being hammered thin"
                        },
                        {
                          id: "electrical",
                          title_vi: "2. Tính dẫn điện",
                          title_en: "Electrical Conductivity",
                          desc_vi: "Nhờ electron tự do dịch chuyển có hướng dưới tác dụng của hiệu điện thế. Thứ tự dẫn điện tốt: Ag > Cu > Au > Al > Fe.",
                          desc_en: "Facilitated by free-moving electrons directed under voltage. Order of conductivity: Ag > Cu > Au > Al > Fe.",
                          vocab_vi: "Dòng điện, electron tự do",
                          vocab_en: "Electric current, free electrons"
                        },
                        {
                          id: "thermal",
                          title_vi: "3. Tính dẫn nhiệt",
                          title_en: "Thermal Conductivity",
                          desc_vi: "Electron tự do truyền nhiệt năng từ vùng nóng sang vùng lạnh nhanh chóng. Thường kim loại dẫn điện tốt cũng dẫn nhiệt tốt.",
                          desc_en: "Free electrons transfer kinetic energy quickly from hotter to cooler zones. High electric conductors often excel thermally.",
                          vocab_vi: "Nhiệt năng, truyền nhiệt",
                          vocab_en: "Thermal energy, heat transfer"
                        },
                        {
                          id: "luster",
                          title_vi: "4. Ánh kim",
                          title_en: "Metallic Luster",
                          desc_vi: "Các electron tự do hấp thụ và phản xạ hầu hết bước sóng ánh sáng nhìn thấy được tạo bề ngoài lấp lánh phản xạ tốt.",
                          desc_en: "Free electrons absorb and reflect back visible light wavelengths, giving a brilliant, reflective, shiny surface.",
                          vocab_vi: "Sự phản xạ ánh sáng, lấp lánh",
                          vocab_en: "Reflective shiny look"
                        }
                      ].map(item => {
                        const isRevealed = revealedConcepts.includes(item.id);
                        return (
                          <div
                            key={item.id}
                            className={`p-5 rounded-2xl border-2 transition-all duration-300 shadow-xs ${
                              isRevealed 
                                ? "bg-indigo-50/40 border-indigo-300 ring-2 ring-indigo-100" 
                                : "bg-slate-50 border-slate-200/80 hover:bg-slate-100/50 hover:border-slate-300"
                            }`}
                          >
                            <div className="flex justify-between items-center gap-4">
                              <div>
                                {showEnglish ? (
                                  <>
                                    <h4 className="font-extrabold text-indigo-950 text-base sm:text-lg">{item.title_en}</h4>
                                    <p className="text-xs sm:text-sm text-slate-500 font-bold">{item.title_vi}</p>
                                  </>
                                ) : (
                                  <h4 className="font-extrabold text-slate-900 text-base sm:text-lg">{item.title_vi}</h4>
                                )}
                              </div>
                              <button
                                onClick={() => toggleRevealConcept(item.id)}
                                className="text-xs sm:text-sm font-bold text-indigo-700 hover:text-white bg-white hover:bg-indigo-650 border border-slate-300 px-3.5 py-2 rounded-xl transition-all shadow-xs shrink-0"
                              >
                                {isRevealed ? (showEnglish ? "Hide / Thu gọn" : "Thu gọn") : (showEnglish ? "Reveal / Xem" : "Xem chi tiết")}
                              </button>
                            </div>

                            {isRevealed && (
                              <div className="mt-4 pt-4 border-t border-indigo-100 space-y-3 text-sm sm:text-base leading-relaxed">
                                {showEnglish && (
                                  <p className="text-slate-900 font-extrabold text-base">
                                    <span className="text-indigo-900 font-black">Mechanism: </span>
                                    {item.desc_en}
                                  </p>
                                )}
                                <p className={`pl-3 border-l-2 ${showEnglish ? "border-indigo-200 text-slate-550 text-sm font-semibold" : "border-indigo-300 text-slate-800 font-medium"}`}>
                                  <strong className="text-slate-900">Cơ chế:</strong> {item.desc_vi}
                                </p>
                                <div className="bg-white p-3 rounded-xl border border-indigo-100 flex flex-col gap-1.5 text-xs sm:text-sm">
                                  {showEnglish && (
                                    <p className="text-slate-900 font-black">
                                      <span className="text-sky-800 font-extrabold">Target English:</span> {item.vocab_en}
                                    </p>
                                  )}
                                  <p className="text-slate-500 font-bold">
                                    <span className="text-indigo-700">Từ vựng tiếng Việt:</span> {item.vocab_vi}
                                  </p>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right block: 4 Chemical Properties */}
                  <div className="space-y-5">
                    <h3 className="text-sm font-black text-rose-700 uppercase tracking-wider flex items-center gap-2 pb-2 border-b-2 border-rose-100">
                      <span className="w-3 h-3 rounded-full bg-rose-600"></span>
                      II. TÍNH CHẤT HÓA HỌC CHỦ YẾU (Chemical Properties)
                    </h3>

                    <div className="grid grid-cols-1 gap-4">
                      {[
                        {
                          id: "chem_oxygen",
                          title_vi: "1. Tác dụng với Oxy",
                          title_en: "Reaction with Oxygen",
                          desc_vi: "Nhiều kim loại phản ứng trực tiếp với khí oxy ở nhiệt độ cao để tạo thành oxit bazơ tương ứng (vd: 3Fe + 2O₂ → Fe₃O₄).",
                          desc_en: "Many metals burn in oxygen under heat to form basic metal oxides (e.g., 3Fe + 2O₂ → Fe₃O₄).",
                          vocab_vi: "Oxit bazơ, cháy trong oxy",
                          vocab_en: "Basic metal oxide, oxidation"
                        },
                        {
                          id: "chem_acid",
                          title_vi: "2. Tác dụng với Axit",
                          title_en: "Reaction with Acids",
                          desc_vi: "Kim loại hoạt động đứng trước hidro (Fe, Zn, Al...) tác dụng mạnh với axit loãng HCl, H₂SO₄ loãng tạo muối và giải phóng khí hidro sủi bọt.",
                          desc_en: "Active metals standing before Hydrogen (Fe, Zn, Al) react with dilute acids to release H₂ gas and form salt.",
                          vocab_vi: "Giải phóng khí hidro, muối tan",
                          vocab_en: "Hydrogen gas release, salt"
                        },
                        {
                          id: "chem_salt",
                          title_vi: "3. Tác dụng với dung dịch Muối",
                          title_en: "Reaction with Salt Solutions",
                          desc_vi: "Kim loại hoạt động hóa học mạnh hơn đẩy kim loại yếu hơn ra khỏi muối của nó (vd: Fe + CuSO₄ → FeSO₄ + Cu bám ngoài sắt).",
                          desc_en: "A more reactive metal displaces a less reactive metal from its salt solution (e.g., Fe + CuSO₄ → FeSO₄ + Cu).",
                          vocab_vi: "Phản ứng thế kim loại, kết tủa đỏ",
                          vocab_en: "Displacement reaction, deposit"
                        },
                        {
                          id: "chem_nonmetal",
                          title_vi: "4. Tác dụng với Phi Kim khác",
                          title_en: "Reaction with other Non-metals",
                          desc_vi: "Tác dụng trực tiếp với phi kim mạnh như Clo (Cl₂), Lưu huỳnh (S) tạo thành các muối muối halogen hoặc muối sunfua tương ứng.",
                          desc_en: "Direct reaction with highly reactive non-metals (Cl₂, S) to form corresponding halides or sulfide salts.",
                          vocab_vi: "Muối halogen, lưu huỳnh",
                          vocab_en: "Metal halides, sulfides"
                        }
                      ].map(item => {
                        const isRevealed = revealedConcepts.includes(item.id);
                        return (
                          <div
                            key={item.id}
                            className={`p-5 rounded-2xl border-2 transition-all duration-300 shadow-xs ${
                              isRevealed 
                                ? "bg-rose-50/40 border-rose-300 ring-2 ring-rose-100" 
                                : "bg-slate-50 border-slate-200/80 hover:bg-slate-100/50 hover:border-slate-300"
                            }`}
                          >
                            <div className="flex justify-between items-center gap-4">
                              <div>
                                {showEnglish ? (
                                  <>
                                    <h4 className="font-extrabold text-rose-950 text-base sm:text-lg">{item.title_en}</h4>
                                    <p className="text-xs sm:text-sm text-slate-500 font-bold">{item.title_vi}</p>
                                  </>
                                ) : (
                                  <h4 className="font-extrabold text-slate-900 text-base sm:text-lg">{item.title_vi}</h4>
                                )}
                              </div>
                              <button
                                onClick={() => toggleRevealConcept(item.id)}
                                className="text-xs sm:text-sm font-bold text-rose-700 hover:text-white bg-white hover:bg-rose-650 border border-slate-300 px-3.5 py-2 rounded-xl transition-all shadow-xs shrink-0"
                              >
                                {isRevealed ? (showEnglish ? "Hide / Thu gọn" : "Thu gọn") : (showEnglish ? "Reveal / Xem" : "Xem chi tiết")}
                              </button>
                            </div>

                            {isRevealed && (
                              <div className="mt-4 pt-4 border-t border-rose-100 space-y-3 text-sm sm:text-base leading-relaxed">
                                {showEnglish && (
                                  <p className="text-slate-900 font-extrabold text-base">
                                    <span className="text-rose-900 font-black">Mechanism: </span>
                                    {item.desc_en}
                                  </p>
                                )}
                                <p className={`pl-3 border-l-2 ${showEnglish ? "border-rose-200 text-slate-550 text-sm font-semibold" : "border-rose-300 text-slate-800 font-medium"}`}>
                                  <strong className="text-slate-900">Cơ chế:</strong> {item.desc_vi}
                                </p>
                                <div className="bg-white p-3 rounded-xl border border-rose-100 flex flex-col gap-1.5 text-xs sm:text-sm">
                                  {showEnglish && (
                                    <p className="text-slate-900 font-black">
                                      <span className="text-orange-800 font-extrabold">Target English:</span> {item.vocab_en}
                                    </p>
                                  )}
                                  <p className="text-slate-500 font-bold">
                                    <span className="text-rose-750">Từ vựng tiếng Việt:</span> {item.vocab_vi}
                                  </p>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>
              </div>

              {/* III. TỪ VỰNG TRỌNG TÂM (Key Vocabulary) */}
              <div id="vocab-card" className="bg-white border-2 border-slate-200 rounded-3xl p-8 shadow-sm space-y-6">
                <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 border-b border-slate-100 pb-5">
                  <div className="space-y-1">
                    <h3 className="text-xs sm:text-sm font-black text-indigo-600 uppercase tracking-widest flex items-center gap-1.5">
                      <BookOpen className="w-5 h-5" />
                      <span>III. TỪ VỰNG TRỌNG TÂM (Key Vocabulary)</span>
                    </h3>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                      Bảng Tra Cứu và Luyện Tập Từ Vựng Song Ngữ
                    </h2>
                  </div>
                  
                  {/* Tab switches */}
                  <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200 text-xs sm:text-sm font-bold self-start shadow-inner">
                    <button
                      onClick={() => setActiveVocabTab("table")}
                      className={`px-4 sm:px-5 py-2.5 rounded-xl transition-all duration-300 ${
                        activeVocabTab === "table"
                          ? "bg-white text-indigo-705 shadow-md scale-102"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      Bảng tra cứu / Word List
                    </button>
                    <button
                      onClick={() => {
                        setActiveVocabTab("flashcards");
                        setFlashcardFlipped(false);
                      }}
                      className={`px-4 sm:px-5 py-2.5 rounded-xl transition-all duration-300 ${
                        activeVocabTab === "flashcards"
                          ? "bg-white text-indigo-705 shadow-md scale-102"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      Thẻ ghi nhớ / Flashcards 🎴
                    </button>
                  </div>
                </div>

                {/* Vocabulary Table View */}
                {activeVocabTab === "table" && (
                  <div className="space-y-5">
                    {/* Search bar */}
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Tìm kiếm từ vựng (ví dụ: metal, dẻo, conductivity...)..."
                        value={vocabSearch}
                        onChange={(e) => setVocabSearch(e.target.value)}
                        className="w-full border-2 border-slate-200 rounded-2xl px-5 py-3.5 text-sm sm:text-base focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50/50 transition-all duration-300"
                      />
                      {vocabSearch && (
                        <button
                          onClick={() => setVocabSearch("")}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 text-sm font-extrabold bg-slate-150/80 px-2.5 py-1 rounded-lg"
                        >
                          Xóa
                        </button>
                      )}
                    </div>

                    <div className="overflow-x-auto rounded-2xl border-2 border-slate-200 shadow-xs">
                      <table className="w-full text-left border-collapse text-sm sm:text-base">
                        <thead>
                          <tr className="bg-slate-50 text-slate-700 font-black border-b-2 border-slate-200 uppercase tracking-wider text-xs">
                            <th className="p-4">English</th>
                            <th className="p-4">Phonetic</th>
                            <th className="p-4">Type</th>
                            <th className="p-4">Vietnamese</th>
                            <th className="p-4 hidden md:table-cell">Example Sentence</th>
                            <th className="p-4 text-center">Listen</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {keyVocabList
                            .filter(
                              item =>
                                item.en.toLowerCase().includes(vocabSearch.toLowerCase()) ||
                                item.vi.toLowerCase().includes(vocabSearch.toLowerCase())
                            )
                            .map((item, idx) => (
                              <tr key={idx} className="hover:bg-indigo-50/20 transition-colors">
                                <td className="p-4 font-black text-indigo-950 text-lg sm:text-xl tracking-tight leading-tight">{item.en}</td>
                                <td className="p-4 font-mono text-xs sm:text-sm text-slate-500 font-semibold">{item.phonetic}</td>
                                <td className="p-4">
                                  <span className="inline-block px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-lg font-bold text-xs">
                                    {item.type}
                                  </span>
                                </td>
                                <td className="p-4 font-bold text-slate-500 text-sm sm:text-base">{item.vi}</td>
                                <td className="p-4 text-slate-600 hidden md:table-cell max-w-sm">
                                  <div className="space-y-1">
                                    <p className="font-extrabold text-indigo-900 text-sm sm:text-base leading-tight">{item.example_en}</p>
                                    <p className="italic text-xs sm:text-sm text-slate-400 font-medium">{item.example_vi}</p>
                                  </div>
                                </td>
                                <td className="p-4 text-center">
                                  <button
                                    onClick={() => {
                                      const u = new SpeechSynthesisUtterance(item.en);
                                      u.lang = "en-US";
                                      window.speechSynthesis.speak(u);
                                    }}
                                    className="p-3 bg-slate-50 hover:bg-indigo-650 hover:text-white text-indigo-650 rounded-xl border-2 border-slate-200 transition-all inline-flex items-center justify-center shadow-xs"
                                    title="Listen pronunciation"
                                  >
                                    <Volume2 className="w-5 h-5" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Vocabulary Flashcard View */}
                {activeVocabTab === "flashcards" && (
                  <div className="flex flex-col items-center justify-center py-6 space-y-6">
                    <p className="text-sm sm:text-base text-slate-500 text-center font-medium">
                      Nhấp vào thẻ màu xanh đậm bên dưới để lật ngược mặt và học nghĩa tiếng Việt kèm câu ví dụ:
                    </p>

                    {/* Flipping Flashcard Wrapper - Larger and wider */}
                    <div 
                      onClick={() => setFlashcardFlipped(!flashcardFlipped)}
                      className="w-full max-w-md h-64 cursor-pointer [perspective:1000px] group"
                    >
                      <div className={`relative w-full h-full text-center transition-all duration-500 [transform-style:preserve-3d] ${
                        flashcardFlipped ? "[transform:rotateY(180deg)]" : ""
                      }`}>
                        
                        {/* Front Side */}
                        <div className="absolute inset-0 w-full h-full bg-slate-900 border-2 border-slate-800 text-white rounded-2xl p-8 flex flex-col justify-between [backface-visibility:hidden] shadow-md">
                          <div className="flex justify-between items-center">
                            <span className="text-xs font-black tracking-wider text-indigo-400 uppercase">Flashcard {flashcardIndex + 1} / 12</span>
                            <span className="text-xs bg-indigo-550/35 border border-indigo-500/50 px-3 py-1 rounded-lg text-indigo-200 font-extrabold">
                              {keyVocabList[flashcardIndex].type}
                            </span>
                          </div>
                          
                          <div className="space-y-3">
                            <h4 className="text-3xl sm:text-4xl font-black tracking-tight text-white">{keyVocabList[flashcardIndex].en}</h4>
                            <p className="font-mono text-sm sm:text-base text-slate-400">{keyVocabList[flashcardIndex].phonetic}</p>
                          </div>

                          <div className="flex justify-between items-center text-xs text-slate-400 border-t border-slate-800 pt-4">
                            <span>Bấm để xem nghĩa tiếng Việt 🔄</span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                const u = new SpeechSynthesisUtterance(keyVocabList[flashcardIndex].en);
                                u.lang = "en-US";
                                window.speechSynthesis.speak(u);
                              }}
                              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl transition-all inline-flex items-center gap-2 font-black border border-slate-700"
                            >
                              <Volume2 className="w-4 h-4" /> Phát âm
                            </button>
                          </div>
                        </div>

                        {/* Back Side */}
                        <div className="absolute inset-0 w-full h-full bg-indigo-50 border-2 border-indigo-200 text-slate-850 rounded-2xl p-8 flex flex-col justify-between [backface-visibility:hidden] [transform:rotateY(180deg)] shadow-md">
                          <div className="flex justify-between items-center">
                            <span className="text-xs font-black tracking-wider text-indigo-700 uppercase">Ý nghĩa tiếng Việt</span>
                            <span className="text-xs bg-indigo-100 border border-indigo-200 px-3 py-1 rounded-lg text-indigo-700 font-extrabold">
                              {keyVocabList[flashcardIndex].type}
                            </span>
                          </div>

                          <div className="space-y-4">
                            <h4 className="text-2xl sm:text-3xl font-black text-indigo-900">{keyVocabList[flashcardIndex].vi}</h4>
                            <div className="text-left bg-white border border-indigo-100 p-4 rounded-xl text-xs sm:text-sm space-y-1.5 shadow-xs">
                              <p className="font-extrabold text-slate-800 leading-tight">{keyVocabList[flashcardIndex].example_en}</p>
                              <p className="italic text-slate-400 leading-snug">{keyVocabList[flashcardIndex].example_vi}</p>
                            </div>
                          </div>

                          <div className="text-center text-xs text-indigo-600 font-bold border-t border-indigo-100/60 pt-3">
                            Bấm để quay về từ tiếng Anh 🔄
                          </div>
                        </div>

                      </div>
                    </div>

                    {/* Pagination indicators - Larger and clear */}
                    <div className="flex items-center gap-6 pt-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setFlashcardIndex(prev => (prev === 0 ? 11 : prev - 1));
                          setFlashcardFlipped(false);
                        }}
                        className="p-3.5 bg-slate-100 hover:bg-indigo-650 hover:text-white text-slate-800 rounded-xl transition-all border-2 border-slate-200 font-extrabold text-sm flex items-center gap-2 shadow-xs"
                      >
                        ← Trình trước / Prev
                      </button>
                      <span className="text-base font-black text-slate-700">
                        {flashcardIndex + 1} / 12
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setFlashcardIndex(prev => (prev === 11 ? 0 : prev + 1));
                          setFlashcardFlipped(false);
                        }}
                        className="p-3.5 bg-slate-100 hover:bg-indigo-650 hover:text-white text-slate-800 rounded-xl transition-all border-2 border-slate-200 font-extrabold text-sm flex items-center gap-2 shadow-xs"
                      >
                        Tiếp theo / Next →
                      </button>
                    </div>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* STEP 3: GUIDED PRACTICE */}
          {currentStep === 3 && (
            <div id="step-3-content" className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
              
              {/* Left Side: Virtual Experiment Builder */}
              <div className="lg:col-span-6 space-y-6">
                <div className="bg-white border-2 border-slate-200 rounded-3xl p-8 shadow-sm space-y-6">
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-black text-indigo-600 uppercase tracking-widest">
                    <FlaskConical className="w-5 h-5 text-indigo-500 animate-bounce" />
                    <span>Thí nghiệm hóa học ảo trực quan / Virtual Chemical Lab</span>
                  </div>

                  <h2 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">
                    Phản ứng của Sắt (Fe) với dung dịch Axit HCl
                  </h2>
                  <p className="text-sm sm:text-base text-slate-500 font-medium">
                    Giáo viên nhấp nút lần lượt để làm mẫu ảo hoặc học sinh tự bấm quan sát bọt khí Hydro thoát ra sinh động.
                  </p>

                  {/* Virtual Lab Vessel Representation - Larger and clearer */}
                  <div className="bg-slate-100/60 border-2 border-slate-200 rounded-2xl p-10 flex flex-col items-center justify-center min-h-[300px] relative overflow-hidden">
                    
                    {/* Glass test tube container - significantly larger */}
                    <div className="w-24 h-48 border-4 border-slate-300 rounded-b-full relative flex flex-col justify-end p-1.5 overflow-hidden bg-white/70 shadow-md">
                      
                      {/* Iron filings (solid bottom) */}
                      {reactionStep >= 1 && (
                        <div className="h-10 bg-slate-600 rounded-b-full w-full relative z-10 flex items-center justify-center">
                          <span className="text-xs text-white font-extrabold">Bột Sắt (Fe)</span>
                        </div>
                      )}

                      {/* HCl solution (acid filled) */}
                      {reactionStep >= 2 && (
                        <div className="absolute inset-x-0 bottom-0 h-32 bg-sky-200/50 z-5 flex flex-col justify-end">
                          
                          {/* Gas bubbles rising representation */}
                          {reactionStep >= 2 && (
                            <div className="absolute inset-0 flex justify-around p-3 pointer-events-none">
                              <span className="w-2.5 h-2.5 rounded-full bg-white/90 animate-bounce block mt-3"></span>
                              <span className="w-3.5 h-3.5 rounded-full bg-white/95 animate-bounce block mt-8"></span>
                              <span className="w-2.5 h-2.5 rounded-full bg-white/90 animate-bounce block mt-2"></span>
                              <span className="w-4 h-4 rounded-full bg-white/95 animate-bounce block mt-12"></span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Escaping Gas Arrow */}
                    {reactionStep >= 2 && (
                      <div className="absolute top-6 flex flex-col items-center">
                        <span className="text-sm font-black text-sky-700 bg-sky-100 px-3 py-1 rounded-lg border border-sky-200 animate-pulse">Khí H₂ sủi bọt / H₂ Gas Released 🎈</span>
                        <span className="text-lg animate-bounce text-sky-600 mt-1">↑</span>
                      </div>
                    )}

                    {/* Simulation Controls - Large easy buttons */}
                    <div className="flex gap-3 mt-8 relative z-10 w-full max-w-sm">
                      <button
                        onClick={() => setReactionStep(1)}
                        className={`flex-1 text-xs sm:text-sm font-extrabold py-3.5 px-4 rounded-xl border-2 transition-all duration-300 shadow-xs ${
                          reactionStep === 1 
                            ? "bg-indigo-650 text-white border-indigo-650 scale-102 shadow-md" 
                            : "bg-white border-slate-200 text-slate-800 hover:bg-slate-50"
                        }`}
                      >
                        1. Cho Sắt vào / Fe
                      </button>
                      <button
                        onClick={() => setReactionStep(2)}
                        disabled={reactionStep < 1}
                        className={`flex-1 text-xs sm:text-sm font-extrabold py-3.5 px-4 rounded-xl border-2 transition-all duration-300 shadow-xs ${
                          reactionStep === 2 
                            ? "bg-indigo-650 text-white border-indigo-650 scale-102 shadow-md" 
                            : "bg-white border-slate-200 text-slate-800 hover:bg-slate-50 disabled:opacity-40"
                        }`}
                      >
                        2. Thêm HCl loãng / Acid
                      </button>
                      <button
                        onClick={() => setReactionStep(0)}
                        className="p-3.5 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-xl border-2 border-rose-250 transition-colors shadow-xs"
                        title="Reset Lab"
                      >
                        <RotateCcw className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Scientific talk-aloud in English box - Text size boosted */}
                  <div className="bg-slate-900 text-white p-5 rounded-2xl border-2 border-slate-800 space-y-2">
                    <p className="text-xs font-black uppercase tracking-widest text-indigo-400">
                      {showEnglish ? "CLIL SPEAK-OUT TEMPLATE" : "Mẫu phát biểu tiếng Anh (CLIL Speak-out)"}
                    </p>
                    <p className="text-base sm:text-lg font-black italic text-slate-200 leading-normal">
                      "Look! Bubbles of gas are forming rapidly. This means Hydrogen gas is released."
                    </p>
                    <p className="text-xs sm:text-sm text-slate-400 font-medium border-t border-slate-800 pt-1.5">
                      (Sắt tác dụng mạnh với dung dịch axit loãng tạo thành bọt khí và giải phóng năng lượng.)
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Side: Equation & Phrase Builder */}
              <div className="lg:col-span-6 space-y-6">
                
                {/* Equation Balancer Card */}
                <div className="bg-white border-2 border-slate-200 rounded-3xl p-8 shadow-sm space-y-5">
                  <h3 className="text-xs sm:text-sm font-black text-indigo-650 uppercase tracking-widest flex items-center gap-1.5">
                    <Layers className="w-5 h-5 text-indigo-550" />
                    <span>
                      {showEnglish ? "PRACTICE 1: CHEMICAL EQUATION BALANCER" : "Luyện tập 1: Cân bằng phương trình hóa học"}
                    </span>
                  </h3>

                  <p className="text-sm sm:text-base text-slate-600 font-bold">
                    {showEnglish 
                      ? "Fill in the correct coefficient in the box to complete the equation:"
                      : "Điền hệ số chính xác vào ô vuông bên dưới để hoàn thiện phương trình:"}
                  </p>

                  <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl flex items-center justify-center gap-3 font-mono text-base sm:text-xl font-black text-slate-900 shadow-inner">
                    <span>1 Fe</span>
                    <span>+</span>
                    <input
                      type="text"
                      placeholder="?"
                      value={guidedEquation.coeff}
                      onChange={(e) => setGuidedEquation({ coeff: e.target.value, isCorrect: null })}
                      className="w-12 text-center border-2 border-slate-300 rounded-xl py-1.5 text-base sm:text-lg bg-white text-indigo-755 font-black focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all"
                    />
                    <span>HCl</span>
                    <span>→</span>
                    <span>1 FeCl₂</span>
                    <span>+</span>
                    <span>1 H₂ ↑</span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                    <button
                      onClick={checkGuidedEquation}
                      className="bg-indigo-650 hover:bg-indigo-700 text-white font-black text-sm px-6 py-3 rounded-xl transition-all shadow-md self-start"
                    >
                      {showEnglish ? "Verify Result / Kiểm tra" : "Kiểm tra kết quả"}
                    </button>
                    
                    {guidedEquation.isCorrect === true && (
                      <span className="text-sm sm:text-base text-emerald-700 font-extrabold flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 animate-pulse">
                        <Check className="w-5 h-5 text-emerald-600 shrink-0" /> {showEnglish ? "Correct!" : "Chính xác!"} (Fe + 2HCl → FeCl₂ + H₂)
                      </span>
                    )}
                    {guidedEquation.isCorrect === false && (
                      <span className="text-sm sm:text-base text-rose-700 font-extrabold flex items-center gap-1.5 bg-rose-50 px-3 py-1.5 rounded-xl border border-rose-200">
                        <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" /> {showEnglish ? "Incorrect. Coefficient of HCl is 2." : "Chưa đúng, hệ số của axit HCl là bao nhiêu?"}
                      </span>
                    )}
                  </div>
                </div>

                {/* Phrase Builder Fill-in */}
                <div className="bg-white border-2 border-slate-200 rounded-3xl p-8 shadow-sm space-y-5">
                  <h3 className="text-xs sm:text-sm font-black text-indigo-650 uppercase tracking-widest flex items-center gap-1.5">
                    <CheckCircle2 className="w-5 h-5 text-indigo-550" />
                    <span>
                      {showEnglish ? "PRACTICE 2: ENGLISH PHRASE COMPLETION" : "Luyện tập 2: Hoàn thiện mẫu câu tiếng Anh"}
                    </span>
                  </h3>

                  <p className="text-sm sm:text-base text-slate-600 font-bold">
                    {showEnglish
                      ? "Complete the sentence describing chemical properties using target vocabulary:"
                      : "Hoàn thiện mô tả tính chất hóa học bằng cách điền từ vựng tiếng Anh mục tiêu:"}
                  </p>

                  <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-4 text-base sm:text-lg text-slate-800 leading-relaxed font-black shadow-inner">
                    <p className="flex flex-wrap items-center gap-2">
                      <span>"Active metals react with acid to produce</span>
                      <input
                        type="text"
                        placeholder="e.g. hydrogen"
                        value={guidedFillIn.p1}
                        onChange={(e) => setGuidedFillIn({ p1: e.target.value, p2: "", isCorrect: null })}
                        className="border-2 border-indigo-300 rounded-xl px-3 py-1.5 text-xs sm:text-sm bg-white text-indigo-950 font-black focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all w-36 text-center"
                      />
                      <span>gas and soluble salt."</span>
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                    <button
                      onClick={checkGuidedFillIn}
                      className="bg-indigo-655 hover:bg-indigo-700 text-white font-black text-sm px-6 py-3 rounded-xl transition-all shadow-md self-start"
                    >
                      {showEnglish ? "Verify Phrase / Kiểm tra" : "Kiểm tra cụm từ"}
                    </button>

                    {guidedFillIn.isCorrect === true && (
                      <span className="text-sm sm:text-base text-emerald-700 font-extrabold flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 animate-pulse">
                        <Check className="w-5 h-5 text-emerald-600 shrink-0" /> {showEnglish ? "Correct! Sắt tác dụng giải phóng khí Hydrogen." : "Đúng! Hydrogen (Hydro) là sản phẩm sủi bọt."}
                      </span>
                    )}
                    {guidedFillIn.isCorrect === false && (
                      <span className="text-sm sm:text-base text-rose-700 font-extrabold flex items-center gap-1.5 bg-rose-50 px-3 py-1.5 rounded-xl border border-rose-200">
                        <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" /> {showEnglish ? "Incorrect. Target word is 'hydrogen'." : "Chưa đúng, từ thích hợp là 'hydrogen'."}
                      </span>
                    )}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* STEP 4: PRACTICE (GUIDED & INDEPENDENT) */}
          {currentStep === 4 && (
            <div id="step-4-content" className="space-y-8 animate-fade-in">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Station 1 Card */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="bg-white border-2 border-slate-200 rounded-3xl p-8 shadow-sm space-y-5">
                    <div className="flex justify-between items-center gap-2">
                      <span className="text-xs sm:text-sm font-black text-indigo-750 bg-indigo-50 border border-indigo-200 px-3 py-1.5 rounded-xl uppercase tracking-wider">
                        {showEnglish ? "Station 1: Conductivity Test" : "Trạm 1: Thử nghiệm dẫn điện"}
                      </span>
                      <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping shrink-0"></span>
                    </div>

                    <h3 className="text-xl font-black text-indigo-950 leading-tight">
                      {showEnglish ? "Select a Material to Close the Circuit" : "Chọn kim loại để khép mạch điện ảo"}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-500 font-bold leading-normal">
                      {showEnglish 
                        ? "Click on specimen materials below to observe if the lightbulb glows brightly:" 
                        : "Nhấp chọn các vật mẫu khác nhau để xem bóng đèn có sáng lên rực rỡ hay không:"}
                    </p>

                    {/* Circuit representation - Bigger and more interactive */}
                    <div className="bg-slate-100/60 border-2 border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center min-h-[220px] space-y-6 relative shadow-inner">
                      
                      {/* Interactive lightbulb */}
                      <div className="flex flex-col items-center">
                        <div className={`w-20 h-20 rounded-full flex items-center justify-center text-5xl transition-all duration-300 ${
                          selectedStation1Metal === "Copper" || selectedStation1Metal === "Aluminum" || selectedStation1Metal === "Iron"
                            ? "bg-yellow-300 text-yellow-900 shadow-xl shadow-yellow-300/65 scale-110" 
                            : "bg-slate-200 text-slate-400 border border-slate-350"
                        }`}>
                          💡
                        </div>
                        <span className="text-xs text-slate-500 mt-2.5 uppercase font-black tracking-widest">
                          {showEnglish ? "LIGHTBULB / ĐÈN SÁNG" : "ĐÈN SÁNG / LIGHTBULB"}
                        </span>
                      </div>

                      {/* Circuit path visualization */}
                      <div className="w-full max-w-sm flex items-center justify-between px-4 border-t-4 border-dashed border-slate-300 pt-5 text-sm font-mono">
                        <span className="font-extrabold text-slate-700">[Nguồn Điện]</span>
                        <span className="text-indigo-650 font-black text-base animate-pulse">================</span>
                        <span className={`px-3 py-1.5 border-2 rounded-xl font-black text-sm ${
                          selectedStation1Metal 
                            ? "bg-indigo-100 border-indigo-300 text-indigo-800 shadow-xs" 
                            : "bg-slate-200/80 border-slate-300 text-slate-400 italic"
                        }`}>
                          {selectedStation1Metal || "Vật mẫu thử"}
                        </span>
                      </div>

                      {/* Material selection grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full pt-3">
                        {[
                          { name: "Copper (Đồng)", conducts: true, label: "Copper" },
                          { name: "Aluminum (Nhôm)", conducts: true, label: "Aluminum" },
                          { name: "Wood (Gỗ khô)", conducts: false, label: "Wood" },
                          { name: "Plastic (Nhựa)", conducts: false, label: "Plastic" },
                        ].map((item, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleStation1Select(item.label)}
                            className={`py-3 px-2 rounded-xl border-2 text-xs sm:text-sm font-extrabold transition-all text-center duration-300 ${
                              selectedStation1Metal === item.label 
                                ? "bg-indigo-650 border-indigo-650 text-white shadow-md scale-102" 
                                : "bg-white border-slate-250 text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            {item.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Lab notes input for Station 1 */}
                    <div className="space-y-4 pt-3 border-t border-slate-100">
                      <p className="text-sm font-black text-slate-800 uppercase tracking-widest">
                        {showEnglish ? "STATION 1 REPORT SHEET:" : "Phiếu kết quả Trạm 1:"}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div className="space-y-1.5">
                          <label className="font-extrabold text-slate-700">Copper (Đồng):</label>
                          <select
                            value={labReport1.copper}
                            onChange={(e) => setLabReport1({ ...labReport1, copper: e.target.value })}
                            className="w-full border-2 border-slate-200 rounded-xl p-3 bg-slate-50 focus:bg-white text-sm font-bold"
                          >
                            <option value="">-- {showEnglish ? "Select Observation" : "Chọn hiện tượng"} --</option>
                            <option value="glow">Đèn phát sáng / Glows (Dẫn điện)</option>
                            <option value="no_glow">Đèn tắt / No glow (Không dẫn điện)</option>
                          </select>
                        </div>
                        <div className="space-y-1.5">
                          <label className="font-extrabold text-slate-700">Wood (Gỗ khô):</label>
                          <select
                            value={labReport1.wood}
                            onChange={(e) => setLabReport1({ ...labReport1, wood: e.target.value })}
                            className="w-full border-2 border-slate-200 rounded-xl p-3 bg-slate-50 focus:bg-white text-sm font-bold"
                          >
                            <option value="">-- {showEnglish ? "Select Observation" : "Chọn hiện tượng"} --</option>
                            <option value="glow">Đèn phát sáng / Glows (Dẫn điện)</option>
                            <option value="no_glow">Đèn tắt / No glow (Không dẫn điện)</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Station 2 Card */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="bg-white border-2 border-slate-200 rounded-3xl p-8 shadow-sm space-y-5">
                    <div className="flex justify-between items-center gap-2">
                      <span className="text-xs sm:text-sm font-black text-rose-755 bg-rose-50 border border-rose-200 px-3 py-1.5 rounded-xl uppercase tracking-wider">
                        {showEnglish ? "Station 2: Metal Displacement Reaction" : "Trạm 2: Đẩy kim loại thế mạng"}
                      </span>
                      <span className="w-3 h-3 rounded-full bg-rose-500 animate-ping shrink-0"></span>
                    </div>

                    <h3 className="text-xl font-black text-indigo-950 leading-tight">
                      {showEnglish ? "Displacement Reaction: Zn + CuSO₄" : "Phản ứng đẩy kim loại: Zn + CuSO₄"}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-500 font-bold leading-normal">
                      {showEnglish 
                        ? "Insert Zinc metal bar into blue Copper Sulfate solution:" 
                        : "Thêm thanh Kẽm vào dung dịch muối Đồng sunfat màu xanh lam:"}
                    </p>

                    {/* Reaction beaker simulation - Larger and cleaner */}
                    <div className="bg-slate-100/60 border-2 border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center min-h-[220px] space-y-6 relative shadow-inner">
                      
                      <div className="w-32 h-32 border-4 border-slate-355 rounded-b-2xl relative overflow-hidden bg-white shadow-xs">
                        
                        {/* CuSO4 blue solution with color fade */}
                        <div className={`absolute inset-x-0 bottom-0 h-24 transition-all duration-1000 ${
                          station2Step === 2 ? "bg-cyan-100/40" : "bg-blue-400/45"
                        }`} />

                        {/* Zinc nail inserted */}
                        {station2Step >= 1 && (
                          <div className={`absolute left-14 top-0 w-4 h-24 border-2 border-slate-400 transition-all duration-1000 ${
                            station2Step === 2 ? "bg-amber-800 border-amber-900" : "bg-slate-300"
                          }`}>
                            {station2Step === 2 && (
                              <span className="absolute bottom-2 text-[10px] text-white font-black flex items-center justify-center text-center leading-none">Cu đỏ</span>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={triggerStation2}
                          className="bg-indigo-650 hover:bg-indigo-700 text-white font-black text-xs sm:text-sm px-5 py-3 rounded-xl transition-all shadow-md duration-300"
                        >
                          {station2Step === 0 ? "Thả thanh Kẽm / Insert Zn" : station2Step === 1 ? "Đợi phản ứng kết tủa" : "Hoàn thành phản ứng!"}
                        </button>
                        <button
                          onClick={() => setStation2Step(0)}
                          className="p-3 bg-slate-200 hover:bg-slate-300 rounded-xl text-slate-700 border border-slate-300 transition-colors"
                        >
                          <RotateCcw className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    {/* Equation displacement check */}
                    <div className="space-y-4 pt-3 border-t border-slate-100">
                      <p className="text-sm font-black text-slate-800 uppercase tracking-wider">
                        {showEnglish ? "WRITE CHEMICAL REACTION (CLIL LAB):" : "Viết phương trình hóa học (CLIL Lab):"}
                      </p>
                      
                      <div className="space-y-3">
                        <select
                          value={labReport2.znCu}
                          onChange={(e) => setLabReport2({ znCu: e.target.value, isCorrect: null })}
                          className="w-full border-2 border-slate-200 rounded-xl p-3 bg-slate-50 focus:bg-white text-sm font-bold text-slate-800"
                        >
                          <option value="">-- {showEnglish ? "Select correct chemical equation" : "Chọn phương trình phản ứng thế đúng"} --</option>
                          <option value="zn_cu">Zn + CuSO₄ → ZnSO₄ + Cu ↓ (màu đỏ bám vào kẽm)</option>
                          <option value="cu_zn">Cu + ZnSO₄ → CuSO₄ + Zn (Không xảy ra phản ứng)</option>
                        </select>

                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                          <button
                            onClick={checkLabReport2}
                            className="bg-indigo-650 hover:bg-indigo-700 text-white font-black text-sm px-5 py-3 rounded-xl transition-all shadow-md self-start"
                          >
                            {showEnglish ? "Confirm Report / Xác nhận" : "Xác nhận báo cáo"}
                          </button>
                          
                          {labReport2.isCorrect === true && (
                            <span className="text-sm sm:text-base text-emerald-700 font-extrabold flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 animate-pulse">
                              <Check className="w-5 h-5 text-emerald-600 shrink-0" /> {showEnglish ? "Correct! Zn is more active than Cu." : "Chính xác! Zn hoạt động hóa học mạnh hơn Cu."}
                            </span>
                          )}
                          {labReport2.isCorrect === false && (
                            <span className="text-sm sm:text-base text-rose-705 font-extrabold flex items-center gap-1.5 bg-rose-50 px-3 py-1.5 rounded-xl border border-rose-200">
                              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" /> {showEnglish ? "Please select the correct equation." : "Thử lại với phương trình chính xác."}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Science Practice Quiz */}
              <div className="bg-white border-2 border-slate-200 rounded-3xl p-8 shadow-sm space-y-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-black text-indigo-650 uppercase tracking-widest">
                    <Award className="w-5 h-5 text-indigo-550 animate-bounce" />
                    <span>Bài tập luyện tập độc lập / Independent Practice Quiz</span>
                  </div>
                  {quizSubmitted && (
                    <span className="text-sm sm:text-base font-black text-indigo-700 bg-indigo-50 border-2 border-indigo-200 px-3 py-1.5 rounded-xl self-start">
                      Điểm thi của bạn: {quizScore} / {scienceQuestions.length + assertionQuestions.length}
                    </span>
                  )}
                </div>

                <div className="space-y-8 pt-4">
                  {scienceQuestions.map((q) => (
                    <div key={q.id} className="space-y-3">
                      <p className="text-base sm:text-lg font-black text-slate-900 leading-relaxed">
                        {showEnglish ? q.q_en : q.q_vi}
                      </p>
                      {showEnglish && <p className="text-sm font-semibold text-slate-500 -mt-1">{q.q_vi}</p>}
                      
                      <div className="grid grid-cols-1 gap-3 pt-1">
                        {q.options.map((opt, oIdx) => {
                          const isSelected = quizAnswers[q.id] === opt.val;
                          const isCorrectAns = opt.val === q.correct;
                          return (
                            <button
                              key={oIdx}
                              disabled={quizSubmitted}
                              onClick={() => setQuizAnswers({ ...quizAnswers, [q.id]: opt.val })}
                              className={`text-left p-4 rounded-xl text-sm sm:text-base transition-all border-2 flex items-center justify-between duration-200 ${
                                isSelected 
                                  ? "bg-indigo-650 border-indigo-650 text-white font-black shadow-md scale-101" 
                                  : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100/50"
                              } ${
                                quizSubmitted && isCorrectAns 
                                  ? "bg-emerald-100 border-emerald-400 text-emerald-900 font-extrabold" 
                                  : ""
                              }`}
                            >
                              <span>
                                {showEnglish ? (
                                  <span className="font-extrabold text-sm sm:text-base">
                                    {opt.text_en} <span className="opacity-80 font-medium text-xs sm:text-sm">({opt.text_vi})</span>
                                  </span>
                                ) : (
                                  <span>{opt.text_vi}</span>
                                )}
                              </span>
                              {quizSubmitted && isCorrectAns && (
                                <Check className="w-5 h-5 text-emerald-750 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {quizSubmitted && (
                        <div className="bg-slate-100/80 p-4 rounded-xl border-l-4 border-indigo-650 text-sm sm:text-base leading-relaxed text-slate-750">
                          {showEnglish ? (
                            <>
                              <p><strong className="text-slate-900">Explanation:</strong> {q.explain_en}</p>
                              <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1">Giải thích: {q.explain_vi}</p>
                            </>
                          ) : (
                            <p><strong className="text-slate-900">Giải thích:</strong> {q.explain_vi}</p>
                          )}
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Câu 6: Đánh giá nhận định Đúng / Sai */}
                  <div className="border-t-2 border-slate-100 pt-8 space-y-5">
                    <div className="space-y-2">
                      <p className="text-base sm:text-lg font-black text-indigo-950 leading-relaxed">
                        {showEnglish ? "Question 6. Mark \"True\" or \"False\" for the assertions below." : "Câu 6. Đánh dấu “Đúng” hoặc “Sai” vào ô nhận định dưới đây."}
                      </p>
                      {showEnglish && (
                        <p className="text-sm font-semibold text-slate-500">
                          Câu 6. Nhận định Đúng / Sai về tính chất của kim loại.
                        </p>
                      )}
                    </div>

                    <div className="overflow-x-auto rounded-2xl border-2 border-slate-200 bg-white">
                      <table className="min-w-full divide-y divide-slate-250 text-left">
                        <thead className="bg-slate-50">
                          <tr>
                            <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-black text-indigo-900 uppercase tracking-wider w-3/5">
                              {showEnglish ? "Assertion / Nhận định" : "Nhận định / Assertion"}
                            </th>
                            <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-black text-indigo-900 uppercase tracking-wider text-center w-2/5 font-mono">
                              {showEnglish ? "Evaluation / Đánh giá" : "Đánh giá / Evaluation"}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 bg-white">
                          {assertionQuestions.map((item) => {
                            const userAns = assertionsAnswers[item.id];
                            const isCorrect = userAns === item.correct;
                            return (
                              <tr key={item.id} className="hover:bg-slate-50/55 transition-colors">
                                <td className="px-5 py-5 space-y-2">
                                  <p className="text-sm sm:text-base font-extrabold text-slate-900 leading-relaxed">
                                    {showEnglish ? item.text_en : item.text_vi}
                                  </p>
                                  {showEnglish && <p className="text-xs sm:text-sm text-slate-500 font-semibold">{item.text_vi}</p>}
                                  
                                  {quizSubmitted && (
                                    <div className={`mt-3 p-4 rounded-xl text-xs sm:text-sm leading-relaxed ${
                                      isCorrect ? "bg-emerald-55/60 text-emerald-900 border border-emerald-200" : "bg-rose-50 text-rose-900 border border-rose-200"
                                    }`}>
                                      <div className="flex items-center gap-2 font-black mb-1.5">
                                        {isCorrect ? (
                                          <span className="text-emerald-705">
                                            {showEnglish ? "✓ Correct Assertion!" : "✓ Nhận định đúng!"}
                                          </span>
                                        ) : (
                                          <span className="text-rose-705">
                                            {showEnglish ? "✗ Incorrect, try again!" : "✗ Thử lại nhé!"}
                                          </span>
                                        )}
                                        <span className="text-slate-600 font-bold"> 
                                          {showEnglish ? ` (Correct Answer: ${item.correct})` : ` (Đáp án chính xác: ${item.correct})`}
                                        </span>
                                      </div>
                                      {showEnglish ? (
                                        <>
                                          <p><strong className="text-slate-900">Explanation:</strong> {item.explain_en}</p>
                                          <p className="text-slate-500 font-medium text-xs mt-1">Giải thích: {item.explain_vi}</p>
                                        </>
                                      ) : (
                                        <p><strong className="text-slate-900">Giải thích:</strong> {item.explain_vi}</p>
                                      )}
                                    </div>
                                  )}
                                </td>
                                <td className="px-5 py-5 align-middle">
                                  <div className="flex items-center justify-center gap-2.5">
                                    <button
                                      disabled={quizSubmitted}
                                      onClick={() => setAssertionsAnswers({ ...assertionsAnswers, [item.id]: "Đúng" })}
                                      className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-black border-2 transition-all duration-300 flex items-center justify-center ${
                                        userAns === "Đúng"
                                          ? "bg-emerald-600 border-emerald-600 text-white shadow-sm scale-102"
                                          : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                                      }`}
                                    >
                                      {showEnglish ? "True / Đúng" : "Đúng"}
                                    </button>
                                    <button
                                      disabled={quizSubmitted}
                                      onClick={() => setAssertionsAnswers({ ...assertionsAnswers, [item.id]: "Sai" })}
                                      className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-black border-2 transition-all duration-300 flex items-center justify-center ${
                                        userAns === "Sai"
                                          ? "bg-rose-600 border-rose-600 text-white shadow-sm scale-102"
                                          : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                                      }`}
                                    >
                                      {showEnglish ? "False / Sai" : "Sai"}
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>

                <div className="flex gap-4">
                  {!quizSubmitted ? (
                    <button
                      onClick={handleQuizSubmit}
                      className="bg-indigo-650 hover:bg-indigo-750 text-white font-black text-sm sm:text-base px-6 py-4 rounded-xl transition-all shadow-md mt-4"
                    >
                      Nộp bài đánh giá / Submit Quiz
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setQuizAnswers({});
                        setAssertionsAnswers({ a: "", b: "", c: "", d: "", e: "" });
                        setQuizSubmitted(false);
                        setQuizScore(0);
                      }}
                      className="bg-slate-150 hover:bg-slate-200 text-slate-800 font-black text-sm sm:text-base px-6 py-4 rounded-xl transition-all border-2 border-slate-255 mt-4"
                    >
                      Làm lại / Try Again
                    </button>
                  )}
                </div>
              </div>

            </div>
          )}

          {/* STEP 5: OUTPUT / PRODUCTION */}
          {currentStep === 5 && (
            <div id="step-5-content" className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
              
              {/* Left Column: Generator Workspace */}
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-white border-2 border-slate-200 rounded-3xl p-8 shadow-sm space-y-5">
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-black text-indigo-650 uppercase tracking-widest">
                    <Cpu className="w-5 h-5 text-indigo-500 animate-spin" />
                    <span>{showEnglish ? "Presentation Planner / Lập kế hoạch thuyết trình" : "Lập kế hoạch thuyết trình nhóm"}</span>
                  </div>

                  <h2 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">
                    {showEnglish ? "Build a 2-Minute Presentation Slide" : "Xây dựng slide báo cáo nhanh 2 phút"}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-500 font-bold leading-normal">
                    {showEnglish 
                      ? "Select a metal, its property, and input a real-world application to generate beautiful CLIL presentation sentences."
                      : "Chọn một kim loại và tính chất đặc trưng nổi bật của nó, sau đó điền ứng dụng thực tế để hệ thống tự ghép thành câu thuyết trình tiếng Anh chuẩn CLIL."}
                  </p>

                  <form onSubmit={handleCreateSlide} className="space-y-5 pt-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      {/* Property selection */}
                      <div className="space-y-1.5">
                        <label className="text-sm font-extrabold text-slate-700">
                          {showEnglish ? "Physical Property / Tính chất vật lí:" : "Tính chất vật lí / Property:"}
                        </label>
                        <select
                          value={selectedPresentationProperty}
                          onChange={(e) => setSelectedPresentationProperty(e.target.value)}
                          className="w-full border-2 border-slate-200 rounded-xl p-3.5 bg-slate-50 focus:bg-white text-sm sm:text-base font-extrabold text-indigo-805"
                        >
                          <option value="malleability">Malleability (Tính dẻo)</option>
                          <option value="electrical conductivity">Electrical Conductivity (Dẫn điện)</option>
                          <option value="thermal conductivity">Thermal Conductivity (Dẫn nhiệt)</option>
                          <option value="metallic luster">Metallic Luster (Ánh kim)</option>
                        </select>
                      </div>

                      {/* Metal selection */}
                      <div className="space-y-1.5">
                        <label className="text-sm font-extrabold text-slate-700">
                          {showEnglish ? "Metal Specimen / Kim loại:" : "Kim loại / Metal:"}
                        </label>
                        <select
                          value={selectedPresentationMetal}
                          onChange={(e) => setSelectedPresentationMetal(e.target.value)}
                          className="w-full border-2 border-slate-200 rounded-xl p-3.5 bg-slate-50 focus:bg-white text-sm sm:text-base font-extrabold text-indigo-805"
                        >
                          <option value="Gold">Gold (Vàng)</option>
                          <option value="Copper">Copper (Đồng)</option>
                          <option value="Aluminum">Aluminum (Nhôm)</option>
                          <option value="Silver">Silver (Bạc)</option>
                        </select>
                      </div>
                    </div>

                    {/* Sentence builder */}
                    <div className="space-y-1.5">
                      <label className="text-sm font-extrabold text-slate-700">
                        {showEnglish ? "Real-world Application / Ứng dụng thực tế:" : "Ứng dụng thực tế cụ thể của bạn / Application details:"}
                      </label>
                      <textarea
                        value={presentationApplication}
                        onChange={(e) => setPresentationApplication(e.target.value)}
                        placeholder={showEnglish ? "e.g., manufacturing electrical wires, crafting premium royal jewelry decoration..." : "Ví dụ: manufacturing electrical wires, crafting premium royal jewelry decoration..."}
                        className="w-full border-2 border-slate-200 rounded-xl p-4 text-sm sm:text-base focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all focus:outline-none min-h-[90px] font-medium"
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-indigo-650 hover:bg-indigo-700 text-white font-black text-sm sm:text-base px-6 py-4 rounded-xl transition-all shadow-md duration-300 w-full"
                    >
                      {showEnglish ? "Generate Presentation Slide / Tạo Slide báo cáo" : "Tạo Slide báo cáo / Generate Presentation Slide"}
                    </button>
                  </form>
                </div>
              </div>

              {/* Right Column: Mini Presentation Slide Deck & Timer */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Visualizer card mimicking real slide deck - Massive text */}
                <div className="bg-slate-900 border-2 border-slate-800 rounded-3xl p-8 text-white shadow-lg flex flex-col justify-between min-h-[300px] relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl"></div>
                  
                  <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4">
                    <span className="text-xs font-black tracking-widest text-indigo-400 uppercase">Live Projector Slide Board</span>
                    <span className="text-xs bg-emerald-500/15 border border-emerald-500/20 px-2.5 py-1 rounded-md text-emerald-400 uppercase tracking-wider font-extrabold animate-pulse">Active Screen</span>
                  </div>

                  {presentationSlides.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 py-10">
                      <span className="text-5xl">🎦</span>
                      <p className="text-sm sm:text-base text-slate-400 font-bold">Chưa có slide báo cáo nào được tạo lập. Hãy điền thông tin bên trái để lưu slide!</p>
                    </div>
                  ) : (
                    <div className="flex-1 space-y-4 pt-3">
                      <div className="bg-slate-950/65 border border-slate-800 p-5 rounded-2xl space-y-3 shadow-inner">
                        <p className="text-xs font-black uppercase tracking-wider text-indigo-400">
                          BÁO CÁO CỦA NHÓM {presentationSlides.length} / Slide Deck
                        </p>
                        <h4 className="text-2xl font-black text-white tracking-tight">
                          Topic: {presentationSlides[presentationSlides.length - 1].metal}
                        </h4>
                        <p className="text-base sm:text-lg text-slate-200 italic pl-4 border-l-4 border-indigo-550 leading-relaxed font-sans">
                          "Because of its <span className="text-amber-300 font-extrabold underline">{presentationSlides[presentationSlides.length - 1].property}</span>, 
                          the metal <span className="text-sky-300 font-extrabold">{presentationSlides[presentationSlides.length - 1].metal}</span> is used for 
                          <span className="text-white font-extrabold font-sans"> {presentationSlides[presentationSlides.length - 1].app}</span>."
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 pt-4 border-t border-slate-800 flex justify-between items-center text-xs text-slate-500 font-bold">
                    <span>Tổng số slide đã tạo: {presentationSlides.length}</span>
                    <button
                      onClick={() => setPresentationSlides([])}
                      className="text-xs text-rose-400 hover:text-rose-350 transition-colors bg-rose-500/10 px-2.5 py-1 rounded-lg border border-rose-500/20"
                    >
                      Xóa danh sách / Reset
                    </button>
                  </div>
                </div>

                {/* Built-in Classroom Timer - Big prominent display */}
                <div className="bg-white border-2 border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm font-black text-slate-700 uppercase tracking-widest flex items-center gap-1.5">
                      <Timer className="w-5 h-5 text-indigo-650 animate-pulse" />
                      <span>Đồng hồ bấm giờ thuyết trình / Presentation Timer</span>
                    </span>
                    <span className="text-3xl font-mono font-black text-indigo-650 tracking-tight">
                      {Math.floor(timerCount / 60)}:{(timerCount % 60).toString().padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setTimerRunning(!timerRunning)}
                      className={`flex-1 py-3.5 rounded-xl text-xs sm:text-sm font-black transition-all duration-300 shadow-md ${
                        timerRunning 
                          ? "bg-rose-500 hover:bg-rose-600 text-white" 
                          : "bg-indigo-650 hover:bg-indigo-700 text-white"
                      }`}
                    >
                      {timerRunning ? "Tạm dừng / Pause Timer" : "Bắt đầu tính giờ / Start Timer"}
                    </button>
                    <button
                      onClick={() => {
                        setTimerCount(120);
                        setTimerRunning(false);
                      }}
                      className="px-5 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-800 border-2 border-slate-250 rounded-xl text-xs sm:text-sm font-black transition-colors"
                    >
                      Đặt lại
                    </button>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* STEP 6: ASSESSMENT & FEEDBACK */}
          {currentStep === 6 && (
            <div id="step-6-content" className="max-w-4xl mx-auto space-y-8 animate-fade-in">
              
              {/* Vocabulary Matching Exit Ticket & Success Criteria */}
              <div className="space-y-8">
                
                {/* Vocabulary Matching Card */}
                <div className="bg-white border-2 border-slate-200 rounded-3xl p-8 shadow-sm space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                    <h3 className="text-xs sm:text-sm font-black text-indigo-650 uppercase tracking-widest flex items-center gap-1.5">
                      <BookOpen className="w-5 h-5" />
                      <span>Ghép từ vựng trọng tâm bài học / Key Vocabulary Match</span>
                    </h3>
                    {vocabSubmitted && (
                      <span className="text-sm sm:text-base font-black text-emerald-805 bg-emerald-50 border-2 border-emerald-200 px-3 py-1.5 rounded-xl">
                        Kết quả: {vocabScore} / 12
                      </span>
                    )}
                  </div>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Nối thuật ngữ khoa học tiếng Anh tương ứng với nghĩa tiếng Việt thích hợp để tự đánh giá mức độ tiếp thu từ vựng:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    {[
                      { key: "metal", label: "1. metal", options: ["kim loại", "ánh kim", "trang sức", "búa"] },
                      { key: "malleable", label: "2. malleable", options: ["có tính dẻo", "tính dẻo", "uốn cong", "dây điện"] },
                      { key: "malleability", label: "3. malleability", options: ["tính dẻo", "có tính dẻo", "sáng bóng", "thìa"] },
                      { key: "conduct electricity", label: "4. conduct electricity", options: ["dẫn điện", "dẫn nhiệt", "uốn cong", "kim loại"] },
                      { key: "conduct heat", label: "5. conduct heat", options: ["dẫn nhiệt", "dẫn điện", "búa", "trang sức"] },
                      { key: "metallic lustre", label: "6. metallic lustre", options: ["ánh kim", "sáng bóng", "thìa", "dây điện"] },
                      { key: "shiny", label: "7. shiny", options: ["sáng bóng", "ánh kim", "có tính dẻo", "uốn cong"] },
                      { key: "bend", label: "8. bend", options: ["uốn cong", "búa", "thìa", "tính dẻo"] },
                      { key: "hammer", label: "9. hammer", options: ["búa", "dây điện", "kim loại", "sáng bóng"] },
                      { key: "wire", label: "10. wire", options: ["dây điện", "thìa", "uốn cong", "có tính dẻo"] },
                      { key: "spoon", label: "11. spoon", options: ["thìa", "búa", "trang sức", "dẫn nhiệt"] },
                      { key: "jewellery", label: "12. jewellery", options: ["trang sức", "kim loại", "ánh kim", "dẫn điện"] }
                    ].map((item) => {
                      // Ensure the correct answer is always one of the choices
                      const correctAns = keyVocabList.find(v => v.en === item.key)?.vi || "";
                      const uniqueOptions = Array.from(new Set([correctAns, ...item.options]));
                      
                      return (
                        <div key={item.key} className="space-y-2 bg-slate-50/70 p-4 rounded-2xl border-2 border-slate-100 shadow-xs">
                          <label className="font-extrabold text-slate-800 text-sm sm:text-base flex justify-between">
                            <span>{item.label}</span>
                            {vocabSubmitted && (
                              matchingPairs[item.key] === correctAns ? (
                                <span className="text-emerald-700 font-extrabold text-xs sm:text-sm bg-emerald-100 px-2 py-0.5 rounded-lg border border-emerald-200">✓ Đúng</span>
                              ) : (
                                <span className="text-rose-700 font-extrabold text-xs sm:text-sm bg-rose-100 px-2 py-0.5 rounded-lg border border-rose-200">✗ {correctAns}</span>
                              )
                            )}
                          </label>
                          <select
                            disabled={vocabSubmitted}
                            value={matchingPairs[item.key]}
                            onChange={(e) => setMatchingPairs({ ...matchingPairs, [item.key]: e.target.value })}
                            className="w-full border-2 border-slate-200 rounded-xl p-3 bg-white text-sm sm:text-base font-extrabold focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all focus:outline-none text-indigo-900"
                          >
                            <option value="">-- Chọn nghĩa đúng --</option>
                            {uniqueOptions.map(opt => (
                              <option key={opt} value={opt}>{opt}</option>
                            ))}
                          </select>
                        </div>
                      );
                    })}
                  </div>

                  {!vocabSubmitted ? (
                    <button
                      onClick={handleVocabSubmit}
                      className="bg-indigo-650 hover:bg-indigo-700 text-white font-black text-sm sm:text-base px-6 py-4 rounded-xl transition-all w-full mt-4 shadow-md duration-300"
                    >
                      Xác nhận ghép từ / Verify Vocabulary
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setMatchingPairs({
                          "metal": "",
                          "malleable": "",
                          "malleability": "",
                          "conduct electricity": "",
                          "conduct heat": "",
                          "metallic lustre": "",
                          "shiny": "",
                          "bend": "",
                          "hammer": "",
                          "wire": "",
                          "spoon": "",
                          "jewellery": "",
                        });
                        setVocabSubmitted(false);
                        setVocabScore(0);
                      }}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-sm sm:text-base px-6 py-4 rounded-xl transition-all border-2 border-slate-255 w-full mt-4"
                    >
                      Đặt lại trò chơi / Reset
                    </button>
                  )}
                </div>

                {/* Success criteria evaluation block */}
                <div className="bg-slate-900 border-2 border-slate-800 rounded-3xl p-8 text-white shadow-md relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl"></div>
                  
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-black tracking-widest text-indigo-400 uppercase mb-4">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                    <span>Tiêu chí đạt / Success Criteria (Mục tiêu KHTN 9)</span>
                  </div>

                  <p className="text-sm sm:text-lg text-slate-200 leading-relaxed font-bold">
                    Học sinh đạt mục tiêu bài học khi hoàn thành đúng trên 80% câu hỏi Exit Ticket khoa học kết hợp sử dụng thành thạo ít nhất 3 thuật ngữ mục tiêu bằng tiếng Anh (malleability, conductivity, luster) trong phần thuyết trình và thực hành nhóm.
                  </p>
                </div>

              </div>

            </div>
          )}

        </div>

      </main>

      {/* DEVELOPER CREDITS FOOTER */}
      <footer id="developer-footer" className="mt-16 border-t-2 border-slate-200 bg-white py-10 shadow-inner">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-3">
          <p className="text-xs font-black text-indigo-500 uppercase tracking-widest">
            {showEnglish ? "Program Developer" : "Người thiết triển khai chương trình"}
          </p>
          <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-base sm:text-lg text-slate-800 font-extrabold">
            <span className="text-indigo-705 font-black">Cô Huỳnh Thị Thùy Dương</span>
            <span className="hidden sm:inline text-slate-305">•</span>
            <span>
              {showEnglish 
                ? "Science Teacher at Lý Tự Trọng Secondary School, Long Hoa Ward, Tây Ninh Province" 
                : "Giáo viên KHTN trường THCS Lý Tự Trọng, Phường Long Hoa, Tỉnh Tây Ninh"}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
