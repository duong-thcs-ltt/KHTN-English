export interface KeyVocabItem {
  en: string;
  vi: string;
  type: string;
  phonetic: string;
  example_en: string;
  example_vi: string;
}

export interface ScienceQuestion {
  id: number;
  q_vi: string;
  q_en: string;
  options: Array<{
    text_vi: string;
    text_en: string;
    val: number;
  }>;
  correct: number;
  explain_vi: string;
  explain_en: string;
}

export interface AssertionQuestion {
  id: string;
  text_vi: string;
  text_en: string;
  correct: string;
  explain_vi: string;
  explain_en: string;
}

export const keyVocabList: KeyVocabItem[] = [
  { en: "metal", vi: "kim loại", type: "Noun", phonetic: "/ˈmetl/", example_en: "Iron is a common metal used in construction.", example_vi: "Sắt là một kim loại phổ biến được sử dụng trong xây dựng." },
  { en: "malleable", vi: "có tính dẻo", type: "Adjective", phonetic: "/ˈmæliəbl/", example_en: "Gold is highly malleable and can be beaten into thin sheets.", example_vi: "Vàng rất dẻo và có thể dát thành những lá mỏng." },
  { en: "malleability", vi: "tính dẻo", type: "Noun", phonetic: "/ˌmæliəˈbɪləti/", example_en: "Malleability is an important property of copper.", example_vi: "Tính dẻo là một tính chất quan trọng của đồng." },
  { en: "conduct electricity", vi: "dẫn điện", type: "Verb phrase", phonetic: "/kənˈdʌkt ɪˌlekˈtrɪsəti/", example_en: "Copper wires are used to conduct electricity.", example_vi: "Dây đồng được dùng để dẫn điện." },
  { en: "conduct heat", vi: "dẫn nhiệt", type: "Verb phrase", phonetic: "/kənˈdʌkt hiːt/", example_en: "Aluminum pots conduct heat very quickly.", example_vi: "Xoong nồi bằng nhôm dẫn nhiệt rất nhanh." },
  { en: "metallic lustre", vi: "ánh kim", type: "Noun", phonetic: "/məˈtælɪk ˈlʌstə(r)/", example_en: "Polished silver shows a brilliant metallic lustre.", example_vi: "Bạc được đánh bóng thể hiện ánh kim rực rỡ." },
  { en: "shiny", vi: "sáng bóng", type: "Adjective", phonetic: "/ˈʃaɪni/", example_en: "The new gold ring is very shiny.", example_vi: "Chiếc nhẫn vàng mới rất sáng bóng." },
  { en: "bend", vi: "uốn cong", type: "Verb", phonetic: "/bend/", example_en: "You can bend the copper wire easily.", example_vi: "Bạn có thể uốn cong dây đồng một cách dễ dàng." },
  { en: "hammer", vi: "búa", type: "Noun/Verb", phonetic: "/ˈhæmə(r)/", example_en: "Use a hammer to test the malleability of the metal.", example_vi: "Sử dụng búa để kiểm tra tính dẻo của kim loại." },
  { en: "wire", vi: "dây điện", type: "Noun", phonetic: "/ˈwaɪə(r)/", example_en: "The electrical wire is made of copper.", example_vi: "Dây điện được làm bằng đồng." },
  { en: "spoon", vi: "thìa", type: "Noun", phonetic: "/spuːn/", example_en: "The stainless steel spoon conducts heat when placed in hot soup.", example_vi: "Thìa inox dẫn nhiệt khi đặt trong súp nóng." },
  { en: "jewellery", vi: "trang sức", type: "Noun", phonetic: "/ˈdʒuːəlri/", example_en: "Gold and silver are widely used to make jewellery.", example_vi: "Vàng và bạc được sử dụng rộng rãi để chế tác trang sức." }
];

export const scienceQuestions: ScienceQuestion[] = [
  {
    id: 1,
    q_vi: "Câu 1. Kim loại có những tính chất vật lý chung nào sau đây?",
    q_en: "1. Which of the following are the general physical properties of metals?",
    options: [
      { text_vi: "A. Tính dẻo, tính dẫn điện, nhiệt độ nóng chảy cao.", text_en: "A. Malleability, electrical conductivity, high melting point.", val: 0 },
      { text_vi: "B. Tính dẫn điện, tính dẫn nhiệt, có khối lượng riêng lớn và có ánh kim.", text_en: "B. Electrical conductivity, thermal conductivity, high density, and metallic lustre.", val: 1 },
      { text_vi: "C. Tính dẻo, tính dẫn điện, tính dẫn nhiệt và có ánh kim.", text_en: "C. Malleability, electrical conductivity, thermal conductivity, and metallic lustre.", val: 2 },
      { text_vi: "D. Tính dẻo, có ánh kim, rất cứng.", text_en: "D. Malleability, metallic lustre, very hard.", val: 3 },
    ],
    correct: 2,
    explain_vi: "Kim loại có 4 tính chất vật lý chung là: tính dẻo, tính dẫn điện, tính dẫn nhiệt và có ánh kim.",
    explain_en: "Metals have 4 general physical properties: malleability, electrical conductivity, thermal conductivity, and metallic lustre."
  },
  {
    id: 2,
    q_vi: "Câu 2. Trong các kim loại sau đây, kim loại dẻo nhất là:",
    q_en: "2. Among the following metals, which is the most malleable?",
    options: [
      { text_vi: "A. đồng (Cu).", text_en: "A. copper (Cu).", val: 0 },
      { text_vi: "B. nhôm (Al).", text_en: "B. aluminum (Al).", val: 1 },
      { text_vi: "C. bạc (Ag).", text_en: "C. silver (Ag).", val: 2 },
      { text_vi: "D. vàng (Au).", text_en: "D. gold (Au).", val: 3 },
    ],
    correct: 3,
    explain_vi: "Vàng (Au) là kim loại dẻo nhất (có thể dát mỏng đến mức ánh sáng có thể đi qua).",
    explain_en: "Gold (Au) is the most malleable metal (can be beaten so thin that light can pass through)."
  },
  {
    id: 3,
    q_vi: "Câu 3. Kim loại nào sau đây dẫn điện tốt nhất?",
    q_en: "3. Which of the following metals is the best electrical conductor?",
    options: [
      { text_vi: "A. Au.", text_en: "A. Au.", val: 0 },
      { text_vi: "B. Cu.", text_en: "B. Cu.", val: 1 },
      { text_vi: "C. Fe.", text_en: "C. Fe.", val: 2 },
      { text_vi: "D. Ag.", text_en: "D. Ag.", val: 3 },
    ],
    correct: 3,
    explain_vi: "Thứ tự dẫn điện giảm dần của một số kim loại: Ag > Cu > Au > Al > Fe.",
    explain_en: "Decreasing order of electrical conductivity: Ag > Cu > Au > Al > Fe."
  },
  {
    id: 4,
    q_vi: "Câu 4. Kim loại được dùng phổ biến để tạo trang sức, có tác dụng bảo vệ sức khỏe là:",
    q_en: "4. The metal commonly used to make jewelry and protect health is:",
    options: [
      { text_vi: "A. Đồng.", text_en: "A. Copper.", val: 0 },
      { text_vi: "B. Bạc.", text_en: "B. Silver.", val: 1 },
      { text_vi: "C. Sắt.", text_en: "C. Iron.", val: 2 },
      { text_vi: "D. Sắt tây.", text_en: "D. Tin plate.", val: 3 },
    ],
    correct: 1,
    explain_vi: "Bạc (Ag) thường được làm trang sức và có đặc tính diệt khuẩn, giúp cản gió độc bảo vệ sức khỏe.",
    explain_en: "Silver (Ag) is commonly used for jewelry and has antibacterial properties that protect health."
  },
  {
    id: 5,
    q_vi: "Câu 5. Nhôm được dùng làm vật liệu chế tạo máy bay là do nhôm:",
    q_en: "5. Aluminum is used as a material for aircraft manufacturing because it:",
    options: [
      { text_vi: "A. có nhiệt độ nóng chảy cao.", text_en: "A. has a high melting point.", val: 0 },
      { text_vi: "B. nhẹ và bền.", text_en: "B. is lightweight and durable.", val: 1 },
      { text_vi: "C. dẫn điện tốt.", text_en: "C. is a good conductor of electricity.", val: 2 },
      { text_vi: "D. có tính dẻo.", text_en: "D. is malleable.", val: 3 },
    ],
    correct: 1,
    explain_vi: "Duralumin (hợp kim của nhôm với đồng, mangan, magie) rất nhẹ và bền tương đương thép, dùng chế tạo máy bay.",
    explain_en: "Duralumin (alloy of aluminum with copper, manganese, magnesium) is very lightweight and durable (similar to steel), used in aviation."
  }
];

export const assertionQuestions: AssertionQuestion[] = [
  {
    id: "a",
    text_vi: "(a) Vàng (gold) là kim loại dẻo nhất nên được sử dụng làm đồ trang sức.",
    text_en: "(a) Gold is the most malleable metal, so it is used to make jewelry.",
    correct: "Đúng",
    explain_vi: "Đúng. Vàng rất dẻo và quý hiếm, sáng bóng đẹp mắt.",
    explain_en: "True. Gold is highly malleable, rare, and beautifully lustrous."
  },
  {
    id: "b",
    text_vi: "(b) Đồng (copper) dẫn điện kém bạc (silver) nhưng vẫn được sử dụng làm dây dẫn điện trong gia đình do giá thành rẻ hơn.",
    text_en: "(b) Copper is less conductive than silver but is still used for household wiring because it is cheaper.",
    correct: "Đúng",
    explain_vi: "Đúng. Mặc dù bạc dẫn điện tốt hơn đồng, bạc quá đắt đỏ để làm dây dẫn đại trà.",
    explain_en: "True. Although silver is more conductive than copper, silver is too expensive for widespread wiring."
  },
  {
    id: "c",
    text_vi: "(c) Giấy bạc được sử dụng để bọc thực phẩm, đồ nướng có thành phần chính là bạc.",
    text_en: "(c) Aluminium foil used to wrap food and grilled food has silver as its main component.",
    correct: "Sai",
    explain_vi: "Sai. Thành phần chính là Nhôm (Aluminium), không phải Bạc (Silver). Gọi là 'giấy bạc' vì có màu trắng bạc.",
    explain_en: "False. The main component is Aluminium, not Silver. It's called 'foil' or 'giấy bạc' in Vietnamese due to its silvery color."
  },
  {
    id: "d",
    text_vi: "(d) Kim loại thủy ngân (mercury) điều kiện thường ở trạng thái lỏng, được sử dụng làm nhiệt kế để đo nhiệt độ.",
    text_en: "(d) Mercury is a liquid metal under normal conditions, used in thermometers to measure temperature.",
    correct: "Đúng",
    explain_vi: "Đúng. Thủy ngân giãn nở nhiệt đều đặn và ở thể lỏng ở nhiệt độ thường.",
    explain_en: "True. Mercury expands uniformly with heat and is liquid at room temperature."
  },
  {
    id: "e",
    text_vi: "(e) Sắt (iron) dẻo, có độ cứng cao nên được sử dụng làm vật liệu xây dựng.",
    text_en: "(e) Iron is malleable and highly hard, so it is used as a construction material.",
    correct: "Sai",
    explain_vi: "Sai. Sắt nguyên chất thực chất khá mềm và dẻo. Trong xây dựng, người ta sử dụng hợp kim của sắt là Thép hoặc Gang mới có độ cứng cao phù hợp.",
    explain_en: "False. Pure iron is actually relatively soft and malleable. In construction, alloys of iron (Steel or Cast Iron) are used for high hardness."
  }
];
