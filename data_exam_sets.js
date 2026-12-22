/* ==========================================================================
   SINH HỌC OLYMPIAD STUDIO — 8 BỘ ĐỀ THI TUYỂN CHỌN ĐA CẤP ĐỘ (64 CÂU HỎI
   THỰC CHIẾN: SHORT, MCQ, TF4 a–b–c–d) & 8 BỘ SINH ĐỀ BIẾN SỐ ĐỘNG (DRILL)
   ========================================================================== */

(function () {
  const FE = (n, d) => `<span class="m-frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;

  window.EXAM_SETS_DATA = [
    // ========================================================================
    // BỘ ĐỀ SỐ 1 — CẤP ĐỘ 1 (LỚP 6–7): KHTN GDPT 2018 & VANDA SCIENCE JUNIOR
    // ========================================================================
    {
      id: 'bio_exam_01',
      level: 1,
      sourceBadge: 'KHTN Nâng Cao & Vanda Junior',
      title: 'Đề Thi Số 1 (Cấp 1): Khám Phá Tế Bào, ADN & Sinh Lý Cơ Thể Sống',
      description: 'Mô phỏng đề thi Khoa học Tự nhiên nâng cao Lớp 6–7 & Vanda Science Quốc tế: phủ trọn 6 trục Tế bào, ADN Chargaff, Mendel, Quang hợp, Tuần hoàn và Lưới thức ăn.',
      durationMinutes: 45,
      questions: [
        {
          type: 'short',
          points: 1.5,
          domain: 'cell',
          topicId: 101,
          subExam: 1,
          sourceTag: 'Vanda Junior',
          unit: '',
          acceptedAnswers: ['3', '3.0'],
          tolerance: { value: 3, relTol: 0.01, absTol: 0.02 },
          placeholder: 'Nhập tỉ số (S/V)₁ ÷ (S/V)₂...',
          promptHtml: `<p>Xét hai tế bào nhân sơ hình cầu: tế bào nhỏ có bán kính <code>r₁ = 1.0 μm</code> và tế bào lớn có bán kính <code>r₂ = 3.0 μm</code> (biết hình cầu bán kính <code>r</code> có diện tích bề mặt <code>S = 4πr²</code> và thể tích <code>V = (4/3)πr³</code>). Tỉ số diện tích bề mặt trên thể tích <code>(S/V)</code> của tế bào nhỏ lớn gấp bao nhiêu lần so với tế bào lớn?</p>`,
          explanationHtml: `<p>Ta có tỉ số <code>S / V = (4πr²) / [(4/3)πr³] = 3 / r</code> (tỉ lệ nghịch bậc nhất với bán kính!). Do đó <code>(S/V)₁ ÷ (S/V)₂ = r₂ / r₁ = 3.0 / 1.0 = 3</code> lần. Đây là lý do tế bào luôn duy trì kích thước hiển vi để trao đổi chất qua màng kịp thời.</p>`
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'cell',
          topicId: 101,
          subExam: 2,
          sourceTag: 'KHTN Thực Nghiệm',
          promptHtml: `<p>Nhỏ một giọt máu tươi của thỏ lên ba lam kính rồi lần lượt nhỏ thêm vào: Lam 1 dung dịch <code>NaCl 0.9%</code> (đẳng trương), Lam 2 nước cất tinh khiết, Lam 3 dung dịch <code>NaCl 3.0%</code>. Quan sát dưới kính hiển vi sau 5 phút, hiện tượng đúng ở <b>Lam 2</b> và <b>Lam 3</b> lần lượt là:</p>`,
          options: [
            { key: 'A', html: 'Lam 2 hồng cầu co nguyên sinh góc; Lam 3 hồng cầu trương căng nhưng không vỡ nhờ thành tế bào.' },
            { key: 'B', html: 'Lam 2 hồng cầu hút nước phồng to rồi vỡ tan (tan máu); Lam 3 hồng cầu mất nước teo nhăn hình gai.' },
            { key: 'C', html: 'Lam 2 hồng cầu mất nước teo nhăn; Lam 3 hồng cầu hút nước phồng vỡ.' },
            { key: 'D', html: 'Cả Lam 2 và Lam 3 hồng cầu đều giữ nguyên hình đĩa lõm hai mặt nhờ bơm chủ động.' }
          ],
          correctOption: 'B',
          explanationHtml: `<p>Tế bào hồng cầu động vật <b>không có thành tế bào cellulose</b> bảo vệ: trong nước cất (nhược trương tuyệt đối, Lam 2) nước thẩm thấu ồ ạt vào làm hồng cầu phồng vỡ (<i>hemolysis</i>); trong dung dịch muối ưu trương 3.0% (Lam 3) nước rút ra ngoài làm hồng cầu teo nhăn hình gai (<i>crenation</i>).</p>`
        },
        {
          type: 'short',
          points: 1.5,
          domain: 'mol',
          topicId: 102,
          subExam: 1,
          sourceTag: 'HSG KHTN 7',
          unit: 'liên kết',
          acceptedAnswers: ['3120'],
          tolerance: { value: 3120, relTol: 0.001, absTol: 0.5 },
          placeholder: 'Nhập tổng số liên kết hiđro...',
          promptHtml: `<p>Một đoạn phân tử ADN mạch kép dạng B có chiều dài <code>L = 408 nm</code> (biết mỗi cặp nucleotide dài <code>0.34 nm</code>) và có số nucleotide loại Guanin chiếm <code>30%</code> tổng số nucleotide của đoạn ADN. Tính tổng số liên kết hiđro giữa hai mạch đơn của đoạn ADN này.</p>`,
          explanationHtml: `<p>Số cặp nucleotide là <code>408 / 0.34 = 1200</code> cặp ⇒ Tổng số nucleotide <code>N = 2400</code>. Theo nguyên tắc bổ sung Chargaff: <code>G = X = 30% × 2400 = 720</code>; <code>A = T = 20% × 2400 = 480</code>. Tổng số liên kết hiđro là <code>H = 2A + 3G = 2(480) + 3(720) = 960 + 2160 = 3120 liên kết</code>.</p>`
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'gen',
          topicId: 103,
          subExam: 1,
          sourceTag: 'Biology Challenge Jr',
          promptHtml: `<p>Ở đậu Hà Lan, alen <code>A</code> quy định hạt vàng trội hoàn toàn so với alen <code>a</code> quy định hạt xanh. Cho cây đậu hạt vàng dị hợp tử (<code>Aa</code>) tự thụ phấn thu được <code>480</code> hạt đời con. Trong số các <b>hạt màu vàng</b> thu được ở đời con, theo lý thuyết có khoảng bao nhiêu hạt mang kiểu gen thuần chủng (<code>AA</code>)?</p>`,
          options: [
            { key: 'A', html: '<code>120</code> hạt (chiếm <code>1/3</code> số hạt vàng)' },
            { key: 'B', html: '<code>180</code> hạt (chiếm <code>1/2</code> số hạt vàng)' },
            { key: 'C', html: '<code>240</code> hạt (chiếm <code>2/3</code> số hạt vàng)' },
            { key: 'D', html: '<code>160</code> hạt (chiếm <code>1/3</code> tổng số hạt)' }
          ],
          correctOption: 'A',
          explanationHtml: `<p>Phép lai <code>Aa × Aa</code> cho tỉ lệ <code>1/4 AA : 2/4 Aa : 1/4 aa</code>. Trên tổng số <code>480</code> hạt, có <code>360</code> hạt vàng gồm <code>120 AA</code> và <code>240 Aa</code> (còn lại <code>120</code> hạt xanh <code>aa</code>). Vậy số hạt vàng thuần chủng <code>AA</code> là <code>120</code> hạt (chiếm đúng <code>1/3</code> trong nhóm hạt vàng).</p>`
        },
        {
          type: 'tf4',
          points: 1.5,
          domain: 'plant',
          topicId: 104,
          subExam: 1,
          sourceTag: 'Chuẩn Đề Mới GDPT 2018',
          promptHtml: `<p>Một học sinh đặt một cành rong đuôi chó tươi vào ống nghiệm chứa đầy nước có pha chút <code>NaHCO₃</code> (nguồn cung cấp <code>CO₂</code>) rồi chiếu đèn LED với khoảng cách thay đổi và đếm số bọt khí <code>O₂</code> thoát ra mỗi phút. Xác định tính Đúng/Sai của mỗi nhận định sau:</p>`,
          statements: [
            { html: 'Khi kéo đèn ra xa làm cường độ ánh sáng giảm xuống dưới điểm bù ánh sáng, cành rong ngừng hoàn toàn cả quang hợp lẫn hô hấp tế bào.', isTrue: false },
            { html: 'Ở mặt lá thực vật trên cạn, khi tế bào hình hạt đậu trương nước làm thành mỏng phía ngoài căng cong nhiều hơn thành dày phía trong thì khe khí khổng mở rộng.', isTrue: true },
            { html: 'Nếu thay dung dịch bằng nước đun sôi để nguội hoàn toàn không có <code>CO₂</code> và không có <code>NaHCO₃</code>, số bọt khí <code>O₂</code> sẽ giảm mạnh dù chiếu đèn sáng.', isTrue: true },
            { html: 'Ban đêm khi tắt hoàn toàn ánh sáng, cành rong đuôi chó vẫn tiếp tục thải khí <code>O₂</code> và hấp thụ khí <code>CO₂</code> nhưng với tốc độ chậm hơn ban ngày.', isTrue: false }
          ],
          explanationHtml: `<p><b>a) Sai:</b> Dưới điểm bù ánh sáng hoặc trong tối, cây vẫn duy trì <b>hô hấp tế bào</b> liên tục (chỉ có tốc độ quang hợp nhỏ hơn tốc độ hô hấp).<br/><b>b) Đúng:</b> Độ dày bất đối xứng của thành tế bào bảo vệ (thành trong dày, thành ngoài mỏng) biến áp suất trương thành chuyển động mở khí khổng.<br/><b>c) Đúng:</b> Thiếu nguyên liệu <code>CO₂</code> cho pha tối làm cạn chất nhận <code>NADP⁺, ADP</code> khiến pha sáng cũng đình trệ ngừng giải phóng <code>O₂</code>.<br/><b>d) Sai:</b> Trong tối hoàn toàn quang hợp dừng hẳn, cành rong chỉ hô hấp nên hấp thụ <code>O₂</code> và thải <code>CO₂</code>.</p>`
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'anim',
          topicId: 105,
          subExam: 1,
          sourceTag: 'IJSO Junior',
          unit: 'L/phút',
          acceptedAnswers: ['5.25'],
          tolerance: { value: 5.25, relTol: 0.008, absTol: 0.02 },
          placeholder: 'Nhập lưu lượng tim Q (L/phút)...',
          promptHtml: `<p>Ở một người trưởng thành lúc nghỉ ngơi, mỗi chu kỳ hoạt động của tim kéo dài đúng <code>0.80 giây</code> (gồm 0.10 s tâm nhĩ co, 0.30 s tâm thất co và 0.40 s dãn chung). Trong mỗi lần tâm thất trái co, tim tống vào động mạch chủ một thể tích máu là <code>Vs = 70 mL</code>. Tính lưu lượng tim <code>Q</code> (cung lượng tim) theo đơn vị <code>L/phút</code>.</p>`,
          explanationHtml: `<p>Tần số nhịp tim trong 1 phút (60 giây) là <code>f = 60 / 0.80 = 75 nhịp/phút</code>. Lưu lượng tim <code>Q = f × Vs = 75 × 70 = 5250 mL/phút = 5.25 L/phút</code>.</p>`
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'eco',
          topicId: 106,
          subExam: 2,
          sourceTag: 'Vanda Science',
          promptHtml: `<p>Trong một hệ sinh thái hồ nước ngọt bị nhiễm vết thuỷ ngân hữu cơ (<i>methylmercury</i> — một chất độc tan trong lipid rất bền vững không bị phân giải sinh học), chuỗi thức ăn chính là: <code>Thực vật phù du → Động vật phù du → Cá trích nhỏ → Cá chó săn mồi → Chim bói cá</code>. Loài nào sẽ có nồng độ thuỷ ngân tính trên mỗi kilôgam khối lượng cơ thể <b>cao nhất</b>?</p>`,
          options: [
            { key: 'A', html: 'Thực vật phù du (vì trực tiếp hấp thụ thuỷ ngân từ nước hồ)' },
            { key: 'B', html: 'Động vật phù du (vì có số lượng cá thể đông đảo nhất)' },
            { key: 'C', html: 'Chim bói cá (do hiện tượng khuếch đại sinh học tích lũy tăng dần lên đỉnh chuỗi thức ăn)' },
            { key: 'D', html: 'Tất cả 5 loài trong chuỗi thức ăn đều có nồng độ thuỷ ngân cân bằng ngang nhau' }
          ],
          correctOption: 'C',
          explanationHtml: `<p>Theo quy luật <b>tích lũy / khuếch đại sinh học (biomagnification)</b>, mỗi bậc dinh dưỡng phải ăn khoảng 10 kg sinh khối bậc dưới để tạo 1 kg sinh khối của mình nhưng giữ lại gần như toàn bộ kim loại nặng khó đào thải, khiến nồng độ độc tố cao gấp hàng nghìn lần ở sinh vật tiêu thụ bậc cao nhất (Chim bói cá).</p>`
        },
        {
          type: 'tf4',
          points: 1.5,
          domain: 'mol',
          topicId: 102,
          subExam: 3,
          sourceTag: 'KHTN Tích Hợp',
          promptHtml: `<p>Phân tích thành phần hóa học hai mẫu axit nucleic tinh sạch lấy từ hai chủng virus khác nhau: <b>Mẫu 1</b> có tỉ lệ 4 loại đơn phân là <code>A = 24%, T = 24%, G = 26%, X = 26%</code>; <b>Mẫu 2</b> có tỉ lệ 4 loại đơn phân là <code>A = 31%, U = 21%, G = 28%, X = 20%</code>. Xác định tính Đúng/Sai của mỗi nhận định sau:</p>`,
          statements: [
            { html: 'Mẫu 1 chứa đường đêôxiribôzơ (<code>C₅H₁₀O₄</code>) và hoàn toàn thỏa mãn quy tắc bổ sung Chargaff của phân tử ADN mạch kép.', isTrue: true },
            { html: 'Mẫu 2 là phân tử ARN mạch kép vì có chứa bazơ nitơ Uraxin (<code>U</code>).', isTrue: false },
            { html: 'Trong Mẫu 1, tổng tỉ lệ các bazơ purin (<code>A + G</code>) bằng đúng <code>50%</code> và bằng tổng tỉ lệ các bazơ pirimiđin (<code>T + X</code>).', isTrue: true },
            { html: 'Nếu đun nóng hai phân tử ADN mạch kép có cùng chiều dài, phân tử nào có tỉ lệ <code>(A + T)</code> cao hơn sẽ có nhiệt độ nóng chảy <code>Tm</code> cao hơn.', isTrue: false }
          ],
          explanationHtml: `<p><b>a) Đúng:</b> Có <code>T</code> (không có <code>U</code>) và thỏa <code>A = T = 24%, G = X = 26%</code> đặc trưng cho ADN mạch kép.<br/><b>b) Sai:</b> Mẫu 2 có <code>U</code> nên là ARN, nhưng vì <code>A ≠ U (31% ≠ 21%)</code> và <code>G ≠ X (28% ≠ 20%)</code> nên đây là <b>ARN mạch đơn</b>!<br/><b>c) Đúng:</b> Mọi ADN mạch kép đều có <code>A + G = T + X = 50%</code>.<br/><b>d) Sai:</b> Cặp <code>G–X</code> có 3 liên kết hiđro bền hơn cặp <code>A–T</code> (2 liên kết hiđro), nên tỉ lệ <code>(G + X)</code> càng cao thì nhiệt độ nóng chảy <code>Tm</code> mới càng cao!</p>`
        }
      ]
    },

    // ========================================================================
    // BỘ ĐỀ SỐ 2 — CẤP ĐỘ 1 (LỚP 6–7): BIOLOGY CHALLENGE (RSB ANH) & IJSO JR
    // ========================================================================
    {
      id: 'bio_exam_02',
      level: 1,
      sourceBadge: 'Biology Challenge (RSB) & IJSO Jr',
      title: 'Đề Thi Số 2 (Cấp 1): Tư Duy Thực Nghiệm Biology Challenge Vương Quốc Anh',
      description: 'Tập trung vào kỹ năng đọc thí nghiệm thực vật – động vật, phép lai phân tích Mendel, trao đổi khí phế nang và tính toán hiệu suất chuỗi thức ăn.',
      durationMinutes: 45,
      questions: [
        {
          type: 'mcq',
          points: 1.0,
          domain: 'cell',
          topicId: 101,
          subExam: 3,
          sourceTag: 'Biology Challenge UK',
          promptHtml: `<p>Cắt 4 thỏi khoai tây sống hình trụ có khối lượng ban đầu bằng nhau đúng <code>5.00 g</code> rồi ngâm vào 4 cốc dung dịch đường sucrose có nồng độ <code>0.1 M</code>, <code>0.3 M</code>, <code>0.5 M</code> và <code>0.7 M</code> trong 60 phút. Khi vớt ra thấm khô bề mặt và cân lại, khối lượng 4 thỏi lần lượt là <code>5.42 g</code>, <code>5.01 g</code>, <code>4.65 g</code> và <code>4.40 g</code>. Nồng độ dịch bào tự nhiên của củ khoai tây này gần nhất với giá trị nào?</p>`,
          options: [
            { key: 'A', html: '<code>0.10 M</code> (vì tại đó khoai tây hút nhiều nước nhất)' },
            { key: 'B', html: '<code>0.30 M</code> (vì tại đó khối lượng thỏi khoai tây gần như không đổi — trạng thái đẳng trương)' },
            { key: 'C', html: '<code>0.50 M</code> (vì tại đó bắt đầu xảy ra co nguyên sinh hoàn toàn)' },
            { key: 'D', html: '<code>0.40 M</code> (trung bình cộng của cả 4 nồng độ thí nghiệm)' }
          ],
          correctOption: 'B',
          explanationHtml: `<p>Ở nồng độ <code>0.3 M</code>, khối lượng thay đổi không đáng kể (<code>5.00 g → 5.01 g</code>), chứng tỏ tốc độ nước đi vào và đi ra khỏi mô khoai tây xấp xỉ bằng nhau (dung dịch ngoài đẳng trương với dịch tế bào khoai tây, khoảng <code>0.30–0.31 M</code>).</p>`
        },
        {
          type: 'short',
          points: 1.5,
          domain: 'gen',
          topicId: 103,
          subExam: 2,
          sourceTag: 'HSG Sinh THCS',
          unit: '%',
          acceptedAnswers: ['50', '50.0'],
          tolerance: { value: 50, relTol: 0.005, absTol: 0.1 },
          placeholder: 'Nhập tỉ lệ % cá thể lông trắng ở đời con...',
          promptHtml: `<p>Ở chuột lang, alen <code>B</code> quy định lông đen trội hoàn toàn so với alen <code>b</code> quy định lông trắng. Đem một con chuột đực lông đen có mẹ lông trắng giao phối với một con chuột cái lông trắng (phép lai phân tích). Tính tỉ lệ phần trăm (<code>%</code>) chuột con sinh ra theo lý thuyết có kiểu hình lông trắng.</p>`,
          explanationHtml: `<p>Chuột đực lông đen (<code>B-</code>) có mẹ lông trắng (<code>bb</code>) nên bắt buộc nhận 1 alen <code>b</code> từ mẹ ⇒ kiểu gen chuột đực là dị hợp <code>Bb</code>. Phép lai phân tích <code>Bb × bb</code> cho đời con <code>50% Bb</code> (lông đen) : <code>50% bb</code> (lông trắng).</p>`
        },
        {
          type: 'short',
          points: 1.5,
          domain: 'plant',
          topicId: 104,
          subExam: 2,
          sourceTag: 'IJSO Junior',
          unit: 'mg/giờ',
          acceptedAnswers: ['24', '24.0'],
          tolerance: { value: 24, relTol: 0.008, absTol: 0.1 },
          placeholder: 'Nhập cường độ quang hợp thực (mg CO₂/giờ)...',
          promptHtml: `<p>Hai chiếc lá cùng diện tích và trạng thái sinh lý của một cây hướng dương được đặt vào hai bình đo trao đổi khí ở cùng nhiệt độ 25 °C: <b>Bình sáng</b> (chiếu sáng đầy đủ) ghi nhận lá <i>hấp thụ ròng</i> <code>18.0 mg CO₂/giờ</code>; <b>Bình tối</b> (bọc giấy đen kín hoàn toàn) ghi nhận lá <i>thải ra</i> <code>6.0 mg CO₂/giờ</code> do hô hấp. Giả sử tốc độ hô hấp ngoài sáng bằng trong tối, hãy tính <b>tốc độ quang hợp thực (quang hợp tổng số)</b> của chiếc lá theo đơn vị <code>mg CO₂/giờ</code>.</p>`,
          explanationHtml: `<p>Quang hợp ròng đo được ngoài sáng bằng Quang hợp thực trừ đi Hô hấp: <code>P<sub>ròng</sub> = P<sub>thực</sub> − R</code> ⇒ Tốc độ quang hợp thực (tổng lượng <code>CO₂</code> lục lạp thực sự cố định) là <code>P<sub>thực</sub> = 18.0 + 6.0 = 24.0 mg CO₂/giờ</code>.</p>`
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'anim',
          topicId: 105,
          subExam: 2,
          sourceTag: 'Biology Challenge UK',
          promptHtml: `<p>Khi một vận động viên hít thở sâu với tần số <code>16 nhịp/phút</code>, thể tích khí lưu thông mỗi nhịp hít vào là <code>600 mL</code>, trong đó thể tích "khoảng chết giải phẫu" (khí nằm ở mũi, khí quản, phế quản không tham gia trao đổi khí tại phế nang) là <code>150 mL</code>. Lưu lượng <b>thông khí phế nang thực sự</b> trong 1 phút của người này là:</p>`,
          options: [
            { key: 'A', html: '<code>9600 mL/phút</code>' },
            { key: 'B', html: '<code>7200 mL/phút</code>' },
            { key: 'C', html: '<code>9450 mL/phút</code>' },
            { key: 'D', html: '<code>2400 mL/phút</code>' }
          ],
          correctOption: 'B',
          explanationHtml: `<p>Trong mỗi nhịp hít vào <code>600 mL</code>, có <code>150 mL</code> nằm lại ở đường dẫn khí (khoảng chết) nên chỉ có <code>600 − 150 = 450 mL</code> không khí mới thực sự đi vào tới các phế nang. Nhân với <code>16 nhịp/phút</code> thu được thông khí phế nang <code>16 × 450 = 7200 mL/phút</code> (<code>7.2 L/phút</code>).</p>`
        },
        {
          type: 'tf4',
          points: 1.5,
          domain: 'anim',
          topicId: 105,
          subExam: 3,
          sourceTag: 'Chuẩn Đề Mới GDPT 2018',
          promptHtml: `<p>Xét hệ tuần hoàn kép ở người bình thường khỏe mạnh. Xác định tính Đúng/Sai của mỗi mệnh đề sau về đường đi của máu và hoạt động van tim:</p>`,
          statements: [
            { html: 'Tất cả các động mạch trong cơ thể người đều vận chuyển máu đỏ tươi giàu <code>O₂</code>, còn tất cả các tĩnh mạch đều vận chuyển máu đỏ thẫm giàu <code>CO₂</code>.', isTrue: false },
            { html: 'Trong pha co tâm thất (0.3 giây), các van nhĩ – thất (van hai lá và van ba lá) đóng kín để ngăn máu trào ngược lên tâm nhĩ, đồng thời van tổ chim mở ra.', isTrue: true },
            { html: 'Thành cơ của tâm thất trái dày hơn rõ rệt so với thành cơ của tâm thất phải vì tâm thất trái phải bơm máu đi khắp vòng tuần hoàn lớn với sức cản mạch cao hơn nhiều.', isTrue: true },
            { html: 'Vận tốc máu chảy đạt giá trị nhỏ nhất tại các tĩnh mạch chủ lớn ngay trước khi đổ về tâm nhĩ phải.', isTrue: false }
          ],
          explanationHtml: `<p><b>a) Sai:</b> Ở vòng tuần hoàn nhỏ (phổi), <b>động mạch phổi</b> mang máu nghèo <code>O₂</code> từ tâm thất phải lên phổi, còn <b>tĩnh mạch phổi</b> mang máu đỏ tươi giàu <code>O₂</code> về tâm nhĩ trái!<br/><b>b) Đúng:</b> Tiếng tim thứ nhất ("bùm") chính là tiếng đóng van nhĩ – thất đầu kỳ tâm thất thu.<br/><b>c) Đúng:</b> Áp lực đỉnh tâm thất trái (~120 mmHg) gấp ~5 lần tâm thất phải (~25 mmHg).<br/><b>d) Sai:</b> Vận tốc máu nhỏ nhất tại mạng lưới <b>mao mạch</b> (do tổng tiết diện ngang của hàng tỉ mao mạch lớn nhất!), sau đó tăng dần trở lại khi gộp về tĩnh mạch chủ.</p>`
        },
        {
          type: 'short',
          points: 1.5,
          domain: 'eco',
          topicId: 106,
          subExam: 1,
          sourceTag: 'Biology Challenge UK',
          unit: 'chuỗi',
          acceptedAnswers: ['5'],
          tolerance: { value: 5, relTol: 0.001, absTol: 0.1 },
          placeholder: 'Nhập tổng số chuỗi thức ăn...',
          promptHtml: `<p>Trong một lưới thức ăn đồng cỏ có 1 loài sinh vật sản xuất là <b>Cỏ</b>: Cỏ là thức ăn của <b>Châu chấu</b>, <b>Thỏ</b> và <b>Chuột</b>. Châu chấu bị ăn bởi <b>Ếch</b> và <b>Chim sẻ</b>; Ếch và Chim sẻ đều bị <b>Rắn</b> ăn; Chuột bị ăn bởi cả <b>Rắn</b> và <b>Đại bàng</b>; Thỏ chỉ bị ăn bởi <b>Đại bàng</b>; bản thân <b>Rắn</b> lại là con mồi của <b>Đại bàng</b> (đỉnh lưới thức ăn). Có tất cả bao nhiêu chuỗi thức ăn hoàn chỉnh đi từ <b>Cỏ</b> kết thúc tại <b>Đại bàng</b>?</p>`,
          explanationHtml: `<p>Liệt kê có hệ thống theo từng sinh vật tiêu thụ bậc 1 ăn Cỏ:<br/>1) <code>Cỏ → Châu chấu → Ếch → Rắn → Đại bàng</code><br/>2) <code>Cỏ → Châu chấu → Chim sẻ → Rắn → Đại bàng</code><br/>3) <code>Cỏ → Chuột → Rắn → Đại bàng</code><br/>4) <code>Cỏ → Chuột → Đại bàng</code><br/>5) <code>Cỏ → Thỏ → Đại bàng</code>.<br/>Tổng cộng có đúng <code>5</code> chuỗi thức ăn nối từ Cỏ tới Đại bàng.</p>`
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'mol',
          topicId: 102,
          subExam: 2,
          sourceTag: 'Vanda Junior',
          promptHtml: `<p>Trên mạch khuôn (mạch gốc <code>3' → 5'</code>) của một đoạn gen ngắn có trình tự <code>3'—T A X G G T X A A—5'</code>. Phân tử mARN được tổng hợp từ đoạn mạch khuôn này theo nguyên tắc bổ sung sẽ có trình tự chiều <code>5' → 3'</code> là:</p>`,
          options: [
            { key: 'A', html: '<code>5\'—A T G X X A G T T—3\'</code>' },
            { key: 'B', html: '<code>5\'—A U G X X A G U U—3\'</code>' },
            { key: 'C', html: '<code>5\'—U U G A X X G U A—3\'</code>' },
            { key: 'D', html: '<code>3\'—A U G X X A G U U—5\'</code>' }
          ],
          correctOption: 'B',
          explanationHtml: `<p>Phiên mã tuân theo nguyên tắc bổ sung song song ngược chiều với mạch khuôn <code>3' → 5'</code> (<code>T<sub>gốc</sub> → A<sub>mARN</sub></code>, <code>A<sub>gốc</sub> → U<sub>mARN</sub></code>, <code>G ↔ X</code>): từ <code>3'—TAX GGT XAA—5'</code> tạo thành <code>5'—AUG XXA GUU—3'</code> (mở đầu bằng bộ ba <code>5'-AUG-3'</code>).</p>`
        },
        {
          type: 'tf4',
          points: 1.0,
          domain: 'gen',
          topicId: 103,
          subExam: 4,
          sourceTag: 'KHTN Nâng Cao',
          promptHtml: `<p>Ở cà chua, quả đỏ (<code>A</code>) trội hoàn toàn so với quả vàng (<code>a</code>). Xét các phép lai kiểm tra độ thuần chủng ở vườn thực nghiệm, xác định tính Đúng/Sai của mỗi nhận định:</p>`,
          statements: [
            { html: 'Nếu đem cây quả đỏ chưa biết kiểu gen lai phân tích với cây quả vàng (<code>aa</code>) mà thu được ngay <code>1</code> quả màu vàng ở đời con thì đủ kết luận chắc chắn cây quả đỏ đem lai có kiểu gen dị hợp <code>Aa</code>.', isTrue: true },
            { html: 'Nếu phép lai phân tích chỉ thu được <code>3</code> cây con và cả <code>3</code> cây đều ra quả đỏ thì chắc chắn 100% cây đem lai là thuần chủng <code>AA</code>.', isTrue: false },
            { html: 'Ở loài thực vật lưỡng tính có hoa tự thụ phấn dễ dàng như đậu Hà Lan hay cà chua, cho cây quả đỏ tự thụ phấn thu nhiều hạt cũng là phương pháp kiểm tra chính xác kiểu gen <code>AA</code> hay <code>Aa</code> mà không cần cây quả vàng.', isTrue: true },
            { html: 'Phép lai giữa hai cây cà chua quả vàng (<code>aa × aa</code>) trong điều kiện không đột biến vẫn có 25% xác suất sinh ra cây quả đỏ.', isTrue: false }
          ],
          explanationHtml: `<p><b>a) Đúng:</b> Quả vàng (<code>aa</code>) phải nhận 1 giao tử <code>a</code> từ mỗi bố mẹ, nên chỉ cần 1 cá thể <code>aa</code> xuất hiện đã chứng minh cây quả đỏ mang alen <code>a</code> (<code>Aa</code>).<br/><b>b) Sai:</b> Cỡ mẫu 3 cây quá nhỏ — ngay cả khi cây đó là <code>Aa</code> vẫn có xác suất <code>(1/2)³ = 12.5%</code> cả 3 cây con đều quả đỏ!<br/><b>c) Đúng:</b> Nếu tự thụ phấn đời con 100% đỏ (cỡ mẫu lớn) là <code>AA</code>, phân tính <code>3 : 1</code> là <code>Aa</code>.<br/><b>d) Sai:</b> <code>aa × aa</code> chỉ cho 100% giao tử <code>a</code> nên 100% đời con quả vàng.</p>`
        }
      ]
    },

    // ========================================================================
    // BỘ ĐỀ SỐ 3 — CẤP ĐỘ 2 (LỚP 8–9): TUYỂN SINH VÀO 10 CHUYÊN SINH (KHTN/ĐHSP)
    // ========================================================================
    {
      id: 'bio_exam_03',
      level: 2,
      sourceBadge: 'Vào 10 Chuyên KHTN – ĐHSP – PTNK',
      title: 'Đề Thi Số 3 (Cấp 2): Tuyển Sinh Vào Lớp 10 Chuyên Sinh Học Trọng Điểm',
      description: 'Cấu trúc chuẩn đề Chuyên Sinh 9 lên 10: Nguyên phân – Giảm phân, Nhân đôi bán bảo toàn ¹⁵N/¹⁴N, Không phân ly NST, Tương tác gen & Xác suất Phả hệ người.',
      durationMinutes: 60,
      questions: [
        {
          type: 'short',
          points: 1.5,
          domain: 'cell',
          topicId: 201,
          subExam: 1,
          sourceTag: 'Chuyên KHTN',
          unit: 'NST',
          acceptedAnswers: ['248'],
          tolerance: { value: 248, relTol: 0.001, absTol: 0.5 },
          placeholder: 'Nhập tổng số NST đơn môi trường cung cấp...',
          promptHtml: `<p>Ở ruồi giấm (<code>2n = 8</code>), một tế bào mầm sinh dục đực nguyên phân liên tiếp <code>4</code> đợt ở vùng sinh sản, sau đó tất cả các tế bào con sinh ra đều chuyển sang vùng chín thực hiện giảm phân tạo tinh trùng. Tính tổng số nhiễm sắc thể đơn mà môi trường nội bào đã phải cung cấp cho toàn bộ quá trình nguyên phân và giảm phân nói trên.</p>`,
          explanationHtml: `<p>• Quá trình nguyên phân 4 đợt từ 1 tế bào (<code>2n = 8</code>) tạo ra <code>2⁴ = 16</code> tinh bào bậc 1, môi trường cung cấp <code>1 × 8 × (2⁴ − 1) = 120 NST</code>.<br/>• 16 tinh bào bậc 1 bước vào giảm phân (chỉ nhân đôi NST đúng 1 lần ở kỳ trung gian trước giảm phân I) cần môi trường cung cấp thêm <code>16 × 8 = 128 NST</code>.<br/>• Tổng cộng môi trường cung cấp: <code>120 + 128 = 248 NST đơn</code>.</p>`
        },
        {
          type: 'short',
          points: 1.5,
          domain: 'mol',
          topicId: 202,
          subExam: 1,
          sourceTag: 'Chuyên ĐHSP Hà Nội',
          unit: 'phân tử',
          acceptedAnswers: ['90'],
          tolerance: { value: 90, relTol: 0.001, absTol: 0.5 },
          placeholder: 'Nhập số phân tử ADN chỉ chứa ¹⁴N...',
          promptHtml: `<p>Nuôi <code>3</code> tế bào vi khuẩn <i>E. coli</i> (mỗi tế bào chứa 1 phân tử ADN vùng nhân có cả hai mạch đơn đều đánh dấu đồng vị nitơ nặng <code>¹⁵N/¹⁵N</code>) trong môi trường dinh dưỡng chỉ chứa đồng vị nitơ nhẹ <code>¹⁴N</code>. Sau khi cả 3 tế bào cùng phân đôi đồng bộ liên tiếp <code>5</code> thế hệ, người ta tách chiết toàn bộ các phân tử ADN vùng nhân đem ly tâm trên thang nồng độ CsCl. Có bao nhiêu phân tử ADN mạch đôi chỉ chứa hoàn toàn đồng vị nhẹ (<code>¹⁴N/¹⁴N</code>)?</p>`,
          explanationHtml: `<p>Sau <code>k = 5</code> thế hệ nhân đôi từ <code>a = 3</code> phân tử <code>¹⁵N/¹⁵N</code>, tổng số phân tử ADN con là <code>3 × 2⁵ = 96</code> phân tử. Theo nguyên tắc bán bảo toàn của Meselson–Stahl, <code>2 × 3 = 6</code> mạch đơn <code>¹⁵N</code> ban đầu nằm trong đúng <code>6</code> phân tử ADN lai (<code>¹⁵N/¹⁴N</code>), có <code>0</code> phân tử nặng, và còn lại <code>96 − 6 = 90 phân tử</code> ADN nhẹ thuần <code>¹⁴N/¹⁴N</code>.</p>`
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'mol',
          topicId: 203,
          subExam: 2,
          sourceTag: 'Chuyên PTNK TP.HCM',
          promptHtml: `<p>Ở người, bệnh mù màu đỏ – lục do alen lặn <code>Xᵐ</code> quy định (<code>Xᴹ</code> nhìn màu bình thường). Một cặp vợ chồng đều nhìn màu hoàn toàn bình thường nhưng sinh ra một người con mắc hội chứng <b>Klinefelter (<code>XXY</code>) đồng thời bị mù màu</b>. Biết không có đột biến gen mới, nguyên nhân tế bào học chính xác dẫn tới sự ra đời của người con này là:</p>`,
          options: [
            { key: 'A', html: 'Cặp NST giới tính <code>XY</code> của người bố không phân ly ở giảm phân I tạo tinh trùng <code>XᴹY</code>.' },
            { key: 'B', html: 'Cặp NST giới tính <code>XᴹXᵐ</code> của người mẹ không phân ly ở giảm phân I tạo trứng <code>XᴹXᵐ</code>.' },
            { key: 'C', html: 'Hai cromatit chị em của NST <code>Xᵐ</code> ở người mẹ (<code>XᴹXᵐ</code>) không phân ly ở <b>giảm phân II</b> tạo trứng <code>XᵐXᵐ</code> thụ tinh với tinh trùng <code>Y</code> của bố.' },
            { key: 'D', html: 'NST <code>Y</code> của người bố không phân ly ở giảm phân II tạo tinh trùng <code>YY</code> thụ tinh với trứng <code>Xᵐ</code>.' }
          ],
          correctOption: 'C',
          explanationHtml: `<p>Người con vừa là Klinefelter (<code>XXY</code>) vừa biểu hiện bệnh lặn mù màu nên bắt buộc phải có kiểu gen <b><code>XᵐXᵐY</code></b>! Vì người bố nhìn màu bình thường (<code>XᴹY</code>) hoàn toàn không có alen <code>Xᵐ</code>, cả hai bản sao <code>Xᵐ</code> đều phải đến từ người mẹ dị hợp <code>XᴹXᵐ</code>: ở giảm phân I mẹ phân ly bình thường tách <code>Xᴹ</code> và <code>Xᵐ</code>, nhưng ở <b>giảm phân II</b> hai cromatit <code>Xᵐ</code> không tách nhau tạo trứng <code>XᵐXᵐ</code> kết hợp tinh trùng <code>Y</code>!</p>`
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'gen',
          topicId: 204,
          subExam: 1,
          sourceTag: 'Chuyên Hà Nội – Amsterdam',
          promptHtml: `<p>Ở cây hoa phấn, màu sắc cánh hoa do hai cặp gen không alen <code>(A, a)</code> và <code>(B, b)</code> phân ly độc lập cùng tham gia con đường sinh tổng hợp sắc tố quy định: khi kiểu gen có đồng thời cả hai alen trội <code>A</code> và <code>B</code> thì cho <b>hoa đỏ</b>; các kiểu gen còn lại đều cho <b>hoa trắng</b> (tương tác bổ trợ <code>9 : 7</code>). Đem lai phân tích cây hoa đỏ dị hợp tử hai cặp gen (<code>AaBb × aabb</code>), tỉ lệ kiểu hình thu được ở đời con là:</p>`,
          options: [
            { key: 'A', html: '<code>3 hoa đỏ : 1 hoa trắng</code>' },
            { key: 'B', html: '<code>1 hoa đỏ : 3 hoa trắng</code>' },
            { key: 'C', html: '<code>1 hoa đỏ : 1 hoa trắng</code>' },
            { key: 'D', html: '<code>9 hoa đỏ : 7 hoa trắng</code>' }
          ],
          correctOption: 'B',
          explanationHtml: `<p>Phép lai phân tích <code>AaBb × aabb</code> tạo 4 tổ hợp hợp tử bằng nhau: <code>1/4 AaBb : 1/4 Aabb : 1/4 aaBb : 1/4 aabb</code>. Chỉ có duy nhất <code>1/4 AaBb</code> hội đủ cả <code>A</code> và <code>B</code> cho hoa đỏ; cả ba tổ hợp còn lại (<code>3/4</code>) thiếu ít nhất một alen trội nên đều ra hoa trắng ⇒ Tỉ lệ <code>1 đỏ : 3 trắng</code>.</p>`
        },
        {
          type: 'short',
          points: 1.5,
          domain: 'gen',
          topicId: 205,
          subExam: 1,
          sourceTag: 'Chuyên KHTN',
          unit: '',
          acceptedAnswers: ['1/9'],
          placeholder: 'Nhập phân số tối giản a/b...',
          promptHtml: `<p>Bệnh bạch tạng ở người do alen lặn <code>a</code> trên nhiễm sắc thể thường quy định (<code>A</code> da bình thường). Anh Tuấn có da bình thường nhưng có em trai ruột bị bạch tạng (bố mẹ anh Tuấn đều có da bình thường). Chị Hương cũng có da bình thường và có chị gái ruột bị bạch tạng (bố mẹ chị Hương đều có da bình thường). Tính xác suất (dạng phân số tối giản <code>a/b</code>) để đứa con đầu lòng của vợ chồng Anh Tuấn – Chị Hương bị mắc bệnh bạch tạng.</p>`,
          explanationHtml: `<p>Bố mẹ của Tuấn đều là <code>Aa</code> (vì sinh em trai <code>aa</code>); Tuấn có da bình thường (<code>A-</code>) nên xác suất Tuấn mang kiểu gen dị hợp <code>Aa</code> là <code>2/3</code>. Hoàn toàn tương tự, xác suất Chị Hương mang kiểu gen <code>Aa</code> cũng là <code>2/3</code>. Đứa con đầu lòng bị bạch tạng (<code>aa</code>) khi cả hai vợ chồng cùng là <code>Aa</code> và cùng truyền giao tử <code>a</code>: <code>P = (2/3) × (2/3) × (1/4) = 1/9</code>.</p>`
        },
        {
          type: 'tf4',
          points: 1.5,
          domain: 'cell',
          topicId: 201,
          subExam: 3,
          sourceTag: 'Đề Chuyên Chuẩn Mới',
          promptHtml: `<p>Quan sát một tế bào động vật lưỡng bội bình thường (không đột biến) đang ở <b>kỳ sau</b> của một quá trình phân bào dưới kính hiển vi, người ta đếm được trong tế bào có tổng cộng <code>20</code> nhiễm sắc thể đơn đang chia đều làm hai nhóm (mỗi nhóm <code>10</code> NST đơn) tiến về hai cực tế bào. Xác định tính Đúng/Sai của mỗi nhận định sau:</p>`,
          statements: [
            { html: 'Nếu bộ nhiễm sắc thể lưỡng bội của loài này là <code>2n = 10</code> thì tế bào đang quan sát chắc chắn đang ở kỳ sau của quá trình nguyên phân.', isTrue: true },
            { html: 'Nếu bộ nhiễm sắc thể lưỡng bội của loài này là <code>2n = 20</code> thì tế bào đang quan sát đang ở kỳ sau của giảm phân I.', isTrue: false },
            { html: 'Tại thời điểm đang quan sát, số lượng sợi cromatit trong tế bào này bằng <code>0</code>.', isTrue: true },
            { html: 'Không thể tồn tại loài động vật hữu tính lưỡng bội nào có tế bào bình thường ở kỳ sau phân bào lại chứa tổng cộng <code>18</code> NST đơn (mỗi cực <code>9</code> NST đơn) nếu bộ <code>2n</code> của loài là <code>2n = 9</code>.', isTrue: true }
          ],
          explanationHtml: `<p><b>a) Đúng:</b> Với <code>2n = 10</code>, ở kỳ sau nguyên phân các NST kép tách tâm động tạo thành <code>4n = 20</code> NST đơn phân ly về 2 cực.<br/><b>b) Sai:</b> Ở kỳ sau giảm phân I, các NST vẫn ở trạng thái <b>kép</b> (chưa tách tâm động!); nếu loài có <code>2n = 20</code> mà thấy <code>20</code> NST <b>đơn</b> (mỗi cực <code>n = 10</code> đơn) thì đó phải là <b>kỳ sau giảm phân II</b>!<br/><b>c) Đúng:</b> Khi tâm động đã tách biến NST kép thành các NST đơn độc lập, thuật ngữ cromatit không còn (số cromatit = 0).<br/><b>d) Đúng:</b> Bộ NST lưỡng bội <code>2n</code> ghép đôi tương đồng không nhận giá trị lẻ 9 (trừ cơ chế giới tính <code>XO</code> đặc biệt, còn nếu kỳ sau GP II có 9 đơn mỗi cực thì <code>n = 9 ⇒ 2n = 18</code> chứ không phải <code>2n = 9</code>!).</p>`
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'eco',
          topicId: 206,
          subExam: 1,
          sourceTag: 'HSG Tỉnh Lớp 9',
          promptHtml: `<p>Trong một hệ sinh thái đồng cỏ, tổng năng lượng bức xạ mặt trời được cỏ đồng hóa qua quang hợp (sản lượng sơ cấp tổng số) và tích lũy thành sản lượng sơ cấp tinh sẵn sàng cho bậc sau là <code>1.2 × 10⁷ kcal/năm</code>. Cào cào ăn cỏ tích lũy được <code>1.5 × 10⁶ kcal/năm</code>; chim sâu ăn cào cào tích lũy được <code>1.8 × 10⁵ kcal/năm</code>. Hiệu suất sinh thái giữa bậc dinh dưỡng cấp 3 (chim sâu) so với bậc dinh dưỡng cấp 2 (cào cào) là:</p>`,
          options: [
            { key: 'A', html: '<code>12.5%</code>' },
            { key: 'B', html: '<code>12.0%</code>' },
            { key: 'C', html: '<code>1.5%</code>' },
            { key: 'D', html: '<code>10.0%</code>' }
          ],
          correctOption: 'B',
          explanationHtml: `<p>Hiệu suất sinh thái giữa bậc 3 (chim sâu: <code>1.8 × 10⁵ kcal</code>) và bậc 2 (cào cào: <code>1.5 × 10⁶ = 15 × 10⁵ kcal</code>) là: <code>H = (1.8 × 10⁵) / (15 × 10⁵) × 100% = 12.0%</code> (trong khi <code>12.5%</code> là hiệu suất giữa bậc 2 và bậc 1!).</p>`
        },
        {
          type: 'tf4',
          points: 1.0,
          domain: 'mol',
          topicId: 202,
          subExam: 3,
          sourceTag: 'Chuyên Sinh THCS',
          promptHtml: `<p>Xét một gen cấu trúc ở vi khuẩn có vùng mã hóa liên tục gồm <code>300</code> bộ ba (tính cả bộ ba mở đầu <code>AUG</code> và bộ ba kết thúc <code>UAA</code> trên mARN). Xác định tính Đúng/Sai của các nhận định sau về dịch mã và đột biến điểm trên gen này:</p>`,
          statements: [
            { html: 'Chuỗi pôlipeptit sơ khai vừa được ribosome tổng hợp xong từ mARN này (trước khi cắt bỏ axit amin mở đầu fMet) có đúng <code>299</code> axit amin và <code>298</code> liên kết peptit.', isTrue: true },
            { html: 'Nếu có một phức hợp pôlixôm (polyribosome) gồm <code>5</code> ribosome cùng trượt một lượt qua phân tử mARN này thì tổng cộng có <code>5</code> chuỗi pôlipeptit có cấu trúc giống hệt nhau được tạo ra.', isTrue: true },
            { html: 'Đột biến thay thế 1 cặp nucleotide ở vị trí thứ 3 của một bộ ba mã hóa luôn làm thay đổi ít nhất 1 axit amin trong chuỗi pôlipeptit.', isTrue: false },
            { html: 'Đột biến mất 1 cặp nucleotide ở ngay sau bộ ba mở đầu thường gây hậu quả biến đổi trình tự axit amin nghiêm trọng hơn so với đột biến mất 3 cặp nucleotide liên tiếp ở cuối gen.', isTrue: true }
          ],
          explanationHtml: `<p><b>a) Đúng:</b> Bộ ba kết thúc <code>UAA</code> không mã hóa axit amin nên chuỗi sơ khai có <code>300 − 1 = 299</code> axit amin, nối bởi <code>299 − 1 = 298</code> liên kết peptit.<br/><b>b) Đúng:</b> Các ribosome trên cùng 1 mARN đọc cùng một khuôn nên tổng hợp các chuỗi pôlipeptit giống hệt nhau.<br/><b>c) Sai:</b> Do <b>tính thoái hóa của mã di truyền</b> (hiện tượng linh hoạt vị trí thứ 3 — <i>wobble</i>), nhiều đột biến thay thế ở vị trí thứ 3 là đột biến đồng nghĩa (câm) không làm đổi axit amin!<br/><b>d) Đúng:</b> Mất 1 cặp nu ngay đầu gen gây <b>lệch khung đọc (frameshift)</b> làm xáo trộn toàn bộ các bộ ba từ điểm đột biến tới cuối gen.</p>`
        }
      ]
    },

    // ========================================================================
    // BỘ ĐỀ SỐ 4 — CẤP ĐỘ 2 (LỚP 8–9): IJSO QUỐC TẾ & SJBO SINGAPORE
    // ========================================================================
    {
      id: 'bio_exam_04',
      level: 2,
      sourceBadge: 'IJSO Quốc Tế & SJBO Singapore',
      title: 'Đề Thi Số 4 (Cấp 2): Olympiad Khoa Học Trẻ Quốc Tế IJSO & SJBO',
      description: 'Đậm chất tích hợp định lượng của IJSO & Singapore Junior Biology Olympiad: tương tác cộng gộp đa gen, liên kết giới tính, phả hệ và chu trình Nitơ – Cacbon.',
      durationMinutes: 60,
      questions: [
        {
          type: 'short',
          points: 1.5,
          domain: 'gen',
          topicId: 204,
          subExam: 3,
          sourceTag: 'SJBO Singapore',
          unit: 'g',
          acceptedAnswers: ['110'],
          tolerance: { value: 110, relTol: 0.005, absTol: 0.2 },
          placeholder: 'Nhập khối lượng quả của cây AabbDd (gam)...',
          promptHtml: `<p>Ở một giống cà chua, khối lượng quả do 3 cặp gen không alen <code>(A,a)</code>, <code>(B,b)</code>, <code>(D,d)</code> phân ly độc lập tác động theo kiểu <b>cộng gộp</b> quy định: cây đồng hợp lặn <code>aabbdd</code> cho quả nhẹ nhất nặng <code>80 g</code>, cây đồng hợp trội <code>AABBDD</code> cho quả nặng nhất đạt <code>170 g</code>, và mỗi alen trội (bất kể thuộc locus nào) đều làm khối lượng quả tăng thêm một lượng bằng nhau. Tính khối lượng quả (theo đơn vị gam) của cây có kiểu gen <code>AabbDd</code>.</p>`,
          explanationHtml: `<p>Giữa <code>aabbdd</code> (<code>0</code> alen trội, <code>80 g</code>) và <code>AABBDD</code> (<code>6</code> alen trội, <code>170 g</code>) chênh nhau <code>170 − 80 = 90 g</code> ⇒ Mỗi alen trội đóng góp thêm <code>90 / 6 = 15 g</code>. Cây <code>AabbDd</code> có đúng <code>2</code> alen trội (<code>A</code> và <code>D</code>) nên cho quả nặng <code>80 + 2 × 15 = 110 g</code>.</p>`
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'gen',
          topicId: 204,
          subExam: 4,
          sourceTag: 'IJSO Biology',
          promptHtml: `<p>Ở gà (con trống có cặp NST giới tính đồng giao tử <code>ZZ</code>, con mái dị giao tử <code>ZW</code>), alen trội <code>Zᴮ</code> quy định lông vằn trội hoàn toàn so với alen lặn <code>Zᵇ</code> quy định lông đen không vằn. Để ngay khi gà con vừa mới nở có thể <b>phân biệt chính xác 100% gà trống và gà mái chỉ bằng màu lông</b> (gà trống 100% lông vằn, gà mái 100% lông đen), nhà chọn giống phải chọn cặp bố mẹ nào sau đây?</p>`,
          options: [
            { key: 'A', html: 'Gà trống lông vằn thuần chủng (<code>ZᴮZᴮ</code>) × Gà mái lông đen (<code>ZᵇW</code>)' },
            { key: 'B', html: 'Gà trống lông đen (<code>ZᵇZᵇ</code>) × Gà mái lông vằn (<code>ZᴮW</code>)' },
            { key: 'C', html: 'Gà trống lông vằn dị hợp (<code>ZᴮZᵇ</code>) × Gà mái lông vằn (<code>ZᴮW</code>)' },
            { key: 'D', html: 'Gà trống lông vằn dị hợp (<code>ZᴮZᵇ</code>) × Gà mái lông đen (<code>ZᵇW</code>)' }
          ],
          correctOption: 'B',
          explanationHtml: `<p>Phép lai <b>di truyền chéo</b> <code>♂ ZᵇZᵇ (đen) × ♀ ZᴮW (vằn)</code> tạo ra đời con gồm: <code>100% gà trống ZᴮZᵇ</code> (nhận <code>Zᴮ</code> của mẹ → <b>lông vằn</b>) và <code>100% gà mái ZᵇW</code> (nhận <code>Zᵇ</code> của bố → <b>lông đen</b>)! Kỹ thuật <i>autosexing</i> kinh điển này được ứng dụng trong mọi trại giống gia cầm công nghiệp.</p>`
        },
        {
          type: 'short',
          points: 1.5,
          domain: 'cell',
          topicId: 201,
          subExam: 2,
          sourceTag: 'IJSO Theoretical',
          unit: 'pg',
          acceptedAnswers: ['6.4', '6.40'],
          tolerance: { value: 6.4, relTol: 0.008, absTol: 0.05 },
          placeholder: 'Nhập hàm lượng ADN nhân ở kỳ giữa I (pg)...',
          promptHtml: `<p>Đo hàm lượng ADN trong nhân của một tinh trùng trưởng thành (giao tử đơn bội <code>n</code>) ở một loài thú thu được giá trị <code>1.6 pg</code> (picogam; bỏ qua lượng nhỏ ADN ti thể). Tính hàm lượng ADN trong nhân của một tinh bào bậc 1 của loài này khi đang ở <b>kỳ giữa của giảm phân I</b> (theo đơn vị pg).</p>`,
          explanationHtml: `<p>Giao tử đơn bội (<code>n</code> NST đơn) có hàm lượng ADN là <code>1C = 1.6 pg</code> ⇒ Tế bào sinh dưỡng lưỡng bội ở pha <code>G₁</code> (<code>2n</code> NST đơn) có hàm lượng <code>2C = 3.2 pg</code>. Sau pha <code>S</code> nhân đôi ADN bước vào kỳ giữa giảm phân I (<code>2n</code> NST kép, gồm <code>4n</code> cromatit), hàm lượng ADN nhân tăng gấp đôi thành <code>4C = 4 × 1.6 = 6.4 pg</code>.</p>`
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'mol',
          topicId: 203,
          subExam: 1,
          sourceTag: 'SJBO Singapore',
          promptHtml: `<p>Cà độc dược (<i>Datura stramonium</i>) có bộ nhiễm sắc thể lưỡng bội <code>2n = 24</code>. Người ta phát hiện các dạng đột biến thể ba đơn (<code>2n + 1</code>, có thêm 1 NST ở một cặp tương đồng nào đó) cho hình dạng quả gai khác nhau đặc trưng cho từng cặp NST. Theo lý thuyết, loài cà độc dược này có tối đa bao nhiêu dạng <b>thể ba đơn (<code>2n + 1 = 25</code>)</b> khác nhau về loại nhiễm sắc thể bị thừa?</p>`,
          options: [
            { key: 'A', html: '<code>24</code> dạng' },
            { key: 'B', html: '<code>25</code> dạng' },
            { key: 'C', html: '<code>12</code> dạng' },
            { key: 'D', html: '<code>6</code> dạng' }
          ],
          correctOption: 'C',
          explanationHtml: `<p>Với <code>2n = 24</code>, bộ NST gồm <code>n = 12</code> cặp nhiễm sắc thể tương đồng khác nhau (đánh số từ cặp 1 đến cặp 12). Mỗi dạng thể ba đơn <code>2n + 1</code> có 3 chiếc ở đúng 1 trong 12 cặp đó, nên có tối đa đúng <code>n = 12</code> dạng thể ba đơn khác nhau (thí nghiệm kinh điển của Blakeslee trên 12 dạng quả cà độc dược!).</p>`
        },
        {
          type: 'tf4',
          points: 1.5,
          domain: 'eco',
          topicId: 206,
          subExam: 3,
          sourceTag: 'IJSO Ecology',
          promptHtml: `<p>Xét chu trình chuyển hóa Nitơ trong đất nông nghiệp có sự tham gia của các nhóm vi sinh vật chuyên hóa. Xác định tính Đúng/Sai của mỗi mệnh đề sau:</p>`,
          statements: [
            { html: 'Vi khuẩn cố định đạm cộng sinh <i>Rhizobium</i> trong nốt sần rễ cây họ Đậu có enzyme <i>nitrogenase</i> khử <code>N₂</code> khí quyển thành <code>NH₄⁺</code> nhưng enzyme này bị bất hoạt bởi oxy tự do nên cần <i>leghemoglobin</i> điều tiết nồng độ <code>O₂</code>.', isTrue: true },
            { html: 'Quá trình nitrat hóa (<code>NH₄⁺ → NO₂⁻ → NO₃⁻</code>) do các vi khuẩn <i>Nitrosomonas</i> và <i>Nitrobacter</i> thực hiện diễn ra mạnh nhất trong đất ngập úng yếm khí hoàn toàn.', isTrue: false },
            { html: 'Đất trồng bị bí chặt, ngập nước lâu ngày thiếu <code>O₂</code> sẽ kích hoạt vi khuẩn phản nitrat hóa biến đạm <code>NO₃⁻</code> thành khí <code>N₂</code> bay mất vào không khí làm nghèo đạm đất.', isTrue: true },
            { html: 'Thực vật bậc cao có thể trực tiếp hấp thụ khí <code>N₂</code> qua lỗ khí khổng của lá để tổng hợp axit amin mà không cần vi khuẩn cố định đạm.', isTrue: false }
          ],
          explanationHtml: `<p><b>a) Đúng:</b> Liên kết ba <code>N≡N</code> rất bền; phức <i>nitrogenase</i> cực nhạy với <code>O₂</code> nên cây đậu tạo <i>leghemoglobin</i> (màu hồng trong nốt sần) giữ <code>O₂</code> tự do cực thấp mà vẫn đủ cho hô hấp tạo ATP.<br/><b>b) Sai:</b> Vi khuẩn nitrat hóa là vi sinh vật <b>hóa tự dưỡng hiếu khí bắt buộc</b> (cần <code>O₂</code> để oxi hóa <code>NH₄⁺</code> và <code>NO₂⁻</code>).<br/><b>c) Đúng:</b> Khi kị khí, <i>Pseudomonas</i> phản nitrat dùng <code>NO₃⁻</code> làm chất nhận electron cuối thay <code>O₂</code>, biến <code>NO₃⁻ → N₂↑</code>.<br/><b>d) Sai:</b> Không có loài thực vật nhân thực nào tự tổng hợp được enzyme <i>nitrogenase</i>.</p>`
        },
        {
          type: 'short',
          points: 1.5,
          domain: 'eco',
          topicId: 206,
          subExam: 2,
          sourceTag: 'IJSO Quantitative',
          unit: 'kg',
          acceptedAnswers: ['1.8', '1.80'],
          tolerance: { value: 1.8, relTol: 0.008, absTol: 0.02 },
          placeholder: 'Nhập khối lượng cá quả tăng thêm (kg)...',
          promptHtml: `<p>Trong một ao nuôi thủy sản có chuỗi thức ăn: <code>Tảo lục → Rận nước → Cá mương → Cá quả</code>. Biết năng lượng tích lũy trong <code>1 g</code> sinh khối tươi của Tảo lục là <code>1.0 kcal</code>, còn trong <code>1 g</code> sinh khối tươi của Cá quả là <code>2.0 kcal</code>; hiệu suất sinh thái truyền năng lượng qua mỗi bậc dinh dưỡng kế tiếp nhau đều bằng <code>10%</code> (tức từ Tảo → Rận nước là 10%, Rận nước → Cá mương là 10%, Cá mương → Cá quả là 10%). Khi quần thể Tảo lục tích lũy được <code>3600 kg</code> sinh khối tươi làm nguồn thức ăn cho chuỗi này, sinh khối tươi của đàn <b>Cá quả</b> có thể tăng thêm tối đa bao nhiêu kilôgam?</p>`,
          explanationHtml: `<p>• Tổng năng lượng tích lũy ở bậc 1 (Tảo lục): <code>3600 kg × 1000 kcal/kg = 3.6 × 10⁶ kcal</code>.<br/>• Qua 3 bước chuyển bậc dinh dưỡng (<code>1 → 2 → 3 → 4</code>) với hiệu suất <code>10%</code> mỗi bước, năng lượng tích lũy ở bậc 4 (Cá quả) là: <code>3.6 × 10⁶ × (0.10)³ = 3600 kcal</code>.<br/>• Vì mỗi kg Cá quả tương ứng <code>2000 kcal</code> (<code>2.0 kcal/g</code>), khối lượng Cá quả tăng thêm là <code>3600 / 2000 = 1.8 kg</code>! (Cẩn thận bẫy mật độ năng lượng <code>2.0 kcal/g</code> gấp đôi tảo!).</p>`
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'gen',
          topicId: 205,
          subExam: 2,
          sourceTag: 'Chuyên ĐHSP',
          promptHtml: `<p>Khi phân tích một phả hệ bệnh di truyền đơn gen hiếm gặp qua 4 thế hệ lớn, người ta ghi nhận một đặc điểm tuyệt đối: <b>tất cả con trai của mọi người đàn ông mắc bệnh đều hoàn toàn bình thường, nhưng 100% con gái của mọi người đàn ông mắc bệnh (khi lấy vợ bình thường không mang gen) đều biểu hiện bệnh</b>! Quy luật di truyền phù hợp nhất của bệnh này là:</p>`,
          options: [
            { key: 'A', html: 'Gen lặn nằm trên vùng không tương đồng của NST giới tính <code>X</code>' },
            { key: 'B', html: 'Gen trội nằm trên vùng không tương đồng của NST giới tính <code>X</code>' },
            { key: 'C', html: 'Gen nằm trên vùng không tương đồng của NST giới tính <code>Y</code>' },
            { key: 'D', html: 'Gen nằm trong ti thể (di truyền ngoài nhân theo dòng mẹ)' }
          ],
          correctOption: 'B',
          explanationHtml: `<p>Bố mắc bệnh chỉ truyền NST <code>Y</code> cho con trai (nên mọi con trai không bao giờ nhận gen trên <code>X</code> từ bố) và truyền 100% chiếc <code>X</code> mang bệnh cho tất cả con gái; việc 100% con gái nhận 1 chiếc <code>X</code> đó (kết hợp <code>X</code> bình thường của mẹ) đều phát bệnh chứng minh đây là <b>alen trội liên kết NST X</b> (ví dụ bệnh còi xương kháng vitamin D giảm photphat máu)!</p>`
        },
        {
          type: 'tf4',
          points: 1.0,
          domain: 'mol',
          topicId: 202,
          subExam: 2,
          sourceTag: 'SJBO Molecular',
          promptHtml: `<p>Xét chạc ba tái bản ADN ở sinh vật nhân sơ và nhân thực. Xác định tính Đúng/Sai của mỗi mệnh đề sau:</p>`,
          statements: [
            { html: `Vì mọi enzyme ADN polymerase đã biết đều chỉ có thể gắn nucleotide mới vào nhóm <code>3'-OH</code> tự do, nên trên cả mạch dẫn đầu lẫn các đoạn Okazaki của mạch ra chậm, mạch ADN mới đều được kéo dài theo chiều <code>5' → 3'</code>.`, isTrue: true },
            { html: `Mỗi đoạn Okazaki trên mạch ra chậm đều cần một đoạn mồi ARN ngắn do enzyme <i>primase</i> tổng hợp để cung cấp đầu <code>3'-OH</code> khởi đầu.`, isTrue: true },
            { html: `Enzyme <i>ADN ligase</i> có chức năng tháo xoắn và cắt đứt các liên kết hiđro giữa hai mạch đơn phía trước chạc chữ Y.`, isTrue: false },
            { html: `Trên một phân tử ADN vòng vùng nhân của vi khuẩn <i>E. coli</i> có rất nhiều điểm khởi đầu sao chép (<code>ori</code>) hoạt động cùng lúc giống như nhiễm sắc thể nhân thực.`, isTrue: false }
          ],
          explanationHtml: `<p><b>a) Đúng:</b> Bản chất hóa học của phản ứng tấn công ái nhân <code>3'-OH</code> vào <code>α-phosphate</code> của dNTP khóa cứng chiều tổng hợp <code>5' → 3'</code> cho mọi mạch mới.<br/><b>b) Đúng:</b> ADN polymerase không thể tự khởi đầu mạch mới nếu thiếu đầu <code>3'-OH</code> từ mồi ARN của <i>primase</i>.<br/><b>c) Sai:</b> Tháo xoắn tách hai mạch là chức năng của <b><i>helicase</i></b>; còn <i>ADN ligase</i> nối các khe hở liên kết photphođieste giữa các đoạn Okazaki!<br/><b>d) Sai:</b> NST vòng của <i>E. coli</i> chỉ có <b>1 điểm khởi đầu sao chép duy nhất (<code>oriC</code>)</b> tỏa ra 2 chạc ngược chiều.</p>`
        }
      ]
    },

    // ========================================================================
    // BỘ ĐỀ SỐ 5 — CẤP ĐỘ 3 (LỚP 10–11): USABO OPEN & BRITISH BIOLOGY OLYMPIAD
    // ========================================================================
    {
      id: 'bio_exam_05',
      level: 3,
      sourceBadge: 'USABO Open & BBO (Anh)',
      title: 'Đề Thi Số 5 (Cấp 3): Đấu Trường Sinh Học Bắc Mỹ USABO & Anh Quốc BBO',
      description: 'Tích hợp 6 chuyên đề Cấp 3 theo phong cách Campbell Biology, USABO & BBO: động học Michaelis–Menten, Operon Lac F\', bản đồ 3 điểm, thế nước, Bohr O₂–Hb & Logistic.',
      durationMinutes: 60,
      questions: [
        {
          type: 'short',
          points: 1.5,
          domain: 'cell',
          topicId: 301,
          subExam: 1,
          sourceTag: 'USABO Open',
          unit: 'μmol/(L·phút)',
          acceptedAnswers: ['160', '160.0'],
          tolerance: { value: 160, relTol: 0.008, absTol: 0.5 },
          placeholder: 'Nhập tốc độ phản ứng ban đầu v₀...',
          promptHtml: `<p>Một enzyme tuân theo động học đơn cơ chất Michaelis–Menten có tốc độ cực đại <code>Vmax = 200 μmol/(L·phút)</code> và hằng số Michaelis <code>Km = 0.50 mM</code>. Khi bổ sung chất ức chế cạnh tranh thuận nghịch ở nồng độ <code>[I] = 3.0 mM</code> (với hằng số ức chế <code>Ki = 3.0 mM</code>), tính tốc độ phản ứng ban đầu <code>v₀</code> (theo đơn vị μmol/(L·phút)) tại nồng độ cơ chất <code>[S] = 4.0 mM</code>.</p>`,
          explanationHtml: `<p>Hệ số dịch chuyển do chất ức chế cạnh tranh là <code>α = 1 + [I]/K<sub>i</sub> = 1 + 3.0/3.0 = 2</code> ⇒ <code>K<sub>m</sub>' = 2 × 0.50 = 1.00 mM</code> (<code>V<sub>max</sub> = 200</code> giữ nguyên). Tại <code>[S] = 4.0 mM</code> (gấp 4 lần <code>K<sub>m</sub>'</code>): <code>v₀ = (200 × 4.0) / (1.00 + 4.0) = 800 / 5.0 = 160 μmol/(L·phút)</code>.</p>`
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'mol',
          topicId: 302,
          subExam: 1,
          sourceTag: 'USABO Genetics',
          promptHtml: `<p>Xét chủng vi khuẩn <i>E. coli</i> thể lưỡng bội từng phần có kiểu gen <code>Iˢ P⁺ O⁺ Z⁺ Y⁺ / F' I⁺ P⁺ Oᶜ Z⁻ Y⁺</code> nuôi trong môi trường tối thiểu dùng glycerol (không có glucose). Khi chuyển chủng này từ môi trường <b>không có IPTG</b> sang môi trường <b>có IPTG bão hòa</b>, sự biểu hiện của hai enzyme β-galactosidase (<code>Z</code>) và permease (<code>Y</code>) chức năng là:</p>`,
          options: [
            { key: 'A', html: 'Cả β-galactosidase và permease đều chuyển từ không biểu hiện sang biểu hiện mạnh (cảm ứng được).' },
            { key: 'B', html: 'β-galactosidase không bao giờ được tổng hợp ở cả hai môi trường; còn permease được tổng hợp cơ định ở cả hai môi trường.' },
            { key: 'C', html: 'Cả β-galactosidase và permease đều không bao giờ được tổng hợp vì <code>Iˢ</code> trội hoàn toàn khóa cả hai operon.' },
            { key: 'D', html: 'β-galactosidase biểu hiện cơ định, còn permease biểu hiện theo kiểu cảm ứng.' }
          ],
          correctOption: 'B',
          explanationHtml: `<p>Protein siêu ức chế <code>Iˢ</code> không gắn IPTG nên luôn khóa chặt <code>O⁺</code> trên NST chính ở cả hai môi trường (không tạo được <code>Z⁺</code> và <code>Y⁺</code> từ NST chính). Trên plasmid <code>F'</code>, đột biến <code>Oᶜ</code> miễn nhiễm với <code>Iˢ</code> nên phiên mã cơ định cả khi thiếu và có IPTG, nhưng vì <code>F'</code> mang <code>Z⁻ Y⁺</code> nên chỉ tạo được <b>permease cơ định</b> và <b>không bao giờ có β-galactosidase chức năng</b>!</p>`
        },
        {
          type: 'short',
          points: 1.5,
          domain: 'gen',
          topicId: 303,
          subExam: 1,
          sourceTag: 'USABO Open',
          unit: 'cM',
          acceptedAnswers: ['22', '22.0'],
          tolerance: { value: 22, relTol: 0.005, absTol: 0.1 },
          placeholder: 'Nhập khoảng cách bản đồ hai gen ngoài cùng (cM)...',
          promptHtml: `<p>Lai phân tích cá thể dị hợp tử ba cặp gen liên kết <code>(A,a)</code>, <code>(B,b)</code>, <code>(E,e)</code> thu được <code>1000</code> cá thể đời con gồm: <code>394 A B E</code>; <code>396 a b e</code>; <code>68 A b E</code>; <code>72 a B e</code>; <code>31 A B e</code>; <code>29 a b E</code>; <code>5 A b e</code>; <code>5 a B E</code>. Tính khoảng cách bản đồ di truyền cộng gộp (theo đơn vị <code>cM</code>) giữa hai locus nằm ở hai đầu mút ngoài cùng.</p>`,
          explanationHtml: `<p>• Nhóm gốc là <code>ABE / abe</code> (<code>790</code> con); nhóm chéo kép nhỏ nhất là <code>Abe / aBE</code> (<code>5 + 5 = 10</code> con, <code>1.0%</code>). Đối chiếu <code>ABE</code> với <code>Abe</code> thấy <code>A</code> vẫn đi riêng so với <code>be</code> (hay nhìn <code>ABE</code> vs <code>aBE</code>: chỉ có <b><code>A/a</code></b> đổi chỗ so với <code>B</code> và <code>E</code>!) ⇒ Locus <b><code>A</code> nằm ở chính giữa</b> (trật tự <code>B — A — E</code>)!<br/>• Đoạn <code>B–A</code>: <code>(68 + 72 + 10) / 1000 = 15.0% = 15 cM</code>.<br/>• Đoạn <code>A–E</code>: <code>(31 + 29 + 10) / 1000 = 7.0% = 7 cM</code>.<br/>• Khoảng cách bản đồ giữa hai đầu mút <code>B</code> và <code>E</code> là <code>15 + 7 = 22 cM</code>!</p>`
        },
        {
          type: 'tf4',
          points: 1.5,
          domain: 'plant',
          topicId: 304,
          subExam: 3,
          sourceTag: 'USABO Plant Physiology',
          promptHtml: `<p>So sánh đặc điểm giải phẫu và hóa sinh quang hợp giữa ba nhóm thực vật <code>C₃</code> (lúa), <code>C₄</code> (ngô) và <code>CAM</code> (dứa) trong điều kiện ánh sáng mạnh. Xác định tính Đúng/Sai của mỗi mệnh đề sau:</p>`,
          statements: [
            { html: `Cả thực vật <code>C₄</code> và thực vật <code>CAM</code> đều sử dụng enzyme <i>PEP carboxylase</i> cho bước cố định carbon đầu tiên tạo hợp chất 4 carbon (oxaloacetate), sau đó giải phóng lại <code>CO₂</code> cung cấp cho chu trình Calvin.`, isTrue: true },
            { html: `Ở thực vật <code>C₄</code>, hai giai đoạn cố định <code>CO₂</code> sơ cấp và chu trình Calvin diễn ra trong cùng một loại tế bào mô giậu nhưng tách biệt nhau về thời gian (ban đêm và ban ngày).`, isTrue: false },
            { html: `Ở thực vật <code>CAM</code>, độ <code>pH</code> của dịch không bào tế bào thịt lá giảm xuống mức axit nhất vào cuối ban đêm (sáng sớm) do sự tích lũy axit malic, và tăng dần lên vào cuối buổi chiều.`, isTrue: true },
            { html: `Enzyme <i>PEP carboxylase</i> có ái lực rất cao với cả <code>O₂</code> lẫn <code>CO₂</code>, nên ở thực vật <code>C₄</code> hô hấp sáng diễn ra mạnh gấp đôi thực vật <code>C₃</code>.`, isTrue: false }
          ],
          explanationHtml: `<p><b>a) Đúng:</b> Cả <code>C₄</code> và <code>CAM</code> đều cố định sơ cấp qua <code>PEP + HCO₃⁻ → OAA</code> rồi khử cacboxyl bơm <code>CO₂</code> cho Rubisco.<br/><b>b) Sai:</b> Tách theo thời gian đêm – ngày trong cùng tế bào là đặc trưng của <b><code>CAM</code></b>; còn <b><code>C₄</code></b> tách theo <b>không gian</b> giữa tế bào mô giậu và tế bào bao bó mạch (giải phẫu Kranz) ngay trong ban ngày!<br/><b>c) Đúng:</b> Khí khổng cây CAM mở ban đêm cố định <code>CO₂</code> tích trữ dạng axit malic trong không bào.<br/><b>d) Sai:</b> <i>PEP carboxylase</i> hoàn toàn <b>không có hoạt tính gắn <code>O₂</code></b>, giúp cây <code>C₄</code> triệt tiêu gần như hoàn toàn hô hấp sáng!</p>`
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'anim',
          topicId: 305,
          subExam: 2,
          sourceTag: 'USABO Animal Physiology',
          promptHtml: `<p>Khi một nhà leo núi chuyển từ vùng đồng bằng lên trại căn cứ Himalaya ở độ cao <code>4500 m</code> (nơi phân áp <code>O₂</code> khí quyển thấp) và thích nghi sau vài ngày, nồng độ chất <code>2,3-bisphosphoglycerate (2,3-BPG)</code> bên trong hồng cầu tăng cao. Sự tăng <code>2,3-BPG</code> này tác động thế nào lên đường cong phân ly <code>O₂–Hemoglobin</code>?</p>`,
          options: [
            { key: 'A', html: 'Làm giảm <code>P₅₀</code> (dịch đường cong sang trái) để giữ chặt không cho <code>O₂</code> rời khỏi hồng cầu tại mô.' },
            { key: 'B', html: 'Làm tăng <code>P₅₀</code> (dịch đường cong sang phải) nhờ bền hóa cấu hình T của HbA, giúp tăng hiệu quả nhả <code>O₂</code> cho các mô ở vùng cao.' },
            { key: 'C', html: 'Phá vỡ cấu trúc bậc 4 biến Hemoglobin tứ phân tử thành 4 đơn phân giống Myoglobin (<code>n = 1</code>).' },
            { key: 'D', html: 'Làm tăng gấp đôi hệ số gắn oxy tối đa từ <code>1.34 mL O₂/g Hb</code> lên <code>2.68 mL O₂/g Hb</code>.' }
          ],
          correctOption: 'B',
          explanationHtml: `<p>Phân tử <code>2,3-BPG</code> tích điện âm cao gắn vừa khít vào hốc trung tâm tích điện dương của tứ phân tử deoxyhemoglobin (cấu hình <b>T</b>), làm giảm ái lực gắn oxy (<b>tăng <code>P₅₀</code>, dịch đường cong sang phải</b>), từ đó thúc đẩy nhả một tỉ lệ <code>O₂</code> lớn hơn cho mô não và cơ khi chênh lệch phân áp giảm ở độ cao lớn.</p>`
        },
        {
          type: 'short',
          points: 1.5,
          domain: 'eco',
          topicId: 306,
          subExam: 2,
          sourceTag: 'British Biology Olympiad (BBO)',
          unit: 'cá thể',
          acceptedAnswers: ['640'],
          tolerance: { value: 640, relTol: 0.005, absTol: 0.5 },
          placeholder: 'Nhập kích thước quần thể ước lượng N...',
          promptHtml: `<p>Trong khảo sát quần thể bọ cánh cứng ở một khu bảo tồn kín bằng phương pháp bắt – đánh dấu – thả lại Lincoln–Petersen: Đợt 1 bắt và chấm sơn <code>M = 100</code> con rồi thả lại. Biết lớp sơn đánh dấu bị tróc mất ở đúng <code>20%</code> số cá thể trước khi tiến hành bắt đợt 2 (việc chấm sơn không ảnh hưởng tỉ lệ sống hay khả năng bị bắt). Đợt 2 bắt ngẫu nhiên <code>C = 120</code> con thì đếm được <code>R = 15</code> con còn dấu sơn. Tính kích thước ước lượng thực <code>N</code> của quần thể bọ cánh cứng.</p>`,
          explanationHtml: `<p>Số bọ cánh cứng thực sự còn mang dấu sơn trong quần thể ở thời điểm bắt đợt 2 là <code>M' = 100 × (1 − 0.20) = 80</code> cá thể. Áp dụng công thức Lincoln–Petersen đã hiệu chỉnh: <code>N = (M' × C) / R = (80 × 120) / 15 = 80 × 8 = 640 cá thể</code>.</p>`
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'cell',
          topicId: 301,
          subExam: 3,
          sourceTag: 'BBO Biochemistry',
          promptHtml: `<p>Khi thêm một chất ức chế thuận nghịch <code>Y</code> vào phản ứng enzyme tuân theo động học Michaelis–Menten, người ta quan sát thấy trên đồ thị nghịch đảo kép Lineweaver–Burk (<code>1/v₀</code> theo <code>1/[S]</code>) đường thẳng mới <b>song song</b> hoàn toàn với đường thẳng đối chứng không có chất ức chế (cả <code>Vmax</code> biểu kiến lẫn <code>Km</code> biểu kiến đều giảm đi cùng một tỉ lệ như nhau). Chất <code>Y</code> thuộc nhóm chất ức chế nào?</p>`,
          options: [
            { key: 'A', html: 'Chất ức chế cạnh tranh (chỉ gắn vào enzyme tự do <code>E</code>)' },
            { key: 'B', html: 'Chất ức chế không cạnh tranh thuần túy (gắn với ái lực ngang nhau vào <code>E</code> và <code>ES</code>)' },
            { key: 'C', html: 'Chất ức chế phi cạnh tranh (<i>uncompetitive</i> — chỉ gắn đặc hiệu vào phức hệ <code>ES</code> sau khi cơ chất đã gắn)' },
            { key: 'D', html: 'Chất hoạt hóa dị lập thể làm tăng ái lực enzyme' }
          ],
          correctOption: 'C',
          explanationHtml: `<p>Trong <b>ức chế phi cạnh tranh (uncompetitive inhibition)</b>, chất ức chế chỉ gắn vào phức <code>ES</code> tạo <code>ESI</code> bất hoạt: điều này vừa làm giảm <code>V<sub>max</sub>' = V<sub>max</sub> / α'</code> vừa kéo cân bằng <code>E + S ⇌ ES</code> sang phải làm <code>K<sub>m</sub>' = K<sub>m</sub> / α'</code> giảm cùng hệ số <code>α'</code> ⇒ Độ dốc <code>K<sub>m</sub>'/V<sub>max</sub>' = K<sub>m</sub>/V<sub>max</sub></code> giữ nguyên không đổi nên hai đường Lineweaver–Burk song song!</p>`
        },
        {
          type: 'tf4',
          points: 1.0,
          domain: 'eco',
          topicId: 306,
          subExam: 1,
          sourceTag: 'BBO Quantitative Ecology',
          promptHtml: `<p>Xét một quần thể sinh vật tăng trưởng theo mô hình Logistic chuẩn <code>dN/dt = r × N × (1 − N/K)</code> với <code>r = 0.50 /năm</code> và sức chứa môi trường <code>K = 1600 cá thể</code>. Xác định tính Đúng/Sai của mỗi nhận định sau:</p>`,
          statements: [
            { html: `Tốc độ tăng trưởng của toàn quần thể (<code>dN/dt</code>) đạt giá trị lớn nhất khi kích thước quần thể tiến sát tới sức chứa <code>N = K = 1600 cá thể</code>.`, isTrue: false },
            { html: `Tốc độ tăng trưởng bình quân trên mỗi cá thể <code>(1/N) × (dN/dt)</code> giảm tuyến tính khi <code>N</code> tăng từ <code>0</code> đến <code>1600</code>.`, isTrue: true },
            { html: `Sản lượng khai thác bền vững tối đa hằng năm (<code>MSY</code>) của quần thể này là <code>200 cá thể/năm</code>, đạt được khi duy trì đàn ở mức <code>800 cá thể</code>.`, isTrue: true },
            { html: `Nếu ở một thời điểm quần thể có <code>N = 1800 cá thể</code> (vượt quá <code>K</code> do nhập cư đột ngột), tốc độ biến thiên <code>dN/dt</code> mang giá trị âm làm kích thước quần thể giảm dần trở về <code>1600</code>.`, isTrue: true }
          ],
          explanationHtml: `<p><b>a) Sai:</b> Tại <code>N = K</code>, thừa số <code>(1 − K/K) = 0</code> nên <code>dN/dt = 0</code>; cực đại đạt tại <code>N = K/2 = 800</code>!<br/><b>b) Đúng:</b> <code>(1/N)(dN/dt) = r − (r/K)N</code> là hàm bậc nhất giảm tuyến tính.<br/><b>c) Đúng:</b> <code>MSY = rK / 4 = (0.50 × 1600) / 4 = 200 cá thể/năm</code> tại <code>N = K/2 = 800</code>.<br/><b>d) Đúng:</b> Khi <code>N = 1800 &gt; 1600</code>, <code>1 − N/K = −1/8 &lt; 0 ⇒ dN/dt &lt; 0</code> kéo quần thể tụt về điểm cân bằng bền <code>K</code>.</p>`
        }
      ]
    },

    // ========================================================================
    // BỘ ĐỀ SỐ 6 — CẤP ĐỘ 3 (LỚP 10–11): OLYMPIC 30/4 & DUYÊN HẢI BẮC BỘ
    // ========================================================================
    {
      id: 'bio_exam_06',
      level: 3,
      sourceBadge: 'Olympic 30/4 & Duyên Hải Bắc Bộ',
      title: 'Đề Thi Số 6 (Cấp 3): Tuyển Chọn Chuyên THPT Olympic 30/4 & Duyên Hải',
      description: 'Rèn luyện bản lĩnh lập luận cơ chế sinh lý và di truyền định lượng sâu của khối THPT Chuyên Việt Nam: thế nước, điện thế màng, hoán vị 2 giới, Operon và bảng sống.',
      durationMinutes: 60,
      questions: [
        {
          type: 'short',
          points: 1.5,
          domain: 'plant',
          topicId: 304,
          subExam: 2,
          sourceTag: 'Olympic 30/4',
          unit: 'MPa',
          acceptedAnswers: ['0.35', '0.352', '0.3521'],
          tolerance: { value: 0.3521, relTol: 0.015, absTol: 0.006 },
          placeholder: 'Nhập áp suất trương Ψp khi cân bằng (MPa)...',
          promptHtml: `<p>Thả một mảnh mô thực vật có thế thẩm thấu dịch bào <code>Ψs = −1.10 MPa</code> (coi không đổi do thành tế bào cứng) vào cốc chứa dung dịch muối <code>NaCl</code> nồng độ <code>C = 0.15 M</code> ở nhiệt độ <code>T = 27 °C</code> (<code>300 K</code>) đặt thoáng ngoài khí quyển. Biết ở nồng độ này <code>NaCl</code> phân ly hoàn toàn thành 2 ion (<code>i = 2</code>), màng sinh chất không thấm <code>NaCl</code> và hằng số khí <code>R = 0.00831 L·MPa/(mol·K)</code>. Tính <b>áp suất trương nước</b> <code>Ψp</code> của tế bào khi đạt cân bằng thế nước với dung dịch (theo đơn vị MPa, làm tròn đến 2 chữ số thập phân).</p>`,
          explanationHtml: `<p>Thế nước của dung dịch <code>NaCl 0.15 M</code> bên ngoài là: <code>Ψ<sub>dd</sub> = −iCRT = −2 × 0.15 × 0.00831 × 300 = −0.7479 MPa</code>. Khi cân bằng thế nước (<code>Ψ<sub>tb</sub> = Ψ<sub>dd</sub></code>): <code>−1.10 + Ψ<sub>p</sub> = −0.7479 ⇒ Ψ<sub>p</sub> = +0.3521 MPa ≈ 0.35 MPa</code>.</p>`
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'anim',
          topicId: 305,
          subExam: 1,
          sourceTag: 'Duyên Hải Bắc Bộ',
          promptHtml: `<p>Độc tố <b>Tetrodotoxin (TTX)</b> trong gan và buồng trứng cá nóc là chất độc thần kinh cực mạnh gắn đặc hiệu bít kín lỗ kênh <code>Na⁺</code> đóng mở theo điện thế trên màng sợi trục nơron, nhưng không ảnh hưởng đến các kênh rò <code>K⁺</code> và bơm <code>Na⁺/K⁺-ATPase</code>. Nếu ngâm một sợi trục thần kinh vào dung dịch chứa TTX nồng độ bão hòa rồi kích thích điện vượt ngưỡng, hiện tượng nào sẽ xảy ra?</p>`,
          options: [
            { key: 'A', html: 'Điện thế nghỉ ban đầu sụt ngay về <code>0 mV</code> ngay cả trước khi kích thích điện.' },
            { key: 'B', html: 'Điện thế nghỉ gần như giữ nguyên quanh <code>−70 mV</code>, nhưng khi kích thích màng không thể phát sinh pha khử cực đảo cực của điện thế hoạt động.' },
            { key: 'C', html: 'Điện thế hoạt động vẫn vọt lên đỉnh <code>+45 mV</code> nhưng bị kẹt mãi ở đỉnh không tái phân cực được.' },
            { key: 'D', html: 'Tốc độ dẫn truyền xung thần kinh tăng gấp đôi do giảm rò rỉ ion qua màng.' }
          ],
          correctOption: 'B',
          explanationHtml: `<p>Điện thế nghỉ (<code>~−70 mV</code>) chủ yếu do kênh rò <code>K⁺</code> và bơm <code>Na⁺/K⁺</code> duy trì nên ít bị ảnh hưởng bởi TTX; tuy nhiên vòng phản hồi dương mở ồ ạt kênh <code>Na⁺</code> theo điện thế bị TTX khóa đứng hoàn toàn, làm nơron mất khả năng phát sinh và dẫn truyền điện thế hoạt động (gây liệt cơ hô hấp!).</p>`
        },
        {
          type: 'short',
          points: 1.5,
          domain: 'gen',
          topicId: 303,
          subExam: 4,
          sourceTag: 'Olympic 30/4',
          unit: '%',
          acceptedAnswers: ['54', '54.0'],
          tolerance: { value: 54, relTol: 0.005, absTol: 0.1 },
          placeholder: 'Nhập tỉ lệ % kiểu hình A-B- ở đời con...',
          promptHtml: `<p>Ở ruồi giấm (<i>Drosophila melanogaster</i>), cho ruồi cái dị hợp tử chéo <code>Ab / aB</code> (có tần số hoán vị gen giữa hai locus A và B là <code>f = 16%</code>) giao phối với ruồi đực dị hợp tử đều <code>AB / ab</code> (biết ở ruồi giấm đực <b>hoàn toàn không xảy ra hoán vị gen</b>). Tính tỉ lệ phần trăm (<code>%</code>) cá thể đời con thu được mang kiểu hình trội về cả hai tính trạng (<code>A-B-</code>).</p>`,
          explanationHtml: `<p>• Ruồi cái dị hợp chéo <code>Ab / aB</code> hoán vị với tần số <code>f = 16%</code> tạo giao tử hoán vị <code>AB = ab = f / 2 = 8% = 0.08</code> (và giao tử liên kết <code>Ab = aB = 0.42</code>).<br/>• Ruồi đực <code>AB / ab</code> không có trao đổi chéo nên tạo 2 loại tinh trùng <code>50% AB : 50% ab</code>.<br/>• Tỉ lệ hợp tử đồng hợp lặn <code>ab / ab</code> ở đời con là <code>0.08 × 0.50 = 0.04 = 4%</code>. Theo hệ thức vàng P dị hợp hai cặp gen <code>(A-B-) − (aabb) = 50%</code> (hoặc cộng trực tiếp <code>0.50 AB<sub>đực</sub> × 1.00 + 0.50 ab<sub>đực</sub> × 0.08 AB<sub>cái</sub></code>), tỉ lệ kiểu hình trội hai tính trạng là <code>A-B- = 50% + 4% = 54%</code>.</p>`
        },
        {
          type: 'tf4',
          points: 1.5,
          domain: 'mol',
          topicId: 302,
          subExam: 3,
          sourceTag: 'Duyên Hải Bắc Bộ',
          promptHtml: `<p>Nuôi vi khuẩn <i>E. coli</i> kiểu dại trong bình nuôi cấy chứa hỗn hợp hai nguồn đường gồm một lượng hạn chế <b>D-glucose</b> và một lượng dư <b>lactose</b>, người ta thu được đường cong sinh trưởng kép (<i>diauxic growth</i>) gồm pha tăng trưởng 1, một pha dừng ngắn ở giữa, rồi đến pha tăng trưởng 2. Xác định tính Đúng/Sai của mỗi nhận định sau:</p>`,
          statements: [
            { html: `Trong pha tăng trưởng 1, vi khuẩn ưu tiên tiêu thụ D-glucose; sự vận chuyển tích cực glucose làm nồng độ <code>cAMP</code> nội bào giữ ở mức rất thấp nên Operon Lac hầu như chưa được phiên mã mạnh dù có mặt lactose.`, isTrue: true },
            { html: `Ở pha dừng ngắn giữa hai pha tăng trưởng, glucose vừa cạn kiệt làm nồng độ <code>cAMP</code> tăng vọt tạo phức <code>cAMP–CAP</code>, đồng thời allolactose bất hoạt <code>LacI</code> giúp vi khuẩn tổng hợp bộ enzyme phân giải lactose.`, isTrue: true },
            { html: `Nếu dùng chủng đột biến mất chức năng gen <code>lacI⁻</code> nuôi trong cùng hỗn hợp glucose + lactose này thì Operon Lac sẽ được phiên mã ở mức tối đa 100% ngay từ đầu pha 1 bất chấp sự có mặt của glucose.`, isTrue: false },
            { html: `Enzyme <i>galactoside permease</i> (sản phẩm của gen <code>lacY</code>) nằm trên màng sinh chất có vai trò đồng vận chuyển lactose cùng proton <code>H⁺</code> đi vào tế bào.`, isTrue: true }
          ],
          explanationHtml: `<p><b>a) Đúng:</b> Đó là cơ chế ức chế dị hóa (<i>catabolite repression</i>) giúp vi khuẩn không lãng phí năng lượng tổng hợp enzyme phụ khi đang có nguồn đường tối ưu glucose.<br/><b>b) Đúng:</b> Pha trễ ngắn chính là thời gian cần để phiên mã – dịch mã bộ enzyme <code>LacZ, LacY, LacA</code>.<br/><b>c) Sai:</b> Dù <code>lacI⁻</code> mở vùng <code>O</code>, nhưng khi còn glucose thì nồng độ <code>cAMP</code> thấp khiến không có phức <code>cAMP–CAP</code> kích hoạt promoter <code>P</code>, nên phiên mã chỉ rỉ rả ở mức nền ~5% chứ không thể đạt tối đa 100%!<br/><b>d) Đúng:</b> <code>LacY</code> là chất đồng vận chuyển thứ cấp <code>Lactose/H⁺ symporter</code>.</p>`
        },
        {
          type: 'short',
          points: 1.5,
          domain: 'eco',
          topicId: 306,
          subExam: 4,
          sourceTag: 'Olympic 30/4',
          unit: '',
          acceptedAnswers: ['1.7', '1.70'],
          tolerance: { value: 1.7, relTol: 0.008, absTol: 0.02 },
          placeholder: 'Nhập hệ số sinh sản ròng R₀...',
          promptHtml: `<p>Theo dõi bảng sống một đoàn hệ <code>500</code> cá thể cái mới sinh (<code>x = 0</code>) của một loài động vật gặm nhấm ngắn ngày qua các năm tuổi: Năm <code>x = 0</code> có <code>500</code> con (<code>m₀ = 0</code>); Năm <code>x = 1</code> còn sống <code>300</code> con (sinh trung bình <code>m₁ = 1.5</code> con cái/mẹ); Năm <code>x = 2</code> còn sống <code>100</code> con (sinh trung bình <code>m₂ = 4.0</code> con cái/mẹ); sang Năm <code>x = 3</code> toàn bộ đều chết (<code>N₃ = 0</code>). Tính <b>hệ số sinh sản ròng</b> <code>R₀ = Σ (lₓ × mₓ)</code> của đoàn hệ này.</p>`,
          explanationHtml: `<p>Tính tỉ lệ sống sót tích lũy <code>lₓ = Nₓ / 500</code>:<br/>• <code>x = 0</code>: <code>l₀ = 1.00, m₀ = 0 ⇒ l₀m₀ = 0</code>.<br/>• <code>x = 1</code>: <code>l₁ = 300 / 500 = 0.60, m₁ = 1.5 ⇒ l₁m₁ = 0.90</code>.<br/>• <code>x = 2</code>: <code>l₂ = 100 / 500 = 0.20, m₂ = 4.0 ⇒ l₂m₂ = 0.80</code>.<br/>Hệ số sinh sản ròng: <code>R₀ = 0 + 0.90 + 0.80 = 1.70</code>.</p>`
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'plant',
          topicId: 304,
          subExam: 1,
          sourceTag: 'Duyên Hải Bắc Bộ',
          promptHtml: `<p>Trong mạch gỗ (xylem) của thân cây gỗ cao đang thoát hơi nước mạnh vào buổi trưa nắng gắt, thành phần thế áp suất <code>Ψp</code> và thế chất tan <code>Ψs</code> của dịch mạch gỗ có đặc điểm nào sau đây?</p>`,
          options: [
            { key: 'A', html: '<code>Ψp</code> dương rất lớn (<code>+1.5 MPa</code>) đẩy nước từ rễ lên ngọn và <code>Ψs</code> rất âm (<code>−2.0 MPa</code>).' },
            { key: 'B', html: '<code>Ψp</code> mang giá trị <b>âm</b> (lực căng hút do thoát hơi nước kéo cột nước, VD <code>−1.2 MPa</code>) còn dịch mạch gỗ rất loãng nên <code>Ψs</code> gần bằng <code>0</code> (VD <code>−0.05 MPa</code>).' },
            { key: 'C', html: 'Cả <code>Ψp</code> và <code>Ψs</code> trong ống mạch gỗ đều bằng <code>0 MPa</code> vì tế bào mạch gỗ là tế bào chết.' },
            { key: 'D', html: '<code>Ψp</code> luôn bằng không còn nước chỉ dâng lên nhờ áp suất thẩm thấu rất cao trong lòng mạch gỗ.' }
          ],
          correctOption: 'B',
          explanationHtml: `<p>Theo thuyết <b>Căng – Gắn kết (Cohesion–Tension)</b> của Dixon–Joly, sự bốc hơi nước ở vách tế bào nhu mô lá tạo sức căng bề mặt kéo cột nước liên tục trong ống mạch gỗ chịu <b>áp suất thủy tĩnh âm (<code>Ψ<sub>p</sub> &lt; 0</code>, trạng thái chịu kéo căng)</b>, trong khi dịch mạch gỗ gần như là nước khoáng rất loãng (<code>Ψ<sub>s</sub> ≈ −0.02</code> đến <code>−0.05 MPa</code>).</p>`
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'cell',
          topicId: 301,
          subExam: 4,
          sourceTag: 'Olympic 30/4',
          promptHtml: `<p>Một tế bào gan sử dụng cùng một cơ chất <i>glucose-6-phosphate</i> tại điểm ngã ba chuyển hóa cho hai enzyme khác nhau là <code>E₁</code> (có <code>Km₁ = 0.05 mM</code>) và <code>E₂</code> (có <code>Km₂ = 5.0 mM</code>), biết hai enzyme có cùng mức <code>Vmax</code> trong tế bào. Khi nồng độ glucose-6-phosphate nội bào ở mức sinh lý thấp <code>0.10 mM</code>, khẳng định nào sau đây đúng?</p>`,
          options: [
            { key: 'A', html: 'Tốc độ chuyển hóa qua <code>E₂</code> nhanh gấp 100 lần qua <code>E₁</code>.' },
            { key: 'B', html: 'Enzyme <code>E₁</code> hoạt động ở mức <code>2/3 Vmax</code> (chiếm ưu thế tuyệt đối), trong khi <code>E₂</code> mới chỉ đạt chưa tới <code>2% Vmax</code>.' },
            { key: 'C', html: 'Cả hai enzyme đều đã bão hòa đạt <code>100% Vmax</code>.' },
            { key: 'D', html: 'Enzyme có <code>Km</code> lớn hơn (<code>E₂</code>) luôn có ái lực gắn cơ chất mạnh hơn ở nồng độ thấp.' }
          ],
          correctOption: 'B',
          explanationHtml: `<p>Tại <code>[S] = 0.10 mM</code>: với <code>E₁ (K<sub>m1</sub> = 0.05 mM)</code> ta có <code>[S] = 2 K<sub>m1</sub> ⇒ v₁ = (2/3) V<sub>max</sub> ≈ 66.7% V<sub>max</sub></code>; ngược lại với <code>E₂ (K<sub>m2</sub> = 5.0 mM)</code> ta có <code>v₂ = 0.10 / (5.10) V<sub>max</sub> ≈ 1.96% V<sub>max</sub></code>. Sự khác biệt <code>K<sub>m</sub></code> chính là cách cơ thể phân luồng glucose giữa <i>hexokinase</i> ở mô ngoại vi (<code>K<sub>m</sub> ≈ 0.1 mM</code>) và <i>glucokinase</i> dự trữ ở gan/tụy (<code>K<sub>m</sub> ≈ 10 mM</code>)!</p>`
        },
        {
          type: 'tf4',
          points: 1.0,
          domain: 'anim',
          topicId: 305,
          subExam: 3,
          sourceTag: 'Chuyên Sinh THPT',
          promptHtml: `<p>Xét quá trình truyền tin qua một <b>synap hóa học</b> dùng chất dẫn truyền thần kinh kích thích <i>acetylcholine (ACh)</i> tại bản vận động cơ xương. Xác định tính Đúng/Sai của mỗi mệnh đề sau:</p>`,
          statements: [
            { html: `Khi xung điện thế hoạt động lan tới chùy synap, sự khử cực màng trước synap làm mở các kênh <code>Ca²⁺</code> đóng mở theo điện thế khiến dòng <code>Ca²⁺</code> tràn vào chùy kích hoạt xuất bào các túi chứa <code>ACh</code>.`, isTrue: true },
            { html: `Các phân tử <code>ACh</code> đi xuyên qua kênh màng vào sâu bên trong bào tương sợi cơ rồi mới gắn vào thụ thể nội bào trong nhân tế bào cơ.`, isTrue: false },
            { html: `Nếu bị nhiễm chất độc ức chế không thuận nghịch enzyme <i>acetylcholinesterase</i> (như thuốc trừ sâu lân hữu cơ), <code>ACh</code> không bị phân giải tích tụ mãi ở khe synap gây co cứng/co giật cơ liên tục.`, isTrue: true },
            { html: `Sự truyền tin qua synap hóa học có tính chất hai chiều đối xứng hoàn toàn: xung từ màng sợi cơ cũng có thể phóng ngược trở lại chùy synap của nơron vận động.`, isTrue: false }
          ],
          explanationHtml: `<p><b>a) Đúng:</b> Dòng <code>Ca²⁺</code> đi vào gắn protein cảm biến <i>synaptotagmin</i> kích hoạt phức SNARE dung hợp túi synap.<br/><b>b) Sai:</b> Thụ thể nicotinic của <code>ACh</code> là <b>kênh ion đóng mở theo phối tử nằm ngay trên màng sau synap</b> (mở cho <code>Na⁺</code> tràn vào gây khử cực); <code>ACh</code> không đi vào nhân!<br/><b>c) Đúng:</b> Khóa <i>acetylcholinesterase</i> ngăn phân giải <code>ACh → choline + acetate</code>.<br/><b>d) Sai:</b> Synap hóa học chỉ truyền tin <b>một chiều duy nhất</b> vì túi chất dẫn truyền chỉ có ở chùy trước và thụ thể chỉ tập trung ở màng sau.</p>`
        }
      ]
    },

    // ========================================================================
    // BỘ ĐỀ SỐ 7 — CẤP ĐỘ 4 (LỚP 11–12): ĐỀ CHỌN HSG QUỐC GIA SINH HỌC (VBO)
    // ========================================================================
    {
      id: 'bio_exam_07',
      level: 4,
      sourceBadge: 'HSG Quốc Gia VBO',
      title: 'Đề Thi Số 7 (Cấp 4): Kỳ Thi Chọn Học Sinh Giỏi Quốc Gia Sinh Học (VBO)',
      description: 'Mô phỏng trọn vẹn độ sâu phân tích số liệu của kỳ thi HSG Quốc gia VBO: Hóa thẩm ti thể, PCR – Bản đồ cắt ADN, Quần thể chọn lọc, Thanh thải thận & Phả hệ Bayes.',
      durationMinutes: 75,
      questions: [
        {
          type: 'short',
          points: 1.5,
          domain: 'anim',
          topicId: 404,
          subExam: 1,
          sourceTag: 'VBO Sinh Lý Động Vật',
          unit: 'mL/phút',
          acceptedAnswers: ['1100', '1100.0'],
          tolerance: { value: 1100, relTol: 0.005, absTol: 2.0 },
          placeholder: 'Nhập lưu lượng máu toàn phần qua thận RBF...',
          promptHtml: `<p>Đo hệ số thanh thải ở một tình nguyện viên khỏe mạnh có tỉ lệ thể tích hồng cầu <code>Hct = 45%</code> (<code>0.45</code>) và lưu lượng nước tiểu <code>V = 2.0 mL/phút</code>: nồng độ PAH trong huyết tương động mạch là <code>P(PAH) = 0.020 mg/mL</code> và trong nước tiểu là <code>U(PAH) = 6.05 mg/mL</code> (giả sử thận trích xuất thanh thải <code>100%</code> lượng PAH đi qua huyết tương thận trong một vòng tuần hoàn). Tính <b>lưu lượng máu toàn phần qua hai thận</b> <code>RBF</code> (theo đơn vị mL/phút).</p>`,
          explanationHtml: `<p>• Lưu lượng huyết tương qua thận: <code>ERPF = C<sub>PAH</sub> = (U<sub>PAH</sub> × V) / P<sub>PAH</sub> = (6.05 × 2.0) / 0.020 = 12.10 / 0.020 = 605 mL/phút</code>.<br/>• Với <code>Hct = 0.45</code>, huyết tương chiếm <code>1 − 0.45 = 0.55</code> thể tích máu toàn phần ⇒ <code>RBF = 605 / 0.55 = 1100 mL/phút</code>.</p>`
        },
        {
          type: 'short',
          points: 1.5,
          domain: 'mol',
          topicId: 402,
          subExam: 1,
          sourceTag: 'VBO Sinh Học Phân Tử',
          unit: 'phân tử',
          acceptedAnswers: ['1976'],
          tolerance: { value: 1976, relTol: 0.001, absTol: 0.5 },
          placeholder: 'Nhập số phân tử ADN mạch đôi đúng kích thước đích...',
          promptHtml: `<p>Bắt đầu phản ứng PCR từ <code>4</code> phân tử ADN hệ gen mạch đôi sợi rất dài (mỗi phân tử chứa 1 vùng đích dài <code>500 bp</code> nằm giữa hai vị trí bắt cặp mồi). Với hiệu suất nhân bản <code>100%</code> mỗi chu kỳ, ngay sau khi hoàn tất chu kỳ thứ <code>9</code>, trong ống phản ứng có bao nhiêu phân tử ADN mạch đôi dài <b>đúng bằng 500 bp</b>?</p>`,
          explanationHtml: `<p>Từ mỗi phân tử ADN hệ gen sợi dài ban đầu, sau <code>n = 9</code> chu kỳ có tổng cộng <code>2⁹ = 512</code> phân tử mạch đôi, trong đó có <code>2n = 18</code> phân tử mang một mạch dài vượt quá vùng đích (2 mạch gốc ban đầu + 16 mạch trung gian dài một đầu). Nhân với <code>N₀ = 4</code> phân tử khuôn ban đầu: <code>N = 4 × (2⁹ − 2 × 9) = 4 × (512 − 18) = 4 × 494 = 1976 phân tử</code>.</p>`
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'cell',
          topicId: 401,
          subExam: 3,
          sourceTag: 'VBO Hóa Sinh Tế Bào',
          promptHtml: `<p>Trong thí nghiệm nuôi ti thể tách rời có dư cơ chất NADH và <code>O₂</code>, ban đầu bổ sung dư <code>ADP + Pi</code> thì cả tốc độ tiêu thụ <code>O₂</code> lẫn tốc độ tổng hợp <code>ATP</code> đều cao. Nếu nhỏ tiếp một lượng nhỏ <b>chất tháo ghép 2,4-dinitrophenol (DNP)</b> vào dịch huyền phù ti thể đó, cặp biến đổi nào sau đây sẽ xảy ra ngay lập tức?</p>`,
          options: [
            { key: 'A', html: 'Tốc độ tiêu thụ <code>O₂</code> giảm về 0 và tốc độ tổng hợp <code>ATP</code> giảm về 0.' },
            { key: 'B', html: 'Tốc độ tiêu thụ <code>O₂</code> tăng vọt lên mức cực đại, sự tổng hợp <code>ATP</code> tại <code>F₀F₁</code> sụt giảm mạnh và nhiệt lượng tỏa ra tăng vọt.' },
            { key: 'C', html: 'Tốc độ tiêu thụ <code>O₂</code> không đổi còn hiệu suất tổng hợp <code>ATP</code> tăng gấp đôi.' },
            { key: 'D', html: 'Độ chênh lệch <code>ΔpH</code> xuyên màng trong ti thể tăng gấp ba lần bình thường.' }
          ],
          correctOption: 'B',
          explanationHtml: `<p><code>2,4-DNP</code> là axit yếu ưa lipid mang proton <code>H⁺</code> khuếch tán tự do qua lớp kép lipid của màng trong ti thể, xóa sổ lực vận động proton <code>PMF</code> (làm ngừng quay <code>ATP synthase</code> và tỏa toàn bộ năng lượng thành nhiệt), đồng thời giải phóng hoàn toàn chuỗi truyền electron khỏi áp lực ngược khiến tiêu thụ <code>O₂</code> vọt lên cực đại!</p>`
        },
        {
          type: 'short',
          points: 1.5,
          domain: 'gen',
          topicId: 403,
          subExam: 3,
          sourceTag: 'VBO Tiến Hóa Quần Thể',
          unit: 'thế hệ',
          acceptedAnswers: ['15'],
          tolerance: { value: 15, relTol: 0.001, absTol: 0.1 },
          placeholder: 'Nhập số thế hệ chọn lọc n...',
          promptHtml: `<p>Một quần thể ngẫu phối lớn ở thế hệ xuất phát <code>F₀</code> có tần số alen lặn <code>a</code> trên NST thường là <code>q₀ = 0.20</code>. Nếu chọn lọc tự nhiên đào thải hoàn toàn <code>100%</code> các cá thể đồng hợp lặn <code>aa</code> trước tuổi sinh sản ở mọi thế hệ (<code>W(aa) = 0, W(AA) = W(Aa) = 1</code>), cần trải qua bao nhiêu thế hệ chọn lọc liên tiếp <code>n</code> để tần số alen lặn <code>a</code> giảm xuống còn <code>qₙ = 0.05</code>?</p>`,
          explanationHtml: `<p>Theo phương trình tuyến tính nghịch đảo cho chọn lọc chống alen lặn gây chết hoàn toàn (<code>s = 1</code>): <code>1/qₙ = 1/q₀ + n ⇒ n = 1/0.05 − 1/0.20 = 20 − 5 = 15 thế hệ</code>.</p>`
        },
        {
          type: 'tf4',
          points: 1.5,
          domain: 'anim',
          topicId: 404,
          subExam: 4,
          sourceTag: 'VBO Sinh Lý Nội Tiết',
          promptHtml: `<p>Xét trục nội tiết điều hòa vỏ thượng thận ở người: <code>Vùng dưới đồi (CRH) → Thùy trước tuyến yên (ACTH) → Vỏ thượng thận (Cortisol)</code> (biết <code>ACTH</code> được cắt ra từ tiền chất polypeptide <i>POMC</i> cùng với hormone kích thích tế bào hắc tố <i>α-MSH</i> gây sạm da khi <code>ACTH</code> tăng rất cao). Xác định tính Đúng/Sai của mỗi mệnh đề lâm sàng sau:</p>`,
          statements: [
            { html: `Ở bệnh nhân suy vỏ thượng thận nguyên phát tự miễn (bệnh Addison), nồng độ Cortisol máu giảm thấp làm mất phản hồi âm khiến <code>ACTH</code> tăng rất cao gây triệu chứng sạm da niêm mạc điển hình.`, isTrue: true },
            { html: `Ở bệnh nhân dùng thuốc kháng viêm glucocorticoid ngoại sinh (như Prednisolone/Dexamethasone liều cao kéo dài nhiều tháng), cả nồng độ <code>ACTH</code> nội sinh lẫn kích thước hai tuyến vỏ thượng thận đều tăng mạnh.`, isTrue: false },
            { html: `Nếu ngừng đột ngột thuốc glucocorticoid liều cao sau nhiều tháng sử dụng, bệnh nhân có nguy cơ rơi vào cơn suy thượng thận cấp nguy hiểm tính mạng vì vỏ thượng thận đang bị teo chưa kịp phục hồi đáp ứng tiết Cortisol.`, isTrue: true },
            { html: `Ở bệnh nhân có khối u lành tính tại chính vỏ thượng thận tự tiết Cortisol độc lập (hội chứng Cushing nguyên phát tại thượng thận), nồng độ <code>ACTH</code> huyết tương bị ức chế xuống rất thấp.`, isTrue: true }
          ],
          explanationHtml: `<p><b>a) Đúng:</b> Suy nguyên phát vỏ thượng thận → <code>Cortisol↓</code> → <code>CRH↑, POMC/ACTH↑↑</code> → đi kèm thừa mảnh <code>MSH</code> gây tăng sắc tố sạm da.<br/><b>b) Sai:</b> Glucocorticoid ngoại sinh liều cao gây phản hồi âm mạnh đè bẹp vùng dưới đồi và tuyến yên làm <b><code>ACTH</code> giảm sâu</b>, khiến vỏ thượng thận thiếu tín hiệu nuôi dưỡng bị <b>teo nhỏ</b>!<br/><b>c) Đúng:</b> Do vỏ thượng thận bị teo, lâm sàng bắt buộc phải giảm liều corticoid từ từ để trục Hạ đồi – Yên – Thượng thận thức tỉnh dần.<br/><b>d) Đúng:</b> U vỏ thượng thận tự tiết <code>Cortisol↑↑</code> đạp phanh phản hồi âm ức chế tuyến yên làm <code>ACTH↓↓</code>.</p>`
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'gen',
          topicId: 405,
          subExam: 3,
          sourceTag: 'VBO Di Truyền Người',
          promptHtml: `<p>Trong một gia đình có tiền sử bệnh lặn hiếm gặp trên NST thường (<code>aa</code>): người chồng có kiểu hình bình thường với xác suất tiền nghiệm mang gen dị hợp là <code>P(Aa) = 2/3</code> (còn <code>P(AA) = 1/3</code>); người vợ đã được xét nghiệm ADN xác nhận chắc chắn là thể dị hợp <code>Aa</code>. Cặp vợ chồng này đã sinh được <code>2</code> người con ruột độc lập và cả 2 đều khỏe mạnh bình thường. Theo định lý Bayes, xác suất hậu nghiệm người chồng mang kiểu gen <code>Aa</code> hiện nay đã thay đổi thành:</p>`,
          options: [
            { key: 'A', html: 'Vẫn giữ nguyên bằng <code>2/3</code> (<code>≈ 66.7%</code>)' },
            { key: 'B', html: 'Giảm xuống còn <code>9/17</code> (<code>≈ 52.9%</code>)' },
            { key: 'C', html: 'Giảm xuống còn <code>3/8</code> (<code>= 37.5%</code>)' },
            { key: 'D', html: 'Tăng lên thành <code>3/4</code> (<code>= 75.0%</code>)' }
          ],
          correctOption: 'B',
          explanationHtml: `<p>Với biến cố <code>E = "2 con đầu đều khỏe mạnh"</code>: nếu chồng là <code>AA</code> thì <code>P(E | AA) = 1² = 1</code>; nếu chồng là <code>Aa</code> thì <code>P(E | Aa) = (3/4)² = 9/16</code>. Theo định lý Bayes: <code>P(Aa | E) = [(2/3)(9/16)] / [(1/3)(1) + (2/3)(9/16)] = 18 / (16 + 18) = 18 / 34 = 9/17 ≈ 52.9%</code>.</p>`
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'eco',
          topicId: 406,
          subExam: 3,
          sourceTag: 'VBO Sinh Thái Học',
          promptHtml: `<p>Một quần xã rừng ngập mặn gồm đúng <code>S = 5</code> loài cây ngập mặn có số lượng cá thể phân bố <b>đồng đều tuyệt đối</b> (mỗi loài đều chiếm đúng <code>20%</code> tổng số cây của quần xã). Giá trị chỉ số đa dạng loài Shannon–Wiener <code>H' = −Σ pᵢ ln(pᵢ)</code> của quần xã này bằng:</p>`,
          options: [
            { key: 'A', html: '<code>H\' = 1.000</code>' },
            { key: 'B', html: '<code>H\' = ln(5) ≈ 1.609</code>' },
            { key: 'C', html: '<code>H\' = log₁₀(5) ≈ 0.699</code>' },
            { key: 'D', html: '<code>H\' = 0.800</code> (tức <code>1 − 1/5</code>)' }
          ],
          correctOption: 'B',
          explanationHtml: `<p>Khi cả <code>S = 5</code> loài đều có tần số <code>pᵢ = 1/5 = 0.20</code>, chỉ số Shannon đạt giá trị cực đại lý thuyết: <code>H' = −5 × [(1/5) × ln(1/5)] = −ln(1/5) = ln(5) ≈ 1.6094</code> (độ đồng đều Pielou <code>J' = H' / ln(5) = 1.00</code>; còn <code>0.800</code> là chỉ số Simpson <code>1 − Σ pᵢ²</code>!).</p>`
        },
        {
          type: 'tf4',
          points: 1.0,
          domain: 'mol',
          topicId: 402,
          subExam: 2,
          sourceTag: 'VBO Kỹ Thuật Di Truyền',
          promptHtml: `<p>Một phân tử ADN <b>mạch thẳng</b> dài <code>10.0 kb</code> và một phân tử plasmid ADN <b>mạch vòng</b> cũng dài <code>10.0 kb</code> cùng được xử lý cắt hoàn toàn bằng enzyme giới hạn <code>EcoRI</code> rồi đem điện di trên gel agarose. Xác định tính Đúng/Sai của mỗi mệnh đề sau:</p>`,
          statements: [
            { html: `Nếu mỗi phân tử ADN trên đều chứa đúng <code>3</code> vị trí nhận biết của <code>EcoRI</code> (các đoạn cắt ra có chiều dài đôi một khác nhau), thì làn điện di của ADN mạch thẳng có <code>4</code> băng còn làn của plasmid mạch vòng chỉ có <code>3</code> băng.`, isTrue: true },
            { html: `Trong bản gel agarose đặt nằm ngang ngập trong dung dịch đệm pH = 8.0, các giếng tra mẫu ADN luôn phải đặt ở phía gần cực dương (anode) để ADN di chuyển về phía cực âm (cathode).`, isTrue: false },
            { html: `Nếu không xử lý bằng enzyme cắt nào, cùng một plasmid vòng <code>10.0 kb</code> ở trạng thái <i>siêu xoắn chặt (supercoiled)</i> thường chạy nhanh hơn qua mạng lưới gel agarose so với dạng <i>vòng giãn đứt 1 mạch (nicked open-circular)</i>.`, isTrue: true },
            { html: `Nếu tăng nồng độ gel agarose từ <code>0.7%</code> lên <code>2.0%</code>, kích thước lỗ gel nhỏ lại giúp phân tách sắc nét hơn các đoạn ADN kích thước nhỏ (<code>100–500 bp</code>).`, isTrue: true }
          ],
          explanationHtml: `<p><b>a) Đúng:</b> Trên sợi thẳng <code>k</code> nhát cắt tạo <code>k + 1 = 4</code> đoạn; trên vòng khép kín <code>k</code> nhát cắt tạo đúng <code>k = 3</code> đoạn.<br/><b>b) Sai:</b> Ở pH = 8.0 khung đường – photphat của ADN tích <b>điện âm mạnh</b>, nên giếng tra mẫu luôn phải đặt ở <b>cực âm (cathode)</b> để ADN chạy về <b>cực dương (anode)</b>!<br/><b>c) Đúng:</b> Plasmid siêu xoắn cuộn rất gọn nên luồn qua lỗ gel nhanh hơn hẳn vòng tròn mở cồng kềnh.<br/><b>d) Đúng:</b> Nồng độ agarose thấp (0.5%–0.7%) dùng tách đoạn lớn (5–20 kb); agarose đặc (1.8%–2.5%) dùng tách đoạn ngắn vài trăm bp.</p>`
        }
      ]
    },

    // ========================================================================
    // BỘ ĐỀ SỐ 8 — CẤP ĐỘ 4 (LỚP 11–12): INTERNATIONAL BIOLOGY OLYMPIAD (IBO)
    // ========================================================================
    {
      id: 'bio_exam_08',
      level: 4,
      sourceBadge: 'IBO Theoretical & Data Analysis',
      title: 'Đề Thi Số 8 (Cấp 4): Đỉnh Cao Olympiad Sinh Học Quốc Tế (IBO)',
      description: 'Thiết kế theo chuẩn đề Lý thuyết & Thực hành phân tích dữ liệu nghiên cứu của IBO Quốc tế (ưu tiên cụm 4 mệnh đề Đúng/Sai a–b–c–d chuyên sâu kết hợp tính toán định lượng).',
      durationMinutes: 75,
      questions: [
        {
          type: 'tf4',
          points: 1.5,
          domain: 'cell',
          topicId: 401,
          subExam: 1,
          sourceTag: 'IBO Bioenergetics',
          promptHtml: `<p>So sánh cơ chế tổng hợp ATP hóa thẩm giữa <b>ti thể động vật</b> và <b>lục lạp thực vật</b> đang hoạt động mạnh. Xác định tính Đúng/Sai của mỗi mệnh đề nghiên cứu sau:</p>`,
          statements: [
            { html: `Ở ti thể, proton <code>H⁺</code> được bơm ra xoang gian màng (làm chất nền kiềm hơn); ngược lại ở lục lạp chiếu sáng, proton <code>H⁺</code> được tích lũy vào trong xoang thylakoid (làm xoang thylakoid axit mạnh pH ≈ 4.5–5.0 và chất nền stroma kiềm pH ≈ 8.0).`, isTrue: true },
            { html: `Phần đầu xúc tác <code>F₁</code> của ti thể và <code>CF₁</code> của lục lạp đều quay mặt về phía ngăn có độ pH cao hơn (matrix của ti thể và stroma của lục lạp), nơi <code>ATP</code> được giải phóng trực tiếp.`, isTrue: true },
            { html: `Nếu ngâm thylakoid tách rời vào đệm tối pH = 4.0 cho cân bằng, sau đó chuyển đột ngột trong tối hoàn toàn sang đệm pH = 8.0 có sẵn <code>ADP + Pi</code> (thí nghiệm "tắm axit" của Jagendorf), lục lạp vẫn tổng hợp được <code>ATP</code> dù không hề chiếu sáng!`, isTrue: true },
            { html: `Ở lục lạp, trên 85% lực vận động proton được tích trữ dưới dạng hiệu điện thế màng <code>Δψ</code> giống hệt màng trong ti thể vì màng thylakoid hoàn toàn không cho ion <code>Cl⁻</code> hay <code>Mg²⁺</code> đi qua.`, isTrue: false }
          ],
          explanationHtml: `<p><b>a) Đúng:</b> Hình học lộn trong ra ngoài giữa cristae ti thể và túi thylakoid nhưng chiều tổng hợp ATP đều đi từ ngăn pH thấp sang ngăn pH cao.<br/><b>b) Đúng:</b> Cả <code>F₁</code> (trong matrix) và <code>CF₁</code> (trong stroma) đều nằm ở phía nhận <code>H⁺</code> chảy ra.<br/><b>c) Đúng:</b> Thí nghiệm kinh điển năm 1966 của André Jagendorf tạo <code>ΔpH = 4.0</code> nhân tạo trong tối sinh ra ATP, khẳng định trực tiếp thuyết hóa thẩm Mitchell!<br/><b>d) Sai:</b> Màng thylakoid thấm khá tự do đối với <code>Mg²⁺</code> và <code>Cl⁻</code> làm trung hòa nhanh <code>Δψ ≈ 0</code>, nên ở lục lạp gần như 100% lực vận động proton nằm ở thành phần <b><code>ΔpH</code></b>!</p>`
        },
        {
          type: 'short',
          points: 1.5,
          domain: 'eco',
          topicId: 406,
          subExam: 2,
          sourceTag: 'IBO Molecular Evolution',
          unit: 'triệu năm',
          acceptedAnswers: ['12.5', '12.50'],
          tolerance: { value: 12.5, relTol: 0.005, absTol: 0.05 },
          placeholder: 'Nhập tuổi tổ tiên chung gần nhất (triệu năm)...',
          promptHtml: `<p>Giải trình tự một đoạn ADN trung tính dài <code>1000 bp</code> trên 3 loài chim đảo <code>X, Y, Z</code> tuân theo đồng hồ phân tử không đổi (tốc độ đột biến thay thế tích lũy dọc theo <b>mỗi nhánh đơn lẻ</b> là <code>r = 0.40%</code> chiều dài trình tự trên mỗi <code>1 triệu năm</code>). Số cặp base khác biệt giữa các cặp loài là: <code>d(X, Y) = 32 bp</code>; <code>d(X, Z) = 96 bp</code>; <code>d(Y, Z) = 104 bp</code>. Dựng cây phân loại theo thuật toán <b>UPGMA</b>, tính thời điểm phân ly từ tổ tiên chung gần nhất của cả 3 loài cách ngày nay bao nhiêu <b>triệu năm</b>.</p>`,
          explanationHtml: `<p>• Gom cặp gần nhất <code>{X, Y}</code> (<code>32 bp</code>).<br/>• Khoảng cách UPGMA từ cụm <code>{X, Y}</code> tới loài <code>Z</code> là trung bình cộng hai cặp gốc: <code>d({X,Y}, Z) = (96 + 104) / 2 = 100 bp</code>.<br/>• Trên đoạn <code>1000 bp</code>, độ phân ly tại nút gốc là <code>100 / 1000 = 10.0%</code>.<br/>• Vì hai nhánh tách từ tổ tiên chung cùng tích lũy đột biến song song nên tốc độ phân ly giữa hai nhánh là <code>2r = 2 × 0.40% = 0.80% / triệu năm</code> ⇒ Thời gian phân ly tổ tiên chung là <code>T = 10.0% / 0.80% = 12.5 triệu năm</code>.</p>`
        },
        {
          type: 'tf4',
          points: 1.5,
          domain: 'anim',
          topicId: 404,
          subExam: 2,
          sourceTag: 'IBO Renal Physiology',
          promptHtml: `<p>Ở một người khỏe mạnh có tốc độ lọc cầu thận <code>GFR = 120 mL/phút</code> và lưu lượng huyết tương thận <code>ERPF = 650 mL/phút</code>, người ta đo đồng thời hệ số thanh thải huyết tương <code>C</code> của bốn chất hòa tan tự do trong huyết tương (không gắn với albumin): Chất <code>M</code> có <code>C(M) = 0 mL/phút</code>; Chất <code>N</code> có <code>C(N) = 120 mL/phút</code>; Chất <code>P</code> có <code>C(P) = 65 mL/phút</code>; Chất <code>Q</code> có <code>C(Q) = 420 mL/phút</code>. Xác định tính Đúng/Sai của mỗi kết luận sau:</p>`,
          statements: [
            { html: `Chất <code>M</code> hoàn toàn không xuất hiện trong nước tiểu cuối (tái hấp thu ròng <code>100%</code>), điển hình như D-glucose hoặc axit amin ở người bình thường.`, isTrue: true },
            { html: `Chất <code>P</code> có <code>C(P) = 65 mL/phút &lt; GFR</code> chứng tỏ lượng tái hấp thu lớn hơn lượng bài tiết (tái hấp thu ròng khoảng <code>45.8%</code> lượng lọc, tương tự hành vi của urê ở ống thận).`, isTrue: true },
            { html: `Chất <code>Q</code> có <code>C(Q) = 420 mL/phút &gt; GFR</code> chứng tỏ ống thận đã <b>bài tiết chủ động ròng</b> thêm chất <code>Q</code> từ máu mao mạch quanh ống vào lòng ống thận.`, isTrue: true },
            { html: `Chất <code>N</code> có <code>C(N) = GFR = 120 mL/phút</code> chứng minh tuyệt đối rằng ống thận hoàn toàn không có bất kỳ kênh vận chuyển nào đối với <code>N</code> (không thể xảy ra trường hợp tốc độ tái hấp thu đúng bằng tốc độ bài tiết).`, isTrue: false }
          ],
          explanationHtml: `<p><b>a) Đúng:</b> <code>C = 0 ⇒ U = 0</code>, toàn bộ lượng lọc được ống lượn gần thu hồi 100%.<br/><b>b) Đúng:</b> Khi chất không gắn protein huyết tương có <code>C &lt; GFR</code>, chắc chắn có tái hấp thu ròng (<code>(120 − 65)/120 ≈ 45.8%</code>, đúng đặc trưng khuếch tán thụ động của urê!).<br/><b>c) Đúng:</b> Lượng thải mỗi phút vượt quá lượng lọc qua cầu thận nên phần dư bắt buộc do ống thận bài tiết thêm.<br/><b>d) Sai:</b> Về mặt toán học, <code>C = GFR</code> chỉ chứng minh <b>xử lý ròng bằng 0</b> (hoặc không tái hấp thu và không bài tiết như Inulin, HOẶC về nguyên tắc lượng tái hấp thu ở đoạn đầu tình cờ bằng đúng lượng bài tiết ở đoạn sau!).</p>`
        },
        {
          type: 'short',
          points: 1.5,
          domain: 'gen',
          topicId: 403,
          subExam: 4,
          sourceTag: 'IBO Population Genetics',
          unit: '%',
          acceptedAnswers: ['15', '15.0'],
          tolerance: { value: 15, relTol: 0.005, absTol: 0.1 },
          placeholder: 'Nhập tần số cân bằng q̂ của alen a (%)...',
          promptHtml: `<p>Trong một quần thể thực vật giao phối ngẫu nhiên quy mô lớn, một locus có hai alen <code>A</code> (tần số <code>p</code>) và <code>a</code> (tần số <code>q</code>) chịu tác động của chọn lọc ưu thế dị hợp tử với giá trị thích nghi tương đối của ba kiểu gen là: <code>W(AA) = 0.85</code>, <code>W(Aa) = 1.00</code> và <code>W(aa) = 0.15</code>. Tính tần số cân bằng ổn định <code>q̂</code> của alen lặn <code>a</code> trong quần thể (theo đơn vị <code>%</code>).</p>`,
          explanationHtml: `<p>Hệ số chọn lọc chống hai kiểu gen đồng hợp lần lượt là <code>s₁ = 1 − W(AA) = 1 − 0.85 = 0.15</code> và <code>s₂ = 1 − W(aa) = 1 − 0.15 = 0.85</code>. Tần số cân bằng đa hình của alen <code>a</code> là: <code>q̂ = s₁ / (s₁ + s₂) = 0.15 / (0.15 + 0.85) = 0.15 / 1.00 = 15%</code>.</p>`
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'gen',
          topicId: 405,
          subExam: 4,
          sourceTag: 'IBO Human Genetics',
          promptHtml: `<p>Một bệnh thần kinh di truyền <b>trội trên NST thường</b> do alen hiếm <code>D</code> quy định có <b>độ thấm <code>60%</code></b> (60% người mang <code>Dd</code> biểu hiện bệnh, 40% người mang <code>Dd</code> hoàn toàn khỏe mạnh không triệu chứng; 100% người <code>dd</code> khỏe mạnh). Một người phụ nữ không có triệu chứng (có bố mắc bệnh <code>Dd</code> và mẹ khỏe mạnh không mang gen <code>dd</code>) kết hôn với chồng khỏe mạnh <code>dd</code>. Xác suất đứa con đầu lòng của họ <b>mang alen bệnh <code>D</code> (kiểu gen <code>Dd</code>, bất kể có thấm triệu chứng hay không)</b> là:</p>`,
          options: [
            { key: 'A', html: '<code>1/7</code> (<code>≈ 14.29%</code>)' },
            { key: 'B', html: '<code>3/35</code> (<code>≈ 8.57%</code>)' },
            { key: 'C', html: '<code>1/5</code> (<code>= 20.00%</code>)' },
            { key: 'D', html: '<code>1/4</code> (<code>= 25.00%</code>)' }
          ],
          correctOption: 'A',
          explanationHtml: `<p>Từ bố mẹ <code>Dd × dd</code>, tiền nghiệm của người phụ nữ là <code>1/2 Dd : 1/2 dd</code>. Vì chị không triệu chứng (<code>P(khỏe | Dd) = 0.40 = 2/5</code>; <code>P(khỏe | dd) = 1</code>), theo Bayes xác suất chị mang <code>Dd</code> là <code>(2/5) / (1 + 2/5) = 2/7</code>. Khi kết hôn với chồng <code>dd</code>, xác suất đứa con nhận alen <code>D</code> (mang kiểu gen <code>Dd</code>) là <code>(2/7) × (1/2) = 1/7</code>! (Chú ý câu này hỏi xác suất <i>mang kiểu gen Dd</i> nên dừng ở <code>1/7</code>; nếu hỏi biểu hiện triệu chứng mới nhân thêm <code>3/5</code> thành <code>3/35</code>!).</p>`
        },
        {
          type: 'tf4',
          points: 1.5,
          domain: 'mol',
          topicId: 402,
          subExam: 3,
          sourceTag: 'IBO Biotechnology',
          promptHtml: `<p>Xét nguyên lý thiết kế mồi (<i>primer design</i>) và định lượng trong kỹ thuật <code>PCR / RT-qPCR</code>. Xác định tính Đúng/Sai của mỗi mệnh đề kỹ thuật sau:</p>`,
          statements: [
            { html: `Để khuếch đại đoạn giữa của một gen mạch đôi có mạch mã hóa (<i>coding strand</i>) viết theo chiều <code>5' → 3'</code> từ trái sang phải, mồi xuôi (<i>forward primer</i>) có trình tự giống đoạn đầu <code>5'</code> của mạch mã hóa, còn mồi ngược (<i>reverse primer</i>) phải là trình tự <b>bổ sung đảo chiều (<i>reverse complement</i>)</b> với đoạn cuối <code>3'</code> của mạch mã hóa!`, isTrue: true },
            { html: `Nếu nhiệt độ gắn mồi (<i>annealing temperature</i>) trong chu kỳ PCR bị đặt quá thấp (ví dụ <code>35 °C</code> cho cặp mồi dài 22 nu có <code>Tm = 62 °C</code>), tính đặc hiệu của phản ứng sẽ tăng lên tối đa và chỉ tạo ra duy nhất 1 băng sạch.`, isTrue: false },
            { html: `Trong xét nghiệm RT-qPCR dùng thuốc nhuộm chèn mạch đôi SYBR Green, việc chạy thêm <b>đường cong nóng chảy (<i>melt-curve analysis</i>)</b> ở cuối phản ứng giúp kiểm tra xem tín hiệu huỳnh quang có bị nhiễu bởi sản phẩm phụ <i>primer-dimer</i> hay băng ký sinh hay không.`, isTrue: true },
            { html: `Trên cùng một đĩa qPCR có hiệu suất <code>E = 100%</code>, Mẫu 1 có <code>Ct₁ = 19.0</code> và Mẫu 2 có <code>Ct₂ = 23.0</code> thì nồng độ bản sao virus ban đầu của Mẫu 2 cao gấp <code>16 lần</code> Mẫu 1.`, isTrue: false }
          ],
          explanationHtml: `<p><b>a) Đúng:</b> Mồi xuôi bắt cặp vào mạch khuôn <code>3'→5'</code> nên giống trình tự đầu <code>5'</code> mạch mã hóa; mồi ngược bắt cặp vào đầu <code>3'</code> của mạch mã hóa nên viết theo chuẩn <code>5'→3'</code> phải là <i>reverse complement</i>!<br/><b>b) Sai:</b> Nhiệt độ gắn mồi quá thấp làm mồi bắt cặp nhầm vào nhiều vị trí gần giống trên hệ gen, sinh ra hàng loạt <b>băng phụ không đặc hiệu</b>!<br/><b>c) Đúng:</b> Mỗi sản phẩm có <code>Tm</code> đặc trưng: 1 đỉnh nhọn duy nhất trên đạo hàm <code>−dF/dT</code> xác nhận sản phẩm sạch; đỉnh phụ ở nhiệt độ thấp (~72–75 °C) tố cáo <i>primer-dimer</i>.<br/><b>d) Sai:</b> Ngược chiều! Mẫu 1 chạm ngưỡng sớm hơn 4 chu kỳ (<code>Ct₁ = 19 &lt; Ct₂ = 23</code>) nên <b>Mẫu 1</b> mới cao gấp <code>2⁴ = 16 lần</code> Mẫu 2!</p>`
        },
        {
          type: 'mcq',
          points: 0.5,
          domain: 'eco',
          topicId: 406,
          subExam: 1,
          sourceTag: 'IBO Systematics',
          promptHtml: `<p>Trong phân loại học phát sinh chủng loại (<i>cladistics</i>), một nhóm phân loại bao gồm tổ tiên chung gần nhất của nhóm cùng với <b>một phần nhưng không phải tất cả</b> các nhánh hậu duệ sinh ra từ tổ tiên đó (ví dụ nhóm "Bò sát truyền thống" bao gồm rùa, thằn lằn, cá sấu nhưng lại tách riêng nhóm Chim ra ngoài dù cá sấu có họ hàng gần với chim hơn với thằn lằn) được gọi là nhóm:</p>`,
          options: [
            { key: 'A', html: 'Đơn ngành (<i>Monophyletic / Clade</i>)' },
            { key: 'B', html: 'Cận ngành (<i>Paraphyletic</i>)' },
            { key: 'C', html: 'Đa ngành (<i>Polyphyletic</i>)' },
            { key: 'D', html: 'Đồng quy hình thái (<i>Analogous</i>)' }
          ],
          correctOption: 'B',
          explanationHtml: `<p>Nhóm chứa tổ tiên chung nhưng bỏ sót một hoặc vài nhánh hậu duệ (như Bò sát không tính Chim, hay Cá xương không tính Động vật bốn chân) là nhóm <b>Cận ngành (Paraphyletic)</b>; còn nhóm gom các loài xa nhau không bao gồm tổ tiên chung gần nhất là Đa ngành (Polyphyletic).</p>`
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'eco',
          topicId: 406,
          subExam: 4,
          sourceTag: 'IBO Quantitative Ecology',
          unit: '',
          acceptedAnswers: ['0.68', '0.680', '17/25'],
          tolerance: { value: 0.68, relTol: 0.005, absTol: 0.002 },
          placeholder: 'Nhập chỉ số đa dạng Simpson D...',
          promptHtml: `<p>Thu mẫu ngẫu nhiên không hoàn lại <code>N = 25</code> cá thể côn trùng thụ phấn trên một cánh đồng hoa tự nhiên, ghi nhận có <code>3</code> loài với số lượng cá thể lần lượt là <code>10</code> con, <code>9</code> con và <code>6</code> con. Tính chỉ số đa dạng Simpson không chệch cho mẫu hữu hạn <code>D = 1 − [Σ nᵢ(nᵢ − 1)] / [N(N − 1)]</code> của mẫu khảo sát trên.</p>`,
          explanationHtml: `<p>Mẫu số tổng số cách rút 2 cá thể không hoàn lại là <code>N(N − 1) = 25 × 24 = 600</code>. Tử số tổng cặp cá thể cùng loài là <code>Σ nᵢ(nᵢ − 1) = 10×9 + 9×8 + 6×5 = 90 + 72 + 30 = 192</code>. Do đó chỉ số đa dạng Simpson không chệch của mẫu hữu hạn là <code>D = 1 − 192 / 600 = 408 / 600 = 17 / 25 = 0.68</code>.</p>`
        }
      ]
    }
  ];

  // ==========================================================================
  // 8 BỘ SINH ĐỀ BIẾN SỐ ĐỘNG (PARAMETRIC DRILL GENERATORS: 102, 105, 201, 202,
  // 301, 306, 402, 404) — TỰ ĐỘNG TÍNH ĐÁP ÁN & LỜI GIẢI THEO BỘ SỐ MỚI
  // ==========================================================================
  window.PARAMETRIC_DRILL_GENERATORS = {
    // 1. Topic 102 (Level 1): ADN Chargaff, Chiều dài & Liên kết Hiđro
    102: function (rng) {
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
        solutionHtml: `<p>• <b>Bước 1:</b> Số cặp nucleotide là <code>${lenNm} ÷ 0.34 = ${pairs} cặp</code> ⇒ Tổng số nucleotide của đoạn ADN là <code>N = 2 × ${pairs} = ${totalN} nu</code>.</p><p>• <b>Bước 2:</b> Theo nguyên tắc bổ sung Chargaff (<code>A = T, G = X</code>):<br/>&nbsp;&nbsp;<code>G = X = ${pctG}% × ${totalN} = ${gCnt} nu</code>;<br/>&nbsp;&nbsp;<code>A = T = ${pctA}% × ${totalN} = ${aCnt} nu</code>.</p><p>• <b>Bước 3:</b> Tổng số liên kết hiđro là <code>H = 2A + 3G = 2 × ${aCnt} + 3 × ${gCnt} = <b>${hBonds} liên kết</b></code> (kiểm tra nhanh bằng <code>N + G = ${totalN} + ${gCnt} = ${hBonds}</code>).</p>`
      };
    },

    // 2. Topic 105 (Level 1): Chu kỳ tim & Lưu lượng tim Q = f × Vs
    105: function (rng) {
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
        solutionHtml: `<p>• <b>Bước 1:</b> Tần số co bóp của tim là <code>f = 60 ÷ ${tCycle.toFixed(2)} = ${freq} nhịp/phút</code>.</p><p>• <b>Bước 2:</b> Thể tích máu tống ra trong 1 nhịp co tâm thất (thể tích tâm thu) là <code>V<sub>s</sub> = ${edv} − ${esv} = ${vs} mL/nhịp</code>.</p><p>• <b>Bước 3:</b> Lưu lượng tim trong 1 phút là <code>Q = ${freq} × ${vs} = ${qMl} mL/phút = <b>${qStr} L/phút</b></code>.</p>`
      };
    },

    // 3. Topic 201 (Level 2): Động học Nguyên phân nối tiếp Giảm phân
    201: function (rng) {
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
        solutionHtml: `<p>• <b>Bước 1 (Giai đoạn nguyên phân):</b> <code>${aCells}</code> tế bào nguyên phân <code>${kDiv}</code> đợt tạo ra <code>${aCells} × 2<sup>${kDiv}</sup> = ${aCells * powK}</code> tế bào sinh giao tử, môi trường cung cấp <code>${aCells} × ${twoN} × (${powK} − 1) = ${mitSupply} NST</code>.</p><p>• <b>Bước 2 (Giai đoạn giảm phân):</b> Cả <code>${aCells * powK}</code> tế bào bước vào giảm phân chỉ nhân đôi NST đúng 1 lần trước giảm phân I, cần cung cấp thêm <code>${aCells * powK} × ${twoN} = ${meiSupply} NST</code>.</p><p>• <b>Bước 3 (Tổng hợp):</b> Tổng số NST đơn môi trường cung cấp là <code>${mitSupply} + ${meiSupply} = <b>${totSupply} NST</b></code>.</p>`
      };
    },

    // 4. Topic 202 (Level 2): Nhân đôi ADN bán bảo toàn Meselson–Stahl (¹⁵N / ¹⁴N)
    202: function (rng) {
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
        solutionHtml: `<p>• <b>Bước 1:</b> Sau <code>${kGen}</code> đợt nhân đôi từ <code>${aMol}</code> phân tử ban đầu, tổng số phân tử ADN con là <code>${aMol} × 2<sup>${kGen}</sup> = ${totMol} phân tử</code>.</p><p>• <b>Bước 2:</b> Có <code>2 × ${aMol} = ${hybMol}</code> mạch đơn <code>¹⁵N</code> gốc ban đầu không bao giờ bị mất đi mà tách ra nằm trong đúng <code>${hybMol}</code> phân tử ADN lai <code>¹⁵N/¹⁴N</code> (và không còn phân tử <code>¹⁵N/¹⁵N</code> nào).</p><p>• <b>Bước 3:</b> Số phân tử ADN mạch đôi chỉ chứa thuần <code>¹⁴N/¹⁴N</code> là <code>${totMol} − ${hybMol} = <b>${lightMol} phân tử</b></code>.</p>`
      };
    },

    // 5. Topic 301 (Level 3): Động học Enzyme Michaelis–Menten với Chất ức chế cạnh tranh
    301: function (rng) {
      const vmax = rng.pick([100, 120, 150, 180, 200, 240]);
      const km = rng.pick([0.25, 0.40, 0.50, 0.80, 1.00]);
      const ki = rng.pick([1.0, 2.0, 2.5, 4.0]);
      const mI = rng.int(1, 4); // [I] = mI * Ki -> alpha = 1 + mI
      const iConc = +(mI * ki).toFixed(2);
      const alpha = 1 + mI;
      const kmApp = +(alpha * km).toFixed(3);
      const nRatio = rng.pick([1, 1.5, 3, 4]); // [S] = nRatio * kmApp -> v = vmax * nRatio / (1 + nRatio)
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
        solutionHtml: `<p>• <b>Bước 1:</b> Hệ số cạnh tranh <code>α = 1 + ${iConc} / ${ki} = ${alpha}</code> ⇒ Hằng số Michaelis biểu kiến tăng lên <code>K<sub>m</sub>' = ${alpha} × ${km} = ${kmApp} mM</code>.</p><p>• <b>Bước 2:</b> Chất ức chế cạnh tranh không làm thay đổi <code>V<sub>max</sub> = ${vmax} μmol/(L·phút)</code>. Thay <code>[S] = ${sConc} mM</code> vào phương trình Michaelis–Menten:</p><p>&nbsp;&nbsp;<code>v₀ = (${vmax} × ${sConc}) ÷ (${kmApp} + ${sConc}) = <b>${vStr} μmol/(L·phút)</b></code>.</p>`
      };
    },

    // 6. Topic 306 (Level 3): Bắt – Đánh dấu – Thả lại Lincoln–Petersen có hiệu chỉnh mất thẻ
    306: function (rng) {
      const m1 = rng.pick([120, 160, 200, 240, 280]);
      const lossPct = rng.pick([10, 15, 20, 25]);
      const mEff = Math.round((m1 * (100 - lossPct)) / 100);
      const mult = rng.pick([5, 6, 8, 10]); // C / R = mult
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
        solutionHtml: `<p>• <b>Bước 1:</b> Sau khi trừ <code>${lossPct}%</code> thẻ bị tuột, số cá thể thực sự còn mang thẻ lưu hành trong hồ ở thời điểm đợt 2 là <code>M' = ${m1} × ${(1 - lossPct / 100).toFixed(2)} = ${mEff} cá thể</code>.</p><p>• <b>Bước 2:</b> Trong mẫu đợt 2, tỉ lệ cá mang thẻ là <code>R / C = ${rRecap} / ${c2} = 1 / ${mult}</code>.</p><p>• <b>Bước 3:</b> Quy mô ước lượng thực của quần thể là <code>N = (M' × C) ÷ R = ${mEff} × ${mult} = <b>${nEst} cá thể</b></code>.</p>`
      };
    },

    // 7. Topic 402 (Level 4): Khuếch đại PCR từ khuôn ADN hệ gen sợi dài
    402: function (rng) {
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
        solutionHtml: `<p>• <b>Bước 1:</b> Xét trên 1 phân tử ADN hệ gen dài ban đầu sau <code>n = ${nCyc}</code> chu kỳ: tổng số phân tử mạch đôi là <code>2<sup>${nCyc}</sup> = ${Math.pow(2, nCyc)}</code>, trừ đi <code>2 × ${nCyc} = ${2 * nCyc}</code> phân tử mang mạch gốc hoặc mạch trung gian dài một đầu, còn lại <code>${perTemp}</code> phân tử đúng kích thước <code>${bpLen} bp</code>.</p><p>• <b>Bước 2:</b> Nhân với <code>N₀ = ${n0}</code> bản khuôn ban đầu: <code>N = ${n0} × ${perTemp} = <b>${ans} phân tử</b></code>.</p>`
      };
    },

    // 8. Topic 404 (Level 4): Hệ số thanh thải thận PAH & Lưu lượng máu toàn phần RBF
    404: function (rng) {
      const hctPct = rng.pick([40, 45, 50]);
      const plasmaPct = 100 - hctPct; // 60, 55, 50
      // Pick RBF as a clean multiple of 100 so ERPF = RBF * plasmaPct / 100 is an exact integer!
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
        solutionHtml: `<p>• <b>Bước 1 (Tính hệ số thanh thải PAH = lưu lượng huyết tương thận ERPF):</b><br/>&nbsp;&nbsp;<code>ERPF = (${uPah} × ${vUrine}) ÷ ${pPah.toFixed(3)} = ${erpf} mL/phút</code>.</p><p>• <b>Bước 2 (Quy đổi sang lưu lượng máu toàn phần RBF):</b><br/>&nbsp;&nbsp;Với <code>Hct = ${hctPct}%</code>, huyết tương chiếm <code>100% − ${hctPct}% = ${plasmaPct}% = ${(plasmaPct / 100).toFixed(2)}</code> thể tích máu:<br/>&nbsp;&nbsp;<code>RBF = ${erpf} ÷ ${(plasmaPct / 100).toFixed(2)} = <b>${rbfTarget} mL/phút</b></code>.</p>`
      };
    }
  };
})();

