import streamlit as st

# Configure the Streamlit page for smartboard presentation (wide mode, dark/light compatible theme)
st.set_page_config(
    page_title="Bài 18: Tính chất chung của kim loại",
    page_icon="🧪",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom CSS to improve readability on classroom projectors and smartboards
st.markdown("""
<style>
    .main-title {
        font-size: 2.8rem !important;
        font-weight: 800;
        color: #0F172A;
        text-align: center;
        margin-bottom: 0.5rem;
    }
    .sub-title {
        font-size: 1.8rem !important;
        font-weight: 600;
        color: #475569;
        text-align: center;
        margin-bottom: 2rem;
    }
    .section-header {
        font-size: 1.8rem !important;
        font-weight: 700;
        color: #1E3A8A;
        border-bottom: 2px solid #DBEAFE;
        padding-bottom: 0.5rem;
        margin-top: 2rem;
        margin-bottom: 1rem;
    }
    .section-subheader {
        font-size: 1.2rem !important;
        font-weight: 500;
        color: #2563EB;
        margin-bottom: 1rem;
    }
    .highlight-box {
        background-color: #F8FAFC;
        border-left: 5px solid #3B82F6;
        padding: 1.5rem;
        border-radius: 0.5rem;
        margin-bottom: 1.5rem;
    }
    .property-tag {
        font-size: 1.2rem;
        font-weight: 700;
        color: #15803D;
        background-color: #DCFCE7;
        padding: 0.4rem 0.8rem;
        border-radius: 0.25rem;
        display: inline-block;
        margin-top: 0.5rem;
    }
    .quiz-question {
        font-size: 1.15rem;
        font-weight: 600;
        color: #1E293B;
    }
</style>
""", unsafe_allow_html=True)

# --- SIDEBAR & GLOBAL SETTINGS ---
with st.sidebar:
    st.header("⚙️ Cấu hình / Settings")
    
    # Global subtitle toggle as required
    show_english = st.toggle(
        "🌐 Hiển thị phụ đề Tiếng Anh / Show English Subtitles", 
        value=True,
        help="Bật/Tắt phụ đề tiếng Anh xuyên suốt bài học / Toggle English subtitles across the lesson"
    )
    
    st.divider()
    st.markdown("""
    ### 📖 Hướng dẫn cho Giáo viên:
    * **Chế độ trình chiếu**: Thích hợp hiển thị trên Tivi/Smartboard lớp học.
    * **Tương tác**: Sử dụng các hộp câu hỏi sổ xuống (expander) để kích thích học sinh phát biểu trước khi công bố đáp án.
    
    ### 📖 Teacher Guidelines:
    * **Projection-friendly**: Optimized for classroom TVs and Smartboards.
    * **Interactive**: Use question expanders to prompt students before revealing properties.
    """)

# --- SECTION 1: HEADER & OBJECTIVES ---
if show_english:
    st.markdown('<div class="main-title">BÀI 18: TÍNH CHẤT CHUNG CỦA KIM LOẠI</div>', unsafe_allow_html=True)
    st.markdown('<div class="sub-title">LESSON 18: GENERAL PROPERTIES OF METALS</div>', unsafe_allow_html=True)
else:
    st.markdown('<div class="main-title" style="margin-bottom: 2rem;">BÀI 18: TÍNH CHẤT CHUNG CỦA KIM LOẠI</div>', unsafe_allow_html=True)

# Objectives Container
with st.container():
    obj_title = "🎯 MỤC TIÊU BÀI HỌC"
    if show_english:
        obj_title += " / LESSON OBJECTIVES"
        
    st.subheader(obj_title)
    
    obj_text_vi = """
    * **Nêu được** các tính chất vật lí chung của kim loại.
    * **Mô tả được** sự khác biệt về một số tính chất vật lí giữa các kim loại thông dụng (nhôm, đồng, sắt, vàng...).
    * **Liên hệ được** tính chất vật lí của kim loại với các ứng dụng thực tế trong đời sống và sản xuất.
    """
    obj_text_en = """
    * **State** the general physical properties of metals.
    * **Describe** differences in certain physical properties among common metals (aluminum, copper, iron, gold, etc.).
    * **Relate** physical properties of metals to real-world applications in daily life and manufacturing.
    """
    
    if show_english:
        st.info(f"**Tiếng Việt:**\n{obj_text_vi}\n\n**English:**\n{obj_text_en}")
    else:
        st.info(obj_text_vi)

# --- SECTION 2: WARM-UP (KHỞI ĐỘNG) ---
st.markdown('<div class="section-header">1. Khởi động / Warm-up</div>', unsafe_allow_html=True if show_english else False)
if not show_english:
    st.markdown('<div class="section-header">1. Khởi động</div>', unsafe_allow_html=True)

warmup_col1, warmup_col2 = st.columns([2, 1])

with warmup_col1:
    st.markdown('<p class="quiz-question">Hãy suy nghĩ về tình huống thực tế sau:</p>', unsafe_allow_html=True)
    
    vi_scenario = "Thép được dùng làm khung công trình; đồng làm lõi dây điện; vàng và bạc làm trang sức... Những ứng dụng quan trọng đó dựa trên các tính chất nào của kim loại?"
    en_scenario = "Steel is used for construction frames; copper for electrical wire cores; gold and silver for jewelry... What specific properties of metals are these crucial applications based on?"
    
    if show_english:
        st.markdown(f"""
        <div class="highlight-box">
            <strong>🇻🇳 Câu hỏi khơi gợi:</strong> {vi_scenario}<br><br>
            <strong>🇬🇧 Prompt Question:</strong> {en_scenario}
        </div>
        """, unsafe_allow_html=True)
    else:
        st.markdown(f"""
        <div class="highlight-box">
            {vi_scenario}
        </div>
        """, unsafe_allow_html=True)

with warmup_col2:
    # A visually appealing widget to log student ideas
    st.markdown("💬 **Ý kiến của học sinh / Student Ideas:**")
    student_response = st.text_input(
        "Nhập nhanh ý kiến lớp học..." if not show_english else "Quickly enter class ideas...",
        placeholder="Ví dụ: Dẫn điện, cứng, sáng bóng..." if not show_english else "e.g., Conductive, hard, shiny..."
    )
    if student_response:
        st.success(f"📌 Đã ghi nhận / Recorded: {student_response}")

# --- SECTION 3: INTERACTIVE DISCOVERY ---
st.markdown('<div class="section-header">2. Tìm hiểu Tính chất Vật lí / Interactive Discovery</div>', unsafe_allow_html=True if show_english else False)
if not show_english:
    st.markdown('<div class="section-header">2. Tìm hiểu Tính chất Vật lí</div>', unsafe_allow_html=True)

st.write("👉 *Hãy thảo luận các câu hỏi bên dưới và click vào để khám phá tính chất tương ứng:*")

# Q1
q1_title = "❓ Câu hỏi 1: Nhôm & Thép uốn cong / Q1: Bending Aluminum & Steel" if show_english else "❓ Câu hỏi 1: So sánh khả năng uốn cong của Nhôm và Thép"
with st.expander(q1_title):
    q1_vi = "Nhôm, thép - thanh nào uốn cong được mà không bị gãy? Từ đó ta rút ra kết luận gì?"
    q1_en = "Aluminum vs. steel - which bar can be bent without breaking? What conclusion can we draw from this?"
    
    st.markdown(f"<p class='quiz-question'>{q1_vi}</p>", unsafe_allow_html=True)
    if show_english:
        st.markdown(f"<p class='quiz-question' style='color:#64748B;'>{q1_en}</p>", unsafe_allow_html=True)
        
    st.markdown('<div class="property-tag">✨ Tính chất rút ra: Tính dẻo (Malleability)</div>', unsafe_allow_html=True)
    if show_english:
        st.markdown('<div class="property-tag" style="background-color:#DBEAFE; color:#1E40AF; margin-left: 10px;">✨ Property: Malleability</div>', unsafe_allow_html=True)
    
    st.markdown("""
    * **Giải thích / Explanation**: 
        * 🇻🇳 Kim loại có tính dẻo: Có thể dát mỏng, kéo sợi, uốn cong mà không gãy nhờ sự trượt của các lớp mạng tinh thể kim loại dưới tác dụng lực.
        * 🇬🇧 Metals are malleable: They can be rolled into sheets, drawn into wires, or bent without fracturing because of the gliding of metal lattice planes under stress.
    """ if show_english else """
    * **Giải thích**: Kim loại có tính dẻo: Có thể dát mỏng, kéo sợi, uốn cong mà không gãy nhờ sự trượt của các lớp mạng tinh thể kim loại dưới tác dụng lực tác động bên ngoài.
    """)

# Q2
q2_title = "❓ Câu hỏi 2: Đập búa vào đồng, gỗ, sứ / Q2: Hammering copper, wood, porcelain" if show_english else "❓ Câu hỏi 2: Thử nghiệm tác động lực cơ học"
with st.expander(q2_title):
    q2_vi = "Khi dùng búa đập vào một mẩu đồng, một mẩu gỗ và một mẩu sứ, vật nào bị biến dạng (dát mỏng), vật nào bị vỡ vụn?"
    q2_en = "When hammering a piece of copper, wood, and porcelain, which one flattens (deforms), and which ones shatter?"
    
    st.markdown(f"<p class='quiz-question'>{q2_vi}</p>", unsafe_allow_html=True)
    if show_english:
        st.markdown(f"<p class='quiz-question' style='color:#64748B;'>{q2_en}</p>", unsafe_allow_html=True)
        
    st.markdown('<div class="property-tag">✨ Tính chất rút ra: Tính dẻo (Malleability)</div>', unsafe_allow_html=True)
    if show_english:
        st.markdown('<div class="property-tag" style="background-color:#DBEAFE; color:#1E40AF; margin-left: 10px;">✨ Property: Malleability</div>', unsafe_allow_html=True)
        
    st.markdown("""
    * **Kết quả / Results**:
        * 🇻🇳 Mẩu đồng bị biến dạng (dát mỏng dẹt ra). Mẩu gỗ bị nứt/vỡ thớ gỗ. Mẩu sứ bị vỡ vụn hoàn toàn.
        * 🇬🇧 The copper piece deforms and flattens. The wood piece cracks. The porcelain piece shatters completely.
    """ if show_english else """
    * **Kết quả**: Mẩu đồng bị biến dạng (dát mỏng dẹt ra). Mẩu gỗ bị nứt/vỡ theo vân. Mẩu sứ bị vỡ vụn hoàn toàn do tính giòn.
    """)

# Q3
q3_title = "❓ Câu hỏi 3: Thìa nhôm trong nước sôi / Q3: Aluminum spoon in boiling water" if show_english else "❓ Câu hỏi 3: Thí nghiệm truyền nhiệt"
with st.expander(q3_title):
    q3_vi = "Nhúng một chiếc thìa nhôm vào cốc nước sôi, một lát sau ta cầm vào tay vịn của thìa thì thấy nóng. Hiện tượng này chứng tỏ điều gì?"
    q3_en = "Insert an aluminum spoon into a cup of boiling water. After a short while, holding the handle feels hot. What does this demonstrate?"
    
    st.markdown(f"<p class='quiz-question'>{q3_vi}</p>", unsafe_allow_html=True)
    if show_english:
        st.markdown(f"<p class='quiz-question' style='color:#64748B;'>{q3_en}</p>", unsafe_allow_html=True)
        
    st.markdown('<div class="property-tag">✨ Tính chất rút ra: Tính dẫn nhiệt (Thermal Conductivity)</div>', unsafe_allow_html=True)
    if show_english:
        st.markdown('<div class="property-tag" style="background-color:#DBEAFE; color:#1E40AF; margin-left: 10px;">✨ Property: Thermal Conductivity</div>', unsafe_allow_html=True)
        
    st.markdown("""
    * **Kiến thức cốt lõi / Core Knowledge**:
        * 🇻🇳 Kim loại dẫn nhiệt tốt. Nhiệt độ truyền từ nơi nóng hơn sang nơi lạnh hơn nhờ sự chuyển động hỗn loạn của các electron tự do.
        * 🇬🇧 Metals conduct heat exceptionally well. Heat transfers from hotter areas to cooler ones via the energetic motion of free electrons.
    """ if show_english else """
    * **Kiến thức cốt lõi**: Kim loại dẫn nhiệt tốt. Nhiệt độ truyền từ vùng nóng hơn sang vùng lạnh hơn nhờ sự chuyển động hỗn loạn của các hạt electron tự do trong mạng tinh thể.
    """)

# Q4
q4_title = "❓ Câu hỏi 4: Kim loại làm dây điện / Q4: Metals for electrical wires" if show_english else "❓ Câu hỏi 4: Lựa chọn vật liệu làm dây điện"
with st.expander(q4_title):
    q4_vi = "Vì sao dây dẫn điện thường làm bằng đồng hoặc nhôm mà không làm bằng sắt?"
    q4_en = "Why are electrical transmission wires typically made of copper or aluminum instead of iron?"
    
    st.markdown(f"<p class='quiz-question'>{q4_vi}</p>", unsafe_allow_html=True)
    if show_english:
        st.markdown(f"<p class='quiz-question' style='color:#64748B;'>{q4_en}</p>", unsafe_allow_html=True)
        
    st.markdown('<div class="property-tag">✨ Tính chất rút ra: Tính dẫn điện (Electrical Conductivity)</div>', unsafe_allow_html=True)
    if show_english:
        st.markdown('<div class="property-tag" style="background-color:#DBEAFE; color:#1E40AF; margin-left: 10px;">✨ Property: Electrical Conductivity</div>', unsafe_allow_html=True)
        
    st.markdown("""
    * **Lý do chuyên môn / Professional Reason**:
        * 🇻🇳 Đồng (Cu) và Nhôm (Al) có độ dẫn điện cao hơn nhiều so với Sắt (Fe). Sắt có điện trở suất lớn, gây hao phí điện năng dưới dạng tỏa nhiệt và dễ nóng chảy nguy hiểm.
        * 🇬🇧 Copper (Cu) and Aluminum (Al) possess much higher electrical conductivity than Iron (Fe). Iron offers high electrical resistance, leading to massive energy loss via heat.
    """ if show_english else """
    * **Lý do chuyên môn**: Đồng (Cu) và Nhôm (Al) có khả năng dẫn điện cao hơn nhiều so với Sắt (Fe). Sắt có điện trở suất lớn hơn, gây hao phí điện năng lớn dưới dạng tỏa nhiệt và dễ nóng cháy gây mất an toàn.
    """)

# Q5
q5_title = "❓ Câu hỏi 5: Vẻ ngoài sáng lấp lánh / Q5: Shiny surfaces" if show_english else "❓ Câu hỏi 5: Quan sát bề mặt kim loại"
with st.expander(q5_title):
    q5_vi = "Vì sao khi quan sát bề mặt của các mẩu nhôm, đồng, sắt dưới ánh sáng ta đều thấy chúng có vẻ sáng lấp lánh?"
    q5_en = "Why do the surfaces of aluminum, copper, and iron look shiny and reflect light when observed under light?"
    
    st.markdown(f"<p class='quiz-question'>{q5_vi}</p>", unsafe_allow_html=True)
    if show_english:
        st.markdown(f"<p class='quiz-question' style='color:#64748B;'>{q5_en}</p>", unsafe_allow_html=True)
        
    st.markdown('<div class="property-tag">✨ Tính chất rút ra: Ánh kim (Metallic Luster)</div>', unsafe_allow_html=True)
    if show_english:
        st.markdown('<div class="property-tag" style="background-color:#DBEAFE; color:#1E40AF; margin-left: 10px;">✨ Property: Metallic Luster</div>', unsafe_allow_html=True)
        
    st.markdown("""
    * **Giải thích khoa học / Scientific Explanation**:
        * 🇻🇳 Các electron tự do trên bề mặt kim loại hấp thụ và phản xạ hầu hết các tia sáng có bước sóng nhìn thấy được.
        * 🇬🇧 Free electrons on the metal surface absorb and reflect back almost all wavelengths of visible light, producing a shiny appearance.
    """ if show_english else """
    * **Giải thích khoa học**: Các hạt electron tự do trên bề mặt kim loại hấp thụ và phản xạ ngược lại hầu hết các tia sáng chiếu tới có bước sóng nhìn thấy được, tạo nên vẻ ngoài lấp lánh đặc trưng.
    """)

# --- SECTION 4: REAL-WORLD APPLICATIONS ---
st.markdown('<div class="section-header">3. Ứng dụng thực tế / Real-world Applications</div>', unsafe_allow_html=True if show_english else False)
if not show_english:
    st.markdown('<div class="section-header">3. Ứng dụng thực tế</div>', unsafe_allow_html=True)

app_col1, app_col2 = st.columns(2)

with app_col1:
    # App 1: Vàng (Gold)
    st.markdown("### 🏆 Vàng (Gold)")
    st.image("https://images.unsplash.com/photo-1610375461246-83df859d8222?auto=format&fit=crop&q=80&w=400&h=300", 
             caption="Vàng làm trang sức cao cấp nhờ tính dẻo & ánh kim lấp lánh / Gold jewelry made due to its high malleability & metallic luster" if show_english else "Vàng làm trang sức cao cấp nhờ tính dẻo và ánh kim lấp lánh cực đẹp.")
    
    # App 2: Đồng (Copper)
    st.markdown("### ⚡ Đồng (Copper)")
    st.image("https://images.unsplash.com/photo-1558487661-9d8f0115a823?auto=format&fit=crop&q=80&w=400&h=300", 
             caption="Đồng dẫn điện tốt, dẻo dễ uốn, chuyên làm lõi dây điện / Copper wire cores used due to excellent electrical conductivity" if show_english else "Đồng dẫn điện tốt, dẻo dễ uốn nên chuyên dùng làm lõi dây điện.")

with app_col2:
    # App 3: Nhôm (Aluminum)
    st.markdown("### 🍳 Nhôm (Aluminum)")
    st.image("https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&q=80&w=400&h=300", 
             caption="Nhôm dẫn nhiệt tốt, nhẹ, làm dụng cụ nhà bếp / Aluminum cookware made due to superior thermal conductivity" if show_english else "Nhôm dẫn nhiệt tốt, nhẹ nên làm dụng cụ xoong nồi nhà bếp rất bền.")
    
    # App 4: Thép (Steel/Iron)
    st.markdown("### 🏗️ Thép (Steel)")
    st.image("https://images.unsplash.com/photo-1513828742140-ccaa34f327bc?auto=format&fit=crop&q=80&w=400&h=300", 
             caption="Thép siêu bền chịu lực làm cầu đường & nhà cao tầng / Steel used for heavy construction due to its immense strength" if show_english else "Thép có tính bền cơ học rất lớn giúp chịu lực tốt làm cầu đường, tòa nhà.")

# --- SECTION 5: FUN FACTS / GÓC KHÁM PHÁ ---
st.markdown('<div class="section-header">4. Góc khám phá & Kỷ lục Kim loại / Fun Facts & Records</div>', unsafe_allow_html=True if show_english else False)
if not show_english:
    st.markdown('<div class="section-header">4. Góc khám phá & Kỷ lục Kim loại</div>', unsafe_allow_html=True)

fact_col1, fact_col2, fact_col3, fact_col4 = st.columns(4)

with fact_col1:
    st.metric(
        label="Dẻo nhất / Most Malleable" if show_english else "Dẻo nhất",
        value="Vàng (Gold)",
        delta="Au"
    )
    st.caption("1 gam vàng có thể kéo sợi dài tới 2 km! / 1 gram of gold can be drawn into a 2 km wire!")

with fact_col2:
    st.metric(
        label="Dẫn điện tốt nhất / Best Conductor" if show_english else "Dẫn điện tốt nhất",
        value="Bạc (Silver)",
        delta="Ag"
    )
    st.caption("Xếp hạng dẫn điện: Bạc > Đồng > Vàng > Nhôm > Sắt / Conductivity: Ag > Cu > Au > Al > Fe")

with fact_col3:
    st.metric(
        label="Nóng chảy cao nhất / Highest MP" if show_english else "Nóng chảy cao nhất",
        value="Tungsten (W)",
        delta="3422 °C"
    )
    st.caption("Dùng làm dây tóc bóng đèn sợi đốt truyền thống / Used as filaments in traditional lightbulbs")

with fact_col4:
    st.metric(
        label="Nóng chảy thấp nhất / Lowest MP" if show_english else "Nóng chảy thấp nhất",
        value="Thủy ngân (Hg)",
        delta="-38.83 °C"
    )
    st.caption("Là kim loại duy nhất thể lỏng ở nhiệt độ thường / Only liquid metal at room temperature")

# --- FOOTER ---
st.markdown("---")
if show_english:
    st.markdown("""
    <div style='text-align: center; color: #475569; font-size: 0.9rem; line-height: 1.6;'>
        <p style='font-weight: bold; margin-bottom: 2px;'>👩‍🏫 Người phát triển / Developed by: Cô Huỳnh Thị Thùy Dương</p>
        <p style='font-size: 0.8rem; color: #64748B; margin-bottom: 12px;'>Giáo viên KHTN, Trường THCS Lý Tự Trọng, Phường Long Hoa, Tỉnh Tây Ninh</p>
        <p style='font-size: 0.75rem; color: #94A3B8;'>Sản phẩm được thiết kế phục vụ Bài giảng Khoa học tự nhiên 9 - Bộ sách Kết nối tri thức với cuộc sống / Created for 9th-grade Science classroom instruction based on the "Connecting Knowledge to Life" curriculum.</p>
    </div>
    """, unsafe_allow_html=True)
else:
    st.markdown("""
    <div style='text-align: center; color: #475569; font-size: 0.9rem; line-height: 1.6;'>
        <p style='font-weight: bold; margin-bottom: 2px;'>👩‍🏫 Người phát triển: Cô Huỳnh Thị Thùy Dương</p>
        <p style='font-size: 0.8rem; color: #64748B;'>Giáo viên KHTN, Trường THCS Lý Tự Trọng, Phường Long Hoa, Tỉnh Tây Ninh</p>
        <p style='font-size: 0.75rem; color: #94A3B8; margin-top: 12px;'>Sản phẩm được thiết kế phục vụ Bài giảng Khoa học tự nhiên 9 - Bộ sách Kết nối tri thức với cuộc sống</p>
    </div>
    """, unsafe_allow_html=True)
