/* ==========================================================================
   SINH HỌC OLYMPIAD STUDIO — CẤP ĐỘ 3 (LỚP 10–11 CHUYÊN THPT, OLYMPIC 30/4,
   DUYÊN HẢI BẮC BỘ, USABO OPEN & BRITISH BIOLOGY OLYMPIAD BBO)
   6 Chuyên Đề Cốt Lõi (301..306) × 4 Bài Toán Tiến Bộ = 24 Bài Hoàn Chỉnh
   ========================================================================== */

const F3 = (n, d) => `<span class="m-frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;

window.COMPILED_LEVEL_3 = [
  // ==========================================================================
  // CHUYÊN ĐỀ 301: ĐỘNG HỌC ENZYME MICHAELIS–MENTEN & CHẤT ỨC CHẾ
  // ==========================================================================
  {
    id: 301,
    grade: 3,
    domain: 'cell',
    curriculumRank: 1,
    traditions: ['us', 'uk_eu', 'vn'],
    topic: 'Chuyên đề 1: Động Học Enzyme Michaelis–Menten (Km, Vmax) & Cơ Chế Chất Ức Chế',
    shortTitle: 'Động Học Enzyme Michaelis–Menten (Km, Vmax) & Chất Ức Chế Cạnh Tranh',
    title: 'Xác Định Hằng Số Michaelis Km Và Tốc Độ Ban Đầu Của Hexokinase',
    exam: 'USABO Open Exam & Campbell Biology — Hóa Sinh Tế Bào',
    stars: 3,
    vizId: 'bio_301_michaelis',
    vizTitle: 'Phòng Thí Nghiệm Động Học Enzyme Michaelis–Menten & Nghịch Đảo Kép Lineweaver–Burk',
    vizGuideHtml: 'Kéo thanh trượt nồng độ cơ chất <code>[S]</code> và bật/tắt chế độ ức chế để quan sát độ bão hòa phức hệ <code>ES</code> cùng sự dịch chuyển đồ thị.',
    answerUnit: 'μmol/(L·phút)',
    answerTolerance: { value: 135, relTol: 0.008, absTol: 0.5 },
    answerPlaceholder: 'Nhập tốc độ ban đầu v₂...',
    acceptedAnswers: ['135', '135.0'],
    statementHtml: `<p>Trong thí nghiệm khảo sát động học enzyme <i>hexokinase</i> tinh sạch ở 37 °C và pH = 7.4 với nồng độ enzyme tổng cộng cố định, người ta đo tốc độ phản ứng ban đầu <code>v₀</code> (ngay khi lượng sản phẩm tạo thành còn rất nhỏ chưa xảy ra phản ứng nghịch) theo nồng độ cơ chất D-glucose <code>[S]</code>. Khi nồng độ cơ chất là <code>[S]₁ = 0.20 mM</code> thì tốc độ ban đầu đạt <code>v₁ = 60 μmol/(L·phút)</code>; khi nâng nồng độ cơ chất lên rất cao tới trạng thái bão hòa hoàn toàn trung tâm hoạt động của enzyme thì tốc độ cực đại đạt <code>Vmax = 180 μmol/(L·phút)</code>. Biết enzyme tuân theo phương trình động học đơn cơ chất Michaelis–Menten cổ điển.</p><p>Tính tốc độ phản ứng ban đầu <code>v₂</code> (theo đơn vị μmol/(L·phút)) khi nồng độ cơ chất D-glucose là <code>[S]₂ = 1.20 mM</code>.</p>`,
    hints: [
      'Tốc độ ban đầu v₀ liên hệ phi tuyến (hypebol) với nồng độ cơ chất [S] qua hai thông số đặc trưng của hệ enzyme là Vmax và hằng số Michaelis Km — tuyệt đối không được lấy quy tắc tam suất tuyến tính!',
      'Áp dụng phương trình Michaelis–Menten v₀ = (Vmax × [S]) / (Km + [S]) tại điểm đo thứ nhất ([S]₁ = 0.20 mM, v₁ = 60, Vmax = 180) để giải tìm hằng số Km của hexokinase.',
      'Sau khi tìm được Km (theo mM), nhận xét tỉ số [S]₂ / Km tại mốc 1.20 mM rồi thay vào phương trình Michaelis–Menten để tính chính xác v₂.'
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Khác với phản ứng hóa học bậc nhất thông thường, enzyme có số lượng trung tâm hoạt động hữu hạn. Khi <code>[S]</code> tăng dần, phân số trung tâm hoạt động bị chiếm chỗ <code>f<sub>ES</sub> = [ES] / [E]<sub>t</sub> = [S] / (K<sub>m</sub> + [S])</code> tiến dần tới giới hạn bão hòa 100%.</p><ol><li><b>Bước mở khóa 1:</b> Tại điểm đo đầu tiên, tỉ số bão hòa enzyme là <code>v₁ / V<sub>max</sub> = 60 / 180 = 1/3</code>, nghĩa là cứ 3 phân tử enzyme thì có 1 phân tử đang gắn cơ chất (<code>[S]₁ : K<sub>m</sub> = 1 : 2</code>).</li><li><b>Bước mở khóa 2:</b> Từ <code>K<sub>m</sub> = 2 × [S]₁ = 0.40 mM</code>, tại mốc mới <code>[S]₂ = 1.20 mM</code> nồng độ cơ chất gấp đúng 3 lần <code>K<sub>m</sub></code>, suy ra ngay phân số bão hòa mới <code>3 / (1 + 3) = 3/4</code>.</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Phương trình Michaelis–Menten ★',
        title: 'Giải hằng số Km từ điểm thực nghiệm thứ nhất rồi tính v₂',
        bodyHtml: `<p><b>Bước 1 (Thiết lập phương trình động học trạng thái dừng):</b> Theo mô hình Briggs–Haldane và Michaelis–Menten với nồng độ enzyme cố định:</p><div class="math-block">v<sub>0</sub> = ${F3('V<sub>max</sub> × [S]', 'K<sub>m</sub> + [S]')}</div><p><b>Bước 2 (Xác định hằng số Michaelis K<sub>m</sub>):</b> Thay <code>[S]₁ = 0.20 mM</code>, <code>v₁ = 60 μmol/(L·phút)</code> và <code>V<sub>max</sub> = 180 μmol/(L·phút)</code> vào phương trình:</p><div class="math-block">60 = ${F3('180 × 0.20', 'K<sub>m</sub> + 0.20')} ⇒ K<sub>m</sub> + 0.20 = ${F3('36', '60')} = 0.60 ⇒ K<sub>m</sub> = 0.40 mM</div><p><b>Bước 3 (Tính tốc độ ban đầu v₂ tại [S]₂ = 1.20 mM):</b> Thay <code>K<sub>m</sub> = 0.40 mM</code> và <code>[S]₂ = 1.20 mM</code> trở lại phương trình:</p><div class="math-block">v<sub>2</sub> = ${F3('180 × 1.20', '0.40 + 1.20')} = ${F3('216', '1.60')} = 135 μmol/(L·phút)</div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; giới hạn sinh lý):</b> Giá trị <code>135 μmol/(L·phút)</code> thỏa mãn <code>60 &lt; v₂ &lt; 180</code> và đạt đúng 75% tốc độ cực đại khi <code>[S]₂ = 3 K<sub>m</sub></code>.</p>`
      },
      {
        tab: 'Cách 2: Tuyến tính hóa Lineweaver–Burk',
        title: 'Dùng phương trình nghịch đảo kép không cần tính riêng Km trung gian',
        bodyHtml: `<p><b>Bước 1 (Lấy nghịch đảo hai vế phương trình Michaelis–Menten):</b></p><div class="math-block">${F3('1', 'v<sub>0</sub>')} = ${F3('1', 'V<sub>max</sub>')} + ${F3('K<sub>m</sub>', 'V<sub>max</sub>')} × ${F3('1', '[S]')}</div><p><b>Bước 2 (Tính độ dốc từ điểm đo 1):</b> Độ chênh lệch <code>1/v₁ − 1/V<sub>max</sub> = 1/60 − 1/180 = 2/180 = 1/90</code> ứng với <code>1/[S]₁ = 5 mM⁻¹</code>. Khi tăng nồng độ cơ chất gấp 6 lần từ <code>0.20 mM</code> lên <code>1.20 mM</code>, đại lượng <code>1/[S]</code> giảm đi 6 lần:</p><div class="math-block">${F3('1', 'v<sub>2</sub>')} = ${F3('1', '180')} + ${F3('1', '6')} × ${F3('1', '90')} = ${F3('3 + 1', '540')} = ${F3('4', '540')} = ${F3('1', '135')} ⇒ v<sub>2</sub> = 135 μmol/(L·phút)</div>`
      }
    ],
    finalAnswerHtml: 'Tốc độ phản ứng ban đầu tại <code>[S]₂ = 1.20 mM</code> là <code>v₂ = 135 μmol/(L·phút)</code>.',
    answerCalcHtml: '<code>K<sub>m</sub> = 0.20 × (180/60 − 1) = 0.40 mM</code> ⇒ <code>v₂ = (180 × 1.20) / (0.40 + 1.20) = 135 μmol/(L·phút)</code>.',
    answerVerifyHtml: 'Kiểm tra tỉ lệ bão hòa: tại <code>[S] = 3 K<sub>m</sub></code>, phân số phức <code>ES</code> luôn bằng <code>3/(1+3) = 0.75</code>; nhân với <code>V<sub>max</sub> = 180</code> cho đúng <code>135</code>.',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Sai lầm phổ biến nhất của học sinh mới học động học enzyme là tưởng tốc độ tỉ lệ thuận bậc nhất với nồng độ cơ chất (thấy <code>[S]</code> tăng gấp 6 lần từ 0.20 lên 1.20 mM liền lấy <code>60 × 6 = 360 &gt; V<sub>max</sub></code> — vô lý về mặt vật lý vì vượt quá trần bão hòa 180!). Một nhầm lẫn khác là nhớ ngược định nghĩa <code>K<sub>m</sub> = V<sub>max</sub> / 2</code> (nhầm trục hoành nồng độ mM với trục tung tốc độ!).</p>`,
    mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Quy tắc nhẩm nhanh chuẩn USABO: nếu đặt nồng độ cơ chất theo bội số của <code>K<sub>m</sub></code> là <code>[S] = n × K<sub>m</sub></code> thì tốc độ phản ứng luôn đạt phân số <code>v₀ / V<sub>max</sub> = n / (n + 1)</code> (ví dụ <code>1 K<sub>m</sub> → 1/2</code>; <code>3 K<sub>m</sub> → 3/4</code>; <code>9 K<sub>m</sub> → 9/10</code>).</p>`,

    exam2: {
      title: 'Cạnh Tranh Trung Tâm Hoạt Động Giữa Succinate Và Chất Ức Chế Malonate',
      exam: 'USABO Open & Lehninger Principles of Biochemistry',
      twistSummary: 'Bổ sung chất ức chế cạnh tranh làm tăng Km biểu kiến lên hệ số α = 1 + [I]/Ki trong khi Vmax giữ nguyên.',
      answerUnit: 'mM',
      answerTolerance: { value: 3.0, relTol: 0.008, absTol: 0.03 },
      answerPlaceholder: 'Nhập nồng độ succinate [S] cần thiết...',
      acceptedAnswers: ['3', '3.0', '3.00'],
      statementHtml: `<p>Enzyme <i>succinate dehydrogenase</i> trên màng trong ti thể xúc tác phản ứng oxi hóa succinate thành fumarate có tốc độ cực đại <code>Vmax = 120 μmol/(L·phút)</code> và hằng số Michaelis <code>Km = 0.50 mM</code> khi không có chất ức chế. Khi bổ sung chất ức chế cạnh tranh <i>malonate</i> (có cấu trúc hai nhóm cacboxyl tương đồng với succinate nhưng không có liên kết <code>−CH₂−CH₂−</code> để khử hiđro) ở nồng độ <code>[I] = 6.0 mM</code> với hằng số phân ly phức enzyme–chất ức chế <code>Ki = 2.0 mM</code>, hằng số Michaelis biểu kiến dịch chuyển thành <code>Km' = Km × (1 + [I]/Ki)</code> trong khi <code>Vmax</code> không đổi.</p><p>Tính nồng độ cơ chất succinate <code>[S]</code> (theo đơn vị mM) cần thiết để tốc độ phản ứng khi có mặt 6.0 mM malonate đạt đúng <code>72 μmol/(L·phút)</code>.</p>`,
      hints: [
        'Malonate chỉ gắn thuận nghịch với enzyme tự do E (cạnh tranh trực tiếp với S tại trung tâm hoạt động), nên có thể hóa giải sự ức chế bằng cách tăng cao nồng độ cơ chất [S].',
        'Tính hệ số dịch chuyển cạnh tranh α = 1 + [I]/Ki, từ đó suy ra hằng số Michaelis biểu kiến Km\' = α × Km.',
        'Thay v₀ = 72, Vmax = 120 và Km\' vừa tìm được vào phương trình v₀ = (Vmax × [S]) / (Km\' + [S]) để giải tìm [S].'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Chất ức chế cạnh tranh "kéo giật" một phần enzyme tự do sang dạng phức bất hoạt <code>EI</code> (<code>[EI] = [E][I]/K<sub>i</sub></code>), khiến tổng lượng enzyme chưa gắn cơ chất tăng gấp <code>α = 1 + [I]/K<sub>i</sub></code> lần.</p><ol><li>Hệ số cạnh tranh: <code>α = 1 + 6.0 / 2.0 = 4</code> ⇒ Cần nồng độ cơ chất cao gấp 4 lần bình thường để đạt cùng mức bão hòa!</li><li>Mức tốc độ mục tiêu <code>72 / 120 = 0.60 = 3/5</code> tương ứng với <code>[S] / K<sub>m</sub>' = 3 / (5 − 3) = 1.5</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính hằng số Michaelis biểu kiến K<sub>m</sub>'):</b> Hệ số dịch chuyển do chất ức chế cạnh tranh malonate gây ra là:</p><div class="math-block">α = 1 + ${F3('[I]', 'K<sub>i</sub>')} = 1 + ${F3('6.0', '2.0')} = 4 ⇒ K<sub>m</sub>' = α × K<sub>m</sub> = 4 × 0.50 = 2.0 mM</div><p><b>Bước 2 (Giải nồng độ cơ chất [S] để đạt v₀ = 72 μmol/(L·phút)):</b> Áp dụng phương trình Michaelis–Menten với <code>K<sub>m</sub>' = 2.0 mM</code> và <code>V<sub>max</sub> = 120 μmol/(L·phút)</code>:</p><div class="math-block">72 = ${F3('120 × [S]', '2.0 + [S]')} ⇒ 0.60 × (2.0 + [S]) = [S]</div><p><b>Bước 3 (Kết luận):</b> Thu gọn <code>1.20 = 0.40 × [S]</code> suy ra nồng độ succinate cần cung cấp là <code>[S] = 3.0 mM</code>.</p>`,
      secondWayHtml: `<p><b>Cách 2 (Đối chiếu nồng độ không ức chế):</b> Khi chưa có malonate, để đạt <code>72 / 120 = 3/5 V<sub>max</sub></code> cần nồng độ <code>[S]₀ = (3/2) K<sub>m</sub> = 1.5 × 0.50 = 0.75 mM</code>. Vì chất ức chế cạnh tranh chỉ phóng đại trục nồng độ cơ chất lên đúng <code>α = 4</code> lần nên <code>[S] = 4 × 0.75 = 3.0 mM</code>.</p>`,
      finalAnswerHtml: 'Nồng độ succinate cần thiết khi có mặt 6.0 mM malonate là <code>[S] = 3.0 mM</code>.',
      answerCalcHtml: '<code>K<sub>m</sub>\' = 0.50 × (1 + 6.0/2.0) = 2.0 mM</code> ⇒ <code>[S] = 2.0 × 72 / (120 − 72) = 3.0 mM</code>.',
      answerVerifyHtml: 'Thay ngược <code>[S] = 3.0 mM</code> vào <code>v = 120 × 3.0 / (2.0 + 3.0) = 360 / 5.0 = 72 μmol/(L·phút)</code> (khớp tuyệt đối).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Quên cộng số hạng 1 trong hệ số α</div><p>Nhiều thí sinh viết nhầm <code>K<sub>m</sub>' = K<sub>m</sub> × ([I]/K<sub>i</sub>) = 0.50 × 3 = 1.5 mM</code> (quên cộng <code>1</code> ứng với phần enzyme tự do <code>[E]</code>!), dẫn tới kết quả sai 2.25 mM. Hãy luôn kiểm tra giới hạn vật lý: khi <code>[I] → 0</code> thì bắt buộc <code>α → 1</code> và <code>K<sub>m</sub>' → K<sub>m</sub></code>.</p>`
    },

    exam3: {
      title: 'Giải Mã Đồ Thị Nghịch Đảo Kép Lineweaver–Burk Với Chất Ức Chế Không Cạnh Tranh',
      exam: 'British Biology Olympiad (BBO) & Olympic Truyền Thống 30/4',
      twistSummary: 'Đọc tung độ gốc và hoành độ gốc trên đồ thị 1/v₀ theo 1/[S] để xác định hằng số ức chế Ki của chất ức chế không cạnh tranh thuần túy.',
      answerUnit: 'μM',
      answerTolerance: { value: 3.0, relTol: 0.008, absTol: 0.03 },
      answerPlaceholder: 'Nhập hằng số ức chế Ki...',
      acceptedAnswers: ['3', '3.0', '3.00'],
      statementHtml: `<p>Người ta dựng đồ thị nghịch đảo kép Lineweaver–Burk (trục tung biểu diễn <code>1/v₀</code> theo đơn vị (μmol/phút)⁻¹, trục hoành biểu diễn <code>1/[S]</code> theo đơn vị mM⁻¹) cho một enzyme thủy phân ở hai lô thí nghiệm có cùng nồng độ enzyme: ở lô đối chứng không có chất ức chế, đường thẳng hồi quy cắt trục tung tại <code>0.010 (μmol/phút)⁻¹</code> và cắt trục hoành tại <code>−0.40 mM⁻¹</code>; ở lô bổ sung chất ức chế không cạnh tranh thuần túy <code>X</code> nồng độ <code>[I] = 4.5 μM</code> (chất <code>X</code> gắn vào vị trí dị lập thể với ái lực như nhau trên cả enzyme tự do <code>E</code> lẫn phức hệ <code>ES</code>), đường thẳng hồi quy vẫn cắt trục hoành tại đúng <code>−0.40 mM⁻¹</code> nhưng điểm cắt trục tung dâng lên mức <code>0.025 (μmol/phút)⁻¹</code>. Biết trong ức chế không cạnh tranh thuần túy, tốc độ cực đại biểu kiến giảm theo quy luật <code>Vmax' = Vmax / (1 + [I]/Ki)</code>.</p><p>Tính hằng số ức chế <code>Ki</code> của chất <code>X</code> (theo đơn vị μM).</p>`,
      hints: [
        'Trên đồ thị Lineweaver–Burk, giao điểm của đường thẳng với trục tung chính là nghịch đảo của tốc độ cực đại: tung độ gốc y₀ = 1/Vmax (khi không ức chế) và y₀\' = 1/Vmax\' (khi có chất ức chế).',
        'Vì 1/Vmax\' = (1/Vmax) × (1 + [I]/Ki), tỉ số hai tung độ gốc y₀\' / y₀ cho biết trực tiếp hệ số ức chế α\' = 1 + [I]/Ki!',
        'Lấy tỉ số 0.025 / 0.010 trừ đi 1, sau đó chia nồng độ [I] = 4.5 μM cho hiệu số đó để tìm Ki.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Chất ức chế không cạnh tranh thuần túy không cản trở cơ chất gắn vào trung tâm hoạt động (hoành độ gốc <code>−1/K<sub>m</sub> = −0.40 mM⁻¹</code> giữ bất biến ⇒ <code>K<sub>m</sub> = 2.5 mM</code>), mà chỉ "vô hiệu hóa" một phân số cố định enzyme hoạt động làm giảm hiệu dụng <code>[E]<sub>t</sub></code> đi <code>α'</code> lần.</p><ol><li>Tung độ gốc tăng từ <code>0.010</code> lên <code>0.025</code> tức tăng gấp <code>2.5</code> lần ⇒ <code>V<sub>max</sub></code> bị cắt giảm đi <code>2.5</code> lần (từ 100 xuống 40 μmol/phút).</li><li>Từ <code>1 + [I]/K<sub>i</sub> = 2.5</code> suy ra ngay <code>[I]/K<sub>i</sub> = 1.5</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Liên hệ tung độ gốc đồ thị Lineweaver–Burk với V<sub>max</sub>):</b> Tại <code>1/[S] = 0</code> (tức <code>[S] → ∞</code>):</p><div class="math-block">y<sub>0</sub> = ${F3('1', 'V<sub>max</sub>')} = 0.010 (μmol/phút)<sup>−1</sup>; &nbsp;&nbsp; y<sub>0</sub>' = ${F3('1', 'V<sub>max</sub>\'')} = 0.025 (μmol/phút)<sup>−1</sup></div><p><b>Bước 2 (Tính hệ số ức chế từ tỉ số hai tung độ gốc):</b> Từ công thức <code>V<sub>max</sub>' = V<sub>max</sub> / (1 + [I]/K<sub>i</sub>)</code> lấy nghịch đảo hai vế:</p><div class="math-block">1 + ${F3('[I]', 'K<sub>i</sub>')} = ${F3('1 / V<sub>max</sub>\'', '1 / V<sub>max</sub>')} = ${F3('0.025', '0.010')} = 2.5</div><p><b>Bước 3 (Tính hằng số K<sub>i</sub>):</b> Với <code>[I] = 4.5 μM</code>, ta có <code>[I] / K<sub>i</sub> = 2.5 − 1 = 1.5</code>, suy ra <code>K<sub>i</sub> = 4.5 / 1.5 = 3.0 μM</code>.</p>`,
      secondWayHtml: `<p><b>Cách 2 (Tính tường minh V<sub>max</sub> trước):</b> Lô đối chứng có <code>V<sub>max</sub> = 1 / 0.010 = 100 μmol/phút</code>; lô có chất <code>X</code> có <code>V<sub>max</sub>' = 1 / 0.025 = 40 μmol/phút</code>. Phân số enzyme còn hoạt động là <code>40 / 100 = 2/5 = 1 / (1 + 4.5/K<sub>i</sub>)</code> ⇒ <code>4.5/K<sub>i</sub> = 3/2 ⇒ K<sub>i</sub> = 3.0 μM</code>.</p>`,
      finalAnswerHtml: 'Hằng số ức chế của chất X là <code>Ki = 3.0 μM</code>.',
      answerCalcHtml: '<code>1 + 4.5 / K<sub>i</sub> = 0.025 / 0.010 = 2.5</code> ⇒ <code>K<sub>i</sub> = 4.5 / 1.5 = 3.0 μM</code>.',
      answerVerifyHtml: 'Kiểm tra hệ số góc đồ thị: <code>K<sub>m</sub>/V<sub>max</sub> = 2.5/100 = 0.025</code> tăng lên <code>2.5/40 = 0.0625</code> (gấp đúng 2.5 lần), nên hoành độ gốc <code>−0.025/0.0625 = −0.40 mM⁻¹</code> hoàn toàn bất biến.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Nhầm đơn vị mM của cơ chất với μM của chất ức chế</div><p>Đề bài cho hoành độ gốc theo <code>mM⁻¹</code> (cơ chất thường ở nồng độ milimol) nhưng nồng độ chất ức chế ái lực cao lại ở bậc <code>μM</code> (micromol). Vì tỉ số <code>[I]/K<sub>i</sub></code> không thứ nguyên nên <code>K<sub>i</sub></code> mang đúng đơn vị <code>μM</code> của <code>[I]</code> — nếu tự ý đổi hoặc trộn sang <code>0.40 mM⁻¹</code> sẽ sai lệch 1000 lần!</p>`
    },

    exam4: {
      title: 'Hằng Số Chuyển Hóa kcat Và Giới Hạn Khuếch Tán Xúc Tác Của Carbonic Anhydrase',
      exam: 'USABO Semifinal & Tuyển Tập Hóa Sinh IBO',
      twistSummary: 'Kết nối khối lượng phân tử enzyme với số trung tâm hoạt động để tính hằng số chuyển hóa kcat và hiệu suất xúc tác đặc hiệu kcat/Km.',
      answerUnit: 'μM⁻¹·s⁻¹',
      answerTolerance: { value: 50, relTol: 0.008, absTol: 0.3 },
      answerPlaceholder: 'Nhập hiệu suất xúc tác kcat/Km...',
      acceptedAnswers: ['50', '50.0'],
      statementHtml: `<p>Một cuvet phản ứng thể tích <code>V = 2.0 mL</code> chứa enzyme <i>carbonic anhydrase</i> tinh sạch hoàn toàn (khối lượng phân tử <code>M = 30 000 g/mol</code>, mỗi phân tử enzyme chứa đúng 1 trung tâm hoạt động gắn ion <code>Zn²⁺</code>) với tổng khối lượng enzyme hòa tan trong cuvet là <code>m = 0.30 μg</code>. Enzyme xúc tác phản ứng hiđrat hóa <code>CO₂ + H₂O ⇌ HCO₃⁻ + H⁺</code> với hằng số Michaelis <code>Km = 12.0 mM</code>. Ở trạng thái bão hòa hoàn toàn cơ chất <code>CO₂</code>, toàn bộ lượng enzyme trong cuvet <code>2.0 mL</code> tạo ra được <code>6.0 μmol</code> sản phẩm <code>HCO₃⁻</code> trong mỗi <code>1.0 giây</code>. Biết hằng số xúc tác <code>kcat = Vmax / [E]t</code> (số phân tử cơ chất được 1 trung tâm hoạt động chuyển hóa trong 1 giây).</p><p>Tính hiệu suất xúc tác đặc hiệu <code>kcat / Km</code> của enzyme carbonic anhydrase này (theo đơn vị μM⁻¹·s⁻¹).</p>`,
      hints: [
        'Không cần chia cho thể tích 2.0 mL rồi lại nhân 2.0 mL: kcat = Vmax / [E]t chính bằng tỉ số giữa tổng số mol sản phẩm tạo ra mỗi giây trong cuvet và tổng số mol trung tâm hoạt động enzyme có trong cuvet!',
        'Đổi m = 0.30 μg = 3.0 × 10⁻⁷ g rồi chia cho M = 30 000 g/mol để tìm số mol enzyme n<sub>E</sub> trong cuvet, từ đó tính k<sub>cat</sub> (theo s⁻¹).',
        'Đổi K<sub>m</sub> = 12.0 mM sang đơn vị μM (1 mM = 1000 μM) rồi lấy k<sub>cat</sub> chia cho K<sub>m</sub>(μM) để thu ngay đơn vị μM⁻¹·s⁻¹.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Đại lượng <code>k<sub>cat</sub> / K<sub>m</sub></code> là hằng số tốc độ bậc hai biểu kiến khi nồng độ cơ chất thấp (<code>[S] ≪ K<sub>m</sub></code>, lúc đó <code>v₀ ≈ (k<sub>cat</sub>/K<sub>m</sub>)[E][S]</code>). Ở các enzyme tiến hóa tới mức "hoàn hảo động học" như <i>carbonic anhydrase</i>, <code>k<sub>cat</sub> / K<sub>m</sub></code> đạt ngưỡng <code>10⁷–10⁸ M⁻¹·s⁻¹</code> (tức <code>10–100 μM⁻¹·s⁻¹</code>), chỉ còn bị giới hạn bởi tốc độ khuếch tán va chạm vật lý của cơ chất trong nước!</p><ol><li>Số mol enzyme: <code>n<sub>E</sub> = 3.0 × 10⁻⁷ / 30 000 = 1.0 × 10⁻¹¹ mol</code>.</li><li><code>k<sub>cat</sub> = (6.0 × 10⁻⁶ mol/s) / (1.0 × 10⁻¹¹ mol) = 6.0 × 10⁵ s⁻¹</code>; chia cho <code>K<sub>m</sub> = 12 000 μM</code> ra đúng <code>50 μM⁻¹·s⁻¹</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính tổng số mol trung tâm hoạt động enzyme n<sub>E</sub> trong cuvet):</b> Đổi <code>m = 0.30 μg = 0.30 × 10⁻⁶ g</code>:</p><div class="math-block">n<sub>E</sub> = ${F3('m', 'M')} = ${F3('0.30 × 10<sup>−6</sup> g', '30 000 g/mol')} = 1.0 × 10<sup>−11</sup> mol</div><p><b>Bước 2 (Tính hằng số chuyển hóa k<sub>cat</sub>):</b> Ở trạng thái bão hòa cơ chất, tốc độ tạo sản phẩm cực đại trong toàn cuvet là <code>6.0 μmol/s = 6.0 × 10⁻⁶ mol/s</code>:</p><div class="math-block">k<sub>cat</sub> = ${F3('V<sub>max</sub>', '[E]<sub>t</sub>')} = ${F3('6.0 × 10<sup>−6</sup> mol·s<sup>−1</sup>', '1.0 × 10<sup>−11</sup> mol')} = 6.0 × 10<sup>5</sup> s<sup>−1</sup></div><p><b>Bước 3 (Tính hiệu suất xúc tác k<sub>cat</sub> / K<sub>m</sub> theo μM⁻¹·s⁻¹):</b> Đổi <code>K<sub>m</sub> = 12.0 mM = 12 000 μM</code>:</p><div class="math-block">${F3('k<sub>cat</sub>', 'K<sub>m</sub>')} = ${F3('600 000 s<sup>−1</sup>', '12 000 μM')} = 50 μM<sup>−1</sup>·s<sup>−1</sup></div>`,
      secondWayHtml: `<p><b>Cách 2 (Tính qua nồng độ mol/L tường minh):</b> Trong cuvet <code>2.0 mL = 2.0 × 10⁻³ L</code>, nồng độ enzyme là <code>[E]<sub>t</sub> = 1.0 × 10⁻¹¹ / (2.0 × 10⁻³) = 5.0 × 10⁻⁹ M = 0.0050 μM</code>, và tốc độ cực đại theo thể tích là <code>V<sub>max</sub> = 6.0 μmol/s / (2.0 × 10⁻³ L) = 3000 μM·s⁻¹</code>. Khi đó <code>k<sub>cat</sub> / K<sub>m</sub> = V<sub>max</sub> / ([E]<sub>t</sub> × K<sub>m</sub>) = 3000 / (0.0050 × 12 000) = 3000 / 60 = 50 μM⁻¹·s⁻¹</code> (tương đương <code>5.0 × 10⁷ M⁻¹·s⁻¹</code>).</p>`,
      finalAnswerHtml: 'Hiệu suất xúc tác đặc hiệu của enzyme là <code>kcat / Km = 50 μM⁻¹·s⁻¹</code> (hay <code>5.0 × 10⁷ M⁻¹·s⁻¹</code>).',
      answerCalcHtml: '<code>n<sub>E</sub> = 1.0 × 10⁻¹¹ mol</code> ⇒ <code>k<sub>cat</sub> = 6.0 × 10⁵ s⁻¹</code> ⇒ <code>k<sub>cat</sub> / K<sub>m</sub> = 600 000 / 12 000 = 50 μM⁻¹·s⁻¹</code>.',
      answerVerifyHtml: 'Kiểm tra bậc độ lớn: <code>50 μM⁻¹·s⁻¹ = 5.0 × 10⁷ M⁻¹·s⁻¹</code>, nằm đúng trong vùng enzyme hoàn hảo giới hạn khuếch tán <code>10⁷–10⁹ M⁻¹·s⁻¹</code> của carbonic anhydrase thực tế.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Bẫy nghịch đảo tiền tố micro trong đơn vị μM⁻¹·s⁻¹</div><p>Rất nhiều học sinh tính đúng <code>k<sub>cat</sub> / K<sub>m</sub> = 5.0 × 10⁷ M⁻¹·s⁻¹</code> nhưng khi đổi từ <code>M⁻¹</code> sang <code>μM⁻¹</code> lại nhân thêm <code>10⁶</code> thành <code>5 × 10¹³</code> thay vì chia cho <code>10⁶</code>! Hãy nhớ: <code>1 M = 10⁶ μM</code> nên ở mẫu số <code>1 / M = 1 / (10⁶ μM) = 10⁻⁶ μM⁻¹</code>.</p>`
    }
  },

  // ==========================================================================
  // CHUYÊN ĐỀ 302: ĐIỀU HÒA BIỂU HIỆN GEN OPERON LAC Ở E. COLI
  // ==========================================================================
  {
    id: 302,
    grade: 3,
    domain: 'mol',
    curriculumRank: 2,
    traditions: ['us', 'vn', 'intl'],
    topic: 'Chuyên đề 2: Điều Hòa Operon Lac (Đột Biến I⁻, Iˢ, Oᶜ, P⁻ & Thể Lưỡng Bội Từng Phần F\')',
    shortTitle: 'Điều Hòa Operon Lac (Đột Biến I⁻, Oᶜ, P⁻, Thể Lưỡng Bội Từng Phần F\')',
    title: 'Phân Tích Bổ Trợ Cis–Trans Trên 5 Chủng Thể Lưỡng Bội Từng Phần Operon Lac',
    exam: 'USABO Open Exam & Thí Nghiệm Kinh Điển Jacob–Monod',
    stars: 4,
    vizId: 'bio_302_operon',
    vizTitle: 'Mô Hình Tương Tác Phân Tử Operon Lac: Repressor LacI, Operator, Promoter & Plasmid F\'',
    vizGuideHtml: 'Bật/tắt chất cảm ứng <code>IPTG</code>, đường <code>Glucose</code> và chọn kiểu gen từng chủng trên NST / plasmid <code>F\'</code> để quan sát dòng phiên mã <code>lacZ–lacY–lacA</code>.',
    answerUnit: '',
    answerPlaceholder: 'Nhập mã số ghép tăng dần (VD: 14)...',
    acceptedAnswers: ['25'],
    statementHtml: `<p>Xét 5 chủng vi khuẩn <i>Escherichia coli</i> nuôi trong môi trường tối thiểu dùng glycerol (<b>không có glucose</b>), được kiểm tra khả năng tổng hợp enzyme β-galactosidase chức năng (do alen kiểu dại <code>Z⁺</code> mã hóa) ở hai điều kiện: khi không có chất cảm ứng và khi bổ sung chất cảm ứng <code>IPTG</code> (chất tương đồng allolactose tự thấm trực tiếp qua màng tế bào và làm bất hoạt protein ức chế kiểu dại do <code>I⁺</code> mã hóa). Biết <code>P</code> là vùng khởi động của cụm gen cấu trúc operon Lac (nằm tách biệt hoàn toàn với vùng khởi động riêng của gen điều hòa <code>I</code>); <code>I⁻</code> mất khả năng tạo protein ức chế hoạt động; <code>Iˢ</code> tạo protein siêu ức chế mất vị trí gắn IPTG nên luôn gắn chặt vào <code>O⁺</code>; <code>Oᶜ</code> là đột biến vùng vận hành mất ái lực với cả protein <code>I⁺</code> lẫn <code>Iˢ</code>; <code>P⁻</code> làm ARN polymerase không thể gắn vào operon tương ứng; <code>Z⁻</code> tạo β-galactosidase mất hoạt tính:</p><p>• <b>Chủng 1:</b> <code>I⁻ P⁺ O⁺ Z⁺</code><br/>• <b>Chủng 2:</b> <code>I⁺ P⁺ Oᶜ Z⁻ / F' I⁻ P⁺ O⁺ Z⁺</code><br/>• <b>Chủng 3:</b> <code>Iˢ P⁺ O⁺ Z⁺ / F' I⁺ P⁺ Oᶜ Z⁺</code><br/>• <b>Chủng 4:</b> <code>I⁻ P⁻ O⁺ Z⁺ / F' I⁺ P⁺ Oᶜ Z⁻</code><br/>• <b>Chủng 5:</b> <code>I⁻ P⁺ O⁺ Z⁺ / F' I⁺ P⁻ O⁺ Z⁻</code></p><p>Xác định mã số ghép theo thứ tự tăng dần của tất cả các chủng biểu hiện enzyme β-galactosidase hoạt động theo kiểu <b>cảm ứng được</b> (không tạo enzyme khi thiếu IPTG, nhưng tạo được enzyme khi có mặt IPTG).</p>`,
    hints: [
      'Phân biệt rạch ròi yếu tố tác động xuyên phân tử (trans-acting: protein khuếch tán tự do do gen I⁺, Iˢ tạo ra) và yếu tố tác động nội phân tử (cis-acting: vùng P và O chỉ kiểm soát các gen cấu trúc nằm liền kề trên cùng một sợi ADN đó!).',
      'Để chủng biểu hiện theo kiểu cảm ứng (− khi thiếu IPTG, + khi có IPTG), tế bào phải: (1) không có bất kỳ bản sao Z⁺ nào biểu hiện cơ định khi thiếu IPTG, và (2) có ít nhất một bản sao P⁺ O⁺ Z⁺ được khóa bởi protein I⁺ (chứ không bị khóa bởi Iˢ) rồi mở ra khi có IPTG.',
      'Chú ý đặc biệt ở Chủng 5: gen điều hòa lacI có promoter riêng của nó (không phụ thuộc vào P⁻ của operon Lac trên F\'), hãy kiểm tra xem F\' có tạo được protein ức chế I⁺ để kiểm soát NST chính không!'
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Mọi bài toán thể lưỡng bội từng phần (<i>merozygote</i>) <code>NST / F'</code> đều được giải quyết triệt để bằng quy tắc 2 bước: (A) Gom toàn bộ các alen <code>I</code> trong tế bào để xác định loại protein ức chế lưu hành trong bào tương (thứ tự trội: <code>Iˢ &gt; I⁺ &gt; I⁻</code>); (B) Xét riêng rẽ từng sợi ADN chứa <code>Z⁺</code> xem vùng <code>P</code> và <code>O</code> nằm <i>cis</i> ngay trước <code>Z⁺</code> đó đóng hay mở!</p><ol><li><b>Bước mở khóa 1:</b> Loại ngay các chủng không có bản sao <code>P⁺ Z⁺</code> hợp lệ (Chủng 4: bản <code>Z⁺</code> đi liền <code>P⁻</code> nên câm hoàn toàn) hoặc có bản sao <code>P⁺ Oᶜ Z⁺</code> (Chủng 3: bản trên <code>F'</code> luôn mở cơ định bất chấp <code>Iˢ</code>!).</li><li><b>Bước mở khóa 2:</b> Cả Chủng 2 và Chủng 5 đều có nguồn protein <code>I⁺</code> khuếch tán <i>trans</i> (ở Chủng 5 do <code>I⁺</code> trên <code>F'</code> dùng promoter riêng <code>P<sub>I</sub></code>!) tới khóa đúng một bản sao <code>P⁺ O⁺ Z⁺</code> khi thiếu IPTG và mở khi có IPTG!</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Bảng phân tích Cis–Trans ★',
        title: 'Lập bảng trạng thái từng phân tử ADN ở hai điều kiện −IPTG và +IPTG',
        bodyHtml: `<p><b>Bước 1 (Phân tích Chủng 1 và Chủng 4):</b><br/>• <b>Chủng 1 (<code>I⁻ P⁺ O⁺ Z⁺</code>):</b> Không có protein ức chế hoạt động ⇒ phiên mã liên tục cả khi thiếu và có IPTG (<b>Cơ định +/+</b>, loại).<br/>• <b>Chủng 4 (<code>I⁻ P⁻ O⁺ Z⁺ / F' I⁺ P⁺ Oᶜ Z⁻</code>):</b> Sợi duy nhất mang <code>Z⁺</code> bị hỏng vùng khởi động <code>P⁻</code> (tác động <i>cis</i>), còn sợi <code>F'</code> chỉ mang <code>Z⁻</code> ⇒ không bao giờ tạo được β-galactosidase chức năng (<b>Không biểu hiện −/−</b>, loại).</p><p><b>Bước 2 (Phân tích Chủng 3):</b><br/>• <b>Chủng 3 (<code>Iˢ P⁺ O⁺ Z⁺ / F' I⁺ P⁺ Oᶜ Z⁺</code>):</b> Dù có protein siêu ức chế <code>Iˢ</code> khóa cứng <code>O⁺</code> trên NST chính, nhưng trên plasmid <code>F'</code> alen <code>Z⁺</code> đứng sau <code>P⁺ Oᶜ</code> (không gắn cả <code>Iˢ</code> lẫn <code>I⁺</code>) nên luôn phiên mã ở cả hai điều kiện (<b>Cơ định +/+</b>, loại).</p><p><b>Bước 3 (Phân tích Chủng 2 và Chủng 5):</b><br/>• <b>Chủng 2 (<code>I⁺ P⁺ Oᶜ Z⁻ / F' I⁻ P⁺ O⁺ Z⁺</code>):</b> NST chính có <code>Oᶜ Z⁻</code> chỉ tạo protein hỏng, đồng thời <code>I⁺</code> tạo protein ức chế bình thường khuếch tán sang khóa <code>O⁺ Z⁺</code> trên <code>F'</code> khi thiếu IPTG (<b>−</b>) và mở khóa khi có IPTG (<b>+</b>) ⇒ <b>Cảm ứng (−/+)</b> (Chọn <b>2</b>).<br/>• <b>Chủng 5 (<code>I⁻ P⁺ O⁺ Z⁺ / F' I⁺ P⁻ O⁺ Z⁻</code>):</b> Gen điều hòa <code>I⁺</code> trên <code>F'</code> có promoter riêng biệt nên vẫn tổng hợp bình thường protein ức chế khuếch tán sang NST chính, khóa <code>P⁺ O⁺ Z⁺</code> khi thiếu IPTG (<b>−</b>) và giải phóng khi có IPTG (<b>+</b>) ⇒ <b>Cảm ứng (−/+)</b> (Chọn <b>5</b>).</p><p><b>Bước 4 (Kết luận):</b> Ghép mã số các chủng thỏa mãn theo thứ tự tăng dần thu được <code>25</code>.</p>`
      },
      {
        tab: 'Cách 2: Quy tắc đại số Boole Operon',
        title: 'Biểu diễn điều kiện logic cho một bản sao Z⁺ cảm ứng',
        bodyHtml: `<p><b>Bước 1 (Thiết lập hàm trạng thái cho từng sợi ADN k):</b> Sợi <code>k</code> tạo được β-gal hoạt động khi và chỉ khi <code>E<sub>k</sub> = P<sub>k</sub> ∧ Z<sub>k</sub> ∧ (O<sub>k</sub><sup>c</sup> ∨ ¬R<sub>active</sub>)</code>, trong đó hoạt tính ức chế toàn bào tương là <code>R<sub>active</sub> = Iˢ ∨ (I⁺ ∧ ¬IPTG)</code>.</p><p><b>Bước 2 (Thử nghiệm −IPTG và +IPTG):</b><br/>• Để toàn tế bào có <code>E(−IPTG) = 0</code> và <code>E(+IPTG) = 1</code>, bắt buộc <code>Iˢ = 0</code>, <code>I⁺ = 1</code> (toàn tế bào phải có ít nhất một <code>I⁺</code> và không có <code>Iˢ</code>), không tồn tại sợi nào có <code>P⁺ Oᶜ Z⁺</code>, và tồn tại ít nhất một sợi có <code>P⁺ O⁺ Z⁺</code>.<br/>• Kiểm tra nhanh 5 chủng: chỉ có đúng <b>Chủng 2</b> và <b>Chủng 5</b> hội đủ cả 4 điều kiện trên ⇒ Mã số <code>25</code>.</p>`
      }
    ],
    finalAnswerHtml: 'Hai chủng biểu hiện theo kiểu cảm ứng được là Chủng 2 và Chủng 5 ⇒ Mã số: <code>25</code>.',
    answerCalcHtml: 'Chủng 1: <code>+/+</code>; Chủng 2: <code>−/+</code> ✓; Chủng 3: <code>+/+</code>; Chủng 4: <code>−/−</code>; Chủng 5: <code>−/+</code> ✓ ⇒ Ghép mã <code>25</code>.',
    answerVerifyHtml: 'Kiểm tra Chủng 5: <code>P⁻</code> chỉ làm hỏng promoter của operon <code>lacZYA</code> trên <code>F\'</code> (mà trên <code>F\'</code> vốn là <code>Z⁻</code>), hoàn toàn không ảnh hưởng promoter riêng <code>P<sub>I</sub></code> của gen <code>I⁺</code>.',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Hai cái bẫy kinh điển nhất trong đề USABO ở bài này là: (1) Tưởng <code>P⁻</code> trên plasmid <code>F'</code> ở Chủng 5 làm tắt luôn gen <code>I⁺</code> trên <code>F'</code> (sai vì gen điều hòa <code>lacI</code> nằm ngoài operon và có vùng khởi động riêng <code>P<sub>I</sub></code> hoạt động cơ định!); (2) Ở Chủng 3 thấy <code>Iˢ</code> liền kết luận ngay là "không bao giờ biểu hiện" mà quên nhìn bản sao <code>Oᶜ Z⁺</code> trên <code>F'</code> miễn nhiễm hoàn toàn với <code>Iˢ</code>!</p>`,
    mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Nếu thay chất cảm ứng tự thấm <code>IPTG</code> bằng đường <b>lactose tự nhiên</b> ở nồng độ sinh lý, tế bào còn cần có ít nhất một bản sao <code>lacY⁺</code> hoạt động để tạo <i>permease</i> bơm lactose vào tế bào (nếu thiếu hoàn toàn permease sẽ xuất hiện đột biến ẩn <i>cryptic mutant</i>!).</p>`,

    exam2: {
      title: 'Định Lượng Hoạt Độ β-Galactosidase Và Permease Ở Chủng Đột Biến Kép Iˢ / Oᶜ',
      exam: 'USABO Semifinal & Alberts Molecular Biology of the Cell',
      twistSummary: 'Định lượng tổng mức enzyme từ hai bản sao operon trong cùng một tế bào mang đồng thời Iˢ (trội trans trên O⁺) và Oᶜ (trội cis).',
      answerUnit: 'đơn vị',
      answerTolerance: { value: 200, relTol: 0.005, absTol: 0.5 },
      answerPlaceholder: 'Nhập tổng hoạt độ (β-gal + permease)...',
      acceptedAnswers: ['200'],
      statementHtml: `<p>Ở chủng <i>E. coli</i> đơn bội kiểu dại <code>I⁺ P⁺ O⁺ Z⁺ Y⁺</code> nuôi trong môi trường glycerol không có glucose, hoạt độ của hai enzyme β-galactosidase (sản phẩm của <code>Z⁺</code>) và galactoside permease (sản phẩm của <code>Y⁺</code>) đều bằng <code>0 đơn vị</code> khi không có chất cảm ứng, và đều đạt đúng <code>100 đơn vị</code> cho mỗi bản sao operon hoạt động tối đa khi bổ sung <code>IPTG</code> bão hòa. Biết đột biến <code>Oᶜ</code> làm bản sao operon chứa nó luôn phiên mã ở mức tối đa <code>100 đơn vị</code> bất kể có hay không có protein ức chế; plasmid <code>F'</code> duy trì tỉ lệ bản sao <code>1 : 1</code> so với nhiễm sắc thể chính; và các alen đột biến <code>Z⁻</code>, <code>Y⁻</code> tạo protein mất hoàn toàn hoạt độ (<code>0 đơn vị</code>). Xét chủng lưỡng bội từng phần có kiểu gen: <code>Iˢ P⁺ O⁺ Z⁺ Y⁻ / F' I⁺ P⁺ Oᶜ Z⁺ Y⁺</code>.</p><p>Tính tổng hoạt độ của enzyme β-galactosidase cộng với hoạt độ của enzyme permease (theo đơn vị hoạt độ) đo được ở chủng này khi nuôi trong môi trường glycerol <b>có bổ sung IPTG bão hòa</b>.</p>`,
      hints: [
        'Tách tế bào thành 2 nhà máy phiên mã độc lập (sợi NST chính và sợi plasmid F\'), rồi cộng hoạt độ enzyme chức năng từ cả hai sợi lại với nhau.',
        'Trong bào tương có đồng thời protein siêu ức chế Iˢ và protein I⁺. Ngay cả khi có mặt IPTG bão hòa, protein Iˢ vẫn không gắn IPTG nên tiếp tục khóa chặt mọi vùng O⁺ trong tế bào!',
        'Kiểm tra xem sợi NST chính (mang O⁺) và sợi F\' (mang Oᶜ) mỗi sợi đóng góp bao nhiêu đơn vị Z⁺ và bao nhiêu đơn vị Y⁺.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Đây là phép thử va chạm trực diện giữa hai đột biến trội khác bản chất: <code>Iˢ</code> là đột biến trội <i>trans</i> (khóa mọi <code>O⁺</code> dù có IPTG), còn <code>Oᶜ</code> là đột biến trội <i>cis</i> (vô hiệu hóa khả năng bám của cả <code>I⁺</code> lẫn <code>Iˢ</code> ngay trên sợi ADN của nó).</p><ol><li>Sợi NST chính (<code>P⁺ O⁺ Z⁺ Y⁻</code>): bị protein <code>Iˢ</code> khóa cứng tại <code>O⁺</code> kể cả khi có IPTG ⇒ tạo <code>0</code> β-gal và <code>0</code> permease.</li><li>Sợi plasmid <code>F'</code> (<code>P⁺ Oᶜ Z⁺ Y⁺</code>): vùng <code>Oᶜ</code> không bị <code>Iˢ</code> khóa ⇒ tạo <code>100</code> đơn vị β-gal + <code>100</code> đơn vị permease.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Xác định trạng thái protein ức chế trong bào tương khi +IPTG):</b> Alen <code>I⁺</code> trên <code>F'</code> tạo repressor bình thường bị IPTG bất hoạt, nhưng alen <code>Iˢ</code> trên NST chính tạo <i>super-repressor</i> mất vùng gắn chất cảm ứng nên vẫn giữ nguyên cấu hình hoạt động gắn ADN ngay cả khi <code>+IPTG</code> bão hòa.</p><p><b>Bước 2 (Tính đóng góp từ từng phân tử ADN):</b><br/>• <b>Trên NST chính (<code>P⁺ O⁺ Z⁺ Y⁻</code>):</b> Protein <code>Iˢ</code> gắn chặt vào <code>O⁺</code> ngăn cản ARN polymerase ⇒ Hoạt độ β-gal = <code>0</code>, hoạt độ permease = <code>0</code>.<br/>• <b>Trên plasmid F' (<code>P⁺ Oᶜ Z⁺ Y⁺</code>):</b> Trình tự đột biến <code>Oᶜ</code> không có ái lực với cả <code>Iˢ</code> nên operon phiên mã tối đa ⇒ Hoạt độ β-gal = <code>100 đơn vị</code>, hoạt độ permease = <code>100 đơn vị</code>.</p><p><b>Bước 3 (Cộng tổng hoạt độ):</b> Tổng hoạt độ hai enzyme thu được là <code>100 + 100 = 200 đơn vị</code>.</p>`,
      secondWayHtml: `<p><b>Cách 2 (Đối chiếu bất biến trước và sau khi thêm IPTG):</b> Vì trong tế bào chỉ có hai vùng vận hành là <code>O⁺</code> (luôn bị <code>Iˢ</code> khóa bất chấp IPTG) và <code>Oᶜ</code> (luôn mở bất chấp IPTG), nên việc thêm IPTG hoàn toàn không làm thay đổi mức phiên mã của chủng này: ở cả <code>−IPTG</code> và <code>+IPTG</code>, tổng hoạt độ đều bất biến bằng <code>100 (Z⁺ trên F') + 100 (Y⁺ trên F') = 200 đơn vị</code>.</p>`,
      finalAnswerHtml: 'Tổng hoạt độ β-galactosidase và permease của chủng khi có IPTG bão hòa là <code>200 đơn vị</code>.',
      answerCalcHtml: 'NST chính (bị <code>Iˢ</code> khóa tại <code>O⁺</code>): <code>0 + 0 = 0</code>; Plasmid <code>F\'</code> (mở tại <code>Oᶜ</code>): <code>100 + 100 = 200</code> ⇒ Tổng <code>= 200 đơn vị</code>.',
      answerVerifyHtml: 'Kiểm chứng đối chứng: nếu thay <code>Iˢ</code> bằng <code>I⁺</code>, khi có IPTG sợi NST chính sẽ mở thêm <code>100</code> đơn vị <code>Z⁺</code> nâng tổng lên <code>300</code>; chính sự có mặt của <code>Iˢ</code> giữ tổng dừng ở đúng <code>200</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Quên hiệu lực khóa của Iˢ khi thấy "+IPTG bão hòa"</div><p>Học sinh đọc thấy cụm từ "bổ sung IPTG bão hòa" thường theo quán tính cho cả hai operon cùng mở và cộng thêm 100 đơn vị <code>Z⁺</code> trên NST chính thành <code>300 đơn vị</code>! Bản chất của <code>Iˢ</code> là mất vị trí dị lập thể gắn IPTG, nên nồng độ IPTG cao đến đâu cũng không thể tháo protein <code>Iˢ</code> khỏi <code>O⁺</code>.</p>`
    },

    exam3: {
      title: 'Điều Hòa Dương Tính cAMP–CAP Và Đột Biến Mất Protein Hoạt Hóa CRP',
      exam: 'Olympic Truyền Thống 30/4 & Duyên Hải Bắc Bộ',
      twistSummary: 'Phối hợp cơ chế điều hòa âm tính (LacI) với cơ chế điều hòa dương tính (phức hợp cAMP–CAP) ở chủng đột biến kép crp⁻ I⁻.',
      answerUnit: 'bản sao',
      answerTolerance: { value: 30, relTol: 0.005, absTol: 0.2 },
      answerPlaceholder: 'Nhập tổng số bản sao mARN lac tích lũy...',
      acceptedAnswers: ['30', '30.0'],
      statementHtml: `<p>Sự phiên mã hiệu quả của Operon Lac ở <i>E. coli</i> đòi hỏi đồng thời hai điều kiện: vùng vận hành <code>O</code> không bị protein ức chế <code>LacI</code> khóa, và phức hợp hoạt hóa <code>cAMP–CAP</code> (trong đó protein <code>CAP</code> được mã hóa bởi gen <code>crp</code>) gắn vào vị trí điều hòa dương tính phía trước vùng khởi động <code>P</code> để giúp ARN polymerase bám chặt vào ADN. Đo tốc độ tổng hợp mARN <code>lac</code> trên chủng kiểu dại cho thấy: khi có chất cảm ứng IPTG và không có glucose (nồng độ <code>cAMP</code> nội bào cao, phức <code>cAMP–CAP</code> gắn đầy đủ vào ADN), tốc độ phiên mã đạt mức tối đa <code>50.0 bản sao mARN/phút</code> trên mỗi tế bào; khi vùng <code>O</code> hoàn toàn mở nhưng không có phức <code>cAMP–CAP</code> gắn vào vùng khởi động (ví dụ khi có dư glucose làm cạn kiệt <code>cAMP</code>), tốc độ phiên mã cơ sở giảm đi đúng <code>20 lần</code> so với mức tối đa. Xét một chủng đột biến kép mang kiểu gen <code>crp⁻ I⁻ P⁺ O⁺ Z⁺ Y⁺</code> (mất khả năng tạo protein <code>CAP</code> và mất cả protein ức chế <code>LacI</code>) được nuôi trong môi trường glycerol <b>không có glucose và không có lactose/IPTG</b>.</p><p>Tính tổng số bản sao mARN <code>lac</code> được phiên mã tích lũy trong <code>12 phút</code> trên một tế bào của chủng đột biến kép này (giả sử trong khoảng thời gian khảo sát chưa có phân tử mARN nào bị phân hủy).</p>`,
      hints: [
        'Xét điều kiện đóng/mở vùng vận hành O trước: chủng mang đột biến I⁻ nên dù không có lactose/IPTG thì vùng O⁺ vẫn hoàn toàn trống (mở)!',
        'Xét tiếp điều kiện điều hòa dương tính tại vùng khởi động P: môi trường không có glucose nên nồng độ phân tử tín hiệu cAMP nội bào rất cao, NHƯNG chủng lại bị đột biến crp⁻ không tạo được protein CAP!',
        'Khi thiếu protein CAP thì cAMP một mình không thể gắn vào ADN; do đó ARN polymerase chỉ phiên mã ở mức cơ sở bằng 1/20 mức tối đa. Nhân tốc độ đó với 12 phút!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Vùng khởi động <code>P<sub>lac</sub></code> tự nhiên của <i>E. coli</i> là một promoter "yếu" (trình tự −35 lệch khỏi trình tự đồng thuận), nên nếu chỉ tháo phanh <code>LacI</code> mà không nhấn bàn đạp ga <code>cAMP–CAP</code> thì ARN polymerase trượt qua rất chậm ở mức nền 5%.</p><ol><li>Nhờ <code>I⁻</code>: phanh đã tháo hoàn toàn dù thiếu IPTG.</li><li>Do <code>crp⁻</code>: bàn đạp ga bị gãy — dù tế bào đói glucose tích đầy <code>cAMP</code> nhưng không có protein <code>CAP</code> để tạo phức <code>cAMP–CAP</code> ⇒ tốc độ chỉ đạt <code>50.0 / 20 = 2.5 bản sao/phút</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Đánh giá trạng thái vùng vận hành O⁺):</b> Do chủng mang đột biến <code>I⁻</code> không tạo được protein ức chế <code>LacI</code>, vùng vận hành <code>O⁺</code> hoàn toàn không bị cản trở ngay cả khi môi trường không có chất cảm ứng lactose/IPTG.</p><p><b>Bước 2 (Đánh giá trạng thái kích hoạt dương tính tại P⁺):</b> Môi trường không có glucose làm enzyme <i>adenylyl cyclase</i> hoạt động mạnh tạo nhiều <code>cAMP</code>. Tuy nhiên, đột biến mất chức năng <code>crp⁻</code> làm tế bào thiếu hoàn toàn protein <code>CAP</code>, dẫn tới không hình thành được phức hợp <code>cAMP–CAP</code> gắn lên ADN. Vì vậy ARN polymerase chỉ khởi đầu phiên mã ở tốc độ cơ sở khi thiếu <code>cAMP–CAP</code>:</p><div class="math-block">v<sub>tx</sub> = ${F3('v<sub>max</sub>', '20')} = ${F3('50.0', '20')} = 2.5 bản sao mARN/phút</div><p><b>Bước 3 (Tính lượng mARN tích lũy sau 12 phút):</b> Với <code>t = 12 phút</code> chưa phân hủy, số bản sao mARN tích lũy là <code>N = 2.5 × 12 = 30 bản sao</code>.</p>`,
      secondWayHtml: `<p><b>Cách 2 (Tính theo tỉ lệ phần trăm mức phiên mã chuẩn hóa):</b> So với chủng kiểu dại được cảm ứng tối đa trong` + ` <code>12 phút</code> (tạo <code>50.0 × 12 = 600 bản sao</code>), chủng <code>crp⁻ I⁻</code> có vùng <code>O</code> mở 100% nhưng hiệu suất tuyển mộ ARN polymerase tại <code>P</code> chỉ đạt <code>1/20 = 5%</code> ⇒ Số bản sao tạo được là <code>5% × 600 = 30 bản sao</code>.</p>`,
      finalAnswerHtml: 'Tổng số bản sao mARN lac được tổng hợp trong 12 phút là <code>30 bản sao</code>.',
      answerCalcHtml: '<code>v<sub>tx</sub> = 50.0 / 20 = 2.5 bản sao/phút</code> ⇒ <code>N = 2.5 × 12 = 30 bản sao</code>.',
      answerVerifyHtml: 'Kiểm chứng đối chứng: nếu bổ sung plasmid mang gen <code>crp⁺</code> bình thường vào chủng này trong cùng môi trường không glucose, tốc độ sẽ khôi phục ngay lên <code>50.0 × 12 = 600 bản sao</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Thấy "không có Glucose + I⁻" liền lấy ngay tốc độ tối đa</div><p>Phản xạ máy móc "không có glucose = không bị ức chế dị hóa = phiên mã 100%" khiến thí sinh tính nhầm <code>50 × 12 = 600 bản sao</code>! Tín hiệu thiếu glucose phải truyền qua chuỗi <code>cAMP → gắn CAP (sản phẩm gen crp) → gắn ADN</code>; đứt mắt xích <code>crp⁻</code> làm tế bào rơi vào trạng thái giống hệt như đang ngập trong glucose!</p>`
    },

    exam4: {
      title: 'Hiệu Ứng Phân Cực Phiên Mã – Dịch Mã Do Đột Biến Vô Nghĩa Sớm Trên mARN Đa Cistron',
      exam: 'Tuyển Tập Đề Thi IBO & USABO Semifinal',
      twistSummary: 'Khảo sát hiệu ứng phân cực cis do nhân tố kết thúc phiên mã Rho gây ra khi xuất hiện codon kết thúc sớm UAG ở đầu gen lacZ trên mARN đa cistron.',
      answerUnit: 'phân tử',
      answerTolerance: { value: 18, relTol: 0.005, absTol: 0.2 },
      answerPlaceholder: 'Nhập số phân tử permease LacY chức năng...',
      acceptedAnswers: ['18', '18.0'],
      statementHtml: `<p>Ở vi khuẩn <i>E. coli</i>, quá trình phiên mã và dịch mã diễn ra đồng thời trên cùng một phân tử mARN đa cistron <code>5'—lacZ—lacY—lacA—3'</code>. Trong chủng đột biến điểm <code>Z<sub>amber</sub></code>, một đột biến thay thế cặp base biến bộ ba mã hóa thứ 401 của gen <code>lacZ</code> thành bộ ba kết thúc sớm <code>5'-UAG-3'</code>. Khi các ribosome dịch mã đến codon 401 rồi đồng loạt rơi khỏi mARN, đoạn mARN phía sau gen <code>lacZ</code> bị bỏ trống không có ribosome che chắn, tạo điều kiện cho nhân tố kết thúc phiên mã phụ thuộc ATP là protein <code>Rho</code> bám vào và kéo tuột ARN polymerase khỏi mạch khuôn với xác suất <code>85%</code> ngay trước khi ARN polymerase kịp đọc sang gen <code>lacY</code> (hiện tượng <i>đột biến phân cực — transcriptional polarity</i>). Nuôi chủng lưỡng bội từng phần <code>I⁺ P⁺ O⁺ Z<sub>amber</sub> Y⁺ / F' I⁺ P⁺ O⁺ Z⁺ Y⁻</code> trong môi trường glycerol không có glucose và có <code>IPTG</code> bão hòa. Biết một bản sao operon kiểu dại không bị phân cực khi cảm ứng tối đa duy trì mức ổn định <code>120 phân tử</code> protein permease <code>LacY</code> chức năng trên mỗi tế bào.</p><p>Tính số phân tử protein permease <code>LacY</code> chức năng trung bình trên một tế bào của chủng lưỡng bội từng phần trên ở trạng thái cảm ứng bão hòa.</p>`,
      hints: [
        'Khi có IPTG bão hòa và không có glucose, cả hai bản sao operon (trên NST chính và trên F\') đều được khởi đầu phiên mã ở mức tối đa 100%.',
        'Xác định xem bản sao nào thực sự mang alen Y⁺ mã hóa được permease chức năng: bản trên F\' mang Y⁻ nên đóng góp 0 phân tử permease chức năng!',
        'Hiệu ứng phân cực do Z<sub>amber</sub> là hiệu ứng nội phân tử (cis) trên chính sợi mARN đa cistron mang Z<sub>amber</sub> Y⁺: nếu 85% lượt phiên mã bị nhân tố Rho cắt đứt trước lacY, thì tỉ lệ phiên mã đọc thông tới hết lacY⁺ còn lại bao nhiêu phần trăm?'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Ở sinh vật nhân sơ chưa có màng nhân ngăn cách, đoàn ribosome nối đuôi sát ngay sau lưng ARN polymerase đóng vai trò như "lá chắn vật lý" ngăn không cho helicase <code>Rho</code> tiếp cận mARN trần. Đột biến vô nghĩa càng nằm gần đầu 5' của <code>lacZ</code> thì đoạn mARN trần càng dài, hiệu ứng phân cực giảm biểu hiện của <code>lacY</code> nằm xuôi dòng (<i>cis</i>) càng mạnh!</p><ol><li>Sợi <code>F'</code> (<code>Z⁺ Y⁻</code>): ribosome che chắn tốt nên không bị phân cực, tạo đủ 120 phân tử β-gal nhưng <code>Y⁻</code> bị hỏng ⇒ <code>0</code> permease chức năng.</li><li>Sợi NST chính (<code>Z<sub>amber</sub> Y⁺</code>): chỉ có <code>100% − 85% = 15%</code> số bản phiên mã vượt qua trạm kiểm soát <code>Rho</code> để dịch mã tại vị trí bám ribosome riêng (Shine–Dalgarno) đứng trước <code>lacY⁺</code> ⇒ <code>0.15 × 120 = 18</code> phân tử!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Phân tách đóng góp của hai bản sao operon khi +IPTG bão hòa):</b><br/>• <b>Trên plasmid F' (<code>I⁺ P⁺ O⁺ Z⁺ Y⁻</code>):</b> Phiên mã đầy đủ 100% tạo β-galactosidase bình thường, nhưng do mang alen <code>Y⁻</code> nên không tạo được bất kỳ phân tử permease chức năng nào (<code>0 phân tử</code>).<br/>• <b>Trên NST chính (<code>I⁺ P⁺ O⁺ Z<sub>amber</sub> Y⁺</code>):</b> Đây là nguồn duy nhất chứa gen <code>Y⁺</code> nguyên vẹn.</p><p><b>Bước 2 (Tính tỉ lệ phiên mã vượt qua hiệu ứng phân cực Rho):</b> Vì <code>85%</code> các phức hợp phiên mã trên NST chính bị nhân tố <code>Rho</code> chấm dứt sớm trước ranh giới <code>lacY</code>, phân số bản phiên mã kéo dài thành công qua hết khung đọc <code>lacY⁺</code> là:</p><div class="math-block">f<sub>readthrough</sub> = 100% − 85% = 15% = 0.15</div><p><b>Bước 3 (Tính số phân tử permease chức năng):</b> Vì mỗi cistron trên mARN đa cistron của vi khuẩn đều có trình tự bám ribosome (<i>Shine–Dalgarno</i>) riêng ở đầu gen <code>lacY</code>, các bản mARN thoát khỏi <code>Rho</code> vẫn dịch mã <code>lacY⁺</code> bình thường:</p><div class="math-block">N<sub>LacY</sub> = 120 × 0.15 = 18 phân tử/tế bào</div>`,
      secondWayHtml: `<p><b>Cách 2 (Phân tích phần hao hụt do Rho):</b> Nếu không có hiệu ứng phân cực của <code>Rho</code> (ví dụ ở chủng đột biến <code>rho⁻</code> mất hoạt tính nhân tố Rho), bản sao <code>Y⁺</code> trên NST chính vẫn được khởi đầu dịch mã độc lập tại trình tự Shine–Dalgarno của <code>lacY</code> tạo đủ <code>120 phân tử</code>. Nhân tố <code>Rho</code> cắt mất <code>120 × 0.85 = 102 phân tử</code>, còn lại đúng <code>120 − 102 = 18 phân tử</code>.</p>`,
      finalAnswerHtml: 'Số phân tử permease LacY chức năng trung bình là <code>18 phân tử</code> trên mỗi tế bào.',
      answerCalcHtml: 'Sợi <code>F\'</code>: <code>0</code>; Sợi NST chính: <code>120 × (1 − 0.85) = 18 phân tử</code>.',
      answerVerifyHtml: 'Kiểm chứng tính đặc hiệu <i>cis</i>: sợi <code>Z⁺</code> trên <code>F\'</code> không thể "cứu" đoạn mARN trần trên sợi NST chính vì ribosome chỉ trượt dọc trên sợi mARN mà nó đang dịch mã.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Ngộ nhận ribosome rơi ở lacZ làm lacY mất luôn khả năng khởi đầu dịch mã (0 phân tử)</div><p>Học sinh nhầm cơ chế dịch mã của nhân thực với nhân sơ thường tưởng ribosome phải trượt một mạch từ đầu 5' của <code>lacZ</code> sang <code>lacY</code> nên khi gặp <code>UAG</code> ở codon 401 thì <code>lacY</code> bằng <code>0</code>! Thực tế trên mARN đa cistron của vi khuẩn, ngay trước <code>AUG</code> của <code>lacY</code> có một trình tự <b>Shine–Dalgarno riêng</b> để tiểu phần 30S mới nhảy trực tiếp vào dịch mã, miễn là sợi mARN đó không bị <code>Rho</code> cắt đứt khi phiên mã!</p>`
    }
  },

  // ==========================================================================
  // CHUYÊN ĐỀ 303: LIÊN KẾT – HOÁN VỊ GEN, HỆ SỐ NHIỄU & BẢN ĐỒ BA ĐIỂM
  // ==========================================================================
  {
    id: 303,
    grade: 3,
    domain: 'gen',
    curriculumRank: 3,
    traditions: ['vn', 'us'],
    topic: 'Chuyên đề 3: Liên Kết – Hoán Vị Gen, Hệ Số Nhiễu & Lập Bản Đồ Di Truyền Ba Điểm (cM)',
    shortTitle: 'Hoán Vị Gen, Hệ Số Nhiễu & Lập Bản Đồ Di Truyền Ba Điểm (cM)',
    title: 'Xác Định Trật Tự Gen Và Khoảng Cách Bản Đồ Ba Điểm Ở Ruồi Giấm Drosophila',
    exam: 'USABO Open & Chuyên Sinh THPT — Di Truyền Học Sturtevant',
    stars: 4,
    vizId: 'bio_303_linkage',
    vizTitle: 'Mô Hình Trao Đổi Chéo Đơn – Kép & Lập Bản Đồ Nhiễm Sắc Thể Ba Điểm (cM)',
    vizGuideHtml: 'Quan sát đối chiếu 8 lớp kiểu hình phép lai phân tích, kéo thanh trượt vị trí locus ở giữa để kiểm chứng sự cộng gộp hai khoảng cách bản đồ.',
    answerUnit: 'cM',
    answerTolerance: { value: 27, relTol: 0.005, absTol: 0.1 },
    answerPlaceholder: 'Nhập khoảng cách bản đồ giữa hai gen ngoài cùng...',
    acceptedAnswers: ['27', '27.0'],
    statementHtml: `<p>Ở ruồi giấm <i>Drosophila melanogaster</i>, ba cặp alen <code>(A, a)</code>, <code>(B, b)</code> và <code>(D, d)</code> quy định ba tính trạng hình thái khác nhau cùng nằm trên một nhiễm sắc thể thường (alen hoa trội hoàn toàn so với alen thường; chưa biết thứ tự sắp xếp thực sự của ba locus trên nhiễm sắc thể). Tiến hành phép lai phân tích giữa ruồi cái dị hợp tử về cả ba cặp gen với ruồi đực đồng hợp tử lặn <code>aabbdd</code>, thu được tổng cộng <code>1000</code> cá thể đời con phân bố thành 8 lớp kiểu hình như sau:</p><p>• Kiểu hình <code>A B D</code>: <code>366</code> con; &nbsp;&nbsp; Kiểu hình <code>a b d</code>: <code>374</code> con<br/>• Kiểu hình <code>A b d</code>: <code>79</code> con; &nbsp;&nbsp;&nbsp;&nbsp; Kiểu hình <code>a B D</code>: <code>81</code> con<br/>• Kiểu hình <code>A B d</code>: <code>43</code> con; &nbsp;&nbsp;&nbsp;&nbsp; Kiểu hình <code>a b D</code>: <code>47</code> con<br/>• Kiểu hình <code>A b D</code>: <code>6</code> con; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Kiểu hình <code>a B d</code>: <code>4</code> con</p><p>Tính khoảng cách trên bản đồ di truyền (theo đơn vị centiMorgan, <code>cM</code>, tính bằng tổng khoảng cách bản đồ của hai đoạn liền kề) giữa hai gen nằm ở <b>hai đầu mút ngoài cùng</b> trong nhóm ba gen liên kết trên.</p>`,
    hints: [
      'So sánh cặp lớp kiểu hình có số lượng lớn nhất (giao tử liên kết gốc không trao đổi chéo: ABD và abd) với cặp lớp kiểu hình có số lượng nhỏ nhất (giao tử trao đổi chéo kép DCO: AbD và aBd).',
      'Trao đổi chéo kép đổi chỗ duy nhất alen nằm ở CHÍNH GIỮA so với hai alen đầu mút! Đối chiếu ABD với AbD để chỉ ra ngay gen nào nằm ở giữa.',
      'Khi tính tần số hoán vị từng đoạn kề nhau (đoạn 1 và đoạn 2), nhớ cộng cả nhóm trao đổi chéo đơn của đoạn đó LẪN nhóm trao đổi chéo kép (6 + 4 = 10 con), rồi cộng hai khoảng cách đoạn lại!'
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Tại sao không thể đo trực tiếp tần số tái tổ hợp hai điểm giữa hai gen đầu mút <code>A</code> và <code>D</code>? Vì mỗi biến cố <b>trao đổi chéo kép</b> gồm 2 lần cắt–nối đồng thời ở cả hai khoảng lại đưa <code>A</code> và <code>D</code> quay về cùng một mạch cromatit như cũ, khiến phép đếm hai điểm <code>A–D</code> bị "mù" mất <code>2 × f<sub>DCO</sub></code>!</p><ol><li><b>Bước mở khóa 1:</b> Gốc là <code>A B D / a b d</code> (740 con); chéo kép là <code>A b D</code> và <code>a B d</code> (10 con) ⇒ <code>A</code> và <code>D</code> vẫn dính nhau, chỉ <code>B/b</code> đảo chỗ ⇒ Trật tự thẳng hàng là <code>A — B — D</code>!</li><li><b>Bước mở khóa 2:</b> Đoạn <code>A–B</code> có <code>79 + 81 + 6 + 4 = 170</code> giao tử tái tổ hợp (<code>17 cM</code>); đoạn <code>B–D</code> có <code>43 + 47 + 6 + 4 = 100</code> giao tử tái tổ hợp (<code>10 cM</code>) ⇒ Tổng khoảng cách bản đồ <code>A–D = 17 + 10 = 27 cM</code>.</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Lập bản đồ từng đoạn liền kề ★',
        title: 'Xác định gen giữa từ lớp trao đổi chéo kép rồi cộng hai khoảng cách kề nhau',
        bodyHtml: `<p><b>Bước 1 (Xác định cấu trúc kiểu gen mẹ và trật tự 3 locus):</b><br/>• Tổng số cá thể đời con: <code>N = (366 + 374) + (79 + 81) + (43 + 47) + (6 + 4) = 1000</code>.<br/>• Nhóm chiếm tỉ lệ lớn nhất (74.0%) là giao tử liên kết gốc: <code>ABD</code> và <code>abd</code>.<br/>• Nhóm chiếm tỉ lệ nhỏ nhất (1.0%) là giao tử trao đổi chéo kép (DCO): <code>AbD</code> và <code>aBd</code>. Đối chiếu với giao tử gốc <code>ABD</code>, chỉ có cặp alen <code>B/b</code> đổi chỗ so với <code>A</code> và <code>D</code> ⇒ Locus <code>B</code> nằm ở chính giữa, trật tự gen là <code>A — B — D</code> và kiểu gen ruồi cái là <code>ABD / abd</code>.</p><p><b>Bước 2 (Tính khoảng cách bản đồ đoạn I giữa A và B):</b> Tái tổ hợp giữa <code>A</code> và <code>B</code> xảy ra ở nhóm trao đổi chéo đơn đoạn I (<code>Abd + aBD = 79 + 81 = 160</code>) cộng với nhóm trao đổi chéo kép (<code>AbD + aBd = 6 + 4 = 10</code>):</p><div class="math-block">d<sub>A–B</sub> = ${F3('160 + 10', '1000')} × 100% = 17.0% ⇒ 17 cM</div><p><b>Bước 3 (Tính khoảng cách bản đồ đoạn II giữa B và D):</b> Tái tổ hợp giữa <code>B</code> và <code>D</code> xảy ra ở nhóm trao đổi chéo đơn đoạn II (<code>ABd + abD = 43 + 47 = 90</code>) cộng với nhóm trao đổi chéo kép (<code>10</code>):</p><div class="math-block">d<sub>B–D</sub> = ${F3('90 + 10', '1000')} × 100% = 10.0% ⇒ 10 cM</div><p><b>Bước 4 (Khoảng cách bản đồ giữa hai gen ngoài cùng A và D):</b> Cộng hai đoạn liền kề trên bản đồ: <code>d<sub>A–D</sub> = 17 + 10 = 27 cM</code>.</p>`
      },
      {
        tab: 'Cách 2: Công thức hiệu chỉnh 2 × DCO',
        title: 'Cộng bù hai lần tần số trao đổi chéo kép vào tần số tái tổ hợp trực tiếp A–D',
        bodyHtml: `<p><b>Bước 1 (Tính tần số tái tổ hợp quan sát trực tiếp giữa hai đầu mút A và D):</b> Đếm các cá thể có tổ hợp <code>A–d</code> hoặc <code>a–D</code> (khác gốc <code>A–D</code>, <code>a–d</code>): gồm hai nhóm trao đổi chéo đơn <code>(79 + 81) + (43 + 47) = 250</code> con ⇒ <code>RF<sub>A,D</sub> = 250 / 1000 = 25.0%</code>.</p><p><b>Bước 2 (Cộng bù 2 lần biến cố trao đổi chéo kép):</b> Mỗi cá thể trong nhóm DCO (<code>6 + 4 = 10</code> con, tức <code>f<sub>DCO</sub> = 1.0%</code>) thực chất đã trải qua <b>2 biến cố trao đổi chéo</b> trên đoạn <code>A–D</code>:</p><div class="math-block">d<sub>A–D</sub> = RF<sub>A,D</sub> + 2 × f<sub>DCO</sub> = 25.0 + 2 × 1.0 = 27 cM</div>`
      }
    ],
    finalAnswerHtml: 'Khoảng cách bản đồ di truyền giữa hai gen ngoài cùng <code>A</code> và <code>D</code> là <code>27 cM</code> (trật tự <code>A — 17 cM — B — 10 cM — D</code>).',
    answerCalcHtml: '<code>d(A,B) = (160 + 10)/1000 = 17 cM</code>; <code>d(B,D) = (90 + 10)/1000 = 10 cM</code> ⇒ <code>d(A,D) = 17 + 10 = 27 cM</code>.',
    answerVerifyHtml: 'Kiểm chứng công thức Sturtevant: <code>RF(A,D) + 2 × DCO = 25% + 2 × 1% = 27% → 27 cM</code> (khớp tuyệt đối).',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Cái bẫy số 1 của bài toán bản đồ 3 điểm là chỉ cộng hai lớp trao đổi chéo đơn <code>(160 + 90) / 1000 = 25%</code> rồi kết luận khoảng cách bản đồ <code>A–D = 25 cM</code>! Làm vậy là bỏ sót hoàn toàn 10 giao tử trao đổi chéo kép (mỗi giao tử chứa tới 2 điểm trao đổi chéo, đóng góp thêm <code>2 × 1 cM = 2 cM</code>).</p>`,
    mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Từ dữ liệu bài này ta còn tính được ngay hệ số trùng hợp <code>C = 0.010 / (0.17 × 0.10) = 10/17 ≈ 0.588</code> và hệ số nhiễu dương <code>I = 1 − C = 7/17 ≈ 0.412</code>: một điểm bắt chéo (<i>chiasma</i>) vừa hình thành đã gây cản trở cơ học làm giảm xác suất xuất hiện điểm bắt chéo thứ hai ngay sát bên cạnh.</p>`,

    exam2: {
      title: 'Định Lượng Hệ Số Trùng Hợp Và Hệ Số Nhiễu Nhiễm Sắc Thể Ở Cây Ngô Zea mays',
      exam: 'USABO Semifinal & Đề Chọn HSG Quốc Gia VBO',
      twistSummary: 'Xác định mức độ cản trở trao đổi chéo kép (Interference I = 1 − C) từ phép lai phân tích 5000 hạt ngô trên nhiễm sắc thể số 9.',
      answerUnit: '',
      answerTolerance: { value: 0.60, relTol: 0.008, absTol: 0.005 },
      answerPlaceholder: 'Nhập hệ số nhiễu I (dạng thập phân hoặc phân số)...',
      acceptedAnswers: ['0.6', '0.60', '3/5'],
      statementHtml: `<p>Ở cây ngô (<i>Zea mays</i>), ba locus quy định màu lớp aleurone nội nhũ (<code>C</code>), hình dạng hạt đầy/nhăn (<code>Sh</code>) và loại tinh bột nếp (<code>Wx</code>) nằm thẳng hàng theo đúng trật tự <code>C — Sh — Wx</code> trên nhiễm sắc thể số 9. Tiến hành lai phân tích các cây dị hợp tử ba cặp gen với cây đồng hợp tử lặn, thu được tổng cộng <code>5000</code> hạt ngô đời con gồm: <code>3770</code> hạt mang kiểu hình liên kết gốc (không xảy ra trao đổi chéo), <code>230</code> hạt do trao đổi chéo đơn chỉ ở đoạn I (<code>C–Sh</code>), <code>980</code> hạt do trao đổi chéo đơn chỉ ở đoạn II (<code>Sh–Wx</code>), và <code>20</code> hạt do trao đổi chéo kép xảy ra đồng thời ở cả hai đoạn I và II. Biết hệ số nhiễu được định nghĩa là <code>I = 1 − C</code>, với <code>C</code> là hệ số trùng hợp (tỉ số giữa tần số trao đổi chéo kép quan sát thực tế và tần số trao đổi chéo kép kỳ vọng nếu hai đoạn xảy ra trao đổi chéo hoàn toàn độc lập).</p><p>Tính giá trị <b>hệ số nhiễu</b> <code>I</code> của vùng nhiễm sắc thể trên.</p>`,
      hints: [
        'Khi tính tần số hoán vị thực của đoạn I (f₁) và đoạn II (f₂), tuyệt đối không được quên cộng thêm 20 hạt trao đổi chéo kép vào tử số của CẢ HAI đoạn!',
        'Tính tần số trao đổi chéo kép kỳ vọng theo quy tắc nhân xác suất độc lập: f<sub>DCO,kỳ vọng</sub> = f₁ × f₂ (hoặc số hạt kỳ vọng = 5000 × f₁ × f₂).',
        'Lấy hệ số trùng hợp C = f<sub>DCO,quan sát</sub> / f<sub>DCO,kỳ vọng</sub>, sau đó tính hệ số nhiễu I = 1 − C.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Sợi nhiễm sắc chất ở kỳ đầu giảm phân I có độ cứng uốn vật lý nhất định; khi phức hệ synaptonemal đã tạo một nút trao đổi chéo ở đoạn <code>C–Sh</code>, lực căng xoắn ngăn cản việc hình thành nút thứ hai sát ngay bên cạnh ở đoạn <code>Sh–Wx</code>.</p><ol><li>Tần số hoán vị thực hai đoạn: <code>f₁ = (230 + 20)/5000 = 0.05</code>; <code>f₂ = (980 + 20)/5000 = 0.20</code>.</li><li>Nếu độc lập hoàn toàn thì phải có <code>5000 × 0.05 × 0.20 = 50</code> hạt chéo kép; thực tế chỉ xuất hiện <code>20</code> hạt ⇒ đã có <code>30/50 = 60%</code> số biến cố chéo kép bị "nhiễu" triệt tiêu (<code>I = 0.60</code>)!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính tần số hoán vị từng đoạn f₁ và f₂):</b> Tổng số hạt khảo sát là <code>3770 + 230 + 980 + 20 = 5000</code> hạt.<br/>• Đoạn I (<code>C–Sh</code>): <code>f₁ = (230 + 20) / 5000 = 250 / 5000 = 0.05</code> (<code>5 cM</code>).<br/>• Đoạn II (<code>Sh–Wx</code>): <code>f₂ = (980 + 20) / 5000 = 1000 / 5000 = 0.20</code> (<code>20 cM</code>).</p><p><b>Bước 2 (Tính tần số trao đổi chéo kép kỳ vọng và hệ số trùng hợp C):</b><br/>• Tần số chéo kép kỳ vọng khi độc lập: <code>f<sub>exp</sub> = f₁ × f₂ = 0.05 × 0.20 = 0.010</code> (ứng với <code>50</code> hạt).<br/>• Tần số chéo kép quan sát thực tế: <code>f<sub>obs</sub> = 20 / 5000 = 0.004</code>.<br/>• Hệ số trùng hợp:</p><div class="math-block">C = ${F3('f<sub>obs</sub>', 'f<sub>exp</sub>')} = ${F3('0.004', '0.010')} = ${F3('20', '50')} = 0.40</div><p><b>Bước 3 (Tính hệ số nhiễu I):</b> <code>I = 1 − C = 1 − 0.40 = 0.60</code>.</p>`,
      secondWayHtml: `<p><b>Cách 2 (Tính trực tiếp theo số hạt kỳ vọng):</b> Số hạt trao đổi chéo kép kỳ vọng là <code>N<sub>exp</sub> = (250 × 1000) / 5000 = 50 hạt</code>. Hệ số nhiễu chính là tỉ lệ phần hạt chéo kép bị thiếu hụt so với kỳ vọng: <code>I = (N<sub>exp</sub> − N<sub>obs</sub>) / N<sub>exp</sub> = (50 − 20) / 50 = 30 / 50 = 0.60</code>.</p>`,
      finalAnswerHtml: 'Hệ số nhiễu nhiễm sắc thể của vùng gen này là <code>I = 0.60</code> (hay <code>3/5</code>).',
      answerCalcHtml: '<code>f₁ = 0.05, f₂ = 0.20</code> ⇒ <code>C = 0.004 / (0.05 × 0.20) = 0.40</code> ⇒ <code>I = 1 − 0.40 = 0.60</code>.',
      answerVerifyHtml: 'Kiểm chứng giới hạn: <code>0 &lt; I = 0.60 &lt; 1</code> biểu thị nhiễu dương điển hình của sinh vật nhân thực (60% số trao đổi chéo kép tiềm năng bị ngăn cản).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Hai lỗi sai kép khi tính C và I</div><p>(1) Lấy nhầm <code>f₁ = 230/5000 = 0.046</code> và <code>f₂ = 980/5000 = 0.196</code> (quên cộng 20 hạt DCO vào tần số hoán vị mỗi đoạn!) khiến <code>C</code> bị tính sai thành 0.444; (2) Dừng lại ở hệ số trùng hợp <code>C = 0.40</code> mà quên lấy <code>1 − C</code> để ra hệ số nhiễu <code>I = 0.60</code>!</p>`
    },

    exam3: {
      title: 'Bài Toán Ngược: Dự Đoán Tỉ Lệ Đời Con Từ Bản Đồ Gen Và Hệ Số Nhiễu Dương',
      exam: 'Olympic Truyền Thống 30/4 & Duyên Hải Bắc Bộ',
      twistSummary: 'Giải bài toán ngược từ kiểu gen dị hợp chéo MnQ / mNq, khoảng cách bản đồ và hệ số nhiễu I = 0.40 để dự đoán tỉ lệ kiểu hình trội cả 3 tính trạng.',
      answerUnit: '%',
      answerTolerance: { value: 0.9, relTol: 0.008, absTol: 0.01 },
      answerPlaceholder: 'Nhập tỉ lệ % cá thể M-N-Q-...',
      acceptedAnswers: ['0.9', '0.90'],
      statementHtml: `<p>Ở một loài côn trùng, ba locus gen <code>(M, m)</code>, <code>(N, n)</code> và <code>(Q, q)</code> cùng nằm theo đúng thứ tự thẳng hàng <code>M — N — Q</code> trên một nhiễm sắc thể thường với khoảng cách bản đồ <code>M–N = 20 cM</code> và <code>N–Q = 15 cM</code>; vùng nhiễm sắc thể này có hệ số nhiễu dương <code>I = 0.40</code> (alen hoa trội hoàn toàn so với alen thường). Thực hiện phép lai phân tích giữa cá thể cái dị hợp tử có kiểu gen <b>chéo</b> <code>MnQ / mNq</code> (xảy ra hoán vị gen bình thường theo bản đồ trên) với cá thể đực đồng hợp tử lặn <code>mnq / mnq</code>.</p><p>Tính tỉ lệ phần trăm (<code>%</code>) cá thể đời con thu được có kiểu hình trội về cả ba tính trạng (<code>M-N-Q-</code>).</p>`,
      hints: [
        'Từ hệ số nhiễu I = 0.40, suy ra ngay hệ số trùng hợp C = 1 − I = 0.60, rồi tính tổng tần số của lớp giao tử trao đổi chéo kép: f<sub>DCO</sub> = C × f₁ × f₂.',
        'Nhìn thật kỹ cấu trúc hai mạch nhiễm sắc thể của cá thể cái đem lai: MnQ và mNq! Để tạo ra giao tử mang cả ba alen trội MNQ (quy định kiểu hình M-N-Q- ở phép lai phân tích), cần biến cố trao đổi chéo loại nào?',
        'Muốn đổi riêng alen n ở giữa của mạch MnQ thành N (giữ nguyên hai đầu M và Q), bắt buộc phải xảy ra TRAO ĐỔI CHÉO KÉP! Nhớ chia đôi tổng f<sub>DCO</sub> cho hai giao tử đối xứng MNQ và mnq.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Ở bài toán ngược 3 điểm, sai lầm chí mạng là không viết rõ pha liên kết (<i>cis/trans</i>) của bố mẹ! Với kiểu gen mẹ <code>MnQ / mNq</code>, hai giao tử liên kết gốc là <code>MnQ</code> và <code>mNq</code>; muốn gom đủ ba alen trội <code>M, N, Q</code> về cùng một cromatit thì alen giữa <code>N</code> phải nhảy sang mạch mang hai đầu <code>M···Q</code> — đó chính xác là sản phẩm của <b>trao đổi chéo kép</b>!</p><ol><li>Tổng tần số hai giao tử chéo kép (<code>MNQ + mnq</code>): <code>f<sub>DCO</sub> = (1 − 0.40) × 0.20 × 0.15 = 0.018</code> (<code>1.8%</code>).</li><li>Hai giao tử chéo kép luôn xuất hiện đẳng xác suất: <code>f(MNQ) = 1.8% / 2 = 0.9%</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính hệ số trùng hợp và tổng tần số giao tử trao đổi chéo kép):</b><br/>• Hệ số trùng hợp: <code>C = 1 − I = 1 − 0.40 = 0.60</code>.<br/>• Với <code>f₁ = 20 cM = 0.20</code> và <code>f₂ = 15 cM = 0.15</code>, tổng tần số hai loại giao tử trao đổi chéo kép là:</p><div class="math-block">f<sub>DCO</sub> = C × f<sub>1</sub> × f<sub>2</sub> = 0.60 × 0.20 × 0.15 = 0.018 &nbsp;(1.8%)</div><p><b>Bước 2 (Xác định nguồn gốc giao tử MNQ từ kiểu gen mẹ MnQ / mNq):</b><br/>• Không trao đổi chéo: tạo <code>MnQ</code> và <code>mNq</code>.<br/>• Trao đổi chéo đơn đoạn <code>M–N</code>: tạo <code>MNq</code> và <code>mnQ</code>.<br/>• Trao đổi chéo đơn đoạn <code>N–Q</code>: tạo <code>Mnq</code> và <code>mNQ</code>.<br/>• Trao đổi chéo kép cả hai đoạn (đảo riêng locus giữa): tạo <code>MNQ</code> và <code>mnq</code>.</p><p><b>Bước 3 (Tính tỉ lệ đời con M-N-Q-):</b> Cá thể đực <code>mnq/mnq</code> chỉ cho 100% giao tử <code>mnq</code>, nên tỉ lệ đời con <code>M-N-Q-</code> bằng đúng tỉ lệ giao tử cái <code>MNQ</code>:</p><div class="math-block">P(M-N-Q-) = f(MNQ) = ${F3('f<sub>DCO</sub>', '2')} = ${F3('1.8%', '2')} = 0.9%</div>`,
      secondWayHtml: `<p><b>Cách 2 (Kiểm chứng bảng phân bố toàn bộ 8 lớp giao tử):</b><br/>• Lớp DCO (<code>MNQ, mnq</code>): mỗi loại <code>0.9%</code> (tổng <code>1.8%</code>).<br/>• Lớp SCO đoạn 1 (<code>MNq, mnQ</code>): tổng <code>20% − 1.8% = 18.2%</code> (mỗi loại <code>9.1%</code>).<br/>• Lớp SCO đoạn 2 (<code>Mnq, mNQ</code>): tổng <code>15% − 1.8% = 13.2%</code> (mỗi loại <code>6.6%</code>).<br/>• Lớp liên kết gốc (<code>MnQ, mNq</code>): tổng <code>100% − (1.8% + 18.2% + 13.2%) = 66.8%</code> (mỗi loại <code>33.4%</code>).<br/>Tổng 8 loại giao tử = <code>100.0%</code>, khẳng định <code>MNQ = 0.9%</code> chính xác tuyệt đối.</p>`,
      finalAnswerHtml: 'Tỉ lệ cá thể đời con có kiểu hình trội cả ba tính trạng <code>M-N-Q-</code> là <code>0.9%</code>.',
      answerCalcHtml: '<code>f<sub>DCO</sub> = (1 − 0.40) × 0.20 × 0.15 = 1.8%</code> ⇒ <code>P(M-N-Q-) = f(MNQ) = 1.8% / 2 = 0.9%</code>.',
      answerVerifyHtml: 'Kiểm tra tái tổ hợp từng đoạn từ bảng 8 giao tử: <code>RF(M,N) = 18.2% + 1.8% = 20%</code> và <code>RF(N,Q) = 13.2% + 1.8% = 15%</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Quên chia đôi tổng tần số DCO hoặc nhìn nhầm thành kiểu gen dị hợp đều</div><p>Có tới 3 cái bẫy chồng nhau: (1) Tưởng <code>M-N-Q-</code> là lớp liên kết gốc như ở kiểu gen <code>MNQ/mnq</code> nên trả lời <code>33.4%</code>; (2) Tính đúng <code>f<sub>DCO</sub> = 1.8%</code> nhưng quên chia 2 cho hai giao tử bù nhau <code>MNQ</code> và <code>mnq</code>; (3) Quên nhân hệ số trùng hợp <code>C = 0.60</code> (trả lời <code>1.5%</code>).</p>`
    },

    exam4: {
      title: 'Từ Tỉ Lệ Tế Bào Giảm Phân Có Chiasma Đến Phân Ly Đời F₂ Hoán Vị Hai Giới Khác Tần Số',
      exam: 'Đề Tuyển Sinh Chuyên KHTN & Chọn HSG Quốc Gia VBO',
      twistSummary: 'Liên kết cơ chế tế bào học giảm phân (tần số hoán vị bằng một nửa tỉ lệ tế bào có trao đổi chéo đơn) với phép tự thụ phấn có tần số hoán vị đực và cái khác nhau.',
      answerUnit: '%',
      answerTolerance: { value: 51.5, relTol: 0.005, absTol: 0.05 },
      answerPlaceholder: 'Nhập tỉ lệ % cây F₂ thân cao, hoa đỏ (A-B-)...',
      acceptedAnswers: ['51.5', '51.50'],
      statementHtml: `<p>Ở một loài thực vật lưỡng bội, alen <code>A</code> quy định thân cao trội hoàn toàn so với alen <code>a</code> quy định thân thấp; alen <code>B</code> quy định hoa đỏ trội hoàn toàn so với alen <code>b</code> quy định hoa trắng; hai cặp gen này cùng nằm trên một cặp nhiễm sắc thể tương đồng. Khi theo dõi giảm phân trên các cây <code>F₁</code> có cùng kiểu gen dị hợp tử chéo <code>Ab / aB</code>, người ta xác định được: trong số các tế bào sinh hạt phấn giảm phân có đúng <code>40%</code> số tế bào xảy ra trao đổi chéo đơn tại một điểm giữa hai locus <code>A</code> và <code>B</code> (60% tế bào còn lại không trao đổi chéo giữa hai locus này); trong khi ở các tế bào sinh noãn có đúng <code>60%</code> số tế bào xảy ra trao đổi chéo đơn tại một điểm giữa hai locus <code>A</code> và <code>B</code>. Cho các cây <code>F₁</code> tự thụ phấn thu được đời con <code>F₂</code> (biết không có đột biến và sức sống các loại giao tử, hợp tử đều ngang nhau).</p><p>Tính tỉ lệ phần trăm (<code>%</code>) số cây ở đời <code>F₂</code> mang kiểu hình <b>thân cao, hoa đỏ</b> (<code>A-B-</code>).</p>`,
      hints: [
        'Cơ chế 4 cromatit ở kỳ đầu giảm phân I: trong 1 tế bào sinh giao tử xảy ra trao đổi chéo đơn tại 1 điểm, chỉ có 2 trong 4 cromatit tham gia đổi đoạn cho nhau (2 cromatit ngoài giữ nguyên liên kết gốc) ⇒ Tần số giao tử hoán vị f luôn bằng MỘT NỬA tỉ lệ tế bào xảy ra trao đổi chéo!',
        'Tính riêng tần số hoán vị ở hạt phấn (f<sub>đực</sub> = 40% / 2) và ở noãn (f<sub>cái</sub> = 60% / 2), từ đó tìm tần số giao tử lặn ab của giới đực và giao tử lặn ab của giới cái (chú ý cây F₁ là dị hợp chéo Ab / aB nên ab là giao tử HOÁN VỊ!).',
        'Tính tỉ lệ hợp tử đồng hợp lặn aabb = f<sub>đực</sub>(ab) × f<sub>cái</sub>(ab), rồi áp dụng đẳng thức bất biến ở F₂: tỉ lệ kiểu hình trội kép A-B- luôn bằng 50% + tỉ lệ kiểu hình lặn kép aabb!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Mỗi cặp NST tương đồng nhân đôi ở kỳ đầu I gồm 4 sợi cromatit. Một chiasma đơn chỉ nối 2 sợi khác nguồn tạo 2 giao tử tái tổ hợp + 2 giao tử gốc, nên <code>f = (% tế bào có chiasma) / 2</code>. Tiếp đó, vì <code>f</code> là tổng của <i>hai</i> loại giao tử hoán vị (<code>AB + ab</code> ở cơ thể <code>Ab/aB</code>), nên riêng giao tử <code>ab</code> bằng <code>f / 2 = (% tế bào có chiasma) / 4</code>!</p><ol><li>Hạt phấn: <code>ab<sub>đực</sub> = 40% / 4 = 10% = 0.10</code>. Noãn: <code>ab<sub>cái</sub> = 60% / 4 = 15% = 0.15</code> (ở cây có hạt, mỗi tế bào sinh noãn chỉ tạo 1 trứng chức năng nhưng xét trên quần thể lớn 4 cromatit đi vào trứng với xác suất ngang nhau 1/4!).</li><li>Suy ra <code>aabb = 0.10 × 0.15 = 1.5%</code> ⇒ <code>A-B- = 50% + 1.5% = 51.5%</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính tần số hoán vị gen và tỉ lệ giao tử ở hai giới):</b><br/>Mỗi tế bào giảm phân có trao đổi chéo đơn tạo ra 50% giao tử liên kết và 50% giao tử hoán vị:<br/>• <b>Giới đực (hạt phấn từ <code>Ab/aB</code>):</b> <code>f<sub>đực</sub> = 40% / 2 = 20%</code> ⇒ Giao tử hoán vị <code>AB = ab = 10% = 0.10</code>; giao tử liên kết <code>Ab = aB = 40% = 0.40</code>.<br/>• <b>Giới cái (noãn từ <code>Ab/aB</code>):</b> <code>f<sub>cái</sub> = 60% / 2 = 30%</code> ⇒ Giao tử hoán vị <code>AB = ab = 15% = 0.15</code>; giao tử liên kết <code>Ab = aB = 35% = 0.35</code>.</p><p><b>Bước 2 (Tính tỉ lệ kiểu hình thân thấp, hoa trắng aabb ở F₂):</b></p><div class="math-block">P(aabb) = f<sub>đực</sub>(ab) × f<sub>cái</sub>(ab) = 0.10 × 0.15 = 0.015 &nbsp;(1.5%)</div><p><b>Bước 3 (Suy ra tỉ lệ kiểu hình thân cao, hoa đỏ A-B-):</b> Ở cả hai giới tổng giao tử mang <code>A</code> đều bằng <code>0.50</code> nên ở <code>F₂</code> tổng tỉ lệ thân cao <code>(A-B-) + (A-bb) = 75%</code>; tương tự nhưng với <code>aa</code> ta có <code>(aaB-) + (aabb) = 25%</code> và với <code>bb</code> ta có <code>(A-bb) + (aabb) = 25%</code>. Trừ hai vế suy ra đẳng thức tổng quát (đúng cả khi <code>f<sub>đực</sub> ≠ f<sub>cái</sub></code>):</p><div class="math-block">P(A-B-) = 50% + P(aabb) = 50% + 1.5% = 51.5%</div>`,
      secondWayHtml: `<p><b>Cách 2 (Nhân bảng Punnett trực tiếp không dùng công thức tắt):</b> Tính riêng tỉ lệ cây thân cao, hoa trắng <code>A-bb</code> (gồm <code>Ab/Ab</code>, <code>Ab/ab</code>): <code>P(A-bb) = (0.40 × 0.35) + (0.40 × 0.15) + (0.10 × 0.35) = 0.140 + 0.060 + 0.035 = 0.235 = 23.5%</code>. Vì tổng tỉ lệ cây thân cao <code>A-</code> ở phép tự thụ <code>Aa × Aa</code> luôn bằng <code>75%</code>, suy ra <code>P(A-B-) = 75% − 23.5% = 51.5%</code> (khớp 100%).</p>`,
      finalAnswerHtml: 'Tỉ lệ cây <code>F₂</code> có kiểu hình thân cao, hoa đỏ (<code>A-B-</code>) là <code>51.5%</code>.',
      answerCalcHtml: '<code>ab<sub>đực</sub> = 40%/4 = 0.10</code>; <code>ab<sub>cái</sub> = 60%/4 = 0.15</code> ⇒ <code>aabb = 1.5%</code> ⇒ <code>A-B- = 50% + 1.5% = 51.5%</code>.',
      answerVerifyHtml: 'Tổng 4 lớp kiểu hình ở F₂: <code>A-B- (51.5%) + A-bb (23.5%) + aaB- (23.5%) + aabb (1.5%) = 100.0%</code>, tỉ lệ từng tính trạng đơn đều là <code>3 : 1</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Quên chia 4 từ % tế bào trao đổi chéo ra một loại giao tử hoán vị</div><p>Hai lỗi trượt liên hoàn thường gặp nhất: (1) Lấy luôn <code>f<sub>đực</sub> = 40%</code> và <code>f<sub>cái</sub> = 60%</code> (quên rằng 60% tế bào có chiasma chỉ cho <code>f = 30%</code> — hơn nữa tần số hoán vị không bao giờ vượt quá 50%!); (2) Tưởng đẳng thức <code>A-B- = 50% + aabb</code> chỉ đúng khi <code>f<sub>đực</sub> = f<sub>cái</sub></code> — thực chất đẳng thức này đúng với mọi cặp giao tử đối xứng ở <code>F₁ × F₁</code>!</p>`
    }
  },

  // ==========================================================================
  // CHUYÊN ĐỀ 304: THẾ NƯỚC TẾ BÀO THỰC VẬT & QUANG HỢP C3 – C4 – CAM
  // ==========================================================================
  {
    id: 304,
    grade: 3,
    domain: 'plant',
    curriculumRank: 4,
    traditions: ['vn', 'asia', 'us'],
    topic: 'Chuyên đề 4: Thế Nước Tế Bào Thực Vật (Ψ = Ψs + Ψp) & Sinh Lý Quang Hợp C₃ – C₄ – CAM',
    shortTitle: 'Thế Nước Tế Bào (Ψ = Ψs + Ψp) & Quang Hợp C₃ – C₄ – CAM, Điểm Bù CO₂',
    title: 'Cân Bằng Thế Nước Và Áp Suất Trương Của Tế Bào Nhu Mô Lá Trong Dung Dịch Sucrose',
    exam: 'USABO Open, Olympic 30/4 & Campbell Biology',
    stars: 3,
    vizId: 'bio_304_c3c4cam',
    vizTitle: 'Phòng Thí Nghiệm Cân Bằng Thế Nước Tế Bào (Ψ = Ψs + Ψp) & Đường Cong Đồng Hóa CO₂ C₃/C₄',
    vizGuideHtml: 'Kéo thanh trượt nồng độ dung dịch ngoài <code>C</code> (hoặc nồng độ <code>CO₂</code> ở các biến thể quang hợp) để quan sát dòng nước thẩm thấu, áp suất trương <code>Ψp</code> và ngưỡng co nguyên sinh.',
    answerUnit: 'MPa',
    answerTolerance: { value: 0.4014, relTol: 0.015, absTol: 0.006 },
    answerPlaceholder: 'Nhập áp suất trương Ψp khi cân bằng...',
    acceptedAnswers: ['0.40', '0.4', '0.401', '0.4014'],
    statementHtml: `<p>Một mẫu mô nhu mô lá tươi gồm các tế bào có thế thẩm thấu dịch bào <code>Ψs = −0.90 MPa</code> và áp suất trương ban đầu <code>Ψp₀ = +0.20 MPa</code> được ngâm chìm hoàn toàn vào một cốc lớn chứa dung dịch đường sucrose nồng độ <code>C = 0.20 M</code> ở nhiệt độ ổn định <code>T = 27 °C</code> (<code>300 K</code>), đặt thoáng trong khí quyển (áp suất thủy tĩnh của dung dịch ngoài <code>Ψp(dd) = 0 MPa</code>). Biết phân tử sucrose không thấm qua màng sinh chất, hệ số phân ly Van 't Hoff của sucrose là <code>i = 1</code>, hằng số khí lý tưởng là <code>R = 0.00831 L·MPa/(mol·K)</code>, và nhờ thành tế bào cellulose cứng nên thể tích tế bào thay đổi rất nhỏ khi nhận thêm nước (coi thế thẩm thấu nội bào <code>Ψs = −0.90 MPa</code> giữ không đổi).</p><p>Tính <b>áp suất trương nước</b> <code>Ψp</code> của tế bào nhu mô (theo đơn vị MPa, làm tròn đến 2 chữ số thập phân) khi tế bào đạt trạng thái cân bằng động về thế nước với dung dịch sucrose bên ngoài.</p>`,
    hints: [
      'Tính thế nước tổng cộng của dung dịch sucrose bên ngoài: Ψ<sub>dd</sub> = Ψ<sub>s,dd</sub> + Ψ<sub>p,dd</sub>, trong đó thế thẩm thấu tuân theo công thức Van \'t Hoff Ψ<sub>s,dd</sub> = −i × C × R × T.',
      'So sánh thế nước ban đầu của tế bào (Ψ<sub>tb,0</sub> = −0.90 + 0.20 = −0.70 MPa) với Ψ<sub>dd</sub>: nước luôn vận chuyển thụ động từ nơi có thế nước cao hơn (ít âm hơn) đến nơi có thế nước thấp hơn (âm hơn).',
      'Ở trạng thái cân bằng thẩm thấu động, dòng nước ròng dừng lại khi Ψ<sub>tb</sub> = Ψ<sub>dd</sub>, tức Ψ<sub>s</sub> + Ψ<sub>p</sub> = Ψ<sub>dd</sub> ⇒ Giải tìm Ψ<sub>p</sub>!'
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Thành tế bào thực vật đóng vai trò như một khung chịu áp lực đàn hồi: khi tế bào hút nước do dịch bào ưu trương hơn bên ngoài, thành cellulose ép ngược lên khối nguyên sinh chất tạo ra áp suất trương dương <code>Ψ<sub>p</sub> &gt; 0</code> đẩy thế nước nội bào tăng dần cho tới khi chạm đúng thế nước dung dịch ngoài!</p><ol><li><b>Bước mở khóa 1:</b> Dung dịch 0.20 M sucrose ở 300 K có <code>Ψ<sub>dd</sub> = −1 × 0.20 × 0.00831 × 300 = −0.4986 MPa ≈ −0.50 MPa</code> (cao hơn <code>−0.70 MPa</code> ban đầu của tế bào ⇒ nước đi VÀO tế bào!).</li><li><b>Bước mở khóa 2:</b> Khi cân bằng <code>−0.90 + Ψ<sub>p</sub> = −0.4986 ⇒ Ψ<sub>p</sub> = +0.4014 MPa ≈ 0.40 MPa</code> (áp suất trương tăng gấp đôi từ 0.20 lên 0.40 MPa).</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Cân bằng thế nước trực tiếp ★',
        title: 'Tính thế nước dung dịch ngoài theo Van \'t Hoff và cân bằng Ψ(tb) = Ψ(dd)',
        bodyHtml: `<p><b>Bước 1 (Tính thế nước của dung dịch sucrose bên ngoài):</b> Dung dịch đặt thoáng ngoài khí quyển có <code>Ψ<sub>p,dd</sub> = 0 MPa</code>, nên thế nước bằng thế thẩm thấu:</p><div class="math-block">Ψ<sub>dd</sub> = Ψ<sub>s,dd</sub> = −i × C × R × T = −1 × 0.20 × 0.00831 × 300 = −0.4986 MPa</div><p><b>Bước 2 (Xác định chiều dòng nước thẩm thấu):</b> Thế nước ban đầu của tế bào là <code>Ψ<sub>tb,0</sub> = −0.90 + 0.20 = −0.70 MPa &lt; −0.4986 MPa</code>. Vì thế nước tế bào thấp hơn dung dịch, nước thẩm thấu đi vào tế bào làm tăng áp suất trương <code>Ψ<sub>p</sub></code>.</p><p><b>Bước 3 (Thiết lập điều kiện cân bằng thế nước):</b> Vì cốc dung dịch có thể tích lớn nên <code>Ψ<sub>dd</sub></code> không đổi; cân bằng đạt được khi <code>Ψ<sub>tb</sub> = Ψ<sub>dd</sub></code>:</p><div class="math-block">Ψ<sub>s</sub> + Ψ<sub>p</sub> = Ψ<sub>dd</sub> ⇒ −0.90 + Ψ<sub>p</sub> = −0.4986 ⇒ Ψ<sub>p</sub> = +0.4014 MPa ≈ 0.40 MPa</div><p><b>Bước 4 (Kiểm chứng sinh lý):</b> Giá trị <code>Ψ<sub>p</sub> = +0.40 MPa &gt; 0</code> chứng tỏ tế bào đang ở trạng thái trương nước khỏe mạnh (<i>turgid</i>).</p>`
      },
      {
        tab: 'Cách 2: Bù độ hụt thế nước ΔΨ',
        title: 'Tính lượng gia áp suất trương ΔΨp từ chênh lệch thế nước ban đầu',
        bodyHtml: `<p><b>Bước 1 (Tính độ chênh lệch động lực thế nước ban đầu):</b> Giữa dung dịch ngoài (<code>−0.4986 MPa</code>) và tế bào lúc mới thả vào (<code>−0.7000 MPa</code>) tồn tại hiệu thế nước hướng vào trong:</p><div class="math-block">ΔΨ = Ψ<sub>dd</sub> − Ψ<sub>tb,0</sub> = −0.4986 − (−0.7000) = +0.2014 MPa</div><p><b>Bước 2 (Cộng vào áp suất trương ban đầu):</b> Vì <code>Ψ<sub>s</sub></code> nội bào không đổi, toàn bộ phần tăng thế nước nội bào <code>+0.2014 MPa</code> do thành tế bào tích lũy thành lượng gia áp suất trương: <code>Ψ<sub>p</sub> = Ψ<sub>p,0</sub> + ΔΨ = 0.2000 + 0.2014 = 0.4014 MPa ≈ 0.40 MPa</code>.</p>`
      }
    ],
    finalAnswerHtml: 'Áp suất trương nước của tế bào khi đạt cân bằng là <code>Ψp ≈ 0.40 MPa</code> (chính xác <code>+0.4014 MPa</code>).',
    answerCalcHtml: '<code>Ψ<sub>dd</sub> = −1 × 0.20 × 0.00831 × 300 = −0.4986 MPa</code> ⇒ <code>Ψ<sub>p</sub> = −0.4986 − (−0.90) = 0.4014 ≈ 0.40 MPa</code>.',
    answerVerifyHtml: 'Thay ngược: <code>Ψ<sub>tb</sub> = −0.90 + 0.4014 = −0.4986 MPa = Ψ<sub>dd</sub></code>, gradien thế nước xuyên màng triệt tiêu về <code>0</code>.',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Ba lỗi sai kinh điển nhất ở chuyên đề thế nước là: (1) Quên đổi nhiệt độ từ độ Celsius sang Kelvin (lấy <code>T = 27</code> thay vì <code>27 + 273 = 300 K</code>!); (2) Nhầm dấu của thế thẩm thấu <code>Ψ<sub>s</sub></code> (thế thẩm thấu của mọi dung dịch chứa chất tan luôn mang dấu <b>âm</b> <code>≤ 0</code>, trái dấu với áp suất thẩm thấu vật lý <code>π = +iCRT</code>!); (3) Cộng thêm áp suất trương ban đầu 0.20 vào 0.40 thành 0.60 MPa.</p>`,
    mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Nếu tăng nồng độ sucrose bên ngoài vượt quá <code>0.90 / (0.00831 × 300) ≈ 0.361 M</code>, áp suất trương <code>Ψ<sub>p</sub></code> không thể âm ở tế bào ngâm dung dịch (màng sinh chất chỉ bong khỏi thành tế bào chứ không kéo thành vào được, trừ mạch gỗ đang thoát hơi nước!), lúc đó <code>Ψ<sub>p</sub> = 0</code> và xảy ra <b>co nguyên sinh</b>.</p>`,

    exam2: {
      title: 'Ngưỡng Co Nguyên Sinh Sơ Khởi Của Biểu Bì Hành Tím Trong Dung Dịch Điện Ly CaCl₂',
      exam: 'Olympic Truyền Thống 30/4 & IJSO Quốc Tế',
      twistSummary: 'Xét hệ số phân ly điện ly Van \'t Hoff i = 3 của muối CaCl₂ tại điểm giới hạn co nguyên sinh sơ khởi (Ψp = 0 MPa).',
      answerUnit: 'M',
      answerTolerance: { value: 0.15, relTol: 0.01, absTol: 0.002 },
      answerPlaceholder: 'Nhập nồng độ dung dịch CaCl₂ (M)...',
      acceptedAnswers: ['0.15', '0.150'],
      statementHtml: `<p>Để xác định thế thẩm thấu nội bào của biểu bì vảy hành tím bằng phương pháp co nguyên sinh, người ta ngâm các mảnh biểu bì giống nhau vào dãy ống nghiệm chứa dung dịch muối canxi clorua (<code>CaCl₂</code>) có nồng độ tăng dần ở nhiệt độ phòng <code>T = 27 °C</code> (<code>300 K</code>). Quan sát dưới kính hiển vi quang học tại trạng thái cân bằng, người ta xác định ống nghiệm đạt <b>co nguyên sinh sơ khởi</b> (ngưỡng giới hạn khi khoảng 50% số tế bào có màng sinh chất vừa bắt đầu tách nhẹ khỏi thành tế bào ở các góc, tương ứng áp suất trương giảm vừa đúng về <code>Ψp = 0 MPa</code>). Biết ở trạng thái co nguyên sinh sơ khởi này thế thẩm thấu của dịch không bào là <code>Ψs = −1.122 MPa</code>, trong dung dịch loãng muối <code>CaCl₂</code> phân ly hoàn toàn thành các ion tự do, và hằng số khí <code>R = 0.00831 L·MPa/(mol·K)</code>.</p><p>Tính nồng độ mol <code>C</code> của dung dịch <code>CaCl₂</code> trong ống nghiệm gây co nguyên sinh sơ khởi trên (theo đơn vị M, làm tròn đến 2 hoặc 3 chữ số thập phân).</p>`,
      hints: [
        'Tại ngưỡng co nguyên sinh sơ khởi, màng sinh chất vừa hết ép lên thành tế bào nên Ψ<sub>p</sub> = 0 MPa ⇒ Thế nước của tế bào lúc cân bằng chính bằng thế thẩm thấu dịch bào: Ψ<sub>tb</sub> = Ψ<sub>s</sub> = −1.122 MPa.',
        'Xác định đúng hệ số phân ly Van \'t Hoff i của muối điện ly mạnh CaCl₂: mỗi phân tử CaCl₂ phân ly hoàn toàn trong nước tạo bao nhiêu tiểu phân ion tự do?',
        'Phương trình phân ly CaCl₂ → Ca²⁺ + 2 Cl⁻ tạo ra i = 3 ion! Áp dụng −i × C × R × T = −1.122 để giải tìm nồng độ C.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Áp suất thẩm thấu là một <i>tính chất tập hợp</i> (<i>colligative property</i>) phụ thuộc vào tổng mật độ hạt chất tan chứ không phụ thuộc bản chất điện tích ion: <code>0.15 M CaCl₂</code> tạo ra tổng nồng độ hạt thẩm thấu (<i>osmolarity</i>) là <code>3 × 0.15 = 0.45 Osm/L</code>, gây hiệu ứng rút nước ngang bằng với <code>0.45 M sucrose</code>!</p><ol><li>Tại co nguyên sinh sơ khởi: <code>Ψ<sub>dd</sub> = Ψ<sub>tb</sub> = −1.122 + 0 = −1.122 MPa</code>.</li><li>Chia cho tích <code>i × R × T = 3 × 0.00831 × 300 = 7.479 L·MPa/mol</code> thu được <code>C = 0.150 M</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Xác định thế nước tại điểm co nguyên sinh sơ khởi):</b> Khi áp suất trương vừa triệt tiêu <code>Ψ<sub>p</sub> = 0 MPa</code>, thế nước tế bào cân bằng với dung dịch <code>CaCl₂</code> bên ngoài:</p><div class="math-block">Ψ<sub>dd</sub> = Ψ<sub>tb</sub> = Ψ<sub>s</sub> + 0 = −1.122 MPa</div><p><b>Bước 2 (Xác định hệ số Van 't Hoff của CaCl₂):</b> Muối điện ly mạnh phân ly hoàn toàn <code>CaCl₂ → Ca²⁺ + 2 Cl⁻</code> tạo ra <code>i = 1 + 2 = 3</code> tiểu phân thẩm thấu trên mỗi đơn vị công thức.</p><p><b>Bước 3 (Tính nồng độ mol của dung dịch CaCl₂):</b> Thay vào công thức <code>Ψ<sub>dd</sub> = −i × C × R × T</code>:</p><div class="math-block">C = ${F3('|Ψ<sub>dd</sub>|', 'i × R × T')} = ${F3('1.122', '3 × 0.00831 × 300')} = ${F3('1.122', '7.479')} ≈ 0.150 M</div>`,
      secondWayHtml: `<p><b>Cách 2 (Tính qua nồng độ thẩm thấu Osmolarity trước):</b> Tổng nồng độ hạt chất tan đẳng trương với dịch bào là <code>Osm = 1.122 / (0.00831 × 300) = 1.122 / 2.493 = 0.450 Osm/L</code>. Vì mỗi mol <code>CaCl₂</code> đóng góp <code>3 Osm</code> nên nồng độ mol phân tử là <code>C = 0.450 / 3 = 0.150 M</code>.</p>`,
      finalAnswerHtml: 'Nồng độ dung dịch <code>CaCl₂</code> gây co nguyên sinh sơ khởi là <code>C = 0.15 M</code> (<code>0.150 mol/L</code>).',
      answerCalcHtml: '<code>i = 3</code> ⇒ <code>C = 1.122 / (3 × 0.00831 × 300) = 1.122 / 7.479 ≈ 0.150 M</code>.',
      answerVerifyHtml: 'Thay ngược: <code>Ψ<sub>dd</sub> = −3 × 0.150 × 0.00831 × 300 = −1.12185 MPa ≈ −1.122 MPa</code> (khớp 99.99%).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Quên hệ số điện ly i = 3 của CaCl₂</div><p>Nếu quen tay áp công thức của đường sucrose (<code>i = 1</code>) học sinh sẽ tính ra <code>0.45 M</code> (gấp 3 lần đáp số đúng!), hoặc nếu nhầm với muối ăn <code>NaCl</code> (<code>i = 2</code>) sẽ ra <code>0.225 M</code>. Trong mọi bài toán thế nước Olympiad, bước đầu tiên luôn là kiểm tra chất tan không điện ly hay điện ly mấy ion!</p>`
    },

    exam3: {
      title: 'Cạnh Tranh Hấp Thụ CO₂ Giữa Cây Đậu Tương C₃ Và Cây Ngô C₄ Trong Buồng Kính Kín',
      exam: 'USABO Semifinal & Đề Chọn HSG Quốc Gia VBO',
      twistSummary: 'Phân tích cân bằng động Cacbon trong buồng chiếu sáng kín chứa đồng thời thực vật C₃ (điểm bù CO₂ cao) và thực vật C₄ (điểm bù CO₂ rất thấp).',
      answerUnit: 'mL',
      answerTolerance: { value: 75.6, relTol: 0.008, absTol: 0.2 },
      answerPlaceholder: 'Nhập thể tích khí CO₂ ròng đã tích lũy (mL)...',
      acceptedAnswers: ['75.6', '75.60'],
      statementHtml: `<p>Đặt chung một chậu cây đậu tương (thực vật <code>C₃</code>, có điểm bù <code>CO₂</code> là <code>Γ(C₃) = 55 ppm</code>) và một chậu cây ngô (thực vật <code>C₄</code>, có điểm bù <code>CO₂</code> là <code>Γ(C₄) = 5 ppm</code>) vào trong một buồng kính trong suốt đóng kín hoàn toàn chứa thể tích không khí thực <code>V = 200 L</code> dưới cường độ ánh sáng bão hòa và nhiệt độ – áp suất hằng định (bỏ qua trao đổi khí của đất trồng đã được bọc kín cách ly). Lúc bắt đầu đóng buồng, nồng độ <code>CO₂</code> trong không khí buồng là <code>400 ppm</code> (biết <code>1 ppm = 1 μL khí CO₂ / 1 L không khí</code> và <code>1 mL = 1000 μL</code>). Sau vài giờ chiếu sáng liên tục, nồng độ <code>CO₂</code> trong buồng giảm dần rồi dừng ổn định ở mức cân bằng động <code>22 ppm</code>; tại trạng thái dừng <code>22 ppm</code> này, đo riêng cây ngô <code>C₄</code> thấy lá ngô vẫn đang hấp thụ <code>CO₂</code> ròng với tốc độ <code>+1.80 mL CO₂/phút</code>.</p><p>Tính tổng thể tích khí <code>CO₂</code> ròng (theo đơn vị mL) đã được hệ hai cây chuyển hóa tích lũy vào sinh khối từ lúc bắt đầu thí nghiệm (<code>400 ppm</code>) đến khi nồng độ <code>CO₂</code> trong buồng chạm mức dừng <code>22 ppm</code>.</p>`,
      hints: [
        'Đừng để con số tốc độ +1.80 mL/phút ở trạng thái dừng đánh lạc hướng phép tính tổng lượng tích lũy: ở mức dừng 22 ppm, cây ngô C₄ hấp thụ +1.80 mL/phút thì cây đậu tương C₃ (đang ở dưới điểm bù 55 ppm của nó!) thải ra đúng −1.80 mL/phút nên tổng CO₂ trong buồng không đổi nữa!',
        'Áp dụng định luật bảo toàn nguyên tố Cacbon cho toàn bộ buồng kín thể tích V = 200 L: lượng CO₂ ròng đi vào sinh khối cả hai cây chính bằng lượng CO₂ đã mất đi khỏi pha khí của buồng!',
        'Tính độ giảm nồng độ ΔC = 400 − 22 = 378 ppm (tức 378 μL/L = 0.378 mL/L), rồi nhân với thể tích không khí buồng 200 L.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Đây là thí nghiệm sinh thái – sinh lý kinh điển chứng minh ưu thế bơm <code>CO₂</code> của enzyme <i>PEP carboxylase</i> (ái lực cực cao với <code>HCO₃⁻</code> và không có hoạt tính oxygenase) ở cây <code>C₄</code> so với <i>Rubisco</i> ở cây <code>C₃</code>!</p><ol><li>Khi <code>[CO₂]</code> buồng rơi xuống dưới <code>55 ppm</code>, cây đậu tương <code>C₃</code> bị hô hấp sáng và hô hấp ti thể vượt quá quang hợp nên chuyển từ hấp thụ ròng sang <b>thải ròng</b> <code>CO₂</code>; cây ngô <code>C₄</code> "hút" luôn phần <code>CO₂</code> do cây <code>C₃</code> tự phân giải chất hữu trữ thải ra tại điểm cân bằng động <code>22 ppm</code> (<code>5 &lt; 22 &lt; 55</code>)!</li><li>Tính tổng Cacbon ròng cả hệ từ <code>400 → 22 ppm</code> chỉ phụ thuộc trạng thái đầu và cuối của pha khí: <code>(400 − 22) × 10⁻³ mL/L × 200 L = 75.6 mL</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Phân tích bản chất trạng thái cân bằng động tại 22 ppm):</b> Tại <code>[CO₂] = 22 ppm</code>, vì <code>Γ<sub>C4</sub> (5 ppm) &lt; 22 ppm &lt; Γ<sub>C3</sub> (55 ppm)</code>, cây ngô <code>C₄</code> vẫn quang hợp ròng dương (<code>+1.80 mL/phút</code>), còn cây đậu tương <code>C₃</code> ở dưới điểm bù của nó nên thải <code>CO₂</code> ròng âm với tốc độ đúng bằng <code>−1.80 mL/phút</code>. Hai dòng khí triệt tiêu nhau giữ nồng độ buồng dừng ở <code>22 ppm</code>.</p><p><b>Bước 2 (Áp dụng bảo toàn Cacbon cho buồng kín V = 200 L):</b> Toàn bộ lượng khí <code>CO₂</code> giảm đi trong không khí buồng từ đầu đến khi chạm trạng thái dừng đã chuyển hóa thành chất hữu cơ ròng trong hệ hai cây:</p><div class="math-block">Δ[CO<sub>2</sub>] = 400 − 22 = 378 ppm = 378 μL/L = 0.378 mL/L</div><p><b>Bước 3 (Tính tổng thể tích CO₂ ròng được tích lũy):</b></p><div class="math-block">V<sub>CO2,ròng</sub> = 0.378 mL/L × 200 L = 75.6 mL</div>`,
      secondWayHtml: `<p><b>Cách 2 (Trừ thể tích CO₂ đầu và cuối trong buồng):</b><br/>• Thể tích <code>CO₂</code> ban đầu trong 200 L không khí: <code>V₀ = 400 × 10⁻⁶ × 200 L = 0.0800 L = 80.0 mL</code>.<br/>• Thể tích <code>CO₂</code> còn lại khi dừng ở 22 ppm: <code>V<sub>dừng</sub> = 22 × 10⁻⁶ × 200 L = 0.0044 L = 4.4 mL</code>.<br/>• Lượng <code>CO₂</code> ròng đã đi vào sinh khối: <code>80.0 − 4.4 = 75.6 mL</code>.</p>`,
      finalAnswerHtml: 'Tổng thể tích khí <code>CO₂</code> ròng hệ hai cây tích lũy được là <code>75.6 mL</code>.',
      answerCalcHtml: '<code>ΔC = 400 − 22 = 378 μL/L = 0.378 mL/L</code> ⇒ <code>V<sub>CO2</sub> = 0.378 × 200 = 75.6 mL</code>.',
      answerVerifyHtml: 'Kiểm chứng thứ nguyên: <code>378 × 10⁻⁶ × 200 000 mL = 75.6 mL</code>; và nếu duy trì buồng kín này thêm nhiều ngày ở 22 ppm, tổng Cacbon hệ không tăng thêm mà chỉ chuyển dần từ cây <code>C₃</code> (héo chết dần) sang cây <code>C₄</code>!',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Nhầm điểm dừng của buồng chung với trung bình cộng hai điểm bù hoặc nhầm 400 − 55</div><p>Nhiều thí sinh tưởng cây <code>C₃</code> chỉ tham gia tới mốc 55 ppm rồi lấy <code>400 − 55</code> hoặc <code>400 − 5</code>! Thực tế toàn bộ lượng khí trong buồng giảm thực sự từ <code>400 ppm</code> xuống <code>22 ppm</code>, nên theo bảo toàn khối lượng kín, lượng <code>CO₂</code> biến mất khỏi pha khí bắt buộc là <code>(400 − 22) ppm × 200 L = 75.6 mL</code>.</p>`
    },

    exam4: {
      title: 'Ngân Sách Năng Lượng ATP Giữa Hô Hấp Sáng Con Đường C₂ Ở Cây C₃ Và Bơm CO₂ Ở Cây C₄',
      exam: 'Tuyển Tập Đề Thi IBO & USABO Semifinal',
      twistSummary: 'Kiểm toán bảo toàn nguyên tử Cacbon và ATP trên toàn chu trình Calvin + con đường C₂ khi Rubisco có tỉ số cacboxyl hóa : oxi hóa là 2 : 1 ở nhiệt độ cao 36 °C.',
      answerUnit: 'ATP',
      answerTolerance: { value: 8, relTol: 0.005, absTol: 0.1 },
      answerPlaceholder: 'Nhập số phân tử ATP cây C₃ tốn nhiều hơn cây C₄...',
      acceptedAnswers: ['8', '8.0'],
      statementHtml: `<p>Ở điều kiện lý tưởng không xảy ra hô hấp sáng, chu trình Calvin tiêu tốn <code>3 ATP</code> cho mỗi phân tử <code>CO₂</code> cố định (gồm <code>1 ATP</code> cho mỗi phân tử <code>3-PGA</code> ở bước khử và <code>1 ATP</code> để tái sinh mỗi phân tử chất nhận <code>RuBP</code>). Ở thực vật <code>C₄</code> thuộc nhóm enzyme <i>NADP-malic enzyme</i> (như cây ngô), cơ chế bơm tập trung <code>CO₂</code> vào tế bào bao bó mạch giúp <b>triệt tiêu hoàn toàn hô hấp sáng</b>, nhưng bước tái sinh <code>PEP</code> từ pyruvate bởi enzyme <i>PPDK</i> (tạo <code>AMP + PPi</code>) làm tiêu tốn thêm <code>2 ATP</code> cho mỗi phân tử <code>CO₂</code> bơm sang bao bó mạch. Ngược lại, ở thực vật <code>C₃</code> tại nhiệt độ cao <code>36 °C</code>, tỉ số giữa tốc độ phản ứng cacboxyl hóa (<code>+CO₂</code>) và tốc độ phản ứng oxi hóa (<code>+O₂</code>) tại enzyme Rubisco là <code>vc : vo = 2 : 1</code>. Biết cứ <code>2</code> phân tử <code>RuBP</code> bị oxi hóa (<code>+2 O₂</code>) tạo ra <code>2</code> phân tử <code>3-PGA</code> và <code>2</code> phân tử <code>2-phosphoglycolate</code>; hai phân tử <code>2-phosphoglycolate</code> đi qua con đường hô hấp sáng <code>C₂</code> (lục lạp – peroxisome – ti thể) giải phóng mất <code>1 CO₂</code> + <code>1 NH₃</code> và thu hồi lại <code>1</code> phân tử <code>3-PGA</code>, với chi phí <code>2 ATP</code> cho riêng việc phosphoryl hóa glycerate và tái đồng hóa <code>1 NH₃</code> (chưa tính lượng ATP để khử tất cả các phân tử <code>3-PGA</code> và tái sinh đủ số phân tử <code>RuBP</code> ban đầu trong chu trình Calvin).</p><p>Tính xem tại <code>36 °C</code>, để tổng hợp ròng <code>1</code> phân tử glucose (<code>C₆H₁₂O₆</code>), cây <code>C₃</code> (với tỉ số <code>vc : vo = 2 : 1</code>) phải tiêu tốn <b>nhiều hơn</b> cây <code>C₄</code> bao nhiêu phân tử <code>ATP</code>.</p>`,
      hints: [
        'Tính chi phí chuẩn của cây C₄ trước: không có hô hấp sáng, mỗi phân tử CO₂ tốn 3 ATP (Calvin) + 2 ATP (bơm C₄ ở mô giậu) = 5 ATP ⇒ Tổng hợp 1 glucose (6 CO₂ ròng) tốn 6 × 5 = 30 ATP!',
        'Ở cây C₃ với vc : vo = 2 : 1, hãy xét một cụm chẵn gồm 4 phản ứng cacboxyl hóa (+4 CO₂) đi kèm 2 phản ứng oxi hóa (+2 O₂) trên tổng cộng 6 phân tử RuBP ban đầu (30 nguyên tử C)!',
        'Kiểm toán cho cụm (4 vc + 2 vo): thu ròng 4 − 1 = 3 CO₂ (đúng bằng nửa phân tử glucose!). Đếm tổng số phân tử 3-PGA sinh ra (8 + 2 + 1 = 11 PGA → tốn 11 ATP bước khử), cộng 6 ATP tái sinh đủ 6 RuBP và 2 ATP của con đường C₂, rồi nhân đôi lên cho đủ 1 phân tử glucose (6 CO₂ ròng)!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Tại sao thực vật <code>C₄</code> chấp nhận "đóng thuế cố định" <code>+2 ATP / CO₂</code> (tổng 30 ATP / glucose so với 18 ATP của <code>C₃</code> khi trời mát)? Vì khi nhiệt độ vượt quá ~30 °C, độ tan của <code>CO₂</code> giảm nhanh hơn <code>O₂</code> và ái lực của Rubisco nghiêng về <code>O₂</code>, khiến "thuế phạt hô hấp sáng" ở cây <code>C₃</code> vọt lên vượt quá cả 30 ATP!</p><ol><li>Xét tổ hợp <code>4 RuBP + 4 CO₂</code> (tạo <code>8 PGA</code>) và <code>2 RuBP + 2 O₂</code> (tạo <code>2 PGA + 2 PGlyc → 3 PGA + 1 CO₂↑ + 1 NH₃</code>, tốn <code>2 ATP</code>): tổng cộng dùng <code>6 RuBP (30 C)</code>, thu được <code>11 PGA (33 C)</code>, cố định ròng <code>4 − 1 = 3 CO₂</code> (nửa glucose) và còn đúng <code>33 − 3 = 30 C</code> để tái tạo trọn vẹn <code>6 RuBP</code>!</li><li>Chi phí cho <code>3 CO₂</code> ròng = <code>2 (đường C₂ + GS) + 11 (khử 11 PGA) + 6 (tái sinh 6 RuBP) = 19 ATP</code> ⇒ Cho <code>1 glucose (6 CO₂ ròng)</code> là <code>2 × 19 = 38 ATP</code>, nhiều hơn cây <code>C₄</code> đúng <code>38 − 30 = 8 ATP</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính tổng chi phí ATP cho 1 phân tử glucose ở cây C₄):</b><br/>Cây <code>C₄</code> không có hô hấp sáng; mỗi phân tử <code>CO₂</code> cố định tốn <code>3 ATP</code> (chu trình Calvin) + <code>2 ATP</code> (tái sinh PEP bởi PPDK) = <code>5 ATP</code>. Để tạo <code>1</code> phân tử <code>C₆H₁₂O₆</code> (<code>6 CO₂</code> ròng):</p><div class="math-block">ATP<sub>C4</sub> = 6 × 5 = 30 ATP</div><p><b>Bước 2 (Kiểm toán Cacbon và ATP ở cây C₃ tại vc : vo = 2 : 1):</b><br/>Xét một chu kỳ hợp nhất gồm <code>4</code> phản ứng cacboxyl hóa và <code>2</code> phản ứng oxi hóa tiêu thụ tổng cộng <code>6</code> phân tử <code>RuBP</code> (<code>30 C</code>):<br/>• <code>4 RuBP + 4 CO₂ → 8 (3-PGA)</code>.<br/>• <code>2 RuBP + 2 O₂ → 2 (3-PGA) + 2 (2-phosphoglycolate)</code>; qua đường <code>C₂</code> giải phóng <code>1 CO₂ + 1 NH₃</code> và thu hồi thêm <code>1 (3-PGA)</code>, tiêu tốn <code>2 ATP</code> (cho glycerate kinase và tái đồng hóa <code>NH₃</code>).<br/>• Tổng số phân tử <code>3-PGA</code> đi vào pha khử Calvin là <code>8 + 2 + 1 = 11</code> phân tử (<code>33 C</code>) ⇒ Bước khử 11 phân tử <code>3-PGA</code> thành 11 triose-P tốn <code>11 ATP</code>.<br/>• Lượng <code>CO₂</code> cố định ròng là <code>4 − 1 = 3 CO₂</code> (<code>3 C</code>, bằng 1 triose-P xuất khỏi chu trình); còn lại đúng <code>33 − 3 = 30 C</code> tái tạo vừa khít <code>6</code> phân tử <code>Ru5P</code> rồi phosphoryl hóa thành <code>6 RuBP</code> tốn <code>6 ATP</code>.</p><p><b>Bước 3 (Quy lên 1 phân tử glucose = 6 CO₂ ròng và so sánh):</b><br/>• Chi phí của cây <code>C₃</code> cho <code>3 CO₂</code> ròng là <code>2 + 11 + 6 = 19 ATP</code> ⇒ Cho <code>1</code> phân tử glucose (<code>6 CO₂</code> ròng) là <code>ATP<sub>C3</sub> = 2 × 19 = 38 ATP</code>.<br/>• Chênh lệch so với cây <code>C₄</code>: <code>ΔATP = 38 − 30 = 8 ATP</code>.</p>`,
      secondWayHtml: `<p><b>Cách 2 (Công thức đại số tổng quát theo tỉ số Φ = vo / vc):</b> Theo hóa sinh thực vật (Taiz &amp; Zeiger), mỗi phản ứng cacboxyl hóa tốn <code>3 ATP</code> (tạo <code>+1 C</code> ròng), còn mỗi phản ứng oxi hóa tốn <code>3.5 ATP</code> (gồm 1 ATP ở C₂/GS + 1.5 ATP khử 1.5 PGA + 1 ATP tái sinh 1 RuBP) và làm mất <code>−0.5 C</code>. Vậy chi phí trên mỗi <code>CO₂</code> cố định ròng là <code>(3 + 3.5 Φ) / (1 − 0.5 Φ)</code>. Thay <code>Φ = 1/2 = 0.5</code>: được <code>(3 + 1.75) / (1 − 0.25) = 4.75 / 0.75 = 19/3 ATP / CO₂</code> ⇒ Nhân <code>6 CO₂</code> ra đúng <code>38 ATP</code>; trừ <code>30 ATP</code> của <code>C₄</code> được <code>8 ATP</code>!</p>`,
      finalAnswerHtml: 'Tại 36 °C (<code>vc : vo = 2 : 1</code>), cây <code>C₃</code> tiêu tốn nhiều hơn cây <code>C₄</code> đúng <code>8 phân tử ATP</code> cho mỗi phân tử glucose.',
      answerCalcHtml: '<code>ATP<sub>C3</sub> = 2 × (2 + 11 + 6) = 38 ATP</code>; <code>ATP<sub>C4</sub> = 6 × 5 = 30 ATP</code> ⇒ <code>38 − 30 = 8 ATP</code>.',
      answerVerifyHtml: 'Điểm giao hòa năng lượng (nơi <code>C₃</code> và <code>C₄</code> tốn bằng nhau <code>5 ATP/CO₂</code>) xảy ra khi <code>(3 + 3.5 Φ)/(1 − 0.5 Φ) = 5 ⇔ 6 Φ = 2 ⇔ Φ = 1/3</code> (<code>v<sub>c</sub> : v<sub>o</sub> = 3 : 1</code>); tại <code>2 : 1</code> (<code>Φ = 1/2 &gt; 1/3</code>) cây <code>C₃</code> chắc chắn tốn nhiều hơn <code>C₄</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Quên tính chi phí khử 3-PGA và tái sinh RuBP cho nhánh oxi hóa</div><p>Nhiều học sinh chỉ lấy <code>18 ATP</code> (của 6 CO₂ chuẩn) cộng thêm vài ATP của glycerate kinase/GS mà quên rằng để cố định <b>ròng</b> 6 CO₂ khi có 1/3 lượng carbon quay ngược ra thành CO₂ ở ti thể, Rubisco thực chất đã phải thực hiện tới <b>8 phản ứng gắn CO₂ + 4 phản ứng gắn O₂</b> trên tổng cộng <b>12 phân tử RuBP</b>!</p>`
    }
  },

  // ==========================================================================
  // CHUYÊN ĐỀ 305: ĐIỆN THẾ HOẠT ĐỘNG THẦN KINH & ĐƯỜNG CONG BOHR O2–HB
  // ==========================================================================
  {
    id: 305,
    grade: 3,
    domain: 'anim',
    curriculumRank: 5,
    traditions: ['us', 'vn', 'intl'],
    topic: 'Chuyên đề 5: Điện Thế Hoạt Động Thần Kinh & Đường Cong Phân Ly O₂–Hemoglobin (Hiệu Ứng Bohr)',
    shortTitle: 'Điện Thế Hoạt Động Thần Kinh & Đường Cong Phân Ly O₂–Hb (Hiệu Ứng Bohr)',
    title: 'Phương Trình Nernst Và Điện Thế Màng Tại Đỉnh Đảo Cực Của Sợi Trục Thần Kinh',
    exam: 'USABO Open & Sinh Lý Học Thần Kinh Hodgkin–Huxley',
    stars: 4,
    vizId: 'bio_305_actionpot',
    vizTitle: 'Mô Hình Xung Điện Thế Hoạt Động mV(t) & Sự Dịch Chuyển Đường Cong Phân Ly O₂–Hb Theo pH',
    vizGuideHtml: 'Kéo thanh trượt thời gian xung thần kinh (hoặc độ <code>pH</code> / phân áp <code>PO₂</code> ở các bài đường cong Bohr) để quan sát trạng thái đóng/mở kênh <code>Na⁺</code>, <code>K⁺</code> và độ bão hòa Hemoglobin.',
    answerUnit: 'mV',
    answerTolerance: { value: 45.854, relTol: 0.01, absTol: 0.15 },
    answerPlaceholder: 'Nhập điện thế đỉnh Vm (mV)...',
    acceptedAnswers: ['45.9', '+45.9', '45.85'],
    statementHtml: `<p>Một tế bào nơron động vật hằng nhiệt ở <code>37 °C</code> có nồng độ hai ion chủ chốt ở hai phía màng sinh chất như sau: dịch nội bào có <code>[K⁺]ᵢ = 140 mM</code>, <code>[Na⁺]ᵢ = 15 mM</code>; dịch ngoại bào có <code>[K⁺]ₒ = 4.0 mM</code>, <code>[Na⁺]ₒ = 150 mM</code>. Ở nhiệt độ <code>37 °C</code>, điện thế cân bằng Nernst của mỗi ion hóa trị <code>z = +1</code> được tính theo công thức <code>E = 61.5 × log₁₀([ion]ₒ / [ion]ᵢ)</code> (đơn vị mV). Khi màng nơron bị kích thích vượt ngưỡng làm mở đồng loạt các kênh <code>Na⁺</code> đóng mở theo điện thế, tại thời điểm đỉnh của pha đảo cực, độ dẫn điện của màng đối với ion <code>Na⁺</code> lớn gấp đúng <code>9 lần</code> độ dẫn điện đối với ion <code>K⁺</code> (<code>g(Na) : g(K) = 9 : 1</code>; bỏ qua độ dẫn rất nhỏ của các ion khác). Biết điện thế màng tức thời được xác định theo phương trình độ dẫn dây thần kinh <code>Vm = [g(Na) × E(Na) + g(K) × E(K)] / [g(Na) + g(K)]</code>.</p><p>Tính giá trị điện thế màng tại đỉnh điện thế hoạt động <code>Vm</code> (theo đơn vị mV, làm tròn đến 1 chữ số thập phân).</p>`,
    hints: [
      'Áp dụng công thức Nernst ở 37 °C riêng cho từng ion: chú ý tỉ số [ion]ₒ / [ion]ᵢ luôn lấy nồng độ NGOÀI chia nồng độ TRONG!',
      'Với Na⁺: 150 / 15 = 10 nên log₁₀(10) = +1 ⇒ E(Na) dương; với K⁺: 4.0 / 140 = 1/35 < 1 nên log₁₀(1/35) = −log₁₀(35) ≈ −1.544 ⇒ E(K) mang dấu âm!',
      'Lấy trung bình có trọng số theo tỉ lệ độ dẫn 9 : 1: Vm = [9 × E(Na) + 1 × E(K)] / (9 + 1).'
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Điện thế màng <code>V<sub>m</sub></code> của nơron luôn là một cuộc "kéo co" giữa hai nguồn pin điện hóa ngược dấu: pin <code>K⁺</code> kéo màng về mức rất âm (<code>≈ −95 mV</code>) và pin <code>Na⁺</code> kéo màng lên mức dương (<code>+61.5 mV</code>). Lúc nghỉ kênh rò <code>K⁺</code> chiếm ưu thế nên <code>V<sub>m</sub> ≈ −70 mV</code>; lúc đỉnh xung kênh <code>Na⁺</code> mở gấp 9 lần kênh <code>K⁺</code> nên <code>V<sub>m</sub></code> vọt sang cực dương nhưng vẫn nằm thấp hơn <code>E<sub>Na</sub></code> một chút do lực kéo ngược còn lại của <code>K⁺</code>!</p><ol><li><b>Bước mở khóa 1:</b> <code>E<sub>Na</sub> = +61.5 × log₁₀(150/15) = +61.5 mV</code>; <code>E<sub>K</sub> = +61.5 × log₁₀(4/140) ≈ −95.0 mV</code>.</li><li><b>Bước mở khóa 2:</b> Chia đoạn thẳng từ <code>−95.0 mV</code> đến <code>+61.5 mV</code> theo tỉ lệ đòn bẩy <code>9 : 1</code> nghiêng về phía <code>E<sub>Na</sub></code> thu được <code>+45.9 mV</code>.</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Phương trình Nernst & Độ dẫn ★',
        title: 'Tính thế cân bằng Nernst của Na⁺, K⁺ rồi lấy trung bình trọng số độ dẫn',
        bodyHtml: `<p><b>Bước 1 (Tính điện thế cân bằng Nernst của Na⁺ và K⁺ ở 37 °C):</b></p><div class="math-block">E<sub>Na</sub> = +61.5 × log<sub>10</sub>${F3('150', '15')} = +61.5 × 1 = +61.50 mV</div><div class="math-block">E<sub>K</sub> = +61.5 × log<sub>10</sub>${F3('4.0', '140')} = −61.5 × log<sub>10</sub>(35) ≈ −61.5 × 1.5441 = −94.96 mV</div><p><b>Bước 2 (Tính điện thế màng tại đỉnh đảo cực theo tỉ lệ g<sub>Na</sub> : g<sub>K</sub> = 9 : 1):</b> Chia cả tử và mẫu phương trình điện thế dây cho <code>g<sub>K</sub></code>:</p><div class="math-block">V<sub>m</sub> = ${F3('9 × E<sub>Na</sub> + 1 × E<sub>K</sub>', '9 + 1')} = ${F3('9 × 61.50 + (−94.96)', '10')} = ${F3('553.50 − 94.96', '10')} = +45.854 mV ≈ +45.9 mV</div><p><b>Bước 3 (Kiểm chứng biên độ sinh lý):</b> Đỉnh đảo cực <code>+45.9 mV</code> nằm thấp hơn giới hạn nhiệt động trần <code>E<sub>Na</sub> = +61.5 mV</code> đúng <code>15.6 mV</code>, khớp với thực nghiệm đo nội bào sợi trục mực ống của Hodgkin – Huxley.</p>`
      },
      {
        tab: 'Cách 2: Phương trình dòng điện ròng bằng 0',
        title: 'Cân bằng dòng Na⁺ đi vào và dòng K⁺ đi ra tại cực trị đỉnh xung',
        bodyHtml: `<p><b>Bước 1 (Điều kiện dòng ion ròng qua màng bằng 0 tại đỉnh cực đại dV/dt = 0):</b> Tại đúng đỉnh nhọn của đồ thị <code>V<sub>m</sub>(t)</code>, tốc độ biến thiên điện thế bằng 0 nên dòng <code>Na⁺</code> đi vào cân bằng độ lớn với dòng <code>K⁺</code> đi ra:</p><div class="math-block">I<sub>Na</sub> + I<sub>K</sub> = 0 ⇔ g<sub>Na</sub>(V<sub>m</sub> − E<sub>Na</sub>) + g<sub>K</sub>(V<sub>m</sub> − E<sub>K</sub>) = 0</div><p><b>Bước 2 (Giải trực tiếp độ hụt so với trần E<sub>Na</sub>):</b> Từ <code>9(61.50 − V<sub>m</sub>) = 1(V<sub>m</sub> + 94.96)</code> suy ra <code>10 V<sub>m</sub> = 553.50 − 94.96 = 458.54 ⇒ V<sub>m</sub> ≈ +45.9 mV</code>.</p>`
      }
    ],
    finalAnswerHtml: 'Điện thế màng tại đỉnh điện thế hoạt động là <code>Vm ≈ +45.9 mV</code>.',
    answerCalcHtml: '<code>E<sub>Na</sub> = +61.5 mV</code>, <code>E<sub>K</sub> ≈ −94.96 mV</code> ⇒ <code>V<sub>m</sub> = (9 × 61.5 − 94.96) / 10 ≈ 45.9 mV</code>.',
    answerVerifyHtml: 'Tại <code>V<sub>m</sub> = +45.854 mV</code>, lực đẩy điện hóa lên <code>Na⁺</code> là <code>−15.646 mV</code> và lên <code>K⁺</code> là <code>+140.814 mV</code> (gấp đúng 9 lần độ lớn, trái dấu ⇒ <code>I<sub>net</sub> = 0</code>).',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Hai lỗi phổ biến nhất là: (1) Đảo ngược phân số trong logarit thành <code>[ion]<sub>trong</sub> / [ion]<sub>ngoài</sub></code> làm đổi dấu toàn bộ <code>E<sub>Na</sub></code> và <code>E<sub>K</sub></code>; (2) Tưởng ở đỉnh điện thế hoạt động màng chạm thẳng tới <code>E<sub>Na</sub> = +61.5 mV</code> mà bỏ qua thành phần <code>g<sub>K</sub></code> luôn mở kéo tụt đỉnh xuống <code>+45.9 mV</code>!</p>`,
    mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Nếu bệnh nhân bị tăng kali máu cấp tính (<code>[K⁺]ₒ</code> tăng từ 4.0 lên 8.0 mM), <code>E<sub>K</sub></code> sẽ dịch chuyển bớt âm hơn khoảng <code>+18.5 mV</code> làm màng tế bào cơ tim bị khử cực một phần lúc nghỉ, gây bất hoạt sớm kênh <code>Na⁺</code> và dẫn tới loạn nhịp tim nguy hiểm!</p>`,

    exam2: {
      title: 'Định Lượng Lượng Oxy Giải Phóng Tăng Thêm Cho Cơ Xương Nhờ Hiệu Ứng Bohr',
      exam: 'USABO Semifinal & Sinh Lý Học Y Khoa Guyton–Hall',
      twistSummary: 'Tính thể tích khí O₂ được Hemoglobin nhả tăng thêm mỗi phút cho khối cơ đang vận động mạnh riêng nhờ sự dịch phải đường cong phân ly O₂–Hb.',
      answerUnit: 'mL/phút',
      answerTolerance: { value: 201, relTol: 0.008, absTol: 1.0 },
      answerPlaceholder: 'Nhập thể tích O₂ giải phóng tăng thêm (mL/phút)...',
      acceptedAnswers: ['201', '201.0'],
      statementHtml: `<p>Máu động mạch của một vận động viên điền kinh có nồng độ hemoglobin là <code>15.0 g/dL</code> (biết <code>1 L = 10 dL</code> và mỗi gam hemoglobin khi bão hòa <code>100%</code> gắn được tối đa <code>1.34 mL O₂</code>). Khi rời mao mạch phổi (<code>PO₂ = 100 mmHg</code>, <code>pH = 7.4</code>, <code>37 °C</code>), độ bão hòa <code>O₂–Hb</code> của máu động mạch đạt <code>98%</code>. Khi vận động viên chạy nước rút, phân áp oxy tại dịch kẽ khối cơ đùi giảm xuống <code>PO₂ = 20 mmHg</code>, đồng thời lưu lượng máu tưới cho khối cơ này tăng lên đạt <code>Q = 5.0 L/phút</code>. Trên đường cong phân ly chuẩn ở <code>pH = 7.4</code> và <code>37 °C</code>, tại <code>PO₂ = 20 mmHg</code> độ bão hòa <code>O₂–Hb</code> vẫn còn ở mức <code>35%</code>; tuy nhiên do cơ đang hoạt động thải nhiều <code>CO₂</code>, axit lactic (làm <code>pH</code> máu mao mạch cơ giảm xuống <code>7.1</code>) và tỏa nhiệt (<code>40 °C</code>), <b>hiệu ứng Bohr</b> kết hợp nhiệt độ làm đường cong dịch chuyển mạnh sang phải khiến độ bão hòa <code>O₂–Hb</code> thực tế của máu tĩnh mạch rời cơ tại <code>PO₂ = 20 mmHg</code> giảm xuống chỉ còn <code>15%</code> (bỏ qua lượng nhỏ <code>O₂</code> hòa tan vật lý trong huyết tương).</p><p>Tính thể tích khí <code>O₂</code> (theo đơn vị mL/phút) được giải phóng <b>tăng thêm</b> mỗi phút cho khối cơ đang hoạt động riêng nhờ sự dịch phải đường cong từ mức bão hòa <code>35%</code> xuống <code>15%</code>.</p>`,
      hints: [
        'Trước hết tính dung tích mang O₂ tối đa (khi bão hòa 100%) của 1 lít máu: đổi 15.0 g/dL sang 150 g/L rồi nhân với hệ số Hüfner 1.34 mL O₂/g Hb!',
        'So sánh ở cùng phân áp PO₂ = 20 mmHg: không có dịch chuyển Bohr thì máu rời cơ còn giữ 35% HbO₂ (nhả 98% − 35% = 63%); có dịch chuyển Bohr thì máu rời cơ chỉ còn giữ 15% HbO₂ (nhả 98% − 15% = 83%).',
        'Độ tăng phân số nhả O₂ riêng nhờ hiệu ứng dịch phải là ΔS = 35% − 15% = 20% = 0.20. Nhân 0.20 với dung tích O₂ của 1 L máu và lưu lượng tưới máu Q = 5.0 L/phút!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Ion <code>H⁺</code> và <code>CO₂</code> gắn dị lập thể vào các chuỗi globin làm bền hóa cấu hình căng <b>T (Tense — ái lực thấp với O₂)</b> của hemoglobin so với cấu hình giãn <b>R (Relaxed)</b>. Điều kỳ diệu là hiệu ứng này gần như không làm giảm khả năng lấy <code>O₂</code> ở phổi (vẫn 98%), nhưng lại mở bung "kho dự trữ" ngay tại mô đang khát oxy nhất!</p><ol><li>Dung tích mang <code>O₂</code> tối đa: <code>150 g/L × 1.34 mL/g = 201 mL O₂ / L máu</code>.</li><li>Hiệu ứng dịch phải giải phóng thêm <code>35% − 15% = 20%</code> kho chứa trên lưu lượng <code>5.0 L/phút</code> ⇒ <code>0.20 × 5.0 × 201 = 201 mL O₂/phút</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính dung tích mang O₂ tối đa của 1 lít máu):</b> Trong <code>1 L = 10 dL</code> máu có <code>15.0 × 10 = 150 g</code> hemoglobin. Khi bão hòa 100%, lượng <code>O₂</code> gắn tối đa trên mỗi lít máu là:</p><div class="math-block">C<sub>max</sub> = 150 g/L × 1.34 mL/g = 201 mL O<sub>2</sub>/L</div><p><b>Bước 2 (Tính lượng O₂ giải phóng tăng thêm trên mỗi lít máu nhờ dịch chuyển Bohr):</b><br/>Tại cùng <code>PO₂ = 20 mmHg</code>:<br/>• Nếu không có dịch phải (đường cong <code>pH 7.4, 37 °C</code>): phân số <code>O₂</code> nhả cho mô là <code>98% − 35% = 63%</code>.<br/>• Thực tế có dịch phải (<code>pH 7.1, 40 °C</code>): phân số <code>O₂</code> nhả cho mô tăng lên <code>98% − 15% = 83%</code>.<br/>• Phần trăm bão hòa được nhả <b>tăng thêm</b> là <code>ΔS = 83% − 63% = 35% − 15% = 20% = 0.20</code>.</p><p><b>Bước 3 (Nhân với lưu lượng máu Q = 5.0 L/phút qua khối cơ):</b></p><div class="math-block">ΔV<sub>O2</sub> = 0.20 × 201 mL/L × 5.0 L/phút = 201 mL/phút</div>`,
      secondWayHtml: `<p><b>Cách 2 (Tính tổng lượng O₂ cung cấp cho cơ ở hai kịch bản rồi trừ nhau):</b><br/>• Tổng <code>O₂</code> giao cho cơ mỗi phút khi có dịch phải: <code>(0.98 − 0.15) × 201 × 5.0 = 0.83 × 1005 = 834.15 mL/phút</code>.<br/>• Tổng <code>O₂</code> giao cho cơ mỗi phút nếu không có dịch phải: <code>(0.98 − 0.35) × 201 × 5.0 = 0.63 × 1005 = 633.15 mL/phút</code>.<br/>• Phần tăng thêm riêng nhờ dịch chuyển Bohr: <code>834.15 − 633.15 = 201 mL/phút</code>.</p>`,
      finalAnswerHtml: 'Thể tích khí <code>O₂</code> được giải phóng tăng thêm cho khối cơ nhờ hiệu ứng dịch phải đường cong là <code>201 mL/phút</code>.',
      answerCalcHtml: '<code>C<sub>max</sub> = 150 × 1.34 = 201 mL/L</code> ⇒ <code>ΔV = (0.35 − 0.15) × 201 × 5.0 = 201 mL/phút</code>.',
      answerVerifyHtml: 'Kiểm tra tỉ lệ đóng góp: riêng hiệu ứng dịch phải đóng góp <code>201 / 834.15 ≈ 24.1%</code> (gần 1/4 tổng lượng oxy cung cấp cho cơ khi chạy nước rút!).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Quên đổi đơn vị nồng độ Hemoglobin từ g/dL sang g/L</div><p>Trong y văn lâm sàng, nồng độ Hb luôn được báo cáo theo <code>g/dL</code> (gam trên 100 mL máu, tức <code>20.1 mL O₂/dL</code>), trong khi lưu lượng máu tim mạch lại đo bằng <code>L/phút</code>! Nếu quên nhân hệ số <code>10 dL/L</code> sẽ tính sai kết quả đi đúng 10 lần (ra 20.1 thay vì 201 mL/phút).</p>`
    },

    exam3: {
      title: 'Tổng Thời Gian Tiềm Tàng Dẫn Truyền Xung Qua Cung Phản Xạ Tủy Sống Đa Synap',
      exam: 'Olympic Truyền Thống 30/4 & British Biology Olympiad (BBO)',
      twistSummary: 'Phân tách thời gian dẫn truyền nhảy cóc trên sợi có myelin, dẫn truyền liên tục trên nơron trung gian không myelin và thời gian trễ qua các cúc synap hóa học.',
      answerUnit: 'ms',
      answerTolerance: { value: 24.0, relTol: 0.008, absTol: 0.1 },
      answerPlaceholder: 'Nhập tổng thời gian truyền xung (ms)...',
      acceptedAnswers: ['24', '24.0'],
      statementHtml: `<p>Xét một cung phản xạ co cơ rút chi ở động vật có vú đi qua chất xám tủy sống gồm 3 nơron nối tiếp nhau: (1) Sợi cảm giác hướng tâm (có bao myelin dày) dài <code>L₁ = 0.72 m</code> dẫn truyền xung thần kinh theo kiểu nhảy cóc qua các eo Ranvier với vận tốc <code>v₁ = 72 m/s</code>; (2) Trong sừng chất xám tủy sống, sợi cảm giác chuyển giao tín hiệu qua synap cho <code>1</code> nơron trung gian (không có bao myelin) dài <code>L₂ = 3.0 mm</code> dẫn truyền liên tục với vận tốc <code>v₂ = 1.5 m/s</code>, sau đó nơron trung gian lại chuyển giao tín hiệu qua synap cho nơron vận động — biết mỗi synap hóa học thần kinh – thần kinh trong tủy sống có thời gian trễ synap là <code>t(syn,TW) = 0.75 ms</code>; (3) Sợi trục vận động ly tâm (có bao myelin) dài <code>L₃ = 0.60 m</code> dẫn truyền nhảy cóc với vận tốc <code>v₃ = 60 m/s</code> và kết thúc tại bản vận động cơ xương (synap thần kinh – cơ) có thời gian trễ hóa học là <code>t(syn,cơ) = 0.50 ms</code>.</p><p>Tính tổng thời gian từ lúc xung điện thế hoạt động vừa khởi phát tại đầu thụ cảm của sợi cảm giác đến thời điểm màng sợi cơ xương bắt đầu khử cực (theo đơn vị mili-giây, <code>ms</code>).</p>`,
      hints: [
        'Đếm thật chính xác số lượng synap trên đường truyền gồm 3 tế bào nối tiếp (Nơron cảm giác → Nơron trung gian → Nơron vận động → Sợi cơ): giữa 3 nơron có 2 synap trung ương, cộng thêm 1 synap thần kinh – cơ ở đích!',
        'Cẩn thận đơn vị độ dài và thời gian: L₁, L₃ tính bằng mét (m), riêng L₂ = 3.0 mm = 0.003 m; khi lấy L (m) chia cho v (m/s) ta thu được giây (s), nhớ nhân 1000 để đổi ra mili-giây (ms)!',
        'Cộng đủ 5 thành phần thời gian: t₁ (sợi cảm giác) + 2 × t(syn,TW) + t₂ (nơron trung gian) + t₃ (sợi vận động) + t(syn,cơ).'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Bao myelin do tế bào Schwann (ngoại biên) quấn quanh sợi trục làm tăng điện trở màng và giảm điện dung màng hàng trăm lần, giúp dòng điện cục bộ phóng vọt từ eo Ranvier này sang eo Ranvier kế tiếp ở tốc độ 60–120 m/s. Ngược lại, các synap hóa học phải chờ <code>Ca²⁺</code> tràn vào gây xuất bào túi chất dẫn truyền khuếch tán qua khe synap nên tạo ra "nút cổ chai thời gian" đáng kể!</p><ol><li>Ba chặng dẫn truyền dọc sợi trục: <code>(0.72/72 + 0.003/1.5 + 0.60/60) s = (10.0 + 2.0 + 10.0) ms = 22.0 ms</code>.</li><li>Ba trạm trễ synap hóa học (<code>2</code> trung ương + <code>1</code> bản vận động cơ): <code>2 × 0.75 + 0.50 = 2.0 ms</code> ⇒ Tổng <code>24.0 ms</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính thời gian dẫn truyền dọc theo 3 sợi thần kinh):</b> Đổi <code>L₂ = 3.0 mm = 3.0 × 10⁻³ m</code> và <code>1 s = 1000 ms</code>:<br/>• Sợi cảm giác có myelin: <code>t₁ = (0.72 / 72) × 1000 = 10.0 ms</code>.<br/>• Nơron trung gian không myelin: <code>t₂ = (0.003 / 1.5) × 1000 = 2.0 ms</code>.<br/>• Sợi vận động có myelin: <code>t₃ = (0.60 / 60) × 1000 = 10.0 ms</code>.</p><p><b>Bước 2 (Tính tổng thời gian trễ qua các synap hóa học):</b> Chuỗi <code>Nơron cảm giác → Nơron trung gian → Nơron vận động → Sợi cơ</code> đi qua đúng <code>2</code> synap trung ương và <code>1</code> synap thần kinh – cơ:</p><div class="math-block">t<sub>syn</sub> = 2 × 0.75 + 0.50 = 2.0 ms</div><p><b>Bước 3 (Cộng tổng thời gian tiềm tàng toàn cung phản xạ):</b></p><div class="math-block">T<sub>tổng</sub> = 10.0 + 2.0 + 10.0 + 2.0 = 24.0 ms</div>`,
      secondWayHtml: `<p><b>Cách 2 (So sánh tốc độ hiệu dụng toàn cung):</b> Tổng chiều dài đường truyền là <code>0.72 + 0.003 + 0.60 = 1.323 m</code>. Dù nơron trung gian không myelin chỉ dài <code>3 mm</code> (chiếm 0.23% quãng đường) và các khe synap chỉ rộng ~20 nm, chúng tiêu tốn tới <code>2.0 + 2.0 = 4.0 ms</code> (chiếm <code>1/6</code> tổng thời gian <code>24.0 ms</code>!), minh chứng lợi thế tốc độ vượt trội của dẫn truyền nhảy cóc có myelin (<code>20.0 ms</code> cho <code>1.32 m</code>).</p>`,
      finalAnswerHtml: 'Tổng thời gian truyền xung từ đầu thụ cảm đến khi màng sợi cơ bắt đầu khử cực là <code>24 ms</code> (<code>24.0 ms</code>).',
      answerCalcHtml: '<code>10.0 ms + (2 × 0.75 ms) + 2.0 ms + 10.0 ms + 0.50 ms = 24.0 ms</code>.',
      answerVerifyHtml: 'Kiểm tra từng đơn vị: mọi số hạng đều đã quy chuẩn về <code>ms</code>; số synap giữa <code>k = 3</code> nơron và <code>1</code> cơ đích là <code>(3 − 1) + 1 = 3</code> synap.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Đếm thiếu 1 synap trong tủy sống hoặc quên đổi mm sang m</div><p>Thí sinh đọc "1 nơron trung gian" rất hay nhân nhầm chỉ <code>1 × 0.75 ms</code> (quên rằng nơron trung gian phải có <b>1 synap đầu vào</b> nhận từ nơron cảm giác VÀ <b>1 synap đầu ra</b> truyền cho nơron vận động!). Lỗi phổ biến thứ hai là lấy <code>3.0 / 1.5 = 2 s = 2000 ms</code> do quên đổi <code>mm → m</code>.</p>`
    },

    exam4: {
      title: 'Phương Trình Hợp Tác Hill Và Hiệu Ứng Bohr Kép Chuyển Giao Oxy Qua Nhau Thai Sang HbF',
      exam: 'Tuyển Tập Đề Thi IBO & USABO Semifinal',
      twistSummary: 'Vận dụng phương trình hợp tác Hill với hệ số n = 3.0 để định lượng độ bão hòa O₂ của Hemoglobin bào thai HbF (α₂γ₂) dưới hiệu ứng Bohr kép tại nhau thai.',
      answerUnit: '%',
      answerTolerance: { value: 82.2368, relTol: 0.006, absTol: 0.15 },
      answerPlaceholder: 'Nhập độ bão hòa O₂ của HbF thai nhi (%)...',
      acceptedAnswers: ['82.2', '82.24'],
      statementHtml: `<p>Sự gắn hợp tác dị lập thể của oxy vào tứ phân tử hemoglobin được mô tả định lượng bởi phương trình Hill: <code>Y / (1 − Y) = (PO₂ / P₅₀)³</code> (với hệ số hợp tác Hill lấy <code>n = 3.0</code> trong vùng sinh lý trao đổi khí), trong đó <code>Y</code> là phân số bão hòa <code>O₂–Hb</code> (<code>0 &lt; Y &lt; 1</code>) và <code>P₅₀</code> là phân áp <code>O₂</code> mà tại đó hemoglobin bão hòa đúng <code>50%</code>. Tại nhau thai người, hemoglobin bào thai <code>HbF</code> (cấu trúc <code>α₂γ₂</code> tích điện dương yếu hơn ở hốc trung tâm nên ít gắn <code>2,3-BPG</code> hơn so với <code>HbA</code> <code>α₂β₂</code> của mẹ) vốn đã có ái lực cao hơn với <code>O₂</code>. Đặc biệt, khi máu thai nhi chuyển giao <code>CO₂</code> và <code>H⁺</code> sang hồ huyết máu mẹ, xảy ra <b>hiệu ứng Bohr kép</b>: máu mẹ bị axit hóa nhẹ làm <code>P₅₀(mẹ)</code> tăng lên mức <code>30.0 mmHg</code>, đồng thời máu mao mạch lông nhau của thai nhi được kiềm hóa nhẹ làm <code>P₅₀(thai)</code> giảm xuống còn <code>18.0 mmHg</code>. Giả sử máu rời hồ huyết nhau thai và máu tĩnh mạch rốn rời lông nhau đạt cân bằng phân áp oxy ở cùng mức <code>PO₂ = 30.0 mmHg</code>.</p><p>Tính độ bão hòa oxy <code>Y(thai)</code> của hemoglobin <code>HbF</code> trong máu tĩnh mạch rốn thai nhi tại phân áp <code>PO₂ = 30.0 mmHg</code> trên (theo đơn vị <code>%</code>, làm tròn đến 1 chữ số thập phân).</p>`,
      hints: [
        'Tính tỉ số không thứ nguyên giữa phân áp oxy cân bằng PO₂ = 30.0 mmHg và P₅₀(thai) = 18.0 mmHg: rút gọn phân số 30.0 / 18.0 = 5/3!',
        'Thay tỉ số 5/3 vào vế phải của phương trình Hill với số mũ n = 3: Y / (1 − Y) = (5/3)³ = 125 / 27.',
        'Giải phương trình Y / (1 − Y) = a / b để tìm phân số bão hòa Y = a / (a + b), sau đó nhân 100% và làm tròn đến 1 chữ số thập phân!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Tại phân áp thấp <code>PO₂ = 30.0 mmHg</code> của nhau thai, máu mẹ có <code>P₅₀ = 30.0 mmHg</code> nên nhả oxy xuống đúng mức bão hòa <code>50.0%</code>. Nhờ đồng thời hai cơ chế — cấu trúc chuỗi <code>γ-globin</code> kháng <code>2,3-BPG</code> và hiệu ứng Bohr kép đẩy hai đường cong tách xa nhau về hai phía ngược chiều — máu thai nhi vẫn nạp đầy được trên 82% oxy dù không hề tiếp xúc với khí trời!</p><ol><li>Tỉ số <code>PO₂ / P₅₀(thai) = 30 / 18 = 5/3</code>.</li><li>Tỉ số dạng gắn trên dạng tự do: <code>[HbF–O₂] / [HbF] = (5/3)³ = 125 / 27</code> ⇒ Phân số bão hòa <code>Y = 125 / (125 + 27) = 125 / 152 ≈ 82.2%</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính tỉ số trạng thái gắn oxy theo phương trình Hill cho HbF):</b><br/>Tại phân áp cân bằng nhau thai <code>PO₂ = 30.0 mmHg</code> và <code>P₅₀(thai) = 18.0 mmHg</code> (trong khi máu mẹ tại mốc này bão hòa đúng <code>50.0%</code> vì <code>PO₂ = P₅₀(mẹ)</code>):</p><div class="math-block">${F3('Y<sub>thai</sub>', '1 − Y<sub>thai</sub>')} = (${F3('30.0', '18.0')})<sup>3</sup> = (${F3('5', '3')})<sup>3</sup> = ${F3('125', '27')}</div><p><b>Bước 2 (Giải phân số bão hòa Y<sub>thai</sub> và đổi sang phần trăm):</b></p><div class="math-block">Y<sub>thai</sub> = ${F3('125', '125 + 27')} = ${F3('125', '152')} ≈ 0.82237 ⇒ 82.2%</div><p><b>Bước 3 (Ý nghĩa sinh lý):</b> Ở cùng phân áp <code>30.0 mmHg</code>, độ bão hòa của máu thai nhi (<code>82.2%</code>) vượt xa máu mẹ (<code>50.0%</code>) tới <code>+32.2</code> điểm phần trăm, đảm bảo dòng khuếch tán <code>O₂</code> một chiều mạnh mẽ từ mẹ sang thai.</p>`,
      secondWayHtml: `<p><b>Cách 2 (Dùng dạng trực tiếp của hàm bão hòa Hill):</b> Chia cả tử và mẫu của <code>Y = PO₂³ / (P₅₀³ + PO₂³)</code> cho <code>1000</code> (vì <code>30³ = 27 000</code> và <code>18³ = 5832</code>): ta có <code>Y<sub>thai</sub> = 27 000 / (5832 + 27 000) = 27 000 / 32 832</code>. Rút gọn cả tử và mẫu cho <code>216</code> (<code>6³</code>) thu được ngay <code>125 / 152 ≈ 82.24% ≈ 82.2%</code>.</p>`,
      finalAnswerHtml: 'Độ bão hòa oxy của <code>HbF</code> trong máu tĩnh mạch rốn thai nhi là <code>82.2%</code> (chính xác <code>125/152 ≈ 82.24%</code>).',
      answerCalcHtml: '<code>(30/18)³ = 125/27</code> ⇒ <code>Y = 125 / (125 + 27) = 125/152 ≈ 82.2%</code>.',
      answerVerifyHtml: 'Kiểm chứng đối chiếu với Myoglobin không hợp tác (<code>n = 1</code>): nếu <code>n = 1</code> thì <code>Y = 5 / (5 + 3) = 62.5%</code>; chính tính hợp tác bậc 3 (<code>n = 3</code>) khuếch đại độ bão hòa vọt từ <code>62.5%</code> lên <code>82.2%</code>!',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Quên lũy thừa bậc Hill n = 3 (áp công thức Michaelis–Menten n = 1)</div><p>Học sinh quen công thức hypebol của Myoglobin hoặc Michaelis–Menten rất hay tính nhầm <code>Y = 30 / (18 + 30) = 30/48 = 62.5%</code> (quên mũ 3)! Một lỗi đại số khác là tính đúng <code>(5/3)³ = 125/27</code> nhưng dừng lại ở tỉ số <code>Y/(1−Y)</code> hoặc lấy nhầm <code>(125 − 27)/125 = 78.4%</code>.</p>`
    }
  },

  // ==========================================================================
  // CHUYÊN ĐỀ 306: TĂNG TRƯỞNG QUẦN THỂ LOGISTIC & BẮT – THẢ LINCOLN–PETERSEN
  // ==========================================================================
  {
    id: 306,
    grade: 3,
    domain: 'eco',
    curriculumRank: 6,
    traditions: ['uk_eu', 'us', 'vn'],
    topic: 'Chuyên đề 6: Tăng Trưởng Quần Thể Logistic (K, r) & Bắt – Đánh Dấu – Thả Lại Lincoln–Petersen',
    shortTitle: 'Tăng Trưởng Quần Thể Logistic (K, r) & Bắt – Đánh Dấu – Thả Lại Lincoln–Petersen',
    title: 'Đỉnh Parabol Tăng Trưởng Logistic Và Sản Lượng Khai Thác Bền Vững Tối Đa MSY',
    exam: 'British Biology Olympiad (BBO) & USABO Open — Sinh Thái Học Định Lượng',
    stars: 3,
    vizId: 'bio_306_popgrowth',
    vizTitle: 'Mô Hình Đường Cong S-Logistic N(t), Parabol dN/dt & Bắt – Thả Lincoln–Petersen',
    vizGuideHtml: 'Kéo thanh trượt kích thước quần thể <code>N</code> để quan sát vị trí trên đường cong chữ S và đỉnh cực đại của parabol tốc độ tăng trưởng <code>dN/dt</code>.',
    answerUnit: 'cá thể/năm',
    answerTolerance: { value: 250, relTol: 0.005, absTol: 0.5 },
    answerPlaceholder: 'Nhập sản lượng đánh bắt bền vững tối đa mỗi năm...',
    acceptedAnswers: ['250', '250.0'],
    statementHtml: `<p>Một quần thể cá hồi tự nhiên trong hồ lớn có động học tăng trưởng tuân theo phương trình vi phân Logistic của Verhulst: <code>dN/dt = r × N × (1 − N/K)</code>, với tốc độ tăng trưởng nội tại tối đa bình quân đầu cá thể là <code>r = 0.40 /năm</code> và sức chứa tối đa của hồ là <code>K = 2500 cá thể</code>. Trong quản lý nguồn lợi thủy sản, ngưỡng <b>sản lượng khai thác bền vững tối đa (Maximum Sustainable Yield — MSY)</b> là số lượng cá thể tối đa có thể đánh bắt đều đặn mỗi năm đúng bằng tốc độ tăng trưởng tự nhiên cực đại của quần thể, giúp kích thước quần thể duy trì ổn định lâu dài không bị suy kiệt.</p><p>Tính số lượng cá hồi tối đa được phép đánh bắt mỗi năm (theo đơn vị cá thể/năm) ở trạng thái khai thác bền vững tối đa <code>MSY</code>.</p>`,
    hints: [
      'Biểu thức tốc độ tăng trưởng của toàn quần thể f(N) = r × N × (1 − N/K) là một hàm bậc hai có hệ số bậc hai âm (đồ thị hình parabol úp ngược đi qua N = 0 và N = K)!',
      'Đỉnh cao nhất của parabol đối xứng qua hai nghiệm 0 và K nằm tại kích thước quần thể tối ưu N = K / 2 = 1250 cá thể.',
      'Chú ý câu hỏi yêu cầu tính SẢN LƯỢNG ĐÁNH BẮT MỖI NĂM (= giá trị cực đại của dN/dt tại N = K/2), chứ không phải kích thước quần thể N = K/2! Thay N = 1250 vào r × N × (1 − N/K).'
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Nếu giữ quần thể quá nhỏ (<code>N ≪ K</code>), dù mỗi con sinh sôi nhanh (<code>1 − N/K ≈ 1</code>) nhưng "vốn gốc" số bố mẹ sinh sản quá ít nên tổng cá con sinh thêm mỗi năm thấp; ngược lại nếu để quần thể chạm trần <code>N ≈ K</code>, cạnh tranh thức ăn khốc liệt làm <code>(1 − N/K) → 0</code> nên lượng tăng ròng cũng bằng 0! Điểm cân bằng vàng cực đại hóa lượng cá mới sinh ra mỗi năm luôn nằm chính giữa tại <code>N<sub>MSY</sub> = K / 2</code>.</p><ol><li><b>Bước mở khóa 1:</b> Kích thước đàn cá cần duy trì trong hồ là <code>N<sub>opt</sub> = 2500 / 2 = 1250 cá thể</code>.</li><li><b>Bước mở khóa 2:</b> Tại mốc này tốc độ tăng bình quân đầu cá thể giảm một nửa còn <code>r/2 = 0.20 /năm</code> ⇒ Lượng tăng ròng cực đại <code>1250 × 0.20 = 250 cá thể/năm</code>.</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Cực trị hàm bậc hai dN/dt ★',
        title: 'Tìm đỉnh parabol tốc độ tăng trưởng quần thể theo N',
        bodyHtml: `<p><b>Bước 1 (Xác định kích thước quần thể cho tốc độ bổ sung lớn nhất):</b> Xét hàm tốc độ tăng trưởng tức thời theo biến <code>N</code>:</p><div class="math-block">f(N) = ${F3('dN', 'dt')} = r × N × (1 − ${F3('N', 'K')}) = −${F3('r', 'K')} N<sup>2</sup> + r N</div><p>Hàm parabol bậc hai đạt cực đại tại trung điểm hai nghiệm <code>N = 0</code> và <code>N = K</code>, tức là tại <code>N<sub>MSY</sub> = K / 2 = 2500 / 2 = 1250 cá thể</code>.</p><p><b>Bước 2 (Tính sản lượng khai thác bền vững tối đa MSY):</b> Thay <code>N = 1250</code>, <code>r = 0.40 /năm</code> và <code>K = 2500</code> vào biểu thức <code>dN/dt</code>:</p><div class="math-block">MSY = (${F3('dN', 'dt')})<sub>max</sub> = 0.40 × 1250 × (1 − ${F3('1250', '2500')}) = 500 × 0.50 = 250 cá thể/năm</div><p><b>Bước 3 (Kiểm chứng ổn định động học):</b> Khi có đánh bắt hằng định <code>H = 250</code>, phương trình <code>dN/dt − H = 0</code> tại <code>N = 1250</code> cho tốc độ biến thiên ròng bằng <code>0</code>.</p>`
      },
      {
        tab: 'Cách 2: Bất đẳng thức AM–GM (Cauchy)',
        title: 'Đánh giá nhanh tích hai nhân tử tổng không đổi N và (K − N)',
        bodyHtml: `<p><b>Bước 1 (Viết lại dN/dt theo hai nhân tử dương có tổng bằng K):</b></p><div class="math-block">${F3('dN', 'dt')} = ${F3('r', 'K')} × N × (K − N) ≤ ${F3('r', 'K')} × (${F3('N + (K − N)', '2')})<sup>2</sup> = ${F3('r × K', '4')}</div><p><b>Bước 2 (Thay số trực tiếp vào công thức rK/4):</b> Dấu bằng xảy ra khi <code>N = K − N = K/2</code>, cho sản lượng cực đại <code>MSY = (0.40 × 2500) / 4 = 1000 / 4 = 250 cá thể/năm</code>.</p>`
      }
    ],
    finalAnswerHtml: 'Sản lượng khai thác bền vững tối đa hằng năm là <code>MSY = 250 cá thể/năm</code> (duy trì đàn cá ở mức <code>1250 cá thể</code>).',
    answerCalcHtml: '<code>MSY = (r × K) / 4 = (0.40 × 2500) / 4 = 250 cá thể/năm</code>.',
    answerVerifyHtml: 'Thử lân cận: tại <code>N = 1000</code> thì <code>dN/dt = 0.4 × 1000 × 0.6 = 240 &lt; 250</code>; tại <code>N = 1500</code> thì <code>dN/dt = 0.4 × 1500 × 0.4 = 240 &lt; 250</code> ⇒ <code>250</code> là cực đại toàn cục.',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Hơn 50% thí sinh mất điểm ở câu này vì dừng lại ở bước <code>N = K / 2 = 1250</code> rồi điền luôn <code>1250</code> vào ô đáp số! Hãy phân biệt thứ nguyên: <code>K/2</code> là <b>trữ lượng đàn cá giữ lại trong hồ (cá thể)</b>, còn <code>MSY = rK/4</code> là <b>sản lượng đánh bắt thu hoạch mỗi năm (cá thể/năm)</b>. Ngoài ra nếu quên nhân thừa số cản trở <code>(1 − 1/2)</code> sẽ tính nhầm thành <code>rK/2 = 500</code>.</p>`,
    mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Trong quản lý ngư nghiệp hiện đại, điểm cân bằng <code>N = K/2</code> với hạn ngạch cố định <code>H = rK/4</code> thực chất là một <i>điểm cân bằng nửa bền</i>: chỉ cần một năm biến động khí hậu làm <code>N</code> tụt nhẹ xuống dưới <code>1250</code> mà vẫn cố đánh bắt đủ <code>250</code> con thì <code>dN/dt &lt; 250</code>, đẩy quần thể trượt dốc sụp đổ về 0! Vì vậy thực tế người ta thường khai thác an toàn ở mức <code>80%–90% MSY</code> hoặc đánh bắt theo tỉ lệ nỗ lực <code>H = E × N</code>.</p>`,

    exam2: {
      title: 'Phương Pháp Bắt – Đánh Dấu – Thả Lại Lincoln–Petersen Có Hiệu Chỉnh Bong Rụng Thẻ',
      exam: 'British Biology Olympiad (BBO) & Olympic Truyền Thống 30/4',
      twistSummary: 'Hiệu chỉnh sai số thực địa khi một tỉ lệ xác định thẻ đánh dấu bị bong rụng giữa hai đợt bắt mẫu ngẫu nhiên.',
      answerUnit: 'cá thể',
      answerTolerance: { value: 900, relTol: 0.005, absTol: 1.0 },
      answerPlaceholder: 'Nhập kích thước ước lượng thực N của quần thể...',
      acceptedAnswers: ['900'],
      statementHtml: `<p>Để ước lượng kích thước quần thể rùa cạn nguy cấp trên một hòn đảo biệt lập (quần thể đóng: trong thời gian khảo sát ngắn không có sinh mới, tử vong hay xuất – nhập cư), nhóm bảo tồn tiến hành phương pháp bắt – đánh dấu – thả lại: ở đợt 1, nhóm bắt ngẫu nhiên <code>M = 180</code> cá thể, gắn một thẻ nhựa nhỏ lên rìa mai rồi thả toàn bộ trở lại tự nhiên. Các thí nghiệm kiểm định độ bền keo dán độc lập cho thấy có đúng <code>10%</code> số thẻ nhựa bị bong rụng mất trong khoảng thời gian giữa đợt 1 và đợt 2 (các cá thể bị rụng thẻ vẫn sống khỏe mạnh bình thường nhưng khi bắt lại không còn nhận biết được là từng gắn thẻ; việc gắn thẻ không ảnh hưởng xác suất bị bắt). Ở đợt 2 (sau khi rùa đã phân tán trộn lẫn ngẫu nhiên hoàn toàn), nhóm bắt ngẫu nhiên <code>C = 150</code> cá thể thì đếm được <code>R = 27</code> cá thể đang còn mang thẻ nhựa trên mai.</p><p>Tính kích thước thực ước lượng <code>N</code> của quần thể rùa cạn trên đảo (theo đơn vị cá thể) sau khi đã hiệu chỉnh tỉ lệ bong rụng thẻ.</p>`,
      hints: [
        'Vào thời điểm bắt đợt 2, số lượng rùa THỰC SỰ còn mang thẻ nhựa đang lưu hành trong toàn quần thể không còn là 180 con nữa!',
        'Tính số cá thể mang thẻ hiệu dụng còn lại trước đợt 2: M(hiệu dụng) = 180 × (1 − 10%) = 162 cá thể.',
        'Áp dụng tỉ lệ mẫu ngẫu nhiên Lincoln–Petersen: tỉ lệ rùa có thẻ trong mẫu đợt 2 (R / C) bằng tỉ lệ rùa còn mang thẻ trong toàn quần thể (M(hiệu dụng) / N).'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Công thức gốc <code>N = M × C / R</code> giả định thẻ đánh dấu bền vĩnh viễn 100%. Nếu thẻ bị bong rụng mà nhà sinh thái học không hiệu chỉnh (vẫn thay <code>M = 180</code> trong khi <code>R</code> bị giảm do mất thẻ), mẫu số nhỏ hoặc tử số giả tạo lớn sẽ làm <b>ước lượng khống (overestimate)</b> kích thước quần thể — một sai lầm cực kỳ nguy hiểm trong bảo tồn loài sắp tuyệt chủng!</p><ol><li>Số rùa thực sự còn đeo thẻ lúc bắt đợt 2: <code>M' = 180 × 0.90 = 162 con</code>.</li><li>Trong mẫu <code>C = 150</code> con có <code>R = 27</code> con đeo thẻ (chiếm <code>27/150 = 18%</code> quần thể) ⇒ <code>N = 162 / 0.18 = 900 cá thể</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính số cá thể còn mang thẻ đánh dấu hiệu dụng M' vào thời điểm đợt 2):</b> Do <code>10%</code> số thẻ bị bong rụng sau đợt 1:</p><div class="math-block">M' = M × (1 − 0.10) = 180 × 0.90 = 162 cá thể</div><p><b>Bước 2 (Thiết lập phương trình tỉ lệ mẫu ngẫu nhiên Lincoln–Petersen):</b> Tỉ lệ cá thể còn mang thẻ trong mẫu bắt đợt 2 phản ánh đúng tỉ lệ cá thể còn mang thẻ trong toàn quần thể <code>N</code>:</p><div class="math-block">${F3('R', 'C')} = ${F3('M\'', 'N')} ⇒ ${F3('27', '150')} = ${F3('162', 'N')}</div><p><b>Bước 3 (Giải tìm kích thước quần thể N):</b></p><div class="math-block">N = ${F3('162 × 150', '27')} = 6 × 150 = 900 cá thể</div>`,
      secondWayHtml: `<p><b>Cách 2 (Khôi phục số cá thể tái bắt thực R' nếu không rụng thẻ):</b> Nếu thẻ không bị rụng 10%, số cá thể từng bắt ở đợt 1 có mặt trong mẫu đợt 2 là <code>R' = R / 0.90 = 27 / 0.90 = 30 cá thể</code>. Thay trực tiếp vào công thức Lincoln–Petersen gốc với <code>M = 180</code>: <code>N = (180 × 150) / 30 = 900 cá thể</code> (khớp 100%).</p>`,
      finalAnswerHtml: 'Kích thước ước lượng thực của quần thể rùa cạn trên đảo là <code>N = 900 cá thể</code>.',
      answerCalcHtml: '<code>M\' = 180 × 0.90 = 162</code> ⇒ <code>N = (162 × 150) / 27 = 900 cá thể</code>.',
      answerVerifyHtml: 'Kiểm tra tỉ lệ: <code>162 / 900 = 0.18</code> đúng bằng <code>27 / 150 = 0.18</code> (18% quần thể đang mang thẻ ở thời điểm đợt 2).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Bỏ qua rụng thẻ hoặc hiệu chỉnh ngược chiều (chia 0.90 thay vì nhân 0.90)</div><p>Nếu quên hiệu chỉnh sẽ tính ra <code>(180 × 150)/27 = 1000</code> (đánh giá khống thêm 100 con không tồn tại); tệ hơn, một số học sinh nhớ mang máng hệ số 0.90 nhưng lại đặt xuống dưới mẫu thành <code>1000 / 0.90 ≈ 1111</code>! Hãy luôn quy về bản chất vật lý: rụng thẻ làm số con đeo thẻ trong rừng giảm xuống còn <code>162</code> con.</p>`
    },

    exam3: {
      title: 'Tuyến Tính Hóa Tốc Độ Tăng Trưởng Bình Quân Đầu Cá Thể Để Tìm Sức Chứa K',
      exam: 'USABO Semifinal & Primer of Ecology (Gotelli)',
      twistSummary: 'Xác định sức chứa tối đa K của môi trường từ hai phép đo tốc độ tăng trưởng tức thời (N₁, dN/dt₁) và (N₂, dN/dt₂) mà không biết trước cả r lẫn K.',
      answerUnit: 'cá thể',
      answerTolerance: { value: 1400, relTol: 0.005, absTol: 1.0 },
      answerPlaceholder: 'Nhập sức chứa tối đa K của bể nuôi...',
      acceptedAnswers: ['1400'],
      statementHtml: `<p>Một quần thể rận nước <i>Daphnia magna</i> nuôi trong hệ thống chemostat cung cấp tảo ổn định tăng trưởng tuân theo phương trình vi phân Logistic <code>dN/dt = r × N × (1 − N/K)</code> với hai tham số <code>r</code> và <code>K</code> hằng định nhưng chưa biết trước giá trị. Tiến hành đo tốc độ tăng số lượng tức thời <code>dN/dt</code> của toàn quần thể tại hai thời điểm có kích thước quần thể khác nhau: tại thời điểm thứ nhất khi quần thể có <code>N₁ = 400 cá thể</code>, tốc độ tăng trưởng tức thời của quần thể là <code>(dN/dt)₁ = 96 cá thể/ngày</code>; tại thời điểm thứ hai khi quần thể đạt <code>N₂ = 900 cá thể</code>, tốc độ tăng trưởng tức thời của quần thể là <code>(dN/dt)₂ = 108 cá thể/ngày</code>.</p><p>Từ hai phép đo thực nghiệm trên, hãy tính <b>sức chứa tối đa của môi trường</b> <code>K</code> (theo đơn vị cá thể).</p>`,
      hints: [
        'Đừng để hệ hai phương trình bậc hai theo r và K làm rối! Hãy chia cả hai vế của phương trình Logistic cho N để xét tốc độ tăng trưởng BÌNH QUÂN ĐẦU CÁ THỂ: g(N) = (1/N) × (dN/dt) = r × (1 − N/K).',
        'Nhận xét thần kỳ: g(N) = r − (r/K) × N là một ĐƯỜNG THẲNG bậc nhất giảm đều theo N và cắt trục hoành (g = 0) tại chính điểm N = K!',
        'Tính g₁ = 96 / 400 = 0.24 /ngày tại N₁ = 400 và g₂ = 108 / 900 = 0.12 /ngày tại N₂ = 900. Khi N tăng thêm 500 cá thể thì g giảm đi một nửa (từ 0.24 xuống 0.12); vậy cần tăng N thêm bao nhiêu nữa để g giảm nốt từ 0.12 về 0?'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Bản chất sâu xa nhất của mô hình Logistic Verhulst là giả thiết <b>sức cản môi trường tăng tuyến tính theo mật độ</b>: tốc độ tăng trưởng trên mỗi cá thể <code>g(N) = (1/N)(dN/dt)</code> giảm theo một đường thẳng từ <code>r</code> (khi <code>N → 0</code>) về <code>0</code> (khi <code>N = K</code>)!</p><ol><li>Tại <code>N₁ = 400</code>: <code>g₁ = 96 / 400 = 0.24 /ngày</code>. Tại <code>N₂ = 900</code>: <code>g₂ = 108 / 900 = 0.12 /ngày</code>.</li><li>Bước nhảy <code>+500</code> cá thể làm <code>g</code> giảm <code>−0.12 /ngày</code> ⇒ Để <code>g</code> giảm nốt <code>−0.12 /ngày</code> về <code>0</code>, chỉ cần nhảy thêm đúng <code>+500</code> cá thể nữa: <code>K = 900 + 500 = 1400 cá thể</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Chuyển sang tốc độ tăng trưởng bình quân đầu cá thể g = (1/N)·dN/dt):</b> Chia hai vế phương trình Logistic cho <code>N &gt; 0</code>:</p><div class="math-block">g(N) = ${F3('1', 'N')} × ${F3('dN', 'dt')} = r × (1 − ${F3('N', 'K')})</div><p>Tại hai mốc đo thực nghiệm:<br/>• <code>N₁ = 400 ⇒ g₁ = 96 / 400 = 0.24 /ngày</code>.<br/>• <code>N₂ = 900 ⇒ g₂ = 108 / 900 = 0.12 /ngày</code>.</p><p><b>Bước 2 (Sử dụng tính chất tuyến tính của g(N) để tìm giao điểm K nơi g(K) = 0):</b> Vì <code>g(N)</code> là hàm bậc nhất theo <code>N</code> có hệ số góc không đổi:</p><div class="math-block">${F3('g<sub>2</sub> − g<sub>1</sub>', 'N<sub>2</sub> − N<sub>1</sub>')} = ${F3('0 − g<sub>2</sub>', 'K − N<sub>2</sub>')} ⇒ ${F3('0.12 − 0.24', '900 − 400')} = ${F3('−0.12', 'K − 900')}</div><p><b>Bước 3 (Giải tìm K):</b> Suy ra <code>K − 900 = 500 ⇒ K = 1400 cá thể</code> (và đồng thời tìm được <code>r = 0.24 + 400 × (0.12/500) = 0.336 /ngày</code>).</p>`,
      secondWayHtml: `<p><b>Cách 2 (Lập tỉ số khử trực tiếp tham số r):</b> Chia hai phương trình gốc cho nhau để khử <code>r</code>: <code>[400(K − 400)] / [900(K − 900)] = 96 / 108 = 8 / 9</code>. Nhân chéo và rút gọn: <code>4(K − 400) / (K − 900) = 8 ⇒ K − 400 = 2(K − 900) ⇒ K = 1800 − 400 = 1400 cá thể</code>.</p>`,
      finalAnswerHtml: 'Sức chứa tối đa của môi trường bể nuôi là <code>K = 1400 cá thể</code>.',
      answerCalcHtml: '<code>g₁ = 0.24, g₂ = 0.12</code> ⇒ <code>(0 − 0.12)/(K − 900) = −0.12/500</code> ⇒ <code>K = 1400 cá thể</code>.',
      answerVerifyHtml: 'Thay <code>K = 1400</code> và <code>r = 0.336 /ngày</code> ngược lại: tại <code>N₁ = 400</code> được <code>0.336 × 400 × (10/14) = 96</code>; tại <code>N₂ = 900</code> được <code>0.336 × 900 × (5/14) = 108</code> (khớp tuyệt đối cả hai mốc!).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Tưởng mốc có dN/dt = 108 cao hơn là đỉnh K/2</div><p>Một số học sinh thấy <code>108 &gt; 96</code> liền đoán bừa <code>N₂ = 900</code> là cực đại <code>K/2</code> nên suy ra <code>K = 1800</code>! Thực tế đỉnh parabol nằm tại <code>K/2 = 700 cá thể</code> (nơi <code>dN/dt = 0.336 × 700 × 0.5 = 117.6 cá thể/ngày</code>), còn hai điểm đo <code>400</code> và <code>900</code> nằm ở hai bên sườn trái và sườn phải không đối xứng quanh đỉnh!</p>`
    },

    exam4: {
      title: 'Phân Tích Bảng Sống Đoàn Hệ (Life Table): Hệ Số Sinh Sản Ròng R₀ Và Thời Gian Thế Hệ G',
      exam: 'Tuyển Tập Đề Thi IBO & British Biology Olympiad (BBO)',
      twistSummary: 'Tổng hợp dữ liệu sống sót theo tuổi lₓ và sức sinh sản đặc trưng theo tuổi mₓ trên bảng sống đoàn hệ để tính R₀ và thời gian thế hệ trung bình G.',
      answerUnit: 'tháng',
      answerTolerance: { value: 2.0, relTol: 0.008, absTol: 0.02 },
      answerPlaceholder: 'Nhập thời gian thế hệ trung bình G (tháng)...',
      acceptedAnswers: ['2', '2.0', '2.00'],
      statementHtml: `<p>Các nhà sinh thái học theo dõi trọn vẹn vòng đời của một đoàn hệ (<i>cohort</i>) gồm <code>N₀ = 1000</code> cá thể cái mới nở (<code>x = 0</code>) của một loài côn trùng theo từng mốc tuổi <code>x</code> (đo bằng tháng), ghi nhận số cá thể cái còn sống đầu mỗi lớp tuổi <code>Nₓ</code> và số con cái trung bình do một cá thể cái sống ở tuổi <code>x</code> sinh ra (<code>mₓ</code>) như sau:</p><p>• Tuổi <code>x = 0</code> tháng: <code>N₀ = 1000</code> con, &nbsp;<code>m₀ = 0</code><br/>• Tuổi <code>x = 1</code> tháng: <code>N₁ = 500</code> con, &nbsp;&nbsp;<code>m₁ = 1.2</code><br/>• Tuổi <code>x = 2</code> tháng: <code>N₂ = 250</code> con, &nbsp;&nbsp;<code>m₂ = 3.2</code><br/>• Tuổi <code>x = 3</code> tháng: <code>N₃ = 100</code> con, &nbsp;&nbsp;<code>m₃ = 6.0</code><br/>• Tuổi <code>x = 4</code> tháng: <code>N₄ = 0</code> con (toàn bộ cá thể còn lại chết sau đợt sinh sản ở tháng thứ 3).</p><p>Biết tỉ lệ sống sót đến tuổi <code>x</code> là <code>lₓ = Nₓ / N₀</code>, hệ số sinh sản ròng của quần thể là <code>R₀ = Σ (lₓ × mₓ)</code>, và thời gian thế hệ trung bình được xác định theo công thức <code>G = [Σ (x × lₓ × mₓ)] / R₀</code>. Tính <b>thời gian thế hệ trung bình</b> <code>G</code> của quần thể côn trùng này (theo đơn vị tháng).</p>`,
      hints: [
        'Lập bảng 5 cột cho từng lớp tuổi x = 0, 1, 2, 3: tính tỉ lệ sống sót lₓ = Nₓ / 1000 (lần lượt là 1.00; 0.50; 0.25; 0.10).',
        'Nhân từng cặp lₓ × mₓ rồi cộng tổng cả 4 hàng để tìm hệ số sinh sản ròng R₀ (số con cái trung bình mà 1 con cái mới nở sẽ sinh ra trong suốt cuộc đời có tính đến rủi ro tử vong!).',
        'Tính tiếp cột trọng số tuổi x × (lₓ × mₓ) cho từng hàng, cộng tổng lại rồi chia cho R₀ vừa tìm được!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Tại sao không lấy trung bình cộng đơn giản của các tuổi sinh sản <code>(1 + 2 + 3)/3</code> hay chỉ nhân với <code>mₓ</code>? Vì ở tuổi <code>x = 3</code> dù một con sống sót đẻ rất khỏe (<code>m₃ = 6.0</code>), nhưng chỉ còn <code>10%</code> đoàn hệ sống được tới tuổi đó (<code>l₃ = 0.10</code>)! Đại lượng <code>lₓ × mₓ</code> chính là đóng góp con cái thực tế của từng lớp tuổi, và <code>G</code> chính là "tâm khối lượng theo thời gian" của sự sinh sản!</p><ol><li>Các tích <code>lₓ mₓ</code> tại <code>x = 1, 2, 3</code> lần lượt là: <code>0.50 × 1.2 = 0.60</code>; <code>0.25 × 3.2 = 0.80</code>; <code>0.10 × 6.0 = 0.60</code> ⇒ Tổng <code>R₀ = 2.00</code>!</li><li>Nhìn tính đối xứng tuyệt đẹp của phân bố <code>[0.60; 0.80; 0.60]</code> quanh mốc giữa <code>x = 2</code> ⇒ Tâm khối lượng nằm chính xác tại <code>G = 2.00 tháng</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính tỉ lệ sống sót lₓ và đóng góp sinh sản thực lₓ·mₓ ở từng tuổi):</b><br/>• <code>x = 0</code>: <code>l₀ = 1.00</code>, <code>m₀ = 0 ⇒ l₀m₀ = 0</code>, <code>0 × l₀m₀ = 0</code>.<br/>• <code>x = 1</code>: <code>l₁ = 500 / 1000 = 0.50</code>, <code>m₁ = 1.2 ⇒ l₁m₁ = 0.60</code>, <code>1 × l₁m₁ = 0.60</code>.<br/>• <code>x = 2</code>: <code>l₂ = 250 / 1000 = 0.25</code>, <code>m₂ = 3.2 ⇒ l₂m₂ = 0.80</code>, <code>2 × l₂m₂ = 1.60</code>.<br/>• <code>x = 3</code>: <code>l₃ = 100 / 1000 = 0.10</code>, <code>m₃ = 6.0 ⇒ l₃m₃ = 0.60</code>, <code>3 × l₃m₃ = 1.80</code>.</p><p><b>Bước 2 (Tính hệ số sinh sản ròng R₀):</b></p><div class="math-block">R<sub>0</sub> = Σ (l<sub>x</sub> × m<sub>x</sub>) = 0 + 0.60 + 0.80 + 0.60 = 2.00</div><p>(Vì <code>R₀ = 2.00 &gt; 1</code>, đoàn hệ đang tăng gấp đôi quy mô sau mỗi thế hệ).</p><p><b>Bước 3 (Tính thời gian thế hệ trung bình G):</b></p><div class="math-block">G = ${F3('Σ (x × l<sub>x</sub> × m<sub>x</sub>)', 'R<sub>0</sub>')} = ${F3('0 + 0.60 + 1.60 + 1.80', '2.00')} = ${F3('4.00', '2.00')} = 2.00 tháng</div>`,
      secondWayHtml: `<p><b>Cách 2 (Đếm tổng số con cái thực tế do cả đoàn hệ 1000 con sinh ra):</b><br/>• Ở tháng <code>x = 1</code>: 500 mẹ sinh <code>500 × 1.2 = 600</code> con cái.<br/>• Ở tháng <code>x = 2</code>: 250 mẹ sinh <code>250 × 3.2 = 800</code> con cái.<br/>• Ở tháng <code>x = 3</code>: 100 mẹ sinh <code>100 × 6.0 = 600</code> con cái.<br/>Tổng số con cái thế hệ sau là <code>600 + 800 + 600 = 2000</code> con. Tuổi trung bình của mẹ lúc sinh ra 2000 người con này chính là <code>G = (1×600 + 2×800 + 3×600) / 2000 = 4000 / 2000 = 2.00 tháng</code>!</p>`,
      finalAnswerHtml: 'Thời gian thế hệ trung bình của quần thể là <code>G = 2 tháng</code> (<code>2.00 tháng</code>, với hệ số sinh sản ròng <code>R₀ = 2.00</code>).',
      answerCalcHtml: '<code>R₀ = 0.60 + 0.80 + 0.60 = 2.00</code>; <code>Σ(x·lₓ·mₓ) = 0.60 + 1.60 + 1.80 = 4.00</code> ⇒ <code>G = 4.00 / 2.00 = 2 tháng</code>.',
      answerVerifyHtml: 'Từ <code>R₀ = 2.00</code> và <code>G = 2.00 tháng</code>, có thể ước lượng luôn tốc độ tăng trưởng nội tại <code>r ≈ ln(R₀) / G = ln(2) / 2 ≈ 0.347 /tháng &gt; 0</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Quên chia cho R₀ hoặc dùng tỉ lệ sống sót từng chặng thay vì tích lũy lₓ</div><p>Hai nhầm lẫn rất hay xảy ra ở bảng sống IBO: (1) Tính <code>lₓ = Nₓ / Nₓ₋₁</code> (tỉ lệ sống qua từng tháng <code>100/250 = 0.40</code> ở tháng 3) thay vì tỉ lệ sống tích lũy tính từ lúc mới nở <code>lₓ = Nₓ / N₀ = 100/1000 = 0.10</code>! (2) Dừng lại ở tử số <code>Σ(x·lₓ·mₓ) = 4.00</code> mà quên chia cho mẫu số <code>R₀ = 2.00</code>!</p>`
    }
  }
];

window.ENCYCLOPEDIA_LEVEL_3 = {
  301: {
    name: 'Động Học Enzyme Trạng Thái Dừng Michaelis–Menten & Phương Trình Lineweaver–Burk',
    formulaHtml: `v<sub>0</sub> = ${F3('V<sub>max</sub> × [S]', 'K<sub>m</sub> + [S]')} &nbsp;⇔&nbsp; ${F3('1', 'v<sub>0</sub>')} = ${F3('1', 'V<sub>max</sub>')} + ${F3('K<sub>m</sub>', 'V<sub>max</sub>')} · ${F3('1', '[S]')} &nbsp;&nbsp;(V<sub>max</sub> = k<sub>cat</sub> · [E]<sub>t</sub>)`,
    symbolsHtml: '<code>v₀</code>: tốc độ phản ứng ban đầu (μM/phút hoặc M/s); <code>[S]</code>: nồng độ cơ chất; <code>V<sub>max</sub></code>: tốc độ cực đại khi bão hòa enzyme; <code>K<sub>m</sub></code>: hằng số Michaelis (nồng độ cơ chất tại đó <code>v₀ = 0.5 V<sub>max</sub></code>, cùng đơn vị với <code>[S]</code>); <code>k<sub>cat</sub></code>: hằng số chuyển hóa (s⁻¹); <code>K<sub>i</sub></code>: hằng số phân ly phức chất ức chế.',
    operationHtml: 'Theo xấp xỉ trạng thái dừng Briggs–Haldane (<code>d[ES]/dt ≈ 0</code> khi <code>[S] ≫ [E]<sub>t</sub></code>), tốc độ hình thành phức trung gian <code>ES</code> cân bằng với tổng tốc độ phân ly ngược và chuyển hóa tạo sản phẩm <code>P</code>. Chất ức chế cạnh tranh gắn vào <code>E</code> làm tăng <code>K<sub>m</sub></code> biểu kiến lên <code>α·K<sub>m</sub></code> (<code>α = 1 + [I]/K<sub>i</sub></code>) nhưng giữ nguyên <code>V<sub>max</sub></code>; chất ức chế không cạnh tranh thuần túy gắn cả <code>E</code> và <code>ES</code> làm giảm <code>V<sub>max</sub></code> xuống <code>V<sub>max</sub>/α\'</code> mà giữ nguyên <code>K<sub>m</sub></code>.',
    applicationsHtml: 'Thiết kế thuốc ức chế cạnh tranh đặc hiệu trong y học (như nhóm thuốc <i>statin</i> ức chế HMG-CoA reductase hạ cholesterol, hay truyền <i>ethanol / fomepizole</i> cạnh tranh alcohol dehydrogenase để cấp cứu ngộ độc methanol) và định chuẩn xét nghiệm hóa sinh lâm sàng.',
    examFormulas: {
      1: '<b>Bài 1 (Khảo sát v₀ và K<sub>m</sub>):</b> Rút <code>K<sub>m</sub> = [S]₁ × (V<sub>max</sub>/v₁ − 1)</code> từ điểm đo thứ nhất rồi thay vào điểm đo thứ hai.',
      2: '<b>Bài 2 (Ức chế cạnh tranh):</b> Nhân hằng số Michaelis gốc với hệ số <code>α = 1 + [I]/K<sub>i</sub></code>, giữ nguyên <code>V<sub>max</sub></code> để giải nồng độ cơ chất mục tiêu.',
      3: '<b>Bài 3 (Đồ thị Lineweaver–Burk):</b> Tỉ số hai tung độ gốc <code>(1/V<sub>max</sub>\') / (1/V<sub>max</sub>)</code> cho trực tiếp giá trị <code>1 + [I]/K<sub>i</sub></code> trong ức chế không cạnh tranh thuần túy.',
      4: '<b>Bài 4 (Hiệu suất xúc tác đặc hiệu):</b> Tính <code>k<sub>cat</sub> = (tốc độ mol/s) / n<sub>E</sub></code> rồi chia cho <code>K<sub>m</sub></code> đã đồng nhất về đơn vị <code>μM</code>.'
    }
  },
  302: {
    name: 'Mô Hình Điều Hòa Biểu Hiện Gen Operon Lac (Jacob–Monod & Kích Hoạt Dương Tính cAMP–CAP)',
    formulaHtml: `Phiên mã <code>lacZYA</code> tối đa ⇔ <code>[P⁺ nguyên vẹn]</code> ∧ <code>[O mở: Oᶜ hoặc (O⁺ và LacI bất hoạt)]</code> ∧ <code>[cAMP–CAP gắn ADN]</code>`,
    symbolsHtml: '<code>lacI</code>: gen điều hòa có promoter riêng <code>P<sub>I</sub></code> tạo protein ức chế khuếch tán (<i>trans</i>); <code>I⁻</code>: mất protein ức chế; <code>Iˢ</code>: siêu ức chế không gắn chất cảm ứng (trội <i>trans</i>); <code>P</code>: vùng khởi động gắn ARN polymerase (<i>cis</i>); <code>O</code>: vùng vận hành gắn LacI (<i>Oᶜ</i> cơ định trội <i>cis</i>); <code>Z, Y, A</code>: các gen cấu trúc trên cùng 1 mARN đa cistron.',
    operationHtml: 'Operon Lac phối hợp hai cơ chế kiểm soát tinh vi giúp vi khuẩn tiết kiệm năng lượng tối đa: (1) <b>Điều hòa âm tính cảm ứng</b> qua protein <code>LacI</code> (chỉ mở khi có mặt lactose/allolactose hoặc IPTG); (2) <b>Điều hòa dương tính</b> qua phức hợp <code>cAMP–CAP</code> (chỉ nhấn ga phiên mã mạnh khi môi trường cạn kiệt nguồn carbon ưu tiên là glucose). Trong thể lưỡng bội từng phần <code>F\'</code>, yếu tố protein (<code>LacI, CAP</code>) khuếch tán tác động lên cả hai sợi ADN (<i>trans</i>), còn trình tự ADN (<code>P, O</code> và hiệu ứng phân cực <code>Rho</code>) chỉ tác động lên các gen nằm trên cùng sợi đó (<i>cis</i>).',
    applicationsHtml: 'Hệ thống promoter lai <code>P<sub>tac</sub> / lacO – IPTG</code> là công tắc phân tử phổ biến nhất trong công nghệ sinh học tái tổ hợp để sản xuất insulin người, vaccine tiểu đơn vị và enzyme công nghiệp trong tế bào <i>E. coli</i>.',
    examFormulas: {
      1: '<b>Bài 1 (Sàng lọc kiểu hình cảm ứng):</b> Tách bước kiểm tra kho protein ức chế toàn bào tương (<code>Iˢ &gt; I⁺ &gt; I⁻</code>) và kiểm tra <i>cis</i> trên từng sợi mang <code>Z⁺</code>; nhớ <code>lacI</code> có promoter riêng độc lập với <code>P<sub>lac</sub></code>.',
      2: '<b>Bài 2 (Định lượng hoạt độ merozygote):</b> Cộng tuyến tính hoạt độ từng gen cấu trúc từ các sợi ADN đang mở; nhớ <code>Iˢ</code> khóa mọi <code>O⁺</code> ngay cả khi có IPTG nhưng không khóa được <code>Oᶜ</code>.',
      3: '<b>Bài 3 (Đột biến mất điều hòa dương crp⁻):</b> Khi mất protein <code>CAP</code>, dù không có glucose thì operon đang mở vùng <code>O</code> cũng chỉ phiên mã ở mức nền cơ sở thấp.',
      4: '<b>Bài 4 (Hiệu ứng phân cực mARN đa cistron):</b> Codon kết thúc sớm đầu gen <code>lacZ</code> làm lộ mARN trần cho nhân tố <code>Rho</code> cắt đứt phiên mã theo tỉ lệ xác định trước khi sang tới <code>lacY</code> trên cùng sợi <i>cis</i>.'
    }
  },
  303: {
    name: 'Lập Bản Đồ Di Truyền Ba Điểm (Sturtevant), Hệ Số Trùng Hợp C & Hệ Số Nhiễu I',
    formulaHtml: `d<sub>1</sub> = f<sub>SCO1</sub> + f<sub>DCO</sub>; &nbsp;&nbsp; d<sub>2</sub> = f<sub>SCO2</sub> + f<sub>DCO</sub>; &nbsp;&nbsp; C = ${F3('f<sub>DCO,quan sát</sub>', 'd<sub>1</sub> × d<sub>2</sub>')}; &nbsp;&nbsp; I = 1 − C`,
    symbolsHtml: '<code>1 cM (centiMorgan) = 1%</code> tần số trao đổi chéo trên một đoạn ngắn; <code>f<sub>SCO1</sub>, f<sub>SCO2</sub></code>: tần số trao đổi chéo đơn ở đoạn 1 và đoạn 2; <code>f<sub>DCO</sub></code>: tần số trao đổi chéo kép đồng thời hai đoạn; <code>C</code>: hệ số trùng hợp (<i>coincidence</i>); <code>I</code>: hệ số nhiễu nhiễm sắc thể (<i>interference</i>).',
    operationHtml: 'Xác suất xảy ra bắt chéo giữa hai locus tăng theo khoảng cách vật lý dọc nhiễm sắc thể. Trên đoạn dài chứa 3 locus <code>A—B—D</code>, trao đổi chéo kép đảo vị trí riêng locus ở giữa <code>B</code> trong khi giữ nguyên mối liên kết giữa hai đầu mút <code>A</code> và <code>D</code>; do đó khoảng cách bản đồ cộng gộp luôn bằng <code>d<sub>A–D</sub> = RF<sub>A,D</sub> + 2·f<sub>DCO</sub> = d<sub>A–B</sub> + d<sub>B–D</sub></code>. Ở mỗi tế bào sinh giao tử có 1 điểm bắt chéo đơn (2 trong 4 cromatit đổi đoạn), chỉ 50% sản phẩm giảm phân là giao tử hoán vị.',
    applicationsHtml: 'Nền tảng của lập bản đồ định vị gen bệnh di truyền (<i>positional cloning</i>), chọn giống chỉ thị phân tử QTL trong nông nghiệp và phân tích liên kết haplotyp hệ gen người.',
    examFormulas: {
      1: '<b>Bài 1 (Bản đồ 3 điểm thuận):</b> So sánh lớp lớn nhất (liên kết gốc) với lớp nhỏ nhất (chéo kép) để tìm locus nằm giữa, sau đó cộng <code>f<sub>DCO</sub></code> vào cả hai đoạn kề nhau.',
      2: '<b>Bài 2 (Hệ số nhiễu I):</b> Tính đúng <code>f₁</code> và <code>f₂</code> (đã bao gồm <code>f<sub>DCO</sub></code>), lấy <code>C = f<sub>DCO</sub> / (f₁ × f₂)</code> rồi suy ra <code>I = 1 − C</code>.',
      3: '<b>Bài 3 (Bài toán ngược từ bản đồ):</b> Tính <code>f<sub>DCO</sub> = (1 − I) × f₁ × f₂</code> trước, đối chiếu pha liên kết bố mẹ để xác định giao tử cần tìm thuộc lớp gốc, đơn hay kép (nhớ chia 2 cho một loại giao tử trong cặp đối xứng!).',
      4: '<b>Bài 4 (Tế bào học chiasma → F₂):</b> Tần số hoán vị <code>f = (% tế bào có trao đổi chéo đơn) / 2</code>; ở phép tự thụ <code>F₁ × F₁</code> luôn có <code>P(A-B-) = 0.50 + P(aabb)</code>.'
    }
  },
  304: {
    name: 'Thế Nước Tế Bào Thực Vật (Ψ = Ψs + Ψp) & So Sánh Sinh Lý Quang Hợp C₃ – C₄ – CAM',
    formulaHtml: `Ψ = Ψ<sub>s</sub> + Ψ<sub>p</sub>; &nbsp;&nbsp; Ψ<sub>s</sub> = −i · C · R · T; &nbsp;&nbsp; Cân bằng thẩm thấu: Ψ<sub>tế bào</sub> = Ψ<sub>dung dịch</sub>`,
    symbolsHtml: '<code>Ψ</code>: thế nước tổng cộng (MPa, nước nguyên chất ở áp suất khí quyển có <code>Ψ = 0 MPa</code>); <code>Ψ<sub>s</sub></code>: thế chất tan / thế thẩm thấu (luôn <code>≤ 0</code>); <code>Ψ<sub>p</sub></code>: thế áp suất / áp suất trương (MPa); <code>i</code>: hệ số phân ly Van \'t Hoff; <code>C</code>: nồng độ mol/L (M); <code>R = 0.00831 L·MPa/(mol·K)</code>; <code>T</code>: nhiệt độ tuyệt đối Kelvin (<code>K = °C + 273</code>); <code>Γ</code>: điểm bù <code>CO₂</code> (ppm).',
    operationHtml: 'Nước di chuyển thụ động theo chiều giảm thế nước (<code>Ψ<sub>cao</sub> → Ψ<sub>thấp</sub></code>). Ở quang hợp, enzyme <i>Rubisco</i> có hoạt tính kép cacboxyl hóa và oxi hóa; thực vật <code>C₄</code> (tách không gian: mô giậu – bao bó mạch) và <code>CAM</code> (tách thời gian: đêm – ngày) dùng <i>PEP carboxylase</i> bơm tập trung <code>CO₂</code> quanh Rubisco, giúp hạ điểm bù <code>CO₂</code> xuống gần 0 ppm và triệt tiêu hô hấp sáng với cái giá tiêu tốn thêm ATP tái sinh PEP.',
    applicationsHtml: 'Quản lý tưới tiêu nông nghiệp vùng đất nhiễm mặn – hạn, bảo quản rau quả sau thu hoạch và công nghệ chuyển gen lộ trình <code>C₄</code> vào cây lúa <code>C₃</code> (dự án Quốc tế <i>C4 Rice Project</i>) nhằm tăng 50% năng suất lương thực trong bối cảnh biến đổi khí hậu ấm lên.',
    examFormulas: {
      1: '<b>Bài 1 (Tính áp suất trương cân bằng):</b> Tính <code>Ψ<sub>dd</sub> = −iCRT</code> (nhớ <code>T</code> tính theo Kelvin), sau đó đặt <code>Ψ<sub>s,tb</sub> + Ψ<sub>p</sub> = Ψ<sub>dd</sub></code>.',
      2: '<b>Bài 2 (Co nguyên sinh sơ khởi với muối điện ly):</b> Tại ranh giới co nguyên sinh sơ khởi <code>Ψ<sub>p</sub> = 0</code>; nhân đúng hệ số ion <code>i</code> của muối điện ly mạnh (VD: <code>CaCl₂ → i = 3</code>).',
      3: '<b>Bài 3 (C₃ và C₄ chung buồng kín):</b> Buồng dừng ở mức <code>Γ<sub>C4</sub> &lt; [CO₂]<sub>dừng</sub> &lt; Γ<sub>C3</sub></code>; tổng <code>CO₂</code> ròng đi vào sinh khối hệ bằng đúng độ giảm <code>CO₂</code> trong thể tích khí của buồng.',
      4: '<b>Bài 4 (Ngân sách ATP khi có hô hấp sáng):</b> Bảo toàn nguyên tử Cacbon trên cụm phản ứng Rubisco (<code>v<sub>c</sub></code> gắn <code>CO₂</code> và <code>v<sub>o</sub></code> gắn <code>O₂</code>) để đếm đủ ATP cho đường <code>C₂</code>, bước khử <code>3-PGA</code> và bước tái sinh <code>RuBP</code>.'
    }
  },
  305: {
    name: 'Điện Thế Màng Nernst – Độ Dẫn Dây Thần Kinh & Phương Trình Hợp Tác Hill – Bohr O₂–Hb',
    formulaHtml: `E<sub>ion</sub> = ${F3('61.5', 'z')} log<sub>10</sub>${F3('[ion]<sub>ngoài</sub>', '[ion]<sub>trong</sub>')} (mV, 37 °C); &nbsp;&nbsp; ${F3('Y', '1 − Y')} = (${F3('PO<sub>2</sub>', 'P<sub>50</sub>')})<sup>n</sup>`,
    symbolsHtml: '<code>E<sub>ion</sub></code>: điện thế cân bằng Nernst (mV); <code>z</code>: điện tích ion; <code>g<sub>Na</sub>, g<sub>K</sub></code>: độ dẫn màng; <code>Y</code>: phân số bão hòa <code>O₂–Hb</code>; <code>P<sub>50</sub></code>: phân áp <code>O₂</code> (mmHg) tại <code>Y = 50%</code> (đặc trưng ngược chiều với ái lực: <code>P<sub>50</sub></code> càng nhỏ ái lực càng cao); <code>n ≈ 2.8–3.0</code>: hệ số hợp tác Hill của Hemoglobin.',
    operationHtml: 'Điện thế hoạt động thần kinh phát sinh nhờ vòng phản hồi dương mở nhanh kênh <code>Na⁺</code> theo điện thế đẩy <code>V<sub>m</sub></code> tiến về gần <code>E<sub>Na</sub></code>, tiếp nối bởi bất hoạt kênh <code>Na⁺</code> và mở chậm kênh <code>K⁺</code> tái phân cực màng. Trong vận chuyển khí máu, cấu trúc tứ phân tử của Hemoglobin tạo đường cong chữ S hợp tác; sự giảm <code>pH</code>, tăng <code>CO₂</code>, tăng nhiệt độ và <code>2,3-BPG</code> làm tăng <code>P<sub>50</sub></code> (dịch phải — hiệu ứng Bohr), thúc đẩy nhả <code>O₂</code> tại mô đang chuyển hóa mạnh.',
    applicationsHtml: 'Giải thích cơ chế thuốc gây tê cục bộ (<i>lidocaine</i> khóa kênh <code>Na⁺</code>), điều chỉnh máy thở và thông số khí máu động mạch trong hồi sức tích cực, cũng như sinh lý trao đổi oxy mẹ – thai qua nhau thai.',
    examFormulas: {
      1: '<b>Bài 1 (Điện thế đỉnh xung):</b> Tính <code>E<sub>Na</sub></code> và <code>E<sub>K</sub></code> theo Nernst 37 °C rồi lấy trung bình trọng số theo tỉ lệ độ dẫn <code>g<sub>Na</sub> : g<sub>K</sub></code>.',
      2: '<b>Bài 2 (Hiệu ứng Bohr tại cơ):</b> Nhân dung tích <code>O₂</code> tối đa của 1 L máu (<code>10 × [Hb]<sub>g/dL</sub> × 1.34</code>) với độ chênh phân số bão hòa <code>ΔS</code> và lưu lượng máu <code>Q</code>.',
      3: '<b>Bài 3 (Độ trễ cung phản xạ):</b> Cộng thời gian dẫn truyền trên từng đoạn sợi trục (<code>L/v</code> đổi ra ms) với thời gian trễ của tất cả các synap hóa học trên đường truyền.',
      4: '<b>Bài 4 (Phương trình Hill &amp; Bohr kép):</b> Tính <code>r = (PO₂ / P<sub>50</sub>)<sup>n</sup></code> rồi suy ra độ bão hòa phần trăm <code>Y = r / (1 + r) × 100%</code>.'
    }
  },
  306: {
    name: 'Mô Hình Tăng Trưởng Quần Thể Logistic Verhulst, Bắt – Thả Lincoln–Petersen & Bảng Sống',
    formulaHtml: `${F3('dN', 'dt')} = r · N · (1 − ${F3('N', 'K')}); &nbsp;&nbsp; MSY = ${F3('r · K', '4')}; &nbsp;&nbsp; N = ${F3('M · C', 'R')}; &nbsp;&nbsp; R<sub>0</sub> = Σ l<sub>x</sub>m<sub>x</sub>, &nbsp; G = ${F3('Σ x · l<sub>x</sub>m<sub>x</sub>', 'R<sub>0</sub>')}`,
    symbolsHtml: '<code>N</code>: kích thước quần thể; <code>r</code>: tốc độ tăng trưởng nội tại tối đa; <code>K</code>: sức chứa môi trường; <code>MSY</code>: sản lượng khai thác bền vững tối đa (đạt tại <code>N = K/2</code>); <code>M</code>: số cá thể đánh dấu đợt 1; <code>C</code>: tổng mẫu bắt đợt 2; <code>R</code>: số cá thể có dấu bắt lại đợt 2; <code>l<sub>x</sub></code>: tỉ lệ sống sót từ sơ sinh đến tuổi <code>x</code>; <code>m<sub>x</sub></code>: số con cái/mẹ ở tuổi <code>x</code>.',
    operationHtml: 'Khi nguồn sống giới hạn, tốc độ tăng bình quân đầu cá thể <code>(1/N)(dN/dt) = r(1 − N/K)</code> giảm tuyến tính theo mật độ do cạnh tranh nội loài, tạo đường cong chữ S tiệm cận <code>K</code> và parabol tốc độ tăng quần thể đạt đỉnh <code>rK/4</code> ở <code>N = K/2</code>. Trong điều tra thực địa, tỉ lệ cá thể mang dấu trong mẫu bắt ngẫu nhiên phản ánh tỉ lệ cá thể mang dấu đang lưu hành thực sự trong toàn quần thể.',
    applicationsHtml: 'Ấn định hạn ngạch khai thác thủy sản bền vững, giám sát quy mô quần thể động vật hoang dã nguy cấp trong Sách Đỏ và dự báo bùng phát dịch hại nông – lâm nghiệp qua bảng sống.',
    examFormulas: {
      1: '<b>Bài 1 (Ngưỡng khai thác MSY):</b> Duy trì đàn ở <code>N = K/2</code> để thu hoạch tối đa mỗi năm <code>MSY = rK / 4</code>.',
      2: '<b>Bài 2 (Lincoln–Petersen có rụng dấu):</b> Thay <code>M</code> bằng số cá thể thực sự còn mang dấu tại thời điểm bắt đợt 2: <code>M\' = M × (1 − tỉ lệ mất dấu)</code>.',
      3: '<b>Bài 3 (Tìm K từ hai điểm đo động học):</b> Chia <code>dN/dt</code> cho <code>N</code> để đưa về hàm bậc nhất <code>g(N) = r(1 − N/K)</code> rồi ngoại suy tuyến tính điểm cắt <code>g(K) = 0</code>.',
      4: '<b>Bài 4 (Bảng sống đoàn hệ):</b> Tính <code>l<sub>x</sub> = N<sub>x</sub> / N<sub>0</sub></code>, cộng <code>R<sub>0</sub> = Σ l<sub>x</sub>m<sub>x</sub></code> rồi lấy trung bình trọng số tuổi <code>G = Σ(x·l<sub>x</sub>m<sub>x</sub>) / R<sub>0</sub></code>.'
    }
  }
};

window.DEEP_PEDAGOGY_LEVEL_3 = {
  301: {
    theoryConditionsHtml: 'Phương trình Michaelis–Menten chuẩn chỉ áp dụng cho tốc độ ban đầu <code>v₀</code> (khi <code>[P] ≈ 0</code> chưa có phản ứng nghịch), nồng độ cơ chất lớn hơn rất nhiều nồng độ enzyme (<code>[S] ≫ [E]<sub>t</sub></code>) ở nhiệt độ – pH cố định và enzyme không có tính hợp tác dị lập thể (<code>n<sub>H</sub> = 1</code>).',
    applicationsBoostHtml: '<b>Liên hệ kỹ thuật – y sinh hiện đại:</b> Chỉ số <code>k<sub>cat</sub>/K<sub>m</sub></code> được dùng làm thước đo vàng để sàng lọc enzyme cắt sửa gen CRISPR–Cas và thiết kế enzyme phân hủy nhựa PET tái chế sinh học.',
    problems: {
      1: {
        howToThinkHtml: 'Thấy cho hai mốc nồng độ cơ chất và <code>V<sub>max</sub></code>: lập tức chuyển <code>v₁ / V<sub>max</sub></code> thành phân số bão hòa <code>[S]₁ / (K<sub>m</sub> + [S]₁)</code> để nhẩm ra <code>K<sub>m</sub></code> trong 5 giây.',
        theoryApplyHtml: 'Từ <code>v₁ / V<sub>max</sub> = 1/3</code> suy ra <code>K<sub>m</sub> = 2[S]₁ = 0.40 mM</code>; tại <code>[S]₂ = 1.20 mM = 3 K<sub>m</sub></code> suy ra ngay <code>v₂ = (3/4) V<sub>max</sub></code>.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Cần nâng nồng độ D-glucose lên bao nhiêu mM để tốc độ của hexokinase đạt tới <code>90% V<sub>max</sub></code>? (Gợi ý: <code>[S] = 9 K<sub>m</sub> = 3.60 mM</code>).'
      },
      2: {
        howToThinkHtml: 'Nhận diện từ khóa "ức chế cạnh tranh" (malonate vs succinate): khóa chặt <code>V<sub>max</sub></code> không đổi, chỉ nhân <code>K<sub>m</sub></code> với hệ số <code>α = 1 + [I]/K<sub>i</sub></code>.',
        theoryApplyHtml: 'Với <code>α = 4</code>, đường cong động học bị kéo giãn ngang gấp 4 lần trên trục nồng độ cơ chất.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Nếu giữ cố định <code>[S] = 3.0 mM</code>, phải tăng nồng độ malonate lên bao nhiêu mM để kéo tốc độ phản ứng tụt xuống còn một nửa <code>V<sub>max</sub></code> (<code>60 μmol/(L·phút)</code>)? (Đáp: <code>K<sub>m</sub>\' = 3.0 mM ⇒ α = 6 ⇒ [I] = 10.0 mM</code>).'
      },
      3: {
        howToThinkHtml: 'Trên đồ thị Lineweaver–Burk, luôn nhìn hai giao điểm trục tọa độ trước tiên: hoành độ gốc không đổi + tung độ gốc tăng là chữ ký độc quyền của ức chế không cạnh tranh thuần túy!',
        theoryApplyHtml: 'Tỉ số tung độ gốc mới trên cũ bằng đúng <code>1 + [I]/K<sub>i</sub> = 2.5</code>.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Nếu một chất ức chế <i>phi cạnh tranh (uncompetitive — chỉ gắn vào phức ES)</i> có cùng <code>[I]/K<sub>i</sub> = 1.5</code> thì hai đường thẳng Lineweaver–Burk sẽ có quan hệ hình học như thế nào? (Đáp: Hai đường thẳng <b>song song</b> vì cả <code>V<sub>max</sub></code> và <code>K<sub>m</sub></code> cùng giảm 2.5 lần!).'
      },
      4: {
        howToThinkHtml: 'Khi cả tử số (tốc độ tạo sản phẩm) và mẫu số (lượng enzyme) đều nằm trong cùng một ống nghiệm thể tích <code>V</code>, thể tích <code>V</code> tự triệt tiêu khi tính <code>k<sub>cat</sub></code>!',
        theoryApplyHtml: 'Tính trực tiếp <code>k<sub>cat</sub> = (mol sản phẩm/s) / (mol enzyme)</code> rồi quy đổi chuẩn <code>K<sub>m</sub></code> sang <code>μM</code>.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Thời gian trung bình để 1 trung tâm hoạt động của carbonic anhydrase hoàn tất 1 chu kỳ xúc tác ở trạng thái bão hòa là bao nhiêu micro-giây? (Đáp: <code>1 / k<sub>cat</sub> = 1 / 600 000 s ≈ 1.67 μs</code>).'
      }
    }
  },
  302: {
    theoryConditionsHtml: 'Các quy tắc phân tích bổ trợ <i>cis–trans</i> đòi hỏi plasmid <code>F\'</code> duy trì ổn định trong tế bào và phân biệt rõ môi trường dùng chất cảm ứng tự thấm không bị phân giải (<code>IPTG</code>) với đường tự nhiên <code>lactose</code> (vốn cần thêm permease <code>LacY</code> để bơm vào tế bào).',
    applicationsBoostHtml: '<b>Liên hệ kỹ thuật – sinh học tổng hợp:</b> Các mạch cổng logic di truyền (<i>genetic AND/NOR gates</i>) trong tế bào vi khuẩn cảm biến sinh học chẩn đoán ung thư đều được lắp ráp từ nguyên lý kết hợp điều hòa âm <code>LacI/TetR</code> và điều hòa dương.',
    problems: {
      1: {
        howToThinkHtml: 'Đừng nhẩm rối cả 5 chủng cùng lúc: viết 2 cột <code>(−IPTG | +IPTG)</code> cho từng chủng và kiểm tra riêng gen <code>I</code> (<i>trans</i>) trước rồi mới nhìn cặp <code>P–O–Z</code> (<i>cis</i>).',
        theoryApplyHtml: 'Nhận ra <code>P⁻</code> trên <code>F\'</code> ở Chủng 5 không chạm tới promoter riêng <code>P<sub>I</sub></code> của gen <code>I⁺</code> là chìa khóa phân loại xuất sắc.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Trong 5 chủng của Bài 1, nếu hỏi mã ghép các chủng biểu hiện β-galactosidase theo kiểu <b>cơ định</b> (có enzyme ở cả hai môi trường) thì đáp án là bao nhiêu? (Đáp: Chủng 1 và Chủng 3 → <code>13</code>).'
      },
      2: {
        howToThinkHtml: 'Gặp thể lưỡng bội từng phần yêu cầu tính tổng hoạt độ số học: lập bảng 2 hàng (Sợi NST, Sợi <code>F\'</code>) × 2 cột (<code>Z, Y</code>) để không bao giờ cộng sót hay cộng thừa.',
        theoryApplyHtml: 'Protein <code>Iˢ</code> khóa chết sợi mang <code>O⁺</code> về <code>(0, 0)</code> nhưng bất lực trước sợi mang <code>Oᶜ</code> <code>(100, 100)</code>.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Nếu rút bỏ hoàn toàn IPTG khỏi môi trường nuôi chủng của Bài 2 thì tổng hoạt độ hai enzyme thay đổi thế nào? (Đáp: Vẫn bằng đúng <code>200 đơn vị</code> — hoàn toàn không đổi!).'
      },
      3: {
        howToThinkHtml: 'Luôn kiểm tra đủ cả "phanh" (<code>LacI – O</code>) lẫn "bàn đạp ga" (<code>cAMP – CAP – P</code>): thiếu một trong hai vế của phức hợp <code>cAMP–CAP</code> thì ga đều về 0!',
        theoryApplyHtml: 'Đột biến <code>crp⁻</code> cắt đứt con đường truyền tin của <code>cAMP</code> dù môi trường hoàn toàn không có glucose.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Nếu bổ sung trực tiếp <code>cAMP</code> ngoại sinh nồng độ cao vào môi trường nuôi chủng <code>crp⁻ I⁻</code> của Bài 3 thì tốc độ phiên mã có phục hồi lên 50 bản sao/phút không? (Đáp: <b>Không</b>, vì thiếu protein <code>CAP</code>; chỉ phục hồi được ở chủng đột biến <code>cya⁻</code> hỏng adenylyl cyclase nhưng còn <code>crp⁺</code>!).'
      },
      4: {
        howToThinkHtml: 'Xác định tính chất <i>cis</i> của mARN đa cistron: sự kiện rụng ribosome và bám nhân tố <code>Rho</code> chỉ xảy ra trên chính sợi mARN chứa codon kết thúc sớm <code>Z<sub>amber</sub></code>.',
        theoryApplyHtml: 'Chỉ 15% phức phiên mã trên NST chính đi trọn qua <code>lacY⁺</code>; mỗi mARN hoàn chỉnh đó vẫn khởi đầu dịch mã bình thường tại vùng Shine–Dalgarno của <code>lacY</code>.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Nếu đưa thêm vào chủng của Bài 4 một đột biến tARN ức chế vô nghĩa (<i>amber suppressor tRNA</i> đọc <code>UAG</code> thành Tyrosine với hiệu suất 100%) thì số phân tử permease sẽ thay đổi ra sao? (Đáp: Ribosome không rơi sớm nữa, chặn đứng <code>Rho</code> ⇒ phục hồi lên đủ <code>120 phân tử</code>!).'
      }
    }
  },
  303: {
    theoryConditionsHtml: 'Khoảng cách bản đồ <code>1 cM = 1% RF</code> chỉ có tính cộng tính tuyến tính trên các đoạn ngắn (thường <code>≤ 15–20 cM</code>); trên đoạn rất dài tần số tái tổ hợp quan sát trực tiếp hai điểm không bao giờ vượt quá trần <code>50%</code> dù khoảng cách bản đồ cộng gộp có thể lớn hơn <code>100 cM</code>.',
    applicationsBoostHtml: '<b>Liên hệ nghiên cứu hệ gen:</b> Các hàm ánh xạ Haldane và Kosambi chuyển đổi giữa tần số tái tổ hợp quan sát và khoảng cách bản đồ thực (cM) dựa trực tiếp trên mô hình tham số hệ số nhiễu <code>I</code>.',
    problems: {
      1: {
        howToThinkHtml: 'Xếp 4 cặp lớp kiểu hình giảm dần: Cặp #1 là gốc, Cặp #4 là chéo kép. Đặt chuỗi chữ cái Cặp #1 cạnh Cặp #4: chữ cái duy nhất bị lệch pha chính là gen nằm giữa!',
        theoryApplyHtml: '<code>ABD</code> đối chiếu <code>AbD</code> chỉ ra <code>B</code> nằm giữa; cộng hai đoạn <code>17 cM + 10 cM = 27 cM</code>.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Tính hệ số nhiễu <code>I</code> làm tròn đến 3 chữ số thập phân từ chính bộ số liệu 1000 cá thể ruồi giấm của Bài 1. (Đáp: <code>C = 0.010 / (0.17 × 0.10) = 10/17 ⇒ I = 7/17 ≈ 0.412</code>).'
      },
      2: {
        howToThinkHtml: 'Luôn kiểm tra tổng số cá thể <code>N</code> và nhớ công thức vàng: <code>Tái tổ hợp đoạn k = Chéo đơn đoạn k + Chéo kép</code>.',
        theoryApplyHtml: 'Tỉ số <code>20 / 50 = 0.40</code> là hệ số trùng hợp <code>C</code>; lấy phần bù <code>1 − 0.40 = 0.60</code> mới ra hệ số nhiễu <code>I</code>.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Ở một số thực khuẩn thể (phage), người ta đo được <code>C = 1.35 &gt; 1</code> (hệ số nhiễu âm <code>I = −0.35</code>). Điều đó có ý nghĩa sinh học gì? (Đáp: Các biến cố tái tổ hợp tập trung theo cụm cục bộ — một biến cố xảy ra làm <i>tăng</i> xác suất xảy ra biến cố thứ hai gần đó!).'
      },
      3: {
        howToThinkHtml: 'Bài toán ngược 3 điểm luôn giải từ nhỏ đến lớn: tính <code>f<sub>DCO</sub></code> đầu tiên → trừ ra <code>f<sub>SCO1</sub></code> và <code>f<sub>SCO2</sub></code> → phần còn lại là liên kết gốc, và luôn chia đôi cho từng giao tử đơn lẻ!',
        theoryApplyHtml: 'Trên nền kiểu gen mẹ <code>MnQ / mNq</code>, giao tử <code>MNQ</code> là 1 trong 2 sản phẩm trao đổi chéo kép.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Cũng trong phép lai Bài 3, tỉ lệ cá thể đời con mang kiểu hình <code>M-N-qq</code> (trội M, trội N, lặn q) bằng bao nhiêu phần trăm? (Đáp: Giao tử <code>MNq</code> là 1 trong 2 giao tử chéo đơn đoạn 1 ⇒ <code>(20% − 1.8%)/2 = 9.1%</code>).'
      },
      4: {
        howToThinkHtml: 'Gặp dữ kiện "% tế bào sinh giao tử xảy ra trao đổi chéo": chia đôi ngay lập tức để ra tần số hoán vị <code>f</code>, chia đôi lần nữa để ra 1 giao tử hoán vị!',
        theoryApplyHtml: 'Kết hợp <code>ab<sub>đực</sub> = 0.10</code> và <code>ab<sub>cái</sub> = 0.15</code> cho <code>aabb = 1.5%</code>, suy ra <code>A-B- = 51.5%</code>.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Trong số các cây thân cao, hoa đỏ (<code>A-B-</code>) ở đời <code>F₂</code> của Bài 4, cây thuần chủng <code>AB/AB</code> chiếm tỉ lệ bao nhiêu? (Đáp: <code>P(AB/AB) = 0.10 × 0.15 = 1.5%</code> ⇒ Tỉ lệ trong nhóm <code>A-B-</code> là <code>1.5 / 51.5 = 3/103 ≈ 2.91%</code>).'
      }
    }
  },
  304: {
    theoryConditionsHtml: 'Công thức Van \'t Hoff <code>Ψ<sub>s</sub> = −iCRT</code> chính xác cho dung dịch loãng lý tưởng với màng bán thấm tuyệt đối đối với chất tan (hệ số phản xạ <code>σ = 1</code>); nếu chất tan thấm qua được màng (như urê hoặc glycerol), tế bào sẽ chỉ co nguyên sinh tạm thời rồi trương trở lại (<i>deplasmolysis</i>)!',
    applicationsBoostHtml: '<b>Liên hệ sinh lý nông nghiệp thông minh:</b> Cảm biến đo áp suất trương lá liên tục và phân tích đồng vị bền <code>δ¹³C</code> giúp phân biệt tức thì hiệu suất sử dụng nước (WUE) của giống cây trồng <code>C₃</code>, <code>C₄</code> và <code>CAM</code>.',
    problems: {
      1: {
        howToThinkHtml: 'Luôn kiểm tra 3 bước cố định: đổi <code>T (°C) → T (K)</code> → tính <code>Ψ<sub>dd</sub> = −iCRT</code> → dùng đẳng thức cân bằng <code>Ψ<sub>s</sub> + Ψ<sub>p</sub> = Ψ<sub>dd</sub></code>.',
        theoryApplyHtml: 'Dung dịch ngoài <code>−0.4986 MPa</code> ít âm hơn thế nước ban đầu <code>−0.70 MPa</code> nên nước vào tế bào đẩy <code>Ψ<sub>p</sub></code> lên <code>0.40 MPa</code>.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Nếu vớt tế bào đang cân bằng ở Bài 1 thả sang cốc nước cất tinh khiết (<code>Ψ = 0 MPa</code>), áp suất trương tối đa của tế bào sẽ tăng tới bao nhiêu MPa? (Đáp: <code>−0.90 + Ψ<sub>p</sub> = 0 ⇒ Ψ<sub>p</sub> = +0.90 MPa</code>).'
      },
      2: {
        howToThinkHtml: 'Thấy cụm từ "co nguyên sinh sơ khởi": đặt ngay <code>Ψ<sub>p</sub> = 0</code>; thấy công thức hóa học của muối vô cơ: viết ngay phương trình điện ly để đếm số ion <code>i</code>!',
        theoryApplyHtml: '<code>CaCl₂</code> cho <code>i = 3</code> ion, nên nồng độ mol cần dùng chỉ bằng 1/3 so với đường không điện ly.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thay <code>CaCl₂</code> bằng dung dịch urê <code>0.45 M</code> (urê thấm chậm qua màng sinh chất tế bào hành), hiện tượng quan sát dưới kính hiển vi sau 5 phút và sau 45 phút sẽ khác nhau thế nào? (Đáp: Lúc đầu co nguyên sinh, sau đó urê thấm vào kéo nước theo gây <b>phản co nguyên sinh tự phát</b>!).'
      },
      3: {
        howToThinkHtml: 'Trong hệ kín có thể tích khí cố định, đừng sa lầy vào động học vi phân trung gian: định luật bảo toàn nguyên tố cho phép tính tổng lượng tích lũy chỉ từ nồng độ đầu và nồng độ dừng cuối!',
        theoryApplyHtml: 'Độ sụt giảm <code>378 ppm</code> trong <code>200 L</code> không khí chuyển hóa trọn vẹn thành <code>75.6 mL CO₂</code> cố định ròng.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Ở trạng thái dừng <code>22 ppm</code> của Bài 3 (cây ngô hấp thụ <code>+1.80 mL CO₂/phút</code>), trong mỗi giờ cây đậu tương <code>C₃</code> bị hao hụt bao nhiêu miligam sinh khối quy theo đường <code>C₆H₁₂O₆</code> (lấy 1 mol khí ở điều kiện thí nghiệm là 24.0 L)? (Đáp: <code>1.80 × 60 = 108 mL CO₂ = 4.5 mmol CO₂ → 0.75 mmol glucose = 135 mg/giờ</code>!).'
      },
      4: {
        howToThinkHtml: 'Để không bao giờ xuất hiện phân số lẻ nguyên tử Cacbon khi tính hô hấp sáng, hãy luôn chọn bội số sao cho số phản ứng oxi hóa <code>v<sub>o</sub></code> là số CHẴN (<code>v<sub>o</sub> = 2</code>), vì cứ <code>2</code> phosphoglycolate ghép thành <code>1 PGA + 1 CO₂</code>!',
        theoryApplyHtml: 'Với <code>v<sub>c</sub> : v<sub>o</sub> = 2 : 1</code>, chọn cụm <code>(4 v<sub>c</sub> + 2 v<sub>o</sub>)</code> cho đúng <code>3 CO₂</code> ròng tốn <code>19 ATP</code> ⇒ <code>6 CO₂</code> ròng tốn <code>38 ATP</code>.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Cùng ở điều kiện <code>v<sub>c</sub> : v<sub>o</sub> = 2 : 1</code> của Bài 4, cây <code>C₃</code> tiêu tốn nhiều hơn cây <code>C₄</code> bao nhiêu đương lượng khử (quy về phân tử <code>NADPH</code> / ferredoxin khử tương đương 2 electron) để tổng hợp 1 phân tử glucose? (Đáp: <code>C₄</code> tốn <code>12 NADPH</code>; <code>C₃</code> cho cụm 3 CO₂ ròng tốn <code>11 (khử 11 PGA) + 1 (GOGAT) − 1 (NADH tạo ra khi glycine → serine ở ti thể) = 11</code> ⇒ nhân đôi là <code>22</code>, tốn nhiều hơn <code>10</code> đương lượng khử!).'
      }
    }
  },
  305: {
    theoryConditionsHtml: 'Phương trình điện thế dây theo độ dẫn <code>g<sub>ion</sub></code> áp dụng chính xác khi màng ở trạng thái dòng điện tổng bằng 0 (như điện thế nghỉ ổn định hoặc đúng tại đỉnh cực trị <code>dV<sub>m</sub>/dt = 0</code> của điện thế hoạt động); phương trình Hill mô tả chính xác đoạn dốc giữa của đường cong <code>O₂–Hb</code> (độ bão hòa <code>15%–90%</code>).',
    applicationsBoostHtml: '<b>Liên hệ y học lâm sàng:</b> Máy đo độ bão hòa oxy mạch đập (<i>Pulse Oximeter SpO₂</i>) dựa trực tiếp trên đường cong phân ly <code>O₂–Hb</code>: vì đoạn trên 90% rất thoải nhưng dưới 90% (<code>PO₂ &lt; 60 mmHg</code>) dốc đứng, ngưỡng <code>SpO₂ &lt; 90%</code> được chọn làm mốc báo động suy hô hấp cấp cứu!',
    problems: {
      1: {
        howToThinkHtml: 'Kiểm tra dấu của Nernst bằng trực giác vật lý: <code>Na⁺</code> ngoài nhiều hơn trong nên khi tràn vào mang điện dương làm trong màng DƯƠNG (<code>E<sub>Na</sub> &gt; 0</code>); <code>K⁺</code> trong nhiều hơn ngoài nên khi thoát ra để lại điện tích âm làm trong màng ÂM (<code>E<sub>K</sub> &lt; 0</code>)!',
        theoryApplyHtml: 'Trọng số <code>9 : 1</code> đặt <code>V<sub>m</sub></code> cách <code>E<sub>Na</sub></code> đúng <code>1/10</code> tổng khoảng cách <code>E<sub>Na</sub> − E<sub>K</sub></code>.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Nếu nhỏ độc tố cá nóc <b>Tetrodotoxin (TTX)</b> khóa hoàn toàn các kênh <code>Na⁺</code> đóng mở theo điện thế (<code>g<sub>Na</sub> → 0</code>), khi kích thích màng nơron thì điện thế màng cực đại tiến về giá trị nào? (Đáp: Không thể phát sinh điện thế hoạt động; nếu chỉ còn kênh <code>K⁺</code> mở thì tiến về <code>E<sub>K</sub> ≈ −95.0 mV</code>).'
      },
      2: {
        howToThinkHtml: 'Tách bạch "tổng lượng O₂ giao cho mô" và "phần O₂ giao TĂNG THÊM nhờ dịch chuyển Bohr": hiệu hai phần trăm nhả <code>(98% − 15%) − (98% − 35%)</code> rút gọn ngay thành <code>35% − 15% = 20%</code>!',
        theoryApplyHtml: 'Chuyển <code>15.0 g/dL → 150 g/L</code> nhân <code>1.34 mL/g</code> ra chuẩn <code>201 mL O₂/L máu</code>.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Ở người bị ngộ độc khí <code>CO</code> làm 50% Hb bị khóa thành <code>HbCO</code>, ngoài việc mất một nửa dung tích mang <code>O₂</code>, đường cong phân ly của 50% Hb còn lại bị dịch sang TRÁI hay sang PHẢI, và vì sao điều đó càng làm mô ngạt nặng hơn? (Đáp: Dịch mạnh sang <b>TRÁI</b> và mất dạng chữ S do <code>CO</code> khóa tứ phân tử ở cấu hình <b>R</b> ái lực cao, khiến Hb giữ chặt không chịu nhả <code>O₂</code> cho mô!).'
      },
      3: {
        howToThinkHtml: 'Vẽ sơ đồ chuỗi <code>Thụ thể —[Sợi 1]—(Syn 1)—[Nơron 2]—(Syn 2)—[Sợi 3]—(Syn 3)— Cơ</code> để đếm không bao giờ sót synap!',
        theoryApplyHtml: 'Đồng nhất mọi đại lượng độ dài về mét và mọi thời gian về mili-giây trước khi cộng.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Ở bệnh xơ cứng rải rác (<i>Multiple Sclerosis</i>) gây thoái hóa mất bao myelin trên đoạn dài <code>0.12 m</code> của sợi vận động (làm tốc độ trên đoạn mất myelin này tụt từ <code>60 m/s</code> xuống <code>1.5 m/s</code>, giả sử xung vẫn truyền qua được), thời gian phản xạ sẽ bị kéo dài thêm bao nhiêu ms? (Đáp: <code>(0.12/1.5 − 0.12/60) × 1000 = 80 − 2 = +78 ms</code>!).'
      },
      4: {
        howToThinkHtml: 'Đặt ẩn phụ <code>r = (PO₂ / P<sub>50</sub>)<sup>n</sup></code> trước, sau đó luôn áp dụng biến đổi tỉ lệ <code>Y / (1 − Y) = r ⇔ Y = r / (1 + r)</code>.',
        theoryApplyHtml: 'Hiệu ứng Bohr kép tại nhau thai vừa nâng <code>P<sub>50</sub></code> mẹ vừa hạ <code>P<sub>50</sub></code> thai xuống <code>18 mmHg</code>, đẩy <code>Y<sub>thai</sub></code> đạt <code>82.2%</code>.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Tính lượng <code>O₂</code> chuyển giao được trên mỗi lít máu thai nhi chảy qua nhau thai nếu máu động mạch rốn đi vào nhau thai có <code>PO₂ = 18.0 mmHg</code>, máu tĩnh mạch rốn đi ra có <code>PO₂ = 30.0 mmHg</code> và thai nhi có nồng độ Hb cao <code>18.0 g/dL</code>? (Đáp: Tại <code>18 mmHg</code> có <code>Y = 50.0%</code>; tăng lên <code>82.24%</code> tức nhận thêm <code>32.24% × 180 × 1.34 ≈ 77.8 mL O₂/L</code>).'
      }
    }
  },
  306: {
    theoryConditionsHtml: 'Mô hình Logistic giả định sức chứa <code>K</code> cố định và phản ứng mật độ diễn ra tức thời không có độ trễ thời gian (nếu có độ trễ <code>τ</code> lớn sẽ gây dao động vượt ngưỡng quanh <code>K</code>). Phương pháp Lincoln–Petersen đòi hỏi quần thể đóng giữa hai đợt bắt, thẻ đánh dấu không làm thay đổi hành vi/tỉ lệ bị săn mồi và thời gian đủ để các cá thể đánh dấu trộn ngẫu nhiên vào quần thể.',
    applicationsBoostHtml: '<b>Liên hệ sinh thái bảo tồn số:</b> Ngày nay thẻ nhựa vật lý được thay thế bằng <i>bắt – thả không xâm lấn qua bẫy ảnh AI nhận diện vân lông hổ/báo</i> và <i>phân tích ADN phân (non-invasive genetic mark–recapture)</i>.',
    problems: {
      1: {
        howToThinkHtml: 'Đọc thật kỹ từ cuối cùng của câu hỏi để phân biệt đề hỏi <code>N<sub>MSY</sub> = K/2</code> (số con giữ lại) hay hỏi <code>MSY = rK/4</code> (số con đánh bắt mỗi năm)!',
        theoryApplyHtml: 'Đỉnh parabol <code>dN/dt</code> cho sản lượng thu hoạch tối đa <code>0.40 × 2500 / 4 = 250 cá thể/năm</code>.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Nếu ngư dân chỉ đánh bắt ở mức an toàn <code>H = 196 cá thể/năm</code> (<code>&lt; 250</code>), phương trình <code>0.40 N (1 − N/2500) = 196</code> cho 2 nghiệm cân bằng là <code>700</code> và <code>1800</code>; điểm cân bằng nào là điểm cân bằng <b>bền</b> nên duy trì? (Đáp: <code>N = 1800 &gt; K/2</code> là cân bằng bền ổn định!).'
      },
      2: {
        howToThinkHtml: 'Luôn tự hỏi: "Ngay trước khi quăng lưới đợt 2, trong rừng đang có bao nhiêu con thực sự mang dấu?" — đó mới là tử số <code>M\'</code> hợp lệ!',
        theoryApplyHtml: 'Mất 10% thẻ làm <code>M\' = 162</code>, suy ra <code>N = 162 × 150 / 27 = 900</code>.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thẻ không bị rụng nhưng việc bị bắt đợt 1 làm rùa "sợ bẫy" (<i>trap-shy</i>, xác suất bị bắt lại giảm đi so với con chưa từng bị bắt), công thức Lincoln–Petersen chuẩn sẽ ước lượng <b>cao hơn</b> hay <b>thấp hơn</b> kích thước thật? (Đáp: Làm <code>R</code> giảm giả tạo ở mẫu số ⇒ ước lượng <b>cao hơn</b> kích thước thật!).'
      },
      3: {
        howToThinkHtml: 'Bất cứ khi nào gặp 2 cặp số liệu <code>(N, dN/dt)</code> của tăng trưởng Logistic: chia ngay <code>dN/dt</code> cho <code>N</code> để biến đường cong bậc hai thành đường thẳng bậc nhất!',
        theoryApplyHtml: 'Độ dốc <code>Δg / ΔN = −0.12 / 500</code> chỉ thẳng về hoành độ gốc <code>K = 1400</code>.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Với quần thể <i>Daphnia</i> của Bài 3, tốc độ tăng trưởng cực đại <code>(dN/dt)<sub>max</sub></code> của cả bể nuôi bằng bao nhiêu cá thể/ngày? (Đáp: <code>r = 0.336 /ngày, K = 1400 ⇒ rK/4 = 117.6 cá thể/ngày</code> tại <code>N = 700</code>).'
      },
      4: {
        howToThinkHtml: 'Nhớ kiểm tra <code>l₀ = 1</code> và luôn tính <code>lₓ = Nₓ / N₀</code> (so với đoàn hệ gốc lúc mới sinh), sau đó lập 2 cột tổng <code>Σ lₓmₓ</code> và <code>Σ x·lₓmₓ</code>.',
        theoryApplyHtml: 'Phân bố sinh sản thực tế <code>[0.60, 0.80, 0.60]</code> đối xứng hoàn hảo quanh tháng thứ 2 nên <code>G = 2.00 tháng</code>.',
        extensionHtml: '<b>Bài toán mở rộng:</b> Nếu một loài thiên địch mới chỉ ăn thịt cá thể trưởng thành ở tháng thứ 3 làm <code>N₃</code> giảm xuống <code>0</code> (còn tháng 1 và tháng 2 giữ nguyên), quần thể côn trùng này sẽ tăng trưởng, ổn định hay suy giảm theo thời gian? (Đáp: <code>R₀\' = 0.60 + 0.80 + 0 = 1.40 &gt; 1</code> ⇒ Quần thể vẫn tiếp tục tăng trưởng dương dù chậm hơn!).'
      }
    }
  }
};

