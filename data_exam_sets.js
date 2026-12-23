/* ==========================================================================
   SINH HỌC OLYMPIAD STUDIO v3.5 — 12 BỘ ĐỀ THI TUYỂN CHỌN ĐA CẤP ĐỘ (96 CÂU HỎI)
   & HỆ THỐNG SINH PHIẾU LUYỆN BIẾN SỐ ĐỘNG (12 PARAMETRIC DRILL GENERATORS)
   ========================================================================== */

(function () {
  const FE = (n, d) => `<span class="m-frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;

  /* ========================================================================
     PHẦN 1: 12 BỘ ĐỀ THI SINH HỌC TUẦN TỰ THEO CẤP ĐỘ (3 ĐỀ / CẤP ĐỘ × 4 CẤP ĐỘ)
     Mỗi bộ đề gồm 8 câu theo cấu trúc đề thi Olympiad 3 phần chuẩn hóa:
       • Phần I  (Câu 1 – Câu 3): Trắc nghiệm 4 phương án (mcq — 3 × 1.0 = 3.0 điểm)
       • Phần II (Câu 4 – Câu 5): Đúng / Sai 4 mệnh đề a–b–c–d (tf4 — 2 × 2.0 = 4.0 điểm)
       • Phần III(Câu 6 – Câu 8): Tính toán định lượng trả lời ngắn (short — 3 × 1.0 = 3.0 điểm)
     Tổng điểm chuẩn mỗi đề: 10.0 điểm
     ======================================================================== */
  window.EXAM_SETS_DATA = [
    /* ----------------------------------------------------------------------
       ĐỀ SỐ 1 (CẤP 1 — LỚP 6–7): KHTN NÂNG CAO & VANDA JUNIOR
       ---------------------------------------------------------------------- */
    {
      id: "bio_exam_01",
      level: 1,
      sourceBadge: "KHTN Nâng Cao & Vanda Junior",
      title: "Đề Thi Số 1 (Cấp 1): Khám Phá Tế Bào, ADN & Sinh Lý Cơ Thể Sống",
      subtitle: "Thẩm thấu hồng cầu, xác suất có điều kiện Mendel hạt vàng, khuếch đại sinh học thủy ngân, quang hợp rong đuôi chó, hệ gen virus ADN/ARN, tỉ lệ S/V tế bào, liên kết hiđro ADN và lưu lượng tim.",
      description: "Mô phỏng đề thi Khoa học Tự nhiên nâng cao Lớp 6–7 & Vanda Science Quốc tế: phủ trọn 6 trục Tế bào, ADN Chargaff, Mendel, Quang hợp, Tuần hoàn và Lưới thức ăn.",
      durationMinutes: 45,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "cell",
          topicId: 101,
          subExam: 2,
          sourceTag: "KHTN Thực Nghiệm",
          promptHtml: `<p>Nhỏ một giọt máu tươi của thỏ lên ba lam kính rồi lần lượt nhỏ thêm vào: Lam 1 dung dịch <code>NaCl 0.9%</code> (đẳng trương), Lam 2 nước cất tinh khiết, Lam 3 dung dịch <code>NaCl 3.0%</code>. Quan sát dưới kính hiển vi sau 5 phút, hiện tượng đúng ở <b>Lam 2</b> và <b>Lam 3</b> lần lượt là:</p>`,
          options: [
            { key: "A", html: `Lam 2 hồng cầu co nguyên sinh góc; Lam 3 hồng cầu trương căng nhưng không vỡ nhờ thành tế bào.` },
            { key: "B", html: `Lam 2 hồng cầu hút nước phồng to rồi vỡ tan (tan máu); Lam 3 hồng cầu mất nước teo nhăn hình gai.` },
            { key: "C", html: `Lam 2 hồng cầu mất nước teo nhăn; Lam 3 hồng cầu hút nước phồng vỡ.` },
            { key: "D", html: `Cả Lam 2 và Lam 3 hồng cầu đều giữ nguyên hình đĩa lõm hai mặt nhờ bơm chủ động.` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Phân tích cơ chế thẩm thấu &amp; Đặc điểm cấu trúc hồng cầu động vật có vú:</b> Bào tương hồng cầu thỏ có áp suất thẩm thấu tương đương dung dịch <code>NaCl 0.9%</code> (<code>≈ 308 mOsm/L</code>), và tế bào động vật <b>hoàn toàn không có thành tế bào cellulose</b> bao bọc bên ngoài màng sinh chất. Nước luôn thẩm thấu thụ động qua kênh aquaporin từ nơi có nồng độ chất tan thấp (thế nước cao) sang nơi có nồng độ chất tan cao (thế nước thấp):</p><div class="math-block">Lam 2: C<sub>ngoài</sub> = 0% &lt; 0.9% (nhược trương) ⇒ H₂O ồ ạt đi vào &nbsp;|&nbsp; Lam 3: C<sub>ngoài</sub> = 3.0% &gt; 0.9% (ưu trương) ⇒ H₂O rút ra ngoài</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Mắc đồng thời hai lỗi cơ bản: tế bào hồng cầu động vật không có thành tế bào cứng nên không bao giờ có hiện tượng "co nguyên sinh góc" hay "được thành tế bào giữ không vỡ" (đó là đặc trưng của tế bào thực vật), đồng thời còn đảo ngược chiều thẩm thấu giữa Lam 2 và Lam 3.</li><li><b>Phương án B (ĐÚNG):</b> Ở Lam 2 (nước cất nhược trương tuyệt đối), nước tràn mạnh vào làm hồng cầu mất dạng đĩa lõm hai mặt, phồng cầu vượt giới hạn đàn hồi của màng lipid kép rồi vỡ tung giải phóng hemoglobin (<i>tan máu / hemolysis</i>); ở Lam 3 (<code>NaCl 3.0%</code> ưu trương mạnh), nước thoát nhanh khỏi bào tương làm hồng cầu co rúm, bề mặt nhô các tua nhọn hình cầu gai (<i>crenation</i>).</li><li><b>Phương án C (SAI):</b> Đảo ngược hoàn toàn chiều dòng nước thẩm thấu (nhầm nước cất là môi trường hút nước khỏi tế bào và dung dịch muối đặc <code>3.0%</code> là môi trường cấp nước vào tế bào).</li><li><b>Phương án D (SAI):</b> Bơm <code>Na⁺/K⁺-ATPase</code> chỉ bù trừ dòng rò ion chậm trong huyết tương đẳng trương (Lam 1), hoàn toàn không thể cản dòng nước thẩm thấu khổng lồ khi chênh lệch áp suất thẩm thấu lên tới hàng trăm mOsm/L ở Lam 2 và Lam 3.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "gen",
          topicId: 103,
          subExam: 1,
          sourceTag: "Biology Challenge Jr",
          promptHtml: `<p>Ở đậu Hà Lan, alen <code>A</code> quy định hạt vàng trội hoàn toàn so với alen <code>a</code> quy định hạt xanh. Cho cây đậu hạt vàng dị hợp tử (<code>Aa</code>) tự thụ phấn thu được <code>480</code> hạt đời con. Trong số các <b>hạt màu vàng</b> thu được ở đời con, theo lý thuyết có khoảng bao nhiêu hạt mang kiểu gen thuần chủng (<code>AA</code>)?</p>`,
          options: [
            { key: "A", html: `<code>120</code> hạt (chiếm <code>1/3</code> số hạt vàng)` },
            { key: "B", html: `<code>180</code> hạt (chiếm <code>1/2</code> số hạt vàng)` },
            { key: "C", html: `<code>240</code> hạt (chiếm <code>2/3</code> số hạt vàng)` },
            { key: "D", html: `<code>160</code> hạt (chiếm <code>1/3</code> tổng số hạt)` }
          ],
          correctOption: "A",
          explanationHtml: `<p><b>Bước 1: Phân tích quy luật phân ly Mendel &amp; Xác suất có điều kiện trên tập con hạt vàng:</b> Cây dị hợp <code>Aa</code> giảm phân cho giao tử <code>${FE("1", "2")}A : ${FE("1", "2")}a</code> ở cả nhị và nhụy. Khi tự thụ phấn (<code>Aa × Aa</code>) trên tổng mẫu <code>N = 480</code> hạt đời con <code>F₁</code>, phân bố kiểu gen và kiểu hình lý thuyết là:</p><div class="math-block">F₁: ${FE("1", "4")}AA (120 vàng thuần chủng) : ${FE("2", "4")}Aa (240 vàng dị hợp) : ${FE("1", "4")}aa (120 xanh)</div><div class="math-block">Tổng số hạt vàng (A−) = 120 + 240 = 360 hạt &nbsp;⇒&nbsp; Tỉ lệ thuần chủng trong nhóm hạt vàng = ${FE("n(AA)", "n(A−)")} = ${FE("120", "360")} = ${FE("1", "3")}</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (ĐÚNG):</b> Có đúng <code>${FE("1", "4")} × 480 = 120</code> hạt mang kiểu gen đồng hợp trội <code>AA</code>, và khi quy chiếu trên không gian mẫu thu hẹp gồm <code>360</code> hạt màu vàng (đã loại bỏ <code>120</code> hạt xanh <code>aa</code>) thì nhóm <code>AA</code> chiếm tỉ lệ <code>${FE("120", "360")} = ${FE("1", "3")}</code> số hạt vàng.</li><li><b>Phương án B (SAI):</b> Giá trị <code>180</code> hạt (<code>${FE("1", "2")}</code> số hạt vàng) ngộ nhận rằng hai kiểu gen quy định hạt vàng là <code>AA</code> và <code>Aa</code> xuất hiện với tần số ngang nhau <code>1 : 1</code>, bỏ quên hệ số tổ hợp chéo tạo ra <code>2 Aa</code> gấp đôi <code>1 AA</code>.</li><li><b>Phương án C (SAI):</b> Giá trị <code>240</code> hạt (chiếm <code>${FE("2", "3")}</code> số hạt vàng) là số lượng hạt vàng <b>dị hợp tử không thuần chủng (<code>Aa</code>)</b> chứ không phải hạt vàng thuần chủng <code>AA</code>.</li><li><b>Phương án D (SAI):</b> Giá trị <code>160</code> hạt mắc bẫy "nhân nhầm không gian mẫu": nhớ máy móc tỉ lệ điều kiện <code>${FE("1", "3")}</code> nhưng lại đem nhân với tổng số cả hạt vàng lẫn hạt xanh (<code>${FE("1", "3")} × 480 = 160</code>) thay vì nhân với <code>360</code> hạt vàng!</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "eco",
          topicId: 106,
          subExam: 2,
          sourceTag: "Vanda Science",
          promptHtml: `<p>Trong một hệ sinh thái hồ nước ngọt bị nhiễm vết thuỷ ngân hữu cơ (<i>methylmercury</i> — một chất độc tan trong lipid rất bền vững không bị phân giải sinh học), chuỗi thức ăn chính là: <code>Thực vật phù du → Động vật phù du → Cá trích nhỏ → Cá chó săn mồi → Chim bói cá</code>. Loài nào sẽ có nồng độ thuỷ ngân tính trên mỗi kilôgam khối lượng cơ thể <b>cao nhất</b>?</p>`,
          options: [
            { key: "A", html: `Thực vật phù du (vì trực tiếp hấp thụ thuỷ ngân từ nước hồ)` },
            { key: "B", html: `Động vật phù du (vì có số lượng cá thể đông đảo nhất)` },
            { key: "C", html: `Chim bói cá (do hiện tượng khuếch đại sinh học tích lũy tăng dần lên đỉnh chuỗi thức ăn)` },
            { key: "D", html: `Tất cả 5 loài trong chuỗi thức ăn đều có nồng độ thuỷ ngân cân bằng ngang nhau` }
          ],
          correctOption: "C",
          explanationHtml: `<p><b>Bước 1: Phân tích cơ chế Khuếch đại sinh học (Biomagnification) qua tháp sinh khối:</b> Thuỷ ngân hữu cơ (<code>CH₃Hg⁺</code>) và các độc tố ưa lipid bền vững (như DDT, PCB) gắn chặt vào mô mỡ/protein và hầu như không bị phân giải hay bài tiết qua nước tiểu. Trong khi đó, hiệu suất sinh thái truyền sinh khối qua mỗi bậc dinh dưỡng chỉ đạt khoảng <code>η ≈ 10%</code> (sinh vật bậc trên phải tiêu thụ ~10 kg thức ăn bậc dưới để tạo 1 kg sinh khối cơ thể nhưng tích giữ lại gần như toàn bộ lượng độc tố nằm trong 10 kg con mồi đó):</p><div class="math-block">C<sub>bậc n</sub> ≈ C<sub>bậc 1</sub> × ${FE("1", "η<sup>n−1</sup>")} ≈ C<sub>bậc 1</sub> × 10<sup>n−1</sup> &nbsp;(tăng theo cấp số nhân từ bậc 1 lên bậc 5!)</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Thực vật phù du (bậc dinh dưỡng cấp 1) hấp thụ trực tiếp <code>CH₃Hg⁺</code> từ nước hồ (hiện tượng <i>tích tụ sinh học / bioconcentration</i>) nên có nồng độ cao hơn nước hồ, nhưng lại là mắt xích có nồng độ thuỷ ngân trên mỗi kg sinh khối <b>thấp nhất</b> trong cả 5 loài của chuỗi thức ăn.</li><li><b>Phương án B (SAI):</b> Động vật phù du (bậc dinh dưỡng cấp 2) tuy có mật độ số lượng cá thể rất lớn, nhưng đề bài hỏi <b>nồng độ độc tố trên 1 kg khối lượng cơ thể</b> (<code>mg/kg</code>) — đại lượng này quyết định bởi vị trí bậc dinh dưỡng chứ không phải số lượng cá thể.</li><li><b>Phương án C (ĐÚNG):</b> Chim bói cá đứng ở đỉnh chuỗi thức ăn (bậc dinh dưỡng cấp 5, sinh vật tiêu thụ bậc 4); qua 4 nấc chuyển bậc liên tiếp từ Thực vật phù du lên Chim bói cá, nồng độ methylmercury trên mỗi kg mô cơ thể bị cô đặc và khuếch đại gấp hàng nghìn đến hàng vạn lần, dễ gây nhiễm độc thần kinh và mỏng vỏ trứng.</li><li><b>Phương án D (SAI):</b> Khác với các chất hòa tan nhỏ dễ khuếch tán cân bằng hai chiều với nước, độc tố <code>CH₃Hg⁺</code> đi theo con đường tiêu hóa một chiều đi kèm sự hao hụt 90% sinh khối hô hấp ở mỗi bậc, nên không bao giờ có nồng độ cân bằng ngang nhau giữa các bậc dinh dưỡng.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "plant",
          topicId: 104,
          subExam: 1,
          sourceTag: "Chuẩn Đề Mới GDPT 2018",
          promptHtml: `<p>Một học sinh đặt một cành rong đuôi chó tươi vào ống nghiệm chứa đầy nước có pha chút <code>NaHCO₃</code> (nguồn cung cấp <code>CO₂</code>) rồi chiếu đèn LED với khoảng cách thay đổi và đếm số bọt khí <code>O₂</code> thoát ra mỗi phút. Xác định tính Đúng/Sai của mỗi nhận định sau:</p>`,
          statements: [
            { html: `Khi kéo đèn ra xa làm cường độ ánh sáng giảm xuống dưới điểm bù ánh sáng, cành rong ngừng hoàn toàn cả quang hợp lẫn hô hấp tế bào.`, isTrue: false },
            { html: `Ở mặt lá thực vật trên cạn, khi tế bào hình hạt đậu trương nước làm thành mỏng phía ngoài căng cong nhiều hơn thành dày phía trong thì khe khí khổng mở rộng.`, isTrue: true },
            { html: `Nếu thay dung dịch bằng nước đun sôi để nguội hoàn toàn không có <code>CO₂</code> và không có <code>NaHCO₃</code>, số bọt khí <code>O₂</code> sẽ giảm mạnh dù chiếu đèn sáng.`, isTrue: true },
            { html: `Ban đêm khi tắt hoàn toàn ánh sáng, cành rong đuôi chó vẫn tiếp tục thải khí <code>O₂</code> và hấp thụ khí <code>CO₂</code> nhưng với tốc độ chậm hơn ban ngày.`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Đại lượng nền tảng của thí nghiệm trao đổi khí quang hợp:</b> Trong ống nghiệm, muối <code>NaHCO₃</code> phân ly duy trì hệ đệm cung cấp <code>CO₂</code> hòa tan (<code>HCO₃⁻ ⇌ CO₂ + OH⁻</code>) cho cành rong đuôi chó. Tốc độ thoát bọt khí <code>O₂</code> quan sát được phản ánh <b>cường độ quang hợp ròng</b> (<code>P<sub>ròng</sub> = P<sub>thực</sub> − R</code>), trong đó <code>P<sub>thực</sub></code> là tốc độ quang phân ly nước ở màng thylakoid lục lạp (phụ thuộc cường độ ánh sáng <code>I = P<sub>đèn</sub> / (4πd²)</code> và nguồn <code>CO₂</code>) còn <code>R</code> là tốc độ tiêu thụ <code>O₂</code> của hô hấp ti thể diễn ra liên tục suốt ngày đêm.</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [SAI]:</b> Điểm bù ánh sáng (<code>I<sub>bù</sub></code>) là cường độ ánh sáng mà tại đó <code>P<sub>thực</sub> = R</code> (<code>P<sub>ròng</sub> = 0</code>). Khi kéo đèn ra xa làm <code>0 &lt; I &lt; I<sub>bù</sub></code>, <b>cả quang hợp ở mức yếu lẫn hô hấp tế bào đều vẫn diễn ra</b>; đặc biệt <b>hô hấp tế bào <code>R &gt; 0</code> không bao giờ ngừng</b> ở mô sống (chỉ có <code>P<sub>thực</sub> &lt; R</code> nên lượng <code>O₂</code> sinh ra không đủ bù lượng <code>O₂</code> ti thể tiêu thụ, làm ngừng thoát bọt <code>O₂</code> ra ngoài).</li><li><b>b) [ĐÚNG]:</b> Tế bào khí khổng (tế bào bảo vệ hình hạt đậu) có các vi sợi cellulose xếp hướng tâm và độ dày vách bất đối xứng: thành phía ngoài mỏng dễ giãn, thành phía trong sát khe khí khổng dày hơn. Khi tế bào tích lũy <code>K⁺</code> và hút nước tăng áp suất trương, thành ngoài giãn phồng mạnh kéo thành trong uốn cong theo, làm hai tế bào tách xa ở giữa và mở rộng khe khí khổng.</li><li><b>c) [ĐÚNG]:</b> Nước đun sôi để nguội đã đuổi hết khí <code>CO₂</code> hòa tan và không có <code>NaHCO₃</code> bù đắp khiến chu trình Calvin (pha tối) bị đình trệ do thiếu chất nhận carbon. Khi chu trình Calvin ngừng tiêu thụ <code>ATP</code> và <code>NADPH</code>, lục lạp cạn kiệt hoàn toàn nguồn chất nhận điện tử <code>NADP⁺</code> và <code>ADP + Pᵢ</code> cho chuỗi truyền điện tử thylakoid, kéo theo pha sáng và quá trình quang phân ly nước giải phóng <code>O₂</code> sụt giảm mạnh về sát <code>0</code>.</li><li><b>d) [SAI]:</b> Khi tắt hoàn toàn ánh sáng (<code>I = 0</code>), pha sáng dừng tuyệt đối (<code>P<sub>thực</sub> = 0</code>), cành rong <b>ngừng hẳn việc thải <code>O₂</code></b>; lúc này cây chỉ thực hiện hô hấp hiếu khí nên chiều trao đổi khí đảo ngược thành <b>hấp thụ <code>O₂</code> hòa tan và thải khí <code>CO₂</code></b> (<code>P<sub>ròng</sub> = −R &lt; 0</code>).</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "mol",
          topicId: 102,
          subExam: 3,
          sourceTag: "KHTN Tích Hợp",
          promptHtml: `<p>Phân tích thành phần hóa học hai mẫu axit nucleic tinh sạch lấy từ hai chủng virus khác nhau: <b>Mẫu 1</b> có tỉ lệ 4 loại đơn phân là <code>A = 24%, T = 24%, G = 26%, X = 26%</code>; <b>Mẫu 2</b> có tỉ lệ 4 loại đơn phân là <code>A = 31%, U = 21%, G = 28%, X = 20%</code>. Xác định tính Đúng/Sai của mỗi nhận định sau:</p>`,
          statements: [
            { html: `Mẫu 1 chứa đường đêôxiribôzơ (<code>C₅H₁₀O₄</code>) và hoàn toàn thỏa mãn quy tắc bổ sung Chargaff của phân tử ADN mạch kép.`, isTrue: true },
            { html: `Mẫu 2 là phân tử ARN mạch kép vì có chứa bazơ nitơ Uraxin (<code>U</code>).`, isTrue: false },
            { html: `Trong Mẫu 1, tổng tỉ lệ các bazơ purin (<code>A + G</code>) bằng đúng <code>50%</code> và bằng tổng tỉ lệ các bazơ pirimiđin (<code>T + X</code>).`, isTrue: true },
            { html: `Nếu đun nóng hai phân tử ADN mạch kép có cùng chiều dài, phân tử nào có tỉ lệ <code>(A + T)</code> cao hơn sẽ có nhiệt độ nóng chảy <code>Tm</code> cao hơn.`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Tiêu chuẩn hóa sinh phân loại hệ gen virus:</b> Hệ gen của virus rất đa dạng, có thể là ADN hoặc ARN, mạch kép hoặc mạch đơn. Ta phân biệt bằng 2 phép kiểm tra độc lập: (1) <i>Bản chất hóa học đường &amp; bazơ đặc trưng:</i> có Timin (<code>T</code>, không có <code>U</code>) là <b>ADN</b> chứa đường đêôxiribôzơ (<code>C₅H₁₀O₄</code>); có Uraxin (<code>U</code>, không có <code>T</code>) là <b>ARN</b> chứa đường ribôzơ (<code>C₅H₁₀O₅</code>); (2) <i>Cấu trúc mạch kép hay mạch đơn:</i> chỉ khi tồn tại hai mạch bắt cặp bổ sung toàn phần thì mới thỏa mãn đẳng thức Chargaff (<code>%A = %T</code> trên dsDNA hoặc <code>%A = %U</code> trên dsRNA, đi kèm <code>%G = %X</code>).</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Mẫu 1 có bazơ Timin (<code>T = 24%</code>) và không có Uraxin nên chắc chắn là phân tử ADN có đơn vị đường 2-đêôxiribôzơ (<code>C₅H₁₀O₄</code>, thiếu 1 nguyên tử oxy ở vị trí <code>C2'</code> so với ribôzơ); đồng thời tỉ lệ <code>%A = %T = 24%</code> và <code>%G = %X = 26%</code> khớp hoàn toàn với quy tắc bắt cặp bổ sung của ADN mạch kép (dsDNA).</li><li><b>b) [SAI]:</b> Sự hiện diện của Uraxin (<code>U = 21%</code>) chỉ chứng minh Mẫu 2 là <b>ARN</b> chứ không hề chứng minh nó là mạch kép! Kiểm tra tỉ lệ đơn phân của Mẫu 2 thấy <code>%A (31%) ≠ %U (21%)</code> và <code>%G (28%) ≠ %X (20%)</code>, bác bỏ cấu trúc bắt cặp bổ sung hai mạch ⇒ Kết luận chính xác: Mẫu 2 là <b>phân tử ARN mạch đơn (ssRNA)</b>.</li><li><b>c) [ĐÚNG]:</b> Trong Mẫu 1, nhóm bazơ kích thước lớn hai vòng purin có tổng tỉ lệ <code>%A + %G = 24% + 26% = 50%</code>, bằng đúng tổng tỉ lệ nhóm bazơ kích thước nhỏ một vòng pirimiđin <code>%T + %X = 24% + 26% = 50%</code>, đảm bảo đường kính xoắn kép đồng đều <code>2.0 nm</code> dọc suốt phân tử.</li><li><b>d) [SAI]:</b> Mỗi cặp <code>G ≡ X</code> liên kết bằng <b><code>3</code> liên kết hiđro</b> (kèm tương tác xếp chồng vòng thơm bền vững hơn), trong khi mỗi cặp <code>A = T</code> chỉ có <b><code>2</code> liên kết hiđro</b>. Do đó với hai phân tử ADN mạch kép cùng chiều dài (cùng tổng số cặp base), phân tử nào có tỉ lệ <b><code>%(G + X)</code> cao hơn</b> (tức tỉ lệ <code>%(A + T)</code> thấp hơn) mới có tổng liên kết hiđro lớn hơn và có <b>nhiệt độ nóng chảy <code>T<sub>m</sub></code> cao hơn</b>!</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "cell",
          topicId: 101,
          subExam: 1,
          sourceTag: "Vanda Junior",
          unit: "",
          acceptedAnswers: ["3","3.0"],
          tolerance: {"value":3,"relTol":0.01,"absTol":0.02},
          placeholder: "Nhập tỉ số (S/V)₁ ÷ (S/V)₂...",
          promptHtml: `<p>Xét hai tế bào nhân sơ hình cầu: tế bào nhỏ có bán kính <code>r₁ = 1.0 μm</code> và tế bào lớn có bán kính <code>r₂ = 3.0 μm</code> (biết hình cầu bán kính <code>r</code> có diện tích bề mặt <code>S = 4πr²</code> và thể tích <code>V = (4/3)πr³</code>). Tỉ số diện tích bề mặt trên thể tích <code>(S/V)</code> của tế bào nhỏ lớn gấp bao nhiêu lần so với tế bào lớn?</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đơn vị:</b> Tế bào nhân sơ nhỏ có bán kính <code>r₁ = 1.0 μm</code>; tế bào nhân sơ lớn có bán kính <code>r₂ = 3.0 μm</code> (hai bán kính đã đồng nhất đơn vị chuẩn hiển vi <code>μm</code>, với <code>1 μm = 10⁻⁶ m</code>). Cả hai tế bào đều có dạng hình cầu với diện tích màng sinh chất <code>S = 4πr²</code> và thể tích tế bào chất <code>V = ${FE("4", "3")}πr³</code>.</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Tốc độ trao đổi chất qua màng tỉ lệ thuận với diện tích bề mặt <code>S</code> (bậc 2 theo <code>r</code>), trong khi nhu cầu chuyển hóa nội bào tỉ lệ thuận với thể tích <code>V</code> (bậc 3 theo <code>r</code>). Rút gọn biểu thức tỉ số diện tích trên thể tích của hình cầu bán kính <code>r</code> bất kỳ:</p><div class="math-block">${FE("S", "V")} = ${FE("4πr²", `${FE("4", "3")}πr³`)} = ${FE("3", "r")} &nbsp;⇒&nbsp; ${FE("(S/V)₁", "(S/V)₂")} = ${FE("3 / r₁", "3 / r₂")} = ${FE("r₂", "r₁")}</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Tính riêng tỉ số <code>S/V</code> của từng tế bào rồi lập thương số đối chiếu:</p><div class="math-block">(S/V)₁ = ${FE("3", "1.0")} = 3.0 μm⁻¹ &nbsp;;&nbsp; (S/V)₂ = ${FE("3", "3.0")} = 1.0 μm⁻¹ &nbsp;⇒&nbsp; ${FE("(S/V)₁", "(S/V)₂")} = ${FE("3.0", "1.0")} = 3</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm tra trực tiếp từ diện tích và thể tích: tế bào 1 có <code>S₁ = 4π μm², V₁ = ${FE("4", "3")}π μm³ ⇒ S₁/V₁ = 3 μm⁻¹</code>; tế bào 2 có <code>S₂ = 36π μm², V₂ = 36π μm³ ⇒ S₂/V₂ = 1 μm⁻¹</code>, tỉ số bằng đúng <b><code>3</code></b> lần. Quy luật nghịch đảo <code>S/V = 3/r</code> giải thích vì sao vi khuẩn duy trì kích thước vài micromet để tốc độ khuếch tán chất dinh dưỡng qua màng đáp ứng kịp tốc độ phân bào nhanh. <i>Bẫy cần tránh:</i> Không lấy bình phương <code>(3.0/1.0)² = 9</code> (tỉ số diện tích) hay lập phương <code>(3.0/1.0)³ = 27</code> (tỉ số thể tích), và không chia ngược <code>r₁/r₂ = 1/3</code>.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "mol",
          topicId: 102,
          subExam: 1,
          sourceTag: "HSG KHTN 7",
          unit: "liên kết",
          acceptedAnswers: ["3120"],
          tolerance: {"value":3120,"relTol":0.001,"absTol":0.5},
          placeholder: "Nhập tổng số liên kết hiđro...",
          promptHtml: `<p>Một đoạn phân tử ADN mạch kép dạng B có chiều dài <code>L = 408 nm</code> (biết mỗi cặp nucleotide dài <code>0.34 nm</code>) và có số nucleotide loại Guanin chiếm <code>30%</code> tổng số nucleotide của đoạn ADN. Tính tổng số liên kết hiđro giữa hai mạch đơn của đoạn ADN này.</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đơn vị:</b> Đoạn ADN mạch kép cấu trúc xoắn dạng B có chiều dài trục <code>L = 408 nm</code> và bước cao mỗi cặp base là <code>ΔL = 0.34 nm/cặp</code> (cùng đơn vị chuẩn <code>nm</code>; nếu đổi sang Angstrom thì <code>L = 4080 Å</code> và <code>ΔL = 3.4 Å</code>). Tỉ lệ phần trăm Guanin trên toàn phân tử là <code>%G = 30%</code>.</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Mỗi bậc thang xoắn kép gồm <code>2</code> nucleotide đối diện nên tổng số nucleotide <code>N</code> gấp đôi số cặp base. Theo quy tắc bổ sung Chargaff trên ADN mạch kép (<code>A</code> liên kết với <code>T</code> bằng <code>2</code> liên kết hiđro; <code>G</code> liên kết với <code>X</code> bằng <code>3</code> liên kết hiđro), ta có hệ phương trình chuẩn:</p><div class="math-block">N = 2 × ${FE("L", "0.34")} &nbsp;;&nbsp; %A = %T = 50% − %G &nbsp;;&nbsp; H = 2A + 3G</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Tính tổng số nucleotide <code>N</code>, số lượng từng loại đơn phân <code>G, A</code> rồi thay vào công thức tổng liên kết hiđro <code>H</code>:</p><div class="math-block">Số cặp nu = ${FE("408", "0.34")} = 1200 cặp ⇒ N = 2 × 1200 = 2400 nucleotide</div><div class="math-block">G = X = 30% × 2400 = 720 &nbsp;;&nbsp; A = T = (50% − 30%) × 2400 = 480 ⇒ H = 2 × 480 + 3 × 720 = 960 + 2160 = 3120 liên kết</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm tra bằng đẳng thức rút gọn <code>H = (2A + 2G) + G = N + G = 2400 + 720 = 3120 liên kết</code> và kiểm tra tổng đơn phân <code>2 × (480 + 720) = 2400 = N</code> (khớp 100%). <i>Bẫy cần tránh:</i> (1) Quên nhân 2 khi tính <code>N</code> từ số cặp base (tưởng <code>N = 1200</code> dẫn tới đáp số sai <code>1560</code>); (2) Lấy <code>%A = 100% − 30% = 70%</code> thay vì <code>50% − 30% = 20%</code>; (3) Nhầm số liên kết hiđro thành <code>3A + 2G</code>.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "anim",
          topicId: 105,
          subExam: 1,
          sourceTag: "IJSO Junior",
          unit: "L/phút",
          acceptedAnswers: ["5.25"],
          tolerance: {"value":5.25,"relTol":0.008,"absTol":0.02},
          placeholder: "Nhập lưu lượng tim Q (L/phút)...",
          promptHtml: `<p>Ở một người trưởng thành lúc nghỉ ngơi, mỗi chu kỳ hoạt động của tim kéo dài đúng <code>0.80 giây</code> (gồm 0.10 s tâm nhĩ co, 0.30 s tâm thất co và 0.40 s dãn chung). Trong mỗi lần tâm thất trái co, tim tống vào động mạch chủ một thể tích máu là <code>Vs = 70 mL</code>. Tính lưu lượng tim <code>Q</code> (cung lượng tim) theo đơn vị <code>L/phút</code>.</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đơn vị:</b> Thời gian toàn bộ 1 chu kỳ tim là <code>T = 0.10 + 0.30 + 0.40 = 0.80 s/nhịp</code>; thể tích tâm thu (lượng máu tâm thất trái bơm ra trong 1 nhịp co) là <code>V<sub>s</sub> = 70 mL/nhịp</code>. Đổi chuẩn thời gian và thể tích: <code>1 phút = 60 s</code> và <code>1 L = 1000 mL ⇒ V<sub>s</sub> = 0.070 L/nhịp</code>.</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Trong mỗi chu kỳ tim dài <code>T</code> giây, tâm thất trái chỉ tống máu đúng 1 lần ở pha tâm thất thu với thể tích <code>V<sub>s</sub></code>. Gọi <code>f</code> (nhịp/phút) là tần số tim, cung lượng tim (lưu lượng tim <code>Q</code>) được xác định bởi hệ thức huyết động học cơ bản:</p><div class="math-block">f = ${FE("60", "T")} &nbsp;(nhịp/phút) &nbsp;;&nbsp; Q = f × V<sub>s</sub></div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Thay <code>T = 0.80 s</code> để tìm nhịp tim <code>f</code>, sau đó nhân với <code>V<sub>s</sub> = 70 mL</code> và quy đổi sang đơn vị <code>L/phút</code>:</p><div class="math-block">f = ${FE("60", "0.80")} = 75 nhịp/phút &nbsp;⇒&nbsp; Q = 75 × 70 = 5250 mL/phút = ${FE("5250", "1000")} = 5.25 L/phút</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm tra theo lưu lượng giây: trong mỗi <code>0.80 s</code> tim bơm <code>70 mL</code>, tức trung bình <code>70 ÷ 0.80 = 87.5 mL/s</code>; nhân với <code>60 s/phút</code> cho đúng <code>87.5 × 60 = 5250 mL/phút = 5.25 L/phút</code> (chuẩn sinh lý người trưởng thành nghỉ ngơi ~5 L/phút, bằng toàn bộ thể tích máu cơ thể đi hết 1 vòng trong 1 phút). <i>Bẫy cần tránh:</i> (1) Chia nhầm <code>60</code> cho thời gian tâm thất co <code>0.30 s</code> (ra <code>200 nhịp/phút</code> và đáp số sai <code>14 L/phút</code> — dữ kiện <code>0.10 s, 0.30 s, 0.40 s</code> chỉ là các pha thành phần cấu thành <code>T = 0.80 s</code>!); (2) Quên đổi từ <code>mL/phút</code> sang <code>L/phút</code> ghi nhầm <code>5250</code>.</p>`
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 2 (CẤP 1 — LỚP 6–7): BIOLOGY CHALLENGE (RSB) & IJSO JR
       ---------------------------------------------------------------------- */
    {
      id: "bio_exam_02",
      level: 1,
      sourceBadge: "Biology Challenge (RSB) & IJSO Jr",
      title: "Đề Thi Số 2 (Cấp 1): Tư Duy Thực Nghiệm Biology Challenge Vương Quốc Anh",
      subtitle: "Đẳng trương mô khoai tây, thông khí phế nang & khoảng chết giải phẫu, phiên mã mARN đối song song, huyết động học hệ tuần hoàn kép, kiểm định độ thuần chủng, lai phân tích, quang hợp thực và đếm chuỗi thức ăn.",
      description: "Tập trung vào kỹ năng đọc thí nghiệm thực vật – động vật, phép lai phân tích Mendel, trao đổi khí phế nang và tính toán hiệu suất chuỗi thức ăn.",
      durationMinutes: 45,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "cell",
          topicId: 101,
          subExam: 3,
          sourceTag: "Biology Challenge UK",
          promptHtml: `<p>Cắt 4 thỏi khoai tây sống hình trụ có khối lượng ban đầu bằng nhau đúng <code>5.00 g</code> rồi ngâm vào 4 cốc dung dịch đường sucrose có nồng độ <code>0.1 M</code>, <code>0.3 M</code>, <code>0.5 M</code> và <code>0.7 M</code> trong 60 phút. Khi vớt ra thấm khô bề mặt và cân lại, khối lượng 4 thỏi lần lượt là <code>5.42 g</code>, <code>5.01 g</code>, <code>4.65 g</code> và <code>4.40 g</code>. Nồng độ dịch bào tự nhiên của củ khoai tây này gần nhất với giá trị nào?</p>`,
          options: [
            { key: "A", html: `<code>0.10 M</code> (vì tại đó khoai tây hút nhiều nước nhất)` },
            { key: "B", html: `<code>0.30 M</code> (vì tại đó khối lượng thỏi khoai tây gần như không đổi — trạng thái đẳng trương)` },
            { key: "C", html: `<code>0.50 M</code> (vì tại đó bắt đầu xảy ra co nguyên sinh hoàn toàn)` },
            { key: "D", html: `<code>0.40 M</code> (trung bình cộng của cả 4 nồng độ thí nghiệm)` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Phân tích cân bằng thẩm thấu &amp; Bảng biến thiên khối lượng mô thực vật:</b> Thỏi khoai tây có khối lượng ban đầu đồng nhất <code>m₀ = 5.00 g</code>; khi ngâm vào dung dịch sucrose (chất không điện ly, không đi qua màng sinh chất), nước dịch chuyển theo chiều chênh lệch thế nước. Tính độ biến thiên khối lượng <code>Δm = m − m₀</code> tại 4 nồng độ thí nghiệm:</p><div class="math-block">0.1 M: +0.42 g (+8.4%) &nbsp;|&nbsp; 0.3 M: +0.01 g (+0.2%) &nbsp;|&nbsp; 0.5 M: −0.35 g (−7.0%) &nbsp;|&nbsp; 0.7 M: −0.60 g (−12.0%)</div><div class="math-block">Nội suy tuyến tính điểm đẳng trương (Δm = 0): C₀ ≈ 0.30 + ${FE("0.01", "0.01 + 0.35")} × (0.50 − 0.30) ≈ 0.306 M</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Tại <code>0.10 M</code>, thỏi khoai tây tăng mạnh thêm <code>+0.42 g</code> (<code>+8.4%</code>), chứng tỏ dung dịch <code>0.10 M</code> là môi trường <b>nhược trương mạnh</b> so với dịch bào khiến nước tràn vào không bào.</li><li><b>Phương án B (ĐÚNG):</b> Tại <code>0.30 M</code>, khối lượng thỏi khoai tây hầu như giữ nguyên không đổi (<code>5.00 g → 5.01 g</code>, chỉ lệch <code>+0.2%</code> trong sai số thấm khô bề mặt), chứng tỏ tốc độ nước đi vào và đi ra khỏi mô đạt cân bằng động (trạng thái đẳng trương, nồng độ dịch bào thực tế <code>≈ 0.306 M</code> gần nhất với <code>0.30 M</code>).</li><li><b>Phương án C (SAI):</b> Tại <code>0.50 M</code>, thỏi khoai tây bị sụt giảm <code>0.35 g</code> (<code>−7.0%</code>), chứng tỏ đây đã là môi trường <b>ưu trương rõ rệt</b> rút nước từ không bào ra ngoài gây co nguyên sinh.</li><li><b>Phương án D (SAI):</b> Trung bình cộng số học của dãy nồng độ pha sẵn <code>(0.1 + 0.3 + 0.5 + 0.7) ÷ 4 = 0.40 M</code> hoàn toàn vô nghĩa về mặt sinh lý học (tại <code>0.40 M</code>, nội suy cho thấy thỏi khoai tây đã mất khoảng <code>0.17 g</code> nước!).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "anim",
          topicId: 105,
          subExam: 2,
          sourceTag: "Biology Challenge UK",
          promptHtml: `<p>Khi một vận động viên hít thở sâu với tần số <code>16 nhịp/phút</code>, thể tích khí lưu thông mỗi nhịp hít vào là <code>600 mL</code>, trong đó thể tích "khoảng chết giải phẫu" (khí nằm ở mũi, khí quản, phế quản không tham gia trao đổi khí tại phế nang) là <code>150 mL</code>. Lưu lượng <b>thông khí phế nang thực sự</b> trong 1 phút của người này là:</p>`,
          options: [
            { key: "A", html: `<code>9600 mL/phút</code>` },
            { key: "B", html: `<code>7200 mL/phút</code>` },
            { key: "C", html: `<code>9450 mL/phút</code>` },
            { key: "D", html: `<code>2400 mL/phút</code>` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Phân tích cơ chế sinh lý hô hấp &amp; Công thức thông khí phế nang:</b> Khi bắt đầu một nhịp hít vào thể tích khí lưu thông <code>V<sub>T</sub> = 600 mL</code>, phần khí cũ nằm trong đường dẫn khí ("khoảng chết giải phẫu" <code>V<sub>D</sub> = 150 mL</code> từ mũi, hầu, thanh quản, khí quản đến tiểu phế quản tận) bị đẩy lùi vào phế nang trước, còn <code>150 mL</code> không khí tươi cuối cùng của nhịp hít lại nằm kẹt ở đường dẫn khí và bị thở ra ngoài mà chưa từng chạm màng phế nang – mao mạch. Do đó với tần số hô hấp <code>f = 16 nhịp/phút</code>, lưu lượng thông khí phế nang hiệu dụng <code>V̇<sub>A</sub></code> là:</p><div class="math-block">V<sub>A (1 nhịp)</sub> = V<sub>T</sub> − V<sub>D</sub> = 600 − 150 = 450 mL/nhịp &nbsp;⇒&nbsp; V̇<sub>A</sub> = f × (V<sub>T</sub> − V<sub>D</sub>) = 16 × 450 = 7200 mL/phút</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Giá trị <code>9600 mL/phút</code> (<code>= 16 × 600</code>) là <b>thông khí phổi tổng số (thông khí phút <code>V̇<sub>E</sub></code>)</b>, chưa trừ đi thể tích khí vô ích nằm tại khoảng chết giải phẫu ở mỗi nhịp thở.</li><li><b>Phương án B (ĐÚNG):</b> Trừ khoảng chết cho từng nhịp thở (<code>600 − 150 = 450 mL/nhịp</code>) rồi nhân với <code>16 nhịp/phút</code> cho lưu lượng thông khí phế nang thực sự là <code>7200 mL/phút</code> (<code>7.2 L/phút</code>) — đây cũng là lý do thở sâu và chậm hiệu quả hơn thở nông và nhanh!</li><li><b>Phương án C (SAI):</b> Giá trị <code>9450 mL/phút</code> (<code>= 16 × 600 − 150</code>) mắc lỗi thứ nguyên kinh điển: chỉ trừ thể tích khoảng chết <code>150 mL</code> <b>một lần duy nhất cho cả phút</b> thay vì trừ cho cả <code>16</code> nhịp thở trong phút đó.</li><li><b>Phương án D (SAI):</b> Giá trị <code>2400 mL/phút</code> (<code>= 16 × 150</code>) chính là <b>lưu lượng thông khí khoảng chết (<code>V̇<sub>D</sub></code>)</b> bị lãng phí ở đường dẫn khí trong 1 phút, không phải lượng khí mới vào phế nang.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "mol",
          topicId: 102,
          subExam: 2,
          sourceTag: "Vanda Junior",
          promptHtml: `<p>Trên mạch khuôn (mạch gốc <code>3' → 5'</code>) của một đoạn gen ngắn có trình tự <code>3'—T A X G G T X A A—5'</code>. Phân tử mARN được tổng hợp từ đoạn mạch khuôn này theo nguyên tắc bổ sung sẽ có trình tự chiều <code>5' → 3'</code> là:</p>`,
          options: [
            { key: "A", html: `<code>5'—A T G X X A G T T—3'</code>` },
            { key: "B", html: `<code>5'—A U G X X A G U U—3'</code>` },
            { key: "C", html: `<code>5'—U U G A X X G U A—3'</code>` },
            { key: "D", html: `<code>3'—A U G X X A G U U—5'</code>` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Phân tích cơ chế phiên mã của ARN polymerase &amp; Gióng hàng đối song song:</b> Enzyme ARN polymerase trượt dọc theo mạch khuôn ADN theo chiều <code>3' → 5'</code> và gắn các ribonucleotide tự do (<code>A, U, G, X</code>) vào đầu <code>3'-OH</code> để kéo dài phân tử mARN theo chiều <b><code>5' → 3'</code></b> (song song ngược chiều với mạch khuôn). Quy tắc bắt cặp bổ sung đặc hiệu trong phiên mã là <code>T<sub>khuôn</sub> → A<sub>mARN</sub></code>, <code>A<sub>khuôn</sub> → U<sub>mARN</sub></code> (ARN dùng Uraxin thay cho Timin), <code>G<sub>khuôn</sub> → X<sub>mARN</sub></code> và <code>X<sub>khuôn</sub> → G<sub>mARN</sub></code>:</p><div class="math-block">Mạch khuôn ADN: &nbsp;3' — T A X &nbsp;|&nbsp; G G T &nbsp;|&nbsp; X A A — 5'<br/>Phân tử mARN: &nbsp;&nbsp;&nbsp;5' — A U G &nbsp;|&nbsp; X X A &nbsp;|&nbsp; G U U — 3'</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Trình tự <code>5'—A T G X X A G T T—3'</code> chứa bazơ Timin (<code>T</code>) thay vì Uraxin (<code>U</code>); đây thực chất là trình tự của <b>mạch bổ sung ADN (mạch mã hóa không làm khuôn)</b> chứ không phải phân tử mARN.</li><li><b>Phương án B (ĐÚNG):</b> Thỏa mãn trọn vẹn cả hai điều kiện: chiều phân cực hóa học đối song song <code>5' → 3'</code> và bắt cặp ribonucleotide chính xác từng bộ ba (mở đầu bằng bộ ba khởi đầu dịch mã kinh điển <code>5'-AUG-3'</code>, tiếp theo là <code>XXA</code> mã hóa Proline và <code>GUU</code> mã hóa Valine).</li><li><b>Phương án C (SAI):</b> Trình tự <code>5'—U U G A X X G U A—3'</code> bị <b>đọc ngược chiều từ phải sang trái</b> (lấy đầu <code>5'</code> của mạch khuôn ADN đối diện với đầu <code>5'</code> của mARN, vi phạm nguyên tắc hai mạch song song ngược chiều).</li><li><b>Phương án D (SAI):</b> Các chữ cái bazơ viết đúng thứ tự <code>A U G X X A G U U</code> nhưng lại gắn nhãn sai chiều phân cực thành <code>3' → 5'</code> (cùng chiều với mạch khuôn <code>3' → 5'</code> là điều bất khả thi về mặt lập thể liên kết photphođieste).</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "anim",
          topicId: 105,
          subExam: 3,
          sourceTag: "Chuẩn Đề Mới GDPT 2018",
          promptHtml: `<p>Xét hệ tuần hoàn kép ở người bình thường khỏe mạnh. Xác định tính Đúng/Sai của mỗi mệnh đề sau về đường đi của máu và hoạt động van tim:</p>`,
          statements: [
            { html: `Tất cả các động mạch trong cơ thể người đều vận chuyển máu đỏ tươi giàu <code>O₂</code>, còn tất cả các tĩnh mạch đều vận chuyển máu đỏ thẫm giàu <code>CO₂</code>.`, isTrue: false },
            { html: `Trong pha co tâm thất (0.3 giây), các van nhĩ – thất (van hai lá và van ba lá) đóng kín để ngăn máu trào ngược lên tâm nhĩ, đồng thời van tổ chim mở ra.`, isTrue: true },
            { html: `Thành cơ của tâm thất trái dày hơn rõ rệt so với thành cơ của tâm thất phải vì tâm thất trái phải bơm máu đi khắp vòng tuần hoàn lớn với sức cản mạch cao hơn nhiều.`, isTrue: true },
            { html: `Vận tốc máu chảy đạt giá trị nhỏ nhất tại các tĩnh mạch chủ lớn ngay trước khi đổ về tâm nhĩ phải.`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Nguyên lý huyết động học của hệ tuần hoàn kép:</b> Hệ tuần hoàn người gồm 2 vòng nối tiếp qua tim 4 ngăn: vòng tuần hoàn nhỏ (tâm thất phải → động mạch phổi → mao mạch phổi → 4 tĩnh mạch phổi → tâm nhĩ trái) và vòng tuần hoàn lớn (tâm thất trái → động mạch chủ → mao mạch mô → tĩnh mạch chủ → tâm nhĩ phải). Hai quy luật vật lý chi phối là: (1) Các van tim đóng/mở thụ động một chiều theo chênh lệch áp suất <code>ΔP</code>; (2) Phương trình liên tục lưu lượng dòng chảy <code>v = Q ÷ A<sub>tổng</sub></code> (vận tốc tuyến tính tỉ lệ nghịch với tổng tiết diện ngang của hệ mạch).</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [SAI]:</b> Thuật ngữ "động mạch" (mạch dẫn máu <i>rời khỏi</i> tâm thất) và "tĩnh mạch" (mạch dẫn máu <i>trở về</i> tâm nhĩ) được định nghĩa theo chiều dòng chảy chứ không theo hàm lượng oxy! Ở vòng tuần hoàn phổi, <b>động mạch phổi</b> vận chuyển máu đỏ thẫm nghèo <code>O₂</code> (giàu <code>CO₂</code>) lên phổi trao đổi khí, còn <b>4 tĩnh mạch phổi</b> vận chuyển máu đỏ tươi giàu <code>O₂</code> về tâm nhĩ trái (ngoài ra ở thai nhi, động mạch rốn cũng mang máu nghèo <code>O₂</code>).</li><li><b>b) [ĐÚNG]:</b> Khi cơ tâm thất co (<code>0.30 s</code>), áp suất trong buồng thất tăng vọt vượt áp suất tâm nhĩ làm đóng sập van hai lá (bên trái) và van ba lá (bên phải) — tạo tiếng tim thứ nhất <code>T₁</code> ngăn máu phụt ngược lên nhĩ; ngay khi áp suất thất vượt huyết áp tâm trương động mạch, van tổ chim (van bán nguyệt động mạch chủ và động mạch phổi) bật mở tống máu ra đại động mạch.</li><li><b>c) [ĐÚNG]:</b> Dù tâm thất trái và tâm thất phải bơm cùng một thể tích tâm thu (<code>~70 mL/nhịp</code>), vòng tuần hoàn lớn dài và có tổng sức cản ngoại vi gấp ~5 lần vòng tuần hoàn phổi, đòi hỏi tâm thất trái tạo áp lực đỉnh tâm thu <code>~120 mmHg</code> (so với <code>~25 mmHg</code> ở thất phải), nên thành cơ thất trái dày khoảng <code>10–12 mm</code> (dày gấp ~3 lần thành thất phải <code>3–4 mm</code>).</li><li><b>d) [SAI]:</b> Theo phương trình liên tục <code>v = Q ÷ A<sub>tổng</sub></code>, vận tốc máu đạt giá trị <b>nhỏ nhất tại lưới mao mạch</b> (<code>v ≈ 0.3–0.5 mm/s</code>) vì tổng tiết diện ngang của hàng tỉ mao mạch song song đạt cực đại (<code>A<sub>tổng</sub> ≈ 2500–4500 cm²</code>, giúp đủ thời gian khuếch tán khí và dưỡng chất); khi máu gom trở lại các tĩnh mạch chủ có tổng tiết diện thu hẹp còn <code>~18 cm²</code>, vận tốc máu <b>tăng nhanh trở lại</b> lên <code>~15–20 cm/s</code>!</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "gen",
          topicId: 103,
          subExam: 4,
          sourceTag: "KHTN Nâng Cao",
          promptHtml: `<p>Ở cà chua, quả đỏ (<code>A</code>) trội hoàn toàn so với quả vàng (<code>a</code>). Xét các phép lai kiểm tra độ thuần chủng ở vườn thực nghiệm, xác định tính Đúng/Sai của mỗi nhận định:</p>`,
          statements: [
            { html: `Nếu đem cây quả đỏ chưa biết kiểu gen lai phân tích với cây quả vàng (<code>aa</code>) mà thu được ngay <code>1</code> quả màu vàng ở đời con thì đủ kết luận chắc chắn cây quả đỏ đem lai có kiểu gen dị hợp <code>Aa</code>.`, isTrue: true },
            { html: `Nếu phép lai phân tích chỉ thu được <code>3</code> cây con và cả <code>3</code> cây đều ra quả đỏ thì chắc chắn 100% cây đem lai là thuần chủng <code>AA</code>.`, isTrue: false },
            { html: `Ở loài thực vật lưỡng tính có hoa tự thụ phấn dễ dàng như đậu Hà Lan hay cà chua, cho cây quả đỏ tự thụ phấn thu nhiều hạt cũng là phương pháp kiểm tra chính xác kiểu gen <code>AA</code> hay <code>Aa</code> mà không cần cây quả vàng.`, isTrue: true },
            { html: `Phép lai giữa hai cây cà chua quả vàng (<code>aa × aa</code>) trong điều kiện không đột biến vẫn có 25% xác suất sinh ra cây quả đỏ.`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Lôgic thống kê trong kiểm định độ thuần chủng Mendel:</b> Cây cà chua quả đỏ (<code>A−</code>) có hai giả thuyết kiểu gen cần phân biệt là đồng hợp trội <code>AA</code> hoặc dị hợp <code>Aa</code>. Trong di truyền học thực nghiệm, sự xuất hiện của kiểu hình lặn (<code>aa</code>) mang giá trị <b>bác bỏ tất định</b> giả thuyết đồng hợp trội, trong khi sự vắng mặt của kiểu hình lặn trên mẫu nhỏ <code>n</code> cá thể chỉ mang ý nghĩa <b>xác suất thống kê</b> (sai số bỏ sót alen lặn trong lai phân tích là <code>(${FE("1", "2")})<sup>n</sup></code> và trong tự thụ phấn là <code>(${FE("3", "4")})<sup>n</sup></code>).</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Cây con ra quả màu vàng có kiểu gen đồng hợp lặn <code>aa</code>, bắt buộc phải nhận <code>1</code> giao tử <code>a</code> từ cây thử (<code>aa</code>) và <code>1</code> giao tử <code>a</code> từ cây quả đỏ đem lai. Do đó chỉ cần xuất hiện <b>duy nhất <code>1</code> cây con quả vàng</b> đã đủ bác bỏ hoàn toàn kiểu gen <code>AA</code> và khẳng định chắc chắn 100% cây quả đỏ đem lai là dị hợp tử <code>Aa</code>.</li><li><b>b) [SAI]:</b> Ngay cả khi cây quả đỏ đem lai thực chất là dị hợp <code>Aa</code>, ở mỗi lần thụ tinh của phép lai phân tích <code>Aa × aa</code> vẫn có xác suất <code>${FE("1", "2")}</code> sinh ra cây con quả đỏ (<code>Aa</code>). Với cỡ mẫu vỏn vẹn <code>n = 3</code> cây con, xác suất cả 3 cây tình cờ đều ra quả đỏ là <code>P = (${FE("1", "2")})³ = ${FE("1", "8")} = 12.5%</code> (vẫn rất lớn, lớn hơn nhiều ngưỡng sai lầm <code>5%</code> hay <code>1%</code>!), nên hoàn toàn chưa thể kết luận chắc chắn 100% cây mẹ là <code>AA</code> (cần trồng ít nhất <code>7–10</code> cây con để sai số giảm xuống dưới <code>1%</code>).</li><li><b>c) [ĐÚNG]:</b> Cà chua và đậu Hà Lan có hoa lưỡng tính tự thụ phấn nghiêm ngặt và mỗi quả cho hàng chục hạt nên không nhất thiết phải tìm cây lặn <code>aa</code> để lai phân tích: chỉ cần bọc hoa cho tự thụ phấn và gieo nhiều hạt, nếu 100% đời con quả đỏ thì cây mẹ là <code>AA</code>, còn nếu đời con phân tính xấp xỉ <code>3 đỏ : 1 vàng</code> (xuất hiện cây quả vàng <code>aa</code>) thì cây mẹ là <code>Aa</code>.</li><li><b>d) [SAI]:</b> Hai cây quả vàng đều có kiểu gen đồng hợp lặn <code>aa</code> nên trong điều kiện không xảy ra đột biến chỉ tạo 100% giao tử <code>a</code>; phép lai <code>aa × aa</code> cho <b><code>100% aa</code> (quả vàng) và xác suất sinh cây quả đỏ bằng <code>0%</code></b> (con số <code>25%</code> là bẫy nhầm sang tỉ lệ lặn của phép lai <code>Aa × Aa</code>).</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "gen",
          topicId: 103,
          subExam: 2,
          sourceTag: "HSG Sinh THCS",
          unit: "%",
          acceptedAnswers: ["50","50.0"],
          tolerance: {"value":50,"relTol":0.005,"absTol":0.1},
          placeholder: "Nhập tỉ lệ % cá thể lông trắng ở đời con...",
          promptHtml: `<p>Ở chuột lang, alen <code>B</code> quy định lông đen trội hoàn toàn so với alen <code>b</code> quy định lông trắng. Đem một con chuột đực lông đen có mẹ lông trắng giao phối với một con chuột cái lông trắng (phép lai phân tích). Tính tỉ lệ phần trăm (<code>%</code>) chuột con sinh ra theo lý thuyết có kiểu hình lông trắng.</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đơn vị:</b> Quy ước gen trên nhiễm sắc thể thường: alen <code>B</code> (lông đen) trội hoàn toàn so với alen <code>b</code> (lông trắng). Dữ kiện phả hệ: chuột đực đem lai có kiểu hình lông đen (dạng tổng quát <code>B−</code>) sinh ra từ chuột mẹ lông trắng (<code>bb</code>); chuột cái đem giao phối có kiểu hình lông trắng (<code>bb</code>). Đề yêu cầu xuất kết quả theo đơn vị phần trăm (<code>%</code>).</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Theo quy luật phân ly Mendel, con cái nhận 1 giao tử từ bố và 1 giao tử từ mẹ. Vì mẹ của chuột đực có kiểu gen đồng hợp lặn <code>bb</code> nên chỉ tạo duy nhất loại trứng <code>b</code> ⇒ chuột đực lông đen (<code>B−</code>) bắt buộc phải nhận <code>1</code> alen <code>b</code> từ mẹ và <code>1</code> alen <code>B</code> từ bố, suy ra kiểu gen chính xác 100% là dị hợp tử <code>Bb</code>. Sơ đồ phép lai phân tích:</p><div class="math-block">P: ♂ Bb (lông đen) × ♀ bb (lông trắng) &nbsp;⇒&nbsp; G<sub>P</sub>: (${FE("1", "2")}B : ${FE("1", "2")}b) × (100% b)</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Nhân xác suất kết hợp ngẫu nhiên các giao tử đực và giao tử cái trong thụ tinh rồi đổi sang phần trăm:</p><div class="math-block">F₁: ${FE("1", "2")}Bb (lông đen) : ${FE("1", "2")}bb (lông trắng) &nbsp;⇒&nbsp; % lông trắng (bb) = ${FE("1", "2")} × 100% = 50%</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Tổng tỉ lệ kiểu hình đời con là <code>50% lông đen (Bb) + 50% lông trắng (bb) = 100%</code> (đúng tỉ lệ phân tính <code>1 : 1</code> đặc trưng của phép lai phân tích cơ thể dị hợp 1 cặp gen). <i>Bẫy cần tránh:</i> (1) Bỏ sót chi tiết "có mẹ lông trắng" nên chia trường hợp giả định <code>${FE("1", "3")}BB : ${FE("2", "3")}Bb</code> dẫn tới đáp số sai <code>33.3%</code>; (2) Nhầm phép lai phân tích <code>Bb × bb</code> thành phép lai hai cơ thể dị hợp <code>Bb × Bb</code> dẫn tới đáp số sai <code>25%</code>.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "plant",
          topicId: 104,
          subExam: 2,
          sourceTag: "IJSO Junior",
          unit: "mg/giờ",
          acceptedAnswers: ["24","24.0"],
          tolerance: {"value":24,"relTol":0.008,"absTol":0.1},
          placeholder: "Nhập cường độ quang hợp thực (mg CO₂/giờ)...",
          promptHtml: `<p>Hai chiếc lá cùng diện tích và trạng thái sinh lý của một cây hướng dương được đặt vào hai bình đo trao đổi khí ở cùng nhiệt độ 25 °C: <b>Bình sáng</b> (chiếu sáng đầy đủ) ghi nhận lá <i>hấp thụ ròng</i> <code>18.0 mg CO₂/giờ</code>; <b>Bình tối</b> (bọc giấy đen kín hoàn toàn) ghi nhận lá <i>thải ra</i> <code>6.0 mg CO₂/giờ</code> do hô hấp. Giả sử tốc độ hô hấp ngoài sáng bằng trong tối, hãy tính <b>tốc độ quang hợp thực (quang hợp tổng số)</b> của chiếc lá theo đơn vị <code>mg CO₂/giờ</code>.</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đơn vị:</b> Hai lá hướng dương đồng nhất ở <code>25 °C</code>: ở Bình sáng, tốc độ hấp thụ <code>CO₂</code> biểu kiến từ không khí vào lá (quang hợp ròng) là <code>P<sub>ròng</sub> = 18.0 mg CO₂/giờ</code>; ở Bình tối (<code>P<sub>thực</sub> = 0</code>), tốc độ thải <code>CO₂</code> do hô hấp tế bào là <code>R = 6.0 mg CO₂/giờ</code>. Hai đại lượng đã đồng nhất cùng đơn vị <code>mg CO₂/giờ</code>.</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Khi được chiếu sáng, ti thể trong tế bào thịt lá vẫn hô hấp sinh ra <code>R</code> (mg <code>CO₂/giờ</code>) ngay bên trong mô lá. Lục lạp đồng thời cố định toàn bộ lượng <code>CO₂</code> nội sinh này cộng thêm lượng <code>CO₂</code> hút ròng từ khí quyển qua khí khổng (<code>P<sub>ròng</sub></code>). Phương trình bảo toàn dòng carbon qua lá:</p><div class="math-block">P<sub>ròng</sub> = P<sub>thực</sub> − R &nbsp;⇔&nbsp; P<sub>thực</sub> = P<sub>ròng</sub> + R</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Thay trực tiếp các giá trị đo được từ hai bình thực nghiệm vào biểu thức tốc độ quang hợp thực:</p><div class="math-block">P<sub>thực</sub> = 18.0 + 6.0 = 24.0 mg CO₂/giờ</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Thử lại cân bằng carbon ở Bình sáng: lục lạp đồng hóa <code>24.0 mg CO₂/giờ</code>, trong đó <code>6.0 mg CO₂/giờ</code> lấy ngay từ nguồn ti thể thải ra tại chỗ và <code>24.0 − 6.0 = 18.0 mg CO₂/giờ</code> rút từ không khí trong bình (khớp chính xác số đọc cảm biến!). <i>Bẫy cần tránh:</i> Rất nhiều thí sinh nhầm dấu trừ <code>18.0 − 6.0 = 12.0 mg/giờ</code> vì quên rằng <code>18.0 mg/giờ</code> đo ở Bình sáng đã là phần <i>còn dư sau khi bị hô hấp khấu trừ</i> (quang hợp thực luôn lớn hơn quang hợp ròng: <code>P<sub>thực</sub> &gt; P<sub>ròng</sub></code>).</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "eco",
          topicId: 106,
          subExam: 1,
          sourceTag: "Biology Challenge UK",
          unit: "chuỗi",
          acceptedAnswers: ["5"],
          tolerance: {"value":5,"relTol":0.001,"absTol":0.1},
          placeholder: "Nhập tổng số chuỗi thức ăn...",
          promptHtml: `<p>Trong một lưới thức ăn đồng cỏ có 1 loài sinh vật sản xuất là <b>Cỏ</b>: Cỏ là thức ăn của <b>Châu chấu</b>, <b>Thỏ</b> và <b>Chuột</b>. Châu chấu bị ăn bởi <b>Ếch</b> và <b>Chim sẻ</b>; Ếch và Chim sẻ đều bị <b>Rắn</b> ăn; Chuột bị ăn bởi cả <b>Rắn</b> và <b>Đại bàng</b>; Thỏ chỉ bị ăn bởi <b>Đại bàng</b>; bản thân <b>Rắn</b> lại là con mồi của <b>Đại bàng</b> (đỉnh lưới thức ăn). Có tất cả bao nhiêu chuỗi thức ăn hoàn chỉnh đi từ <b>Cỏ</b> kết thúc tại <b>Đại bàng</b>?</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Mô hình đồ thị có hướng:</b> Lưới thức ăn có nút gốc duy nhất là sinh vật sản xuất <b>Cỏ</b> và nút đỉnh là <b>Đại bàng</b> (đơn vị đếm: <code>chuỗi</code>). Các mũi tên truyền năng lượng trực tiếp gồm: <code>Cỏ → {Châu chấu, Chuột, Thỏ}</code>; <code>Châu chấu → {Ếch, Chim sẻ}</code>; <code>Ếch → Rắn</code>; <code>Chim sẻ → Rắn</code>; <code>Chuột → {Rắn, Đại bàng}</code>; <code>Thỏ → Đại bàng</code>; và <code>Rắn → Đại bàng</code>.</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Mỗi chuỗi thức ăn hoàn chỉnh là một đường đi có hướng không lặp nút từ <code>Cỏ</code> tới <code>Đại bàng</code>. Để không bỏ sót cũng không đếm trùng, ta phân hoạch không gian đường đi theo 3 loài sinh vật tiêu thụ bậc 1 trực tiếp ăn Cỏ:</p><div class="math-block">N<sub>tổng</sub> = N(qua Châu chấu) + N(qua Chuột) + N(qua Thỏ)</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Liệt kê tường minh từng nhánh từ bậc dinh dưỡng cấp 2 đến đỉnh Đại bàng:</p><ul><li><i>Nhánh qua Châu chấu (2 chuỗi 5 mắt xích):</i> (1) <code>Cỏ → Châu chấu → Ếch → Rắn → Đại bàng</code>; (2) <code>Cỏ → Châu chấu → Chim sẻ → Rắn → Đại bàng</code>.</li><li><i>Nhánh qua Chuột (2 chuỗi — gồm 1 chuỗi 4 mắt xích và 1 chuỗi 3 mắt xích):</i> (3) <code>Cỏ → Chuột → Rắn → Đại bàng</code>; (4) <code>Cỏ → Chuột → Đại bàng</code>.</li><li><i>Nhánh qua Thỏ (1 chuỗi 3 mắt xích):</i> (5) <code>Cỏ → Thỏ → Đại bàng</code>.</li></ul><div class="math-block">N<sub>tổng</sub> = 2 + 2 + 1 = 5 chuỗi</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm chứng độc lập bằng quy hoạch động ngược từ đỉnh về gốc (gọi <code>W(X)</code> là số đường đi từ loài <code>X</code> tới Đại bàng): <code>W(Đại bàng) = 1</code>; <code>W(Rắn) = 1</code>; <code>W(Ếch) = W(Chim sẻ) = W(Rắn) = 1</code> ⇒ <code>W(Châu chấu) = 1 + 1 = 2</code>; <code>W(Chuột) = W(Rắn) + W(Đại bàng) = 1 + 1 = 2</code>; <code>W(Thỏ) = W(Đại bàng) = 1</code> ⇒ <code>W(Cỏ) = 2 + 2 + 1 = 5 chuỗi</code> (khớp tuyệt đối!). <i>Bẫy cần tránh:</i> Rất dễ bỏ sót nhánh ăn trực tiếp <code>Cỏ → Chuột → Đại bàng</code> (vì thấy Chuột đã nối qua Rắn nên quên đường thẳng tới Đại bàng, đếm thiếu thành <code>4</code>).</p>`
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 3 (CẤP 1 — LỚP 6–7): RSB BIO CHALLENGE • ASOE JR ÚC • CZECH BIO
       ---------------------------------------------------------------------- */
    {
      id: "bio_exam_03",
      level: 1,
      sourceBadge: "RSB Bio Challenge • ASOE Jr Úc • Czech Bio",
      title: "Đề Thi Số 3 (Cấp 1): Hóa Sinh Thực Phẩm, Ô Tiêu Chuẩn Quadrat & ASOE Junior Úc",
      subtitle: "Vi trường kính hiển vi, trội không hoàn toàn Mendel, tháp sinh khối biển khơi, thoát hơi nước hai mặt lá, cơ học thông khí phổi, khẩu phần Atwater (4–9–4 kcal/g), lấy mẫu Quadrat và hệ phương trình ADN Chargaff.",
      description: "Tích hợp trọn vẹn 8 chuyên đề Cấp 1 theo phong cách RSB Biology Challenge (Anh), Big Science / ASOE Junior (Úc) và Biologická olympiáda (CH Séc): hóa sinh dinh dưỡng Atwater, ô tiêu chuẩn Quadrat và tư duy đối chứng thực nghiệm.",
      durationMinutes: 45,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "cell",
          topicId: 101,
          subExam: 1,
          sourceTag: "Biologická olympiáda Séc",
          promptHtml: `<p>Quan sát tiêu bản biểu bì vảy hành dưới kính hiển vi quang học: khi dùng thị kính <code>10×</code> kết hợp vật kính <code>10×</code> (độ phóng đại tổng <code>100×</code>), đường kính vi trường thực tế đo được là <code>1600 μm</code> và đếm được đúng <code>8</code> tế bào xếp nối tiếp vừa khít dọc theo đường kính vi trường. Nếu giữ nguyên tiêu bản và thị kính <code>10×</code> nhưng xoay mâm chuyển sang vật kính <code>40×</code>, dọc theo đường kính vi trường mới sẽ quan sát thấy tối đa khoảng bao nhiêu tế bào biểu bì hành đó?</p>`,
          options: [
            { key: "A", html: `<code>32</code> tế bào (vì độ phóng đại tăng <code>4</code> lần nên số tế bào nhìn thấy tăng <code>4</code> lần).` },
            { key: "B", html: `<code>2</code> tế bào (vì độ phóng đại tăng <code>4</code> lần làm đường kính vùng vi trường thực thu hẹp còn <code>400 μm</code>).` },
            { key: "C", html: `<code>8</code> tế bào (số lượng tế bào nằm trong vi trường luôn bảo toàn khi đổi vật kính).` },
            { key: "D", html: `<code>0.5</code> tế bào (vì đường kính vi trường giảm theo bình phương tỉ số phóng đại <code>4² = 16</code> lần).` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Phân tích quy luật quang học nghịch đảo giữa Độ phóng đại và Đường kính vi trường kính hiển vi:</b> Kích thước thật của mỗi tế bào biểu bì hành trên lam kính là hằng số bất biến: <code>L<sub>tb</sub> = ${FE("D₁", "8")} = ${FE("1600 μm", "8")} = 200 μm/tế bào</code>. Khi chuyển từ vật kính <code>10×</code> (<code>M₁ = 10 × 10 = 100×</code>) sang vật kính <code>40×</code> (<code>M₂ = 10 × 40 = 400×</code>), ảnh của mỗi tế bào phóng to gấp <code>4</code> lần trong cùng một khung ống thị kính cố định, nên đường kính vùng mẫu vật thực tế lọt vào vi trường (<code>D</code>) <b>tỉ lệ nghịch bậc nhất</b> với độ phóng đại tổng <code>M</code>:</p><div class="math-block">D₂ = D₁ × ${FE("M₁", "M₂")} = 1600 × ${FE("100", "400")} = 400 μm &nbsp;⇒&nbsp; Số tế bào dọc đường kính = ${FE("D₂", "L<sub>tb</sub>")} = ${FE("400 μm", "200 μm")} = 2 tế bào</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Giá trị <code>32</code> tế bào (<code>= 8 × 4</code>) mắc ngộ nhận trực giác ngược chiều: phóng đại càng lớn thì ta càng "soi cận cảnh" vào một vùng không gian hẹp hơn, nên mỗi tế bào trông to hơn nhưng <b>số lượng tế bào</b> lọt vào khung nhìn phải giảm đi <code>4</code> lần chứ không phải tăng <code>4</code> lần!</li><li><b>Phương án B (ĐÚNG):</b> Độ phóng đại tăng từ <code>100×</code> lên <code>400×</code> (gấp <code>4</code> lần) làm đường kính vi trường thu hẹp từ <code>1600 μm</code> xuống <code>400 μm</code>; với chiều dài mỗi tế bào <code>200 μm</code>, dọc đường kính vi trường chỉ còn chứa vừa đúng <code>400 ÷ 200 = 2</code> tế bào.</li><li><b>Phương án C (SAI):</b> Số tế bào trên toàn bộ lam kính không đổi, nhưng vùng cửa sổ vi trường của vật kính <code>40×</code> chỉ cắt lấy <code>1/4</code> chiều dài đường kính cũ nên không thể nhìn thấy đủ cả <code>8</code> tế bào cùng lúc.</li><li><b>Phương án D (SAI):</b> Tỉ số bình phương <code>4² = 16</code> lần là hệ số thu hẹp của <b>diện tích mặt tròn vi trường</b> (<code>S₂ = S₁ ÷ 16</code>), trong khi các tế bào đang được đếm xếp thẳng hàng dọc theo <b>đường kính</b> (đại lượng độ dài bậc nhất chỉ giảm <code>4</code> lần).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "gen",
          topicId: 103,
          subExam: 3,
          sourceTag: "RSB Biology Challenge",
          promptHtml: `<p>Ở cây hoa phấn (<i>Mirabilis jalapa</i>), tính trạng màu hoa di truyền theo quy luật <b>trội không hoàn toàn</b>: kiểu gen <code>AA</code> quy định hoa đỏ, <code>Aa</code> quy định hoa hồng trung gian và <code>aa</code> quy định hoa trắng. Đem giao phấn cây hoa đỏ thuần chủng với cây hoa hồng thu được đời con <code>F₁</code>; sau đó nhà vườn chỉ chọn lấy các <b>cây hoa hồng ở <code>F₁</code></b> cho tự thụ phấn nghiêm ngặt thu được <code>320</code> cây <code>F₂</code>. Số lượng cây theo từng màu hoa ở <code>F₂</code> theo lý thuyết là:</p>`,
          options: [
            { key: "A", html: `<code>160</code> cây hoa đỏ : <code>160</code> cây hoa hồng : <code>0</code> cây hoa trắng` },
            { key: "B", html: `<code>80</code> cây hoa đỏ : <code>160</code> cây hoa hồng : <code>80</code> cây hoa trắng` },
            { key: "C", html: `<code>240</code> cây hoa hồng : <code>80</code> cây hoa trắng` },
            { key: "D", html: `<code>120</code> cây hoa đỏ : <code>160</code> cây hoa hồng : <code>40</code> cây hoa trắng` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Phân tích đặc tính ánh xạ 1–1 giữa kiểu hình và kiểu gen trong trội không hoàn toàn:</b> Khác với trội hoàn toàn (nơi kiểu hình trội che lấp cả <code>AA</code> lẫn <code>Aa</code>), trong di truyền trội không hoàn toàn mỗi màu hoa chỉ ứng với <b>đúng một kiểu gen duy nhất</b> (<code>Đỏ ≡ AA</code>, <code>Hồng ≡ Aa</code>, <code>Trắng ≡ aa</code>). Phép lai xuất phát <code>P: AA (đỏ) × Aa (hồng)</code> tạo ra <code>F₁</code> gồm <code>${FE("1", "2")}AA (hoa đỏ) : ${FE("1", "2")}Aa (hoa hồng)</code>. Vì nhà vườn <b>chỉ chọn riêng các cây hoa hồng ở <code>F₁</code></b> đem tự thụ phấn, nên 100% cây làm bố mẹ của <code>F₂</code> đều chắc chắn mang kiểu gen dị hợp <code>Aa</code>:</p><div class="math-block">F₁ được chọn (100% Aa) tự thụ: Aa × Aa &nbsp;⇒&nbsp; F₂ (N = 320): ${FE("1", "4")}AA (80 đỏ) : ${FE("2", "4")}Aa (160 hồng) : ${FE("1", "4")}aa (80 trắng)</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Phân bố <code>160 đỏ : 160 hồng : 0 trắng</code> (tỉ lệ <code>1 : 1</code>) là kết quả của phép lai <code>AA × Aa</code> ở thế hệ trước, không phải kết quả tự thụ phấn <code>Aa × Aa</code> của nhóm cây hoa hồng.</li><li><b>Phương án B (ĐÚNG):</b> Tự thụ phấn <code>Aa × Aa</code> trên tổng mẫu <code>320</code> cây tạo tỉ lệ phân tính <code>1 : 2 : 1</code> ở cả kiểu gen lẫn kiểu hình, tương ứng đúng <code>80</code> cây hoa đỏ (<code>AA</code>), <code>160</code> cây hoa hồng (<code>Aa</code>) và <code>80</code> cây hoa trắng (<code>aa</code>).</li><li><b>Phương án C (SAI):</b> Tỉ lệ <code>240 : 80</code> (<code>3 : 1</code>) gộp nhầm <code>AA</code> và <code>Aa</code> thành cùng một màu như trường hợp trội hoàn toàn, trái với dữ kiện <code>AA</code> cho màu đỏ còn <code>Aa</code> cho màu hồng.</li><li><b>Phương án D (SAI):</b> Phân bố <code>120 đỏ : 160 hồng : 40 trắng</code> (<code>${FE("3", "8")} : ${FE("4", "8")} : ${FE("1", "8")}</code>) mắc lỗi đọc sót điều kiện chọn lọc của đề bài: đem toàn bộ cả <code>${FE("1", "2")}AA + ${FE("1", "2")}Aa</code> ở <code>F₁</code> đi tự thụ phấn thay vì chỉ chọn các cây hoa hồng!</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "eco",
          topicId: 106,
          subExam: 3,
          sourceTag: "ASOE Junior & Big Science Úc",
          promptHtml: `<p>Khi khảo sát một hệ sinh thái vùng biển khơi ở một thời điểm cố định, các nhà sinh thái học đo được sinh khối tươi tức thời của <b>Thực vật phù du</b> chỉ khoảng <code>4.0 g/m²</code>, nhỏ hơn nhiều so với sinh khối tươi tức thời của <b>Động vật phù du</b> ăn chúng là <code>21.0 g/m²</code> (tạo nên tháp sinh khối có đáy hẹp ở dưới, phình rộng ở trên), nhưng quần xã này vẫn phát triển hoàn toàn bền vững. Lời giải thích khoa học chính xác cho nghịch lý bề ngoài này là:</p>`,
          options: [
            { key: "A", html: `Ở hệ sinh thái biển khơi, cả tháp sinh khối lẫn tháp năng lượng tính theo năm đều bị đảo ngược (bậc trên tích lũy năng lượng lớn hơn bậc dưới).` },
            { key: "B", html: `Thực vật phù du có kích thước hiển vi, vòng đời rất ngắn và tốc độ sinh sản quay vòng cực nhanh, nên tổng năng lượng quang hợp tạo ra suốt cả năm vẫn lớn gấp khoảng <code>10 lần</code> năng lượng động vật phù du tích lũy.` },
            { key: "C", html: `Động vật phù du có khả năng tự quang hợp lấy năng lượng ánh sáng mặt trời nên không phụ thuộc vào nguồn thức ăn từ thực vật phù du.` },
            { key: "D", html: `Hiệu suất sinh thái truyền năng lượng qua mỗi bậc dinh dưỡng dưới nước biển đạt trên <code>525%</code>.` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Phân biệt Sinh khối tức thời (Standing crop biomass <code>B</code>) với Dòng năng lượng sản lượng năm (Annual productivity <code>P</code>):</b> Tháp sinh khối chỉ chụp ảnh khối lượng cơ thể đang hiện diện tại <i>một thời điểm tức thời</i> (<code>g/m²</code>), liên hệ với tốc độ sản xuất năng lượng thực sự <code>P</code> (<code>kcal·m⁻²·năm⁻¹</code>) qua tốc độ quay vòng thế hệ <code>k</code> (số lứa sinh sản thay mới trong 1 năm): <code>P = B × k</code>. Theo Định luật II Nhiệt động lực học, ở mọi hệ sinh thái trên Trái Đất, <b>tháp năng lượng không bao giờ bị đảo ngược</b>:</p><div class="math-block">k<sub>TV phù du</sub> ≫ k<sub>ĐV phù du</sub> &nbsp;(chu kỳ phân đôi vài ngày vs vài tháng) &nbsp;⇒&nbsp; Dù B₁ (4 g/m²) &lt; B₂ (21 g/m²), vẫn có P₁ ≈ 10 × P₂!</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Tháp năng lượng đo tổng dòng năng lượng đồng hóa qua một đơn vị diện tích trong một khoảng thời gian dài (<code>kcal·m⁻²·năm⁻¹</code>); do mỗi bậc dinh dưỡng tiêu hao ~85–90% năng lượng qua hô hấp tỏa nhiệt và chất thải, <b>tháp năng lượng luôn luôn có dạng chuẩn đáy rộng đỉnh nhọn</b>, tuyệt đối không bao giờ đảo ngược.</li><li><b>Phương án B (ĐÚNG):</b> Tảo đơn bào (thực vật phù du) phân chia cực nhanh và bị động vật phù du ăn liên tục ngay khi vừa sinh ra nên "tồn kho tức thời" thấp (<code>4.0 g/m²</code>), nhưng tổng lượng chất hữu cơ chúng sản xuất ra suốt 365 ngày vẫn lớn gấp ~10 lần sản lượng tích lũy của động vật phù du (vốn sống lâu, tích trữ sinh khối lớn).</li><li><b>Phương án C (SAI):</b> Động vật phù du (giáp xác chân chèo <i>Copepoda</i>, ấu trùng...) là sinh vật <b>dị dưỡng hoàn toàn</b>, không có lục lạp nên không thể tự quang hợp.</li><li><b>Phương án D (SAI):</b> Hiệu suất sinh thái <code>η = (E<sub>n</sub> / E<sub>n−1</sub>) × 100%</code> bị chặn trên nghiêm ngặt dưới <code>100%</code> (thường chỉ <code>10%–20%</code>) bởi định luật bảo toàn và chuyển hóa năng lượng; con số <code>21 ÷ 4 = 525%</code> là tỉ số sinh khối tức thời chứ không phải hiệu suất sinh thái!</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "plant",
          topicId: 104,
          subExam: 3,
          sourceTag: "EOES Jr & KHTN Thực Nghiệm",
          promptHtml: `<p>Để so sánh hai con đường thoát hơi nước qua lá của một loài cây thân gỗ trên cạn (có khí khổng tập trung chủ yếu ở biểu bì mặt dưới lá), học sinh chọn 4 cành nhỏ mang lá có tổng diện tích lá như nhau cắm vào 4 ống đong chứa cùng một mức nước rồi nhỏ một lớp dầu parafin mỏng phủ kín mặt thoáng nước trong mỗi ống: <b>Ống 1</b> để lá tự nhiên không bôi sáp; <b>Ống 2</b> bôi kín sáp vaseline không thấm nước chỉ ở <i>mặt trên</i> các lá; <b>Ống 3</b> bôi kín vaseline chỉ ở <i>mặt dưới</i> các lá; <b>Ống 4</b> bôi kín vaseline ở <i>cả hai mặt</i> lá. Đặt cả 4 ống nơi thoáng sáng ở <code>27 °C</code> trong 3 giờ. Xác định tính Đúng/Sai của mỗi nhận định sau:</p>`,
          statements: [
            { html: `Lớp dầu parafin phủ trên mặt nước trong ống đong giúp ngăn nước bốc hơi trực tiếp từ mặt thoáng ống đong, đảm bảo lượng nước hụt đi chỉ do cành lá hút và thoát hơi nước.`, isTrue: true },
            { html: `Lượng nước sụt giảm ở Ống 3 (bôi kín mặt dưới) lớn hơn nhiều so với Ống 2 (bôi kín mặt trên) vì mặt trên lá hứng nắng trực tiếp nên luôn tập trung nhiều khí khổng hơn mặt dưới.`, isTrue: false },
            { html: `Hiệu số lượng nước hao hụt giữa Ống 2 và Ống 4 phản ánh chủ yếu lượng nước thoát qua hệ thống khí khổng ở mặt dưới lá.`, isTrue: true },
            { html: `Nếu đưa Ống 1 vào buồng kính kín đã bão hòa hơi nước (độ ẩm tương đối của không khí đạt <code>100%</code>) ở nhiệt độ không đổi, tốc độ thoát hơi nước của lá sẽ đạt mức cực đại.`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Phương trình tách hai thành phần thoát hơi nước qua lá:</b> Thực vật trên cạn thoát hơi nước song song qua hai con đường: qua <b>khe khí khổng</b> (vận tốc lớn, được điều tiết đóng/mở chủ động, tập trung chủ yếu ở mặt dưới lá cây hai lá mầm để hạn chế nắng gắt chiếu thẳng) và qua <b>lớp cutin</b> biểu bì (vận tốc nhỏ, phụ thuộc độ dày sáp cutin). Đặt <code>E<sub>t trên</sub> = E<sub>cutin trên</sub></code> (khi mặt trên không có hoặc có rất ít khí khổng) và <code>E<sub>dưới</sub> = E<sub>khí khổng dưới</sub> + E<sub>cutin dưới</sub></code>, ta có hệ thức phân tách 4 ống nghiệm:</p><div class="math-block">ΔV₁ = E<sub>trên</sub> + E<sub>dưới</sub> &nbsp;&gt;&nbsp; ΔV₂ = E<sub>dưới</sub> &nbsp;≫&nbsp; ΔV₃ = E<sub>trên</sub> &nbsp;&gt;&nbsp; ΔV₄ ≈ 0</div><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Nếu để mặt nước trong ống đong tiếp xúc trực tiếp với không khí khô, nước tự bốc hơi từ ống sẽ làm sai lệch số đo. Lớp dầu parafin nhẹ nổi kín trên mặt nước và không thấm hơi nước đóng vai trò chốt kiểm soát biến nhiễu chuẩn mực, buộc mọi mililit nước giảm đi trong ống đều phải đi qua mạch gỗ của cành và thoát ra qua lá.</li><li><b>b) [SAI]:</b> Ở đa số cây thân gỗ trên cạn, biểu bì mặt trên tiếp xúc nắng gắt nên có lớp cutin dày và <b>rất ít hoặc không có khí khổng</b>, trong khi khí khổng tập trung dày đặc ở mặt dưới râm mát để bảo vệ cây khỏi mất nước quá mức! Do đó khi bôi vaseline bịt kín mặt dưới (Ống 3), con đường khí khổng chính bị khóa nên lượng nước sụt giảm ở Ống 3 <b>nhỏ hơn rất nhiều</b> so với Ống 2 (<code>ΔV₃ ≪ ΔV₂</code>).</li><li><b>c) [ĐÚNG]:</b> Ống 2 bịt kín mặt trên nên chỉ cho phép thoát hơi nước qua mặt dưới (<code>ΔV₂ = E<sub>dưới</sub></code>), còn Ống 4 bịt kín cả hai mặt (<code>ΔV₄ ≈ 0</code>, dùng làm mốc đối chứng âm); vì ở mặt dưới con đường qua khí khổng chiếm đại đa số (<code>~85%–95%</code>) so với cutin mỏng, nên hiệu số <code>ΔV₂ − ΔV₄</code> phản ánh chủ yếu cường độ thoát hơi nước qua khí khổng mặt dưới.</li><li><b>d) [SAI]:</b> Động lực vật lý kéo hơi nước khuếch tán từ khoang dưới khí khổng ra ngoài là chênh lệch thế nước / áp suất hơi nước giữa gian bào lá (bão hòa <code>≈ 100%</code>) với không khí xung quanh. Khi không khí trong buồng cũng đạt độ ẩm bão hòa <code>100%</code>, chênh lệch độ ẩm bằng <code>0</code> khiến quá trình bay hơi ròng qua khí khổng <b>ngừng lại gần như về <code>0</code></b> (chứ không thể đạt cực đại!).</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "anim",
          topicId: 105,
          subExam: 4,
          sourceTag: "IJSO Jr & Chuẩn GDPT 2018",
          promptHtml: `<p>Xét cơ chế cơ học thông khí phổi, trao đổi khí tại phế nang và sự phối hợp tuần hoàn – hô hấp ở một học sinh khỏe mạnh khi chuyển từ trạng thái ngồi nghỉ sang chạy bền. Xác định tính Đúng/Sai của mỗi mệnh đề sinh lý sau:</p>`,
          statements: [
            { html: `Ở pha hít vào bình thường, cơ hoành co lại hạ thấp xuống phía khoang bụng đồng thời các cơ liên sườn ngoài co nâng xương sườn lên, làm tăng thể tích lồng ngực và hạ áp suất phế nang xuống thấp hơn áp suất khí quyển để không khí tràn vào phổi.`, isTrue: true },
            { html: `Tại màng phế nang – mao mạch phổi, khí <code>O₂</code> được các bơm protein trên màng tế bào biểu mô tiêu tốn <code>ATP</code> bơm chủ động vào hồng cầu để đạt hiệu suất gắn tối đa.`, isTrue: false },
            { html: `Khi chạy bền, cung lượng tim <code>Q = f × Vs</code> tăng lên gấp nhiều lần lúc nghỉ nhờ hệ thần kinh giao cảm làm tăng đồng thời cả tần số nhịp tim <code>f</code> lẫn thể tích tâm thu <code>Vs</code>.`, isTrue: true },
            { html: `Không khí do người khỏe mạnh thở ra ngoài qua mũi đã được phế nang lấy sạch <code>100%</code> khí <code>O₂</code> nên chỉ còn chứa khí <code>N₂</code>, khí <code>CO₂</code> và hơi nước.`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Các định luật vật lý chi phối thông khí – khuếch tán – cung lượng tim:</b> Hoạt động hô hấp ngoài và vận chuyển máu tuân theo 3 nguyên lý định lượng nối tiếp: (1) <i>Định luật Boyle trong thông khí phổi:</i> <code>P × V ≈ const</code> (phổi không có cơ tự co giãn mà biến thiên thể tích thụ động theo lồng ngực để tạo <code>ΔP = P<sub>khí quyển</sub> − P<sub>phế nang</sub></code>); (2) <i>Định luật khuếch tán Fick tại phế nang:</i> dòng khí tỉ lệ với diện tích màng, chênh lệch phân áp <code>ΔpO₂, ΔpCO₂</code> và tỉ lệ nghịch với bề dày màng (<code>~0.5 μm</code>); (3) <i>Phương trình huyết động tim:</i></p><div class="math-block">P<sub>phế nang</sub> &lt; P<sub>khí quyển</sub> ⇒ Hít vào &nbsp;|&nbsp; Khuếch tán thụ động (0 ATP) &nbsp;|&nbsp; Q = f × V<sub>s</sub></div><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Hít vào là pha chủ động tiêu tốn năng lượng co cơ: vòm cơ hoành co dẹt hạ xuống làm tăng chiều dọc lồng ngực, cơ liên sườn ngoài co kéo khung sườn nâng lên và nhô ra làm tăng đường kính trước–sau và ngang; thể tích phổi giãn rộng kéo áp suất phế nang xuống âm nhẹ (<code>≈ −1 mmHg</code> so với khí quyển) hút không khí từ mũi tràn vào phế nang.</li><li><b>b) [SAI]:</b> Trong toàn bộ giới động vật, <b>không hề tồn tại bất kỳ bơm vận chuyển chủ động tiêu tốn <code>ATP</code> nào dành cho phân tử khí <code>O₂</code> hay <code>CO₂</code></b>! Cả <code>O₂</code> (phân áp phế nang <code>~104 mmHg</code> &gt; máu tĩnh mạch phổi tới <code>~40 mmHg</code>) lẫn <code>CO₂</code> (<code>~45 mmHg</code> &gt; <code>~40 mmHg</code>) là các phân tử nhỏ không phân cực khuếch tán thụ động hoàn toàn qua lớp kép lipid mỏng của màng phế nang – mao mạch.</li><li><b>c) [ĐÚNG]:</b> Khi chạy bền, nhu cầu <code>O₂</code> của cơ xương tăng vọt kích hoạt thần kinh giao cảm và hormone adrenalin: vừa rút ngắn chu kỳ tim làm tăng tần số <code>f</code> (ví dụ từ <code>75</code> lên <code>160–180 nhịp/phút</code>), vừa tăng lực co cơ tâm thất và lượng máu tĩnh mạch hồi lưu làm tăng thể tích tâm thu <code>V<sub>s</sub></code> (ví dụ từ <code>70 mL</code> lên <code>110–120 mL/nhịp</code>), nâng cung lượng tim <code>Q</code> từ <code>~5 L/phút</code> lên <code>18–22 L/phút</code>.</li><li><b>d) [SAI]:</b> Không khí khí quyển hít vào chứa khoảng <code>20.9% O₂</code> và <code>0.04% CO₂</code>; sau khi trao đổi cân bằng phân áp với máu mao mạch phổi, không khí thở ra vẫn còn chứa tới <b><code>~16% O₂</code></b> (cùng <code>~4% CO₂</code>, <code>~79% N₂</code> và hơi nước bão hòa) — chính lượng <code>16% O₂</code> còn dư dồi dào này mới giúp kỹ thuật hô hấp nhân tạo hà hơi thổi ngạt cứu sống người ngừng thở!</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "cell",
          topicId: 107,
          subExam: 1,
          sourceTag: "RSB Biology Challenge",
          unit: "kcal",
          acceptedAnswers: ["186","186.0"],
          tolerance: {"value":186,"relTol":0.003,"absTol":0.5},
          placeholder: "Nhập tổng năng lượng sinh học (kcal)...",
          promptHtml: `<p>Trên nhãn dinh dưỡng của một hộp sữa chua ngũ cốc nặng <code>150 g</code> ghi thành phần gồm: <code>24.0 g</code> cacbohiđrat tiêu hóa được (đường và tinh bột), <code>9.0 g</code> chất đạm (protein), <code>6.0 g</code> chất béo (lipit), <code>3.0 g</code> chất xơ cellulose không tiêu hóa được ở người, phần khối lượng còn lại là nước, vitamin và muối khoáng. Theo hệ số năng lượng sinh học Atwater (<code>1 g</code> cacbohiđrat tiêu hóa = <code>4.0 kcal</code>; <code>1 g</code> protein = <code>4.0 kcal</code>; <code>1 g</code> lipit = <code>9.0 kcal</code>), hộp sữa chua này cung cấp cho cơ thể người bao nhiêu <code>kcal</code> năng lượng?</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Phân loại chất sinh năng lượng:</b> Khối lượng khẩu phần tổng cộng là <code>M = 150 g</code>, gồm 3 nhóm chất hữu cơ được hệ tiêu hóa người phân giải và hấp thụ sinh năng lượng: cacbohiđrat tiêu hóa <code>m<sub>carb</sub> = 24.0 g</code>, protein <code>m<sub>pro</sub> = 9.0 g</code>, lipit <code>m<sub>lip</sub> = 6.0 g</code>. Phần còn lại gồm chất xơ cellulose <code>3.0 g</code> (ống tiêu hóa người không tiết enzyme <i>cellulase</i> nên không thủy phân hấp thụ thành glucozơ) và nước + vitamin + muối khoáng (<code>150 − 42 = 108 g</code>) đều có hệ số năng lượng chuyển hóa bằng <code>0 kcal/g</code>.</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Hệ số năng lượng sinh học Atwater chuẩn (<code>4 – 4 – 9 kcal/g</code>, trong đó lipit giàu liên kết <code>C–H</code> khử mạnh hơn nên tỏa năng lượng gấp hơn 2 lần đường và đạm trên cùng 1 gam) cho tổng năng lượng khẩu phần <code>E</code>:</p><div class="math-block">E = 4.0 × m<sub>carb</sub> + 4.0 × m<sub>pro</sub> + 9.0 × m<sub>lip</sub></div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Tính riêng năng lượng đóng góp của từng nhóm dưỡng chất rồi cộng tổng:</p><div class="math-block">E<sub>carb</sub> = 4.0 × 24.0 = 96.0 kcal &nbsp;;&nbsp; E<sub>pro</sub> = 4.0 × 9.0 = 36.0 kcal &nbsp;;&nbsp; E<sub>lip</sub> = 9.0 × 6.0 = 54.0 kcal</div><div class="math-block">E = 96.0 + 36.0 + 54.0 = 186.0 kcal</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm tra tổng khối lượng các thành phần: <code>24.0 + 9.0 + 6.0 + 3.0 + 108.0 = 150.0 g</code> (khớp 100% khẩu phần hộp sữa chua); mật độ năng lượng đạt <code>186 ÷ 150 = 1.24 kcal/g</code> (đúng chuẩn sữa chua hạt nhiều nước). <i>Bẫy cần tránh:</i> (1) Cộng gộp nhầm <code>3.0 g</code> chất xơ cellulose vào nhóm cacbohiđrat tiêu hóa (tính nhầm <code>27.0 × 4.0 = 108 kcal ⇒ 198 kcal</code>); (2) Đổi nhầm hệ số <code>9.0 kcal/g</code> của chất béo sang cho chất đạm protein.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "eco",
          topicId: 108,
          subExam: 1,
          sourceTag: "ASOE Junior Úc & RSB",
          unit: "cây",
          acceptedAnswers: ["36000"],
          tolerance: {"value":36000,"relTol":0.003,"absTol":10},
          placeholder: "Nhập tổng số cây ước lượng trên toàn bãi cỏ...",
          promptHtml: `<p>Để ước lượng kích thước quần thể cây cỏ chân ngỗng phân bố tương đối đồng đều trên một thảm thực vật ven hồ hình chữ nhật có chiều dài <code>80 m</code> và chiều rộng <code>30 m</code>, nhóm học sinh đặt ngẫu nhiên <code>12</code> khung ô tiêu chuẩn hình vuông (Quadrat), mỗi khung có độ dài cạnh <code>a = 0.50 m</code> (<code>0.50 m × 0.50 m</code>), và đếm được tổng cộng <code>45</code> cây cỏ chân ngỗng trong cả <code>12</code> khung đó. Tính tổng số cây cỏ chân ngỗng ước lượng trên toàn bộ thảm thực vật.</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đơn vị diện tích:</b> Khu vực khảo sát hình chữ nhật có chiều dài <code>L = 80 m</code>, chiều rộng <code>W = 30 m</code> ⇒ tổng diện tích sinh cảnh <code>A<sub>tổng</sub> = 80 × 30 = 2400 m²</code>. Số ô tiêu chuẩn ngẫu nhiên <code>k = 12</code> khung hình vuông cạnh <code>a = 0.50 m</code>; tổng số cá thể đếm được trong 12 khung là <code>n<sub>mẫu</sub> = 45 cây</code>. Tất cả kích thước đã đồng nhất đơn vị chuẩn <code>m</code> và <code>m²</code>.</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Diện tích của <code>1</code> khung Quadrat hình vuông cạnh <code>a</code> là <code>s = a²</code>, suy ra tổng diện tích đã lấy mẫu là <code>A<sub>mẫu</sub> = k × a²</code>. Trong lấy mẫu ô tiêu chuẩn ngẫu nhiên không thiên lệch, mật độ cá thể trung bình trên mỗi mét vuông của mẫu đại diện cho mật độ của toàn bộ thảm thực vật:</p><div class="math-block">A<sub>mẫu</sub> = k × a² &nbsp;;&nbsp; D = ${FE("n<sub>mẫu</sub>", "A<sub>mẫu</sub>")} &nbsp;(cây/m²) &nbsp;⇒&nbsp; N<sub>ước lượng</sub> = D × A<sub>tổng</sub></div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Tính diện tích 1 khung, tổng diện tích 12 khung, mật độ trung bình <code>D</code> rồi nhân với <code>A<sub>tổng</sub> = 2400 m²</code>:</p><div class="math-block">s = 0.50 × 0.50 = 0.25 m²/khung &nbsp;⇒&nbsp; A<sub>mẫu</sub> = 12 × 0.25 = 3.0 m²</div><div class="math-block">D = ${FE("45 cây", "3.0 m²")} = 15 cây/m² &nbsp;⇒&nbsp; N<sub>ước lượng</sub> = 15 × 2400 = 36000 cây</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm chứng theo tỉ lệ phóng đại diện tích: toàn bộ bãi cỏ rộng gấp <code>A<sub>tổng</sub> ÷ A<sub>mẫu</sub> = 2400 ÷ 3.0 = 800</code> lần tổng diện tích 12 ô lấy mẫu, nên tổng số cây bằng <code>45 × 800 = <b>36000 cây</b></code> (trung bình mỗi ô <code>0.25 m²</code> có <code>3.75</code> cây, tức <code>4</code> ô ghép thành <code>1 m²</code> có <code>4 × 3.75 = 15</code> cây — khớp 100%!). <i>Bẫy cần tránh:</i> Bẫy kinh điển nhất ở đề RSB/ASOE là <b>quên bình phương cạnh khung <code>0.50 m</code></b> (nhầm diện tích 1 khung là <code>0.50 m²</code> thay vì <code>0.25 m²</code>, làm tổng diện tích mẫu bị tính gấp đôi thành <code>6.0 m²</code> và ra đáp số sai một nửa là <code>18000 cây</code>!).</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "mol",
          topicId: 102,
          subExam: 4,
          sourceTag: "HSG KHTN & Vanda",
          unit: "nucleotide",
          acceptedAnswers: ["600"],
          tolerance: {"value":600,"relTol":0.001,"absTol":0.5},
          placeholder: "Nhập số nucleotide loại Adenin (A)...",
          promptHtml: `<p>Một đoạn gen cấu trúc là ADN mạch kép dạng B có chiều dài trục xoắn <code>L = 510 nm</code> (biết mỗi cặp nucleotide dài <code>0.34 nm</code>). Phân tích thành phần đơn phân của đoạn gen cho thấy hiệu số tỉ lệ phần trăm giữa Guanin với Adenin là <code>%G − %A = 10%</code>. Tính số lượng nucleotide loại <b>Adenin (<code>A</code>)</b> của đoạn gen trên.</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đơn vị:</b> Đoạn ADN mạch kép xoắn chuẩn dạng B có chiều dài <code>L = 510 nm</code> và bước cao mỗi cặp base <code>ΔL = 0.34 nm</code> (đồng nhất đơn vị <code>nm</code>). Hiệu số phần trăm hai loại đơn phân không bổ sung là <code>%G − %A = 10%</code>. Đại lượng cần tìm: số lượng đơn phân <code>A</code> (đơn vị: <code>nucleotide</code>).</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Từ chiều dài <code>L</code> suy ra tổng số nucleotide trên cả hai mạch là <code>N = 2 × (L ÷ 0.34)</code>. Theo định luật bổ sung Chargaff trên ADN mạch kép (<code>%A = %T</code> và <code>%G = %X</code>), tổng tỉ lệ hai loại base không bổ sung luôn bằng một nửa phân tử, kết hợp với dữ kiện đề bài tạo thành hệ phương trình bậc nhất hai ẩn:</p><div class="math-block">N = 2 × ${FE("L", "0.34")} &nbsp;;&nbsp; Hệ Chargaff: (%G + %A = 50%) và (%G − %A = 10%)</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Tính tổng số nucleotide <code>N</code>, giải hệ tìm <code>%A</code> rồi nhân với <code>N</code>:</p><div class="math-block">N = 2 × ${FE("510", "0.34")} = 2 × 1500 = 3000 nucleotide</div><div class="math-block">2 × %A = 50% − 10% = 40% &nbsp;⇒&nbsp; %A = %T = 20% &nbsp;(và %G = %X = 30%) &nbsp;⇒&nbsp; A = 20% × 3000 = 600 nucleotide</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm tra lại toàn bộ đơn phân: <code>A = T = 600</code> (<code>20%</code>), <code>G = X = 30% × 3000 = 900</code> (<code>30%</code>) ⇒ Hiệu số <code>30% − 20% = 10%</code> và tổng số đơn phân <code>2 × (600 + 900) = 3000</code> ứng với <code>1500 × 0.34 = 510 nm</code> (khớp tuyệt đối!). <i>Bẫy cần tránh:</i> (1) Lập nhầm phương trình tổng <code>%G + %A = 100%</code> thay vì <code>50%</code> (giải ra sai <code>%A = 45% ⇒ 1350 nu</code>); (2) Quên nhân 2 khi tính <code>N</code> từ <code>1500</code> cặp base (ra sai <code>300 nu</code>).</p>`
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 4 (CẤP 2 — LỚP 8–9 CHUYÊN & QUỐC TẾ TRẺ): VÀO 10 CHUYÊN KHTN – ĐHSP – PTNK
       ---------------------------------------------------------------------- */
    {
      id: "bio_exam_04",
      level: 2,
      sourceBadge: "Vào 10 Chuyên KHTN – ĐHSP – PTNK",
      title: "Đề Thi Số 4 (Cấp 2): Tuyển Sinh Vào Lớp 10 Chuyên Sinh Học Trọng Điểm",
      subtitle: "Không phân ly NST ở giảm phân II (Klinefelter mù màu), tương tác bổ trợ 9:7, hiệu suất sinh thái Lindeman, nhận diện kỳ sau phân bào, dịch mã pôlixôm, nhu cầu NST đơn, nhân đôi ¹⁵N/¹⁴N và phả hệ bạch tạng.",
      description: "Cấu trúc chuẩn đề Chuyên Sinh 9 lên 10: Nguyên phân – Giảm phân, Nhân đôi bán bảo toàn ¹⁵N/¹⁴N, Không phân ly NST, Tương tác gen & Xác suất Phả hệ người.",
      durationMinutes: 60,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "mol",
          topicId: 203,
          subExam: 2,
          sourceTag: "Chuyên PTNK TP.HCM",
          promptHtml: `<p>Ở người, bệnh mù màu đỏ – lục do alen lặn <code>Xᵐ</code> quy định (<code>Xᴹ</code> nhìn màu bình thường). Một cặp vợ chồng đều nhìn màu hoàn toàn bình thường nhưng sinh ra một người con mắc hội chứng <b>Klinefelter (<code>XXY</code>) đồng thời bị mù màu</b>. Biết không có đột biến gen mới, nguyên nhân tế bào học chính xác dẫn tới sự ra đời của người con này là:</p>`,
          options: [
            { key: "A", html: `Cặp NST giới tính <code>XY</code> của người bố không phân ly ở giảm phân I tạo tinh trùng <code>XᴹY</code>.` },
            { key: "B", html: `Cặp NST giới tính <code>XᴹXᵐ</code> của người mẹ không phân ly ở giảm phân I tạo trứng <code>XᴹXᵐ</code>.` },
            { key: "C", html: `Hai cromatit chị em của NST <code>Xᵐ</code> ở người mẹ (<code>XᴹXᵐ</code>) không phân ly ở <b>giảm phân II</b> tạo trứng <code>XᵐXᵐ</code> thụ tinh với tinh trùng <code>Y</code> của bố.` },
            { key: "D", html: `NST <code>Y</code> của người bố không phân ly ở giảm phân II tạo tinh trùng <code>YY</code> thụ tinh với trứng <code>Xᵐ</code>.` }
          ],
          correctOption: "C",
          explanationHtml: `<p><b>Bước 1: Phân tích kiểu gen bố mẹ – con &amp; Truy vết nguồn gốc rối loạn phân ly giảm phân:</b> Người bố nhìn màu bình thường nên kiểu gen bắt buộc là <code>XᴹY</code> (hoàn toàn không mang alen bệnh <code>Xᵐ</code>). Người con vừa mắc hội chứng Klinefelter (<code>47,XXY</code>) vừa biểu hiện bệnh lặn mù màu nên không thể mang bất kỳ alen trội <code>Xᴹ</code> nào ⇒ kiểu gen người con bắt buộc là <b><code>XᵐXᵐY</code></b>! Vì bố chỉ có thể đóng góp giao tử <code>Y</code> (nếu bố đóng góp <code>Xᴹ</code> thì con sẽ nhìn màu bình thường), nên người mẹ nhìn màu bình thường phải có kiểu gen dị hợp <code>XᴹXᵐ</code> và đã truyền <b>cả hai bản sao <code>Xᵐ</code></b> qua giao tử trứng:</p><div class="math-block">Mẹ XᴹXᵐ —(GP I bình thường)→ [XᴹXᴹ] và [XᵐXᵐ] —(GP II không phân ly ở Xᵐ)→ trứng XᵐXᵐ + tinh trùng Y (Bố) → hợp tử XᵐXᵐY</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Nếu cặp <code>XᴹY</code> của người bố không phân ly ở giảm phân I tạo tinh trùng <code>XᴹY</code> rồi kết hợp với trứng <code>Xᵐ</code> của mẹ sẽ tạo hợp tử <code>XᴹXᵐY</code> — người con này mắc hội chứng Klinefelter nhưng <b>nhìn màu hoàn toàn bình thường</b> do có mặt alen trội <code>Xᴹ</code>.</li><li><b>Phương án B (SAI):</b> Nếu cặp <code>XᴹXᵐ</code> của người mẹ không phân ly ở <b>giảm phân I</b> sẽ tạo ra trứng mang cả hai NST tương đồng khác nhau là <code>XᴹXᵐ</code>; khi thụ tinh với tinh trùng <code>Y</code> cũng tạo hợp tử <code>XᴹXᵐY</code> (nhìn màu bình thường, không bị mù màu!).</li><li><b>Phương án C (ĐÚNG):</b> Ở người mẹ <code>XᴹXᵐ</code>, giảm phân I diễn ra bình thường tách riêng NST kép <code>Xᴹ</code> và NST kép <code>Xᵐ</code> về hai tế bào con; sang <b>giảm phân II</b>, hai cromatit chị em của NST <code>Xᵐ</code> không phân ly cùng đi vào một trứng <code>XᵐXᵐ</code>, thụ tinh với tinh trùng bình thường <code>Y</code> của bố tạo ra con trai <code>XᵐXᵐY</code> (Klinefelter bị mù màu).</li><li><b>Phương án D (SAI):</b> Tinh trùng <code>YY</code> (do không phân ly NST <code>Y</code> ở giảm phân II của bố) kết hợp với trứng <code>Xᵐ</code> tạo ra hợp tử <b><code>XᵐYY</code> (hội chứng siêu nam Jacobs <code>47,XYY</code>)</b> chứ không phải hội chứng Klinefelter (<code>47,XXY</code>).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "gen",
          topicId: 204,
          subExam: 1,
          sourceTag: "Chuyên Hà Nội – Amsterdam",
          promptHtml: `<p>Ở cây hoa phấn, màu sắc cánh hoa do hai cặp gen không alen <code>(A, a)</code> và <code>(B, b)</code> phân ly độc lập cùng tham gia con đường sinh tổng hợp sắc tố quy định: khi kiểu gen có đồng thời cả hai alen trội <code>A</code> và <code>B</code> thì cho <b>hoa đỏ</b>; các kiểu gen còn lại đều cho <b>hoa trắng</b> (tương tác bổ trợ <code>9 : 7</code>). Đem lai phân tích cây hoa đỏ dị hợp tử hai cặp gen (<code>AaBb × aabb</code>), tỉ lệ kiểu hình thu được ở đời con là:</p>`,
          options: [
            { key: "A", html: `<code>3 hoa đỏ : 1 hoa trắng</code>` },
            { key: "B", html: `<code>1 hoa đỏ : 3 hoa trắng</code>` },
            { key: "C", html: `<code>1 hoa đỏ : 1 hoa trắng</code>` },
            { key: "D", html: `<code>9 hoa đỏ : 7 hoa trắng</code>` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Phân tích con đường hóa sinh tương tác bổ trợ &amp; Tích giao tử phép lai phân tích:</b> Trong tương tác bổ trợ kiểu <code>9 : 7</code>, hai gen trội <code>A</code> và <code>B</code> mã hóa hai enzyme xúc tác nối tiếp nhau trên cùng một chuỗi chuyển hóa tạo sắc tố đỏ (<code>Chất tiền thân trắng 1 —[Enzyme A]→ Chất trung gian trắng 2 —[Enzyme B]→ Sắc tố đỏ</code>); thiếu 1 trong 2 hoặc thiếu cả 2 enzyme đều dừng ở sản phẩm không màu (hoa trắng). Vì hai cặp gen phân ly độc lập, cây <code>AaBb</code> cho 4 loại giao tử ngang nhau kết hợp với giao tử <code>ab</code> duy nhất từ cây <code>aabb</code>:</p><div class="math-block">F<sub>a</sub>: (${FE("1", "4")}AB : ${FE("1", "4")}Ab : ${FE("1", "4")}aB : ${FE("1", "4")}ab) × (100% ab) = ${FE("1", "4")}AaBb (đỏ) : [${FE("1", "4")}Aabb + ${FE("1", "4")}aaBb + ${FE("1", "4")}aabb] (3/4 trắng)</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Tỉ lệ lai phân tích <code>3 hoa đỏ : 1 hoa trắng</code> là kết quả đặc trưng của <b>tương tác cộng gộp / át chế kiểu <code>15 : 1</code></b> (chỉ cần có mặt ít nhất 1 alen trội <code>A</code> hoặc <code>B</code> đã tạo được sắc tố đỏ, chỉ <code>aabb</code> mới trắng), ngược hẳn với điều kiện cần đồng thời cả <code>A</code> và <code>B</code> của đề bài.</li><li><b>Phương án B (ĐÚNG):</b> Chỉ có đúng tổ hợp <code>${FE("1", "4")}AaBb</code> chứa đủ cả hai alen trội <code>A</code> và <code>B</code> biểu hiện hoa đỏ; cả ba tổ hợp còn lại <code>Aabb</code>, <code>aaBb</code>, <code>aabb</code> (tổng chiếm <code>${FE("3", "4")}</code>) đều thiếu ít nhất một alen trội nên cùng cho hoa trắng ⇒ tỉ lệ kiểu hình là <code>1 hoa đỏ : 3 hoa trắng</code>.</li><li><b>Phương án C (SAI):</b> Tỉ lệ <code>1 hoa đỏ : 1 hoa trắng</code> chỉ xuất hiện khi đem lai phân tích cây hoa đỏ <b>dị hợp 1 cặp gen và đồng hợp trội cặp gen kia</b> (tức <code>AABb × aabb</code> hoặc <code>AaBB × aabb</code>), không phải cây dị hợp hai cặp gen <code>AaBb</code>.</li><li><b>Phương án D (SAI):</b> Tỉ lệ <code>9 hoa đỏ : 7 hoa trắng</code> là kết quả của phép <b>tự thụ phấn / giao phấn giữa hai cây dị hợp hai cặp gen (<code>AaBb × AaBb</code>)</b> với 16 tổ hợp giao tử, không phải phép lai phân tích với <code>aabb</code>!</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "eco",
          topicId: 206,
          subExam: 1,
          sourceTag: "HSG Tỉnh Lớp 9",
          promptHtml: `<p>Trong một hệ sinh thái đồng cỏ, tổng năng lượng bức xạ mặt trời được cỏ đồng hóa qua quang hợp (sản lượng sơ cấp tổng số) và tích lũy thành sản lượng sơ cấp tinh sẵn sàng cho bậc sau là <code>1.2 × 10⁷ kcal/năm</code>. Cào cào ăn cỏ tích lũy được <code>1.5 × 10⁶ kcal/năm</code>; chim sâu ăn cào cào tích lũy được <code>1.8 × 10⁵ kcal/năm</code>. Hiệu suất sinh thái giữa bậc dinh dưỡng cấp 3 (chim sâu) so với bậc dinh dưỡng cấp 2 (cào cào) là:</p>`,
          options: [
            { key: "A", html: `<code>12.5%</code>` },
            { key: "B", html: `<code>12.0%</code>` },
            { key: "C", html: `<code>1.5%</code>` },
            { key: "D", html: `<code>10.0%</code>` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Phân tích định luật dòng năng lượng Lindeman &amp; Xác định đúng cặp bậc dinh dưỡng:</b> Chuỗi thức ăn gồm: Bậc dinh dưỡng cấp 1 (Cỏ, <code>E₁ = 1.2 × 10⁷ kcal/năm</code>) → Bậc dinh dưỡng cấp 2 (Cào cào – sinh vật tiêu thụ bậc 1, <code>E₂ = 1.5 × 10⁶ kcal/năm = 15 × 10⁵ kcal/năm</code>) → Bậc dinh dưỡng cấp 3 (Chim sâu – sinh vật tiêu thụ bậc 2, <code>E₃ = 1.8 × 10⁵ kcal/năm</code>). Công thức hiệu suất sinh thái giữa bậc <code>3</code> và bậc <code>2</code> là:</p><div class="math-block">H<sub>3/2</sub> = ${FE("E₃", "E₂")} × 100% = ${FE("1.8 × 10⁵", "1.5 × 10⁶")} × 100% = ${FE("1.8 × 10⁵", "15 × 10⁵")} × 100% = 0.12 × 100% = 12.0%</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Giá trị <code>12.5%</code> (<code>= ${FE("1.5 × 10⁶", "1.2 × 10⁷")} × 100%</code>) là hiệu suất sinh thái giữa <b>bậc dinh dưỡng cấp 2 (cào cào) so với bậc dinh dưỡng cấp 1 (cỏ)</b> — bẫy rất phổ biến khi thí sinh nhầm "sinh vật tiêu thụ bậc 2 (chim sâu)" với "bậc dinh dưỡng cấp 2 (cào cào)"!</li><li><b>Phương án B (ĐÚNG):</b> Đưa cả tử số <code>E₃</code> và mẫu số <code>E₂</code> về cùng lũy thừa <code>10⁵ kcal/năm</code> cho tỉ số chính xác <code>1.8 ÷ 15 = 0.12 = 12.0%</code>.</li><li><b>Phương án C (SAI):</b> Giá trị <code>1.5%</code> (<code>= ${FE("1.8 × 10⁵", "1.2 × 10⁷")} × 100% = 12.5% × 12.0%</code>) là tỉ lệ năng lượng tích lũy của bậc 3 tính trực tiếp trên bậc 1 (gộp tắt hai bước chuyển bậc liên tiếp), không phải hiệu suất sinh thái giữa hai bậc kế tiếp 3 và 2.</li><li><b>Phương án D (SAI):</b> Giá trị <code>10.0%</code> chỉ là con số ước lượng trung bình kinh nghiệm trong sách giáo khoa (quy tắc 10% Lindeman), hoàn toàn sai khi đề bài đã cho sẵn bộ số liệu đo đạc thực tế của hệ sinh thái.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "cell",
          topicId: 201,
          subExam: 3,
          sourceTag: "Đề Chuyên Chuẩn Mới",
          promptHtml: `<p>Quan sát một tế bào động vật lưỡng bội bình thường (không đột biến) đang ở <b>kỳ sau</b> của một quá trình phân bào dưới kính hiển vi, người ta đếm được trong tế bào có tổng cộng <code>20</code> nhiễm sắc thể đơn đang chia đều làm hai nhóm (mỗi nhóm <code>10</code> NST đơn) tiến về hai cực tế bào. Xác định tính Đúng/Sai của mỗi nhận định sau:</p>`,
          statements: [
            { html: `Nếu bộ nhiễm sắc thể lưỡng bội của loài này là <code>2n = 10</code> thì tế bào đang quan sát chắc chắn đang ở kỳ sau của quá trình nguyên phân.`, isTrue: true },
            { html: `Nếu bộ nhiễm sắc thể lưỡng bội của loài này là <code>2n = 20</code> thì tế bào đang quan sát đang ở kỳ sau của giảm phân I.`, isTrue: false },
            { html: `Tại thời điểm đang quan sát, số lượng sợi cromatit trong tế bào này bằng <code>0</code>.`, isTrue: true },
            { html: `Không thể tồn tại loài động vật hữu tính lưỡng bội nào có tế bào bình thường ở kỳ sau phân bào lại chứa tổng cộng <code>18</code> NST đơn (mỗi cực <code>9</code> NST đơn) nếu bộ <code>2n</code> của loài là <code>2n = 9</code>.`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Bảng đối chiếu trạng thái NST tại 3 loại Kỳ sau phân bào:</b> Ở tế bào động vật lưỡng bội bình thường (<code>2n</code>), có 3 giai đoạn mang tên "kỳ sau": (1) <i>Kỳ sau nguyên phân:</i> tâm động tách đôi, tế bào chứa <code>4n</code> <b>NST đơn</b> (<code>2n</code> đơn về mỗi cực); (2) <i>Kỳ sau giảm phân I:</i> các cặp NST tương đồng phân ly nhưng tâm động chưa tách, tế bào chứa <code>2n</code> <b>NST kép</b> (<code>n</code> kép về mỗi cực, số NST đơn = <code>0</code>); (3) <i>Kỳ sau giảm phân II:</i> tâm động tách đôi trong tế bào đơn bội, tế bào chứa <code>2n</code> <b>NST đơn</b> (<code>n</code> đơn về mỗi cực). Do tiêu bản đang có <code>20</code> <b>NST đơn</b> nên chỉ có thể rơi vào (1) với <code>4n = 20 ⇒ 2n = 10</code> hoặc (3) với <code>2n = 20</code>.</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Nếu loài có bộ NST lưỡng bội <code>2n = 10</code> thì kỳ sau giảm phân II chỉ có <code>2n = 10</code> NST đơn (mỗi cực <code>5</code> đơn), trong khi kỳ sau nguyên phân có <code>4n = 4 × 5 = 20</code> NST đơn chia đều <code>10</code> NST đơn về mỗi cực — khớp duy nhất và chắc chắn 100% với tiêu bản đang quan sát.</li><li><b>b) [SAI]:</b> Ở <b>kỳ sau của giảm phân I</b>, tâm động chưa hề tách nên toàn bộ NST trong tế bào bắt buộc vẫn ở trạng thái <b>NST kép</b> (với loài <code>2n = 20</code> thì kỳ sau giảm phân I phải thấy <code>20</code> NST kép gồm <code>40</code> cromatit chứ không phải <code>20</code> NST đơn!). Với loài <code>2n = 20</code>, tế bào chứa <code>20</code> NST đơn (mỗi cực <code>n = 10</code> đơn) thực chất đang ở <b>kỳ sau của giảm phân II</b>.</li><li><b>c) [ĐÚNG]:</b> Khái niệm "cromatit" (nhiễm sắc tử chị em) chỉ tồn tại khi hai sợi ADN nhân đôi còn dính nhau tại tâm động trong một NST kép; ngay khi tâm động tách hoàn toàn ở kỳ sau biến mỗi cromatit thành một <b>NST đơn độc lập</b>, số lượng cromatit trong tế bào bằng đúng <code>0</code>.</li><li><b>d) [ĐÚNG]:</b> Trong một loài động vật hữu tính lưỡng bội chuẩn có các cặp NST tương đồng ghép đôi cân bằng, bộ NST lưỡng bội <code>2n</code> luôn là số chẵn (nên không tồn tại giá trị lẻ <code>2n = 9</code> với <code>n = 4.5</code>!); hơn nữa khi tiêu bản kỳ sau có tổng cộng <code>18</code> NST đơn (mỗi cực <code>9</code> NST đơn), nếu là kỳ sau giảm phân II thì <code>n = 9 ⇒ 2n = 18</code> (chứ không phải <code>2n = 9</code>), còn nếu kể cả ngoại lệ côn trùng giới đực <code>XO</code> có <code>2n = 9</code> thì tế bào giảm phân II của nó chỉ có <code>8</code> hoặc <code>10</code> NST đơn chứ không tạo giao tử lưỡng bội chuẩn từ bộ cặp chẵn.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "mol",
          topicId: 202,
          subExam: 3,
          sourceTag: "Chuyên Sinh THCS",
          promptHtml: `<p>Xét một gen cấu trúc ở vi khuẩn có vùng mã hóa liên tục gồm <code>300</code> bộ ba (tính cả bộ ba mở đầu <code>AUG</code> và bộ ba kết thúc <code>UAA</code> trên mARN). Xác định tính Đúng/Sai của các nhận định sau về dịch mã và đột biến điểm trên gen này:</p>`,
          statements: [
            { html: `Chuỗi pôlipeptit sơ khai vừa được ribosome tổng hợp xong từ mARN này (trước khi cắt bỏ axit amin mở đầu fMet) có đúng <code>299</code> axit amin và <code>298</code> liên kết peptit.`, isTrue: true },
            { html: `Nếu có một phức hợp pôlixôm (polyribosome) gồm <code>5</code> ribosome cùng trượt một lượt qua phân tử mARN này thì tổng cộng có <code>5</code> chuỗi pôlipeptit có cấu trúc giống hệt nhau được tạo ra.`, isTrue: true },
            { html: `Đột biến thay thế 1 cặp nucleotide ở vị trí thứ 3 của một bộ ba mã hóa luôn làm thay đổi ít nhất 1 axit amin trong chuỗi pôlipeptit.`, isTrue: false },
            { html: `Đột biến mất 1 cặp nucleotide ở ngay sau bộ ba mở đầu thường gây hậu quả biến đổi trình tự axit amin nghiêm trọng hơn so với đột biến mất 3 cặp nucleotide liên tiếp ở cuối gen.`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Định lượng dịch mã ở sinh vật nhân sơ:</b> Vùng mã hóa không phân mảnh của mARN vi khuẩn gồm <code>K = 300</code> bộ ba: trong đó có <code>1</code> bộ ba mở đầu <code>5'-AUG-3'</code> (được <code>tARN<sup>fMet</sup></code> dịch thành axit amin mở đầu formylmethionine), <code>298</code> bộ ba mã hóa kế tiếp và <code>1</code> bộ ba kết thúc <code>5'-UAA-3'</code> ở cuối (chỉ gắn yếu tố giải phóng protein <code>RF1</code> để tách chuỗi, <b>không mã hóa cho bất kỳ axit amin nào</b>). Do đó chuỗi pôlipeptit sơ khai chứa <code>N<sub>aa</sub> = K − 1 = 299</code> axit amin nối với nhau bằng <code>N<sub>peptit</sub> = N<sub>aa</sub> − 1 = 298</code> liên kết peptit.</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Trừ đi <code>1</code> bộ ba kết thúc <code>UAA</code> không quy định axit amin, chuỗi pôlipeptit sơ khai ngay khi rời ribosome (trước khi enzyme cắt bỏ <code>fMet</code>) chứa đúng <code>300 − 1 = 299</code> axit amin; giữa <code>299</code> đơn phân xếp thành 1 mạch thẳng không vòng có đúng <code>299 − 1 = 298</code> liên kết peptit (<code>−CO−NH−</code>).</li><li><b>b) [ĐÚNG]:</b> Pôlixôm là tập hợp nhiều ribosome (<code>5</code> ribosome) cùng gắn nối đuôi nhau trượt trên <b>cùng một phân tử mARN khuôn</b> từ <code>AUG</code> tới <code>UAA</code> để tăng năng suất dịch mã; vì đọc chung một trình tự bộ ba giống hệt nhau nên mỗi ribosome trượt hết 1 lượt tạo ra <code>1</code> chuỗi, tổng cộng thu được <code>5</code> chuỗi pôlipeptit có trình tự bậc 1 giống hệt nhau.</li><li><b>c) [SAI]:</b> Do <b>tính thoái hóa của mã di truyền</b> (61 bộ ba cùng mã hóa cho 20 loại axit amin) kết hợp cơ chế bắt cặp linh hoạt ở vị trí base thứ 3 của codon (<i>hiện tượng wobble</i>), rất nhiều đột biến thay thế cặp nucleotide ở vị trí thứ 3 tạo ra bộ ba đồng nghĩa quy định <b>cùng một loại axit amin cũ</b> (ví dụ <code>GUU → GUX, GUA, GUG</code> đều mã hóa Valine — gọi là đột biến đồng nghĩa/câm, làm thay đổi <code>0</code> axit amin!).</li><li><b>d) [ĐÚNG]:</b> Đột biến mất <code>1</code> cặp nucleotide (không chia hết cho <code>3</code>) ngay sau <code>AUG</code> gây <b>lệch khung đọc dịch mã (frameshift)</b> làm thay đổi toàn bộ các bộ ba từ bộ ba thứ 2 cho đến hết gen (và thường làm xuất hiện sớm bộ ba kết thúc vô nghĩa làm cụt mất chức năng protein), trong khi mất <code>3</code> cặp nucleotide liên tiếp ở cuối gen không làm lệch khung đọc các vùng trước đó mà tối đa chỉ làm mất <code>1</code> axit amin ở đầu C (trừ trường hợp chạm đúng bộ ba kết thúc).</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "cell",
          topicId: 201,
          subExam: 1,
          sourceTag: "Chuyên KHTN",
          unit: "NST",
          acceptedAnswers: ["248"],
          tolerance: {"value":248,"relTol":0.001,"absTol":0.5},
          placeholder: "Nhập tổng số NST đơn môi trường cung cấp...",
          promptHtml: `<p>Ở ruồi giấm (<code>2n = 8</code>), một tế bào mầm sinh dục đực nguyên phân liên tiếp <code>4</code> đợt ở vùng sinh sản, sau đó tất cả các tế bào con sinh ra đều chuyển sang vùng chín thực hiện giảm phân tạo tinh trùng. Tính tổng số nhiễm sắc thể đơn mà môi trường nội bào đã phải cung cấp cho toàn bộ quá trình nguyên phân và giảm phân nói trên.</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đơn vị:</b> Số tế bào mầm sinh dục đực ban đầu <code>a = 1</code> tế bào; bộ nhiễm sắc thể lưỡng bội của ruồi giấm <code>2n = 8 NST</code>; số đợt nguyên phân liên tiếp tại vùng sinh sản <code>k = 4</code> đợt; hiệu suất chuyển sang vùng chín thực hiện giảm phân là <code>100%</code> số tế bào con. Đơn vị tính: <code>NST</code> (nhiễm sắc thể đơn).</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Nhiễm sắc thể tự nhân đôi tại pha <code>S</code> kỳ trung gian trước mỗi đợt nguyên phân và chỉ tự nhân đôi <b>đúng <code>1</code> lần duy nhất</b> ở kỳ trung gian trước giảm phân I (giữa giảm phân I và giảm phân II hoàn toàn không có nhân đôi NST!). Do đó tổng số NST đơn môi trường nội bào cung cấp cho cả hai giai đoạn là:</p><div class="math-block">N<sub>cc (NP)</sub> = a × 2n × (2<sup>k</sup> − 1) &nbsp;;&nbsp; N<sub>cc (GP)</sub> = (a × 2<sup>k</sup>) × 2n &nbsp;⇒&nbsp; N<sub>tổng</sub> = a × 2n × (2<sup>k+1</sup> − 1)</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Tính lượng NST đơn cung cấp riêng cho <code>4</code> đợt nguyên phân (tạo <code>2⁴ = 16</code> tinh bào bậc 1) và cho đợt nhân đôi đầu giảm phân I của <code>16</code> tinh bào bậc 1:</p><div class="math-block">N<sub>cc (NP)</sub> = 1 × 8 × (2⁴ − 1) = 8 × 15 = 120 NST &nbsp;;&nbsp; N<sub>cc (GP)</sub> = 16 × 8 = 128 NST</div><div class="math-block">N<sub>tổng</sub> = 120 + 128 = 248 NST đơn &nbsp;(hoặc: 1 × 8 × (2⁵ − 1) = 8 × 31 = 248 NST)</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm chứng bằng định luật bảo toàn tổng số NST đơn đầu – cuối: <code>16</code> tinh bào bậc 1 giảm phân tạo <code>16 × 4 = 64</code> tinh trùng đơn bội (<code>n = 4</code>), chứa tổng cộng <code>64 × 4 = 256 NST đơn</code>; trừ đi <code>8 NST đơn</code> có sẵn trong <code>1</code> tế bào mầm ban đầu cho đúng <code>256 − 8 = 248 NST đơn</code> do môi trường cung cấp! <i>Bẫy cần tránh:</i> (1) Ngộ nhận giảm phân có 2 lần phân bào nên nhân đôi 2 lần (tính nhầm <code>N<sub>cc (GP)</sub> = 2 × 128 = 256</code> ra <code>376</code>); (2) Quên trừ <code>1</code> ở công thức nguyên phân ra <code>128 + 128 = 256</code>.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "mol",
          topicId: 202,
          subExam: 1,
          sourceTag: "Chuyên ĐHSP Hà Nội",
          unit: "phân tử",
          acceptedAnswers: ["90"],
          tolerance: {"value":90,"relTol":0.001,"absTol":0.5},
          placeholder: "Nhập số phân tử ADN chỉ chứa ¹⁴N...",
          promptHtml: `<p>Nuôi <code>3</code> tế bào vi khuẩn <i>E. coli</i> (mỗi tế bào chứa 1 phân tử ADN vùng nhân có cả hai mạch đơn đều đánh dấu đồng vị nitơ nặng <code>¹⁵N/¹⁵N</code>) trong môi trường dinh dưỡng chỉ chứa đồng vị nitơ nhẹ <code>¹⁴N</code>. Sau khi cả 3 tế bào cùng phân đôi đồng bộ liên tiếp <code>5</code> thế hệ, người ta tách chiết toàn bộ các phân tử ADN vùng nhân đem ly tâm trên thang nồng độ CsCl. Có bao nhiêu phân tử ADN mạch đôi chỉ chứa hoàn toàn đồng vị nhẹ (<code>¹⁴N/¹⁴N</code>)?</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đơn vị:</b> Số phân tử ADN mạch đôi ban đầu (đều ở trạng thái nặng <code>¹⁵N/¹⁵N</code>) là <code>a = 3 phân tử</code> (tương ứng <code>2a = 6</code> mạch đơn mang đồng vị <code>¹⁵N</code>). Số thế hệ nhân đôi đồng bộ trong môi trường thuần <code>¹⁴N</code> là <code>k = 5</code> thế hệ. Đơn vị cần tìm: <code>phân tử</code> ADN mạch đôi thuần nhẹ <code>¹⁴N/¹⁴N</code>.</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Theo nguyên tắc nhân đôi <b>bán bảo toàn</b> (thí nghiệm Meselson–Stahl), hai mạch đơn <code>¹⁵N</code> của mỗi phân tử mẹ tách rời nhau và làm khuôn tổng hợp mạch mới từ <code>¹⁴N</code> của môi trường. Vì <code>2a</code> mạch đơn <code>¹⁵N</code> gốc không bao giờ bị phá hủy và cũng không bao giờ bắt cặp lại với nhau, với mọi <code>k ≥ 1</code> chúng luôn nằm trong đúng <code>2a</code> phân tử ADN lai (<code>¹⁵N/¹⁴N</code>), số phân tử nặng <code>¹⁵N/¹⁵N</code> bằng <code>0</code>:</p><div class="math-block">N<sub>tổng</sub> = a × 2<sup>k</sup> &nbsp;;&nbsp; N<sub>lai (¹⁵N/¹⁴N)</sub> = 2a &nbsp;⇒&nbsp; N<sub>nhẹ (¹⁴N/¹⁴N)</sub> = a × 2<sup>k</sup> − 2a = a × (2<sup>k</sup> − 2)</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Thay <code>a = 3</code> và <code>k = 5</code> vào hệ thức bảo toàn mạch khuôn:</p><div class="math-block">N<sub>tổng</sub> = 3 × 2⁵ = 3 × 32 = 96 phân tử &nbsp;;&nbsp; N<sub>lai</sub> = 2 × 3 = 6 phân tử &nbsp;⇒&nbsp; N<sub>nhẹ (¹⁴N/¹⁴N)</sub> = 96 − 6 = 90 phân tử</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm chứng qua bảo toàn tổng số mạch đơn: <code>96</code> phân tử ADN mạch đôi gồm <code>192</code> mạch đơn, trong đó có <code>6</code> mạch cũ <code>¹⁵N</code> (nằm ở <code>6</code> phân tử lai <code>¹⁵N/¹⁴N</code> tỷ trọng trung gian trên ống CsCl) và <code>192 − 6 = 186</code> mạch mới <code>¹⁴N</code> (<code>6</code> mạch đi kèm mạch <code>¹⁵N</code> và <code>180</code> mạch ghép đôi thành <code>180 ÷ 2 = 90</code> phân tử băng nhẹ <code>¹⁴N/¹⁴N</code>). <i>Bẫy cần tránh:</i> (1) Lấy <code>N<sub>tổng</sub> − a = 96 − 3 = 93</code> (quên rằng mỗi phân tử mẹ tách thành <b>2</b> mạch đơn đi vào <b>2</b> phân tử lai); (2) Nhầm với câu hỏi "có bao nhiêu phân tử có chứa <code>¹⁴N</code>" (cả <code>96</code> phân tử đều có chứa ít nhất 1 mạch <code>¹⁴N</code>!).</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "gen",
          topicId: 205,
          subExam: 1,
          sourceTag: "Chuyên KHTN",
          unit: "",
          acceptedAnswers: ["1/9"],
          placeholder: "Nhập phân số tối giản a/b...",
          promptHtml: `<p>Bệnh bạch tạng ở người do alen lặn <code>a</code> trên nhiễm sắc thể thường quy định (<code>A</code> da bình thường). Anh Tuấn có da bình thường nhưng có em trai ruột bị bạch tạng (bố mẹ anh Tuấn đều có da bình thường). Chị Hương cũng có da bình thường và có chị gái ruột bị bạch tạng (bố mẹ chị Hương đều có da bình thường). Tính xác suất (dạng phân số tối giản <code>a/b</code>) để đứa con đầu lòng của vợ chồng Anh Tuấn – Chị Hương bị mắc bệnh bạch tạng.</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi dạng kết quả:</b> Gen nằm trên NST thường: <code>A</code> (da bình thường) trội hoàn toàn so với <code>a</code> (bạch tạng, kiểu gen bệnh là <code>aa</code>). Phả hệ nhánh chồng: bố mẹ Tuấn đều bình thường (<code>A−</code>) nhưng sinh em trai Tuấn bị bạch tạng (<code>aa</code>), bản thân Tuấn bình thường (<code>A−</code>). Phả hệ nhánh vợ: bố mẹ Hương đều bình thường (<code>A−</code>) nhưng sinh chị gái Hương bị bạch tạng (<code>aa</code>), bản thân Hương bình thường (<code>A−</code>). Kết quả xuất dưới dạng phân số tối giản <code>a/b</code>.</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Bố mẹ bình thường sinh con <code>aa</code> thì chắc chắn cả bố và mẹ đều mang kiểu gen dị hợp <code>Aa × Aa</code> (tạo phân bố đời con <code>${FE("1", "4")}AA : ${FE("2", "4")}Aa : ${FE("1", "4")}aa</code>). Khi biết một người con có kiểu hình bình thường (đã loại trừ hoàn toàn biến cố <code>aa</code>), không gian mẫu thu hẹp còn <code>1 AA : 2 Aa</code> nên xác suất có điều kiện người đó mang kiểu gen dị hợp <code>Aa</code> là <code>${FE("2", "3")}</code>. Đứa con đầu lòng bị bạch tạng (<code>aa</code>) khi và chỉ khi cả Tuấn và Hương đều là <code>Aa</code> đồng thời cả hai cùng truyền giao tử <code>a</code>:</p><div class="math-block">P(con aa) = P(Tuấn = Aa) × P(Hương = Aa) × P(aa | Aa × Aa)</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Thay xác suất dị hợp có điều kiện <code>P(Aa | A−) = ${FE("2", "3")}</code> của từng người và xác suất sinh con <code>aa</code> từ cặp <code>Aa × Aa</code> bằng <code>${FE("1", "4")}</code>:</p><div class="math-block">P(con đầu lòng bạch tạng) = ${FE("2", "3")} × ${FE("2", "3")} × ${FE("1", "4")} = ${FE("4", "36")} = ${FE("1", "9")}</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm chứng độc lập bằng phương pháp tần số giao tử: Tuấn có phân bố kiểu gen <code>(${FE("1", "3")}AA : ${FE("2", "3")}Aa)</code> nên tạo tinh trùng mang alen <code>a</code> với xác suất <code>p<sub>a (Tuấn)</sub> = ${FE("2", "3")} × ${FE("1", "2")} = ${FE("1", "3")}</code>; tương tự Hương tạo trứng <code>a</code> với xác suất <code>p<sub>a (Hương)</sub> = ${FE("1", "3")}</code> ⇒ Xác suất hợp tử <code>aa</code> là <code>${FE("1", "3")} × ${FE("1", "3")} = <b>1/9</b></code> (khớp tuyệt đối!). <i>Bẫy cần tránh:</i> (1) Quên thu hẹp không gian mẫu cho người đã biết kiểu hình bình thường, lấy nhầm <code>P(Aa) = ${FE("2", "4")} = ${FE("1", "2")}</code> dẫn tới đáp số sai <code>1/16</code>; (2) Chỉ nhân <code>${FE("2", "3")} × ${FE("2", "3")} = 4/9</code> mà quên nhân thêm xác suất <code>${FE("1", "4")}</code> ở đời con.</p>`
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 5 (CẤP 2 — LỚP 8–9 CHUYÊN & QUỐC TẾ TRẺ): IJSO QUỐC TẾ & SJBO SINGAPORE
       ---------------------------------------------------------------------- */
    {
      id: "bio_exam_05",
      level: 2,
      sourceBadge: "IJSO Quốc Tế & SJBO Singapore",
      title: "Đề Thi Số 5 (Cấp 2): Olympiad Khoa Học Trẻ Quốc Tế IJSO & SJBO Singapore",
      subtitle: "Di truyền chéo phân biệt giới tính gà ZZ/ZW, thể ba đơn cà độc dược 2n+1, phả hệ gen trội trên X, chu trình Nitơ đất nông nghiệp, chạc chữ Y Okazaki, tương tác cộng gộp đa gen, hàm lượng ADN 4C và tháp sinh khối.",
      description: "Đậm chất tích hợp định lượng của IJSO & Singapore Junior Biology Olympiad: tương tác cộng gộp đa gen, liên kết giới tính, phả hệ và chu trình Nitơ – Cacbon.",
      durationMinutes: 60,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "gen",
          topicId: 204,
          subExam: 4,
          sourceTag: "IJSO Biology",
          promptHtml: `<p>Ở gà (con trống có cặp NST giới tính đồng giao tử <code>ZZ</code>, con mái dị giao tử <code>ZW</code>), alen trội <code>Zᴮ</code> quy định lông vằn trội hoàn toàn so với alen lặn <code>Zᵇ</code> quy định lông đen không vằn. Để ngay khi gà con vừa mới nở có thể <b>phân biệt chính xác 100% gà trống và gà mái chỉ bằng màu lông</b> (gà trống 100% lông vằn, gà mái 100% lông đen), nhà chọn giống phải chọn cặp bố mẹ nào sau đây?</p>`,
          options: [
            { key: "A", html: `Gà trống lông vằn thuần chủng (<code>ZᴮZᴮ</code>) × Gà mái lông đen (<code>ZᵇW</code>)` },
            { key: "B", html: `Gà trống lông đen (<code>ZᵇZᵇ</code>) × Gà mái lông vằn (<code>ZᴮW</code>)` },
            { key: "C", html: `Gà trống lông vằn dị hợp (<code>ZᴮZᵇ</code>) × Gà mái lông vằn (<code>ZᴮW</code>)` },
            { key: "D", html: `Gà trống lông vằn dị hợp (<code>ZᴮZᵇ</code>) × Gà mái lông đen (<code>ZᵇW</code>)` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Phân tích quy luật di truyền chéo trên hệ NST giới tính <code>ZZ / ZW</code> của lớp Chim:</b> Ngược với động vật có vú (<code>XX/XY</code>), ở gia cầm con trống là giới đồng giao tử (<code>ZZ</code>) còn con mái là giới dị giao tử (<code>ZW</code>, trong đó NST <code>W</code> không mang alen tương ứng). Để <code>100%</code> gà mái con (<code>Z_W</code>, nhận <code>W</code> từ mẹ và nhận <code>Z</code> từ bố) đều mang kiểu hình lặn lông đen (<code>ZᵇW</code>), gà bố bắt buộc chỉ được phép truyền giao tử <code>Zᵇ</code> (tức bố đồng hợp lặn <code>♂ ZᵇZᵇ</code>). Đồng thời để <code>100%</code> gà trống con (<code>ZZ</code>) mang lông vằn (<code>ZᴮZᵇ</code>), gà mẹ bắt buộc truyền giao tử <code>Zᴮ</code> (tức mẹ lông vằn <code>♀ ZᴮW</code>):</p><div class="math-block">P: ♂ ZᵇZᵇ (trống lông đen) × ♀ ZᴮW (mái lông vằn) &nbsp;⇒&nbsp; F₁: 50% ♂ ZᴮZᵇ (100% trống lông vằn) : 50% ♀ ZᵇW (100% mái lông đen)</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Phép lai thuận <code>♂ ZᴮZᴮ × ♀ ZᵇW</code> tạo đời con <code>50% ♂ ZᴮZᵇ</code> (trống lông vằn) và <code>50% ♀ ZᴮW</code> (mái cũng lông vằn) — cả 100% gà con mới nở đều có lông vằn giống hệt nhau, hoàn toàn không phân biệt được trống – mái!</li><li><b>Phương án B (ĐÚNG):</b> Thực hiện cơ chế <b>di truyền chéo (criss-cross / autosexing)</b> hoàn hảo: mẹ lông vằn truyền đặc điểm trội <code>Zᴮ</code> cho 100% con trống, bố lông đen truyền đặc điểm lặn <code>Zᵇ</code> lộ ngay ở 100% con mái <code>ZᵇW</code>, giúp các trại giống gà đẻ trứng công nghiệp tách gà mái ngay ngày đầu mới nở.</li><li><b>Phương án C (SAI):</b> Phép lai <code>♂ ZᴮZᵇ × ♀ ZᴮW</code> cho 100% gà trống lông vằn (<code>ZᴮZᴮ, ZᴮZᵇ</code>), nhưng ở gà mái lại phân tính <code>50% ZᴮW</code> (vằn) : <code>50% ZᵇW</code> (đen), khiến nhóm gà con lông vằn bị lẫn cả toàn bộ gà trống và một nửa số gà mái.</li><li><b>Phương án D (SAI):</b> Phép lai phân tích <code>♂ ZᴮZᵇ × ♀ ZᵇW</code> tạo ra tỉ lệ <code>1 lông vằn : 1 lông đen</code> ở <b>cả hai giới</b> (<code>♂: 1 ZᴮZᵇ : 1 ZᵇZᵇ</code>; <code>♀: 1 ZᴮW : 1 ZᵇW</code>), không mang lại bất kỳ dấu hiệu nhận biết giới tính nào.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "mol",
          topicId: 203,
          subExam: 1,
          sourceTag: "SJBO Singapore",
          promptHtml: `<p>Cà độc dược (<i>Datura stramonium</i>) có bộ nhiễm sắc thể lưỡng bội <code>2n = 24</code>. Người ta phát hiện các dạng đột biến thể ba đơn (<code>2n + 1</code>, có thêm 1 NST ở một cặp tương đồng nào đó) cho hình dạng quả gai khác nhau đặc trưng cho từng cặp NST. Theo lý thuyết, loài cà độc dược này có tối đa bao nhiêu dạng <b>thể ba đơn (<code>2n + 1 = 25</code>)</b> khác nhau về loại nhiễm sắc thể bị thừa?</p>`,
          options: [
            { key: "A", html: `<code>24</code> dạng` },
            { key: "B", html: `<code>25</code> dạng` },
            { key: "C", html: `<code>12</code> dạng` },
            { key: "D", html: `<code>6</code> dạng` }
          ],
          correctOption: "C",
          explanationHtml: `<p><b>Bước 1: Phân tích cấu trúc bộ nhiễm sắc thể tương đồng &amp; Tổ hợp đột biến lệch bội thể ba đơn:</b> Loài thực vật lưỡng tính cà độc dược có bộ NST lưỡng bội <code>2n = 24</code>, nghĩa là hệ gen trong nhân được tổ chức thành <code>n</code> cặp nhiễm sắc thể tương đồng khác nhau về hình thái và hệ gen mang trên đó. Một đột biến <b>thể ba đơn</b> (<i>primary simple trisomic</i>, ký hiệu <code>2n + 1</code>) xảy ra khi có <b>đúng <code>1</code> cặp NST tương đồng</b> mang <code>3</code> chiếc (thay vì <code>2</code> chiếc), còn <code>(n − 1)</code> cặp kia vẫn giữ nguyên <code>2</code> chiếc:</p><div class="math-block">Số cặp NST tương đồng: n = ${FE("2n", "2")} = ${FE("24", "2")} = 12 cặp &nbsp;⇒&nbsp; Số dạng thể ba đơn tối đa = C<sup>1</sup><sub>12</sub> = n = 12 dạng</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Giá trị <code>24</code> dạng nhầm lẫn tổng số chiếc NST <code>2n = 24</code> với số loại cặp NST tương đồng (hai chiếc trong cùng một cặp tương đồng thuộc cùng một loại NST, nên thừa chiếc nào của cặp số 1 cũng cho cùng dạng thể ba ở cặp số 1!).</li><li><b>Phương án B (SAI):</b> Giá trị <code>25</code> dạng lấy nhầm tổng số chiếc NST đếm được bên trong một tế bào đột biến thể ba (<code>2n + 1 = 24 + 1 = 25 NST</code>) làm số loại thể đột biến.</li><li><b>Phương án C (ĐÚNG):</b> Với <code>n = 12</code> cặp NST tương đồng đánh số từ cặp 1 đến cặp 12, có tối đa đúng <code>12</code> dạng thể ba đơn khác nhau — đây chính là thí nghiệm di truyền tế bào học kinh điển của Albert Blakeslee phát hiện 12 dạng hình thái quả gai đặc trưng trên cây <i>Datura stramonium</i>!</li><li><b>Phương án D (SAI):</b> Giá trị <code>6</code> dạng chia đôi sai thêm một lần nữa từ bộ đơn bội (<code>12 ÷ 2 = 6</code>) mà không có cơ sở tế bào học.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "gen",
          topicId: 205,
          subExam: 2,
          sourceTag: "Chuyên ĐHSP",
          promptHtml: `<p>Khi phân tích một phả hệ bệnh di truyền đơn gen hiếm gặp qua 4 thế hệ lớn, người ta ghi nhận một đặc điểm tuyệt đối: <b>tất cả con trai của mọi người đàn ông mắc bệnh đều hoàn toàn bình thường, nhưng 100% con gái của mọi người đàn ông mắc bệnh (khi lấy vợ bình thường không mang gen) đều biểu hiện bệnh</b>! Quy luật di truyền phù hợp nhất của bệnh này là:</p>`,
          options: [
            { key: "A", html: `Gen lặn nằm trên vùng không tương đồng của NST giới tính <code>X</code>` },
            { key: "B", html: `Gen trội nằm trên vùng không tương đồng của NST giới tính <code>X</code>` },
            { key: "C", html: `Gen nằm trên vùng không tương đồng của NST giới tính <code>Y</code>` },
            { key: "D", html: `Gen nằm trong ti thể (di truyền ngoài nhân theo dòng mẹ)` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Phân tích dấu ấn phân ly NST giới tính từ người bố mắc bệnh sang hai giới đời con:</b> Trong giảm phân tạo tinh trùng, người đàn ông luôn truyền NST <code>Y</code> cho <b>100% con trai</b> và truyền NST <code>X</code> duy nhất của mình cho <b>100% con gái</b>. Dữ kiện phả hệ cho hai manh mối quyết định: (1) Sự phân hóa tuyệt đối theo giới tính ở con của bố bệnh (<code>0%</code> con trai bị bệnh vs <code>100%</code> con gái bị bệnh) loại bỏ gen trên NST thường và khóa chặt gen nằm trên vùng không tương đồng của NST <code>X</code>; (2) Người vợ bình thường không mang gen bệnh chỉ truyền alen lành cho con gái, vậy mà nhận <code>1</code> NST <code>X</code> từ bố đã khiến 100% con gái phát bệnh ⇒ alen bệnh bắt buộc là <b>alen trội <code>Xᴬ</code></b>:</p><div class="math-block">P: ♂ XᴬY (bố bệnh) × ♀ XᵃXᵃ (mẹ lành không mang gen) &nbsp;⇒&nbsp; F₁: 100% ♀ XᴬXᵃ (gái bệnh) : 100% ♂ XᵃY (trai bình thường)</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Nếu bệnh do <b>gen lặn trên NST <code>X</code></b> (<code>Xᵃ</code>), phép lai giữa bố mắc bệnh (<code>XᵃY</code>) với mẹ bình thường không mang gen (<code>XᴬXᴬ</code>) sẽ sinh ra 100% con gái dị hợp <code>XᴬXᵃ</code> có <b>kiểu hình hoàn toàn bình thường</b> (chỉ mang gen ẩn) chứ không thể 100% biểu hiện bệnh!</li><li><b>Phương án B (ĐÚNG):</b> Gen trội nằm trên vùng không tương đồng của NST <code>X</code> giải thích trọn vẹn quy luật di truyền chéo một chiều từ bố mắc bệnh sang 100% con gái biểu hiện bệnh và 0% con trai mắc bệnh (điển hình trong y văn là bệnh còi xương kháng vitamin D giảm photphat máu hoặc hội chứng Rett/Incontinentia pigmenti).</li><li><b>Phương án C (SAI):</b> Gen nằm trên vùng không tương đồng của NST <code>Y</code> có quy luật di truyền thẳng <b>ngược lại hoàn toàn</b>: bố mắc bệnh (<code>XY<sup>bệnh</sup></code>) phải truyền bệnh cho <b>100% con trai</b> và <b>0% con gái</b>.</li><li><b>Phương án D (SAI):</b> Gen nằm trong ADN ti thể chỉ di truyền theo tế bào chất của trứng (dòng mẹ); khi người bố mắc bệnh lấy vợ khỏe mạnh, tinh trùng hầu như không đóng góp ti thể cho hợp tử nên <b>cả 100% con trai lẫn 100% con gái đều khỏe mạnh</b>!</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "eco",
          topicId: 206,
          subExam: 3,
          sourceTag: "IJSO Ecology",
          promptHtml: `<p>Xét chu trình chuyển hóa Nitơ trong đất nông nghiệp có sự tham gia của các nhóm vi sinh vật chuyên hóa. Xác định tính Đúng/Sai của mỗi mệnh đề sau:</p>`,
          statements: [
            { html: `Vi khuẩn cố định đạm cộng sinh <i>Rhizobium</i> trong nốt sần rễ cây họ Đậu có enzyme <i>nitrogenase</i> khử <code>N₂</code> khí quyển thành <code>NH₄⁺</code> nhưng enzyme này bị bất hoạt bởi oxy tự do nên cần <i>leghemoglobin</i> điều tiết nồng độ <code>O₂</code>.`, isTrue: true },
            { html: `Quá trình nitrat hóa (<code>NH₄⁺ → NO₂⁻ → NO₃⁻</code>) do các vi khuẩn <i>Nitrosomonas</i> và <i>Nitrobacter</i> thực hiện diễn ra mạnh nhất trong đất ngập úng yếm khí hoàn toàn.`, isTrue: false },
            { html: `Đất trồng bị bí chặt, ngập nước lâu ngày thiếu <code>O₂</code> sẽ kích hoạt vi khuẩn phản nitrat hóa biến đạm <code>NO₃⁻</code> thành khí <code>N₂</code> bay mất vào không khí làm nghèo đạm đất.`, isTrue: true },
            { html: `Thực vật bậc cao có thể trực tiếp hấp thụ khí <code>N₂</code> qua lỗ khí khổng của lá để tổng hợp axit amin mà không cần vi khuẩn cố định đạm.`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Các mắt xích oxi hóa – khử của chu trình Nitơ trong đất:</b> Khí <code>N₂</code> chiếm ~78% khí quyển nhưng có liên kết ba <code>N≡N</code> cực bền (<code>945 kJ/mol</code>) nên thực vật chỉ hấp thụ được đạm khoáng dưới hai dạng ion hòa tan ở rễ là <code>NH₄⁺</code> và <code>NO₃⁻</code>. Ba nhóm vi khuẩn chủ chốt điều khiển điều kiện oxy trái ngược nhau gồm: (1) <i>Cố định đạm</i> (<code>N₂ + 8H⁺ + 8e⁻ + 16ATP → 2NH₃ + H₂</code>, kị khí cục bộ cho enzyme <i>nitrogenase</i>); (2) <i>Nitrat hóa</i> (<code>NH₄⁺ → NO₂⁻ → NO₃⁻</code>, <b>hiếu khí bắt buộc</b>); (3) <i>Phản nitrat hóa</i> (<code>NO₃⁻ → NO₂⁻ → N₂O → N₂↑</code>, <b>kị khí</b>).</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Trung tâm sắt – molipđen của phức hệ enzyme <i>nitrogenase</i> trong thể vi khuẩn <i>Rhizobium</i> bị oxy phân tử phá hủy không thuận nghịch, nhưng bản thân vi khuẩn lại cần hô hấp hiếu khí để sinh ra <code>16 ATP</code> cho mỗi phân tử <code>N₂</code>; sắc tố hồng <i>leghemoglobin</i> trong nốt sần gắn chặt <code>O₂</code> với ái lực cực cao giúp giữ nồng độ <code>O₂</code> tự do ở mức vết an toàn mà vẫn vận chuyển đủ dòng <code>O₂</code> cho chuỗi hô hấp.</li><li><b>b) [SAI]:</b> Hai chi vi khuẩn <i>Nitrosomonas</i> (<code>2NH₄⁺ + 3O₂ → 2NO₂⁻ + 2H₂O + 4H⁺</code>) và <i>Nitrobacter</i> (<code>2NO₂⁻ + O₂ → 2NO₃⁻</code>) đều là vi sinh vật <b>hóa tự dưỡng hiếu khí bắt buộc</b> (dùng năng lượng oxi hóa đạm bởi <code>O₂</code> để cố định <code>CO₂</code>)! Do đó quá trình nitrat hóa chỉ diễn ra mạnh ở <b>đất tơi xốp thoáng khí</b> và bị đình chỉ hoàn toàn trong đất ngập úng yếm khí.</li><li><b>c) [ĐÚNG]:</b> Khi đất bị nén chặt hoặc ngập úng kéo dài cạn kiệt <code>O₂</code>, các vi khuẩn phản nitrat hóa kị khí tùy nghi (như <i>Pseudomonas denitrificans</i>) chuyển sang hô hấp kị khí sử dụng <code>NO₃⁻</code> làm chất nhận electron cuối cùng thay cho <code>O₂</code>, khử <code>NO₃⁻</code> thành khí <code>N₂</code> thất thoát vào khí quyển (vì vậy nông nghiệp luôn phải xới đất thoáng khí chống mất đạm!).</li><li><b>d) [SAI]:</b> Không có bất kỳ loài sinh vật nhân thực (thực vật bậc cao) nào có hệ gen <i>nif</i> mã hóa enzyme <i>nitrogenase</i>; khí <code>N₂</code> ra vào khí khổng lá hoàn toàn trơ về mặt hóa sinh và không thể được lá đồng hóa thành axit amin.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "mol",
          topicId: 202,
          subExam: 2,
          sourceTag: "SJBO Molecular",
          promptHtml: `<p>Xét chạc ba tái bản ADN ở sinh vật nhân sơ và nhân thực. Xác định tính Đúng/Sai của mỗi mệnh đề sau:</p>`,
          statements: [
            { html: `Vì mọi enzyme ADN polymerase đã biết đều chỉ có thể gắn nucleotide mới vào nhóm <code>3'-OH</code> tự do, nên trên cả mạch dẫn đầu lẫn các đoạn Okazaki của mạch ra chậm, mạch ADN mới đều được kéo dài theo chiều <code>5' → 3'</code>.`, isTrue: true },
            { html: `Mỗi đoạn Okazaki trên mạch ra chậm đều cần một đoạn mồi ARN ngắn do enzyme <i>primase</i> tổng hợp để cung cấp đầu <code>3'-OH</code> khởi đầu.`, isTrue: true },
            { html: `Enzyme <i>ADN ligase</i> có chức năng tháo xoắn và cắt đứt các liên kết hiđro giữa hai mạch đơn phía trước chạc chữ Y.`, isTrue: false },
            { html: `Trên một phân tử ADN vòng vùng nhân của vi khuẩn <i>E. coli</i> có rất nhiều điểm khởi đầu sao chép (<code>ori</code>) hoạt động cùng lúc giống như nhiễm sắc thể nhân thực.`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Phân công bộ máy enzyme tại chạc chữ Y tái bản ADN:</b> Phản ứng trùng hợp ADN dựa trên sự tấn công ái nhân của nhóm <code>3'-OH</code> ở đầu mồi vào nguyên tử photpho <code>α</code> của dNTP đi vào (giải phóng pyrophosphate <code>PPᵢ</code>), áp đặt hai quy tắc hóa sinh bất biến cho mọi ADN polymerase: (1) Chỉ kéo dài mạch mới theo chiều <b><code>5' → 3'</code></b>; (2) Không thể tự khởi đầu mạch mới nếu chưa có đầu <code>3'-OH</code> tự do. Do hai mạch khuôn ADN đối song song (<code>3'→5'</code> và <code>5'→3'</code>), một mạch mới (<i>leading strand</i>) được tổng hợp liên tục cùng chiều mở chạc, còn mạch kia (<i>lagging strand</i>) được tổng hợp gián đoạn từng đoạn Okazaki ngược chiều mở chạc.</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Tuy mạch ra chậm phát triển tổng thể theo hướng ngược với chiều tiến của chạc chữ Y, nhưng bản thân <b>từng đoạn Okazaki riêng lẻ</b> trên mạch ra chậm cũng như mạch dẫn đầu đều được ADN polymerase kéo dài nghiêm ngặt theo chiều hóa học duy nhất là <b><code>5' → 3'</code></b> (bổ sung với đoạn khuôn đọc theo chiều <code>3' → 5'</code>).</li><li><b>b) [ĐÚNG]:</b> Vì trên mạch ra chậm chạc chữ Y liên tục mở thêm các đoạn khuôn mới ở phía sau đầu <code>5'</code> của đoạn Okazaki trước đó, enzyme <i>primase</i> (một ARN polymerase phụ thuộc ADN có khả năng đặt nucleotide đầu tiên không cần mồi) phải tổng hợp mới một đoạn mồi ARN ngắn (<code>~8–12 nu</code>) cho mỗi đoạn Okazaki để tạo đầu <code>3'-OH</code> cho ADN polymerase III (ở nhân sơ) hoặc Pol δ (ở nhân thực) kéo dài.</li><li><b>c) [SAI]:</b> Chức năng bám vào chạc chữ Y tiêu thụ ATP để tháo xoắn và tách đứt các liên kết hiđro giữa hai mạch khuôn thuộc về enzyme <b><i>ADN helicase</i></b> (cùng <i>topoisomerase / gyrase</i> giải tỏa siêu xoắn phía trước)! Trong khi đó, chức năng thực sự của enzyme <b><i>ADN ligase</i></b> là xúc tác hình thành liên kết cộng hóa trị photphođieste nối kín khe hở (<i>nick</i>) giữa đầu <code>3'-OH</code> và đầu <code>5'-P</code> của các đoạn Okazaki sau khi mồi ARN đã được thay bằng ADN.</li><li><b>d) [SAI]:</b> Phân tử ADN vòng vùng nhân của vi khuẩn <i>E. coli</i> (<code>~4.6 triệu bp</code>) chỉ cấu thành <b><code>1</code> đơn vị tái bản duy nhất (1 replicon) với đúng <code>1</code> điểm khởi đầu sao chép <code>oriC</code></b> (từ đó tách ra 2 chạc chữ Y chạy ngược chiều gặp nhau tại vùng kết thúc <code>ter</code>); ngược lại chỉ các nhiễm sắc thể mạch thẳng kích thước khổng lồ của <b>sinh vật nhân thực</b> mới có hàng trăm đến hàng chục nghìn điểm <code>ori</code> hoạt động song song để rút ngắn thời gian pha <code>S</code>.</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "gen",
          topicId: 204,
          subExam: 3,
          sourceTag: "SJBO Singapore",
          unit: "g",
          acceptedAnswers: ["110"],
          tolerance: {"value":110,"relTol":0.005,"absTol":0.2},
          placeholder: "Nhập khối lượng quả của cây AabbDd (gam)...",
          promptHtml: `<p>Ở một giống cà chua, khối lượng quả do 3 cặp gen không alen <code>(A,a)</code>, <code>(B,b)</code>, <code>(D,d)</code> phân ly độc lập tác động theo kiểu <b>cộng gộp</b> quy định: cây đồng hợp lặn <code>aabbdd</code> cho quả nhẹ nhất nặng <code>80 g</code>, cây đồng hợp trội <code>AABBDD</code> cho quả nặng nhất đạt <code>170 g</code>, và mỗi alen trội (bất kể thuộc locus nào) đều làm khối lượng quả tăng thêm một lượng bằng nhau. Tính khối lượng quả (theo đơn vị gam) của cây có kiểu gen <code>AabbDd</code>.</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đơn vị:</b> Tính trạng khối lượng quả do <code>n = 3</code> cặp gen phân ly độc lập tương tác cộng gộp quy định (tối đa <code>2n = 6</code> alen trội trong một kiểu gen lưỡng bội). Kiểu gen <code>aabbdd</code> (<code>0</code> alen trội) có khối lượng nền <code>M<sub>min</sub> = 80 g</code>; kiểu gen <code>AABBDD</code> (<code>6</code> alen trội) có khối lượng cực đại <code>M<sub>max</sub> = 170 g</code>. Kiểu gen cần tính <code>AabbDd</code> chứa đúng <code>k = 2</code> alen trội (<code>A</code> và <code>D</code>). Các số liệu đã đồng nhất đơn vị <code>g</code> (gam).</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Trong di truyền đa gen cộng gộp (<i>polygenic additive inheritance</i>), mỗi alen trội đóng góp một hiệu ứng định lượng như nhau <code>Δm</code> vào giá trị kiểu hình nền <code>M<sub>min</sub></code>:</p><div class="math-block">Δm = ${FE("M<sub>max</sub> − M<sub>min</sub>", "2n")} &nbsp;;&nbsp; M(k) = M<sub>min</sub> + k × Δm</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Tính độ tăng khối lượng <code>Δm</code> của mỗi alen trội rồi thay <code>k = 2</code> cho cây <code>AabbDd</code>:</p><div class="math-block">Δm = ${FE("170 − 80", "6")} = ${FE("90", "6")} = 15 g/alen trội &nbsp;⇒&nbsp; M(AabbDd) = 80 + 2 × 15 = 80 + 30 = 110 g</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm tra dãy bậc thang kiểu hình từ <code>k = 0</code> đến <code>k = 6</code> alen trội: <code>80 g, 95 g, 110 g, 125 g, 140 g, 155 g, 170 g</code> (7 mức khối lượng tương ứng phân bố nhị thức hệ số Pascal <code>1:6:15:20:15:6:1</code> ở <code>F₂</code>, khớp hai đầu mút <code>80 g</code> và <code>170 g</code>). <i>Bẫy cần tránh:</i> (1) Chia hiệu <code>90 g</code> cho <code>3</code> cặp gen thay vì <code>6</code> alen trội (tính nhầm <code>Δm = 30 g</code> ra <code>140 g</code>); (2) Đếm nhầm số chữ cái viết hoa trong <code>AabbDd</code> thành <code>3</code> alen trội (ra <code>125 g</code>).</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "cell",
          topicId: 201,
          subExam: 2,
          sourceTag: "IJSO Theoretical",
          unit: "pg",
          acceptedAnswers: ["6.4","6.40"],
          tolerance: {"value":6.4,"relTol":0.008,"absTol":0.05},
          placeholder: "Nhập hàm lượng ADN nhân ở kỳ giữa I (pg)...",
          promptHtml: `<p>Đo hàm lượng ADN trong nhân của một tinh trùng trưởng thành (giao tử đơn bội <code>n</code>) ở một loài thú thu được giá trị <code>1.6 pg</code> (picogam; bỏ qua lượng nhỏ ADN ti thể). Tính hàm lượng ADN trong nhân của một tinh bào bậc 1 của loài này khi đang ở <b>kỳ giữa của giảm phân I</b> (theo đơn vị pg).</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đơn vị:</b> Tinh trùng trưởng thành là giao tử đơn bội chứa <code>n</code> NST đơn, tương ứng mức hàm lượng ADN đơn bội chuẩn là <code>1C = 1.6 pg</code> (với <code>1 pg = 10⁻¹² g</code>). Tế bào cần xác định là tinh bào bậc 1 đang ở <b>kỳ giữa giảm phân I</b>, cùng đơn vị <code>pg</code>.</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Biến thiên hàm lượng ADN nhân (giá trị <code>C</code>) qua chu kỳ tế bào và giảm phân: tế bào sinh dưỡng hoặc tinh nguyên bào ở pha <code>G₁</code> mang bộ NST lưỡng bội chưa nhân đôi (<code>2n</code> NST đơn) có hàm lượng <code>2C</code>. Trước khi bước vào giảm phân I, tế bào trải qua pha <code>S</code> nhân đôi toàn bộ ADN nhân tạo thành <code>2n</code> NST kép (gồm <code>4n</code> sợi cromatit), nâng hàm lượng ADN ở kỳ đầu I và kỳ giữa I lên gấp bốn lần giao tử:</p><div class="math-block">m<sub>ADN (G₁)</sub> = 2C &nbsp;—(nhân đôi pha S)→&nbsp; m<sub>ADN (Kỳ giữa I)</sub> = 4C = 4 × m<sub>ADN (tinh trùng)</sub></div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Thay <code>1C = 1.6 pg</code> vào biểu thức hàm lượng ADN của tinh bào bậc 1 ở kỳ giữa I:</p><div class="math-block">m<sub>ADN (G₁)</sub> = 2 × 1.6 = 3.2 pg &nbsp;⇒&nbsp; m<sub>ADN (Kỳ giữa I)</sub> = 2 × 3.2 = 4 × 1.6 = 6.4 pg</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Truy ngược quá trình chia đôi qua hai lần phân bào giảm phân: từ tinh bào bậc 1 ở kỳ giữa I (<code>4C = 6.4 pg</code>) → kết thúc giảm phân I tạo 2 tinh bào bậc 2 (mỗi tế bào có <code>n</code> NST kép, <code>2C = 6.4 ÷ 2 = 3.2 pg</code>) → kết thúc giảm phân II tạo 4 tinh tử/tinh trùng (mỗi giao tử có <code>n</code> NST đơn, <code>1C = 3.2 ÷ 2 = 1.6 pg</code>, khớp chính xác đề gốc!). <i>Bẫy cần tránh:</i> (1) Quên pha <code>S</code> nhân đôi ADN trước giảm phân I nên trả lời nhầm mức lưỡng bội <code>2C = 3.2 pg</code>; (2) Nhân đôi thêm một lần thừa thành <code>8C = 12.8 pg</code>.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "eco",
          topicId: 206,
          subExam: 2,
          sourceTag: "IJSO Quantitative",
          unit: "kg",
          acceptedAnswers: ["1.8","1.80"],
          tolerance: {"value":1.8,"relTol":0.008,"absTol":0.02},
          placeholder: "Nhập khối lượng cá quả tăng thêm (kg)...",
          promptHtml: `<p>Trong một ao nuôi thủy sản có chuỗi thức ăn: <code>Tảo lục → Rận nước → Cá mương → Cá quả</code>. Biết năng lượng tích lũy trong <code>1 g</code> sinh khối tươi của Tảo lục là <code>1.0 kcal</code>, còn trong <code>1 g</code> sinh khối tươi của Cá quả là <code>2.0 kcal</code>; hiệu suất sinh thái truyền năng lượng qua mỗi bậc dinh dưỡng kế tiếp nhau đều bằng <code>10%</code> (tức từ Tảo → Rận nước là 10%, Rận nước → Cá mương là 10%, Cá mương → Cá quả là 10%). Khi quần thể Tảo lục tích lũy được <code>3600 kg</code> sinh khối tươi làm nguồn thức ăn cho chuỗi này, sinh khối tươi của đàn <b>Cá quả</b> có thể tăng thêm tối đa bao nhiêu kilôgam?</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đơn vị:</b> Chuỗi thức ăn gồm <code>4</code> bậc dinh dưỡng (ứng với <code>3</code> bước chuyển bậc năng lượng liên tiếp): Bậc 1 (Tảo lục) → Bậc 2 (Rận nước) → Bậc 3 (Cá mương) → Bậc 4 (Cá quả). Sinh khối tươi bậc 1 là <code>M₁ = 3600 kg</code>; quy đổi mật độ năng lượng về cùng đơn vị <code>kcal/kg</code> (biết <code>1 kg = 1000 g</code>): <code>e₁ = 1.0 kcal/g = 1000 kcal/kg</code> (Tảo lục) và <code>e₄ = 2.0 kcal/g = 2000 kcal/kg</code> (Cá quả). Hiệu suất sinh thái mỗi bước chuyển bậc là <code>η = 10% = 0.10</code>.</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Hiệu suất sinh thái <code>η</code> là tỉ lệ bảo toàn <b>năng lượng đồng hóa</b> giữa hai bậc dinh dưỡng kế tiếp (chứ không áp trực tiếp lên khối lượng tươi khi hàm lượng nước và lipid/protein của hai loài khác nhau!). Vì vậy ta phải quy đổi sinh khối Tảo lục ra năng lượng <code>E₁</code>, truyền qua <code>3</code> bước hiệu suất để tìm <code>E₄</code> rồi chia cho mật độ năng lượng <code>e₄</code> của Cá quả:</p><div class="math-block">E₁ = M₁ × e₁ &nbsp;;&nbsp; E₄ = E₁ × η³ &nbsp;⇒&nbsp; M₄ = ${FE("E₄", "e₄")} = M₁ × ${FE("e₁", "e₄")} × η³</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Thực hiện tuần tự từ năng lượng Tảo lục sang năng lượng Cá quả rồi quy ra kilôgam sinh khối tươi:</p><div class="math-block">E₁ = 3600 × 1000 = 3.6 × 10⁶ kcal &nbsp;⇒&nbsp; E₄ = 3.6 × 10⁶ × (0.10)³ = 3.6 × 10⁶ × 0.001 = 3600 kcal</div><div class="math-block">M₄ = ${FE("3600 kcal", "2000 kcal/kg")} = 1.8 kg</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Thử lại từ cuối lên đầu: <code>1.8 kg = 1800 g</code> Cá quả tích trữ <code>1800 × 2.0 = 3600 kcal</code> → Cá mương cần có <code>36 000 kcal</code> → Rận nước cần có <code>360 000 kcal</code> → Tảo lục cần có <code>3 600 000 kcal</code>, tương ứng <code>3 600 000 ÷ 1.0 = 3 600 000 g = 3600 kg</code> Tảo lục (khớp 100%!). <i>Bẫy cần tránh:</i> (1) Quên tỉ số mật độ năng lượng <code>2.0 ÷ 1.0 = 2</code>, lấy thẳng <code>3600 kg × 0.10³ = 3.6 kg</code> (sai gấp đôi!); (2) Thấy chuỗi có <code>4</code> loài liền lấy lũy thừa <code>0.10⁴</code> thay vì <code>3</code> bước chuyển bậc <code>0.10³</code> (dẫn tới đáp số sai <code>0.18 kg</code>).</p>`
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 6 (CẤP 2 — LỚP 8–9 CHUYÊN & QUỐC TẾ TRẺ): EOES CHÂU ÂU • UTORONTO NBC • VSEROS JR
       ---------------------------------------------------------------------- */
    {
      id: "bio_exam_06",
      level: 2,
      sourceBadge: "EOES Châu Âu • UToronto NBC • Vseros Jr",
      title: "Đề Thi Số 6 (Cấp 2): Thực Nghiệm Châu Âu EOES, UToronto NBC & All-Russian Jr",
      subtitle: "Bất đối xứng sinh tinh – sinh trứng, lai phân tích thể ba đơn AAa, tương tác gen 9:6:1, cắt nối exon–intron, phú dưỡng hóa hồ ngọt, khí kế Potometer, di truyền nhóm máu ABO–Rh và phả hệ liên kết giới tính X.",
      description: "Mô phỏng phong cách thực nghiệm liên môn của EOES Châu Âu, University of Toronto NBC (Canada) và Vseros Khối 8–9 (Nga): phủ trọn 8 chuyên đề Cấp 2 với trọng tâm khí kế Potometer và di truyền – miễn dịch nhóm máu ABO–Rh.",
      durationMinutes: 60,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "cell",
          topicId: 201,
          subExam: 4,
          sourceTag: "Vseros Jr & Chuyên Sinh",
          promptHtml: `<p>Ở một loài thú lưỡng bội có bộ nhiễm sắc thể <code>2n = 16</code>, xét đồng thời <code>1</code> tinh bào bậc 1 và <code>1</code> noãn bào bậc 1 đều tiến hành giảm phân bình thường không xảy ra đột biến. Tổng số <b>giao tử hữu thụ</b> (tinh trùng và trứng có khả năng tham gia thụ tinh) được tạo ra và tổng số <b>nhiễm sắc thể đơn bị tiêu biến cùng các thể cực (thể định hướng)</b> lần lượt là:</p>`,
          options: [
            { key: "A", html: `<code>8</code> giao tử hữu thụ và <code>0</code> NST đơn bị tiêu biến.` },
            { key: "B", html: `<code>5</code> giao tử hữu thụ và <code>24</code> NST đơn bị tiêu biến ở các thể cực.` },
            { key: "C", html: `<code>5</code> giao tử hữu thụ và <code>48</code> NST đơn bị tiêu biến ở các thể cực.` },
            { key: "D", html: `<code>2</code> giao tử hữu thụ và <code>24</code> NST đơn bị tiêu biến ở các thể cực.` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Phân tích sự phân chia tế bào chất bất đối xứng giữa sinh tinh và sinh trứng ở động vật có vú:</b> Với bộ NST lưỡng bội <code>2n = 16</code>, bộ đơn bội trong mỗi tế bào con sau kết thúc giảm phân II là <code>n = 8</code> NST đơn. Tuy cả tinh bào bậc 1 lẫn noãn bào bậc 1 đều tạo ra <code>4</code> tế bào đơn bội sau 2 lần phân bào, nhưng số phận sinh học khác hẳn nhau: <code>1</code> tinh bào bậc 1 chia đều bào tương tạo <b><code>4</code> tinh trùng hữu thụ</b>; ngược lại <code>1</code> noãn bào bậc 1 dồn gần như toàn bộ bào tương và noãn hoàng cho <b><code>1</code> tế bào trứng duy nhất</b>, đồng thời tống xuất <b><code>3</code> thể cực nhỏ</b> (<code>n = 8</code> NST đơn/thể cực) bị thoái hóa tiêu biến:</p><div class="math-block">Số giao tử hữu thụ = 4 (tinh trùng) + 1 (trứng) = 5 giao tử &nbsp;|&nbsp; NST tiêu biến ở 3 thể cực = 3 × n = 3 × 8 = 24 NST đơn</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Đánh đồng sinh trứng với sinh tinh (tưởng <code>1</code> noãn bào bậc 1 cũng tạo ra <code>4</code> trứng hữu thụ thành <code>4 + 4 = 8</code> giao tử), bỏ quên cơ chế tập trung dinh dưỡng tạo thể cực ở giới cái.</li><li><b>Phương án B (ĐÚNG):</b> Tính chính xác tổng <code>4 + 1 = 5</code> giao tử hữu thụ và số NST đơn nằm trong <code>3</code> thể cực đơn bội bị tiêu biến là <code>3 × 8 = 24</code> NST đơn.</li><li><b>Phương án C (SAI):</b> Tính đúng <code>5</code> giao tử và <code>3</code> thể cực nhưng nhân nhầm mỗi thể cực với bộ lưỡng bội <code>2n = 16</code> (<code>3 × 16 = 48</code>) thay vì bộ đơn bội <code>n = 8</code>.</li><li><b>Phương án D (SAI):</b> Nhầm lẫn rằng <code>1</code> tinh bào bậc 1 chỉ tạo <code>1</code> tinh trùng (<code>1 + 1 = 2</code> giao tử).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "mol",
          topicId: 203,
          subExam: 3,
          sourceTag: "All-Russian Vseros Gr.9",
          promptHtml: `<p>Ở cà chua lưỡng bội (<code>2n = 24</code>), alen <code>A</code> quy định quả đỏ trội hoàn toàn so với alen <code>a</code> quy định quả vàng. Đem cây cà chua đột biến <b>thể ba đơn</b> có kiểu gen <code>AAa</code> (<code>2n + 1 = 25</code>, dùng làm cây mẹ) lai phân tích với cây cà chua lưỡng bội quả vàng bình thường <code>aa</code> (<code>2n = 24</code>, dùng làm cây bố). Biết ở cây mẹ thể ba, các loại giao tử cái đơn bội (<code>n</code>) và lệch bội (<code>n + 1</code>) đều sống sót và thụ tinh với xác suất ngang nhau. Tỉ lệ kiểu hình đời con thu được theo lý thuyết là:</p>`,
          options: [
            { key: "A", html: `<code>3 cây quả đỏ : 1 cây quả vàng</code>` },
            { key: "B", html: `<code>2 cây quả đỏ : 1 cây quả vàng</code>` },
            { key: "C", html: `<code>5 cây quả đỏ : 1 cây quả vàng</code>` },
            { key: "D", html: `<code>11 cây quả đỏ : 1 cây quả vàng</code>` }
          ],
          correctOption: "C",
          explanationHtml: `<p><b>Bước 1: Phân tích quy tắc tam giác giảm phân của cơ thể lệch bội thể ba đơn <code>AAa</code>:</b> Tại kỳ sau giảm phân I của cây mẹ thể ba <code>A₁A₂a</code>, ba chiếc NST tương đồng phân ly ngẫu nhiên theo kiểu <code>2 chiếc về một cực : 1 chiếc về cực đối diện</code> với <code>3</code> cách chia đồng khả năng: <code>(A₁A₂ | a)</code>, <code>(A₁a | A₂)</code> và <code>(A₂a | A₁)</code>, tạo ra <code>6</code> phần giao tử cái gồm <code>1 AA : 2 Aa : 2 A : 1 a</code>. Trong khi đó cây bố lưỡng bội <code>aa</code> chỉ tạo <code>100%</code> hạt phấn bình thường <code>a</code>:</p><div class="math-block">Giao tử ♀ AAa: (${FE("1", "6")}AA : ${FE("2", "6")}Aa : ${FE("2", "6")}A : ${FE("1", "6")}a) × ♂ (100% a) &nbsp;⇒&nbsp; F<sub>a</sub>: [${FE("1", "6")}AAa + ${FE("2", "6")}Aaa + ${FE("2", "6")}Aa] (5/6 đỏ) : ${FE("1", "6")}aa (1/6 vàng)</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Tỉ lệ <code>3 đỏ : 1 vàng</code> là kết quả tự thụ phấn của cây lưỡng bội dị hợp <code>Aa × Aa</code>, không phải lai phân tích thể ba <code>AAa × aa</code>.</li><li><b>Phương án B (SAI):</b> Tỉ lệ <code>2 đỏ : 1 vàng</code> chỉ xảy ra nếu <code>AAa</code> được dùng làm <b>cây bố</b> trong trường hợp các hạt phấn lệch bội <code>(n + 1)</code> (tức <code>AA</code> và <code>Aa</code>) bị bất thụ không nảy mầm ống phấn được (khi đó chỉ còn giao tử đơn bội <code>2 A : 1 a</code> thụ tinh); nhưng đề bài đã nêu rõ <code>AAa</code> làm cây mẹ và mọi giao tử cái <code>n</code> lẫn <code>n + 1</code> đều thụ tinh bình thường!</li><li><b>Phương án C (ĐÚNG):</b> Trong <code>6</code> phần tổ hợp đời con, chỉ có duy nhất <code>1</code> phần nhận giao tử đơn bội <code>a</code> từ mẹ kết hợp <code>a</code> từ bố tạo <code>aa</code> (quả vàng), còn cả <code>5</code> phần còn lại đều chứa ít nhất <code>1</code> alen trội <code>A</code> cho quả đỏ ⇒ tỉ lệ chính xác là <code>5 cây quả đỏ : 1 cây quả vàng</code>.</li><li><b>Phương án D (SAI):</b> Tỉ lệ <code>11 đỏ : 1 vàng</code> là kết quả của phép lai <code>AAa × Aaa</code> (tích giao tử <code>1/6 a × 2/6 a = 1/18</code> hoặc tứ bội <code>AAaa × aaaa → 5:1</code>, <code>AAaa × Aaaa → 11:1</code>), không phải <code>AAa × aa</code>!</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "gen",
          topicId: 204,
          subExam: 2,
          sourceTag: "UToronto NBC & Chuyên Sinh",
          promptHtml: `<p>Ở bí ngô, hình dạng quả do hai cặp gen không alen <code>(A, a)</code> và <code>(B, b)</code> phân ly độc lập tương tác bổ trợ quy định: kiểu gen có đồng thời cả hai loại alen trội (<code>A−B−</code>) cho <b>quả dẹt</b>; kiểu gen chỉ có một trong hai loại alen trội (<code>A−bb</code> hoặc <code>aaB−</code>) đều cho <b>quả tròn</b>; kiểu gen đồng hợp lặn <code>aabb</code> cho <b>quả dài</b>. Đem giao phấn hai dòng bí ngô <b>quả tròn thuần chủng có kiểu gen khác nhau</b> thu được <code>F₁</code>, sau đó cho cây <code>F₁</code> lai phân tích với cây quả dài (<code>aabb</code>). Tỉ lệ kiểu hình ở đời con lai phân tích <code>F<sub>a</sub></code> là:</p>`,
          options: [
            { key: "A", html: `<code>1 quả dẹt : 1 quả tròn : 1 quả dài</code>` },
            { key: "B", html: `<code>1 quả dẹt : 2 quả tròn : 1 quả dài</code>` },
            { key: "C", html: `<code>9 quả dẹt : 6 quả tròn : 1 quả dài</code>` },
            { key: "D", html: `<code>1 quả tròn : 1 quả dài</code>` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Xác định kiểu gen hai dòng bố mẹ thuần chủng &amp; Lập sơ đồ lai phân tích <code>F₁</code>:</b> Trong quy luật tương tác bổ trợ kiểu <code>9 : 6 : 1</code>, các cây bí quả tròn mang một trong hai nhóm kiểu gen <code>A−bb</code> hoặc <code>aaB−</code>. Do đó chỉ tồn tại đúng <b>hai dòng quả tròn thuần chủng có kiểu gen khác nhau</b> là <code>AAbb</code> và <code>aaBB</code>. Khi giao phấn hai dòng này với nhau, <code>100%</code> đời con <code>F₁</code> tái lập đủ hai alen trội mang kiểu gen dị hợp kép <code>AaBb</code> (cho 100% quả dẹt). Đem <code>F₁ (AaBb)</code> lai phân tích với cây quả dài (<code>aabb</code>):</p><div class="math-block">P: AAbb (tròn) × aaBB (tròn) → F₁: 100% AaBb (dẹt) &nbsp;⇒&nbsp; F₁ × aabb → ${FE("1", "4")}AaBb (dẹt) : [${FE("1", "4")}Aabb + ${FE("1", "4")}aaBb] (2/4 tròn) : ${FE("1", "4")}aabb (dài)</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Tỉ lệ <code>1 : 1 : 1</code> (tổng 3 phần lẻ) vi phạm quy luật phân ly độc lập tạo <code>4</code> loại giao tử ngang nhau <code>${FE("1", "4")}AB : ${FE("1", "4")}Ab : ${FE("1", "4")}aB : ${FE("1", "4")}ab</code> từ cơ thể dị hợp hai cặp gen <code>AaBb</code>; thí sinh chọn A do quên cộng gộp hai lớp kiểu gen <code>Aabb</code> và <code>aaBb</code> cùng biểu hiện quả tròn thành <code>2</code> phần!</li><li><b>Phương án B (ĐÚNG):</b> Hai tổ hợp <code>${FE("1", "4")}Aabb</code> và <code>${FE("1", "4")}aaBb</code> đều chỉ mang một loại alen trội nên cùng cho quả tròn (tổng <code>${FE("2", "4")}</code>), đứng cạnh <code>${FE("1", "4")}AaBb</code> (quả dẹt) và <code>${FE("1", "4")}aabb</code> (quả dài), tạo tỉ lệ đặc trưng <code>1 quả dẹt : 2 quả tròn : 1 quả dài</code>.</li><li><b>Phương án C (SAI):</b> Tỉ lệ <code>9 quả dẹt : 6 quả tròn : 1 quả dài</code> là kết quả khi cho <code>F₁</code> <b>tự thụ phấn / giao phấn với nhau (<code>AaBb × AaBb</code>)</b> chứ không phải lai phân tích với <code>aabb</code>.</li><li><b>Phương án D (SAI):</b> Tỉ lệ <code>1 quả tròn : 1 quả dài</code> chỉ xuất hiện khi đem cây quả tròn dị hợp 1 cặp gen (<code>Aabb</code> hoặc <code>aaBb</code>) lai phân tích với <code>aabb</code>, không phải cây <code>F₁ (AaBb)</code>.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "mol",
          topicId: 202,
          subExam: 4,
          sourceTag: "UToronto NBC Molecular",
          promptHtml: `<p>So sánh cấu trúc gen, quá trình chế biến <code>tiền-mARN</code> và cơ chế dịch mã giữa tế bào sinh vật nhân thực (động vật có vú) với tế bào sinh vật nhân sơ (vi khuẩn <i>E. coli</i>). Xác định tính Đúng/Sai của mỗi nhận định sau:</p>`,
          statements: [
            { html: `Ở tế bào nhân thực, phân tử <code>mARN</code> trưởng thành rời nhân ra tế bào chất có chiều dài vùng mã hóa ngắn hơn chiều dài vùng mã hóa trên gen ADN ban đầu vì các đoạn <code>intron</code> đã bị cắt bỏ.`, isTrue: true },
            { html: `Ở tế bào nhân thực, ngay khi enzyme <i>ARN polymerase II</i> vừa phiên mã được một nửa phân tử <code>tiền-mARN</code> trong nhân, các ribosome đã lập tức bám vào đầu <code>5'</code> để thực hiện dịch mã đồng thời giống hệt ở vi khuẩn <i>E. coli</i>.`, isTrue: false },
            { html: `Nhờ cơ chế <b>cắt nối thay thế (<i>alternative splicing</i>)</b> tổ hợp các đoạn <code>exon</code> theo những cách khác nhau ở các mô khác nhau, một gen cấu trúc duy nhất ở người có thể mã hóa cho nhiều biến thể chuỗi pôlipeptit khác nhau.`, isTrue: true },
            { html: `Đột biến điểm xảy ra tại trình tự ranh giới cắt nối giữa một <code>intron</code> và một <code>exon</code> luôn là đột biến trung tính hoàn toàn vô hại vì bản thân <code>intron</code> không quy định axit amin.`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Khác biệt không gian – thời gian biểu hiện gen Nhân sơ vs. Nhân thực:</b> Ở vi khuẩn nhân sơ, vùng mã hóa của gen là liên tục (không có intron) và không có màng nhân ngăn cách nên ribosome bám ngay vào đầu <code>5'</code> của mARN đang tổng hợp để <b>phiên mã – dịch mã đồng thời</b>. Ngược lại ở sinh vật nhân thực, gen phân mảnh xen kẽ các đoạn mã hóa (<code>exon</code>) với các đoạn không mã hóa (<code>intron</code>), buộc bản phiên mã sơ khai phải hoàn tất 3 bước chế biến bên trong nhân trước khi xuất qua lỗ màng nhân ra bào tương gặp ribosome:</p><div class="math-block">Tiền-mARN (Exon + Intron) —[Gắn mũ 5'-m⁷G + Đuôi 3' poly-A + Cắt Intron nối Exon tại Spliceosome]→ mARN trưởng thành</div><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Do phức hợp <i>spliceosome</i> cắt bỏ toàn bộ các đoạn <code>intron</code> không mã hóa (vốn thường dài gấp nhiều lần các <code>exon</code> ở hệ gen người) và chỉ nối các <code>exon</code> lại với nhau, chiều dài vùng khung đọc mở trên <code>mARN</code> trưởng thành ngắn hơn rất nhiều so với đoạn ADN gen gốc trong nhân.</li><li><b>b) [SAI]:</b> Ở tế bào nhân thực, <b>màng nhân kép</b> tách biệt hoàn toàn khu vực phiên mã – cắt nối (bên trong nhân) với khu vực dịch mã (ribosome hoạt động ngoài bào tương / lưới nội chất hạt); nếu dịch mã xảy ra trước khi cắt <code>intron</code> thì ribosome sẽ đọc luôn cả các bộ ba kết thúc nằm rải rác trong <code>intron</code> tạo protein hỏng! Chỉ sinh vật nhân sơ không có màng nhân mới có phiên mã – dịch mã đồng thời.</li><li><b>c) [ĐÚNG]:</b> Cơ chế <i>cắt nối thay thế (alternative splicing)</i> cho phép bộ máy cắt nối giữ lại hoặc bỏ qua có chọn lọc một số <code>exon</code> tùy loại mô (ví dụ gen <i>tropomyosin</i> hay gen <i>calcitonin/CGRP</i>), giải thích vì sao hệ gen người chỉ có <code>~20 000</code> gen mã hóa protein nhưng tạo ra tới hơn <code>100 000</code> dạng protein chức năng khác nhau.</li><li><b>d) [SAI]:</b> Các cặp dinucleotide bảo thủ ở hai đầu mỗi <code>intron</code> (<code>5'-GU ... AG-3'</code> trên tiền-mARN) là tín hiệu bắt buộc để <i>spliceosome</i> nhận diện vị trí cắt. Đột biến điểm phá hủy vị trí cắt nối này khiến cả đoạn <code>intron</code> dài bị kẹt lại trong mARN hoặc làm mất trọn một <code>exon</code> kế cận, gây lệch khung đọc và tạo protein mất chức năng (đây là nguyên nhân phân tử kinh điển của nhiều thể bệnh thiếu máu <i>β-thalassemia</i> nặng!).</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "eco",
          topicId: 206,
          subExam: 4,
          sourceTag: "EOES European Ecology",
          promptHtml: `<p>Một hồ nước ngọt nông vốn trong sạch bị nước mưa rửa trôi một lượng lớn phân bón hóa học dư thừa giàu nitrat (<code>NO₃⁻</code>) và photphat (<code>PO₄³⁻</code>) từ các cánh đồng lân cận chảy vào, dẫn tới hiện tượng <b>phú dưỡng hóa (<i>eutrophication</i>)</b>. Xác định tính Đúng/Sai của mỗi nhận định sinh thái học thực nghiệm sau:</p>`,
          statements: [
            { html: `Nguồn dinh dưỡng khoáng <code>NO₃⁻</code> và <code>PO₄³⁻</code> dồi dào kích thích tảo lục đơn bào và vi khuẩn lam ở tầng mặt sinh sản bùng nổ ("nở hoa nước"), tạo lớp màn dày che khuất ánh sáng khiến thực vật thủy sinh có rễ dưới đáy hồ bị chết dần.`, isTrue: true },
            { html: `Trong hồ đang bị tảo nở hoa dày đặc, nồng độ oxy hòa tan (<code>DO</code>) trong nước luôn đạt giá trị cực đại vào khoảng <code>4–5 giờ sáng</code> (ngay trước lúc mặt trời mọc) nên tôm cá không bao giờ bị ngạt vào ban đêm.`, isTrue: false },
            { html: `Khi khối lượng lớn xác tảo và cây thủy sinh chết chìm xuống đáy bị vi khuẩn hiếu khí phân hủy mạnh, nhu cầu oxy sinh hóa (<code>BOD</code>) tăng vọt kéo nồng độ <code>O₂</code> tầng đáy sụt giảm nghiêm trọng.`, isTrue: true },
            { html: `Biện pháp sinh thái hiệu quả để giải cứu hồ bị phú dưỡng là bón bổ sung thêm phân đạm urê xuống mặt hồ nhằm kích thích vi khuẩn phản nitrat hóa sinh thêm khí <code>O₂</code> cho cá.`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Chuỗi nhân – quả sinh địa hóa của hiện tượng phú dưỡng hóa hồ nước ngọt:</b> Trong các thủy vực nước ngọt tự nhiên, photpho (<code>PO₄³⁻</code>) và nitơ (<code>NO₃⁻, NH₄⁺</code>) vốn là các nhân tố giới hạn sinh trưởng của thực vật phù du. Khi hai muối khoáng này đổ vào vượt ngưỡng, hệ sinh thái hồ chuyển trạng thái đột ngột và biên độ dao động oxy hòa tan (<code>DO</code>) ngày – đêm bị đẩy tới cực đoan theo cân bằng quang hợp – hô hấp:</p><div class="math-block">Ban ngày nắng: P<sub>tảo mặt</sub> ≫ R ⇒ DO<sub>mặt</sub> siêu bão hòa &nbsp;|&nbsp; Đêm về sáng + Tầng đáy tối: P = 0, R<sub>tảo + vi khuẩn phân giải</sub> cực lớn ⇒ DO → 0 mg/L!</div><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Tảo phù du và vi khuẩn lam tầng mặt có tỉ lệ <code>S/V</code> lớn hấp thụ <code>NO₃⁻, PO₄³⁻</code> cực nhanh tạo lớp váng xanh đặc quánh ngay sát mặt thoáng, hấp thụ và tán xạ hết ánh sáng mặt trời (độ trong đĩa Secchi giảm mạnh), đẩy các loài rong cỏ thủy sinh bám đáy xuống dưới điểm bù ánh sáng khiến chúng chết hàng loạt.</li><li><b>b) [SAI]:</b> Bị ngược hoàn toàn chu kỳ ngày – đêm! Nồng độ <code>DO</code> tầng mặt đạt đỉnh cao nhất vào <b>đầu giờ chiều (<code>14–16 giờ</code>)</b> sau nhiều giờ quang hợp; còn suốt ban đêm toàn bộ sinh khối tảo khổng lồ ngừng quang hợp mà đồng loạt hô hấp hút <code>O₂</code> cùng với vi sinh vật và động vật, khiến <b><code>DO</code> tụt xuống mức thấp nhất kịch đáy vào lúc <code>4–5 giờ rạng sáng</code></b> (đây chính là thời điểm cá nổi đầu và chết ngạt trắng hồ!).</li><li><b>c) [ĐÚNG]:</b> Xác tảo tuổi thọ ngắn và xác rong đáy lắng tụ dày ở tầng bùn kích hoạt quần thể vi khuẩn dị dưỡng hiếu khí tăng sinh bùng nổ để oxy hóa chất hữu cơ (làm chỉ số <code>BOD</code> — lượng <code>O₂</code> vi sinh vật cần tiêu thụ — tăng vọt), rút cạn kiệt nguồn <code>O₂</code> hòa tan tầng đáy tạo "vùng chết yếm khí" sinh khí độc <code>H₂S, CH₄</code>.</li><li><b>d) [SAI]:</b> Đổ thêm đạm urê (<code>(NH₂)₂CO</code>) vào hồ phú dưỡng chẳng những cung cấp thêm đạm nuôi tảo nở hoa dữ dội hơn và gây độc trực tiếp cho mang cá bởi khí <code>NH₃</code>, mà bản thân quá trình phản nitrat hóa kị khí (<code>NO₃⁻ → N₂↑</code>) cũng <b>hoàn toàn không giải phóng khí <code>O₂</code> tự do</b>! Muốn phục hồi hồ phải cắt nguồn xả thải N/P, sục khí và trồng bè thủy sinh thu gom sinh khối ra khỏi hồ.</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "plant",
          topicId: 207,
          subExam: 1,
          sourceTag: "EOES Châu Âu & SJBO",
          unit: "mL/(m²·giờ)",
          acceptedAnswers: ["40","40.0"],
          tolerance: {"value":40,"relTol":0.005,"absTol":0.1},
          placeholder: "Nhập cường độ thoát hơi nước (mL/(m²·giờ))...",
          promptHtml: `<p>Một cành cây lá rộng có tổng diện tích lá <code>S = 250 cm²</code> được cắt chéo gốc dưới nước rồi gắn kín vào ống khí kế <b>Potometer</b> có ống mao quản thủy tinh nằm ngang tiết diện lòng ống đều đặn <code>A = 4.0 mm²</code>. Đặt hệ thống dưới ánh sáng ổn định ở <code>26 °C</code> trong <code>30 phút</code>, người ta đo được bọt khí chỉ thị trong ống mao quản dịch chuyển đều một đoạn <code>L = 12.5 cm</code>. Coi lượng nước cành hút vào bằng lượng nước thoát qua lá (biết <code>1 mL = 1 cm³ = 1000 mm³</code> và <code>1 m² = 10 000 cm²</code>), tính cường độ thoát hơi nước của cành lá theo đơn vị <code>mL/(m²·giờ)</code>.</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đồng nhất hệ đơn vị chuẩn:</b> Tổng diện tích lá thoát hơi nước: <code>S = 250 cm² = ${FE("250", "10 000")} = 0.025 m²</code>. Thời gian đo thực nghiệm: <code>t = 30 phút = ${FE("30", "60")} = 0.50 giờ</code>. Thông số ống mao quản hình trụ: tiết diện ngang lòng ống <code>A = 4.0 mm²</code>, quãng đường bọt khí dịch chuyển <code>L = 12.5 cm = 125 mm</code> (đưa về cùng đơn vị <code>mm</code> để tính thể tích <code>mm³</code> rồi đổi sang <code>mL</code> với <code>1 mL = 1000 mm³</code>).</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Khi cành lá thoát hơi nước tạo lực căng hút trong mạch gỗ, cột nước rút từ ống mao quản kéo bọt khí dịch chuyển một thể tích hình trụ đúng bằng thể tích nước lá đã thoát ra (<code>V = A × L</code>). Cường độ thoát hơi nước <code>J</code> được chuẩn hóa trên <code>1 m²</code> diện tích lá trong <code>1 giờ</code>:</p><div class="math-block">V = A × L &nbsp;;&nbsp; J = ${FE("V", "S × t")} &nbsp;[mL/(m²·giờ)]</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Tính thể tích nước hút vào <code>V</code> (quy ra <code>mL</code>), sau đó chia cho tích diện tích lá <code>S</code> và thời gian <code>t</code>:</p><div class="math-block">V = 4.0 mm² × 125 mm = 500 mm³ = ${FE("500", "1000")} = 0.50 mL</div><div class="math-block">J = ${FE("0.50 mL", "0.025 m² × 0.50 giờ")} = ${FE("0.50", "0.0125")} = 40.0 mL/(m²·giờ)</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm chứng theo tốc độ giờ trước: trong <code>30 phút</code> cành thoát <code>0.50 mL</code> ⇒ trong <code>1 giờ</code> cành thoát <code>1.00 mL</code> trên <code>250 cm²</code> lá; vì <code>1 m² = 10 000 cm²</code> gấp đúng <code>40</code> lần diện tích cành lá (<code>10 000 ÷ 250 = 40</code>), nên trên <code>1 m²</code> lá thoát đúng <code>1.00 × 40 = <b>40.0 mL/(m²·giờ)</b></code> (khớp 100%!). <i>Bẫy cần tránh:</i> (1) Nhân trực tiếp <code>4.0 mm² × 12.5 cm = 50</code> mà không đồng nhất đơn vị <code>mm</code> và <code>cm</code> (sai lệch hệ số 10); (2) Đổi sai diện tích <code>1 m² = 100 cm²</code> thay vì <code>10 000 cm²</code>; (3) Quên đổi <code>30 phút = 0.50 giờ</code>.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "anim",
          topicId: 208,
          subExam: 1,
          sourceTag: "UToronto NBC & Chuyên KHTN",
          unit: "%",
          acceptedAnswers: ["37.5","3/8"],
          tolerance: {"value":37.5,"relTol":0.005,"absTol":0.05},
          placeholder: "Nhập xác suất sinh con nhóm máu A, Rh⁺ (%)...",
          promptHtml: `<p>Ở người, hệ nhóm máu <code>ABO</code> (do locus đa alen <code>Iᴬ = Iᴮ &gt; Iᴼ</code> trên NST số 9 quy định) phân ly độc lập với hệ nhóm máu <code>Rh</code> (do locus <code>D</code> quy định <code>Rh⁺</code> trội hoàn toàn so với <code>d</code> quy định <code>Rh⁻</code> trên NST số 1). Một người đàn ông có nhóm máu <code>AB, Rh⁺</code> (biết mẹ của anh ta có nhóm máu <code>Rh⁻</code>) kết hôn với một người phụ nữ có nhóm máu <code>A, Rh⁺</code> (biết bố của cô ấy có nhóm máu <code>O, Rh⁻</code>). Tính xác suất (theo <code>%</code>) để đứa con đầu lòng của cặp vợ chồng này mang <b>kiểu hình nhóm máu <code>A, Rh⁺</code> giống người mẹ</b>.</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Biện luận kiểu gen chính xác của bố mẹ:</b> Hai locus nằm trên hai cặp NST thường khác nhau (NST số 9 và NST số 1) nên phân ly hoàn toàn độc lập. Xét người chồng nhóm máu <code>AB, Rh⁺</code>: nhóm <code>AB</code> có kiểu gen <code>IᴬIᴮ</code>; vì mẹ chồng mang nhóm <code>Rh⁻ (dd)</code> luôn truyền <code>1</code> alen <code>d</code> cho con nên chồng bắt buộc dị hợp <code>Dd</code> ⇒ kiểu gen người chồng là <code>IᴬIᴮDd</code>. Xét người vợ nhóm máu <code>A, Rh⁺</code>: vì bố vợ mang nhóm máu <code>O, Rh⁻ (IᴼIᴼdd)</code> luôn truyền giao tử <code>Iᴼd</code> cho con nên người vợ bắt buộc dị hợp cả hai cặp gen ⇒ kiểu gen người vợ là <code>IᴬIᴼDd</code>.</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Do hai hệ nhóm máu phân ly độc lập, xác suất sinh con mang kiểu hình kép <code>(A, Rh⁺)</code> bằng tích xác suất sinh con mang kiểu hình nhóm <code>A</code> (gồm cả hai kiểu gen <code>IᴬIᴬ</code> và <code>IᴬIᴼ</code>) với xác suất sinh con mang kiểu hình <code>Rh⁺</code> (<code>D−</code>):</p><div class="math-block">P: ♂ IᴬIᴮDd × ♀ IᴬIᴼDd &nbsp;⇒&nbsp; P(con A, Rh⁺) = P(nhóm A | IᴬIᴮ × IᴬIᴼ) × P(Rh⁺ | Dd × Dd)</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Tách riêng từng phép lai đơn rồi nhân hai xác suất độc lập và đổi sang phần trăm:</p><div class="math-block">Hệ ABO (IᴬIᴮ × IᴬIᴼ): ${FE("1", "4")}IᴬIᴬ (A) + ${FE("1", "4")}IᴬIᴼ (A) + ${FE("1", "4")}IᴬIᴮ (AB) + ${FE("1", "4")}IᴮIᴼ (B) &nbsp;⇒&nbsp; P(nhóm A) = ${FE("2", "4")} = ${FE("1", "2")}</div><div class="math-block">Hệ Rh (Dd × Dd): ${FE("3", "4")}D− (Rh⁺) : ${FE("1", "4")}dd (Rh⁻) &nbsp;⇒&nbsp; P(con A, Rh⁺) = ${FE("1", "2")} × ${FE("3", "4")} = ${FE("3", "8")} = 37.5%</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm tra tổng phân bố kiểu hình 16 tổ hợp giao tử của phép lai <code>IᴬIᴮDd × IᴬIᴼDd</code>: <code>6/16 (A, Rh⁺) + 2/16 (A, Rh⁻) + 3/16 (AB, Rh⁺) + 1/16 (AB, Rh⁻) + 3/16 (B, Rh⁺) + 1/16 (B, Rh⁻) = 16/16 = 100%</code>, trong đó <code>6/16 = 3/8 = <b>37.5%</b></code> là nhóm máu <code>A, Rh⁺</code> (khớp tuyệt đối!). <i>Bẫy cần tránh:</i> Nhầm yêu cầu "cùng kiểu hình nhóm máu <code>A, Rh⁺</code> với mẹ" thành "cùng kiểu gen <code>IᴬIᴼDd</code> với mẹ" nên bỏ sót tổ hợp đồng hợp <code>IᴬIᴬ</code> (tính nhầm <code>1/4 × 3/4 = 3/16 = 18.75%</code> — sai mất một nửa!).</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "gen",
          topicId: 205,
          subExam: 3,
          sourceTag: "Chuyên ĐHSP & UToronto NBC",
          unit: "%",
          acceptedAnswers: ["12.5","1/8"],
          tolerance: {"value":12.5,"relTol":0.005,"absTol":0.05},
          placeholder: "Nhập xác suất sinh con trai mắc bệnh (%)...",
          promptHtml: `<p>Ở người, bệnh máu khó đông Hemophilia A do alen lặn <code>Xʰ</code> nằm trên vùng không tương đồng của nhiễm sắc thể giới tính <code>X</code> quy định (alen trội <code>Xᴴ</code> quy định đông máu bình thường). Chị Lan có kiểu hình đông máu bình thường nhưng có một người em trai ruột mắc bệnh máu khó đông, trong khi cả bố và mẹ đẻ của chị Lan đều đông máu bình thường. Chị Lan kết hôn với anh Minh có kiểu hình đông máu bình thường. Tính xác suất (theo <code>%</code>) để đứa con đầu lòng của vợ chồng Lan – Minh là một <b>bé trai mắc bệnh máu khó đông</b>.</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Truy nguyên kiểu gen trên NST giới tính <code>X</code>:</b> Quy ước trên vùng không tương đồng của NST <code>X</code>: <code>Xᴴ</code> bình thường &gt; <code>Xʰ</code> máu khó đông (nam giới chỉ cần <code>1</code> alen <code>XʰY</code> đã biểu hiện bệnh). Ở gia đình bên ngoại: bố đẻ chị Lan bình thường có kiểu gen chắc chắn <code>XᴴY</code>; em trai chị Lan mắc bệnh (<code>XʰY</code>) nhận <code>Y</code> từ bố và bắt buộc nhận <code>Xʰ</code> từ mẹ ⇒ mẹ đẻ chị Lan bình thường có kiểu gen chắc chắn là <code>XᴴXʰ</code>. Anh Minh (chồng chị Lan) bình thường nên kiểu gen chắc chắn là <code>XᴴY</code>.</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Từ phép lai bố mẹ đẻ chị Lan (<code>♂ XᴴY × ♀ XᴴXʰ</code>), mọi người con gái sinh ra đều nhận <code>Xᴴ</code> từ bố nên <code>100%</code> con gái đều có kiểu hình bình thường với hai kiểu gen đồng khả năng là <code>${FE("1", "2")}XᴴXᴴ : ${FE("1", "2")}XᴴXʰ</code> (khác hẳn tỉ lệ <code>2/3</code> của gen trên NST thường!). Khi chị Lan lấy chồng <code>♂ XᴴY</code>, xác suất sinh con trai mắc bệnh (<code>XʰY</code>) là:</p><div class="math-block">P(Chị Lan = XᴴXʰ) = ${FE("1", "2")} &nbsp;;&nbsp; P(con đầu lòng là trai XʰY) = P(Lan = XᴴXʰ) × P(trứng Xʰ) × P(tinh trùng Y)</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Nhân ba xác suất độc lập của quá trình mang gen mẹ, giảm phân tạo trứng <code>Xʰ</code> và thụ tinh tinh trùng <code>Y</code> từ bố:</p><div class="math-block">P(bé trai mắc bệnh XʰY) = ${FE("1", "2")} × ${FE("1", "2")} × ${FE("1", "2")} = ${FE("1", "8")} = 12.5%</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm chứng tổng không gian mẫu đời con của vợ chồng Lan – Minh: <code>50%</code> khả năng Lan là <code>XᴴXᴴ</code> (sinh <code>100%</code> con bình thường) + <code>50%</code> khả năng Lan là <code>XᴴXʰ</code> (sinh <code>1/4 XᴴXᴴ : 1/4 XᴴXʰ : 1/4 XᴴY : 1/4 XʰY</code>) ⇒ biến cố con trai bệnh <code>XʰY</code> chiếm đúng <code>0.50 × 0.25 = 0.125 = <b>12.5%</b></code>. <i>Bẫy cần tránh:</i> (1) Rập khuôn máy móc xác suất dị hợp <code>${FE("2", "3")}</code> của bệnh trên NST thường sang bệnh liên kết NST <code>X</code> (tính nhầm <code>${FE("2", "3")} × ${FE("1", "4")} = 16.67%</code> — hãy nhớ con gái của bố <code>XᴴY</code> không bao giờ bị loại trừ kiểu hình bệnh nên mẫu số là <code>2</code> chứ không phải <code>3</code>!); (2) Quên nhân xác suất giới tính nam <code>${FE("1", "2")}</code> trả lời nhầm <code>25%</code>.</p>`
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 7 (CẤP 3 — LỚP 10–11 CHUYÊN THPT & QUỐC GIA): USABO OPEN & BBO (ANH)
       ---------------------------------------------------------------------- */
    {
      id: "bio_exam_07",
      level: 3,
      sourceBadge: "USABO Open & BBO (Anh)",
      title: "Đề Thi Số 7 (Cấp 3): Đấu Trường Sinh Học Bắc Mỹ USABO & Anh Quốc BBO",
      subtitle: "Thể lưỡng bội từng phần Operon Lac (Iˢ / Oᶜ), điều hòa 2,3-BPG độ cao Himalaya, đồ thị song song Lineweaver–Burk, quang hợp C₃–C₄–CAM, khai thác bền vững MSY Logistic, ức chế cạnh tranh enzyme, bản đồ 3 điểm và Lincoln–Petersen.",
      description: "Tích hợp 6 chuyên đề Cấp 3 theo phong cách Campbell Biology, USABO & BBO: động học Michaelis–Menten, Operon Lac F', bản đồ 3 điểm, thế nước, Bohr O₂–Hb & Logistic.",
      durationMinutes: 60,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "mol",
          topicId: 302,
          subExam: 1,
          sourceTag: "USABO Genetics",
          promptHtml: `<p>Xét chủng vi khuẩn <i>E. coli</i> thể lưỡng bội từng phần có kiểu gen <code>Iˢ P⁺ O⁺ Z⁺ Y⁺ / F' I⁺ P⁺ Oᶜ Z⁻ Y⁺</code> nuôi trong môi trường tối thiểu dùng glycerol (không có glucose). Khi chuyển chủng này từ môi trường <b>không có IPTG</b> sang môi trường <b>có IPTG bão hòa</b>, sự biểu hiện của hai enzyme β-galactosidase (<code>Z</code>) và permease (<code>Y</code>) chức năng là:</p>`,
          options: [
            { key: "A", html: `Cả β-galactosidase và permease đều chuyển từ không biểu hiện sang biểu hiện mạnh (cảm ứng được).` },
            { key: "B", html: `β-galactosidase không bao giờ được tổng hợp ở cả hai môi trường; còn permease được tổng hợp cơ định ở cả hai môi trường.` },
            { key: "C", html: `Cả β-galactosidase và permease đều không bao giờ được tổng hợp vì <code>Iˢ</code> trội hoàn toàn khóa cả hai operon.` },
            { key: "D", html: `β-galactosidase biểu hiện cơ định, còn permease biểu hiện theo kiểu cảm ứng.` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Phân tích quy tắc tác động <i>cis / trans</i> trong thể lưỡng bội từng phần Operon Lac:</b> Môi trường không có glucose nên phức kích hoạt <code>cAMP–CAP</code> luôn sẵn sàng tại cả hai promoter <code>P⁺</code>. Alen đột biến siêu ức chế <b><code>Iˢ</code></b> (<i>super-repressor</i>) tạo protein ức chế khuếch tán tự do trong bào tương (tác động <i>trans</i>) bị hỏng vùng gắn chất cảm ứng nên <b>không gắn được IPTG</b> — do đó <code>Iˢ</code> trội so với <code>I⁺</code> và khóa chết mọi vùng vận hành kiểu dại <code>O⁺</code> ở cả hai môi trường! Ngược lại, đột biến <b><code>Oᶜ</code></b> trên plasmid <code>F'</code> làm biến đổi trình tự ADN vùng vận hành (tác động <i>cis</i>) khiến ngay cả protein <code>Iˢ</code> cũng không bám vào được:</p><div class="math-block">NST chính (Iˢ P⁺ O⁺ Z⁺ Y⁺): O⁺ bị Iˢ khóa vĩnh viễn ⇒ Z⁺ = OFF, Y⁺ = OFF (cả −IPTG và +IPTG)<br/>Plasmid F' (I⁺ P⁺ Oᶜ Z⁻ Y⁺): Oᶜ miễn nhiễm với Iˢ ⇒ phiên mã liên tục, nhưng Z⁻ hỏng ⇒ Z = OFF, Y⁺ = ON cơ định!</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Nhầm quy tắc trội của <code>I⁺</code>: protein <code>I⁺</code> chỉ trội so với đột biến mất chức năng <code>I⁻</code>, còn trước đột biến siêu ức chế <code>Iˢ</code> thì <b><code>Iˢ</code> mới là alen trội (<code>Iˢ &gt; I⁺ &gt; I⁻</code>)</b> vì protein <code>Iˢ</code> chiếm giữ <code>O⁺</code> bất chấp có IPTG hay protein <code>I⁺</code> xung quanh.</li><li><b>Phương án B (ĐÚNG):</b> Bản sao gen <code>Z⁺</code> duy nhất nằm trên NST chính bị khóa cứng bởi cặp <code>Iˢ – O⁺</code>, còn bản sao trên <code>F'</code> được phiên mã cơ định nhờ <code>Oᶜ</code> lại mang đột biến vô nghĩa/sai nghĩa <code>Z⁻</code> ⇒ tế bào <b>không bao giờ có β-galactosidase chức năng</b>; ngược lại gen <code>Y⁺</code> nằm ngay sau <code>Oᶜ</code> trên <code>F'</code> nên <b>permease được tổng hợp cơ định</b> ở cả hai môi trường.</li><li><b>Phương án C (SAI):</b> Quên rằng đột biến vùng vận hành <code>Oᶜ</code> có tính trội <i>cis</i> vượt lên trên cả <code>Iˢ</code> (protein <code>Iˢ</code> mất ái lực với trình tự ADN đột biến <code>Oᶜ</code>), nên operon trên plasmid <code>F'</code> không hề bị khóa.</li><li><b>Phương án D (SAI):</b> Đảo ngược hoàn toàn trạng thái chức năng giữa hai gen cấu trúc <code>Z⁻</code> và <code>Y⁺</code> trên plasmid <code>F'</code> cũng như hiểu sai cơ chế kháng chất cảm ứng IPTG của <code>Iˢ</code>.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "anim",
          topicId: 305,
          subExam: 2,
          sourceTag: "USABO Animal Physiology",
          promptHtml: `<p>Khi một nhà leo núi chuyển từ vùng đồng bằng lên trại căn cứ Himalaya ở độ cao <code>4500 m</code> (nơi phân áp <code>O₂</code> khí quyển thấp) và thích nghi sau vài ngày, nồng độ chất <code>2,3-bisphosphoglycerate (2,3-BPG)</code> bên trong hồng cầu tăng cao. Sự tăng <code>2,3-BPG</code> này tác động thế nào lên đường cong phân ly <code>O₂–Hemoglobin</code>?</p>`,
          options: [
            { key: "A", html: `Làm giảm <code>P₅₀</code> (dịch đường cong sang trái) để giữ chặt không cho <code>O₂</code> rời khỏi hồng cầu tại mô.` },
            { key: "B", html: `Làm tăng <code>P₅₀</code> (dịch đường cong sang phải) nhờ bền hóa cấu hình T của HbA, giúp tăng hiệu quả nhả <code>O₂</code> cho các mô ở vùng cao.` },
            { key: "C", html: `Phá vỡ cấu trúc bậc 4 biến Hemoglobin tứ phân tử thành 4 đơn phân giống Myoglobin (<code>n = 1</code>).` },
            { key: "D", html: `Làm tăng gấp đôi hệ số gắn oxy tối đa từ <code>1.34 mL O₂/g Hb</code> lên <code>2.68 mL O₂/g Hb</code>.` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Phân tích cơ chế điều hòa dị lập thể <code>T ⇌ R</code> của Hemoglobin dưới tác động của <code>2,3-BPG</code>:</b> Tứ phân tử <code>HbA (α₂β₂)</code> chuyển đổi thuận nghịch giữa trạng thái căng <b><code>T</code></b> (<i>Tense</i> — deoxy-Hb, ái lực thấp với <code>O₂</code>) và trạng thái giãn <b><code>R</code></b> (<i>Relaxed</i> — oxy-Hb, ái lực cao với <code>O₂</code>). Phân tử <code>2,3-BPG</code> (sản phẩm nhánh của đường phân hồng cầu, mang ~5 điện tích âm ở pH sinh lý) chui vừa khít vào khoang trung tâm tích điện dương giữa hai chuỗi <code>β</code> <b>chỉ khi Hb ở cấu hình <code>T</code></b>:</p><div class="math-block">[2,3-BPG] ↑ &nbsp;⇒&nbsp; Bền hóa cấu hình T (Hb·BPG) &nbsp;⇒&nbsp; P₅₀ tăng (≈ 26 → 34 mmHg) &nbsp;⇒&nbsp; Đường cong dịch sang PHẢI</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Giảm <code>P₅₀</code> (dịch sang trái) xảy ra khi <i>thiếu</i> <code>2,3-BPG</code> hoặc ở Hemoglobin bào thai <code>HbF (α₂γ₂)</code> ít gắn <code>2,3-BPG</code>; nếu đường cong dịch trái quá mức ở người trưởng thành lên núi cao, hồng cầu sẽ "giữ khư khư" <code>O₂</code> không chịu nhả cho mô não và cơ tim!</li><li><b>Phương án B (ĐÚNG):</b> Ở độ cao <code>4500 m</code>, độ dốc bão hòa ở phế nang giảm nhẹ nhưng nhờ <code>2,3-BPG</code> làm <b>tăng <code>P₅₀</code> (dịch đường cong sang phải)</b> ở sườn dốc đứng tại phân áp mô (<code>20–40 mmHg</code>), phân số <code>O₂</code> nhả ra khỏi <code>HbA</code> tại mao mạch mô tăng mạnh, bù đắp hiệu quả tình trạng thiếu oxy vùng cao.</li><li><b>Phương án C (SAI):</b> <code>2,3-BPG</code> là chất điều hòa dị lập thể sinh lý gắn thuận nghịch không cộng hóa trị vào hốc trung tâm tứ phân tử, hoàn toàn bảo toàn cấu trúc bậc 4 hợp tác dạng chữ S (<code>n<sub>H</sub> ≈ 2.8</code>) chứ không tách Hb thành các đơn phân độc lập.</li><li><b>Phương án D (SAI):</b> Dung lượng gắn oxy bão hòa tối đa trên mỗi gam Hemoglobin (hằng số Hüfner <code>≈ 1.34 mL O₂/g Hb</code>) bị khóa chặt bởi tỉ lượng hóa học <code>4</code> nhân heme <code>Fe²⁺</code> trên <code>1</code> phân tử Hb, không chất dị lập thể nào làm tăng gấp đôi được con số này.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "cell",
          topicId: 301,
          subExam: 3,
          sourceTag: "BBO Biochemistry",
          promptHtml: `<p>Khi thêm một chất ức chế thuận nghịch <code>Y</code> vào phản ứng enzyme tuân theo động học Michaelis–Menten, người ta quan sát thấy trên đồ thị nghịch đảo kép Lineweaver–Burk (<code>1/v₀</code> theo <code>1/[S]</code>) đường thẳng mới <b>song song</b> hoàn toàn với đường thẳng đối chứng không có chất ức chế (cả <code>Vmax</code> biểu kiến lẫn <code>Km</code> biểu kiến đều giảm đi cùng một tỉ lệ như nhau). Chất <code>Y</code> thuộc nhóm chất ức chế nào?</p>`,
          options: [
            { key: "A", html: `Chất ức chế cạnh tranh (chỉ gắn vào enzyme tự do <code>E</code>)` },
            { key: "B", html: `Chất ức chế không cạnh tranh thuần túy (gắn với ái lực ngang nhau vào <code>E</code> và <code>ES</code>)` },
            { key: "C", html: `Chất ức chế phi cạnh tranh (<i>uncompetitive</i> — chỉ gắn đặc hiệu vào phức hệ <code>ES</code> sau khi cơ chất đã gắn)` },
            { key: "D", html: `Chất hoạt hóa dị lập thể làm tăng ái lực enzyme` }
          ],
          correctOption: "C",
          explanationHtml: `<p><b>Bước 1: Phân tích phương trình đường thẳng nghịch đảo kép Lineweaver–Burk tổng quát:</b> Với hệ số gắn chất ức chế vào enzyme tự do <code>E</code> là <code>α = 1 + [I]/K<sub>i</sub></code> và hệ số gắn vào phức hệ <code>ES</code> là <code>α' = 1 + [I]/K<sub>i</sub>'</code>, phương trình Lineweaver–Burk có dạng <code>y = a·x + b</code> (với <code>y = 1/v₀</code>, <code>x = 1/[S]</code>):</p><div class="math-block">${FE("1", "v₀")} = (${FE("α", "α'")} × ${FE("K<sub>m</sub>", "V<sub>max</sub>")}) × ${FE("1", "[S]")} + ${FE("α'", "V<sub>max</sub>")} &nbsp;⇒&nbsp; Khi α = 1, α' &gt; 1: hệ số góc ${FE("K<sub>m</sub>'", "V<sub>max</sub>'")} = ${FE("K<sub>m</sub> / α'", "V<sub>max</sub> / α'")} = ${FE("K<sub>m</sub>", "V<sub>max</sub>")} (không đổi!)</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Chất ức chế cạnh tranh chỉ gắn vào <code>E</code> (<code>α &gt; 1, α' = 1</code>) làm tăng hệ số góc lên <code>α</code> lần nhưng giữ nguyên tung độ gốc <code>1/V<sub>max</sub></code>, nên hai đường thẳng <b>cắt nhau ngay trên trục tung <code>1/v₀</code></b> chứ không song song.</li><li><b>Phương án B (SAI):</b> Chất ức chế không cạnh tranh thuần túy gắn đều vào cả <code>E</code> và <code>ES</code> (<code>α = α' &gt; 1</code>) làm giảm <code>V<sub>max</sub>' = V<sub>max</sub>/α</code> nhưng giữ nguyên <code>K<sub>m</sub>' = K<sub>m</sub></code>, nên hệ số góc tăng <code>α</code> lần và hai đường thẳng <b>cắt nhau trên trục hoành <code>1/[S]</code></b> tại điểm <code>−1/K<sub>m</sub></code>.</li><li><b>Phương án C (ĐÚNG):</b> Chất ức chế <b>phi cạnh tranh (<i>uncompetitive</i>)</b> chỉ nhận diện hốc gắn được mở ra trên phức hệ <code>ES</code> (<code>ES + I ⇌ ESI</code>, nên <code>α = 1</code> và <code>α' &gt; 1</code>). Phản ứng rút bớt <code>ES</code> vừa làm giảm <code>V<sub>max</sub>' = V<sub>max</sub>/α'</code> vừa kéo cân bằng <code>E + S ⇌ ES</code> sang phải làm giảm <code>K<sub>m</sub>' = K<sub>m</sub>/α'</code> cùng một tỉ lệ <code>α'</code>, giữ nguyên hệ số góc <code>K<sub>m</sub>/V<sub>max</sub></code> tạo ra <b>họ đường thẳng song song</b> đặc trưng!</li><li><b>Phương án D (SAI):</b> Chất hoạt hóa dị lập thể làm tăng tốc độ phản ứng <code>v₀</code> (tức làm giảm giá trị nghịch đảo <code>1/v₀</code> xuống thấp hơn đường đối chứng), trái ngược với sự giảm <code>V<sub>max</sub></code> của chất ức chế <code>Y</code>.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "plant",
          topicId: 304,
          subExam: 3,
          sourceTag: "USABO Plant Physiology",
          promptHtml: `<p>So sánh đặc điểm giải phẫu và hóa sinh quang hợp giữa ba nhóm thực vật <code>C₃</code> (lúa), <code>C₄</code> (ngô) và <code>CAM</code> (dứa) trong điều kiện ánh sáng mạnh. Xác định tính Đúng/Sai của mỗi mệnh đề sau:</p>`,
          statements: [
            { html: `Cả thực vật <code>C₄</code> và thực vật <code>CAM</code> đều sử dụng enzyme <i>PEP carboxylase</i> cho bước cố định carbon đầu tiên tạo hợp chất 4 carbon (oxaloacetate), sau đó giải phóng lại <code>CO₂</code> cung cấp cho chu trình Calvin.`, isTrue: true },
            { html: `Ở thực vật <code>C₄</code>, hai giai đoạn cố định <code>CO₂</code> sơ cấp và chu trình Calvin diễn ra trong cùng một loại tế bào mô giậu nhưng tách biệt nhau về thời gian (ban đêm và ban ngày).`, isTrue: false },
            { html: `Ở thực vật <code>CAM</code>, độ <code>pH</code> của dịch không bào tế bào thịt lá giảm xuống mức axit nhất vào cuối ban đêm (sáng sớm) do sự tích lũy axit malic, và tăng dần lên vào cuối buổi chiều.`, isTrue: true },
            { html: `Enzyme <i>PEP carboxylase</i> có ái lực rất cao với cả <code>O₂</code> lẫn <code>CO₂</code>, nên ở thực vật <code>C₄</code> hô hấp sáng diễn ra mạnh gấp đôi thực vật <code>C₃</code>.`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Chiến lược bơm cô đặc <code>CO₂</code> chống hô hấp sáng ở thực vật <code>C₄</code> và <code>CAM</code>:</b> Ở thực vật <code>C₃</code>, enzyme <i>Rubisco</i> có hoạt tính kép (vừa gắn <code>CO₂</code> vừa gắn <code>O₂</code>), nên khi nắng nóng khí khổng khép bớt làm tỉ số <code>[CO₂]/[O₂]</code> giảm gây lãng phí 25–40% carbon qua <b>hô hấp sáng</b>. Thực vật <code>C₄</code> và <code>CAM</code> khắc phục bằng cách thêm một "bơm cô đặc <code>CO₂</code>" phía trước chu trình Calvin nhờ enzyme bào tương <i>PEP carboxylase</i> (<code>PEP + HCO₃⁻ → OAA</code>): cây <code>C₄</code> tách hai chu trình theo <b>không gian</b>, còn cây <code>CAM</code> tách hai chu trình theo <b>thời gian</b>.</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Cả <code>C₄</code> và <code>CAM</code> đều dùng chung mô-đun hóa sinh 2 chặng: chặng 1 dùng <i>PEP carboxylase</i> gắn <code>HCO₃⁻</code> vào <code>PEP (3C)</code> tạo <code>Oxaloacetate (OAA, 4C)</code> rồi chuyển thành malate/aspartate; chặng 2 khử cacboxyl axit <code>4C</code> để giải phóng nồng độ <code>CO₂</code> cao gấp hàng chục lần quanh <i>Rubisco</i> cho chu trình Calvin tổng hợp đường.</li><li><b>b) [SAI]:</b> Cơ chế diễn ra trong cùng một tế bào thịt lá nhưng tách biệt theo <b>thời gian (đêm cố định sơ cấp – ngày chạy chu trình Calvin)</b> là đặc trưng của thực vật <b><code>CAM</code></b> (dứa, xương rồng, thuốc bỏng)! Ngược lại, ở thực vật <b><code>C₄</code></b> (ngô, mía, cỏ gấu), cả hai giai đoạn đều diễn ra <b>vào ban ngày</b> nhưng tách biệt nhau về <b>không gian</b> nhờ giải phẫu Kranz: cố định sơ cấp ở <b>tế bào mô giậu</b> bên ngoài và chu trình Calvin ở <b>tế bào bao bó mạch</b> vách dày bên trong.</li><li><b>c) [ĐÚNG]:</b> Để tiết kiệm nước tối đa ở vùng khô hạn, cây <code>CAM</code> chỉ mở khí khổng vào ban đêm để cố định <code>CO₂</code> thành axit malic bơm tích trữ đầy trong không bào (làm dịch không bào chua gắt, <code>pH</code> tụt xuống thấp nhất <code>≈ 3.5–4.0</code> lúc rạng sáng); ban ngày khí khổng đóng kín, axit malic được rút khỏi không bào đem khử cacboxyl chạy chu trình Calvin khiến <code>pH</code> dịch bào tăng dần lên <code>≈ 6.0</code> vào cuối chiều.</li><li><b>d) [SAI]:</b> Trái ngược hoàn toàn với <i>Rubisco</i>, trung tâm hoạt động của enzyme <b><i>PEP carboxylase</i> chỉ nhận cơ chất <code>HCO₃⁻</code> và hoàn toàn không có ái lực với <code>O₂</code></b>! Nhờ đặc tính miễn nhiễm với <code>O₂</code> này cộng với việc nén nồng độ <code>CO₂</code> rất cao trong tế bào bao bó mạch, thực vật <code>C₄</code> <b>triệt tiêu gần như về <code>0</code> hiện tượng hô hấp sáng</b> (chứ không phải mạnh gấp đôi <code>C₃</code>!).</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "eco",
          topicId: 306,
          subExam: 1,
          sourceTag: "BBO Quantitative Ecology",
          promptHtml: `<p>Xét một quần thể sinh vật tăng trưởng theo mô hình Logistic chuẩn <code>dN/dt = r × N × (1 − N/K)</code> với <code>r = 0.50 /năm</code> và sức chứa môi trường <code>K = 1600 cá thể</code>. Xác định tính Đúng/Sai của mỗi nhận định sau:</p>`,
          statements: [
            { html: `Tốc độ tăng trưởng của toàn quần thể (<code>dN/dt</code>) đạt giá trị lớn nhất khi kích thước quần thể tiến sát tới sức chứa <code>N = K = 1600 cá thể</code>.`, isTrue: false },
            { html: `Tốc độ tăng trưởng bình quân trên mỗi cá thể <code>(1/N) × (dN/dt)</code> giảm tuyến tính khi <code>N</code> tăng từ <code>0</code> đến <code>1600</code>.`, isTrue: true },
            { html: `Sản lượng khai thác bền vững tối đa hằng năm (<code>MSY</code>) của quần thể này là <code>200 cá thể/năm</code>, đạt được khi duy trì đàn ở mức <code>800 cá thể</code>.`, isTrue: true },
            { html: `Nếu ở một thời điểm quần thể có <code>N = 1800 cá thể</code> (vượt quá <code>K</code> do nhập cư đột ngột), tốc độ biến thiên <code>dN/dt</code> mang giá trị âm làm kích thước quần thể giảm dần trở về <code>1600</code>.`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Khảo sát giải tích phương trình tăng trưởng Logistic Verhulst:</b> Khai triển hàm tốc độ tăng trưởng quần thể theo biến số kích thước <code>N</code>: <code>f(N) = ${FE("dN", "dt")} = rN × (1 − ${FE("N", "K")}) = 0.50N − ${FE("0.50", "1600")}N²</code>. Đây là một parabol bề lõm quay xuống dưới cắt trục hoành tại hai điểm cân bằng <code>N = 0</code> (không bền) và <code>N = K = 1600</code> (cân bằng bền), đạt đỉnh cực đại tại điểm uốn của đường chữ S là <code>N* = ${FE("K", "2")} = 800 cá thể</code> với tốc độ tăng ròng cực đại <code>f<sub>max</sub> = ${FE("rK", "4")} = 200 cá thể/năm</code>.</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [SAI]:</b> Khi kích thước quần thể tiến sát tới sức chứa tối đa <code>N = K = 1600 cá thể</code>, hệ số sức cản môi trường <code>(1 − K/K) = 0</code> khiến tỉ lệ sinh bằng đúng tỉ lệ tử và tốc độ tăng trưởng <b><code>dN/dt = 0 cá thể/năm</code></b> (chứ không phải cực đại!). Giá trị cực đại thực sự của <code>dN/dt</code> (<code>= 200 cá thể/năm</code>) đạt được khi quy mô quần thể bằng <b>một nửa sức chứa <code>N = K/2 = 800 cá thể</code></b>.</li><li><b>b) [ĐÚNG]:</b> Chia cả hai vế của phương trình Logistic cho <code>N</code> (<code>N &gt; 0</code>) ta thu được tốc độ tăng trưởng tức thời bình quân đầu cá thể: <code>${FE("1", "N")} × ${FE("dN", "dt")} = r − ${FE("r", "K")}N = 0.50 − 0.0003125 N</code>, là một <b>hàm số bậc nhất giảm tuyến tính</b> theo <code>N</code> từ mức tiềm năng <code>r = 0.50 /năm</code> (khi <code>N → 0</code>) về <code>0</code> (khi <code>N = 1600</code>).</li><li><b>c) [ĐÚNG]:</b> Nguyên lý khai thác thủy sản/lâm sinh bền vững tối đa (<i>Maximum Sustainable Yield — MSY</i>) là duy trì kích thước đàn ngay tại điểm tái sinh nhanh nhất <code>N<sub>MSY</sub> = ${FE("K", "2")} = ${FE("1600", "2")} = 800 cá thể</code> và thu hoạch hằng năm đúng bằng lượng tăng ròng cực đại <code>MSY = ${FE("r × K", "4")} = ${FE("0.50 × 1600", "4")} = 200 cá thể/năm</code>.</li><li><b>d) [ĐÚNG]:</b> Thay <code>N = 1800 &gt; 1600</code> vào phương trình: <code>${FE("dN", "dt")} = 0.50 × 1800 × (1 − ${FE("1800", "1600")}) = 900 × (−0.125) = −112.5 cá thể/năm &lt; 0</code>; cạnh tranh gay gắt nguồn thức ăn làm mức tử vong vượt mức sinh đẻ, kéo kích thước quần thể giảm dần tiệm cận trở về điểm cân bằng ổn định <code>K = 1600</code>.</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "cell",
          topicId: 301,
          subExam: 1,
          sourceTag: "USABO Open",
          unit: "μmol/(L·phút)",
          acceptedAnswers: ["160","160.0"],
          tolerance: {"value":160,"relTol":0.008,"absTol":0.5},
          placeholder: "Nhập tốc độ phản ứng ban đầu v₀...",
          promptHtml: `<p>Một enzyme tuân theo động học đơn cơ chất Michaelis–Menten có tốc độ cực đại <code>Vmax = 200 μmol/(L·phút)</code> và hằng số Michaelis <code>Km = 0.50 mM</code>. Khi bổ sung chất ức chế cạnh tranh thuận nghịch ở nồng độ <code>[I] = 3.0 mM</code> (với hằng số ức chế <code>Ki = 3.0 mM</code>), tính tốc độ phản ứng ban đầu <code>v₀</code> (theo đơn vị μmol/(L·phút)) tại nồng độ cơ chất <code>[S] = 4.0 mM</code>.</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đơn vị:</b> Động học enzyme chưa ức chế có <code>V<sub>max</sub> = 200 μmol/(L·phút)</code> và <code>K<sub>m</sub> = 0.50 mM</code>. Thông số chất ức chế cạnh tranh thuận nghịch: <code>[I] = 3.0 mM</code>, hằng số phân ly phức <code>EI</code> là <code>K<sub>i</sub> = 3.0 mM</code>; nồng độ cơ chất khảo sát <code>[S] = 4.0 mM</code>. Toàn bộ nồng độ <code>K<sub>m</sub>, K<sub>i</sub>, [I], [S]</code> đã đồng nhất đơn vị <code>mM</code>.</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Chất ức chế cạnh tranh tranh giành trực tiếp trung tâm hoạt động với cơ chất (<code>E + I ⇌ EI</code>), nên khi <code>[S] → ∞</code> cơ chất vẫn đẩy lùi được chất ức chế (<b><code>V<sub>max</sub></code> giữ nguyên không đổi</b>), nhưng hằng số Michaelis biểu kiến tăng lên <code>α</code> lần:</p><div class="math-block">α = 1 + ${FE("[I]", "K<sub>i</sub>")} &nbsp;;&nbsp; K<sub>m</sub>' = α × K<sub>m</sub> &nbsp;⇒&nbsp; v₀ = ${FE("V<sub>max</sub> × [S]", "K<sub>m</sub>' + [S]")}</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Tính hệ số cạnh tranh <code>α</code>, hằng số <code>K<sub>m</sub>'</code> rồi thay vào phương trình tốc độ ban đầu <code>v₀</code>:</p><div class="math-block">α = 1 + ${FE("3.0", "3.0")} = 2.0 &nbsp;⇒&nbsp; K<sub>m</sub>' = 2.0 × 0.50 = 1.00 mM</div><div class="math-block">v₀ = ${FE("200 × 4.0", "1.00 + 4.0")} = ${FE("800", "5.0")} = 160 μmol/(L·phút)</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Tại <code>[S] = 4.0 mM = 4 K<sub>m</sub>'</code>, mức bão hòa phức <code>ES</code> đạt <code>4 ÷ (1 + 4) = 80% V<sub>max</sub> = 160 μmol/(L·phút)</code> — thấp hơn hợp lý so với tốc độ khi chưa có chất ức chế (<code>200 × 4.0 ÷ 4.5 ≈ 177.8 μmol/(L·phút)</code>). <i>Bẫy cần tránh:</i> (1) Nhầm sang ức chế không cạnh tranh nên đem chia đôi cả <code>V<sub>max</sub></code> thành <code>100</code> (dẫn tới đáp số sai <code>80</code> hoặc <code>88.9</code>); (2) Quên số hạng <code>1 +</code> khi tính <code>α = [I]/K<sub>i</sub> = 1</code> làm mất tác dụng ức chế.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "gen",
          topicId: 303,
          subExam: 1,
          sourceTag: "USABO Open",
          unit: "cM",
          acceptedAnswers: ["22","22.0"],
          tolerance: {"value":22,"relTol":0.005,"absTol":0.1},
          placeholder: "Nhập khoảng cách bản đồ hai gen ngoài cùng (cM)...",
          promptHtml: `<p>Lai phân tích cá thể dị hợp tử ba cặp gen liên kết <code>(A,a)</code>, <code>(B,b)</code>, <code>(E,e)</code> thu được <code>1000</code> cá thể đời con gồm: <code>394 A B E</code>; <code>396 a b e</code>; <code>68 A b E</code>; <code>72 a B e</code>; <code>31 A B e</code>; <code>29 a b E</code>; <code>5 A b e</code>; <code>5 a B E</code>. Tính khoảng cách bản đồ di truyền cộng gộp (theo đơn vị <code>cM</code>) giữa hai locus nằm ở hai đầu mút ngoài cùng.</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Phân nhóm 4 lớp giao tử phép lai 3 điểm:</b> Tổng số cá thể đời con lai phân tích là <code>N = 1000</code>, chia thành 4 cặp đối xứng: (1) <i>Nhóm liên kết gốc lớn nhất (P):</i> <code>394 ABE + 396 abe = 790</code>; (2) <i>Nhóm trao đổi chéo đơn vùng I (SCO₁):</i> <code>68 AbE + 72 aBe = 140</code>; (3) <i>Nhóm trao đổi chéo đơn vùng II (SCO₂):</i> <code>31 ABe + 29 abE = 60</code>; (4) <i>Nhóm trao đổi chéo kép nhỏ nhất (DCO):</i> <code>5 Abe + 5 aBE = 10</code>. Đơn vị bản đồ: <code>1% tần số TĐC = 1 cM</code>.</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Trong trao đổi chéo kép (DCO), chỉ có <b>locus nằm ở chính giữa</b> bị hoán đổi vị trí so với hai locus hai đầu khi đối chiếu với nhóm gốc P. So sánh giao tử gốc <code>A B E</code> với giao tử chéo kép <code>a B E</code> (hoặc <code>a b e</code> với <code>A b e</code>), thấy chỉ có cặp <b><code>A/a</code></b> đổi chỗ so với <code>B</code> và <code>E</code> ⇒ <b>Locus <code>A</code> nằm ở giữa</b>, trật tự đúng trên NST là <b><code>B — A — E</code></b> (kiểu gen P: <code>BAE / bae</code>). Công thức bản đồ cộng gộp Sturtevant:</p><div class="math-block">d(B–A) = ${FE("SCO₁ + DCO", "N")} × 100 cM &nbsp;;&nbsp; d(A–E) = ${FE("SCO₂ + DCO", "N")} × 100 cM &nbsp;⇒&nbsp; d(B–E) = d(B–A) + d(A–E)</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Thay số lượng cá thể từng lớp trao đổi chéo vào hai khoảng kề nhau rồi cộng gộp hai đoạn:</p><div class="math-block">d(B–A) = ${FE("(68 + 72) + (5 + 5)", "1000")} × 100 = ${FE("150", "1000")} × 100 = 15.0 cM</div><div class="math-block">d(A–E) = ${FE("(31 + 29) + (5 + 5)", "1000")} × 100 = ${FE("70", "1000")} × 100 = 7.0 cM &nbsp;⇒&nbsp; d(B–E) = 15.0 + 7.0 = 22.0 cM</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm tra tổng mẫu <code>790 + 140 + 60 + 10 = 1000</code> và hệ số nhiễu <code>I = 1 − 0.01 ÷ (0.15 × 0.07) ≈ 4.8% &gt; 0</code> (nhiễu dương hợp lý sinh học). Chú ý mỗi biến cố trao đổi chéo kép (<code>1.0%</code>) gồm 2 điểm gãy nối nên phải được cộng <b>2 lần</b> vào khoảng cách bản đồ hai đầu mút (<code>14% + 6% + 2 × 1% = <b>22 cM</b></code>). <i>Bẫy cần tránh:</i> (1) Tính tần số tái tổ hợp 2 điểm trực tiếp giữa B và E làm sót mất nhóm chéo kép <code>(140 + 60)/1000 = 20 cM</code> (sai!); (2) Mặc định thứ tự chữ cái <code>A — B — E</code> không đối chiếu nhóm chéo kép (sẽ ra sai <code>29 cM</code> hoặc <code>15 cM</code>).</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "eco",
          topicId: 306,
          subExam: 2,
          sourceTag: "British Biology Olympiad (BBO)",
          unit: "cá thể",
          acceptedAnswers: ["640"],
          tolerance: {"value":640,"relTol":0.005,"absTol":0.5},
          placeholder: "Nhập kích thước quần thể ước lượng N...",
          promptHtml: `<p>Trong khảo sát quần thể bọ cánh cứng ở một khu bảo tồn kín bằng phương pháp bắt – đánh dấu – thả lại Lincoln–Petersen: Đợt 1 bắt và chấm sơn <code>M = 100</code> con rồi thả lại. Biết lớp sơn đánh dấu bị tróc mất ở đúng <code>20%</code> số cá thể trước khi tiến hành bắt đợt 2 (việc chấm sơn không ảnh hưởng tỉ lệ sống hay khả năng bị bắt). Đợt 2 bắt ngẫu nhiên <code>C = 120</code> con thì đếm được <code>R = 15</code> con còn dấu sơn. Tính kích thước ước lượng thực <code>N</code> của quần thể bọ cánh cứng.</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đơn vị:</b> Số bọ cánh cứng bắt và đánh dấu ban đầu <code>M = 100 cá thể</code>; tỉ lệ bong tróc mất dấu sơn trước đợt 2 là <code>δ = 20% = 0.20</code> (tỉ lệ sống sót không đổi nên tổng kích thước quần thể <code>N</code> bảo toàn). Ở đợt bắt thứ 2: tổng số cá thể bắt ngẫu nhiên <code>C = 120 cá thể</code>, số cá thể bắt lại còn nhìn thấy vết sơn <code>R = 15 cá thể</code>.</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Do <code>20%</code> vết sơn bị tróc mất nên ngay trước thời điểm thu mẫu đợt 2, số cá thể thực sự còn mang dấu sơn lưu hành trong quần thể chỉ còn là <code>M' = M × (1 − δ)</code>. Khi quần thể trộn đều ngẫu nhiên, tỉ lệ cá thể mang dấu sơn trong mẫu đợt 2 bằng đúng tỉ lệ cá thể còn dấu sơn trong toàn quần thể (công thức Lincoln–Petersen hiệu chỉnh mất dấu):</p><div class="math-block">M' = M × (1 − δ) &nbsp;;&nbsp; ${FE("R", "C")} = ${FE("M'", "N")} &nbsp;⇒&nbsp; N = ${FE("M' × C", "R")}</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Tính số cá thể còn giữ dấu sơn thực tế <code>M'</code> rồi thay vào công thức ước lượng <code>N</code>:</p><div class="math-block">M' = 100 × (1 − 0.20) = 100 × 0.80 = 80 cá thể &nbsp;⇒&nbsp; N = ${FE("80 × 120", "15")} = 80 × 8 = 640 cá thể</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm tra ngược: trong đàn <code>640</code> con có <code>80</code> con còn dấu sơn (chiếm tỉ lệ <code>80 ÷ 640 = 1/8 = 12.5%</code>); khi bắt ngẫu nhiên <code>C = 120</code> con ở đợt 2 thì kỳ vọng số con còn sơn là <code>120 × (1/8) = 15 con</code> (trùng khớp 100% với <code>R = 15</code>!). <i>Bẫy cần tránh:</i> Nếu bỏ qua dữ kiện rụng dấu <code>20%</code> mà áp thẳng <code>N = (100 × 120) ÷ 15 = 800 cá thể</code> sẽ mắc sai số phóng đại kích thước quần thể thêm <code>+25%</code> (đây là nguyên tắc sống còn trong điều tra bảo tồn thực địa: mất thẻ đánh dấu luôn làm công thức thô ước lượng vọt lố quy mô quần thể!).</p>`
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 8 (CẤP 3 — LỚP 10–11 CHUYÊN THPT & QUỐC GIA): OLYMPIC 30/4 & DUYÊN HẢI BẮC BỘ
       ---------------------------------------------------------------------- */
    {
      id: "bio_exam_08",
      level: 3,
      sourceBadge: "Olympic 30/4 & Duyên Hải Bắc Bộ",
      title: "Đề Thi Số 8 (Cấp 3): Tuyển Chọn Chuyên THPT Olympic 30/4 & Duyên Hải",
      subtitle: "Độc tố cá nóc TTX khóa kênh Na⁺, áp suất âm mạch gỗ Cohesion–Tension, phân luồng enzyme Km thấp/cao, sinh trưởng kép diauxic Operon Lac, truyền tin synap ACh, áp suất trương thế nước, hoán vị 1 giới ruồi giấm và bảng sống R₀.",
      description: "Rèn luyện bản lĩnh lập luận cơ chế sinh lý và di truyền định lượng sâu của khối THPT Chuyên Việt Nam: thế nước, điện thế màng, hoán vị 2 giới, Operon và bảng sống.",
      durationMinutes: 60,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "anim",
          topicId: 305,
          subExam: 1,
          sourceTag: "Duyên Hải Bắc Bộ",
          promptHtml: `<p>Độc tố <b>Tetrodotoxin (TTX)</b> trong gan và buồng trứng cá nóc là chất độc thần kinh cực mạnh gắn đặc hiệu bít kín lỗ kênh <code>Na⁺</code> đóng mở theo điện thế trên màng sợi trục nơron, nhưng không ảnh hưởng đến các kênh rò <code>K⁺</code> và bơm <code>Na⁺/K⁺-ATPase</code>. Nếu ngâm một sợi trục thần kinh vào dung dịch chứa TTX nồng độ bão hòa rồi kích thích điện vượt ngưỡng, hiện tượng nào sẽ xảy ra?</p>`,
          options: [
            { key: "A", html: `Điện thế nghỉ ban đầu sụt ngay về <code>0 mV</code> ngay cả trước khi kích thích điện.` },
            { key: "B", html: `Điện thế nghỉ gần như giữ nguyên quanh <code>−70 mV</code>, nhưng khi kích thích màng không thể phát sinh pha khử cực đảo cực của điện thế hoạt động.` },
            { key: "C", html: `Điện thế hoạt động vẫn vọt lên đỉnh <code>+45 mV</code> nhưng bị kẹt mãi ở đỉnh không tái phân cực được.` },
            { key: "D", html: `Tốc độ dẫn truyền xung thần kinh tăng gấp đôi do giảm rò rỉ ion qua màng.` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Phân tích bản chất dòng ion của điện thế nghỉ so với điện thế hoạt động (mô hình Hodgkin–Huxley):</b> Ở trạng thái nghỉ, các kênh <code>Na⁺</code> đóng mở theo điện thế vốn đã đóng kín, nên điện thế nghỉ (<code>V<sub>m</sub> ≈ −70 mV</code>) được thiết lập chủ yếu bởi sự khuếch tán <code>K⁺</code> ra ngoài qua <b>kênh rò <code>K⁺</code></b> cùng gradien duy trì bởi <b>bơm <code>Na⁺/K⁺-ATPase</code></b>. Ngược lại, pha khử cực và đảo cực vọt lên <code>+35..+45 mV</code> khi kích thích vượt ngưỡng phụ thuộc tuyệt đối vào vòng phản hồi dương mở ồ ạt <b>kênh <code>Na⁺</code> đóng mở theo điện thế</b>:</p><div class="math-block">Có TTX bão hòa: g<sub>K (rò)</sub> bình thường ⇒ V<sub>nghỉ</sub> ≈ −70 mV &nbsp;|&nbsp; Khi kích thích: g<sub>Na (điện thế)</sub> = 0 ⇒ Mất hoàn toàn xung điện thế hoạt động!</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Điện thế nghỉ không hề sụt về <code>0 mV</code> vì kênh rò <code>K⁺</code> và bơm <code>Na⁺/K⁺-ATPase</code> hoàn toàn không bị TTX ức chế (thậm chí việc chặn dòng rò nhỏ qua kênh <code>Na⁺</code> còn làm màng hơi tăng phân cực nhẹ thêm <code>1–2 mV</code> về sát thế cân bằng Nernst <code>E<sub>K</sub></code>).</li><li><b>Phương án B (ĐÚNG):</b> Điện thế nghỉ vẫn bảo toàn quanh <code>−70 mV</code>, nhưng khi kích thích vượt ngưỡng, nút chặn TTX ở miệng ngoài kênh <code>Na⁺</code> điện thế ngăn dòng <code>Na⁺</code> tràn vào bào tương, dập tắt hoàn toàn pha khử cực – đảo cực và làm liệt dẫn truyền xung thần kinh tới cơ hô hấp.</li><li><b>Phương án C (SAI):</b> Hiện tượng vọt lên đỉnh dương nhưng kéo dài không tái phân cực được xảy ra khi dùng chất chặn <b>kênh <code>K⁺</code> điện thế</b> (như <i>TEA</i>) hoặc độc tố giữ cổng bất hoạt kênh <code>Na⁺</code> luôn mở (như độc tố bọ cạp), trái ngược với TTX vốn khóa kênh <code>Na⁺</code> ngay từ đầu không cho khử cực.</li><li><b>Phương án D (SAI):</b> Khi không thể khởi phát dòng <code>Na⁺</code> hướng nội, sóng khử cực tắt lịm tại chỗ (tốc độ dẫn truyền điện thế hoạt động bằng <code>0</code>) chứ không thể tăng gấp đôi.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "plant",
          topicId: 304,
          subExam: 1,
          sourceTag: "Duyên Hải Bắc Bộ",
          promptHtml: `<p>Trong mạch gỗ (xylem) của thân cây gỗ cao đang thoát hơi nước mạnh vào buổi trưa nắng gắt, thành phần thế áp suất <code>Ψp</code> và thế chất tan <code>Ψs</code> của dịch mạch gỗ có đặc điểm nào sau đây?</p>`,
          options: [
            { key: "A", html: `<code>Ψp</code> dương rất lớn (<code>+1.5 MPa</code>) đẩy nước từ rễ lên ngọn và <code>Ψs</code> rất âm (<code>−2.0 MPa</code>).` },
            { key: "B", html: `<code>Ψp</code> mang giá trị <b>âm</b> (lực căng hút do thoát hơi nước kéo cột nước, VD <code>−1.2 MPa</code>) còn dịch mạch gỗ rất loãng nên <code>Ψs</code> gần bằng <code>0</code> (VD <code>−0.05 MPa</code>).` },
            { key: "C", html: `Cả <code>Ψp</code> và <code>Ψs</code> trong ống mạch gỗ đều bằng <code>0 MPa</code> vì tế bào mạch gỗ là tế bào chết.` },
            { key: "D", html: `<code>Ψp</code> luôn bằng không còn nước chỉ dâng lên nhờ áp suất thẩm thấu rất cao trong lòng mạch gỗ.` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Phân tích cơ học chất lưu của thuyết Căng – Gắn kết (Cohesion–Tension) trong ống mạch gỗ:</b> Buổi trưa nắng gắt, nước bốc hơi mãnh liệt từ các mặt khum vi mao quản trên vách tế bào nhu mô lá tạo ra sức căng bề mặt cực lớn kéo ngược cột nước liên tục từ lá xuống thân và rễ. Vì các quản bào và mạch ống xylem là những ống dẫn rỗng bằng tế bào chết hóa gỗ cứng (không có màng sinh chất ngăn ngang), dòng dịch mạch gỗ là dung dịch muối khoáng rất loãng chuyển động theo dòng khối dưới <b>áp suất thủy tĩnh âm (trạng thái chịu lực kéo căng)</b>:</p><div class="math-block">Dịch mạch gỗ buổi trưa: Ψ<sub>p</sub> &lt; 0 (VD: −1.0 đến −2.0 MPa) &nbsp;;&nbsp; Ψ<sub>s</sub> ≈ −0.02 đến −0.05 MPa (≈ 0) &nbsp;⇒&nbsp; Ψ<sub>w</sub> = Ψ<sub>p</sub> + Ψ<sub>s</sub> &lt; 0</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Cặp thông số <code>Ψ<sub>p</sub></code> dương lớn (<code>+1.0..+1.5 MPa</code>) đi kèm dịch đặc giàu đường saccarozơ có <code>Ψ<sub>s</sub></code> rất âm (<code>−2.0 MPa</code>) là đặc trưng của <b>ống rây mạch dây (phloem)</b> vận chuyển dòng đẩy áp suất Münch từ cơ quan nguồn tới cơ quan chứa, hoàn toàn không phải mạch gỗ xylem! (Áp suất rễ dương ở mạch gỗ chỉ khoảng <code>+0.1 MPa</code> vào ban đêm ẩm và biến mất hoàn toàn vào buổi trưa).</li><li><b>Phương án B (ĐÚNG):</b> Phản ánh chính xác trạng thái vật lý thực tế đo bằng buồng áp lực Scholander: cột nước trong xylem chịu <b>thế áp suất âm <code>Ψ<sub>p</sub> &lt; 0</code></b> (vì vậy nếu chích kim vào mạch gỗ buổi trưa không khí sẽ bị hút tụt vào gây tắc mạch <i>cavitation</i> chứ dịch không phun ra!), đồng thời nồng độ khoáng rất loãng nên <code>Ψ<sub>s</sub></code> xấp xỉ <code>0</code>.</li><li><b>Phương án C (SAI):</b> Dù tế bào mạch gỗ đã chết và tiêu biến nguyên sinh chất, cột chất lỏng bên trong lòng ống vẫn chịu lực căng cơ học thực sự (<code>Ψ<sub>p</sub> &lt; 0</code>) và vẫn chứa các ion khoáng hòa tan (<code>Ψ<sub>s</sub> &lt; 0</code>).</li><li><b>Phương án D (SAI):</b> Dọc lòng ống mạch gỗ thông suốt từ rễ lên lá không hề có màng bán thấm ngăn cách nên chênh lệch thẩm thấu không thể kéo dòng khối lên ngọn cây cao hàng chục mét; động lực chính bắt buộc phải là gradien thế áp suất âm <code>ΔΨ<sub>p</sub></code>.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "cell",
          topicId: 301,
          subExam: 4,
          sourceTag: "Olympic 30/4",
          promptHtml: `<p>Một tế bào gan sử dụng cùng một cơ chất <i>glucose-6-phosphate</i> tại điểm ngã ba chuyển hóa cho hai enzyme khác nhau là <code>E₁</code> (có <code>Km₁ = 0.05 mM</code>) và <code>E₂</code> (có <code>Km₂ = 5.0 mM</code>), biết hai enzyme có cùng mức <code>Vmax</code> trong tế bào. Khi nồng độ glucose-6-phosphate nội bào ở mức sinh lý thấp <code>0.10 mM</code>, khẳng định nào sau đây đúng?</p>`,
          options: [
            { key: "A", html: `Tốc độ chuyển hóa qua <code>E₂</code> nhanh gấp 100 lần qua <code>E₁</code>.` },
            { key: "B", html: `Enzyme <code>E₁</code> hoạt động ở mức <code>2/3 Vmax</code> (chiếm ưu thế tuyệt đối), trong khi <code>E₂</code> mới chỉ đạt chưa tới <code>2% Vmax</code>.` },
            { key: "C", html: `Cả hai enzyme đều đã bão hòa đạt <code>100% Vmax</code>.` },
            { key: "D", html: `Enzyme có <code>Km</code> lớn hơn (<code>E₂</code>) luôn có ái lực gắn cơ chất mạnh hơn ở nồng độ thấp.` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Phân tích định lượng phân luồng trao đổi chất tại nồng độ cơ chất thấp <code>[S] = 0.10 mM</code>:</b> Thay <code>[S] = 0.10 mM</code> cùng <code>K<sub>m1</sub> = 0.05 mM</code> và <code>K<sub>m2</sub> = 5.0 mM</code> vào phương trình Michaelis–Menten cho từng nhánh enzyme (cùng giá trị <code>V<sub>max</sub></code>):</p><div class="math-block">v₁ = ${FE("0.10", "0.05 + 0.10")} V<sub>max</sub> = ${FE("0.10", "0.15")} V<sub>max</sub> = ${FE("2", "3")} V<sub>max</sub> ≈ 66.7% V<sub>max</sub> &nbsp;;&nbsp; v₂ = ${FE("0.10", "5.0 + 0.10")} V<sub>max</sub> = ${FE("1", "51")} V<sub>max</sub> ≈ 1.96% V<sub>max</sub></div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Ngược chiều hoàn toàn! Tỉ số tốc độ thực tế là <code>v₁ ÷ v₂ = (2/3) ÷ (1/51) = 34</code> lần nghiêng về phía <b><code>E₁</code> nhanh hơn <code>E₂</code> gấp 34 lần</b> chứ không phải <code>E₂</code> nhanh gấp 100 lần <code>E₁</code>.</li><li><b>Phương án B (ĐÚNG):</b> Nhờ <code>K<sub>m1</sub> = 0.05 mM</code> rất nhỏ (ái lực cao), tại <code>[S] = 0.10 mM = 2 K<sub>m1</sub></code> enzyme <code>E₁</code> đã đạt <code>${FE("2", "3")} V<sub>max</sub></code> thu hút hơn 97% dòng cơ chất; trong khi <code>E₂</code> (<code>K<sub>m2</sub> = 5.0 mM</code>) chỉ hoạt động ở mức <code>1.96% V<sub>max</sub> &lt; 2% V<sub>max</sub></code> và chỉ mở luồng dự trữ khi nồng độ cơ chất dâng cao sau bữa ăn (giống cơ chế phối hợp giữa <i>hexokinase</i> và <i>glucokinase</i> ở động vật có vú!).</li><li><b>Phương án C (SAI):</b> Trạng thái bão hòa tiệm cận <code>100% V<sub>max</sub></code> đòi hỏi nồng độ cơ chất vượt rất xa hằng số Michaelis (<code>[S] ≫ K<sub>m</sub></code>, thường gấp hàng chục lần <code>K<sub>m</sub></code>); ở <code>0.10 mM</code> cả hai enzyme đều chưa bão hòa.</li><li><b>Phương án D (SAI):</b> Giá trị <code>K<sub>m</sub></code> là nồng độ cơ chất cần để đạt <code>0.5 V<sub>max</sub></code> nên <b>tỉ lệ nghịch</b> với ái lực biểu kiến đối với cơ chất: <code>K<sub>m</sub></code> càng lớn (<code>E₂</code>) chứng tỏ ái lực gắn cơ chất ở nồng độ thấp càng <b>yếu</b>!</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "mol",
          topicId: 302,
          subExam: 3,
          sourceTag: "Duyên Hải Bắc Bộ",
          promptHtml: `<p>Nuôi vi khuẩn <i>E. coli</i> kiểu dại trong bình nuôi cấy chứa hỗn hợp hai nguồn đường gồm một lượng hạn chế <b>D-glucose</b> và một lượng dư <b>lactose</b>, người ta thu được đường cong sinh trưởng kép (<i>diauxic growth</i>) gồm pha tăng trưởng 1, một pha dừng ngắn ở giữa, rồi đến pha tăng trưởng 2. Xác định tính Đúng/Sai của mỗi nhận định sau:</p>`,
          statements: [
            { html: `Trong pha tăng trưởng 1, vi khuẩn ưu tiên tiêu thụ D-glucose; sự vận chuyển tích cực glucose làm nồng độ <code>cAMP</code> nội bào giữ ở mức rất thấp nên Operon Lac hầu như chưa được phiên mã mạnh dù có mặt lactose.`, isTrue: true },
            { html: `Ở pha dừng ngắn giữa hai pha tăng trưởng, glucose vừa cạn kiệt làm nồng độ <code>cAMP</code> tăng vọt tạo phức <code>cAMP–CAP</code>, đồng thời allolactose bất hoạt <code>LacI</code> giúp vi khuẩn tổng hợp bộ enzyme phân giải lactose.`, isTrue: true },
            { html: `Nếu dùng chủng đột biến mất chức năng gen <code>lacI⁻</code> nuôi trong cùng hỗn hợp glucose + lactose này thì Operon Lac sẽ được phiên mã ở mức tối đa 100% ngay từ đầu pha 1 bất chấp sự có mặt của glucose.`, isTrue: false },
            { html: `Enzyme <i>galactoside permease</i> (sản phẩm của gen <code>lacY</code>) nằm trên màng sinh chất có vai trò đồng vận chuyển lactose cùng proton <code>H⁺</code> đi vào tế bào.`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Hai tầng kiểm soát Âm tính – Dương tính của Operon Lac trong sinh trưởng kép (Jacobs–Monod):</b> Operon Lac chỉ đạt tốc độ phiên mã cực đại (<code>100%</code>) khi thỏa mãn đồng thời 2 chốt điều hòa: (1) <i>Mở phanh âm tính:</i> có chất cảm ứng allolactose kéo protein ức chế <code>LacI</code> khỏi vùng vận hành <code>O</code>; (2) <i>Đạp ga dương tính (ức chế dị hóa):</i> vắng mặt glucose giúp enzyme <i>adenylate cyclase</i> tổng hợp nhiều <code>cAMP</code> kết hợp protein <code>CAP</code> bám vào vị trí trước promoter <code>P</code>, uốn cong ADN tuyển mộ ARN polymerase gắn chặt.</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Trong pha tăng trưởng 1 khi D-glucose còn dồi dào, hệ thống vận chuyển photphotransferase (PTS) của glucose vừa ức chế trực tiếp kênh <code>LacY</code> (<i>loại trừ chất cảm ứng</i>) vừa ức chế <i>adenylate cyclase</i> làm nồng độ <code>cAMP</code> nội bào rất thấp; thiếu phức <code>cAMP–CAP</code> khiến Operon Lac bị kìm hãm để vi khuẩn ưu tiên khai thác nguồn đường đơn glucose tiết kiệm năng lượng nhất.</li><li><b>b) [ĐÚNG]:</b> Pha dừng ngắn ở giữa đường cong sinh trưởng kép chính là thời gian tái lập trình biểu hiện gen: glucose vừa cạn làm <code>cAMP</code> tăng vọt tạo phức kích hoạt <code>cAMP–CAP</code> gắn vào promoter, phối hợp với allolactose giải phóng vùng <code>O</code> để phiên mã – dịch mã ồ ạt bộ ba protein xử lý lactose trước khi bước vào pha tăng trưởng 2.</li><li><b>c) [SAI]:</b> Ở chủng đột biến <code>lacI⁻</code>, tuy vùng vận hành <code>O</code> hoàn toàn trống trải không có chất ức chế cản đường, nhưng bản thân promoter tự nhiên <code>P<sub>lac</sub></code> có ái lực rất yếu với ARN polymerase! Ngay từ đầu pha 1 vẫn còn D-glucose nên <b><code>cAMP</code> rất thấp (không có phức kích hoạt dương tính <code>cAMP–CAP</code>)</b>, do đó Operon Lac chỉ phiên mã rỉ rả ở <b>mức nền thấp khoảng <code>2%–5%</code></b> chứ hoàn toàn không thể đạt mức tối đa <code>100%</code>!</li><li><b>d) [ĐÚNG]:</b> Sản phẩm của gen cấu trúc <code>lacY</code> là protein xuyên màng <i>β-galactoside permease</i> hoạt động theo cơ chế vận chuyển chủ động thứ cấp (<code>Lactose / H⁺ symporter</code>), tận dụng thế năng gradien điện hóa proton xuyên màng sinh chất để bơm tích lũy lactose vào trong tế bào vi khuẩn.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "anim",
          topicId: 305,
          subExam: 3,
          sourceTag: "Chuyên Sinh THPT",
          promptHtml: `<p>Xét quá trình truyền tin qua một <b>synap hóa học</b> dùng chất dẫn truyền thần kinh kích thích <i>acetylcholine (ACh)</i> tại bản vận động cơ xương. Xác định tính Đúng/Sai của mỗi mệnh đề sau:</p>`,
          statements: [
            { html: `Khi xung điện thế hoạt động lan tới chùy synap, sự khử cực màng trước synap làm mở các kênh <code>Ca²⁺</code> đóng mở theo điện thế khiến dòng <code>Ca²⁺</code> tràn vào chùy kích hoạt xuất bào các túi chứa <code>ACh</code>.`, isTrue: true },
            { html: `Các phân tử <code>ACh</code> đi xuyên qua kênh màng vào sâu bên trong bào tương sợi cơ rồi mới gắn vào thụ thể nội bào trong nhân tế bào cơ.`, isTrue: false },
            { html: `Nếu bị nhiễm chất độc ức chế không thuận nghịch enzyme <i>acetylcholinesterase</i> (như thuốc trừ sâu lân hữu cơ), <code>ACh</code> không bị phân giải tích tụ mãi ở khe synap gây co cứng/co giật cơ liên tục.`, isTrue: true },
            { html: `Sự truyền tin qua synap hóa học có tính chất hai chiều đối xứng hoàn toàn: xung từ màng sợi cơ cũng có thể phóng ngược trở lại chùy synap của nơron vận động.`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Chuỗi chuyển đổi tín hiệu Điện → Hóa → Điện tại synap thần kinh – cơ xương:</b> Tại bản vận động cơ vân, khe synap rộng khoảng <code>20–50 nm</code> ngăn cách hoàn toàn bào tương chùy nơron vận động với màng sợi cơ nên dòng điện không nhảy qua trực tiếp được mà phải chuyển sang chất trung gian hóa học <i>acetylcholine (ACh)</i> theo trình tự 4 bước một chiều: Khử cực chùy trước → Mở kênh <code>Ca²⁺</code> điện thế → Dung hợp túi xuất bào <code>ACh</code> → Mở kênh thụ thể nicotinic cho <code>Na⁺</code> tràn vào màng sau → Thủy phân nhanh <code>ACh</code> bởi enzyme <i>acetylcholinesterase</i>.</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Khi điện thế hoạt động lan đến tận cùng sợi trục làm khử cực màng trước synap, các kênh <code>Ca²⁺</code> đóng mở theo điện thế bật mở cho <code>Ca²⁺</code> ngoại bào (nồng độ cao gấp ~10 000 lần nội bào) tràn vào chùy synap, gắn lên protein cảm biến <i>synaptotagmin</i> kích hoạt phức hợp SNARE hòa màng các túi synap giải phóng <code>ACh</code> ra khe synap.</li><li><b>b) [SAI]:</b> Phân tử <code>ACh</code> mang nhóm amoni bậc bốn tích điện dương ưa nước nên <b>hoàn toàn không đi xuyên vào bào tương hay nhân tế bào cơ</b>! Thụ thể của <code>ACh</code> tại cơ xương là <b>thụ thể nicotinic nằm ngay trên màng sinh chất sau synap</b> (bản chất là kênh ion đóng mở theo phối tử: khi 2 phân tử <code>ACh</code> gắn vào mặt ngoài, kênh mở cho dòng <code>Na⁺</code> ồ ạt tràn vào gây khử cực màng sợi cơ).</li><li><b>c) [ĐÚNG]:</b> Bình thường enzyme <i>acetylcholinesterase (AChE)</i> tại khe synap thủy phân <code>ACh → Choline + Acetate</code> chỉ trong vài mili-giây để kết thúc xung. Các hợp chất lân hữu cơ (Sarin, Parathion) photphoryl hóa khóa chết trung tâm hoạt động của <code>AChE</code> khiến <code>ACh</code> ứ đọng kích thích thụ thể sau synap liên miên, gây co giật và liệt cứng cơ hô hấp.</li><li><b>d) [SAI]:</b> Khác với synap điện, truyền tin qua synap hóa học có tính <b>định hướng một chiều nghiêm ngặt</b> (chỉ đi từ màng trước sang màng sau synap) vì các túi chứa chất dẫn truyền thần kinh cùng bộ máy xuất bào phụ thuộc <code>Ca²⁺</code> chỉ tồn tại ở chùy trước synap, còn các thụ thể nhận diện <code>ACh</code> chỉ tập trung ở màng sau synap!</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "plant",
          topicId: 304,
          subExam: 2,
          sourceTag: "Olympic 30/4",
          unit: "MPa",
          acceptedAnswers: ["0.35","0.352","0.3521"],
          tolerance: {"value":0.3521,"relTol":0.015,"absTol":0.006},
          placeholder: "Nhập áp suất trương Ψp khi cân bằng (MPa)...",
          promptHtml: `<p>Thả một mảnh mô thực vật có thế thẩm thấu dịch bào <code>Ψs = −1.10 MPa</code> (coi không đổi do thành tế bào cứng) vào cốc chứa dung dịch muối <code>NaCl</code> nồng độ <code>C = 0.15 M</code> ở nhiệt độ <code>T = 27 °C</code> (<code>300 K</code>) đặt thoáng ngoài khí quyển. Biết ở nồng độ này <code>NaCl</code> phân ly hoàn toàn thành 2 ion (<code>i = 2</code>), màng sinh chất không thấm <code>NaCl</code> và hằng số khí <code>R = 0.00831 L·MPa/(mol·K)</code>. Tính <b>áp suất trương nước</b> <code>Ψp</code> của tế bào khi đạt cân bằng thế nước với dung dịch (theo đơn vị MPa, làm tròn đến 2 chữ số thập phân).</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đơn vị:</b> Thế thẩm thấu (thế chất tan) của dịch bào là <code>Ψ<sub>s (tb)</sub> = −1.10 MPa</code>. Dung dịch bên ngoài là <code>NaCl</code> nồng độ <code>C = 0.15 mol/L</code>, hệ số điện ly Van't Hoff <code>i = 2</code> (do <code>NaCl → Na⁺ + Cl⁻</code>), hằng số khí <code>R = 0.00831 L·MPa/(mol·K)</code>. Quy đổi nhiệt độ tuyệt đối Kelvin: <code>T = 27 + 273 = 300 K</code>. Cốc đặt thoáng ngoài khí quyển nên thế áp suất của dung dịch ngoài là <code>Ψ<sub>p (dd)</sub> = 0 MPa</code>.</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Thế nước <code>Ψ<sub>w</sub> = Ψ<sub>s</sub> + Ψ<sub>p</sub></code> quyết định chiều thẩm thấu nước. Thế nước của dung dịch muối thoáng khí bằng thế thẩm thấu Van't Hoff <code>Ψ<sub>dd</sub> = −iCRT</code>. Nước đi vào tế bào cho tới khi đạt cân bằng nhiệt động học (<code>Ψ<sub>tb</sub> = Ψ<sub>dd</sub></code>):</p><div class="math-block">Ψ<sub>dd</sub> = −i × C × R × T &nbsp;;&nbsp; Ψ<sub>s (tb)</sub> + Ψ<sub>p (tb)</sub> = Ψ<sub>dd</sub> &nbsp;⇒&nbsp; Ψ<sub>p (tb)</sub> = Ψ<sub>dd</sub> − Ψ<sub>s (tb)</sub></div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Tính thế nước của dung dịch <code>NaCl 0.15 M</code> ở <code>300 K</code> rồi giải tìm áp suất trương <code>Ψ<sub>p (tb)</sub></code>:</p><div class="math-block">Ψ<sub>dd</sub> = −2 × 0.15 × 0.00831 × 300 = −0.30 × 2.493 = −0.7479 MPa</div><div class="math-block">Ψ<sub>p (tb)</sub> = −0.7479 − (−1.10) = 1.10 − 0.7479 = +0.3521 MPa ≈ 0.35 MPa</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm tra cân bằng thế nước: <code>Ψ<sub>tb</sub> = −1.10 + 0.3521 = −0.7479 MPa = Ψ<sub>dd</sub></code>; giá trị <code>Ψ<sub>p</sub> = +0.35 MPa &gt; 0</code> chứng tỏ dung dịch ngoài nhược trương hơn dịch bào nên tế bào hút nước tạo áp suất trương căng thành tế bào. <i>Bẫy cần tránh:</i> (1) Quên hệ số điện ly <code>i = 2</code> của <code>NaCl</code> (tính nhầm <code>Ψ<sub>dd</sub> = −0.374 MPa</code> ra <code>0.73 MPa</code>); (2) Thay trực tiếp độ C (<code>27</code>) thay vì độ Kelvin (<code>300 K</code>); (3) Nếu tính ra <code>Ψ<sub>p</sub> &lt; 0</code> ở tế bào ngập trong dung dịch thì phải kết luận co nguyên sinh (<code>Ψ<sub>p</sub> = 0</code>), nhưng ở đây <code>Ψ<sub>p</sub> = +0.35 MPa &gt; 0</code> hoàn toàn hợp lệ.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "gen",
          topicId: 303,
          subExam: 4,
          sourceTag: "Olympic 30/4",
          unit: "%",
          acceptedAnswers: ["54","54.0"],
          tolerance: {"value":54,"relTol":0.005,"absTol":0.1},
          placeholder: "Nhập tỉ lệ % kiểu hình A-B- ở đời con...",
          promptHtml: `<p>Ở ruồi giấm (<i>Drosophila melanogaster</i>), cho ruồi cái dị hợp tử chéo <code>Ab / aB</code> (có tần số hoán vị gen giữa hai locus A và B là <code>f = 16%</code>) giao phối với ruồi đực dị hợp tử đều <code>AB / ab</code> (biết ở ruồi giấm đực <b>hoàn toàn không xảy ra hoán vị gen</b>). Tính tỉ lệ phần trăm (<code>%</code>) cá thể đời con thu được mang kiểu hình trội về cả hai tính trạng (<code>A-B-</code>).</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đơn vị:</b> Phép lai ở ruồi giấm: mẹ dị hợp chéo <code>♀ Ab / aB</code> có tần số hoán vị gen <code>f = 16% = 0.16</code>; bố dị hợp đều <code>♂ AB / ab</code> liên kết gen hoàn toàn (<code>f<sub>♂</sub> = 0%</code> — đặc trưng sinh học riêng của ruồi giấm đực không có trao đổi chéo giảm phân). Kết quả tính theo đơn vị phần trăm (<code>%</code>).</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Ruồi cái <code>Ab / aB</code> tạo 2 loại trứng hoán vị <code><u>AB</u> = <u>ab</u> = ${FE("f", "2")}</code> và 2 loại trứng liên kết <code><u>Ab</u> = <u>aB</u> = ${FE("1 − f", "2")}</code>. Ruồi đực <code>AB / ab</code> chỉ tạo 2 loại tinh trùng liên kết <code><u>AB</u> = <u>ab</u> = 0.50</code>. Vì cả bố và mẹ đều dị hợp tử hai cặp gen <code>(Aa, Bb) × (Aa, Bb)</code> trội hoàn toàn, ta áp dụng định lý tổng quát Morgan:</p><div class="math-block">%[aabb] = P(♀ <u>ab</u>) × P(♂ <u>ab</u>) &nbsp;;&nbsp; %[A−B−] = 50% + %[aabb]</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Tính tỉ lệ giao tử lặn của hai giới, suy ra tỉ lệ kiểu hình lặn kép <code>aabb</code> rồi cộng <code>50%</code>:</p><div class="math-block">P(♀ <u>ab</u>) = ${FE("16%", "2")} = 8% = 0.08 &nbsp;;&nbsp; P(♂ <u>ab</u>) = 50% = 0.50</div><div class="math-block">%[aabb] = 0.08 × 0.50 = 0.04 = 4% &nbsp;⇒&nbsp; %[A−B−] = 50% + 4% = 54%</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm chứng trực tiếp bằng bảng Punnett không dùng công thức tắt: tinh trùng <code>0.50 <u>AB</u></code> thụ tinh với mọi loại trứng (<code>1.00</code>) đều cho <code>A−B−</code> (<code>50%</code>); tinh trùng <code>0.50 <u>ab</u></code> chỉ cho <code>A−B−</code> khi gặp trứng <code>0.08 <u>AB</u></code> (<code>0.50 × 0.08 = 4%</code>) ⇒ Tổng <code>%[A−B−] = 50% + 4% = <b>54%</b></code> (và <code>%[A−bb] = %[aaB−] = 25% − 4% = 21%</code>, tổng 4 lớp <code>54 + 21 + 21 + 4 = 100%</code>). <i>Bẫy cần tránh:</i> (1) Cho hoán vị xảy ra ở cả ruồi giấm đực (tính nhầm <code>0.08 × 0.42 = 3.36% ⇒ 53.36%</code>); (2) Nhìn nhầm ruồi cái thành dị hợp đều <code>AB / ab</code> (tính nhầm <code>0.42 × 0.50 = 21% ⇒ 71%</code>).</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "eco",
          topicId: 306,
          subExam: 4,
          sourceTag: "Olympic 30/4",
          unit: "",
          acceptedAnswers: ["1.7","1.70"],
          tolerance: {"value":1.7,"relTol":0.008,"absTol":0.02},
          placeholder: "Nhập hệ số sinh sản ròng R₀...",
          promptHtml: `<p>Theo dõi bảng sống một đoàn hệ <code>500</code> cá thể cái mới sinh (<code>x = 0</code>) của một loài động vật gặm nhấm ngắn ngày qua các năm tuổi: Năm <code>x = 0</code> có <code>500</code> con (<code>m₀ = 0</code>); Năm <code>x = 1</code> còn sống <code>300</code> con (sinh trung bình <code>m₁ = 1.5</code> con cái/mẹ); Năm <code>x = 2</code> còn sống <code>100</code> con (sinh trung bình <code>m₂ = 4.0</code> con cái/mẹ); sang Năm <code>x = 3</code> toàn bộ đều chết (<code>N₃ = 0</code>). Tính <b>hệ số sinh sản ròng</b> <code>R₀ = Σ (lₓ × mₓ)</code> của đoàn hệ này.</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đơn vị:</b> Quy mô đoàn hệ cái sơ sinh ban đầu <code>N₀ = 500 cá thể</code>. Dữ liệu sống sót và sức sinh sản con cái theo lớp tuổi <code>x</code> (năm): tại <code>x = 0</code> có <code>N₀ = 500, m₀ = 0</code>; tại <code>x = 1</code> có <code>N₁ = 300, m₁ = 1.5</code>; tại <code>x = 2</code> có <code>N₂ = 100, m₂ = 4.0</code>; tại <code>x = 3</code> có <code>N₃ = 0</code>. Hệ số sinh sản ròng <code>R₀</code> là đại lượng không thứ nguyên (số con cái trung bình thay thế 1 mẹ suốt vòng đời).</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Trong bảng sống đoàn hệ (<i>cohort life table</i>), tỉ lệ sống sót tích lũy từ lúc sơ sinh tới đầu tuổi <code>x</code> là <code>lₓ = Nₓ ÷ N₀</code>, và hệ số sinh sản ròng <code>R₀</code> bằng tổng tích số giữa tỉ lệ sống sót tích lũy với sức sinh sản đặc trưng từng tuổi:</p><div class="math-block">lₓ = ${FE("Nₓ", "N₀")} &nbsp;;&nbsp; R₀ = l₀m₀ + l₁m₁ + l₂m₂ + l₃m₃</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Tính lần lượt <code>lₓ</code> và đóng góp sinh sản <code>lₓ × mₓ</code> tại từng mốc tuổi rồi lấy tổng:</p><div class="math-block">x = 0: l₀ = ${FE("500", "500")} = 1.00 ⇒ l₀m₀ = 0 &nbsp;|&nbsp; x = 1: l₁ = ${FE("300", "500")} = 0.60 ⇒ l₁m₁ = 0.60 × 1.5 = 0.90</div><div class="math-block">x = 2: l₂ = ${FE("100", "500")} = 0.20 ⇒ l₂m₂ = 0.20 × 4.0 = 0.80 &nbsp;⇒&nbsp; R₀ = 0 + 0.90 + 0.80 = 1.70</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm chứng trực tiếp bằng tổng số con cái sinh ra của cả đoàn hệ: năm tuổi 1 có <code>300</code> mẹ sinh ra <code>300 × 1.5 = 450</code> con cái; năm tuổi 2 có <code>100</code> mẹ còn sống sinh thêm <code>100 × 4.0 = 400</code> con cái ⇒ cả đời đoàn hệ <code>500</code> cá thể cái ban đầu sinh được tổng cộng <code>450 + 400 = 850</code> con cái, tức bình quân mỗi cá thể cái sơ sinh để lại <code>R₀ = 850 ÷ 500 = <b>1.70</b></code> con cái (vì <code>R₀ = 1.70 &gt; 1</code> nên quần thể đang tăng trưởng dương!). <i>Bẫy cần tránh:</i> (1) Cộng thẳng <code>m₁ + m₂ = 1.5 + 4.0 = 5.5</code> (đó là tổng suất sinh thô chưa tính hao hụt tử vong); (2) Tính nhầm <code>l₂ = N₂ ÷ N₁ = 100 ÷ 300 = 1/3</code> (tỉ lệ sống qua 1 năm thay vì tỉ lệ sống tích lũy từ <code>N₀ = 500</code>!). </p>`
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 9 (CẤP 3 — LỚP 10–11 CHUYÊN THPT & QUỐC GIA): INBO ẤN ĐỘ • JBO NHẬT BẢN • POLISH OB
       ---------------------------------------------------------------------- */
    {
      id: "bio_exam_09",
      level: 3,
      sourceBadge: "INBO Ấn Độ • JBO Nhật Bản • Polish OB",
      title: "Đề Thi Số 9 (Cấp 3): INBO Ấn Độ, JBO Nhật Bản & Thống Kê Di Truyền Quốc Tế",
      subtitle: "Cạnh tranh điểm bù CO₂ giữa cây C₃ – C₄, điều hòa âm tính đồng ức chế Operon Trp, ái lực oxy Mb – HbF – HbA, hằng số xúc tác kcat enzyme, loài chủ chốt Robert Paine, đếm khuẩn lạc CFU/mL, kiểm định χ² Hardy–Weinberg và hệ số nhiễu bản đồ 3 điểm.",
      description: "Kết tinh tinh hoa đề thi Quốc gia Châu Á – Trung Âu (INBO Ấn Độ, JBO Nhật Bản, Olimpiada Biologiczna Ba Lan): phủ trọn 8 chuyên đề Cấp 3 với trọng tâm vi sinh học định lượng và kiểm định giả thuyết thống kê χ².",
      durationMinutes: 60,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "plant",
          topicId: 304,
          subExam: 4,
          sourceTag: "INBO Ấn Độ & JBO Nhật Bản",
          promptHtml: `<p>Đặt chung một chậu cây đậu tương khỏe mạnh (thực vật <code>C₃</code>, có điểm bù <code>CO₂</code> khoảng <code>50 ppm</code>) và một chậu cây ngô khỏe mạnh (thực vật <code>C₄</code>, có điểm bù <code>CO₂</code> dưới <code>5 ppm</code>) có cùng diện tích lá vào trong một chuông thủy tinh trong suốt đậy kín hoàn toàn, cung cấp đủ nước – dinh dưỡng khoáng và chiếu sáng liên tục tối ưu ở <code>28 °C</code>. Diễn biến sinh lý nào sau đây sẽ xảy ra theo thời gian trong chuông kính?</p>`,
          options: [
            { key: "A", html: `Cả hai cây cùng sinh trưởng tươi tốt lâu dài vì lượng <code>O₂</code> thải ra từ cây ngô bù đắp cho cây đậu tương.` },
            { key: "B", html: `Cây ngô (<code>C₄</code>) suy kiệt và chết trước vì hoạt động cố định carbon quá nhanh làm cạn sạch dự trữ ATP của lá.` },
            { key: "C", html: `Nồng độ <code>CO₂</code> trong chuông giảm dần xuống dưới <code>50 ppm</code>, khiến cây đậu tương (<code>C₃</code>) rơi xuống dưới điểm bù <code>CO₂</code> (tổng hô hấp vượt quang hợp) nên suy kiệt chết trước, còn cây ngô (<code>C₄</code>) vẫn tiếp tục đồng hóa ròng carbon.` },
            { key: "D", html: `Nồng độ <code>CO₂</code> trong chuông kính tăng dần từ <code>400 ppm</code> lên trên <code>1200 ppm</code> làm cả hai cây đóng chặt khí khổng.` }
          ],
          correctOption: "C",
          explanationHtml: `<p><b>Bước 1: Phân tích động lực học cạnh tranh carbon trong hệ kín dựa trên Điểm bù <code>CO₂</code> (<code>Γ</code>):</b> Khởi đầu không khí trong chuông kín có nồng độ <code>CO₂ ≈ 400 ppm</code> (cao hơn điểm bù của cả hai loài) nên cả đậu tương và ngô đều hấp thụ ròng <code>CO₂</code> kéo nồng độ <code>CO₂</code> trong chuông tụt giảm liên tục. Tuy nhiên, cây ngô (<code>C₄</code>) sở hữu bơm cô đặc <code>CO₂</code> bằng enzyme <i>PEP carboxylase</i> (ái lực cực cao với <code>HCO₃⁻</code>, không có hô hấp sáng) nên vẫn hút ròng <code>CO₂</code> tới tận ngưỡng <code>Γ(C₄) ≈ 0–5 ppm</code>, kéo nồng độ <code>CO₂</code> của chuông tụt xuyên qua mốc <code>50 ppm</code> xuống vùng <code>5–30 ppm</code>:</p><div class="math-block">Khi 5 ppm &lt; [CO₂]<sub>chuông</sub> &lt; 50 ppm: &nbsp;Cây đậu tương (C₃) có P<sub>thực</sub> &lt; (R<sub>ti thể</sub> + R<sub>hô hấp sáng</sub>) ⇒ Thải ròng CO₂, còn cây ngô (C₄) hút tiếp!</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Dưới ánh sáng liên tục, cả hai cây đều là sinh vật quang tự dưỡng cùng cạnh tranh tiêu thụ một nguồn <code>CO₂</code> hữu hạn trong chuông kín (chứ không phải quan hệ cộng sinh 1 thực vật – 1 động vật), nên không thể cùng sinh trưởng lâu dài khi cạn nguồn carbon.</li><li><b>Phương án B (SAI):</b> Dưới ánh sáng tối ưu, pha sáng thylakoid liên tục tái tạo <code>ATP</code> và <code>NADPH</code> dồi dào; chính cây ngô <code>C₄</code> mới là bên chiến thắng tuyệt đối trong môi trường nghèo <code>CO₂</code> nhờ triệt tiêu hô hấp sáng.</li><li><b>Phương án C (ĐÚNG):</b> Khi cây ngô rút nồng độ <code>CO₂</code> trong chuông xuống dưới <code>50 ppm</code>, enzyme <i>Rubisco</i> của cây đậu tương (<code>C₃</code>) chuyển mạnh sang phản ứng oxygenase (hô hấp sáng) làm đậu tương thất thoát ròng chất hữu cơ dự trữ thành <code>CO₂</code> — vô tình "hiến" chính lượng carbon dự trữ của mình sang nuôi cây ngô <code>C₄</code> cho đến khi đậu tương vàng úa chết trước!</li><li><b>Phương án D (SAI):</b> Trong điều kiện chiếu sáng tối ưu (<code>I ≫ I<sub>bù</sub></code>), tốc độ quang hợp lớn hơn nhiều tốc độ hô hấp nên nồng độ <code>CO₂</code> trong chuông kín bắt buộc giảm mạnh từ <code>400 ppm</code> xuống sát <code>Γ(C₄)</code> chứ không bao giờ tăng lên <code>1200 ppm</code>.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "mol",
          topicId: 302,
          subExam: 2,
          sourceTag: "JBO Nhật Bản & USABO",
          promptHtml: `<p>Ở vi khuẩn <i>Escherichia coli</i>, khác với <i>Operon Lac</i> vốn mã hóa enzyme dị hóa đường, <b><i>Operon Tryptophan (trp)</i></b> mã hóa 5 chuỗi pôlipeptit xúc tác con đường đồng hóa tổng hợp axit amin tryptophan cho tế bào. Khi nồng độ tryptophan tự do trong môi trường và bào tương <b>tăng lên rất cao</b>, cơ chế điều hòa tại vùng vận hành <code>O</code> của <i>Operon trp</i> kiểu dại diễn ra như thế nào?</p>`,
          options: [
            { key: "A", html: `Tryptophan đóng vai trò chất cảm ứng gắn vào protein ức chế <code>TrpR</code> làm nó rời khỏi vùng <code>O</code>, kích thích phiên mã mạnh các gen <code>trpE–A</code>.` },
            { key: "B", html: `Tryptophan đóng vai trò <b>chất đồng ức chế (<i>corepressor</i>)</b> gắn dị lập thể vào protein ức chế bất hoạt <code>TrpR</code>, hoạt hóa phức hợp <code>TrpR–Trp</code> bám chặt khóa vùng vận hành <code>O</code> để dừng phiên mã.` },
            { key: "C", html: `Protein ức chế <code>TrpR</code> tự động bám chặt khóa vùng vận hành <code>O</code> khi tế bào thiếu tryptophan và bị thủy phân khi dư thừa tryptophan.` },
            { key: "D", html: `Tryptophan trực tiếp gắn vào phức hợp <code>cAMP–CAP</code> để tăng ái lực của ARN polymerase với promoter <code>P<sub>trp</sub></code> lên gấp 100 lần.` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Đối chiếu lôgic thích nghi năng lượng giữa Operon cảm ứng (<code>lac</code>) và Operon ức chế (<code>trp</code>):</b> Tổng hợp mới tryptophan từ chorismate rất tốn năng lượng của tế bào vi khuẩn: khi môi trường <i>thiếu</i> tryptophan, operon phải <b>MỞ (ON)</b> để tự sản xuất axit amin sống còn; khi môi trường đã <i>dư thừa</i> tryptophan có sẵn, tế bào phải <b>ĐÓNG (OFF)</b> ngay dây chuyền sản xuất để tiết kiệm ATP. Do đó bản thân protein <code>TrpR</code> do gen điều hòa tổng hợp ra ở dạng tự do (<i>aporepressor</i>) là <b>dạng bất hoạt không bám được vào ADN</b>, chỉ được kích hoạt khi gắn phối tử tryptophan:</p><div class="math-block">Thiếu Trp: TrpR tự do (bất hoạt) ⇒ Vùng O trống ⇒ Operon trp ON &nbsp;|&nbsp; Dư Trp: TrpR + 2 Trp ⇌ Phức hoạt động bám chặt O ⇒ Operon trp OFF!</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Đánh đồng máy móc với cơ chế <i>allolactose</i> của Operon Lac! Nếu dư thừa tryptophan mà lại mở khóa tăng phiên mã enzyme tổng hợp thêm tryptophan thì tế bào sẽ lãng phí năng lượng vô nghĩa.</li><li><b>Phương án B (ĐÚNG):</b> Tryptophan hoạt động đúng vai trò <b>chất đồng ức chế (<i>corepressor</i>)</b>: gắn vào túi dị lập thể làm xoay góc chuỗi xoắn đọc trình tự (<i>helix-turn-helix</i>) của dimer <code>TrpR</code> khớp khít vào rãnh lớn của vùng vận hành <code>O</code>, chặn đứng ARN polymerase khởi đầu phiên mã (phối hợp thêm chốt kiểm soát thứ hai là <i>suy giảm phiên mã / attenuation</i> tại vùng dẫn đầu <code>trpL</code>).</li><li><b>Phương án C (SAI):</b> Đảo ngược hoàn toàn trạng thái hoạt tính của <code>TrpR</code>: ở dạng không gắn tryptophan, hai miền gắn ADN của <code>TrpR</code> lệch khoảng cách nên không bám giữ được vùng vận hành <code>O</code>.</li><li><b>Phương án D (SAI):</b> <i>Operon trp</i> thuộc đường hướng đồng hóa axit amin nên hoàn toàn không chịu sự kích hoạt dương tính bởi phức hợp ức chế dị hóa <code>cAMP–CAP</code> như <i>Operon lac</i>.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "anim",
          topicId: 305,
          subExam: 4,
          sourceTag: "INBO Animal Physiology",
          promptHtml: `<p>Đo đường cong phân ly oxy trong điều kiện sinh lý hồng cầu người bình thường (<code>pH = 7.4</code>, nhiệt độ <code>37 °C</code>, có mặt chất điều hòa <code>2,3-BPG</code> ở nồng độ chuẩn) đối với ba loại protein gắn oxy: <b>Myoglobin cơ vân (<code>Mb</code>)</b>, <b>Hemoglobin bào thai (<code>HbF</code>, cấu trúc <code>α₂γ₂</code>)</b> và <b>Hemoglobin người trưởng thành của mẹ (<code>HbA</code>, cấu trúc <code>α₂β₂</code>)</b>. Thứ tự sắp xếp đúng theo giá trị phân áp bán bão hòa <b><code>P₅₀</code> tăng dần</b> (tức đường cong dịch dần từ trái sang phải, ái lực với <code>O₂</code> giảm dần) là:</p>`,
          options: [
            { key: "A", html: `<code>HbA &lt; HbF &lt; Mb</code>` },
            { key: "B", html: `<code>Mb &lt; HbF &lt; HbA</code>` },
            { key: "C", html: `<code>HbF &lt; Mb &lt; HbA</code>` },
            { key: "D", html: `<code>Mb &lt; HbA &lt; HbF</code>` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Phân tích định nghĩa <code>P₅₀</code> &amp; Dòng chảy bậc thang ái lực oxy từ Máu mẹ → Nhau thai → Dự trữ cơ:</b> Phân áp bán bão hòa <code>P₅₀</code> là phân áp riêng phần <code>pO₂</code> cần thiết để bão hòa đúng <code>50%</code> số vị trí gắn heme: <b><code>P₅₀</code> càng nhỏ chứng tỏ ái lực gắn <code>O₂</code> càng cao (đường cong nằm càng lệch về bên trái)</b>. Để dòng <code>O₂</code> vận chuyển một chiều tự phát tại nhau thai (từ máu mẹ sang máu thai) cũng như tại mao mạch cơ (từ máu động mạch vào sợi cơ), hệ sinh lý bắt buộc thiết lập bậc thang ái lực tăng dần theo chiều nhận <code>O₂</code> (tương đương <code>P₅₀</code> giảm dần theo chiều nhận <code>O₂</code>):</p><div class="math-block">P₅₀(Mb, đơn phân hyperbol) ≈ 2.8 mmHg &nbsp;&lt;&nbsp; P₅₀(HbF α₂γ₂, ít gắn 2,3-BPG) ≈ 19 mmHg &nbsp;&lt;&nbsp; P₅₀(HbA α₂β₂, gắn chặt 2,3-BPG) ≈ 27 mmHg</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Bị viết ngược thứ tự hoàn toàn do nhầm lẫn giữa "ái lực với <code>O₂</code>" và "giá trị <code>P₅₀</code>" (hai đại lượng này <b>tỉ lệ nghịch</b> với nhau: ái lực <code>Mb &gt; HbF &gt; HbA</code> đồng nghĩa <code>P₅₀(Mb) &lt; P₅₀(HbF) &lt; P₅₀(HbA)</code>!).</li><li><b>Phương án B (ĐÚNG):</b> <code>Mb</code> là protein dự trữ đơn phân không chịu hiệu ứng dị lập thể có <code>P₅₀</code> nhỏ nhất (<code>~2.8 mmHg</code>, chỉ nhả <code>O₂</code> khi cơ co mạnh làm <code>pO₂</code> nội bào tụt rất thấp); tiếp theo là <code>HbF (α₂γ₂)</code> vì chuỗi <code>γ</code> thay thế <code>His143</code> tích điện dương bằng <code>Ser143</code> trung hòa nên gắn rất yếu với <code>2,3-BPG</code> âm điện, giữ <code>P₅₀ ≈ 19 mmHg</code> thấp hơn <code>HbA</code> (<code>P₅₀ ≈ 27 mmHg</code>) giúp máu thai nhi rút <code>O₂</code> hiệu quả từ máu mẹ qua gai nhau.</li><li><b>Phương án C (SAI):</b> Đặt nhầm <code>HbF &lt; Mb</code>; nếu <code>HbF</code> có ái lực còn cao hơn cả <code>Mb</code> (<code>P₅₀ &lt; 2.8 mmHg</code>) thì hồng cầu thai nhi sẽ giữ chặt <code>O₂</code> không thể nhả oxy cho chính các mô và cơ tim của bào thai!</li><li><b>Phương án D (SAI):</b> Đặt <code>HbA &lt; HbF</code> đồng nghĩa máu mẹ có ái lực gắn <code>O₂</code> cao hơn máu thai nhi — nếu điều này xảy ra thì máu mẹ sẽ cướp ngược <code>O₂</code> từ thai nhi gây ngạt thai trong tử cung!</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "cell",
          topicId: 301,
          subExam: 2,
          sourceTag: "INBO & JBO Biochemistry",
          promptHtml: `<p>Xét động học xúc tác của enzyme đơn cơ chất tuân theo mô hình Michaelis–Menten (<code>E + S ⇌ ES → E + P</code>, với hằng số tốc độ các bước sơ cấp là <code>k₁, k₋₁</code> và hằng số xúc tác <code>k<sub>cat</sub> = k₂</code>) cùng các cơ chế điều hòa hoạt tính enzyme trong tế bào sống. Xác định tính Đúng/Sai của mỗi mệnh đề hóa sinh sau:</p>`,
          statements: [
            { html: `Khi nồng độ enzyme tổng số là <code>[E]<sub>t</sub></code> và cơ chất được bổ sung dư thừa tới mức bão hòa toàn bộ trung tâm hoạt động (<code>[S] ≫ K<sub>m</sub></code>), tốc độ cực đại thỏa mãn <code>V<sub>max</sub> = k<sub>cat</sub> × [E]<sub>t</sub></code>, trong đó <code>k<sub>cat</sub></code> là số phân tử cơ chất được một tâm hoạt động chuyển hóa trong một đơn vị thời gian.`, isTrue: true },
            { html: `Nếu giữ nguyên nhiệt độ, độ <code>pH</code> và bản chất cơ chất nhưng tăng gấp đôi nồng độ enzyme <code>[E]<sub>t</sub></code> trong bình phản ứng, thì cả tốc độ cực đại <code>V<sub>max</sub></code> lẫn hằng số Michaelis <code>K<sub>m</sub></code> đều tăng lên gấp đôi.`, isTrue: false },
            { html: `Trong cơ chế ức chế ngược (<i>feedback inhibition</i>) của chuỗi chuyển hóa nhiều bước tổng hợp axit amin, sản phẩm cuối cùng khi dư thừa thường gắn thuận nghịch vào <b>vị trí dị lập thể</b> của enzyme mở đầu chuỗi để khóa dòng nguyên liệu ngay từ bước cam kết đầu tiên.`, isTrue: true },
            { html: `Khi đun sôi dung dịch enzyme tiêu hóa của người (như <i>pepsin</i> hoặc <i>amylase</i> nước bọt) ở <code>100 °C</code> trong 15 phút rồi làm nguội trở về <code>37 °C</code>, hoạt tính xúc tác luôn phục hồi ngay <code>100%</code> vì liên kết peptit không bị đứt khi đun nóng.`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Tách biệt thông số phụ thuộc nồng độ enzyme (<code>V<sub>max</sub></code>) với thông số bản chất nội tại (<code>K<sub>m</sub>, k<sub>cat</sub></code>):</b> Trong trạng thái dừng Briggs–Haldane của sơ đồ <code>E + S ⇌ ES → E + P</code>, hai tham số cốt lõi của phương trình Michaelis–Menten có bản chất vật lý hoàn toàn khác nhau:</p><div class="math-block">V<sub>max</sub> = k<sub>cat</sub> × [E]<sub>t</sub> &nbsp;(tỉ lệ thuận bậc nhất với [E]<sub>t</sub>) &nbsp;|&nbsp; K<sub>m</sub> = ${FE("k₋₁ + k<sub>cat</sub>", "k₁")} &nbsp;(hằng số nội tại, độc lập hoàn toàn với [E]<sub>t</sub>!)</div><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Khi <code>[S] ≫ K<sub>m</sub></code>, phân số bão hòa <code>[S] ÷ (K<sub>m</sub> + [S]) → 1</code> khiến hầu như 100% phân tử enzyme tồn tại ở dạng phức <code>[ES] ≈ [E]<sub>t</sub></code>; lúc đó tốc độ phản ứng chạm trần <code>V<sub>max</sub> = k<sub>cat</sub> × [E]<sub>t</sub></code>, và hệ số vòng quay <code>k<sub>cat</sub> = V<sub>max</sub> ÷ [E]<sub>t</sub></code> (<i>turnover number</i>, ví dụ <i>catalase</i> đạt <code>~4 × 10⁷ s⁻¹</code>) đo đúng năng suất của 1 tâm hoạt động.</li><li><b>b) [SAI]:</b> Khi nhân đôi nồng độ enzyme <code>[E]<sub>t</sub></code>, chỉ có <b>tốc độ cực đại <code>V<sub>max</sub></code> tăng lên gấp đôi</b>; ngược lại hằng số Michaelis <code>K<sub>m</sub> = (k₋₁ + k<sub>cat</sub>) ÷ k₁</code> chỉ phụ thuộc vào cấu trúc không gian của cặp enzyme – cơ chất, nhiệt độ, pH và lực ion nên <b>giữ nguyên không đổi</b> (nồng độ cơ chất cần để lấp đầy <code>50%</code> tổng số phân tử enzyme không phụ thuộc việc có ít hay nhiều enzyme trong cốc!).</li><li><b>c) [ĐÚNG]:</b> Điển hình như con đường 5 bước chuyển hóa <code>L-Threonine → L-Isoleucine</code> ở vi khuẩn: sản phẩm cuối <code>Isoleucine</code> có cấu trúc khác hẳn cơ chất đầu nên không cạnh tranh tâm hoạt động mà gắn vào <b>hốc điều hòa dị lập thể</b> trên enzyme số 1 (<i>threonine deaminase</i>) làm giảm ái lực của nó, ngăn chặn kịp thời sự lãng phí năng lượng và tránh tích tụ độc hại các chất trung gian.</li><li><b>d) [SAI]:</b> Tuy đun sôi ở <code>100 °C</code> trong nước trung tính chưa cắt đứt liên kết cộng hóa trị peptit (cấu trúc bậc 1), nhưng động năng nhiệt hỗn loạn đã phá tung toàn bộ mạng liên kết hiđro, tương tác kỵ nước và cầu ion định hình <b>cấu trúc không gian bậc 3, bậc 4</b> khiến các chuỗi protein duỗi xoắn và vón cục kết tủa không thuận nghịch, làm <b>mất vĩnh viễn cấu hình trung tâm hoạt động</b> ngay cả khi hạ nhiệt về <code>37 °C</code>!</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "eco",
          topicId: 306,
          subExam: 3,
          sourceTag: "BBO & INBO Community Ecology",
          promptHtml: `<p>Xét các quy luật tương tác giữa các loài trong quần xã sinh vật thông qua hai thí nghiệm sinh thái học kinh điển: (I) Thí nghiệm nuôi trùng giày <i>Paramecium aurelia</i> và <i>Paramecium caudatum</i> của G.F. Gause; (II) Thí nghiệm loại bỏ sao biển săn mồi <i>Pisaster ochraceus</i> khỏi vùng bờ đá thủy triều Thái Bình Dương của Robert Paine. Xác định tính Đúng/Sai của mỗi nhận định sau:</p>`,
          statements: [
            { html: `Trong thí nghiệm Gause, khi nuôi riêng từng loài với nguồn thức ăn vi khuẩn cung cấp cố định mỗi ngày thì cả hai loài đều tăng trưởng Logistic đạt sức chứa ổn định; nhưng khi nuôi chung trong một ống nghiệm đồng nhất cùng nguồn thức ăn, <i>P. aurelia</i> có hiệu quả khai thác cao hơn đã loại trừ hoàn toàn <i>P. caudatum</i>.`, isTrue: true },
            { html: `Nguyên lý loại trừ cạnh tranh Gause khẳng định rằng hễ hai loài trong tự nhiên có ổ sinh thái dinh dưỡng giao thoa với nhau dù chỉ <code>5%–10%</code> thì bắt buộc một trong hai loài phải bị tuyệt chủng hoàn toàn.`, isTrue: false },
            { html: `Trong thí nghiệm của Robert Paine, khi dọn sạch sao biển <i>Pisaster</i> khỏi rạn đá, loài con mồi vẹm xanh <i>Mytilus</i> sinh sôi độc chiếm toàn bộ bề mặt đá và đẩy bật các loài tảo, hà, ốc khác, làm tổng số loài của quần xã sụt giảm mạnh — chứng minh sao biển là <b>loài chủ chốt (<i>keystone species</i>)</b>.`, isTrue: true },
            { html: `Trong mọi quần xã trên cạn và dưới nước, loài chủ chốt (<i>keystone species</i>) luôn luôn phải là loài thực vật có tổng sinh khối lớn nhất và số lượng cá thể đông đảo nhất quần xã.`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Phân biệt Loài ưu thế (Dominant species) với Loài chủ chốt (Keystone species) và Ổ sinh thái (Ecological niche):</b> Theo mô hình cạnh tranh Lotka–Volterra và sinh thái học quần xã, sự chung sống bền vững đòi hỏi cạnh tranh cùng loài mạnh hơn cạnh tranh khác loài (nhờ <b>phân ly ổ sinh thái</b>). Đặc biệt, chỉ số tầm quan trọng của một loài chủ chốt được đo bằng tác động điều tiết đa dạng quần xã trên một đơn vị sinh khối của nó:</p><div class="math-block">Ổ sinh thái trùng khít 100% + Nguồn sống giới hạn ⇒ Loại trừ cạnh tranh &nbsp;|&nbsp; Loài chủ chốt: Sinh khối nhỏ nhưng Tác động điều tiết cực lớn!</div><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Đây chính là kết quả thực nghiệm năm 1934 của Gause: khi nuôi riêng, cả <i>P. aurelia</i> lẫn <i>P. caudatum</i> đều tiến tới trạng thái cân bằng sức chứa <code>K</code>; khi nuôi chung trong môi trường lỏng đồng nhất không có nơi ẩn nấp và ăn cùng một loài vi khuẩn lơ lửng, <i>P. aurelia</i> tăng sinh nhanh hơn ở mật độ thức ăn thấp khiến <i>P. caudatum</i> suy giảm tới tuyệt chủng sau ~16 ngày.</li><li><b>b) [SAI]:</b> Loại trừ cạnh tranh chỉ tất yếu xảy ra khi hai loài có <b>ổ sinh thái sinh thái trùng khít hoàn toàn</b> trên nguồn tài nguyên giới hạn không thể chia sẻ! Khi hai loài chỉ giao thoa một phần nhỏ (<code>5%–10%</code>), chúng hoàn toàn cùng tồn tại lâu dài, và chọn lọc tự nhiên sẽ thúc đẩy <b>phân ly ổ sinh thái</b> (ví dụ chia tầng tán cây như các loài chim chích rừng của MacArthur hoặc <i>dịch chuyển tính trạng</i> kích thước mỏ chim sẻ Darwin).</li><li><b>c) [ĐÚNG]:</b> Sao biển <i>Pisaster ochraceus</i> kiểm soát từ trên xuống (<i>top-down control</i>) kìm hãm mật độ loài cạnh tranh mạnh nhất là vẹm <i>Mytilus californianus</i>; ngay khi vắng mặt sao biển, vẹm phủ kín 100% diện tích nền đá làm độ giàu loài sụp đổ từ <code>15</code> loài xuống còn <code>8</code> loài (và tiến tới độc canh vẹm), khai sinh khái niệm <b>loài chủ chốt</b> trong sinh thái học hiện đại.</li><li><b>d) [SAI]:</b> Nhầm lẫn hoàn toàn giữa <b>loài ưu thế</b> (loài thực vật/san hô có sinh khối và độ phong phú lớn nhất quyết định sinh cảnh vật lý, như cây thông trong rừng thông) với <b>loài chủ chốt</b> (như sao biển <i>Pisaster</i>, rái cá biển hay sói xám Yellowstone — vốn có <b>sinh khối rất nhỏ</b> ở bậc dinh dưỡng cao nhưng giữ vai trò chốt chặn duy trì đa dạng cho cả quần xã!).</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "cell",
          topicId: 307,
          subExam: 2,
          sourceTag: "INBO Ấn Độ & IBO Practical",
          unit: "×10⁷ CFU/mL",
          acceptedAnswers: ["2.6","2.60"],
          tolerance: {"value":2.6,"relTol":0.005,"absTol":0.02},
          placeholder: "Nhập mật độ vi khuẩn (×10⁷ CFU/mL)...",
          promptHtml: `<p>Để định lượng mật độ tế bào vi khuẩn sống <i>Bacillus subtilis</i> trong một bình dịch nuôi cấy, nhà vi sinh vật học tiến hành pha loãng bậc 10 liên tiếp mẫu gốc tới ống có độ pha loãng <code>10⁻⁵</code>. Tiếp theo, hút chính xác thể tích <code>V = 0.25 mL</code> dịch từ ống <code>10⁻⁵</code> cấy trải đều lên mặt đĩa thạch dinh dưỡng (thực hiện lặp lại độc lập trên <code>4</code> đĩa thạch). Sau 24 giờ ủ ấm ở <code>37 °C</code>, số khuẩn lạc đếm được trên <code>4</code> đĩa lần lượt là <code>61</code>, <code>66</code>, <code>63</code> và <code>70</code> khuẩn lạc. Tính mật độ vi khuẩn sống của mẫu dịch gốc ban đầu theo đơn vị <code>×10⁷ CFU/mL</code>.</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Kiểm tra ngưỡng đếm chuẩn vi sinh:</b> Hệ số pha loãng tại ống lấy mẫu cấy là <code>d = 10⁻⁵</code> (tức mẫu đã được pha loãng <code>F = 10⁵</code> lần); thể tích dịch cấy trải trên mỗi đĩa thạch là <code>V = 0.25 mL</code>. Số khuẩn lạc trên 4 đĩa lặp lại lần lượt là <code>61, 66, 63, 70 CFU</code> — cả 4 đĩa đều nằm gọn trong khung tin cậy thống kê chuẩn <code>30–300 khuẩn lạc/đĩa</code> (không quá thưa gây sai số ngẫu nhiên, không quá dày gây chồng lấp khuẩn lạc).</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Mỗi đơn vị hình thành khuẩn lạc (<code>CFU</code>) mọc lên đại diện cho một tế bào (hoặc cụm ngắn) vi khuẩn sống có mặt trong <code>V = 0.25 mL</code> dịch pha loãng. Gọi <code>C̅</code> là số khuẩn lạc trung bình trên một đĩa, mật độ tế bào sống trong <code>1 mL</code> mẫu gốc chưa pha loãng là:</p><div class="math-block">C̅ = ${FE("C₁ + C₂ + C₃ + C₄", "4")} &nbsp;;&nbsp; Mật độ gốc (CFU/mL) = ${FE("C̅", "V × d")} = ${FE("C̅ × 10⁵", "V")}</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Tính số khuẩn lạc trung bình <code>C̅</code>, nhân hệ số quy về <code>1.00 mL</code> và nhân hệ số pha loãng <code>10⁵</code> rồi đổi sang đơn vị yêu cầu <code>×10⁷ CFU/mL</code>:</p><div class="math-block">C̅ = ${FE("61 + 66 + 63 + 70", "4")} = ${FE("260", "4")} = 65.0 CFU/đĩa</div><div class="math-block">Mật độ gốc = ${FE("65.0", "0.25")} × 10⁵ = 260 × 10⁵ = 2.60 × 10⁷ CFU/mL</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Thử xuôi từ mẫu gốc <code>2.60 × 10⁷ CFU/mL</code>: pha loãng <code>10⁻⁵</code> còn <code>260 CFU/mL</code>; hút <code>0.25 mL</code> (<code>1/4 mL</code>) trải đĩa sẽ chứa đúng <code>260 × 0.25 = 65 CFU</code> (khớp 100% số đếm trung bình!). <i>Bẫy cần tránh:</i> (1) Quên chia cho thể tích trải đĩa <code>V = 0.25 mL</code> (tính nhầm <code>65 × 10⁵ = 0.65 × 10⁷ CFU/mL</code> — sai mất 4 lần!); (2) Cộng tổng <code>260</code> khuẩn lạc của cả 4 đĩa mà quên chia trung bình cho tổng thể tích của cả 4 đĩa (<code>4 × 0.25 = 1.00 mL</code> — chú ý <code>260 ÷ 1.00 mL = 260 CFU/mL</code> cũng là cách kiểm chứng chéo cực nhanh!).</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "gen",
          topicId: 308,
          subExam: 3,
          sourceTag: "Polish OB & BBO Statistics",
          unit: "",
          acceptedAnswers: ["51.84"],
          tolerance: {"value":51.84,"relTol":0.005,"absTol":0.05},
          placeholder: "Nhập giá trị thống kê χ²...",
          promptHtml: `<p>Khảo sát hệ nhóm máu đồng trội <code>MN</code> (do một locus hai alen <code>Lᴹ</code> và <code>Lᴺ</code> trên nhiễm sắc thể thường quy định, mỗi kiểu gen biểu hiện một kiểu hình riêng biệt) trên mẫu ngẫu nhiên <code>N = 400</code> cư dân của một cụm đảo biệt lập thu được: <code>136</code> người kiểu gen <code>MM</code>, <code>128</code> người kiểu gen <code>MN</code> và <code>136</code> người kiểu gen <code>NN</code>. Từ tần số alen <code>p(M)</code> và <code>q(N)</code> ước lượng trực tiếp từ mẫu khảo sát trên, hãy tính giá trị thống kê Chi-bình phương <code>χ² = Σ[(Oᵢ − Eᵢ)² ÷ Eᵢ]</code> để kiểm định giả thuyết quần thể đang ở trạng thái cân bằng Hardy–Weinberg.</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Ước lượng tần số alen trực tiếp từ mẫu đồng trội:</b> Cỡ mẫu khảo sát <code>N = 400</code> cá thể (tương ứng tổng <code>2N = 800</code> alen), gồm 3 lớp kiểu gen quan sát trực tiếp: <code>O(MM) = 136</code>, <code>O(MN) = 128</code> và <code>O(NN) = 136</code> (tổng <code>136 + 128 + 136 = 400</code>). Tính tần số hai alen <code>p = f(Lᴹ)</code> và <code>q = f(Lᴺ)</code> trong vốn gen mẫu:</p><div class="math-block">p = ${FE("2 × O(MM) + O(MN)", "2N")} = ${FE("2 × 136 + 128", "800")} = ${FE("400", "800")} = 0.50 &nbsp;⇒&nbsp; q = 1 − 0.50 = 0.50</div><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Dưới giả thuyết không <code>H₀</code> (quần thể ngẫu phối đạt cân bằng Hardy–Weinberg <code>p² : 2pq : q²</code>), số cá thể kỳ vọng lý thuyết <code>Eᵢ</code> ở từng kiểu gen và đại lượng kiểm định Pearson Chi-bình phương là:</p><div class="math-block">E(MM) = p²N &nbsp;;&nbsp; E(MN) = 2pqN &nbsp;;&nbsp; E(NN) = q²N &nbsp;⇒&nbsp; χ² = ∑ ${FE("(Oᵢ − Eᵢ)²", "Eᵢ")}</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Tính ba tần số kỳ vọng <code>Eᵢ</code> với <code>p = q = 0.50, N = 400</code> rồi cộng ba phân thức bình phương độ lệch:</p><div class="math-block">E(MM) = 0.25 × 400 = 100 &nbsp;;&nbsp; E(MN) = 0.50 × 400 = 200 &nbsp;;&nbsp; E(NN) = 0.25 × 400 = 100</div><div class="math-block">χ² = ${FE("(136 − 100)²", "100")} + ${FE("(128 − 200)²", "200")} + ${FE("(136 − 100)²", "100")} = ${FE("1296", "100")} + ${FE("5184", "200")} + ${FE("1296", "100")} = 12.96 + 25.92 + 12.96 = 51.84</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm chứng qua hệ số nội phối Wright <code>F = 1 − (H<sub>obs</sub> / H<sub>exp</sub>) = 1 − (128 / 200) = 0.36</code>; một đẳng thức thống kê nổi tiếng ở bài kiểm định H–W hai alen là <code>χ² = N × F² = 400 × (0.36)² = 400 × 0.1296 = <b>51.84</b></code> (khớp chính xác đến từng chữ số thập phân!). Chú ý phép kiểm định H–W này có bậc tự do <code>df = 3 − 1 − 1 = 1</code> (trừ thêm 1 vì phải ước lượng <code>p</code> từ mẫu), và <code>51.84 ≫ 3.84</code> bác bỏ mạnh mẽ H–W (quần thể đảo có giao phối cận huyết thiếu hụt dị hợp tử). <i>Bẫy cần tránh:</i> Dùng tỉ lệ phần trăm thay vì số lượng cá thể tuyệt đối <code>Oᵢ, Eᵢ</code> khi tính <code>χ²</code> (làm sai mất hệ số <code>N/100 = 4</code> lần, ra sai <code>12.96</code>!).</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "gen",
          topicId: 303,
          subExam: 2,
          sourceTag: "INBO & USABO Genetics",
          unit: "cá thể",
          acceptedAnswers: ["36"],
          tolerance: {"value":36,"relTol":0.005,"absTol":0.5},
          placeholder: "Nhập tổng số cá thể trao đổi chéo kép...",
          promptHtml: `<p>Ở ruồi giấm, ba locus gen liên kết theo đúng trật tự tuyến tính <code>A — B — D</code> trên một nhiễm sắc thể thường với khoảng cách bản đồ <code>d(A–B) = 20.0 cM</code> và <code>d(B–D) = 15.0 cM</code>. Biết trên vùng nhiễm sắc thể này có hiện tượng nhiễu chiasma dương với <b>hệ số nhiễu <code>I = 0.40</code></b> (tức một trao đổi chéo ở vùng I ức chế 40% khả năng xảy ra đồng thời trao đổi chéo ở vùng II kế cận). Thực hiện phép lai phân tích ruồi cái dị hợp tử đều <code>♀ ABD / abd × ♂ abd / abd</code> thu được tổng cộng <code>N = 2000</code> ruồi con. Theo lý thuyết, có tất cả bao nhiêu ruồi con thuộc nhóm <b>trao đổi chéo kép</b>?</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi tần số tái tổ hợp:</b> Trật tự ba gen đã xác định là <code>A — B — D</code> với tần số tái tổ hợp vùng I là <code>r₁ = 20.0 cM = 20% = 0.20</code> và vùng II là <code>r₂ = 15.0 cM = 15% = 0.15</code>. Hệ số nhiễu trao đổi chéo <code>I = 0.40</code>; tổng quy mô đời con lai phân tích <code>N = 2000 cá thể</code>.</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Nếu hai vùng xảy ra trao đổi chéo hoàn toàn độc lập, tần số trao đổi chéo kép kỳ vọng là <code>f<sub>DCO (kỳ vọng)</sub> = r₁ × r₂</code>. Khi có nhiễu cơ học giữa hai chiasma gần nhau (hệ số nhiễu <code>I</code>), tỉ số giữa trao đổi chéo kép thực tế và kỳ vọng chính là <b>hệ số trùng hợp <code>C = 1 − I</code></b>:</p><div class="math-block">C = 1 − I &nbsp;;&nbsp; f<sub>DCO (thực tế)</sub> = C × r₁ × r₂ = (1 − I) × r₁ × r₂ &nbsp;⇒&nbsp; n<sub>DCO</sub> = N × f<sub>DCO (thực tế)</sub></div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Tính hệ số trùng hợp <code>C</code>, tần số trao đổi chéo kép thực tế <code>f<sub>DCO</sub></code> rồi nhân với cỡ mẫu <code>N = 2000</code>:</p><div class="math-block">C = 1 − 0.40 = 0.60 &nbsp;⇒&nbsp; f<sub>DCO (thực tế)</sub> = 0.60 × 0.20 × 0.15 = 0.60 × 0.030 = 0.018 &nbsp;(1.8%)</div><div class="math-block">n<sub>DCO</sub> = 2000 × 0.018 = 36 cá thể &nbsp;(gồm 18 cá thể AbD và 18 cá thể aBd)</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Thử ngược lại định nghĩa nhiễu: số cá thể TĐC kép kỳ vọng độc lập là <code>2000 × 0.20 × 0.15 = 60</code> con; thực tế thu được <code>36</code> con nên hệ số trùng hợp <code>C = 36 ÷ 60 = 0.60</code> và hệ số nhiễu <code>I = 1 − 0.60 = 0.40</code> (khớp 100% dữ kiện gốc; đồng thời các lớp SCO thực tế là <code>20% − 1.8% = 18.2% = 364</code> con vùng I và <code>15% − 1.8% = 13.2% = 264</code> con vùng II). <i>Bẫy cần tránh:</i> (1) Nhầm lẫn giữa hệ số nhiễu <code>I = 0.40</code> với hệ số trùng hợp <code>C = 0.60</code> nên nhân trực tiếp <code>0.40 × 60 = 24</code> cá thể (bẫy sai số số 1 tại USABO/INBO!); (2) Chỉ tính một lớp giao tử <code>AbD</code> mà quên nhân đôi cho cả cặp <code>AbD + aBd</code> ra <code>18</code>.</p>`
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 10 (CẤP 4 — LỚP 11–12 ĐỘI TUYỂN QUỐC GIA & IBO): HSG QUỐC GIA VBO
       ---------------------------------------------------------------------- */
    {
      id: "bio_exam_10",
      level: 4,
      sourceBadge: "HSG Quốc Gia VBO",
      title: "Đề Thi Số 10 (Cấp 4): Kỳ Thi Chọn Học Sinh Giỏi Quốc Gia Sinh Học (VBO)",
      subtitle: "Chất tháo ghép hóa thẩm 2,4-DNP, cập nhật xác suất hậu nghiệm Bayes phả hệ, đa dạng loài cực đại Shannon H', trục nội tiết phản hồi âm HPA Cortisol–ACTH, cắt giới hạn thẳng/vòng điện di gel, lưu lượng máu thận RBF, PCR khuôn dài và chọn lọc chống alen lặn.",
      description: "Mô phỏng trọn vẹn độ sâu phân tích số liệu của kỳ thi HSG Quốc gia VBO: Hóa thẩm ti thể, PCR – Bản đồ cắt ADN, Quần thể chọn lọc, Thanh thải thận & Phả hệ Bayes.",
      durationMinutes: 75,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "cell",
          topicId: 401,
          subExam: 3,
          sourceTag: "VBO Hóa Sinh Tế Bào",
          promptHtml: `<p>Trong thí nghiệm nuôi ti thể tách rời có dư cơ chất NADH và <code>O₂</code>, ban đầu bổ sung dư <code>ADP + Pi</code> thì cả tốc độ tiêu thụ <code>O₂</code> lẫn tốc độ tổng hợp <code>ATP</code> đều cao. Nếu nhỏ tiếp một lượng nhỏ <b>chất tháo ghép 2,4-dinitrophenol (DNP)</b> vào dịch huyền phù ti thể đó, cặp biến đổi nào sau đây sẽ xảy ra ngay lập tức?</p>`,
          options: [
            { key: "A", html: `Tốc độ tiêu thụ <code>O₂</code> giảm về 0 và tốc độ tổng hợp <code>ATP</code> giảm về 0.` },
            { key: "B", html: `Tốc độ tiêu thụ <code>O₂</code> tăng vọt lên mức cực đại, sự tổng hợp <code>ATP</code> tại <code>F₀F₁</code> sụt giảm mạnh và nhiệt lượng tỏa ra tăng vọt.` },
            { key: "C", html: `Tốc độ tiêu thụ <code>O₂</code> không đổi còn hiệu suất tổng hợp <code>ATP</code> tăng gấp đôi.` },
            { key: "D", html: `Độ chênh lệch <code>ΔpH</code> xuyên màng trong ti thể tăng gấp ba lần bình thường.` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Phân tích cơ chế kiểm soát hô hấp hóa thẩm Mitchell &amp; Tác động của chất mang proton (protonophore) <code>2,4-DNP</code>:</b> Bình thường chuỗi truyền điện tử (phức hệ <code>I, III, IV</code>) và phức hệ <code>F₀F₁-ATP synthase</code> được ghép nối chặt chẽ qua lực vận động proton <code>PMF</code> xuyên màng trong ti thể: lực <code>PMF</code> tạo ra một "áp suất ngược" kìm hãm tốc độ truyền điện tử. Chất tháo ghép <code>2,4-DNP</code> là axit yếu tan mạnh trong lipid, nhận <code>H⁺</code> ở xoang gian màng rồi khuếch tán thẳng qua lớp kép photpholipid vào chất nền nhả <code>H⁺</code>, làm <b>sụp đổ hoàn toàn gradien proton (<code>PMF → 0</code>)</b>:</p><div class="math-block">+ 2,4-DNP ⇒ Rò rỉ H⁺ tự do qua màng lipid ⇒ PMF (ΔpH, Δψ) → 0 ⇒ Tổng hợp ATP dừng, ETC mất lực cản nên đốt O₂ cực đại + Tỏa nhiệt!</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Cả tiêu thụ <code>O₂</code> lẫn tổng hợp <code>ATP</code> cùng sụt về <code>0</code> là dấu hiệu của <b>chất ức chế chuỗi truyền electron</b> (như xianua <code>CN⁻</code>, <code>CO</code> khóa phức IV hoặc rotenone khóa phức I), hoặc chất khóa kênh <code>F₀</code> như <i>oligomycin</i> (làm <code>PMF</code> dâng kịch trần chặn đứng ETC), hoàn toàn trái ngược với chất tháo ghép DNP!</li><li><b>Phương án B (ĐÚNG):</b> Khi <code>DNP</code> làm tắt mạch gradien <code>H⁺</code>, phức <code>F₀F₁-ATP synthase</code> mất nguồn thế năng quay rotor nên ngừng tổng hợp <code>ATP</code>; đồng thời các bơm proton của chuỗi truyền điện tử được giải phóng hoàn toàn khỏi lực cản nhiệt động học nên đẩy tốc độ truyền điện tử từ <code>NADH → O₂</code> vọt lên cực đại, biến toàn bộ năng lượng tự do oxi hóa thành <b>nhiệt năng</b> (giống cơ chế protein <code>UCP1 / thermogenin</code> ở mô mỡ nâu!).</li><li><b>Phương án C (SAI):</b> Chất tháo ghép làm tỉ số <code>P/O</code> (số ATP tạo ra trên mỗi nguyên tử O tiêu thụ) tụt mạnh về <code>0</code> chứ không bao giờ làm tăng hiệu suất tổng hợp ATP.</li><li><b>Phương án D (SAI):</b> Do màng trong bị rò rỉ proton hai chiều qua phân tử DNP, chênh lệch <code>ΔpH</code> và <code>Δψ</code> bị san phẳng về <code>0</code> chứ không thể tăng gấp ba lần.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "gen",
          topicId: 405,
          subExam: 3,
          sourceTag: "VBO Di Truyền Người",
          promptHtml: `<p>Trong một gia đình có tiền sử bệnh lặn hiếm gặp trên NST thường (<code>aa</code>): người chồng có kiểu hình bình thường với xác suất tiền nghiệm mang gen dị hợp là <code>P(Aa) = 2/3</code> (còn <code>P(AA) = 1/3</code>); người vợ đã được xét nghiệm ADN xác nhận chắc chắn là thể dị hợp <code>Aa</code>. Cặp vợ chồng này đã sinh được <code>2</code> người con ruột độc lập và cả 2 đều khỏe mạnh bình thường. Theo định lý Bayes, xác suất hậu nghiệm người chồng mang kiểu gen <code>Aa</code> hiện nay đã thay đổi thành:</p>`,
          options: [
            { key: "A", html: `Vẫn giữ nguyên bằng <code>2/3</code> (<code>≈ 66.7%</code>)` },
            { key: "B", html: `Giảm xuống còn <code>9/17</code> (<code>≈ 52.9%</code>)` },
            { key: "C", html: `Giảm xuống còn <code>3/8</code> (<code>= 37.5%</code>)` },
            { key: "D", html: `Tăng lên thành <code>3/4</code> (<code>= 75.0%</code>)` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Thiết lập bảng cập nhật xác suất Bayes với biến cố quan sát <code>E = "2 con đầu lòng độc lập đều khỏe mạnh"</code>:</b> Người vợ chắc chắn là <code>Aa</code>. Ta xét hai giả thuyết loại trừ nhau của người chồng là <code>H₁ (Chồng = AA)</code> với tiền nghiệm <code>P(H₁) = ${FE("1", "3")}</code> và <code>H₂ (Chồng = Aa)</code> với tiền nghiệm <code>P(H₂) = ${FE("2", "3")}</code>. Nếu chồng là <code>AA</code> (<code>AA × Aa</code>), xác suất mỗi con khỏe mạnh là <code>1</code> nên <code>P(E | AA) = 1² = 1</code>; nếu chồng là <code>Aa</code> (<code>Aa × Aa</code>), xác suất mỗi con khỏe mạnh là <code>${FE("3", "4")}</code> nên <code>P(E | Aa) = (${FE("3", "4")})² = ${FE("9", "16")}</code>:</p><div class="math-block">P(Aa | E) = ${FE("P(Aa) × P(E | Aa)", "P(AA) × P(E | AA) + P(Aa) × P(E | Aa)")} = ${FE(`${FE("2", "3")} × ${FE("9", "16")}`, `${FE("1", "3")} × 1 + ${FE("2", "3")} × ${FE("9", "16")}`)} = ${FE(`${FE("18", "48")}`, `${FE("16", "48")} + ${FE("18", "48")}`)} = ${FE("18", "34")} = ${FE("9", "17")} ≈ 52.9%</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Mắc ngụy biện "độc lập không cập nhật thông tin": tuy mỗi lần giảm phân của một kiểu gen cố định là độc lập, nhưng kiểu gen thật của người chồng <i>chưa biết chắc chắn</i>; việc sinh liên tiếp 2 con khỏe mạnh với người vợ <code>Aa</code> là bằng chứng thực nghiệm ủng hộ giả thuyết chồng là <code>AA</code> hơn là <code>Aa</code>, làm xác suất <code>P(Aa)</code> phải giảm xuống dưới <code>2/3</code>!</li><li><b>Phương án B (ĐÚNG):</b> Áp dụng chuẩn xác định lý Bayes đưa xác suất hậu nghiệm người chồng mang gen bệnh dị hợp <code>Aa</code> giảm từ <code>2/3 (≈ 66.7%)</code> xuống còn <code>9/17 (≈ 52.9%)</code> (và nếu sinh càng nhiều con khỏe mạnh, xác suất này càng tiến dần về <code>0</code>).</li><li><b>Phương án C (SAI):</b> Giá trị <code>${FE("3", "8")}</code> (<code>= ${FE("2", "3")} × ${FE("9", "16")} = ${FE("18", "48")}</code>) mới chỉ là <b>tử số xác suất đồng thời <code>P(Chồng Aa ∩ E)</code></b>, quên không chia chuẩn hóa cho xác suất toàn phần <code>P(E) = ${FE("34", "48")} = ${FE("17", "24")}</code>!</li><li><b>Phương án D (SAI):</b> Việc không xuất hiện đứa con nào bị bệnh <code>aa</code> luôn làm giảm nghi ngờ người chồng mang alen bệnh <code>a</code>, không bao giờ làm xác suất mang gen <code>Aa</code> tăng vượt mức tiền nghiệm <code>2/3</code> lên <code>3/4</code>.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "eco",
          topicId: 406,
          subExam: 3,
          sourceTag: "VBO Sinh Thái Học",
          promptHtml: `<p>Một quần xã rừng ngập mặn gồm đúng <code>S = 5</code> loài cây ngập mặn có số lượng cá thể phân bố <b>đồng đều tuyệt đối</b> (mỗi loài đều chiếm đúng <code>20%</code> tổng số cây của quần xã). Giá trị chỉ số đa dạng loài Shannon–Wiener <code>H' = −Σ pᵢ ln(pᵢ)</code> của quần xã này bằng:</p>`,
          options: [
            { key: "A", html: `<code>H' = 1.000</code>` },
            { key: "B", html: `<code>H' = ln(5) ≈ 1.609</code>` },
            { key: "C", html: `<code>H' = log₁₀(5) ≈ 0.699</code>` },
            { key: "D", html: `<code>H' = 0.800</code> (tức <code>1 − 1/5</code>)` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Thiết lập công thức entropy thông tin Shannon–Wiener tại trạng thái phân bố đều cực đại:</b> Quần xã có độ giàu loài <code>S = 5</code> và độ phong phú tương đối của cả 5 loài bằng nhau tuyệt đối: <code>p₁ = p₂ = p₃ = p₄ = p₅ = 20% = 0.20 = ${FE("1", "5")}</code>. Thay trực tiếp vào định nghĩa <code>H' = −Σ pᵢ ln(pᵢ)</code> (sử dụng lôgarit tự nhiên cơ số <code>e</code>):</p><div class="math-block">H' = −5 × [${FE("1", "5")} × ln(${FE("1", "5")})] = −1 × [−ln(5)] = ln(5) ≈ 1.6094 &nbsp;(đạt cực đại lý thuyết H'<sub>max</sub> = ln S)</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Giá trị <code>1.000</code> là <b>độ đồng đều Pielou (<code>J' = H' ÷ H'<sub>max</sub> = ln(5) ÷ ln(5) = 1.000</code>)</b> hoặc tổng xác suất <code>Σ pᵢ = 1.000</code>, không phải bản thân chỉ số đa dạng Shannon–Wiener <code>H'</code> (chỉ bằng <code>1.000</code> nếu <code>H' = 1 nat</code>!).</li><li><b>Phương án B (ĐÚNG):</b> Khi tất cả <code>S</code> loài có tần số ngang nhau <code>pᵢ = 1/S</code>, hàm Shannon–Wiener luôn rút gọn thành <code>H' = H'<sub>max</sub> = ln(S)</code>; với <code>S = 5</code> loài ta có <code>H' = ln(5) ≈ 1.609</code>.</li><li><b>Phương án C (SAI):</b> Giá trị <code>log₁₀(5) ≈ 0.699</code> bấm nhầm phím <b>lôgarit thập phân cơ số 10 (<code>log₁₀</code>)</b> trên máy tính bỏ túi thay vì <b>lôgarit tự nhiên cơ số <code>e</code> (<code>ln</code>)</b> được quy định rõ trong biểu thức đề bài.</li><li><b>Phương án D (SAI):</b> Giá trị <code>0.800 = 1 − 5 × (1/5)² = 1 − 1/5</code> là <b>chỉ số đa dạng Gini–Simpson (<code>D = 1 − Σ pᵢ²</code>)</b> chứ không phải chỉ số Shannon–Wiener <code>H'</code>!</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "anim",
          topicId: 404,
          subExam: 4,
          sourceTag: "VBO Sinh Lý Nội Tiết",
          promptHtml: `<p>Xét trục nội tiết điều hòa vỏ thượng thận ở người: <code>Vùng dưới đồi (CRH) → Thùy trước tuyến yên (ACTH) → Vỏ thượng thận (Cortisol)</code> (biết <code>ACTH</code> được cắt ra từ tiền chất polypeptide <i>POMC</i> cùng với hormone kích thích tế bào hắc tố <i>α-MSH</i> gây sạm da khi <code>ACTH</code> tăng rất cao). Xác định tính Đúng/Sai của mỗi mệnh đề lâm sàng sau:</p>`,
          statements: [
            { html: `Ở bệnh nhân suy vỏ thượng thận nguyên phát tự miễn (bệnh Addison), nồng độ Cortisol máu giảm thấp làm mất phản hồi âm khiến <code>ACTH</code> tăng rất cao gây triệu chứng sạm da niêm mạc điển hình.`, isTrue: true },
            { html: `Ở bệnh nhân dùng thuốc kháng viêm glucocorticoid ngoại sinh (như Prednisolone/Dexamethasone liều cao kéo dài nhiều tháng), cả nồng độ <code>ACTH</code> nội sinh lẫn kích thước hai tuyến vỏ thượng thận đều tăng mạnh.`, isTrue: false },
            { html: `Nếu ngừng đột ngột thuốc glucocorticoid liều cao sau nhiều tháng sử dụng, bệnh nhân có nguy cơ rơi vào cơn suy thượng thận cấp nguy hiểm tính mạng vì vỏ thượng thận đang bị teo chưa kịp phục hồi đáp ứng tiết Cortisol.`, isTrue: true },
            { html: `Ở bệnh nhân có khối u lành tính tại chính vỏ thượng thận tự tiết Cortisol độc lập (hội chứng Cushing nguyên phát tại thượng thận), nồng độ <code>ACTH</code> huyết tương bị ức chế xuống rất thấp.`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Lôgic phản hồi âm ngược dòng trên trục Hạ đồi – Tuyến yên – Vỏ thượng thận (HPA):</b> Trong trục <code>CRH (+) → POMC/ACTH (+) → Cortisol</code>, hormone cuối trục là Cortisol quay ngược lại ức chế cả vùng dưới đồi giảm tiết <code>CRH</code> lẫn thùy trước tuyến yên giảm phiên mã gen tiền chất <i>pro-opiomelanocortin (POMC)</i>. Đồng thời, <code>ACTH</code> không chỉ kích thích tiết Cortisol tức thời mà còn là <b>nhân tố dinh dưỡng (trophic hormone)</b> duy trì kích thước và sự sống của các tế bào lớp bó – lớp lưới vỏ thượng thận.</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Trong bệnh Addison (phá hủy tự miễn trực tiếp mô vỏ thượng thận), nồng độ <code>Cortisol</code> huyết tương sụt giảm sâu làm mất phanh phản hồi âm lên vùng dưới đồi và tuyến yên, khiến tuyến yên tăng vọt tổng hợp và cắt tiền chất <code>POMC</code> giải phóng nồng độ cực cao cả <code>ACTH</code> lẫn <code>α-MSH</code>, kích thích thụ thể <code>MC1R</code> của tế bào sắc tố gây sạm da màu đồng và sạm niêm mạc lợi/má đặc trưng.</li><li><b>b) [SAI]:</b> Thuốc glucocorticoid tổng hợp (Prednisolone, Dexamethasone) gắn mạnh vào thụ thể glucocorticoid ở vùng dưới đồi và tuyến yên tạo tín hiệu <b>phản hồi âm cực mạnh</b> đè bẹp sự tiết <code>CRH</code> và làm <b>nồng độ <code>ACTH</code> nội sinh giảm sâu về sát <code>0</code></b>; thiếu <code>ACTH</code> nuôi dưỡng suốt nhiều tháng khiến hai tuyến vỏ thượng thận của bệnh nhân <b>bị teo nhỏ nặng nề</b> chứ không bao giờ phì đại!</li><li><b>c) [ĐÚNG]:</b> Khi đang dùng corticoid liều cao dài ngày mà cắt thuốc đột ngột, thuốc ngoại sinh hết sạch trong máu trong khi tuyến yên còn đang bị ức chế ngủ yên và lớp bó vỏ thượng thận đã bị teo mỏng chưa thể tiết đủ Cortisol sinh lý, đẩy bệnh nhân vào <b>cơn suy thượng thận cấp</b> (tụt huyết áp sốc, hạ đường huyết, rối loạn điện giải) — do đó y khoa bắt buộc phải giảm liều từ từ (<i>tapering</i>).</li><li><b>d) [ĐÚNG]:</b> Khối u tuyến vỏ thượng thận tiết Cortisol tự chủ (không phụ thuộc ACTH) làm nồng độ <code>Cortisol</code> máu tăng rất cao liên tục, dội phản hồi âm ức chế mạnh vùng dưới đồi và thùy trước tuyến yên khiến <b>nồng độ <code>ACTH</code> huyết tương bị đè xuống rất thấp</b> (phân biệt rõ với bệnh Cushing do u tuyến yên tiết ACTH có <code>ACTH</code> cao!).</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "mol",
          topicId: 402,
          subExam: 2,
          sourceTag: "VBO Kỹ Thuật Di Truyền",
          promptHtml: `<p>Một phân tử ADN <b>mạch thẳng</b> dài <code>10.0 kb</code> và một phân tử plasmid ADN <b>mạch vòng</b> cũng dài <code>10.0 kb</code> cùng được xử lý cắt hoàn toàn bằng enzyme giới hạn <code>EcoRI</code> rồi đem điện di trên gel agarose. Xác định tính Đúng/Sai của mỗi mệnh đề sau:</p>`,
          statements: [
            { html: `Nếu mỗi phân tử ADN trên đều chứa đúng <code>3</code> vị trí nhận biết của <code>EcoRI</code> (các đoạn cắt ra có chiều dài đôi một khác nhau), thì làn điện di của ADN mạch thẳng có <code>4</code> băng còn làn của plasmid mạch vòng chỉ có <code>3</code> băng.`, isTrue: true },
            { html: `Trong bản gel agarose đặt nằm ngang ngập trong dung dịch đệm pH = 8.0, các giếng tra mẫu ADN luôn phải đặt ở phía gần cực dương (anode) để ADN di chuyển về phía cực âm (cathode).`, isTrue: false },
            { html: `Nếu không xử lý bằng enzyme cắt nào, cùng một plasmid vòng <code>10.0 kb</code> ở trạng thái <i>siêu xoắn chặt (supercoiled)</i> thường chạy nhanh hơn qua mạng lưới gel agarose so với dạng <i>vòng giãn đứt 1 mạch (nicked open-circular)</i>.`, isTrue: true },
            { html: `Nếu tăng nồng độ gel agarose từ <code>0.7%</code> lên <code>2.0%</code>, kích thước lỗ gel nhỏ lại giúp phân tách sắc nét hơn các đoạn ADN kích thước nhỏ (<code>100–500 bp</code>).`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Nguyên lý tôpô cắt giới hạn – điện di gel agarose:</b> Có ba quy tắc vật lý – sinh học phân tử chi phối bản điện di: (1) <i>Hình học nhát cắt:</i> <code>k</code> điểm cắt trên một đoạn thẳng hai đầu tự do tạo ra <code>k + 1</code> đoạn, nhưng trên một vòng khép kín nhát cắt đầu tiên chỉ mở vòng thành thẳng rồi <code>k − 1</code> nhát còn lại chia thành đúng <code>k</code> đoạn; (2) <i>Điện tích ADN:</i> ở <code>pH = 8.0</code>, mọi gốc photphat trên khung ADN đều phân ly mang điện tích âm (<code>−PO₄⁻</code>) nên ADN chạy từ cực âm (cathode) về cực dương (anode); (3) <i>Rây phân tử:</i> tốc độ di chuyển phụ thuộc cả chiều dài (bp), cấu hình không gian 3D và kích thước lỗ mạng lưới agarose.</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Với <code>k = 3</code> điểm nhận biết <code>EcoRI</code> tạo các đoạn có chiều dài đôi một khác nhau (không bị chập băng), phân tử ADN mạch thẳng <code>10.0 kb</code> bị cắt thành <code>k + 1 = 4</code> đoạn riêng biệt (<code>4</code> băng trên gel), trong khi plasmid mạch vòng khép kín <code>10.0 kb</code> chỉ bị cắt thành đúng <code>k = 3</code> đoạn (<code>3</code> băng trên gel).</li><li><b>b) [SAI]:</b> Trong dung dịch đệm điện di chuẩn (TAE hoặc TBE có <code>pH ≈ 8.0–8.3</code>), phân tử ADN tích <b>điện âm mạnh</b> nên luôn bị lực điện trường kéo di chuyển về phía <b>cực dương (anode, dây đỏ <code>+</code>)</b>! Vì vậy các giếng tra mẫu ADN bắt buộc phải đặt ở đầu gần <b>cực âm (cathode, dây đen <code>−</code>)</b>; nếu đặt giếng ở gần cực dương thì đóng điện xong mẫu ADN sẽ chạy giật lùi ra khỏi mép ngắn của bản gel rơi mất vào bể đệm!</li><li><b>c) [ĐÚNG]:</b> Khi chưa cắt bằng enzyme giới hạn, hai dạng plasmid vòng <code>10.0 kb</code> tuy có cùng khối lượng phân tử nhưng khác hẳn bán kính thủy động học: dạng <i>siêu xoắn chặt (supercoiled / CCC)</i> cuộn xoắn rất gọn gàng nên luồn lách qua các lỗ gel agarose nhanh hơn nhiều so với dạng <i>vòng giãn đứt 1 mạch (nicked open-circular / OC)</i> xòe rộng cồng kềnh dễ vướng sợi gel.</li><li><b>d) [ĐÚNG]:</b> Tăng nồng độ bột agarose từ <code>0.7%</code> lên <code>2.0%</code> làm tăng mật độ đan chéo các bó sợi polysaccharide, thu nhỏ đường kính lỗ rây phân tử: gel loãng <code>0.7%</code> tối ưu cho phân tách các đoạn ADN dài (<code>5–20 kb</code>), còn gel đặc <code>2.0%</code> tăng sức cản chọn lọc giúp tách rõ các đoạn PCR ngắn <code>100–500 bp</code>.</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "anim",
          topicId: 404,
          subExam: 1,
          sourceTag: "VBO Sinh Lý Động Vật",
          unit: "mL/phút",
          acceptedAnswers: ["1100","1100.0"],
          tolerance: {"value":1100,"relTol":0.005,"absTol":2},
          placeholder: "Nhập lưu lượng máu toàn phần qua thận RBF...",
          promptHtml: `<p>Đo hệ số thanh thải ở một tình nguyện viên khỏe mạnh có tỉ lệ thể tích hồng cầu <code>Hct = 45%</code> (<code>0.45</code>) và lưu lượng nước tiểu <code>V = 2.0 mL/phút</code>: nồng độ PAH trong huyết tương động mạch là <code>P(PAH) = 0.020 mg/mL</code> và trong nước tiểu là <code>U(PAH) = 6.05 mg/mL</code> (giả sử thận trích xuất thanh thải <code>100%</code> lượng PAH đi qua huyết tương thận trong một vòng tuần hoàn). Tính <b>lưu lượng máu toàn phần qua hai thận</b> <code>RBF</code> (theo đơn vị mL/phút).</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đơn vị:</b> Tỉ lệ thể tích khối hồng cầu <code>Hct = 45% = 0.45</code> (suy ra tỉ phần thể tích huyết tương trong máu toàn phần là <code>1 − Hct = 1 − 0.45 = 0.55</code>). Lưu lượng dòng nước tiểu <code>V = 2.0 mL/phút</code>; nồng độ <i>para-aminohippurate</i> huyết tương động mạch <code>P<sub>PAH</sub> = 0.020 mg/mL</code> và trong nước tiểu <code>U<sub>PAH</sub> = 6.05 mg/mL</code> (hai nồng độ đã đồng nhất đơn vị <code>mg/mL</code>; hiệu suất trích xuất PAH qua thận = <code>100%</code>).</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Chất chuẩn PAH vừa được lọc tự do qua cầu thận vừa được các kênh vận chuyển anion hữu cơ ở ống lượn gần bài tiết chủ động hết phần còn lại trong mao mạch quanh ống. Khi trích xuất đạt <code>100%</code>, toàn bộ lượng PAH đi vào huyết tương thận mỗi phút đều chuyển hết ra nước tiểu (<code>ERPF × P<sub>PAH</sub> = U<sub>PAH</sub> × V</code>), nên hệ số thanh thải PAH bằng đúng lưu lượng huyết tương thận hiệu dụng <code>ERPF</code>, từ đó quy ra lưu lượng máu toàn phần <code>RBF</code>:</p><div class="math-block">ERPF = C<sub>PAH</sub> = ${FE("U<sub>PAH</sub> × V", "P<sub>PAH</sub>")} &nbsp;;&nbsp; RBF = ${FE("ERPF", "1 − Hct")}</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Tính lưu lượng huyết tương thận <code>ERPF</code> rồi chia cho phân số huyết tương <code>0.55</code>:</p><div class="math-block">ERPF = ${FE("6.05 × 2.0", "0.020")} = ${FE("12.10", "0.020")} = 605 mL/phút &nbsp;⇒&nbsp; RBF = ${FE("605", "1 − 0.45")} = ${FE("605", "0.55")} = 1100 mL/phút</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Thử lại bảo toàn khối lượng PAH: <code>1100 mL/phút</code> máu toàn phần chứa <code>1100 × 0.55 = 605 mL/phút</code> huyết tương, mang tới thận <code>605 × 0.020 = 12.10 mg PAH/phút</code>, bằng đúng lượng PAH thải ra trong nước tiểu <code>6.05 × 2.0 = 12.10 mg/phút</code> (giá trị <code>1100 mL/phút = 1.10 L/phút</code> chiếm ~21% cung lượng tim nghỉ, hoàn toàn chuẩn sinh lý người!). <i>Bẫy cần tránh:</i> (1) Chia nhầm <code>ERPF</code> cho <code>Hct = 0.45</code> thay vì <code>(1 − Hct) = 0.55</code> (ra đáp số sai <code>1344.4 mL/phút</code>); (2) Dừng ngay ở <code>ERPF = 605 mL/phút</code> mà quên đổi sang máu toàn phần <code>RBF</code>.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "mol",
          topicId: 402,
          subExam: 1,
          sourceTag: "VBO Sinh Học Phân Tử",
          unit: "phân tử",
          acceptedAnswers: ["1976"],
          tolerance: {"value":1976,"relTol":0.001,"absTol":0.5},
          placeholder: "Nhập số phân tử ADN mạch đôi đúng kích thước đích...",
          promptHtml: `<p>Bắt đầu phản ứng PCR từ <code>4</code> phân tử ADN hệ gen mạch đôi sợi rất dài (mỗi phân tử chứa 1 vùng đích dài <code>500 bp</code> nằm giữa hai vị trí bắt cặp mồi). Với hiệu suất nhân bản <code>100%</code> mỗi chu kỳ, ngay sau khi hoàn tất chu kỳ thứ <code>9</code>, trong ống phản ứng có bao nhiêu phân tử ADN mạch đôi dài <b>đúng bằng 500 bp</b>?</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đơn vị:</b> Số phân tử khuôn ADN hệ gen mạch đôi sợi rất dài ban đầu <code>N₀ = 4 phân tử</code> (gồm <code>2N₀ = 8</code> mạch đơn dài vượt xa vùng đích ở cả hai đầu). Vùng trình tự đích giới hạn bởi hai đầu <code>5'</code> của cặp mồi dài <code>500 bp</code>; số chu kỳ nhiệt hoàn tất <code>n = 9</code> chu kỳ; hiệu suất nhân bản mỗi chu kỳ <code>E = 100%</code>.</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Xét trên <code>1</code> phân tử ADN hệ gen sợi dài ban đầu sau <code>n</code> chu kỳ (<code>n ≥ 2</code>): tổng số phân tử mạch đôi tạo thành là <code>2<sup>n</sup></code>. Tuy nhiên, <code>2</code> mạch gốc rất dài ban đầu tồn tại suốt các chu kỳ và ở mỗi chu kỳ lại làm khuôn sinh ra thêm <code>2</code> mạch "trung gian dài một đầu" (chỉ bị chặn ở đầu gắn mồi, đầu kia kéo dài vượt đích) ⇒ Luôn có đúng <code>2n</code> phân tử mạch đôi chứa ít nhất một mạch dài vượt quá <code>500 bp</code>. Nhân cho <code>N₀</code> phân tử khuôn độc lập:</p><div class="math-block">N<sub>đúng đích (500 bp)</sub> = N₀ × (2<sup>n</sup> − 2n)</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Thay <code>N₀ = 4</code> và <code>n = 9</code> vào công thức động học PCR khuôn dài:</p><div class="math-block">2⁹ − 2 × 9 = 512 − 18 = 494 phân tử/khuôn &nbsp;⇒&nbsp; N<sub>đúng đích</sub> = 4 × 494 = 1976 phân tử</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm tra các chu kỳ đầu: tại <code>n = 1</code> có <code>4 × (2 − 2) = 0</code> phân tử <code>500 bp</code>; tại <code>n = 2</code> có <code>4 × (4 − 4) = 0</code> phân tử <code>500 bp</code> (chỉ mới xuất hiện các mạch đơn đúng <code>500 nt</code> bắt cặp với mạch dài); sang <code>n = 3</code> mới xuất hiện <code>4 × (8 − 6) = 8</code> phân tử mạch đôi <code>500 bp</code> đầu tiên! Ở <code>n = 9</code>, tổng <code>2048</code> phân tử gồm <code>8</code> phân tử chứa mạch hệ gen gốc + <code>64</code> phân tử chứa mạch dài một đầu + <code>1976</code> phân tử chuẩn <code>500 bp</code>. <i>Bẫy cần tránh:</i> (1) Quên trừ các phân tử đuôi dài, tính nhầm <code>4 × 2⁹ = 2048</code>; (2) Chỉ trừ <code>2n = 18</code> một lần thay vì nhân với <code>N₀ = 4</code> (<code>2048 − 18 = 2030</code> — sai!). </p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "gen",
          topicId: 403,
          subExam: 3,
          sourceTag: "VBO Tiến Hóa Quần Thể",
          unit: "thế hệ",
          acceptedAnswers: ["15"],
          tolerance: {"value":15,"relTol":0.001,"absTol":0.1},
          placeholder: "Nhập số thế hệ chọn lọc n...",
          promptHtml: `<p>Một quần thể ngẫu phối lớn ở thế hệ xuất phát <code>F₀</code> có tần số alen lặn <code>a</code> trên NST thường là <code>q₀ = 0.20</code>. Nếu chọn lọc tự nhiên đào thải hoàn toàn <code>100%</code> các cá thể đồng hợp lặn <code>aa</code> trước tuổi sinh sản ở mọi thế hệ (<code>W(aa) = 0, W(AA) = W(Aa) = 1</code>), cần trải qua bao nhiêu thế hệ chọn lọc liên tiếp <code>n</code> để tần số alen lặn <code>a</code> giảm xuống còn <code>qₙ = 0.05</code>?</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đơn vị:</b> Quần thể giao phối ngẫu nhiên kích thước lớn có tần số alen lặn ban đầu <code>q₀ = 0.20</code>, tần số đích <code>qₙ = 0.05</code>. Hệ số thích nghi: <code>W(AA) = W(Aa) = 1</code> và <code>W(aa) = 0</code> (hệ số chọn lọc chống đồng hợp lặn gây chết/bất thụ hoàn toàn <code>s = 1 − W(aa) = 1</code>). Đơn vị cần tìm: số <code>thế hệ</code> chọn lọc <code>n</code>.</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Ở thế hệ bất kỳ có tần số giao tử <code>p + q = 1</code>, hợp tử tạo thành theo Hardy–Weinberg là <code>p² AA : 2pq Aa : q² aa</code>. Khi toàn bộ <code>q² aa</code> bị loại bỏ trước sinh sản, nhóm trưởng thành còn lại có tổng tỉ lệ <code>p² + 2pq = p(p + 2q) = p(1 + q)</code>, nên tần số alen <code>a</code> ở thế hệ kế tiếp là <code>q₁ = ${FE("0.5 × 2pq", "p(1 + q)")} = ${FE("q", "1 + q")}</code>. Lấy nghịch đảo hai vế cho cấp số cộng tuyến tính:</p><div class="math-block">${FE("1", "q₁")} = ${FE("1 + q", "q")} = ${FE("1", "q")} + 1 &nbsp;⇒&nbsp; ${FE("1", "qₙ")} = ${FE("1", "q₀")} + n &nbsp;⇔&nbsp; n = ${FE("1", "qₙ")} − ${FE("1", "q₀")}</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Thay <code>q₀ = 0.20</code> và <code>qₙ = 0.05</code> vào phương trình nghịch đảo tần số alen:</p><div class="math-block">${FE("1", "q₀")} = ${FE("1", "0.20")} = 5 &nbsp;;&nbsp; ${FE("1", "qₙ")} = ${FE("1", "0.05")} = 20 &nbsp;⇒&nbsp; n = 20 − 5 = 15 thế hệ</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Thử lại chuỗi truy hồi trực tiếp: <code>q₀ = 1/5 → q₁ = 1/6 → q₂ = 1/7 → ... → q₁₅ = 1/(5 + 15) = 1/20 = 0.05</code> (khớp tuyệt đối!). Kết quả minh chứng nguyên lý tiến hóa quan trọng: chọn lọc tự nhiên không thể xóa sổ nhanh alen lặn vì khi <code>q</code> càng nhỏ, đại đa số alen <code>a</code> ẩn nấp an toàn trong thể dị hợp <code>Aa</code> (tỉ số <code>2pq ÷ q² = 2p/q</code> rất lớn). <i>Bẫy cần tránh:</i> (1) Nhầm giảm theo cấp số nhân chia đôi mỗi thế hệ (<code>0.20 → 0.10 → 0.05</code> ra <code>2</code> thế hệ — sai!); (2) Nhầm dấu thành <code>1/q₀ + 1/qₙ = 25</code>.</p>`
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 11 (CẤP 4 — LỚP 11–12 ĐỘI TUYỂN QUỐC GIA & IBO): USABO SEMIFINAL • CNBO • IPN ĐỨC • VSEROS
       ---------------------------------------------------------------------- */
    {
      id: "bio_exam_11",
      level: 4,
      sourceBadge: "USABO Semifinal • CNBO • IPN Đức • Vseros",
      title: "Đề Thi Số 11 (Cấp 4): USABO Semifinal, CNBO Trung Quốc, IPN Đức & Vseros MSU",
      subtitle: "Hệ số nội phối Wright F, bản đồ cắt kép plasmid vòng, cây chủng loại tối tiết kiệm (Maximum Parsimony), đường ghi oxy Clark ti thể, cơ chế ngược dòng quai Henle – ADH, định lượng RT-qPCR 2⁻ΔΔCt, dòng khối mạch rây Münch và phả hệ kép hoán vị trên X.",
      description: "Tập hợp những bài toán phân tích cơ chế và dữ liệu hiện đại nhất của Vòng Bán kết USABO (Mỹ), Chung kết CNBO (Trung Quốc), IPN Kiel (Đức) và Vseros MSU (Nga), phủ trọn 8 chuyên đề Cấp 4.",
      durationMinutes: 75,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "gen",
          topicId: 403,
          subExam: 2,
          sourceTag: "USABO Semifinal & CNBO",
          promptHtml: `<p>Một quần thể thực vật lưỡng bội quy mô lớn ban đầu đang ngẫu phối hoàn toàn ở cân bằng Hardy–Weinberg với hai alen <code>A</code> (tần số <code>p = 0.80</code>) và <code>a</code> (tần số <code>q = 0.20</code>, kiểu gen <code>aa</code> biểu hiện cây bạch tạng). Do sự suy giảm côn trùng thụ phấn chéo, quần thể chuyển sang giao phối cận huyết một phần đạt trạng thái cân bằng nội phối với <b>hệ số nội phối Wright <code>F = 0.25</code></b> (giả sử chưa có chọn lọc tự nhiên, đột biến hay di nhập gen). So với trạng thái ngẫu phối ban đầu, cấu trúc di truyền của quần thể đã biến đổi như thế nào?</p>`,
          options: [
            { key: "A", html: `Tần số alen lặn <code>q</code> tăng gấp đôi từ <code>0.20</code> lên <code>0.40</code>, kéo tần số cây bạch tạng <code>aa</code> tăng lên <code>16%</code>.` },
            { key: "B", html: `Tần số hai alen <code>p = 0.80, q = 0.20</code> giữ nguyên không đổi, nhưng tần số dị hợp <code>Aa</code> giảm xuống còn <code>24%</code> và tần số cây bạch tạng <code>aa</code> tăng gấp đôi từ <code>4%</code> lên <code>8%</code>.` },
            { key: "C", html: `Cả tần số alen lẫn tần số ba kiểu gen <code>AA, Aa, aa</code> đều giữ nguyên không đổi vì nội phối không phải là nhân tố loại bỏ cá thể.` },
            { key: "D", html: `Tần số thể dị hợp <code>Aa</code> tăng từ <code>32%</code> lên <code>40%</code> còn tần số đồng hợp lặn <code>aa</code> giảm một nửa từ <code>4%</code> xuống <code>2%</code>.` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Phân tích định lý cân bằng nội phối Sewall Wright (<code>F = 0.25</code>):</b> Giao phối không ngẫu nhiên (tự thụ phấn hoặc giao phối cận huyết) chỉ tái phân bố các alen từ trạng thái dị hợp tử sang hai trạng thái đồng hợp tử chứ <b>tuyệt đối không làm thay đổi tần số alen <code>p</code> và <code>q</code></b> của vốn gen! Với hệ số nội phối <code>F</code> (xác suất hai alen trong một cá thể đồng nhất do nguồn gốc chung), tần số ba kiểu gen được xác định bởi công thức Wright:</p><div class="math-block">f(AA) = p²(1 − F) + pF = 0.64 × 0.75 + 0.80 × 0.25 = 0.68 (68%) &nbsp;|&nbsp; f(Aa) = 2pq(1 − F) = 0.32 × 0.75 = 0.24 (24%)</div><div class="math-block">f(aa) = q²(1 − F) + qF = 0.04 × 0.75 + 0.20 × 0.25 = 0.03 + 0.05 = 0.08 (8% — tăng gấp đôi so với q² = 4%!)</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Vi phạm định luật bảo toàn tần số alen dưới giao phối không ngẫu nhiên: kiểm tra lại tần số alen <code>a</code> sau nội phối vẫn là <code>f(aa) + ${FE("1", "2")}f(Aa) = 0.08 + 0.12 = 0.20</code> (không hề tăng lên <code>0.40</code>!).</li><li><b>Phương án B (ĐÚNG):</b> Tần số alen bảo toàn (<code>p = 0.80, q = 0.20</code>), tần số dị hợp <code>Aa</code> giảm đi <code>25%</code> (từ <code>32%</code> xuống <code>24%</code>, phần hụt <code>8%</code> chia đều <code>+4%</code> cho <code>AA</code> và <code>+4%</code> cho <code>aa</code>), làm tỉ lệ bệnh lặn <code>aa</code> tăng vọt gấp đôi từ <code>4%</code> lên <code>8%</code> — đây chính là cơ sở di truyền học của hiện tượng <i>thoái hóa giống cận huyết</i>!</li><li><b>Phương án C (SAI):</b> Tuy tần số alen không đổi, giao phối cận huyết phá vỡ điều kiện ngẫu phối của Hardy–Weinberg nên làm biến đổi mạnh tần số các kiểu gen theo hướng tăng đồng hợp, giảm dị hợp.</li><li><b>Phương án D (SAI):</b> Ngược dấu biến thiên: tăng dị hợp và giảm đồng hợp chỉ xảy ra khi có giao phối xa / ưu tiên giao phối khác kiểu, không bao giờ xảy ra khi nội phối <code>F &gt; 0</code>.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "mol",
          topicId: 402,
          subExam: 4,
          sourceTag: "CNBO Trung Quốc & USABO Semifinal",
          promptHtml: `<p>Để lập bản đồ giới hạn của một phân tử plasmid ADN <b>mạch vòng</b> có tổng kích thước <code>6.0 kb</code>, nhà sinh học phân tử thực hiện ba phản ứng cắt hoàn toàn rồi điện di trên gel agarose: (1) Cắt đơn bằng enzyme <code>BamHI</code> thu được <code>1</code> băng duy nhất dài <code>6.0 kb</code>; (2) Cắt đơn bằng enzyme <code>HindIII</code> thu được <code>2</code> băng dài <code>4.2 kb</code> và <code>1.8 kb</code>; (3) Cắt kép đồng thời bằng hỗn hợp <code>BamHI + HindIII</code> thu được <code>3</code> băng dài <code>2.7 kb</code>, <code>1.8 kb</code> và <code>1.5 kb</code>. Khoảng cách ngắn nhất tính dọc theo chu vi plasmid từ vị trí nhận biết của <code>BamHI</code> tới một vị trí nhận biết của <code>HindIII</code> là:</p>`,
          options: [
            { key: "A", html: `<code>0.9 kb</code>` },
            { key: "B", html: `<code>1.2 kb</code>` },
            { key: "C", html: `<code>1.5 kb</code>` },
            { key: "D", html: `<code>1.8 kb</code>` }
          ],
          correctOption: "C",
          explanationHtml: `<p><b>Bước 1: Suy luận tôpô số điểm cắt trên vòng plasmid &amp; Định vị nhát cắt lồng nhau:</b> Trên ADN mạch vòng khép kín dài <code>6.0 kb</code>: (1) <code>BamHI</code> biến vòng siêu xoắn thành đúng <code>1</code> băng thẳng <code>6.0 kb</code> ⇒ plasmid có <b>duy nhất <code>1</code> điểm cắt <code>BamHI</code></b>; (2) <code>HindIII</code> tạo <code>2</code> băng (<code>4.2 + 1.8 = 6.0 kb</code>) ⇒ plasmid có <b><code>2</code> điểm cắt <code>HindIII</code></b> chia chu vi vòng thành cung lớn <code>4.2 kb</code> và cung nhỏ <code>1.8 kb</code>. Đối chiếu làn cắt đơn <code>HindIII</code> với làn cắt kép <code>BamHI + HindIII</code>:</p><div class="math-block">HindIII đơn: [4.2 kb] + [1.8 kb] &nbsp;—(+ BamHI)→&nbsp; [2.7 kb + 1.5 kb] + [1.8 kb giữ nguyên!]</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Giá trị <code>0.9 kb</code> giả định điểm <code>BamHI</code> nằm chính giữa cung nhỏ <code>1.8 kb</code>, nhưng nếu vậy cung <code>1.8 kb</code> phải bị chẻ đôi thành băng <code>0.9 kb</code> và băng <code>4.2 kb</code> phải còn nguyên trên làn cắt kép — trái ngược hoàn toàn với dữ liệu điện di!</li><li><b>Phương án B (SAI):</b> Giá trị <code>1.2 kb</code> lấy hiệu số hai mảnh con <code>2.7 − 1.5 = 1.2 kb</code>; con số này không phải là khoảng cách từ điểm <code>BamHI</code> tới đầu mút <code>HindIII</code> nào cả.</li><li><b>Phương án C (ĐÚNG):</b> Vì băng <code>1.8 kb</code> được bảo toàn nguyên vẹn còn băng <code>4.2 kb</code> biến mất và tách vừa khít thành hai đoạn <code>2.7 kb + 1.5 kb = 4.2 kb</code>, nên điểm <code>BamHI</code> chắc chắn nằm trên cung <code>4.2 kb</code>, cách một điểm <code>HindIII</code> là <code>1.5 kb</code> và cách điểm <code>HindIII</code> còn lại là <code>2.7 kb</code> (đi vòng qua cung <code>1.8 kb</code> sẽ dài <code>1.5 + 1.8 = 3.3 kb</code>) ⇒ khoảng cách ngắn nhất bằng đúng <b><code>1.5 kb</code></b>.</li><li><b>Phương án D (SAI):</b> Giá trị <code>1.8 kb</code> là khoảng cách giữa hai điểm <code>HindIII</code> với nhau dọc theo cung ngắn, không phải khoảng cách giữa <code>BamHI</code> và <code>HindIII</code>.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "eco",
          topicId: 406,
          subExam: 1,
          sourceTag: "USABO Semifinal Phylogenetics",
          promptHtml: `<p>Khi dựng cây phát sinh chủng loại theo nguyên lý <b>Tối tiết kiệm (<i>Maximum Parsimony</i>)</b> cho 4 loài nội nhóm (<code>A, B, C, D</code>) có sử dụng 1 loài ngoại nhóm (<i>Outgroup</i> <code>O</code>) để định hướng trạng thái tổ tiên, nhà nghiên cứu xét một vị trí cột nucleotide đã gióng hàng có trạng thái ở 5 loài là: <code>O = G</code>, <code>A = T</code>, <code>B = T</code>, <code>C = G</code> và <code>D = G</code>. Nhận định nào sau đây đánh giá chính xác giá trị phân loại của vị trí nucleotide này?</p>`,
          options: [
            { key: "A", html: `Đây là vị trí không mang thông tin tối tiết kiệm (<i>parsimony-uninformative</i>) vì chỉ xuất hiện 2 loại nucleotide <code>G</code> và <code>T</code>.` },
            { key: "B", html: `Nucleotide <code>G</code> ở <code>C</code> và <code>D</code> là đặc điểm dẫn xuất chung (<i>synapomorphy</i>) chứng minh <code>(C, D)</code> lập thành nhánh đơn ngành tách riêng khỏi tổ tiên.` },
            { key: "C", html: `Đây là vị trí có thông tin tối tiết kiệm (<i>parsimony-informative</i>): nucleotide <code>T</code> là đặc điểm dẫn xuất chung (<i>synapomorphy</i>) ủng hộ gom nhóm <code>(A, B)</code> chỉ với <code>1</code> bước đột biến <code>G → T</code> thay vì <code>2</code> bước trên các cây khác.` },
            { key: "D", html: `Vị trí này chứng minh tuyệt đối rằng hai loài <code>C</code> và <code>D</code> đã ngừng tiến hóa hoàn toàn trên toàn bộ hệ gen.` }
          ],
          correctOption: "C",
          explanationHtml: `<p><b>Bước 1: Kiểm định tiêu chuẩn vị trí có thông tin tối tiết kiệm (<i>Parsimony-informative site</i>) &amp; Đếm số bước đột biến trên 3 cấu trúc cây:</b> Một cột gióng hàng có thông tin phân biệt các cấu trúc cây không gốc theo nguyên lý tối tiết kiệm khi và chỉ khi nó chứa <b>ít nhất <code>2</code> trạng thái ký tự khác nhau và mỗi trạng thái xuất hiện ở ít nhất <code>2</code> taxon</b>. Ở cột này có 3 taxon mang <code>G</code> (<code>O, C, D</code>) và 2 taxon mang <code>T</code> (<code>A, B</code>) — hoàn toàn đạt chuẩn! Vì ngoại nhóm <code>O = G</code> nên trạng thái tổ tiên gốc là <code>G</code>:</p><div class="math-block">Cây 1 ((A,B), C, D): chỉ cần 1 đột biến G → T ở nhánh gốc (A,B) &nbsp;&lt;&nbsp; Cây 2 ((A,C), B, D) &amp; Cây 3 ((A,D), B, C): cần 2 đột biến G → T độc lập!</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Vị trí không có thông tin (<i>uninformative</i>) chỉ xảy ra khi cột đồng nhất 1 loại base hoặc khi trạng thái biến đổi mới chỉ xuất hiện ở <b>đúng 1 loài duy nhất</b> (<i>autapomorphy</i>, ví dụ <code>O=G, A=T, B=G, C=G, D=G</code> tốn đều 1 bước trên mọi cây); ở đây <code>T</code> xuất hiện ở cả 2 loài <code>A, B</code> nên phân biệt rất rõ số bước biến đổi giữa các cây!</li><li><b>Phương án B (SAI):</b> Mắc lỗi kinh điển nhất của phân loại học cladistics: vì ngoại nhóm tổ tiên <code>O</code> đã sẵn mang <code>G</code>, nên việc <code>C</code> và <code>D</code> cùng giữ <code>G</code> chỉ là <b>đặc điểm tổ tiên chung (<i>symplesiomorphy</i>)</b> — không thể dùng đặc điểm nguyên thủy chưa biến đổi để chứng minh hai loài tạo thành nhánh đơn ngành riêng (vì cây <code>(O, (C, (D, (A, B))))</code> bậc thang vẫn giữ <code>G</code> ở <code>C, D</code> mà <code>(C, D)</code> là cận ngành!).</li><li><b>Phương án C (ĐÚNG):</b> Trạng thái mới <code>T</code> xuất hiện chung ở <code>A</code> và <code>B</code> là <b>đặc điểm dẫn xuất chung (<i>synapomorphy</i>)</b>, giúp cấu trúc cây gom cụm <code>(A, B)</code> tiết kiệm nhất với duy nhất <code>1</code> biến cố đột biến <code>G → T</code>.</li><li><b>Phương án D (SAI):</b> Việc bảo tồn <code>1</code> vị trí nucleotide riêng lẻ không hề có nghĩa toàn bộ hệ gen của <code>C</code> và <code>D</code> ngừng tích lũy đột biến ở hàng triệu vị trí khác.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "cell",
          topicId: 401,
          subExam: 2,
          sourceTag: "CNBO & USABO Semifinal Bioenergetics",
          promptHtml: `<p>Đo nồng độ <code>O₂</code> hòa tan theo thời gian bằng điện cực Clark trong bình kín chứa dịch huyền phù ti thể gan chuột nguyên vẹn (đệm đẳng trương đã có sẵn dư photphat vô cơ <code>Pᵢ</code> và <code>O₂</code> ban đầu). Nhà nghiên cứu lần lượt bơm thêm các hóa chất tại 5 mốc thời điểm liên tiếp: <code>t₁</code>: thêm <b>succinate + rotenone</b>; <code>t₂</code>: thêm <b>ADP</b>; <code>t₃</code>: thêm <b>oligomycin</b> (chất ức chế khóa kênh proton <code>F₀</code>); <code>t₄</code>: thêm chất tháo ghép <b>2,4-DNP</b>; <code>t₅</code>: thêm <b>kali xianua (<code>KCN</code>)</b>. Xác định tính Đúng/Sai của mỗi nhận định sau:</p>`,
          statements: [
            { html: `Ngay sau thời điểm <code>t₁</code> (có succinate và rotenone), ti thể vẫn tiêu thụ <code>O₂</code> chậm ở mức nền vì rotenone chỉ khóa Phức hệ I, trong khi succinate nhường electron trực tiếp vào <b>Phức hệ II</b> đi tới Coenzyme Q, Phức hệ III, IV và <code>O₂</code>.`, isTrue: true },
            { html: `Bổ sung <code>ADP</code> tại <code>t₂</code> làm tốc độ tiêu thụ <code>O₂</code> tăng mạnh (hô hấp trạng thái 3) nhờ dòng <code>H⁺</code> giải tỏa qua <code>F₀F₁-ATP synthase</code>; sau đó thêm oligomycin tại <code>t₃</code> bịt kín kênh <code>F₀</code> làm lực vận động proton dâng kịch trần chặn lại chuỗi truyền electron khiến tốc độ tiêu thụ <code>O₂</code> giảm mạnh.`, isTrue: true },
            { html: `Tại thời điểm <code>t₄</code>, vì kênh <code>F₀</code> của <code>ATP synthase</code> đã bị oligomycin khóa chết từ bước <code>t₃</code>, nên việc thêm chất tháo ghép 2,4-DNP không thể làm tăng tốc độ tiêu thụ <code>O₂</code> của ti thể lên trở lại được nữa.`, isTrue: false },
            { html: `Tại thời điểm <code>t₅</code>, ion xianua (<code>CN⁻</code>) khóa chặt Phức hệ IV (<i>cytochrome c oxidase</i>) chặn đứng việc truyền electron cho <code>O₂</code>, làm tốc độ tiêu thụ <code>O₂</code> tụt hẳn về <code>0</code> bất chấp sự có mặt của 2,4-DNP.`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Giải phẫu dược lý đường ghi oxy điện cực Clark trên màng trong ti thể:</b> Tốc độ tiêu thụ <code>O₂</code> đo trực tiếp thông lượng electron đổ về Phức hệ IV. Trong ti thể có màng trong nguyên vẹn, dòng electron bị kìm hãm bởi áp lực nhiệt động học ngược của gradien điện hóa proton (<code>PMF</code>), nên bất kỳ tác nhân nào xả bớt <code>PMF</code> (như <code>ADP</code> mở <code>F₀F₁</code> hoặc <code>2,4-DNP</code> xuyên màng lipid) đều thúc đẩy đốt <code>O₂</code> nhanh, trừ khi chính đường dây truyền electron bị cắt đứt:</p><div class="math-block">Succinate → Phức II (vượt qua điểm chặn Rotenone ở Phức I) → CoQ → Phức III → Cyt c → Phức IV —[bị khóa bởi CN⁻]→ O₂</div><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> <i>Rotenone</i> chặn dòng electron từ <code>NADH</code> qua Phức hệ I tới ubiquinone, nhưng cơ chất <i>succinate</i> được <i>succinate dehydrogenase</i> (Phức hệ II) oxi hóa qua <code>FADH₂</code> đổ thẳng electron vào bể <code>Coenzyme Q</code> ở phía hạ lưu Phức hệ I, duy trì hô hấp trạng thái 4 (tiêu thụ <code>O₂</code> chậm tương ứng tốc độ rò proton tự nhiên).</li><li><b>b) [ĐÚNG]:</b> Thêm <code>ADP</code> ở <code>t₂</code> kích hoạt photphoryl hóa <code>ADP + Pᵢ → ATP</code> xả nhanh <code>H⁺</code> về chất nền làm giảm <code>PMF</code>, kéo độ dốc tiêu thụ <code>O₂</code> dốc đứng lên (trạng thái 3); ngay khi thêm kháng sinh <i>oligomycin</i> ở <code>t₃</code> gắn bít tiểu đơn vị <code>c-ring/F₀</code>, proton không chảy qua <code>ATP synthase</code> được làm <code>PMF</code> vọt lên cực đại ép chuỗi truyền electron chậm hẳn lại.</li><li><b>c) [SAI]:</b> Đây là phép thử phân biệt kinh điển nhất trong hóa sinh năng lượng! Chất tháo ghép <b><code>2,4-DNP</code> là chất mang proton ưa lipid vận chuyển <code>H⁺</code> xuyên trực tiếp qua lớp kép photpholipid của màng trong ti thể, hoàn toàn không đi qua kênh <code>F₀</code></b>! Do đó dù <code>F₀</code> đang bị <i>oligomycin</i> khóa cứng, việc thêm <code>2,4-DNP</code> ở <code>t₄</code> lập tức đánh sập <code>PMF</code> và kích tốc độ tiêu thụ <code>O₂</code> <b>tăng vọt trở lại lên mức cực đại</b> (thậm chí còn nhanh hơn trạng thái 3 ở <code>t₂</code>!).</li><li><b>d) [ĐÚNG]:</b> Ion <code>CN⁻</code> từ <code>KCN</code> phối trí bền chặt với sắt <code>Fe³⁺</code> trong trung tâm hai nhân <code>heme a₃ – Cu<sub>B</sub></code> của Phức hệ IV, khóa cứng mắt xích cuối cùng chuyển electron cho <code>O₂</code>; khi đường dây truyền điện tử đã đứt hoàn toàn ở <code>t₅</code>, dù màng có bị tháo ghép bởi <code>DNP</code> thì tốc độ tiêu thụ <code>O₂</code> cũng dừng tuyệt đối về <code>0</code> (đường ghi <code>[O₂]</code> nằm ngang!).</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "anim",
          topicId: 404,
          subExam: 3,
          sourceTag: "Vseros MSU & USABO Renal",
          promptHtml: `<p>Xét cơ chế nhân nồng độ ngược dòng tại <b>quai Henle</b> của các nephron cận tủy và sự điều hòa cô đặc nước tiểu bởi hormone chống bài niệu <b><code>ADH</code> (<i>vasopressin</i>)</b> tại ống góp thận động vật có vú. Xác định tính Đúng/Sai của mỗi mệnh đề sinh lý sau:</p>`,
          statements: [
            { html: `Nhánh xuống mỏng của quai Henle thấm mạnh với nước nhờ kênh <i>Aquaporin-1</i> nhưng rất ít thấm <code>NaCl</code>; ngược lại nhánh lên dày hoàn toàn không thấm nước nhưng bơm tích cực <code>NaCl</code> ra dịch kẽ nhờ kênh đồng vận chuyển <code>Na⁺–K⁺–2Cl⁻</code> (<code>NKCC2</code>), thiết lập gradien thẩm thấu tăng dần từ vùng vỏ (<code>~300 mOsm/L</code>) xuống chóp tủy thận (<code>~1200 mOsm/L</code>).`, isTrue: true },
            { html: `Do đi qua vùng tủy thận rất mặn nên dịch lọc ngay tại thời điểm vừa rời khỏi đỉnh nhánh lên dày của quai Henle để đổ vào đầu ống lượn xa luôn là dịch <b>ưu trương đặc nhất</b> (<code>~1200 mOsm/L</code>) so với huyết tương.`, isTrue: false },
            { html: `Khi cơ thể đổ mồ hôi mất nước nhiều làm tăng áp suất thẩm thấu máu, thùy sau tuyến yên tiết <code>ADH</code> gắn vào thụ thể trên tế bào biểu mô ống góp, kích thích đưa các túi chứa kênh nước <b><i>Aquaporin-2</i></b> hòa vào màng đỉnh để tái hấp thu nước theo bậc thang thẩm thấu vùng tủy, tạo lượng ít nước tiểu cô đặc.`, isTrue: true },
            { html: `Các loài thú gặm nhấm thích nghi sống ở hoang mạc khô cằn không cần uống nước tự do (như chuột túi sa mạc <i>kangaroo rat</i>) tiến hóa theo hướng <b>tiêu giảm rất ngắn hoặc xóa bỏ quai Henle</b> để giữ nước không thoát khỏi ống thận.`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Sự phân tách tính thấm Nước – Muối dọc theo Quai Henle và Ống góp:</b> Khả năng thải nước tiểu có áp suất thẩm thấu cao gấp 4 lần máu ở người (và gấp 15–20 lần máu ở thú sa mạc) dựa trên sự bất đối xứng tuyệt đối giữa hai nhánh chạy ngược chiều của quai Henle phối hợp với van điều tiết <code>ADH</code> ở ống góp:</p><div class="math-block">Đầu quai (300) → Chóp quai Henle (1200 mOsm/L) —[Nhánh lên dày bơm NaCl ra, khóa chặt H₂O]→ Đầu ống lượn xa (~100 mOsm/L, NHƯỢC TRƯƠNG!)</div><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Bơm <code>NKCC2</code> ở nhánh lên dày (không thấm nước) tạo chênh lệch ngang <code>~200 mOsm/L</code> kéo nước rút ra từ nhánh xuống mỏng (thấm nước, không thấm muối); dòng chảy ngược chiều liên tục nhân hiệu ứng đơn này dọc theo chiều sâu vùng tủy thành gradien dọc từ <code>300 mOsm/L</code> ở vỏ lên tới <code>1200 mOsm/L</code> ở nhú tủy thận người.</li><li><b>b) [SAI]:</b> Bẫy sinh lý thận kinh điển nhất của USABO! Dịch lọc đạt mức ưu trương <code>1200 mOsm/L</code> là ở <b>đáy chóp chữ U của quai Henle</b>; nhưng khi chảy ngược lên theo <b>nhánh lên dày</b>, thành ống hoàn toàn không cho nước thoát ra trong khi các bơm <code>NKCC2</code> liên tục rút hết <code>Na⁺, K⁺, Cl⁻</code> ra dịch kẽ ("đoạn pha loãng"), khiến dịch vừa rời đỉnh nhánh lên dày vào đầu ống lượn xa thực chất là <b>dịch nhược trương rất loãng (<code>~100 mOsm/L</code>, thấp hơn nhiều huyết tương <code>300 mOsm/L</code>)</b>!</li><li><b>c) [ĐÚNG]:</b> Khi thiếu nước, cảm thụ quan thẩm thấu vùng dưới đồi kích thích thùy sau tuyến yên phóng thích <code>ADH</code> gắn vào thụ thể <code>V₂</code> liên kết protein <code>G<sub>s</sub> → cAMP → PKA</code> ở màng đáy–bên tế bào chính ống góp, đẩy các bóng nội bào mang kênh <code>AQP2</code> gắn lên màng đỉnh mở toang đường cho nước rút ra dịch kẽ tủy <code>1200 mOsm/L</code>.</li><li><b>d) [SAI]:</b> Ngược lại hoàn toàn với quy luật tiến hóa giải phẫu so sánh! Độ cô đặc tối đa của nước tiểu tỉ lệ thuận với <b>chiều dài tương đối của quai Henle</b> (và độ dày vùng tủy thận): thú thủy sinh nước ngọt như hải ly có quai Henle rất ngắn (chỉ cô đặc <code>~500 mOsm/L</code>), trong khi chuột sa mạc <i>Dipodomys (kangaroo rat)</i> sở hữu tỷ lệ nephron có <b>quai Henle cực dài</b> đâm sâu vào nhú tủy dài giúp tạo gradien <code>~5500–6000 mOsm/L</code> giữ nước tối đa!</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "mol",
          topicId: 407,
          subExam: 1,
          sourceTag: "USABO Semifinal & CNBO",
          unit: "lần",
          acceptedAnswers: ["32","32.0"],
          tolerance: {"value":32,"relTol":0.005,"absTol":0.1},
          placeholder: "Nhập mức tăng biểu hiện tương đối 2⁻ΔΔCt (lần)...",
          promptHtml: `<p>Định lượng sự thay đổi mức phiên mã mARN của gen bơm trao đổi ion kháng mặn <code>SOS1</code> ở rễ cây lúa sau khi xử lý muối <code>NaCl 150 mM</code> so với lô lúa đối chứng (không xử lý mặn) bằng kỹ thuật <code>RT-qPCR</code> (sử dụng gen giữ nhà <code>GAPDH</code> làm nội chuẩn tham chiếu và hiệu suất khuếch đại của cả hai cặp mồi đều đạt chuẩn <code>100%</code>). Kết quả ghi nhận chu kỳ ngưỡng <code>Ct</code> như sau: ở <b>lô đối chứng</b> có <code>Ct(SOS1) = 27.2</code> và <code>Ct(GAPDH) = 19.2</code>; ở <b>lô xử lý mặn</b> có <code>Ct(SOS1) = 23.6</code> và <code>Ct(GAPDH) = 20.6</code>. Tính mức tăng biểu hiện tương đối (<code>2⁻ΔΔCt</code>) của gen <code>SOS1</code> ở mẫu xử lý mặn so với mẫu đối chứng (theo đơn vị <code>lần</code>).</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Vai trò chuẩn hóa của gen giữ nhà <code>GAPDH</code>:</b> Hiệu suất nhân bản của cả gen đích <code>SOS1</code> và gen tham chiếu nội chuẩn <code>GAPDH</code> đều đạt <code>E = 100%</code> (hệ số khuếch đại mỗi chu kỳ là <code>1 + E = 2.0</code>). Số liệu chu kỳ ngưỡng: Lô đối chứng có <code>Ct<sub>SOS1, đ/c</sub> = 27.2</code>, <code>Ct<sub>GAPDH, đ/c</sub> = 19.2</code>; Lô xử lý mặn có <code>Ct<sub>SOS1, mặn</sub> = 23.6</code>, <code>Ct<sub>GAPDH, mặn</sub> = 20.6</code> (chú ý <code>Ct</code> của <code>GAPDH</code> tăng thêm <code>+1.4</code> chu kỳ ở mẫu mặn chứng tỏ tổng lượng ARN/cDNA đầu vào của ống mẫu mặn ít hơn ống đối chứng, bắt buộc phải chuẩn hóa nội chuẩn!).</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Theo phương pháp định lượng tương đối Livak &amp; Schmittgen (<code>2<sup>−ΔΔCt</sup></code>), trước hết ta hiệu chỉnh lượng cDNA đầu vào trong từng mẫu bằng hiệu số <code>ΔCt = Ct(gen đích) − Ct(gen giữ nhà)</code>, sau đó lấy hiệu với lô đối chứng rồi lũy thừa cơ số 2 đổi dấu:</p><div class="math-block">ΔCt = Ct(SOS1) − Ct(GAPDH) &nbsp;;&nbsp; ΔΔCt = ΔCt<sub>mặn</sub> − ΔCt<sub>đối chứng</sub> &nbsp;⇒&nbsp; Mức biểu hiện tương đối = 2<sup>−ΔΔCt</sup></div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Tính lần lượt <code>ΔCt</code> của lô đối chứng, <code>ΔCt</code> của lô xử lý mặn, <code>ΔΔCt</code> và giá trị <code>2<sup>−ΔΔCt</sup></code>:</p><div class="math-block">ΔCt<sub>đối chứng</sub> = 27.2 − 19.2 = 8.0 &nbsp;;&nbsp; ΔCt<sub>mặn</sub> = 23.6 − 20.6 = 3.0</div><div class="math-block">ΔΔCt = 3.0 − 8.0 = −5.0 &nbsp;⇒&nbsp; Mức tăng biểu hiện = 2<sup>−(−5.0)</sup> = 2⁵ = 32 lần</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm chứng vật lý trực tiếp từ hai hiệu số riêng rẽ: trong ống phản ứng, bản sao <code>SOS1</code> ở mẫu mặn chạm ngưỡng sớm hơn đối chứng <code>27.2 − 23.6 = 3.6</code> chu kỳ (nhiều hơn <code>2<sup>3.6</sup></code> lần), trong khi tổng lượng cDNA nền (đo qua <code>GAPDH</code>) ở mẫu mặn lại bị nạp ít hơn đối chứng <code>20.6 − 19.2 = 1.4</code> chu kỳ (bằng <code>2<sup>−1.4</sup></code> lần) ⇒ tỷ số chuẩn hóa thực sự là <code>2<sup>3.6</sup> ÷ 2<sup>−1.4</sup> = 2<sup>3.6 + 1.4</sup> = 2⁵ = <b>32 lần</b></code> (khớp tuyệt đối!). <i>Bẫy cần tránh:</i> (1) Bỏ qua gen nội chuẩn <code>GAPDH</code> chỉ lấy <code>2<sup>27.2 − 23.6</sup> ≈ 12.1 lần</code>; (2) Trừ ngược dấu <code>ΔΔCt = 8.0 − 3.0 = +5.0</code> rồi kết luận giảm còn <code>2⁻⁵ = 1/32</code> (nhớ rằng <code>ΔCt</code> càng nhỏ nghĩa là gen biểu hiện càng cao!).</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "plant",
          topicId: 408,
          subExam: 1,
          sourceTag: "IPN Đức & Vseros Plant Physiology",
          unit: "MPa",
          acceptedAnswers: ["1.2","1.20"],
          tolerance: {"value":1.2,"relTol":0.005,"absTol":0.02},
          placeholder: "Nhập độ chênh áp suất trương ΔΨp (MPa)...",
          promptHtml: `<p>Theo mô hình dòng chảy khối áp suất của Ernst Münch trong vận chuyển dịch mạch rây: tại mô lá trưởng thành đang quang hợp mạnh (cơ quan nguồn), mạch gỗ kế cận có thế nước <code>Ψw(gỗ_nguồn) = −0.40 MPa</code> và tế bào ống rây sau khi nạp chủ động đường saccarozơ có thế chất tan <code>Ψs(rây_nguồn) = −2.10 MPa</code>. Tại rễ củ đang tích trữ tinh bột (cơ quan chứa/đích), mạch gỗ kế cận có thế nước <code>Ψw(gỗ_đích) = −0.15 MPa</code> và tế bào ống rây sau khi tháo tải đường có thế chất tan <code>Ψs(rây_đích) = −0.65 MPa</code>. Biết tại mỗi đầu, tế bào ống rây đều đạt cân bằng thế nước cục bộ với mạch gỗ nằm sát cạnh nó, hãy tính độ chênh lệch áp suất thủy tĩnh (áp suất trương) <code>ΔΨp = Ψp(rây_nguồn) − Ψp(rây_đích)</code> đẩy dòng dịch mạch rây từ lá xuống củ (theo đơn vị <code>MPa</code>).</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Điều kiện biên thế nước hai đầu ống rây:</b> Đầu nguồn (lá): thế nước mạch gỗ <code>Ψ<sub>w (gỗ, nguồn)</sub> = −0.40 MPa</code> (âm hơn rễ do lực hút thoát hơi nước), thế chất tan ống rây <code>Ψ<sub>s (rây, nguồn)</sub> = −2.10 MPa</code>. Đầu đích (rễ củ): thế nước mạch gỗ <code>Ψ<sub>w (gỗ, đích)</sub> = −0.15 MPa</code>, thế chất tan ống rây <code>Ψ<sub>s (rây, đích)</sub> = −0.65 MPa</code>. Tất cả các số liệu đã đồng nhất đơn vị chuẩn <code>MPa</code>.</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Nước thẩm thấu ngang rất nhanh qua màng sinh chất giữa mạch gỗ và ống rây kế cận cho đến khi thế nước của ống rây cân bằng cục bộ với mạch gỗ ở từng đầu (<code>Ψ<sub>w (rây)</sub> = Ψ<sub>s (rây)</sub> + Ψ<sub>p (rây)</sub> = Ψ<sub>w (gỗ)</sub></code>). Trong lòng ống rây thông suốt qua bản rây, dòng dịch chảy theo dòng khối được đẩy thuần túy bởi hiệu áp suất thủy tĩnh <code>ΔΨ<sub>p</sub></code> (chứ không phải hiệu thế nước tổng):</p><div class="math-block">Ψ<sub>p (rây)</sub> = Ψ<sub>w (gỗ)</sub> − Ψ<sub>s (rây)</sub> &nbsp;⇒&nbsp; ΔΨ<sub>p</sub> = Ψ<sub>p (rây, nguồn)</sub> − Ψ<sub>p (rây, đích)</sub></div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Tính riêng áp suất trương dương <code>Ψ<sub>p</sub></code> bên trong ống rây tại lá và tại củ rồi lấy hiệu số:</p><div class="math-block">Ψ<sub>p (rây, nguồn)</sub> = −0.40 − (−2.10) = +1.70 MPa &nbsp;;&nbsp; Ψ<sub>p (rây, đích)</sub> = −0.15 − (−0.65) = +0.50 MPa</div><div class="math-block">ΔΨ<sub>p</sub> = 1.70 − 0.50 = 1.20 MPa</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm tra chiều dòng chảy thực tế: dù thế nước tổng của đầu lá âm hơn đầu rễ (<code>−0.40 MPa &lt; −0.15 MPa</code> — giúp nước trong mạch gỗ chảy từ rễ lên lá!), nhưng nhờ nạp đường đậm đặc nên áp suất thủy tĩnh dương trong ống rây ở lá (<code>+1.70 MPa</code>) vẫn lớn vượt trội hơn ở rễ (<code>+0.50 MPa</code>), đẩy dòng khối mạch rây chảy ngược chiều mạch gỗ từ lá xuống rễ với lực đẩy ròng <code><b>1.20 MPa</b></code>! <i>Bẫy cần tránh:</i> Lấy thẳng hiệu thế thẩm thấu <code>2.10 − 0.65 = 1.45 MPa</code> mà bỏ quên độ chênh thế nước mạch gỗ <code>0.40 − 0.15 = 0.25 MPa</code> (hoặc cộng nhầm thành <code>1.70 + 0.50 = 2.20 MPa</code>).</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "gen",
          topicId: 405,
          subExam: 1,
          sourceTag: "VBO & CNBO Human Pedigree",
          unit: "%",
          acceptedAnswers: ["55","55.0"],
          tolerance: {"value":55,"relTol":0.005,"absTol":0.1},
          placeholder: "Nhập xác suất sinh con không mắc bệnh nào (%)...",
          promptHtml: `<p>Ở người, bệnh mù màu đỏ – lục do alen lặn <code>a</code> và bệnh máu khó đông do alen lặn <code>b</code> quy định; hai locus này cùng nằm trên vùng không tương đồng của nhiễm sắc thể giới tính <code>X</code> và cách nhau <code>20 cM</code> (tần số hoán vị gen ở nữ giới <code>f = 20%</code>; các alen trội tương ứng <code>A</code> và <code>B</code> quy định kiểu hình bình thường). Một người phụ nữ có kiểu hình bình thường về cả hai tính trạng (biết <b>bố đẻ của cô chỉ mắc bệnh mù màu</b> mà không mắc bệnh máu khó đông) kết hôn với một người đàn ông hoàn toàn bình thường về cả hai tính trạng. Họ đã sinh được đứa con trai đầu lòng mắc <b>đồng thời cả hai bệnh</b> mù màu và máu khó đông (không có đột biến mới). Tính xác suất (theo <code>%</code>) ở lần sinh tiếp theo cặp vợ chồng này sinh được một người con <b>hoàn toàn không mắc bệnh nào</b> trong hai bệnh trên.</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Khóa chặt kiểu gen liên kết đồng/đối của người mẹ:</b> Hai gen lặn <code>(a, b)</code> cùng liên kết trên vùng không tương đồng của NST <code>X</code> với tần số hoán vị <code>f = 20% = 0.20</code>. Người chồng bình thường có kiểu gen chắc chắn <code>♂ XᴬᴮY</code>. Xét người vợ bình thường (phải có cả <code>A</code> và <code>B</code>): (1) Bố đẻ của cô chỉ bị mù màu, đông máu bình thường (<code>♂ XᵃᴮY</code>) nên bắt buộc truyền NST <code>Xᵃᴮ</code> cho con gái; (2) Cô đã sinh con trai đầu lòng mắc cả hai bệnh (<code>♂ XᵃᵇY</code>, nhận trứng hoán vị <code>Xᵃᵇ</code> từ mẹ), chứng tỏ cô phải mang alen <code>b</code> trên NST <code>X</code> còn lại nhận từ mẹ đẻ (kèm alen trội <code>A</code> để cô nhìn màu bình thường) ⇒ Kiểu gen của người vợ được xác định chắc chắn 100% là <b>dị hợp tử chéo <code>♀ Xᴬᵇ / Xᵃᴮ</code></b>!</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Từ phép lai <code>♀ Xᴬᵇ / Xᵃᴮ (f = 20%) × ♂ XᴬᴮY</code>, người mẹ tạo 2 giao tử liên kết <code>Xᴬᵇ = Xᵃᴮ = ${FE("1 − f", "2")} = 40%</code> và 2 giao tử hoán vị <code>Xᴬᴮ = Xᵃᵇ = ${FE("f", "2")} = 10%</code>; người bố tạo <code>50% Xᴬᴮ : 50% Y</code>. Mọi con gái nhận <code>Xᴬᴮ</code> từ bố đều khỏe mạnh 100%; ở con trai (nhận <code>Y</code> từ bố), chỉ những bé trai nhận trứng hoán vị <code>Xᴬᴮ</code> mới không mắc bệnh nào:</p><div class="math-block">P(con khỏe mạnh hoàn toàn) = P(♀ nhận Xᴬᴮ từ bố) + P(♂ nhận Y từ bố × nhận trứng Xᴬᴮ từ mẹ)</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Thay <code>P(Xᴬᴮ<sub>bố</sub>) = 50%</code>, <code>P(Y<sub>bố</sub>) = 50%</code> và tỉ lệ trứng hoán vị <code>P(Xᴬᴮ<sub>mẹ</sub>) = ${FE("20%", "2")} = 10%</code>:</p><div class="math-block">P(con khỏe mạnh hoàn toàn) = 50% + (50% × 10%) = 50% + 5% = 55%</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm tra bảng phân bố đầy đủ 100% đời con: <code>50%</code> con gái bình thường + <code>5%</code> con trai bình thường (<code>XᴬᴮY</code>) + <code>20%</code> con trai chỉ bị máu khó đông (<code>XᴬᵇY</code>) + <code>20%</code> con trai chỉ bị mù màu (<code>XᵃᴮY</code>) + <code>5%</code> con trai bị cả hai bệnh (<code>XᵃᵇY</code>) ⇒ Tổng <code>(50% + 5%) + (20% + 20% + 5%) = 55% + 45% = 100%</code> (khớp tuyệt đối!). <i>Bẫy cần tránh:</i> (1) Nhầm người vợ mang kiểu gen dị hợp tử đều <code>Xᴬᴮ / Xᵃᵇ</code> (tính nhầm <code>50% + 50% × 40% = 70%</code> — bỏ sót dữ kiện bố đẻ của cô là <code>XᵃᴮY</code>!); (2) Quên cộng <code>50%</code> nhóm con gái bình thường nên trả lời nhầm <code>5%</code> hoặc <code>10%</code>.</p>`
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 12 (CẤP 4 — LỚP 11–12 ĐỘI TUYỂN QUỐC GIA & IBO): IBO THEORETICAL & DATA ANALYSIS
       ---------------------------------------------------------------------- */
    {
      id: "bio_exam_12",
      level: 4,
      sourceBadge: "IBO Theoretical & Data Analysis",
      title: "Đề Thi Số 12 (Cấp 4): Đỉnh Cao Olympiad Sinh Học Quốc Tế (IBO)",
      subtitle: "Độ thấm không hoàn toàn 60% Bayes, nhóm phân loại cận ngành (Paraphyletic), thiết kế sgRNA/PAM CRISPR–Cas9, hóa thẩm ti thể vs lục lạp Jagendorf, thanh thải thận so sánh GFR, đồng hồ phân tử UPGMA, cân bằng ưu thế dị hợp tử và chỉ số Simpson mẫu hữu hạn.",
      description: "Thiết kế theo chuẩn đề Lý thuyết & Thực hành phân tích dữ liệu nghiên cứu của IBO Quốc tế: kết hợp trắc nghiệm cơ chế phân tử – tiến hóa, cụm 4 mệnh đề Đúng/Sai a–b–c–d chuyên sâu và tính toán định lượng chính xác.",
      durationMinutes: 75,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "gen",
          topicId: 405,
          subExam: 4,
          sourceTag: "IBO Human Genetics",
          promptHtml: `<p>Một bệnh thần kinh di truyền <b>trội trên NST thường</b> do alen hiếm <code>D</code> quy định có <b>độ thấm <code>60%</code></b> (60% người mang <code>Dd</code> biểu hiện bệnh, 40% người mang <code>Dd</code> hoàn toàn khỏe mạnh không triệu chứng; 100% người <code>dd</code> khỏe mạnh). Một người phụ nữ không có triệu chứng (có bố mắc bệnh <code>Dd</code> và mẹ khỏe mạnh không mang gen <code>dd</code>) kết hôn với chồng khỏe mạnh <code>dd</code>. Xác suất đứa con đầu lòng của họ <b>mang alen bệnh <code>D</code> (kiểu gen <code>Dd</code>, bất kể có thấm triệu chứng hay không)</b> là:</p>`,
          options: [
            { key: "A", html: `<code>1/7</code> (<code>≈ 14.29%</code>)` },
            { key: "B", html: `<code>3/35</code> (<code>≈ 8.57%</code>)` },
            { key: "C", html: `<code>1/5</code> (<code>= 20.00%</code>)` },
            { key: "D", html: `<code>1/4</code> (<code>= 25.00%</code>)` }
          ],
          correctOption: "A",
          explanationHtml: `<p><b>Bước 1: Phân tích Bayes 2 giai đoạn cho độ thấm không hoàn toàn (Incomplete Penetrance = <code>60%</code>):</b> Từ cặp bố mẹ <code>♂ Dd × ♀ dd</code>, xác suất tiền nghiệm lúc mới thụ thai của người phụ nữ là <code>P(Dd) = ${FE("1", "2")}</code> và <code>P(dd) = ${FE("1", "2")}</code>. Tuy nhiên hiện tại chị <b>không có triệu chứng bệnh</b> (biến cố <code>K</code>): khả năng không biểu hiện bệnh nếu mang <code>Dd</code> là <code>P(K | Dd) = 1 − 0.60 = 0.40 = ${FE("2", "5")}</code>, còn nếu mang <code>dd</code> là <code>P(K | dd) = 1</code>. Cập nhật xác suất hậu nghiệm người phụ nữ mang kiểu gen ẩn <code>Dd</code> rồi nhân xác suất truyền alen <code>D</code> (<code>${FE("1", "2")}</code>) cho con khi lấy chồng <code>dd</code>:</p><div class="math-block">P(Mẹ = Dd | K) = ${FE(`${FE("1", "2")} × ${FE("2", "5")}`, `${FE("1", "2")} × ${FE("2", "5")} + ${FE("1", "2")} × 1`)} = ${FE(`${FE("2", "5")}`, `${FE("7", "5")}`)} = ${FE("2", "7")} &nbsp;⇒&nbsp; P(Con = Dd) = ${FE("2", "7")} × ${FE("1", "2")} = ${FE("1", "7")} ≈ 14.29%</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (ĐÚNG):</b> Xác suất hậu nghiệm người mẹ mang gen ẩn không thấm là <code>${FE("2", "7")}</code>; kết hôn với chồng <code>dd</code>, xác suất đứa con đầu lòng nhận alen <code>D</code> (mang kiểu gen <code>Dd</code>) bằng đúng <code>${FE("2", "7")} × ${FE("1", "2")} = ${FE("1", "7")}</code>.</li><li><b>Phương án B (SAI):</b> Giá trị <code>${FE("3", "35")}</code> (<code>= ${FE("1", "7")} × ${FE("3", "5")} ≈ 8.57%</code>) là xác suất đứa con <b>vừa nhận kiểu gen <code>Dd</code> vừa thực sự phát bệnh trên lâm sàng</b>; đây là bẫy đọc đề kinh điển vì câu hỏi yêu cầu xác suất <i>mang kiểu gen <code>Dd</code> bất kể có thấm triệu chứng hay không</i>!</li><li><b>Phương án C (SAI):</b> Giá trị <code>${FE("1", "5")}</code> (<code>= ${FE("1", "2")} × 0.40</code>) chỉ là xác suất kết hợp chưa chuẩn hóa Bayes của người mẹ (quên chia cho mẫu số toàn phần <code>P(K) = ${FE("7", "10")}</code> và quên nhân <code>${FE("1", "2")}</code> giảm phân sang con).</li><li><b>Phương án D (SAI):</b> Giá trị <code>${FE("1", "4")}</code> (<code>= ${FE("1", "2")} × ${FE("1", "2")}</code>) bỏ qua hoàn toàn dữ kiện lâm sàng người mẹ hiện đang khỏe mạnh không triệu chứng (giữ nguyên tiền nghiệm thô <code>1/2</code> thay vì cập nhật Bayes về <code>2/7</code>).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "mol",
          topicId: 407,
          subExam: 3,
          sourceTag: "IBO Bioinformatics & CRISPR",
          promptHtml: `<p>Trong hệ thống chỉnh sửa gen <code>CRISPR–Cas9</code> từ <i>Streptococcus pyogenes</i> (<code>SpCas9</code>), đoạn dẫn đường ở đầu <code>5'</code> của <code>sgRNA</code> (<i>spacer</i>) bắt cặp bổ sung đối song song với <b>mạch đích (<i>target strand</i>)</b> của ADN, với điều kiện bắt buộc trên <b>mạch không đích (<i>non-target strand</i>)</b> phải có motif <code>PAM</code> <b><code>5'-NGG-3'</code></b> nằm ngay sát phía đầu <code>3'</code> của đoạn trình tự tương đồng (<i>protospacer</i>), và bản thân <code>sgRNA</code> không chứa trình tự <code>PAM</code>. Xét đoạn ADN sợi kép dài <code>17 bp</code> chỉ chứa duy nhất một vị trí <code>PAM</code> chuẩn trên toàn đoạn:<br/><b>Mạch 1:</b> <code>5'—A T G X T A G X A T X A T G G T A—3'</code><br/><b>Mạch 2:</b> <code>3'—T A X G A T X G T A G T A X X A T—5'</code><br/>Trình tự <code>12</code> ribonucleotide ngay sát khung <i>scaffold</i> của đoạn dẫn đường <code>sgRNA</code> (viết theo chuẩn <code>5' → 3'</code>) để dẫn <code>SpCas9</code> cắt đặc hiệu đoạn ADN trên là:</p>`,
          options: [
            { key: "A", html: `<code>5'—A U G X U A G X A U X A U G G—3'</code>` },
            { key: "B", html: `<code>5'—A U G X U A G X A U X A—3'</code>` },
            { key: "C", html: `<code>5'—U G A U G X U A G X A U—3'</code>` },
            { key: "D", html: `<code>5'—A T G X T A G X A T X A—3'</code>` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Quét định vị motif <code>PAM (5'-NGG-3')</code> trên cả hai mạch đơn &amp; Xác định mạch đích:</b> Motif <code>PAM</code> của <code>SpCas9</code> luôn phải đọc theo đúng chiều phân cực <b><code>5' → 3'</code></b> để tìm cặp dinucleotide <code>GG</code> đi sau một base <code>N</code> bất kỳ. Kiểm tra Mạch 2 theo chiều <code>5' → 3'</code> (đọc từ phải sang trái: <code>5'-TAXXATGATGXTAGXAT-3'</code>) thấy <b>hoàn toàn không có cặp <code>GG</code> nào</b>. Kiểm tra Mạch 1 theo chiều <code>5' → 3'</code> phát hiện duy nhất một motif <code>PAM</code> là <b><code>5'-TGG-3'</code></b> ở vị trí nucleotide <code>13–15</code> ⇒ Mạch 1 chính là <i>mạch chứa PAM (non-target strand)</i> và Mạch 2 là <i>mạch đích (target strand)</i>:</p><div class="math-block">Mạch 1 (non-target): 5'—[A T G X T A G X A T X A]<sub>protospacer (12 bp)</sub> — [T G G]<sub>PAM</sub> — T A—3'<br/>sgRNA spacer (5'→3', bổ sung đối song song với Mạch 2, không gồm PAM): &nbsp;5'—A U G X U A G X A U X A—3'</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Mắc bẫy thiết kế CRISPR kinh điển nhất tại các kỳ thi IBO/CNBO: chép nhầm luôn cả 3 nucleotide của motif <code>PAM</code> (<code>UGG</code>) gộp vào đuôi <code>3'</code> của đoạn dẫn đường <code>sgRNA</code>! Trong tự nhiên, motif <code>PAM</code> được nhận diện trực tiếp bởi miền protein <i>PAM-interacting domain</i> của enzyme <code>Cas9</code> trên ADN mạch đôi chứ tuyệt đối không được phiên mã vào <code>sgRNA</code> spacer (nếu chèn thêm <code>UGG</code> sẽ làm dịch lệch vị trí khung <i>scaffold</i> khiến <code>Cas9</code> mất khả năng cắt!).</li><li><b>Phương án B (ĐÚNG):</b> Đoạn <code>12 bp</code> nằm ngay phía thượng nguồn (đầu <code>5'</code>) trước <code>5'-TGG-3'</code> trên Mạch 1 là <code>5'-ATGXTAGXATXA-3'</code>; để bắt cặp bổ sung đối song song với đoạn <code>3'-TAXGATXGTAGT-5'</code> trên Mạch 2, đoạn dẫn đường ARN của <code>sgRNA</code> có trình tự giống hệt <i>protospacer</i> với <code>T</code> thay bằng <code>U</code>: <code>5'—A U G X U A G X A U X A—3'</code>.</li><li><b>Phương án C (SAI):</b> Trình tự <code>5'—U G A U G X U A G X A U—3'</code> bị chép từ chính <b>mạch đích Mạch 2</b> đọc theo chiều <code>5' → 3'</code> (<code>5'-TGATGXTAGXAT-3'</code>) thay vì trình tự bổ sung với mạch đích — phân tử ARN này có trình tự y hệt mạch đích nên không thể lai tạo vòng <i>R-loop</i> với mạch đích!</li><li><b>Phương án D (SAI):</b> Viết đúng trình tự <i>protospacer</i> nhưng giữ nguyên chữ cái Timin (<code>T</code>) của phân tử ADN thay vì Uraxin (<code>U</code>) của phân tử dẫn đường <code>sgRNA</code> (ARN).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "eco",
          topicId: 406,
          subExam: 1,
          sourceTag: "IBO Systematics",
          promptHtml: `<p>Trong phân loại học phát sinh chủng loại (<i>cladistics</i>), một nhóm phân loại bao gồm tổ tiên chung gần nhất của nhóm cùng với <b>một phần nhưng không phải tất cả</b> các nhánh hậu duệ sinh ra từ tổ tiên đó (ví dụ nhóm "Bò sát truyền thống" bao gồm rùa, thằn lằn, cá sấu nhưng lại tách riêng nhóm Chim ra ngoài dù cá sấu có họ hàng gần với chim hơn với thằn lằn) được gọi là nhóm:</p>`,
          options: [
            { key: "A", html: `Đơn ngành (<i>Monophyletic / Clade</i>)` },
            { key: "B", html: `Cận ngành (<i>Paraphyletic</i>)` },
            { key: "C", html: `Đa ngành (<i>Polyphyletic</i>)` },
            { key: "D", html: `Đồng quy hình thái (<i>Analogous</i>)` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1: Phân tích định nghĩa hình thức 3 kiểu tập hợp phân loại trên cây phát sinh chủng loại (Willi Hennig):</b> Xét một nút tổ tiên chung gần nhất (<code>MRCA</code>) trên cây tiến hóa phân nhánh:</p><div class="math-block">Đơn ngành = MRCA + 100% hậu duệ &nbsp;|&nbsp; Cận ngành = MRCA + một phần hậu duệ (cắt bỏ ≥ 1 nhánh con) &nbsp;|&nbsp; Đa ngành = gom nhiều nhánh xa không chứa MRCA</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Nhóm <b>Đơn ngành (<i>Monophyletic / Clade</i>)</b> là đơn vị phân loại tự nhiên duy nhất được cladistics chấp nhận, bắt buộc phải chứa tổ tiên chung gần nhất và <b>toàn bộ không thiếu một nhánh hậu duệ nào</b> (muốn Bò sát / <i>Sauropsida</i> trở thành nhóm đơn ngành thì bắt buộc phải gộp cả lớp Chim <i>Aves</i> vào trong đó!).</li><li><b>Phương án B (ĐÚNG):</b> Nhóm <b>Cận ngành (<i>Paraphyletic</i>)</b> bao gồm tổ tiên chung gần nhất nhưng lại loại trừ một hoặc vài nhánh hậu duệ có tốc độ biến đổi hình thái nhanh (như "Bò sát truyền thống" cắt bỏ Chim, "Cá xương" cắt bỏ Động vật bốn chân <i>Tetrapoda</i>, hay "Sinh vật nhân sơ <i>Prokaryota</i>" bao gồm Vi khuẩn + Cổ khuẩn nhưng cắt bỏ Sinh vật nhân thực!).</li><li><b>Phương án C (SAI):</b> Nhóm <b>Đa ngành (<i>Polyphyletic</i>)</b> là tập hợp nhân tạo gom các loài có nguồn gốc tiến hóa xa nhau dựa trên đặc điểm tương tự bề ngoài nhưng <b>không bao gồm tổ tiên chung gần nhất của chúng</b> (ví dụ gom chung Chim và Thú thành nhóm "động vật máu nóng").</li><li><b>Phương án D (SAI):</b> "Đồng quy hình thái (<i>Analogous / Homoplasy</i>)" là thuật ngữ chỉ <b>cơ quan hoặc tính trạng tương tự</b> (như cánh côn trùng và cánh chim) chứ không phải thuật ngữ phân loại một nhóm taxon chứa tổ tiên chung trên cây chủng loại.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "cell",
          topicId: 401,
          subExam: 1,
          sourceTag: "IBO Bioenergetics",
          promptHtml: `<p>So sánh cơ chế tổng hợp ATP hóa thẩm giữa <b>ti thể động vật</b> và <b>lục lạp thực vật</b> đang hoạt động mạnh. Xác định tính Đúng/Sai của mỗi mệnh đề nghiên cứu sau:</p>`,
          statements: [
            { html: `Ở ti thể, proton <code>H⁺</code> được bơm ra xoang gian màng (làm chất nền kiềm hơn); ngược lại ở lục lạp chiếu sáng, proton <code>H⁺</code> được tích lũy vào trong xoang thylakoid (làm xoang thylakoid axit mạnh pH ≈ 4.5–5.0 và chất nền stroma kiềm pH ≈ 8.0).`, isTrue: true },
            { html: `Phần đầu xúc tác <code>F₁</code> của ti thể và <code>CF₁</code> của lục lạp đều quay mặt về phía ngăn có độ pH cao hơn (matrix của ti thể và stroma của lục lạp), nơi <code>ATP</code> được giải phóng trực tiếp.`, isTrue: true },
            { html: `Nếu ngâm thylakoid tách rời vào đệm tối pH = 4.0 cho cân bằng, sau đó chuyển đột ngột trong tối hoàn toàn sang đệm pH = 8.0 có sẵn <code>ADP + Pi</code> (thí nghiệm "tắm axit" của Jagendorf), lục lạp vẫn tổng hợp được <code>ATP</code> dù không hề chiếu sáng!`, isTrue: true },
            { html: `Ở lục lạp, trên 85% lực vận động proton được tích trữ dưới dạng hiệu điện thế màng <code>Δψ</code> giống hệt màng trong ti thể vì màng thylakoid hoàn toàn không cho ion <code>Cl⁻</code> hay <code>Mg²⁺</code> đi qua.`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Đối chiếu lực vận động proton <code>PMF = Δψ + (2.3RT/F)|ΔpH|</code> giữa Ti thể và Lục lạp:</b> Cả hai bào quan đều vận hành theo thuyết hóa thẩm Peter Mitchell (dòng điện tử cao năng bơm <code>H⁺</code> tích lũy thế năng điện hóa, sau đó <code>H⁺</code> chảy xuôi qua rotor <code>F₀/CF₀</code> làm quay trục <code>γ</code> tổng hợp <code>ATP</code> tại đầu <code>F₁/CF₁</code>), nhưng có hình học màng đối xứng lộn ngược nhau: ti thể bơm <code>H⁺</code> từ chất nền ra xoang gian màng (ưu thế thành phần điện thế <code>Δψ ≈ 150 mV</code>), còn lục lạp bơm <code>H⁺</code> từ stroma vào xoang túi thylakoid khép kín (ưu thế tuyệt đối thành phần <code>ΔpH ≈ 3.0–3.5</code> đơn vị).</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Khi chuỗi truyền điện tử hoạt động mạnh, ti thể bơm <code>H⁺</code> ra khỏi chất nền làm chất nền kiềm nhẹ (<code>pH ≈ 7.8–8.0</code>) so với xoang gian màng (<code>pH ≈ 7.0</code>); ngược lại ở lục lạp đang chiếu sáng, cả phức cytochrome <code>b₆f</code> lẫn phản ứng quang phân ly nước đều đổ <code>H⁺</code> vào trong xoang thylakoid làm xoang thylakoid axit mạnh (<code>pH ≈ 4.5–5.0</code>) còn chất nền stroma kiềm hóa lên <code>pH ≈ 8.0</code> (tối ưu hoạt hóa enzyme chu trình Calvin!).</li><li><b>b) [ĐÚNG]:</b> Dòng proton sinh công luôn chảy từ ngăn axit hơn sang ngăn kiềm hơn: núm xúc tác <code>F₁</code> của ti thể nhô vào chất nền (matrix) và núm xúc tác <code>CF₁</code> của lục lạp nhô ra ngoài chất nền (stroma) — tức đều quay mặt về ngăn có <code>pH</code> cao hơn và giải phóng trực tiếp <code>ATP</code> ngay tại nơi cần tiêu thụ.</li><li><b>c) [ĐÚNG]:</b> Đây chính là thí nghiệm "tắm axit" lịch sử năm 1966 của André Jagendorf và Ernest Uribe: khi chuyển thylakoid đã nạp <code>pH = 4.0</code> sang đệm tối <code>pH = 8.0</code> có <code>ADP + Pᵢ</code>, chênh lệch nhân tạo <code>ΔpH = 4.0</code> đơn vị đẩy <code>H⁺</code> tuôn qua <code>CF₀CF₁</code> tổng hợp <code>ATP</code> trong bóng tối tuyệt đối (không cần photon hay chuỗi truyền điện tử), trở thành bằng chứng thực nghiệm quyết định khẳng định thuyết hóa thẩm!</li><li><b>d) [SAI]:</b> Khác hẳn màng trong ti thể (vốn không thấm <code>Cl⁻</code> và <code>Mg²⁺</code> nên giữ <code>~75%–80% PMF</code> ở dạng hiệu điện thế màng <code>Δψ</code>), <b>màng thylakoid có các kênh thấm khá tự do đối với ion <code>Mg²⁺</code> (chảy ra stroma) và <code>Cl⁻</code> (chảy vào xoang thylakoid)</b>! Dòng ion đối kháng này triệt tiêu gần như hoàn toàn điện thế màng (<code>Δψ ≈ 0 mV</code>), khiến ở lục lạp <b>gần như <code>100%</code> lực vận động proton nằm ở thành phần chênh lệch nồng độ <code>ΔpH</code></b>!</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "anim",
          topicId: 404,
          subExam: 2,
          sourceTag: "IBO Renal Physiology",
          promptHtml: `<p>Ở một người khỏe mạnh có tốc độ lọc cầu thận <code>GFR = 120 mL/phút</code> và lưu lượng huyết tương thận <code>ERPF = 650 mL/phút</code>, người ta đo đồng thời hệ số thanh thải huyết tương <code>C</code> của bốn chất hòa tan tự do trong huyết tương (không gắn với albumin): Chất <code>M</code> có <code>C(M) = 0 mL/phút</code>; Chất <code>N</code> có <code>C(N) = 120 mL/phút</code>; Chất <code>P</code> có <code>C(P) = 65 mL/phút</code>; Chất <code>Q</code> có <code>C(Q) = 420 mL/phút</code>. Xác định tính Đúng/Sai của mỗi kết luận sau:</p>`,
          statements: [
            { html: `Chất <code>M</code> hoàn toàn không xuất hiện trong nước tiểu cuối (tái hấp thu ròng <code>100%</code>), điển hình như D-glucose hoặc axit amin ở người bình thường.`, isTrue: true },
            { html: `Chất <code>P</code> có <code>C(P) = 65 mL/phút &lt; GFR</code> chứng tỏ lượng tái hấp thu lớn hơn lượng bài tiết (tái hấp thu ròng khoảng <code>45.8%</code> lượng lọc, tương tự hành vi của urê ở ống thận).`, isTrue: true },
            { html: `Chất <code>Q</code> có <code>C(Q) = 420 mL/phút &gt; GFR</code> chứng tỏ ống thận đã <b>bài tiết chủ động ròng</b> thêm chất <code>Q</code> từ máu mao mạch quanh ống vào lòng ống thận.`, isTrue: true },
            { html: `Chất <code>N</code> có <code>C(N) = GFR = 120 mL/phút</code> chứng minh tuyệt đối rằng ống thận hoàn toàn không có bất kỳ kênh vận chuyển nào đối với <code>N</code> (không thể xảy ra trường hợp tốc độ tái hấp thu đúng bằng tốc độ bài tiết).`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1: Cơ chế cốt lõi &amp; Phương trình cân bằng khối lượng thận so sánh <code>C<sub>X</sub></code> với <code>GFR</code>:</b> Với mọi chất hòa tan tự do không gắn protein huyết tương (lọc tự do 100% qua màng cầu thận nên tải lượng lọc là <code>F<sub>X</sub> = GFR × P<sub>X</sub></code>), lượng bài xuất ra nước tiểu mỗi phút thỏa mãn: <code>U<sub>X</sub>V = GFR × P<sub>X</sub> − T<sub>tái hấp thu</sub> + T<sub>bài tiết</sub></code>. Chia hai vế cho <code>P<sub>X</sub></code> thu được hệ thức nền tảng: <code>C<sub>X</sub> = GFR + ${FE("T<sub>bài tiết</sub> − T<sub>tái hấp thu</sub>", "P<sub>X</sub>")}</code> (lấy mốc chuẩn <code>GFR = 120 mL/phút</code> làm ranh giới xử lý ròng ở ống thận).</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Vì chất <code>M</code> được lọc tự do vào nang Bowman với tốc độ <code>120 × P<sub>M</sub></code> nhưng hệ số thanh thải <code>C(M) = 0 mL/phút</code> (<code>U<sub>M</sub> = 0</code>), chứng tỏ ống thận đã tái hấp thu ròng toàn bộ <code>100%</code> tải lượng lọc trở lại máu (đúng như D-glucose và axit amin được đồng vận chuyển cùng <code>Na⁺</code> ở ống lượn gần khi đường huyết dưới ngưỡng thận <code>~180 mg/dL</code>).</li><li><b>b) [ĐÚNG]:</b> Với chất không gắn albumin có <code>C(P) = 65 mL/phút &lt; GFR (120 mL/phút)</code>, chắc chắn lượng tái hấp thu lớn hơn lượng bài tiết; tỉ lệ tái hấp thu ròng trên tải lượng lọc là <code>${FE("120 − 65", "120")} × 100% = ${FE("55", "120")} × 100% ≈ 45.8%</code>, mô phỏng đúng động học tái hấp thu thụ động một nửa lượng lọc của phân tử urê.</li><li><b>c) [ĐÚNG]:</b> Vì <code>C(Q) = 420 mL/phút &gt; GFR (120 mL/phút)</code> (và nhỏ hơn <code>ERPF = 650 mL/phút</code>), mỗi phút nước tiểu thải ra lượng chất <code>Q</code> tương đương <code>420 mL</code> huyết tương trong khi cầu thận chỉ lọc được tối đa <code>120 mL</code> huyết tương ⇒ phần chênh lệch tương đương <code>300 mL</code> huyết tương/phút bắt buộc do biểu mô ống thận <b>bài tiết thêm ròng</b> từ mao mạch quanh ống vào dịch lọc (điển hình như kháng sinh penicillin hay ion hữu cơ).</li><li><b>d) [SAI]:</b> Phương trình <code>C(N) = GFR = 120 mL/phút</code> về mặt toán học chỉ suy ra được <code>T<sub>bài tiết</sub> − T<sub>tái hấp thu</sub> = 0</code>, tức <b>vận chuyển ròng qua thành ống thận bằng <code>0</code></b>! Ngoài trường hợp chất chuẩn ngoại sinh trơ hoàn toàn như <i>Inulin</i> (<code>0 − 0 = 0</code>), chỉ dựa vào một con số <code>C(N) = GFR</code> không thể loại trừ khả năng chất nội sinh <code>N</code> vừa được tái hấp thu ở đoạn đầu ống thận vừa được bài tiết trở lại ở đoạn sau với tốc độ xấp xỉ bằng nhau (muốn kết luận tuyệt đối phải dùng vi chích ống thận hoặc thuốc ức chế kênh vận chuyển!).</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "eco",
          topicId: 406,
          subExam: 2,
          sourceTag: "IBO Molecular Evolution",
          unit: "triệu năm",
          acceptedAnswers: ["12.5","12.50"],
          tolerance: {"value":12.5,"relTol":0.005,"absTol":0.05},
          placeholder: "Nhập tuổi tổ tiên chung gần nhất (triệu năm)...",
          promptHtml: `<p>Giải trình tự một đoạn ADN trung tính dài <code>1000 bp</code> trên 3 loài chim đảo <code>X, Y, Z</code> tuân theo đồng hồ phân tử không đổi (tốc độ đột biến thay thế tích lũy dọc theo <b>mỗi nhánh đơn lẻ</b> là <code>r = 0.40%</code> chiều dài trình tự trên mỗi <code>1 triệu năm</code>). Số cặp base khác biệt giữa các cặp loài là: <code>d(X, Y) = 32 bp</code>; <code>d(X, Z) = 96 bp</code>; <code>d(Y, Z) = 104 bp</code>. Dựng cây phân loại theo thuật toán <b>UPGMA</b>, tính thời điểm phân ly từ tổ tiên chung gần nhất của cả 3 loài cách ngày nay bao nhiêu <b>triệu năm</b>.</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đơn vị:</b> Chiều dài đoạn ADN trung tính khảo sát <code>L = 1000 bp</code>; tốc độ đồng hồ phân tử dọc theo <b>mỗi nhánh đơn lẻ</b> là <code>r = 0.40% / triệu năm</code> (tương đương <code>4 bp / triệu năm</code> trên mỗi nhánh). Ma trận khoảng cách cặp loài: <code>d(X, Y) = 32 bp</code>, <code>d(X, Z) = 96 bp</code>, <code>d(Y, Z) = 104 bp</code>. Đơn vị thời gian cần tìm: <code>triệu năm</code>.</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Thuật toán gom cụm trung bình <b>UPGMA</b> ghép cặp có khoảng cách nhỏ nhất trước là cụm <code>{X, Y}</code>, sau đó tính khoảng cách từ cụm <code>{X, Y}</code> tới loài ngoài <code>Z</code> bằng trung bình cộng khoảng cách tới từng thành viên. Vì kể từ lúc tách khỏi tổ tiên chung cách nay <code>T</code> triệu năm, đột biến tích lũy <b>song song và độc lập trên cả 2 nhánh con</b> (tổng quãng đường tiến hóa giữa hai đầu mút là <code>2T</code>), nên tốc độ phân ly giữa hai nhánh bằng <b><code>2r</code></b>:</p><div class="math-block">d({X, Y}, Z) = ${FE("d(X, Z) + d(Y, Z)", "2")} &nbsp;;&nbsp; D<sub>gốc</sub> = ${FE("d({X, Y}, Z)", "L")} × 100% &nbsp;⇒&nbsp; T = ${FE("D<sub>gốc</sub>", "2r")}</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Tính khoảng cách trung bình tại nút gốc UPGMA, đổi sang tỉ lệ phần trăm phân ly rồi chia cho tốc độ phân ly hai nhánh <code>2r = 0.80% / triệu năm</code>:</p><div class="math-block">d({X, Y}, Z) = ${FE("96 + 104", "2")} = ${FE("200", "2")} = 100 bp &nbsp;⇒&nbsp; D<sub>gốc</sub> = ${FE("100", "1000")} × 100% = 10.0%</div><div class="math-block">T = ${FE("10.0%", "2 × 0.40% / triệu năm")} = ${FE("10.0", "0.80")} = 12.5 triệu năm</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm tra cây siêu mêtric UPGMA: nút <code>{X, Y}</code> phân ly cách nay <code>3.2% ÷ 0.80% = 4.0 triệu năm</code> (mỗi nhánh <code>16 bp</code>); nhánh nội từ gốc (<code>12.5 triệu năm</code>) tới nút <code>{X, Y}</code> dài <code>8.5 triệu năm</code> (<code>34 bp</code>), còn nhánh gốc tới <code>Z</code> dài <code>12.5 triệu năm</code> (<code>50 bp</code>) ⇒ khoảng cách cây <code>(16 + 34) + 50 = 100 bp</code> khớp chính xác trung bình thực nghiệm! <i>Bẫy cần tránh:</i> Bẫy số 1 ở đề thi IBO là <b>quên nhân 2 cho hai nhánh phân ly song song</b> (lấy <code>10.0% ÷ 0.40% = 25.0 triệu năm</code> — sai gấp đôi!).</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "gen",
          topicId: 403,
          subExam: 4,
          sourceTag: "IBO Population Genetics",
          unit: "%",
          acceptedAnswers: ["15","15.0"],
          tolerance: {"value":15,"relTol":0.005,"absTol":0.1},
          placeholder: "Nhập tần số cân bằng q̂ của alen a (%)...",
          promptHtml: `<p>Trong một quần thể thực vật giao phối ngẫu nhiên quy mô lớn, một locus có hai alen <code>A</code> (tần số <code>p</code>) và <code>a</code> (tần số <code>q</code>) chịu tác động của chọn lọc ưu thế dị hợp tử với giá trị thích nghi tương đối của ba kiểu gen là: <code>W(AA) = 0.85</code>, <code>W(Aa) = 1.00</code> và <code>W(aa) = 0.15</code>. Tính tần số cân bằng ổn định <code>q̂</code> của alen lặn <code>a</code> trong quần thể (theo đơn vị <code>%</code>).</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đơn vị:</b> Quần thể ngẫu phối lớn chịu chọn lọc cân bằng ưu thế dị hợp tử (<i>overdominance</i>) vì <code>W(Aa) = 1.00</code> lớn hơn cả hai kiểu đồng hợp <code>W(AA) = 0.85</code> và <code>W(aa) = 0.15</code>. Xác định hai hệ số chọn lọc đào thải từng kiểu đồng hợp: chống <code>AA</code> là <code>s₁ = 1 − W(AA)</code> và chống <code>aa</code> là <code>s₂ = 1 − W(aa)</code>. Kết quả yêu cầu đổi sang đơn vị phần trăm (<code>%</code>).</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Ở mỗi thế hệ, thể dị hợp <code>Aa</code> bị chọn lọc loại bỏ bằng <code>0</code> (còn nếu có chết chung thì mất đồng đều <code>1 A : 1 a</code>), nên trạng thái cân bằng đa hình ổn định (<code>Δq = 0</code>) đạt được khi số alen <code>A</code> bị mất ở đồng hợp <code>AA</code> cân bằng với tỉ lệ số alen <code>a</code> bị mất ở đồng hợp <code>aa</code> (tương đương độ thích nghi biên của hai alen bằng nhau <code>W<sub>A</sub> = W<sub>a</sub> ⇔ p × s₁ = q × s₂</code>):</p><div class="math-block">s₁ = 1 − W(AA) &nbsp;;&nbsp; s₂ = 1 − W(aa) &nbsp;⇒&nbsp; q̂ = ${FE("s₁", "s₁ + s₂")}</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Tính hai hệ số chọn lọc <code>s₁, s₂</code> rồi thay vào công thức tần số cân bằng <code>q̂</code> và nhân <code>100%</code>:</p><div class="math-block">s₁ = 1.00 − 0.85 = 0.15 &nbsp;;&nbsp; s₂ = 1.00 − 0.15 = 0.85</div><div class="math-block">q̂ = ${FE("0.15", "0.15 + 0.85")} = ${FE("0.15", "1.00")} = 0.15 = 15%</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm chứng trực tiếp điều kiện cân bằng độ thích nghi biên tại <code>p̂ = 0.85, q̂ = 0.15</code>: <code>W<sub>A</sub> = p̂W(AA) + q̂W(Aa) = 0.85 × 0.85 + 0.15 × 1.00 = 0.7225 + 0.1500 = 0.8725</code>; <code>W<sub>a</sub> = p̂W(Aa) + q̂W(aa) = 0.85 × 1.00 + 0.15 × 0.15 = 0.8500 + 0.0225 = 0.8725</code> (<code>W<sub>A</sub> = W<sub>a</sub></code> khớp tuyệt đối, giống mô hình duy trì alen hồng cầu hình liềm <code>HbS</code> ở vùng sốt rét!). <i>Bẫy cần tránh:</i> Đặt nhầm <code>s₂</code> lên tử số khi tính <code>q̂</code> (<code>0.85 / 1.00 = 85%</code> — hãy nhớ trực giác: kiểu gen <code>aa</code> bị đào thải gắt gao <code>85%</code> nặng hơn nhiều so với <code>AA</code> <code>15%</code>, nên tần số cân bằng của alen <code>a</code> bắt buộc phải nhỏ hơn <code>50%</code>, tức <b><code>15%</code></b>!).</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "eco",
          topicId: 406,
          subExam: 4,
          sourceTag: "IBO Quantitative Ecology",
          unit: "",
          acceptedAnswers: ["0.68","0.680","17/25"],
          tolerance: {"value":0.68,"relTol":0.005,"absTol":0.002},
          placeholder: "Nhập chỉ số đa dạng Simpson D...",
          promptHtml: `<p>Thu mẫu ngẫu nhiên không hoàn lại <code>N = 25</code> cá thể côn trùng thụ phấn trên một cánh đồng hoa tự nhiên, ghi nhận có <code>3</code> loài với số lượng cá thể lần lượt là <code>10</code> con, <code>9</code> con và <code>6</code> con. Tính chỉ số đa dạng Simpson không chệch cho mẫu hữu hạn <code>D = 1 − [Σ nᵢ(nᵢ − 1)] / [N(N − 1)]</code> của mẫu khảo sát trên.</p>`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện sinh học &amp; Quy đổi đơn vị:</b> Mẫu hữu hạn thu không hoàn lại có tổng số cá thể <code>N = 25</code> thuộc <code>S = 3</code> loài với số lượng từng loài là <code>n₁ = 10</code>, <code>n₂ = 9</code> và <code>n₃ = 6</code> (kiểm tra tổng <code>10 + 9 + 6 = 25 = N</code>). Chỉ số đa dạng Simpson <code>D</code> là đại lượng xác suất không thứ nguyên nhận giá trị trong đoạn <code>[0; 1]</code>.</p><p><b>Bước 2: Cơ chế / Công thức định lượng gốc:</b> Khi rút ngẫu nhiên liên tiếp <code>2</code> cá thể <b>không hoàn lại</b> từ mẫu hữu hạn <code>N</code> cá thể, xác suất để cả 2 cá thể rút ra thuộc <i>cùng một loài</i> là ước lượng không chệch <code>λ̂ = ${FE("Σ nᵢ(nᵢ − 1)", "N(N − 1)")}</code>. Phần bù của nó chính là xác suất 2 cá thể rút ngẫu nhiên thuộc <b>2 loài khác nhau</b> (chỉ số đa dạng Simpson mẫu hữu hạn):</p><div class="math-block">D = 1 − ${FE("n₁(n₁ − 1) + n₂(n₂ − 1) + n₃(n₃ − 1)", "N(N − 1)")}</div><p><b>Bước 3: Biến đổi &amp; Thay số từng bước:</b> Tính riêng tử số tổng tích <code>nᵢ(nᵢ − 1)</code> và mẫu số <code>N(N − 1)</code> rồi rút gọn phân số và số thập phân:</p><div class="math-block">Σ nᵢ(nᵢ − 1) = 10 × 9 + 9 × 8 + 6 × 5 = 90 + 72 + 30 = 192 &nbsp;;&nbsp; N(N − 1) = 25 × 24 = 600</div><div class="math-block">D = 1 − ${FE("192", "600")} = ${FE("600 − 192", "600")} = ${FE("408", "600")} = ${FE("17", "25")} = 0.68</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm chứng tổ hợp trực tiếp bằng cách đếm số cặp không thứ tự gồm 2 cá thể khác loài chia cho tổng số cặp <code>C²₂₅ = 300</code>: số cặp khác loài là <code>10 × 9 + 10 × 6 + 9 × 6 = 90 + 60 + 54 = 204</code> cặp ⇒ <code>D = 204 ÷ 300 = <b>17/25 = 0.68</b></code> (khớp 100%!). <i>Bẫy cần tránh:</i> Dùng nhầm công thức quần thể vô hạn có hoàn lại <code>1 − Σ (nᵢ/N)² = 1 − (100 + 81 + 36)/625 = 408/625 = 0.6528</code> (sai lệch đáng kể khi cỡ mẫu nhỏ <code>N = 25</code>) hoặc quên bước lấy <code>1 − λ̂</code> nên trả lời nhầm <code>0.32</code>.</p>`
        }
      ]
    }
  ];

  /* ========================================================================
     PHẦN 2: 12 BỘ SINH ĐỀ BIẾN SỐ ĐỘNG (PARAMETRIC DRILL GENERATORS)
     Phủ 3 chuyên đề định lượng trọng điểm / Cấp độ × 4 Cấp độ:
       • Cấp 1: 102 (ADN Chargaff), 105 (Lưu lượng tim Q), 107 (Nhiệt lượng kế thực phẩm)
       • Cấp 2: 201 (Nguyên phân–Giảm phân), 202 (Nhân đôi ¹⁵N/¹⁴N), 207 (Thương số hô hấp RQ)
       • Cấp 3: 301 (Động học Michaelis–Menten), 306 (Lincoln–Petersen), 308 (Thống kê χ²)
       • Cấp 4: 402 (Động học PCR khuôn dài), 404 (Thanh thải thận RBF), 407 (RT-qPCR 2⁻ΔΔCt)
     ======================================================================== */
  const defaultRng = {
    next: () => Math.random(),
    pick: (arr) => arr[Math.floor(Math.random() * arr.length)],
    int: (min, max) => Math.floor(Math.random() * (max - min + 1)) + min
  };

  window.PARAMETRIC_DRILL_GENERATORS = {
    // 1. Topic 102 (Level 1): ADN Chargaff, Chiều dài & Liên kết Hiđro
    102: function (rng) {
      rng = rng || defaultRng;
      const lenNm = rng.pick([306, 340, 408, 476, 510, 612, 680]);
      const pctG = rng.pick([20, 22, 24, 25, 28, 30, 32, 35]);
      const pairs = Math.round(lenNm / 0.34);
      const totalN = pairs * 2;
      const gCnt = Math.round((totalN * pctG) / 100);
      const aCnt = pairs - gCnt;
      const pctA = 50 - pctG;
      const hBonds = 2 * aCnt + 3 * gCnt;

      return {
        title: 'Biến Số Thực Nghiệm Mới: Cấu Trúc Bổ Sung Chargaff & Liên Kết Hiđro ADN',
        statementHtml: `Một đoạn phân tử ADN mạch kép dạng B có chiều dài <code>L = ${lenNm} nm</code> (biết mỗi cặp nucleotide dài <code>0.34 nm</code>) và có số nucleotide loại Guanin (<code>G</code>) chiếm <code>${pctG}%</code> tổng số nucleotide của đoạn ADN. Tính tổng số liên kết hiđro <code>H</code> giữa hai mạch đơn của đoạn ADN này.`,
        unit: 'liên kết',
        acceptedAnswers: [String(hBonds)],
        tolerance: { value: hBonds, relTol: 0.001, absTol: 0.5 },
        answerDisplay: String(hBonds),
        hintHtml: `Tính tổng số nucleotide <code>N = (2 × L) / 0.34</code>, tìm <code>G = ${pctG}% × N</code> và <code>A = (50% − ${pctG}%) × N</code>, rồi áp dụng <code>H = 2A + 3G</code>.`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Tính tổng số nucleotide N):</b> Đoạn ADN mạch kép dạng B có chiều dài <code>L = ${lenNm} nm</code>, bước cao mỗi cặp base <code>0.34 nm</code> (đã đồng nhất đơn vị <code>nm</code>) và <code>%G = ${pctG}%</code>:</p><div class="math-block">Số cặp nu = ${FE(lenNm, '0.34')} = ${pairs} cặp &nbsp;⇒&nbsp; N = 2 × ${pairs} = ${totalN} nucleotide</div><p><b>Bước 2 (Áp dụng quy tắc bổ sung Chargaff trên ADN mạch kép):</b> Vì <code>A = T</code>, <code>G = X</code> và <code>%A + %G = 50%</code> nên <code>%A = %T = 50% − ${pctG}% = ${pctA}%</code>:</p><div class="math-block">G = X = ${pctG}% × ${totalN} = ${gCnt} nu &nbsp;;&nbsp; A = T = ${pctA}% × ${totalN} = ${aCnt} nu</div><p><b>Bước 3 (Tính tổng số liên kết hiđro H = 2A + 3G):</b> Mỗi cặp <code>A=T</code> có 2 liên kết hiđro và mỗi cặp <code>G≡X</code> có 3 liên kết hiđro:</p><div class="math-block">H = 2 × ${aCnt} + 3 × ${gCnt} = ${2 * aCnt} + ${3 * gCnt} = <b>${hBonds} liên kết</b></div><p><b>Bước 4 (Kiểm chứng độc lập &amp; Bẫy cần tránh):</b> Kiểm tra nhanh bằng đẳng thức <code>H = N + G = ${totalN} + ${gCnt} = ${hBonds} liên kết</code> và tổng đơn phân <code>2 × (${aCnt} + ${gCnt}) = ${totalN} = N</code> (khớp 100%). Lưu ý tránh bẫy quên nhân 2 khi tính <code>N</code> từ số cặp base hoặc lấy nhầm <code>%A = 100% − %G</code>.</p>`
      };
    },

    // 2. Topic 105 (Level 1): Chu kỳ tim & Lưu lượng tim Q = f × Vs
    105: function (rng) {
      rng = rng || defaultRng;
      const tCycle = rng.pick([0.60, 0.75, 0.80, 1.00]);
      const freq = Math.round(60 / tCycle);
      const edv = rng.pick([120, 125, 130, 135, 140]);
      const esv = rng.pick([45, 50, 55, 60]);
      const vs = edv - esv;
      const qMl = freq * vs;
      const qL = +(qMl / 1000).toFixed(3);
      const qStr = Number(qL.toFixed(3)).toString();

      return {
        title: 'Biến Số Thực Nghiệm Mới: Chu Kỳ Hoạt Động Tim & Cung Lượng Tim Q',
        statementHtml: `Ở một người đang vận động nhẹ, mỗi chu kỳ tim kéo dài đúng <code>${tCycle.toFixed(2)} giây</code>. Siêu âm tim đo được thể tích máu trong tâm thất trái ngay cuối kỳ tâm trương là <code>EDV = ${edv} mL</code> và thể tích máu còn lại trong tâm thất trái ngay cuối kỳ tâm thu là <code>ESV = ${esv} mL</code>. Tính lưu lượng tim (cung lượng tim) <code>Q</code> được bơm vào động mạch chủ trong 1 phút (theo đơn vị <code>L/phút</code>).`,
        unit: 'L/phút',
        acceptedAnswers: [qStr, qL.toFixed(2)],
        tolerance: { value: qL, relTol: 0.008, absTol: 0.02 },
        answerDisplay: qStr,
        hintHtml: `Tính nhịp tim <code>f = 60 / ${tCycle.toFixed(2)}</code> (nhịp/phút) và thể tích tâm thu <code>V<sub>s</sub> = EDV − ESV</code> (mL), rồi lấy <code>Q = (f × V<sub>s</sub>) / 1000</code>.`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt thông số huyết động &amp; Tính tần số tim f):</b> Thời gian 1 chu kỳ tim <code>T = ${tCycle.toFixed(2)} s</code> (<code>1 phút = 60 s</code>), thể tích cuối tâm trương <code>EDV = ${edv} mL</code>, thể tích cuối tâm thu <code>ESV = ${esv} mL</code>:</p><div class="math-block">f = ${FE('60', tCycle.toFixed(2))} = ${freq} nhịp/phút</div><p><b>Bước 2 (Tính thể tích tâm thu Vs bơm ra trong 1 nhịp):</b> Lượng máu thực sự tống vào động mạch chủ mỗi lần tâm thất trái co bằng hiệu số giữa thể tích đầy nhất và thể tích còn sót lại:</p><div class="math-block">V<sub>s</sub> = EDV − ESV = ${edv} − ${esv} = ${vs} mL/nhịp</div><p><b>Bước 3 (Tính cung lượng tim Q và quy đổi sang đơn vị L/phút):</b> Nhân nhịp tim với thể tích tâm thu rồi chia cho <code>1000 mL/L</code>:</p><div class="math-block">Q = f × V<sub>s</sub> = ${freq} × ${vs} = ${qMl} mL/phút = ${FE(qMl, '1000')} = <b>${qStr} L/phút</b></div><p><b>Bước 4 (Kiểm chứng sinh học &amp; Bẫy cần tránh):</b> Lưu lượng trung bình theo giây là <code>${qMl} ÷ 60 = ${(qMl / 60).toFixed(2)} mL/s</code>; nhân lại với chu kỳ <code>${tCycle.toFixed(2)} s</code> trả đúng <code>V<sub>s</sub> = ${vs} mL</code> (phân suất tống máu <code>EF = ${(vs / edv * 100).toFixed(1)}%</code> đạt chuẩn sinh lý khỏe mạnh). Cẩn thận tránh bẫy lấy nhầm <code>f × EDV</code> hoặc quên đổi từ <code>mL/phút</code> sang <code>L/phút</code>.</p>`
      };
    },

    // 3. Topic 107 (Level 1): Nhiệt lượng kế đốt thực phẩm có hiệu chỉnh hiệu suất hấp thụ nhiệt
    107: function (rng) {
      rng = rng || defaultRng;
      const mWater = rng.pick([40, 60, 80, 100]);
      const t1 = rng.pick([20.0, 21.0, 22.0, 24.0]);
      const dT = rng.pick([20.0, 25.0, 30.0, 35.0]);
      const t2 = +(t1 + dT).toFixed(1);
      const pair = rng.pick([
        { eff: 40, mSeed: 0.50, nut: 'hạt điều khô' },
        { eff: 40, mSeed: 0.80, nut: 'hạt hạnh nhân khô' },
        { eff: 50, mSeed: 0.80, nut: 'hạt óc chó khô' },
        { eff: 50, mSeed: 1.00, nut: 'hạt lạc (đậu phộng) khô' },
        { eff: 60, mSeed: 0.70, nut: 'hạt mắc-ca khô' },
        { eff: 70, mSeed: 0.60, nut: 'hạt hướng dương khô' }
      ]);
      const qWaterJ = Math.round(mWater * 4.2 * dT);
      const qTotalJ = +(qWaterJ / (pair.eff / 100)).toFixed(1);
      const eKjPerG = +((qTotalJ / 1000) / pair.mSeed).toFixed(3);
      const eStr = Number(eKjPerG.toFixed(2)).toString();

      return {
        title: 'Biến Số Thực Nghiệm Mới: Nhiệt Lượng Kế Đốt Hạt Dinh Dưỡng Hiệu Chỉnh Thất Thoát Nhiệt',
        statementHtml: `Đốt cháy hoàn toàn một mẩu ${pair.nut} có khối lượng <code>m = ${pair.mSeed.toFixed(2)} g</code> dưới đáy ống nghiệm chứa <code>${mWater}.0 g</code> nước cất (nhiệt dung riêng của nước <code>c = 4.20 J/(g·°C)</code>), nhiệt độ nước trong ống tăng từ <code>${t1.toFixed(1)} °C</code> lên <code>${t2.toFixed(1)} °C</code>. Biết nước trong ống nghiệm chỉ hấp thụ được đúng <code>${pair.eff}%</code> tổng nhiệt lượng do mẩu hạt tỏa ra (phần còn lại thất thoát ra không khí và thủy tinh). Tính giá trị năng lượng thực của mẫu ${pair.nut} theo đơn vị <code>kJ/g</code>.`,
        unit: 'kJ/g',
        acceptedAnswers: [eStr, eKjPerG.toFixed(1), eKjPerG.toFixed(2)],
        tolerance: { value: eKjPerG, relTol: 0.006, absTol: 0.08 },
        answerDisplay: eStr,
        hintHtml: `Tính nhiệt lượng nước thu vào <code>Q<sub>nước</sub> = m<sub>nước</sub> × 4.20 × (T₂ − T₁)</code> (J), chia cho hiệu suất hấp thụ <code>${(pair.eff / 100).toFixed(2)}</code> để tìm tổng nhiệt lượng tỏa ra, rồi đổi sang <code>kJ</code> và chia cho khối lượng hạt <code>${pair.mSeed.toFixed(2)} g</code>.`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện nhiệt lượng kế &amp; Độ tăng nhiệt độ ΔT):</b> Khối lượng mẫu ${pair.nut} <code>m<sub>hạt</sub> = ${pair.mSeed.toFixed(2)} g</code>; khối lượng nước <code>m<sub>nước</sub> = ${mWater}.0 g</code>, <code>c = 4.20 J/(g·°C)</code>, hiệu suất thu nhiệt <code>η = ${pair.eff}% = ${(pair.eff / 100).toFixed(2)}</code>. Độ tăng nhiệt độ của nước là <code>ΔT = ${t2.toFixed(1)} − ${t1.toFixed(1)} = ${dT.toFixed(1)} °C</code>.</p><p><b>Bước 2 (Tính nhiệt lượng nước thực tế hấp thụ Q<sub>nước</sub>):</b> Áp dụng công thức nhiệt lượng thu vào của khối nước trong ống nghiệm:</p><div class="math-block">Q<sub>nước</sub> = m<sub>nước</sub> × c × ΔT = ${mWater}.0 × 4.20 × ${dT.toFixed(1)} = ${qWaterJ} J</div><p><b>Bước 3 (Hiệu chỉnh thất thoát nhiệt &amp; Tính mật độ năng lượng thực theo kJ/g):</b> Vì <code>Q<sub>nước</sub></code> chỉ chiếm <code>${pair.eff}%</code> tổng nhiệt lượng đốt cháy <code>Q<sub>thực</sub></code> và <code>1 kJ = 1000 J</code>:</p><div class="math-block">Q<sub>thực</sub> = ${FE('Q<sub>nước</sub>', 'η')} = ${FE(qWaterJ, (pair.eff / 100).toFixed(2))} = ${qTotalJ} J = ${(qTotalJ / 1000).toFixed(3)} kJ &nbsp;⇒&nbsp; E = ${FE((qTotalJ / 1000).toFixed(3) + ' kJ', pair.mSeed.toFixed(2) + ' g')} = <b>${eStr} kJ/g</b></div><p><b>Bước 4 (Kiểm chứng sinh học &amp; Bẫy cần tránh):</b> Thử ngược: <code>${pair.mSeed.toFixed(2)} g</code> hạt tỏa ra <code>${pair.mSeed.toFixed(2)} × ${eStr} = ${(qTotalJ / 1000).toFixed(2)} kJ</code>, truyền <code>${pair.eff}%</code> vào nước bằng <code>${qWaterJ} J</code> làm <code>${mWater}.0 g</code> nước nóng thêm đúng <code>${dT.toFixed(1)} °C</code> (khớp 100%). Tránh bẫy nhân với <code>${(pair.eff / 100).toFixed(2)}</code> thay vì chia cho hiệu suất, hoặc quên đổi từ <code>J/g</code> sang <code>kJ/g</code>!</p>`
      };
    },

    // 4. Topic 201 (Level 2): Động học Nguyên phân nối tiếp Giảm phân
    201: function (rng) {
      rng = rng || defaultRng;
      const twoN = rng.pick([8, 12, 14, 16, 20, 24, 38, 46]);
      const aCells = rng.int(2, 7);
      const kDiv = rng.int(3, 6);
      const powK = Math.pow(2, kDiv);
      const mitSupply = aCells * twoN * (powK - 1);
      const meiSupply = aCells * twoN * powK;
      const totSupply = mitSupply + meiSupply;

      return {
        title: 'Biến Số Thực Nghiệm Mới: Nhu Cầu NST Đơn Qua Nguyên Phân & Giảm Phân',
        statementHtml: `Ở một loài sinh vật lưỡng bội có bộ nhiễm sắc thể <code>2n = ${twoN}</code>, có <code>${aCells}</code> tế bào mầm sinh dục sơ khai cùng nguyên phân liên tiếp <code>${kDiv}</code> đợt ở vùng sinh sản, sau đó toàn bộ các tế bào con sinh ra đều chuyển sang vùng chín tiến hành giảm phân bình thường tạo giao tử. Tính tổng số nhiễm sắc thể đơn mà môi trường nội bào phải cung cấp cho toàn bộ cả hai quá trình nguyên phân và giảm phân nói trên.`,
        unit: 'NST',
        acceptedAnswers: [String(totSupply)],
        tolerance: { value: totSupply, relTol: 0.001, absTol: 0.5 },
        answerDisplay: String(totSupply),
        hintHtml: `Cộng số NST cung cấp cho <code>${kDiv}</code> đợt nguyên phân <code>a · 2n · (2ᵏ − 1)</code> với số NST cung cấp cho 1 lần nhân đôi đầu giảm phân I của <code>a · 2ᵏ</code> tế bào con (<code>a · 2n · 2ᵏ</code>).`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện tế bào học):</b> Có <code>a = ${aCells}</code> tế bào mầm ban đầu mang bộ NST lưỡng bội <code>2n = ${twoN}</code>, trải qua <code>k = ${kDiv}</code> đợt nguyên phân liên tiếp rồi <code>100%</code> số tế bào con bước vào giảm phân.</p><p><b>Bước 2 (Tính số NST đơn cung cấp cho giai đoạn nguyên phân ở vùng sinh sản):</b> Tạo ra <code>${aCells} × 2<sup>${kDiv}</sup> = ${aCells * powK}</code> tế bào sinh giao tử, môi trường cung cấp:</p><div class="math-block">N<sub>cc (NP)</sub> = a × 2n × (2<sup>k</sup> − 1) = ${aCells} × ${twoN} × (${powK} − 1) = ${mitSupply} NST</div><p><b>Bước 3 (Tính số NST đơn cung cấp cho giảm phân ở vùng chín &amp; Cộng gộp):</b> Cả <code>${aCells * powK}</code> tế bào sinh giao tử chỉ nhân đôi NST đúng <code>1</code> lần ở kỳ trung gian trước giảm phân I:</p><div class="math-block">N<sub>cc (GP)</sub> = ${aCells * powK} × ${twoN} = ${meiSupply} NST &nbsp;⇒&nbsp; N<sub>tổng</sub> = ${mitSupply} + ${meiSupply} = <b>${totSupply} NST</b></div><p><b>Bước 4 (Kiểm chứng bảo toàn NST đầu – cuối &amp; Bẫy cần tránh):</b> Kiểm tra bằng công thức gộp <code>a × 2n × (2<sup>k+1</sup> − 1) = ${aCells} × ${twoN} × (${2 * powK} − 1) = ${totSupply} NST</code> (khớp tuyệt đối!). Tránh bẫy nhân đôi 2 lần trong giảm phân hoặc quên trừ đi <code>a × 2n = ${aCells * twoN}</code> NST gốc có sẵn ban đầu.</p>`
      };
    },

    // 5. Topic 202 (Level 2): Nhân đôi ADN bán bảo toàn Meselson–Stahl (¹⁵N / ¹⁴N)
    202: function (rng) {
      rng = rng || defaultRng;
      const aMol = rng.int(2, 9);
      const kGen = rng.int(3, 7);
      const totMol = aMol * Math.pow(2, kGen);
      const hybMol = 2 * aMol;
      const lightMol = totMol - hybMol;

      return {
        title: 'Biến Số Thực Nghiệm Mới: Nhân Đôi ADN Bán Bảo Toàn Đồng Vị ¹⁵N / ¹⁴N',
        statementHtml: `Nuôi đồng bộ <code>${aMol}</code> tế bào vi khuẩn <i>E. coli</i> (mỗi tế bào chứa 1 phân tử ADN vùng nhân có cả hai mạch đơn đều mang đồng vị nặng <code>¹⁵N/¹⁵N</code>) sang môi trường dinh dưỡng chỉ chứa hoàn toàn đồng vị nhẹ <code>¹⁴N</code>. Sau khi các tế bào phân đôi liên tiếp <code>${kGen}</code> thế hệ bình thường, tổng số phân tử ADN vùng nhân chỉ chứa hoàn toàn đồng vị nhẹ (<code>¹⁴N/¹⁴N</code>) thu được là bao nhiêu?`,
        unit: 'phân tử',
        acceptedAnswers: [String(lightMol)],
        tolerance: { value: lightMol, relTol: 0.001, absTol: 0.5 },
        answerDisplay: String(lightMol),
        hintHtml: `Tổng số phân tử ADN sau <code>${kGen}</code> thế hệ là <code>${aMol} × 2<sup>${kGen}</sup></code>; trừ đi số phân tử ADN lai <code>¹⁵N/¹⁴N</code> mang các mạch đơn <code>¹⁵N</code> gốc ban đầu (<code>2 × ${aMol}</code>).`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Tính tổng số phân tử ADN con):</b> Khởi đầu từ <code>a = ${aMol}</code> phân tử ADN nặng <code>¹⁵N/¹⁵N</code> (chứa <code>2a = ${hybMol}</code> mạch đơn <code>¹⁵N</code>) nhân đôi đồng bộ <code>k = ${kGen}</code> thế hệ trong môi trường thuần <code>¹⁴N</code>:</p><div class="math-block">N<sub>tổng</sub> = a × 2<sup>k</sup> = ${aMol} × 2<sup>${kGen}</sup> = ${aMol} × ${Math.pow(2, kGen)} = ${totMol} phân tử</div><p><b>Bước 2 (Áp dụng nguyên tắc bán bảo toàn Meselson–Stahl):</b> Toàn bộ <code>${hybMol}</code> mạch đơn <code>¹⁵N</code> ban đầu tách rời nhau làm khuôn gắn với mạch mới <code>¹⁴N</code>, tạo thành đúng <code>N<sub>lai (¹⁵N/¹⁴N)</sub> = 2a = ${hybMol}</code> phân tử ADN tỷ trọng trung gian (và còn <code>0</code> phân tử nặng <code>¹⁵N/¹⁵N</code>).</p><p><b>Bước 3 (Tính số phân tử ADN mạch đôi thuần nhẹ ¹⁴N/¹⁴N):</b> Lấy tổng số phân tử ADN con trừ đi số phân tử ADN lai:</p><div class="math-block">N<sub>nhẹ (¹⁴N/¹⁴N)</sub> = N<sub>tổng</sub> − N<sub>lai</sub> = ${totMol} − ${hybMol} = <b>${lightMol} phân tử</b></div><p><b>Bước 4 (Kiểm chứng qua tổng số mạch đơn &amp; Bẫy cần tránh):</b> Tổng số mạch đơn là <code>2 × ${totMol} = ${2 * totMol}</code> mạch = <code>${hybMol}</code> mạch <code>¹⁵N</code> + <code>${2 * totMol - hybMol}</code> mạch <code>¹⁴N</code>; sau khi <code>${hybMol}</code> mạch <code>¹⁴N</code> bắt cặp với <code>${hybMol}</code> mạch <code>¹⁵N</code>, còn <code>${2 * lightMol}</code> mạch <code>¹⁴N</code> ghép thành <code>${lightMol}</code> phân tử thuần nhẹ (khớp 100%). Tránh bẫy trừ nhầm <code>a = ${aMol}</code> thay vì <code>2a = ${hybMol}</code>!</p>`
      };
    },

    // 6. Topic 207 (Level 2): Hô hấp kế hai chế độ (có/không KOH) & Thương số hô hấp RQ
    207: function (rng) {
      rng = rng || defaultRng;
      const sub = rng.pick([
        { rq: 0.70, name: 'hạt thầu dầu giàu chất béo' },
        { rq: 0.75, name: 'hạt hướng dương giàu lipit' },
        { rq: 0.80, name: 'hạt đậu tương giàu protein dự trữ' },
        { rq: 0.85, name: 'hạt lạc đang chuyển hóa hỗn hợp lipit – đường' },
        { rq: 0.90, name: 'hạt ngô nảy mầm giàu tinh bột kèm phôi dầu' }
      ]);
      const vO2 = rng.pick([20, 40, 60, 80]);
      const vCO2 = Math.round(vO2 * sub.rq);
      const dV1 = vO2;
      const dV2 = vO2 - vCO2;
      const rqStr = sub.rq.toFixed(2);
      const rqShort = Number(sub.rq.toFixed(2)).toString();

      return {
        title: 'Biến Số Thực Nghiệm Mới: Hô Hấp Kế Hai Chế Độ (Có/Không KOH) & Thương Số Hô Hấp RQ',
        statementHtml: `Đo hô hấp hiếu khí của hai mẫu ${sub.name} đồng nhất đang nảy mầm trong tối ở cùng nhiệt độ ổn định: <b>Bình 1</b> có đặt cốc dung dịch <code>KOH</code> hấp thụ triệt để khí <code>CO₂</code> thì thể tích khí trong bình giảm đi <code>ΔV₁ = ${dV1}.0 mL</code>; <b>Bình 2</b> (cùng khối lượng hạt và cùng thời gian đo) thay cốc <code>KOH</code> bằng nước cất không hấp thụ <code>CO₂</code> thì thể tích khí trong bình giảm đi <code>ΔV₂ = ${dV2}.0 mL</code>. Tính thương số hô hấp <code>RQ = V(CO₂) ÷ V(O₂)</code> của mẫu hạt.`,
        unit: '',
        acceptedAnswers: [rqStr, rqShort],
        tolerance: { value: sub.rq, relTol: 0.005, absTol: 0.008 },
        answerDisplay: rqStr,
        hintHtml: `Ở Bình 1 có <code>KOH</code> giữ hết <code>CO₂</code> nên độ giảm thể tích chính là <code>V(O₂) = ΔV₁</code>. Ở Bình 2 không có <code>KOH</code> nên <code>ΔV₂ = V(O₂) − V(CO₂) ⇒ V(CO₂) = ΔV₁ − ΔV₂</code>, rồi tính <code>RQ = V(CO₂) / V(O₂)</code>.`,
        solutionHtml: `<p><b>Bước 1 (Phân tích vai trò hóa học của dung dịch kiềm KOH ở Bình 1):</b> Trong Bình 1, toàn bộ lượng <code>CO₂</code> do hạt hô hấp thải ra bị dung dịch kiềm hấp thụ hết (<code>2KOH + CO₂ → K₂CO₃ + H₂O</code>), nên độ sụt giảm thể tích khí đo được bằng đúng thể tích <code>O₂</code> hạt đã tiêu thụ:</p><div class="math-block">V(O₂) = ΔV₁ = ${dV1}.0 mL</div><p><b>Bước 2 (Thiết lập cân bằng thể tích khí ở Bình 2 không có chất hấp thụ CO₂):</b> Ở Bình 2, hạt vẫn hút vào <code>V(O₂) = ${dV1}.0 mL</code> nhưng nhả trả lại không gian bình <code>V(CO₂)</code>, nên độ giảm thể tích ròng là <code>ΔV₂ = V(O₂) − V(CO₂) = ${dV2}.0 mL</code>:</p><div class="math-block">V(CO₂) = ΔV₁ − ΔV₂ = ${dV1}.0 − ${dV2}.0 = ${vCO2}.0 mL</div><p><b>Bước 3 (Tính thương số hô hấp RQ = V(CO₂) ÷ V(O₂)):</b> Ở cùng nhiệt độ và áp suất, tỉ lệ thể tích hai khí bằng đúng tỉ lệ số mol <code>n(CO₂) ÷ n(O₂)</code>:</p><div class="math-block">RQ = ${FE('V(CO₂)', 'V(O₂)')} = ${FE(vCO2 + '.0 mL', dV1 + '.0 mL')} = <b>${rqStr}</b></div><p><b>Bước 4 (Kiểm chứng bản chất cơ chất sinh học &amp; Bẫy cần tránh):</b> Giá trị <code>RQ = ${rqStr} &lt; 1.00</code> hoàn toàn phù hợp với ${sub.name} (các phân tử axit béo/axit amin nghèo oxy nguyên tử hơn glucozơ nên cần nhiều <code>O₂</code> ngoại sinh hơn để oxy hóa liên kết <code>C–H</code> tạo <code>H₂O</code>). Tuyệt đối tránh bẫy chia thẳng <code>ΔV₂ ÷ ΔV₁ = ${(dV2 / dV1).toFixed(2)}</code> (đó là phần bù <code>1 − RQ</code> chứ không phải <code>RQ</code>)!</p>`
      };
    },

    // 7. Topic 301 (Level 3): Động học Enzyme Michaelis–Menten với Chất ức chế cạnh tranh
    301: function (rng) {
      rng = rng || defaultRng;
      const vmax = rng.pick([100, 120, 150, 180, 200, 240]);
      const km = rng.pick([0.25, 0.40, 0.50, 0.80, 1.00]);
      const ki = rng.pick([1.0, 2.0, 2.5, 4.0]);
      const mI = rng.int(1, 4);
      const iConc = +(mI * ki).toFixed(2);
      const alpha = 1 + mI;
      const kmApp = +(alpha * km).toFixed(3);
      const nRatio = rng.pick([1, 1.5, 3, 4]);
      const sConc = +(nRatio * kmApp).toFixed(3);
      const v0 = +((vmax * nRatio) / (1 + nRatio)).toFixed(2);
      const vStr = Number(v0.toFixed(2)).toString();

      return {
        title: 'Biến Số Thực Nghiệm Mới: Động Học Michaelis–Menten Dưới Tác Động Ức Chế Cạnh Tranh',
        statementHtml: `Một enzyme xúc tác đơn cơ chất có tốc độ cực đại <code>Vmax = ${vmax} μmol/(L·phút)</code> và hằng số Michaelis <code>Km = ${km} mM</code>. Khi bổ sung chất ức chế cạnh tranh thuận nghịch ở nồng độ <code>[I] = ${iConc} mM</code> (biết hằng số phân ly phức enzyme–chất ức chế là <code>Ki = ${ki} mM</code>), hãy tính tốc độ phản ứng ban đầu <code>v₀</code> (theo đơn vị <code>μmol/(L·phút)</code>) khi nồng độ cơ chất là <code>[S] = ${sConc} mM</code>.`,
        unit: 'μmol/(L·phút)',
        acceptedAnswers: [vStr, v0.toFixed(1)],
        tolerance: { value: v0, relTol: 0.008, absTol: 0.2 },
        answerDisplay: vStr,
        hintHtml: `Tính hệ số dịch chuyển cạnh tranh <code>α = 1 + [I]/K<sub>i</sub></code> ⇒ <code>K<sub>m</sub>' = α × K<sub>m</sub></code>, sau đó thay vào <code>v₀ = (V<sub>max</sub> × [S]) / (K<sub>m</sub>' + [S])</code> (giữ nguyên <code>V<sub>max</sub></code>).`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt thông số động học enzyme &amp; Chất ức chế cạnh tranh):</b> Các đại lượng đã đồng nhất đơn vị nồng độ <code>mM</code>: <code>K<sub>m</sub> = ${km} mM</code>, <code>[I] = ${iConc} mM</code>, <code>K<sub>i</sub> = ${ki} mM</code>, <code>[S] = ${sConc} mM</code> và <code>V<sub>max</sub> = ${vmax} μmol/(L·phút)</code>.</p><p><b>Bước 2 (Tính hệ số cạnh tranh α &amp; Hằng số Michaelis biểu kiến Km'):</b> Chất ức chế cạnh tranh chỉ gắn vào enzyme tự do <code>E</code> nên giữ nguyên <code>V<sub>max</sub></code> nhưng làm tăng <code>K<sub>m</sub></code> lên <code>α</code> lần:</p><div class="math-block">α = 1 + ${FE('[I]', 'K<sub>i</sub>')} = 1 + ${FE(iConc, ki)} = ${alpha} &nbsp;⇒&nbsp; K<sub>m</sub>' = α × K<sub>m</sub> = ${alpha} × ${km} = ${kmApp} mM</div><p><b>Bước 3 (Thay số vào phương trình tốc độ ban đầu Michaelis–Menten):</b> Thay <code>V<sub>max</sub> = ${vmax}</code>, <code>K<sub>m</sub>' = ${kmApp} mM</code> và <code>[S] = ${sConc} mM</code>:</p><div class="math-block">v₀ = ${FE('V<sub>max</sub> × [S]', 'K<sub>m</sub>\' + [S]')} = ${FE(`${vmax} × ${sConc}`, `${kmApp} + ${sConc}`)} = ${FE(+(vmax * sConc).toFixed(3), +(kmApp + sConc).toFixed(3))} = <b>${vStr} μmol/(L·phút)</b></div><p><b>Bước 4 (Kiểm chứng mức bão hòa &amp; Bẫy cần tránh):</b> Tỉ số <code>[S] ÷ K<sub>m</sub>' = ${sConc} ÷ ${kmApp} = ${nRatio}</code> nên phân số bão hòa đạt <code>${nRatio} ÷ (1 + ${nRatio}) = ${(nRatio / (1 + nRatio) * 100).toFixed(1)}% V<sub>max</sub> = ${vStr} μmol/(L·phút)</code> (nhỏ hơn tốc độ khi chưa ức chế). Tuyệt đối không chia <code>V<sub>max</sub></code> cho <code>α</code> như ức chế không cạnh tranh!</p>`
      };
    },

    // 8. Topic 306 (Level 3): Bắt – Đánh dấu – Thả lại Lincoln–Petersen có hiệu chỉnh mất thẻ
    306: function (rng) {
      rng = rng || defaultRng;
      const m1 = rng.pick([120, 160, 200, 240, 280]);
      const lossPct = rng.pick([10, 15, 20, 25]);
      const mEff = Math.round((m1 * (100 - lossPct)) / 100);
      const mult = rng.pick([5, 6, 8, 10]);
      const rRecap = rng.int(15, 32);
      const c2 = rRecap * mult;
      const nEst = mEff * mult;

      return {
        title: 'Biến Số Thực Nghiệm Mới: Ước Lượng Quần Thể Lincoln–Petersen Hiệu Chỉnh Mất Dấu',
        statementHtml: `Khảo sát một quần thể cá chép trong hồ kín bằng phương pháp bắt – đánh dấu – thả lại: Đợt 1 bắt ngẫu nhiên <code>M = ${m1}</code> con gắn thẻ vây lưng rồi thả lại hồ. Kiểm định độc lập cho thấy có đúng <code>${lossPct}%</code> số thẻ bị tuột rơi mất trước thời điểm bắt đợt 2 (cá rụng thẻ vẫn sống bình thường). Ở đợt 2 bắt ngẫu nhiên <code>C = ${c2}</code> con thì đếm được <code>R = ${rRecap}</code> con còn gắn thẻ. Tính kích thước ước lượng thực <code>N</code> của đàn cá chép trong hồ.`,
        unit: 'cá thể',
        acceptedAnswers: [String(nEst)],
        tolerance: { value: nEst, relTol: 0.005, absTol: 1.0 },
        answerDisplay: String(nEst),
        hintHtml: `Tính số cá thể thực sự còn mang thẻ trước đợt 2 là <code>M' = M × (1 − ${lossPct}%)</code>, rồi giải phương trình tỉ lệ <code>R / C = M' / N</code>.`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện thực địa &amp; Hiệu chỉnh số cá mang thẻ thực tế M'):</b> Đợt 1 gắn thẻ <code>M = ${m1} cá thể</code>, nhưng bị rụng mất <code>δ = ${lossPct}%</code> số thẻ trước đợt 2 (cá vẫn sống nên tổng đàn <code>N</code> bảo toàn):</p><div class="math-block">M' = M × (1 − δ) = ${m1} × ${(1 - lossPct / 100).toFixed(2)} = ${mEff} cá thể còn mang thẻ</div><p><b>Bước 2 (Thiết lập phương trình tỉ lệ mẫu ngẫu nhiên Lincoln–Petersen):</b> Tỉ lệ cá còn thẻ trong mẻ lưới đợt 2 (<code>R = ${rRecap}</code> trên <code>C = ${c2}</code>) đại diện cho tỉ lệ cá còn thẻ trong toàn bộ hồ:</p><div class="math-block">${FE('R', 'C')} = ${FE(rRecap, c2)} = ${FE('1', mult)} = ${FE('M\'', 'N')}</div><p><b>Bước 3 (Giải tìm quy mô ước lượng thực N của đàn cá chép):</b> Biến đổi đại số tìm <code>N</code> và thay số tường minh:</p><div class="math-block">N = ${FE('M\' × C', 'R')} = ${FE(`${mEff} × ${c2}`, rRecap)} = ${mEff} × ${mult} = <b>${nEst} cá thể</b></div><p><b>Bước 4 (Kiểm chứng ngược &amp; Bẫy cần tránh):</b> Trong hồ <code>${nEst}</code> con có <code>${mEff}</code> con mang thẻ (chiếm đúng <code>1/${mult}</code>); khi kéo lưới ngẫu nhiên <code>C = ${c2}</code> con thì số cá có thẻ kỳ vọng là <code>${c2} ÷ ${mult} = ${rRecap} con = R</code> (khớp 100%). Nếu quên trừ <code>${lossPct}%</code> rụng thẻ sẽ ước lượng vọt lố lên thành <code>${m1 * mult} cá thể</code>!</p>`
      };
    },

    // 9. Topic 308 (Level 3): Kiểm định thống kê Chi-bình phương χ² phân ly độc lập
    308: function (rng) {
      rng = rng || defaultRng;
      const eVal = rng.pick([50, 100, 125, 200]);
      const nTot = 4 * eVal;
      const step = eVal === 125 ? 5 : 2;
      const d1 = step * rng.int(2, 5);
      const d2 = step * rng.int(2, 5);
      const sumPos = d1 + d2;
      const halfSteps = Math.floor(sumPos / (2 * step));
      const d3 = -(Math.max(1, halfSteps - 1) * step);
      const d4 = -(sumPos + d3);
      const o1 = eVal + d1;
      const o2 = eVal + d2;
      const o3 = eVal + d3;
      const o4 = eVal + d4;
      const c1 = +((d1 * d1) / eVal).toFixed(4);
      const c2 = +((d2 * d2) / eVal).toFixed(4);
      const c3 = +((d3 * d3) / eVal).toFixed(4);
      const c4 = +((d4 * d4) / eVal).toFixed(4);
      const chi2 = +(c1 + c2 + c3 + c4).toFixed(2);
      const chiStr = chi2.toFixed(2);
      const chiShort = Number(chiStr).toString();
      const verdict = chi2 > 7.815
        ? `lớn hơn ngưỡng tới hạn <code>χ²₀.₀₅(df = 3) = 7.815</code> ⇒ <b>Bác bỏ H₀</b> (có sự liên kết gen đáng kể thống kê)`
        : `nhỏ hơn ngưỡng tới hạn <code>χ²₀.₀₅(df = 3) = 7.815</code> ⇒ <b>Chưa đủ cơ sở bác bỏ H₀</b> (sai lệch nằm trong biến động ngẫu nhiên)`;

      return {
        title: 'Biến Số Thực Nghiệm Mới: Kiểm Định Thống Kê Chi-Bình Phương χ² Phân Ly Độc Lập (1:1:1:1)',
        statementHtml: `Thực hiện phép lai phân tích ruồi giấm cái dị hợp tử hai cặp gen (<code>♀ AaBb × ♂ aabb</code>) thu được tổng cộng <code>N = ${nTot}</code> cá thể đời con gồm 4 lớp kiểu hình: <code>${o1}</code> thân xám – cánh dài, <code>${o2}</code> thân đen – cánh cụt, <code>${o3}</code> thân xám – cánh cụt và <code>${o4}</code> thân đen – cánh dài. Tính giá trị thống kê Chi-bình phương <code>χ² = Σ[(Oᵢ − Eᵢ)² ÷ Eᵢ]</code> khi kiểm định giả thuyết không <code>H₀</code>: hai cặp gen phân ly độc lập theo tỉ lệ <code>1 : 1 : 1 : 1</code>.`,
        unit: '',
        acceptedAnswers: [chiStr, chiShort],
        tolerance: { value: chi2, relTol: 0.005, absTol: 0.02 },
        answerDisplay: chiStr,
        hintHtml: `Dưới giả thuyết không <code>H₀ (1:1:1:1)</code>, cả 4 lớp đều có tần số kỳ vọng bằng nhau <code>E₁ = E₂ = E₃ = E₄ = N / 4 = ${eVal}</code> cá thể. Tính tổng <code>Σ[(Oᵢ − ${eVal})² / ${eVal}]</code> cho cả 4 lớp kiểu hình.`,
        solutionHtml: `<p><b>Bước 1 (Xác định số lượng cá thể kỳ vọng Eᵢ theo giả thuyết không H₀):</b> Kiểm tra tổng mẫu quan sát <code>N = ${o1} + ${o2} + ${o3} + ${o4} = ${nTot}</code> cá thể. Nếu hai cặp gen phân ly độc lập (<code>1 : 1 : 1 : 1</code>), mỗi lớp kiểu hình có số lượng kỳ vọng đồng nhất là:</p><div class="math-block">E₁ = E₂ = E₃ = E₄ = ${FE('N', '4')} = ${FE(nTot, '4')} = ${eVal} cá thể</div><p><b>Bước 2 (Tính bình phương độ lệch chuẩn hóa (Oᵢ − Eᵢ)² / Eᵢ cho từng lớp):</b> Các độ lệch tương ứng là <code>(+${d1}), (+${d2}), (${d3}), (${d4})</code> (tổng độ lệch bằng <code>0</code>):</p><div class="math-block">χ² = ${FE(`(${o1} − ${eVal})²`, eVal)} + ${FE(`(${o2} − ${eVal})²`, eVal)} + ${FE(`(${o3} − ${eVal})²`, eVal)} + ${FE(`(${o4} − ${eVal})²`, eVal)}</div><p><b>Bước 3 (Cộng gộp 4 thành phần thu được giá trị thống kê χ²):</b> Thay từng giá trị bình phương chia cho <code>${eVal}</code>:</p><div class="math-block">χ² = ${FE(d1 * d1, eVal)} + ${FE(d2 * d2, eVal)} + ${FE(d3 * d3, eVal)} + ${FE(d4 * d4, eVal)} = ${c1} + ${c2} + ${c3} + ${c4} = <b>${chiStr}</b></div><p><b>Bước 4 (Diễn giải bậc tự do df = k − 1 &amp; Bẫy cần tránh):</b> Phép kiểm định tỉ lệ Mendel cố định có <code>k = 4</code> lớp kiểu hình nên bậc tự do là <code>df = 4 − 1 = 3</code>; giá trị <code>χ² = ${chiStr}</code> ${verdict}. Cẩn thận tránh bẫy thay phần trăm <code>%</code> thay vì số đếm cá thể tuyệt đối vào công thức <code>χ²</code>!</p>`
      };
    },

    // 10. Topic 402 (Level 4): Khuếch đại PCR từ khuôn ADN hệ gen sợi dài
    402: function (rng) {
      rng = rng || defaultRng;
      const n0 = rng.int(3, 12);
      const nCyc = rng.int(7, 11);
      const bpLen = rng.pick([420, 550, 600, 720, 850]);
      const perTemp = Math.pow(2, nCyc) - 2 * nCyc;
      const ans = n0 * perTemp;

      return {
        title: 'Biến Số Thực Nghiệm Mới: Động Học PCR Khuôn Hệ Gen Dài N₀ × (2ⁿ − 2n)',
        statementHtml: `Khởi đầu phản ứng PCR từ đúng <code>N₀ = ${n0}</code> phân tử ADN hệ gen mạch đôi sợi rất dài (mỗi phân tử chứa duy nhất 1 vùng trình tự đích dài <code>${bpLen} bp</code> giới hạn bởi cặp mồi đặc hiệu). Giả sử hiệu suất nhân đôi ở mọi chu kỳ đều đạt <code>100%</code>. Tính số phân tử ADN mạch đôi có chiều dài <b>đúng bằng ${bpLen} bp</b> (không mang đuôi thừa vượt quá hai mồi) ngay sau khi kết thúc chu kỳ thứ <code>n = ${nCyc}</code>.`,
        unit: 'phân tử',
        acceptedAnswers: [String(ans)],
        tolerance: { value: ans, relTol: 0.001, absTol: 0.5 },
        answerDisplay: String(ans),
        hintHtml: `Từ mỗi bản khuôn hệ gen sợi dài sau <code>n</code> chu kỳ, tổng số phân tử mạch đôi là <code>2ⁿ</code> nhưng luôn có <code>2n</code> phân tử chứa ít nhất một mạch dài vượt quá đích ⇒ Nhân <code>N₀</code> với <code>(2ⁿ − 2n)</code>.`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt thông số phản ứng PCR khuôn hệ gen sợi dài):</b> Số bản khuôn hệ gen mạch đôi rất dài ban đầu <code>N₀ = ${n0} phân tử</code>; chiều dài đoạn đích cần nhân bản <code>${bpLen} bp</code>; số chu kỳ nhiệt <code>n = ${nCyc}</code>; hiệu suất nhân bản <code>100%</code>.</p><p><b>Bước 2 (Thiết lập công thức loại trừ mạch hệ gen gốc &amp; Mạch trung gian dài một đầu):</b> Từ mỗi phân tử khuôn dài sau <code>n</code> chu kỳ có tổng cộng <code>2<sup>n</sup></code> phân tử mạch đôi, nhưng luôn tồn tại <code>2</code> phân tử mang mạch gốc ban đầu và <code>2(n − 1)</code> phân tử mang một mạch trung gian kéo dài quá đích (tổng <code>2n</code> phân tử không đúng kích thước trên mỗi khuôn):</p><div class="math-block">N<sub>đúng đích (${bpLen} bp)</sub> = N₀ × (2<sup>n</sup> − 2n)</div><p><b>Bước 3 (Thay số từng bước với n = ${nCyc} và N₀ = ${n0}):</b> Tính số bản sao đúng đích sinh ra từ 1 khuôn rồi nhân với <code>N₀ = ${n0}</code>:</p><div class="math-block">2<sup>${nCyc}</sup> − 2 × ${nCyc} = ${Math.pow(2, nCyc)} − ${2 * nCyc} = ${perTemp} phân tử/khuôn &nbsp;⇒&nbsp; N<sub>đúng đích</sub> = ${n0} × ${perTemp} = <b>${ans} phân tử</b></div><p><b>Bước 4 (Kiểm chứng cân bằng phân tử &amp; Bẫy cần tránh):</b> Tổng số phân tử mạch đôi trong ống là <code>${n0} × ${Math.pow(2, nCyc)} = ${n0 * Math.pow(2, nCyc)}</code>, trừ đi <code>${n0} × ${2 * nCyc} = ${n0 * 2 * nCyc}</code> phân tử mang đuôi dài vượt mồi còn lại đúng <code>${ans}</code> phân tử chuẩn <code>${bpLen} bp</code>. Tránh bẫy quên nhân số hạng <code>2n</code> với <code>N₀</code>!</p>`
      };
    },

    // 11. Topic 404 (Level 4): Hệ số thanh thải thận PAH & Lưu lượng máu toàn phần RBF
    404: function (rng) {
      rng = rng || defaultRng;
      const hctPct = rng.pick([40, 45, 50]);
      const plasmaPct = 100 - hctPct;
      const rbfTarget = rng.pick([1000, 1100, 1200, 1300, 1400]);
      const erpf = Math.round((rbfTarget * plasmaPct) / 100);
      const vUrine = rng.pick([1.0, 1.25, 2.0, 2.5]);
      const pPah = rng.pick([0.020, 0.025]);
      const uPah = +((erpf * pPah) / vUrine).toFixed(3);

      return {
        title: 'Biến Số Thực Nghiệm Mới: Hệ Số Thanh Thải PAH & Lưu Lượng Máu Thận Toàn Phần RBF',
        statementHtml: `Truyền tĩnh mạch duy trì nồng độ PAH huyết tương động mạch ổn định ở mức <code>P(PAH) = ${pPah.toFixed(3)} mg/mL</code> cho một người có tỉ lệ thể tích hồng cầu <code>Hct = ${hctPct}%</code>. Thu thập nước tiểu ghi nhận lưu lượng <code>V = ${vUrine} mL/phút</code> với nồng độ PAH nước tiểu là <code>U(PAH) = ${uPah} mg/mL</code> (giả sử thận thanh thải <code>100%</code> PAH khỏi huyết tương đi qua thận trong một vòng tuần hoàn). Tính <b>lưu lượng máu toàn phần chảy qua hai thận</b> <code>RBF</code> (theo đơn vị <code>mL/phút</code>).`,
        unit: 'mL/phút',
        acceptedAnswers: [String(rbfTarget)],
        tolerance: { value: rbfTarget, relTol: 0.008, absTol: 2.0 },
        answerDisplay: String(rbfTarget),
        hintHtml: `Tính lưu lượng huyết tương thận <code>ERPF = C<sub>PAH</sub> = [U(PAH) × V] / P(PAH)</code>, sau đó chia cho tỉ lệ huyết tương trong máu <code>(1 − Hct) = ${(plasmaPct / 100).toFixed(2)}</code>.`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt thông số sinh lý thận &amp; Tỉ phần huyết tương):</b> Nồng độ <code>P<sub>PAH</sub> = ${pPah.toFixed(3)} mg/mL</code>, <code>U<sub>PAH</sub> = ${uPah} mg/mL</code> (đồng nhất đơn vị <code>mg/mL</code>), lưu lượng nước tiểu <code>V = ${vUrine} mL/phút</code>; với hematocrit <code>Hct = ${hctPct}%</code>, huyết tương chiếm <code>1 − Hct = ${plasmaPct}% = ${(plasmaPct / 100).toFixed(2)}</code> thể tích máu toàn phần.</p><p><b>Bước 2 (Tính hệ số thanh thải PAH = Lưu lượng huyết tương thận ERPF):</b> Do thận lọc và bài tiết trích xuất <code>100%</code> lượng PAH đi qua huyết tương thận trong một vòng tuần hoàn:</p><div class="math-block">ERPF = C<sub>PAH</sub> = ${FE('U<sub>PAH</sub> × V', 'P<sub>PAH</sub>')} = ${FE(`${uPah} × ${vUrine}`, pPah.toFixed(3))} = ${erpf} mL/phút</div><p><b>Bước 3 (Quy đổi từ lưu lượng huyết tương sang lưu lượng máu toàn phần RBF):</b> Chia lưu lượng huyết tương thận cho phân số thể tích huyết tương <code>(1 − Hct)</code>:</p><div class="math-block">RBF = ${FE('ERPF', '1 − Hct')} = ${FE(erpf, (plasmaPct / 100).toFixed(2))} = <b>${rbfTarget} mL/phút</b></div><p><b>Bước 4 (Kiểm chứng bảo toàn khối lượng PAH &amp; Bẫy cần tránh):</b> Dòng máu <code>${rbfTarget} mL/phút</code> mang theo <code>${rbfTarget} × ${(plasmaPct / 100).toFixed(2)} = ${erpf} mL/phút</code> huyết tương, vận chuyển <code>${(erpf * pPah).toFixed(3)} mg PAH/phút</code> tới thận — bằng đúng tốc độ bài xuất PAH ra nước tiểu <code>${uPah} × ${vUrine} = ${(uPah * vUrine).toFixed(3)} mg/phút</code>. Tránh bẫy chia nhầm <code>ERPF</code> cho <code>Hct</code> thay vì <code>(1 − Hct)</code>!</p>`
      };
    },

    // 12. Topic 407 (Level 4): Định lượng biểu hiện gen tương đối RT-qPCR (Livak 2⁻ΔΔCt)
    407: function (rng) {
      rng = rng || defaultRng;
      const genePair = rng.pick([
        { target: 'HSP70', ref: 'Actin', cond: 'sốc nhiệt 42 °C', ctrl: 'đối chứng 25 °C' },
        { target: 'VEGFA', ref: 'GAPDH', cond: 'thiếu oxy mô (hypoxia)', ctrl: 'đủ oxy chuẩn (normoxia)' },
        { target: 'SOS1', ref: 'UBQ10', cond: 'xử lý mặn NaCl 150 mM', ctrl: 'tưới nước ngọt đối chứng' },
        { target: 'IFNG', ref: 'B2M', cond: 'hoạt hóa kháng nguyên', ctrl: 'trạng thái nghỉ đối chứng' }
      ]);
      const ctRefCtrl = rng.pick([17.5, 18.0, 18.5, 19.0]);
      const dCtCtrl = rng.pick([6.5, 7.0, 7.5, 8.0, 8.5, 9.0]);
      const ctTargCtrl = +(ctRefCtrl + dCtCtrl).toFixed(1);
      const refShift = rng.pick([-0.5, 0.5, 1.0, 1.5]);
      const ctRefTreat = +(ctRefCtrl + refShift).toFixed(1);
      const kPow = rng.int(2, 7);
      const ddCt = -kPow;
      const dCtTreat = +(dCtCtrl + ddCt).toFixed(1);
      const ctTargTreat = +(ctRefTreat + dCtTreat).toFixed(1);
      const fold = Math.pow(2, kPow);

      return {
        title: 'Biến Số Thực Nghiệm Mới: Định Lượng Biểu Hiện Gen Tương Đối RT-qPCR (Livak 2⁻ΔΔCt)',
        statementHtml: `Đo mức biểu hiện phiên mã mARN của gen đích <code>${genePair.target}</code> ở mẫu tế bào ${genePair.cond} so với mẫu ${genePair.ctrl} bằng kỹ thuật <code>RT-qPCR</code> (hiệu suất khuếch đại đạt chuẩn <code>100%</code>, chuẩn hóa theo gen giữ nhà <code>${genePair.ref}</code>). Kết quả chu kỳ ngưỡng ghi nhận: mẫu ${genePair.ctrl} có <code>Ct(${genePair.target}) = ${ctTargCtrl.toFixed(1)}</code> và <code>Ct(${genePair.ref}) = ${ctRefCtrl.toFixed(1)}</code>; mẫu ${genePair.cond} có <code>Ct(${genePair.target}) = ${ctTargTreat.toFixed(1)}</code> và <code>Ct(${genePair.ref}) = ${ctRefTreat.toFixed(1)}</code>. Tính mức tăng biểu hiện tương đối (<code>2⁻ΔΔCt</code>) của gen <code>${genePair.target}</code> ở mẫu ${genePair.cond} so với đối chứng (theo đơn vị <code>lần</code>).`,
        unit: 'lần',
        acceptedAnswers: [String(fold), fold.toFixed(1)],
        tolerance: { value: fold, relTol: 0.005, absTol: 0.1 },
        answerDisplay: String(fold),
        hintHtml: `Tính chuẩn hóa nội chuẩn cho từng mẫu: <code>ΔCt = Ct(${genePair.target}) − Ct(${genePair.ref})</code>, sau đó tính <code>ΔΔCt = ΔCt<sub>xử lý</sub> − ΔCt<sub>đối chứng</sub></code> rồi lấy <code>2<sup>−ΔΔCt</sup></code>.`,
        solutionHtml: `<p><b>Bước 1 (Chuẩn hóa lượng cDNA đầu vào theo gen giữ nhà ${genePair.ref} cho từng mẫu):</b> Với hiệu suất nhân đôi <code>E = 100%</code> mỗi chu kỳ, ta khử sai số nạp mẫu bằng hiệu số <code>ΔCt = Ct(${genePair.target}) − Ct(${genePair.ref})</code>:</p><div class="math-block">ΔCt<sub>đối chứng</sub> = ${ctTargCtrl.toFixed(1)} − ${ctRefCtrl.toFixed(1)} = ${dCtCtrl.toFixed(1)} &nbsp;;&nbsp; ΔCt<sub>xử lý</sub> = ${ctTargTreat.toFixed(1)} − ${ctRefTreat.toFixed(1)} = ${dCtTreat.toFixed(1)}</div><p><b>Bước 2 (Tính độ dịch chuyển chu kỳ ngưỡng kép ΔΔCt so với mẫu đối chứng):</b> Lấy giá trị <code>ΔCt</code> của mẫu thí nghiệm trừ đi giá trị <code>ΔCt</code> của mẫu gốc đối chứng:</p><div class="math-block">ΔΔCt = ΔCt<sub>xử lý</sub> − ΔCt<sub>đối chứng</sub> = ${dCtTreat.toFixed(1)} − ${dCtCtrl.toFixed(1)} = ${ddCt.toFixed(1)}</div><p><b>Bước 3 (Tính mức thay đổi biểu hiện tương đối theo công thức Livak 2⁻ΔΔCt):</b> Vì <code>Ct</code> nhỏ hơn đồng nghĩa nồng độ khuôn mARN ban đầu cao hơn nên số mũ mang dấu âm <code>−ΔΔCt = +${kPow}</code>:</p><div class="math-block">Mức tăng biểu hiện = 2<sup>−ΔΔCt</sup> = 2<sup>−(${ddCt.toFixed(1)})</sup> = 2<sup>${kPow}</sup> = <b>${fold} lần</b></div><p><b>Bước 4 (Kiểm chứng chéo tỷ số hai kênh &amp; Bẫy cần tránh):</b> Tín hiệu thô của <code>${genePair.target}</code> vượt sớm hơn <code>${(ctTargCtrl - ctTargTreat).toFixed(1)}</code> chu kỳ, hiệu chỉnh thêm độ lệch nền <code>${genePair.ref}</code> là <code>${(ctRefTreat - ctRefCtrl).toFixed(1)}</code> chu kỳ cho tổng độ lợi thực đúng <code>${(ctTargCtrl - ctTargTreat + ctRefTreat - ctRefCtrl).toFixed(1)} = ${kPow}.0</code> chu kỳ nhân đôi (<code>2<sup>${kPow}</sup> = ${fold} lần</code>). Tuyệt đối không bỏ qua độ lệch <code>Ct</code> của gen tham chiếu <code>${genePair.ref}</code>!</p>`
      };
    }
  };
})();
