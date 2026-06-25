import { useState, FormEvent } from "react";
import { 
  Globe, 
  BookOpen, 
  Sparkles, 
  HelpCircle, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Compass, 
  MessageSquare,
  Award
} from "lucide-react";

export default function App() {
  // Global bilingual toggle state matching the Streamlit app
  const [showEnglish, setShowEnglish] = useState(true);

  // States for student response recording in Section 2
  const [studentInput, setStudentInput] = useState("");
  const [recordedInputs, setRecordedInputs] = useState<string[]>([]);

  // State for Section 3 (5 interactive expander questions)
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  const toggleQuestion = (index: number) => {
    setOpenQuestion(openQuestion === index ? null : index);
  };

  const handleAddInput = (e: FormEvent) => {
    e.preventDefault();
    if (studentInput.trim()) {
      setRecordedInputs([...recordedInputs, studentInput.trim()]);
      setStudentInput("");
    }
  };

  const clearRecordedInputs = () => {
    setRecordedInputs([]);
  };

  // Questions database for Section 3
  const questions = [
    {
      id: 1,
      title_vi: "❓ Câu hỏi 1: Nhôm & Thép uốn cong",
      title_en: "Q1: Bending Aluminum & Steel",
      q_vi: "Nhôm, thép - thanh nào uốn cong được mà không bị gãy? Từ đó ta rút ra kết luận gì?",
      q_en: "Aluminum vs. steel - which bar can be bent without breaking? What conclusion can we draw from this?",
      property_vi: "Tính dẻo",
      property_en: "Malleability",
      explanation_vi: "Kim loại có tính dẻo: Có thể dát mỏng, kéo sợi, uốn cong mà không gãy nhờ sự trượt của các lớp mạng tinh thể kim loại dưới tác dụng lực tác động bên ngoài.",
      explanation_en: "Metals are malleable: They can be rolled into sheets, drawn into wires, or bent without fracturing because of the gliding of metal lattice planes under stress.",
    },
    {
      id: 2,
      title_vi: "❓ Câu hỏi 2: Đập búa vào đồng, gỗ, sứ",
      title_en: "Q2: Hammering copper, wood, porcelain",
      q_vi: "Khi dùng búa đập vào một mẩu đồng, một mẩu gỗ và một mẩu sứ, vật nào bị biến dạng (dát mỏng), vật nào bị vỡ vụn?",
      q_en: "When hammering a piece of copper, wood, and porcelain, which one flattens (deforms), and which ones shatter?",
      property_vi: "Tính dẻo",
      property_en: "Malleability",
      explanation_vi: "Mẩu đồng bị biến dạng (dát mỏng dẹt ra). Mẩu gỗ bị nứt/vỡ theo vân. Mẩu sứ bị vỡ vụn hoàn toàn do tính giòn và không có tính dẻo của mạng tinh thể phi kim.",
      explanation_en: "The copper piece deforms and flattens. The wood piece cracks. The porcelain piece shatters completely due to its non-metallic crystalline structure which is highly brittle.",
    },
    {
      id: 3,
      title_vi: "❓ Câu hỏi 3: Thìa nhôm trong nước sôi",
      title_en: "Q3: Aluminum spoon in boiling water",
      q_vi: "Nhúng một chiếc thìa nhôm vào cốc nước sôi, một lát sau ta cầm vào tay vịn của thìa thì thấy nóng. Hiện tượng này chứng tỏ điều gì?",
      q_en: "Insert an aluminum spoon into a cup of boiling water. After a short while, holding the handle feels hot. What does this demonstrate?",
      property_vi: "Tính dẫn nhiệt",
      property_en: "Thermal Conductivity",
      explanation_vi: "Kim loại dẫn nhiệt tốt. Nhiệt độ truyền từ vùng nóng hơn sang vùng lạnh hơn nhờ sự chuyển động hỗn loạn của các hạt electron tự do trong mạng tinh thể.",
      explanation_en: "Metals conduct heat exceptionally well. Heat transfers from hotter areas to cooler ones via the energetic motion of free electrons.",
    },
    {
      id: 4,
      title_vi: "❓ Câu hỏi 4: Kim loại làm dây điện",
      title_en: "Q4: Metals for electrical wires",
      q_vi: "Vì sao dây dẫn điện thường làm bằng đồng hoặc nhôm mà không làm bằng sắt?",
      q_en: "Why are electrical transmission wires typically made of copper or aluminum instead of iron?",
      property_vi: "Tính dẫn điện",
      property_en: "Electrical Conductivity",
      explanation_vi: "Đồng (Cu) và Nhôm (Al) có khả năng dẫn điện cao hơn nhiều so với Sắt (Fe). Sắt có điện trở suất lớn hơn, gây hao phí điện năng lớn dưới dạng tỏa nhiệt và dễ nóng chảy gây mất an toàn.",
      explanation_en: "Copper (Cu) and Aluminum (Al) possess much higher electrical conductivity than Iron (Fe). Iron offers high electrical resistance, leading to massive energy loss via heat and increased fire risks.",
    },
    {
      id: 5,
      title_vi: "❓ Câu hỏi 5: Vẻ ngoài sáng lấp lánh",
      title_en: "Q5: Shiny surfaces",
      q_vi: "Vì sao khi quan sát bề mặt của các mẩu nhôm, đồng, sắt dưới ánh sáng ta đều thấy chúng có vẻ sáng lấp lánh?",
      q_en: "Why do the surfaces of aluminum, copper, and iron look shiny and reflect light when observed under light?",
      property_vi: "Ánh kim",
      property_en: "Metallic Luster",
      explanation_vi: "Các hạt electron tự do trên bề mặt kim loại hấp thụ và phản xạ ngược lại hầu hết các tia sáng chiếu tới có bước sóng nhìn thấy được, tạo nên vẻ ngoài lấp lánh đặc trưng.",
      explanation_en: "Free electrons on the metal surface absorb and reflect back almost all wavelengths of visible light, producing a shiny, lustrous appearance.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#e0e8f0] text-slate-800 font-sans pb-12">
      {/* HEADER NAVBAR - FROSTED */}
      <header className="sticky top-0 z-50 bg-white/75 backdrop-blur-md border-b border-white/40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <span className="p-2 bg-blue-600/10 text-blue-700 rounded-xl font-bold border border-blue-500/10">🧪 KHTN 9</span>
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-slate-900">Bài 18: Tính chất chung của kim loại</h1>
              <p className="text-xs text-slate-500 font-medium">Lesson 18: General Properties of Metals</p>
            </div>
          </div>

          {/* Bilingual Toggle Button mimicking Streamlit Toggle - Frosted Style */}
          <div className="flex items-center gap-2 bg-white/65 backdrop-blur-xs p-1.5 rounded-2xl border border-white/80 shadow-xs">
            <span className="text-[11px] font-bold text-slate-500 px-2 flex items-center gap-1 uppercase tracking-wider">
              <Globe className="w-3.5 h-3.5 text-blue-600" /> Settings:
            </span>
            <button
              onClick={() => setShowEnglish(!showEnglish)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                showEnglish 
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20" 
                  : "bg-white/80 text-slate-700 hover:bg-white border border-slate-200/50"
              }`}
            >
              🌐 Hiển thị phụ đề Anh/Việt
            </button>
            <button
              onClick={() => setShowEnglish(false)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                !showEnglish 
                  ? "bg-slate-800 text-white shadow-md shadow-slate-900/20" 
                  : "bg-transparent text-slate-500 hover:bg-white/40"
              }`}
            >
              🇻🇳 Chỉ Tiếng Việt
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        
        {/* SECTION 1: HEADER & OBJECTIVES - FROSTED */}
        <section className="bg-white/80 backdrop-blur-lg border border-white/60 rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
            <div className="space-y-3 flex-1">
              <span className="text-xs font-extrabold text-blue-600 tracking-wider uppercase bg-blue-50/80 border border-blue-200/50 px-3.5 py-1.5 rounded-full inline-block">
                Chương III: Kim Loại / Chapter III: Metals
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                BÀI 18: TÍNH CHẤT CHUNG CỦA KIM LOẠI
              </h2>
              {showEnglish && (
                <h3 className="text-lg sm:text-2xl font-bold text-slate-500 leading-normal">
                  LESSON 18: GENERAL PROPERTIES OF METALS
                </h3>
              )}
            </div>

            {/* Objectives Container - compact and clear for projection */}
            <div className="bg-blue-50/60 backdrop-blur-sm border border-blue-200/50 rounded-2xl p-5 max-w-xl w-full">
              <div className="flex items-center gap-2 text-blue-800 font-extrabold text-xs uppercase tracking-wider mb-3">
                <BookOpen className="w-4 h-4 text-blue-600" />
                <span>🎯 Mục tiêu / Objectives</span>
              </div>
              
              <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <div className="space-y-1">
                  <p className="font-semibold text-blue-900">🇻🇳 Tiếng Việt:</p>
                  <p className="text-slate-700 pl-4 border-l-2 border-blue-200/50">
                    Nêu được tính chất vật lí của kim loại; Mô tả sự khác biệt giữa các kim loại thông dụng.
                  </p>
                </div>

                {showEnglish && (
                  <div className="space-y-1 border-t border-blue-100/60 pt-2.5">
                    <p className="font-semibold text-blue-900">🇬🇧 English:</p>
                    <p className="text-slate-600 pl-4 border-l-2 border-blue-200/50 italic">
                      State physical properties of metals; Describe differences between common metals.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT AREA: INTERACTIVE DISCOVERY & WARM-UP */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* SECTION 2: WARM-UP (KHỞI ĐỘNG) - IN SOLID EMERALD/INDIGO ACCENT */}
            <section className="bg-indigo-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-indigo-500/15 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-10 -mt-10"></div>
              
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest opacity-80 mb-3">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Khởi động / Warm-up</span>
              </div>
              
              <h4 className="text-xl sm:text-2xl font-bold leading-snug">
                "Thép dùng làm khung công trình; đồng làm dây điện; vàng làm trang sức... Ứng dụng đó dựa trên tính chất nào?"
              </h4>
              {showEnglish && (
                <p className="text-sm sm:text-base opacity-85 mt-3 font-light italic border-t border-white/10 pt-3">
                  "Steel for construction frames; copper for wiring; gold for jewelry... What properties are these based on?"
                </p>
              )}

              {/* Interaction box merged inside the warm-up for frosted style consistency */}
              <div className="mt-6 pt-6 border-t border-white/20">
                <form onSubmit={handleAddInput} className="flex gap-2">
                  <input
                    type="text"
                    value={studentInput}
                    onChange={(e) => setStudentInput(e.target.value)}
                    placeholder={showEnglish ? "Ý kiến học sinh... / Student idea..." : "Ý kiến của học sinh..."}
                    className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-sm text-white placeholder-white/50 focus:outline-hidden focus:bg-white/20 focus:border-white/40 transition-all"
                  />
                  <button 
                    type="submit" 
                    className="bg-white hover:bg-white/95 text-indigo-700 font-extrabold text-xs px-4 py-2 rounded-xl transition-all shadow-md active:scale-95"
                  >
                    Ghi nhận / Record
                  </button>
                </form>

                {/* Recorded feedback cards */}
                {recordedInputs.length > 0 && (
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-white/70">Đã ghi nhận ({recordedInputs.length}):</span>
                      <button onClick={clearRecordedInputs} className="text-[11px] font-bold text-white/80 hover:text-white underline">
                        Xóa sạch / Clear
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {recordedInputs.map((input, idx) => (
                        <span key={idx} className="bg-white/15 backdrop-blur-xs border border-white/10 px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 text-white">
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-300" />
                          {input}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* SECTION 3: INTERACTIVE DISCOVERY (5 KEY EXPANDERS) - FROSTED */}
            <section className="bg-white/40 backdrop-blur-md border border-white/40 rounded-3xl p-5 sm:p-6 shadow-sm">
              <h3 className="text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-4 px-2 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-blue-600" />
                <span>Tìm hiểu Tính chất Vật lí / Discovery</span>
              </h3>

              <div className="space-y-3">
                {questions.map((q, idx) => {
                  const isOpen = openQuestion === idx;
                  return (
                    <div 
                      key={q.id} 
                      className={`rounded-2xl transition-all duration-300 border ${
                        isOpen 
                          ? "border-blue-200/60 bg-white/95 shadow-md shadow-slate-200/40" 
                          : "border-white/50 bg-white/80 hover:bg-white shadow-xs"
                      }`}
                    >
                      {/* Expander Header */}
                      <button
                        onClick={() => toggleQuestion(idx)}
                        className="w-full text-left p-4 flex justify-between items-center gap-4 focus:outline-hidden"
                      >
                        <div className="space-y-0.5">
                          <p className="font-bold text-slate-800 text-sm sm:text-base leading-snug">
                            {q.title_vi}
                          </p>
                          {showEnglish && (
                            <p className="text-xs text-slate-500 italic">
                              {q.title_en}
                            </p>
                          )}
                        </div>
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5 text-blue-600 shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                        )}
                      </button>

                      {/* Expander Body */}
                      {isOpen && (
                        <div className="px-4 pb-4 pt-1 border-t border-slate-100/60 space-y-4">
                          <div className="space-y-1 bg-slate-50/50 p-3 rounded-xl border border-slate-200/40 text-xs sm:text-sm">
                            <p className="font-bold text-slate-800">
                              ❓ {q.q_vi}
                            </p>
                            {showEnglish && (
                              <p className="text-slate-500 italic">
                                🇬🇧 {q.q_en}
                              </p>
                            )}
                          </div>

                          {/* Revealed properties */}
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-3 py-1 bg-green-100/80 text-green-800 border border-green-200/50 rounded-full font-bold text-[11px] uppercase tracking-wider">
                              Tính chất: {q.property_vi}
                            </span>
                            {showEnglish && (
                              <span className="px-3 py-1 bg-blue-100/80 text-blue-800 border border-blue-200/50 rounded-full font-bold text-[11px] uppercase tracking-wider">
                                Property: {q.property_en}
                              </span>
                            )}
                          </div>

                          {/* Explanation */}
                          <div className="text-xs sm:text-sm leading-relaxed space-y-1.5 text-slate-700">
                            <p>
                              <strong>💡 Giải thích:</strong> {q.explanation_vi}
                            </p>
                            {showEnglish && (
                              <p className="text-slate-500 italic pl-3 border-l-2 border-slate-200">
                                <strong>💡 Explanation:</strong> {q.explanation_en}
                              </p>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

          </div>

          {/* RIGHT AREA: REAL-WORLD APPLICATIONS (FROSTED GRID) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* SECTION 4: APPLICATIONS */}
            <section className="bg-white/60 backdrop-blur-md border border-white/40 rounded-3xl p-5 sm:p-6 shadow-sm">
              <h3 className="text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Compass className="w-4 h-4 text-slate-500" />
                <span>Ứng dụng thực tế / Applications</span>
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {/* Vàng / Gold */}
                <div className="group relative rounded-2xl overflow-hidden aspect-square border border-white/60 bg-white/50 hover:bg-white shadow-xs transition-all duration-300">
                  <img 
                    src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=400&h=300" 
                    alt="Vàng" 
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-black/60 backdrop-blur-sm p-3 text-white">
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">Trang sức / Jewelry</p>
                    <p className="text-[11px] font-bold text-slate-100 truncate mt-0.5">Vàng (Gold)</p>
                  </div>
                </div>

                {/* Đồng / Copper */}
                <div className="group relative rounded-2xl overflow-hidden aspect-square border border-white/60 bg-white/50 hover:bg-white shadow-xs transition-all duration-300">
                  <img 
                    src="https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?auto=format&fit=crop&q=80&w=400&h=300" 
                    alt="Đồng" 
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-black/60 backdrop-blur-sm p-3 text-white">
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-orange-400">Dây điện / Wires</p>
                    <p className="text-[11px] font-bold text-slate-100 truncate mt-0.5">Đồng (Copper)</p>
                  </div>
                </div>

                {/* Nhôm / Aluminum */}
                <div className="group relative rounded-2xl overflow-hidden aspect-square border border-white/60 bg-white/50 hover:bg-white shadow-xs transition-all duration-300">
                  <img 
                    src="https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&q=80&w=400&h=300" 
                    alt="Nhôm" 
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-black/60 backdrop-blur-sm p-3 text-white">
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-sky-400">Xoong nồi / Cookware</p>
                    <p className="text-[11px] font-bold text-slate-100 truncate mt-0.5">Nhôm (Aluminum)</p>
                  </div>
                </div>

                {/* Thép / Steel */}
                <div className="group relative rounded-2xl overflow-hidden aspect-square border border-white/60 bg-white/50 hover:bg-white shadow-xs transition-all duration-300">
                  <img 
                    src="https://images.unsplash.com/photo-1518235506717-e1ed3306a89b?auto=format&fit=crop&q=80&w=400&h=300" 
                    alt="Thép" 
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-black/60 backdrop-blur-sm p-3 text-white">
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-teal-400">Cầu đường / Steel</p>
                    <p className="text-[11px] font-bold text-slate-100 truncate mt-0.5">Thép (Steel)</p>
                  </div>
                </div>
              </div>
            </section>

          </div>

        </div>

        {/* SECTION 5: FUN FACTS / EXTREMES TABLE/CARDS */}
        <section className="bg-white/40 backdrop-blur-md border border-white/40 rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 border-b border-white/40 pb-4 mb-6">
            <Award className="w-5 h-5 text-rose-500" />
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
              4. Góc khám phá & Kỷ lục Kim loại / Fun Facts & Records
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Fact 1 */}
            <div className="bg-white/80 border border-white shadow-xs rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-extrabold text-rose-600 uppercase tracking-widest">Dẻo Nhất</span>
                  <span className="text-slate-400 font-bold text-xs bg-slate-200/60 px-2 py-0.5 rounded-md">Au</span>
                </div>
                <h4 className="text-lg font-black text-slate-850">Vàng (Gold)</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  1 gam vàng có thể được kéo dài thành sợi mảnh dài gần 2.000 mét!
                </p>
              </div>
              {showEnglish && (
                <p className="text-[10px] text-slate-400 border-t border-slate-150 mt-3 pt-2 italic">
                  1g of gold can be drawn into a wire stretching nearly 2 km.
                </p>
              )}
            </div>

            {/* Fact 2 */}
            <div className="bg-white/80 border border-white shadow-xs rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-widest">Dẫn điện tốt nhất</span>
                  <span className="text-slate-400 font-bold text-xs bg-slate-200/60 px-2 py-0.5 rounded-md">Ag</span>
                </div>
                <h4 className="text-lg font-black text-slate-850">Bạc (Silver)</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Đứng đầu về dẫn điện dẫn nhiệt, theo sau lần lượt là Đồng, Vàng, Nhôm và Sắt.
                </p>
              </div>
              {showEnglish && (
                <p className="text-[10px] text-slate-400 border-t border-slate-150 mt-3 pt-2 italic">
                  Top electrical/thermal conductor, followed by Cu, Au, Al, Fe.
                </p>
              )}
            </div>

            {/* Fact 3 */}
            <div className="bg-white/80 border border-white shadow-xs rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-extrabold text-amber-600 uppercase tracking-widest">Nhiệt độ nóng chảy cao nhất</span>
                  <span className="text-slate-400 font-bold text-xs bg-slate-200/60 px-2 py-0.5 rounded-md">W</span>
                </div>
                <h4 className="text-lg font-black text-slate-850">Tungsten (W)</h4>
                <p className="text-sm font-black text-amber-700">
                  3.422 °C
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Chịu nhiệt độ cực lớn nên được chế tạo làm sợi tóc bóng đèn tròn.
                </p>
              </div>
              {showEnglish && (
                <p className="text-[10px] text-slate-400 border-t border-slate-150 mt-3 pt-2 italic">
                  Extremely heat-resistant, used for traditional incandescent filaments.
                </p>
              )}
            </div>

            {/* Fact 4 */}
            <div className="bg-white/80 border border-white shadow-xs rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-extrabold text-teal-600 uppercase tracking-widest">Nhiệt độ nóng chảy thấp nhất</span>
                  <span className="text-slate-400 font-bold text-xs bg-slate-200/60 px-2 py-0.5 rounded-md">Hg</span>
                </div>
                <h4 className="text-lg font-black text-slate-850">Thủy ngân (Hg)</h4>
                <p className="text-sm font-black text-teal-700">
                  -38,83 °C
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Kim loại duy nhất tồn tại ở thể lỏng trong điều kiện nhiệt độ thường.
                </p>
              </div>
              {showEnglish && (
                <p className="text-[10px] text-slate-400 border-t border-slate-150 mt-3 pt-2 italic">
                  The only pure metal found in liquid state at ambient temperatures.
                </p>
              )}
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-500 text-xs sm:text-sm space-y-2 mt-16 pt-8 border-t border-white/30">
        <p className="font-semibold text-slate-700">
          👩‍🏫 Người phát triển: Cô Huỳnh Thị Thùy Dương
        </p>
        <p className="text-xs text-slate-500">
          Giáo viên KHTN, Trường THCS Lý Tự Trọng, Phường Long Hoa, Tỉnh Tây Ninh
        </p>
        {showEnglish && (
          <p className="text-xs text-slate-400 italic">
            Developed by: Ms. Huynh Thi Thuy Duong (Science Teacher at Ly Tu Trong Secondary School, Long Hoa Ward, Tay Ninh Province)
          </p>
        )}
        <div className="pt-2 text-[11px] text-slate-400 border-t border-slate-200/40 mt-4 max-w-md mx-auto space-y-1">
          <p>
            🏫 Sản phẩm thiết kế phục vụ Bài giảng Khoa học tự nhiên 9 - Bộ sách Kết nối tri thức với cuộc sống.
          </p>
          {showEnglish && (
            <p className="italic">
              Created for 9th-grade Science classroom instruction based on the "Connecting Knowledge to Life" curriculum.
            </p>
          )}
        </div>
      </footer>
    </div>
  );
}
