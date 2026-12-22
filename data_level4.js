/* ==========================================================================
   SINH HỌC OLYMPIAD STUDIO — CẤP ĐỘ 4 (LỚP 11–12 ĐỘI TUYỂN QUỐC GIA VBO,
   USABO SEMIFINAL & OLYMPIAD SINH HỌC QUỐC TẾ IBO)
   6 Chuyên Đề Đỉnh Cao (401..406) × 4 Bài Toán Nghiên Cứu = 24 Bài Hoàn Chỉnh
   ========================================================================== */

const F4 = (n, d) => `<span class="m-frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;

window.COMPILED_LEVEL_4 = [
  // ==========================================================================
  // CHUYÊN ĐỀ 401: HÓA THẨM MITCHELL, CHUỖI TRUYỀN ELECTRON & CHẤT THÁO GHÉP DNP
  // ==========================================================================
  {
    id: 401,
    grade: 4,
    domain: 'cell',
    curriculumRank: 1,
    traditions: ['us', 'intl'],
    topic: `Chuyên đề 1: Hóa Thẩm Mitchell, Chuỗi Truyền Electron Hô Hấp & Chất Tháo Ghép DNP`,
    shortTitle: `Hóa Thẩm Mitchell, Chuỗi Truyền Electron Hô Hấp & Chất Tháo Ghép DNP`,
    title: `Lực Vận Động Proton Và Biến Thiên Năng Lượng Tự Do Xuyên Màng Trong Ti Thể`,
    exam: `USABO Semifinal & Lehninger Principles of Biochemistry`,
    stars: 4,
    vizId: 'bio_401_atpchemi',
    vizTitle: `Mô Hình Thuyết Hóa Thẩm Mitchell: Gradien H⁺, Rotor F₀F₁-ATP Synthase & Chất Tháo Ghép DNP`,
    vizGuideHtml: `Kéo thanh trượt chênh lệch <code>ΔpH</code> hoặc bật công tắc bổ sung <code>ADP</code>, <code>Oligomycin</code>, <code>2,4-DNP</code> để quan sát dòng proton qua màng trong ti thể và tốc độ tổng hợp ATP.`,
    answerUnit: 'kJ/mol',
    answerTolerance: { value: 20.1885, relTol: 0.008, absTol: 0.08 },
    answerPlaceholder: 'Nhập độ lớn năng lượng tự do |ΔG| (kJ/mol)...',
    acceptedAnswers: ['20.19', '20.2', '20.188'],
    statementHtml: `<p>Ở ti thể tế bào gan động vật có vú đang hô hấp hiếu khí tích cực tại nhiệt độ <code>T = 37 °C</code> (<code>310 K</code>), các phức hệ I, III và IV của chuỗi truyền electron bơm proton <code>H⁺</code> từ chất nền (<i>matrix</i>) ra xoang gian màng, duy trì độ <code>pH</code> chất nền ở mức <code>pH(matrix) = 8.0</code> trong khi xoang gian màng có <code>pH(IMS) = 7.2</code>, đồng thời thiết lập hiệu điện thế xuyên màng trong là <code>Δψ = 160 mV</code> (phía chất nền tích điện âm so với xoang gian màng). Theo phương trình nhiệt động hóa thẩm của Peter Mitchell, biến thiên năng lượng tự do khi <code>1 mol</code> ion <code>H⁺</code> di chuyển xuôi chiều điện hóa từ xoang gian màng trở vào chất nền là <code>ΔG = −F × Δψ − 2.303 × R × T × [pH(matrix) − pH(IMS)]</code>. Lấy hằng số Faraday <code>F = 96.5 kJ/(V·mol)</code> và hằng số khí <code>R = 8.314 × 10⁻³ kJ/(mol·K)</code>.</p><p>Tính độ lớn năng lượng tự do giải phóng <code>|ΔG|</code> (theo đơn vị kJ/mol, làm tròn đến 2 chữ số thập phân) khi <code>1 mol H⁺</code> đi từ xoang gian màng qua kênh <code>F₀</code> vào chất nền ti thể.</p>`,
    hints: [
      `Phương trình lực vận động proton gồm hai thành phần cộng hưởng cùng chiều kéo H⁺ vào chất nền: lực hút tĩnh điện (vì chất nền mang điện âm Δψ = 0.160 V) và lực khuếch tán nồng độ (vì xoang gian màng axit hơn chất nền ΔpH = 0.8 đơn vị).`,
      `Đổi hiệu điện thế màng Δψ = 160 mV sang đơn vị Vôn (0.160 V) trước khi nhân với hằng số Faraday F = 96.5 kJ/(V·mol)!`,
      `Tính riêng thành phần điện F × Δψ và thành phần hóa học 2.303 × R × T × (8.0 − 7.2) ở T = 310 K, rồi cộng hai giá trị dương lại.`
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Khác với lục lạp (nơi màng thylakoid thấm tự do <code>Cl⁻</code> và <code>Mg²⁺</code> nên năng lượng dự trữ chủ yếu dưới dạng <code>ΔpH</code> tới 3 đơn vị), màng trong ti thể hầu như không thấm ion nên phần lớn năng lượng hóa thẩm (khoảng 75%–80%) nằm ở thành phần <b>điện thế màng <code>Δψ</code></b>, còn <code>ΔpH</code> đóng góp khoảng 20%–25%!</p><ol><li><b>Bước mở khóa 1:</b> Thế năng tĩnh điện giải phóng: <code>96.5 × 0.160 = 15.440 kJ/mol</code>.</li><li><b>Bước mở khóa 2:</b> Thế năng chênh lệch nồng độ <code>ΔpH = 0.8</code>: <code>2.303 × 0.008314 × 310 × 0.8 ≈ 4.748 kJ/mol</code> ⇒ Tổng <code>|ΔG| ≈ 20.19 kJ/mol</code>.</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Cộng hai thành phần nhiệt động ★',
        title: 'Tính tách biệt công tĩnh điện và công khuếch tán nồng độ pH',
        bodyHtml: `<p><b>Bước 1 (Tính thành phần năng lượng tĩnh điện):</b> Đổi <code>Δψ = 160 mV = 0.160 V</code>. Khi <code>1 mol H⁺</code> đi từ mặt dương (xoang gian màng) vào mặt âm (chất nền):</p><div class="math-block">|ΔG<sub>điện</sub>| = F × Δψ = 96.5 × 0.160 = 15.440 kJ/mol</div><p><b>Bước 2 (Tính thành phần năng lượng chênh lệch nồng độ ΔpH):</b> Với <code>ΔpH = 8.0 − 7.2 = 0.8</code> và <code>T = 310 K</code>:</p><div class="math-block">|ΔG<sub>hóa</sub>| = 2.303 × 8.314 × 10<sup>−3</sup> × 310 × 0.8 ≈ 5.9356 × 0.8 ≈ 4.7485 kJ/mol</div><p><b>Bước 3 (Tổng hợp năng lượng tự do hóa thẩm):</b> Cả hai lực đều đẩy <code>H⁺</code> vào chất nền nên độ lớn năng lượng giải phóng cộng gộp là:</p><div class="math-block">|ΔG| = 15.440 + 4.7485 = 20.1885 kJ/mol ≈ 20.19 kJ/mol</div><p><b>Bước 4 (Kiểm chứng tương thích ATP):</b> Để phosphoryl hóa <code>1 mol ADP → ATP</code> trong điều kiện tế bào cần khoảng <code>50–55 kJ/mol</code>; với <code>20.19 kJ/mol H⁺</code>, dòng khoảng <code>3–4 H⁺</code> cung cấp vừa đủ năng lượng có dư để tổng hợp và xuất 1 phân tử ATP.</p>`
      },
      {
        tab: 'Cách 2: Quy đổi qua Lực vận động proton Δp (mV)',
        title: 'Tính tổng thế điện hóa tương đương Δp theo mV rồi nhân F',
        bodyHtml: `<p><b>Bước 1 (Tính lực vận động proton PMF theo mV ở 37 °C):</b> Hệ số Nernst ở <code>310 K</code> là <code>(2.303 × R × T) / F = 5.9356 / 96.5 ≈ 0.06151 V = 61.51 mV</code> trên mỗi đơn vị <code>pH</code>. Do đó:</p><div class="math-block">Δp = Δψ + 61.51 × ΔpH = 160 + 61.51 × 0.8 ≈ 209.21 mV = 0.20921 V</div><p><b>Bước 2 (Nhân với hằng số Faraday F):</b> <code>|ΔG| = F × Δp = 96.5 × 0.20921 ≈ 20.19 kJ/mol</code>.</p>`
      }
    ],
    finalAnswerHtml: `Độ lớn năng lượng tự do giải phóng là <code>|ΔG| ≈ 20.19 kJ/mol</code> (tương đương <code>PMF ≈ 209.2 mV</code>).`,
    answerCalcHtml: `<code>96.5 × 0.160 + 2.303 × 0.008314 × 310 × 0.8 = 15.440 + 4.7485 ≈ 20.19 kJ/mol</code>.`,
    answerVerifyHtml: `Tỉ trọng đóng góp: thành phần điện thế chiếm <code>15.44 / 20.19 ≈ 76.5%</code>, thành phần <code>ΔpH</code> chiếm <code>23.5%</code> — đúng chuẩn sinh lý màng trong ti thể.`,
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Hai lỗi thứ nguyên kinh điển ở câu này là: (1) Quên đổi <code>160 mV</code> ra <code>0.160 V</code> làm thành phần điện vọt lên 15 440 kJ/mol; (2) Nhầm dấu giữa hai thành phần (lấy <code>15.44 − 4.75 = 10.69</code>) — hãy nhớ xoang gian màng vừa <b>tích điện dương hơn</b> vừa <b>nhiều H⁺ hơn (pH thấp hơn)</b> chất nền, nên cả lực điện lẫn lực khuếch tán đều cùng đẩy <code>H⁺</code> vào chất nền!</p>`,
    mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Nếu nhỏ thêm chất mang ion kali <b>Valinomycin</b> (cho <code>K⁺</code> đi tự do qua màng trong) thì thành phần <code>Δψ</code> sụp đổ gần về 0; còn nếu nhỏ <b>Nigericin</b> (trao đổi trung hòa điện <code>K⁺/H⁺</code>) thì thành phần <code>ΔpH</code> sụp đổ về 0 — phải phối hợp cả Valinomycin + Nigericin mới xóa sạch toàn bộ <code>20.19 kJ/mol</code> lực vận động proton!</p>`,

    exam2: {
      title: `Cơ Học Cỗ Máy Quay Vòng c₈-Ring Của ATP Synthase Và Số Phân Tử ATP Xuất Bào Tương`,
      exam: `Tuyển Tập Đề Thi IBO & Giải Nobel Hóa Học John Walker`,
      twistSummary: `Tính chính xác số phân tử ATP xuất ra bào tương dựa trên số tiểu đơn vị vòng rotor c₈ của F₀ cộng với chi phí 1 H⁺ đồng vận chuyển Pi và trao đổi ATP⁴⁻/ADP³⁻.`,
      answerUnit: 'ATP',
      answerTolerance: { value: 24, relTol: 0.005, absTol: 0.1 },
      answerPlaceholder: 'Nhập tổng số phân tử ATP xuất ra bào tương...',
      acceptedAnswers: ['24', '24.0'],
      statementHtml: `<p>Ở ti thể động vật có vú, quá trình oxi hóa hoàn toàn mỗi phân tử <code>NADH</code> trong chất nền bởi <code>1/2 O₂</code> qua chuỗi truyền electron bơm được tổng cộng <code>10 H⁺</code> từ chất nền ra xoang gian màng, trong khi mỗi phân tử <code>FADH₂</code> bị oxi hóa bơm được <code>6 H⁺</code>. Nghiên cứu tinh thể học tia X cho thấy rotor màng <code>F₀</code> của phức hệ <code>F₀F₁-ATP synthase</code> động vật có vú được cấu tạo từ một vòng gồm đúng <code>8</code> tiểu đơn vị protein <code>c</code> (<code>c₈-ring</code>): để trục trung tâm <code>γ</code> quay trọn một vòng <code>360°</code> (kích hoạt 3 tiểu đơn vị xúc tác <code>β</code> ở phần đầu <code>F₁</code> tổng hợp được đúng <code>3</code> phân tử <code>ATP</code> trong chất nền), cần đúng <code>8 H⁺</code> đi từ xoang gian màng qua vòng <code>c₈</code> vào chất nền. Ngoài ra, để xuất mỗi <code>1</code> phân tử <code>ATP⁴⁻</code> từ chất nền ra bào tương (đổi lấy <code>1 ADP³⁻</code> qua <i>Adenine Nucleotide Translocase</i> và nhập <code>1 H₂PO₄⁻</code> kèm <code>1 H⁺</code> qua <i>Phosphate Translocator</i>), ti thể phải tiêu tốn thêm đúng <code>1 H⁺</code> từ xoang gian màng.</p><p>Dựa trên cơ chế cơ – hóa trên, hãy tính tổng số phân tử <code>ATP</code> được tổng hợp và xuất ra tới bào tương khi ti thể oxi hóa hoàn toàn <code>7</code> phân tử <code>NADH</code> và <code>3</code> phân tử <code>FADH₂</code>.</p>`,
      hints: [
        `Tính tổng số ion H⁺ được chuỗi truyền electron bơm ra xoang gian màng khi oxi hóa 7 NADH (mỗi phân tử bơm 10 H⁺) và 3 FADH₂ (mỗi phân tử bơm 6 H⁺).`,
        `Tính tổng chi phí H⁺ cho một chu trình trọn vẹn tạo và xuất 3 phân tử ATP ra bào tương: cần 8 H⁺ quay một vòng rotor c₈ cộng thêm 3 × 1 H⁺ để vận chuyển 3 Pi và trao đổi 3 ATP/ADP!`,
        `Vậy cứ 11 H⁺ thì xuất ra bào tương được đúng 3 phân tử ATP (tức 11/3 H⁺ trên mỗi ATP). Lấy tổng số H⁺ bơm ra chia cho 11/3!`
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Vì sao tỉ số <code>P/O</code> hiện đại của sinh học phân tử không phải là số nguyên 3 và 2 như sách cũ thế kỷ XX, mà là số hữu tỉ phụ thuộc loài? Vì sự ghép cặp giữa chuỗi truyền electron và ATP synthase không qua hợp chất hóa học trung gian, mà qua <b>tỉ số truyền bánh răng cơ học</b> của vòng <code>c-ring</code> (8 tiểu đơn vị ở động vật có vú, 10 ở nấm men, 14 ở lục lạp thực vật)!</p><ol><li>Tổng quỹ proton bơm ra: <code>7 × 10 + 3 × 6 = 70 + 18 = 88 H⁺</code>.</li><li>Một chu trình xuất <code>3 ATP</code> tốn <code>8 + 3 = 11 H⁺</code> ⇒ Với <code>88 H⁺</code> quay được đúng <code>88 / 11 = 8</code> vòng tròn, xuất ra <code>8 × 3 = 24 ATP</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính tổng số proton H⁺ được bơm ra xoang gian màng):</b></p><div class="math-block">N<sub>H⁺</sub> = 7 × 10 + 3 × 6 = 70 + 18 = 88 H<sup>+</sup></div><p><b>Bước 2 (Xác định chi phí proton cho mỗi chu kỳ xuất 3 phân tử ATP ra bào tương):</b><br/>• Quay 1 vòng <code>360°</code> của rotor <code>c₈-ring</code> để tổng hợp <code>3 ATP</code> tại chất nền: tốn <code>8 H⁺</code>.<br/>• Đồng vận chuyển <code>3 H₂PO₄⁻</code> vào chất nền và trao đổi điện sinh <code>3 ATP⁴⁻ / 3 ADP³⁻</code> ra bào tương: tốn <code>3 × 1 = 3 H⁺</code>.<br/>⇒ Tổng chi phí là <code>8 + 3 = 11 H⁺</code> cho mỗi <code>3 ATP</code> (hay <code>11/3 ≈ 3.67 H⁺ / 1 ATP</code>).</p><p><b>Bước 3 (Tính tổng số phân tử ATP xuất ra bào tương):</b></p><div class="math-block">N<sub>ATP</sub> = 88 × ${F4('3', '11')} = 8 × 3 = 24 ATP</div>`,
      secondWayHtml: `<p><b>Cách 2 (Tính qua tỉ số P/O chính xác của c₈-ring):</b> Với chi phí <code>11/3 H⁺/ATP</code>, tỉ số <code>P/O</code> lý thuyết cơ học của động vật có vú là <code>10 ÷ (11/3) = 30/11 ≈ 2.727 ATP/NADH</code> và <code>6 ÷ (11/3) = 18/11 ≈ 1.636 ATP/FADH₂</code>. Cộng tổng: <code>7 × (30/11) + 3 × (18/11) = (210 + 54) / 11 = 264 / 11 = 24 ATP</code>.</p>`,
      finalAnswerHtml: `Tổng số phân tử ATP được tổng hợp và xuất ra bào tương là <code>24 phân tử ATP</code>.`,
      answerCalcHtml: `<code>N(H⁺) = 7×10 + 3×6 = 88 H⁺</code>; chi phí <code>(8 + 3)/3 = 11/3 H⁺/ATP</code> ⇒ <code>88 × 3 / 11 = 24 ATP</code>.`,
      answerVerifyHtml: `Kiểm tra số vòng quay trục <code>γ</code>: <code>88 H⁺</code> phân bổ thành <code>64 H⁺</code> quay đúng <code>8</code> vòng rotor <code>c₈</code> (tạo <code>24 ATP</code>) và <code>24 H⁺</code> phục vụ xuất đúng <code>24 ATP</code> đó ra bào tương (<code>64 + 24 = 88</code>).`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Áp máy móc hệ số làm tròn 2.5 và 1.5 hoặc quên 1 H⁺ vận chuyển ATP/Pi</div><p>Nếu thí sinh bỏ qua dữ kiện cấu trúc vòng <code>c₈</code> trong đề mà máy móc lấy hệ số trung bình giáo khoa <code>7 × 2.5 + 3 × 1.5</code> sẽ ra kết quả sai <code>22 ATP</code>; hoặc nếu chỉ chia cho <code>8/3 H⁺/ATP</code> (quên <code>1 H⁺</code> vận chuyển Pi và trao đổi ATP⁴⁻/ADP³⁻ qua màng trong) sẽ ra sai <code>33 ATP</code>!</p>`
    },

    exam3: {
      title: `Phân Tích Đường Ghi Điện Cực Oxy Clark Dưới Tác Động Nối Tiếp Của ADP, Oligomycin Và 2,4-DNP`,
      exam: `USABO Semifinal & Đề Chọn HSG Quốc Gia VBO`,
      twistSummary: `Tích phân lượng O₂ tiêu thụ trong buồng điện cực Clark thể tích 2.0 mL qua 4 chế độ chuyển hóa ti thể khi thêm tuần tự ADP, chất khóa kênh F₀ Oligomycin và chất tháo ghép DNP.`,
      answerUnit: 'nmol',
      answerTolerance: { value: 230, relTol: 0.005, absTol: 1.0 },
      answerPlaceholder: 'Nhập lượng O₂ hòa tan còn lại trong buồng (nmol)...',
      acceptedAnswers: ['230', '230.0'],
      statementHtml: `<p>Đưa dịch huyền phù ti thể nguyên vẹn vào một buồng phản ứng kín hoàn toàn có thể tích <code>V = 2.0 mL</code> gắn điện cực đo oxy hòa tan Clark (trong môi trường đệm đã có dư cơ chất succinate và photphat vô cơ <code>Pi</code>). Ban đầu tại <code>t = 0 phút</code>, tổng lượng oxy hòa tan trong toàn bộ buồng <code>2.0 mL</code> là <code>900 nmol O₂</code>. Thí nghiệm diễn ra qua 4 giai đoạn liên tiếp:</p><p>• <b>Giai đoạn I (từ phút 0 đến phút 2, chưa có ADP):</b> Tốc độ tiêu thụ <code>O₂</code> nền (hô hấp trạng thái 4 do rò rỉ proton tự nhiên) là <code>5.0 nmol O₂/(mL·phút)</code>.<br/>• <b>Giai đoạn II (từ phút 2 đến phút 5, bơm dư ADP vào buồng):</b> Dòng <code>H⁺</code> chảy qua ATP synthase giải tỏa áp lực ngược, đẩy tốc độ tiêu thụ <code>O₂</code> (hô hấp trạng thái 3) lên <code>40.0 nmol O₂/(mL·phút)</code>.<br/>• <b>Giai đoạn III (từ phút 5 đến phút 7, thêm kháng sinh Oligomycin khóa cứng kênh F₀):</b> Tốc độ tiêu thụ <code>O₂</code> sụt ngay về mức nền <code>5.0 nmol O₂/(mL·phút)</code>.<br/>• <b>Giai đoạn IV (từ phút 7 đến phút 10, thêm chất tháo ghép 2,4-dinitrophenol — DNP):</b> <code>DNP</code> khuếch tán mang <code>H⁺</code> xuyên thẳng qua lớp kép photpholipit xóa bỏ gradien proton, khiến chuỗi truyền electron chạy không tải ở tốc độ cực đại <code>65.0 nmol O₂/(mL·phút)</code>.</p><p>Tính tổng lượng <code>O₂</code> hòa tan <b>còn lại trong toàn bộ buồng 2.0 mL</b> tại thời điểm <code>t = 10 phút</code> (theo đơn vị nmol).</p>`,
      hints: [
        `Quan sát thật kỹ đơn vị của tốc độ tiêu thụ oxy: nmol O₂/(mL·phút) là tốc độ tính trên MỖI MILILÍT dịch, trong khi tổng lượng oxy ban đầu 900 nmol được cho trên TOÀN BỘ BUỒNG thể tích V = 2.0 mL!`,
        `Tính lượng O₂ tiêu thụ trên 1 mL dịch trong từng khoảng thời gian: Δt₁ = 2 phút, Δt₂ = 3 phút, Δt₃ = 2 phút, Δt₄ = 3 phút, rồi nhân với thể tích buồng V = 2.0 mL.`,
        `Lấy tổng lượng O₂ ban đầu 900 nmol trừ đi tổng lượng O₂ đã tiêu thụ trong cả 4 giai đoạn.`
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Đường ghi điện cực Clark này là bằng chứng thực nghiệm thuyết phục nhất bác bỏ giả thuyết trung gian hóa học và chứng minh thuyết hóa thẩm Mitchell: dù <code>Oligomycin</code> đã khóa chết hoàn toàn <code>ATP synthase</code> (không tạo thêm phân tử ATP nào!), việc nhỏ <code>2,4-DNP</code> vẫn kích hoạt tiêu thụ <code>O₂</code> vọt lên <code>65.0 nmol/(mL·phút)</code> cao hơn cả khi có ADP — chứng tỏ chuỗi truyền electron chỉ bị kìm hãm bởi <b>áp lực ngược của gradien <code>H⁺</code></b> chứ không gắn cứng trực tiếp với bộ máy tổng hợp ATP!</p><ol><li>Mức tiêu thụ trên <code>1 mL</code> trong 10 phút: <code>5×2 + 40×3 + 5×2 + 65×3 = 10 + 120 + 10 + 195 = 335 nmol/mL</code>.</li><li>Nhân thể tích buồng <code>2.0 mL</code> được <code>670 nmol O₂</code> đã dùng ⇒ Còn lại <code>900 − 670 = 230 nmol O₂</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính lượng O₂ tiêu thụ trên mỗi mL dịch qua 4 giai đoạn):</b><br/>• Giai đoạn I (<code>2 phút</code>): <code>5.0 × 2 = 10.0 nmol/mL</code>.<br/>• Giai đoạn II (<code>3 phút</code>): <code>40.0 × 3 = 120.0 nmol/mL</code>.<br/>• Giai đoạn III (<code>2 phút</code>): <code>5.0 × 2 = 10.0 nmol/mL</code>.<br/>• Giai đoạn IV (<code>3 phút</code>): <code>65.0 × 3 = 195.0 nmol/mL</code>.<br/>Tổng lượng <code>O₂</code> tiêu thụ trên 1 mL dịch là <code>10 + 120 + 10 + 195 = 335.0 nmol/mL</code>.</p><p><b>Bước 2 (Quy đổi sang toàn bộ buồng phản ứng V = 2.0 mL):</b></p><div class="math-block">n<sub>O2,tiêu thụ</sub> = 335.0 nmol/mL × 2.0 mL = 670 nmol</div><p><b>Bước 3 (Tính lượng O₂ hòa tan còn lại tại t = 10 phút):</b></p><div class="math-block">n<sub>O2,còn lại</sub> = 900 − 670 = 230 nmol</div>`,
      secondWayHtml: `<p><b>Cách 2 (Tính theo nồng độ μM trước rồi nhân thể tích sau):</b> Ban đầu nồng độ oxy trong buồng là <code>[O₂]₀ = 900 nmol / 2.0 mL = 450 nmol/mL (450 μM)</code>. Sau 10 phút nồng độ giảm đi <code>335 nmol/mL</code>, còn lại <code>[O₂]₁₀ = 450 − 335 = 115 nmol/mL</code>. Nhân lại với thể tích buồng <code>2.0 mL</code> thu được <code>115 × 2.0 = 230 nmol</code>.</p>`,
      finalAnswerHtml: `Lượng <code>O₂</code> hòa tan còn lại trong buồng 2.0 mL tại phút thứ 10 là <code>230 nmol</code>.`,
      answerCalcHtml: `<code>n(tiêu thụ) = 2.0 × (5×2 + 40×3 + 5×2 + 65×3) = 2.0 × 335 = 670 nmol</code> ⇒ <code>900 − 670 = 230 nmol</code>.`,
      answerVerifyHtml: `Trong suốt 10 phút, dù tiêu thụ tới <code>670 nmol O₂</code>, ATP chỉ thực sự được tổng hợp ở Giai đoạn II (<code>240 nmol O₂</code>); toàn bộ <code>390 nmol O₂</code> ở Giai đoạn IV có mặt DNP đều chuyển hóa 100% thành nhiệt năng!`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Bẫy thứ nguyên thể tích buồng đo (quên nhân V = 2.0 mL)</div><p>Trong đề thực hành Hóa sinh IBO, tốc độ đặc hiệu hầu như luôn cho theo <code>nmol/(mL·phút)</code> hoặc <code>nmol/(mg protein·phút)</code> trong khi tổng lượng chất trong cuvet tính bằng <code>nmol</code>. Quên nhân <code>V = 2.0 mL</code> sẽ dẫn tới con số bẫy <code>900 − 335 = 565 nmol</code>!</p>`
    },

    exam4: {
      title: `Thế Khử Chuẩn ΔE'° Và Hiệu Suất Nhiệt Động Bảo Toàn Năng Lượng Của Chuỗi Hô Hấp`,
      exam: `Tuyển Tập Đề Thi IBO & Hóa Sinh Nhiệt Động Học Lehninger`,
      twistSummary: `Từ hiệu thế oxi hóa khử chuẩn giữa cặp NAD⁺/NADH và O₂/H₂O, xác định biến thiên năng lượng tự do ΔG'° và hiệu suất chuyển hóa sang thế năng gradien 10 H⁺.`,
      answerUnit: '%',
      answerTolerance: { value: 91.2209, relTol: 0.006, absTol: 0.15 },
      answerPlaceholder: 'Nhập hiệu suất bảo toàn năng lượng hóa thẩm (%)...',
      acceptedAnswers: ['91.2', '91.22'],
      statementHtml: `<p>Ở điều kiện chuẩn hóa sinh (<code>pH = 7.0</code>, <code>25 °C</code>), thế khử chuẩn của cặp <code>NAD⁺ / NADH</code> là <code>E'°₁ = −0.320 V</code> và của cặp <code>(1/2 O₂ + 2H⁺) / H₂O</code> là <code>E'°₂ = +0.816 V</code>. Khi <code>1 mol NADH</code> bị oxi hóa hoàn toàn bởi <code>O₂</code> qua chuỗi truyền electron ti thể (trao đổi <code>n = 2 mol electron</code>), độ lớn năng lượng tự do chuẩn giải phóng được xác định bởi công thức điện hóa <code>|ΔG'°| = n × F × ΔE'°</code>, với hằng số Faraday <code>F = 96.5 kJ/(V·mol)</code>. Năng lượng giải phóng từ quá trình truyền <code>2 mol electron</code> này qua các phức hệ I, III và IV được dùng để bơm tổng cộng <code>10 mol H⁺</code> ra xoang gian màng chống lại lực vận động proton có thế năng hóa thẩm là <code>20.0 kJ/mol H⁺</code>.</p><p>Tính <b>hiệu suất bảo toàn năng lượng hóa thẩm</b> (theo đơn vị <code>%</code>, làm tròn đến 1 chữ số thập phân), định nghĩa bằng tỉ số phần trăm giữa tổng thế năng hóa thẩm tích lũy trong <code>10 mol H⁺</code> trên độ lớn năng lượng tự do chuẩn <code>|ΔG'°|</code> của phản ứng oxi hóa <code>1 mol NADH</code>.</p>`,
      hints: [
        `Tính hiệu điện thế oxi hóa khử chuẩn của phản ứng thuận: ΔE'° = E'°(chất nhận e: O₂) − E'°(chất nhường e: NADH) = +0.816 − (−0.320) V.`,
        `Áp dụng |ΔG'°| = n × F × ΔE'° với số electron trao đổi của mỗi phân tử NADH là n = 2 và F = 96.5 kJ/(V·mol).`,
        `Lấy tổng năng lượng lưu giữ trong gradien proton (10 mol × 20.0 kJ/mol = 200.0 kJ) chia cho |ΔG'°| rồi nhân 100%!`
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Nếu tế bào đốt cháy trực tiếp <code>NADH</code> bằng <code>O₂</code> trong một bước duy nhất, khối năng lượng khổng lồ gần <code>220 kJ/mol</code> sẽ bùng phát thành nhiệt thiêu hủy tế bào! Việc chia nhỏ dòng electron qua hàng chục tâm sắt–lưu huỳnh, flavin, ubiquinone và các nhân heme giúp ti thể "thu hoạch" từng bậc năng lượng với hiệu suất chuyển đổi sơ cấp đáng kinh ngạc trên 90%!</p><ol><li>Độ chênh thế khử: <code>ΔE'° = 0.816 − (−0.320) = 1.136 V</code>.</li><li>Năng lượng giải phóng chuẩn: <code>|ΔG'°| = 2 × 96.5 × 1.136 = 219.248 kJ/mol</code> ⇒ Hiệu suất bơm <code>10 H⁺</code> (<code>200 kJ</code>) đạt <code>200 / 219.248 ≈ 91.2%</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính hiệu thế khử chuẩn ΔE'° và năng lượng tự do chuẩn |ΔG'°|):</b><br/>Phản ứng truyền <code>n = 2</code> electron từ <code>NADH</code> (<code>E'°₁ = −0.320 V</code>) tới <code>1/2 O₂</code> (<code>E'°₂ = +0.816 V</code>) có:</p><div class="math-block">ΔE'° = +0.816 − (−0.320) = +1.136 V</div><div class="math-block">|ΔG'°| = n × F × ΔE'° = 2 × 96.5 × 1.136 = 219.248 kJ/mol</div><p><b>Bước 2 (Tính tổng năng lượng hóa thẩm tích lũy trong gradien proton):</b></p><div class="math-block">E<sub>PMF</sub> = 10 mol H<sup>+</sup> × 20.0 kJ/mol H<sup>+</sup> = 200.0 kJ</div><p><b>Bước 3 (Tính hiệu suất bảo toàn năng lượng hóa thẩm η):</b></p><div class="math-block">η = ${F4('200.0', '219.248')} × 100% ≈ 91.22% ≈ 91.2%</div>`,
      secondWayHtml: `<p><b>Cách 2 (So sánh trực tiếp trên thang điện thế Volt không cần nhân F):</b> Bơm <code>10 H⁺</code> chống lại thế năng <code>20.0 kJ/mol</code> (ứng với lực vận động proton <code>Δp = 20.0 / 96.5 V</code>) bằng dòng <code>2 electron</code> đòi hỏi một hiệu điện thế tối thiểu là <code>ΔE<sub>cần</sub> = (10 / 2) × (20.0 / 96.5) = 100 / 96.5 ≈ 1.03627 V</code>. Chia cho hiệu điện thế cung cấp <code>ΔE'° = 1.136 V</code> thu ngay <code>η = (1.03627 / 1.136) × 100% ≈ 91.2%</code>!</p>`,
      finalAnswerHtml: `Hiệu suất bảo toàn năng lượng hóa thẩm của chuỗi truyền electron là <code>91.2%</code>.`,
      answerCalcHtml: `<code>|ΔG'°| = 2 × 96.5 × (0.816 + 0.320) = 219.248 kJ/mol</code> ⇒ <code>η = (200.0 / 219.248) × 100% ≈ 91.2%</code>.`,
      answerVerifyHtml: `Phần năng lượng chênh lệch còn lại <code>219.25 − 200.0 = 19.25 kJ/mol (&gt; 0)</code> đảm bảo biến thiên năng lượng tự do tổng cộng của quá trình truyền e kèm bơm proton vẫn âm (<code>−19.25 kJ/mol</code>), giữ cho chuỗi hô hấp chạy một chiều không đảo ngược.`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Quên hệ số n = 2 electron của NADH hoặc cộng sai dấu thế khử âm</div><p>Hai lỗi làm mất điểm đáng tiếc nhất: (1) Lấy <code>0.816 − 0.320 = 0.496 V</code> thay vì <code>0.816 − (−0.320) = 1.136 V</code>; (2) Quên rằng mỗi phân tử <code>NADH</code> mang một cặp điện tử (<code>n = 2</code> trong ion hiđrua <code>H⁻</code>) nên chỉ lấy <code>n = 1</code> làm <code>|ΔG'°|</code> bị giảm mất một nửa!</p>`
    }
  },

  // ==========================================================================
  // CHUYÊN ĐỀ 402: KHUẾCH ĐẠI PCR, BẢN ĐỒ ENZYME GIỚI HẠN & ĐIỆN DI GEL AGAROSE
  // ==========================================================================
  {
    id: 402,
    grade: 4,
    domain: 'mol',
    curriculumRank: 2,
    traditions: ['us', 'uk_eu', 'intl'],
    topic: `Chuyên đề 2: Khuếch Đại PCR Theo Chu Kỳ, Bản Đồ Cắt Enzyme Giới Hạn & Điện Di Gel Agarose`,
    shortTitle: `Khuếch Đại PCR, Bản Đồ Cắt Enzyme Giới Hạn & Điện Di Gel Agarose`,
    title: `Động Học PCR: Số Phân Tử ADN Mạch Đôi Đúng Kích Thước Đích Từ Khuôn Hệ Gen Dài`,
    exam: `USABO Open & Tuyển Tập Sinh Học Phân Tử IBO`,
    stars: 4,
    vizId: 'bio_402_pcrgel',
    vizTitle: `Phòng Thí Nghiệm Chu Kỳ Nhiệt PCR, Bản Đồ Cắt Plasmid & Điện Di Gel Agarose Đa Làn`,
    vizGuideHtml: `Kéo thanh trượt số chu kỳ <code>n</code> (hoặc bật/tắt các tổ hợp enzyme cắt giới hạn trên bản đồ vòng tròn) để theo dõi sự tích lũy băng ADN đích trên bản gel agarose.`,
    answerUnit: 'phân tử',
    answerTolerance: { value: 5020, relTol: 0.001, absTol: 0.5 },
    answerPlaceholder: 'Nhập số phân tử ADN mạch đôi dài đúng 600 bp...',
    acceptedAnswers: ['5020'],
    statementHtml: `<p>Thực hiện một phản ứng chuỗi trùng hợp (<code>PCR</code>) khởi đầu từ đúng <code>5</code> phân tử ADN hệ gen mạch đôi sợi rất dài (mỗi phân tử dài hàng triệu cặp base và chỉ chứa duy nhất <code>1</code> bản sao vùng trình tự mục tiêu dài <code>600 bp</code> được giới hạn ở hai đầu bởi vị trí bắt cặp của mồi xuôi và mồi ngược). Giả sử trong suốt <code>10</code> chu kỳ biến tính – bắt cặp – kéo dài đầu tiên, hiệu suất nhân bản của enzyme <i>Taq polymerase</i> ở mọi chu kỳ đều đạt lý tưởng <code>100%</code> và không có sản phẩm bắt cặp nhầm.</p><p>Tính số lượng phân tử ADN mạch đôi có chiều dài <b>đúng bằng 600 bp</b> (hai đầu của cả hai mạch đơn đều kết thúc khít tại ranh giới hai mồi, không còn đoạn đuôi thừa kéo dài quá đích) có mặt trong ống nghiệm ngay sau khi hoàn tất chu kỳ thứ <code>10</code>.</p>`,
    hints: [
      `Xét riêng cho 1 phân tử ADN hệ gen mạch đôi sợi dài ban đầu: sau n chu kỳ hiệu suất 100%, tổng số phân tử ADN mạch đôi là 2ⁿ, NHƯNG không phải tất cả đều có chiều dài đúng 600 bp!`,
      `Hai mạch gốc dài vô hạn ban đầu luôn tồn tại nguyên vẹn; ở mỗi chu kỳ k (từ 1 đến n), hai mạch gốc này lại làm khuôn sinh ra thêm đúng 2 mạch "dài một đầu" (một đầu chặn bởi mồi, đầu kia kéo dài vượt quá 600 bp)!`,
      `Do đó từ 1 phân tử khuôn dài, luôn có 2 (chứa mạch gốc) + 2(n − 1) (chứa mạch dài một đầu) = 2n phân tử mạch đôi chưa đúng kích thước 600 bp! Áp dụng công thức N₀ × (2ⁿ − 2n) với N₀ = 5 và n = 10.`
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Ở chu kỳ 1, mồi gắn lên mạch gốc dài tạo ra mạch "trung gian" (bị chặn ở đầu 5' bởi mồi nhưng đầu 3' chạy tuốt ra xa). Ở chu kỳ 2, mồi ngược gắn lên mạch trung gian mới lần đầu tiên tạo được mạch đơn dài đúng 600 nu, nhưng bản thân mạch đơn 600 nu này vẫn đang bắt cặp với mạch trung gian dài! Phải đến <b>chu kỳ 3</b> mới xuất hiện <code>2³ − 2(3) = 2</code> phân tử mạch đôi đầu tiên có cả hai mạch cùng dài đúng <code>600 bp</code>!</p><ol><li><b>Bước mở khóa 1:</b> Với mỗi phân tử khuôn dài sau <code>n = 10</code> chu kỳ: tổng số phân tử mạch đôi là <code>2¹⁰ = 1024</code>, trừ đi <code>2 × 10 = 20</code> phân tử mang ít nhất một mạch dài vượt đích, còn lại <code>1004</code> phân tử đúng <code>600 bp</code>.</li><li><b>Bước mở khóa 2:</b> Nhân với <code>5</code> phân tử khuôn hệ gen ban đầu: <code>5 × 1004 = 5020 phân tử</code>.</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Quy nạp cấu trúc mạch 2ⁿ − 2n ★',
        title: 'Trừ số phân tử chứa mạch khuôn gốc và mạch trung gian kéo dài quá đích',
        bodyHtml: `<p><b>Bước 1 (Theo dõi các loại mạch đơn từ 1 phân tử ADN hệ gen mạch đôi ban đầu):</b><br/>• Sau <code>n</code> chu kỳ nhân đôi hoàn toàn, tổng số phân tử ADN mạch đôi tạo ra từ 1 bản khuôn là <code>2<sup>n</sup></code>.<br/>• Hai mạch đơn hệ gen dài ban đầu không bao giờ bị mất đi (luôn nằm trong <code>2</code> phân tử mạch đôi).<br/>• Trong suốt <code>n</code> chu kỳ, mỗi chu kỳ hai mạch gốc này làm khuôn tổng hợp ra <code>2</code> mạch "trung gian dài một đầu". Mạch trung gian sinh ra ở chu kỳ thứ <code>n</code> đang gắn luôn với mạch gốc, còn <code>2(n − 1)</code> mạch trung gian sinh ra từ các chu kỳ <code>1..(n − 1)</code> hiện đang bắt cặp với các mạch ngắn 600 nu (tạo thành các phân tử lai có đuôi đơn thừa dài quá 600 bp).</p><p><b>Bước 2 (Thiết lập công thức số phân tử mạch đôi đúng kích thước 600 bp cho 1 bản khuôn):</b></p><div class="math-block">N<sub>1 khuôn</sub>(n) = 2<sup>n</sup> − [2 + 2(n − 1)] = 2<sup>n</sup> − 2n</div><p>Kiểm tra mốc nhỏ: <code>n = 1 → 0</code>; <code>n = 2 → 0</code>; <code>n = 3 → 8 − 6 = 2</code> phân tử (khớp sơ đồ PCR chuẩn!).</p><p><b>Bước 3 (Thay n = 10 và nhân với N₀ = 5 bản khuôn ban đầu):</b></p><div class="math-block">N<sub>target</sub> = 5 × (2<sup>10</sup> − 2 × 10) = 5 × (1024 − 20) = 5 × 1004 = 5020 phân tử</div>`
      },
      {
        tab: 'Cách 2: Đếm tổng số mạch đơn 600 nu',
        title: 'Cộng cấp số nhân số mạch đơn đúng kích thước 600 nu rồi ghép đôi',
        bodyHtml: `<p><b>Bước 1 (Đếm tổng số mạch đơn dài đúng 600 nu sau 10 chu kỳ từ 1 bản khuôn):</b> Tổng số mạch đơn mọi loại là <code>2 × 2¹⁰ = 2048</code> mạch; trừ đi <code>2</code> mạch gốc dài và <code>2 × 10 = 20</code> mạch trung gian dài một đầu, còn lại <code>2048 − 22 = 2026</code> mạch đơn dài đúng 600 nu.</p><p><b>Bước 2 (Trừ các mạch ngắn đang bận bắt cặp với mạch trung gian dài):</b> Có đúng <code>2 × (10 − 1) = 18</code> mạch ngắn 600 nu đang nằm bắt cặp với 18 mạch trung gian sinh ra từ chu kỳ 1..9. Vậy số mạch ngắn 600 nu bắt cặp khít với nhau là <code>2026 − 18 = 2008</code> mạch đơn, tức <code>2008 / 2 = 1004</code> phân tử mạch đôi. Nhân <code>5</code> bản khuôn ban đầu được <code>5 × 1004 = 5020 phân tử</code>.</p>`
      }
    ],
    finalAnswerHtml: `Sau 10 chu kỳ PCR, có đúng <code>5020 phân tử</code> ADN mạch đôi dài chính xác <code>600 bp</code>.`,
    answerCalcHtml: `<code>N = 5 × (2¹⁰ − 2 × 10) = 5 × (1024 − 20) = 5020 phân tử</code>.`,
    answerVerifyHtml: `Trong <code>5 × 1024 = 5120</code> phân tử mạch đôi tổng cộng, có <code>5020</code> phân tử đúng 600 bp (98.05%), <code>10</code> phân tử chứa mạch hệ gen gốc và <code>90</code> phân tử lai chứa mạch trung gian dài một đầu.`,
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Ba đáp số bẫy xuất hiện nhiều nhất trong bài thi USABO là: (1) <code>5 × 2¹⁰ = 5120</code> (nhầm với trường hợp khuôn ban đầu vốn đã là đoạn ngắn cắt sẵn đúng bằng 600 bp!); (2) <code>5 × (2¹⁰ − 2) = 5110</code> (chỉ trừ 2 mạch gốc mà quên <code>2(n − 1)</code> mạch trung gian dài một đầu sinh ra qua từng chu kỳ!); (3) <code>1004</code> (quên nhân <code>N₀ = 5</code> phân tử khuôn ban đầu).</p>`,
    mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Nếu đề bài khởi đầu từ một đoạn <b>amplicon tinh sạch đã dài sẵn đúng 600 bp</b> từ đầu (hai đầu trùng khít 2 mồi), khi đó không hề sinh ra mạch dài quá đích và số phân tử 600 bp sau <code>n</code> chu kỳ sẽ là trọn vẹn <code>N₀ × 2ⁿ</code>!</p>`,

    exam2: {
      title: `Dựng Bản Đồ Cắt Ba Enzyme Giới Hạn Trên Plasmid Vòng Từ Dữ Liệu Điện Di Gel`,
      exam: `USABO Semifinal & Phòng Thi Thực Hành Phân Tử IBO`,
      twistSummary: `Tái tạo cấu trúc hình học vòng tròn của plasmid 12.0 kb từ tổ hợp cắt đơn và cắt kép ba enzyme EcoRI, BamHI, HindIII để định vị khoảng cách ngắn nhất H–BamHI.`,
      answerUnit: 'kb',
      answerTolerance: { value: 2.3, relTol: 0.005, absTol: 0.02 },
      answerPlaceholder: 'Nhập khoảng cách ngắn nhất HindIII – BamHI (kb)...',
      acceptedAnswers: ['2.3', '2.30'],
      statementHtml: `<p>Một plasmid tái tổ hợp dạng <b>vòng khép kín</b> được xử lý cắt hoàn toàn bằng các enzyme giới hạn <code>EcoRI</code>, <code>BamHI</code> và <code>HindIII</code> theo từng phản ứng cắt đơn và cắt kép, sau đó điện di trên gel agarose đối chiếu thang chuẩn kích thước thu được kết quả các vạch băng ADN như sau:</p><p>• <b>Làn 1 (chỉ cắt bằng <code>EcoRI</code>):</b> <code>2</code> băng có kích thước <code>8.0 kb</code> và <code>4.0 kb</code>.<br/>• <b>Làn 2 (chỉ cắt bằng <code>BamHI</code>):</b> <code>2</code> băng có kích thước <code>6.3 kb</code> và <code>5.7 kb</code>.<br/>• <b>Làn 3 (cắt kép <code>EcoRI + BamHI</code>):</b> <code>4</code> băng có kích thước <code>4.5 kb</code>, <code>3.5 kb</code>, <code>2.2 kb</code> và <code>1.8 kb</code>.<br/>• <b>Làn 4 (cắt kép <code>EcoRI + HindIII</code>):</b> <code>3</code> băng có kích thước <code>6.8 kb</code>, <code>4.0 kb</code> và <code>1.2 kb</code>.<br/>• <b>Ghi nhận bổ sung ở phản ứng cắt kép <code>BamHI + HindIII</code>:</b> băng <code>6.3 kb</code> của <code>BamHI</code> vẫn giữ nguyên vẹn không bị cắt nhỏ (trong khi băng <code>5.7 kb</code> bị cắt thành hai băng nhỏ hơn).</p><p>Tính khoảng cách ngắn nhất dọc theo vòng plasmid giữa vị trí cắt duy nhất của <code>HindIII</code> và vị trí cắt <code>BamHI</code> nằm gần nó nhất (theo đơn vị <code>kb</code>).</p>`,
      hints: [
        `Tổng kích thước các băng ở mỗi làn đều bằng 12.0 kb! Vì plasmid dạng VÒNG, cắt đơn EcoRI ra 2 băng chứng tỏ có 2 điểm cắt EcoRI (E₁, E₂); cắt đơn BamHI ra 2 băng chứng tỏ có 2 điểm cắt BamHI (B₁, B₂).`,
        `Ghép các mảnh của Làn 3 (4.5; 3.5; 2.2; 1.8) để tái tạo Làn 1 (8.0 = 4.5 + 3.5; 4.0 = 2.2 + 1.8) và Làn 2 (6.3 = 4.5 + 1.8; 5.7 = 3.5 + 2.2)! Từ đó xác định thứ tự vòng tròn của E₁, B₁, E₂, B₂.`,
        `Từ Làn 4 (EcoRI + HindIII ra 6.8; 4.0; 1.2): có đúng 1 điểm HindIII nằm trong cung 8.0 kb (= 3.5 + 4.5), cách một điểm EcoRI đúng 1.2 kb. Dùng dữ kiện băng 6.3 kb (= 4.5 + 1.8) không chứa điểm HindIII để biết HindIII nằm trên đoạn 3.5 kb!`
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Lập bản đồ cắt enzyme giới hạn giống như trò chơi ghép các cung tròn chồng lấn: mỗi băng ở làn cắt đơn là tổng của một số đoạn liên tiếp ở làn cắt kép!</p><ol><li>Bốn đoạn cơ sở của <code>EcoRI + BamHI</code> xếp quanh vòng <code>12.0 kb</code> theo trật tự duy nhất: <code>E₁ —[1.8]— B₁ —[2.2]— E₂ —[3.5]— B₂ —[4.5]— E₁</code> (kiểm tra: <code>B₁→E₂→B₂ = 2.2 + 3.5 = 5.7 kb</code>; <code>B₂→E₁→B₁ = 4.5 + 1.8 = 6.3 kb</code>!).</li><li>Điểm <code>H</code> (<code>HindIII</code>) cắt cung <code>8.0 kb</code> (<code>E₂→B₂→E₁</code>) tại vị trí cách <code>1.2 kb</code> so với đầu mút, và vì cung <code>6.3 kb</code> (chứa đoạn <code>4.5 kb</code>) không bị <code>H</code> cắt nên <code>H</code> bắt buộc nằm trên đoạn <code>E₂—[3.5]—B₂</code>, cách <code>E₂</code> <code>1.2 kb</code> ⇒ Cách <code>B₂</code> đúng <code>3.5 − 1.2 = 2.3 kb</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Dựng khung vòng tròn 12.0 kb của EcoRI và BamHI từ Làn 1, 2, 3):</b><br/>• Làn 1 có <code>8.0 + 4.0 = 12.0 kb</code>; đối chiếu Làn 3 thấy duy nhất cách phân tách <code>4.0 = 1.8 + 2.2</code> (chứa điểm <code>B₁</code>) và <code>8.0 = 3.5 + 4.5</code> (chứa điểm <code>B₂</code>).<br/>• Làn 2 có <code>6.3 + 5.7 = 12.0 kb</code>; đối chiếu Làn 3 thấy duy nhất <code>6.3 = 4.5 + 1.8</code> và <code>5.7 = 2.2 + 3.5</code>.<br/>⇒ Trật tự nối tiếp quanh vòng plasmid là: <code>E₁ —(1.8 kb)— B₁ —(2.2 kb)— E₂ —(3.5 kb)— B₂ —(4.5 kb)— E₁</code>.</p><p><b>Bước 2 (Định vị điểm cắt HindIII duy nhất H từ Làn 4 và phản ứng BamHI + HindIII):</b><br/>• Ở Làn 4 (<code>EcoRI + HindIII</code>), băng <code>4.0 kb</code> giữ nguyên còn băng <code>8.0 kb</code> bị cắt thành <code>6.8 kb + 1.2 kb</code> ⇒ Có duy nhất 1 điểm <code>H</code> nằm trên cung <code>8.0 kb</code> (gồm đoạn <code>3.5 kb</code> + đoạn <code>4.5 kb</code>), cách <code>E₂</code> hoặc cách <code>E₁</code> một khoảng <code>1.2 kb</code>.<br/>• Vì ở phản ứng <code>BamHI + HindIII</code> băng <code>6.3 kb</code> (tức cung <code>B₂ — 4.5 kb — E₁ — 1.8 kb — B₁</code>) còn nguyên vẹn, điểm <code>H</code> không thể nằm trên đoạn <code>4.5 kb</code> mà bắt buộc nằm trên đoạn <code>E₂ —(3.5 kb)— B₂</code>, cách <code>E₂</code> một khoảng <code>1.2 kb</code>.</p><p><b>Bước 3 (Tính khoảng cách từ H đến hai điểm BamHI):</b><br/>• Khoảng cách từ <code>H</code> tới <code>B₂</code>: <code>3.5 − 1.2 = 2.3 kb</code>.<br/>• Khoảng cách từ <code>H</code> tới <code>B₁</code> (qua <code>E₂</code>): <code>1.2 + 2.2 = 3.4 kb</code>.<br/>Vậy khoảng cách ngắn nhất từ <code>HindIII</code> tới điểm <code>BamHI</code> gần nhất là <code>2.3 kb</code>.</p>`,
      secondWayHtml: `<p><b>Cách 2 (Dự đoán trực tiếp các băng của Làn BamHI + HindIII):</b> Trên cung <code>5.7 kb</code> của <code>BamHI</code> (<code>B₁ — 2.2 — E₂ — 3.5 — B₂</code>), vì <code>H</code> nằm cách <code>E₂</code> <code>1.2 kb</code> về phía <code>B₂</code> nên <code>H</code> chia cung <code>5.7 kb</code> thành hai đoạn: đoạn <code>B₁→E₂→H = 2.2 + 1.2 = 3.4 kb</code> và đoạn <code>H→B₂ = 5.7 − 3.4 = 2.3 kb</code>. Đoạn nhỏ hơn <code>2.3 kb</code> chính là khoảng cách ngắn nhất từ <code>H</code> đến một vị trí <code>BamHI</code>!</p>`,
      finalAnswerHtml: `Khoảng cách ngắn nhất dọc theo vòng plasmid từ vị trí cắt <code>HindIII</code> đến vị trí cắt <code>BamHI</code> gần nhất là <code>2.3 kb</code>.`,
      answerCalcHtml: `Đoạn <code>E₂–B₂ = 3.5 kb</code>, khoảng cách <code>E₂–H = 1.2 kb</code> ⇒ <code>H–B₂ = 3.5 − 1.2 = 2.3 kb</code>.`,
      answerVerifyHtml: `Kiểm tra tổng 5 đoạn cắt ba đồng thời (<code>EcoRI + BamHI + HindIII</code>): <code>1.8 + 2.2 + 1.2 + 2.3 + 4.5 = 12.0 kb</code>, khớp 100% với mọi làn cắt đơn và cắt kép.`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Đặt nhầm điểm HindIII sang đầu E₁ hoặc quên plasmid khép vòng</div><p>Nếu không dùng dữ kiện "băng 6.3 kb của BamHI không bị cắt" mà đặt nhầm điểm <code>H</code> cách <code>E₁</code> <code>1.2 kb</code> trên đoạn <code>4.5 kb</code>, thí sinh sẽ tính ra hai khoảng cách sai là <code>4.5 − 1.2 = 3.3 kb</code> và <code>1.2 + 1.8 = 3.0 kb</code>! Ngoài ra nếu tưởng plasmid là sợi ADN thẳng (2 điểm cắt tạo 3 băng thay vì 2 băng) sẽ không thể dựng được bản đồ.</p>`
    },

    exam3: {
      title: `Định Lượng Tải Lượng Bản Sao Virus Bằng Đường Chuẩn RT-qPCR Với Hiệu Suất Thực Tế`,
      exam: `Tuyển Tập Đề Thi IBO & Chẩn Đoán Phân Tử Hiện Đại`,
      twistSummary: `Nội suy logarit trên đường chuẩn chu kỳ ngưỡng Ct của hai mẫu đối chứng khi hiệu suất nhân bản thực tế mỗi chu kỳ E nhỏ hơn 100%.`,
      answerUnit: 'nghìn bản sao',
      answerTolerance: { value: 400, relTol: 0.008, absTol: 2.0 },
      answerPlaceholder: 'Nhập số bản sao cADN ban đầu (nghìn bản sao)...',
      acceptedAnswers: ['400', '400.0'],
      statementHtml: `<p>Trong kỹ thuật PCR định lượng thời gian thực (<code>RT-qPCR</code>), lượng sản phẩm ADN tích lũy tại chu kỳ ngưỡng <code>Ct</code> (thời điểm tín hiệu huỳnh quang của các giếng chạm cùng một mức ngưỡng phát hiện cố định <code>N(ngưỡng)</code> trong pha nhân bản mũ) tuân theo quy luật <code>N(ngưỡng) = N₀ × (1 + E)<sup>Ct</sup></code>, trong đó <code>N₀</code> là số bản sao cADN khuôn ban đầu và <code>E</code> là hiệu suất nhân bản thực tế mỗi chu kỳ (<code>0 &lt; E ≤ 1</code>, hằng định giữa các giếng trên cùng đĩa phản ứng). Chạy đồng thời trên cùng một đĩa 96 giếng gồm hai mẫu chuẩn đối chứng và mẫu bệnh phẩm <code>X</code> thu được các giá trị chu kỳ ngưỡng sau:</p><p>• <b>Mẫu chuẩn A</b> có <code>N₀(A) = 6 400 000 bản sao</code> (<code>6.4 × 10⁶</code>): chạm ngưỡng tại <code>Ct(A) = 16.0</code>.<br/>• <b>Mẫu chuẩn B</b> có <code>N₀(B) = 100 000 bản sao</code> (<code>1.0 × 10⁵</code>): chạm ngưỡng tại <code>Ct(B) = 22.6</code>.<br/>• <b>Mẫu bệnh phẩm X</b> chưa biết tải lượng ban đầu: chạm ngưỡng tại <code>Ct(X) = 20.4</code>.</p><p>Tính số bản sao cADN ban đầu <code>N₀(X)</code> có trong mẫu bệnh phẩm <code>X</code> (theo đơn vị <b>nghìn bản sao</b>, tức <code>× 10³ bản sao</code>).</p>`,
      hints: [
        `Tuyệt đối không được tự ý lấy 1 + E = 2 (hiệu suất 100%)! Hãy dùng hai mẫu chuẩn A và B để tìm quy luật thực tế của đĩa phản ứng: N₀(A) / N₀(B) = 6 400 000 / 100 000 = 64 = 2⁶ ứng với độ chênh ΔCt = 22.6 − 16.0 = 6.6 chu kỳ!`,
        `Từ (1 + E)⁶·⁶ = 2⁶ suy ra cứ mỗi 1.1 chu kỳ tăng thêm thì nồng độ ban đầu nhỏ hơn đúng 2 lần (tức (1 + E)¹·¹ = 2)!`,
        `Tính độ chênh Ct giữa mẫu X và mẫu chuẩn A: 20.4 − 16.0 = 4.4 chu kỳ = 4 × 1.1 chu kỳ, suy ra ngay tỉ số N₀(A) / N₀(X) = 2⁴ = 16!`
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Trong mẫu bệnh phẩm lâm sàng luôn có vết chất ức chế hoặc giới hạn khuếch tán mồi khiến hiệu suất thực tế <code>E</code> thường nằm quanh <code>85%–95%</code> (ở bài này <code>1 + E = 2<sup>1/1.1</sup> ≈ 1.878 ⇒ E ≈ 87.8%</code>). Vì vậy mọi xét nghiệm qPCR chuẩn quốc tế đều bắt buộc dựng <b>đường chuẩn tuyến tính <code>Ct</code> theo <code>log(N₀)</code></b> ngay trên cùng đĩa chạy!</p><ol><li>Mốc <code>A → B</code>: giảm <code>64 = 2⁶</code> lần làm <code>Ct</code> trễ thêm <code>6.6</code> chu kỳ ⇒ Mỗi bậc pha loãng đôi (<code>÷2</code>) làm tăng <code>Ct</code> đúng <code>6.6 / 6 = 1.1</code> chu kỳ!</li><li>Mẫu <code>X</code> trễ hơn Mẫu <code>A</code> đúng <code>20.4 − 16.0 = 4.4 = 4 × 1.1</code> chu kỳ ⇒ <code>N₀(X) = 6400 nghìn / 2⁴ = 6400 / 16 = 400 nghìn bản sao</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Xác định hệ số khuếch đại từ hai mẫu chuẩn A và B):</b><br/>Vì cả ba giếng đều chạm cùng mức huỳnh quang ngưỡng <code>N<sub>th</sub></code>:</p><div class="math-block">${F4('N<sub>0</sub>(A)', 'N<sub>0</sub>(B)')} = (1 + E)<sup>Ct(B) − Ct(A)</sup> ⇒ ${F4('6.4 × 10<sup>6</sup>', '1.0 × 10<sup>5</sup>')} = 64 = (1 + E)<sup>22.6 − 16.0</sup> = (1 + E)<sup>6.6</sup></div><p>Vì <code>64 = 2⁶</code>, lấy căn bậc 6 hai vế suy ra <code>(1 + E)<sup>1.1</sup> = 2</code> (hiệu suất thực tế <code>E ≈ 87.8%</code>).</p><p><b>Bước 2 (Nội suy tải lượng mẫu bệnh phẩm X tại Ct(X) = 20.4):</b><br/>So sánh giếng <code>X</code> với giếng chuẩn <code>A</code> (<code>ΔCt = 20.4 − 16.0 = 4.4 = 4 × 1.1</code> chu kỳ):</p><div class="math-block">${F4('N<sub>0</sub>(A)', 'N<sub>0</sub>(X)')} = (1 + E)<sup>4.4</sup> = [(1 + E)<sup>1.1</sup>]<sup>4</sup> = 2<sup>4</sup> = 16</div><p><b>Bước 3 (Quy đổi sang đơn vị nghìn bản sao):</b></p><div class="math-block">N<sub>0</sub>(X) = ${F4('6400 nghìn bản sao', '16')} = 400 nghìn bản sao</div>`,
      secondWayHtml: `<p><b>Cách 2 (Phương trình đường chuẩn tuyến tính Ct = a − b·log₂ N₀):</b> Gọi <code>x = log₂(N₀ / 10⁵)</code>. Tại mẫu B (<code>x = 0</code>) có <code>Ct = 22.6</code>; tại mẫu A (<code>x = log₂ 64 = 6</code>) có <code>Ct = 16.0</code> ⇒ Phương trình đường chuẩn là <code>Ct = 22.6 − 1.1 x</code>. Thay <code>Ct(X) = 20.4</code> được <code>1.1 x = 2.2 ⇒ x = 2</code> ⇒ <code>N₀(X) = 2² × 10⁵ = 4.0 × 10⁵ = 400 nghìn bản sao</code>.</p>`,
      finalAnswerHtml: `Tải lượng cADN ban đầu trong mẫu bệnh phẩm X là <code>400 nghìn bản sao</code> (<code>4.0 × 10⁵ bản sao</code>).`,
      answerCalcHtml: `(1 + E)<sup>6.6</sup> = 64 ⇒ (1 + E)<sup>4.4</sup> = 64<sup>2/3</sup> = 16 ⇒ <code>N₀(X) = 6400 / 16 = 400 nghìn bản sao</code>.`,
      answerVerifyHtml: `Kiểm tra từ phía Mẫu chuẩn B: <code>Ct(B) − Ct(X) = 22.6 − 20.4 = 2.2 = 2 × 1.1</code> chu kỳ ⇒ <code>N₀(X) = N₀(B) × 2² = 100 × 4 = 400 nghìn bản sao</code> (khớp từ cả hai đầu!).`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Mặc định hiệu suất lý tưởng 2<sup>ΔCt</sup> hoặc nhầm chiều Ct cao = tải lượng cao</div><p>Hai lỗi phổ biến nhất: (1) Bỏ qua Mẫu chuẩn B và tính thẳng <code>6400 / 2⁴·⁴ ≈ 303 nghìn</code> (sai vì hiệu suất thực tế là 87.8% chứ không phải 100%!); (2) Nhầm chiều nghịch biến của <code>Ct</code> (<code>Ct</code> càng lớn nghĩa là mẫu ban đầu càng ÍT virus nên phải nhân nhiều chu kỳ hơn mới chạm ngưỡng!).</p>`
    },

    exam4: {
      title: `Định Lượng Mật Độ Huỳnh Quang SYBR Green Trên Mẫu Gộp Sàng Lọc Sơ Sinh PCR–RFLP`,
      exam: `Phòng Thi Thực Hành Tin Sinh – Phân Tử IBO`,
      twistSummary: `Giải mã tỉ số cường độ sáng huỳnh quang (tỉ lệ với tích số phân tử × chiều dài cặp base bp) trên băng điện di PCR–RFLP của mẫu ADN gộp 50 trẻ sơ sinh.`,
      answerUnit: 'trẻ',
      answerTolerance: { value: 12, relTol: 0.001, absTol: 0.1 },
      answerPlaceholder: 'Nhập số trẻ sơ sinh mang kiểu gen dị hợp Aa...',
      acceptedAnswers: ['12'],
      statementHtml: `<p>Một bệnh rối loạn chuyển hóa lặn trên nhiễm sắc thể thường do đột biến điểm <code>G → A</code> làm mất một vị trí nhận biết của enzyme giới hạn <code>MspI</code> bên trong đoạn khuếch đại PCR dài <code>900 bp</code>: trên alen kiểu dại bình thường (<code>A</code>), enzyme <code>MspI</code> cắt đoạn <code>900 bp</code> thành <code>3</code> đoạn dài <code>400 bp</code>, <code>320 bp</code> và <code>180 bp</code>; trên alen đột biến bệnh (<code>a</code>), vị trí cắt giữa đoạn 320 bp và 180 bp bị phá hủy nên <code>MspI</code> chỉ cắt đoạn <code>900 bp</code> thành <code>2</code> đoạn dài <code>500 bp</code> và <code>400 bp</code>. Để sàng lọc nhanh người lành mang gen bệnh ở quy mô lớn, phòng xét nghiệm trộn đều lượng ADN hệ gen bằng nhau của đúng <code>50</code> trẻ sơ sinh khỏe mạnh (biết trong 50 trẻ này <b>không có trẻ nào mắc bệnh đồng hợp lặn <code>aa</code></b>, mỗi trẻ lưỡng bội đóng góp tỉ lệ ngang nhau cho tổng <code>100</code> bản sao alen của mẫu gộp), tiến hành PCR bảo toàn tỉ lệ alen, cắt hoàn toàn bằng <code>MspI</code> rồi điện di trên gel agarose nhuộm thuốc nhuộm xen kẽ mạch đôi <i>SYBR Green</i>. Biết cường độ tín hiệu huỳnh quang tích hợp của mỗi băng trên gel <b>tỉ lệ thuận với tổng khối lượng ADN (tức tổng số cặp base <code>bp</code>)</b> nằm trong băng đó. Máy quét huỳnh quang ghi nhận cường độ sáng của băng <code>500 bp</code> bằng đúng <code>15%</code> cường độ sáng của băng <code>400 bp</code> trên cùng làn điện di.</p><p>Tính số trẻ sơ sinh mang kiểu gen dị hợp tử (<code>Aa</code>) có mặt trong nhóm <code>50</code> trẻ của mẫu gộp trên.</p>`,
      hints: [
        `Nhận xét cấu trúc hai alen: CẢ alen bình thường A (400 + 320 + 180) LẪN alen đột biến a (500 + 400) đều sinh ra đúng 1 đoạn 400 bp! Do đó cả 100 bản sao alen của 50 trẻ đều tập trung đủ 100 đoạn vào băng 400 bp!`,
        `Ngược lại, chỉ có k bản sao alen đột biến a (mỗi trẻ dị hợp Aa mang 1 alen a) mới tạo ra đoạn 500 bp.`,
        `Cẩn thận nguyên lý vật lý của thuốc nhuộm SYBR Green: một phân tử dài 500 bp gắn nhiều thuốc nhuộm hơn và phát sáng gấp (500 / 400) = 1.25 lần một phân tử dài 400 bp! Lập tỉ số (500 × k) / (400 × 100) = 0.15 để giải tìm k.`
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Đây là cái bẫy tinh tế bậc nhất của phòng thi Thực hành Điện di IBO: cường độ sáng của một vạch băng ADN trên gel nhuộm Ethidium Bromide hay SYBR Green không tỉ lệ trực tiếp với <i>số mol phân tử</i>, mà tỉ lệ với <b>tổng khối lượng cặp base (<code>số phân tử × chiều dài bp</code>)</b> vì các phân tử màu chèn đều đặn dọc theo chiều dài xoắn kép!</p><ol><li>Tổng số cặp base ở băng chung <code>400 bp</code> (có mặt ở cả 100 alen): <code>100 × 400 = 40 000 bp</code> đơn vị.</li><li>Tổng số cặp base ở băng đặc hiệu đột biến <code>500 bp</code> (chỉ có ở <code>k</code> alen <code>a</code>): <code>500 × k</code> ⇒ Từ <code>500 k / 40 000 = 0.15</code> suy ra <code>k = 12</code> alen <code>a</code> ⇒ Có đúng <code>12</code> trẻ dị hợp <code>Aa</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Biểu diễn số lượng đoạn cắt ở từng băng theo số alen đột biến k):</b><br/>Trong nhóm <code>50</code> trẻ lưỡng bội khỏe mạnh (chỉ gồm kiểu gen <code>AA</code> và <code>Aa</code>, không có <code>aa</code>), tổng số bản sao alen là <code>2 × 50 = 100</code> alen. Gọi <code>k</code> là số trẻ có kiểu gen <code>Aa</code> ⇒ Mẫu gộp chứa đúng <code>k</code> bản sao alen <code>a</code> và <code>(100 − k)</code> bản sao alen <code>A</code>.<br/>• Băng <code>400 bp</code> được tạo ra từ cả alen <code>A</code> lẫn alen <code>a</code> ⇒ chứa đủ <code>100</code> phân tử đoạn <code>400 bp</code>.<br/>• Băng <code>500 bp</code> chỉ được tạo ra từ alen <code>a</code> ⇒ chứa đúng <code>k</code> phân tử đoạn <code>500 bp</code>.</p><p><b>Bước 2 (Thiết lập tỉ số cường độ huỳnh quang theo tổng số cặp base bp):</b></p><div class="math-block">${F4('I(500 bp)', 'I(400 bp)')} = ${F4('k × 500 bp', '100 × 400 bp')} = ${F4('500 k', '40 000')} = ${F4('k', '80')}</div><p><b>Bước 3 (Giải tìm số trẻ mang gen bệnh Aa):</b></p><div class="math-block">${F4('k', '80')} = 15% = 0.15 ⇒ k = 80 × 0.15 = 12 trẻ</div>`,
      secondWayHtml: `<p><b>Cách 2 (Quy đổi tỉ số sáng sang tỉ số mol đoạn trước):</b> Vì đoạn <code>500 bp</code> dài gấp <code>500 / 400 = 1.25</code> lần đoạn <code>400 bp</code>, tỉ số số mol phân tử giữa băng 500 bp và băng 400 bp bằng <code>0.15 / 1.25 = 0.12</code> (<code>12%</code>). Trong tổng số <code>100</code> alen (tương ứng 100% số đoạn 400 bp), alen đột biến <code>a</code> chiếm <code>12% × 100 = 12</code> alen ⇒ Thuộc về đúng <code>12</code> trẻ sơ sinh dị hợp tử <code>Aa</code>.</p>`,
      finalAnswerHtml: `Trong mẫu gộp 50 trẻ sơ sinh có đúng <code>12 trẻ</code> mang kiểu gen dị hợp tử <code>Aa</code>.`,
      answerCalcHtml: `(500 × k) / (400 × 100) = 0.15 ⇒ <code>k = 0.15 × 80 = 12 trẻ</code>.`,
      answerVerifyHtml: `Kiểm tra ngược toàn bộ 4 băng trên gel: băng 500 bp có <code>12×500 = 6000</code>; băng 400 bp có <code>100×400 = 40 000</code>; băng 320 bp có <code>88×320 = 28 160</code>; băng 180 bp có <code>88×180 = 15 840</code> (tổng <code>90 000 = 100 × 900 bp</code> bảo toàn tuyệt đối, và <code>6000 / 40 000 = 15%</code>!).`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Bỏ qua trọng số chiều dài bp khi đọc cường độ sáng băng điện di</div><p>Nếu tưởng cường độ sáng chỉ tỉ lệ với số lượng phân tử mà không phụ thuộc chiều dài đoạn ADN, thí sinh sẽ giải <code>k / 100 = 15% ⇒ k = 15 trẻ</code> (sai!). Lỗi thứ hai là quên mỗi trẻ lưỡng bội có 2 alen nên lấy nhầm 50 thay vì 100 ở mẫu số (ra 6 trẻ).</p>`
    }
  },

  // ==========================================================================
  // CHUYÊN ĐỀ 403: DI TRUYỀN QUẦN THỂ HARDY–WEINBERG ĐA ALEN / GEN TRÊN X & CHỌN LỌC
  // ==========================================================================
  {
    id: 403,
    grade: 4,
    domain: 'gen',
    curriculumRank: 3,
    traditions: ['vn', 'us', 'intl'],
    topic: `Chuyên đề 3: Cân Bằng Hardy–Weinberg Đa Alen / Gen Trên X & Chọn Lọc Chống Alen Lặn`,
    shortTitle: `Cân Bằng Hardy–Weinberg Đa Alen / Gen Trên X & Chọn Lọc Chống Alen Lặn`,
    title: `Cấu Trúc Di Truyền Quần Thể Đa Alen Hệ Nhóm Máu ABO Ở Người`,
    exam: `USABO Open & Đề Chọn HSG Quốc Gia VBO`,
    stars: 3,
    vizId: 'bio_403_hardy',
    vizTitle: `Mô Hình Tam Giác Cân Bằng Quần Thể Hardy–Weinberg & Quỹ Đạo Tần Số Alen Dưới Chọn Lọc`,
    vizGuideHtml: `Kéo thanh trượt tần số alen hoặc số thế hệ chọn lọc <code>n</code> để quan sát phân bố kiểu gen cân bằng và sự biến thiên tần số alen qua các thế hệ.`,
    answerUnit: '%',
    answerTolerance: { value: 24, relTol: 0.005, absTol: 0.1 },
    answerPlaceholder: 'Nhập tỉ lệ % người có nhóm máu B...',
    acceptedAnswers: ['24', '24.0'],
    statementHtml: `<p>Khảo sát sự phân bố nhóm máu hệ <code>ABO</code> trong một quần thể người quy mô lớn đang ở trạng thái cân bằng di truyền Hardy–Weinberg (do 3 alen đồng trội – lặn tại một locus trên nhiễm sắc thể số 9 quy định: <code>Iᴬ</code> và <code>Iᴮ</code> đồng trội so với nhau và cùng trội hoàn toàn so với <code>Iᴼ</code>; gọi tần số của ba alen <code>Iᴬ, Iᴮ, Iᴼ</code> lần lượt là <code>p, q, r</code> với <code>p + q + r = 1</code>). Thống kê toàn quần thể ghi nhận có đúng <code>25%</code> số người mang <b>nhóm máu O</b> và <code>39%</code> số người mang <b>nhóm máu A</b> (phần còn lại gồm những người mang nhóm máu B và nhóm máu AB).</p><p>Tính tỉ lệ phần trăm (<code>%</code>) số người có <b>nhóm máu B</b> trong quần thể trên.</p>`,
    hints: [
      `Nhóm máu O chỉ gồm duy nhất kiểu gen đồng hợp lặn IᴼIᴼ = r² = 0.25 ⇒ Khai căn tìm ngay tần số r của alen Iᴼ!`,
      `Tuyệt chiêu nhóm bình phương hoàn chỉnh cho hệ ABO: cộng tỉ lệ Nhóm máu A (p² + 2pr) với tỉ lệ Nhóm máu O (r²) sẽ đóng khít thành hằng đẳng thức (p + r)²!`,
      `Từ (p + r)² = 0.39 + 0.25 = 0.64 suy ra p + r = 0.80 ⇒ Tìm được ngay q = 1 − (p + r), sau đó tính tỉ lệ Nhóm máu B = q² + 2qr!`
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Sai lầm khiến nhiều học sinh lúng túng ở hệ 3 alen <code>(p + q + r)² = p² + q² + r² + 2pq + 2pr + 2qr = 1</code> là cố giải phương trình bậc hai lẻ <code>p² + 2pr = 0.39</code>. Nếu nhìn dưới góc độ "không mang kháng nguyên B", tập hợp <code>(Nhóm A ∪ Nhóm O)</code> chính là tất cả các hợp tử nhận hai giao tử chỉ thuộc tập <code>{Iᴬ, Iᴼ}</code> nên xác suất luôn bằng đúng <code>(p + r)²</code>!</p><ol><li><b>Bước mở khóa 1:</b> <code>r = √0.25 = 0.50</code>; <code>p + r = √(0.25 + 0.39) = √0.64 = 0.80 ⇒ p = 0.30</code>.</li><li><b>Bước mở khóa 2:</b> <code>q = 1 − 0.80 = 0.20</code> ⇒ Nhóm máu B = <code>(q + r)² − r² = 0.70² − 0.50² = 0.49 − 0.25 = 0.24 = 24%</code>!</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Hằng đẳng thức gộp (p + r)² ★',
        title: 'Gộp nhóm A + nhóm O thành bình phương tổng để tìm trực tiếp p, q, r',
        bodyHtml: `<p><b>Bước 1 (Tìm tần số alen lặn Iᴼ từ tỉ lệ nhóm máu O):</b></p><div class="math-block">f(O) = r<sup>2</sup> = 0.25 ⇒ r = √(0.25) = 0.50</div><p><b>Bước 2 (Gộp nhóm máu A và nhóm máu O để tìm p + r và q):</b><br/>Nhóm máu A gồm <code>IᴬIᴬ</code> (<code>p²</code>) và <code>IᴬIᴼ</code> (<code>2pr</code>). Cộng với nhóm máu O (<code>r²</code>):</p><div class="math-block">f(A) + f(O) = p<sup>2</sup> + 2pr + r<sup>2</sup> = (p + r)<sup>2</sup> = 0.39 + 0.25 = 0.64</div><p>Khai căn dương suy ra <code>p + r = 0.80</code> ⇒ <code>p = 0.80 − 0.50 = 0.30</code> và tần số alen <code>Iᴮ</code> là <code>q = 1 − (p + r) = 1 − 0.80 = 0.20</code>.</p><p><b>Bước 3 (Tính tỉ lệ người mang nhóm máu B):</b> Nhóm máu B gồm <code>IᴮIᴮ</code> (<code>q²</code>) và <code>IᴮIᴼ</code> (<code>2qr</code>):</p><div class="math-block">f(B) = q<sup>2</sup> + 2qr = 0.20<sup>2</sup> + 2 × 0.20 × 0.50 = 0.04 + 0.20 = 0.24 &nbsp;(24%)</div>`
      },
      {
        tab: 'Cách 2: Trừ nhóm máu AB khỏi phần bù',
        title: 'Tính nhanh tỉ lệ nhóm máu AB = 2pq rồi lấy 100% − (O + A + AB)',
        bodyHtml: `<p><b>Bước 1 (Sau khi có r = 0.50, p = 0.30, q = 0.20):</b> Tỉ lệ người mang nhóm máu đồng trội <code>AB</code> (<code>IᴬIᴮ</code>) là:</p><div class="math-block">f(AB) = 2pq = 2 × 0.30 × 0.20 = 0.12 &nbsp;(12%)</div><p><b>Bước 2 (Trừ khỏi tổng 100% quần thể):</b> <code>f(B) = 100% − (25% + 39% + 12%) = 100% − 76% = 24%</code>.</p>`
      }
    ],
    finalAnswerHtml: `Tỉ lệ người có nhóm máu B trong quần thể là <code>24%</code> (gồm <code>4% IᴮIᴮ</code> và <code>20% IᴮIᴼ</code>).`,
    answerCalcHtml: `<code>r = 0.50</code>; <code>p + r = √0.64 = 0.80 ⇒ q = 0.20</code> ⇒ <code>f(B) = 0.20² + 2(0.20)(0.50) = 24%</code>.`,
    answerVerifyHtml: `Tổng 4 nhóm máu: <code>O (25%) + A (39%) + B (24%) + AB (12%) = 100%</code>; tổng tần số 3 alen <code>0.30 + 0.20 + 0.50 = 1.00</code>.`,
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Sai lầm sơ đẳng nhưng rất phổ biến là khai căn trực tiếp tỉ lệ nhóm máu A: tưởng <code>p² = 0.39 ⇒ p = √0.39 ≈ 0.624</code> (quên mất phần lớn người nhóm máu A là thể dị hợp <code>IᴬIᴼ = 2pr = 30%</code>, còn đồng hợp <code>IᴬIᴬ = p²</code> chỉ chiếm 9%!).</p>`,
    mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Công thức Bernstein ước lượng tần số 3 alen hệ ABO trong nhân chủng học di truyền luôn dựa trên hai căn thức đối xứng: <code>p = 1 − √[f(B) + f(O)]</code>, <code>q = 1 − √[f(A) + f(O)]</code> và <code>r = √[f(O)]</code>.</p>`,

    exam2: {
      title: `Tần Số Người Lành Mang Gen Bệnh Trong Giới Nữ Đối Với Gen Lặn Trên Nhiễm Sắc Thể X`,
      exam: `USABO Semifinal & Đề Chọn HSG Quốc Gia VBO`,
      twistSummary: `Từ tỉ lệ mắc bệnh thiếu hụt enzyme G6PD ở nam giới trong quần thể cân bằng, xác định xác suất có điều kiện một phụ nữ không biểu hiện bệnh là thể dị hợp mang gen bệnh.`,
      answerUnit: '%',
      answerTolerance: { value: 40, relTol: 0.005, absTol: 0.1 },
      answerPlaceholder: 'Nhập tỉ lệ % phụ nữ mang gen dị hợp trong số nữ bình thường...',
      acceptedAnswers: ['40', '40.0'],
      statementHtml: `<p>Chứng thiếu hụt enzyme <i>glucose-6-phosphate dehydrogenase</i> (<code>G6PD</code>) gây tan máu cấp khi tiếp xúc chất oxi hóa được quy định bởi một alen lặn <code>Xᵃ</code> nằm trên vùng không tương đồng của nhiễm sắc thể giới tính <code>X</code> (alen <code>Xᴬ</code> trội hoàn toàn quy định hoạt độ enzyme bình thường). Khảo sát một quần thể người lớn đang đạt cân bằng di truyền Hardy–Weinberg tại một vùng dịch tễ sốt rét cổ đại (nơi tần số alen <code>Xᵃ</code> duy trì ở mức cao ổn định giữa hai giới), thống kê trên giới nam cho thấy có đúng <code>25%</code> nam giới bị thiếu hụt enzyme <code>G6PD</code> (<code>XᵃY</code>).</p><p>Trong tổng số những <b>phụ nữ có kiểu hình bình thường</b> (không bị thiếu hụt G6PD) của quần thể này, những phụ nữ mang alen bệnh ở trạng thái dị hợp tử (<code>XᴬXᵃ</code>) chiếm tỉ lệ bao nhiêu phần trăm (<code>%</code>)?</p>`,
      hints: [
        `Ở nam giới (XY) chỉ có 1 nhiễm sắc thể X nên tỉ lệ kiểu hình bệnh XᵃY ở nam chính bằng tần số alen lặn q(Xᵃ) = 0.25 trong vốn gen chung của quần thể!`,
        `Ở nữ giới (XX) cân bằng Hardy–Weinberg, cấu trúc kiểu gen phân bố giống hệt (p + q)²: gồm p² XᴬXᴬ (bình thường), 2pq XᴬXᵃ (bình thường mang gen) và q² XᵃXᵃ (biểu hiện bệnh).`,
        `Đọc thật kỹ không gian mẫu có điều kiện của câu hỏi: "Trong tổng số những phụ nữ có kiểu hình BÌNH THƯỜNG" — phải lấy 2pq chia cho (p² + 2pq), chứ không phải chia cho 1!`
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Đối với gen lặn trên <code>X</code>, nam giới phơi bày trực tiếp tần số alen <code>q</code>, trong khi nữ giới biểu hiện bệnh chỉ ở mức <code>q²</code> (nhỏ hơn rất nhiều). Đặc biệt, tỉ số xác suất có điều kiện để một phụ nữ kiểu hình bình thường mang gen dị hợp có dạng rút gọn đại số tuyệt đẹp: <code>2pq / (p² + 2pq) = 2q / (p + 2q) = 2q / (1 + q)</code>!</p><ol><li>Từ nam giới: <code>q = 0.25</code>, <code>p = 0.75</code>.</li><li>Thay vào công thức rút gọn: <code>P(XᴬXᵃ | nữ bình thường) = (2 × 0.25) / (1 + 0.25) = 0.50 / 1.25 = 0.40 = 40%</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Xác định tần số hai alen từ thống kê trên giới nam):</b><br/>Vì nam giới chỉ mang 1 NST <code>X</code> nên trong giới nam tần số kiểu gen <code>XᵃY</code> bằng đúng tần số alen <code>Xᵃ</code> của quần thể cân bằng:</p><div class="math-block">q = f(X<sup>a</sup>) = 0.25 ⇒ p = f(X<sup>A</sup>) = 1 − 0.25 = 0.75</div><p><b>Bước 2 (Xác định phân bố kiểu gen trong giới nữ):</b><br/>• Nữ đồng hợp bình thường <code>XᴬXᴬ</code>: <code>p² = 0.75² = 0.5625</code> (<code>9/16</code>).<br/>• Nữ dị hợp bình thường mang gen <code>XᴬXᵃ</code>: <code>2pq = 2 × 0.75 × 0.25 = 0.3750</code> (<code>6/16</code>).<br/>• Nữ đồng hợp mắc bệnh <code>XᵃXᵃ</code>: <code>q² = 0.25² = 0.0625</code> (<code>1/16</code>).</p><p><b>Bước 3 (Tính xác suất có điều kiện trong nhóm phụ nữ kiểu hình bình thường):</b></p><div class="math-block">P(X<sup>A</sup>X<sup>a</sup> | X<sup>A</sup>X<sup>−</sup>) = ${F4('2pq', 'p<sup>2</sup> + 2pq')} = ${F4('0.3750', '0.5625 + 0.3750')} = ${F4('6/16', '15/16')} = ${F4('2', '5')} = 40%</div>`,
      secondWayHtml: `<p><b>Cách 2 (Rút gọn đại số tổng quát theo q):</b> Vì <code>p + q = 1</code> nên <code>p + 2q = (p + q) + q = 1 + q</code>. Do đó với mọi gen lặn liên kết <code>X</code> ở trạng thái cân bằng: <code>P(dị hợp | nữ bình thường) = 2pq / [p(p + 2q)] = 2q / (1 + q)</code>. Thay trực tiếp <code>q = 0.25</code> được <code>0.50 / 1.25 = 40%</code> trong một dòng phép tính!</p>`,
      finalAnswerHtml: `Trong số các phụ nữ có kiểu hình bình thường, phụ nữ dị hợp mang gen bệnh chiếm <code>40%</code>.`,
      answerCalcHtml: `<code>q = 0.25, p = 0.75</code> ⇒ <code>2pq / (p² + 2pq) = 0.375 / 0.9375 = 40%</code>.`,
      answerVerifyHtml: `Trong 1600 phụ nữ của quần thể có 900 <code>XᴬXᴬ</code>, 600 <code>XᴬXᵃ</code> (tổng 1500 nữ bình thường) và 100 <code>XᵃXᵃ</code>; tỉ lệ <code>600 / 1500 = 40%</code>.`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Quên thu hẹp không gian mẫu có điều kiện hoặc khai căn tỉ lệ bệnh ở nam</div><p>Hai cái bẫy hạ gục rất nhiều thí sinh: (1) Trả lời luôn <code>2pq = 37.5%</code> (đó là tỉ lệ trong <i>toàn bộ giới nữ</i> kể cả người bệnh, chứ không phải trong <i>nhóm nữ kiểu hình bình thường</i>!); (2) Quen tay như gen trên NST thường nên khai căn tỉ lệ nam mắc bệnh <code>q = √0.25 = 0.50</code> (sai hoàn toàn vì nam chỉ có 1 NST X!).</p>`
    },

    exam3: {
      title: `Động Học Chọn Lọc Tự Nhiên Chống Lại Kiểu Hình Đồng Hợp Lặn Gây Chết Qua Nhiều Thế Hệ`,
      exam: `USABO Semifinal & Đề Chọn HSG Quốc Gia VBO`,
      twistSummary: `Thiết lập hệ thức truy hồi nghịch đảo 1/qₙ = 1/q₀ + n khi chọn lọc tự nhiên đào thải 100% hợp tử đồng hợp lặn aa trước tuổi sinh sản.`,
      answerUnit: 'thế hệ',
      answerTolerance: { value: 16, relTol: 0.001, absTol: 0.1 },
      answerPlaceholder: 'Nhập số thế hệ chọn lọc cần thiết n...',
      acceptedAnswers: ['16'],
      statementHtml: `<p>Xét một quần thể động vật lưỡng bội giao phối ngẫu nhiên có kích thước rất lớn (bỏ qua đột biến mới, di – nhập gen và biến động di truyền ngẫu nhiên). Ở thế hệ xuất phát <code>F₀</code> (giai đoạn hợp tử mới thụ tinh trước khi chịu tác động của chọn lọc), tần số alen lặn <code>a</code> trên nhiễm sắc thể thường là <code>q₀ = 0.25</code>. Biết các cá thể mang kiểu gen đồng hợp lặn <code>aa</code> bị chết hoàn toàn <code>100%</code> ở giai đoạn ấu trùng trước tuổi trưởng thành sinh sản (giá trị thích nghi <code>W(aa) = 0</code>, hệ số chọn lọc <code>s = 1</code>), trong khi các cá thể có kiểu gen <code>AA</code> và <code>Aa</code> đều sống sót và sinh sản bình thường ngang nhau (<code>W(AA) = W(Aa) = 1</code>).</p><p>Tính số thế hệ chọn lọc liên tiếp <code>n</code> cần trải qua để tần số alen lặn <code>a</code> ở giai đoạn hợp tử của thế hệ <code>Fₙ</code> giảm xuống còn đúng <code>qₙ = 0.05</code>.</p>`,
      hints: [
        `Theo dõi sự chuyển tiếp qua 1 thế hệ từ hợp tử F₀ (p₀² AA : 2p₀q₀ Aa : q₀² aa) sang nhóm trưởng thành sinh sản: sau khi toàn bộ q₀² aa chết đi, nhóm trưởng thành chỉ còn lại p₀² AA và 2p₀q₀ Aa!`,
        `Tính tần số alen a trong bể giao tử của nhóm trưởng thành F₀ (chính là q₁ của hợp tử F₁): q₁ = (0 + 2p₀q₀ / 2) / (p₀² + 2p₀q₀) = q₀ / (p₀ + 2q₀) = q₀ / (1 + q₀)!`,
        `Lấy nghịch đảo hai vế của q₁ = q₀ / (1 + q₀) sẽ thấy một quy luật cộng tuyến tính siêu đẹp: 1/q₁ = 1/q₀ + 1 ⇒ Sau n thế hệ thì 1/qₙ − 1/q₀ = n!`
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Tại sao chọn lọc tự nhiên dù khắc nghiệt tới mức giết chết 100% cá thể <code>aa</code> vẫn không thể xóa sổ nhanh alen lặn <code>a</code> khỏi quần thể? Vì khi <code>q</code> giảm nhỏ, đại đa số bản sao alen <code>a</code> không nằm ở <code>aa</code> (<code>q²</code> cực nhỏ) mà "ẩn nấp an toàn" dưới cái ô trội hoàn toàn của thể dị hợp <code>Aa</code> (<code>2pq</code>), thoát khỏi con mắt của chọn lọc tự nhiên!</p><ol><li>Biến đổi nghịch đảo tuyến tính hóa bài toán: mỗi thế hệ chọn lọc làm đại lượng <code>1/q</code> tăng thêm đúng <code>+1</code> đơn vị!</li><li>Từ <code>q₀ = 0.25</code> (<code>1/q₀ = 4</code>) giảm xuống <code>qₙ = 0.05</code> (<code>1/qₙ = 20</code>) cần đúng <code>n = 20 − 4 = 16 thế hệ</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Chứng minh công thức truy hồi qua một thế hệ chọn lọc s = 1):</b><br/>Ở thế hệ bất kỳ có tần số alen hợp tử <code>(p, q)</code> với <code>p + q = 1</code>, giao phối ngẫu nhiên tạo hợp tử <code>p² AA : 2pq Aa : q² aa</code>. Khi <code>100%</code> cá thể <code>aa</code> bị đào thải trước sinh sản, quần thể trưởng thành còn lại tổng tỉ lệ <code>p² + 2pq = p(p + 2q)</code>. Tần số alen <code>a</code> truyền sang thế hệ sau là:</p><div class="math-block">q' = ${F4('p · q', 'p(p + 2q)')} = ${F4('q', '(p + q) + q')} = ${F4('q', '1 + q')}</div><p><b>Bước 2 (Tuyến tính hóa bằng phép lấy nghịch đảo):</b></p><div class="math-block">${F4('1', 'q\'')} = ${F4('1 + q', 'q')} = ${F4('1', 'q')} + 1 ⇒ ${F4('1', 'q<sub>n</sub>')} = ${F4('1', 'q<sub>0</sub>')} + n</div><p><b>Bước 3 (Thay số tìm số thế hệ n):</b> Với <code>q₀ = 0.25</code> và <code>qₙ = 0.05</code>:</p><div class="math-block">n = ${F4('1', '0.05')} − ${F4('1', '0.25')} = 20 − 4 = 16 thế hệ</div>`,
      secondWayHtml: `<p><b>Cách 2 (Thay trực tiếp công thức tường minh qₙ = q₀ / (1 + n·q₀)):</b> Giải phương trình <code>0.05 = 0.25 / (1 + 0.25 n)</code> ⇔ <code>1 + 0.25 n = 0.25 / 0.05 = 5</code> ⇔ <code>0.25 n = 4</code> ⇔ <code>n = 16 thế hệ</code>.</p>`,
      finalAnswerHtml: `Cần trải qua đúng <code>16 thế hệ</code> chọn lọc liên tiếp để tần số alen lặn giảm từ <code>0.25</code> xuống <code>0.05</code>.`,
      answerCalcHtml: `<code>n = 1 / 0.05 − 1 / 0.25 = 20 − 4 = 16 thế hệ</code>.`,
      answerVerifyHtml: `Kiểm tra mốc trung gian: sau 4 thế hệ <code>q₄ = 0.25 / (1 + 1) = 0.125</code>; sau thêm 12 thế hệ nữa (tổng 16) <code>q₁₆ = 0.125 / (1 + 12 × 0.125) = 0.125 / 2.5 = 0.05</code> (khớp tuyệt đối!).`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Tưởng tần số giảm theo cấp số nhân hoặc quên tái lập ngẫu phối mỗi thế hệ</div><p>Một số học sinh tưởng mỗi thế hệ giảm một lượng cố định (<code>q₁ = 0.20</code> nên chỉ mất 4 thế hệ!) — thực tế ở thế hệ đầu giảm rất nhanh (<code>0.25 → 0.20</code>, giảm 0.05), nhưng muốn giảm tiếp từ <code>0.05</code> xuống <code>0.01</code> về sau sẽ phải mất tới <code>100 − 20 = 80 thế hệ</code>!</p>`
    },

    exam4: {
      title: `Cân Bằng Đa Hình Ưu Thế Dị Hợp Tử HbA / HbS Ở Vùng Lưu Hành Dịch Sốt Rét Ác Tính`,
      exam: `Tuyển Tập Đề Thi IBO & USABO Semifinal`,
      twistSummary: `Xác định điểm cân bằng đa hình ổn định q̂ = s₁ / (s₁ + s₂) khi chọn lọc tự nhiên chống lại cả hai kiểu gen đồng hợp tử với hai hệ số chọn lọc bất đối xứng s₁ và s₂.`,
      answerUnit: '%',
      answerTolerance: { value: 32, relTol: 0.005, absTol: 0.1 },
      answerPlaceholder: 'Nhập tỉ lệ % trẻ sơ sinh mang kiểu gen dị hợp HbA/HbS...',
      acceptedAnswers: ['32', '32.0'],
      statementHtml: `<p>Ở một quần thể người lớn giao phối ngẫu nhiên sống tại vùng lưu hành nặng ký sinh trùng sốt rét <i>Plasmodium falciparum</i>, locus gen β-globin gồm hai alen là alen bình thường <code>HbA</code> (tần số <code>p</code>) và alen đột biến hồng cầu hình liềm <code>HbS</code> (tần số <code>q</code>, <code>p + q = 1</code>). Do tác động đối lập của tử vong vì sốt rét ác tính (ở người <code>HbA/HbA</code>) và tử vong vì thiếu máu tan máu hình liềm (ở người <code>HbS/HbS</code>), giá trị thích nghi tương đối (<i>relative fitness</i> <code>W</code>) từ lúc hợp tử tới tuổi sinh sản của ba kiểu gen được đo thực tế như sau:</p><p>• Kiểu gen đồng hợp <code>HbA/HbA</code>: <code>W₁₁ = 0.84</code> (hệ số chọn lọc chống đồng hợp <code>HbA/HbA</code> là <code>s₁ = 1 − 0.84 = 0.16</code>).<br/>• Kiểu gen dị hợp <code>HbA/HbS</code> (kháng sốt rét và không bị thiếu máu nặng): <code>W₁₂ = 1.00</code>.<br/>• Kiểu gen đồng hợp <code>HbS/HbS</code>: <code>W₂₂ = 0.36</code> (hệ số chọn lọc chống đồng hợp <code>HbS/HbS</code> là <code>s₂ = 1 − 0.36 = 0.64</code>).</p><p>Khi quần thể tiến tới <b>trạng thái cân bằng đa hình ổn định</b> dưới áp lực chọn lọc trên, hãy tính tỉ lệ phần trăm (<code>%</code>) trẻ sơ sinh mới chào đời (ở giai đoạn hợp tử ngay sau ngẫu phối, trước khi chịu tác động chọn lọc của thế hệ mới) mang kiểu gen dị hợp tử kháng sốt rét <code>HbA/HbS</code>.</p>`,
      hints: [
        `Ở mô hình ưu thế dị hợp tử (W₁₂ = 1 lớn hơn cả W₁₁ = 1 − s₁ và W₂₂ = 1 − s₂), tần số alen dừng biến thiên (Δq = 0) khi mức hao hụt alen HbA do chết ở HbA/HbA cân bằng đúng với mức hao hụt alen HbS do chết ở HbS/HbS: p̂ × s₁ = q̂ × s₂!`,
        `Từ (1 − q̂) × s₁ = q̂ × s₂ rút ngay ra công thức cân bằng đa hình kinh điển: q̂ = s₁ / (s₁ + s₂) và p̂ = s₂ / (s₁ + s₂). Chú ý vai trò chéo nhau: tử số của q̂ là s₁ (chọn lọc chống AA)!`,
        `Sau khi tính được p̂ và q̂, nhớ đề hỏi tỉ lệ trẻ sơ sinh mới chào đời (giai đoạn hợp tử tạo bởi giao phối ngẫu nhiên p̂² : 2p̂q̂ : q̂²) có kiểu gen dị hợp HbA/HbS = 2 × p̂ × q̂!`
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Đây là mô hình tiến hóa giải thích vì sao một alen bệnh lý nguy hiểm như <code>HbS</code> lại được chọn lọc tự nhiên chủ động duy trì ở tần số cao (10%–20%) suốt hàng nghìn năm tại Châu Phi! Điểm cân bằng đạt được khi giá trị thích nghi biên của hai alen bằng nhau: <code>p̂ W₁₁ + q̂ W₁₂ = p̂ W₁₂ + q̂ W₂₂ ⇔ p̂(1 − W₁₁) = q̂(1 − W₂₂) ⇔ p̂ s₁ = q̂ s₂</code>.</p><ol><li>Thay <code>s₁ = 0.16</code> và <code>s₂ = 0.64</code>: <code>q̂ = 0.16 / (0.16 + 0.64) = 0.16 / 0.80 = 0.20</code>; <code>p̂ = 0.80</code>.</li><li>Ở giai đoạn hợp tử sơ sinh do bố mẹ ngẫu phối tạo ra: <code>f(HbA/HbS) = 2 p̂ q̂ = 2 × 0.80 × 0.20 = 0.32 = 32%</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Xác định tần số alen cân bằng đa hình p̂ và q̂):</b><br/>Với <code>s₁ = 1 − W₁₁ = 0.16</code> và <code>s₂ = 1 − W₂₂ = 0.64</code>, trạng thái cân bằng ổn định đạt được khi tốc độ đào thải tương đối hai alen cân bằng nhau (<code>p̂ · s₁ = q̂ · s₂</code>):</p><div class="math-block">q̂ = ${F4('s<sub>1</sub>', 's<sub>1</sub> + s<sub>2</sub>')} = ${F4('0.16', '0.16 + 0.64')} = ${F4('0.16', '0.80')} = 0.20</div><div class="math-block">p̂ = ${F4('s<sub>2</sub>', 's<sub>1</sub> + s<sub>2</sub>')} = ${F4('0.64', '0.80')} = 0.80</div><p><b>Bước 2 (Tính tỉ lệ kiểu gen dị hợp tử HbA/HbS ở trẻ sơ sinh mới chào đời):</b><br/>Các cá thể trưởng thành ở trạng thái cân bằng tạo ra bể giao tử có tần số <code>0.80 HbA : 0.20 HbS</code>; sự ngẫu phối sinh ra thế hệ hợp tử sơ sinh tuân theo khai triển nhị thức <code>(p̂ + q̂)²</code>:</p><div class="math-block">f(HbA/HbS)<sub>sơ sinh</sub> = 2 × p̂ × q̂ = 2 × 0.80 × 0.20 = 0.32 &nbsp;(32%)</div>`,
      secondWayHtml: `<p><b>Cách 2 (Kiểm chứng trực tiếp qua bảng chọn lọc một thế hệ):</b> Từ hợp tử sơ sinh <code>0.64 AA : 0.32 AS : 0.04 SS</code>, nhân với giá trị thích nghi <code>(0.84; 1.00; 0.36)</code> được tỉ lệ sống sót đến tuổi trưởng thành: <code>0.5376 AA : 0.3200 AS : 0.0144 SS</code> (tổng giá trị thích nghi trung bình <code>W̄ = 0.8720</code>). Tính lại tần số alen <code>HbS</code> ở nhóm bố mẹ trưởng thành này: <code>q' = (0.0144 + 0.3200 / 2) / 0.8720 = 0.1744 / 0.8720 = 0.2000 = q̂</code>! Tần số giao tử giữ bất biến ở <code>0.20</code>, khẳng định thế hệ sơ sinh luôn có đúng <code>32% HbA/HbS</code>.</p>`,
      finalAnswerHtml: `Ở trạng thái cân bằng đa hình, tỉ lệ trẻ sơ sinh mang kiểu gen dị hợp tử <code>HbA/HbS</code> là <code>32%</code>.`,
      answerCalcHtml: `<code>q̂ = 0.16 / (0.16 + 0.64) = 0.20</code>, <code>p̂ = 0.80</code> ⇒ <code>2 p̂ q̂ = 2 × 0.80 × 0.20 = 32%</code>.`,
      answerVerifyHtml: `Cấu trúc hợp tử sơ sinh mỗi thế hệ là <code>64% HbA/HbA : 32% HbA/HbS : 4% HbS/HbS</code> (tải lượng di truyền <code>L = 1 − W̄ = 1 − 0.872 = 12.8%</code> là cái giá quần thể trả để chống lại sốt rét!).`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Đảo ngược s₁ với s₂ trên tử số hoặc quên chia cho (s₁ + s₂)</div><p>Ba lỗi sai kinh điển ở bài ưu thế dị hợp tử: (1) Viết nhầm <code>q̂ = s₂ / (s₁ + s₂) = 0.80</code> (vô lý vì alen hình liềm bị chọn lọc chống mạnh hơn gấp 4 lần thì tần số phải nhỏ hơn <code>HbA</code>!); (2) Quên chia mẫu số <code>s₁ + s₂ = 0.80</code> (lấy luôn <code>q̂ = 0.16</code>!); (3) Nhầm giữa tỉ lệ dị hợp ở <i>trẻ sơ sinh trước chọn lọc</i> (<code>32%</code>) với ở <i>người lớn sau chọn lọc</i> (<code>0.32 / 0.872 ≈ 36.7%</code>).</p>`
    }
  },

  // ==========================================================================
  // CHUYÊN ĐỀ 404: SINH LÝ THẬN CLEARANCE (INULIN/PAH/GLUCOSE) & NỘI TIẾT PHẢN HỒI ÂM
  // ==========================================================================
  {
    id: 404,
    grade: 4,
    domain: 'anim',
    curriculumRank: 4,
    traditions: ['vn', 'us', 'intl'],
    topic: `Chuyên đề 4: Hệ Số Thanh Thải Thận (Clearance Inulin/PAH/Glucose) & Trục Nội Tiết Phản Hồi Âm`,
    shortTitle: `Hệ Số Thanh Thải Thận (Clearance Inulin/PAH) & Nội Tiết Phản Hồi Âm`,
    title: `Đo Tốc Độ Lọc Cầu Thận GFR Và Lưu Lượng Máu Thận Toàn Phần RBF Từ Inulin Và PAH`,
    exam: `USABO Semifinal, Đề Chọn HSG Quốc Gia VBO & Guyton Physiology`,
    stars: 4,
    vizId: 'bio_404_renal',
    vizTitle: `Mô Hình Nephron Định Lượng: Lọc Cầu Thận (GFR), Tái Hấp Thu (Tm), Bài Tiết PAH & Nội Tiết`,
    vizGuideHtml: `Kéo thanh trượt nồng độ huyết tương <code>P</code> hoặc lưu lượng lọc <code>GFR</code> để theo dõi cân bằng khối lượng <code>Lọc – Tái hấp thu – Bài tiết – Bài xuất</code> dọc theo nephron.`,
    answerUnit: 'mL/phút',
    answerTolerance: { value: 1200, relTol: 0.005, absTol: 2.0 },
    answerPlaceholder: 'Nhập lưu lượng máu toàn phần qua hai thận RBF (mL/phút)...',
    acceptedAnswers: ['1200', '1200.0'],
    statementHtml: `<p>Để đánh giá đồng thời chức năng lọc cầu thận và tuần hoàn máu thận ở một người trưởng thành khỏe mạnh, bác sĩ truyền tĩnh mạch chậm duy trì nồng độ huyết tương ổn định của hai chất chỉ thị chuẩn là <i>Inulin</i> (chỉ được lọc tự do qua cầu thận, hoàn toàn không tái hấp thu và không bài tiết ở ống thận) và <i>PAH</i> (<i>para-aminohippuric acid</i>, ở nồng độ thấp vừa được lọc tự do vừa được tế bào ống lượn gần bài tiết tích cực sao cho gần như <code>100%</code> lượng PAH trong huyết tương đi qua thận đều bị đào thải sang nước tiểu chỉ trong một vòng tuần hoàn). Phân tích mẫu máu động mạch và nước tiểu thu được:</p><p>• Nồng độ trong huyết tương động mạch: <code>P(Inulin) = 0.25 mg/mL</code>; &nbsp;<code>P(PAH) = 0.020 mg/mL</code>.<br/>• Nồng độ trong nước tiểu cuối: <code>U(Inulin) = 20.0 mg/mL</code>; &nbsp;<code>U(PAH) = 9.60 mg/mL</code>.<br/>• Lưu lượng nước tiểu tạo thành: <code>V = 1.50 mL/phút</code>.<br/>• Tỉ lệ thể tích hồng cầu trong máu toàn phần (<i>Hematocrit</i>): <code>Hct = 40%</code> (<code>0.40</code>).</p><p>Tính <b>lưu lượng máu toàn phần chảy qua hai thận</b> <code>RBF</code> (theo đơn vị mL/phút).</p>`,
    hints: [
      `Hệ số thanh thải huyết tương của một chất X bất kỳ luôn là thể tích huyết tương được lọc sạch hoàn toàn chất X trong 1 phút: C(X) = [U(X) × V] / P(X).`,
      `Áp dụng C(PAH) = [U(PAH) × V] / P(PAH): vì PAH được thanh thải hết sạch khỏi huyết tương đi qua thận, C(PAH) chính bằng lưu lượng HUYẾT TƯƠNG qua thận (ERPF)! (Trong khi C(Inulin) = 120 mL/phút cho biết tốc độ lọc cầu thận GFR).`,
      `Chú ý Hematocrit Hct = 0.40 nghĩa là hồng cầu chiếm 40% và HUYẾT TƯƠNG chiếm (1 − 0.40) = 60% thể tích máu toàn phần! Chia ERPF cho (1 − Hct) để tìm lưu lượng máu toàn phần RBF.`
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Định luật bảo toàn khối lượng Fick tại thận phát biểu: nếu một chất đi vào thận qua huyết tương động mạch với tốc độ <code>ERPF × P<sub>PAH</sub></code> và rời thận qua tĩnh mạch thận bằng <code>0</code> (bị lọc + bài tiết 100% sang nước tiểu ở tốc độ <code>U<sub>PAH</sub> × V</code>), thì <code>ERPF = (U<sub>PAH</sub> × V) / P<sub>PAH</sub></code>!</p><ol><li><b>Bước mở khóa 1:</b> Lưu lượng huyết tương qua thận <code>ERPF = C<sub>PAH</sub> = (9.60 × 1.50) / 0.020 = 14.40 / 0.020 = 720 mL/phút</code> (và <code>GFR = C<sub>Inulin</sub> = 20.0 × 1.50 / 0.25 = 120 mL/phút</code> ⇒ phân số lọc <code>FF = 120 / 720 = 1/6 ≈ 16.7%</code>).</li><li><b>Bước mở khóa 2:</b> Huyết tương chiếm <code>1 − 0.40 = 0.60</code> máu toàn phần ⇒ <code>RBF = 720 / 0.60 = 1200 mL/phút</code>.</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Thanh thải PAH & Hematocrit ★',
        title: 'Tính lưu lượng huyết tương thận từ C(PAH) rồi quy đổi theo tỉ lệ (1 − Hct)',
        bodyHtml: `<p><b>Bước 1 (Tính tốc độ lọc cầu thận GFR và lưu lượng huyết tương thận ERPF):</b><br/>Áp dụng công thức hệ số thanh thải <code>C<sub>X</sub> = (U<sub>X</sub> × V) / P<sub>X</sub></code>:</p><div class="math-block">GFR = C<sub>Inulin</sub> = ${F4('20.0 × 1.50', '0.25')} = ${F4('30.0', '0.25')} = 120 mL/phút</div><div class="math-block">ERPF = C<sub>PAH</sub> = ${F4('9.60 × 1.50', '0.020')} = ${F4('14.40', '0.020')} = 720 mL/phút</div><p>(Suy ra phân số lọc cầu thận là <code>FF = GFR / ERPF = 120 / 720 ≈ 16.7%</code>).</p><p><b>Bước 2 (Quy đổi từ lưu lượng huyết tương sang lưu lượng máu toàn phần RBF):</b><br/>Với <code>Hct = 0.40</code>, phần thể tích huyết tương trong một đơn vị máu toàn phần là <code>1 − Hct = 1 − 0.40 = 0.60</code>:</p><div class="math-block">RBF = ${F4('ERPF', '1 − Hct')} = ${F4('720', '0.60')} = 1200 mL/phút</div><p><b>Bước 3 (Kiểm chứng chuẩn sinh lý người):</b> Lưu lượng máu hai thận <code>1200 mL/phút</code> (<code>1.2 L/phút</code>) chiếm đúng khoảng <code>22%–24%</code> cung lượng tim lúc nghỉ (<code>5.0 L/phút</code>).</p>`
      },
      {
        tab: 'Cách 2: Phân tích dòng lọc + dòng bài tiết PAH',
        title: 'Tách lượng PAH lọc qua cầu thận và lượng PAH bài tiết thêm ở ống lượn gần',
        bodyHtml: `<p><b>Bước 1 (Kiểm toán dòng PAH tại nephron):</b> Tổng tốc độ bài xuất PAH ra nước tiểu là <code>U<sub>PAH</sub> × V = 9.60 × 1.50 = 14.40 mg/phút</code>, gồm hai nguồn: lượng lọc qua cầu thận <code>GFR × P<sub>PAH</sub> = 120 × 0.020 = 2.40 mg/phút</code> và lượng bài tiết tích cực qua thành ống lượn gần <code>14.40 − 2.40 = 12.00 mg/phút</code>.</p><p><b>Bước 2 (Tính thể tích máu toàn phần mang đủ 14.40 mg PAH mỗi phút):</b> Vì PAH chỉ hòa tan trong pha huyết tương (chiếm <code>60%</code> thể tích máu), mỗi mL máu toàn phần chứa <code>0.60 × 0.020 = 0.012 mg PAH</code>. Do đó lưu lượng máu toàn phần cần thiết là <code>RBF = 14.40 / 0.012 = 1200 mL/phút</code>.</p>`
      }
    ],
    finalAnswerHtml: `Lưu lượng máu toàn phần chảy qua hai thận là <code>RBF = 1200 mL/phút</code> (<code>1.20 L/phút</code>, với <code>GFR = 120 mL/phút</code>).`,
    answerCalcHtml: `<code>ERPF = (9.60 × 1.50) / 0.020 = 720 mL/phút</code> ⇒ <code>RBF = 720 / (1 − 0.40) = 1200 mL/phút</code>.`,
    answerVerifyHtml: `Trong <code>1200 mL/phút</code> máu toàn phần có <code>480 mL/phút</code> hồng cầu và <code>720 mL/phút</code> huyết tương; trong <code>720 mL/phút</code> huyết tương có <code>120 mL/phút</code> được lọc vào bao Bowman.`,
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Hai cái bẫy hạ gục nhiều thí sinh nhất trong đề VBO và USABO Semifinal là: (1) Chia cho <code>Hct = 0.40</code> thay vì chia cho <code>(1 − Hct) = 0.60</code> (ra kết quả sai <code>720 / 0.40 = 1800 mL/phút</code>!); (2) Dừng lại ở <code>ERPF = 720 mL/phút</code> (quên rằng hệ số thanh thải chỉ đo thể tích <i>huyết tương</i> chứ chưa bao gồm thể tích khối hồng cầu!).</p>`,
    mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Thực tế trong lâm sàng khoảng 10% máu thận đi nuôi vùng tủy sâu và vỏ bao thận không đi qua ống lượn gần (tỉ lệ trích xuất PAH thực tế <code>E<sub>PAH</sub> ≈ 0.90</code>); khi đề bài cho thêm nồng độ PAH tĩnh mạch thận <code>V<sub>PAH</sub> &gt; 0</code>, lưu lượng huyết tương thận thực sự là <code>RPF = (U<sub>PAH</sub> × V) / (P<sub>PAH</sub> − V<sub>PAH</sub>)</code>!</p>`,

    exam2: {
      title: `Mức Tái Hấp Thu Tối Đa Tm Của Kênh SGLT Ở Bệnh Nhân Đái Tháo Đường Có Đường Niệu`,
      exam: `Đề Chọn HSG Quốc Gia VBO & Tuyển Tập IBO`,
      twistSummary: `Áp dụng phương trình cân bằng khối lượng tại ống lượn gần (Tải lượng lọc = Tái hấp thu tối đa Tm + Tốc độ bài xuất) kết hợp quy đổi đơn vị lâm sàng mg/dL sang mg/mL.`,
      answerUnit: 'mg/phút',
      answerTolerance: { value: 325, relTol: 0.005, absTol: 1.0 },
      answerPlaceholder: 'Nhập mức tái hấp thu Glucose tối đa Tm (mg/phút)...',
      acceptedAnswers: ['325', '325.0'],
      statementHtml: `<p>Ở người bình thường (đường huyết lúc đói <code>80–100 mg/dL</code>), toàn bộ glucose lọc qua cầu thận đều được các protein đồng vận chuyển <code>Na⁺–Glucose</code> (<code>SGLT2</code> và <code>SGLT1</code>) ở ống lượn gần tái hấp thu <code>100%</code> trở lại máu. Tuy nhiên khi đường huyết vượt quá ngưỡng thận làm bão hòa toàn bộ các kênh <code>SGLT</code>, tốc độ tái hấp thu đạt trần cực đại không đổi <code>Tm</code> và phần glucose dư thừa bị thải ra nước tiểu. Xét nghiệm ở một bệnh nhân đái tháo đường chưa điều trị cho các số liệu sau: tốc độ lọc cầu thận (đo qua thanh thải Inulin) là <code>GFR = 125 mL/phút</code>; nồng độ glucose huyết tương động mạch là <code>P(G) = 320 mg/dL</code> (biết <code>1 dL = 100 mL</code>); lưu lượng nước tiểu là <code>V = 2.50 mL/phút</code>; và nồng độ glucose trong nước tiểu là <code>U(G) = 30.0 mg/mL</code>. Biết glucose được lọc tự do <code>100%</code> qua cầu thận và không hề được bài tiết thêm ở ống thận.</p><p>Tính mức <b>tái hấp thu glucose tối đa</b> <code>Tm</code> của hai thận bệnh nhân này (theo đơn vị mg/phút).</p>`,
      hints: [
        `Cẩn thận bẫy đơn vị y khoa ngay ở dòng đầu tiên: P(G) = 320 mg/dL = 320 mg / 100 mL = 3.20 mg/mL! Phải đổi sang mg/mL mới nhân khớp được với GFR = 125 mL/phút!`,
        `Tính Tải lượng lọc (Filtered Load) đi vào bao Bowman mỗi phút: FL = GFR × P(G) (mg/phút).`,
        `Tính Tốc độ bài xuất (Excretion Rate) ra nước tiểu mỗi phút: E = U(G) × V (mg/phút). Khi đã có đường niệu rõ rệt (kênh SGLT đã bão hòa hoàn toàn), mức tái hấp thu tối đa là Tm = FL − E!`
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Các chất vận chuyển <code>SGLT2/SGLT1</code> trên màng bàn chải ống lượn gần tuân theo động học bão hòa giống hệt enzyme Michaelis–Menten! Khi tải lượng lọc vượt quá công suất bơm tối đa <code>T<sub>m</sub></code>, phần chênh lệch tràn thẳng xuống nước tiểu đồng thời kéo nước theo gây triệu chứng <i>đa niệu thẩm thấu (osmotic diuresis)</i> ở bệnh nhân đái tháo đường!</p><ol><li>Đổi <code>P<sub>G</sub> = 320 mg/dL = 3.20 mg/mL</code> ⇒ Tải lượng lọc cầu thận: <code>125 × 3.20 = 400 mg/phút</code>.</li><li>Lượng glucose thất thoát ra nước tiểu: <code>30.0 × 2.50 = 75 mg/phút</code> ⇒ Phần đã được ống lượn gần giữ lại ở mức trần bão hòa là <code>T<sub>m</sub> = 400 − 75 = 325 mg/phút</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Đồng nhất đơn vị nồng độ glucose huyết tương và tính tải lượng lọc FL):</b><br/>Đổi <code>P<sub>G</sub> = 320 mg/dL = 320 / 100 = 3.20 mg/mL</code>. Lượng glucose lọc qua cầu thận vào dịch lọc đầu mỗi phút là:</p><div class="math-block">FL<sub>G</sub> = GFR × P<sub>G</sub> = 125 mL/phút × 3.20 mg/mL = 400 mg/phút</div><p><b>Bước 2 (Tính tốc độ bài xuất glucose ra nước tiểu cuối E<sub>G</sub>):</b></p><div class="math-block">E<sub>G</sub> = U<sub>G</sub> × V = 30.0 mg/mL × 2.50 mL/phút = 75 mg/phút</div><p><b>Bước 3 (Áp dụng bảo toàn khối lượng tìm mức tái hấp thu tối đa T<sub>m</sub>):</b><br/>Vì glucose không được bài tiết thêm và sự xuất hiện lượng lớn glucose niệu chứng tỏ các kênh <code>SGLT</code> đã đạt trạng thái bão hòa <code>T<sub>m</sub></code>:</p><div class="math-block">T<sub>m</sub> = FL<sub>G</sub> − E<sub>G</sub> = 400 − 75 = 325 mg/phút</div>`,
      secondWayHtml: `<p><b>Cách 2 (Tính qua hệ số thanh thải Glucose C<sub>G</sub>):</b> Hệ số thanh thải glucose hiện tại của bệnh nhân là <code>C<sub>G</sub> = (U<sub>G</sub> × V) / P<sub>G</sub> = 75 / 3.20 = 23.4375 mL/phút</code>. Thể tích huyết tương được ống thận "cứu" sạch glucose mỗi phút là <code>GFR − C<sub>G</sub> = 125 − 23.4375 = 101.5625 mL/phút</code>; nhân với nồng độ <code>P<sub>G</sub> = 3.20 mg/mL</code> thu được <code>T<sub>m</sub> = 101.5625 × 3.20 = 325 mg/phút</code>.</p>`,
      finalAnswerHtml: `Mức tái hấp thu glucose tối đa của ống thận bệnh nhân là <code>Tm = 325 mg/phút</code>.`,
      answerCalcHtml: `<code>FL = 125 × 3.20 = 400 mg/phút</code>; <code>E = 30.0 × 2.50 = 75 mg/phút</code> ⇒ <code>T<sub>m</sub> = 400 − 75 = 325 mg/phút</code>.`,
      answerVerifyHtml: `Từ <code>T<sub>m</sub> = 325 mg/phút</code> và <code>GFR = 125 mL/phút</code>, suy ra ngưỡng đường huyết lý thuyết của bệnh nhân là <code>T<sub>m</sub> / GFR = 325 / 125 = 2.60 mg/mL = 260 mg/dL</code> (nhỏ hơn <code>320 mg/dL</code>, xác nhận trạng thái bão hòa 100%).`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Bẫy kinh điển không đổi đơn vị mg/dL sang mg/mL</div><p>Trong hồ sơ xét nghiệm bệnh viện, đường huyết luôn ghi theo <code>mg/dL</code> (<code>320 mg/dL</code>) trong khi GFR ghi theo <code>mL/phút</code>! Nếu lấy thẳng <code>125 × 320 = 40 000</code> mà quên chia <code>100</code>, toàn bộ phép tính sẽ sai lệch hàng trăm lần. Ngoài ra, nhóm thuốc điều trị đái tháo đường và suy tim hiện đại <i>SGLT2 inhibitors (dapagliflozin, empagliflozin)</i> hoạt động chính bằng cách chủ động hạ thấp <code>T<sub>m</sub></code> này để thải bớt đường qua thận!</p>`
    },

    exam3: {
      title: `Hệ Số Thanh Thải Nước Tự Do C(H₂O) Và Tác Động Của ADH Lên Kênh Aquaporin-2 Ống Góp`,
      exam: `USABO Semifinal & Sinh Lý Thận Costanzo / IBO`,
      twistSummary: `Định lượng sự đảo dấu của hệ số thanh thải nước tự do từ dương (đái tháo nhạt mất nước) sang âm (cô đặc nước tiểu bảo tồn nước) sau khi kích hoạt thụ thể V₂ bằng Desmopressin.`,
      answerUnit: 'mL/phút',
      answerTolerance: { value: -1.5, relTol: 0.01, absTol: 0.02 },
      answerPlaceholder: 'Nhập giá trị C(H₂O) sau điều trị (giữ dấu âm −)...',
      acceptedAnswers: ['-1.5', '-1.50'],
      statementHtml: `<p>Trong sinh lý học thận, <b>hệ số thanh thải thẩm thấu</b> được định nghĩa là <code>C(osm) = [U(osm) × V] / P(osm)</code> (thể tích huyết tương được lọc sạch tổng các hạt chất tan thẩm thấu mỗi phút), còn <b>hệ số thanh thải nước tự do</b> được định nghĩa là <code>C(H₂O) = V − C(osm)</code> (khi <code>C(H₂O) &gt; 0</code> thận đang thải bớt nước tự do làm nước tiểu nhược trương; khi <code>C(H₂O) &lt; 0</code> thận đang thu hồi tiết kiệm nước tự do trả lại máu nhờ hệ thống ngược dòng tủy thận và hormone <code>ADH</code>). Một bệnh nhân đái tháo nhạt trung ương (thiếu hụt <code>ADH</code> từ thùy sau tuyến yên) có áp suất thẩm thấu huyết tương <code>P(osm) = 300 mOsm/L</code>, đang đi tiểu rất nhiều với lưu lượng <code>V₁ = 10.0 mL/phút</code> và nồng độ thẩm thấu nước tiểu rất loãng <code>U(osm)₁ = 75 mOsm/L</code>. Sau khi bệnh nhân được xịt mũi thuốc <i>Desmopressin</i> (chất đồng vận đặc hiệu thụ thể <code>V₂</code> kích hoạt gắn kênh nước <code>Aquaporin-2</code> lên màng đỉnh tế bào ống góp), tốc độ thải tổng chất tan thẩm thấu mỗi phút (<code>U(osm) × V</code>) và <code>P(osm) = 300 mOsm/L</code> giữ không đổi, nhưng nước tiểu được cô đặc lên mức <code>U(osm)₂ = 750 mOsm/L</code>.</p><p>Tính giá trị <b>hệ số thanh thải nước tự do</b> <code>C(H₂O)</code> của bệnh nhân sau khi dùng Desmopressin (theo đơn vị mL/phút, giữ rõ dấu âm nếu giá trị nhỏ hơn 0).</p>`,
      hints: [
        `Sử dụng đại lượng bất biến trước và sau khi dùng Desmopressin: tốc độ bài xuất tổng chất tan U(osm) × V không đổi (vì Desmopressin/AQP2 chủ yếu tăng tái hấp thu NƯỚC ở ống góp)!`,
        `Từ U(osm)₁ × V₁ = 75 × 10.0 = 750 (mOsm/L)·(mL/phút), suy ra ngay hai thông số sau điều trị: hệ số thanh thải thẩm thấu C(osm) = 750 / 300 = 2.50 mL/phút, và lưu lượng nước tiểu mới V₂ = 750 / 750 = 1.00 mL/phút!`,
        `Thay V₂ = 1.00 mL/phút và C(osm) = 2.50 mL/phút vào công thức định nghĩa C(H₂O) = V₂ − C(osm) (chú ý dấu âm!).`
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Hãy hình dung bất kỳ dòng nước tiểu nào <code>V</code> cũng là tổng đại số của hai phần: một phần dịch đẳng trương với máu (<code>C<sub>osm</sub></code>, có nồng độ 300 mOsm/L giống hệt huyết tương) cộng với phần "nước cất tinh khiết thêm vào hoặc rút bớt đi" (<code>C<sub>H2O</sub></code>)!</p><ol><li>Trước điều trị (thiếu ADH): mỗi phút thận thải <code>2.50 mL</code> dịch đẳng trương + <code>7.50 mL</code> nước tinh khiết (<code>C<sub>H2O</sub> = +7.50 mL/phút</code>, tổng <code>V₁ = 10.0 mL/phút</code>).</li><li>Sau khi có Desmopressin mở kênh <code>AQP2</code>: tủy thận ưu trương hút ngược nước về máu làm <code>V₂</code> giảm mạnh còn <code>1.00 mL/phút</code>, nghĩa là thận đã rút bớt <code>1.50 mL</code> nước tinh khiết ra khỏi <code>2.50 mL</code> dịch đẳng trương ⇒ <code>C<sub>H2O</sub> = 1.00 − 2.50 = −1.50 mL/phút</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính hệ số thanh thải thẩm thấu C<sub>osm</sub> bất biến):</b><br/>Tổng lượng chất tan bài xuất mỗi phút không đổi trước và sau khi dùng Desmopressin:</p><div class="math-block">C<sub>osm</sub> = ${F4('U<sub>osm,1</sub> × V<sub>1</sub>', 'P<sub>osm</sub>')} = ${F4('75 × 10.0', '300')} = 2.50 mL/phút</div><p><b>Bước 2 (Tính lưu lượng nước tiểu mới V₂ khi nước tiểu cô đặc đạt 750 mOsm/L):</b></p><div class="math-block">U<sub>osm,2</sub> × V<sub>2</sub> = U<sub>osm,1</sub> × V<sub>1</sub> ⇒ 750 × V<sub>2</sub> = 75 × 10.0 = 750 ⇒ V<sub>2</sub> = 1.00 mL/phút</div><p><b>Bước 3 (Tính hệ số thanh thải nước tự do C<sub>H2O</sub> sau điều trị):</b></p><div class="math-block">C<sub>H2O</sub> = V<sub>2</sub> − C<sub>osm</sub> = 1.00 − 2.50 = −1.50 mL/phút</div><p>(Dấu âm biểu thị thận đang tái hấp thu ròng <code>1.50 mL</code> nước tự do không chất tan trả về tuần hoàn trong mỗi phút).</p>`,
      secondWayHtml: `<p><b>Cách 2 (Công thức rút gọn theo tỉ số U<sub>osm</sub> / P<sub>osm</sub>):</b> Viết lại <code>C<sub>H2O</sub> = V₂ × (1 − U<sub>osm,2</sub> / P<sub>osm</sub>)</code>. Với <code>V₂ = (75 / 750) × 10.0 = 1.00 mL/phút</code> và tỉ số cô đặc nước tiểu <code>U<sub>osm,2</sub> / P<sub>osm</sub> = 750 / 300 = 2.50</code>, ta có ngay <code>C<sub>H2O</sub> = 1.00 × (1 − 2.50) = −1.50 mL/phút</code>.</p>`,
      finalAnswerHtml: `Hệ số thanh thải nước tự do sau khi dùng Desmopressin là <code>C(H₂O) = −1.5 mL/phút</code> (<code>−1.50 mL/phút</code>).`,
      answerCalcHtml: `<code>C<sub>osm</sub> = (75 × 10.0) / 300 = 2.50 mL/phút</code>; <code>V₂ = 750 / 750 = 1.00 mL/phút</code> ⇒ <code>C<sub>H2O</sub> = 1.00 − 2.50 = −1.50 mL/phút</code>.`,
      answerVerifyHtml: `So sánh trước và sau điều trị: lưu lượng nước tiểu giảm 10 lần (từ <code>14.4 L/ngày</code> xuống mức sinh lý bình thường <code>1.44 L/ngày</code>), giúp bệnh nhân tiết kiệm được <code>7.50 − (−1.50) = 9.00 mL/phút</code> nước tinh khiết!`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Bỏ mất dấu âm (−) hoặc quên cập nhật lưu lượng nước tiểu mới V₂</div><p>Hai lỗi thường gặp nhất: (1) Lấy trị tuyệt đối điền <code>+1.5</code> (sai bản chất sinh lý vì <code>+1.5</code> nghĩa là đái ra nước tiểu loãng nhược trương, còn <code>−1.5</code> mới là nước tiểu ưu trương cô đặc!); (2) Quên tính <code>V₂ = 1.00 mL/phút</code> mà vẫn giữ <code>V₁ = 10.0 mL/phút</code> trong công thức mới!</p>`
    },

    exam4: {
      title: `Chẩn Đoán Phân Biệt Rối Loạn Ba Tầng Trục Hạ Đồi – Tuyến Yên – Tuyến Giáp Qua Nghiệm Pháp TRH`,
      exam: `Tuyển Tập Đề Thi IBO & Đề Chọn HSG Quốc Gia VBO`,
      twistSummary: `Giải mã vòng phản hồi âm hai tầng (TRH → TSH → T₄ tự do) kết hợp nghiệm pháp kích thích TRH ngoại sinh để phân biệt suy giáp nguyên phát, thứ phát, tam phát và cường giáp tự miễn Graves.`,
      answerUnit: '',
      answerPlaceholder: 'Nhập mã 4 chữ số theo thứ tự yêu cầu...',
      acceptedAnswers: ['3412'],
      statementHtml: `<p>Trục nội tiết tuyến giáp ở người hoạt động theo cơ chế kích thích xuôi dòng và phản hồi âm hai tầng: vùng dưới đồi tiết <code>TRH</code> kích thích tế bào hướng giáp ở thùy trước tuyến yên tiết <code>TSH</code>; <code>TSH</code> kích thích tuyến giáp tiết hormone <code>T₃/T₄</code>; ngược lại nồng độ <code>T₃/T₄</code> tự do trong máu gây phản hồi âm ức chế cả vùng dưới đồi lẫn thùy trước tuyến yên. Khảo sát 4 bệnh nhân (đánh số <code>1, 2, 3, 4</code>) bằng xét nghiệm nồng độ <code>T₄</code> tự do, <code>TSH</code> huyết tương lúc đói và nghiệm pháp tiêm tĩnh mạch một liều chuẩn <code>TRH</code> ngoại sinh (đo đáp ứng biến thiên <code>TSH</code> sau 30 phút tiêm) thu được bảng lâm sàng sau:</p><p>• <b>Bệnh nhân 1:</b> <code>T₄</code> tự do <b>thấp</b>, <code>TSH</code> nền <b>thấp</b>; sau khi tiêm <code>TRH</code> ngoại sinh, nồng độ <code>TSH</code> <b>tăng lên rõ rệt</b>.<br/>• <b>Bệnh nhân 2:</b> <code>T₄</code> tự do <b>rất cao</b>, <code>TSH</code> nền <b>rất thấp (gần 0)</b>; sau khi tiêm <code>TRH</code> ngoại sinh, <code>TSH</code> vẫn bị ức chế <b>không tăng</b>.<br/>• <b>Bệnh nhân 3:</b> <code>T₄</code> tự do <b>thấp</b>, <code>TSH</code> nền <b>rất cao</b>; sau khi tiêm <code>TRH</code> ngoại sinh, <code>TSH</code> <b>tăng vọt quá mức</b>.<br/>• <b>Bệnh nhân 4:</b> <code>T₄</code> tự do <b>thấp</b>, <code>TSH</code> nền <b>thấp</b>; sau khi tiêm <code>TRH</code> ngoại sinh, nồng độ <code>TSH</code> hoàn toàn <b>không tăng</b>.</p><p>Xác định mã số gồm <code>4 chữ số</code> ghép liền theo đúng thứ tự chẩn đoán sau: <b>[Chữ số 1]</b> Suy giáp nguyên phát (tổn thương tại tuyến giáp); <b>[Chữ số 2]</b> Suy giáp thứ phát (tổn thương tại thùy trước tuyến yên); <b>[Chữ số 3]</b> Suy giáp tam phát (tổn thương tại vùng dưới đồi); <b>[Chữ số 4]</b> Cường giáp tự miễn bệnh Graves/Basedow (kháng thể <code>TRAb</code> kích thích trực tiếp thụ thể TSH tại tuyến giáp).</p>`,
      hints: [
        `Phân nhóm nhanh theo nồng độ T₄ tự do trước: Bệnh nhân 1, 3, 4 đều có T₄ thấp (nhóm SUY GIÁP), duy nhất Bệnh nhân 2 có T₄ rất cao (nhóm CƯỜNG GIÁP)! Kiểm tra vì sao ở Bệnh nhân 2 TSH lại gần 0?`,
        `Trong 3 bệnh nhân suy giáp (1, 3, 4): nếu tổn thương nằm ngay tại tuyến giáp (suy giáp NGUYÊN PHÁT), sự thiếu hụt T₄ làm mất phanh phản hồi âm khiến vùng dưới đồi và tuyến yên khỏe mạnh tăng tiết TSH nền lên RẤT CAO!`,
        `Hai bệnh nhân còn lại (1 và 4) đều có cả T₄ thấp lẫn TSH thấp (suy giáp trung ương). Dùng nghiệm pháp tiêm TRH ngoại sinh để tách đôi: tuyến yên còn nguyên vẹn (chỉ thiếu TRH nội sinh từ vùng dưới đồi — TAM PHÁT) sẽ tăng tiết TSH khi được bơm TRH; tuyến yên bị phá hủy (THỨ PHÁT) sẽ trơ hoàn toàn với TRH!`
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Mọi bài toán chẩn đoán trục nội tiết IBO đều tuân theo quy luật logic mạch điều khiển vòng kín:</p><ol><li><b>Hormone đích (<code>T₄</code>) ngược chiều với hormone tuyến yên (<code>TSH</code>):</b> Lỗi nằm ở khâu cuối (tuyến giáp tự hỏng → <code>T₄↓, TSH↑↑</code> ở <b>BN 3</b>; hoặc kháng thể <code>TRAb</code> cướp quyền kích thích tuyến giáp → <code>T₄↑↑</code> đạp phanh phản hồi âm đè bẹp tuyến yên làm <code>TSH↓↓</code> ở <b>BN 2</b>).</li><li><b>Hormone đích cùng chiều thấp với <code>TSH</code> (<code>T₄↓, TSH↓</code>):</b> Lỗi nằm ở tầng chỉ huy phía trên; bơm <code>TRH</code> từ ngoài vào đóng vai trò "phép thử thông mạch" trực tiếp cho thùy trước tuyến yên (đáp ứng = lỗi dưới đồi <b>BN 1</b>; câm = lỗi tuyến yên <b>BN 4</b>) ⇒ Mã thứ tự là <code>3412</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Chẩn đoán Chữ số 1 — Suy giáp nguyên phát tại tuyến giáp):</b><br/>Tuyến giáp tổn thương làm <code>T₄</code> tự do giảm thấp → giải phóng ức chế phản hồi âm lên vùng dưới đồi và tuyến yên đang nguyên vẹn → <code>TSH</code> nền tăng rất cao và tế bào tuyến yên tăng biểu hiện thụ thể TRH nên đáp ứng vọt mạnh khi tiêm TRH ⇒ <b>Bệnh nhân 3</b>.</p><p><b>Bước 2 (Chẩn đoán Chữ số 2 &amp; Chữ số 3 — Phân biệt tuyến yên và vùng dưới đồi):</b><br/>• <b>Suy giáp thứ phát (hỏng thùy trước tuyến yên):</b> Tế bào hướng giáp bị tổn thương nên không tiết được <code>TSH</code> (<code>TSH</code> thấp → <code>T₄</code> thấp), và ngay cả khi tiêm <code>TRH</code> ngoại sinh cũng không thể tiết <code>TSH</code> ⇒ <b>Bệnh nhân 4</b>.<br/>• <b>Suy giáp tam phát (hỏng vùng dưới đồi):</b> Thiếu <code>TRH</code> nội sinh nên bình thường <code>TSH</code> thấp và <code>T₄</code> thấp; nhưng tế bào tuyến yên còn lành lặn nên khi cung cấp <code>TRH</code> ngoại sinh thì tuyến yên lập tức tăng tiết <code>TSH</code> ⇒ <b>Bệnh nhân 1</b>.</p><p><b>Bước 3 (Chẩn đoán Chữ số 4 — Cường giáp tự miễn Graves/Basedow):</b><br/>Kháng thể tự miễn <code>TRAb</code> gắn và kích hoạt liên tục thụ thể TSH trên nang giáp làm <code>T₄</code> tự do tăng rất cao; nồng độ <code>T₄</code> cao quay ngược lại ức chế mạnh thùy trước tuyến yên làm <code>TSH</code> nền tụt về gần 0 và không đáp ứng với <code>TRH</code> ⇒ <b>Bệnh nhân 2</b>.<br/>Ghép đúng thứ tự 4 yêu cầu thu được mã <code>3412</code>.</p>`,
      secondWayHtml: `<p><b>Cách 2 (Bảng chân trị dấu biến thiên 3 thông số [T₄, TSH nền, ΔTSH sau TRH]):</b><br/>• Nguyên phát tuyến giáp: <code>[↓, ↑↑, ↑↑]</code> → khớp duy nhất <b>BN 3</b>.<br/>• Thứ phát tuyến yên: <code>[↓, ↓, 0]</code> → khớp duy nhất <b>BN 4</b>.<br/>• Tam phát vùng dưới đồi: <code>[↓, ↓, ↑]</code> → khớp duy nhất <b>BN 1</b>.<br/>• Cường giáp Graves (<code>TRAb⁺</code>): <code>[↑↑, ↓↓, 0]</code> → khớp duy nhất <b>BN 2</b>.<br/>⇒ Chuỗi mã chẩn đoán: <code>3412</code>.</p>`,
      finalAnswerHtml: `Mã chẩn đoán 4 bệnh nhân theo thứ tự (Nguyên phát – Thứ phát – Tam phát – Cường giáp Graves) là <code>3412</code>.`,
      answerCalcHtml: `Nguyên phát = <code>3</code>; Thứ phát (tuyến yên) = <code>4</code>; Tam phát (hạ đồi) = <code>1</code>; Graves = <code>2</code> ⇒ <code>3412</code>.`,
      answerVerifyHtml: `Đối chiếu thêm kích thước tuyến giáp (bướu cổ): Bệnh nhân 2 và Bệnh nhân 3 (nếu do thiếu iốt/Hashimoto giai đoạn đầu) có kích thích thụ thể TSH cao nên tuyến giáp phì đại; Bệnh nhân 1 và 4 thiếu TSH nên tuyến giáp teo nhỏ!`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Đảo ngược thứ tự Thứ phát (tuyến yên) với Tam phát (vùng dưới đồi)</div><p>Rất nhiều học sinh nhớ đúng cơ chế nghiệm pháp TRH nhưng lại gọi nhầm tổn thương vùng dưới đồi là "thứ phát"! Trong danh pháp Nội tiết học quốc tế, tính từ tuyến đích đếm ngược lên: <b>Nguyên phát (cấp 1)</b> = Tuyến đích (Giáp); <b>Thứ phát (cấp 2)</b> = Tuyến yên; <b>Tam phát (cấp 3)</b> = Vùng dưới đồi!</p>`
    }
  },

  // ==========================================================================
  // CHUYÊN ĐỀ 405: PHẢ HỆ HAI BỆNH KẾT HỢP (CÓ HOÁN VỊ TRÊN X) & XÁC SUẤT BAYES
  // ==========================================================================
  {
    id: 405,
    grade: 4,
    domain: 'gen',
    curriculumRank: 5,
    traditions: ['vn', 'intl'],
    topic: `Chuyên đề 5: Phả Hệ Hai Bệnh Kết Hợp (Có Hoán Vị Trên X) & Xác Suất Hậu Nghiệm Bayes`,
    shortTitle: `Phả Hệ Hai Bệnh Kết Hợp (Có Hoán Vị Trên X) & Xác Suất Hậu Nghiệm`,
    title: `Phả Hệ Hai Bệnh Phân Ly Độc Lập (PKU Trên NST Thường & Máu Khó Đông Trên NST X)`,
    exam: `Đề Chọn HSG Quốc Gia VBO & Tuyển Tập Di Truyền Người IBO`,
    stars: 4,
    vizId: 'bio_405_complexped',
    vizTitle: `Sơ Đồ Cây Phả Hệ Kép Ba Thế Hệ, Hoán Vị Gen Trên NST X & Cập Nhật Xác Suất Hậu Nghiệm Bayes`,
    vizGuideHtml: `Nhấp vào từng thành viên trên cây phả hệ hoặc kéo thanh trượt tham số (tần số hoán vị / số người con bình thường đã sinh) để xem phân phối kiểu gen và xác suất sinh con.`,
    answerUnit: '',
    answerPlaceholder: 'Nhập xác suất dưới dạng phân số tối giản a/b...',
    acceptedAnswers: ['11/36'],
    statementHtml: `<p>Xét phả hệ một gia đình đối với hai bệnh di truyền hiếm gặp phân ly độc lập nhau: bệnh <i>Phenylketon niệu (PKU)</i> do alen lặn <code>a</code> trên nhiễm sắc thể thường số 12 quy định (<code>A</code> trội hoàn toàn quy định bình thường), và bệnh <i>Máu khó đông Hemophilia A</i> do alen lặn <code>Xʰ</code> trên vùng không tương đồng của nhiễm sắc thể giới tính <code>X</code> quy định (<code>Xᴴ</code> trội hoàn toàn quy định đông máu bình thường):</p><p>• <b>Bên nội:</b> Ông nội (<code>I-1</code>) và Bà nội (<code>I-2</code>) đều hoàn toàn không mắc cả hai bệnh, sinh được một người con trai mắc bệnh PKU (<code>II-1</code>) và một người con trai hoàn toàn bình thường về cả hai tính trạng là <b>Anh Nam (<code>II-2</code>)</b>.<br/>• <b>Bên ngoại:</b> Ông ngoại (<code>I-3</code>) chỉ mắc bệnh máu khó đông (không mắc PKU) kết hôn với Bà ngoại (<code>I-4</code>) hoàn toàn không mắc cả hai bệnh, sinh được một người con gái chỉ mắc bệnh PKU (<code>II-3</code>) và một người con gái hoàn toàn bình thường về cả hai tính trạng là <b>Chị Mai (<code>II-4</code>)</b>.</p><p>Anh Nam (<code>II-2</code>) kết hôn với Chị Mai (<code>II-4</code>). Tính xác suất (viết dưới dạng phân số tối giản <code>a/b</code>) để đứa con đầu lòng của cặp vợ chồng này <b>chỉ mắc đúng một trong hai bệnh</b> trên.</p>`,
    hints: [
      `Vì hai locus nằm trên NST thường và NST giới tính X phân ly độc lập hoàn toàn, hãy tách bài toán làm hai bài toán con riêng biệt cho từng bệnh rồi mới ghép xác suất!`,
      `Bệnh 1 (PKU trên NST thường): cả bố mẹ của Anh Nam lẫn bố mẹ của Chị Mai đều bình thường nhưng sinh con mắc PKU (aa) ⇒ Bốn bậc phụ huynh thế hệ I đều có kiểu gen Aa! Vì Anh Nam và Chị Mai không mắc PKU nên xác suất mang kiểu gen dị hợp Aa của mỗi người là 2/3 (không phải 1/2!).`,
      `Bệnh 2 (Máu khó đông trên X): Anh Nam là XᴴY; Chị Mai bình thường nhưng có bố mắc máu khó đông (XʰY) nên Chị Mai chắc chắn 100% có kiểu gen XᴴXʰ! Sau khi có P(mắc PKU) và P(mắc Hemophilia), áp dụng công thức "chỉ đúng 1 trong 2 biến cố": P₁(1 − P₂) + (1 − P₁)P₂!`
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Sức mạnh của phương pháp <b>tách từng tính trạng độc lập</b> trong phả hệ VBO là biến một bảng Punnett 16–32 ô rắc rối thành hai phép nhân phân số sơ cấp, đồng thời tránh được sai lầm sót trường hợp!</p><ol><li><b>Bước mở khóa 1 (Bệnh PKU):</b> <code>P(Nam = Aa) = 2/3</code> và <code>P(Mai = Aa) = 2/3</code> ⇒ Xác suất con mắc PKU (<code>aa</code>) là <code>P₁ = (2/3) × (2/3) × (1/4) = 1/9</code> (không mắc là <code>8/9</code>).</li><li><b>Bước mở khóa 2 (Bệnh Hemophilia A):</b> <code>XᴴY × XᴴXʰ</code> sinh con mắc bệnh (<code>XʰY</code>) với xác suất <code>P₂ = 1/4</code> (không mắc là <code>3/4</code>) ⇒ Chỉ mắc đúng 1 bệnh: <code>(1/9)(3/4) + (8/9)(1/4) = 11/36</code>!</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Tách hai bệnh độc lập ★',
        title: 'Biện luận xác suất từng bệnh rồi cộng hai biến cố xung khắc "chỉ mắc 1 bệnh"',
        bodyHtml: `<p><b>Bước 1 (Xét riêng bệnh PKU trên nhiễm sắc thể thường):</b><br/>• Bên nội: <code>I-1 (A-) × I-2 (A-)</code> sinh con <code>II-1 (aa)</code> ⇒ Cả <code>I-1</code> và <code>I-2</code> đều là <code>Aa</code>. Anh Nam (<code>II-2</code>) có kiểu hình bình thường (<code>A-</code>) nên phân phối kiểu gen là <code>1/3 AA : 2/3 Aa</code>.<br/>• Bên ngoại: <code>I-3 (A-) × I-4 (A-)</code> sinh con <code>II-3 (aa)</code> ⇒ Cả <code>I-3</code> và <code>I-4</code> đều là <code>Aa</code>. Chị Mai (<code>II-4</code>) bình thường nên cũng có phân phối <code>1/3 AA : 2/3 Aa</code>.<br/>• Xác suất con đầu lòng mắc PKU (<code>aa</code>) là:</p><div class="math-block">P<sub>1</sub> = ${F4('2', '3')} × ${F4('2', '3')} × ${F4('1', '4')} = ${F4('1', '9')} ⇒ 1 − P<sub>1</sub> = ${F4('8', '9')}</div><p><b>Bước 2 (Xét riêng bệnh Máu khó đông Hemophilia A trên NST X):</b><br/>• Anh Nam bình thường có kiểu gen <code>XᴴY</code>.<br/>• Ông ngoại <code>I-3</code> mắc bệnh (<code>XʰY</code>) truyền chắc chắn alen <code>Xʰ</code> cho con gái Chị Mai; vì Chị Mai bình thường nên Chị Mai chắc chắn <code>100%</code> có kiểu gen <code>XᴴXʰ</code>.<br/>• Phép lai <code>XᴴY × XᴴXʰ</code> cho đời con gồm <code>1/4 XᴴXᴴ : 1/4 XᴴXʰ : 1/4 XᴴY : 1/4 XʰY</code> ⇒ Xác suất con mắc máu khó đông (<code>XʰY</code>) là <code>P₂ = 1/4</code>, không mắc là <code>1 − P₂ = 3/4</code>.</p><p><b>Bước 3 (Tính xác suất con chỉ mắc đúng một trong hai bệnh):</b></p><div class="math-block">P = P<sub>1</sub>(1 − P<sub>2</sub>) + (1 − P<sub>1</sub>)P<sub>2</sub> = ${F4('1', '9')} × ${F4('3', '4')} + ${F4('8', '9')} × ${F4('1', '4')} = ${F4('3 + 8', '36')} = ${F4('11', '36')}</div>`
      },
      {
        tab: 'Cách 2: Bù trừ không gian mẫu toàn phần',
        title: 'Lấy 1 trừ đi xác suất không mắc bệnh nào và xác suất mắc đồng thời cả 2 bệnh',
        bodyHtml: `<p><b>Bước 1 (Tính xác suất hai biến cố cực đoan):</b><br/>• Không mắc cả hai bệnh: <code>P(0 bệnh) = (8/9) × (3/4) = 24/36</code>.<br/>• Mắc đồng thời cả hai bệnh: <code>P(2 bệnh) = (1/9) × (1/4) = 1/36</code>.</p><p><b>Bước 2 (Lấy phần bù):</b> Xác suất chỉ mắc đúng 1 bệnh là <code>P(1 bệnh) = 1 − 24/36 − 1/36 = 11/36</code>.</p>`
      }
    ],
    finalAnswerHtml: `Xác suất đứa con đầu lòng chỉ mắc đúng một trong hai bệnh là <code>11/36</code> (<code>≈ 30.56%</code>).`,
    answerCalcHtml: `<code>P(PKU) = 1/9</code>, <code>P(Hemophilia) = 1/4</code> ⇒ <code>(1/9)(3/4) + (8/9)(1/4) = 11/36</code>.`,
    answerVerifyHtml: `Tổng đủ 4 trạng thái kiểu hình của con: <code>24/36 (khỏe mạnh) + 3/36 (chỉ PKU) + 8/36 (chỉ Hemophilia) + 1/36 (mắc cả 2) = 36/36 = 1</code>.`,
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Ba lỗi phổ biến nhất ở bài phả hệ kép: (1) Lấy xác suất dị hợp <code>Aa</code> của người bình thường là <code>1/2</code> thay vì <code>2/3</code> (quên loại <code>aa</code> khỏi không gian mẫu!); (2) Nhầm "chỉ mắc đúng 1 bệnh" với "mắc ít nhất 1 bệnh" nên lấy <code>1 − 24/36 = 12/36 = 1/3</code> (quên trừ đi <code>1/36</code> trường hợp mắc đồng thời cả hai bệnh!); (3) Cho Chị Mai có xác suất <code>1/2 XᴴXʰ</code> trong khi bố của chị là <code>XʰY</code> truyền <code>100% Xʰ</code>!</p>`,
    mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Nếu siêu âm đã biết trước thai nhi đầu lòng là <b>bé gái</b>, xác suất bé chỉ mắc đúng 1 trong 2 bệnh sẽ lập tức giảm xuống còn bao nhiêu? (Vì bé gái nhận <code>Xᴴ</code> từ bố Anh Nam nên <code>P₂ = 0</code> không thể mắc máu khó đông ⇒ xác suất chỉ còn <code>P₁ × 1 = 1/9</code>!).</p>`,

    exam2: {
      title: `Hai Bệnh Di Truyền Liên Kết Cùng Trên Nhiễm Sắc Thể X Có Hoán Vị Gen (Mù Màu & Hemophilia)`,
      exam: `Đề Chọn HSG Quốc Gia VBO & Tuyển Tập IBO`,
      twistSummary: `Xác định chắc chắn kiểu gen dị hợp tử chéo Xᵐᴴ / Xᴹʰ của người mẹ qua hai thế hệ và tính xác suất sinh con hoàn toàn bình thường khi có hoán vị gen f = 10%.`,
      answerUnit: '%',
      answerTolerance: { value: 52.5, relTol: 0.005, absTol: 0.05 },
      answerPlaceholder: 'Nhập xác suất % sinh con thứ hai không mắc cả hai bệnh...',
      acceptedAnswers: ['52.5', '52.50'],
      statementHtml: `<p>Ở người, hai locus gen lặn quy định tật mù màu đỏ – lục (<code>m</code>, alen trội <code>M</code> nhìn màu bình thường) và bệnh máu khó đông Hemophilia A (<code>h</code>, alen trội <code>H</code> đông máu bình thường) cùng nằm trên vùng không tương đồng của nhiễm sắc thể giới tính <code>X</code> và cách nhau <code>10 cM</code> (tần số hoán vị gen trong giảm phân tạo trứng ở nữ giới là <code>f = 10%</code>). Trong một gia đình, <b>Chị Lan</b> có kiểu hình hoàn toàn bình thường về cả hai tính trạng trên, nhưng có bố đẻ chỉ bị mù màu (không bị máu khó đông: <code>XᵐᴴY</code>). Chị Lan kết hôn với <b>Anh Minh</b> có kiểu hình hoàn toàn bình thường về cả hai tính trạng (<code>XᴹᴴY</code>); đứa con trai đầu lòng của họ sinh ra chỉ mắc bệnh máu khó đông (nhìn màu bình thường: <code>XᴹʰY</code>).</p><p>Tính xác suất (theo đơn vị <code>%</code>) để ở lần sinh thứ hai (không sinh đôi), vợ chồng Chị Lan – Anh Minh sinh được một người con (tính chung cả trai hoặc gái) <b>hoàn toàn không mắc cả hai bệnh</b> trên (biết không phát sinh đột biến mới).</p>`,
      hints: [
        `Biện luận xác định chắc chắn 100% pha liên kết hai chiếc NST X của Chị Lan trước: từ bố đẻ (XᵐᴴY), Chị Lan chắc chắn nhận 1 chiếc Xᵐᴴ!`,
        `Vì Chị Lan nhìn màu bình thường, chiếc X thứ hai (nhận từ mẹ) phải mang alen trội M; đồng thời vì Chị Lan truyền alen h cho con trai đầu lòng XᴹʰY, chiếc X thứ hai của Chị Lan bắt buộc phải mang alen h ⇒ Kiểu gen của Chị Lan chắc chắn 100% là dị hợp tử CHÉO Xᵐᴴ / Xᴹʰ!`,
        `Với kiểu gen dị hợp chéo Xᵐᴴ / Xᴹʰ và f = 10%, giao tử bình thường Xᴹᴴ là giao tử HOÁN VỊ chiếm f / 2 = 5%! Cộng xác suất sinh con gái bình thường (50% nhận Xᴹᴴ từ bố) với con trai bình thường (nhận Y từ bố × nhận Xᴹᴴ từ mẹ)!`
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Đây là bài toán lập luận <i>pha liên kết (linkage phase)</i> sắc sảo nhất của đề VBO: đứa con trai đầu lòng <code>XᴹʰY</code> đóng vai trò "chứng nhân di truyền" khẳng định mẹ mang alen <code>h</code> trên chiếc <code>X</code> đối diện với <code>Xᵐᴴ</code> (tức <code>Xᵐᴴ / Xᴹʰ</code>), mà hoàn toàn không cần biết trước kiểu gen của bà ngoại!</p><ol><li>Chị Lan (<code>Xᵐᴴ / Xᴹʰ, f = 10%</code>) tạo 4 loại trứng: liên kết <code>Xᵐᴴ = Xᴹʰ = 45%</code>; hoán vị <code>Xᴹᴴ = Xᵐʰ = 5%</code>.</li><li>Anh Minh (<code>XᴹᴴY</code>) cho <code>50% Xᴹᴴ</code> (sinh <code>50%</code> con gái đều bình thường cả 2 tính trạng!) và <code>50% Y</code> (chỉ ghép với trứng <code>5% Xᴹᴴ</code> mới cho con trai bình thường: <code>0.50 × 5% = 2.5%</code>) ⇒ Tổng <code>50% + 2.5% = 52.5%</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Chứng minh kiểu gen dị hợp chéo Xᵐᴴ / Xᴹʰ của Chị Lan):</b><br/>• Bố đẻ của Chị Lan có kiểu gen <code>XᵐᴴY</code> nên truyền chắc chắn chiếc <code>Xᵐᴴ</code> cho Chị Lan.<br/>• Bản thân Chị Lan nhìn màu bình thường nên chiếc <code>X</code> còn lại phải mang alen <code>M</code>; đồng thời Chị Lan sinh con trai đầu lòng <code>XᴹʰY</code> (nhận <code>Y</code> từ Anh Minh) nên Chị Lan phải sở hữu alen <code>h</code> trên chiếc <code>X</code> còn lại đó.<br/>⇒ Kiểu gen của Chị Lan chắc chắn <code>100%</code> là dị hợp chéo <code>Xᵐᴴ / Xᴹʰ</code>.</p><p><b>Bước 2 (Xác định tỉ lệ các loại giao tử của vợ và chồng):</b><br/>• Chị Lan (<code>f = 10%</code>): giao tử liên kết <code>Xᵐᴴ = Xᴹʰ = 45%</code>; giao tử hoán vị <code>Xᴹᴴ = Xᵐʰ = 5%</code>.<br/>• Anh Minh (<code>XᴹᴴY</code>): giao tử <code>Xᴹᴴ = 50%</code> và <code>Y = 50%</code>.</p><p><b>Bước 3 (Tính xác suất đứa con thứ hai không mắc cả hai bệnh):</b><br/>• Trường hợp sinh con gái (nhận <code>Xᴹᴴ</code> từ bố với xác suất <code>50%</code>): đều có kiểu hình bình thường cả hai tính trạng (<code>50%</code>).<br/>• Trường hợp sinh con trai bình thường cả hai tính trạng (<code>XᴹᴴY</code>): nhận <code>Y</code> từ bố (<code>50%</code>) và trứng hoán vị <code>Xᴹᴴ</code> từ mẹ (<code>5%</code>) ⇒ <code>0.50 × 5% = 2.5%</code>.<br/>• Tổng xác suất: <code>P = 50% + 2.5% = 52.5%</code>.</p>`,
      secondWayHtml: `<p><b>Cách 2 (Liệt kê đủ 100% các nhóm con trai mang bệnh để lấy phần bù):</b> Chỉ có con trai mới có thể biểu hiện bệnh: con trai chỉ mù màu (<code>XᵐᴴY = 0.50 × 45% = 22.5%</code>), con trai chỉ máu khó đông (<code>XᴹʰY = 0.50 × 45% = 22.5%</code>), và con trai mắc cả hai bệnh do hoán vị (<code>XᵐʰY = 0.50 × 5% = 2.5%</code>). Tổng tỉ lệ con mắc ít nhất một bệnh là <code>22.5% + 22.5% + 2.5% = 47.5%</code> ⇒ Tỉ lệ con hoàn toàn bình thường là <code>100% − 47.5% = 52.5%</code>.</p>`,
      finalAnswerHtml: `Xác suất đứa con thứ hai hoàn toàn không mắc cả hai bệnh là <code>52.5%</code>.`,
      answerCalcHtml: `Con gái bình thường: <code>50%</code> + Con trai bình thường (<code>XᴹᴴY</code>): <code>50% × (10% / 2) = 2.5%</code> ⇒ Tổng <code>= 52.5%</code>.`,
      answerVerifyHtml: `Trong giới nam sinh ra từ cặp vợ chồng này, tới <code>95%</code> mắc ít nhất 1 bệnh (<code>45%</code> mù màu, <code>45%</code> máu khó đông, <code>5%</code> mắc cả hai) và chỉ có <code>5%</code> con trai bình thường nhờ trao đổi chéo!`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Nhầm thành kiểu gen dị hợp đều hoặc quên nhân 1/2 giới tính nam</div><p>Nếu không phân tích kỹ nguồn gốc 2 NST <code>X</code> mà viết nhầm Chị Lan thành dị hợp đều <code>Xᴹᴴ / Xᵐʰ</code>, học sinh sẽ tính ra <code>50% + 0.50 × 45% = 72.5%</code> (sai hoàn toàn!). Lỗi thứ hai là cộng thẳng <code>50% + 5% = 55%</code> do quên nhân xác suất <code>0.50</code> tinh trùng mang <code>Y</code>.</p>`
    },

    exam3: {
      title: `Cập Nhật Xác Suất Hậu Nghiệm Bayes Sau Khi Cặp Vợ Chồng Đã Sinh Ba Người Con Bình Thường`,
      exam: `USABO Semifinal, Tuyển Tập IBO & Tư Vấn Di Truyền Y Học`,
      twistSummary: `Vận dụng định lý Bayes cập nhật giảm xác suất người bố mang kiểu gen dị hợp Aa dựa trên bằng chứng thực nghiệm đã sinh liên tiếp 3 người con khỏe mạnh.`,
      answerUnit: '',
      answerPlaceholder: 'Nhập phân số tối giản a/b...',
      acceptedAnswers: ['27/236'],
      statementHtml: `<p>Bệnh xơ nang (<i>Cystic Fibrosis</i>) ở người do một alen lặn <code>a</code> nằm trên nhiễm sắc thể thường số 7 quy định (alen <code>A</code> trội hoàn toàn quy định kiểu hình khỏe mạnh bình thường). <b>Anh Hùng</b> hoàn toàn khỏe mạnh, có bố và mẹ đều khỏe mạnh nhưng có một em gái ruột mắc bệnh xơ nang (<code>aa</code>). Anh Hùng kết hôn với <b>Chị Thảo</b> — một người phụ nữ khỏe mạnh biết chắc chắn <code>100%</code> là thể dị hợp mang gen bệnh (<code>Aa</code>, vì mẹ đẻ của Chị Thảo mắc bệnh xơ nang). Tính đến hiện tại, vợ chồng Anh Hùng – Chị Thảo <b>đã sinh được 3 người con ruột ở 3 lần sinh độc lập (không sinh đôi) và cả 3 người con này đều hoàn toàn khỏe mạnh</b>!</p><p>Sử dụng định lý xác suất có điều kiện (hậu nghiệm) Bayes dựa trên thông tin họ đã có 3 người con khỏe mạnh, hãy tính xác suất (viết dưới dạng phân số tối giản <code>a/b</code>) để đứa con thứ tư sắp sinh của cặp vợ chồng này sẽ <b>mắc bệnh xơ nang (<code>aa</code>)</b>.</p>`,
      hints: [
        `Đừng rơi vào ngụy biện "các lần sinh độc lập nên xác suất vẫn là (2/3) × (1/4) = 1/6"! Các lần sinh chỉ độc lập KHI ĐÃ BIẾT kiểu gen của Anh Hùng; còn khi chưa biết Anh Hùng là AA (tiền nghiệm 1/3) hay Aa (tiền nghiệm 2/3), việc sinh 3 con liên tiếp đều không bị bệnh là bằng chứng mạnh mẽ nghiêng về khả năng Anh Hùng là AA!`,
        `Xét biến cố quan sát E = "sinh 3 con độc lập đều khỏe mạnh khi mẹ là Aa": nếu Hùng là H₁ (AA) thì P(E | H₁) = 1³ = 1; nếu Hùng là H₂ (Aa) thì mỗi lần sinh con khỏe có xác suất 3/4 nên P(E | H₂) = (3/4)³ = 27/64!`,
        `Áp dụng định lý Bayes tính xác suất hậu nghiệm P(Hùng là Aa | E) = [(2/3) × (27/64)] / [(1/3) × 1 + (2/3) × (27/64)], sau đó nhân với 1/4 để ra xác suất đứa con thứ tư mắc bệnh aa!`
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Đây là bài toán phân biệt thí sinh Đội tuyển Quốc gia / IBO với học sinh giải di truyền cơ học: khi một tham số ẩn (kiểu gen <code>AA</code> hay <code>Aa</code> của bố) chưa xác định chắc chắn, mỗi đứa con khỏe mạnh chào đời là một "phép thử lai phân tích ngẫu nhiên" giúp cập nhật độ tin cậy theo <b>Định lý Bayes</b>!</p><ol><li>Trọng số khả năng cho <code>H₁ (AA)</code>: <code>(1/3) × 1 = 1/3 = 64/192</code>. Trọng số khả năng cho <code>H₂ (Aa)</code>: <code>(2/3) × (27/64) = 54/192</code>.</li><li>Xác suất hậu nghiệm Anh Hùng mang <code>Aa</code> giảm từ <code>2/3 (≈ 66.7%)</code> xuống còn <code>54 / (64 + 54) = 54/118 = 27/59 (≈ 45.8%)</code> ⇒ Nhân <code>1/4</code> cho đứa con thứ tư ra <code>27/236</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Thiết lập phân phối tiền nghiệm trước khi sinh con của Anh Hùng):</b><br/>Bố mẹ Anh Hùng bình thường sinh em gái <code>aa</code> nên bố mẹ đều là <code>Aa</code>. Anh Hùng khỏe mạnh có hai giả thuyết kiểu gen xung khắc:<br/>• Giả thuyết <code>H₁</code> (Anh Hùng là <code>AA</code>): <code>P(H₁) = 1/3</code>.<br/>• Giả thuyết <code>H₂</code> (Anh Hùng là <code>Aa</code>): <code>P(H₂) = 2/3</code>.<br/>(Chị Thảo đã biết chắc chắn là <code>Aa</code>).</p><p><b>Bước 2 (Tính hàm hợp lý Likelihood của biến cố E = "3 con đầu đều khỏe mạnh"):</b><br/>• Nếu <code>H₁</code> đúng (<code>AA × Aa</code>): 100% con sinh ra đều khỏe mạnh ⇒ <code>P(E | H₁) = 1³ = 1</code>.<br/>• Nếu <code>H₂</code> đúng (<code>Aa × Aa</code>): mỗi người con khỏe mạnh có xác suất <code>3/4</code> ⇒ <code>P(E | H₂) = (3/4)³ = 27/64</code>.</p><p><b>Bước 3 (Cập nhật xác suất hậu nghiệm Bayes cho kiểu gen Aa của Anh Hùng):</b></p><div class="math-block">P(H<sub>2</sub> | E) = ${F4('(2/3) × (27/64)', '(1/3) × 1 + (2/3) × (27/64)')} = ${F4('54', '64 + 54')} = ${F4('54', '118')} = ${F4('27', '59')}</div><p><b>Bước 4 (Tính xác suất đứa con thứ tư mắc bệnh xơ nang aa):</b></p><div class="math-block">P(con thứ 4 mắc bệnh | E) = P(H<sub>2</sub> | E) × ${F4('1', '4')} = ${F4('27', '59')} × ${F4('1', '4')} = ${F4('27', '236')}</div>`,
      secondWayHtml: `<p><b>Cách 2 (Tính trực tiếp bằng định nghĩa xác suất có điều kiện P(A ∩ E) / P(E)):</b><br/>• Xác suất tổng hợp của biến cố <code>E</code> (3 con đầu bình thường): <code>P(E) = (1/3)(1) + (2/3)(27/64) = 118/192 = 59/96</code>.<br/>• Xác suất biến cố giao <code>(E và con thứ 4 mắc bệnh aa)</code> — chỉ xảy ra được khi Anh Hùng là <code>Aa</code>: <code>P(A ∩ E) = (2/3) × (3/4)³ × (1/4) = (2/3) × (27/256) = 54/768 = 27/384</code>.<br/>• Chia hai xác suất: <code>(27/384) ÷ (59/96) = (27 × 96) / (384 × 59) = 27 / (4 × 59) = 27/236</code>!</p>`,
      finalAnswerHtml: `Xác suất hậu nghiệm đứa con thứ tư mắc bệnh xơ nang là <code>27/236</code> (<code>≈ 11.44%</code>).`,
      answerCalcHtml: `<code>P(Aa | 3 con khỏe) = 54 / (64 + 54) = 27/59</code> ⇒ <code>P(con thứ 4 aa) = (27/59) × (1/4) = 27/236</code>.`,
      answerVerifyHtml: `Kiểm tra giới hạn hội tụ: khi số con khỏe mạnh <code>k → ∞</code>, <code>(3/4)ᵏ → 0</code> nên <code>P(Aa | E) → 0</code> (gần như chắc chắn bố là <code>AA</code>); còn khi <code>k = 0</code> công thức trả về đúng <code>(2/3)×(1/4) = 1/6 ≈ 16.67% &gt; 11.44%</code>.`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Ngụy biện "bộ nhớ bằng 0" như tung đồng xu đã biết xác suất</div><p>Hầu hết học sinh chưa học tư duy Bayes đều lập luận: "Con thứ tư độc lập với 3 con đầu nên xác suất vẫn là <code>(2/3) × (1/4) = 1/6</code>"! Khác với đồng xu đồng chất đã biết chắc <code>p = 0.5</code>, ở đây ta đang bốc thăm ngẫu nhiên giữa "đồng xu 1 (bố AA, không bao giờ sinh con bệnh)" và "đồng xu 2 (bố Aa, 25% sinh con bệnh)" — 3 lần tung không ra bệnh làm tăng mạnh khả năng gia đình này đang cầm đồng xu 1!</p>`
    },

    exam4: {
      title: `Độ Thấm Không Hoàn Toàn (Incomplete Penetrance 80%) Kết Hợp Định Lý Bayes Trên Phả Hệ Trội`,
      exam: `Tuyển Tập Đề Thi IBO & Griffiths Genetic Analysis`,
      twistSummary: `Tính xác suất người con không triệu chứng mang ẩn alen bệnh trội D không thấm (20% non-penetrant) bằng Bayes, sau đó nhân tiếp độ thấm 80% khi truyền sang đời cháu.`,
      answerUnit: '',
      answerPlaceholder: 'Nhập xác suất dưới dạng phân số tối giản a/b...',
      acceptedAnswers: ['1/15'],
      statementHtml: `<p>Một hội chứng loạn sản xương hiếm gặp ở người được quy định bởi một alen đột biến <b>trội trên nhiễm sắc thể thường</b> <code>D</code> (alen kiểu dại <code>d</code> quy định bộ xương hoàn toàn bình thường). Tuy nhiên, alen <code>D</code> có <b>độ thấm không hoàn toàn là 80%</b> (nghĩa là trong số những người mang kiểu gen dị hợp tử <code>Dd</code>, chỉ có <code>80%</code> biểu hiện triệu chứng bệnh trên lâm sàng, còn <code>20%</code> hoàn toàn khỏe mạnh không có bất kỳ triệu chứng nào dù vẫn mang alen <code>D</code>; <code>100%</code> người có kiểu gen <code>dd</code> đều bình thường). <b>Ông Bình</b> biểu hiện rõ triệu chứng bệnh (có kiểu gen dị hợp <code>Dd</code>) kết hôn với <b>Bà Hoa</b> bình thường không mang alen bệnh (<code>dd</code>), sinh được con trai là <b>Anh Khôi hoàn toàn không biểu hiện triệu chứng bệnh</b> khi thăm khám lâm sàng. Anh Khôi kết hôn với <b>Chị Ngọc</b> hoàn toàn bình thường không mang alen bệnh (<code>dd</code>).</p><p>Tính xác suất (viết dưới dạng phân số tối giản <code>a/b</code>) để đứa con đầu lòng của vợ chồng Anh Khôi – Chị Ngọc <b>biểu hiện triệu chứng hội chứng loạn sản xương trên lâm sàng</b>.</p>`,
      hints: [
        `Từ phép lai Ông Bình (Dd) × Bà Hoa (dd), trước khi khám cho Anh Khôi thì xác suất tiền nghiệm của Anh Khôi là: P(Dd) = 1/2 và P(dd) = 1/2.`,
        `Dùng định lý Bayes cập nhật theo dữ kiện E = "Anh Khôi không biểu hiện triệu chứng": nếu Khôi là dd thì P(E | dd) = 1; nếu Khôi là Dd thì xác suất không thấm triệu chứng là P(E | Dd) = 1 − 0.80 = 0.20 = 1/5 ⇒ Tính được P(Khôi là Dd | E) = (1/5) / (1 + 1/5) = 1/6!`,
        `Đừng dừng lại ở xác suất đứa cháu nhận kiểu gen Dd (= 1/6 × 1/2 = 1/12)! Đề bài hỏi xác suất đứa cháu BIỂU HIỆN TRIỆU CHỨNG TRÊN LÂM SÀNG, nên phải nhân tiếp với độ thấm 80% = 4/5 của chính đứa cháu!`
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Ở bệnh trội có độ thấm hoàn toàn 100%, bệnh không bao giờ "nhảy cóc qua thế hệ" — hễ con cái bình thường là chắc chắn <code>dd</code> (0% truyền bệnh). Nhưng khi độ thấm chỉ đạt <code>80%</code>, người bình thường có thể là "người mang alen trội ẩn" (<code>Dd</code> không thấm), tạo ra hiện tượng bệnh trội nhảy cóc thế hệ trên phả hệ lâm sàng!</p><ol><li>Tỉ lệ khả năng giữa <code>Khôi (Dd không thấm)</code> và <code>Khôi (dd thật)</code> là <code>(1/2 × 0.20) : (1/2 × 1.00) = 1 : 5</code> ⇒ <code>P(Khôi = Dd) = 1 / (1 + 5) = 1/6</code>!</li><li>Truyền alen <code>D</code> cho con (<code>× 1/2</code>) VÀ alen <code>D</code> thấm ra triệu chứng ở con (<code>× 4/5</code>): <code>(1/6) × (1/2) × (4/5) = 4/60 = 1/15</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Cập nhật xác suất hậu nghiệm Bayes Anh Khôi mang kiểu gen ẩn Dd):</b><br/>Từ bố mẹ <code>Dd × dd</code>, xác suất tiền nghiệm là <code>P(Dd) = 1/2</code> và <code>P(dd) = 1/2</code>. Với biến cố quan sát <code>E</code> (Anh Khôi không biểu hiện triệu chứng), ta có <code>P(E | dd) = 1</code> và <code>P(E | Dd) = 1 − 0.80 = 0.20 = 1/5</code>. Theo định lý Bayes:</p><div class="math-block">P(Khôi = Dd | E) = ${F4('(1/2) × (1/5)', '(1/2) × 1 + (1/2) × (1/5)')} = ${F4('1/5', '6/5')} = ${F4('1', '6')}</div><p><b>Bước 2 (Tính xác suất đứa con đầu lòng nhận kiểu gen Dd từ Khôi × Ngọc dd):</b></p><div class="math-block">P(Con = Dd) = ${F4('1', '6')} × ${F4('1', '2')} = ${F4('1', '12')}</div><p><b>Bước 3 (Tính xác suất đứa con biểu hiện triệu chứng lâm sàng với độ thấm 80%):</b></p><div class="math-block">P(Con biểu hiện bệnh) = P(Con = Dd) × 0.80 = ${F4('1', '12')} × ${F4('4', '5')} = ${F4('4', '60')} = ${F4('1', '15')}</div>`,
      secondWayHtml: `<p><b>Cách 2 (Phân chia trực tiếp trên 100 hợp tử giả định từ Ông Bình × Bà Hoa):</b> Trong 100 hợp tử con của <code>Dd × dd</code> có <code>50 dd</code> (tất cả 50 đều không triệu chứng) và <code>50 Dd</code> (gồm <code>40</code> người phát bệnh và <code>10</code> người không triệu chứng). Vì Anh Khôi thuộc nhóm <code>50 + 10 = 60</code> người không triệu chứng, xác suất Khôi mang <code>Dd</code> là <code>10 / 60 = 1/6</code>. Khi lấy vợ <code>dd</code>, xác suất con nhận <code>D</code> và thấm bệnh là <code>(1/6) × (1/2) × (4/5) = 1/15</code>.</p>`,
      finalAnswerHtml: `Xác suất đứa con đầu lòng biểu hiện triệu chứng bệnh trên lâm sàng là <code>1/15</code> (<code>≈ 6.67%</code>).`,
      answerCalcHtml: `<code>P(Khôi Dd) = 0.10 / (0.50 + 0.10) = 1/6</code> ⇒ <code>P = (1/6) × (1/2) × (4/5) = 1/15</code>.`,
      answerVerifyHtml: `Kiểm tra biên: nếu độ thấm tiến tới <code>100%</code> thì <code>P(E | Dd) → 0</code> nên đáp số tiến về <code>0</code> (bệnh trội hoàn toàn không bao giờ nhảy cóc thế hệ!).`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Lỗi kép không chuẩn hóa Bayes (lấy 1/10 thay vì 1/6) và quên nhân độ thấm ở đời con</div><p>Rất nhiều thí sinh tính xác suất Anh Khôi mang <code>Dd</code> bằng tích giao <code>(1/2) × 0.20 = 1/10</code> (quên chia cho tổng xác suất không triệu chứng <code>0.60</code>!), hoặc dừng ở xác suất di truyền alen <code>1/12</code> mà quên nhân <code>0.80</code> độ thấm ở chính đứa cháu!</p>`
    }
  },

  // ==========================================================================
  // CHUYÊN ĐỀ 406: CÂY PHÁT SINH CHỦNG LOẠI PARSIMONY & ĐA DẠNG SHANNON – SIMPSON
  // ==========================================================================
  {
    id: 406,
    grade: 4,
    domain: 'eco',
    curriculumRank: 6,
    traditions: ['uk_eu', 'us', 'intl'],
    topic: `Chuyên đề 6: Cây Phát Sinh Chủng Loại Tối Tiết Kiệm (Maximum Parsimony) & Đa Dạng Shannon H' / Simpson D`,
    shortTitle: `Cây Phát Sinh Chủng Loại Tối Tiết Kiệm (Parsimony) & Đa Dạng Shannon H'`,
    title: `Thuật Toán Tối Tiết Kiệm Fitch Và Chiều Dài Cây Tiến Hóa Ngắn Nhất Với Nhóm Ngoài Outgroup`,
    exam: `Tuyển Tập Tin Sinh Học Tiến Hóa IBO & British Biology Olympiad (BBO)`,
    stars: 5,
    vizId: 'bio_406_phylo',
    vizTitle: `Phòng Thí Nghiệm Cây Phát Sinh Chủng Loại Parsimony / UPGMA & Đa Dạng Quần Xã Shannon–Simpson`,
    vizGuideHtml: `Chuyển đổi giữa 3 cấu trúc cây chủng loại ứng viên (hoặc kéo thanh trượt phân bố độ phong phú loài) để đối chiếu tổng số bước đột biến tối tiết kiệm và chỉ số đa dạng <code>H'</code>, <code>D</code>.`,
    answerUnit: 'bước',
    answerTolerance: { value: 41, relTol: 0.001, absTol: 0.1 },
    answerPlaceholder: 'Nhập tổng số bước biến đổi tiến hóa tối thiểu...',
    acceptedAnswers: ['41'],
    statementHtml: `<p>Để xác định mối quan hệ tiến hóa giữa 4 loài động vật có xương sống nội nhóm <code>A, B, C, D</code> sử dụng loài nhóm ngoài (<i>Outgroup</i>) <code>O</code> làm gốc định hướng trạng thái tổ tiên, người ta căn gióng trình tự đoạn gen ty thể dài <code>1000 bp</code> và lọc ra toàn bộ <code>36</code> vị trí nucleotide có biến đổi nhị phân (ký hiệu <code>0</code> là nucleotide giống nhóm ngoài <code>O</code>, <code>1</code> là nucleotide biến đổi dẫn xuất; 964 vị trí còn lại giống hệt nhau ở cả 5 loài), được gom thành 7 kiểu phân bố trạng thái như sau:</p><p>• <b>Kiểu 1 (<code>12</code> vị trí):</b> <code>O = 0; &nbsp;A = 1, B = 1, C = 1, D = 1</code><br/>• <b>Kiểu 2 (<code>8</code> vị trí):</b> <code>O = 0; &nbsp;A = 0, B = 1, C = 1, D = 1</code><br/>• <b>Kiểu 3 (<code>6</code> vị trí):</b> <code>O = 0; &nbsp;A = 0, B = 1, C = 1, D = 0</code><br/>• <b>Kiểu 4 (<code>3</code> vị trí):</b> <code>O = 0; &nbsp;A = 0, B = 1, C = 0, D = 1</code><br/>• <b>Kiểu 5 (<code>2</code> vị trí):</b> <code>O = 0; &nbsp;A = 1, B = 0, C = 1, D = 0</code><br/>• <b>Kiểu 6 (<code>2</code> vị trí):</b> <code>O = 0; &nbsp;A = 1, B = 0, C = 0, D = 0</code><br/>• <b>Kiểu 7 (<code>3</code> vị trí):</b> <code>O = 0; &nbsp;A = 0, B = 0, C = 1, D = 0</code></p><p>Xét trên tất cả các cấu trúc cây phát sinh chủng loại phân nhánh nhị phân có gốc đặt tại nhánh nối nhóm ngoài <code>O</code>, hãy tính <b>tổng số bước biến đổi đột biến tối thiểu</b> (chiều dài cây tối tiết kiệm <code>L(min)</code> theo nguyên lý <i>Maximum Parsimony</i>) của cây tiến hóa tối ưu nhất.</p>`,
    hints: [
      `Tách 36 vị trí biến đổi thành hai nhóm: các vị trí KHÔNG mang thông tin phân biệt cấu trúc cây (Kiểu 1 có ở cả 4 loài nội nhóm, Kiểu 6 chỉ riêng loài A, Kiểu 7 chỉ riêng loài C) luôn tốn cố định đúng 1 bước trên MỌI cây có O là nhóm ngoài (tổng 12 + 2 + 3 = 17 vị trí × 1 bước = 17 bước)!`,
      `Tập trung vào các vị trí mang thông tin phân nhánh (parsimony-informative sites — Kiểu 2, 3, 4, 5): Kiểu 2 (8 vị trí) ủng hộ mạnh mẽ việc gom (B, C, D) thành một nhánh đơn ngành tách khỏi A!`,
      `Bên trong nhánh (B, C, D), so sánh 3 cách ghép cặp chị em: Kiểu 3 (6 vị trí) ủng hộ cặp (B, C); Kiểu 4 (3 vị trí) ủng hộ cặp (B, D); Kiểu 5 (2 vị trí) ủng hộ (A, C). Chọn cây có các đặc điểm đồng bộ nhiều nhất (tốn 1 bước/vị trí), còn các vị trí xung đột (tiến hóa hội tụ/đảo ngược homoplasy) bắt buộc tốn 2 bước/vị trí!`
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Trong Tin sinh học tiến hóa IBO, một vị trí nhị phân chỉ là <i>parsimony-informative</i> khi mỗi trạng thái (<code>0</code> và <code>1</code>) xuất hiện ở <b>ít nhất 2 taxon</b> (trong số cả 5 taxon gồm <code>O, A, B, C, D</code>)!</p><ol><li><b>Bước mở khóa 1:</b> Nhóm không phân biệt cây gồm Kiểu 1 (12 vị trí chung <code>ABCD</code>), Kiểu 6 (2 vị trí riêng <code>A</code>), Kiểu 7 (3 vị trí riêng <code>C</code>) ⇒ Luôn đóng góp nền cố định <code>12 + 2 + 3 = 17 bước</code>.</li><li><b>Bước mở khóa 2:</b> Kiểu 2 (8 vị trí <code>BCD = 1</code>) + Kiểu 3 (6 vị trí <code>BC = 1</code>) đồng thuận tuyệt đối trên cây phân cấp <code>(O, (A, (D, (B, C))))</code> (mỗi vị trí chỉ tốn <code>1</code> bước: <code>8 + 6 = 14 bước</code>), trong khi chỉ có Kiểu 4 (3 vị trí <code>BD = 1</code>) và Kiểu 5 (2 vị trí <code>AC = 1</code>) bị xung đột phải tiến hóa song song tốn <code>2</code> bước mỗi vị trí (<code>3×2 + 2×2 = 10 bước</code>) ⇒ Tổng tối thiểu <code>17 + 14 + 10 = 41 bước</code>!</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Phân tách vị trí thông tin & Fitch ★',
        title: 'Tách các vị trí bất biến theo cấu trúc cây và tối ưu hóa 3 cây không gốc 5-taxon',
        bodyHtml: `<p><b>Bước 1 (Tính số bước cố định từ các vị trí không phân biệt cấu trúc cây):</b><br/>Với mọi cây có <code>O</code> là nhóm ngoài tách ra đầu tiên:<br/>• Kiểu 1 (<code>12</code> vị trí đặc điểm dẫn xuất chung của cả khối <code>{A,B,C,D}</code>): mỗi vị trí chỉ cần <code>1</code> đột biến ở nhánh gốc nội nhóm ⇒ <code>12 × 1 = 12 bước</code>.<br/>• Kiểu 6 (<code>2</code> vị trí đặc điểm riêng của <code>A</code>) và Kiểu 7 (<code>3</code> vị trí đặc điểm riêng của <code>C</code>): mỗi vị trí chỉ cần <code>1</code> đột biến ở nhánh tận cùng ⇒ <code>(2 + 3) × 1 = 5 bước</code>.<br/>Tổng phần nền bất biến = <code>12 + 5 = 17 bước</code>.</p><p><b>Bước 2 (Phân tích xung đột giữa 4 kiểu vị trí phân tách nhánh Kiểu 2, 3, 4, 5):</b><br/>• Kiểu 2 (<code>8</code> vị trí có <code>B=C=D=1, O=A=0</code>) đòi hỏi <code>{B, C, D}</code> tạo thành nhóm đơn ngành (tức nhánh <code>(O, A)</code> tách khỏi <code>(B, C, D)</code>) để chỉ tốn <code>1</code> bước/vị trí (nếu phá vỡ nhóm <code>{B,C,D}</code> sẽ mất tới <code>8 × 2 = 16</code> bước).<br/>• Bên trong nhánh đơn ngành <code>{B, C, D}</code> có 3 cách ghép cặp chị em:<br/>&nbsp;&nbsp;– Cây <code>T₁: (O, (A, (D, (B, C))))</code>: Kiểu 2 (8) và Kiểu 3 (6) đều là đặc điểm chung đơn ngành tốn <code>1</code> bước; Kiểu 4 (3) và Kiểu 5 (2) xung đột tốn <code>2</code> bước ⇒ Chi phí phần thông tin = <code>8(1) + 6(1) + 3(2) + 2(2) = 24 bước</code>.<br/>&nbsp;&nbsp;– Cây <code>T₂: (O, (A, (C, (B, D))))</code>: Kiểu 2 (8) và Kiểu 4 (3) tốn <code>1</code> bước; Kiểu 3 (6) và Kiểu 5 (2) tốn <code>2</code> bước ⇒ Chi phí = <code>8(1) + 3(1) + 6(2) + 2(2) = 27 bước</code>.<br/>&nbsp;&nbsp;– Cây <code>T₃: (O, (B, (D, (A, C))))</code> (phá vỡ <code>{B,C,D}</code> để chiều theo Kiểu 5): Kiểu 5 (2) tốn <code>1</code> bước, còn Kiểu 2 (8), Kiểu 3 (6), Kiểu 4 (3) đều tốn <code>2</code> bước ⇒ Chi phí = <code>2(1) + 17(2) = 36 bước</code>.</p><p><b>Bước 3 (Kết luận tổng chiều dài cây tối tiết kiệm):</b><br/>Cây tối ưu duy nhất là <code>(O, (A, (D, (B, C))))</code> với tổng số bước biến đổi tối thiểu:</p><div class="math-block">L<sub>min</sub> = 17 + 24 = 41 bước đột biến</div>`
      },
      {
        tab: 'Cách 2: Công thức Cận dưới + Phạt xung đột Homoplasy',
        title: 'Lấy tổng số vị trí biến đổi (36) cộng với số vị trí bắt buộc xảy ra đồng quy',
        bodyHtml: `<p><b>Bước 1 (Thiết lập cận dưới lý tưởng khi không có tiến hóa đồng quy):</b> Có tất cả <code>12 + 8 + 6 + 3 + 2 + 2 + 3 = 36</code> vị trí biến đổi nhị phân; mỗi vị trí biến đổi từ <code>0 → 1</code> bắt buộc tiêu tốn ít nhất <code>1</code> bước, nên <code>L ≥ 36</code>.</p><p><b>Bước 2 (Đếm số vị trí xung đột tối thiểu phải cộng thêm +1 bước phạt):</b> Trên một cây nhị phân, hai tập hợp dẫn xuất giao nhau nhưng không bao hàm nhau (như <code>{B, C}</code> của Kiểu 3, <code>{B, D}</code> của Kiểu 4 và <code>{A, C}</code> của Kiểu 5, đồng thời <code>{A, C}</code> cũng xung đột trực tiếp với <code>{B, C, D}</code> của Kiểu 2) không thể cùng đơn ngành! Để cực tiểu hóa tổng phạt <code>+1</code> bước trên mỗi vị trí xung đột, ta giữ nguyên hai tập có trọng số lớn nhất là <code>{B, C, D}</code> (8) và <code>{B, C}</code> (6), chịu phạt ở hai tập nhỏ nhất là <code>{B, D}</code> (3 vị trí) và <code>{A, C}</code> (2 vị trí): <code>L<sub>min</sub> = 36 + (3 + 2) = 41 bước</code>!</p>`
      }
    ],
    finalAnswerHtml: `Chiều dài cây phát sinh chủng loại tối tiết kiệm là <code>41 bước đột biến</code> trên cây <code>(O, (A, (D, (B, C))))</code>.`,
    answerCalcHtml: `<code>36</code> vị trí cơ sở + <code>(3 + 2) = 5</code> bước tiến hóa hội tụ/đảo ngược (homoplasy) = <code>41 bước</code>.`,
    answerVerifyHtml: `Chỉ số nhất quán của cây tối ưu (<i>Consistency Index</i>) đạt <code>CI = 36 / 41 ≈ 0.878</code>, vượt trội hơn hẳn cây xếp thứ nhì (<code>44 bước, CI = 36/44 ≈ 0.818</code>).`,
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Hai lỗi phổ biến nhất ở bài Parsimony IBO là: (1) Cộng tổng số vị trí biến đổi <code>12+8+6+3+2+2+3 = 36</code> rồi điền luôn <code>36</code> (quên rằng các đặc điểm xung đột hình học trên cây bắt buộc phải phát sinh độc lập 2 lần!); (2) Bỏ quên không cộng các vị trí autapomorphy (Kiểu 6, Kiểu 7) hoặc synapomorphy gốc (Kiểu 1) khi đề hỏi <b>tổng số bước biến đổi trên toàn đoạn trình tự</b> (trả lời nhầm thành 24).</p>`,
    mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Số lượng cây nhị phân có gốc khác nhau cho <code>n</code> loài nội nhóm tăng bùng nổ giai thừa kép <code>(2n − 3)!!</code>: với 4 loài có <code>15</code> cây, với 10 loài có tới <code>34 459 425</code> cây — đó là lý do các phần mềm tin sinh học hiện đại (PAUP*, IQ-TREE, RAxML) phải dùng thuật toán tìm kiếm nhánh – cận và heuristic!</p>`,

    exam2: {
      title: `Phân Cụm Khoảng Cách Di Truyền UPGMA Và Định Tuổi Tổ Tiên Chung Theo Đồng Hồ Phân Tử`,
      exam: `USABO Semifinal & Tuyển Tập Tiến Hóa Phân Tử IBO`,
      twistSummary: `Áp dụng đúng trung bình cộng không trọng số theo số loài gốc của thuật toán UPGMA (phân biệt với WPGMA) và tốc độ phân ly hai nhánh song song 2r.`,
      answerUnit: 'triệu năm',
      answerTolerance: { value: 14.0, relTol: 0.005, absTol: 0.05 },
      answerPlaceholder: 'Nhập thời điểm phân ly tổ tiên chung gần nhất (triệu năm)...',
      acceptedAnswers: ['14', '14.0'],
      statementHtml: `<p>Để định tuổi phân ly tiến hóa của 4 loài thú <code>M, N, P, Q</code>, người ta giải trình tự một đoạn gen nhân trung tính dài <code>900 bp</code> tuân theo giả thuyết <b>đồng hồ phân tử đều</b>: dọc theo <b>mỗi nhánh tiến hóa đơn lẻ</b>, đột biến thay thế cặp base tích lũy với tốc độ không đổi <code>r = 0.50%</code> chiều dài trình tự trên mỗi <code>1 triệu năm</code> (bỏ qua đột biến trùng lặp tại cùng một vị trí). Bảng ma trận số lượng cặp base khác biệt quan sát được giữa từng cặp loài trên đoạn <code>900 bp</code> như sau:</p><p>• <code>d(M, N) = 36 bp</code><br/>• <code>d(M, P) = 77 bp</code>; &nbsp;&nbsp;<code>d(N, P) = 85 bp</code><br/>• <code>d(M, Q) = 116 bp</code>; &nbsp;<code>d(N, Q) = 124 bp</code>; &nbsp;<code>d(P, Q) = 138 bp</code></p><p>Dựng cây phân loại theo thuật toán <b>UPGMA</b> chuẩn (<i>Unweighted Pair Group Method with Arithmetic Mean</i> — khoảng cách giữa hai cụm bằng trung bình cộng không trọng số của tất cả các cặp loài gốc giữa hai cụm đó), hãy tính xem tổ tiên chung gần nhất của toàn bộ 4 loài <code>(M, N, P, Q)</code> đã bắt đầu phân ly cách ngày nay bao nhiêu <b>triệu năm</b>.</p>`,
      hints: [
        `Thực hiện gom cụm UPGMA từ khoảng cách nhỏ nhất lên lớn nhất: cặp gần nhất là (M, N) với 36 bp; tiếp theo cụm {M, N} gộp với P ở khoảng cách (77 + 85)/2 = 81 bp tạo thành cụm 3 loài {M, N, P}!`,
        `Cẩn thận bước gộp cuối cùng giữa cụm 3 loài {M, N, P} và loài Q: theo chuẩn UPGMA (trung bình cộng đều trên tất cả 3 × 1 = 3 cặp loài gốc M–Q, N–Q, P–Q), khoảng cách gốc là [d(M,Q) + d(N,Q) + d(P,Q)] / 3 (TUYỆT ĐỐI không lấy trung bình của 120 với 138 như WPGMA!).`,
        `Đổi số bp khác biệt ở nút gốc ra phần trăm sai khác trình tự trên 900 bp, rồi nhớ rằng từ tổ tiên chung tách ra HAI NHÁNH tiến hóa song song nên tổng độ phân ly giữa hai nhánh sau thời gian T là 2 × r × T = 2 × 0.50% × T = 1.0% × T!`
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Bài toán này kiểm tra chính xác hai nguyên lý cốt tử nhất của Tiến hóa phân tử IBO:</p><ol><li><b>Bản chất chữ "Unweighted" trong UPGMA:</b> Mỗi loài ban đầu đóng góp trọng số ngang nhau <code>1/3</code> khi gộp <code>{M, N, P}</code> với <code>{Q}</code> ⇒ <code>d<sub>gốc</sub> = (116 + 124 + 138) / 3 = 378 / 3 = 126 bp</code> (ứng với độ sai khác <code>126 / 900 = 14.0%</code>).</li><li><b>Nhân đôi tốc độ trên hai nhánh phân ly:</b> Nếu tổ tiên sống cách đây <code>T</code> triệu năm, nhánh trái tích lũy <code>0.50% × T</code> và nhánh phải cũng tích lũy <code>0.50% × T</code> ⇒ Tổng khác biệt giữa hai loài hiện đại là <code>1.0% × T = 14.0% ⇒ T = 14.0 triệu năm</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Gom cụm tuần tự theo thuật toán UPGMA):</b><br/>• Bước gộp 1: Khoảng cách nhỏ nhất là <code>d(M, N) = 36 bp</code> ⇒ Gom cụm <code>C₁ = {M, N}</code>.<br/>• Bước gộp 2: Khoảng cách từ <code>C₁</code> tới <code>P</code> là <code>(77 + 85)/2 = 81 bp</code>, nhỏ hơn tới <code>Q</code> là <code>(116 + 124)/2 = 120 bp</code> ⇒ Gom cụm 3 loài <code>C₂ = {M, N, P}</code>.<br/>• Bước gộp 3 (Nút gốc toàn cây): Khoảng cách UPGMA giữa cụm 3 loài <code>{M, N, P}</code> và cụm 1 loài <code>{Q}</code> là trung bình cộng của cả 3 cặp loài gốc:</p><div class="math-block">d({M, N, P}, {Q}) = ${F4('116 + 124 + 138', '3')} = ${F4('378', '3')} = 126 bp</div><p><b>Bước 2 (Tính tỉ lệ phần trăm phân ly trình tự tại nút gốc trên đoạn 900 bp):</b></p><div class="math-block">D<sub>root</sub> = ${F4('126', '900')} × 100% = 14.0%</div><p><b>Bước 3 (Tính thời gian phân ly T từ tổ tiên chung gần nhất):</b><br/>Vì hai nhánh con tách ra từ nút gốc cùng tích lũy đột biến độc lập với tốc độ <code>r = 0.50% / triệu năm</code> trên mỗi nhánh, tốc độ phân ly giữa hai nhánh là <code>2r = 1.00% / triệu năm</code>:</p><div class="math-block">T = ${F4('D<sub>root</sub>', '2 × r')} = ${F4('14.0%', '2 × 0.50% / triệu năm')} = 14.0 triệu năm</div>`,
      secondWayHtml: `<p><b>Cách 2 (Tính chiều cao nhánh đơn lẻ từ gốc tới ngọn lá của cây siêu mêtric UPGMA):</b> Trong thuật toán UPGMA chuẩn, chiều cao của một nút nội bộ tính bằng số đột biến tích lũy trên <b>một nhánh đơn</b> từ nút đó tới ngọn hiện tại luôn bằng <b>một nửa</b> khoảng cách giữa hai cụm: <code>h<sub>root</sub> = d({M,N,P}, {Q}) / 2 = 126 / 2 = 63 bp</code> trên một nhánh! Đổi ra phần trăm trên một nhánh: <code>63 / 900 = 7.0%</code>; chia cho tốc độ một nhánh <code>r = 0.50% / triệu năm</code> thu ngay <code>T = 7.0% / 0.50% = 14.0 triệu năm</code> (cực gọn và không bao giờ nhầm hệ số 2!).</p>`,
      finalAnswerHtml: `Tổ tiên chung gần nhất của 4 loài đã phân ly cách ngày nay <code>14 triệu năm</code> (các nút con phân ly lúc <code>4.5</code> và <code>2.0 triệu năm</code> trước).`,
      answerCalcHtml: `<code>d<sub>root</sub> = (116 + 124 + 138) / 3 = 126 bp</code> (<code>14.0%</code> trên <code>900 bp</code>) ⇒ <code>T = 14.0% / (2 × 0.50%) = 14 triệu năm</code>.`,
      answerVerifyHtml: `Kiểm tra tương tự hai nút trong: nút <code>(M,N)</code> có <code>h₁ = 18 bp (2%) → 2.0 triệu năm</code>; nút <code>((M,N),P)</code> có <code>h₂ = 40.5 bp (4.5%) → 4.5 triệu năm</code>; thứ tự thời gian <code>2.0 &lt; 4.5 &lt; 14.0 triệu năm</code> hoàn toàn hợp lý.`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Bẫy kép WPGMA (129 bp) và quên nhân đôi tốc độ hai nhánh (28 triệu năm)</div><p>(1) Rất nhiều học sinh lấy trung bình của <code>d({M,N}, Q) = 120</code> với <code>d(P, Q) = 138</code> ra <code>(120 + 138)/2 = 129 bp</code> — đó là thuật toán có trọng số <b>WPGMA</b> chứ không phải <b>UPGMA</b>! (2) Quên chia đôi khoảng cách giữa 2 loài thành chiều dài 1 nhánh nên lấy <code>14.0% / 0.50% = 28 triệu năm</code> (sai gấp đôi!).</p>`
    },

    exam3: {
      title: `Định Lượng Suy Giảm Đa Dạng Loài Quần Xã Rừng Qua Chỉ Số Entropy Shannon–Wiener H'`,
      exam: `British Biology Olympiad (BBO), VBO & Sinh Thái Học IBO`,
      twistSummary: `So sánh chỉ số đa dạng Shannon–Wiener H' = −Σ pᵢ ln(pᵢ) giữa hai quần xã rừng có cùng độ giàu loài S = 4 và cùng cỡ mẫu N = 200 nhưng khác hẳn độ đồng đều.`,
      answerUnit: '',
      answerTolerance: { value: 0.692353, relTol: 0.008, absTol: 0.006 },
      answerPlaceholder: 'Nhập độ chênh lệch ΔH\' = H\'₁ − H\'₂...',
      acceptedAnswers: ['0.692', '0.69', '0.6924'],
      statementHtml: `<p>Để đánh giá tác động của khai thác gỗ chọn lọc lên cấu trúc đa dạng quần xã cây rừng nhiệt đới, nhóm nghiên cứu lập hai ô tiêu chuẩn có cùng tổng số cây khảo sát <code>N = 200</code> cây và cùng ghi nhận sự có mặt của <code>S = 4</code> loài cây thân gỗ <code>(A, B, C, D)</code>, nhưng phân bố số lượng cá thể như sau:</p><p>• <b>Rừng nguyên sinh (Ô I):</b> Loài A có <code>80</code> cây, Loài B có <code>60</code> cây, Loài C có <code>40</code> cây, Loài D có <code>20</code> cây.<br/>• <b>Rừng thứ sinh bị xáo trộn (Ô II):</b> Loài tiên phong ưa sáng A lấn át với <code>170</code> cây, ba loài B, C, D mỗi loài chỉ còn <code>10</code> cây.</p><p>Sử dụng công thức chuẩn của chỉ số đa dạng Shannon–Wiener theo logarit tự nhiên cơ số <code>e</code>: <code>H' = −Σ [pᵢ × ln(pᵢ)]</code> (với <code>pᵢ = nᵢ / N</code> là độ phong phú tương đối của loài thứ <code>i</code>), hãy tính độ chênh lệch chỉ số đa dạng <code>ΔH' = H'₁ − H'₂</code> giữa Rừng nguyên sinh (Ô I) và Rừng thứ sinh (Ô II) (làm tròn đến 3 chữ số thập phân).</p>`,
      hints: [
        `Tính tần số tương đối pᵢ = nᵢ / 200 cho từng loài ở hai ô: Ô I có bộ phân bố (0.40; 0.30; 0.20; 0.10); Ô II có bộ phân bố (0.85; 0.05; 0.05; 0.05).`,
        `Chú ý bắt buộc dùng hàm logarit tự nhiên cơ số e là ln(x) (KHÔNG dùng log₁₀!): vì 0 < pᵢ < 1 nên ln(pᵢ) luôn âm, dấu trừ phía trước làm H' luôn dương!`,
        `Ở Ô II, ba loài B, C, D có cùng tần số 0.05 nên gộp nhanh thành 3 × [0.05 × ln(0.05)] để giảm một nửa phép bấm máy; cuối cùng lấy H'₁ − H'₂ làm tròn 3 chữ số thập phân.`
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Nếu chỉ đếm "số loài có mặt" (độ giàu loài <code>S = 4</code>), người quản lý sẽ lầm tưởng hai khu rừng đa dạng ngang nhau! Chỉ số <b>entropy thông tin Shannon <code>H'</code></b> đo "mức độ bất định khi bốc ngẫu nhiên 1 cá thể xem nó thuộc loài nào": Rừng II bị một loài độc chiếm 85% nên độ đồng đều Pielou <code>J' = H' / ln(4)</code> sụt giảm thê thảm từ <code>92.3%</code> xuống chỉ còn <code>42.4%</code>!</p><ol><li>Ô I: <code>H'₁ = −(0.4 ln 0.4 + 0.3 ln 0.3 + 0.2 ln 0.2 + 0.1 ln 0.1) ≈ 1.27985</code>.</li><li>Ô II: <code>H'₂ = −(0.85 ln 0.85 + 3 × 0.05 ln 0.05) ≈ 0.58750</code> ⇒ Chênh lệch <code>ΔH' ≈ 0.692</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính chỉ số đa dạng Shannon H'₁ của Rừng nguyên sinh — Ô I):</b><br/>Độ phong phú tương đối của 4 loài là <code>p = (0.40; 0.30; 0.20; 0.10)</code>:</p><div class="math-block">H'<sub>1</sub> = −[0.40 ln(0.40) + 0.30 ln(0.30) + 0.20 ln(0.20) + 0.10 ln(0.10)]</div><div class="math-block">H'<sub>1</sub> ≈ −[−0.36652 − 0.36119 − 0.32189 − 0.23026] = 1.27985</div><p><b>Bước 2 (Tính chỉ số đa dạng Shannon H'₂ của Rừng thứ sinh — Ô II):</b><br/>Độ phong phú tương đối của 4 loài là <code>p = (0.85; 0.05; 0.05; 0.05)</code>:</p><div class="math-block">H'<sub>2</sub> = −[0.85 ln(0.85) + 3 × 0.05 ln(0.05)] ≈ −[−0.13814 − 0.44936] = 0.58750</div><p><b>Bước 3 (Tính độ chênh lệch ΔH'):</b></p><div class="math-block">ΔH' = H'<sub>1</sub> − H'<sub>2</sub> = 1.27985 − 0.58750 = 0.69235 ≈ 0.692</div>`,
      secondWayHtml: `<p><b>Cách 2 (So sánh qua Độ đồng đều Pielou J' = H' / H'<sub>max</sub>):</b> Với <code>S = 4</code> loài, mức đa dạng cực đại khi 4 loài bằng nhau (50 cây mỗi loài) là <code>H'<sub>max</sub> = ln(4) ≈ 1.38629</code>. Độ đồng đều của Ô I là <code>J'₁ = 1.27985 / 1.38629 ≈ 0.92322</code>, của Ô II là <code>J'₂ = 0.58750 / 1.38629 ≈ 0.42379</code>. Nhân hiệu độ đồng đều <code>(0.92322 − 0.42379) = 0.49943</code> với <code>ln(4)</code> thu lại đúng <code>ΔH' ≈ 0.692</code>.</p>`,
      finalAnswerHtml: `Độ chênh lệch chỉ số đa dạng Shannon–Wiener giữa hai khu rừng là <code>ΔH' ≈ 0.692</code>.`,
      answerCalcHtml: `<code>H'₁ ≈ 1.2799</code>; <code>H'₂ ≈ 0.5875</code> ⇒ <code>ΔH' = 1.2799 − 0.5875 ≈ 0.692</code>.`,
      answerVerifyHtml: `Cả hai giá trị đều thỏa mãn bất đẳng thức lý thuyết thông tin <code>0 &lt; H'₂ (0.588) &lt; H'₁ (1.280) &lt; ln(4) (1.386)</code>.`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Bấm nhầm phím log (cơ số 10) thay vì ln (cơ số e) trên máy tính</div><p>Trên máy tính cầm tay Casio/Vinacal, phím <code>log</code> mặc định là cơ số 10 còn phím <code>ln</code> mới là logarit tự nhiên! Bấm nhầm <code>log₁₀</code> sẽ làm mọi kết quả bị chia cho <code>ln(10) ≈ 2.3026</code> (ra số sai <code>0.301</code> thay vì <code>0.692</code>).</p>`
    },

    exam4: {
      title: `Thí Nghiệm Loài Chủ Chốt Của Robert Paine Và Chỉ Số Đa Dạng Simpson Mẫu Hữu Hạn`,
      exam: `British Biology Olympiad (BBO) & Tuyển Tập Sinh Thái Học Thực Nghiệm IBO`,
      twistSummary: `Định lượng sự sụp đổ đa dạng quần xã vùng triều khi loại bỏ vật săn mồi đầu bảng Pisaster bằng công thức Simpson không chệch mẫu hữu hạn D = 1 − Σ nᵢ(nᵢ−1)/[N(N−1)].`,
      answerUnit: '',
      answerTolerance: { value: 0.56, relTol: 0.005, absTol: 0.002 },
      answerPlaceholder: 'Nhập độ suy giảm chỉ số Simpson ΔD...',
      acceptedAnswers: ['0.56', '0.560', '14/25'],
      statementHtml: `<p>Mô phỏng thí nghiệm sinh thái thực địa kinh điển của Robert Paine trên bờ đá vùng triều Thái Bình Dương nhằm kiểm chứng vai trò của <b>loài chủ chốt (<i>keystone predator</i>)</b> là sao biển <i>Pisaster ochraceus</i>, người ta thu mẫu ngẫu nhiên không hoàn lại cùng kích thước <code>N = 50</code> cá thể động vật không xương sống bám đá trên hai lô thí nghiệm:</p><p>• <b>Lô đối chứng (có mặt sao biển <i>Pisaster</i> kiểm soát loài cạnh tranh mạnh):</b> mẫu <code>N₁ = 50</code> cá thể gồm <code>4</code> loài với số lượng lần lượt là <code>18, 13, 11</code> và <code>8</code> cá thể.<br/>• <b>Lô thí nghiệm (loại bỏ hoàn toàn sao biển <i>Pisaster</i>):</b> loài vẹm xanh <i>Mytilus californianus</i> độc chiếm mặt đá loại trừ cạnh tranh các loài khác, mẫu <code>N₂ = 50</code> cá thể chỉ còn <code>2</code> loài gồm <code>45</code> con vẹm xanh và <code>5</code> con hà biển.</p><p>Sử dụng công thức chỉ số đa dạng Simpson không chệch cho mẫu hữu hạn (xác suất rút ngẫu nhiên không hoàn lại 2 cá thể từ mẫu thì chúng thuộc 2 loài khác nhau): <code>D = 1 − [Σ nᵢ(nᵢ − 1)] / [N(N − 1)]</code>, hãy tính độ suy giảm chỉ số đa dạng Simpson <code>ΔD = D(đối chứng) − D(loại sao biển)</code>.</p>`,
      hints: [
        `Tính mẫu số chung cho cả hai lô mẫu hữu hạn N = 50: số cách chọn có thứ tự 2 cá thể từ 50 cá thể là N(N − 1) = 50 × 49 = 2450!`,
        `Tính tổng Σ nᵢ(nᵢ − 1) cho Lô đối chứng (18×17 + 13×12 + 11×10 + 8×7) và cho Lô loại sao biển (45×44 + 5×4).`,
        `Mẹo đại số cực gọn: khi lấy D₁ − D₂ = (1 − Σ₁/2450) − (1 − Σ₂/2450), hai số 1 tự triệt tiêu chỉ còn (Σ₂ − Σ₁) / 2450! Rút gọn phân số cho 49 sẽ ra số thập phân hữu hạn tuyệt đẹp!`
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Khái niệm <i>Loài chủ chốt (Keystone species)</i> do Robert Paine đặt ra năm 1969 chứng minh rằng một loài ăn thịt dù sinh khối nhỏ vẫn giữ cho cả quần xã đa dạng bằng cách kìm hãm "kẻ độc tài cạnh tranh không gian" (vẹm xanh)! Về mặt xác suất tổ hợp, <code>nᵢ(nᵢ − 1) / [N(N − 1)]</code> chính là xác suất bốc liên tiếp 2 cá thể không hoàn lại rơi vào cùng loài thứ <code>i</code>!</p><ol><li>Lô đối chứng: <code>Σ₁ = 306 + 156 + 110 + 56 = 628</code> ⇒ <code>D₁ = 1 − 628/2450 = 1822/2450</code>.</li><li>Lô loại sao biển: <code>Σ₂ = 1980 + 20 = 2000</code> ⇒ <code>D₂ = 1 − 2000/2450 = 450/2450</code> ⇒ Độ giảm <code>ΔD = (2000 − 628)/2450 = 1372 / 2450 = 28 / 50 = 0.56</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính chỉ số đa dạng Simpson D₁ ở Lô đối chứng có sao biển):</b><br/>Với <code>N = 50 ⇒ N(N − 1) = 50 × 49 = 2450</code> và <code>n = (18, 13, 11, 8)</code>:</p><div class="math-block">Σ<sub>1</sub> = 18×17 + 13×12 + 11×10 + 8×7 = 306 + 156 + 110 + 56 = 628</div><div class="math-block">D<sub>1</sub> = 1 − ${F4('628', '2450')} = ${F4('1822', '2450')} &nbsp;(≈ 0.7437)</div><p><b>Bước 2 (Tính chỉ số đa dạng Simpson D₂ ở Lô loại bỏ sao biển):</b><br/>Với <code>n = (45, 5)</code>:</p><div class="math-block">Σ<sub>2</sub> = 45×44 + 5×4 = 1980 + 20 = 2000 ⇒ D<sub>2</sub> = 1 − ${F4('2000', '2450')} = ${F4('450', '2450')} &nbsp;(≈ 0.1837)</div><p><b>Bước 3 (Tính độ suy giảm chỉ số đa dạng ΔD):</b></p><div class="math-block">ΔD = D<sub>1</sub> − D<sub>2</sub> = ${F4('1822 − 450', '2450')} = ${F4('1372', '2450')} = ${F4('28', '50')} = ${F4('14', '25')} = 0.56</div>`,
      secondWayHtml: `<p><b>Cách 2 (Tính trực tiếp bằng tổ hợp C(n, 2) đếm số cặp khác loài):</b> Tổng số cặp 2 cá thể có thể chọn từ 50 cá thể là <code>C(50, 2) = 1225</code> cặp. Ở Lô 2 số cặp cùng loài là <code>C(45,2) + C(5,2) = 990 + 10 = 1000</code> cặp; ở Lô 1 số cặp cùng loài là <code>153 + 78 + 55 + 28 = 314</code> cặp. Số cặp khác loài bị mất đi là <code>1000 − 314 = 686</code> cặp ⇒ <code>ΔD = 686 / 1225 = 14 / 25 = 0.56</code>!</p>`,
      finalAnswerHtml: `Độ suy giảm chỉ số đa dạng Simpson khi loại bỏ sao biển chủ chốt là <code>ΔD = 0.56</code> (hay <code>14/25</code>).`,
      answerCalcHtml: `<code>Σ₁ = 628</code>, <code>Σ₂ = 2000</code> ⇒ <code>ΔD = (2000 − 628) / (50 × 49) = 1372 / 2450 = 0.56</code>.`,
      answerVerifyHtml: `Chỉ số Simpson tụt từ <code>0.744</code> xuống <code>0.184</code> (mất hơn 3/4 xác suất bắt gặp hai cá thể khác loài), phản ánh đúng hiện tượng độc chiếm loại trừ cạnh tranh của vẹm xanh.`,
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Dùng nhầm công thức quần thể vô hạn Σ pᵢ² hoặc đảo ngược định nghĩa D với λ</div><p>Hai cái bẫy rất phổ biến ở đề BBO: (1) Lấy <code>nᵢ² / N²</code> thay vì công thức mẫu hữu hạn không chệch <code>nᵢ(nᵢ − 1) / [N(N − 1)]</code> (sẽ tính ra số lệch <code>1372 / 2500 = 0.5488</code>!); (2) Nhầm lẫn giữa <i>Chỉ số tập trung ưu thế Simpson</i> <code>λ = Σ nᵢ(nᵢ−1)/[N(N−1)]</code> với <i>Chỉ số đa dạng Simpson</i> <code>D = 1 − λ</code> (dẫn tới dấu âm <code>−0.56</code>).</p>`
    }
  }
];

window.ENCYCLOPEDIA_LEVEL_4 = {
  401: {
    name: `Thuyết Hóa Thẩm Peter Mitchell, Lực Vận Động Proton (PMF) & Cỗ Máy Quay F₀F₁-ATP Synthase`,
    formulaHtml: `ΔG<sub>H⁺</sub> = −F · Δψ − 2.303 · R · T · ΔpH; &nbsp;&nbsp; |ΔG'°| = n · F · ΔE'°; &nbsp;&nbsp; P/O<sub>c₈</sub> = ${F4('H<sup>+</sup><sub>bơm</sub>', '8/3 + 1')}`,
    symbolsHtml: `<code>Δψ</code>: hiệu điện thế xuyên màng trong ti thể (V); <code>ΔpH = pH<sub>matrix</sub> − pH<sub>IMS</sub></code>; <code>F = 96.5 kJ/(V·mol)</code>: hằng số Faraday; <code>R = 8.314 × 10⁻³ kJ/(mol·K)</code>; <code>ΔE'°</code>: hiệu thế khử chuẩn hóa sinh (V); <code>c<sub>8</sub></code>: số tiểu đơn vị vòng rotor <code>F₀</code> động vật có vú.`,
    operationHtml: `Chuỗi truyền electron chuyển hóa năng lượng oxi hóa khử của <code>NADH</code> và <code>FADH₂</code> thành gradien điện hóa proton (<code>PMF</code>) qua màng trong ti thể không thấm ion. Dòng <code>H⁺</code> quay trở vào chất nền làm quay vòng <code>c-ring</code> và trục bất đối xứng <code>γ</code>, ép biến dạng tuần hoàn 3 tiểu đơn vị <code>β</code> (trạng thái <i>Loose → Tight → Open</i> của Paul Boyer) để tổng hợp <code>ATP</code>. Chất tháo ghép như <code>2,4-DNP</code> hay protein sinh nhiệt <code>UCP1</code> ở mỡ nâu làm tiêu tán gradien <code>H⁺</code> thành nhiệt mà vẫn cho chuỗi truyền electron chạy tối đa.`,
    applicationsHtml: `Giải thích cơ chế sinh nhiệt chống lạnh ở trẻ sơ sinh và động vật ngủ đông (protein <code>UCP1/thermogenin</code>), độc tính gây sốt cao ác tính của <code>2,4-DNP</code> / ngộ độc <code>CN⁻, CO</code> và nghiên cứu bệnh lý ti thể di truyền theo dòng mẹ.`,
    examFormulas: {
      1: `<b>Bài 1 (Tính năng lượng tự do PMF):</b> Đổi <code>Δψ</code> ra Vôn, tính tổng hai lực cùng chiều <code>F·Δψ + 2.303·R·T·(pH<sub>matrix</sub> − pH<sub>IMS</sub>)</code>.`,
      2: `<b>Bài 2 (Tỉ số cơ học c₈-ring):</b> Cộng <code>8 H⁺</code> quay 1 vòng tạo 3 ATP với <code>3 H⁺</code> xuất 3 ATP/nhập 3 Pi thành <code>11 H⁺ / 3 ATP</code>.`,
      3: `<b>Bài 3 (Đường ghi điện cực Clark):</b> Nhân tốc độ đặc hiệu <code>nmol/(mL·phút)</code> với thời gian từng giai đoạn và thể tích buồng đo <code>V (mL)</code>.`,
      4: `<b>Bài 4 (Hiệu suất nhiệt động ETC):</b> Tính <code>|ΔG'°| = 2 × F × [E'°(O₂) − E'°(NADH)]</code> rồi so sánh với thế năng tích lũy trong <code>10 mol H⁺</code>.`
    }
  },
  402: {
    name: `Động Học Khuếch Đại Chuỗi PCR, Đường Chuẩn qPCR (Ct) & Bản Đồ Cắt Enzyme Giới Hạn – Gel`,
    formulaHtml: `N<sub>đúng đích</sub>(n) = N<sub>0</sub> · (2<sup>n</sup> − 2n); &nbsp;&nbsp; N<sub>th</sub> = N<sub>0</sub> · (1 + E)<sup>Ct</sup>; &nbsp;&nbsp; I<sub>huỳnh quang</sub> ∝ N<sub>phân tử</sub> × L<sub>bp</sub>`,
    symbolsHtml: `<code>N₀</code>: số phân tử khuôn mạch đôi ban đầu; <code>n</code>: số chu kỳ PCR; <code>E</code>: hiệu suất nhân bản thực tế mỗi chu kỳ (<code>0 &lt; E ≤ 1</code>); <code>Ct</code>: chu kỳ ngưỡng qPCR; <code>L<sub>bp</sub></code>: chiều dài đoạn ADN (cặp base).`,
    operationHtml: `Khi nhân bản từ sợi ADN hệ gen dài, hai mạch gốc và <code>2(n − 1)</code> mạch dài một đầu luôn tồn tại nên đoạn mạch đôi ngắn đúng kích thước hai mồi tuân theo <code>2ⁿ − 2n</code>. Trên plasmid vòng khép kín, <code>k</code> vị trí cắt tạo đúng <code>k</code> đoạn thẳng (khác với sợi thẳng tạo <code>k + 1</code> đoạn!). Khi điện di gel agarose, các đoạn ADN tích điện âm di chuyển về cực dương với vận tốc tỉ lệ nghịch với <code>log₁₀(L<sub>bp</sub>)</code> và phát sáng huỳnh quang tỉ lệ thuận với tổng số cặp base trong băng.`,
    applicationsHtml: `Chẩn đoán tải lượng virus lâm sàng (SARS-CoV-2, HIV, HBV bằng RT-qPCR), lập hồ sơ ADN pháp y, tách dòng vector biểu hiện tái tổ hợp và sàng lọc đột biến bệnh di truyền sơ sinh bằng PCR–RFLP.`,
    examFormulas: {
      1: `<b>Bài 1 (PCR từ khuôn hệ gen dài):</b> Nhân số bản khuôn ban đầu <code>N₀</code> với thừa số <code>(2ⁿ − 2n)</code>.`,
      2: `<b>Bài 2 (Bản đồ cắt plasmid vòng):</b> Ghép tổng các đoạn cắt kép để tái tạo các cung cắt đơn quanh chu vi vòng tròn khép kín.`,
      3: `<b>Bài 3 (Định lượng đường chuẩn qPCR):</b> Xác định cơ số thực tế <code>(1 + E)</code> từ hiệu <code>ΔCt</code> của hai mẫu đối chứng đã biết tỉ số nồng độ, không tự giả định <code>E = 100%</code>.`,
      4: `<b>Bài 4 (Quét mật độ huỳnh quang gel):</b> Luôn nhân số bản sao đoạn cắt ở mỗi băng với chiều dài <code>bp</code> của băng đó khi lập tỉ số cường độ sáng.`
    }
  },
  403: {
    name: `Cân Bằng Quần Thể Hardy–Weinberg Mở Rộng & Động Học Chọn Lọc Tự Nhiên`,
    formulaHtml: `(p + q + r)<sup>2</sup> = 1; &nbsp;&nbsp; ${F4('1', 'q<sub>n</sub>')} = ${F4('1', 'q<sub>0</sub>')} + n &nbsp;(s = 1); &nbsp;&nbsp; q̂ = ${F4('s<sub>1</sub>', 's<sub>1</sub> + s<sub>2</sub>')} &nbsp;(Ưu thế dị hợp)`,
    symbolsHtml: `<code>p, q, r</code>: tần số các alen trong vốn gen; <code>W = 1 − s</code>: giá trị thích nghi tương đối; <code>s</code>: hệ số chọn lọc; <code>s₁, s₂</code>: hệ số chọn lọc chống hai kiểu gen đồng hợp <code>A₁A₁</code> và <code>A₂A₂</code>; <code>q̂</code>: tần số alen cân bằng đa hình.`,
    operationHtml: `Trong quần thể ngẫu phối lớn không có lực tiến hóa làm lệch tần số, cấu trúc hợp tử tái lập tức thì sau một thế hệ ngẫu phối theo tích tần số giao tử đực × cái. Đối với gen trên <code>X</code>, giới dị giao tử (<code>XY</code>) phản ánh trực tiếp tần số alen <code>q</code>, còn giới đồng giao tử (<code>XX</code>) phân bố theo <code>p² : 2pq : q²</code>. Chọn lọc chống đồng hợp lặn diễn ra chậm dần theo quy luật hypebol vì alen lặn ẩn trong thể dị hợp; ngược lại ưu thế dị hợp tử giữ cố định cả hai alen ở trạng thái cân bằng đa hình bền vững.`,
    applicationsHtml: `Ước tính tần số người lành mang gen bệnh hiếm để hoạch định chương trình sàng lọc tiền hôn nhân quốc gia, dự báo tiến hóa kháng thuốc của vi sinh vật/côn trùng và lý giải sự phân bố địa lý các đa hình di truyền người.`,
    examFormulas: {
      1: `<b>Bài 1 (Đa alen hệ ABO):</b> Lấy <code>r = √f(O)</code> và gộp hằng đẳng thức <code>(p + r)² = f(A) + f(O)</code> để giải <code>p, q, r</code> không cần phương trình bậc hai.`,
      2: `<b>Bài 2 (Gen lặn trên X):</b> Tần số bệnh ở nam cho trực tiếp <code>q</code>; xác suất mang gen dị hợp trong nhóm nữ bình thường rút gọn thành <code>2q / (1 + q)</code>.`,
      3: `<b>Bài 3 (Đào thải hoàn toàn aa, s = 1):</b> Dùng hệ thức tuyến tính nghịch đảo <code>n = 1/qₙ − 1/q₀</code> để tính số thế hệ chọn lọc.`,
      4: `<b>Bài 4 (Cân bằng ưu thế dị hợp tử):</b> Tính <code>q̂ = s₁ / (s₁ + s₂)</code>, <code>p̂ = s₂ / (s₁ + s₂)</code> rồi suy ra cấu trúc hợp tử sơ sinh <code>2 p̂ q̂</code>.`
    }
  },
  404: {
    name: `Định Luật Bảo Toàn Khối Lượng Thanh Thải Thận (Clearance) & Mạch Phản Hồi Âm Nội Tiết`,
    formulaHtml: `C<sub>X</sub> = ${F4('U<sub>X</sub> · V', 'P<sub>X</sub>')}; &nbsp;&nbsp; GFR = C<sub>Inulin</sub>; &nbsp;&nbsp; RBF = ${F4('C<sub>PAH</sub>', '1 − Hct')}; &nbsp;&nbsp; E<sub>X</sub> = FL<sub>X</sub> − R<sub>X</sub> + S<sub>X</sub>`,
    symbolsHtml: `<code>C<sub>X</sub></code>: hệ số thanh thải huyết tương của chất X (mL/phút); <code>U<sub>X</sub>, P<sub>X</sub></code>: nồng độ X trong nước tiểu và huyết tương (cùng đơn vị); <code>V</code>: lưu lượng nước tiểu (mL/phút); <code>GFR</code>: tốc độ lọc cầu thận; <code>ERPF, RBF</code>: lưu lượng huyết tương và máu toàn phần qua thận; <code>Hct</code>: hematocrit; <code>T<sub>m</sub></code>: mức vận chuyển tối đa ống thận; <code>C<sub>H2O</sub> = V − C<sub>osm</sub></code>: thanh thải nước tự do.`,
    operationHtml: `Mọi phép tính sinh lý thận đều xuất phát từ bảo toàn vật chất: <code>Lượng bài xuất (U·V) = Lượng lọc (GFR·P) − Lượng tái hấp thu (R) + Lượng bài tiết (S)</code>. Chất chỉ lọc tự do (Inulin/Creatinine) đo chính xác <code>GFR</code>; chất vừa lọc vừa bài tiết hết trong 1 vòng (PAH) đo <code>ERPF</code>. Trong điều hòa nội tiết, trục 3 tầng <code>Hạ đồi → Tuyến yên → Tuyến đích</code> tự ổn định nhờ vòng phản hồi âm kép; vị trí tổn thương được khu trú chính xác bằng sự cùng chiều/ngược chiều giữa hormone đích và hormone tuyến yên kèm nghiệm pháp kích thích ngoại sinh.`,
    applicationsHtml: `Ước lượng mức lọc cầu thận <code>eGFR</code> phân độ suy thận mạn, giải thích cơ chế thuốc điều trị đái tháo đường ức chế <code>SGLT2</code>, điều trị đái tháo nhạt bằng <code>Desmopressin</code> và biện luận xét nghiệm hormone tuyến giáp – thượng thận lâm sàng.`,
    examFormulas: {
      1: `<b>Bài 1 (Chuẩn GFR &amp; RBF):</b> Tính <code>ERPF = (U<sub>PAH</sub> × V) / P<sub>PAH</sub></code> rồi chia cho phân số huyết tương <code>(1 − Hct)</code>.`,
      2: `<b>Bài 2 (Ngưỡng bão hòa Glucose T<sub>m</sub>):</b> Đồng nhất <code>P<sub>G</sub></code> về <code>mg/mL</code>, sau đó lấy <code>T<sub>m</sub> = GFR × P<sub>G</sub> − U<sub>G</sub> × V</code>.`,
      3: `<b>Bài 3 (Thanh thải nước tự do C<sub>H2O</sub>):</b> Giữ bất biến tốc độ thải chất tan <code>U<sub>osm</sub> × V</code> để tìm <code>V₂</code> mới, rồi tính <code>C<sub>H2O</sub> = V₂ − C<sub>osm</sub></code> (nhớ giữ dấu âm!).`,
      4: `<b>Bài 4 (Chẩn đoán trục TRH–TSH–T₄):</b> <code>T₄</code> ngược chiều <code>TSH</code> là bệnh tại tuyến giáp (nguyên phát / Graves); <code>T₄</code> cùng thấp với <code>TSH</code> phân biệt bằng tiêm <code>TRH</code> (tăng = hạ đồi, không tăng = tuyến yên).`
    }
  },
  405: {
    name: `Tổ Hợp Xác Suất Phả Hệ Kép, Hoán Vị Trên NST X & Định Lý Hậu Nghiệm Bayes Trong Di Truyền`,
    formulaHtml: `P(H<sub>i</sub> | E) = ${F4('P(H<sub>i</sub>) · P(E | H<sub>i</sub>)', 'Σ<sub>j</sub> P(H<sub>j</sub>) · P(E | H<sub>j</sub>)')}; &nbsp;&nbsp; P(biểu hiện) = P(kiểu gen) × Độ thấm`,
    symbolsHtml: `<code>H<sub>i</sub></code>: các giả thuyết kiểu gen xung khắc của cá thể tư vấn; <code>P(H<sub>i</sub>)</code>: xác suất tiền nghiệm từ bố mẹ; <code>E</code>: bằng chứng kiểu hình thực tế đã quan sát (bản thân không triệu chứng hoặc đã sinh <code>k</code> con bình thường); <code>P(E | H<sub>i</sub>)</code>: xác suất quan sát được <code>E</code> nếu giả thuyết <code>H<sub>i</sub></code> đúng; <code>P(H<sub>i</sub> | E)</code>: xác suất hậu nghiệm Bayes.`,
    operationHtml: `Với hai bệnh nằm trên hai nhiễm sắc thể khác nhau, ta giải xác suất độc lập từng bệnh rồi ghép tổ hợp biến cố. Với hai bệnh cùng nằm trên vùng không tương đồng của NST <code>X</code>, nguồn gốc NST <code>X</code> từ ông ngoại và con trai đầu lòng giúp khóa cứng pha liên kết (dị hợp đều hay dị hợp chéo) của người mẹ. Khi một cá thể chưa rõ kiểu gen (<code>AA</code> hay <code>Aa</code>; hoặc <code>Dd</code> không thấm hay <code>dd</code>), mọi thông tin kiểu hình của bản thân và các con đã sinh đều buộc phải đưa vào mẫu số chuẩn hóa Bayes trước khi dự báo lần sinh tiếp theo!`,
    applicationsHtml: `Trụ cột toán học của chuyên ngành Tư vấn Di truyền Y học (<i>Medical Genetic Counseling</i>), tính toán nguy cơ tái phát bệnh hiếm trước khi chỉ định chẩn đoán phôi tiền làm tổ (PGT-M) hoặc chọc ối.`,
    examFormulas: {
      1: `<b>Bài 1 (Hai bệnh phân ly độc lập):</b> Nhớ xác suất dị hợp của người bình thường từ bố mẹ <code>Aa × Aa</code> là <code>2/3</code>; công thức chỉ mắc đúng 1 bệnh là <code>P₁(1 − P₂) + (1 − P₁)P₂</code>.`,
      2: `<b>Bài 2 (Hai bệnh liên kết có hoán vị trên X):</b> Khóa pha liên kết của mẹ từ bố đẻ và con trai đầu lòng, sau đó tách xác suất sinh con gái (50%) và con trai nhận giao tử hoán vị.`,
      3: `<b>Bài 3 (Cập nhật Bayes sau k con khỏe mạnh):</b> Nhân tiền nghiệm với <code>1ᵏ</code> (cho <code>AA</code>) và <code>(3/4)ᵏ</code> (cho <code>Aa</code>), chuẩn hóa tổng về 1 rồi mới nhân xác suất cho con kế tiếp.`,
      4: `<b>Bài 4 (Độ thấm không hoàn toàn &amp; Bayes):</b> Dùng <code>P(không triệu chứng | Dd) = 1 − độ thấm</code> để tính Bayes cho bố/mẹ, và nhớ nhân lại <code>độ thấm</code> ở bước biểu hiện bệnh của đời con!`
    }
  },
  406: {
    name: `Phát Sinh Chủng Loại Học Phân Tử (Maximum Parsimony & UPGMA) Và Chỉ Số Đa Dạng Sinh Học`,
    formulaHtml: `L(T) = Σ<sub>k</sub> w<sub>k</sub> · s<sub>k</sub>(T) → min; &nbsp;&nbsp; H' = −Σ p<sub>i</sub> ln(p<sub>i</sub>); &nbsp;&nbsp; D = 1 − ${F4('Σ n<sub>i</sub>(n<sub>i</sub> − 1)', 'N(N − 1)')}`,
    symbolsHtml: `<code>L(T)</code>: tổng số bước biến đổi tiến hóa trên cây <code>T</code>; <code>H'</code>: chỉ số đa dạng entropy Shannon–Wiener (luôn dùng logarit tự nhiên <code>ln</code>); <code>J' = H' / ln(S)</code>: độ đồng đều Pielou; <code>D</code>: chỉ số đa dạng Simpson mẫu hữu hạn; <code>S</code>: độ giàu loài; <code>N = Σ n<sub>i</sub></code>: tổng số cá thể khảo sát.`,
    operationHtml: `Nguyên lý Tối tiết kiệm (<i>Maximum Parsimony</i>) chọn cây phân nhánh cần ít biến cố đột biến nhất để giải thích dữ liệu trình tự hiện tại (cực tiểu hóa tiến hóa đồng quy/đảo ngược <i>homoplasy</i>); trong khi <i>UPGMA</i> dựng cây siêu mêtric dựa trên khoảng cách trung bình không trọng số giữa mọi cặp loài gốc kết hợp đồng hồ phân tử tốc độ phân ly hai nhánh <code>2r</code>. Ở cấp quần xã, <code>H'</code> nhạy với các loài hiếm và độ đồng đều thông tin, còn <code>D</code> đo trực tiếp xác suất tương tác khác loài khi rút mẫu đôi không hoàn lại.`,
    applicationsHtml: `Truy vết nguồn gốc và biến chủng dịch tễ học phân tử của virus mới nổi, dựng Cây Sự Sống (<i>Tree of Life</i>) từ hệ gen học so sánh, và lượng hóa mức suy thoái đa dạng sinh học trong đánh giá tác động môi trường.`,
    examFormulas: {
      1: `<b>Bài 1 (Cây tối tiết kiệm Fitch):</b> Tách các vị trí bất biến (<code>1 bước</code> cố định) khỏi các vị trí thông tin phân nhánh; ưu tiên bảo toàn các nhánh có nhiều synapomorphy nhất để số vị trí phạt (<code>2 bước</code>) là nhỏ nhất.`,
      2: `<b>Bài 2 (UPGMA &amp; Đồng hồ phân tử):</b> Khi gộp cụm nhiều loài, chia đều tổng khoảng cách tất cả các cặp loài gốc (không dùng WPGMA!), và nhớ chia độ phân ly hai nhánh cho <code>2r</code>.`,
      3: `<b>Bài 3 (Đa dạng Shannon H'):</b> Tính <code>pᵢ = nᵢ / N</code> và dùng đúng logarit tự nhiên <code>ln(pᵢ)</code> để tính hiệu số <code>H'₁ − H'₂</code>.`,
      4: `<b>Bài 4 (Đa dạng Simpson mẫu hữu hạn):</b> Áp dụng công thức tổ hợp không hoàn lại <code>D = 1 − Σ nᵢ(nᵢ−1) / [N(N−1)]</code> để đo tác động của loài chủ chốt.`
    }
  }
};

window.DEEP_PEDAGOGY_LEVEL_4 = {
  401: {
    theoryConditionsHtml: `Phương trình Mitchell đòi hỏi màng trong ti thể nguyên vẹn về mặt cấu trúc (không bị vỡ cơ học hoặc thủng bởi chất tẩy rửa). Tỉ số cơ học <code>11/3 H⁺/ATP</code> giả định toàn bộ ATP tổng hợp được xuất ra bào tương để phục vụ tế bào và không tính phần rò rỉ proton nền (<i>proton leak</i>) qua màng lipid.`,
    applicationsBoostHtml: `<b>Liên hệ y sinh hiện đại:</b> Kháng sinh thế hệ mới <b>Bedaquiline</b> điều trị lao đa kháng thuốc hoạt động bằng cách gắn đặc hiệu khóa đứng vòng rotor <code>c-ring</code> của <code>ATP synthase</code> vi khuẩn <i>Mycobacterium tuberculosis</i> mà không chạm tới vòng <code>c₈-ring</code> của ti thể người!`,
    problems: {
      1: {
        howToThinkHtml: `Kiểm tra chiều của hai mũi tên lực trên màng trong ti thể trước khi đặt bút: mặt ngoài dương hơn + axit hơn mặt trong ⇒ Cả hai số hạng đều mang dấu dương khi tính độ lớn năng lượng giải phóng <code>|ΔG|</code>!`,
        theoryApplyHtml: `Đổi <code>160 mV → 0.160 V</code> là chốt kiểm tra thứ nguyên quan trọng nhất.`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Ở lục lạp thực vật đang chiếu sáng mạnh, màng thylakoid có <code>Δψ ≈ 0 mV</code> nhưng xoang thylakoid có <code>pH = 4.5</code> còn chất nền stroma có <code>pH = 8.0</code> ở <code>25 °C (298 K)</code>. Tính <code>|ΔG|</code> khi 1 mol <code>H⁺</code> đi qua <code>CF₀CF₁-ATP synthase</code>! (Đáp: <code>2.303 × 0.008314 × 298 × 3.5 ≈ 19.98 kJ/mol</code> — ngang ngửa ti thể dù hoàn toàn dùng <code>ΔpH</code>!).`
      },
      2: {
        howToThinkHtml: `Đừng học vẹt con số 2.5 hay 1.5: hãy đếm trực tiếp theo "tiền tệ proton H⁺" — tổng thu bao nhiêu H⁺, mỗi gói 3 ATP xuất xưởng tốn bao nhiêu H⁺!`,
        theoryApplyHtml: `Vòng <code>c₈</code> tốn 8 H⁺ cộng 3 H⁺ vận chuyển cho đúng <code>11 H⁺ / 3 ATP</code>.`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Ở lục lạp rau chân vịt, vòng rotor <code>CF₀</code> có tới <b>14 tiểu đơn vị c</b> (<code>c₁₄-ring</code>), nhưng ATP tạo ra ngay trong stroma để cung cấp trực tiếp cho chu trình Calvin nên <b>không tốn thêm H⁺ vận chuyển qua màng</b>! Cần bao nhiêu <code>H⁺</code> để lục lạp tổng hợp 1 phân tử ATP? (Đáp: <code>14 / 3 ≈ 4.67 H⁺ / ATP</code>!).`
      },
      3: {
        howToThinkHtml: `Nhìn đồ thị điện cực Clark theo từng đoạn thẳng gãy khúc: độ dốc của mỗi đoạn nhân với thời gian đoạn đó cho độ sụt nồng độ (<code>nmol/mL</code>), cuối cùng nhân thể tích buồng <code>V</code>.`,
        theoryApplyHtml: `Phân biệt rõ vai trò của <code>Oligomycin</code> (khóa kênh <code>F₀</code> → dừng tiêu thụ <code>O₂</code>) và <code>2,4-DNP</code> (thủng màng đối với <code>H⁺</code> → vượt qua khóa Oligomycin làm tiêu thụ <code>O₂</code> tăng vọt!).`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Nếu đảo ngược thứ tự thí nghiệm ở Bài 3: thêm <code>2,4-DNP</code> ở phút thứ 5 TRƯỚC, rồi đến phút thứ 7 mới thêm <code>Oligomycin</code>, tốc độ tiêu thụ <code>O₂</code> từ phút 7 đến phút 10 sẽ bằng bao nhiêu? (Đáp: Vẫn giữ ở mức tối đa <code>65.0 nmol/(mL·phút)</code> vì proton đã đi tắt qua lớp lipid nhờ DNP, không cần đi qua kênh <code>F₀</code> bị Oligomycin khóa nữa!).`
      },
      4: {
        howToThinkHtml: `Luôn viết hai bán phản ứng và lấy <code>E'°(chất nhận e cuối) − E'°(chất cho e đầu)</code>; kiểm tra số electron trao đổi <code>n = 2</code> cho mỗi phân tử <code>NADH</code> hoặc <code>FADH₂</code>.`,
        theoryApplyHtml: `Hiệu thế <code>1.136 V</code> giải phóng <code>219.25 kJ/mol</code>, bơm <code>10 H⁺ (200 kJ)</code> đạt hiệu suất sơ cấp <code>91.2%</code>.`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Thực hiện phép tính hiệu suất bảo toàn năng lượng hóa thẩm tương tự cho <code>1 mol FADH₂</code> gắn với phức hệ II (biết cặp <code>Fumarate / Succinate</code> có <code>E'° = +0.031 V</code> và bơm được <code>6 mol H⁺</code> ở <code>20.0 kJ/mol</code>). (Đáp: <code>ΔE'° = 0.816 − 0.031 = 0.785 V ⇒ |ΔG'°| = 151.5 kJ ⇒ η = 120 / 151.5 ≈ 79.2%</code> — giải thích vì sao Phức hệ II không đủ năng lượng để bơm thêm proton!).`
      }
    }
  },
  402: {
    theoryConditionsHtml: `Công thức <code>2ⁿ − 2n</code> áp dụng cho khuôn ADN sợi dài vượt ra ngoài hai vị trí gắn mồi với hiệu suất 100% và <code>n ≥ 2</code>; phương trình đường chuẩn qPCR <code>N<sub>th</sub> = N₀(1 + E)<sup>Ct</sup></code> chỉ nghiệm đúng trong pha khuếch đại mũ đầu tiên trước khi dNTP và enzyme bão hòa (pha bình nguyên).`,
    applicationsBoostHtml: `<b>Liên hệ công nghệ gen thế hệ mới:</b> Kỹ thuật <b>Digital Droplet PCR (ddPCR)</b> chia mẫu thành 20 000 giọt nhũ tương siêu nhỏ và dùng phân phối Poisson để đếm tuyệt đối từng phân tử ADN mà không cần đường chuẩn <code>Ct</code>!`,
    problems: {
      1: {
        howToThinkHtml: `Kiểm tra ngay đề bài xem khuôn ban đầu là "ADN hệ gen/plasmid dài chứa đoạn đích" (dùng <code>2ⁿ − 2n</code>) hay là "đoạn amplicon ngắn bằng đúng khoảng cách 2 mồi" (dùng <code>2ⁿ</code>)!`,
        theoryApplyHtml: `Mỗi khuôn dài luôn kéo theo đúng <code>2n</code> phân tử mạch đôi mang đuôi thừa sau <code>n</code> chu kỳ.`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Cũng từ 5 phân tử ADN hệ gen dài của Bài 1, cần tối thiểu bao nhiêu chu kỳ PCR <code>n</code> để tỉ lệ phân tử đúng kích thước 600 bp chiếm <b>trên 99%</b> tổng số phân tử ADN mạch đôi trong ống nghiệm? (Đáp: <code>(2ⁿ − 2n)/2ⁿ &gt; 0.99 ⇔ 2n / 2ⁿ &lt; 0.01 ⇔ 2ⁿ &gt; 200 n</code>; thử <code>n = 10 → 1024 &lt; 2000</code>, <code>n = 11 → 2048 &lt; 2200</code>, <code>n = 12 → 4096 &gt; 2400</code> ⇒ <code>n = 12</code> chu kỳ!).`
      },
      2: {
        howToThinkHtml: `Bắt đầu từ làn cắt kép 2 enzyme để có các "viên gạch sơ cấp", sau đó ghép tổng thành từng cung của hai làn cắt đơn để khóa cứng khung vòng tròn trước khi đặt enzyme thứ ba!`,
        theoryApplyHtml: `Dữ kiện âm tính ("băng 6.3 kb không bị HindIII cắt") loại bỏ hoàn toàn nghiệm đối xứng gương, định vị duy nhất <code>H</code> trên đoạn <code>3.5 kb</code>.`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Nếu dùng enzyme <code>HindIII</code> cắt mở vòng plasmid 12.0 kb của Bài 2 thành sợi thẳng trước, rồi nhân bản PCR bằng cặp mồi gắn sát hai bên điểm cắt <code>E₁</code> hướng ra xa nhau, có thu được sản phẩm PCR không? (Đáp: <b>Không</b>, vì vòng đã bị <code>HindIII</code> cắt đứt ở phía đối diện nên hai mạch mở rộng ra hai đầu cụt không bao giờ gặp nhau!).`
      },
      3: {
        howToThinkHtml: `Đừng bao giờ bấm logarit thập phân lẻ rồi làm tròn sớm trong qPCR: hãy nhìn tỉ số hai mẫu chuẩn dưới dạng lũy thừa cơ số 2 hoặc cơ số 10 (<code>64 = 2⁶</code>) và đối chiếu tỉ lệ giữa hai khoảng <code>ΔCt</code>!`,
        theoryApplyHtml: `Tỉ số khoảng cách chu kỳ <code>(20.4 − 16.0) / (22.6 − 16.0) = 4.4 / 6.6 = 2/3</code> cho ngay hệ số suy giảm <code>64<sup>2/3</sup> = 16</code>.`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Trong một quy trình chuẩn định qPCR chuẩn MIQE, độ dốc đường chuẩn <code>Ct</code> theo <code>log₁₀(N₀)</code> đo được là <code>slope = −3.322</code>. Hiệu suất khuếch đại <code>E</code> của phản ứng đó bằng bao nhiêu phần trăm? (Đáp: <code>1 + E = 10<sup>1/3.322</sup> ≈ 2.00 ⇒ E = 100%</code>!).`
      },
      4: {
        howToThinkHtml: `Bất cứ khi nào đọc đề có "cường độ huỳnh quang băng điện di": viết ngay công thức <code>Sáng = (Số bản sao đoạn) × (Chiều dài đoạn bp)</code>!`,
        theoryApplyHtml: `Đoạn <code>400 bp</code> là đoạn bảo tồn có mặt ở cả 100/100 alen, đóng vai trò nội chuẩn định lượng hoàn hảo trên cùng một làn gel.`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Trong chính làn điện di mẫu gộp 50 trẻ của Bài 4 (với <code>12</code> trẻ <code>Aa</code> và <code>38</code> trẻ <code>AA</code>), tỉ số cường độ sáng giữa băng <code>320 bp</code> và băng <code>400 bp</code> bằng bao nhiêu phần trăm? (Đáp: Có <code>88</code> alen <code>A</code> tạo băng 320 bp ⇒ <code>(88 × 320) / (100 × 400) = 88 × 0.80% = 70.4%</code>!).`
      }
    }
  },
  403: {
    theoryConditionsHtml: `Định luật cân bằng Hardy–Weinberg yêu cầu 5 điều kiện nghiệm ngặt: quần thể kích thước rất lớn (không trôi dạt di truyền), giao phối hoàn toàn ngẫu nhiên, không đột biến ròng, không di – nhập gen và không có chọn lọc tự nhiên đang tác động ở giai đoạn đang xét.`,
    applicationsBoostHtml: `<b>Liên hệ y học hệ gen quần thể:</b> Cơ sở dữ liệu biến thể người toàn cầu <b>gnomAD</b> ứng dụng trực tiếp độ lệch khỏi cân bằng Hardy–Weinberg (sự vắng mặt hoàn toàn của kiểu gen đồng hợp lặn <code>q²</code> dù tần số dị hợp <code>2pq</code> cao) để phát hiện các gen thiết yếu gây chết phôi thai sớm ở người!`,
    problems: {
      1: {
        howToThinkHtml: `Gặp hệ đa alen trội lặn bậc thang hay đồng trội kiểu ABO: luôn bắt đầu từ kiểu hình đồng hợp lặn thuần nhất (<code>O = r²</code>) rồi gom nó với từng nhóm trội đơn để tạo bình phương hoàn chỉnh!`,
        theoryApplyHtml: `<code>f(A) + f(O) = (p + r)² = 0.64</code> giúp giải thẳng <code>p + r = 0.80</code> không cần công thức nghiệm bậc hai.`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Trong quần thể của Bài 1, nếu chọn ngẫu nhiên một cặp vợ chồng đều có <b>nhóm máu B</b>, xác suất họ sinh con đầu lòng có <b>nhóm máu O</b> là bao nhiêu? (Đáp: Trong nhóm B = 24% có <code>20% IᴮIᴼ</code> ⇒ <code>P(IᴮIᴼ | nhóm B) = 20/24 = 5/6</code> ⇒ Xác suất sinh con nhóm O là <code>(5/6) × (5/6) × (1/4) = 25/144 ≈ 17.36%</code>).`
      },
      2: {
        howToThinkHtml: `Với gen trên X ở quần thể cân bằng, nhớ khẩu quyết 2 bước: "Lấy tần số alen <code>q</code> từ giới nam; tính kiểu gen <code>p² : 2pq : q²</code> ở giới nữ", và kiểm tra kỹ không gian mẫu có điều kiện!`,
        theoryApplyHtml: `Công thức thu gọn <code>2q / (1 + q)</code> cho kết quả tức thì <code>0.50 / 1.25 = 40%</code>.`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Nếu ở thế hệ xuất phát một quần thể mới thành lập chưa cân bằng có tần số alen trên <code>X</code> ở giới nữ là <code>q<sub>f,0</sub> = 0.40</code> và ở giới nam là <code>q<sub>m,0</sub> = 0.10</code>, tần số cân bằng chung sau rất nhiều thế hệ ngẫu phối sẽ hội tụ về giá trị nào? (Đáp: Nữ đóng góp 2/3 tổng số NST X, nam đóng góp 1/3 ⇒ <code>q̂ = (2/3)(0.40) + (1/3)(0.10) = 0.30</code>!).`
      },
      3: {
        howToThinkHtml: `Thấy "đồng hợp lặn gây chết hoàn toàn / bất thụ 100% (<code>s = 1</code>)": biến đổi sang biến nghịch đảo <code>u = 1/q</code> để biến bài toán phi tuyến thành phép cộng <code>uₙ = u₀ + n</code>!`,
        theoryApplyHtml: `<code>1 / 0.05 − 1 / 0.25 = 20 − 4 = 16</code> thế hệ.`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Nếu alen gây chết ở trạng thái đồng hợp đó cũng phát sinh thêm do đột biến thuận mới ở mỗi thế hệ với tốc độ <code>μ = 4.0 × 10⁻⁴</code> (trong khi <code>s = 1</code>), tần số cân bằng đột biến – chọn lọc dài hạn của alen lặn sẽ dừng ở mức nào? (Đáp: <code>q̂ = √(μ / s) = √(4 × 10⁻⁴) = 0.02 = 2%</code> — không bao giờ giảm về 0!).`
      },
      4: {
        howToThinkHtml: `Để không bao giờ đảo nhầm <code>s₁</code> và <code>s₂</code> trong công thức cân bằng ưu thế dị hợp tử: hãy kiểm tra trường hợp giới hạn khi <code>s₂</code> rất lớn (đồng hợp lặn chết mạnh) thì <code>q̂</code> phải nhỏ ⇒ tử số của <code>q̂</code> chắc chắn phải là <code>s₁</code>!`,
        theoryApplyHtml: `<code>q̂ = 0.16 / (0.16 + 0.64) = 0.20</code> ⇒ Tỉ lệ hợp tử sơ sinh dị hợp là <code>2 × 0.80 × 0.20 = 32%</code>.`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Nếu chương trình y tế công cộng tiêu diệt sạch muỗi truyền bệnh sốt rét tại vùng này (làm <code>W₁₁</code> tăng lên <code>1.00 = W₁₂</code>, trong khi <code>W₂₂</code> vẫn thấp hơn 1), điều gì sẽ xảy ra với trạng thái cân bằng đa hình của alen <code>HbS</code> theo thời gian? (Đáp: <code>s₁ = 0 ⇒ q̂ = 0</code>; ưu thế dị hợp tử biến mất và chọn lọc tự nhiên chuyển sang đào thải dần alen <code>HbS</code>!).`
      }
    }
  },
  404: {
    theoryConditionsHtml: `Đo <code>GFR</code> bằng thanh thải Inulin đòi hỏi nồng độ huyết tương <code>P<sub>Inulin</sub></code> ổn định suốt thời gian thu thập nước tiểu; đo <code>ERPF</code> bằng PAH đòi hỏi <code>P<sub>PAH</sub></code> thấp dưới ngưỡng bão hòa bơm bài tiết <code>OAT</code> của ống lượn gần (khoảng <code>&lt; 0.12 mg/mL</code>).`,
    applicationsBoostHtml: `<b>Liên hệ dược lý lâm sàng đột phá:</b> Nhóm thuốc ức chế <b>SGLT2 (Gliflozin)</b> lấy cảm hứng từ hoạt chất <i>phlorizin</i> vỏ rễ cây táo hiện đã trở thành trụ cột bảo vệ thận và giảm tử vong suy tim nhờ khôi phục phản hồi ống thận – cầu thận (<i>tubuloglomerular feedback</i>)!`,
    problems: {
      1: {
        howToThinkHtml: `Xây tháp 3 tầng cố định cho tuần hoàn thận: <code>GFR (120) → ERPF (720) → RBF (1200)</code>; đi từ huyết tương lên máu toàn phần luôn chia cho <code>(1 − Hct)</code>.`,
        theoryApplyHtml: `<code>C<sub>PAH</sub> = 720 mL/phút</code> chia cho <code>0.60</code> cho đúng <code>1200 mL/phút</code>.`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Một loại thuốc kháng sinh mới <code>Z</code> không gắn protein huyết tương có hệ số thanh thải đo trên cùng người khỏe mạnh ở Bài 1 là <code>C<sub>Z</sub> = 320 mL/phút</code>. Hãy kết luận ống thận đã xử lý thuốc <code>Z</code> theo cơ chế ròng nào? (Đáp: Vì <code>C<sub>Z</sub> (320) &gt; GFR (120)</code>, thuốc <code>Z</code> chắc chắn được ống thận <b>bài tiết chủ động ròng</b> thêm vào dịch lọc!).`
      },
      2: {
        howToThinkHtml: `Gạch chân ngay đơn vị của đường huyết (<code>mg/dL</code>) và đổi về <code>mg/mL</code> trước khi viết bất kỳ công thức nào!`,
        theoryApplyHtml: `<code>T<sub>m</sub> = 125 × 3.20 − 30.0 × 2.50 = 325 mg/phút</code>.`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Trên thực tế lâm sàng, glucose bắt đầu lác đác xuất hiện trong nước tiểu ngay từ khi đường huyết mới đạt <code>~180–200 mg/dL</code> (thấp hơn ngưỡng lý thuyết <code>260 mg/dL</code> — hiện tượng <i>splay</i> trên đường cong chuẩn độ thận). Nguyên nhân sinh lý của hiện tượng <i>splay</i> là gì? (Đáp: Do sự không đồng nhất về chiều dài/mật độ SGLT giữa hàng triệu nephron và do hằng số <code>K<sub>m</sub></code> hữu hạn của kênh SGLT!).`
      },
      3: {
        howToThinkHtml: `Nhớ trực giác dấu của <code>C<sub>H2O</sub></code>: nước tiểu <b>loãng</b> hơn máu (<code>U<sub>osm</sub> &lt; P<sub>osm</sub></code>) thì <code>C<sub>H2O</sub> &gt; 0</code>; nước tiểu <b>đặc</b> hơn máu (<code>U<sub>osm</sub> &gt; P<sub>osm</sub></code>) thì <code>C<sub>H2O</sub> &lt; 0</code>!`,
        theoryApplyHtml: `Tốc độ thải chất tan <code>750 μOsm/phút</code> giữ cố định <code>C<sub>osm</sub> = 2.50 mL/phút</code> và kéo <code>V₂</code> xuống <code>1.00 mL/phút</code> ⇒ <code>C<sub>H2O</sub> = −1.50 mL/phút</code>.`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Nếu một bệnh nhân có triệu chứng đi tiểu nhược trương 10 L/ngày giống hệt Bài 3, nhưng khi xịt Desmopressin độ thẩm thấu nước tiểu <b>hoàn toàn không tăng</b> (vẫn 75 mOsm/L), bệnh nhân mắc thể bệnh gì và đột biến nằm ở những gen nào? (Đáp: <b>Đái tháo nhạt do thận — Nephrogenic Diabetes Insipidus</b>, do đột biến mất chức năng thụ thể <code>AVPR2</code> trên NST X hoặc kênh nước <code>AQP2</code>!).`
      },
      4: {
        howToThinkHtml: `Nhìn cặp <code>(T₄, TSH nền)</code> trước để tách bệnh tại tuyến đích (ngược chiều) khỏi bệnh trung ương (cùng chiều), rồi dùng <code>TRH</code> ngoại sinh để tách tuyến yên khỏi vùng dưới đồi.`,
        theoryApplyHtml: ` Bốn hồ sơ đặc trưng ánh xạ một – một ra đúng mã <code>3412</code>.`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Một bệnh nhân thứ 5 có cả <code>T₄</code> tự do <b>rất cao</b> LẪN <code>TSH</code> huyết tương <b>rất cao</b>! Tổn thương của bệnh nhân thứ 5 này là gì? (Đáp: Cường giáp thứ phát do <b>khối u tuyến yên tự tiết TSH — TSH-secreting pituitary adenoma</b>, kháng lại phản hồi âm của <code>T₄</code>!).`
      }
    }
  },
  405: {
    theoryConditionsHtml: `Phân tích xác suất hậu nghiệm Bayes giả định các lần sinh đơn thai là độc lập có điều kiện khi đã cố định kiểu gen bố mẹ, bỏ qua tốc độ đột biến <i>de novo</i> rất nhỏ (<code>~10⁻⁶</code>) và giả định quan hệ huyết thống đúng 100% theo phả hệ khai báo.`,
    applicationsBoostHtml: `<b>Liên hệ di truyền học lâm sàng số:</b> Các thuật toán mạng Bayes trên đồ thị nhân tử (<i>Elston–Stewart &amp; Lander–Green algorithms</i>) trong phần mềm y khoa tự động cập nhật xác suất mang gen trên phả hệ hàng trăm thành viên kết hợp độ thấm phụ thuộc tuổi (như gen ung thư vú <code>BRCA1/BRCA2</code> hay bệnh Huntington)!`,
    problems: {
      1: {
        howToThinkHtml: `Tách rạch ròi 2 dòng tính toán: Dòng 1 cho NST thường (<code>P₁, 1 − P₁</code>), Dòng 2 cho NST X (<code>P₂, 1 − P₂</code>), sau đó lập ma trận 2×2 bốn ô kết quả của đứa con để chọn đúng ô đề hỏi!`,
        theoryApplyHtml: `Hai ô chéo "chỉ mắc đúng 1 bệnh" cộng lại: <code>(1/9)(3/4) + (8/9)(1/4) = 11/36</code>.`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Cũng trên phả hệ Bài 1, nếu đứa con đầu lòng của vợ chồng Anh Nam – Chị Mai sinh ra đã bị mắc <b>cả hai bệnh</b>, xác suất đứa con thứ hai của họ hoàn toàn không mắc cả hai bệnh lúc này bằng bao nhiêu? (Đáp: Đứa con đầu mắc PKU chứng minh chắc chắn 100% cả Nam và Mai đều là <code>Aa</code> — cập nhật Bayes về 1! Khi đó <code>P(con 2 khỏe) = (3/4) × (3/4) = 9/16</code>!).`
      },
      2: {
        howToThinkHtml: `Với hai gen cùng nằm trên NST X, đừng bao giờ đoán mò người mẹ là dị hợp đều hay dị hợp chéo: hãy truy vết chiếc X từ ông ngoại truyền xuống và chiếc X từ mẹ truyền cho con trai!`,
        theoryApplyHtml: `Ông ngoại <code>XᵐᴴY</code> + con trai đầu <code>XᴹʰY</code> khóa cứng mẹ là <code>Xᵐᴴ / Xᴹʰ</code>.`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Trong gia đình Bài 2, nếu lần mang thai thứ hai siêu âm xác định thai nhi chắc chắn là <b>con trai</b>, xác suất bé trai này mắc đồng thời <b>cả hai bệnh</b> (vừa mù màu vừa máu khó đông) là bao nhiêu phần trăm? (Đáp: Khi đã biết chắc là con trai nhận <code>Y</code> từ bố, xác suất bé nhận trứng hoán vị <code>Xᵐʰ</code> của mẹ là <code>f / 2 = 5%</code>!).`
      },
      3: {
        howToThinkHtml: `Bất cứ khi nào phả hệ cho biết "họ ĐÃ SINH được k người con bình thường" trong khi kiểu gen bố/mẹ còn đang mang phân phối xác suất: đó là tín hiệu 100% bắt buộc dùng Định lý Bayes!`,
        theoryApplyHtml: `Ba người con khỏe mạnh nhân hệ số suy giảm <code>(3/4)³ = 27/64</code> vào nhánh <code>Aa</code> trước khi chuẩn hóa lại mẫu số.`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Cần sinh liên tiếp tối thiểu bao nhiêu người con khỏe mạnh để xác suất hậu nghiệm Anh Hùng mang gen bệnh <code>Aa</code> ở Bài 3 giảm xuống <b>dưới 20%</b>? (Đáp: <code>2(3/4)ᵏ / [1 + 2(3/4)ᵏ] &lt; 0.20 ⇔ 2(3/4)ᵏ &lt; 0.25 ⇔ (3/4)ᵏ &lt; 1/8 ⇒ k ≥ 8</code> người con!).`
      },
      4: {
        howToThinkHtml: `Với bệnh có độ thấm <code>π &lt; 100%</code>, hãy tách bạch 2 khái niệm: <b>Mang kiểu gen bệnh (<code>Dd</code>)</b> và <b>Biểu hiện triệu chứng lâm sàng</b> — độ thấm xuất hiện ở CẢ bước suy diễn ngược Bayes của bố mẹ LẪN bước dự đoán xuôi cho đời con!`,
        theoryApplyHtml: `<code>(1 − π) = 1/5</code> dùng trong Bayes của Anh Khôi cho <code>1/6</code>; nhân <code>1/2</code> giao tử và nhân <code>π = 4/5</code> ở con cho <code>1/15</code>.`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Nếu vợ chồng Anh Khôi – Chị Ngọc ở Bài 4 đã sinh được 1 người con đầu lòng hoàn toàn không biểu hiện triệu chứng, xác suất hậu nghiệm của Anh Khôi mang kiểu gen <code>Dd</code> sẽ tiếp tục giảm từ <code>1/6</code> xuống còn bao nhiêu? (Đáp: Nếu Khôi là <code>Dd</code>, xác suất con không triệu chứng là <code>1/2 (dd) + 1/2 × 0.20 (Dd không thấm) = 0.60 = 3/5</code> ⇒ Bayes lần 2: <code>[(1/6)(3/5)] / [(5/6)(1) + (1/6)(3/5)] = 3 / (25 + 3) = 3/28</code>!).`
      }
    }
  },
  406: {
    theoryConditionsHtml: `Maximum Parsimony hoạt động tối ưu khi tốc độ tiến hóa giữa các nhánh không quá chênh lệch (nếu có hai nhánh tiến hóa cực nhanh độc lập sẽ gây nhiễu <i>hút nhánh dài — Long-Branch Attraction</i>!); thuật toán UPGMA đòi hỏi dữ liệu thỏa mãn tính chất đồng hồ phân tử không đổi (<i>ultrametricity</i>).`,
    applicationsBoostHtml: `<b>Liên hệ sinh thái &amp; đại dịch học thời gian thực:</b> Nền tảng toàn cầu <b>Nextstrain</b> dựng cây phát sinh chủng loại và đồng hồ phân tử trực tuyến từ hàng triệu trình tự hệ gen cúm gia cầm H5N1, sốt xuất huyết và coronavirus để định vị ổ phát tán chỉ trong vài giờ!`,
    problems: {
      1: {
        howToThinkHtml: `Đừng ngồi vẽ mò cả 15 cây: lọc ngay các vị trí <i>parsimony-informative</i> (có ít nhất hai số 0 và hai số 1 trong 5 loài), nhóm chúng theo nhánh đơn ngành mà chúng ủng hộ, rồi cho các nhóm có trọng số lớn nhất "thắng"!`,
        theoryApplyHtml: `Giữ đơn ngành <code>{B,C,D}</code> (8) và <code>{B,C}</code> (6) chỉ phải chịu phạt +1 bước ở <code>3 + 2 = 5</code> vị trí xung đột ⇒ <code>36 + 5 = 41</code>.`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Tính <b>Chỉ số duy trì (Retention Index — RI)</b> của cây tối ưu 41 bước ở Bài 1, biết <code>RI = (G − L<sub>min</sub>) / (G − M)</code>, với <code>M = 36</code> là số bước tối thiểu tuyệt đối và <code>G</code> là tổng số bước tối đa có thể xảy ra trên cây tệ nhất (<i>bush polytomy</i>, mỗi vị trí bằng số lượng số 1 ít hơn hoặc số 0 ít hơn: <code>12(1) + 8(2) + 6(2) + 3(2) + 2(2) + 2(1) + 3(1) = 55</code>)! (Đáp: <code>RI = (55 − 41) / (55 − 36) = 14 / 19 ≈ 0.737</code>).`
      },
      2: {
        howToThinkHtml: `Hai chốt kiểm tra bắt buộc khi giải UPGMA: (1) Chia tổng khoảng cách cho tích số loài hai cụm <code>|A| × |B|</code>; (2) Chia khoảng cách giữa hai nhánh cho <code>2r</code> (tốc độ phân ly = hai lần tốc độ một nhánh)!`,
        theoryApplyHtml: `(116 + 124 + 138) / 3 = 126 bp = 14.0% ⇒ <code>14.0% / (2 × 0.50%) = 14.0 triệu năm</code>.`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Nếu một loài thứ 5 có nhánh tiến hóa đột biến nhanh gấp 4 lần các loài khác (vi phạm giả thiết đồng hồ phân tử), thuật toán nào nên được sử dụng thay cho UPGMA để dựng cây khoảng cách chính xác không cần giả định tốc độ bằng nhau? (Đáp: Thuật toán <b>Kết nối láng giềng — Neighbor-Joining (NJ)</b> của Saitou &amp; Nei!).`
      },
      3: {
        howToThinkHtml: `Trước khi bấm máy tính chỉ số Shannon <code>H'</code>, kiểm tra tổng <code>Σ pᵢ = 1.00</code> và kiểm tra xem mình đang ấn đúng phím <code>ln</code> (cơ số e) chứ không phải <code>log</code> (cơ số 10)!`,
        theoryApplyHtml: `Gom các loài có cùng độ phong phú (<code>3 × 0.05 ln 0.05</code>) vừa nhanh gấp đôi vừa giảm thiểu lỗi bấm nhầm số.`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Khái niệm "Số loài hiệu dụng (<i>Effective Number of Species — Hill number bậc 1</i>)" được định nghĩa là <code>exp(H') = e<sup>H'</sup></code>. Tính số loài hiệu dụng của Rừng nguyên sinh I và Rừng thứ sinh II ở Bài 3! (Đáp: Rừng I có <code>e<sup>1.280</sup> ≈ 3.60 loài hiệu dụng</code> gần tối đa 4 loài; Rừng II chỉ tương đương <code>e<sup>0.588</sup> ≈ 1.80 loài hiệu dụng</code>!).`
      },
      4: {
        howToThinkHtml: `Nhìn kỹ công thức đề yêu cầu là mẫu hữu hạn <code>nᵢ(nᵢ − 1) / [N(N − 1)]</code> hay quần thể vô hạn <code>pᵢ²</code>, và khi tính hiệu <code>D₁ − D₂</code> có cùng cỡ mẫu <code>N</code> thì giữ nguyên phân số mẫu số <code>N(N − 1)</code> đến bước cuối để khử sai số làm tròn!`,
        theoryApplyHtml: `(2000 − 628) / 2450 = 1372 / 2450 rút gọn cho 49 ra chính xác <code>0.56</code>.`,
        extensionHtml: `<b>Bài toán mở rộng:</b> Tại sao loại bỏ vật ăn thịt ở bậc dinh dưỡng cao (sao biển <i>Pisaster</i>) lại làm <i>giảm</i> số loài con mồi ở bậc dưới thay vì làm tăng số loài con mồi? (Đáp: Khi vắng sao biển, nguồn lực giới hạn là diện tích mặt đá bị một loài có năng lực cạnh tranh vượt trội là vẹm xanh độc chiếm 100%, kích hoạt <b>nguyên lý loại trừ cạnh tranh Gause</b> đẩy các loài yếu thế hơn tới tuyệt chủng cục bộ!).`
      }
    }
  }
};

