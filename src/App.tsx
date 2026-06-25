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
  Award,
  RotateCcw,
  X,
  ArrowRight,
  GraduationCap,
  Lightbulb,
  Zap,
  Flame,
  Droplet,
  ShieldCheck,
  ClipboardList
} from "lucide-react";

// 20 knowledge consolidation questions
const quizQuestions = [
  {
    id: 1,
    question_vi: "Kim loại nào sau đây có tính dẻo cao nhất, có thể dát mỏng đến mức ánh sáng có thể đi qua?",
    question_en: "Which of the following metals has the highest malleability, capable of being hammered so thin that light can pass through?",
    options_vi: ["Bạc (Ag)", "Đồng (Cu)", "Nhôm (Al)", "Vàng (Au)"],
    options_en: ["Silver (Ag)", "Copper (Cu)", "Aluminum (Al)", "Gold (Au)"],
    correctAnswer: 3,
    explanation_vi: "Vàng (Au) là kim loại dẻo nhất, 1 gam vàng có thể dập thành lá mỏng diện tích tới 1 mét vuông.",
    explanation_en: "Gold (Au) is the most malleable metal; 1 gram of gold can be beaten into a sheet covering 1 square meter."
  },
  {
    id: 2,
    question_vi: "Tính chất vật lí chung nào của kim loại giúp chúng có vẻ ngoài sáng lấp lánh dưới ánh sáng?",
    question_en: "Which general physical property of metals makes them appear shiny and reflect light under illumination?",
    options_vi: ["Tính dẻo", "Tính dẫn điện", "Tính dẫn nhiệt", "Ánh kim"],
    options_en: ["Malleability", "Electrical conductivity", "Thermal conductivity", "Metallic luster"],
    correctAnswer: 3,
    explanation_vi: "Ánh kim là hiện tượng các electron tự do trên bề mặt hấp thụ và phản xạ ngược lại hầu hết các tia sáng chiếu tới có bước sóng nhìn thấy được.",
    explanation_en: "Metallic luster occurs when free electrons on the surface absorb and reflect back almost all wavelengths of visible light."
  },
  {
    id: 3,
    question_vi: "Nguyên nhân chủ yếu gây ra các tính chất vật lí chung của kim loại (dẫn điện, dẫn nhiệt, tính dẻo, ánh kim) là gì?",
    question_en: "What is the primary cause of the general physical properties of metals (electrical/thermal conductivity, malleability, metallic luster)?",
    options_vi: ["Sự hiện diện của các electron tự do", "Mật độ nguyên tử cực kỳ cao", "Do liên kết cộng hóa trị bền vững", "Do các ion dương chuyển động tự do"],
    options_en: ["The presence of free electrons", "Extremely high atomic density", "Strong covalent bonds", "The free movement of positive ions"],
    correctAnswer: 0,
    explanation_vi: "Các electron tự do di chuyển hỗn loạn trong toàn bộ mạng tinh thể kim loại là tác nhân chính gây ra các tính chất vật lí chung của kim loại.",
    explanation_en: "Free electrons moving randomly throughout the metallic lattice are the main agents responsible for the general physical properties of metals."
  },
  {
    id: 4,
    question_vi: "Kim loại nào dẫn điện tốt nhất trong số các kim loại sau đây?",
    question_en: "Which of the following metals is the best conductor of electricity?",
    options_vi: ["Đồng (Cu)", "Nhôm (Al)", "Bạc (Ag)", "Sắt (Fe)"],
    options_en: ["Copper (Cu)", "Aluminum (Al)", "Silver (Ag)", "Iron (Fe)"],
    correctAnswer: 2,
    explanation_vi: "Bạc (Ag) dẫn điện tốt nhất, tiếp theo lần lượt là Đồng (Cu), Vàng (Au), Nhôm (Al), và Sắt (Fe).",
    explanation_en: "Silver (Ag) has the highest electrical conductivity, followed by Copper (Cu), Gold (Au), Aluminum (Al), and Iron (Fe)."
  },
  {
    id: 5,
    question_vi: "Tại sao dây dẫn điện cao thế ngoài trời thường làm bằng nhôm (mặc dù nhôm dẫn điện kém hơn đồng)?",
    question_en: "Why are high-voltage overhead power lines typically made of aluminum (even though aluminum conducts electricity worse than copper)?",
    options_vi: ["Vì nhôm dẻo hơn đồng", "Vì nhôm nhẹ hơn đồng và giá thành rẻ hơn", "Vì nhôm dẫn nhiệt tốt hơn đồng", "Vì nhôm có ánh kim đẹp hơn"],
    options_en: ["Because aluminum is more malleable than copper", "Because aluminum is lighter than copper and more cost-effective", "Because aluminum conducts heat better than copper", "Because aluminum has a more beautiful luster"],
    correctAnswer: 1,
    explanation_vi: "Nhôm nhẹ hơn đồng nhiều (khối lượng riêng nhỏ hơn) và giá thành rẻ hơn rất nhiều, giúp giảm tải trọng cho hệ thống cột điện cao thế và tiết kiệm chi phí.",
    explanation_en: "Aluminum is much lighter (lower density) and far cheaper than copper, reducing the weight load on power pylons and saving massive material costs."
  },
  {
    id: 6,
    question_vi: "Kim loại nào có nhiệt độ nóng chảy cao nhất, thường được dùng làm dây tóc bóng đèn sợi đốt?",
    question_en: "Which metal has the highest melting point and is commonly used for incandescent bulb filaments?",
    options_vi: ["Sắt (Fe)", "Tungsten / Vonfram (W)", "Đồng (Cu)", "Crom (Cr)"],
    options_en: ["Iron (Fe)", "Tungsten (W)", "Copper (Cu)", "Chromium (Cr)"],
    correctAnswer: 1,
    explanation_vi: "Vonfram (W) có nhiệt độ nóng chảy cao nhất khoảng 3422 °C, giúp dây tóc bóng đèn chịu được nhiệt độ cao khi phát sáng mà không bị nóng chảy.",
    explanation_en: "Tungsten (W) has the highest melting point (about 3422 °C), preventing the filament from melting while glowing at high temperatures."
  },
  {
    id: 7,
    question_vi: "Kim loại duy nhất tồn tại ở trạng thái lỏng ở điều kiện thường (khoảng 25 °C) là gì?",
    question_en: "What is the only metal that exists in a liquid state under normal ambient conditions (around 25 °C)?",
    options_vi: ["Thủy ngân (Hg)", "Chì (Pb)", "Kẽm (Zn)", "Natri (Na)"],
    options_en: ["Mercury (Hg)", "Lead (Pb)", "Zinc (Zn)", "Sodium (Na)"],
    correctAnswer: 0,
    explanation_vi: "Thủy ngân (Hg) có nhiệt độ nóng chảy cực thấp (-38,83 °C), do đó ở nhiệt độ phòng nó là chất lỏng duy nhất trong họ kim loại.",
    explanation_en: "Mercury (Hg) has an extremely low melting point (-38.83 °C), which makes it the only metal in a liquid state at room temperature."
  },
  {
    id: 8,
    question_vi: "Kim loại nào cứng nhất, có thể dùng để cắt kính và phủ lên bề mặt kim loại khác để tăng độ bền, chống trầy xước?",
    question_en: "Which metal is the hardest, capable of cutting glass and plated onto other metals to increase durability and prevent scratches?",
    options_vi: ["Sắt (Fe)", "Crom (Cr)", "Vàng (Au)", "Chì (Pb)"],
    options_en: ["Iron (Fe)", "Chromium (Cr)", "Gold (Au)", "Lead (Pb)"],
    correctAnswer: 1,
    explanation_vi: "Crom (Cr) là kim loại cứng nhất trong tất cả các kim loại (đạt 9/10 trên thang độ cứng Mohs, có thể rạch được thủy tinh).",
    explanation_en: "Chromium (Cr) is the hardest of all metals, scoring 9 on the Mohs hardness scale (it can easily scratch glass)."
  },
  {
    id: 9,
    question_vi: "Kim loại nào mềm nhất, ta có thể dễ dàng dùng dao thường để cắt như cắt sáp?",
    question_en: "Which metals are the softest, easily cut with an ordinary kitchen knife like wax?",
    options_vi: ["Đồng và Nhôm", "Sắt và Niken", "Các kim loại kiềm như Kali (K), Natri (Na)", "Crom và Vonfram"],
    options_en: ["Copper and Aluminum", "Iron and Nickel", "Alkali metals like Potassium (K) and Sodium (Na)", "Chromium and Tungsten"],
    correctAnswer: 2,
    explanation_vi: "Các kim loại kiềm (như Li, Na, K, Rb, Cs) rất mềm, có thể dễ dàng cắt được bằng dao thường do liên kết kim loại yếu và mật độ nguyên tử loãng.",
    explanation_en: "Alkali metals (like Li, Na, K) are extremely soft and easily cut with a knife because of their weak metallic bonds."
  },
  {
    id: 10,
    question_vi: "Kim loại nào nhẹ nhất (có khối lượng riêng nhỏ nhất) trong tất cả các kim loại?",
    question_en: "Which metal is the lightest (has the lowest density) among all metals?",
    options_vi: ["Nhôm (Al)", "Liti (Li)", "Natri (Na)", "Kẽm (Zn)"],
    options_en: ["Aluminum (Al)", "Lithium (Li)", "Sodium (Na)", "Zinc (Zn)"],
    correctAnswer: 1,
    explanation_vi: "Liti (Li) có khối lượng riêng chỉ khoảng 0,534 g/cm3, nhẹ hơn cả nước và là kim loại nhẹ nhất trong tự nhiên.",
    explanation_en: "Lithium (Li) has a density of only 0.534 g/cm3, which is lighter than water and makes it the lightest metal."
  },
  {
    id: 11,
    question_vi: "Khi đun nóng một đầu thanh kim loại, đầu kia cũng nhanh chóng nóng lên. Hiện tượng này giải thích bằng tính chất gì?",
    question_en: "When heating one end of a metal bar, the other end quickly warms up. This is explained by which property?",
    options_vi: ["Tính dẻo", "Tính dẫn điện", "Tính dẫn nhiệt", "Ánh kim"],
    options_en: ["Malleability", "Electrical conductivity", "Thermal conductivity", "Metallic luster"],
    correctAnswer: 2,
    explanation_vi: "Đây là tính dẫn nhiệt của kim loại. Các electron tự do truyền động năng nhiệt nhanh chóng từ vùng nóng hơn sang vùng lạnh hơn nhờ sự chuyển động hỗn loạn.",
    explanation_en: "This is the thermal conductivity of metals. Free electrons transfer heat energy quickly from hotter to cooler regions."
  },
  {
    id: 12,
    question_vi: "Những kim loại có khối lượng riêng lớn hơn 5 g/cm³ được phân loại là gì?",
    question_en: "Metals with a density greater than 5 g/cm³ are classified as what?",
    options_vi: ["Kim loại nhẹ", "Kim loại nặng", "Kim loại dẻo", "Phi kim loại"],
    options_en: ["Light metals", "Heavy metals", "Malleable metals", "Non-metals"],
    correctAnswer: 1,
    explanation_vi: "Kim loại có khối lượng riêng nhỏ hơn 5 g/cm³ là kim loại nhẹ (như Li, Na, Al). Lớn hơn hoặc bằng 5 g/cm³ là kim loại nặng (như Fe, Cu, Pb).",
    explanation_en: "Metals with density < 5 g/cm³ are light metals (e.g., Li, Na, Al), while those with density ≥ 5 g/cm³ are heavy metals (e.g., Fe, Cu, Pb)."
  },
  {
    id: 13,
    question_vi: "Kim loại nào nặng nhất (có khối lượng riêng lớn nhất) đã được phát hiện?",
    question_en: "What is the heaviest (highest density) metal discovered?",
    options_vi: ["Chì (Pb)", "Vàng (Au)", "Osmi (Os)", "Thủy ngân (Hg)"],
    options_en: ["Lead (Pb)", "Gold (Au)", "Osmium (Os)", "Mercury (Hg)"],
    correctAnswer: 2,
    explanation_vi: "Osmi (Os) là kim loại nặng nhất với khối lượng riêng cực lớn khoảng 22,59 g/cm³, gấp gần 2 lần chì và nặng hơn vàng.",
    explanation_en: "Osmium (Os) is the densest metal known, with an incredibly high density of 22.59 g/cm³, nearly twice that of lead."
  },
  {
    id: 14,
    question_vi: "Bạc dẫn điện tốt hơn đồng, nhưng tại sao ruột dây điện thông thường trong gia đình lại dùng đồng?",
    question_en: "Silver is a better conductor than copper, but why are standard household electrical wires made of copper?",
    options_vi: ["Vì đồng dẻo hơn bạc nhiều", "Vì bạc quá đắt tiền và khan hiếm", "Vì bạc phản ứng mạnh với không khí hơn đồng", "Vì đồng dẫn nhiệt kém hơn bạc"],
    options_en: ["Because copper is much more malleable than silver", "Because silver is too expensive and scarce", "Because silver reacts more strongly with air than copper", "Because copper conducts less heat than silver"],
    correctAnswer: 1,
    explanation_vi: "Bạc là kim loại quý có giá thành cực kỳ cao. Đồng là kim loại phổ biến, dẫn điện tốt thứ hai và có giá cả hợp lý phù hợp cho mạng lưới truyền tải đại trà.",
    explanation_en: "Silver is a highly expensive precious metal. Copper is abundant, conducts almost as well as silver, and is far more economical for mass deployment."
  },
  {
    id: 15,
    question_vi: "Thiết bị đo nhiệt độ (nhiệt kế y tế thường) ứng dụng tính chất gì của thủy ngân?",
    question_en: "What property of mercury is utilized in typical medical glass thermometers?",
    options_vi: ["Khả năng dẫn điện cực tốt", "Màu sắc ánh kim lấp lánh", "Sự giãn nở vì nhiệt đều đặn ở thể lỏng", "Tính độc hại khi bay hơi"],
    options_en: ["Excellent electrical conductivity", "Metallic silver luster", "Uniform thermal expansion in the liquid state", "Toxicity when evaporated"],
    correctAnswer: 2,
    explanation_vi: "Thủy ngân ở thể lỏng giãn nở rất nhạy và đều đặn theo nhiệt độ, giúp chỉ thị chính xác chỉ số nhiệt độ của cơ thể con người.",
    explanation_en: "Liquid mercury expands and contracts very uniformly and sensitively with temperature, providing highly accurate body temperature readings."
  },
  {
    id: 16,
    question_vi: "Nồi, chảo nấu ăn bằng nhôm hay inox (thép không gỉ) có ưu điểm gì dựa trên tính chất vật lí của kim loại?",
    question_en: "What advantage do aluminum or stainless steel cooking pots and pans have based on physical properties of metals?",
    options_vi: ["Nhẹ và dẫn nhiệt tốt, giúp thức ăn chín nhanh", "Có ánh kim đẹp mắt để trang trí", "Có tính dẻo để dễ uốn nắn", "Có khả năng cách nhiệt tốt"],
    options_en: ["Lightweight and conduct heat well, helping food cook quickly", "Beautiful metallic luster for decoration", "High malleability to shape easily", "Excellent thermal insulation"],
    correctAnswer: 0,
    explanation_vi: "Nhôm và inox dẫn nhiệt rất tốt và bền bỉ, giúp truyền nhiệt nhanh chóng từ bếp vào thức ăn, tối ưu thời gian nấu nướng và tiết kiệm năng lượng.",
    explanation_en: "Aluminum and stainless steel conduct heat well and are lightweight, transferring heat quickly from the stove to food, saving time and fuel."
  },
  {
    id: 17,
    question_vi: "Để sản xuất các chi tiết trong động cơ phản lực hoặc tàu vũ trụ chịu ma sát và nhiệt độ cực cao, người ta thường dùng hợp kim chứa kim loại nào?",
    question_en: "To manufacture components for jet engines or spacecraft subjected to extreme friction and temperature, alloys containing which metal are preferred?",
    options_vi: ["Thủy ngân (Hg)", "Vonfram (W) hoặc Titan (Ti)", "Natri (Na)", "Chì (Pb)"],
    options_en: ["Mercury (Hg)", "Tungsten (W) or Titanium (Ti)", "Sodium (Na)", "Lead (Pb)"],
    correctAnswer: 1,
    explanation_vi: "Vonfram và Titan có nhiệt độ nóng chảy rất cao, siêu cứng và độ bền cơ học xuất sắc dưới áp lực và nhiệt độ khắc nghiệt.",
    explanation_en: "Tungsten and Titanium possess exceptionally high melting points, rigidity, and structural strength, suitable for aerospace extreme applications."
  },
  {
    id: 18,
    question_vi: "Tại sao người ta có thể dát mỏng những lá vàng mỏng đến mức dùng để trang trí món ăn (bánh dát vàng, kem dát vàng)?",
    question_en: "Why can gold be beaten into sheets so incredibly thin that they are used to decorate food (gold leaf cakes, gold ice cream)?",
    options_vi: ["Vì vàng có tính dẻo cực kỳ cao", "Vì vàng có vị ngọt tự nhiên", "Vì vàng có tính dẫn nhiệt tốt", "Vì vàng rất nhẹ"],
    options_en: ["Because gold possesses extremely high malleability", "Because gold has a natural sweet taste", "Because gold is a good heat conductor", "Because gold is very light"],
    correctAnswer: 0,
    explanation_vi: "Vàng dẻo đến mức có thể dát mỏng chỉ dày khoảng 0,0001 mm mà không bị rách, hoàn toàn vô hại và sang trọng để dùng trong nghệ thuật trang trí ẩm thực.",
    explanation_en: "Gold is so malleable that it can be hammered to a thickness of about 0.0001 mm without tearing, making it perfectly safe and elegant for culinary craft."
  },
  {
    id: 19,
    question_vi: "Kim loại nào thường được mạ lên tay nắm cửa, vòi nước inox để chống rỉ sét và tạo vẻ sáng bóng, sang trọng?",
    question_en: "Which metal is commonly plated onto door handles and faucets to prevent rusting and create a shiny, premium finish?",
    options_vi: ["Đồng (Cu)", "Crom (Cr)", "Sắt (Fe)", "Chì (Pb)"],
    options_en: ["Copper (Cu)", "Chromium (Cr)", "Iron (Fe)", "Lead (Pb)"],
    correctAnswer: 1,
    explanation_vi: "Crom có ánh kim sáng bóng, rất cứng và tự hình thành lớp màng oxit bền vững giúp bảo vệ phần sắt/inox bên dưới không bị ăn mòn rỉ sét.",
    explanation_en: "Chromium has a shiny luster, is extremely hard, and forms a stable protective oxide layer that prevents the underlying metal from rusting."
  },
  {
    id: 20,
    question_vi: "Khi làm thí nghiệm hoặc sử dụng thiết bị, nếu nhiệt kế thủy ngân bị vỡ, chất nào sau đây được dùng để rắc lên thủy ngân để thu gom an toàn?",
    question_en: "During experiments or equipment usage, if a mercury thermometer breaks, which of the following substances is sprinkled over the spilled mercury to collect it safely?",
    options_vi: ["Muối ăn (NaCl)", "Cát khô (SiO2)", "Bột lưu huỳnh (S)", "Nước (H2O)"],
    options_en: ["Table salt (NaCl)", "Dry sand (SiO2)", "Sulfur powder (S)", "Water (H2O)"],
    correctAnswer: 2,
    explanation_vi: "Lưu huỳnh dạng bột phản ứng ngay lập tức với thủy ngân lỏng ở điều kiện thường tạo thành chất rắn màu đen HgS không bay hơi và không độc hại, dễ quét dọn.",
    explanation_en: "Sulfur powder reacts instantly with liquid mercury at room temperature to form solid mercury(II) sulfide (HgS) which is non-volatile, non-toxic, and easy to clean up."
  }
];

export default function App() {
  // Global bilingual toggle state matching the Streamlit app
  const [showEnglish, setShowEnglish] = useState(true);

  // States for student response recording in Section 2
  const [studentInput, setStudentInput] = useState("");
  const [recordedInputs, setRecordedInputs] = useState<string[]>([]);

  // State for Section 3 (5 interactive expander questions)
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  // Quiz states
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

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

  // Quiz logic handlers
  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;
    setIsSubmitted(true);
    const isCorrect = selectedAnswer === quizQuestions[currentQuestionIndex].correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex + 1 < quizQuestions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsSubmitted(false);
    } else {
      setShowResults(true);
    }
  };

  const handleResetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsSubmitted(false);
    setScore(0);
    setShowResults(false);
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
      icon: <Zap className="w-4 h-4 text-emerald-600" />,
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
      icon: <Zap className="w-4 h-4 text-emerald-600" />,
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
      icon: <Flame className="w-4 h-4 text-orange-600" />,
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
      icon: <Zap className="w-4 h-4 text-indigo-600" />,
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
      icon: <Sparkles className="w-4 h-4 text-amber-500" />,
      explanation_vi: "Các hạt electron tự do trên bề mặt kim loại hấp thụ và phản xạ ngược lại hầu hết các tia sáng chiếu tới có bước sóng nhìn thấy được, tạo nên vẻ ngoài lấp lánh đặc trưng.",
      explanation_en: "Free electrons on the metal surface absorb and reflect back almost all wavelengths of visible light, producing a shiny, lustrous appearance.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-16 antialiased selection:bg-indigo-500/10 selection:text-indigo-950">
      
      {/* HEADER NAVBAR - FROSTED PREMIUM */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/60 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-xl font-bold border border-indigo-200/50 text-sm">
              <GraduationCap className="w-4 h-4" />
              <span>KHTN 9</span>
            </span>
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-slate-900 flex items-center gap-1.5">
                Bài 18: Tính chất chung của kim loại
              </h1>
              <p className="text-xs text-slate-500 font-medium">Lesson 18: General Physical Properties of Metals</p>
            </div>
          </div>

          {/* Bilingual Toggle Button mimicking Streamlit Toggle - Frosted Style */}
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200/80">
            <span className="text-[11px] font-bold text-slate-500 px-2 flex items-center gap-1 uppercase tracking-wider">
              <Globe className="w-3.5 h-3.5 text-indigo-600" /> Ngôn ngữ:
            </span>
            <button
              onClick={() => setShowEnglish(true)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-200 ${
                showEnglish 
                  ? "bg-white text-slate-900 shadow-xs border border-slate-200" 
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              🇻🇳🇬🇧 Song ngữ
            </button>
            <button
              onClick={() => setShowEnglish(false)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-200 ${
                !showEnglish 
                  ? "bg-white text-slate-900 shadow-xs border border-slate-200" 
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              🇻🇳 Chỉ Việt
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        
        {/* SECTION 1: HEADER & OBJECTIVES - HIGH DESIGN */}
        <section className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs relative overflow-hidden">
          {/* Subtle design accents */}
          <div className="absolute top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500"></div>
          <div className="absolute -right-16 -top-16 w-36 h-36 bg-indigo-50 rounded-full blur-2xl opacity-60"></div>

          <div className="flex flex-col lg:flex-row justify-between items-stretch gap-6 relative z-10">
            <div className="space-y-4 flex-1 flex flex-col justify-center">
              <span className="text-xs font-extrabold text-indigo-600 tracking-wider uppercase bg-indigo-50 border border-indigo-100 px-3.5 py-1.5 rounded-full inline-block w-fit">
                Chương III: Kim Loại • Chapter III: Metals
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                BÀI 18: TÍNH CHẤT VẬT LÍ CHUNG CỦA KIM LOẠI
              </h2>
              {showEnglish && (
                <h3 className="text-lg sm:text-xl font-bold text-slate-400 leading-normal font-sans -mt-2">
                  LESSON 18: GENERAL PHYSICAL PROPERTIES OF METALS
                </h3>
              )}
            </div>

            {/* Objectives Container - compact and clear for projection */}
            <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 max-w-xl w-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-indigo-900 font-extrabold text-xs uppercase tracking-wider mb-3">
                  <BookOpen className="w-4 h-4 text-indigo-600" />
                  <span>🎯 Mục tiêu bài học / Learning Objectives</span>
                </div>
                
                <div className="space-y-3.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <div className="space-y-1">
                    <p className="font-semibold text-slate-900 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                      Tiếng Việt:
                    </p>
                    <p className="text-slate-600 pl-4 border-l-2 border-slate-200">
                      Nêu được các tính chất vật lí chung của kim loại (tính dẻo, dẫn điện, dẫn nhiệt, ánh kim) và ứng dụng của chúng trong đời sống.
                    </p>
                  </div>

                  {showEnglish && (
                    <div className="space-y-1 border-t border-slate-200/50 pt-3">
                      <p className="font-semibold text-slate-900 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
                        English:
                      </p>
                      <p className="text-slate-500 pl-4 border-l-2 border-slate-200 italic">
                        State the general physical properties of metals (malleability, conductivity, luster) and describe their real-world applications.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT AREA: INTERACTIVE DISCOVERY & WARM-UP */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* SECTION 2: WARM-UP (KHỞI ĐỘNG) - METALLIC PREMIUM GRADIENT */}
            <section className="bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-lg shadow-slate-950/20 relative overflow-hidden border border-slate-800">
              {/* Luminous accents */}
              <div className="absolute top-0 right-0 w-44 h-44 bg-indigo-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
              <div className="absolute bottom-0 left-1/3 w-32 h-32 bg-sky-500/10 rounded-full blur-2xl"></div>
              
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-indigo-400 mb-4 relative z-10">
                <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>Hoạt động 1: Khởi động / Brainstorming Warm-up</span>
              </div>
              
              <h4 className="text-xl sm:text-2xl font-extrabold leading-snug tracking-tight text-white relative z-10">
                "Thép dùng làm khung công trình; đồng làm ruột dây dẫn điện; vàng chế tác trang sức cao cấp... Các ứng dụng thực tế phong phú đó dựa trên những tính chất vật lý đặc thù nào của kim loại?"
              </h4>
              {showEnglish && (
                <p className="text-sm sm:text-base text-slate-400 mt-3 font-normal italic border-t border-slate-800/80 pt-3 relative z-10">
                  "Steel is used for heavy construction frames; copper for electrical wiring core; gold for premium jewelry... On which specific physical properties of metals are these diverse applications based?"
                </p>
              )}

              {/* Interaction box merged inside the warm-up for streamlined premium feel */}
              <div className="mt-6 pt-6 border-t border-slate-800 relative z-10">
                <form onSubmit={handleAddInput} className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={studentInput}
                    onChange={(e) => setStudentInput(e.target.value)}
                    placeholder={showEnglish ? "Nhập ý kiến học sinh phát biểu... / Type student ideas here..." : "Nhập ý kiến học sinh phát biểu tại đây..."}
                    className="flex-1 bg-white/5 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-hidden focus:bg-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium"
                  />
                  <button 
                    type="submit" 
                    className="bg-indigo-600 hover:bg-indigo-500 active:scale-98 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-all shadow-md shadow-indigo-600/20 shrink-0"
                  >
                    Ghi nhận ý kiến / Record Idea
                  </button>
                </form>

                {/* Recorded feedback cards */}
                {recordedInputs.length > 0 && (
                  <div className="mt-5 space-y-2.5">
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                        Ý kiến đã ghi nhận ({recordedInputs.length}):
                      </span>
                      <button 
                        onClick={clearRecordedInputs} 
                        className="text-[11px] font-bold text-rose-400 hover:text-rose-300 transition-colors underline"
                      >
                        Xóa tất cả / Clear All
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto pr-1">
                      {recordedInputs.map((input, idx) => (
                        <span 
                          key={idx} 
                          className="bg-white/10 border border-slate-800 px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 text-slate-100 shadow-xs"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          {input}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* SECTION 3: INTERACTIVE DISCOVERY (5 KEY EXPANDERS) - SUPER POLISHED */}
            <section className="bg-white border border-slate-200/80 rounded-3xl p-5 sm:p-6 shadow-xs">
              <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-4 px-1 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-indigo-500" />
                <span>Hoạt động 2: Trải nghiệm & Tìm hiểu tính chất vật lí</span>
              </h3>

              <div className="space-y-3">
                {questions.map((q, idx) => {
                  const isOpen = openQuestion === idx;
                  return (
                    <div 
                      key={q.id} 
                      className={`rounded-2xl transition-all duration-200 border ${
                        isOpen 
                          ? "border-indigo-300 bg-indigo-50/20 shadow-xs ring-1 ring-indigo-100" 
                          : "border-slate-200 bg-slate-50/50 hover:bg-slate-50 shadow-none"
                      }`}
                    >
                      {/* Expander Header */}
                      <button
                        onClick={() => toggleQuestion(idx)}
                        className="w-full text-left p-4 sm:p-5 flex justify-between items-center gap-4 focus:outline-hidden"
                      >
                        <div className="flex items-center gap-3">
                          <span className={`p-2 rounded-xl shrink-0 transition-colors ${
                            isOpen ? "bg-indigo-100 text-indigo-700" : "bg-slate-200/60 text-slate-600"
                          }`}>
                            {q.icon}
                          </span>
                          <div className="space-y-0.5">
                            <p className="font-extrabold text-slate-900 text-sm sm:text-base leading-snug">
                              {q.title_vi}
                            </p>
                            {showEnglish && (
                              <p className="text-xs text-slate-400 font-medium italic">
                                {q.title_en}
                              </p>
                            )}
                          </div>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5 text-indigo-600 shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                        )}
                      </button>

                      {/* Expander Body */}
                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 border-t border-slate-200/50 space-y-4">
                          <div className="space-y-1.5 bg-white p-4 rounded-xl border border-slate-200/80 text-xs sm:text-sm shadow-xs">
                            <p className="font-extrabold text-slate-900 leading-relaxed flex gap-2">
                              <span>❓</span>
                              <span>{q.q_vi}</span>
                            </p>
                            {showEnglish && (
                              <p className="text-slate-500 italic pl-6 border-l-2 border-slate-200 font-sans font-light">
                                {q.q_en}
                              </p>
                            )}
                          </div>

                          {/* Revealed properties */}
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200/60 rounded-lg font-bold text-[11px] uppercase tracking-wider flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                              Tính chất: {q.property_vi}
                            </span>
                            {showEnglish && (
                              <span className="px-3 py-1 bg-indigo-50 text-indigo-800 border border-indigo-200/60 rounded-lg font-bold text-[11px] uppercase tracking-wider flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                                Property: {q.property_en}
                              </span>
                            )}
                          </div>

                          {/* Explanation */}
                          <div className="text-xs sm:text-sm leading-relaxed space-y-2 text-slate-700 bg-slate-50/50 p-4 rounded-xl border border-slate-200/40">
                            <p className="font-medium">
                              <strong className="text-indigo-950 font-extrabold">💡 Cơ chế giải thích:</strong> {q.explanation_vi}
                            </p>
                            {showEnglish && (
                              <p className="text-slate-500 italic pl-3 border-l-2 border-slate-300 font-light">
                                <strong className="text-indigo-950 font-bold not-italic">💡 Molecular explanation:</strong> {q.explanation_en}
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

          {/* RIGHT AREA: REAL-WORLD APPLICATIONS (PREMIUM MEDIA DISPLAY) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* SECTION 4: APPLICATIONS */}
            <section className="bg-white border border-slate-200/80 rounded-3xl p-5 sm:p-6 shadow-xs">
              <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2 px-1">
                <Compass className="w-4 h-4 text-slate-500" />
                <span>Hoạt động 3: Trực quan hóa ứng dụng thực tế</span>
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {/* Vàng / Gold */}
                <div className="group relative rounded-2xl overflow-hidden aspect-square border border-slate-200/80 bg-slate-50 hover:border-slate-300 shadow-none transition-all duration-300">
                  <img 
                    src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=400&h=300" 
                    alt="Vàng" 
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-slate-950/80 backdrop-blur-md p-3 text-white border-t border-white/10">
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">Chế tác trang sức</p>
                    <p className="text-[11px] font-extrabold text-slate-100 truncate mt-0.5">Vàng (Au - Gold)</p>
                  </div>
                </div>

                {/* Đồng / Copper */}
                <div className="group relative rounded-2xl overflow-hidden aspect-square border border-slate-200/80 bg-slate-50 hover:border-slate-300 shadow-none transition-all duration-300">
                  <img 
                    src="https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?auto=format&fit=crop&q=80&w=400&h=300" 
                    alt="Đồng" 
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-slate-950/80 backdrop-blur-md p-3 text-white border-t border-white/10">
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-orange-400">Lõi truyền tải điện</p>
                    <p className="text-[11px] font-extrabold text-slate-100 truncate mt-0.5">Đồng (Cu - Copper)</p>
                  </div>
                </div>

                {/* Nhôm / Aluminum */}
                <div className="group relative rounded-2xl overflow-hidden aspect-square border border-slate-200/80 bg-slate-50 hover:border-slate-300 shadow-none transition-all duration-300">
                  <img 
                    src="https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&q=80&w=400&h=300" 
                    alt="Nhôm" 
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-slate-950/80 backdrop-blur-md p-3 text-white border-t border-white/10">
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-sky-400">Đồ dùng gia dụng</p>
                    <p className="text-[11px] font-extrabold text-slate-100 truncate mt-0.5">Nhôm (Al - Aluminum)</p>
                  </div>
                </div>

                {/* Thép / Steel */}
                <div className="group relative rounded-2xl overflow-hidden aspect-square border border-slate-200/80 bg-slate-50 hover:border-slate-300 shadow-none transition-all duration-300">
                  <img 
                    src="https://images.unsplash.com/photo-1518235506717-e1ed3306a89b?auto=format&fit=crop&q=80&w=400&h=300" 
                    alt="Thép" 
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-slate-950/80 backdrop-blur-md p-3 text-white border-t border-white/10">
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-teal-400">Kết cấu công trình</p>
                    <p className="text-[11px] font-extrabold text-slate-100 truncate mt-0.5">Thép (Hợp kim sắt - Steel)</p>
                  </div>
                </div>
              </div>
            </section>

          </div>

        </div>

        {/* SECTION 5: FUN FACTS / EXTREMES TABLE/CARDS - CUSTOM COLOR PRESETS */}
        <section className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2.5 border-b border-slate-200/60 pb-4 mb-6">
            <Award className="w-5 h-5 text-indigo-600" />
            <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
              Hoạt động 4: Góc khám phá kỷ lục thế giới kim loại / Fun Facts & Records
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            
            {/* Fact 1 - Gold Card */}
            <div className="bg-gradient-to-br from-amber-50/60 via-white to-amber-50/20 border border-amber-200/70 hover:border-amber-400 shadow-xs hover:shadow-sm rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between transition-all duration-200">
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-extrabold text-amber-700 bg-amber-100/60 border border-amber-200/60 px-2 py-0.5 rounded-md uppercase tracking-widest">Dẻo Nhất</span>
                  <span className="text-amber-600 font-extrabold text-xs bg-amber-50 px-2 py-0.5 rounded-md border border-amber-100">Au</span>
                </div>
                <h4 className="text-lg font-extrabold text-slate-900">Vàng (Gold)</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                  1 gam vàng có thể được kéo dãn thành sợi siêu mảnh dài gần 2.000 mét mà không đứt!
                </p>
              </div>
              {showEnglish && (
                <p className="text-[10px] text-slate-400 border-t border-amber-100/60 mt-4 pt-2.5 italic font-sans">
                  1g of gold can be drawn into a microscopic wire stretching nearly 2 km.
                </p>
              )}
            </div>

            {/* Fact 2 - Silver Card */}
            <div className="bg-gradient-to-br from-slate-100/40 via-white to-slate-150/10 border border-slate-200 hover:border-slate-400 shadow-xs hover:shadow-sm rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between transition-all duration-200">
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-extrabold text-slate-600 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md uppercase tracking-widest">Dẫn điện tốt nhất</span>
                  <span className="text-slate-600 font-extrabold text-xs bg-slate-50 px-2 py-0.5 rounded-md border border-slate-200/60">Ag</span>
                </div>
                <h4 className="text-lg font-extrabold text-slate-900">Bạc (Silver)</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                  Đạt chỉ số dẫn điện và dẫn nhiệt cao nhất hành tinh, tiếp sau đó là Đồng, Vàng, Nhôm.
                </p>
              </div>
              {showEnglish && (
                <p className="text-[10px] text-slate-400 border-t border-slate-200/60 mt-4 pt-2.5 italic font-sans">
                  Top electrical & thermal conductor, followed in order by Cu, Au, Al, Fe.
                </p>
              )}
            </div>

            {/* Fact 3 - Tungsten Card */}
            <div className="bg-gradient-to-br from-stone-50/60 via-white to-stone-100/20 border border-stone-200/80 hover:border-stone-400 shadow-xs hover:shadow-sm rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between transition-all duration-200">
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-extrabold text-stone-700 bg-stone-100/60 border border-stone-200 px-2 py-0.5 rounded-md uppercase tracking-widest">Nhiệt độ nóng chảy cực cao</span>
                  <span className="text-stone-600 font-extrabold text-xs bg-stone-50 px-2 py-0.5 rounded-md border border-stone-200/60">W</span>
                </div>
                <h4 className="text-lg font-extrabold text-slate-900">Tungsten (Vonfram)</h4>
                <p className="text-base font-black text-amber-700">
                  3.422 °C
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                  Chịu nhiệt vượt trội nên được ứng dụng làm sợi tóc bóng đèn và hợp kim tên lửa phản lực.
                </p>
              </div>
              {showEnglish && (
                <p className="text-[10px] text-slate-400 border-t border-stone-200/50 mt-4 pt-2.5 italic font-sans">
                  Extremely heat-resistant, used for traditional incandescent filaments.
                </p>
              )}
            </div>

            {/* Fact 4 - Mercury Card */}
            <div className="bg-gradient-to-br from-cyan-50/40 via-white to-cyan-100/10 border border-cyan-200/70 hover:border-cyan-400 shadow-xs hover:shadow-sm rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between transition-all duration-200">
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-extrabold text-cyan-700 bg-cyan-100/60 border border-cyan-200/60 px-2 py-0.5 rounded-md uppercase tracking-widest">Nhiệt độ nóng chảy cực thấp</span>
                  <span className="text-cyan-600 font-extrabold text-xs bg-cyan-50 px-2 py-0.5 rounded-md border border-cyan-100">Hg</span>
                </div>
                <h4 className="text-lg font-extrabold text-slate-900">Thủy ngân (Mercury)</h4>
                <p className="text-base font-black text-cyan-700">
                  -38.83 °C
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                  Là kim loại nguyên chất duy nhất tồn tại ở thể lỏng linh động tại nhiệt độ phòng.
                </p>
              </div>
              {showEnglish && (
                <p className="text-[10px] text-slate-400 border-t border-cyan-100/60 mt-4 pt-2.5 italic font-sans">
                  The only pure metal found in liquid state at normal ambient temperatures.
                </p>
              )}
            </div>

          </div>
        </section>

        {/* SECTION 6: KNOWLEDGE CONSOLIDATION QUIZ (20 QUESTIONS) - PROFESSIONAL QUIZ APP DESIGN */}
        <section className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200/60 pb-5">
            <div className="flex items-center gap-2.5">
              <ClipboardList className="w-6 h-6 text-indigo-600" />
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                  Hoạt động 5: Trắc nghiệm ôn tập củng cố kiến thức
                </h3>
                {showEnglish && (
                  <p className="text-xs text-slate-500 font-medium italic mt-0.5">
                    Interactive Knowledge Consolidation & Review Quiz (20 Chemistry Questions)
                  </p>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-2 bg-indigo-50 border border-indigo-100 rounded-xl px-3.5 py-1.5 text-xs font-semibold text-indigo-700">
              <span>Độ chính xác / Accuracy:</span>
              <span className="bg-indigo-600 text-white px-2 py-0.5 rounded-md font-bold">
                {score}/{quizQuestions.length}
              </span>
            </div>
          </div>

          {!showResults ? (
            <div className="space-y-6">
              {/* Question progress and header */}
              <div className="flex justify-between items-center text-xs text-slate-400 font-bold uppercase tracking-wider">
                <span>Câu hỏi / Question {currentQuestionIndex + 1} / {quizQuestions.length}</span>
                <span className="text-indigo-600">
                  {Math.round((currentQuestionIndex / quizQuestions.length) * 100)}% Hoàn thành / Complete
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/30">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 transition-all duration-300" 
                  style={{ width: `${((currentQuestionIndex) / quizQuestions.length) * 100}%` }}
                />
              </div>

              {/* Question Text */}
              <div className="bg-slate-50 border border-slate-200/60 p-5 rounded-2xl space-y-2">
                <h4 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                  {currentQuestionIndex + 1}. {quizQuestions[currentQuestionIndex].question_vi}
                </h4>
                {showEnglish && (
                  <p className="text-sm text-slate-500 italic pl-4 border-l-2 border-indigo-200 font-light font-sans">
                    {quizQuestions[currentQuestionIndex].question_en}
                  </p>
                )}
              </div>

              {/* Answer options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {quizQuestions[currentQuestionIndex].options_vi.map((option_vi, optionIdx) => {
                  const option_en = quizQuestions[currentQuestionIndex].options_en[optionIdx];
                  const isSelected = selectedAnswer === optionIdx;
                  const isCorrectAnswer = optionIdx === quizQuestions[currentQuestionIndex].correctAnswer;
                  
                  let buttonClass = "w-full text-left p-4.5 rounded-2xl border transition-all duration-200 text-sm flex items-start gap-3.5 relative ";
                  if (!isSubmitted) {
                    if (isSelected) {
                      buttonClass += "bg-indigo-50/50 border-indigo-500 text-indigo-950 font-semibold ring-2 ring-indigo-500/15 shadow-xs";
                    } else {
                      buttonClass += "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50 text-slate-700 shadow-none";
                    }
                  } else {
                    // Submitted
                    if (isCorrectAnswer) {
                      buttonClass += "bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold ring-2 ring-emerald-500/15";
                    } else if (isSelected) {
                      buttonClass += "bg-rose-50 border-rose-400 text-rose-950 ring-2 ring-rose-500/10";
                    } else {
                      buttonClass += "bg-white border-slate-100 text-slate-400 opacity-50 shadow-none";
                    }
                  }

                  return (
                    <button
                      key={optionIdx}
                      disabled={isSubmitted}
                      onClick={() => setSelectedAnswer(optionIdx)}
                      className={buttonClass}
                    >
                      <span className={`flex items-center justify-center w-6 h-6 rounded-lg font-bold text-xs shrink-0 ${
                        isSelected 
                          ? "bg-indigo-600 text-white" 
                          : isSubmitted && isCorrectAnswer 
                            ? "bg-emerald-600 text-white" 
                            : "bg-slate-100 text-slate-600"
                      }`}>
                        {String.fromCharCode(65 + optionIdx)}
                      </span>
                      <div className="space-y-0.5 flex-1 pr-4">
                        <p className="font-semibold text-slate-800">{option_vi}</p>
                        {showEnglish && (
                          <p className="text-xs text-slate-500 italic font-light font-sans">{option_en}</p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Feedback Explanation */}
              {isSubmitted && (
                <div className={`p-5 rounded-2xl border ${
                  selectedAnswer === quizQuestions[currentQuestionIndex].correctAnswer
                    ? "bg-emerald-50/50 border-emerald-200"
                    : "bg-rose-50/40 border-rose-200"
                } space-y-3`}>
                  <div className="flex items-center gap-2">
                    {selectedAnswer === quizQuestions[currentQuestionIndex].correctAnswer ? (
                      <span className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Trả lời chính xác / Correct Answer!
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-rose-800">
                        <X className="w-4 h-4 text-rose-600" /> Trả lời chưa đúng / Incorrect Answer!
                      </span>
                    )}
                  </div>
                  
                  <div className="text-xs sm:text-sm leading-relaxed text-slate-700 space-y-1.5 bg-white/60 p-4 rounded-xl border border-slate-200/50">
                    <p className="font-medium">
                      <strong className="text-slate-900 font-extrabold">💡 Giải thích khoa học:</strong> {quizQuestions[currentQuestionIndex].explanation_vi}
                    </p>
                    {showEnglish && (
                      <p className="text-slate-500 italic pl-3 border-l-2 border-slate-200 font-light font-sans">
                        <strong className="text-slate-900 font-bold not-italic">💡 Explanation:</strong> {quizQuestions[currentQuestionIndex].explanation_en}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Action button */}
              <div className="flex justify-end pt-2">
                {!isSubmitted ? (
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={selectedAnswer === null}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-md active:scale-98 ${
                      selectedAnswer === null
                        ? "bg-slate-100 text-slate-400 border border-slate-200/60 cursor-not-allowed shadow-none"
                        : "bg-indigo-600 text-white hover:bg-indigo-500 shadow-indigo-600/20"
                    }`}
                  >
                    Xác nhận nộp bài / Submit Answer
                  </button>
                ) : (
                  <button
                    onClick={handleNextQuestion}
                    className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-md active:scale-98 shadow-slate-900/15"
                  >
                    <span>
                      {currentQuestionIndex + 1 === quizQuestions.length 
                        ? "Xem tổng kết điểm / View Final Results" 
                        : "Câu tiếp theo / Next Question"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Results Screen */
            <div className="text-center py-10 px-4 space-y-6 max-w-xl mx-auto">
              <div className="inline-flex p-4.5 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-600 shadow-xs">
                <Award className="w-12 h-12" />
              </div>
              
              <div className="space-y-1.5">
                <h4 className="text-2xl font-black text-slate-900">Chúc mừng bạn đã hoàn thành bài ôn tập!</h4>
                {showEnglish && (
                  <p className="text-sm text-slate-500 font-medium italic font-sans">You have successfully completed the review test!</p>
                )}
              </div>

              <div className="bg-slate-50 rounded-2xl border border-slate-200/80 p-6 space-y-4">
                <div className="flex justify-between items-center border-b border-slate-200/60 pb-3">
                  <span className="text-sm text-slate-600 font-semibold">Tổng câu hỏi / Total Questions:</span>
                  <span className="font-extrabold text-slate-900">{quizQuestions.length}</span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-200/60 pb-3">
                  <span className="text-sm text-slate-600 font-semibold">Trả lời đúng / Correct answers:</span>
                  <span className="font-extrabold text-emerald-600">{score}</span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-200/60 pb-3">
                  <span className="text-sm text-slate-600 font-semibold">Trả lời sai / Incorrect answers:</span>
                  <span className="font-extrabold text-rose-500">{quizQuestions.length - score}</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-sm text-indigo-950 font-extrabold">Tỉ lệ chính xác / Score Rate:</span>
                  <span className="font-black text-indigo-600 text-xl">
                    {Math.round((score / quizQuestions.length) * 100)}%
                  </span>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={handleResetQuiz}
                  className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3.5 rounded-xl font-bold text-sm transition-all shadow-md active:scale-98 shadow-indigo-600/20 w-full sm:w-auto"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Bắt đầu ôn tập lại / Retake Quiz</span>
                </button>
              </div>
            </div>
          )}
        </section>

      </main>

      {/* FOOTER */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-500 text-xs sm:text-sm space-y-2 mt-20 pt-8 border-t border-slate-200/80">
        <p className="font-extrabold text-slate-800 text-sm">
          👩‍🏫 Người phát triển: Cô Huỳnh Thị Thùy Dương
        </p>
        <p className="text-xs text-slate-500 font-medium">
          Giáo viên Khoa học tự nhiên, Trường THCS Lý Tự Trọng, Phường Long Hoa, Thị xã Hòa Thành, Tỉnh Tây Ninh
        </p>
        {showEnglish && (
          <p className="text-[11px] text-slate-400 italic font-sans">
            Developed by: Ms. Huynh Thi Thuy Duong (Science Teacher at Ly Tu Trong Secondary School, Long Hoa Ward, Hoa Thanh Town, Tay Ninh Province)
          </p>
        )}
        <div className="pt-3 text-[11px] text-slate-400 border-t border-slate-200/40 mt-5 max-w-xl mx-auto space-y-1">
          <p className="font-medium">
            🏫 Sản phẩm số hóa đồng hành cùng Bài học Khoa học tự nhiên 9 - Bộ sách Kết nối tri thức với cuộc sống.
          </p>
          {showEnglish && (
            <p className="italic font-sans">
              Digital product built to support 9th-grade Science classroom instruction based on the "Connecting Knowledge to Life" curriculum.
            </p>
          )}
        </div>
      </footer>
    </div>
  );
}
