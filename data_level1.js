/* ==========================================================================
   SINH HỌC OLYMPIAD STUDIO — CẤP ĐỘ 1 (LỚP 6–7): KHTN NÂNG CAO, BIOLOGY CHALLENGE & VANDA
   6 Chuyên Đề Cốt Lõi (101..106) × 4 Bài Luyện Lũy Tiến = 24 Bài Toán Thực Nghiệm Tự Thân
   ========================================================================== */

window.COMPILED_LEVEL_1 = [
  /* ========================================================================
     CHUYÊN ĐỀ 101: KÍNH HIỂN VI, TỈ LỆ S/V TẾ BÀO & THẨM THẤU HỒNG CẦU – THỰC VẬT
     ======================================================================== */
  {
    id: 101,
    grade: 1,
    domain: 'cell',
    curriculumRank: 1,
    traditions: ['vn', 'uk_eu'],
    topic: 'Dạng 1: Hiển Vi Học Định Lượng, Quy Luật Tỉ Số S/V & Thẩm Thấu Qua Màng Sinh Chất',
    shortTitle: 'Kính Hiển Vi, Tỉ Lệ S/V Tế Bào & Thẩm Thấu Hồng Cầu – Tế Bào Thực Vật',
    title: 'Nội Suy Nồng Độ Đẳng Trương Của Mô Khoai Tây Trong Dãy Saccarozơ',
    exam: 'Biology Challenge (Anh – RSB) & KHTN Lớp 7 Thực Nghiệm',
    stars: 3,
    vizId: 'bio_101_osmosis',
    vizTitle: 'Phòng Thí Nghiệm Thẩm Thấu Tế Bào & Nội Suy Điểm Đẳng Trương',
    vizGuideHtml: 'Kéo thanh trượt nồng độ dung dịch <code>C</code> để quan sát dòng nước đi vào/ra không bào và đồ thị độ biến thiên khối lượng <code>Δm%</code>.',
    answerUnit: 'M',
    answerTolerance: { value: 0.32, relTol: 0.005, absTol: 0.002 },
    answerPlaceholder: 'Nhập nồng độ đẳng trương C₀ (VD: 0.32)...',
    acceptedAnswers: ['0.32', '0,32'],
    statementHtml: `<p>Trong thí nghiệm xác định nồng độ dịch bào của củ khoai tây, học sinh cắt các thanh khoai tây đồng nhất có cùng khối lượng ban đầu <code>m₀ = 4,00 g</code> rồi ngâm riêng vào các cốc dung dịch saccarozơ ở nhiệt độ phòng trong <code>60 phút</code>. Kết quả cân lại sau khi thấm khô bề mặt cho thấy: ở cốc nồng độ <code>C₁ = 0,20 M</code>, thanh khoai tây tăng khối lượng lên thành <code>4,24 g</code>; ở cốc nồng độ <code>C₂ = 0,40 M</code>, thanh khoai tây giảm khối lượng còn <code>3,84 g</code>. Biết rằng trong khoảng nồng độ từ <code>0,20 M</code> đến <code>0,40 M</code>, phần trăm biến thiên khối lượng <code>Δm%</code> của mô khoai tây phụ thuộc bậc nhất (tuyến tính) vào nồng độ saccarozơ bên ngoài.</p><p>Tính nồng độ đẳng trương <code>C₀</code> (theo đơn vị <code>M</code>) của dịch bào khoai tây, tại đó khối lượng thanh khoai tây không thay đổi (<code>Δm% = 0%</code>).</p>`,
    hints: [
      'Ở môi trường nhược trương (<code>C &lt; C₀</code>) nước đi vào làm mô tăng khối lượng (<code>Δm &gt; 0</code>); ở môi trường ưu trương (<code>C &gt; C₀</code>) nước thoát ra làm mô giảm khối lượng (<code>Δm &lt; 0</code>).',
      'Tính độ biến thiên khối lượng ở hai mốc: tại <code>C₁ = 0,20 M</code> là <code>+0,24 g</code> (<code>+6,0%</code>); tại <code>C₂ = 0,40 M</code> là <code>−0,16 g</code> (<code>−4,0%</code>).',
      'Điểm đẳng trương <code>C₀</code> nằm giữa <code>0,20 M</code> và <code>0,40 M</code> chia khoảng nồng độ <code>0,20 M</code> theo đúng tỉ lệ độ lớn độ lệch <code>6 : 4</code>.'
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất sinh lý tế bào:</b> Màng sinh chất và màng không bào (tonoplast) hoạt động như màng bán thấm: phân tử saccarozơ không qua tự do được, còn phân tử nước thẩm thấu từ nơi có nồng độ chất tan thấp (thế nước cao) sang nơi có nồng độ chất tan cao (thế nước thấp).</p><ol><li><b>Bước mở khóa 1:</b> Tại điểm đẳng trương <code>C₀</code>, tốc độ nước đi vào tế bào bằng đúng tốc độ nước đi ra khỏi tế bào nên <code>Δm = 0 g</code> (hay <code>Δm% = 0%</code>).</li><li><b>Bước mở khóa 2:</b> Do quan hệ giữa <code>Δm%</code> và <code>C</code> là đường thẳng đi qua <code>(0,20; +6,0%)</code> và <code>(0,40; −4,0%)</code>, giao điểm của đường thẳng này với trục hoành <code>Δm% = 0%</code> chính là <code>C₀</code>.</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Phương trình tuyến tính ★',
        title: 'Thiết lập hàm bậc nhất Δm%(C) từ hai mốc thực nghiệm',
        bodyHtml: `<p><b>Bước 1 (Tính phần trăm biến thiên khối lượng tại 2 mốc):</b></p><div class="math-block">Δm₁% = <span class="m-frac"><span class="num">4,24 − 4,00</span><span class="den">4,00</span></span> × 100% = +6,0% &nbsp;;&nbsp; Δm₂% = <span class="m-frac"><span class="num">3,84 − 4,00</span><span class="den">4,00</span></span> × 100% = −4,0%</div><p><b>Bước 2 (Tính hệ số góc độ dốc thẩm thấu):</b> Khi nồng độ tăng thêm <code>ΔC = 0,40 − 0,20 = 0,20 M</code>, phần trăm khối lượng giảm đi <code>6,0% − (−4,0%) = 10,0%</code>. Suy ra cứ tăng <code>0,02 M</code> thì <code>Δm%</code> giảm <code>1,0%</code> (độ dốc <code>k = −50 %/M</code>).</p><p><b>Bước 3 (Xác định giao điểm đẳng trương Δm% = 0%):</b> Để đưa <code>Δm%</code> từ <code>+6,0%</code> tại mốc <code>C₁ = 0,20 M</code> về <code>0%</code>, nồng độ cần tăng thêm:</p><div class="math-block">C₀ = 0,20 + <span class="m-frac"><span class="num">6,0</span><span class="den">50</span></span> = 0,20 + 0,12 = 0,32 M</div><p><b>Bước 4 (Kết luận):</b> Nồng độ đẳng trương của dịch bào khoai tây là <code>C₀ = 0,32 M</code>.</p>`
      },
      {
        tab: 'Cách 2: Tỉ lệ tam giác đồng dạng',
        title: 'Chia đoạn thẳng trên đồ thị trực tiếp không cần đổi sang %',
        bodyHtml: `<p><b>Bước 1 (So sánh trực tiếp độ biến thiên khối lượng tuyệt đối):</b> Vì hai thanh khoai tây có cùng khối lượng ban đầu <code>m₀ = 4,00 g</code>, ta xét trực tiếp <code>Δm₁ = +0,24 g</code> tại <code>C₁ = 0,20 M</code> và <code>Δm₂ = −0,16 g</code> tại <code>C₂ = 0,40 M</code>.</p><p><b>Bước 2 (Dùng tỉ lệ hai tam giác vuông đồng dạng qua trục hoành):</b></p><div class="math-block"><span class="m-frac"><span class="num">C₀ − 0,20</span><span class="den">0,40 − C₀</span></span> = <span class="m-frac"><span class="num">|Δm₁|</span><span class="den">|Δm₂|</span></span> = <span class="m-frac"><span class="num">0,24</span><span class="den">0,16</span></span> = <span class="m-frac"><span class="num">3</span><span class="den">2</span></span></div><p><b>Bước 3 (Giải nhanh C₀):</b> Từ <code>2(C₀ − 0,20) = 3(0,40 − C₀)</code> suy ra <code>5C₀ = 1,60</code>, tức <code>C₀ = 0,32 M</code>.</p>`
      }
    ],
    finalAnswerHtml: 'Nồng độ đẳng trương của dịch bào khoai tây là <code>C₀ = 0,32 M</code>.',
    answerCalcHtml: '<code>C₀ = 0,20 + [0,24 ÷ (0,24 + 0,16)] × (0,40 − 0,20) = 0,20 + 0,6 × 0,20 = 0,32 M</code>.',
    answerVerifyHtml: 'Kiểm tra ngược: tại <code>C₀ = 0,32 M</code>, khoảng cách tới <code>0,20 M</code> là <code>0,12 M</code> (ứng với <code>+6%</code>) và tới <code>0,40 M</code> là <code>0,08 M</code> (ứng với <code>−4%</code>), tỉ lệ <code>0,12 : 0,08 = 6 : 4</code> khớp tuyệt đối.',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Học sinh rất dễ lấy trung bình cộng đơn giản <code>(0,20 + 0,40) ÷ 2 = 0,30 M</code> mà quên rằng mức tăng khối lượng ở <code>0,20 M</code> (<code>+0,24 g</code>) lớn hơn độ lớn mức giảm ở <code>0,40 M</code> (<code>0,16 g</code>). Vì tại <code>0,30 M</code> thanh khoai tây vẫn còn tăng khối lượng (<code>+1,0%</code>), điểm đẳng trương thật sự phải dịch sang phải tới <code>0,32 M</code>.</p>`,
    mindsetHtml: `<p><b>Mở rộng lên Sinh lý Thực vật THPT:</b> Từ nồng độ đẳng trương <code>C₀ = 0,32 M</code> ở <code>T = 298 K</code> (<code>25 °C</code>), ta tính được ngay áp suất thẩm thấu của dịch bào theo công thức Van't Hoff: <code>π = iCRT = 1 × 0,32 × 0,082 × 298 ≈ 7,82 atm</code> (tương đương thế chất tan <code>Ψs ≈ −0,79 MPa</code>).</p>`,

    exam2: {
      title: 'Độ Phóng Đại Vật Kính & Đo Chiều Dài Tế Bào Biểu Bì Vảy Hành',
      exam: 'Vanda Science Quốc Tế (Grade 7) & Thực Hành Hiển Vi KHTN',
      twistSummary: 'Chuyển từ thẩm thấu sang quy luật tỉ lệ nghịch giữa độ phóng đại vật kính và đường kính vi trường kính hiển vi quang học.',
      answerUnit: 'μm',
      answerPlaceholder: 'Nhập chiều dài trung bình tế bào L (μm)...',
      acceptedAnswers: ['150'],
      statementHtml: `<p>Khi quan sát tiêu bản dưới một kính hiển vi quang học có thị kính cố định <code>10×</code>, học sinh dùng thước trắc vi đo được đường kính vi trường (vùng tròn sáng nhìn thấy) ở vật kính <code>10×</code> là <code>D₁₀ = 1,80 mm</code> (biết <code>1 mm = 1000 μm</code>). Sau đó, học sinh xoay mâm mang vật kính sang chế độ vật kính <code>40×</code> để soi rõ lát biểu bì vảy hành tím thì đếm được dọc theo đúng đường kính vi trường có <code>3</code> tế bào biểu bì hành xếp nối tiếp vừa khít từ mép trái sang mép phải.</p><p>Tính chiều dài trung bình <code>L</code> của một tế bào biểu bì hành tím (theo đơn vị <code>μm</code>).</p>`,
      hints: [
        'Khi độ phóng đại của vật kính tăng lên bao nhiêu lần thì đường kính vùng thực tế nhìn thấy trong vi trường thu hẹp đi bấy nhiêu lần.',
        'Đổi <code>D₁₀ = 1,80 mm = 1800 μm</code>. Khi chuyển vật kính từ <code>10×</code> lên <code>40×</code> (phóng đại gấp <code>4</code> lần), tính đường kính vi trường mới <code>D₄₀</code>.',
        'Chia đường kính vi trường <code>D₄₀</code> cho số tế bào xếp dọc đường kính (<code>3</code> tế bào) để thu được chiều dài <code>L</code>.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc quang học hiển vi:</b> Thị kính giữ nguyên <code>10×</code> nên tổng độ phóng đại tăng từ <code>100×</code> lên <code>400×</code> (gấp <code>4</code> lần).</p><ol><li><b>Bước 1:</b> Khung nhìn tròn trong thị kính không đổi, nên hình ảnh phóng to gấp <code>4</code> lần đồng nghĩa kính chỉ thu nhận một đoạn mẫu vật ngắn đi <code>4</code> lần: <code>D₄₀ = D₁₀ ÷ 4</code>.</li><li><b>Bước 2:</b> Ba tế bào xếp nối tiếp phủ kín đoạn <code>D₄₀</code> nên chiều dài trung bình mỗi tế bào là <code>L = D₄₀ ÷ 3</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Đổi đơn vị chuẩn micromet):</b></p><div class="math-block">D₁₀ = 1,80 mm = 1,80 × 1000 = 1800 μm</div><p><b>Bước 2 (Tính đường kính vi trường ở vật kính 40×):</b> Tỉ lệ phóng đại tăng <code>40 ÷ 10 = 4</code> lần, suy ra đường kính vi trường tỉ lệ nghịch giảm đi <code>4</code> lần:</p><div class="math-block">D₄₀ = 1800 × <span class="m-frac"><span class="num">10</span><span class="den">40</span></span> = 450 μm</div><p><b>Bước 3 (Tính chiều dài trung bình một tế bào):</b> Có <code>3</code> tế bào xếp nối tiếp vừa khít đường kính <code>D₄₀</code>:</p><div class="math-block">L = <span class="m-frac"><span class="num">450</span><span class="den">3</span></span> = 150 μm</div>`,
      secondWayHtml: `<p><b>Cách 2 (Tính qua kích thước ảnh biểu kiến):</b> Ở độ phóng đại tổng <code>M₁ = 10 × 10 = 100×</code>, đường kính ảnh ảo trong thị kính tương đương <code>100 × 1,80 mm = 180 mm</code>. Ở chế độ thứ hai, độ phóng đại tổng là <code>M₂ = 10 × 40 = 400×</code> và <code>3</code> tế bào chiếm trọn ảnh <code>180 mm</code> (tức ảnh mỗi tế bào dài <code>60 mm</code>). Kích thước thật của tế bào là <code>L = 60 mm ÷ 400 = 0,15 mm = 150 μm</code>.</p>`,
      finalAnswerHtml: 'Chiều dài trung bình của một tế bào biểu bì hành là <code>L = 150 μm</code>.',
      answerCalcHtml: '<code>D₄₀ = 1800 ÷ 4 = 450 μm ⇒ L = 450 ÷ 3 = 150 μm</code>.',
      answerVerifyHtml: '<code>3</code> tế bào dài <code>150 μm</code> ghép lại dài <code>450 μm</code>; nhân <code>4</code> lần tỉ số vật kính <code>40/10</code> trả lại đúng <code>1800 μm = 1,80 mm</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Nhầm tỉ lệ thuận thay vì tỉ lệ nghịch</div><p>Sai lầm phổ biến nhất là thấy chuyển từ vật kính <code>10×</code> sang <code>40×</code> liền đem nhân <code>1,80 × 4 = 7,20 mm</code>! Hãy nhớ: phóng to càng lớn thì vùng mẫu vật lọt vào ống kính càng <b>nhỏ đi</b> (<code>D₁ × M₁ = D₂ × M₂</code>).</p>`
    },

    exam3: {
      title: 'Quy Luật Tỉ Số Diện Tích Trên Thể Tích (S/V) Khi Chia Nhỏ Khối Thạch Agar',
      exam: 'IJSO Junior & Bồi Dưỡng KHTN Nâng Cao Lớp 6–7',
      twistSummary: 'Khảo sát giới hạn kích thước tế bào qua mô hình khối lập phương thạch agar: bảo toàn tổng thể tích nhưng diện tích trao đổi chất tăng vọt.',
      answerUnit: 'lần',
      answerPlaceholder: 'Nhập hệ số tăng của tỉ số S/V...',
      acceptedAnswers: ['4'],
      statementHtml: `<p>Để giải thích vì sao tế bào sinh vật thường có kích thước hiển vi nhằm tối ưu hóa tốc độ trao đổi chất qua màng, học sinh làm thí nghiệm mô phỏng với một khối lập phương thạch agar chứa chỉ thị phenolphtalein có cạnh ban đầu <code>a₁ = 6,0 cm</code>. Học sinh dùng dao cắt đều khối lớn này thành các khối lập phương nhỏ giống hệt nhau có cạnh <code>a₂ = 1,5 cm</code> (không hao hụt thạch).</p><p>Hỏi tỉ số giữa tổng diện tích bề mặt trên tổng thể tích (<code>S/V</code>) của toàn bộ hệ các khối nhỏ tăng lên gấp bao nhiêu lần so với khối lập phương lớn ban đầu?</p>`,
      hints: [
        'Một khối lập phương cạnh <code>a</code> có diện tích toàn phần <code>S = 6a²</code> và thể tích <code>V = a³</code>.',
        'Rút gọn biểu thức tỉ số <code>S/V = (6a²) ÷ a³ = 6/a</code> cho một khối lập phương bất kỳ.',
        'Vì toàn bộ các khối nhỏ đều giống hệt nhau và tổng thể tích bảo toàn, tỉ số <code>(Tổng S) ÷ (Tổng V)</code> của hệ bằng đúng <code>6/a₂</code>.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc hình học – sinh học:</b> Diện tích bề mặt màng quyết định <i>tốc độ</i> lấy chất dinh dưỡng và thải chất độc (bậc 2 của kích thước), trong khi thể tích tế bào chất quyết định <i>nhu cầu</i> trao đổi chất (bậc 3 của kích thước).</p><ol><li><b>Bước 1:</b> Với mọi tập hợp gồm <code>n</code> khối lập phương cùng cạnh <code>a</code>, tỉ số tổng diện tích trên tổng thể tích là <code>(n · 6a²) ÷ (n · a³) = 6/a</code>.</li><li><b>Bước 2:</b> Lập tỉ số giữa <code>(S/V)₂</code> tại <code>a₂ = 1,5 cm</code> và <code>(S/V)₁</code> tại <code>a₁ = 6,0 cm</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính tỉ số S/V của khối lớn ban đầu cạnh a₁ = 6,0 cm):</b></p><div class="math-block">(S/V)₁ = <span class="m-frac"><span class="num">6 × a₁²</span><span class="den">a₁³</span></span> = <span class="m-frac"><span class="num">6</span><span class="den">6,0</span></span> = 1,0 cm⁻¹</div><p><b>Bước 2 (Tính tỉ số S/V của hệ các khối nhỏ cạnh a₂ = 1,5 cm):</b></p><div class="math-block">(S/V)₂ = <span class="m-frac"><span class="num">6</span><span class="den">a₂</span></span> = <span class="m-frac"><span class="num">6</span><span class="den">1,5</span></span> = 4,0 cm⁻¹</div><p><b>Bước 3 (Lập tỉ số tăng trưởng):</b> Hệ số tăng của tỉ số diện tích trên thể tích là <code>4,0 ÷ 1,0 = 4</code> lần.</p>`,
      secondWayHtml: `<p><b>Cách 2 (Đếm trực tiếp số khối con):</b> Thể tích khối gốc là <code>V = 6³ = 216 cm³</code>, diện tích gốc là <code>S₁ = 6 × 6² = 216 cm²</code>. Mỗi khối nhỏ có thể tích <code>1,5³ = 3,375 cm³</code> nên cắt được <code>216 ÷ 3,375 = 64</code> khối nhỏ. Mỗi khối nhỏ có diện tích <code>6 × 1,5² = 13,5 cm²</code>, suy ra tổng diện tích mới là <code>S₂ = 64 × 13,5 = 864 cm²</code>. Vì tổng thể tích giữ nguyên <code>216 cm³</code>, tỉ số <code>S/V</code> tăng đúng <code>864 ÷ 216 = 4</code> lần.</p>`,
      finalAnswerHtml: 'Tỉ số tổng diện tích bề mặt trên tổng thể tích <code>S/V</code> tăng lên gấp <code>4 lần</code>.',
      answerCalcHtml: '<code>[(S/V)₂ ÷ (S/V)₁] = (6 ÷ 1,5) ÷ (6 ÷ 6,0) = 4 ÷ 1 = 4 lần</code>.',
      answerVerifyHtml: 'Cắt mỗi chiều làm <code>6,0 ÷ 1,5 = 4</code> phần tạo ra <code>4³ = 64</code> khối nhỏ; tổng diện tích tăng từ <code>216 cm²</code> lên <code>864 cm²</code> (gấp <code>4</code> lần) trong khi thể tích giữ nguyên <code>216 cm³</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Nhầm với bình phương hoặc lập phương hệ số chia</div><p>Nhiều học sinh thấy khối lớn được cắt thành <code>64</code> khối nhỏ hoặc diện tích một mặt giảm <code>4² = 16</code> lần liền trả lời <code>16</code> hoặc <code>64</code>. Nhớ rằng <code>S/V</code> có thứ nguyên <code>[chiều dài]⁻¹</code> nên cạnh giảm đi <code>k</code> lần thì <code>S/V</code> tăng đúng <code>k</code> lần!</p>`
    },

    exam4: {
      title: 'Co Nguyên Sinh Tế Bào Thực Vật Trong Dung Dịch Muối Ưu Trương',
      exam: 'Biology Challenge Gold & Tuyển Chọn HSG KHTN Lớp 7',
      twistSummary: 'Phân biệt hành vi của thành xenlulozơ cứng ở thực vật (co nguyên sinh tách màng) với hồng cầu động vật (không có thành nên teo nhăn/vỡ tan máu).',
      answerUnit: '%',
      answerPlaceholder: 'Nhập tỉ lệ % thể tích nguyên sinh chất còn lại...',
      acceptedAnswers: ['75'],
      statementHtml: `<p>Một tế bào biểu bì lá cây thài lài tía trưởng thành có khoang giới hạn bởi thành tế bào xenlulozơ cứng chắc đạt thể tích không đổi <code>V₀ = 2400 μm³</code>. Khi ngâm trong dung dịch đẳng trương, khối nguyên sinh chất (gồm màng sinh chất, tế bào chất, nhân và không bào trung tâm) lấp đầy hoàn toàn <code>100%</code> khoang <code>V₀</code>. Khi nhỏ dung dịch muối ưu trương <code>NaCl 2,5%</code> vào tiêu bản, nước thẩm thấu ra ngoài làm khối nguyên sinh chất co tròn lại và tách rời khỏi thành tế bào (hiện tượng <i>co nguyên sinh</i>). Khi đạt cân bằng thẩm thấu mới, tổng thể tích nước đã thoát ra khỏi tế bào là <code>ΔV = 600 μm³</code>.</p><p>Tính tỉ lệ phần trăm thể tích khối nguyên sinh chất còn lại so với thể tích khoang thành tế bào <code>V₀</code> (theo đơn vị <code>%</code>).</p>`,
      hints: [
        'Thành tế bào thực vật bằng xenlulozơ cứng nên hầu như giữ nguyên thể tích khoang <code>V₀ = 2400 μm³</code>, chỉ có khối nguyên sinh chất bên trong thu nhỏ thể tích khi mất nước.',
        'Tính thể tích khối nguyên sinh chất còn lại sau khi mất <code>600 μm³</code> nước: <code>V\' = V₀ − ΔV</code>.',
        'Chia <code>V\'</code> cho <code>V₀</code> rồi nhân <code>100%</code>.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc cấu trúc tế bào:</b> Khác với hồng cầu người (sẽ bị vỡ tan máu trong nước cất và teo nhăn toàn bộ tế bào trong muối ưu trương), tế bào thực vật có khung thành xenlulozơ cố định hình dạng ngoài; khoảng trống giữa thành tế bào và màng sinh chất co lại sẽ bị chính dung dịch muối bên ngoài tràn qua thành xenlulozơ (thấm tự do) lấp vào.</p><ol><li><b>Bước 1:</b> Thể tích khối nguyên sinh chất ban đầu bằng <code>V₀ = 2400 μm³</code>.</li><li><b>Bước 2:</b> Sau khi thoát <code>ΔV = 600 μm³</code> nước, khối nguyên sinh chất còn lại <code>V\' = 2400 − 600 = 1800 μm³</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính thể tích khối nguyên sinh chất khi cân bằng co nguyên sinh):</b></p><div class="math-block">V' = V₀ − ΔV = 2400 − 600 = 1800 μm³</div><p><b>Bước 2 (Tính tỉ lệ phần trăm so với thể tích khoang thành tế bào V₀):</b></p><div class="math-block">Tỉ lệ % = <span class="m-frac"><span class="num">1800</span><span class="den">2400</span></span> × 100% = 75%</div>`,
      secondWayHtml: `<p><b>Cách 2 (Trừ trực tiếp phần trăm nước thất thoát):</b> Tỉ lệ phần trăm thể tích nước thoát ra so với khoang tế bào ban đầu là <code>(600 ÷ 2400) × 100% = 25%</code>. Do đó khối nguyên sinh chất còn chiếm đúng <code>100% − 25% = 75%</code> thể tích khoang thành tế bào (<code>25%</code> khoảng trống còn lại giữa màng sinh chất và thành tế bào chứa dung dịch <code>NaCl 2,5%</code> thấm qua thành).</p>`,
      finalAnswerHtml: 'Khối nguyên sinh chất còn chiếm <code>75%</code> thể tích khoang thành tế bào <code>V₀</code>.',
      answerCalcHtml: '<code>[(2400 − 600) ÷ 2400] × 100% = (1800 ÷ 2400) × 100% = 75%</code>.',
      answerVerifyHtml: '<code>75% × 2400 = 1800 μm³</code> nguyên sinh chất + <code>600 μm³</code> nước thoát ra = <code>2400 μm³ = V₀</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Nhầm khoảng trống co nguyên sinh là chân không hoặc không khí</div><p>Trong câu hỏi lý thuyết đi kèm, nhiều thí sinh tưởng khoảng trống <code>25%</code> (<code>600 μm³</code>) nằm giữa thành tế bào và màng sinh chất là không khí! Thực tế thành xenlulozơ thấm hoàn toàn đối với cả nước và ion <code>Na⁺, Cl⁻</code>, nên vùng <code>25%</code> đó chứa đầy dung dịch ưu trương bên ngoài; chỉ có màng sinh chất mới là rào cản bán thấm thực sự.</p>`
    }
  },

  /* ========================================================================
     CHUYÊN ĐỀ 102: NGUYÊN TẮC BỔ SUNG CHARGAFF, CHIỀU DÀI & LIÊN KẾT HIĐRO ADN
     ======================================================================== */
  {
    id: 102,
    grade: 1,
    domain: 'mol',
    curriculumRank: 2,
    traditions: ['vn', 'asia'],
    topic: 'Dạng 2: Cấu Trúc Xoắn Kép Watson–Crick, Quy Tắc Chargaff & Độ Bền Liên Kết Hiđro ADN',
    shortTitle: 'Nguyên Tắc Bổ Sung Chargaff (A=T, G=X), Chiều Dài & Liên Kết Hiđro ADN',
    title: 'Tính Tổng Liên Kết Hiđro Của Đoạn ADN Từ Chiều Dài Xoắn Kép & Tỉ Lệ Ađênin',
    exam: 'Bồi Dưỡng KHTN Lớp 7–8 & Vanda Science Quốc Tế',
    stars: 3,
    vizId: 'bio_102_macromol',
    vizTitle: 'Mô Hình Thang Xoắn Kép ADN, Bắt Cặp A=T / G≡X & Bộ Đếm Liên Kết Hiđro',
    vizGuideHtml: 'Điều chỉnh tỉ lệ <code>%A</code> và số cặp bazơ trên thanh trượt để quan sát số bậc thang <code>A=T</code> (2 nối hiđro) và <code>G≡X</code> (3 nối hiđro).',
    answerUnit: 'liên kết',
    answerPlaceholder: 'Nhập tổng số liên kết hiđro H...',
    acceptedAnswers: ['3120'],
    statementHtml: `<p>Một đoạn phân tử ADN mạch kép thẳng (dạng xoắn B chuẩn Watson–Crick, mỗi cặp nuclêôtit chiếm chiều dài dọc trục xoắn là <code>3,4 Å</code>) có chiều dài đo được là <code>L = 4080 Å</code>. Phân tích thành phần hóa học cho thấy số nuclêôtit loại Ađênin (<code>A</code>) chiếm <code>20%</code> tổng số nuclêôtit <code>N</code> của đoạn ADN đó. Biết rằng giữa hai mạch đơn đối song, mỗi cặp <code>A – T</code> liên kết bằng <code>2</code> liên kết hiđro và mỗi cặp <code>G – X</code> liên kết bằng <code>3</code> liên kết hiđro.</p><p>Tính tổng số liên kết hiđro <code>H</code> của đoạn phân tử ADN này.</p>`,
    hints: [
      'Đoạn ADN mạch kép có 2 mạch song song nên số cặp nuclêôtit trên một chiều dài <code>L</code> là <code>N/2 = L ÷ 3,4</code>.',
      'Theo quy tắc Chargaff trên ADN mạch kép: <code>%A = %T = 20%</code> và <code>%A + %G = 50%</code>, từ đó suy ra ngay <code>%G = %X</code>.',
      'Tính số lượng từng loại nuclêôtit <code>A</code> và <code>G</code> rồi thay vào công thức <code>H = 2A + 3G</code> (hoặc công thức rút gọn <code>H = N + G</code>).'
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất cấu trúc phân tử:</b> Phân tử ADN giống như chiếc thang xoắn có hai tay vịn đường–phốtphat và các bậc thang bazơ nitơ xếp cách đều nhau <code>3,4 Å</code>.</p><ol><li><b>Bước mở khóa 1:</b> Biết chiều dài <code>L = 4080 Å</code> chính là biết số bậc thang (số cặp nuclêôtit <code>N/2</code>), nhân đôi lên được tổng số đơn phân <code>N</code>.</li><li><b>Bước mở khóa 2:</b> Mọi bậc thang đều có ít nhất <code>2</code> liên kết hiđro, riêng các bậc <code>G ≡ X</code> có thêm nối hiđro thứ <code>3</code>, nên <code>H = 2(A + G) + G = N + G</code>.</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Giải chuẩn Chargaff ★',
        title: 'Tính tổng nuclêôtit N, số lượng A, G rồi thay vào H = 2A + 3G',
        bodyHtml: `<p><b>Bước 1 (Tính tổng số nuclêôtit N từ chiều dài L):</b> Số nuclêôtit trên một mạch đơn là <code>N ÷ 2 = 4080 ÷ 3,4 = 1200</code> nuclêôtit. Tổng số nuclêôtit trên cả hai mạch là:</p><div class="math-block">N = 2 × <span class="m-frac"><span class="num">4080</span><span class="den">3,4</span></span> = 2400 nuclêôtit</div><p><b>Bước 2 (Áp dụng nguyên tắc bổ sung Chargaff):</b> Vì <code>A = T</code> và <code>G = X</code> nên <code>%A + %G = 50%</code>. Với <code>%A = 20%</code>, ta có <code>%G = 50% − 20% = 30%</code>:</p><div class="math-block">A = T = 20% × 2400 = 480 &nbsp;;&nbsp; G = X = 30% × 2400 = 720</div><p><b>Bước 3 (Tính tổng số liên kết hiđro H):</b></p><div class="math-block">H = 2A + 3G = 2 × 480 + 3 × 720 = 960 + 2160 = 3120 liên kết</div><p><b>Bước 4 (Kiểm tra tính hợp lý):</b> Vì <code>N &lt; H &lt; 1,5N</code> (<code>2400 &lt; 3120 &lt; 3600</code>), kết quả hoàn toàn phù hợp cấu trúc xoắn kép.</p>`
      },
      {
        tab: 'Cách 2: Bất biến H = N + G',
        title: 'Rút gọn siêu tốc qua tổng bậc thang 2 nối + phần dôi G≡X',
        bodyHtml: `<p><b>Bước 1 (Biến đổi bất biến đại số):</b> Vì trên ADN mạch kép luôn có <code>2A + 2G = A + T + G + X = N</code>, ta tách <code>H = (2A + 2G) + G = N + G</code>.</p><p><b>Bước 2 (Thay trực tiếp N = 2400 và %G = 30%):</b></p><div class="math-block">H = N × (1 + 0,30) = 1,30 × 2400 = 3120 liên kết</div>`
      }
    ],
    finalAnswerHtml: 'Đoạn ADN có tổng cộng <code>H = 3120</code> liên kết hiđro.',
    answerCalcHtml: '<code>N = 2 × (4080 ÷ 3,4) = 2400; A = 480, G = 720 ⇒ H = 2×480 + 3×720 = 3120</code>.',
    answerVerifyHtml: 'Kiểm tra ngược: <code>A + T + G + X = 480 + 480 + 720 + 720 = 2400</code> nuclêôtit (<code>1200</code> cặp × <code>3,4 Å = 4080 Å</code>) và <code>%A = 480 ÷ 2400 = 20%</code>.',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Hai lỗi mất điểm nhiều nhất là: (1) Quên nhân <code>2</code> khi tính <code>N</code> từ <code>L ÷ 3,4</code> (nhầm số cặp nuclêôtit <code>1200</code> là tổng số nuclêôtit <code>N</code>); và (2) Lấy <code>%G = 100% − 20% = 80%</code> thay vì <code>50% − 20% = 30%</code>!</p>`,
    mindsetHtml: `<p><b>Mở rộng lên Kỹ thuật PCR &amp; Biến tính nhiệt:</b> Phân tử ADN càng giàu tỉ lệ <code>(G + X)</code> thì số liên kết hiđro trên mỗi đơn vị chiều dài càng lớn, dẫn tới nhiệt độ nóng chảy <code>T<sub>m</sub></code> (nhiệt độ làm tách <code>50%</code> mạch kép thành mạch đơn) càng cao.</p>`,

    exam2: {
      title: 'Tìm Số Chu Kỳ Xoắn Của Gen Từ Tổng Liên Kết Hiđro & Hiệu Phần Trăm Bazơ',
      exam: 'HSG KHTN Cấp Trường/Quận & IJSO Junior',
      twistSummary: 'Bài toán ngược: chưa cho chiều dài L mà cho tổng liên kết hiđro H = 3900 kết hợp hiệu %G − %A = 10% để truy tìm số chu kỳ xoắn C.',
      answerUnit: 'chu kỳ',
      answerPlaceholder: 'Nhập số chu kỳ xoắn C của gen...',
      acceptedAnswers: ['150'],
      statementHtml: `<p>Một gen cấu trúc dạng ADN mạch kép thẳng có tổng số liên kết hiđro giữa hai mạch là <code>H = 3900</code>. Phân tích tỉ lệ các loại đơn phân cho thấy hiệu số phần trăm giữa nuclêôtit loại Guanin (<code>G</code>) với loại nuclêôtit không bổ sung với nó là <code>10%</code> tổng số nuclêôtit của gen (biết <code>%G &gt; %A</code>). Biết mỗi chu kỳ xoắn (một vòng xoắn trọn vẹn dài <code>34 Å</code>) của ADN mạch kép gồm đúng <code>10</code> cặp nuclêôtit (tức <code>20</code> nuclêôtit).</p><p>Tính số chu kỳ xoắn <code>C</code> của gen đó.</p>`,
      hints: [
        'Loại nuclêôtit không bổ sung với <code>G</code> là <code>A</code> (hoặc <code>T</code>, có cùng tỉ lệ phần trăm). Kết hợp <code>%G − %A = 10%</code> với hệ thức Chargaff <code>%G + %A = 50%</code>.',
        'Giải hệ hai phương trình tìm được <code>%G = 30%</code> và <code>%A = 20%</code>.',
        'Biểu diễn <code>H = 2A + 3G</code> theo <code>N</code> để tìm tổng số nuclêôtit <code>N</code>, sau đó chia cho <code>20</code> ra số chu kỳ xoắn <code>C</code>.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc đại số cấu trúc gen:</b> Mọi bài toán cho hiệu hoặc tỉ số phần trăm giữa hai loại nuclêôtit không bổ sung đều giải khóa ngay nhờ phương trình luôn đúng của mạch kép: <code>%A + %G = 50%</code>.</p><ol><li><b>Bước 1:</b> Giải hệ tổng – hiệu tìm <code>%A</code> và <code>%G</code>.</li><li><b>Bước 2:</b> Thay <code>A = 0,20N</code> và <code>G = 0,30N</code> vào <code>2A + 3G = 3900</code> để rút ra <code>N</code> rồi tính <code>C = N ÷ 20</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tìm tỉ lệ phần trăm từng loại nuclêôtit):</b> Ta có hệ phương trình:</p><div class="math-block">%G + %A = 50% &nbsp;và&nbsp; %G − %A = 10% &nbsp;⇒&nbsp; %G = 30% ; %A = 20%</div><p><b>Bước 2 (Tìm tổng số nuclêôtit N từ H = 3900):</b></p><div class="math-block">H = 2 × (0,20N) + 3 × (0,30N) = 1,30N = 3900 &nbsp;⇒&nbsp; N = <span class="m-frac"><span class="num">3900</span><span class="den">1,30</span></span> = 3000 nuclêôtit</div><p><b>Bước 3 (Tính số chu kỳ xoắn C):</b> Mỗi chu kỳ xoắn chứa <code>20</code> nuclêôtit:</p><div class="math-block">C = <span class="m-frac"><span class="num">3000</span><span class="den">20</span></span> = 150 chu kỳ xoắn</div>`,
      secondWayHtml: `<p><b>Cách 2 (Tính trực tiếp theo đơn vị 1 chu kỳ xoắn):</b> Mỗi chu kỳ xoắn có <code>20</code> nuclêôtit, gồm <code>20% × 20 = 4</code> nuclêôtit loại <code>A</code> (tức <code>4</code> cặp <code>A–T</code>) và <code>30% × 20 = 6</code> nuclêôtit loại <code>G</code> (tức <code>6</code> cặp <code>G–X</code>). Vậy cứ mỗi <code>1</code> chu kỳ xoắn chứa trung bình <code>2×4 + 3×6 = 26</code> liên kết hiđro. Tổng số chu kỳ xoắn của gen là <code>C = 3900 ÷ 26 = 150</code> chu kỳ!</p>`,
      finalAnswerHtml: 'Gen có đúng <code>C = 150</code> chu kỳ xoắn.',
      answerCalcHtml: '<code>%G = 30%, %A = 20% ⇒ 1,3N = 3900 ⇒ N = 3000 ⇒ C = 3000 ÷ 20 = 150</code>.',
      answerVerifyHtml: '<code>150</code> chu kỳ xoắn tương ứng <code>N = 3000</code> nuclêôtit (<code>A = T = 600, G = X = 900</code>); kiểm tra <code>2(600) + 3(900) = 1200 + 2700 = 3900</code> và <code>30% − 20% = 10%</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Nhầm 1 chu kỳ xoắn có 10 nuclêôtit</div><p>Một chu kỳ xoắn dài <code>34 Å</code> gồm <b>10 cặp</b> nuclêôtit nên tổng số nuclêôtit trong một chu kỳ phải là <code>20</code> nuclêôtit (không phải <code>10</code>!). Nếu chia nhầm <code>N ÷ 10</code> sẽ ra đáp án sai gấp đôi (<code>300</code>).</p>`
    },

    exam3: {
      title: 'Nguyên Tắc Bổ Sung Chéo Trên Hai Mạch Đơn Của Phân Tử ADN',
      exam: 'Vanda Science & Đề Chọn Đội Tuyển KHTN THCS',
      twistSummary: 'Tách sâu xuống từng mạch đơn (mạch 1 và mạch 2): trên một mạch đơn A₁ không nhất thiết bằng T₁, mà bắt cặp chéo A₁ = T₂ và G₁ = X₂.',
      answerUnit: 'nuclêôtit',
      answerPlaceholder: 'Nhập số nuclêôtit G₂ trên mạch 2...',
      acceptedAnswers: ['500'],
      statementHtml: `<p>Một đoạn ADN mạch kép thẳng có chiều dài <code>L = 5100 Å</code> (mỗi cặp nuclêôtit dài <code>3,4 Å</code>). Giải trình tự định lượng trên mạch đơn thứ nhất (mạch 1) cho thấy có <code>A₁ = 250</code> nuclêôtit loại Ađênin và <code>G₁ = 400</code> nuclêôtit loại Guanin. Trên mạch bổ sung thứ hai (mạch 2), người ta đếm được <code>A₂ = 350</code> nuclêôtit loại Ađênin.</p><p>Tính số nuclêôtit loại Guanin trên mạch đơn thứ hai (<code>G₂</code>).</p>`,
      hints: [
        'Số nuclêôtit trên một mạch đơn bằng đúng số cặp nuclêôtit của đoạn ADN: <code>N₁ = N₂ = L ÷ 3,4</code>.',
        'Theo nguyên tắc bổ sung giữa mạch 1 và mạch 2: <code>T₁ = A₂</code> và <code>G₂ = X₁</code>.',
        'Lấy tổng số nuclêôtit trên mạch 1 trừ đi <code>(A₁ + T₁ + G₁)</code> sẽ ra <code>X₁</code>, chính bằng <code>G₂</code>.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc đối xứng hai mạch đơn:</b> Quy tắc Chargaff <code>A = T, G = X</code> chỉ áp dụng cho <i>toàn phân tử mạch kép</i>, còn trên riêng mạch 1 thì <code>A₁, T₁, G₁, X₁</code> hoàn toàn tự do, miễn là tổng của chúng bằng <code>L ÷ 3,4</code> và ăn khớp chéo với mạch 2.</p><ol><li><b>Bước 1:</b> Tính độ dài mạch đơn <code>N₁ = 5100 ÷ 3,4 = 1500</code> nuclêôtit.</li><li><b>Bước 2:</b> Ánh xạ <code>A₂ = 350 ⇒ T₁ = 350</code> rồi tìm phần bù <code>X₁ = G₂</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính tổng số nuclêôtit trên mỗi mạch đơn):</b></p><div class="math-block">N₁ = N₂ = <span class="m-frac"><span class="num">5100</span><span class="den">3,4</span></span> = 1500 nuclêôtit</div><p><b>Bước 2 (Áp dụng nguyên tắc bổ sung chéo giữa 2 mạch):</b> Vì <code>A</code> của mạch 2 bắt cặp với <code>T</code> của mạch 1 nên <code>T₁ = A₂ = 350</code> nuclêôtit.</p><p><b>Bước 3 (Tính X₁ và suy ra G₂):</b> Trên mạch 1 ta có <code>A₁ + T₁ + G₁ + X₁ = N₁</code>:</p><div class="math-block">G₂ = X₁ = 1500 − (250 + 350 + 400) = 1500 − 1000 = 500 nuclêôtit</div>`,
      secondWayHtml: `<p><b>Cách 2 (Tính gộp toàn phân tử ADN trước):</b> Tổng số nuclêôtit của cả đoạn ADN là <code>N = 2 × 1500 = 3000</code>. Tổng số nuclêôtit loại <code>A</code> toàn phân tử là <code>A = A₁ + A₂ = 250 + 350 = 600</code>. Vì <code>A + G = N ÷ 2 = 1500</code> nên tổng <code>G = 1500 − 600 = 900</code>. Mà <code>G = G₁ + G₂</code> với <code>G₁ = 400</code>, suy ra <code>G₂ = 900 − 400 = 500</code> nuclêôtit.</p>`,
      finalAnswerHtml: 'Số nuclêôtit loại Guanin trên mạch thứ hai là <code>G₂ = 500</code> nuclêôtit.',
      answerCalcHtml: '<code>N₁ = 5100 ÷ 3,4 = 1500; T₁ = A₂ = 350 ⇒ G₂ = X₁ = 1500 − (250 + 350 + 400) = 500</code>.',
      answerVerifyHtml: 'Mạch 1 có <code>(A₁, T₁, G₁, X₁) = (250, 350, 400, 500)</code> tổng <code>1500</code>; mạch 2 có <code>(T₂, A₂, X₂, G₂) = (250, 350, 400, 500)</code> tổng <code>1500</code>, khớp mọi dữ kiện.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Áp nhầm A₁ = T₁ ngay trên một mạch đơn</div><p>Không bao giờ được viết <code>T₁ = A₁ = 250</code>! Trên cùng một mạch đơn, <code>A₁</code> và <code>T₁</code> đứng trên cùng một chuỗi đường–phốtphat chứ không bắt cặp với nhau; <code>A₁</code> chỉ bằng <code>T₂</code> ở mạch đối diện.</p>`
    },

    exam4: {
      title: 'So Sánh Độ Bền Nhiệt & Hiệu Liên Kết Hiđro Giữa Hai Phân Tử ADN Đồng Kích Thước',
      exam: 'IJSO Quốc Tế (Junior Track) & Biology Challenge',
      twistSummary: 'Ứng dụng công thức bất biến H = N + G để so sánh nhanh độ bền nhiệt (nhiệt độ biến tính Tm) của hai phân tử ADN cùng chiều dài nhưng khác tỉ lệ G+X.',
      answerUnit: 'liên kết',
      answerPlaceholder: 'Nhập hiệu số liên kết hiđro ΔH = H₁ − H₂...',
      acceptedAnswers: ['200'],
      statementHtml: `<p>Trong phòng thí nghiệm sinh học phân tử, hai mẫu ADN mạch kép thẳng <code>ADN-I</code> (tách từ vi khuẩn ưa nhiệt) và <code>ADN-II</code> (tách từ nấm men) có cùng chiều dài <code>L = 3400 Å</code> (mỗi cặp nuclêôtit dài <code>3,4 Å</code>). Phân tích cho thấy mẫu <code>ADN-I</code> có tổng tỉ lệ phần trăm <code>%G + %X = 64%</code>, trong khi mẫu <code>ADN-II</code> có số lượng nuclêôtit loại Ađênin là <code>A₂ = 560</code> nuclêôtit.</p><p>Tính hiệu số liên kết hiđro <code>ΔH = H₁ − H₂</code> giữa mẫu <code>ADN-I</code> và mẫu <code>ADN-II</code>.</p>`,
      hints: [
        'Hai mẫu có cùng chiều dài <code>L = 3400 Å</code> nên có cùng tổng số nuclêôtit <code>N = 2 × (3400 ÷ 3,4) = 2000</code> (tức <code>1000</code> cặp nuclêôtit).',
        'Áp dụng hệ thức bất biến <code>H = N + G</code>: vì <code>N₁ = N₂ = 2000</code> nên hiệu liên kết hiđro chỉ còn phụ thuộc vào hiệu số Guanin: <code>H₁ − H₂ = G₁ − G₂</code>!',
        'Tính <code>G₁</code> từ <code>%G₁ = 64% ÷ 2 = 32%</code> và tính <code>G₂</code> từ <code>A₂ + G₂ = 1000</code>.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc bất biến so sánh:</b> Khi hai đoạn ADN có cùng số cặp bazơ <code>N/2 = 1000</code>, mỗi lần thay một cặp <code>A=T</code> (2 nối) bằng một cặp <code>G≡X</code> (3 nối) thì tổng liên kết hiđro tăng đúng <code>+1</code>.</p><ol><li><b>Bước 1:</b> <code>H₁ − H₂ = (N + G₁) − (N + G₂) = G₁ − G₂</code>.</li><li><b>Bước 2:</b> Tìm <code>G₁</code> và <code>G₂</code> trên tổng <code>N = 2000</code> nuclêôtit để ra ngay kết quả.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính tổng số nuclêôtit chung N của mỗi mẫu ADN):</b></p><div class="math-block">N = 2 × <span class="m-frac"><span class="num">3400</span><span class="den">3,4</span></span> = 2000 nuclêôtit &nbsp;(1000 cặp nuclêôtit)</div><p><b>Bước 2 (Tính số nuclêôtit loại G ở từng mẫu):</b></p><p>• Ở mẫu <code>ADN-I</code>: vì <code>%G₁ = %X₁</code> và <code>%G₁ + %X₁ = 64%</code> nên <code>%G₁ = 32%</code>, suy ra <code>G₁ = 32% × 2000 = 640</code>.</p><p>• Ở mẫu <code>ADN-II</code>: vì <code>A₂ + G₂ = N ÷ 2 = 1000</code> nên <code>G₂ = 1000 − 560 = 440</code>.</p><p><b>Bước 3 (Tính hiệu số liên kết hiđro ΔH):</b></p><div class="math-block">ΔH = H₁ − H₂ = (N + G₁) − (N + G₂) = G₁ − G₂ = 640 − 440 = 200 liên kết</div>`,
      secondWayHtml: `<p><b>Cách 2 (Tính tường minh H₁ và H₂ rồi trừ):</b> Mẫu <code>ADN-I</code> có <code>G₁ = 640, A₁ = 1000 − 640 = 360 ⇒ H₁ = 2(360) + 3(640) = 720 + 1920 = 2640</code> liên kết. Mẫu <code>ADN-II</code> có <code>A₂ = 560, G₂ = 440 ⇒ H₂ = 2(560) + 3(440) = 1120 + 1320 = 2440</code> liên kết. Hiệu số là <code>2640 − 2440 = 200</code> liên kết hiđro (đồng thời giải thích vì sao vi khuẩn ưa nhiệt có ADN giàu <code>G–X</code> bền nhiệt hơn hẳn).</p>`,
      finalAnswerHtml: 'Mẫu <code>ADN-I</code> có nhiều hơn mẫu <code>ADN-II</code> đúng <code>ΔH = 200</code> liên kết hiđro.',
      answerCalcHtml: '<code>N = 2000; G₁ = 0,32 × 2000 = 640; G₂ = 1000 − 560 = 440 ⇒ ΔH = 640 − 440 = 200</code>.',
      answerVerifyHtml: '<code>H₁ = 2640</code> và <code>H₂ = 2440</code>; hiệu <code>2640 − 2440 = 200</code> khớp đúng hiệu số cặp <code>G≡X</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Quên chia đôi %G + %X = 64%</div><p>Đề cho tổng <code>%G + %X = 64%</code> (chỉ tiêu GC-content rất phổ biến trong sinh học phân tử quốc tế). Nếu đọc lướt tưởng <code>%G = 64%</code> sẽ ra <code>G₁ = 1280 &gt; 1000</code> (vô lý vì <code>%G</code> trên ADN mạch kép không bao giờ đạt tới <code>50%</code>).</p>`
    }
  },

  /* ========================================================================
     CHUYÊN ĐỀ 103: THÍ NGHIỆM MENDEL, LAI MỘT CẶP TÍNH TRẠNG & LAI PHÂN TÍCH
     ======================================================================== */
  {
    id: 103,
    grade: 1,
    domain: 'gen',
    curriculumRank: 3,
    traditions: ['vn', 'uk_eu'],
    topic: 'Dạng 3: Quy Luật Phân Ly Mendel, Trội Không Hoàn Toàn & Kiểm Định Độ Thuần Chủng',
    shortTitle: 'Thí Nghiệm Mendel, Lai Một Cặp Tính Trạng & Phép Lai Phân Tích',
    title: 'Xác Suất Chọn Được Cây Hoa Đỏ Thuần Chủng Trong Nhóm Cây Hoa Đỏ Đời F₂',
    exam: 'Biology Challenge (RSB) & KHTN Di Truyền Học Cơ Bản',
    stars: 3,
    vizId: 'bio_103_mendel1',
    vizTitle: 'Khung Punnett Tương Tác & Biểu Đồ Phân Ly Kiểu Gen – Kiểu Hình Mendel',
    vizGuideHtml: 'Chọn kiểu gen bố mẹ <code>P</code> hoặc kéo tỉ lệ giao tử để quan sát bảng Punnett <code>2×2</code> và tỉ lệ kiểu gen trong nhóm kiểu hình trội.',
    answerUnit: '',
    answerPlaceholder: 'Nhập xác suất dưới dạng phân số tối giản a/b...',
    acceptedAnswers: ['1/3'],
    statementHtml: `<p>Ở cây đậu Hà Lan (*Pisum sativum*), alen <code>A</code> quy định hoa đỏ trội hoàn toàn so với alen <code>a</code> quy định hoa trắng. Trong thí nghiệm lai một cặp tính trạng của Gregor Mendel, ông cho cây hoa đỏ thuần chủng (<code>AA</code>) giao phấn với cây hoa trắng (<code>aa</code>) thu được <code>F₁</code> đồng loạt hoa đỏ, sau đó cho các cây <code>F₁</code> tự thụ phấn thu được đời <code>F₂</code>. Một nhà chọn giống chọn ngẫu nhiên <code>1</code> cây có kiểu hình <b>hoa đỏ</b> ở đời <code>F₂</code> để nhân giống.</p><p>Tính xác suất (nhập dưới dạng phân số tối giản <code>a/b</code>) để cây hoa đỏ được chọn ở <code>F₂</code> mang kiểu gen thuần chủng <code>AA</code>.</p>`,
    hints: [
      'Viết sơ đồ lai từ <code>P: AA × aa → F₁: 100% Aa</code> rồi lập khung Punnett cho <code>F₁ × F₁ (Aa × Aa)</code>.',
      'Ở toàn bộ đời <code>F₂</code>, tỉ lệ kiểu gen là <code>1 AA : 2 Aa : 1 aa</code>, trong đó cây hoa trắng <code>aa</code> đã bị loại khỏi không gian chọn mẫu!',
      'Trong nhóm chỉ gồm các cây <b>hoa đỏ</b> (<code>1 AA : 2 Aa</code>, tổng cộng <code>3</code> phần bằng nhau), hãy tính phần chiếm bởi <code>AA</code>.'
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất xác suất có điều kiện trong Di truyền học:</b> Câu hỏi không hỏi "chọn ngẫu nhiên 1 cây bất kỳ của cả vườn <code>F₂</code>" (không gian mẫu <code>4</code> ô Punnett), mà đã biết chắc cây đó có kiểu hình <b>hoa đỏ</b> (thu hẹp không gian mẫu về đúng <code>3</code> ô hoa đỏ).</p><ol><li><b>Bước mở khóa 1:</b> Phép lai <code>Aa × Aa</code> cho <code>4</code> tổ hợp đồng khả năng: <code>1 AA</code> (đỏ), <code>2 Aa</code> (đỏ), <code>1 aa</code> (trắng).</li><li><b>Bước mở khóa 2:</b> Thu hẹp về tập hợp cây hoa đỏ <code>{1 AA, 2 Aa}</code> sẽ cho ngay tỉ lệ đồng hợp trội là <code>1 ÷ (1 + 2)</code>.</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Khung Punnett thu hẹp ★',
        title: 'Phân tích không gian mẫu có điều kiện trên nhóm kiểu hình trội F₂',
        bodyHtml: `<p><b>Bước 1 (Thiết lập sơ đồ lai từ P đến F₂):</b></p><p>• <code>P</code> thuần chủng: <code>AA</code> (hoa đỏ) × <code>aa</code> (hoa trắng) → <code>F₁: 100% Aa</code> (hoa đỏ).</p><p>• <code>F₁</code> tự thụ phấn: <code>Aa × Aa</code> cho giao tử mỗi bên <code>(1/2 A : 1/2 a)</code>, thu được tỉ lệ kiểu gen ở <code>F₂</code>:</p><div class="math-block">F₂ : <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> AA (đỏ) : <span class="m-frac"><span class="num">2</span><span class="den">4</span></span> Aa (đỏ) : <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> aa (trắng)</div><p><b>Bước 2 (Tính xác suất có điều kiện trong nhóm hoa đỏ):</b> Tổng tỉ lệ cây hoa đỏ ở <code>F₂</code> là <code>1/4 + 2/4 = 3/4</code>. Trong số các cây hoa đỏ này, cây thuần chủng <code>AA</code> chiếm:</p><div class="math-block">P(AA | Hoa đỏ) = <span class="m-frac"><span class="num">1/4</span><span class="den">3/4</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">3</span></span></div>`
      },
      {
        tab: 'Cách 2: Đối chứng tự thụ phấn F₃',
        title: 'Kiểm nghiệm bằng thí nghiệm F₃ thực tế của chính Mendel',
        bodyHtml: `<p><b>Bước 1 (Góc nhìn lịch sử thí nghiệm Mendel):</b> Để kiểm tra giả thuyết kiểu gen <code>1 AA : 2 Aa</code> ẩn sau kiểu hình hoa đỏ <code>F₂</code>, Mendel đã lấy hạt của từng cây trội <code>F₂</code> gieo riêng thành từng luống <code>F₃</code>.</p><p><b>Bước 2 (Đối chiếu tỉ lệ luống thuần chủng):</b> Kết quả thực nghiệm của Mendel cho thấy cứ <code>3</code> cây trội ở <code>F₂</code> thì chỉ có đúng <code>1</code> cây cho đời <code>F₃</code> đồng tính <code>100%</code> trội (tức cây <code>AA</code>), còn <code>2</code> cây cho đời <code>F₃</code> phân tính <code>3 đỏ : 1 trắng</code> (tức cây <code>Aa</code>). Do đó xác suất cây hoa đỏ <code>F₂</code> thuần chủng là <code>1/3</code>.</p>`
      }
    ],
    finalAnswerHtml: 'Xác suất cây hoa đỏ được chọn ở <code>F₂</code> mang kiểu gen thuần chủng <code>AA</code> là <code>1/3</code>.',
    answerCalcHtml: '<code>P(AA | A–) = (1/4) ÷ (1/4 + 2/4) = 1/3</code>.',
    answerVerifyHtml: 'Trong nhóm cây hoa đỏ <code>F₂</code>: <code>P(AA) = 1/3</code> và <code>P(Aa) = 2/3</code>; cộng lại đúng bằng <code>1/3 + 2/3 = 1</code>.',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Đây là chiếc bẫy kinh điển nhất mọi kỳ thi Sinh học (từ lớp 7 tới tận Phả hệ lớp 9 &amp; lớp 12): viết nhầm đáp án <code>1/4</code>! Nhớ kỹ: <code>1/4</code> là tỉ lệ <code>AA</code> trên <b>toàn bộ F₂</b> (kể cả hoa trắng), còn khi đã biết cá thể mang kiểu hình trội (hoa đỏ / da bình thường) thì tỉ lệ bắt buộc là <code>1/3 AA : 2/3 Aa</code>!</p>`,
    mindsetHtml: `<p><b>Mở rộng trực tiếp lên Phả hệ người (Cấp 2):</b> Khi bố và mẹ đều bình thường nhưng sinh ra một người con mắc bệnh lặn <code>aa</code>, bố mẹ chắc chắn là <code>Aa × Aa</code>; lúc đó một người anh/chị bình thường của đứa trẻ bệnh sẽ có xác suất mang gen bệnh <code>Aa</code> là <code>2/3</code> và thuần chủng <code>AA</code> là <code>1/3</code>!</p>`,

    exam2: {
      title: 'Phép Lai Phân Tích Kiểm Định Độ Thuần Chủng Lô Hạt Giống Cà Chua',
      exam: 'Vanda Science & Đề Tuyển Chọn HSG KHTN',
      twistSummary: 'Vận dụng phép lai phân tích (lai với đồng hợp lặn aa) trên một tập hợp giống hỗn hợp gồm cả AA và Aa thông qua tần số giao tử chung.',
      answerUnit: '%',
      answerPlaceholder: 'Nhập tỉ lệ % cây quả vàng ở Fₐ...',
      acceptedAnswers: ['20'],
      statementHtml: `<p>Ở cây cà chua, alen <code>A</code> quy định quả đỏ trội hoàn toàn so với alen <code>a</code> quy định quả vàng. Một trạm giống nông nghiệp nhập về một lô cây cà chua quả đỏ chưa đồng nhất, trong đó <code>60%</code> số cây có kiểu gen thuần chủng <code>AA</code> và <code>40%</code> số cây có kiểu gen dị hợp <code>Aa</code>. Để kiểm định chất lượng giống, kỹ thuật viên đem toàn bộ các cây quả đỏ trong lô này giao phấn với các cây cà chua quả vàng (<code>aa</code> — phép lai phân tích), giả sử sức sống và số hạt tạo ra của mỗi cây là ngang nhau.</p><p>Tính tỉ lệ phần trăm (<code>%</code>) số cây con cho kiểu hình <b>quả vàng</b> ở đời con lai phân tích <code>F<sub>a</sub></code>.</p>`,
      hints: [
        'Cây quả vàng đem lai phân tích có kiểu gen <code>aa</code> nên chỉ tạo duy nhất <code>100%</code> giao tử lặn <code>a</code>.',
        'Vì một bên chỉ cho giao tử <code>a</code>, tỉ lệ kiểu hình ở đời con <code>F<sub>a</sub></code> bằng đúng tỉ lệ các loại giao tử do lô cây quả đỏ tạo ra!',
        'Cây <code>AA</code> (chiếm <code>60%</code>) không tạo giao tử <code>a</code>; cây <code>Aa</code> (chiếm <code>40%</code>) tạo <code>1/2</code> giao tử <code>a</code>. Tính tổng tỉ lệ giao tử <code>a</code> của lô quả đỏ.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc ý nghĩa phép lai phân tích:</b> Lai phân tích là "tấm gương soi giao tử" vì cơ thể đồng hợp lặn <code>aa</code> chỉ đóng góp alen lặn <code>a</code> không che lấp bất kỳ alen nào của bên cần kiểm tra.</p><ol><li><b>Bước 1:</b> Tính tần số giao tử <code>A</code> và <code>a</code> chung của nhóm cây quả đỏ đem lai.</li><li><b>Bước 2:</b> Ghép với <code>100%</code> giao tử <code>a</code> từ cây quả vàng để suy ra ngay tỉ lệ cây quả vàng <code>aa</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính tỉ lệ giao tử chung của lô cây quả đỏ):</b></p><p>• Nhóm <code>60% AA</code> chỉ sinh ra giao tử <code>A</code> (đóng góp <code>60% A</code> và <code>0% a</code>).</p><p>• Nhóm <code>40% Aa</code> giảm phân cho <code>1/2 A : 1/2 a</code> (đóng góp <code>20% A</code> và <code>20% a</code>).</p><div class="math-block">Giao tử lô quả đỏ : 80% A : 20% a</div><p><b>Bước 2 (Kết hợp với giao tử của cây quả vàng aa):</b> Cây <code>aa</code> cho <code>100%</code> giao tử <code>a</code>, nên đời lai phân tích <code>F<sub>a</sub></code> thu được <code>80% Aa</code> (quả đỏ) và <code>20% aa</code> (quả vàng).</p>`,
      secondWayHtml: `<p><b>Cách 2 (Tách riêng 2 phép lai thành phần):</b> Có <code>60%</code> số phép lai là <code>AA × aa → 100% Aa</code> (<code>0%</code> quả vàng) và <code>40%</code> số phép lai là <code>Aa × aa → 50% Aa : 50% aa</code>. Cộng gộp có trọng số tỉ lệ cây quả vàng: <code>60% × 0% + 40% × 50% = 20%</code>.</p>`,
      finalAnswerHtml: 'Tỉ lệ cây con quả vàng thu được ở đời lai phân tích <code>F<sub>a</sub></code> là <code>20%</code>.',
      answerCalcHtml: '<code>%aa = 60% × 0 + 40% × (1/2) = 20%</code>.',
      answerVerifyHtml: 'Tỉ lệ quả đỏ <code>Aa</code> là <code>60% × 1 + 40% × 0,5 = 80%</code>; tổng <code>80% + 20% = 100%</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Nhầm lai phân tích với tự thụ phấn</div><p>Nếu đọc vội tưởng cho lô cây tự thụ phấn sẽ tính nhầm <code>40% × (1/4) = 10%</code>! Hãy phân biệt rõ: tự thụ phấn <code>Aa × Aa</code> cho <code>1/4 aa</code>, còn <b>lai phân tích</b> <code>Aa × aa</code> cho tới <code>1/2 aa</code> (nhạy gấp đôi trong việc phát hiện alen lặn tạp nhiễm).</p>`
    },

    exam3: {
      title: 'Di Truyền Trội Không Hoàn Toàn Ở Cây Hoa Phấn (Mirabilis jalapa)',
      exam: 'Biology Challenge & KHTN Nâng Cao',
      twistSummary: 'Mở rộng khỏi trội hoàn toàn của Mendel: khi dị hợp tử Aa biểu hiện kiểu hình trung gian (hoa hồng), tỉ lệ kiểu hình trùng khít 1:2:1 với tỉ lệ kiểu gen.',
      answerUnit: 'cây',
      answerPlaceholder: 'Nhập số cây hoa hồng dự kiến thu được...',
      acceptedAnswers: ['160'],
      statementHtml: `<p>Ở loài hoa phấn (*Mirabilis jalapa*), màu sắc cánh hoa do một gen có hai alen quy định theo cơ chế <b>trội không hoàn toàn</b>: kiểu gen đồng hợp <code>AA</code> quy định hoa đỏ, đồng hợp <code>aa</code> quy định hoa trắng, còn kiểu gen dị hợp <code>Aa</code> tạo lượng sắc tố trung bình nên biểu hiện kiểu hình <b>hoa hồng</b>. Người ta cho hai cây hoa hồng giao phấn với nhau và thu hoạch hạt gieo được tổng cộng <code>320</code> cây con sống sót trưởng thành ở đời sau.</p><p>Hỏi theo lý thuyết xác suất di truyền, trong số <code>320</code> cây con đó có bao nhiêu cây cho kiểu hình <b>hoa hồng</b>?</p>`,
      hints: [
        'Cây hoa hồng có kiểu gen duy nhất là dị hợp tử <code>Aa</code>, nên phép lai của đề bài là <code>Aa × Aa</code>.',
        'Ở phép lai <code>Aa × Aa</code>, tỉ lệ kiểu gen luôn là <code>1/4 AA : 2/4 Aa : 1/4 aa</code>.',
        'Do trội không hoàn toàn, chỉ các cá thể mang kiểu gen <code>Aa</code> (chiếm <code>2/4 = 1/2</code>) mới nở hoa màu hồng.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc hóa sinh sắc tố:</b> Ở hiện tượng trội không hoàn toàn, một bản sao alen chức năng <code>A</code> trong kiểu gen <code>Aa</code> chỉ tổng hợp được khoảng một nửa lượng enzyme tạo sắc tố đỏ so với <code>AA</code>, khiến màu hoa phai thành màu hồng. Nhờ đó nhìn màu hoa biết ngay chính xác kiểu gen!</p><ol><li><b>Bước 1:</b> Xác định phép lai <code>P: Aa (hồng) × Aa (hồng)</code>.</li><li><b>Bước 2:</b> Nhân tỉ lệ <code>Aa = 1/2</code> với tổng cỡ mẫu <code>320</code> cây.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Viết sơ đồ lai hai cây hoa hồng):</b></p><p>• <code>P</code>: Hoa hồng (<code>Aa</code>) × Hoa hồng (<code>Aa</code>), mỗi bên tạo giao tử <code>1/2 A : 1/2 a</code>.</p><p>• Đời con phân ly theo tỉ lệ:</p><div class="math-block"><span class="m-frac"><span class="num">1</span><span class="den">4</span></span> AA (hoa đỏ) : <span class="m-frac"><span class="num">2</span><span class="den">4</span></span> Aa (hoa hồng) : <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> aa (hoa trắng)</div><p><b>Bước 2 (Tính số lượng cây hoa hồng trên tổng 320 cây):</b></p><div class="math-block">N<sub>hồng</sub> = <span class="m-frac"><span class="num">2</span><span class="den">4</span></span> × 320 = 160 cây</div>`,
      secondWayHtml: `<p><b>Cách 2 (Xác suất tổ hợp giao tử trái dấu):</b> Để hợp tử có kiểu gen <code>Aa</code> (hoa hồng), có 2 trường hợp xung khắc: bố cho <code>A</code> (<code>1/2</code>) kết hợp mẹ cho <code>a</code> (<code>1/2</code>), hoặc bố cho <code>a</code> (<code>1/2</code>) kết hợp mẹ cho <code>A</code> (<code>1/2</code>). Tổng xác suất là <code>1/4 + 1/4 = 1/2</code>, nhân với <code>320</code> cây được <code>160</code> cây.</p>`,
      finalAnswerHtml: 'Số lượng cây hoa hồng dự kiến thu được ở đời con là <code>160 cây</code>.',
      answerCalcHtml: '<code>(2 ÷ 4) × 320 = 0,5 × 320 = 160 cây</code>.',
      answerVerifyHtml: 'Đời con gồm <code>80</code> cây hoa đỏ (<code>AA</code>) + <code>160</code> cây hoa hồng (<code>Aa</code>) + <code>80</code> cây hoa trắng (<code>aa</code>) = <code>320</code> cây (tỉ lệ <code>1 : 2 : 1</code>).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Áp máy móc tỉ lệ 3 : 1 của trội hoàn toàn</div><p>Học sinh quen tay với tỉ lệ <code>3 : 1</code> của Mendel rất dễ nhân nhầm <code>(3/4) × 320 = 240</code> cây! Khi đề bài nêu rõ kiểu hình trung gian (trội không hoàn toàn), không cần phép lai phân tích để nhận diện cây giống thuần chủng vì cây hoa đỏ <code>AA</code> đã tự tách riêng khỏi cây hoa hồng <code>Aa</code>.</p>`
    },

    exam4: {
      title: 'Tự Thụ Phấn Qua Hai Thế Hệ Kèm Chọn Lọc Loại Bỏ Kiểu Hình Lặn Ở F₂',
      exam: 'Đề Nguồn Vào 10 Chuyên Cơ Bản & IJSO Junior',
      twistSummary: 'Kết hợp chọn lọc nhân tạo (loại bỏ toàn bộ cây thân thấp aa ở F₂) với bắt buộc tự thụ phấn tiếp sang F₃ — bước cầu nối lên Di truyền học quần thể.',
      answerUnit: '',
      answerPlaceholder: 'Nhập tỉ lệ cây thân thấp F₃ (phân số tối giản a/b)...',
      acceptedAnswers: ['1/6'],
      statementHtml: `<p>Ở cây lúa, alen <code>A</code> quy định thân cao trội hoàn toàn so với alen <code>a</code> quy định thân thấp. Xuất phát từ thế hệ <code>F₁</code> gồm <code>100%</code> các cây lúa thân cao dị hợp (<code>Aa</code>), người ta cho tự thụ phấn bắt buộc để thu hạt gieo thành thế hệ <code>F₂</code>. Khi các cây <code>F₂</code> sinh trưởng, nhà chọn giống nhổ bỏ toàn bộ các cây thân thấp, chỉ giữ lại các cây <b>thân cao</b> ở <code>F₂</code> và tiếp tục cho từng cây này <b>tự thụ phấn</b> nghiêm ngặt để thu được thế hệ <code>F₃</code> (giả sử các cây thân cao <code>F₂</code> có sức sinh sản như nhau).</p><p>Tính tỉ lệ cây lúa có kiểu hình <b>thân thấp</b> (<code>aa</code>) xuất hiện trở lại ở thế hệ <code>F₃</code> (nhập dưới dạng phân số tối giản <code>a/b</code>).</p>`,
      hints: [
        'Từ <code>F₁: 100% Aa</code> tự thụ phấn, đời <code>F₂</code> trước khi chọn lọc có cấu trúc <code>1/4 AA : 2/4 Aa : 1/4 aa</code>.',
        'Sau khi nhổ bỏ toàn bộ <code>1/4 aa</code>, hãy chuẩn hóa lại tỉ lệ kiểu gen trong nhóm cây thân cao <code>F₂</code> còn giữ lại (tổng hai nhóm <code>AA</code> và <code>Aa</code> phải bằng <code>1</code>!).',
        'Khi tự thụ phấn, cây <code>AA</code> không sinh ra cây thân thấp, chỉ có nhóm cây <code>Aa</code> sinh ra <code>1/4</code> đời con mang kiểu gen <code>aa</code>.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc cơ chế chọn lọc giống tự thụ phấn:</b> Nhổ bỏ cây thân thấp <code>aa</code> ở <code>F₂</code> chưa thể làm sạch hoàn toàn alen lặn <code>a</code>, bởi alen <code>a</code> vẫn ẩn nấp bên trong các cây thân cao dị hợp <code>Aa</code>.</p><ol><li><b>Bước 1 (Chuẩn hóa sau chọn lọc):</b> Bỏ <code>1/4 aa</code> khỏi <code>(1/4 AA : 2/4 Aa : 1/4 aa)</code> thì quần thể giống <code>F₂</code> được chọn có cấu trúc mới là <code>1/3 AA : 2/3 Aa</code>.</li><li><b>Bước 2 (Tự thụ phấn sang F₃):</b> Chỉ phần <code>2/3 Aa</code> tự thụ phấn mới đóng góp <code>(2/3) × (1/4)</code> cây thân thấp <code>aa</code> ở <code>F₃</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Xác định cấu trúc di truyền của nhóm thân cao F₂ sau chọn lọc):</b></p><p><code>F₁ (Aa)</code> tự thụ phấn cho <code>F₂</code> gồm <code>1/4 AA : 2/4 Aa : 1/4 aa</code>. Sau khi loại bỏ toàn bộ <code>1/4 aa</code> (thân thấp), nhóm cây thân cao <code>F₂</code> giữ lại làm giống gồm:</p><div class="math-block">F₂ (giữ lại) : <span class="m-frac"><span class="num">1</span><span class="den">3</span></span> AA + <span class="m-frac"><span class="num">2</span><span class="den">3</span></span> Aa = 1</div><p><b>Bước 2 (Cho nhóm F₂ đã chọn lọc tự thụ phấn sang F₃):</b></p><p>• Nhóm <code>1/3 AA</code> tự thụ phấn cho <code>1/3 AA</code> (<code>0</code> thân thấp).</p><p>• Nhóm <code>2/3 Aa</code> tự thụ phấn (<code>Aa × Aa</code>) sinh ra <code>1/4</code> số con là <code>aa</code>.</p><div class="math-block">Tỉ lệ thân thấp (aa) ở F₃ = <span class="m-frac"><span class="num">2</span><span class="den">3</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> = <span class="m-frac"><span class="num">2</span><span class="den">12</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">6</span></span></div>`,
      secondWayHtml: `<p><b>Cách 2 (Tính đủ 3 kiểu gen ở F₃ để kiểm chứng tổng bằng 1):</b> Ở <code>F₃</code>, tỉ lệ <code>AA = 1/3 + (2/3)×(1/4) = 1/3 + 1/6 = 3/6 = 1/2</code>; tỉ lệ <code>Aa = (2/3)×(2/4) = 2/6 = 1/3</code>; tỉ lệ <code>aa = (2/3)×(1/4) = 1/6</code>. Tổng <code>1/2 + 1/3 + 1/6 = 1</code>, suy ra tỉ lệ cây thân thấp đúng bằng <code>1/6</code>.</p>`,
      finalAnswerHtml: 'Tỉ lệ cây lúa thân thấp (<code>aa</code>) xuất hiện ở thế hệ <code>F₃</code> là <code>1/6</code>.',
      answerCalcHtml: '<code>F₂ chọn lọc: 1/3 AA : 2/3 Aa ⇒ aa(F₃) = (2/3) × (1/4) = 1/6</code>.',
      answerVerifyHtml: 'Tỉ lệ thân cao ở <code>F₃</code> là <code>AA + Aa = 1/2 + 1/3 = 5/6</code>; cộng với thân thấp <code>1/6</code> đúng bằng <code>6/6 = 1</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Hai cái bẫy chết người (Quên chuẩn hóa 2/3 &amp; Nhầm tự thụ với giao phấn ngẫu nhiên)</div><p>(1) Nếu quên chuẩn hóa sau khi nhổ bỏ <code>aa</code> mà giữ nguyên hệ số <code>2/4 Aa</code> thì tính nhầm ra <code>(2/4)×(1/4) = 1/8</code>. (2) Nếu đọc nhầm "tự thụ phấn" thành "giao phấn ngẫu nhiên" (tần số giao tử <code>a = 1/3 ⇒ aa = 1/9</code>) cũng sai! Đọc thật kỹ phương thức sinh sản ở từng thế hệ.</p>`
    }
  },

  /* ========================================================================
     CHUYÊN ĐỀ 104: KHÍ KHỔNG, THOÁT HƠI NƯỚC & CÂN BẰNG KHÍ QUANG HỢP – HÔ HẤP
     ======================================================================== */
  {
    id: 104,
    grade: 1,
    domain: 'plant',
    curriculumRank: 4,
    traditions: ['asia', 'uk_eu'],
    topic: 'Dạng 4: Cơ Chế Đóng Mở Khí Khổng, Thoát Hơi Nước Hai Con Đường & Cân Bằng Quang Hợp – Hô Hấp',
    shortTitle: 'Đóng Mở Khí Khổng, Thoát Hơi Nước & Cân Bằng Khí Quang Hợp – Hô Hấp',
    title: 'Tính Lượng Khí Ôxi Tích Lũy Ròng Của Bình Rong Thủy Sinh Qua Chu Kỳ Chiếu Sáng 24 Giờ',
    exam: 'IJSO Junior & Australian Science Olympiads (ASOE Jr)',
    stars: 3,
    vizId: 'bio_104_photosyn',
    vizTitle: 'Mô Hình Tế Bào Hạt Đậu Khí Khổng & Đồ Thị Trao Đổi Khí Quang Hợp – Hô Hấp',
    vizGuideHtml: 'Kéo thanh trượt cường độ ánh sáng để quan sát độ mở khí khổng, điểm bù ánh sáng và cán cân trao đổi khí <code>O₂</code> / <code>CO₂</code> thực.',
    answerUnit: 'mL',
    answerPlaceholder: 'Nhập thể tích O₂ tích lũy ròng sau 24 giờ (mL)...',
    acceptedAnswers: ['96'],
    statementHtml: `<p>Để đo cường độ quang hợp và hô hấp của cây rong đuôi chó (*Hydrilla verticillata*), học sinh đặt một cành rong tươi vào bình thủy tinh kín chứa nước giàu bicacbonat ở nhiệt độ ổn định <code>25 °C</code>. Khi chiếu sáng liên tục ở cường độ chuẩn, cảm biến ghi nhận lượng khí <code>O₂</code> trong bình <b>tăng thêm ròng</b> <code>18 mL</code> sau mỗi giờ (cường độ quang hợp thực <code>P<sub>thực</sub> = 18 mL/giờ</code>). Khi bọc kín bình bằng túi đen hoàn toàn chắn sáng ở cùng nhiệt độ <code>25 °C</code>, lượng khí <code>O₂</code> trong bình <b>giảm đi</b> <code>6 mL</code> sau mỗi giờ do hô hấp tế bào (<code>R = 6 mL/giờ</code>). Giả sử cường độ hô hấp của cành rong ngoài sáng bằng trong tối.</p><p>Tính tổng lượng khí <code>O₂</code> tích lũy ròng (theo đơn vị <code>mL</code>) trong bình sau một chu kỳ ngày đêm <code>24 giờ</code> gồm <code>10 giờ</code> chiếu sáng chuẩn và <code>14 giờ</code> để trong tối hoàn toàn.</p>`,
    hints: [
      'Chú ý bản chất của số liệu đo ngoài sáng: con số tăng thêm <code>+18 mL/giờ</code> ngoài sáng ĐÃ LÀ hiệu số sau khi trừ đi lượng <code>O₂</code> mà cây tự tiêu thụ cho hô hấp trong lúc chiếu sáng!',
      'Trong <code>10 giờ</code> chiếu sáng, mỗi giờ bình tăng ròng <code>+18 mL O₂</code>; trong <code>14 giờ</code> tối, cây không quang hợp và mỗi giờ tiêu thụ <code>6 mL O₂</code>.',
      'Hoặc kiểm chứng theo Cách 2: tính quang hợp tổng (<code>P<sub>tổng</sub> = P<sub>thực</sub> + R = 24 mL/giờ</code>) nhân với <code>10 giờ</code> sáng, rồi trừ đi hô hấp diễn ra suốt cả <code>24 giờ</code>.'
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất sinh lý đo trao đổi khí:</b> Mọi thiết bị đo bên ngoài lá cây lúc chiếu sáng chỉ thu nhận được dòng khí <i>thoát ra ròng</i> (Quang hợp thực <code>P<sub>thực</sub> = P<sub>tổng</sub> − R</code>), bởi một phần <code>O₂</code> sinh ra từ lục lạp đã được ti thể tiêu thụ ngay bên trong tế bào.</p><ol><li><b>Bước mở khóa 1:</b> Trong <code>10 giờ</code> sáng, lượng <code>O₂</code> ròng thu được là <code>10 × 18 mL</code>.</li><li><b>Bước mở khóa 2:</b> Trong <code>14 giờ</code> tối, chỉ có hô hấp lấy đi <code>14 × 6 mL</code>. Lấy phần dương trừ phần âm ra lượng tích lũy ròng 24 giờ.</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Cộng đại số Sáng + Tối ★',
        title: 'Tính trực tiếp từ biến thiên ròng giai đoạn sáng và giai đoạn tối',
        bodyHtml: `<p><b>Bước 1 (Giai đoạn 10 giờ chiếu sáng):</b> Vì <code>P<sub>thực</sub> = +18 mL O₂/giờ</code> đã bao gồm cả hô hấp ngoài sáng nên lượng <code>O₂</code> tăng ròng sau <code>10 giờ</code> sáng là:</p><div class="math-block">ΔV<sub>sáng</sub> = 10 × 18 = +180 mL</div><p><b>Bước 2 (Giai đoạn 14 giờ tối hoàn toàn):</b> Quang hợp dừng hẳn (<code>P<sub>tổng</sub> = 0</code>), cây chỉ hô hấp tiêu thụ <code>R = 6 mL O₂/giờ</code>:</p><div class="math-block">ΔV<sub>tối</sub> = −14 × 6 = −84 mL</div><p><b>Bước 3 (Cộng cân bằng trọn 24 giờ):</b></p><div class="math-block">ΔV<sub>24h</sub> = 180 − 84 = 96 mL</div>`
      },
      {
        tab: 'Cách 2: Quang hợp tổng − Hô hấp 24h',
        title: 'Khôi phục cường độ quang hợp tổng của lục lạp (Quang hợp thực + Hô hấp)',
        bodyHtml: `<p><b>Bước 1 (Tính cường độ quang hợp tổng thực sự của lục lạp khi chiếu sáng):</b></p><div class="math-block">P<sub>tổng</sub> = P<sub>thực</sub> + R = 18 + 6 = 24 mL O₂/giờ</div><p><b>Bước 2 (Tính tổng O₂ lục lạp tạo ra và tổng O₂ ti thể tiêu thụ trong 24 giờ):</b> Lục lạp chỉ hoạt động trong <code>10 giờ</code> sáng tạo ra <code>10 × 24 = 240 mL O₂</code>, trong khi ti thể hô hấp liên tục suốt <code>24 giờ</code> tiêu thụ <code>24 × 6 = 144 mL O₂</code>.</p><div class="math-block">ΔV<sub>24h</sub> = 240 − 144 = 96 mL</div>`
      }
    ],
    finalAnswerHtml: 'Lượng khí <code>O₂</code> tích lũy ròng của bình rong sau 24 giờ là <code>96 mL</code>.',
    answerCalcHtml: '<code>ΔV = 10 × 18 − 14 × 6 = 180 − 84 = 96 mL</code> (hoặc <code>10 × 24 − 24 × 6 = 96 mL</code>).',
    answerVerifyHtml: 'Hai cách tính độc lập (theo dòng ròng từng pha và theo tổng lục lạp trừ tổng ti thể) đều cho chính xác <code>96 mL</code>.',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Bẫy trừ kép hô hấp: rất nhiều học sinh lấy <code>10 × 18</code> rồi lại trừ đi <code>24 × 6 = 144</code> ra <code>36 mL</code> (tức đã trừ hô hấp trong <code>10 giờ</code> sáng tới <b>2 lần</b>!), hoặc ngược lại quên cộng <code>R</code> khi đề bài hỏi lượng <code>O₂</code> tổng cộng do quang hợp tạo ra.</p>`,
    mindsetHtml: `<p><b>Mở rộng lên Sinh thái Nông nghiệp:</b> Cây xanh chỉ có thể sinh trưởng tích lũy sinh khối dương khi tổng quang hợp thực ban ngày lớn hơn lượng chất hữu cơ tiêu hao do hô hấp ban đêm (<code>ΔV<sub>24h</sub> &gt; 0</code>). Ở nhà kính đêm nóng bức, người ta hạ nhiệt độ ban đêm để giảm <code>R</code>, giúp tăng năng suất củ quả!</p>`,

    exam2: {
      title: 'Thí Nghiệm Bôi Vaseline Hai Mặt Lá & Tốc Độ Thoát Hơi Nước Qua Khí Khổng',
      exam: 'Biology Challenge (RSB) & Vanda Science',
      twistSummary: 'Tách riêng hai con đường thoát hơi nước ở lá (qua khí khổng và qua tầng cutin) bằng kỹ thuật bôi vaseline chọn lọc từng mặt lá.',
      answerUnit: 'mg/(cm²·giờ)',
      answerPlaceholder: 'Nhập tốc độ thoát hơi nước qua khí khổng...',
      acceptedAnswers: ['16'],
      statementHtml: `<p>Trên lá của một loài cây thân gỗ, kính hiển vi cho thấy mặt trên của lá được phủ lớp cutin và hoàn toàn <b>không có khí khổng</b> (<code>0 khí khổng/mm²</code>), còn mặt dưới của lá có lớp cutin dày tương đương mặt trên kèm theo mật độ khí khổng dày đặc (<code>250 khí khổng/mm²</code>). Học sinh hái hai chiếc lá trưởng thành giống hệt nhau, mỗi mặt lá có diện tích <code>S = 20 cm²</code>, bịt kín cuống lá rồi làm thí nghiệm ở cùng điều kiện thoáng gió trong <code>t = 2 giờ</code>:</p><p>• <b>Lá 1 (bôi kín vaseline ở mặt trên):</b> khối lượng lá giảm đi <code>0,72 g</code>.<br/>• <b>Lá 2 (bôi kín vaseline ở mặt dưới):</b> khối lượng lá chỉ giảm đi <code>0,08 g</code>.</p><p>Biết lớp vaseline ngăn hoàn toàn sự thoát hơi nước tại mặt được bôi, và tốc độ thoát hơi nước riêng qua lớp cutin ở mặt dưới bằng với mặt trên (<code>1 g = 1000 mg</code>).</p><p>Tính tốc độ thoát hơi nước trung bình riêng qua hệ thống <b>khí khổng</b> ở mặt dưới của lá theo đơn vị <code>mg/(cm²·giờ)</code>.</p>`,
      hints: [
        'Đổi khối lượng nước mất đi sang miligam: Lá 1 mất <code>720 mg</code> (qua toàn bộ mặt dưới = khí khổng mặt dưới + cutin mặt dưới); Lá 2 mất <code>80 mg</code> (qua toàn bộ mặt trên = chỉ có cutin mặt trên).',
        'Vì thoát hơi nước qua cutin mặt dưới bằng cutin mặt trên (<code>80 mg</code> trong 2 giờ), hãy trừ phần cutin để tìm lượng nước thoát riêng qua khí khổng mặt dưới.',
        'Chia lượng nước thoát qua khí khổng (<code>mg</code>) cho tích diện tích mặt dưới (<code>20 cm²</code>) và thời gian (<code>2 giờ</code>).'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc thiết kế đối chứng thực nghiệm:</b> Vaseline là hỗn hợp hiđrocacbon kỵ nước bịt kín bề mặt được bôi, biến chiếc lá còn lại thành bộ cảm biến đo riêng mặt đối diện!</p><ol><li><b>Bước 1:</b> Lá 2 khóa mặt dưới nên đo thuần túy dòng thoát qua cutin mặt trên: <code>m<sub>cutin</sub> = 80 mg</code>.</li><li><b>Bước 2:</b> Lá 1 khóa mặt trên nên đo tổng mặt dưới: <code>m<sub>khí khổng</sub> + m<sub>cutin</sub> = 720 mg ⇒ m<sub>khí khổng</sub> = 640 mg</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tách lượng nước thoát riêng qua hệ thống khí khổng trong 2 giờ):</b></p><p>Đổi đơn vị: <code>0,72 g = 720 mg</code> và <code>0,08 g = 80 mg</code>. Vì mặt trên không có khí khổng nên lượng nước thoát qua lớp cutin một mặt lá trong <code>2 giờ</code> là <code>80 mg</code>. Suy ra lượng nước thoát riêng qua khí khổng mặt dưới trong <code>2 giờ</code> là:</p><div class="math-block">m<sub>khí khổng</sub> = 720 − 80 = 640 mg</div><p><b>Bước 2 (Chuẩn hóa theo đơn vị diện tích mặt dưới và thời gian):</b></p><div class="math-block">v<sub>khí khổng</sub> = <span class="m-frac"><span class="num">640</span><span class="den">20 × 2</span></span> = <span class="m-frac"><span class="num">640</span><span class="den">40</span></span> = 16 mg/(cm²·giờ)</div>`,
      secondWayHtml: `<p><b>Cách 2 (Tính cường độ thoát hơi nước từng mặt trước rồi trừ):</b> Cường độ thoát hơi nước tổng ở mặt dưới là <code>720 ÷ (20 × 2) = 18 mg/(cm²·giờ)</code>. Cường độ thoát hơi nước qua tầng cutin (đo từ mặt trên) là <code>80 ÷ (20 × 2) = 2 mg/(cm²·giờ)</code>. Hiệu số cho tốc độ thoát riêng qua khí khổng là <code>18 − 2 = 16 mg/(cm²·giờ)</code> (gấp <code>8</code> lần con đường cutin!).</p>`,
      finalAnswerHtml: 'Tốc độ thoát hơi nước trung bình qua khí khổng ở mặt dưới lá là <code>16 mg/(cm²·giờ)</code>.',
      answerCalcHtml: '<code>(720 − 80) ÷ (20 × 2) = 640 ÷ 40 = 16 mg/(cm²·giờ)</code>.',
      answerVerifyHtml: 'Một lá không bôi vaseline cả hai mặt sẽ thoát tổng cộng <code>(16 + 2 + 2) × 20 × 2 = 800 mg = 0,80 g</code> (bằng đúng <code>0,72 + 0,08 g</code>).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Quên trừ phần thoát qua cutin ở mặt dưới hoặc nhân đôi diện tích 2 mặt</div><p>(1) Bôi mặt trên nghĩa là nước thoát ra từ <b>mặt dưới</b> (ngược tên mặt bôi!). (2) Ở mặt dưới không chỉ có khí khổng mà vẫn có lớp biểu bì phủ cutin nên bắt buộc phải trừ <code>80 mg</code> cutin. (3) Khí khổng chỉ nằm trên <code>20 cm²</code> mặt dưới, không chia cho <code>40 cm²</code> cả hai mặt!</p>`
    },

    exam3: {
      title: 'Định Lượng Khối Lượng Glucozơ Tích Lũy Từ Dòng CO₂ Hấp Thụ Ròng Trong Nhà Kính',
      exam: 'IJSO Junior & KHTN Liên Môn Hóa – Sinh Lớp 7',
      twistSummary: 'Liên kết Sinh lý thực vật với định luật bảo toàn nguyên tố Hóa học qua phương trình quang hợp tổng quát 6 CO₂ → C₆H₁₂O₆.',
      answerUnit: 'g',
      answerPlaceholder: 'Nhập khối lượng glucozơ tích lũy (g)...',
      acceptedAnswers: ['18'],
      statementHtml: `<p>Phương trình hóa học tổng quát của quá trình quang hợp tạo đường đơn ở cây xanh là: <code>6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂</code> (cho khối lượng mol nguyên tử: <code>C = 12, H = 1, O = 16 g/mol</code>). Trong một buồng vi khí hậu nông nghiệp công nghệ cao, cảm biến hồng ngoại đo được một cây cà chua trưởng thành hấp thụ ròng trung bình <code>2,64 g</code> khí <code>CO₂</code> trong mỗi giờ chiếu sáng. Giả sử toàn bộ lượng <code>CO₂</code> hấp thụ ròng suốt <code>10 giờ</code> chiếu sáng đều được quy đổi thành đường glucozơ (<code>C₆H₁₂O₆</code>) tích lũy trong cây.</p><p>Tính khối lượng glucozơ (<code>C₆H₁₂O₆</code>) tích lũy ròng của cây sau <code>10 giờ</code> chiếu sáng đó (theo đơn vị <code>g</code>).</p>`,
      hints: [
        'Tính khối lượng phân tử: <code>M(CO₂) = 12 + 2×16 = 44 g/mol</code> và <code>M(C₆H₁₂O₆) = 6×12 + 12×1 + 6×16 = 180 g/mol</code>.',
        'Tính tổng khối lượng và tổng số mol <code>CO₂</code> cây hấp thụ ròng trong <code>10 giờ</code> chiếu sáng.',
        'Theo tỉ lệ hợp thức (hoặc bảo toàn nguyên tố Cacbon), cứ <code>6 mol CO₂</code> tạo thành <code>1 mol C₆H₁₂O₆</code>.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc bảo toàn nguyên tố Cacbon:</b> Toàn bộ khung <code>6</code> nguyên tử cacbon của phân tử đường glucozơ <code>C₆H₁₂O₆</code> trong cây xanh đều có nguồn gốc từ khí <code>CO₂</code> trong không khí (chứ không phải hút từ đất như quan niệm cổ đại trước Van Helmont &amp; Ingenhousz!).</p><ol><li><b>Bước 1:</b> Trong <code>10 giờ</code>, cây cố định ròng <code>26,4 g CO₂</code> tương ứng <code>0,60 mol CO₂</code>.</li><li><b>Bước 2:</b> Bảo toàn Cacbon: <code>n(C₆H₁₂O₆) = n(CO₂) ÷ 6 = 0,10 mol</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính tổng số mol CO₂ hấp thụ ròng sau 10 giờ):</b></p><p>Khối lượng <code>CO₂</code> hấp thụ ròng trong <code>10 giờ</code> là <code>m(CO₂) = 2,64 × 10 = 26,4 g</code>. Với <code>M(CO₂) = 44 g/mol</code>:</p><div class="math-block">n(CO₂) = <span class="m-frac"><span class="num">26,4</span><span class="den">44</span></span> = 0,60 mol</div><p><b>Bước 2 (Tính số mol và khối lượng glucozơ tích lũy):</b> Theo phương trình <code>6 CO₂ → C₆H₁₂O₆</code> (với <code>M = 180 g/mol</code>):</p><div class="math-block">n(C₆H₁₂O₆) = <span class="m-frac"><span class="num">0,60</span><span class="den">6</span></span> = 0,10 mol &nbsp;⇒&nbsp; m(C₆H₁₂O₆) = 0,10 × 180 = 18 g</div>`,
      secondWayHtml: `<p><b>Cách 2 (Tính qua khối lượng nguyên tố Cacbon thuần túy):</b> Trong <code>44 g CO₂</code> có <code>12 g C</code>, nên trong <code>26,4 g CO₂</code> có <code>26,4 × (12 ÷ 44) = 7,2 g</code> nguyên tố Cacbon. Trong phân tử <code>C₆H₁₂O₆</code> (<code>180 g/mol</code>), Cacbon chiếm <code>72/180 = 40%</code> khối lượng. Vậy khối lượng glucozơ tạo thành là <code>7,2 ÷ 0,40 = 18 g</code>.</p>`,
      finalAnswerHtml: 'Khối lượng glucozơ tích lũy ròng sau 10 giờ chiếu sáng là <code>18 g</code>.',
      answerCalcHtml: '<code>m = [(2,64 × 10 ÷ 44) ÷ 6] × 180 = 0,10 × 180 = 18 g</code>.',
      answerVerifyHtml: '<code>18 g</code> glucozơ (<code>0,10 mol</code>) chứa <code>0,60 mol C</code>, khớp chính xác với <code>0,60 mol × 44 = 26,4 g CO₂</code> hấp thụ.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Quên hệ số tỉ lượng 6 của CO₂</div><p>Nếu quên chia cho <code>6</code> khi chuyển từ <code>n(CO₂)</code> sang <code>n(C₆H₁₂O₆)</code> sẽ ra kết quả sai gấp 6 lần (<code>108 g</code> — vô lý vì khối lượng đường lại lớn hơn cả tổng lượng <code>CO₂ + H₂O</code> phản ứng!).</p>`
    },

    exam4: {
      title: 'Xác Định Khoảng Cách Đèn Tới Điểm Bù Ánh Sáng Ở Cành Rong Elodea',
      exam: 'Singapore Junior Biology Olympiad (SJBO) & IJSO',
      twistSummary: 'Tích hợp Vật lí quang học (cường độ chiếu sáng tỉ lệ nghịch với bình phương khoảng cách I = k/d²) với điểm bù ánh sáng sinh lý thực vật.',
      answerUnit: 'cm',
      answerPlaceholder: 'Nhập khoảng cách đèn d₀ tại điểm bù ánh sáng (cm)...',
      acceptedAnswers: ['40'],
      statementHtml: `<p>Trong thí nghiệm khảo sát ảnh hưởng của cường độ ánh sáng lên quang hợp ở cành rong *Elodea*, học sinh dùng một đèn LED điểm chiếu vào bình rong đặt trong phòng tối hoàn toàn. Theo định luật quang học, cường độ ánh sáng tới cành rong tỉ lệ nghịch với bình phương khoảng cách <code>d</code> từ đèn tới bình (<code>I = k / d²</code>, với <code>k</code> là hằng số). Trong miền ánh sáng khảo sát (chưa đạt ngưỡng bão hòa sáng), tốc độ quang hợp tổng của cành rong tỉ lệ thuận với cường độ sáng (<code>P<sub>tổng</sub> = α × I</code>), còn tốc độ hô hấp giữ không đổi bằng <code>R = 5</code> (đơn vị khí/phút). Khi đặt đèn ở khoảng cách <code>d₁ = 20 cm</code>, bình rong giải phóng khí <code>O₂</code> ròng với tốc độ <code>P<sub>thực</sub> = 15</code> đơn vị khí/phút.</p><p>Hỏi phải dịch chuyển đèn ra xa tới khoảng cách <code>d₀</code> bằng bao nhiêu <code>cm</code> để cành rong ở đúng <b>điểm bù ánh sáng</b> (nơi tốc độ trao đổi khí ròng <code>P<sub>thực</sub> = 0</code>)?</p>`,
      hints: [
        'Tại <code>d₁ = 20 cm</code>, khôi phục tốc độ quang hợp tổng: <code>P<sub>tổng</sub>(d₁) = P<sub>thực</sub> + R = 15 + 5 = 20</code> đơn vị/phút.',
        'Tại điểm bù ánh sáng <code>d₀</code>, định nghĩa cho biết <code>P<sub>thực</sub> = 0</code>, tức là <code>P<sub>tổng</sub>(d₀) = R = 5</code> đơn vị/phút.',
        'Để <code>P<sub>tổng</sub></code> giảm từ <code>20</code> xuống <code>5</code> (giảm <code>4</code> lần), cường độ sáng <code>I = k/d²</code> phải giảm <code>4</code> lần — hãy suy ra <code>d₀</code> tăng mấy lần so với <code>d₁</code>!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc liên môn Sinh – Lí:</b> Điểm bù ánh sáng là cường độ chiếu sáng tối thiểu mà tại đó lượng <code>O₂</code> quang hợp sinh ra vừa đủ bù cho lượng <code>O₂</code> hô hấp tiêu thụ (<code>P<sub>tổng</sub> = R</code>).</p><ol><li><b>Bước 1:</b> Phải đổi từ <code>P<sub>thực</sub></code> về <code>P<sub>tổng</sub></code> trước vì chỉ có <code>P<sub>tổng</sub></code> mới tỉ lệ thuận với cường độ sáng <code>I</code>!</li><li><b>Bước 2:</b> Áp dụng <code>P<sub>tổng</sub>(d₁) ÷ P<sub>tổng</sub>(d₀) = (d₀ ÷ d₁)² = 20 ÷ 5 = 4</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính tốc độ quang hợp tổng tại d₁ = 20 cm và tại điểm bù d₀):</b></p><div class="math-block">P<sub>tổng</sub>(d₁) = P<sub>thực</sub>(d₁) + R = 15 + 5 = 20 &nbsp;;&nbsp; P<sub>tổng</sub>(d₀) = 0 + R = 5</div><p><b>Bước 2 (Thiết lập tỉ lệ nghịch bình phương khoảng cách):</b> Vì <code>P<sub>tổng</sub></code> tỉ lệ thuận với <code>I</code> và <code>I</code> tỉ lệ nghịch với <code>d²</code> nên:</p><div class="math-block"><span class="m-frac"><span class="num">d₀²</span><span class="den">d₁²</span></span> = <span class="m-frac"><span class="num">P<sub>tổng</sub>(d₁)</span><span class="den">P<sub>tổng</sub>(d₀)</span></span> = <span class="m-frac"><span class="num">20</span><span class="den">5</span></span> = 4</div><p><b>Bước 3 (Lấy căn bậc hai tìm d₀):</b> Từ <code>d₀ ÷ d₁ = √4 = 2</code>, suy ra <code>d₀ = 2 × 20 = 40 cm</code>.</p>`,
      secondWayHtml: `<p><b>Cách 2 (Biểu diễn tường minh hằng số gộp C = α·k):</b> Ta có <code>P<sub>thực</sub>(d) = C / d² − 5</code>. Thay <code>d = 20</code> và <code>P<sub>thực</sub> = 15</code> được <code>C / 400 − 5 = 15 ⇒ C = 20 × 400 = 8000</code>. Tại điểm bù <code>P<sub>thực</sub>(d₀) = 0</code>: <code>8000 / d₀² = 5 ⇒ d₀² = 1600 ⇒ d₀ = √1600 = 40 cm</code>.</p>`,
      finalAnswerHtml: 'Khoảng cách đặt đèn để cành rong đạt điểm bù ánh sáng là <code>d₀ = 40 cm</code>.',
      answerCalcHtml: '<code>P<sub>tổng</sub>(20) = 15 + 5 = 20; P<sub>tổng</sub>(d₀) = 5 ⇒ (d₀/20)² = 20/5 = 4 ⇒ d₀ = 40 cm</code>.',
      answerVerifyHtml: 'Khi lùi đèn từ <code>20 cm</code> ra <code>40 cm</code> (xa gấp đôi), cường độ sáng giảm <code>2² = 4</code> lần làm <code>P<sub>tổng</sub></code> giảm từ <code>20</code> còn <code>5 = R</code>, nên <code>P<sub>thực</sub> = 5 − 5 = 0</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Hai lỗi sai phổ biến trong đề thi thực nghiệm IJSO</div><p>(1) Quên định luật nghịch đảo bình phương (tưởng cường độ sáng giảm 4 lần thì khoảng cách tăng 4 lần thành <code>80 cm</code>). (2) Lập tỉ lệ trực tiếp trên <code>P<sub>thực</sub> = 15</code> thay vì <code>P<sub>tổng</sub> = 20</code> (sẽ ra <code>√(15/5) × 20 ≈ 34,6 cm</code> — sai bản chất vì hô hấp <code>R</code> không phụ thuộc khoảng cách đèn!).</p>`
    }
  },

  /* ========================================================================
     CHUYÊN ĐỀ 105: CHU KỲ TIM, LƯU LƯỢNG TIM & TRAO ĐỔI KHÍ PHẾ NANG
     ======================================================================== */
  {
    id: 105,
    grade: 1,
    domain: 'anim',
    curriculumRank: 5,
    traditions: ['vn', 'asia'],
    topic: 'Dạng 5: Động Học Chu Kỳ Tim 3 Pha, Lưu Lượng Tim (Q = f × Vs) & Thông Khí Phế Nang',
    shortTitle: 'Chu Kỳ Tim, Lưu Lượng Tim (Q = f × Vs) & Trao Đổi Khí Phế Nang',
    title: 'Tính Tổng Thời Gian Tâm Thất Được Nghỉ Ngơi Trong Một Ngày Đêm (24 Giờ)',
    exam: 'HSG KHTN Sinh Học Cơ Thể Người & IJSO Junior',
    stars: 3,
    vizId: 'bio_105_circul',
    vizTitle: 'Vòng Tròn Động Học Chu Kỳ Tim 3 Pha & Đồng Hồ Lưu Lượng Tim Q = f × Vs',
    vizGuideHtml: 'Kéo thanh trượt nhịp tim <code>f</code> hoặc xoay pha chu kỳ để soi trạng thái đóng/mở van nhĩ–thất, van bán nguyệt và thời gian co – dãn từng ngăn tim.',
    answerUnit: 'giờ',
    answerPlaceholder: 'Nhập tổng số giờ tâm thất nghỉ ngơi trong 24 giờ...',
    acceptedAnswers: ['15'],
    statementHtml: `<p>Ở một người trưởng thành khỏe mạnh trong trạng thái nghỉ ngơi ổn định, tần số nhịp tim là <code>f = 75 nhịp/phút</code>. Mỗi chu kỳ hoạt động của tim kéo dài <code>0,8 giây</code> và gồm <code>3</code> pha kế tiếp nhau: <b>pha co tâm nhĩ</b> kéo dài <code>0,1 giây</code>, <b>pha co tâm thất</b> kéo dài <code>0,3 giây</code> và <b>pha dãn chung</b> kéo dài <code>0,4 giây</code>. Giả sử nhịp tim và tỷ lệ thời gian các pha duy trì trung bình ở mức chuẩn này suốt một ngày đêm (<code>24 giờ</code>).</p><p>Tính tổng thời gian mà cơ <b>tâm thất</b> được nghỉ ngơi (ở trạng thái dãn) trong suốt <code>24 giờ</code> đó (theo đơn vị <code>giờ</code>).</p>`,
    hints: [
        'Hãy phân biệt thật kỹ "pha dãn chung của cả quả tim" (<code>0,4 giây</code>) với "toàn bộ thời gian riêng tâm thất ở trạng thái dãn"!',
        'Trong một chu kỳ <code>0,8 giây</code>, tâm thất chỉ làm việc (co) đúng <code>0,3 giây</code> ở pha co tâm thất; còn trong suốt pha dãn chung (<code>0,4 giây</code>) VÀ cả pha co tâm nhĩ (<code>0,1 giây</code>), tâm thất đều đang dãn để nhận máu!',
        'Lập tỉ số thời gian tâm thất dãn trên tổng thời gian một chu kỳ (<code>0,8 giây</code>) rồi nhân với <code>24 giờ</code>.'
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất vì sao cơ tim hoạt động suốt đời không mỏi:</b> Bí quyết nằm ở nhịp làm việc – nghỉ ngơi xen kẽ trong từng chu kỳ <code>0,8 giây</code>.</p><ol><li><b>Bước mở khóa 1:</b> Tâm nhĩ co <code>0,1 s</code> và dãn <code>0,3 + 0,4 = 0,7 s</code>; tâm thất co <code>0,3 s</code> và dãn <code>0,4 + 0,1 = 0,5 s</code>.</li><li><b>Bước mở khóa 2:</b> Tỉ lệ thời gian tâm thất nghỉ ngơi trong mọi chu kỳ là <code>0,5 ÷ 0,8 = 5/8</code> tổng thời gian.</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Tỉ lệ thời gian trong 1 chu kỳ ★',
        title: 'Cộng thời gian tâm thất dãn trên vòng chu kỳ 0,8 giây',
        bodyHtml: `<p><b>Bước 1 (Xác định thời gian tâm thất nghỉ ngơi trong 1 chu kỳ 0,8 giây):</b></p><p>Trong mỗi chu kỳ tim <code>T = 60 ÷ 75 = 0,8 giây</code>, tâm thất chỉ co trong <code>0,3 giây</code> (pha co tâm thất). Trong cả pha dãn chung (<code>0,4 giây</code>) lẫn pha tâm nhĩ co tống nốt máu xuống thất (<code>0,1 giây</code>), cơ tâm thất đều đang ở trạng thái dãn (nghỉ ngơi):</p><div class="math-block">t<sub>thất nghỉ</sub> = 0,8 − 0,3 = 0,4 + 0,1 = 0,5 giây</div><p><b>Bước 2 (Quy đổi sang tổng thời gian trong 24 giờ):</b></p><div class="math-block">T<sub>nghỉ (24h)</sub> = <span class="m-frac"><span class="num">0,5</span><span class="den">0,8</span></span> × 24 = <span class="m-frac"><span class="num">5</span><span class="den">8</span></span> × 24 = 15 giờ</div>`
      },
      {
        tab: 'Cách 2: Đếm tổng số nhịp tim trong ngày',
        title: 'Tính qua tổng số lần tim đập trong 24 giờ (108 000 nhịp)',
        bodyHtml: `<p><b>Bước 1 (Tính tổng số chu kỳ tim trong 24 giờ):</b> Với <code>75 nhịp/phút</code> và <code>1 ngày = 24 × 60 = 1440 phút</code>, tổng số chu kỳ tim trong ngày là <code>75 × 1440 = 108 000</code> chu kỳ.</p><p><b>Bước 2 (Nhân thời gian thất nghỉ mỗi chu kỳ và đổi ra giờ):</b> Mỗi chu kỳ tâm thất nghỉ <code>0,5 giây</code> nên tổng số giây nghỉ là <code>108 000 × 0,5 = 54 000 giây</code>. Đổi ra giờ: <code>54 000 ÷ 3600 = 15 giờ</code> (còn thời gian tâm thất co là <code>9 giờ</code>).</p>`
      }
    ],
    finalAnswerHtml: 'Trong 24 giờ, cơ tâm thất được nghỉ ngơi tổng cộng <code>15 giờ</code>.',
    answerCalcHtml: '<code>[(0,8 − 0,3) ÷ 0,8] × 24 = (5/8) × 24 = 15 giờ</code>.',
    answerVerifyHtml: 'Tâm thất co <code>(0,3/0,8) × 24 = 9 giờ</code> và nghỉ <code>15 giờ</code> (<code>9 + 15 = 24 giờ</code>; thời gian nghỉ lớn hơn thời gian co giúp cơ tim phục hồi năng lượng ATP hoàn toàn).',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Hơn 60% thí sinh trả lời nhầm là <code>12 giờ</code> vì chỉ lấy pha dãn chung <code>0,4 ÷ 0,8 = 1/2</code> mà quên mất rằng trong <code>0,1 giây</code> tâm nhĩ co, tâm thất bắt buộc phải đang <b>dãn</b> thì van nhĩ–thất mới mở cho máu chảy từ nhĩ xuống thất được! (Tương tự, nếu hỏi tâm nhĩ nghỉ bao lâu trong 24 giờ thì đáp án là <code>(0,7/0,8) × 24 = 21 giờ</code>).</p>`,
    mindsetHtml: `<p><b>Mở rộng lên Sinh lý Tim mạch Lâm sàng:</b> Khi nhịp tim tăng quá nhanh (nhịp nhanh kịch phát trên <code>180 nhịp/phút</code>), chu kỳ tim rút ngắn chủ yếu bằng cách <i>cắt bớt pha tâm trương (pha dãn)</i>, khiến máu không kịp đổ đầy tâm thất và mạch vành nuôi cơ tim (chỉ nhận máu khi thất dãn!) bị thiếu máu cục bộ.</p>`,

    exam2: {
      title: 'Tính Lưu Lượng Tim Của Vận Động Viên Từ Thể Tích Cuối Tâm Trương & Cuối Tâm Thu',
      exam: 'IJSO Junior & Singapore Junior Biology Olympiad (SJBO)',
      twistSummary: 'Xác định thể tích tâm thu Vs = EDV − ESV từ siêu âm tim và tính lưu lượng tim Q = f × Vs khi vận động cường độ cao.',
      answerUnit: 'L/phút',
      answerPlaceholder: 'Nhập lưu lượng tim Q (L/phút)...',
      acceptedAnswers: ['13.5', '13,5'],
      answerTolerance: { value: 13.5, relTol: 0.005, absTol: 0.02 },
      statementHtml: `<p>Trong một bài kiểm tra sinh lý thể thao trên máy chạy bộ, tần số tim của một vận động viên điền kinh tăng lên mức ổn định <code>f = 150 nhịp/phút</code>. Thiết bị siêu âm Doppler tim đo được thể tích máu chứa trong tâm thất trái ngay cuối kỳ tâm trương (khi máu vừa đổ đầy thất tối đa) là <code>EDV = 140 mL</code>, và thể tích máu còn sót lại trong tâm thất trái ngay cuối kỳ tâm thu (sau khi thất vừa bơm máu ra động mạch chủ) là <code>ESV = 50 mL</code>. Biết <code>1 L = 1000 mL</code>.</p><p>Tính lưu lượng tim <code>Q</code> (tổng thể tích máu do tâm thất trái bơm vào động mạch chủ trong <code>1 phút</code>) của vận động viên này theo đơn vị <code>L/phút</code>.</p>`,
      hints: [
        'Tâm thất không bao giờ tống sạch 100% máu trong buồng thất ở mỗi nhát bóp! Lượng máu thực sự bơm ra trong 1 nhịp gọi là thể tích tâm thu <code>V<sub>s</sub> = EDV − ESV</code>.',
        'Nhân thể tích máu bơm ra trong 1 nhịp <code>V<sub>s</sub></code> (<code>mL/nhịp</code>) với tần số tim <code>f = 150 nhịp/phút</code>.',
        'Chia kết quả (<code>mL/phút</code>) cho <code>1000</code> để đổi sang đơn vị <code>L/phút</code>.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc huyết động học:</b> Lưu lượng tim <code>Q</code> (Cardiac Output) phản ánh công suất cung cấp máu giàu ôxi cho cơ vân đang vận động, được điều chỉnh đồng thời bởi hai biến số: tăng nhịp tim <code>f</code> và tăng lực co bóp để đẩy <code>V<sub>s</sub> = EDV − ESV</code> lớn hơn mức nghỉ ngơi (lúc nghỉ <code>V<sub>s</sub> ≈ 70 mL</code>).</p><ol><li><b>Bước 1:</b> Tính thể tích tâm thu <code>V<sub>s</sub> = 140 − 50 = 90 mL</code>.</li><li><b>Bước 2:</b> Tính <code>Q = f × V<sub>s</sub></code> rồi đổi ra lít/phút.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính thể tích tâm thu Vs trong một nhát bóp):</b></p><div class="math-block">V<sub>s</sub> = EDV − ESV = 140 − 50 = 90 mL/nhịp</div><p><b>Bước 2 (Tính lưu lượng tim Q trong 1 phút và đổi đơn vị sang L/phút):</b></p><div class="math-block">Q = f × V<sub>s</sub> = 150 × 90 = 13 500 mL/phút = 13,5 L/phút</div>`,
      secondWayHtml: `<p><b>Cách 2 (Tính qua phân suất tống máu EF — Ejection Fraction):</b> Phân suất tống máu của vận động viên là <code>EF = (140 − 50) ÷ 140 = 9/14</code> (khoảng <code>64,3%</code>). Tổng lượng máu đổ vào thất trái mỗi phút nếu cộng gộp các mức <code>EDV</code> là <code>150 × 0,140 L = 21,0 L</code>; nhân với phân suất tống máu <code>9/14</code> thu được đúng <code>21,0 × (9 ÷ 14) = 13,5 L/phút</code>.</p>`,
      finalAnswerHtml: 'Lưu lượng tim của vận động viên khi chạy bền là <code>Q = 13,5 L/phút</code>.',
      answerCalcHtml: '<code>Vs = 140 − 50 = 90 mL ⇒ Q = 150 × 90 ÷ 1000 = 13,5 L/phút</code>.',
      answerVerifyHtml: 'So với lúc nghỉ (<code>75 nhịp/phút × 70 mL = 5,25 L/phút</code>), khi chạy bền lưu lượng tim <code>13,5 L/phút</code> tăng hơn <code>2,5</code> lần, hoàn toàn chuẩn xác về mặt sinh lý học thể thao.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Lấy trực tiếp EDV = 140 mL nhân với tần số tim</div><p>Nếu quên trừ lượng máu cặn cuối tâm thu <code>ESV = 50 mL</code> mà lấy <code>150 × 140 = 21,0 L/phút</code> là sai bản chất! Ngoài ra cũng không được nhân đôi cho 2 tâm thất vì tâm thất phải và tâm thất trái mắc <b>nối tiếp</b> qua phổi và hệ mạch chung (mỗi thất đều bơm <code>13,5 L/phút</code> trên cùng một vòng tuần hoàn khép kín).</p>`
    },

    exam3: {
      title: 'Thông Khí Phế Nang Hữu Hiệu & Khoảng Chết Giải Phẫu Đường Dẫn Khí',
      exam: 'IJSO Quốc Tế & Biology Challenge',
      twistSummary: 'Phân biệt thông khí phút tổng cộng với thông khí phế nang hữu hiệu bằng cách loại trừ thể tích khoảng chết giải phẫu (150 mL) trong mỗi nhịp thở.',
      answerUnit: 'L/phút',
      answerPlaceholder: 'Nhập thông khí phế nang (L/phút)...',
      acceptedAnswers: ['5.6', '5,6'],
      answerTolerance: { value: 5.6, relTol: 0.005, absTol: 0.02 },
      statementHtml: `<p>Khi ngồi học trong trạng thái nghỉ ngơi, một học sinh hít thở đều đặn với tần số hô hấp <code>f<sub>hh</sub> = 16 nhịp/phút</code>, thể tích không khí đi vào đường hô hấp trong mỗi nhịp hít vào bình thường (thể tích khí lưu thông) là <code>V<sub>T</sub> = 500 mL</code>. Tuy nhiên, phần cuối của luồng khí hít vào luôn nằm lại ở các ống dẫn khí (khoang mũi, hầu, thanh quản, khí quản, phế quản — gọi là <b>khoảng chết giải phẫu</b> có thể tích <code>V<sub>D</sub> = 150 mL</code>) mà không tới được màng phế nang để trao đổi khí với máu. Biết <code>1 L = 1000 mL</code>.</p><p>Tính lưu lượng <b>thông khí phế nang</b> (tổng thể tích không khí tươi thực sự đi vào tới các phế nang trong <code>1 phút</code>) theo đơn vị <code>L/phút</code>.</p>`,
      hints: [
        'Trong mỗi lần hít vào <code>500 mL</code>, có <code>150 mL</code> bị giữ lại ở đường dẫn khí (và ở đầu nhịp hít vào cũng đẩy <code>150 mL</code> khí cũ từ đường dẫn khí lùi lại vào phế nang!).',
        'Do đó thể tích không khí tươi thực sự tới được phế nang trong <b>mỗi nhịp thở</b> chỉ là <code>V<sub>A,1 nhịp</sub> = V<sub>T</sub> − V<sub>D</sub></code>.',
        'Nhân lượng khí tươi phế nang mỗi nhịp với tần số thở <code>16 nhịp/phút</code> rồi đổi sang <code>L/phút</code>.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc giải phẫu – sinh lý hô hấp:</b> Khoảng chết giải phẫu giải thích vì sao <i>thở sâu và chậm</i> hiệu quả hơn hẳn <i>thở nông và gấp</i>!</p><ol><li><b>Bước 1:</b> Trong 1 nhịp thở, thể tích khí tươi vào phế nang là <code>500 − 150 = 350 mL</code>.</li><li><b>Bước 2:</b> Trong <code>16</code> nhịp mỗi phút, thông khí phế nang hữu hiệu là <code>16 × 350 mL</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính thể tích khí tươi đi vào phế nang trong mỗi nhịp thở):</b></p><div class="math-block">V<sub>phế nang / nhịp</sub> = V<sub>T</sub> − V<sub>D</sub> = 500 − 150 = 350 mL/nhịp</div><p><b>Bước 2 (Tính thông khí phế nang trong 1 phút và đổi ra L/phút):</b></p><div class="math-block">V̇<sub>A</sub> = f<sub>hh</sub> × (V<sub>T</sub> − V<sub>D</sub>) = 16 × 350 = 5600 mL/phút = 5,6 L/phút</div>`,
      secondWayHtml: `<p><b>Cách 2 (Trừ tổng thông khí khoảng chết khỏi thông khí phút toàn phần):</b> Thông khí phút toàn phần qua mũi là <code>16 × 500 = 8000 mL/phút = 8,0 L/phút</code>. Lượng khí chỉ chạy ra vào vô ích ở khoảng chết giải phẫu trong 1 phút là <code>16 × 150 = 2400 mL/phút = 2,4 L/phút</code>. Hiệu số thông khí phế nang thực sự là <code>8,0 − 2,4 = 5,6 L/phút</code>.</p>`,
      finalAnswerHtml: 'Lưu lượng thông khí phế nang hữu hiệu là <code>5,6 L/phút</code>.',
      answerCalcHtml: '<code>16 × (500 − 150) ÷ 1000 = 16 × 0,35 = 5,6 L/phút</code>.',
      answerVerifyHtml: '<code>5,6 L/phút</code> thông khí phế nang + <code>2,4 L/phút</code> khoảng chết = <code>8,0 L/phút</code> tổng thông khí phút. Nếu một người thở nông và gấp (<code>32 nhịp/phút × 250 mL = 8,0 L/phút</code>), thông khí phế nang tụt xuống chỉ còn <code>32 × (250 − 150) = 3,2 L/phút</code> gây thiếu ôxi!',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Chỉ trừ khoảng chết 150 mL đúng 1 lần cho cả phút</div><p>Có học sinh lấy <code>16 × 500 − 150 = 7850 mL = 7,85 L/phút</code>! Sai lầm ở chỗ khoảng chết <code>150 mL</code> lặp lại ở <b>tất cả 16 nhịp hít vào</b> trong phút đó chứ không phải chỉ mất ở nhịp đầu tiên.</p>`
    },

    exam4: {
      title: 'Nguyên Lý Bảo Toàn Khối Lượng Fick Đo Lưu Lượng Tim Qua Trao Đổi Khí O₂ Ở Phổi',
      exam: 'IJSO Quốc Tế & Đề Chọn Đội Tuyển Chuyên Sinh Cơ Bản',
      twistSummary: 'Kết nối hai hệ cơ quan Hô hấp – Tuần hoàn bằng phương trình bảo toàn dòng ôxi của Adolf Fick: lượng O₂ phế nang nhường cho máu mỗi phút bằng tích lưu lượng máu Q với chênh lệch nồng độ O₂ động mạch – tĩnh mạch.',
      answerUnit: 'L/phút',
      answerPlaceholder: 'Nhập lưu lượng tim Q theo nguyên lý Fick (L/phút)...',
      acceptedAnswers: ['5'],
      statementHtml: `<p>Trong y học sinh lý tim phổi, nhà sinh lý học Adolf Fick đã đề xuất phương pháp đo lưu lượng tim mà không cần đặt đồng hồ dòng chảy trực tiếp vào tim, dựa trên định luật bảo toàn lượng khí ôxi (<code>O₂</code>) trao đổi qua phổi. Một người trưởng thành đang nghỉ ngơi hấp thụ qua phổi vào máu trung bình <code>V̇(O₂) = 250 mL</code> khí <code>O₂</code> trong mỗi phút. Xét nghiệm khí máu cho thấy: máu nghèo ôxi ở động mạch phổi (trước khi đi vào lưới mao mạch phế nang) chứa <code>C<sub>v</sub> = 150 mL O₂</code> trong mỗi lít máu; sau khi trao đổi khí tại phế nang, máu giàu ôxi trở về tĩnh mạch phổi và động mạch chủ chứa <code>C<sub>a</sub> = 200 mL O₂</code> trong mỗi lít máu.</p><p>Tính lưu lượng tim <code>Q</code> (lượng máu bơm qua hệ mao mạch phổi trong <code>1 phút</code>) của người này theo đơn vị <code>L/phút</code>.</p>`,
      hints: [
        'Mỗi <code>1 lít</code> máu chảy qua lưới mao mạch bao quanh phế nang có nồng độ <code>O₂</code> tăng từ <code>150 mL/L</code> lên <code>200 mL/L</code>.',
        'Vậy cứ mỗi <code>1 lít</code> máu đi qua phổi đã nhận thêm đúng <code>ΔC = 200 − 150 = 50 mL O₂</code>.',
        'Để toàn bộ dòng máu qua phổi nhận đủ <code>250 mL O₂</code> trong <code>1 phút</code>, cần bao nhiêu lít máu chảy qua phổi mỗi phút?'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc bảo toàn vật chất:</b> Toàn bộ lưu lượng máu từ tâm thất phải bơm lên phổi mỗi phút (bằng đúng lưu lượng tim <code>Q</code> của tâm thất trái) chính là "băng tải hemoglobin" vận chuyển <code>O₂</code> từ phế nang đi nuôi cơ thể.</p><ol><li><b>Bước 1:</b> Mỗi lít máu nhận ròng <code>C<sub>a</sub> − C<sub>v</sub> = 50 mL O₂/L</code>.</li><li><b>Bước 2:</b> Bảo toàn dòng <code>O₂</code>: <code>V̇(O₂) = Q × (C<sub>a</sub> − C<sub>v</sub>) ⇒ Q = 250 ÷ 50</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính lượng khí O₂ mà mỗi lít máu nhận thêm khi đi qua mao mạch phế nang):</b></p><div class="math-block">ΔC(O₂) = C<sub>a</sub> − C<sub>v</sub> = 200 − 150 = 50 mL O₂/L máu</div><p><b>Bước 2 (Áp dụng phương trình Fick để tìm lưu lượng máu qua phổi Q):</b></p><div class="math-block">Q = <span class="m-frac"><span class="num">V̇(O₂)</span><span class="den">C<sub>a</sub> − C<sub>v</sub></span></span> = <span class="m-frac"><span class="num">250 mL/phút</span><span class="den">50 mL/L</span></span> = 5 L/phút</div>`,
      secondWayHtml: `<p><b>Cách 2 (Kiểm tra cân bằng dòng vào – dòng ra tại phổi trong 1 phút):</b> Gọi lưu lượng máu qua phổi là <code>Q</code> (<code>L/phút</code>). Lượng <code>O₂</code> theo máu tĩnh mạch đi vào phổi mỗi phút là <code>150Q</code> (<code>mL</code>); phế nang nạp thêm <code>250 mL</code>; lượng <code>O₂</code> theo máu động mạch rời phổi mỗi phút là <code>200Q</code> (<code>mL</code>). Phương trình bảo toàn <code>150Q + 250 = 200Q ⇒ 50Q = 250 ⇒ Q = 5 L/phút</code>.</p>`,
      finalAnswerHtml: 'Lưu lượng tim của người này lúc nghỉ ngơi là <code>Q = 5 L/phút</code>.',
      answerCalcHtml: '<code>Q = 250 ÷ (200 − 150) = 250 ÷ 50 = 5 L/phút</code>.',
      answerVerifyHtml: '<code>5 L</code> máu đi vào phổi mang <code>5 × 150 = 750 mL O₂</code>, nhận thêm <code>250 mL O₂</code> từ phế nang thành <code>1000 mL O₂</code> trong <code>5 L</code> máu động mạch (<code>200 mL/L</code>).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Tưởng máu tĩnh mạch có 0 mL O₂/L!</div><p>Rất nhiều học sinh mới học KHTN lầm tưởng "máu đỏ thẫm ở tĩnh mạch/động mạch phổi đã hết sạch ôxi" nên lấy <code>250 ÷ 200 = 1,25 L/phút</code>! Thực tế lúc nghỉ ngơi mô cơ thể chỉ rút khoảng <code>25%</code> lượng ôxi trong máu động mạch (<code>50/200</code>), còn tới <code>75%</code> (<code>150 mL/L</code>) vẫn gắn trên hemoglobin như nguồn dự trữ an toàn cho lúc vận động gấp.</p>`
    }
  },

  /* ========================================================================
     CHUYÊN ĐỀ 106: LƯỚI THỨC ĂN, BẬC DINH DƯỠNG & TÍCH LŨY SINH HỌC ĐỘC TỐ
     ======================================================================== */
  {
    id: 106,
    grade: 1,
    domain: 'eco',
    curriculumRank: 6,
    traditions: ['uk_eu', 'vn'],
    topic: 'Dạng 6: Cấu Trúc Lưới Thức Ăn, Khuếch Đại Sinh Học Độc Tố & Thác Dinh Dưỡng',
    shortTitle: 'Lưới Thức Ăn, Bậc Dinh Dưỡng & Tích Lũy Sinh Học Độc Tố',
    title: 'Khuếch Đại Sinh Học Độc Tố Metyl Thủy Ngân Qua Chuỗi Thức Ăn Hồ Nước Ngọt',
    exam: 'Biology Challenge (RSB Anh Quốc) & KHTN Sinh Thái Học',
    stars: 3,
    vizId: 'bio_106_foodweb',
    vizTitle: 'Mô Hình Lưới Thức Ăn Đa Bậc & Tháp Khuếch Đại Độc Tố Sinh Học',
    vizGuideHtml: 'Kéo hệ số khuếch đại độc tố hoặc bấm chọn từng loài trong lưới thức ăn để theo dõi đường truyền năng lượng và nồng độ độc tố <code>ppm</code>.',
    answerUnit: 'ppm',
    answerTolerance: { value: 13.5, relTol: 0.005, absTol: 0.02 },
    answerPlaceholder: 'Nhập nồng độ độc tố ở Chim bói cá (ppm)...',
    acceptedAnswers: ['13.5', '13,5'],
    statementHtml: `<p>Một hồ nước ngọt gần khu công nghiệp cũ bị nhiễm vi lượng metyl thủy ngân (<code>CH₃Hg⁺</code> — hợp chất độc bền vững, tan mạnh trong mô mỡ và hầu như không bị phân giải hay đào thải ra khỏi cơ thể sinh vật). Chuỗi thức ăn chủ đạo trong hồ gồm <code>4</code> bậc dinh dưỡng kế tiếp nhau: <code>Thực vật phù du → Động vật phù du → Cá trích nhỏ → Chim bói cá</code>. Phân tích mẫu sinh khối cho thấy nồng độ metyl thủy ngân trong mô <b>Thực vật phù du</b> là <code>C₁ = 0,004 ppm</code> (<code>mg/kg</code>). Biết rằng cứ qua mỗi bước chuyển lên bậc dinh dưỡng kế tiếp, nồng độ metyl thủy ngân tích lũy trong mô vật ăn thịt tăng gấp <code>k = 15 lần</code> so với con mồi ngay trước nó.</p><p>Tính nồng độ metyl thủy ngân tích lũy trong mô của <b>Chim bói cá</b> (theo đơn vị <code>ppm</code>).</p>`,
    hints: [
      'Đếm chính xác số <b>mũi tên chuyển bậc</b> (số bước khuếch đại), không phải tổng số loài trong chuỗi!',
      'Chuỗi có <code>4</code> bậc dinh dưỡng thì chỉ có <code>4 − 1 = 3</code> bước chuyển từ bậc 1 lên bậc 4.',
      'Tính tuần tự từ Thực vật phù du (<code>0,004 ppm</code>) qua Động vật phù du (<code>×15</code>), Cá trích nhỏ (<code>×15</code>) tới Chim bói cá (<code>×15</code>).'
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất cơ chế khuếch đại sinh học (Biomagnification):</b> Vì hiệu suất sinh thái chuyển hóa sinh khối chỉ khoảng <code>7% – 10%</code>, một con cá trích phải ăn hàng chục gam động vật phù du mới tạo ra <code>1 gam</code> thịt cá; phần lớn hợp chất hữu cơ bị đốt cháy thành <code>CO₂</code> và <code>H₂O</code>, riêng toàn bộ lượng <code>CH₃Hg⁺</code> hoặc <code>DDT</code> từ hàng chục gam con mồi lại bị giữ chặt lại trong <code>1 gam</code> mô mỡ của vật ăn thịt!</p><ol><li><b>Bước mở khóa 1:</b> Chuỗi <code>n = 4</code> bậc dinh dưỡng có <code>n − 1 = 3</code> bước nhân hệ số <code>k = 15</code>.</li><li><b>Bước mở khóa 2:</b> Áp dụng cấp số nhân <code>C₄ = C₁ × k³</code>.</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Truy vết từng bậc dinh dưỡng ★',
        title: 'Nhân tuần tự nồng độ qua 3 mắt xích tiêu thụ',
        bodyHtml: `<p><b>Bước 1 (Từ bậc 1 Thực vật phù du sang bậc 2 Động vật phù du):</b></p><div class="math-block">C₂ = 0,004 × 15 = 0,06 ppm</div><p><b>Bước 2 (Từ bậc 2 Động vật phù du sang bậc 3 Cá trích nhỏ):</b></p><div class="math-block">C₃ = 0,06 × 15 = 0,90 ppm</div><p><b>Bước 3 (Từ bậc 3 Cá trích nhỏ sang bậc 4 Chim bói cá):</b></p><div class="math-block">C₄ = 0,90 × 15 = 13,5 ppm</div>`
      },
      {
        tab: 'Cách 2: Công thức cấp số nhân Cₙ = C₁·kⁿ⁻¹',
        title: 'Tổng quát hóa cho chuỗi n bậc dinh dưỡng',
        bodyHtml: `<p><b>Bước 1 (Thiết lập quy luật số mũ n − 1):</b> Với nồng độ ở bậc dinh dưỡng cấp 1 là <code>C₁ = 0,004 ppm</code> và hệ số khuếch đại mỗi bậc <code>k = 15</code>, nồng độ ở bậc dinh dưỡng cấp <code>n = 4</code> là:</p><div class="math-block">C₄ = C₁ × k⁴⁻¹ = 0,004 × 15³ = 0,004 × 3375 = 13,5 ppm</div>`
      }
    ],
    finalAnswerHtml: 'Nồng độ metyl thủy ngân trong mô Chim bói cá là <code>13,5 ppm</code> (gấp <code>3375</code> lần Thực vật phù du!).',
    answerCalcHtml: '<code>C₄ = 0,004 × 15³ = 0,004 × 3375 = 13,5 ppm</code>.',
    answerVerifyHtml: 'Kiểm tra ngược: <code>13,5 ÷ 15 = 0,90</code> (Cá trích) <code>÷ 15 = 0,06</code> (ĐV phù du) <code>÷ 15 = 0,004 ppm</code> (TV phù du).',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Bẫy lệch 1 bậc mũ (Off-by-one): thấy Chim bói cá đứng ở bậc dinh dưỡng thứ <code>4</code> liền bấm máy <code>0,004 × 15⁴ = 202,5 ppm</code>! Hãy nhớ: giống như trồng cây trên đoạn thẳng, có <code>4</code> mắt xích thì chỉ có <code>3</code> mũi tên truyền thức ăn ở giữa.</p>`,
    mindsetHtml: `<p><b>Mở rộng Y tế Cộng đồng &amp; Môi trường:</b> Thảm họa bệnh Minamata ở Nhật Bản thập niên 1950 chính là hệ quả trực tiếp của sự khuếch đại sinh học metyl thủy ngân từ nước thải nhà máy hóa chất qua chuỗi thức ăn biển lên cá lớn và con người, làm nồng độ thủy ngân trong cá tăng hàng nghìn tới hàng trăm nghìn lần so với nước biển.</p>`,

    exam2: {
      title: 'Quy Hoạch Động Đếm Tổng Số Chuỗi Thức Ăn Hoàn Chỉnh Trong Lưới Thức Ăn Đồng Cỏ',
      exam: 'HSG KHTN & Đề Tuyển Sinh Chuyên Sinh Cơ Bản',
      twistSummary: 'Biểu diễn lưới thức ăn dưới dạng đồ thị có hướng không chu trình (DAG) để đếm chính xác không bỏ sót bất kỳ chuỗi thức ăn nào.',
      answerUnit: 'chuỗi',
      answerPlaceholder: 'Nhập tổng số chuỗi thức ăn hoàn chỉnh...',
      acceptedAnswers: ['6'],
      statementHtml: `<p>Khảo sát mối quan hệ dinh dưỡng giữa <code>8</code> loài sinh vật trong một hệ sinh thái đồng cỏ, các nhà sinh thái học ghi nhận được toàn bộ các mắt xích tiêu thụ như sau:</p><p>• <code>Cỏ</code> là thức ăn của <code>Châu chấu</code>, <code>Chuột đồng</code> và <code>Thỏ</code>.</p><p>• <code>Châu chấu</code> là thức ăn của <code>Ếch</code> và <code>Chim sẻ</code>.</p><p>• <code>Ếch</code> chỉ bị <code>Rắn</code> ăn thịt.</p><p>• Cả <code>Chim sẻ</code> và <code>Chuột đồng</code> đều là con mồi của cả <code>Rắn</code> lẫn <code>Đại bàng</code>.</p><p>• <code>Thỏ</code> và <code>Rắn</code> đều là con mồi của <code>Đại bàng</code> (<code>Đại bàng</code> không bị loài nào khác ăn thịt).</p><p>Hãy xác định tổng số <b>chuỗi thức ăn hoàn chỉnh</b> (bắt đầu từ sinh vật sản xuất là <code>Cỏ</code> và kết thúc ở sinh vật tiêu thụ đỉnh là <code>Đại bàng</code>) có trong lưới thức ăn trên.</p>`,
      hints: [
        'Thay vì liệt kê mò mẫm dễ trùng lặp hoặc bỏ sót, hãy đếm số đường đi tới <code>Đại bàng</code> từ mỗi loài trung gian theo chiều ngược từ đỉnh về gốc (hoặc cộng dồn từ gốc lên đỉnh)!',
        'Từ <code>Ếch</code> chỉ có <code>1</code> đường tới Đại bàng (<code>Ếch → Rắn → Đại bàng</code>); từ <code>Chim sẻ</code> có <code>2</code> đường (<code>Chim sẻ → Đại bàng</code> và <code>Chim sẻ → Rắn → Đại bàng</code>). Vậy qua <code>Châu chấu</code> có <code>1 + 2 = 3</code> chuỗi!',
        'Tính tương tự số chuỗi đi qua <code>Chuột đồng</code> và số chuỗi đi qua <code>Thỏ</code> rồi cộng cả 3 nhánh xuất phát từ <code>Cỏ</code>.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc lý thuyết đồ thị trong Sinh thái học:</b> Lưới thức ăn không ký sinh tạo thành một đồ thị có hướng từ bậc thấp lên bậc cao. Số đường đi từ gốc <code>Cỏ</code> tới đỉnh <code>Đại bàng</code> bằng tổng số đường đi qua từng loài ăn cỏ trực tiếp!</p><ol><li><b>Bước 1:</b> Tách thành 3 nhánh rời nhau theo loài tiêu thụ bậc 1: nhánh <code>Châu chấu</code>, nhánh <code>Chuột đồng</code>, nhánh <code>Thỏ</code>.</li><li><b>Bước 2:</b> Đếm số nhánh rẽ của từng nhóm rồi lấy tổng.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Phân nhánh theo 3 loài sinh vật tiêu thụ bậc 1 ăn Cỏ):</b></p><p>• <b>Nhánh 1 (qua Châu chấu — 3 chuỗi):</b><br/>1) <code>Cỏ → Châu chấu → Ếch → Rắn → Đại bàng</code><br/>2) <code>Cỏ → Châu chấu → Chim sẻ → Rắn → Đại bàng</code><br/>3) <code>Cỏ → Châu chấu → Chim sẻ → Đại bàng</code></p><p>• <b>Nhánh 2 (qua Chuột đồng — 2 chuỗi):</b><br/>4) <code>Cỏ → Chuột đồng → Rắn → Đại bàng</code><br/>5) <code>Cỏ → Chuột đồng → Đại bàng</code></p><p>• <b>Nhánh 3 (qua Thỏ — 1 chuỗi):</b><br/>6) <code>Cỏ → Thỏ → Đại bàng</code></p><p><b>Bước 2 (Cộng tổng 3 nhánh rời nhau):</b> Tổng số chuỗi thức ăn hoàn chỉnh là <code>3 + 2 + 1 = 6</code> chuỗi.</p>`,
      secondWayHtml: `<p><b>Cách 2 (Quy hoạch động cộng nút từ Cỏ lên Đại bàng):</b> Gán số đường xuất phát tại <code>N(Cỏ) = 1</code>. Ta có <code>N(Châu chấu) = 1, N(Chuột) = 1, N(Thỏ) = 1</code>. Tiếp theo <code>N(Ếch) = N(Châu chấu) = 1</code> và <code>N(Chim sẻ) = N(Châu chấu) = 1</code>. Tới nút <code>Rắn</code> nhận mũi tên từ Ếch, Chim sẻ, Chuột nên <code>N(Rắn) = 1 + 1 + 1 = 3</code>. Cuối cùng nút <code>Đại bàng</code> nhận mũi tên từ Chim sẻ (<code>1</code>), Chuột (<code>1</code>), Thỏ (<code>1</code>) và Rắn (<code>3</code>), suy ra <code>N(Đại bàng) = 1 + 1 + 1 + 3 = 6</code> chuỗi!</p>`,
      finalAnswerHtml: 'Lưới thức ăn có đúng <code>6</code> chuỗi thức ăn hoàn chỉnh (trong đó <code>Đại bàng</code> đóng vai trò ở cả bậc dinh dưỡng cấp 3, cấp 4 và cấp 5!).',
      answerCalcHtml: '<code>N = 3 (nhánh Châu chấu) + 2 (nhánh Chuột đồng) + 1 (nhánh Thỏ) = 6 chuỗi</code>.',
      answerVerifyHtml: 'Kiểm chứng 2 chiều: tính xuôi cộng nút tại <code>Đại bàng</code> (<code>1+1+1+3 = 6</code>) và tính ngược tại <code>Cỏ</code> (<code>3+2+1 = 6</code>) khớp nhau 100%.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Dừng chuỗi thức ăn giữa chừng ở Rắn</div><p>Một số học sinh đếm cả <code>Cỏ → Chuột → Rắn</code> như một chuỗi riêng ngoài <code>Cỏ → Chuột → Rắn → Đại bàng</code> (thành 9 chuỗi)! Trong lưới thức ăn mà mọi cá thể Rắn đều nằm dưới mắt xích săn mồi của sinh vật tiêu thụ đỉnh Đại bàng, một chuỗi thức ăn hoàn chỉnh phải kéo tới mắt xích tiêu thụ cuối cùng không còn vật ăn thịt phía trên.</p>`
    },

    exam3: {
      title: 'Chi Phí Sinh Khối Tảo Lục Khi Nuôi Cá Ăn Tạp Ở Hai Bậc Dinh Dưỡng',
      exam: 'British Biology Olympiad (BBO Junior) & Biology Challenge',
      twistSummary: 'Định lượng sự chênh lệch gấp 10 lần về tiêu tốn tài nguyên sơ cấp khi động vật ăn tạp chuyển khẩu phần từ thực vật sang động vật bậc thấp.',
      answerUnit: 'kg',
      answerPlaceholder: 'Nhập tổng sinh khối Tảo lục cần thiết (kg)...',
      acceptedAnswers: ['460'],
      statementHtml: `<p>Trong một hồ nuôi thủy sản sinh thái khép kín, loài cá rô phi ăn tạp lấy năng lượng tăng trưởng từ hai nguồn thức ăn với tỷ trọng khẩu phần: <code>60%</code> sinh khối tăng thêm của cá có nguồn gốc trực tiếp từ việc ăn <b>Tảo lục</b> (sinh vật sản xuất — bậc dinh dưỡng cấp 1), và <code>40%</code> sinh khối tăng thêm còn lại có nguồn gốc từ việc ăn <b>Giáp xác nhỏ</b> (sinh vật tiêu thụ bậc 1 chỉ ăn Tảo lục). Giả sử hiệu suất chuyển hóa sinh khối giữa mọi bậc dinh dưỡng kế tiếp trong hồ đều bằng <code>10%</code>.</p><p>Tính tổng sinh khối <b>Tảo lục</b> ban đầu (theo đơn vị <code>kg</code>) mà hệ sinh thái hồ cần cung cấp để đàn cá rô phi tăng thêm <code>10 kg</code> sinh khối thương phẩm.</p>`,
      hints: [
        'Tách <code>10 kg</code> sinh khối cá tăng thêm thành hai phần theo nguồn gốc: <code>6 kg</code> tạo thành từ chuỗi ngắn <code>Tảo lục → Cá</code> và <code>4 kg</code> tạo thành từ chuỗi dài <code>Tảo lục → Giáp xác → Cá</code>.',
        'Với chuỗi 1 bước (<code>Tảo → Cá</code>, hiệu suất <code>10%</code>), muốn có <code>6 kg</code> cá cần bao nhiêu kg Tảo?',
        'Với chuỗi 2 bước (<code>Tảo → Giáp xác → Cá</code>, hiệu suất qua 2 bậc là <code>10% × 10% = 1%</code>), muốn có <code>4 kg</code> cá cần bao nhiêu kg Tảo? Cộng hai nguồn lại.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc sinh thái năng lượng ứng dụng:</b> Chuỗi thức ăn càng dài thì thất thoát năng lượng qua hô hấp ở các bậc trung gian càng lớn. Dù phần cá tăng từ ăn giáp xác chỉ chiếm <code>40%</code> (<code>4 kg</code>), nó lại ngốn lượng tảo gấp gần <code>7</code> lần so với phần <code>60%</code> (<code>6 kg</code>) ăn tảo trực tiếp!</p><ol><li><b>Bước 1:</b> Nhánh trực tiếp <code>6 kg ÷ 0,10 = 60 kg</code> Tảo.</li><li><b>Bước 2:</b> Nhánh qua giáp xác <code>4 kg ÷ (0,10 × 0,10) = 400 kg</code> Tảo.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính lượng Tảo lục cho phần 60% sinh khối cá ăn thực vật trực tiếp):</b></p><p>Phần sinh khối cá tăng từ ăn Tảo lục trực tiếp là <code>60% × 10 = 6 kg</code>. Qua <code>1</code> bậc chuyển hóa hiệu suất <code>10%</code>:</p><div class="math-block">m<sub>Tảo (nhánh 1)</sub> = <span class="m-frac"><span class="num">6</span><span class="den">0,10</span></span> = 60 kg</div><p><b>Bước 2 (Tính lượng Tảo lục cho phần 40% sinh khối cá ăn Giáp xác):</b></p><p>Phần sinh khối cá tăng từ ăn Giáp xác là <code>40% × 10 = 4 kg</code>. Để tạo ra <code>4 kg</code> cá cần <code>4 ÷ 0,10 = 40 kg</code> Giáp xác, và để tạo <code>40 kg</code> Giáp xác cần:</p><div class="math-block">m<sub>Tảo (nhánh 2)</sub> = <span class="m-frac"><span class="num">40</span><span class="den">0,10</span></span> = 400 kg</div><p><b>Bước 3 (Tính tổng sinh khối Tảo lục cần thiết):</b> <code>m<sub>Tảo tổng</sub> = 60 + 400 = 460 kg</code>.</p>`,
      secondWayHtml: `<p><b>Cách 2 (Hiệu suất quy đổi tổng hợp):</b> Trên mỗi <code>1 kg</code> cá tăng trưởng, chi phí Tảo lục trung bình có trọng số là <code>0,60 × 10¹ + 0,40 × 10² = 6 + 40 = 46 kg Tảo/kg cá</code>. Nhân với <code>10 kg</code> cá thu được <code>46 × 10 = 460 kg</code> Tảo lục.</p>`,
      finalAnswerHtml: 'Hệ sinh thái hồ cần cung cấp tổng cộng <code>460 kg</code> sinh khối Tảo lục.',
      answerCalcHtml: '<code>(0,6 × 10) ÷ 0,1 + (0,4 × 10) ÷ (0,1 × 0,1) = 60 + 400 = 460 kg</code>.',
      answerVerifyHtml: '<code>60 kg</code> Tảo nuôi trực tiếp cá cho <code>6 kg</code> cá; <code>400 kg</code> Tảo nuôi Giáp xác cho <code>40 kg</code> Giáp xác, rồi <code>40 kg</code> Giáp xác nuôi cá cho <code>4 kg</code> cá; tổng cộng <code>6 + 4 = 10 kg</code> cá.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Chia nhầm khẩu phần ở đầu Tảo thay vì đầu Cá!</div><p>Đề nêu rõ <code>60%</code> và <code>40%</code> là tỷ trọng đóng góp vào <b>sinh khối tăng thêm của cá</b> (đầu ra). Nếu thí sinh đặt nhầm <code>0,60 M</code> Tảo đi nhánh 1 và <code>0,40 M</code> Tảo đi nhánh 2 (<code>0,06 M + 0,004 M = 10 ⇒ M ≈ 156,25 kg</code>) thì ở đầu cá phần ăn Tảo sẽ chiếm tới <code>93,75%</code> chứ không phải <code>60%</code>!</p>`
    },

    exam4: {
      title: 'Hiệu Ứng Thác Dinh Dưỡng (Trophic Cascade) Khi Loài Ngoại Lai Xâm Nhập Đảo',
      exam: 'Biology Challenge Gold & Vanda Science Quốc Tế',
      twistSummary: 'Định lượng tác động gián tiếp từ đỉnh chuỗi thức ăn xuống thảm thực vật đáy khi thiên địch trung gian (Nhện) bị loài ngoại lai làm suy giảm.',
      answerUnit: 'kg',
      answerPlaceholder: 'Nhập khối lượng lá cây bị sâu ăn mỗi tháng (kg)...',
      acceptedAnswers: ['360'],
      statementHtml: `<p>Trên một hòn đảo biệt lập, cân bằng sinh thái được duy trì bởi chuỗi thức ăn: <code>Cây bụi bản địa → Sâu ăn lá → Nhện săn mồi</code>. Ở trạng thái cân bằng tự nhiên ban đầu, quần thể Nhện săn mồi tiêu diệt được <code>75%</code> tổng số sâu non nở ra mỗi tháng; số sâu non còn sống sót phát triển và ăn hết trung bình <code>120 kg</code> lá cây bụi mỗi tháng. Sau đó, một loài rắn ăn côn trùng ngoại lai vô tình theo tàu hàng xâm nhập lên đảo và ăn thịt Nhện mạnh mẽ, làm tỉ lệ sâu non bị Nhện tiêu diệt giảm xuống chỉ còn <code>25%</code> (giả sử tổng số trứng sâu nở ra đầu mỗi tháng trên đảo và lượng lá mỗi con sâu sống sót ăn không thay đổi trong giai đoạn đầu).</p><p>Tính khối lượng lá cây bụi bản địa bị quần thể Sâu ăn hết mỗi tháng sau khi loài rắn ngoại lai xâm nhập (theo đơn vị <code>kg</code>).</p>`,
      hints: [
        'Hãy chú ý: kẻ ăn lá cây là những con sâu <b>CÒN SỐNG SÓT</b> chứ không phải những con sâu đã bị Nhện tiêu diệt!',
        'Ban đầu Nhện diệt <code>75%</code> nghĩa là có <code>100% − 75% = 25%</code> số sâu sống sót, và chính nhóm <code>25%</code> này đã ăn <code>120 kg</code> lá.',
        'Sau khi rắn xâm nhập, Nhện chỉ diệt <code>25%</code> nghĩa là tỉ lệ sâu sống sót vọt lên <code>100% − 25% = 75%</code> (gấp mấy lần số sâu sống sót ban đầu?).'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc lý thuyết Thác dinh dưỡng ("Thế giới xanh" của Hairston, Smith &amp; Slobodkin):</b> Vật ăn thịt bậc cao kiểm soát vật ăn thịt bậc trung, từ đó giải phóng động vật ăn cỏ và gián tiếp tàn phá thảm thực vật (cấp lẻ giúp nhau, cấp kề kìm hãm nhau).</p><ol><li><b>Bước 1:</b> Tỉ lệ sâu sống sót trước xâm nhập là <code>1 − 0,75 = 25%</code> (ứng với <code>120 kg</code> lá).</li><li><b>Bước 2:</b> Tỉ lệ sâu sống sót sau xâm nhập là <code>1 − 0,25 = 75%</code> (tăng gấp <code>75% ÷ 25% = 3</code> lần!).</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính tỉ lệ phần trăm sâu non sống sót ở hai thời kỳ):</b></p><p>• Thời kỳ cân bằng ban đầu: tỉ lệ sâu sống sót là <code>100% − 75% = 25%</code>.</p><p>• Sau khi rắn ngoại lai làm suy giảm Nhện: tỉ lệ sâu sống sót tăng lên <code>100% − 25% = 75%</code>.</p><p><b>Bước 2 (Tính lượng lá cây bụi bị tiêu thụ theo tỉ lệ thuận với số sâu sống sót):</b></p><div class="math-block">m<sub>lá mới</sub> = 120 × <span class="m-frac"><span class="num">75%</span><span class="den">25%</span></span> = 120 × 3 = 360 kg/tháng</div>`,
      secondWayHtml: `<p><b>Cách 2 (Tính qua tổng sức ăn tiềm năng của 100% lứa sâu nở ra):</b> Nếu không có Nhện khống chế (<code>100%</code> sâu sống sót), cả lứa sâu sẽ ăn hết <code>120 ÷ 0,25 = 480 kg</code> lá mỗi tháng. Khi Nhện chỉ còn diệt được <code>25%</code>, phần <code>75%</code> sâu sống sót sẽ ăn <code>0,75 × 480 = 360 kg</code> lá mỗi tháng.</p>`,
      finalAnswerHtml: 'Khối lượng lá cây bụi bị sâu ăn tăng vọt lên <code>360 kg</code> mỗi tháng.',
      answerCalcHtml: '<code>120 × [(100% − 25%) ÷ (100% − 75%)] = 120 × (75 ÷ 25) = 360 kg</code>.',
      answerVerifyHtml: 'Sức ăn tiềm năng toàn lứa sâu là <code>480 kg</code>: ban đầu Nhện cứu được <code>75% × 480 = 360 kg</code> lá (sâu chỉ ăn <code>120 kg</code>); lúc sau Nhện chỉ cứu được <code>25% × 480 = 120 kg</code> lá (sâu ăn <code>360 kg</code>).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Lập tỉ lệ trực tiếp trên phần trăm bị diệt (75% và 25%)</div><p>Nếu không chuyển sang phần bù <b>sống sót</b> mà nhìn con số <code>75%</code> giảm xuống <code>25%</code> rồi chia <code>120 ÷ 3 = 40 kg</code> (vô lý vì mất thiên địch mà sâu lại ăn ít đi!) hoặc cộng tuyến tính <code>120 × (1 + 0,50) = 180 kg</code> đều rơi thẳng vào bẫy ngôn ngữ của đề thi Biology Challenge!</p>`
    }
  }
];

/* ==========================================================================
   BÁCH KHOA LÝ THUYẾT & CƠ CHẾ SINH HỌC CẤP ĐỘ 1 (101..106)
   ========================================================================== */
window.ENCYCLOPEDIA_LEVEL_1 = {
  101: {
    name: 'Quy Luật Thẩm Thấu, Hiển Vi Học Định Lượng & Tỉ Số Diện Tích/Thể Tích (S/V)',
    formulaHtml: `D₂ = D₁ × <span class="m-frac"><span class="num">M₁</span><span class="den">M₂</span></span> &nbsp;•&nbsp; <span class="m-frac"><span class="num">S</span><span class="den">V</span></span><sub>lập phương</sub> = <span class="m-frac"><span class="num">6</span><span class="den">a</span></span> &nbsp;•&nbsp; Δm% = <span class="m-frac"><span class="num">m − m₀</span><span class="den">m₀</span></span> × 100%`,
    symbolsHtml: `<code>M₁, M₂</code>: độ phóng đại vật kính; <code>D₁, D₂</code>: đường kính vi trường thực tế (<code>μm</code>); <code>a</code>: kích thước đặc trưng tế bào; <code>m₀, m</code>: khối lượng mô trước và sau ngâm dung dịch; điểm đẳng trương <code>C₀</code> là nơi <code>Δm% = 0%</code>.`,
    operationHtml: `Màng sinh chất cho nước đi qua nhanh nhờ kênh aquaporin nhưng cản chất tan phân cực lớn (saccarozơ) và ion, nên nước luôn khuếch tán ròng từ dung dịch nhược trương (thế nước cao) sang dung dịch ưu trương (thế nước thấp). Đồng thời, khi kích thước tế bào <code>a</code> tăng, thể tích (nhu cầu trao đổi chất) tăng theo bậc <code>a³</code> nhanh hơn diện tích màng <code>a²</code>, buộc tế bào phải duy trì kích thước hiển vi hoặc phân chia để giữ <code>S/V</code> lớn.`,
    applicationsHtml: `Xác định nồng độ dịch truyền tĩnh mạch đẳng trương (<code>NaCl 0,9%</code> hoặc <code>Glucozơ 5%</code>) tránh tan máu hồng cầu; bảo quản thực phẩm bằng muối/đường ưu trương gây co nguyên sinh vi khuẩn nấm mốc; thiết kế lông ruột và lông hút rễ cây để phóng đại tỉ số <code>S/V</code>.`,
    examFormulas: {
      1: '<b>Bài 1:</b> Điểm đẳng trương <code>C₀</code> là nghiệm giao điểm <code>Δm%(C₀) = 0%</code> nội suy tuyến tính giữa mốc nhược trương (<code>Δm &gt; 0</code>) và mốc ưu trương (<code>Δm &lt; 0</code>).',
      2: '<b>Bài 2:</b> Tích <code>D × M</code> của vi trường kính hiển vi là hằng số; tìm được <code>D</code> mới rồi chia cho số tế bào xếp dọc đường kính.',
      3: '<b>Bài 3:</b> Tỉ số <code>S/V</code> của hệ các khối lập phương đồng nhất tỉ lệ nghịch bậc nhất với độ dài cạnh <code>a</code> (<code>S/V = 6/a</code>).',
      4: '<b>Bài 4:</b> Thành xenlulozơ giữ nguyên khoang <code>V₀</code>; tỉ lệ nguyên sinh chất còn lại sau co nguyên sinh bằng <code>(V₀ − ΔV<sub>nước</sub>) ÷ V₀ × 100%</code>.'
    }
  },
  102: {
    name: 'Hệ Thức Xoắn Kép ADN Watson–Crick & Định Luật Bổ Sung Chargaff',
    formulaHtml: `N = 2A + 2G &nbsp;•&nbsp; L = <span class="m-frac"><span class="num">N</span><span class="den">2</span></span> × 3,4 Å &nbsp;•&nbsp; C = <span class="m-frac"><span class="num">N</span><span class="den">20</span></span> &nbsp;•&nbsp; H = 2A + 3G = N + G`,
    symbolsHtml: `<code>N</code>: tổng số nuclêôtit trên cả 2 mạch; <code>L</code>: chiều dài đoạn ADN (<code>1 Å = 10⁻⁴ μm = 0,1 nm</code>); <code>C</code>: số chu kỳ xoắn (mỗi chu kỳ <code>10</code> cặp = <code>20</code> nuclêôtit dài <code>34 Å</code>); <code>H</code>: tổng số liên kết hiđro giữa hai mạch đơn.`,
    operationHtml: `Hai mạch polinuclêôtit xoắn song song ngược chiều (<code>5\'→3\'</code> và <code>3\'→5\'</code>) với đường kính xoắn không đổi <code>20 Å</code>: để giữ khoảng cách hai khung đường–phốtphat đều nhau, một bazơ purin kích thước lớn (<code>A, G</code> — 2 vòng) luôn bắt cặp với một bazơ pirimidin kích thước nhỏ (<code>T, X</code> — 1 vòng) theo đúng cấu hình liên kết hiđro <code>A = T</code> (2 nối) và <code>G ≡ X</code> (3 nối).`,
    applicationsHtml: `Thiết kế nhiệt độ gắn mồi (annealing temperature) trong xét nghiệm PCR chẩn đoán gen; giải trình tự ADN và kiểm chứng độ bền nhiệt hệ gen vi sinh vật cực đoan.`,
    examFormulas: {
      1: '<b>Bài 1:</b> Từ chiều dài <code>L</code> suy ra <code>N = 2L ÷ 3,4</code>; kết hợp <code>%A + %G = 50%</code> để tính <code>A, G</code> và tổng liên kết hiđro <code>H = 2A + 3G</code>.',
      2: '<b>Bài 2:</b> Giải hệ <code>%G + %A = 50%</code> cùng hiệu phần trăm đề cho, sau đó thay vào <code>H</code> để tìm <code>N</code> và số chu kỳ xoắn <code>C = N ÷ 20</code>.',
      3: '<b>Bài 3:</b> Trên từng mạch đơn: <code>A₁ = T₂, T₁ = A₂, G₁ = X₂, X₁ = G₂</code> và tổng 4 loại trên một mạch bằng <code>N ÷ 2 = L ÷ 3,4</code>.',
      4: '<b>Bài 4:</b> Với hai ADN cùng tổng số nuclêôtit <code>N</code>, hiệu số liên kết hiđro bằng đúng hiệu số nuclêôtit loại Guanin: <code>H₁ − H₂ = G₁ − G₂</code>.'
    }
  },
  103: {
    name: 'Định Luật Phân Ly Một Cặp Tính Trạng Của Mendel & Xác Suất Kiểu Gen',
    formulaHtml: `Aa × Aa → <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> AA : <span class="m-frac"><span class="num">2</span><span class="den">4</span></span> Aa : <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> aa &nbsp;•&nbsp; P(AA | A–) = <span class="m-frac"><span class="num">1</span><span class="den">3</span></span> &nbsp;•&nbsp; Aa × aa → <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> Aa : <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> aa`,
    symbolsHtml: `<code>A, a</code>: cặp alen tương ứng trên cặp NST tương đồng; <code>A–</code>: nhóm cá thể mang kiểu hình trội (gồm <code>AA</code> và <code>Aa</code> khi trội hoàn toàn); <code>P(AA | A–)</code>: xác suất có điều kiện cá thể thuần chủng khi đã biết mang kiểu hình trội.`,
    operationHtml: `Trong giảm phân tạo giao tử, hai thành viên của cặp NST tương đồng tách nhau về hai cực, khiến mỗi giao tử chỉ nhận ngẫu nhiên <code>1</code> trong <code>2</code> alen với xác suất ngang nhau (<code>50% : 50%</code> ở cơ thể dị hợp <code>Aa</code>). Sự kết hợp ngẫu nhiên giữa giao tử đực và giao tử cái trong thụ tinh khôi phục lại cặp alen theo quy tắc nhân xác suất.`,
    applicationsHtml: `Kiểm định độ thuần chủng hạt giống nông nghiệp bằng phép lai phân tích hoặc tự thụ phấn; dự báo nguy cơ mang gen lặn gây bệnh di truyền ở người và vật nuôi.`,
    examFormulas: {
      1: '<b>Bài 1:</b> Khi chọn ngẫu nhiên cá thể trong nhóm kiểu hình trội của <code>F₂</code> (<code>Aa × Aa</code>), không gian mẫu thu hẹp còn <code>3</code> phần (<code>1 AA : 2 Aa</code>).',
      2: '<b>Bài 2:</b> Trong phép lai phân tích với <code>aa</code>, tỉ lệ kiểu hình đời con phản ánh trực tiếp tần số giao tử tổng hợp của nhóm bố/mẹ đem kiểm tra.',
      3: '<b>Bài 3:</b> Ở trội không hoàn toàn, mỗi kiểu gen ứng với một kiểu hình riêng nên tỉ lệ kiểu hình <code>Aa × Aa</code> là <code>1 : 2 : 1</code>.',
      4: '<b>Bài 4:</b> Loại bỏ <code>aa</code> ở <code>F₂</code> bắt buộc phải chuẩn hóa lại quần thể giống trước khi tính đóng góp <code>(1/4)aa</code> từ mỗi cây <code>Aa</code> tự thụ phấn.'
    }
  },
  104: {
    name: 'Cân Bằng Trao Đổi Khí Quang Hợp – Hô Hấp & Sinh Lý Thoát Hơi Nước Ở Lá',
    formulaHtml: `P<sub>thực</sub> = P<sub>tổng</sub> − R &nbsp;•&nbsp; 6 CO₂ + 6 H₂O <span class="chem-arrow"><span class="cond">Ánh sáng, DL</span><span class="arr">⟶</span></span> C₆H₁₂O₆ + 6 O₂ &nbsp;•&nbsp; I = <span class="m-frac"><span class="num">k</span><span class="den">d²</span></span>`,
    symbolsHtml: `<code>P<sub>tổng</sub></code>: cường độ quang hợp tổng (thô) tại lục lạp; <code>R</code>: cường độ hô hấp tế bào; <code>P<sub>thực</sub></code>: cường độ quang hợp thực (ròng) đo được qua biến thiên <code>O₂</code> hoặc <code>CO₂</code> bên ngoài lá; <code>d</code>: khoảng cách nguồn sáng điểm.`,
    operationHtml: `Khi chiếu sáng, tế bào hạt đậu quang hợp và bơm tích cực ion <code>K⁺</code> vào không bào làm tăng áp suất thẩm thấu, hút nước gây trương nước và mở khí khổng (do thành trong dày hơn thành ngoài). Khí khổng mở cho <code>CO₂</code> khuếch tán vào phục vụ chu trình cố định cacbon nhưng đồng thời kéo theo hơn <code>85–90%</code> lượng hơi nước thoát ra ngoài.`,
    applicationsHtml: `Điều khiển ánh sáng LED, nồng độ <code>CO₂</code> và chênh lệch nhiệt độ ngày – đêm trong nhà kính thông minh; sử dụng chất chống thoát hơi nước khi chuyển ghép cây giống.`,
    examFormulas: {
      1: '<b>Bài 1:</b> Tích lũy ròng sau 24 giờ bằng <code>t<sub>sáng</sub> × P<sub>thực</sub> − t<sub>tối</sub> × R</code> (tuyệt đối không trừ lặp hô hấp trong giờ chiếu sáng).',
      2: '<b>Bài 2:</b> Bôi vaseline mặt nào thì khóa mặt đó, lượng nước hao hụt phản ánh mặt đối diện; trừ phần cutin trước khi tính riêng cho khí khổng.',
      3: '<b>Bài 3:</b> Bảo toàn nguyên tố Cacbon: số mol glucozơ tích lũy ròng bằng <code>1/6</code> số mol <code>CO₂</code> hấp thụ ròng.',
      4: '<b>Bài 4:</b> Tại điểm bù ánh sáng <code>P<sub>thực</sub> = 0 ⇔ P<sub>tổng</sub> = R</code>; kết hợp định luật quang học <code>P<sub>tổng</sub> ∝ 1/d²</code>.'
    }
  },
  105: {
    name: 'Động Học Chu Kỳ Tim, Lưu Lượng Tim & Phương Trình Thông Khí – Fick',
    formulaHtml: `T = <span class="m-frac"><span class="num">60</span><span class="den">f</span></span> &nbsp;•&nbsp; Q = f × (EDV − ESV) &nbsp;•&nbsp; V̇<sub>A</sub> = f<sub>hh</sub> × (V<sub>T</sub> − V<sub>D</sub>) &nbsp;•&nbsp; Q = <span class="m-frac"><span class="num">V̇(O₂)</span><span class="den">C<sub>a</sub> − C<sub>v</sub></span></span>`,
    symbolsHtml: `<code>f</code>: nhịp tim (nhịp/phút); <code>T</code>: thời gian 1 chu kỳ tim (<code>s</code>); <code>EDV, ESV</code>: thể tích máu thất trái cuối tâm trương và cuối tâm thu (<code>mL</code>); <code>V<sub>T</sub>, V<sub>D</sub></code>: khí lưu thông và khoảng chết giải phẫu (<code>mL</code>); <code>C<sub>a</sub>, C<sub>v</sub></code>: hàm lượng <code>O₂</code> máu động mạch và tĩnh mạch trộn (<code>mL/L</code>).`,
    operationHtml: `Hệ dẫn truyền tự động của tim (nút xoang nhĩ → nút nhĩ thất → bó His → mạng Purkinje) phát xung nhịp nhàng làm tâm nhĩ co trước (<code>0,1 s</code>) đẩy nốt máu xuống thất, kế đến tâm thất co (<code>0,3 s</code>) đóng van nhĩ–thất và mở van bán nguyệt bơm máu ra động mạch, rồi cả tim dãn chung (<code>0,4 s</code>). Tại phổi, thông khí phế nang duy trì phân áp <code>O₂</code> cao giúp máu mao mạch phổi bão hòa ôxi theo định luật bảo toàn Fick.`,
    applicationsHtml: `Đọc siêu âm tim đánh giá suy tim qua phân suất tống máu <code>EF</code>; cài đặt thể tích khí lưu thông máy thở hồi sức (luôn phải vượt xa khoảng chết <code>V<sub>D</sub></code>); thông tim đo lưu lượng tim bằng nguyên lý Fick.`,
    examFormulas: {
      1: '<b>Bài 1:</b> Trong một chu kỳ <code>T = 0,8 s</code>, tâm thất chỉ co <code>0,3 s</code> và nghỉ suốt <code>0,8 − 0,3 = 0,5 s</code> (gồm cả pha dãn chung lẫn pha nhĩ co).',
      2: '<b>Bài 2:</b> Thể tích tâm thu <code>V<sub>s</sub> = EDV − ESV</code>; lưu lượng tim <code>Q = f × V<sub>s</sub></code> (nhớ đổi <code>1000 mL = 1 L</code>).',
      3: '<b>Bài 3:</b> Trừ khoảng chết giải phẫu <code>V<sub>D</sub></code> ở từng nhịp thở trước khi nhân tần số hô hấp <code>f<sub>hh</sub></code>.',
      4: '<b>Bài 4:</b> Theo bảo toàn khối lượng <code>O₂</code> của Fick, lưu lượng máu qua phổi bằng tốc độ hấp thụ <code>O₂</code> chia cho hiệu nồng độ <code>O₂</code> động mạch – tĩnh mạch.'
    }
  },
  106: {
    name: 'Quy Luật Lưới Thức Ăn, Khuếch Đại Sinh Học Độc Tố & Thác Dinh Dưỡng',
    formulaHtml: `C<sub>n</sub> = C₁ × k<sup>n−1</sup> &nbsp;•&nbsp; m<sub>nguồn</sub> = <span class="m-frac"><span class="num">m<sub>đích</sub></span><span class="den">H₁ × H₂ × ···</span></span> &nbsp;•&nbsp; N(v) = ∑ N(u<sub>con mồi</sub>)`,
    symbolsHtml: `<code>C₁, C<sub>n</sub></code>: nồng độ độc tố bền vững (<code>ppm</code>) ở bậc dinh dưỡng cấp 1 và cấp <code>n</code>; <code>k</code>: hệ số khuếch đại mỗi bước truyền; <code>H<sub>i</sub></code>: hiệu suất chuyển hóa sinh khối giữa hai bậc kế tiếp; <code>N(v)</code>: số đường truyền thức ăn tới loài <code>v</code>.`,
    operationHtml: `Năng lượng và sinh khối giảm mạnh (khoảng <code>90%</code> mỗi bậc) khi đi lên đỉnh lưới thức ăn do tiêu hao hô hấp và phần không tiêu hóa được; ngược lại, các độc tố kỵ nước bền vững (<code>DDT, PCB, CH₃Hg⁺</code>) không bị phân hủy nên bị cô đặc ngược chiều lên các loài ăn thịt đỉnh (khuếch đại sinh học). Sự biến động của loài săn mồi đỉnh tạo hiệu ứng lan truyền luân phiên dấu xuống tận sinh vật sản xuất (thác dinh dưỡng).`,
    applicationsHtml: `Giám sát an toàn thực phẩm thủy sản đối với cá săn mồi tầng đỉnh (cá ngừ đại dương, cá kiếm); đấu tranh sinh học bảo vệ mùa màng bằng thiên địch tự nhiên thay cho thuốc trừ sâu hóa học.`,
    examFormulas: {
      1: '<b>Bài 1:</b> Chuỗi gồm <code>n</code> bậc dinh dưỡng chỉ có <code>n − 1</code> bước chuyển tiếp, nên nồng độ độc tố nhân với <code>k<sup>n−1</sup></code>.',
      2: '<b>Bài 2:</b> Đếm số chuỗi thức ăn trên lưới phức tạp bằng quy hoạch động cộng dồn số đường đi tại từng nút từ sinh vật sản xuất lên tiêu thụ đỉnh.',
      3: '<b>Bài 3:</b> Tách sinh khối đầu ra của loài ăn tạp theo tỷ trọng từng nhánh chuỗi thức ăn rồi chia ngược cho tích hiệu suất của nhánh tương ứng.',
      4: '<b>Bài 4:</b> Sức tàn phá thảm thực vật tỉ lệ thuận với phần trăm con mồi ăn cỏ <b>còn sống sót</b> (<code>100% − %bị diệt</code>), không phải phần trăm bị diệt!'
    }
  }
};

/* ==========================================================================
   SƯ PHẠM CHUYÊN SÂU 6 TRỤ CỘT CẤP ĐỘ 1 (101..106)
   ========================================================================== */
window.DEEP_PEDAGOGY_LEVEL_1 = {
  101: {
    theoryConditionsHtml: `Quy luật nội suy tuyến tính điểm đẳng trương áp dụng tốt nhất ở vùng lân cận nồng độ đẳng trương (nơi thành tế bào chưa đạt giới hạn trương cứng tối đa và màng chưa bị tổn thương không hồi phục). Công thức <code>D₁M₁ = D₂M₂</code> áp dụng khi giữ nguyên thị kính và chiều dài ống kính cơ học.`,
    applicationsBoostHtml: `<b>Liên hệ Y sinh &amp; Công nghệ Nano:</b> Kính hiển vi huỳnh quang siêu phân giải và vi lưu thể (microfluidics) ngày nay sử dụng chính tỉ số <code>S/V</code> cực lớn của vi kênh để tăng tốc độ phản ứng chẩn đoán kháng nguyên lên hàng trăm lần so với ống nghiệm thường.`,
    problems: {
      1: {
        howToThinkHtml: `Thấy một mốc tăng khối lượng (<code>+</code>) và một mốc giảm khối lượng (<code>−</code>) ⇒ Điểm cân bằng <code>0%</code> chắc chắn nằm kẹp giữa hai nồng độ đó theo tỉ lệ khoảng cách ngược với độ lớn biến thiên.`,
        theoryApplyHtml: `Đổi hoặc không đổi ra phần trăm đều được vì <code>m₀ = 4,00 g</code> giống nhau ở mọi mẫu; lập tỉ số <code>0,24 : 0,16 = 3 : 2</code> trên đoạn <code>[0,20; 0,40]</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Nếu ngâm một thanh khoai tây cùng loại (<code>m₀ = 4,00 g</code>) vào cốc saccarozơ <code>0,26 M</code> trong cùng thời gian <code>60 phút</code>, khối lượng thanh khoai tây sau khi vớt ra sẽ là bao nhiêu gam? (<i>Gợi ý: 4,12 g</i>).`
      },
      2: {
        howToThinkHtml: `Phóng to ảnh lên <code>4</code> lần qua cùng một khung cửa sổ tròn cố định thì đoạn thước thực tế lọt vào cửa sổ phải ngắn đi <code>4</code> lần.`,
        theoryApplyHtml: `Đổi <code>1,80 mm = 1800 μm</code> trước để toàn bộ phép chia cho kết quả nguyên đẹp theo đơn vị chuẩn tế bào học <code>μm</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Nếu hỏi <i>diện tích</i> vùng mẫu vật nhìn thấy trong vi trường ở vật kính <code>40×</code> giảm đi bao nhiêu lần so với ở vật kính <code>10×</code>, đáp số sẽ là bao nhiêu? (<i>Đáp số: giảm 4² = 16 lần!</i>).`
      },
      3: {
        howToThinkHtml: `Đừng vội tính thể tích lẻ từng khối nhỏ nếu chỉ cần tỉ số! Rút gọn đại số <code>6a² / a³ = 6/a</code> biến bài toán 3D thành phép chia 1 dòng.`,
        theoryApplyHtml: `Áp dụng bất biến <code>(∑S) / (∑V) = 6/a</code> cho mọi hệ gồm các khối lập phương bằng nhau.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Với hai tế bào hình cầu bán kính <code>R₁ = 30 μm</code> và <code>R₂ = 10 μm</code>, tế bào nhỏ có tỉ số <code>S/V</code> gấp mấy lần tế bào lớn? (<i>Gợi ý: S/V cầu = 3/R ⇒ gấp 3 lần</i>).`
      },
      4: {
        howToThinkHtml: `Vẽ hai đường viền lồng nhau: khung chữ nhật ngoài là thành xenlulozơ cứng bất biến <code>V₀</code>, túi tròn bên trong là khối nguyên sinh chất co lại khi trừ đi <code>ΔV</code> nước mất.`,
        theoryApplyHtml: `Phân biệt rõ thể tích toàn tế bào giới hạn bởi thành (<code>2400 μm³</code>) với thể tích khối nguyên sinh chất sống (<code>1800 μm³</code>).`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Nếu nhỏ nước cất trở lại tiêu bản (hiện tượng <i>phản co nguyên sinh</i>), khối nguyên sinh chất tối đa chỉ nở lại tới <code>2400 μm³</code> mà không vỡ tung như hồng cầu — hãy giải thích nhờ áp suất trương <code>Ψp</code> của thành tế bào!`
      }
    }
  },
  102: {
    theoryConditionsHtml: `Quy tắc Chargaff <code>A = T, G = X</code> và <code>%A + %G = 50%</code> chỉ nghiệm đúng cho <b>ADN mạch kép</b> hoàn chỉnh (không áp dụng cho ADN mạch đơn của một số thực khuẩn thể như <code>ΦX174</code> hay phân tử <code>ARN</code> mạch đơn!).`,
    applicationsBoostHtml: `<b>Liên hệ Tin sinh học &amp; Giải trình tự thế hệ mới (NGS):</b> Chỉ số <code>GC-content</code> là thông số đầu tiên các phần mềm lắp ráp hệ gen kiểm tra để phát hiện vùng đảo gen ngoại lai hoặc dự đoán cấu trúc bậc hai bền vững của axit nucleic.`,
    problems: {
      1: {
        howToThinkHtml: `Chiều dài <code>L</code> luôn là chìa khóa mở ra tổng số nuclêôtit <code>N</code>; từ <code>N</code> và <code>%A</code> mọi đại lượng khác của gen đều suy ra tất định.`,
        theoryApplyHtml: `Dùng song song <code>H = 2A + 3G</code> và hệ thức kiểm tra nhanh <code>H = N + G</code> để khóa chặt sai số tính nhẩm.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Tính tổng số liên kết cộng hóa trị phốtphođieste nối giữa các nuclêôtit trên hai mạch của đoạn ADN mạch thẳng dài <code>4080 Å</code> trên (<i>Gợi ý: N − 2 = 2398 liên kết</i>).`
      },
      2: {
        howToThinkHtml: `Gặp "hiệu phần trăm với loại không bổ sung" ⇒ ghép ngay với tổng bất biến <code>50%</code> để giải bài toán tìm hai số biết tổng và hiệu của Tiểu học!`,
        theoryApplyHtml: `Biểu diễn <code>H = (2·%A + 3·%G) × N</code> giúp tìm thẳng <code>N</code> mà không cần qua biến trung gian.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Tính khối lượng phân tử xấp xỉ của gen trên theo đơn vị đvC (amu), biết khối lượng trung bình mỗi nuclêôtit là <code>300 đvC</code> (<i>Đáp số: 3000 × 300 = 9 × 10⁵ đvC</i>).`
      },
      3: {
        howToThinkHtml: `Lập bảng 2 dòng × 4 cột cho Mạch 1 <code>(A₁, T₁, G₁, X₁)</code> và Mạch 2 <code>(T₂, A₂, X₂, G₂)</code> sao cho mỗi cặp đồng nhất nằm thẳng cột nhau!`,
        theoryApplyHtml: `Mỗi cột trên bảng mạch kép có hai ô bằng nhau hệt, và tổng 4 ô trên một dòng bằng <code>L ÷ 3,4</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Nếu mạch 1 ở Bài 3 làm mạch khuôn phiên mã tổng hợp 1 phân tử <code>mARN</code>, phân tử <code>mARN</code> đó có bao nhiêu ribônuclêôtit loại <code>U, A, G, X</code>? (<i>Gợi ý: rU = A₁ = 250, rA = T₁ = 350, rX = G₁ = 400, rG = X₁ = 500</i>).`
      },
      4: {
        howToThinkHtml: `Hai phân tử cùng chiều dài có chung nền <code>2</code> liên kết hiđro trên mỗi cặp bazơ; phần chênh lệch liên kết hiđro chính là chênh lệch số cặp <code>G≡X</code>.`,
        theoryApplyHtml: `Rút gọn <code>ΔH = (N + G₁) − (N + G₂) = G₁ − G₂</code> giúp tránh hoàn toàn các phép nhân lớn.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Trong hai mẫu <code>ADN-I</code> và <code>ADN-II</code> ở Bài 4, mẫu nào có nhiệt độ nóng chảy <code>T<sub>m</sub></code> cao hơn khi đun nóng dung dịch đệm? (<i>Đáp số: ADN-I vì có nhiều hơn 200 liên kết hiđro</i>).`
      }
    }
  },
  103: {
    theoryConditionsHtml: `Quy luật phân ly <code>3 : 1</code> về kiểu hình của Mendel đòi hỏi 4 điều kiện: (1) Bố mẹ thuần chủng tương phản; (2) Alen trội là trội hoàn toàn; (3) Số lượng cá thể đời lai đủ lớn để giảm sai số thống kê; (4) Các loại giao tử và các kiểu gen hợp tử có sức sống ngang nhau.`,
    applicationsBoostHtml: `<b>Liên hệ Chọn giống Phân tử (Marker-Assisted Selection):</b> Ngày nay thay vì phải chờ trồng <code>F₃</code> mất cả vụ mùa để phân biệt cây <code>AA</code> (<code>1/3</code>) với cây <code>Aa</code> (<code>2/3</code>), các viện giống lúa dùng chỉ thị phân tử PCR trên mẩu lá mầm để chọn chính xác 100% cây <code>AA</code> ngay từ tuần đầu tiên!`,
    problems: {
      1: {
        howToThinkHtml: `Đọc cực kỹ cụm từ sau chữ "Trong số...": "trong tổng số cây <code>F₂</code>" chia cho <code>4</code>, còn "trong số các cây hoa đỏ ở <code>F₂</code>" bắt buộc chia cho <code>3</code>!`,
        theoryApplyHtml: `Xác suất có điều kiện <code>P(A ∩ B) / P(B) = (1/4) / (3/4) = 1/3</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Nếu chọn ngẫu nhiên <code>2</code> cây hoa đỏ ở <code>F₂</code> đem giao phấn với nhau, xác suất để đời con xuất hiện cây hoa trắng là bao nhiêu? (<i>Gợi ý: Cả 2 cây đều phải là Aa ⇒ 2/3 × 2/3 = 4/9 phép lai Aa×Aa, hoặc nhân tiếp 1/4 nếu hỏi xác suất 1 hạt cụ thể là trắng = 1/9</i>).`
      },
      2: {
        howToThinkHtml: `Gặp một tập hợp nhiều kiểu gen cùng đem lai phân tích ⇒ quy toàn bộ tập hợp đó về một "bể giao tử chung" có trọng số.`,
        theoryApplyHtml: `Tần số alen lặn <code>q(a)</code> của lô cây đỏ bằng một nửa tỉ lệ cây dị hợp <code>Aa</code>: <code>q = 40% ÷ 2 = 20%</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Ngược lại, nếu đem lai phân tích một lô hạt giống cà chua quả đỏ khác mà đời con xuất hiện <code>8%</code> cây quả vàng, hỏi lô giống ban đầu có bao nhiêu phần trăm cây không thuần chủng (<code>Aa</code>)? (<i>Đáp số: 2 × 8% = 16%</i>).`
      },
      3: {
        howToThinkHtml: `Nhận diện từ khóa "trội không hoàn toàn / kiểu hình trung gian" ⇒ gạch bỏ ngay tỉ lệ <code>3 : 1</code>, thay bằng ánh xạ 1–1 giữa kiểu gen và kiểu hình <code>1 : 2 : 1</code>.`,
        theoryApplyHtml: `Mọi cây hoa hồng đều chắc chắn có kiểu gen <code>Aa</code> mà không cần bất kỳ phép lai kiểm tra nào.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Phép lai nào ở cây hoa phấn sẽ cho đời con <code>100%</code> hoa hồng đồng nhất? (<i>Đáp số: Lai cây hoa đỏ AA với cây hoa trắng aa! Phép lai hồng × hồng không bao giờ giữ được giống thuần hoa hồng</i>).`
      },
      4: {
        howToThinkHtml: `Mỗi khi có bước "loại bỏ / chết phôi / nhổ bỏ" một nhóm kiểu gen, thao tác toán học đầu tiên BẮT BUỘC là chia lại các tỉ lệ còn sống cho tổng phần sống sót để tổng mới bằng <code>1</code>!`,
        theoryApplyHtml: `Sau chuẩn hóa <code>1/3 AA : 2/3 Aa</code>, áp dụng quy tắc tự thụ phấn <code>Aa → 1/4 AA : 1/2 Aa : 1/4 aa</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Nếu ở <code>F₃</code> lại tiếp tục nhổ bỏ cây thân thấp rồi cho nhóm thân cao <code>F₃</code> tự thụ phấn sang <code>F₄</code>, tỉ lệ thân thấp ở <code>F₄</code> giảm còn bao nhiêu? (<i>Gợi ý: Thân cao F₃ là 3/5 AA : 2/5 Aa ⇒ aa(F₄) = 2/5 × 1/4 = 1/10</i>).`
      }
    }
  },
  104: {
    theoryConditionsHtml: `Giả thiết tốc độ hô hấp ngoài sáng bằng hô hấp trong tối là mô hình chuẩn ở cấp THCS/IJSO Jr (ở bậc THPT chuyên sâu sẽ bổ sung thêm <i>hô hấp sáng</i> ở thực vật <code>C₃</code> khi <code>O₂</code> cao, <code>CO₂</code> thấp). Phương trình <code>I = k/d²</code> đúng khi kích thước bóng đèn nhỏ hơn nhiều so với khoảng cách <code>d</code>.`,
    applicationsBoostHtml: `<b>Liên hệ Nông nghiệp Vũ trụ &amp; Trạm Không gian (ISS):</b> Các buồng sinh thái khép kín nuôi tảo *Chlorella* và rau xanh trên tàu vũ trụ tính toán chính xác từng mililit <code>O₂</code> tích lũy ròng và lượng glucozơ tạo thành để tái tạo dưỡng khí cho phi hành gia.`,
    problems: {
      1: {
        howToThinkHtml: `Vẽ trục số thẳng đứng: gốc <code>0</code> là điểm bù; cảm biến đo ngoài sáng đọc đoạn từ <code>0</code> lên <code>+18</code> (đã trừ ngầm đoạn âm <code>−6</code> của hô hấp bên dưới gốc <code>0</code>!).`,
        theoryApplyHtml: `Kiểm tra chéo bằng cả 2 công thức <code>10×P<sub>thực</sub> − 14×R</code> và <code>10×(P<sub>thực</sub> + R) − 24×R</code> để đảm bảo không bao giờ trừ nhầm 2 lần.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Với cùng cành rong ở Bài 1, trong một ngày <code>24 giờ</code> cần chiếu sáng tối thiểu bao nhiêu giờ để lượng <code>O₂</code> tích lũy ròng của bình không bị âm (<code>ΔV ≥ 0</code>)? (<i>Gợi ý: 24t − 6×24 ≥ 0 ⇒ t ≥ 6 giờ</i>).`
      },
      2: {
        howToThinkHtml: `Đặt ẩn rõ ràng cho 3 thành phần thoát hơi nước trên một chiếc lá: <code>C<sub>trên</sub></code> (cutin trên), <code>C<sub>dưới</sub></code> (cutin dưới) và <code>K<sub>dưới</sub></code> (khí khổng dưới).`,
        theoryApplyHtml: `Bôi mặt trên ⇒ chỉ còn <code>C<sub>dưới</sub> + K<sub>dưới</sub> = 720 mg</code>; bôi mặt dưới ⇒ chỉ còn <code>C<sub>trên</sub> = 80 mg</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Biết mật độ khí khổng mặt dưới là <code>250 khí khổng/mm²</code> (<code>25 000 khí khổng/cm²</code>), hãy tính lượng nước thoát qua trung bình <code>1</code> lỗ khí khổng trong <code>1 giờ</code> theo đơn vị nanogam (<code>ng</code>)! (<i>Đáp số: 16 mg ÷ 25 000 = 0,00064 mg = 640 ng/giờ</i>).`
      },
      3: {
        howToThinkHtml: `Không cần nhớ hệ số khối lượng phức tạp — chỉ cần nhớ mọi nguyên tử <code>C</code> trong <code>CO₂</code> hấp thụ ròng đều đi vào phân tử <code>C₆H₁₂O₆</code>.`,
        theoryApplyHtml: `Chuyển khối lượng <code>CO₂</code> sang số mol (<code>÷ 44</code>), chia <code>6</code> ra số mol glucozơ, rồi nhân <code>180</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Đồng thời với việc tích lũy <code>18 g</code> glucozơ trong <code>10 giờ</code> đó, cây cà chua đã giải phóng ròng bao nhiêu gam khí <code>O₂</code> ra buồng kính? (<i>Gợi ý: n(O₂) = n(CO₂) = 0,60 mol ⇒ m(O₂) = 0,60 × 32 = 19,2 g</i>).`
      },
      4: {
        howToThinkHtml: `Lập bảng 3 cột <code>(Khoảng cách d | Quang hợp tổng P<sub>tổng</sub> | Quang hợp thực P<sub>thực</sub>)</code> để thấy ngay chỉ có cột giữa <code>P<sub>tổng</sub></code> mới tuân theo quy luật <code>1/d²</code>.`,
        theoryApplyHtml: `Cộng bù <code>R = 5</code> vào <code>P<sub>thực</sub> = 15</code> được <code>P<sub>tổng</sub> = 20</code> trước khi lấy căn tỉ số bình phương khoảng cách.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Nếu đưa đèn lại gần tới khoảng cách <code>d₂ = 10 cm</code> (giả sử vẫn chưa bão hòa sáng), tốc độ giải phóng khí <code>O₂</code> ròng <code>P<sub>thực</sub></code> sẽ bằng bao nhiêu? (<i>Gợi ý: P<sub>tổng</sub> tăng 4 lần lên 80 ⇒ P<sub>thực</sub> = 80 − 5 = 75 đơn vị/phút</i>).`
      }
    }
  },
  105: {
    theoryConditionsHtml: `Tỉ lệ 3 pha <code>0,1 s : 0,3 s : 0,4 s</code> ứng với nhịp tim chuẩn lúc nghỉ <code>75 nhịp/phút</code> (<code>T = 0,8 s</code>). Khi gắng sức làm nhịp tim tăng, cả chu kỳ rút ngắn nhưng thời gian tâm trương rút ngắn nhiều hơn thời gian tâm thu. Phương trình Fick giả định trạng thái ổn định (steady state) và phổi bản thân tiêu thụ lượng <code>O₂</code> không đáng kể so với toàn cơ thể.`,
    applicationsBoostHtml: `<b>Liên hệ Y học Thể thao &amp; Chăm sóc Tích cực (ICU):</b> Các đồng hồ thông minh đo <code>VO₂ max</code> và thiết bị PiCCO trong hồi sức cấp cứu đều vận hành dựa trên các biến thể hiện đại của phương trình lưu lượng tim <code>Q = f × Vs</code> và nguyên lý pha loãng/bảo toàn Fick.`,
    problems: {
      1: {
        howToThinkHtml: `Vẽ hai băng thời gian song song dài <code>0,8 ô</code> cho Tâm nhĩ và Tâm thất: băng Tâm thất chỉ tô màu làm việc ở <code>0,3 ô</code> giữa, còn <code>0,1 ô</code> đầu và <code>0,4 ô</code> cuối đều để trắng (nghỉ)!`,
        theoryApplyHtml: `Thời gian nghỉ của một buồng tim luôn bằng tổng chu kỳ trừ thời gian buồng tim đó co: <code>T − t<sub>co</sub></code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Cũng trong <code>24 giờ</code> chuẩn đó, cơ <b>tâm nhĩ</b> được nghỉ ngơi tổng cộng bao nhiêu giờ? (<i>Đáp số: (0,7 ÷ 0,8) × 24 = 21 giờ!</i>).`
      },
      2: {
        howToThinkHtml: `Tưởng tượng buồng tâm thất trái như một ống tiêm chứa sẵn <code>140 mL</code> nhưng pít-tông chỉ đẩy tới vạch <code>50 mL</code> thì dừng — lượng dịch bơm ra mỗi nhịp chỉ là phần hiệu số <code>90 mL</code>.`,
        theoryApplyHtml: `Luôn kiểm tra đơn vị cuối cùng: đề hỏi <code>L/phút</code> thì phải chia tích <code>mL/phút</code> cho <code>1000</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Một vận động viên marathon có lưu lượng tim lúc nghỉ <code>5,4 L/phút</code> nhưng thể tích tâm thu đạt tới <code>120 mL/nhịp</code> nhờ cơ tim dày khỏe. Hỏi nhịp tim lúc nghỉ của vận động viên này là bao nhiêu nhịp/phút? (<i>Đáp số: 5400 ÷ 120 = 45 nhịp/phút — hiện tượng nhịp chậm sinh lý ở VĐV sức bền!</i>).`
      },
      3: {
        howToThinkHtml: `Ống thở lặn (snorkel) quá dài gây nguy hiểm vì nó cộng thêm thể tích vào khoảng chết <code>V<sub>D</sub></code>! Mỗi nhịp thở phải trừ xong <code>V<sub>D</sub></code> mới nhân tần số thở.`,
        theoryApplyHtml: `Áp dụng công thức <code>V̇<sub>A</sub> = f<sub>hh</sub> × (V<sub>T</sub> − V<sub>D</sub>)</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Nếu học sinh trên ngậm thêm một ống thở lặn có dung tích <code>100 mL</code> mà vẫn giữ nhịp thở <code>16 nhịp/phút</code>, học sinh phải hít sâu đạt thể tích lưu thông <code>V<sub>T</sub></code> bằng bao nhiêu <code>mL</code> để duy trì thông khí phế nang <code>5,6 L/phút</code> như cũ? (<i>Đáp số: 350 + 150 + 100 = 600 mL</i>).`
      },
      4: {
        howToThinkHtml: `Đặt câu hỏi đơn giản: "Mỗi lít máu đi qua phổi chở thêm được bao nhiêu mililit ôxi?" ⇒ Lấy tổng lượng ôxi cần chở mỗi phút chia cho sức chở thêm của 1 lít máu.`,
        theoryApplyHtml: `Chênh lệch nồng độ ôxi động – tĩnh mạch <code>C<sub>a</sub> − C<sub>v</sub> = 200 − 150 = 50 mL O₂/L</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Khi người này chạy bộ, mức tiêu thụ <code>O₂</code> tăng gấp <code>6</code> lần lên <code>1500 mL/phút</code>, đồng thời mô cơ rút ôxi mạnh hơn làm máu tĩnh mạch trộn chỉ còn <code>100 mL O₂/L</code> (máu động mạch vẫn giữ <code>200 mL O₂/L</code>). Tính lưu lượng tim khi đó! (<i>Đáp số: 1500 ÷ (200 − 100) = 15 L/phút</i>).`
      }
    }
  },
  106: {
    theoryConditionsHtml: `Công thức khuếch đại độc tố <code>C<sub>n</sub> = C₁·k<sup>n−1</sup></code> áp dụng cho các chất ô nhiễm hữu cơ khó phân hủy (POPs) hoặc kim loại nặng hữu cơ hóa có thời gian bán thải sinh học rất dài. Mô hình thác dinh dưỡng ngắn hạn giả định chưa có loài thiên địch khác kịp bù đắp hốc sinh thái trống.`,
    applicationsBoostHtml: `<b>Liên hệ Sinh thái Bảo tồn Hiện đại:</b> Việc tái thả Sói xám trở lại Vườn Quốc gia Yellowstone (Mỹ, 1995) đã tạo ra một thác dinh dưỡng nổi tiếng toàn cầu: sói kiểm soát nai sừng tấm, giúp rừng liễu và dương xỉ ven suối phục hồi, kéo theo hải ly và chim hót quay trở lại!`,
    problems: {
      1: {
        howToThinkHtml: `Luôn đếm số dấu mũi tên <code>→</code> trong chuỗi thức ăn để làm số mũ cho hệ số khuếch đại <code>k</code>.`,
        theoryApplyHtml: `Chuỗi 4 mắt xích có 3 dấu mũi tên ⇒ <code>C₄ = 0,004 × 15³ = 13,5 ppm</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Nếu ngưỡng an toàn tối đa của metyl thủy ngân trong thực phẩm cho người là <code>0,5 ppm</code>, loài cá nào trong chuỗi thức ăn ở Bài 1 đã vượt ngưỡng nguy hiểm không được đánh bắt làm thực phẩm? (<i>Đáp số: Cá trích nhỏ đã đạt 0,90 ppm &gt; 0,5 ppm!</i>).`
      },
      2: {
        howToThinkHtml: `Biến lưới thức ăn thành bài toán đếm số đường đi trên sơ đồ giao thông một chiều (giống quy hoạch động lưới ô vuông trong Toán Olympiad!).`,
        theoryApplyHtml: `Mỗi loài có số đường đi từ gốc bằng tổng số đường đi của tất cả các loài làm thức ăn trực tiếp cho nó.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Trong lưới thức ăn ở Bài 2, nếu loài <code>Chim sẻ</code> bị tuyệt chủng cục bộ do dịch bệnh, số chuỗi thức ăn hoàn chỉnh dẫn tới <code>Đại bàng</code> còn lại bao nhiêu chuỗi? (<i>Đáp số: mất 2 chuỗi qua Chim sẻ, còn lại 6 − 2 = 4 chuỗi</i>).`
      },
      3: {
        howToThinkHtml: `Vẽ sơ đồ ngược từ phải sang trái bắt đầu từ <code>10 kg</code> cá rô phi tách làm hai mũi tên <code>6 kg</code> và <code>4 kg</code>; mỗi lần lùi qua 1 bậc dinh dưỡng thì nhân <code>10</code>.`,
        theoryApplyHtml: `Không bao giờ gộp trung bình cộng số bậc dinh dưỡng (không có "bậc 1,4" trong lũy thừa hàm mũ!).`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Nếu điều chỉnh thức ăn để cá rô phi ăn <code>80%</code> từ Tảo lục và chỉ <code>20%</code> từ Giáp xác, lượng Tảo lục cần để tạo <code>10 kg</code> cá giảm xuống còn bao nhiêu kg? (<i>Đáp số: 8÷0,1 + 2÷0,01 = 80 + 200 = 280 kg, tiết kiệm được 180 kg Tảo!</i>).`
      },
      4: {
        howToThinkHtml: `Gạch chân từ khóa ngược chiều: đề cho phần trăm sâu <i>bị Nhện diệt</i>, nhưng lượng lá mất đi lại do số sâu <i>sống sót</i> quyết định!`,
        theoryApplyHtml: `Đổi ngay <code>75% bị diệt → 25% sống sót</code> và <code>25% bị diệt → 75% sống sót</code> trước khi đặt phép tính tỉ lệ.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Muốn lượng lá cây bụi bị sâu ăn giảm xuống chỉ còn <code>60 kg/tháng</code>, các nhà bảo tồn cần phục hồi quần thể Nhện sao cho chúng tiêu diệt được bao nhiêu phần trăm sâu non mỗi tháng? (<i>Đáp số: Sâu sống sót còn 12,5% ⇒ Nhện phải diệt 87,5%</i>).`
      }
    }
  }
};
