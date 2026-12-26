/* ==========================================================================
   SINH HỌC OLYMPIAD STUDIO v6.0 — EXTENSION 2 (SENIOR DRILLS, EXAMS & RENUMBERER)
   - 8 Senior Parametric Drill Generators: Topics 309..312 (Cấp 3) & 409..412 (Cấp 4)
   - 4 Senior Curated Olympiad Exam Sets: 2 Cấp 3 (75 phút) + 2 Cấp 4 (90 phút)
   - Deterministic 20-Set Stable Sort, Renumberer (bio_exam_01..20) & Tolerance Backfill
   ========================================================================== */

(function () {
  'use strict';

  function FE(n, d) {
    return '<span class="m-frac"><span class="num">' + String(n) + '</span><span class="den">' + String(d) + '</span></span>';
  }

  var defaultRng = {
    next: function () { return Math.random(); },
    pick: function (arr) { return arr[Math.floor(Math.random() * arr.length)]; },
    int: function (min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  };

  function buildTwins(baseList) {
    var seen = {};
    var out = [];
    function pushUniq(s) {
      var str = String(s || '').trim();
      if (!str || seen[str]) return;
      seen[str] = true;
      out.push(str);
    }
    for (var i = 0; i < baseList.length; i++) {
      pushUniq(baseList[i]);
    }
    var snap = out.slice();
    for (var j = 0; j < snap.length; j++) {
      var item = snap[j];
      var dotForm = item.replace(/,/g, '.');
      var commaForm = item.replace(/\./g, ',');
      pushUniq(dotForm);
      pushUniq(commaForm);
      if (item.charAt(0) === '-' || item.charAt(0) === '−') {
        var coreDot = dotForm.slice(1);
        var coreComma = commaForm.slice(1);
        pushUniq('-' + coreDot);
        pushUniq('−' + coreDot);
        pushUniq('-' + coreComma);
        pushUniq('−' + coreComma);
      }
    }
    return out;
  }

  window.PARAMETRIC_DRILL_GENERATORS = window.PARAMETRIC_DRILL_GENERATORS || {};
  var G = window.PARAMETRIC_DRILL_GENERATORS;

  /* ------------------------------------------------------------------------
     1. Topic 309 (Cấp 3 — Sinh Học Tế Bào & Hóa Sinh):
        Quang Phổ Hấp Phụ Beer–Lambert (A = ε·ℓ·C) — Động Học LDH Tạo NADH Ở 340 nm
     ------------------------------------------------------------------------ */
  G[309] = function (rng) {
    rng = rng || defaultRng;
    var tuples = [
      { a1: '0.1200', a2: '0.4310', dA: '0.3110', tMin: '2.0', dC: 50, rate: 25 },
      { a1: '0.1500', a2: '0.7720', dA: '0.6220', tMin: '2.5', dC: 100, rate: 40 },
      { a1: '0.1800', a2: '0.8020', dA: '0.6220', tMin: '2.0', dC: 100, rate: 50 },
      { a1: '0.1100', a2: '1.0430', dA: '0.9330', tMin: '2.5', dC: 150, rate: 60 },
      { a1: '0.1400', a2: '1.0730', dA: '0.9330', tMin: '2.0', dC: 150, rate: 75 },
      { a1: '0.1000', a2: '1.3440', dA: '1.2440', tMin: '2.5', dC: 200, rate: 80 },
      { a1: '0.2000', a2: '1.1330', dA: '0.9330', tMin: '1.5', dC: 150, rate: 100 }
    ];
    var tp = rng.pick(tuples);
    var ansStr = String(tp.rate);

    return {
      title: 'Biến Số Thực Nghiệm Mới: Quang Phổ Hấp Phụ Beer–Lambert & Động Học Tạo NADH Ở 340 nm',
      statementHtml: 'Đo động học phản ứng khử <code>NAD⁺ ⟶ NADH</code> do enzyme <i>lactate dehydrogenase</i> (<code>LDH</code>) xúc tác trong cuvet thạch anh bề dày <code>ℓ = 1.0 cm</code> ở bước sóng <code>λ = 340 nm</code> (biết hệ số hấp phụ phân tử gam của <code>NADH</code> là <code>ε₃₄₀ = 6220 M⁻¹·cm⁻¹</code>, còn <code>NAD⁺</code> không hấp phụ ở <code>340 nm</code>). Trong khoảng thời gian <code>t = ' + tp.tMin + ' phút</code> đầu tiên, độ hấp phụ <code>A₃₄₀</code> tăng tuyến tính từ <code>' + tp.a1 + '</code> lên <code>' + tp.a2 + '</code>. Tính tốc độ tạo thành <code>NADH</code> trung bình theo đơn vị <code>μM/phút</code>.',
      unit: 'μM/phút',
      acceptedAnswers: buildTwins([ansStr, ansStr + '.0']),
      tolerance: { value: tp.rate, relTol: 0.005, absTol: 0.2 },
      answerDisplay: ansStr,
      hintHtml: 'Tính độ tăng độ hấp phụ <code>ΔA = A₂ − A₁ = ' + tp.dA + '</code>, quy đổi <code>ε = 6220 M⁻¹·cm⁻¹ = 0.00622 μM⁻¹·cm⁻¹</code> để tìm <code>ΔC = ΔA ÷ (ε · ℓ)</code> (<code>μM</code>), rồi chia cho thời gian <code>t = ' + tp.tMin + ' phút</code>.',
      solutionHtml: '<p><b>Bước 1 (Tính biến thiên độ hấp phụ ΔA₃₄₀ &amp; Đồng nhất đơn vị hệ số ε):</b> Vì chỉ có sản phẩm <code>NADH</code> hấp phụ ở <code>340 nm</code> trong cuvet <code>ℓ = 1.0 cm</code> và <code>1 M = 10⁶ μM</code> nên <code>ε₃₄₀ = 6220 M⁻¹·cm⁻¹ = 0.00622 μM⁻¹·cm⁻¹</code>:</p><div class="math-block">ΔA₃₄₀ = ' + tp.a2 + ' − ' + tp.a1 + ' = ' + tp.dA + '</div><p><b>Bước 2 (Áp dụng định luật Beer–Lambert ΔA = ε · ℓ · ΔC tìm lượng NADH sinh ra):</b> Biến đổi đại số tìm độ tăng nồng độ <code>ΔC</code> sau <code>' + tp.tMin + ' phút</code>:</p><div class="math-block">ΔC = ' + FE('ΔA₃₄₀', 'ε₃₄₀ × ℓ') + ' = ' + FE(tp.dA, '0.00622 × 1.0') + ' = ' + String(tp.dC) + ' μM</div><p><b>Bước 3 (Tính tốc độ tạo thành NADH trung bình theo μM/phút):</b> Chia độ tăng nồng độ <code>ΔC</code> cho thời gian phản ứng tuyến tính <code>t = ' + tp.tMin + ' phút</code>:</p><div class="math-block">v = ' + FE('ΔC', 't') + ' = ' + FE(tp.dC, tp.tMin) + ' = <b>' + ansStr + ' μM/phút</b></div><p><b>Bước 4 (Kiểm chứng ngược &amp; Bẫy cần tránh):</b> Với tốc độ <code>' + ansStr + ' μM/phút</code> trong <code>' + tp.tMin + ' phút</code>, nồng độ <code>NADH</code> tăng đúng <code>' + String(tp.dC) + ' × 10⁻⁶ M</code>, tạo ra <code>ΔA = 6220 × 1.0 × ' + String(tp.dC) + ' × 10⁻⁶ = ' + tp.dA + '</code> (khớp tuyệt đối). Tránh bẫy quên đổi từ <code>M</code> sang <code>μM</code> (lệch <code>10⁶</code> lần) hoặc quên trừ giá trị nền ban đầu <code>A₁ = ' + tp.a1 + '</code>.</p>'
    };
  };

  /* ------------------------------------------------------------------------
     2. Topic 310 (Cấp 3 — Sinh Học Phân Tử):
        Giải Trình Tự Sanger ddNTP — Xác Suất Kết Thúc Chuỗi Tại Vị Trí Đích Thứ k
     ------------------------------------------------------------------------ */
  G[310] = function (rng) {
    rng = rng || defaultRng;
    var tuples = [
      { ratio: '1 : 9', pStr: '0.10', qStr: '0.90', k: 2, qPowStr: '0.90', ans: 9, ansStr: '9', alt: ['9.0'] },
      { ratio: '1 : 9', pStr: '0.10', qStr: '0.90', k: 3, qPowStr: '0.81', ans: 8.1, ansStr: '8.1', alt: ['8.10'] },
      { ratio: '1 : 9', pStr: '0.10', qStr: '0.90', k: 4, qPowStr: '0.729', ans: 7.29, ansStr: '7.29', alt: [] },
      { ratio: '1 : 4', pStr: '0.20', qStr: '0.80', k: 2, qPowStr: '0.80', ans: 16, ansStr: '16', alt: ['16.0'] },
      { ratio: '1 : 4', pStr: '0.20', qStr: '0.80', k: 3, qPowStr: '0.64', ans: 12.8, ansStr: '12.8', alt: ['12.80'] },
      { ratio: '1 : 4', pStr: '0.20', qStr: '0.80', k: 4, qPowStr: '0.512', ans: 10.24, ansStr: '10.24', alt: [] },
      { ratio: '1 : 3', pStr: '0.25', qStr: '0.75', k: 2, qPowStr: '0.75', ans: 18.75, ansStr: '18.75', alt: [] }
    ];
    var tp = rng.pick(tuples);
    var passCnt = tp.k - 1;

    return {
      title: 'Biến Số Thực Nghiệm Mới: Động Học Xác Suất Kết Thúc Mạch Sanger ddATP / dATP',
      statementHtml: 'Trong ống phản ứng giải trình tự Sanger dành cho bazơ <code>A</code>, tỉ lệ nồng độ mol giữa dideoxynucleotide và deoxynucleotide tương ứng được pha ở mức <code>[ddATP] : [dATP] = ' + tp.ratio + '</code> (giả sử ADN polymerase gắn <code>ddATP</code> và <code>dATP</code> không phân biệt ái lực nên xác suất dừng mạch tại mỗi vị trí đối diện khuôn <code>T</code> là <code>p = ' + tp.pStr + '</code>). Tính xác suất (theo <code>%</code>) để một mạch ADN mới tổng hợp vượt qua <code>' + String(passCnt) + '</code> vị trí khuôn <code>T</code> đầu tiên và bị kết thúc đúng tại vị trí khuôn <code>T</code> thứ <code>' + String(tp.k) + '</code>.',
      unit: '%',
      acceptedAnswers: buildTwins([tp.ansStr].concat(tp.alt)),
      tolerance: { value: tp.ans, relTol: 0.005, absTol: 0.03 },
      answerDisplay: tp.ansStr,
      hintHtml: 'Tại mỗi vị trí khuôn <code>T</code>, xác suất gắn <code>dATP</code> để đi tiếp là <code>q = 1 − p = ' + tp.qStr + '</code> và xác suất gắn <code>ddATP</code> để dừng là <code>p = ' + tp.pStr + '</code>. Áp dụng phân bố hình học <code>P = q<sup>' + String(passCnt) + '</sup> × p × 100%</code>.',
      solutionHtml: '<p><b>Bước 1 (Xác định xác suất đọc qua q và xác suất dừng p tại mỗi khuôn T):</b> Từ tỉ lệ <code>[ddATP] : [dATP] = ' + tp.ratio + '</code>, xác suất gắn <code>ddATP</code> (thiếu <code>3\'-OH</code> gây dừng kéo dài) là <code>p = ' + tp.pStr + '</code> và xác suất gắn <code>dATP</code> (có <code>3\'-OH</code> để kéo dài tiếp) là <code>q = 1 − ' + tp.pStr + ' = ' + tp.qStr + '</code>.</p><p><b>Bước 2 (Thiết lập tích xác suất độc lập cho biến cố dừng đúng ở khuôn T thứ ' + String(tp.k) + '):</b> Mạch mới bắt buộc phải gắn <code>dATP</code> liên tiếp ở <code>' + String(passCnt) + '</code> vị trí khuôn <code>T</code> đầu tiên rồi gắn đúng <code>ddATP</code> tại vị trí khuôn <code>T</code> thứ <code>' + String(tp.k) + '</code>:</p><div class="math-block">P(dừng tại T<sub>' + String(tp.k) + '</sub>) = q<sup>' + String(passCnt) + '</sup> × p = (' + tp.qStr + ')<sup>' + String(passCnt) + '</sup> × ' + tp.pStr + '</div><p><b>Bước 3 (Thay số &amp; Đổi sang đơn vị phần trăm %):</b> Tính lũy thừa <code>(' + tp.qStr + ')<sup>' + String(passCnt) + '</sup> = ' + tp.qPowStr + '</code> rồi nhân với <code>' + tp.pStr + ' × 100%</code>:</p><div class="math-block">P = ' + tp.qPowStr + ' × ' + tp.pStr + ' × 100% = <b>' + tp.ansStr + '%</b></div><p><b>Bước 4 (Kiểm chứng phân bố hình học &amp; Bẫy cần tránh):</b> Tổng xác suất dừng trên mọi vị trí khuôn <code>T</code> tiến tới <code>∑ q<sup>k−1</sup>p = p ÷ (1 − q) = 100%</code>. Tránh hai bẫy kinh điển: (1) Lấy nhầm <code>p = 1 / ' + tp.ratio.split(':')[1].trim() + '</code> thay vì chia cho tổng số phần; (2) Nhân <code>q<sup>' + String(tp.k) + '</sup> × p</code> (thừa 1 bậc đọc qua).</p>'
    };
  };

  /* ------------------------------------------------------------------------
     3. Topic 311 (Cấp 3 — Sinh Lý Động Vật & Điện Sinh Lý):
        Phương Trình Nernst Điện Thế Cân Bằng Ion Xuyên Màng Sinh Chất
     ------------------------------------------------------------------------ */
  G[311] = function (rng) {
    rng = rng || defaultRng;
    var tuples = [
      { ion: 'K⁺', zStr: '+1', zVal: 1, tempC: 37, coef: '61.5', cOut: '14.0', cIn: '140', ratioStr: '1/10', logVal: -1, ans: -61.5, ansStr: '-61.5', alt: ['-61.50'] },
      { ion: 'K⁺', zStr: '+1', zVal: 1, tempC: 20, coef: '58.0', cOut: '4.0', cIn: '400', ratioStr: '1/100', logVal: -2, ans: -116, ansStr: '-116', alt: ['-116.0'] },
      { ion: 'K⁺', zStr: '+1', zVal: 1, tempC: 30, coef: '60.0', cOut: '1.5', cIn: '150', ratioStr: '1/100', logVal: -2, ans: -120, ansStr: '-120', alt: ['-120.0'] },
      { ion: 'Cl⁻', zStr: '−1', zVal: -1, tempC: 30, coef: '60.0', cOut: '110', cIn: '11.0', ratioStr: '10', logVal: 1, ans: -60, ansStr: '-60', alt: ['-60.0'] },
      { ion: 'Na⁺', zStr: '+1', zVal: 1, tempC: 37, coef: '61.5', cOut: '145', cIn: '14.5', ratioStr: '10', logVal: 1, ans: 61.5, ansStr: '61.5', alt: ['+61.5', '61.50'] },
      { ion: 'Ca²⁺', zStr: '+2', zVal: 2, tempC: 37, coef: '61.5', cOut: '1.5', cIn: '0.00015', ratioStr: '10000', logVal: 4, ans: 123, ansStr: '123', alt: ['+123', '123.0'] },
      { ion: 'Ca²⁺', zStr: '+2', zVal: 2, tempC: 30, coef: '60.0', cOut: '2.0', cIn: '0.002', ratioStr: '1000', logVal: 3, ans: 90, ansStr: '90', alt: ['+90', '90.0'] }
    ];
    var tp = rng.pick(tuples);

    return {
      title: 'Biến Số Thực Nghiệm Mới: Phương Trình Nernst Điện Thế Cân Bằng Ion (' + tp.ion + ')',
      statementHtml: 'Ở nhiệt độ thí nghiệm <code>' + String(tp.tempC) + ' °C</code> (hệ số nhiệt động Nernst <code>2.303 RT / F = ' + tp.coef + ' mV</code>), nồng độ tự do của ion <code>' + tp.ion + '</code> (điện tích hóa trị <code>z = ' + tp.zStr + '</code>) hai bên màng sinh chất lần lượt là bên ngoài <code>[' + tp.ion + ']<sub>ngoài</sub> = ' + tp.cOut + ' mM</code> và bên trong bào tương <code>[' + tp.ion + ']<sub>trong</sub> = ' + tp.cIn + ' mM</code>. Tính điện thế cân bằng Nernst <code>E(' + tp.ion + ')</code> theo đơn vị <code>mV</code> (ghi rõ dấu âm nếu điện thế bên trong màng âm hơn bên ngoài).',
      unit: 'mV',
      acceptedAnswers: buildTwins([tp.ansStr].concat(tp.alt)),
      tolerance: { value: tp.ans, relTol: 0.005, absTol: 0.2 },
      answerDisplay: tp.ansStr,
      hintHtml: 'Áp dụng phương trình Nernst chuẩn <code>E = (' + tp.coef + ' ÷ z) × log₁₀(C<sub>ngoài</sub> ÷ C<sub>trong</sub>)</code> với <code>z = ' + tp.zStr + '</code> và tỉ số <code>C<sub>ngoài</sub> ÷ C<sub>trong</sub> = ' + tp.ratioStr + '</code>.',
      solutionHtml: '<p><b>Bước 1 (Tóm tắt thông số điện hóa &amp; Tỉ số nồng độ xuyên màng):</b> Ion <code>' + tp.ion + '</code> có hóa trị có dấu <code>z = ' + tp.zStr + '</code>; ở <code>' + String(tp.tempC) + ' °C</code> hệ số Nernst bằng <code>' + tp.coef + ' mV</code>. Tỉ số nồng độ ngoại bào trên nội bào là:</p><div class="math-block">' + FE('[' + tp.ion + ']<sub>ngoài</sub>', '[' + tp.ion + ']<sub>trong</sub>') + ' = ' + FE(tp.cOut, tp.cIn) + ' = ' + tp.ratioStr + ' &nbsp;⇒&nbsp; log₁₀(' + tp.ratioStr + ') = ' + String(tp.logVal) + '</div><p><b>Bước 2 (Thiết lập phương trình cân bằng điện hóa Nernst):</b> Điện thế nội bào so với ngoại bào để dòng điện hóa ròng của ion <code>' + tp.ion + '</code> bằng <code>0</code> là:</p><div class="math-block">E(' + tp.ion + ') = ' + FE(tp.coef + ' mV', 'z') + ' × log₁₀(' + FE('C<sub>ngoài</sub>', 'C<sub>trong</sub>') + ')</div><p><b>Bước 3 (Thay z = ' + tp.zStr + ' và giá trị lôgarit tìm E):</b> Thực hiện phép chia cho hóa trị <code>z</code> và nhân với <code>' + String(tp.logVal) + '</code>:</p><div class="math-block">E(' + tp.ion + ') = ' + FE(tp.coef, tp.zStr) + ' × (' + String(tp.logVal) + ') = <b>' + tp.ansStr + ' mV</b></div><p><b>Bước 4 (Kiểm chứng chiều lực điện trường &amp; Bẫy cần tránh):</b> Dấu của <code>' + tp.ansStr + ' mV</code> đối kháng chính xác chiều khuếch tán nồng độ của ion <code>' + tp.ion + '</code>. Tránh hai bẫy: (1) Đảo ngược tử/mẫu <code>C<sub>trong</sub> / C<sub>ngoài</sub></code> làm sai dấu điện thế; (2) Quên chia cho hóa trị <code>z = +2</code> với <code>Ca²⁺</code> hoặc quên dấu âm <code>z = −1</code> với anion <code>Cl⁻</code>!</p>'
    };
  };

  /* ------------------------------------------------------------------------
     4. Topic 312 (Cấp 3 — Sinh Thái Học Định Lượng):
        Mô Hình Cân Bằng Đảo Sinh Địa Lý MacArthur–Wilson (I(S*) = E(S*))
     ------------------------------------------------------------------------ */
  G[312] = function (rng) {
    rng = rng || defaultRng;
    var tuples = [
      { pMain: 120, iMax: '2.4', eSlope: '0.03', eP: '3.6', denom: '6.0', sStar: 48, rateEq: '1.44' },
      { pMain: 150, iMax: '3.0', eSlope: '0.03', eP: '4.5', denom: '7.5', sStar: 60, rateEq: '1.80' },
      { pMain: 200, iMax: '4.0', eSlope: '0.03', eP: '6.0', denom: '10.0', sStar: 80, rateEq: '2.40' },
      { pMain: 90, iMax: '1.8', eSlope: '0.04', eP: '3.6', denom: '5.4', sStar: 30, rateEq: '1.20' },
      { pMain: 180, iMax: '3.6', eSlope: '0.02', eP: '3.6', denom: '7.2', sStar: 90, rateEq: '1.80' },
      { pMain: 250, iMax: '2.5', eSlope: '0.01', eP: '2.5', denom: '5.0', sStar: 125, rateEq: '1.25' },
      { pMain: 160, iMax: '1.6', eSlope: '0.03', eP: '4.8', denom: '6.4', sStar: 40, rateEq: '1.20' }
    ];
    var tp = rng.pick(tuples);
    var ansStr = String(tp.sStar);

    return {
      title: 'Biến Số Thực Nghiệm Mới: Cân Bằng Động Đảo Sinh Địa Lý MacArthur–Wilson',
      statementHtml: 'Một hòn đảo ngoài khơi tiếp nhận các loài chim phát tán từ vùng nguồn đất liền có tổng quỹ loài <code>P = ' + String(tp.pMain) + ' loài</code>. Theo mô hình tuyến tính MacArthur–Wilson, khi trên đảo hiện có <code>S</code> loài định cư thì tốc độ nhập cư loài mới là <code>I(S) = ' + tp.iMax + ' × (1 − S ÷ ' + String(tp.pMain) + ')</code> (<code>loài/năm</code>) và tốc độ tuyệt chủng cục bộ là <code>E(S) = ' + tp.eSlope + ' × S</code> (<code>loài/năm</code>). Tính số loài cân bằng ổn định <code>S*</code> trên đảo.',
      unit: 'loài',
      acceptedAnswers: buildTwins([ansStr, ansStr + '.0']),
      tolerance: { value: tp.sStar, relTol: 0.005, absTol: 0.2 },
      answerDisplay: ansStr,
      hintHtml: 'Thiết lập điều kiện cân bằng động <code>I(S*) = E(S*)</code>: giải phương trình bậc nhất <code>' + tp.iMax + ' × (1 − S* ÷ ' + String(tp.pMain) + ') = ' + tp.eSlope + ' × S*</code> tìm <code>S*</code>.',
      solutionHtml: '<p><b>Bước 1 (Thiết lập phương trình cân bằng động số loài dS/dt = I(S) − E(S) = 0):</b> Số lượng loài trên đảo đạt trạng thái cân bằng ổn định <code>S*</code> khi tốc độ nhập cư loài mới đúng bằng tốc độ tuyệt chủng cục bộ:</p><div class="math-block">' + tp.iMax + ' × (1 − ' + FE('S*', String(tp.pMain)) + ') = ' + tp.eSlope + ' × S*</div><p><b>Bước 2 (Nhân hai vế với quỹ loài đất liền P = ' + String(tp.pMain) + ' để khử mẫu số):</b> Đưa toàn bộ các số hạng chứa <code>S*</code> về một vế:</p><div class="math-block">' + tp.iMax + ' × ' + String(tp.pMain) + ' − ' + tp.iMax + ' × S* = (' + tp.eSlope + ' × ' + String(tp.pMain) + ') × S* = ' + tp.eP + ' × S*</div><p><b>Bước 3 (Giải tìm số loài cân bằng S*):</b> Cộng hệ số <code>(' + tp.iMax + ' + ' + tp.eP + ') = ' + tp.denom + '</code> rồi thực hiện phép chia:</p><div class="math-block">S* = ' + FE(tp.iMax + ' × ' + String(tp.pMain), tp.denom) + ' = <b>' + ansStr + ' loài</b></div><p><b>Bước 4 (Kiểm chứng tốc độ luân chuyển loài tại điểm cân bằng &amp; Bẫy cần tránh):</b> Thay <code>S* = ' + ansStr + '</code> vào hai vế: <code>E(S*) = ' + tp.eSlope + ' × ' + ansStr + ' = ' + tp.rateEq + ' loài/năm</code> và <code>I(S*) = ' + tp.iMax + ' × (1 − ' + ansStr + '/' + String(tp.pMain) + ') = ' + tp.rateEq + ' loài/năm</code> (khớp 100%). Lưu ý tại <code>S*</code> vẫn có <code>' + tp.rateEq + ' loài/năm</code> thay thế nhau chứ không phải dừng nhập cư!</p>'
    };
  };

  /* ------------------------------------------------------------------------
     5. Topic 409 (Cấp 4 — Hóa Sinh & Năng Lượng Tế Bào):
        Động Học Enzyme Dị Lập Thể Hợp Tác Dương — Phương Trình Hill
     ------------------------------------------------------------------------ */
  G[409] = function (rng) {
    rng = rng || defaultRng;
    var tuples = [
      { k05: '2.0', subS: '4.0', nHill: 2, kPow: '4', sPow: '16', sumPow: '20', pct: 80 },
      { k05: '4.0', subS: '2.0', nHill: 2, kPow: '16', sPow: '4', sumPow: '20', pct: 20 },
      { k05: '3.0', subS: '4.0', nHill: 2, kPow: '9', sPow: '16', sumPow: '25', pct: 64 },
      { k05: '4.0', subS: '3.0', nHill: 2, kPow: '16', sPow: '9', sumPow: '25', pct: 36 },
      { k05: '1.5', subS: '4.5', nHill: 2, kPow: '2.25', sPow: '20.25', sumPow: '22.50', pct: 90 },
      { k05: '0.5', subS: '3.5', nHill: 2, kPow: '0.25', sPow: '12.25', sumPow: '12.50', pct: 98 },
      { k05: '2.5', subS: '2.5', nHill: 3, kPow: '15.625', sPow: '15.625', sumPow: '31.25', pct: 50 }
    ];
    var tp = rng.pick(tuples);
    var ansStr = String(tp.pct);

    return {
      title: 'Biến Số Thực Nghiệm Mới: Động Học Enzyme Dị Lập Thể Hợp Tác Dương (Phương Trình Hill)',
      statementHtml: 'Một enzyme dị lập thể đa tiểu phần tuân theo phương trình động học Hill <code>v ÷ V<sub>max</sub> = [S]<sup>n</sup> ÷ (K<sub>0.5</sub><sup>n</sup> + [S]<sup>n</sup>)</code>, trong đó nồng độ cơ chất đạt nửa tốc độ cực đại là <code>K<sub>0.5</sub> = ' + tp.k05 + ' mM</code> và hệ số hợp tác Hill là <code>n = ' + String(tp.nHill) + '</code>. Khi nồng độ cơ chất được duy trì ở mức <code>[S] = ' + tp.subS + ' mM</code>, tốc độ phản ứng ban đầu <code>v</code> đạt bao nhiêu phần trăm (<code>%</code>) so với <code>V<sub>max</sub></code>?',
      unit: '%',
      acceptedAnswers: buildTwins([ansStr, ansStr + '.0']),
      tolerance: { value: tp.pct, relTol: 0.005, absTol: 0.2 },
      answerDisplay: ansStr,
      hintHtml: 'Nâng lũy thừa bậc <code>n = ' + String(tp.nHill) + '</code> cho cả <code>K<sub>0.5</sub><sup>n</sup> = ' + tp.kPow + '</code> và <code>[S]<sup>n</sup> = ' + tp.sPow + '</code>, rồi tính tỉ lệ <code>[S]<sup>n</sup> ÷ (K<sub>0.5</sub><sup>n</sup> + [S]<sup>n</sup>) × 100%</code>.',
      solutionHtml: '<p><b>Bước 1 (Tính lũy thừa bậc Hill n = ' + String(tp.nHill) + ' cho K<sub>0.5</sub> và nồng độ cơ chất [S]):</b> Khác với phương trình Michaelis–Menten bậc 1, cả hai đại lượng nồng độ trong phương trình Hill đều phải nâng lên lũy thừa <code>n = ' + String(tp.nHill) + '</code>:</p><div class="math-block">K<sub>0.5</sub><sup>' + String(tp.nHill) + '</sup> = (' + tp.k05 + ')<sup>' + String(tp.nHill) + '</sup> = ' + tp.kPow + ' &nbsp;;&nbsp; [S]<sup>' + String(tp.nHill) + '</sup> = (' + tp.subS + ')<sup>' + String(tp.nHill) + '</sup> = ' + tp.sPow + '</div><p><b>Bước 2 (Thay vào biểu thức tỉ lệ bão hòa tốc độ v / V<sub>max</sub>):</b> Cộng mẫu số <code>K<sub>0.5</sub><sup>n</sup> + [S]<sup>n</sup> = ' + tp.kPow + ' + ' + tp.sPow + ' = ' + tp.sumPow + '</code>:</p><div class="math-block">' + FE('v', 'V<sub>max</sub>') + ' = ' + FE('[S]<sup>' + String(tp.nHill) + '</sup>', 'K<sub>0.5</sub><sup>' + String(tp.nHill) + '</sup> + [S]<sup>' + String(tp.nHill) + '</sup>') + ' = ' + FE(tp.sPow, tp.sumPow) + '</div><p><b>Bước 3 (Đổi sang đơn vị phần trăm % của V<sub>max</sub>):</b> Nhân phân số bão hòa với <code>100%</code>:</p><div class="math-block">' + FE('v', 'V<sub>max</sub>') + ' × 100% = ' + FE(tp.sPow, tp.sumPow) + ' × 100% = <b>' + ansStr + '%</b></div><p><b>Bước 4 (Kiểm chứng đường cong sigmoid &amp; Bẫy cần tránh):</b> Nếu bỏ quên số mũ hợp tác <code>n = ' + String(tp.nHill) + '</code> (tính nhầm theo Michaelis–Menten <code>[S] / (K<sub>0.5</sub> + [S])</code>) sẽ cho kết quả sai lệch nghiêm trọng ở vùng ngoài điểm uốn <code>[S] ≠ K<sub>0.5</sub></code>!</p>'
    };
  };

  /* ------------------------------------------------------------------------
     6. Topic 410 (Cấp 4 — Di Truyền Quần Thể & Số Lượng):
        Hệ Số Di Truyền Nghĩa Hẹp h² = V_A / V_P & Phương Trình Chọn Giống R = h²·S
     ------------------------------------------------------------------------ */
  G[410] = function (rng) {
    rng = rng || defaultRng;
    var tuples = [
      { m0: 500, vp: 1600, ve: 700, vdi: 260, va: 640, h2Str: '0.40', mSel: 650, sDiff: 150, rGain: 60, m1: 560 },
      { m0: 400, vp: 1000, ve: 450, vdi: 200, va: 350, h2Str: '0.35', mSel: 600, sDiff: 200, rGain: 70, m1: 470 },
      { m0: 800, vp: 2000, ve: 900, vdi: 300, va: 800, h2Str: '0.40', mSel: 950, sDiff: 150, rGain: 60, m1: 860 },
      { m0: 600, vp: 1200, ve: 500, vdi: 400, va: 300, h2Str: '0.25', mSel: 760, sDiff: 160, rGain: 40, m1: 640 },
      { m0: 300, vp: 800, ve: 320, vdi: 80, va: 400, h2Str: '0.50', mSel: 420, sDiff: 120, rGain: 60, m1: 360 },
      { m0: 1200, vp: 2500, ve: 1100, vdi: 650, va: 750, h2Str: '0.30', mSel: 1500, sDiff: 300, rGain: 90, m1: 1290 },
      { m0: 450, vp: 1500, ve: 600, vdi: 225, va: 675, h2Str: '0.45', mSel: 650, sDiff: 200, rGain: 90, m1: 540 }
    ];
    var tp = rng.pick(tuples);
    var ansStr = String(tp.m1);

    return {
      title: 'Biến Số Thực Nghiệm Mới: Hệ Số Di Truyền Nghĩa Hẹp h² & Phương Trình Nhà Chọn Giống R = h²·S',
      statementHtml: 'Một quần thể cá rô phi xuất phát có khối lượng cơ thể trung bình <code>M₀ = ' + String(tp.m0) + ' g</code> và tổng phương sai kiểu hình <code>V<sub>P</sub> = ' + String(tp.vp) + ' g²</code>, trong đó phương sai môi trường là <code>V<sub>E</sub> = ' + String(tp.ve) + ' g²</code>, tổng phương sai trội và tương tác át chế là <code>V<sub>D</sub> + V<sub>I</sub> = ' + String(tp.vdi) + ' g²</code>, phần còn lại là phương sai di truyền cộng gộp <code>V<sub>A</sub></code>. Nhà chọn giống tuyển chọn nhóm cá bố mẹ ưu tú có khối lượng trung bình <code>M<sub>chọn</sub> = ' + String(tp.mSel) + ' g</code> cho giao phối ngẫu nhiên. Tính khối lượng trung bình kỳ vọng <code>M₁</code> của đàn cá con <code>F₁</code> nuôi trong cùng điều kiện môi trường (theo <code>g</code>).',
      unit: 'g',
      acceptedAnswers: buildTwins([ansStr, ansStr + '.0']),
      tolerance: { value: tp.m1, relTol: 0.005, absTol: 1 },
      answerDisplay: ansStr,
      hintHtml: 'Tìm phương sai cộng gộp <code>V<sub>A</sub> = V<sub>P</sub> − V<sub>E</sub> − (V<sub>D</sub> + V<sub>I</sub>) = ' + String(tp.va) + ' g²</code>, tính hệ số di truyền nghĩa hẹp <code>h² = V<sub>A</sub> ÷ V<sub>P</sub></code>, rồi áp dụng <code>R = h² × (M<sub>chọn</sub> − M₀)</code> và <code>M₁ = M₀ + R</code>.',
      solutionHtml: '<p><b>Bước 1 (Tách phương sai di truyền cộng gộp V<sub>A</sub> &amp; Tính hệ số di truyền nghĩa hẹp h²):</b> Theo phân tích phương sai kiểu hình <code>V<sub>P</sub> = V<sub>A</sub> + V<sub>D</sub> + V<sub>I</sub> + V<sub>E</sub></code>, chỉ có thành phần cộng gộp <code>V<sub>A</sub></code> quyết định sự giống nhau ổn định giữa bố mẹ và con:</p><div class="math-block">V<sub>A</sub> = ' + String(tp.vp) + ' − ' + String(tp.ve) + ' − ' + String(tp.vdi) + ' = ' + String(tp.va) + ' g² &nbsp;⇒&nbsp; h² = ' + FE('V<sub>A</sub>', 'V<sub>P</sub>') + ' = ' + FE(tp.va, tp.vp) + ' = ' + tp.h2Str + '</div><p><b>Bước 2 (Tính chênh lệch chọn lọc S &amp; Đáp ứng chọn lọc R theo phương trình Lush):</b></p><div class="math-block">S = M<sub>chọn</sub> − M₀ = ' + String(tp.mSel) + ' − ' + String(tp.m0) + ' = ' + String(tp.sDiff) + ' g &nbsp;⇒&nbsp; R = h² × S = ' + tp.h2Str + ' × ' + String(tp.sDiff) + ' = ' + String(tp.rGain) + ' g</div><p><b>Bước 3 (Tính khối lượng trung bình kỳ vọng ở thế hệ F₁):</b> Cộng đáp ứng chọn lọc <code>R</code> vào trung bình quần thể gốc <code>M₀</code>:</p><div class="math-block">M₁ = M₀ + R = ' + String(tp.m0) + ' + ' + String(tp.rGain) + ' = <b>' + ansStr + ' g</b></div><p><b>Bước 4 (Kiểm chứng di truyền học &amp; Bẫy cần tránh):</b> Bẫy nguy hiểm nhất là dùng nhầm hệ số di truyền nghĩa rộng <code>H² = (V<sub>A</sub> + V<sub>D</sub> + V<sub>I</sub>) ÷ V<sub>P</sub></code> thay vì <code>h² = V<sub>A</sub> ÷ V<sub>P</sub></code> (vì tổ hợp trội <code>V<sub>D</sub></code> và át chế <code>V<sub>I</sub></code> bị phá vỡ khi giảm phân tạo giao tử)!</p>'
    };
  };

  /* ------------------------------------------------------------------------
     7. Topic 411 (Cấp 4 — Sinh Lý Động Vật & Nội Môi Lâm Sàng):
        Phương Trình Đệm Bicarbonat Máu Động Mạch Henderson–Hasselbalch
     ------------------------------------------------------------------------ */
  G[411] = function (rng) {
    rng = rng || defaultRng;
    var tuples = [
      { state: 'lên cơn hen phế quản cấp (ứ đọng CO₂)', hco3: '24.0', pco2: '80.0', co2Diss: '2.40', ratio: 10, logStr: '1.00', ph: 7.1, phStr: '7.10', shortStr: '7.1' },
      { state: 'nghỉ ngơi khỏe mạnh ở trạng thái sinh lý chuẩn', hco3: '24.0', pco2: '40.0', co2Diss: '1.20', ratio: 20, logStr: '1.30', ph: 7.4, phStr: '7.40', shortStr: '7.4' },
      { state: 'tăng thông khí cấp tính khi mới leo núi cao', hco3: '24.0', pco2: '20.0', co2Diss: '0.60', ratio: 40, logStr: '1.60', ph: 7.7, phStr: '7.70', shortStr: '7.7' },
      { state: 'nhiễm toan ceton đái tháo đường có thở nhanh bù trừ', hco3: '6.0', pco2: '25.0', co2Diss: '0.75', ratio: 8, logStr: '0.90', ph: 7.0, phStr: '7.00', shortStr: '7' },
      { state: 'nhiễm toan chuyển hóa nhẹ đã bù hô hấp một phần', hco3: '14.4', pco2: '30.0', co2Diss: '0.90', ratio: 16, logStr: '1.20', ph: 7.3, phStr: '7.30', shortStr: '7.3' },
      { state: 'nhiễm kiềm chuyển hóa do nôn mất nhiều dịch vị HCl', hco3: '38.4', pco2: '40.0', co2Diss: '1.20', ratio: 32, logStr: '1.50', ph: 7.6, phStr: '7.60', shortStr: '7.6' },
      { state: 'suy hô hấp phối hợp toan chuyển hóa nặng', hco3: '7.5', pco2: '50.0', co2Diss: '1.50', ratio: 5, logStr: '0.70', ph: 6.8, phStr: '6.80', shortStr: '6.8' }
    ];
    var tp = rng.pick(tuples);

    return {
      title: 'Biến Số Thực Nghiệm Mới: Khí Máu Động Mạch & Hệ Đệm Bicarbonat Henderson–Hasselbalch',
      statementHtml: 'Phân tích mẫu khí máu động mạch ở <code>37 °C</code> của một người đang ' + tp.state + ' ghi nhận nồng độ bicarbonat <code>[HCO₃⁻] = ' + tp.hco3 + ' mM</code> và phân áp <code>pCO₂ = ' + tp.pco2 + ' mmHg</code>. Áp dụng phương trình Henderson–Hasselbalch <code>pH = 6.10 + log₁₀([HCO₃⁻] ÷ (0.03 × pCO₂))</code> (lấy <code>log₁₀(2) = 0.30</code>), tính giá trị <code>pH</code> máu động mạch của người này.',
      unit: '',
      acceptedAnswers: buildTwins([tp.phStr, tp.shortStr]),
      tolerance: { value: tp.ph, relTol: 0.005, absTol: 0.02 },
      answerDisplay: tp.phStr,
      hintHtml: 'Quy đổi phân áp <code>pCO₂</code> sang nồng độ <code>CO₂</code> hòa tan: <code>0.03 × ' + tp.pco2 + ' = ' + tp.co2Diss + ' mM</code>, lập tỉ số <code>[HCO₃⁻] ÷ [CO₂] = ' + String(tp.ratio) + '</code>, tính <code>log₁₀(' + String(tp.ratio) + ') = ' + tp.logStr + '</code> rồi cộng với <code>pK\'<sub>a</sub> = 6.10</code>.',
      solutionHtml: '<p><b>Bước 1 (Quy đổi phân áp pCO₂ sang nồng độ CO₂ hòa tan theo định luật Henry):</b> Ở <code>37 °C</code> trong huyết tương, hệ số hòa tan của <code>CO₂</code> là <code>0.03 mM/mmHg</code>:</p><div class="math-block">[CO₂]<sub>hòa tan</sub> = 0.03 × ' + tp.pco2 + ' = ' + tp.co2Diss + ' mM</div><p><b>Bước 2 (Tính tỉ số bazơ liên hợp trên axit yếu &amp; Giá trị lôgarit thập phân):</b> Chia <code>[HCO₃⁻] = ' + tp.hco3 + ' mM</code> cho <code>' + tp.co2Diss + ' mM</code> (sử dụng <code>log₁₀(10) = 1.00</code> và <code>log₁₀(2) = 0.30</code>):</p><div class="math-block">' + FE('[HCO₃⁻]', '0.03 × pCO₂') + ' = ' + FE(tp.hco3, tp.co2Diss) + ' = ' + String(tp.ratio) + ' &nbsp;⇒&nbsp; log₁₀(' + String(tp.ratio) + ') = ' + tp.logStr + '</div><p><b>Bước 3 (Cộng với hằng số pK\'<sub>a</sub> = 6.10 tìm pH máu động mạch):</b></p><div class="math-block">pH = 6.10 + ' + tp.logStr + ' = <b>' + tp.phStr + '</b></div><p><b>Bước 4 (Đối chiếu sinh lý lâm sàng &amp; Bẫy cần tránh):</b> Chuẩn máu động mạch bình thường có tỉ số <code>[HCO₃⁻] / [CO₂] = 24 / 1.2 = 20</code> ứng với <code>pH = 7.40</code>. Bẫy phổ biến nhất là quên nhân <code>pCO₂</code> với hệ số hòa tan <code>0.03</code> (chia thẳng <code>' + tp.hco3 + ' / ' + tp.pco2 + '</code> làm kết quả tụt xuống dưới <code>6.10</code>)!</p>'
    };
  };

  /* ------------------------------------------------------------------------
     8. Topic 412 (Cấp 4 — Tin Sinh Học & Tiến Hóa Phân Tử IBO):
        Xác Suất Gặp Bộ Ba Kết Thúc (UAA, UAG, UGA) Trên Khung Đọc mARN Ngẫu Nhiên
     ------------------------------------------------------------------------ */
  G[412] = function (rng) {
    rng = rng || defaultRng;
    var tuples = [
      { pA: 30, pU: 30, pG: 20, pX: 20, uaa: '2.70', uag: '1.80', uga: '1.80', ans: 6.3, ansStr: '6.3', alt: ['6.30'] },
      { pA: 40, pU: 30, pG: 15, pX: 15, uaa: '4.80', uag: '1.80', uga: '1.80', ans: 8.4, ansStr: '8.4', alt: ['8.40'] },
      { pA: 20, pU: 20, pG: 30, pX: 30, uaa: '0.80', uag: '1.20', uga: '1.20', ans: 3.2, ansStr: '3.2', alt: ['3.20'] },
      { pA: 35, pU: 20, pG: 20, pX: 25, uaa: '2.45', uag: '1.40', uga: '1.40', ans: 5.25, ansStr: '5.25', alt: [] },
      { pA: 25, pU: 40, pG: 15, pX: 20, uaa: '2.50', uag: '1.50', uga: '1.50', ans: 5.5, ansStr: '5.5', alt: ['5.50'] },
      { pA: 20, pU: 25, pG: 30, pX: 25, uaa: '1.00', uag: '1.50', uga: '1.50', ans: 4, ansStr: '4', alt: ['4.0', '4.00'] },
      { pA: 40, pU: 40, pG: 10, pX: 10, uaa: '6.40', uag: '1.60', uga: '1.60', ans: 9.6, ansStr: '9.6', alt: ['9.60'] }
    ];
    var tp = rng.pick(tuples);
    var fA = (tp.pA / 100).toFixed(2);
    var fU = (tp.pU / 100).toFixed(2);
    var fG = (tp.pG / 100).toFixed(2);

    return {
      title: 'Biến Số Thực Nghiệm Mới: Tin Sinh Học Khung Đọc Mở ORF & Xác Suất Bộ Ba Kết Thúc',
      statementHtml: 'Khi quét chú giải hệ gen bằng thuật toán tin sinh học trên một trình tự mARN ngẫu nhiên có thành phần ribonucleotide phân bố độc lập là <code>A = ' + String(tp.pA) + '%</code>, <code>U = ' + String(tp.pU) + '%</code>, <code>G = ' + String(tp.pG) + '%</code> và <code>X = ' + String(tp.pX) + '%</code>. Tính tổng xác suất (theo <code>%</code>) để một bộ ba ngẫu nhiên đúng khung đọc chuẩn (mã di truyền nhân chuẩn phổ quát) rơi vào một trong <code>3</code> bộ ba kết thúc dịch mã (<code>UAA</code>, <code>UAG</code>, <code>UGA</code>).',
      unit: '%',
      acceptedAnswers: buildTwins([tp.ansStr].concat(tp.alt)),
      tolerance: { value: tp.ans, relTol: 0.005, absTol: 0.03 },
      answerDisplay: tp.ansStr,
      hintHtml: 'Ba biến cố bộ ba kết thúc xung khắc đôi một: tính <code>P(UAA) = p<sub>U</sub>·p<sub>A</sub>²</code>, <code>P(UAG) = p<sub>U</sub>·p<sub>A</sub>·p<sub>G</sub></code> và <code>P(UGA) = p<sub>U</sub>·p<sub>G</sub>·p<sub>A</sub></code> rồi cộng tổng theo <code>%</code>.',
      solutionHtml: '<p><b>Bước 1 (Chuyển tỉ lệ phần trăm bazơ sang tần số xác suất độc lập):</b> Tổng 4 loại đơn phân <code>' + String(tp.pA) + '% + ' + String(tp.pU) + '% + ' + String(tp.pG) + '% + ' + String(tp.pX) + '% = 100%</code>, ứng với <code>p<sub>A</sub> = ' + fA + '</code>, <code>p<sub>U</sub> = ' + fU + '</code>, <code>p<sub>G</sub> = ' + fG + '</code>.</p><p><b>Bước 2 (Tính xác suất riêng của từng bộ ba kết thúc UAA, UAG, UGA):</b> Nhân xác suất độc lập của 3 vị trí ribonucleotide trong mỗi codon:</p><div class="math-block">P(UAA) = ' + fU + ' × ' + fA + ' × ' + fA + ' = ' + tp.uaa + '% &nbsp;;&nbsp; P(UAG) = P(UGA) = ' + fU + ' × ' + fA + ' × ' + fG + ' = ' + tp.uag + '%</div><p><b>Bước 3 (Cộng xác suất 3 biến cố xung khắc tìm P<sub>Stop</sub>):</b></p><div class="math-block">P(Stop) = ' + tp.uaa + '% + ' + tp.uag + '% + ' + tp.uga + '% = <b>' + tp.ansStr + '%</b></div><p><b>Bước 4 (Kiểm chứng bằng hằng đẳng thức nhân tử chung &amp; Bẫy cần tránh):</b> Kiểm tra nhanh <code>p<sub>U</sub> · p<sub>A</sub> · (p<sub>A</sub> + 2p<sub>G</sub>) = ' + fU + ' × ' + fA + ' × (' + fA + ' + 2 × ' + fG + ') = ' + tp.ansStr + '%</code> (khớp 100%). Tránh hai bẫy kinh điển: bỏ sót bộ ba <code>UGA</code> (chỉ tính <code>UAA + UAG</code>) hoặc gộp nhầm bộ ba mã hóa Tryptophan <code>UGG</code> vào nhóm kết thúc!</p>'
    };
  };

  /* ========================================================================
     PHẦN 2: 4 BỘ ĐỀ THI OLYMPIAD SINH HỌC SENIOR MỚI (2 CẤP 3 + 2 CẤP 4 = 32 CÂU)
     ======================================================================== */
  window.EXAM_SETS_DATA = window.EXAM_SETS_DATA || [];
  var E = window.EXAM_SETS_DATA;

  /* ------------------------------------------------------------------------
     BỘ ĐỀ SENIOR MỚI 1 (CẤP 3 — LỚP 10–11 CHUYÊN): USABO OPEN & BBO ANH QUỐC
     ------------------------------------------------------------------------ */
  E.push({
    id: 'bio_exam_14',
    level: 3,
    sourceBadge: 'USABO Open & British Biology Olympiad (BBO)',
    title: 'Đề Thi Số 14 (Cấp 3): Quang Phổ Sinh Hóa, Điều Hòa Phiên Mã & Điện Sinh Lý Nơron',
    subtitle: 'Độ truyền quang Beer–Lambert, phiên mã dở dang operon trp, đảo sinh địa lý MacArthur–Wilson, cơ chế trượt sợi cơ sarcomere, giải trình tự Sanger & bisulfit CpG, hệ số lưu sắc ký Rf, cộng gộp EPSP–IPSP và cạnh tranh Lotka–Volterra.',
    description: 'Mô phỏng đề thi USABO Open & BBO Vương quốc Anh cấp THPT Chuyên: tích hợp kỹ thuật phân tích quang phổ – sắc ký, di truyền biểu sinh – operon nhân sơ, điện sinh lý màng tế bào và sinh thái học định lượng.',
    durationMinutes: 75,
    questions: [
      {
        type: 'mcq',
        points: 1.0,
        domain: 'cell',
        topicId: 309,
        subExam: 2,
        sourceTag: 'USABO Open Biochemistry',
        promptHtml: '<p>Một dung dịch sắc tố anthocyanin đo trong cuvet chuẩn <code>ℓ = 1.0 cm</code> ở bước sóng hấp phụ cực đại có độ truyền quang <code>T = 10.0%</code> (<code>I ÷ I₀ = 0.10</code>). Nếu lấy dung dịch này pha loãng bằng đệm trong suốt gấp <code>2</code> lần rồi đo lại trong cùng cuvet <code>ℓ = 1.0 cm</code> (biết định luật Beer–Lambert <code>A = −log₁₀(T) = ε · ℓ · C</code> nghiệm đúng tuyến tính và <code>10<sup>0.5</sup> ≈ 3.162</code>), nhận định nào sau đây đúng về độ hấp phụ <code>A\'</code> và độ truyền quang <code>T\'</code> sau pha loãng?</p>',
        options: [
          { key: 'A', html: '<code>A\' = 0.50</code> và <code>T\' ≈ 31.6%</code> (độ hấp phụ giảm một nửa, nhưng độ truyền quang tăng gấp <code>3.162</code> lần chứ không phải <code>2</code> lần)' },
          { key: 'B', html: '<code>A\' = 0.50</code> và <code>T\' = 20.0%</code> (cả độ hấp phụ lẫn độ truyền quang đều biến thiên tuyến tính theo nồng độ)' },
          { key: 'C', html: '<code>A\' = 2.00</code> và <code>T\' = 5.0%</code> (pha loãng làm phân tử phân tán rộng hơn nên cản sáng gấp đôi)' },
          { key: 'D', html: '<code>A\' = 1.00</code> và <code>T\' = 50.0%</code> (độ hấp phụ không phụ thuộc nồng độ khi bề dày cuvet giữ nguyên)' }
        ],
        correctOption: 'A',
        explanationHtml: '<p><b>Bước 1: Phân tích quan hệ lôgarit giữa Độ truyền quang <code>T</code> và Độ hấp phụ <code>A</code>:</b> Ở mẫu ban đầu có <code>T = 10.0% = 0.10</code> nên độ hấp phụ là <code>A = −log₁₀(0.10) = 1.00</code>. Theo định luật Beer–Lambert <code>A = ε · ℓ · C</code>, chỉ có <b>độ hấp phụ <code>A</code></b> tỉ lệ thuận bậc nhất với nồng độ <code>C</code>; khi pha loãng gấp <code>2</code> lần (<code>C\' = C ÷ 2</code>) trong cùng cuvet <code>1.0 cm</code> thì:</p><div class="math-block">A\' = ' + FE('A', '2') + ' = ' + FE('1.00', '2') + ' = 0.50 &nbsp;⇒&nbsp; T\' = 10<sup>−A\'</sup> = 10<sup>−0.50</sup> = ' + FE('1', '3.162') + ' ≈ 0.3162 = 31.6%</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (ĐÚNG):</b> Nồng độ giảm một nửa làm độ hấp phụ giảm tuyến tính một nửa còn <code>A\' = 0.50</code>, tương đương căn bậc hai của độ truyền quang ban đầu <code>T\' = √(0.10) ≈ 0.3162 = 31.6%</code> (tăng gấp <code>3.162</code> lần so với <code>10.0%</code>).</li><li><b>Phương án B (SAI):</b> Mắc ngụy biện tuyến tính hóa độ truyền quang: độ truyền quang <code>T = 10<sup>−εℓC</sup></code> suy giảm theo hàm mũ chứ không tỉ lệ nghịch tuyến tính với nồng độ nên <code>T\'</code> không bằng <code>20.0%</code>.</li><li><b>Phương án C (SAI):</b> Ngược chiều vật lý quang học vì pha loãng làm giảm mật độ phân tử hấp phụ trên đường đi của chùm tia nên <code>A\'</code> phải giảm chứ không thể tăng lên <code>2.00</code>.</li><li><b>Phương án D (SAI):</b> Quên sự phụ thuộc tuyến tính của <code>A</code> vào nồng độ mol <code>C</code> trong biểu thức <code>A = ε · ℓ · C</code>.</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'mol',
        topicId: 310,
        subExam: 1,
        sourceTag: 'USABO Molecular Genetics',
        promptHtml: '<p>Ở vi khuẩn <i>E. coli</i> mang đột biến mất chức năng gen điều hòa <code>trpR⁻</code> (protein ức chế <code>TrpR</code> bị hỏng hoàn toàn không gắn được vào vùng vận hành <code>O</code>), nhưng vùng dẫn đầu <code>trpL</code> vẫn nguyên vẹn kiểu dại (<code>trpL⁺</code>). Khi chuyển chủng vi khuẩn <code>trpR⁻ trpL⁺</code> này từ môi trường cạn kiệt Tryptophan sang môi trường dư thừa Tryptophan, mức phiên mã các gen cấu trúc <code>trpE–A</code> thay đổi như thế nào?</p>',
        options: [
          { key: 'A', html: 'Giữ nguyên ở mức cực đại không giảm chút nào vì không còn phức <code>TrpR–Tryptophan</code> khóa vùng vận hành <code>O</code>.' },
          { key: 'B', html: 'Giảm hoàn toàn về mức nền kiểu dại (<code>560</code> lần) vì vùng dẫn đầu <code>trpL</code> tự động bù trừ toàn bộ chức năng khóa khởi đầu của <code>TrpR</code>.' },
          { key: 'C', html: 'Vẫn giảm khoảng <code>8</code> đến <code>10</code> lần nhờ ribôxôm trượt nhanh qua hai bộ ba mã hóa Trp ở vùng <code>trpL</code>, thúc đẩy hình thành kẹp tóc kết thúc phiên mã sớm <code>3–4</code> (cơ chế <i>attenuation</i>).' },
          { key: 'D', html: 'Tăng gấp <code>8</code> lần vì Tryptophan tự do trực tiếp gắn hoạt hóa ARN polymerase tại vùng khởi động <code>P<sub>trp</sub></code>.' }
        ],
        correctOption: 'C',
        explanationHtml: '<p><b>Bước 1: Phân tách hai tầng điều hòa độc lập của operon <i>trp</i> ở nhân sơ (Charles Yanofsky):</b> Ở chủng kiểu dại <code>trpR⁺ trpL⁺</code>, khi dư thừa Tryptophan có hai chốt phanh nối tiếp nhân với nhau: (1) Protein ức chế <code>TrpR</code> gắn đồng ức chế Trp khóa vùng <code>O</code> làm giảm khởi đầu phiên mã khoảng <code>70</code> lần; (2) Các bản phiên mã lọt qua vùng <code>O</code> tiếp tục chịu cơ chế <b>phiên mã dở dang (<i>attenuation</i>)</b> tại đoạn dẫn đầu <code>trpL</code> làm giảm thêm khoảng <code>8</code> đến <code>10</code> lần:</p><div class="math-block">Kiểu dại (trpR⁺ trpL⁺): giảm 70 × 8 = 560 lần &nbsp;|&nbsp; Đột biến (trpR⁻ trpL⁺): mất tầng 1 (×1), giữ nguyên tầng 2 (giảm ~8–10 lần)</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Bỏ sót hoàn toàn cơ chế điều hòa tầng thứ hai tại vùng <code>trpL</code> vốn không hề cần sự tham gia của protein <code>TrpR</code> mà cảm nhận trực tiếp mức nạp <code>tARN<sup>Trp</sup></code> qua tốc độ dịch mã của ribôxôm.</li><li><b>Phương án B (SAI):</b> Khi mất <code>TrpR</code>, ARN polymerase vẫn khởi đầu phiên mã tự do tại promoter (mất hệ số phanh <code>70</code> lần), nên <code>trpL</code> chỉ kìm hãm được <code>~8–10</code> lần chứ không đạt mức <code>560</code> lần của kiểu dại.</li><li><b>Phương án C (ĐÚNG):</b> Khi dư thừa Tryptophan (giàu <code>Trp-tARN<sup>Trp</sup></code>), ribôxôm dịch mã không bị khựng ở hai bộ ba <code>UGG</code> của vùng <code>1</code> và che lấp vùng <code>2</code> của mARN <code>trpL</code>, buộc vùng <code>3</code> bắt cặp với vùng <code>4</code> tạo kẹp tóc giàu <code>G≡X</code> theo sau chuỗi <code>poly-U</code> làm ARN polymerase rơi khỏi khuôn ADN trước khi tới <code>trpE</code>, giảm phiên mã <code>8–10</code> lần.</li><li><b>Phương án D (SAI):</b> Operon <i>trp</i> là hệ tổng hợp đồng hóa chịu điều hòa âm tính (dư thừa sản phẩm cuối luôn ức chế chứ không bao giờ kích thích phiên mã).</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'eco',
        topicId: 312,
        subExam: 2,
        sourceTag: 'BBO Quantitative Ecology',
        promptHtml: '<p>Theo lý thuyết cân bằng đảo sinh địa lý của MacArthur và Wilson, xét hai hòn đảo núi lửa ngoài khơi tiếp nhận sinh vật từ cùng một vùng nguồn đất liền: <b>Đảo X</b> nằm gần đất liền và có diện tích lớn; <b>Đảo Y</b> nằm rất xa đất liền và có diện tích nhỏ. Khi cả hai đảo đạt trạng thái cân bằng động về số lượng loài, kết luận nào sau đây là chính xác?</p>',
        options: [
          { key: 'A', html: 'Đảo X có tốc độ nhập cư thấp hơn nhưng tốc độ tuyệt chủng cao hơn Đảo Y nên số loài cân bằng <code>S*</code> thấp hơn.' },
          { key: 'B', html: 'Tại trạng thái cân bằng <code>S*</code>, mọi hoạt động nhập cư loài mới và tuyệt chủng cục bộ trên cả hai đảo đều dừng hoàn toàn bằng <code>0</code>.' },
          { key: 'C', html: 'Đảo X có đường cong nhập cư cao hơn (do gần đất liền) và đường cong tuyệt chủng thấp hơn (do diện tích lớn, quần thể đông ít bị biến động ngẫu nhiên), nên đạt số loài cân bằng <code>S*<sub>X</sub></code> lớn hơn hẳn <code>S*<sub>Y</sub></code>.' },
          { key: 'D', html: 'Hai đảo luôn tiến tới cùng một số loài cân bằng <code>S*<sub>X</sub> = S*<sub>Y</sub></code> bằng đúng một nửa quỹ loài đất liền <code>P ÷ 2</code>.' }
        ],
        correctOption: 'C',
        explanationHtml: '<p><b>Bước 1: Phân tích hiệu ứng Khoảng cách (<i>distance effect</i>) và hiệu ứng Diện tích (<i>area effect</i>) trên đồ thị MacArthur–Wilson:</b> Giao điểm cân bằng <code>I(S*) = E(S*)</code> phụ thuộc vào hai biến địa lý độc lập: khoảng cách tới đất liền quyết định hệ số nhập cư cực đại <code>I<sub>max</sub></code>, còn diện tích đảo quyết định kích thước quần thể và hệ số tuyệt chủng <code>e</code>:</p><div class="math-block">Gần đất liền ⇒ I<sub>X</sub>(S) &gt; I<sub>Y</sub>(S) &nbsp;;&nbsp; Diện tích lớn ⇒ E<sub>X</sub>(S) &lt; E<sub>Y</sub>(S) &nbsp;⇒&nbsp; Giao điểm S*<sub>X</sub> &gt;&gt; S*<sub>Y</sub></div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Đảo ngược hoàn toàn cả hai quy luật sinh địa lý: đảo gần đất liền phải dễ đón sinh vật phát tán tới hơn (nhập cư cao hơn) và đảo rộng phải có nơi cư trú phong phú hơn (tuyệt chủng thấp hơn).</li><li><b>Phương án B (SAI):</b> Cân bằng MacArthur–Wilson là <b>cân bằng động</b> (<code>I(S*) = E(S*) &gt; 0</code>): số lượng loài ổn định quanh <code>S*</code> nhưng thành phần loài vẫn liên tục luân chuyển (<i>species turnover</i>) chứ không dừng ở <code>0</code>.</li><li><b>Phương án C (ĐÚNG):</b> Đảo X hội tụ cả hai lợi thế tối ưu (gần nguồn phát tán nâng cao đường <code>I(S)</code> và diện tích rộng hạ thấp đường <code>E(S)</code>), làm giao điểm cân bằng dịch mạnh sang phải nên độ giàu loài cân bằng <code>S*<sub>X</sub></code> vượt trội so với đảo nhỏ xa bờ Y.</li><li><b>Phương án D (SAI):</b> Giá trị <code>S* = (I<sub>max</sub> · P) ÷ (I<sub>max</sub> + E<sub>max</sub>)</code> chỉ bằng <code>P ÷ 2</code> trong trường hợp đặc biệt <code>I<sub>max</sub> = E<sub>max</sub></code> chứ không phải hằng số chung cho mọi đảo.</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'anim',
        topicId: 311,
        subExam: 4,
        sourceTag: 'Olympic 30/4 Sinh Lý Động Vật',
        promptHtml: '<p>Khảo sát cấu trúc siêu hiển vi của một đơn vị co cơ vân (<i>sarcomere</i>) theo mô hình trượt sợi của Huxley và Niedergerke, kết hợp ghi điện thế màng tế bào thần kinh – cơ ở người (<code>37 °C</code>). Xác định tính Đúng/Sai của mỗi mệnh đề sau:</p>',
        statements: [
          { html: 'Khi sợi cơ co đẳng trương rút ngắn chiều dài sarcomere từ <code>2.60 μm</code> xuống <code>2.00 μm</code> (hai đầu sợi mảnh đối diện chưa chồng lấp nhau), chiều dài dải tối <code>A</code> giữ nguyên không đổi còn dải sáng <code>I</code> và vùng <code>H</code> đều thu hẹp lại.', isTrue: true },
          { html: 'Trong quá trình cơ co rút ngắn, bản thân từng phân tử sợi dày myosin và sợi mảnh actin tự xoắn lò xo ngắn đi khoảng <code>30%</code> chiều dài phân tử nhờ năng lượng thủy phân <code>ATP</code>.', isTrue: false },
          { html: 'Nếu nồng độ ion <code>K⁺</code> dịch ngoại bào tăng cấp tính từ <code>4.0 mM</code> lên <code>14.0 mM</code> (tăng kali máu), độ lớn giá trị tuyệt đối của <code>E<sub>K</sub></code> giảm khiến màng nơron và cơ tim bị khử cực một phần (điện thế nghỉ ít âm hơn).', isTrue: true },
          { html: 'Tại đỉnh xung điện thế hoạt động của nơron, điện thế màng <code>V<sub>m</sub></code> vọt lên giá trị dương lớn hơn hẳn điện thế cân bằng Nernst <code>E<sub>Na</sub></code> vì cả kênh <code>Na⁺</code> lẫn kênh <code>K⁺</code> đều đóng kín hoàn toàn.', isTrue: false }
        ],
        explanationHtml: '<p><b>Bước 1: Cơ chế cốt lõi của mô hình trượt sợi cơ vân &amp; Điện thế màng Nernst / GHK:</b> Trong sarcomere, chiều dài dải tối <code>A</code> bằng đúng chiều dài sợi dày myosin (<code>L<sub>A</sub> = const</code>), vùng sáng giữa <code>H = L − 2L<sub>actin</sub></code> và mỗi nửa dải <code>I</code> ở hai bên thỏa mãn <code>L<sub>I</sub> = L − L<sub>A</sub></code>. Trên màng kích thích ở <code>37 °C</code>, <code>V<sub>m</sub></code> luôn nằm trong khoảng bị chặn bởi các điện thế cân bằng ion <code>E<sub>K</sub> ≤ V<sub>m</sub> ≤ E<sub>Na</sub></code>.</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) (ĐÚNG):</b> Khi chiều dài sarcomere <code>L</code> giảm từ <code>2.60 μm</code> xuống <code>2.00 μm</code>, sợi mảnh actin trượt sâu vào giữa các sợi dày myosin: sợi dày không đổi độ dài nên dải <code>A</code> bất biến, trong khi vùng không chồng lấp (dải <code>I = L − L<sub>A</sub></code> và dải <code>H = L − 2L<sub>actin</sub></code>) cùng giảm đúng <code>0.60 μm</code>.</li><li><b>b) (SAI):</b> Bản chất cơ chế trượt sợi là các đầu cầu nối ngang myosin gắn – gập – nhả kéo sợi actin trượt dọc trên sợi myosin, còn <b>chiều dài riêng của từng sợi dày myosin và từng sợi mảnh actin hoàn toàn không đổi</b>!</li><li><b>c) (ĐÚNG):</b> Khi <code>[K⁺]<sub>ngoài</sub></code> tăng từ <code>4.0 mM</code> lên <code>14.0 mM</code> (với <code>[K⁺]<sub>trong</sub> = 140 mM</code>), <code>E<sub>K</sub> = 61.5 × log₁₀(C<sub>ngoài</sub> ÷ C<sub>trong</sub>)</code> dịch chuyển từ khoảng <code>−95 mV</code> lên <code>−61.5 mV</code> (ít âm hơn), làm giảm gradient đẩy <code>K⁺</code> ra ngoài và gây khử cực màng nghỉ nguy hiểm cho dẫn truyền cơ tim.</li><li><b>d) (SAI):</b> Tại đỉnh điện thế hoạt động, kênh <code>Na⁺</code> mở ồ ạt làm <code>P<sub>Na</sub> ≫ P<sub>K</sub></code> kéo <code>V<sub>m</sub></code> tiến sát về phía <code>E<sub>Na</sub></code> (<code>≈ +55</code> đến <code>+62 mV</code>), nhưng do vẫn còn dòng rò/mở sớm <code>K⁺</code> nên <code>V<sub>m</sub></code> luôn <b>nhỏ hơn <code>E<sub>Na</sub></code></b> chứ không bao giờ vượt quá giới hạn nhiệt động <code>E<sub>Na</sub></code>!</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'mol',
        topicId: 310,
        subExam: 3,
        sourceTag: 'USABO Epigenetics & Sequencing',
        promptHtml: '<p>Một nhóm nghiên cứu khảo sát trạng thái methyl hóa đảo <code>CpG</code> liên quan đến lôcut gen <i>Igf2</i> ở chuột bằng kỹ thuật xử lý hóa học natri bisulfit kết hợp PCR và giải trình tự Sanger sử dụng dideoxynucleotide (<code>ddNTP</code>). Xác định tính Đúng/Sai của mỗi mệnh đề sau:</p>',
        statements: [
          { html: 'Phân tử <code>ddNTP</code> dùng trong giải trình tự Sanger làm dừng kéo dài mạch ADN mới vì thiếu nhóm <code>3\'-OH</code> trên vòng đường pentose nên không thể hình thành liên kết phôtphođieste với nucleotide kế tiếp.', isTrue: true },
          { html: 'Xử lý ADN mạch đơn bằng natri bisulfit khử amin hóa chọn lọc các gốc Xitôzin không methyl hóa (<code>X</code>) thành Uraxin (<code>U</code>), trong khi các gốc <code>5-methylxitôzin</code> (<code>5-mX</code>) kháng phản ứng này và vẫn được đọc là <code>X</code> sau PCR.', isTrue: true },
          { html: 'Ở chuột, gen <i>Igf2</i> bị in vết bất hoạt trên nhiễm sắc thể nguồn mẹ (chỉ alen nhận từ bố biểu hiện); do đó phép lai thuận <code>♂ AA × ♀ aa</code> và phép lai nghịch <code>♂ aa × ♀ AA</code> đều cho <code>100%</code> chuột con <code>F₁</code> có kích thước cơ thể chuẩn giống hệt nhau.', isTrue: false },
          { html: 'Nếu tăng tỉ lệ <code>[ddGTP] ÷ [dGTP]</code> trong ống phản ứng Sanger lên rất cao (ví dụ <code>5 : 1</code>), chiều dài trung bình của các đoạn ADN mới tổng hợp sẽ tăng vọt giúp đọc rõ các vùng trình tự ở rất xa mồi.', isTrue: false }
        ],
        explanationHtml: '<p><b>Bước 1: Cơ chế hóa sinh của Giải trình tự Sanger, Giải trình tự Bisulfit và In vết hệ gen:</b> Đường 2\',3\'-dideoxyribose thiếu cả <code>2\'-OH</code> lẫn <code>3\'-OH</code> làm mất đầu tấn công ái nhân vào <code>α-phosphate</code> của dNTP tiếp theo; bisulfit phân biệt <code>X</code> với <code>5-mX</code> nhờ tốc độ cộng hợp sulfonat tại liên kết đôi <code>C5=C6</code>; còn gen bị in vết mẹ chỉ biểu hiện bản sao di truyền từ tinh trùng của bố.</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) (ĐÚNG):</b> Phản ứng trùng hợp ADN theo chiều <code>5\' ⟶ 3\'</code> bắt buộc cần nhóm <code>3\'-OH</code> tự do ở đầu mạch đang kéo dài; khi gắn <code>ddNTP</code> (chỉ có <code>3\'-H</code>), chuỗi dừng kéo dài vĩnh viễn tại đúng vị trí bazơ bổ sung đó.</li><li><b>b) (ĐÚNG):</b> Natri bisulfit chuyển <code>X</code> không methyl hóa thành <code>U</code> (sau nhân bản PCR bắt cặp với <code>A</code> và đọc thành <code>T</code>), còn <code>5-mX</code> được nhóm methyl ở vị trí <code>C5</code> bảo vệ không bị khử amin nên giữ nguyên là <code>X</code> sau PCR.</li><li><b>c) (SAI):</b> Dù chuột con <code>F₁</code> ở cả hai phép lai đều mang kiểu gen dị hợp <code>Aa</code>, nhưng ở phép lai thuận <code>♂ AA × ♀ aa</code> con nhận alen <code>A</code> từ bố nên có <b>kích thước chuẩn</b>, trái lại ở phép lai nghịch <code>♂ aa × ♀ AA</code> con nhận alen <code>a</code> từ bố (alen <code>A</code> từ mẹ bị in vết tắt) nên <code>100%</code> bị <b>còi cọc</b>!</li><li><b>d) (SAI):</b> Khi tỉ lệ <code>[ddGTP] ÷ [dGTP] = 5 : 1</code> quá cao (xác suất dừng <code>p = 5/6 ≈ 83.3%</code> ngay tại khuôn <code>X</code> đầu tiên), hầu hết mạch mới bị cắt cụt cực ngắn ngay sát mồi, khiến hoàn toàn không còn tín hiệu ở các đoạn dài xa mồi!</li></ul>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'cell',
        topicId: 309,
        subExam: 3,
        sourceTag: 'BBO Practical Chromatography',
        unit: '',
        acceptedAnswers: ['0.65', '0,65', '0.650', '0,650', '13/20'],
        tolerance: { value: 0.65, relTol: 0.005, absTol: 0.005 },
        placeholder: 'Nhập hệ số lưu sắc ký Rf...',
        promptHtml: '<p>Chấm dịch chiết sắc tố lá chân vịt lên vạch xuất phát nằm cách mép dưới bản sắc ký lớp mỏng (<code>TLC</code>) một đoạn <code>2.0 cm</code>. Khi kết thúc chạy sắc ký, vạch tiền tuyến dung môi dâng tới vị trí cách mép dưới bản <code>14.0 cm</code>, còn tâm vệt sắc tố diệp lục <i>a</i> nằm cách mép dưới bản <code>9.8 cm</code>. Tính hệ số lưu <code>Rf</code> của diệp lục <i>a</i> trong hệ dung môi trên.</p>',
        explanationHtml: '<p><b>Bước 1: Tóm tắt dữ kiện sắc ký &amp; Quy chiếu gốc tọa độ về vạch xuất phát:</b> Mọi quãng đường di chuyển trong sắc ký lớp mỏng <code>TLC</code> bắt buộc phải đo từ <b>vạch chấm mẫu xuất phát</b> (<code>y₀ = 2.0 cm</code> tính từ mép dưới bản), tuyệt đối không đo trực tiếp từ mép dưới bản:</p><div class="math-block">d<sub>chất (Chl a)</sub> = 9.8 − 2.0 = 7.8 cm &nbsp;;&nbsp; d<sub>dung môi</sub> = 14.0 − 2.0 = 12.0 cm</div><p><b>Bước 2: Công thức định lượng hệ số lưu sắc ký Rf:</b> Hệ số lưu <code>Rf</code> (<i>retention factor</i>) là đại lượng không thứ nguyên bằng tỉ số giữa quãng đường dịch chuyển của tâm vệt chất tan và quãng đường dịch chuyển của tiền tuyến dung môi:</p><div class="math-block">Rf = ' + FE('d<sub>chất</sub>', 'd<sub>dung môi</sub>') + '</div><p><b>Bước 3: Thay số tường minh:</b></p><div class="math-block">Rf = ' + FE('7.8', '12.0') + ' = ' + FE('13', '20') + ' = <b>0.65</b></div><p><b>Bước 4: Kiểm chứng &amp; Bẫy cần tránh:</b> Giá trị <code>0.65</code> nằm hợp lệ trong khoảng <code>(0; 1)</code> (diệp lục <i>a</i> phân cực trung bình nên đi chậm hơn <code>β-caroten</code> có <code>Rf ≈ 0.95</code>). <i>Bẫy cần tránh:</i> Quên trừ khoảng cách vạch xuất phát <code>2.0 cm</code>, lấy nhầm <code>9.8 ÷ 14.0 = 0.70</code>!</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'anim',
        topicId: 311,
        subExam: 3,
        sourceTag: 'USABO Neurobiology',
        unit: 'mV',
        acceptedAnswers: ['2.4', '2,4', '+2.4', '+2,4', '2.40', '2,40'],
        tolerance: { value: 2.4, relTol: 0.005, absTol: 0.03 },
        placeholder: 'Nhập độ vượt ngưỡng tại gò sợi trục (mV)...',
        promptHtml: '<p>Một nơron vận động tủy sống có điện thế nghỉ <code>V₀ = −70.0 mV</code> và ngưỡng phát xung tại gò sợi trục là <code>V<sub>th</sub> = −54.0 mV</code>. Tại cùng một thời điểm, nơron nhận đồng thời <code>5</code> xung kích thích sau xináp <code>EPSP</code> (mỗi xung gây khử cực <code>+4.8 mV</code>) và <code>2</code> xung ức chế sau xináp <code>IPSP</code> (mỗi xung gây tăng phân cực <code>−2.8 mV</code>) cộng gộp đại số tuyến tính tại gò sợi trục. Hỏi điện thế màng tổng hợp tại gò sợi trục vượt quá ngưỡng <code>V<sub>th</sub></code> bao nhiêu <code>mV</code>?</p>',
        explanationHtml: '<p><b>Bước 1: Tính tổng độ biến thiên điện thế cộng gộp không gian ΔV tại gò sợi trục:</b> <code>5</code> xináp hưng phấn đóng góp điện thế dương và <code>2</code> xináp ức chế đóng góp điện thế âm đối kháng:</p><div class="math-block">ΔV = 5 × (+4.8) + 2 × (−2.8) = +24.0 − 5.6 = +18.4 mV</div><p><b>Bước 2: Tính điện thế màng tổng hợp V<sub>gò</sub> so với điện thế nghỉ V₀ = −70.0 mV:</b></p><div class="math-block">V<sub>gò</sub> = V₀ + ΔV = −70.0 + 18.4 = −51.6 mV</div><p><b>Bước 3: Tính biên độ vượt quá ngưỡng phát xung V<sub>th</sub> = −54.0 mV:</b> Vì <code>−51.6 mV &gt; −54.0 mV</code> nên nơron chắc chắn phát xung điện thế hoạt động với mức vượt ngưỡng:</p><div class="math-block">ΔV<sub>vượt ngưỡng</sub> = V<sub>gò</sub> − V<sub>th</sub> = −51.6 − (−54.0) = <b>2.4 mV</b></div><p><b>Bước 4: Kiểm chứng &amp; Bẫy cần tránh:</b> Để chạm ngưỡng từ <code>−70.0 mV</code> lên <code>−54.0 mV</code> cần khử cực <code>+16.0 mV</code>; tổng khử cực ròng thực tế đạt <code>+18.4 mV</code> nên vượt ngưỡng đúng <code>18.4 − 16.0 = 2.4 mV</code>. Tránh bẫy cộng nhầm dấu của <code>IPSP</code> hoặc điền giá trị <code>−51.6</code> thay vì độ vượt ngưỡng <code>2.4</code>!</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'eco',
        topicId: 312,
        subExam: 1,
        sourceTag: 'Olympic 30/4 Sinh Thái Học',
        unit: 'cá thể/mL',
        acceptedAnswers: ['450', '450.0', '450,0'],
        tolerance: { value: 450, relTol: 0.005, absTol: 1 },
        placeholder: 'Nhập mật độ cân bằng N₁* (cá thể/mL)...',
        promptHtml: '<p>Hai loài tảo khuê cùng cạnh tranh nguồn silic hòa tan theo mô hình Lotka–Volterra, trong đó loài <code>1</code> có sức chứa tối đa của môi trường là <code>K₁ = 750 cá thể/mL</code> và hệ số quy đổi cạnh tranh từ loài <code>2</code> lên loài <code>1</code> là <code>α₁₂ = 1.25</code>. Tại điểm cân bằng đồng tồn tại ổn định (<code>dN₁/dt = 0</code> với <code>N₁* &gt; 0</code>), mật độ của loài <code>2</code> đạt <code>N₂* = 240 cá thể/mL</code>. Tính mật độ cân bằng <code>N₁*</code> của loài <code>1</code> (theo <code>cá thể/mL</code>).</p>',
        explanationHtml: '<p><b>Bước 1: Thiết lập đường đẳng trị cân bằng không đổi (zero-growth isocline) của loài 1:</b> Trong phương trình cạnh tranh Lotka–Volterra <code>dN₁/dt = r₁ N₁ × (K₁ − N₁ − α₁₂ N₂) ÷ K₁</code>, tại điểm cân bằng nội điểm có <code>N₁* &gt; 0</code> thì biểu thức trong ngoặc phải bằng <code>0</code>:</p><div class="math-block">K₁ − N₁* − α₁₂ × N₂* = 0 &nbsp;⇒&nbsp; N₁* = K₁ − α₁₂ × N₂*</div><p><b>Bước 2: Tính phần không gian sức chứa của loài 1 bị loài 2 chiếm dụng tương đương:</b> Mỗi cá thể loài <code>2</code> tiêu thụ nguồn sống tương đương <code>α₁₂ = 1.25</code> cá thể loài <code>1</code>:</p><div class="math-block">α₁₂ × N₂* = 1.25 × 240 = 300 cá thể/mL</div><p><b>Bước 3: Trừ vào sức chứa K₁ = 750 tìm mật độ cân bằng N₁*:</b></p><div class="math-block">N₁* = 750 − 300 = <b>450 cá thể/mL</b></div><p><b>Bước 4: Kiểm chứng tổng tải lượng tương đương &amp; Bẫy cần tránh:</b> Kiểm tra <code>N₁* + α₁₂ N₂* = 450 + 1.25 × 240 = 750 = K₁</code> (khớp 100%). Tránh bẫy chia nhầm <code>240 ÷ 1.25</code> thay vì nhân <code>1.25 × 240</code>!</p>'
      }
    ]
  });

  /* ------------------------------------------------------------------------
     BỘ ĐỀ SENIOR MỚI 2 (CẤP 3 — LỚP 10–11 CHUYÊN): OLYMPIC 30/4 & DUYÊN HẢI
     ------------------------------------------------------------------------ */
  E.push({
    id: 'bio_exam_15',
    level: 3,
    sourceBadge: 'Olympic 30/4, Duyên Hải Bắc Bộ & USABO Open',
    title: 'Đề Thi Số 15 (Cấp 3): Định Lượng Axit Nucleic, In Vết Hệ Gen & Nhân Khẩu Học Bảng Sống',
    subtitle: 'Tỉ số độ tinh sạch ADN A₂₆₀/A₂₈₀, điện thế màng GHK với độc tố TTX, chu trình xóa – thiết lập lại in vết hệ gen, bảng sống đoàn hệ G & cạnh tranh Gause, quang phổ LDH 340 nm, pha loãng dsDNA, bisulfit CpG và hệ số nhân ròng R₀.',
    description: 'Đề thi nâng cao Cấp 3 kết nối thực nghiệm sinh hóa phân tử (đo quang A₂₆₀, bisulfit CpG, in vết hệ gen) với điện thế màng GHK và mô hình toán sinh thái nhân khẩu học.',
    durationMinutes: 75,
    questions: [
      {
        type: 'mcq',
        points: 1.0,
        domain: 'cell',
        topicId: 309,
        subExam: 4,
        sourceTag: 'USABO Lab Techniques',
        promptHtml: '<p>Khi kiểm tra chất lượng một mẫu ADN hệ gen tách chiết từ mô gan bằng máy quang phổ UV trong cuvet thạch anh <code>1.0 cm</code>, nhà sinh hóa đo đồng thời độ hấp phụ ở <code>260 nm</code> (đỉnh hấp phụ của vòng bazơ nitơ) và <code>280 nm</code> (đỉnh hấp phụ của các axit amin vòng thơm Tryptophan, Tyrosine), thu được <code>A₂₆₀ = 0.80</code> và <code>A₂₈₀ = 0.72</code> (tỉ số <code>A₂₆₀ ÷ A₂₈₀ ≈ 1.11</code>, thấp hơn nhiều so với chuẩn <code>dsDNA</code> tinh sạch <code>≈ 1.80</code>). Giải thích nào sau đây hợp lý nhất?</p>',
        options: [
          { key: 'A', html: 'Mẫu ADN đã đạt độ tinh khiết tuyệt đối <code>100%</code> và có thể đưa thẳng vào định lượng chuẩn không sai số.' },
          { key: 'B', html: 'Mẫu ADN bị lẫn nhiều tạp chất protein (hoặc phenol dư từ bước chiết), làm tăng mạnh <code>A₂₈₀</code> và kéo tỉ số <code>A₂₆₀ ÷ A₂₈₀</code> tụt sâu xuống dưới <code>1.80</code>.' },
          { key: 'C', html: 'Mẫu bị nhiễm nhiều ARN tự do vì phân tử ARN tinh sạch luôn có tỉ số <code>A₂₆₀ ÷ A₂₈₀</code> nhỏ hơn <code>1.00</code>.' },
          { key: 'D', html: 'Các phân tử ADN sợi kép đã biến tính thành hai mạch đơn làm độ hấp phụ <code>A₂₆₀</code> giảm đột ngột về gần bằng <code>0</code>.' }
        ],
        correctOption: 'B',
        explanationHtml: '<p><b>Bước 1: Phân tích chỉ số quang phổ kiểm định độ tinh sạch axit nucleic (<code>A₂₆₀ ÷ A₂₈₀</code>):</b> Chế phẩm <code>dsDNA</code> tinh khiết chuẩn có <code>A₂₆₀ ÷ A₂₈₀ ≈ 1.80</code>, chế phẩm <code>ARN</code> tinh khiết có <code>A₂₆₀ ÷ A₂₈₀ ≈ 2.00</code>, trong khi dung dịch protein tinh khiết hấp phụ ưu thế ở <code>280 nm</code> nên chỉ có <code>A₂₆₀ ÷ A₂₈₀ ≈ 0.57</code>:</p><div class="math-block">Tỉ số mẫu đo = ' + FE('0.80', '0.72') + ' ≈ 1.11 ≪ 1.80 &nbsp;⇒&nbsp; Nhiễm nặng protein hoặc phenol hấp phụ mạnh ở 280 nm</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Tỉ số <code>1.11</code> thấp xa ngưỡng chuẩn <code>1.80</code>; nếu tính thẳng nồng độ ADN từ <code>A₂₆₀ = 0.80</code> sẽ ước lượng vọt lố do một phần <code>A₂₆₀</code> đến từ đuôi phổ hấp phụ của tạp chất protein/phenol.</li><li><b>Phương án B (ĐÚNG):</b> Các gốc vòng thơm (Trp, Tyr) của protein chưa loại sạch hoặc vết phenol dư hấp phụ rất mạnh ở <code>280 nm</code>, nâng mẫu số <code>A₂₈₀</code> lên <code>0.72</code> và kéo tỉ số <code>A₂₆₀ ÷ A₂₈₀</code> xuống còn <code>1.11</code>.</li><li><b>Phương án C (SAI):</b> Ngược chiều thực nghiệm vì ARN tinh sạch giàu Uraxin/Adenin có tỉ số <code>A₂₆₀ ÷ A₂₈₀ ≈ 2.00</code> (nhiễm ARN sẽ kéo tỉ số tăng lên trên <code>1.80</code> chứ không bao giờ kéo xuống <code>1.11</code>).</li><li><b>Phương án D (SAI):</b> Khi ADN mạch kép biến tính tách thành mạch đơn, các vòng bazơ bộc lộ khỏi chồng xếp xoắn kép làm <code>A₂₆₀</code> <b>tăng thêm ~37–40%</b> (hiệu ứng tăng sắc <i>hyperchromic effect</i>) chứ không giảm về <code>0</code>.</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'anim',
        topicId: 311,
        subExam: 2,
        sourceTag: 'USABO Neurophysiology',
        promptHtml: '<p>Theo phương trình điện thế màng Goldman–Hodgkin–Katz (<code>GHK</code>), ở trạng thái nghỉ của sợi trục khổng lồ mực ống, độ thấm tương đối của màng sinh chất đối với các ion là <code>P<sub>K</sub> : P<sub>Na</sub> : P<sub>Cl</sub> = 1.00 : 0.04 : 0.45</code>, với các điện thế cân bằng Nernst lần lượt là <code>E<sub>K</sub> = −75 mV</code>, <code>E<sub>Na</sub> = +55 mV</code> và <code>E<sub>Cl</sub> = −68 mV</code>. Nếu nhỏ một chất phong bế khóa hoàn toàn mọi kênh rò <code>Na⁺</code> làm <code>P<sub>Na</sub> = 0</code> (giữ nguyên <code>P<sub>K</sub></code> và <code>P<sub>Cl</sub></code>), điện thế màng lúc nghỉ <code>V<sub>m</sub></code> sẽ biến đổi theo hướng nào?</p>',
        options: [
          { key: 'A', html: 'Khử cực mạnh tiến về <code>+55 mV</code> vì ion <code>Na⁺</code> tích tụ dày đặc ở mặt ngoài màng sinh chất.' },
          { key: 'B', html: 'Tăng phân cực nhẹ (âm hơn vài milivôn, dịch sát về giá trị trung bình trọng số giữa <code>E<sub>K</sub> = −75 mV</code> và <code>E<sub>Cl</sub> = −68 mV</code>) do triệt tiêu dòng rò <code>Na⁺</code> đi vào gây khử cực nền.' },
          { key: 'C', html: 'Đảo cực ngay lập tức lên <code>+75 mV</code> vì dòng khuếch tán <code>K⁺</code> buộc phải đảo chiều chảy từ ngoài vào trong bào tương.' },
          { key: 'D', html: 'Sụt ngay về đúng <code>0.0 mV</code> vì biểu thức lôgarit <code>GHK</code> đòi hỏi tích ba hệ số thấm <code>P<sub>K</sub> · P<sub>Na</sub> · P<sub>Cl</sub></code> khác không.' }
        ],
        correctOption: 'B',
        explanationHtml: '<p><b>Bước 1: Phân tích vai trò trọng số độ thấm <code>P<sub>ion</sub></code> trong phương trình Goldman–Hodgkin–Katz:</b> Điện thế màng <code>V<sub>m</sub></code> là trạng thái ổn định tổng dòng điện qua màng bằng <code>0</code>, đóng vai trò điểm cân bằng có trọng số giữa các <code>E<sub>ion</sub></code> theo hệ số thấm <code>P<sub>ion</sub></code>. Lúc nghỉ bình thường, độ thấm nhỏ <code>P<sub>Na</sub> = 0.04</code> cho một dòng rò <code>Na⁺</code> dương đi vào, kéo <code>V<sub>m</sub></code> lên khoảng <code>−65 mV</code> (ít âm hơn cả <code>E<sub>Cl</sub></code> và <code>E<sub>K</sub></code>):</p><div class="math-block">Khi P<sub>Na</sub> = 0 &nbsp;⇒&nbsp; Mất thành phần kéo về +55 mV &nbsp;⇒&nbsp; V<sub>m</sub> dịch âm hơn về khoảng [−75 mV ; −68 mV] (≈ −73 mV)</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Ion chỉ tác động lên điện thế màng <code>GHK</code> thông qua dòng thấm xuyên màng (nhân với <code>P<sub>Na</sub></code>); khi <code>P<sub>Na</sub> = 0</code>, gradient <code>Na⁺</code> mất hoàn toàn quyền kéo <code>V<sub>m</sub></code> về phía <code>E<sub>Na</sub> = +55 mV</code>.</li><li><b>Phương án B (ĐÚNG):</b> Khi khóa hoàn toàn dòng rò <code>Na⁺</code> đi vào, chỉ còn hai ion có điện thế cân bằng âm là <code>K⁺ (−75 mV, P = 1.00)</code> và <code>Cl⁻ (−68 mV, P = 0.45)</code> chi phối màng, làm màng tăng phân cực nhẹ từ khoảng <code>−65 mV</code> xuống khoảng <code>−73 mV</code>.</li><li><b>Phương án C (SAI):</b> Nồng độ <code>K⁺</code> nội bào vẫn cao gấp hàng chục lần ngoại bào nên <code>E<sub>K</sub></code> giữ nguyên dấu âm <code>−75 mV</code>, không bao giờ đảo thành <code>+75 mV</code>.</li><li><b>Phương án D (SAI):</b> Tử số và mẫu số trong công thức <code>GHK</code> là <b>tổng</b> các tích số <code>P<sub>ion</sub> · [ion]</code> chứ không phải phép nhân, nên khi <code>P<sub>Na</sub> = 0</code> biểu thức rút gọn hoàn toàn bình thường về hệ hai ion <code>K⁺</code> và <code>Cl⁻</code>.</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'mol',
        topicId: 310,
        subExam: 4,
        sourceTag: 'Duyên Hải Di Truyền Biểu Sinh',
        promptHtml: '<p>Ở động vật có vú, hiện tượng in vết hệ gen (<i>genomic imprinting</i>) tại cụm lôcut <i>Igf2 – H19</i> làm cho hai cá thể dị hợp tử có cùng kiểu gen nhân <code>Aa</code> nhưng khác nguồn gốc bố hoặc mẹ của alen <code>A</code> biểu hiện kiểu hình trái ngược nhau. Đặc điểm cốt lõi nào phân biệt in vết hệ gen biểu sinh với đột biến gen cổ điển?</p>',
        options: [
          { key: 'A', html: 'Dấu ấn methyl hóa in vết không làm thay đổi trình tự bazơ <code>A, T, G, X</code> và được xóa sạch rồi thiết lập lại theo giới tính của chính cá thể đó trong dòng tế bào mầm sinh giao tử (tinh trùng gắn dấu ấn kiểu bố, trứng gắn dấu ấn kiểu mẹ).' },
          { key: 'B', html: 'Một alen đã bị in vết bất hoạt khi truyền qua mẹ sẽ bị khóa chết vĩnh viễn ở mọi thế hệ con cháu cả đực lẫn cái về sau không thể phục hồi.' },
          { key: 'C', html: 'In vết hệ gen chỉ xảy ra trên các gen nằm trong ADN ti thể (<code>mtDNA</code>) nên tuân theo quy luật di truyền thẳng theo dòng mẹ.' },
          { key: 'D', html: 'In vết hệ gen là sự cắt bỏ vĩnh viễn toàn bộ các đoạn exon của alen nguồn mẹ ra khỏi nhiễm sắc thể thường ở hợp tử.' }
        ],
        correctOption: 'A',
        explanationHtml: '<p><b>Bước 1: Chu trình tái lập trình biểu sinh (<i>epigenetic reprogramming</i>) của dấu ấn in vết qua dòng mầm:</b> Dấu ấn in vết (như methyl hóa <code>5-mX</code> tại vùng kiểm soát in vết <code>ICR</code> của <i>Igf2/H19</i>) được giữ ổn định qua nguyên phân ở mọi tế bào sinh dưỡng, nhưng ở tế bào sinh dục nguyên thủy (<code>PGCs</code>) toàn bộ vết cũ của cả bố lẫn mẹ đều bị xóa trắng rồi đóng dấu mới theo giới tính của cơ thể đang tạo giao tử.</p><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (ĐÚNG):</b> Trình tự nucleotide hoàn toàn nguyên vẹn; một chuột đực nhận alen <i>Igf2</i> từ mẹ (đang bị tắt ở mô soma của nó) khi giảm phân tạo tinh trùng sẽ xóa dấu vết mẹ và tái lập dấu vết bố, giúp alen đó hoạt động bình thường trở lại ở đời con của nó!</li><li><b>Phương án B (SAI):</b> Nhầm lẫn giữa biến đổi biểu sinh thuận nghịch qua dòng mầm với đột biến mất chức năng vĩnh viễn trên trình tự ADN.</li><li><b>Phương án C (SAI):</b> Các gen in vết kinh điển như <i>Igf2</i>, <i>H19</i>, <i>SNRPN</i> đều nằm trên <b>nhiễm sắc thể thường trong nhân</b> chứ không nằm trong ADN ti thể.</li><li><b>Phương án D (SAI):</b> Alen bị in vết chỉ bị đóng xoắn chất nhiễm sắc / khóa tiếp cận chất tăng cường (<i>enhancer</i>) nhờ methyl hóa ADN và biến đổi histone chứ không hề bị cắt mất exon.</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'eco',
        topicId: 312,
        subExam: 4,
        sourceTag: 'BBO Population & Community Ecology',
        promptHtml: '<p>Phân tích động thái cạnh tranh liên loài Lotka–Volterra và bảng sống đoàn hệ (<i>cohort life table</i>) của các quần thể động vật tự nhiên. Xác định tính Đúng/Sai của mỗi nhận định sinh thái học sau:</p>',
        statements: [
          { html: 'Trong mô hình cạnh tranh hai loài có cùng sức chứa môi trường <code>K₁ = K₂ = K</code>, nếu cả hai hệ số cạnh tranh liên loài đều nhỏ hơn <code>1</code> (<code>α₁₂ &lt; 1</code> và <code>α₂₁ &lt; 1</code>, nghĩa là cạnh tranh nội loài mạnh hơn cạnh tranh liên loài), hai loài có thể đồng tồn tại ổn định lâu dài.', isTrue: true },
          { html: 'Một quần thể khép kín (không có xuất nhập cư) có hệ số nhân ròng tính từ bảng sống là <code>R₀ = ∑ lₓ · mₓ = 0.78</code> đang trong giai đoạn bùng nổ tăng trưởng kích thước quần thể qua các thế hệ.', isTrue: false },
          { html: 'Thời gian thế hệ đoàn hệ <code>G = (∑ x · lₓ · mₓ) ÷ (∑ lₓ · mₓ)</code> phản ánh độ tuổi trung bình của các cá thể mẹ tại thời điểm sinh ra các cá thể con.', isTrue: true },
          { html: 'Theo nguyên lý loại trừ cạnh tranh Gause, hai loài có ổ sinh thái dinh dưỡng và không gian trùng khít hoàn toàn <code>100%</code> trong môi trường đồng nhất bị giới hạn nguồn sống sẽ luôn duy trì tỉ lệ cá thể cân bằng <code>1 : 1</code> mãi mãi.', isTrue: false }
        ],
        explanationHtml: '<p><b>Bước 1: Tiêu chuẩn đồng tồn tại Lotka–Volterra (<code>K₁ ÷ α₁₂ &gt; K₂</code> và <code>K₂ ÷ α₂₁ &gt; K₁</code>) &amp; Các tham số nhân khẩu học bảng sống (<code>R₀, G</code>):</b> Đồng tồn tại bền vững đòi hỏi mỗi loài tự kìm hãm chính nó mạnh hơn kìm hãm loài kia; trong nhân khẩu học, mốc thay thế thế hệ là <code>R₀ = 1.0</code> (tương ứng tốc độ tăng trưởng nội tại <code>r = 0</code>, với <code>r ≈ ln(R₀) ÷ G</code>).</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) (ĐÚNG):</b> Khi <code>K₁ = K₂ = K</code> cùng với <code>α₁₂ &lt; 1</code> và <code>α₂₁ &lt; 1</code>, cả hai bất đẳng thức đồng tồn tại <code>K ÷ α₁₂ &gt; K</code> và <code>K ÷ α₂₁ &gt; K</code> đều thỏa mãn tuyệt đối (nhờ phân hóa một phần ổ sinh thái nên mỗi loài ức chế nội loài mạnh hơn liên loài).</li><li><b>b) (SAI):</b> Hệ số nhân ròng <code>R₀ = 0.78 &lt; 1.0</code> nghĩa là trung bình suốt đời mỗi cá thể cái chỉ để lại <code>0.78</code> cá thể cái thay thế (<code>r &lt; 0</code>) ⇒ quần thể đang <b>suy giảm</b> chứ không phải bùng nổ tăng trưởng!</li><li><b>c) (ĐÚNG):</b> Trong biểu thức <code>G = (∑ x · lₓ · mₓ) ÷ R₀</code>, đại lượng <code>lₓ mₓ ÷ R₀</code> chính là trọng số đóng góp con cái ở từng lớp tuổi <code>x</code>, nên <code>G</code> đo chính xác tuổi trung bình của mẹ lúc sinh con.</li><li><b>d) (SAI):</b> Theo định luật Gause (thí nghiệm trên hai loài trùng giày <i>Paramecium aurelia</i> và <i>P. caudatum</i>), hai loài trùng khít <code>100%</code> ổ sinh thái cạnh tranh cùng nguồn sống giới hạn trong môi trường đồng nhất không thể cùng tồn tại bền vững: loài khai thác kém hiệu quả hơn sẽ bị loại trừ tuyệt chủng cục bộ!</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'cell',
        topicId: 309,
        subExam: 1,
        sourceTag: 'Olympic 30/4 Hóa Sinh Thực Nghiệm',
        promptHtml: '<p>Trong phòng thí nghiệm hóa sinh, học sinh theo dõi phản ứng thuận nghịch do enzyme <i>lactate dehydrogenase</i> (<code>LDH</code>) xúc tác: <code>Pyruvat + NADH + H⁺ ⇌ Lactat + NAD⁺</code> bằng máy đo quang phổ hấp phụ ở bước sóng <code>λ = 340 nm</code> trong cuvet dày <code>ℓ = 1.0 cm</code>. Xác định tính Đúng/Sai của mỗi nhận định sau:</p>',
        statements: [
          { html: 'Dạng khử <code>NADH</code> hấp phụ mạnh bức xạ tử ngoại gần tại đỉnh đặc trưng <code>340 nm</code> (<code>ε₃₄₀ = 6220 M⁻¹·cm⁻¹</code>), trong khi dạng oxy hóa <code>NAD⁺</code> hầu như không hấp phụ ở bước sóng <code>340 nm</code> này.', isTrue: true },
          { html: 'Khi thiết lập phản ứng chạy theo chiều khử <code>Pyruvat</code> thành <code>Lactat</code> (tiêu thụ <code>NADH</code> thành <code>NAD⁺</code>), giá trị độ hấp phụ <code>A₃₄₀</code> của dung dịch giảm dần theo thời gian.', isTrue: true },
          { html: 'Nếu giữ nguyên nồng độ dung dịch <code>NADH</code> nhưng chuyển mẫu từ cuvet chuẩn bề dày <code>ℓ₁ = 1.0 cm</code> sang cuvet mỏng bề dày <code>ℓ₂ = 0.5 cm</code>, độ hấp phụ <code>A₃₄₀</code> đo được sẽ tăng gấp đôi.', isTrue: false },
          { html: 'Khi nồng độ <code>NADH</code> quá đặc khiến độ hấp phụ vượt xa giới hạn tuyến tính của đầu dò máy quang phổ (<code>A &gt; 3.0</code>, dưới <code>0.1%</code> ánh sáng truyền qua), nhiễu ánh sáng lạc làm đường chuẩn bị cong bão hòa nên bắt buộc phải pha loãng mẫu trước khi đo định lượng.', isTrue: true }
        ],
        explanationHtml: '<p><b>Bước 1: Cơ sở phổ hấp phụ tử ngoại của cặp coenzyme <code>NAD⁺ / NADH</code> &amp; Định luật Beer–Lambert <code>A = ε · ℓ · C</code>:</b> Cả <code>NAD⁺</code> và <code>NADH</code> đều hấp phụ ở <code>260 nm</code> (nhờ vòng adenin), nhưng chỉ khi vòng nicotinamid nhận <code>H⁻</code> thành dạng khử quinoid trong <code>NADH</code> (hoặc <code>NADPH</code>) mới xuất hiện đỉnh hấp phụ riêng biệt ở <code>340 nm</code>.</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) (ĐÚNG):</b> Sự chênh lệch đặc hiệu tại <code>340 nm</code> (<code>NADH</code> hấp phụ mạnh với <code>ε = 6220 M⁻¹·cm⁻¹</code>, <code>NAD⁺</code> không hấp phụ) là nền tảng của hàng trăm phép đo động học dehydrogenase chuẩn mực trong hóa sinh.</li><li><b>b) (ĐÚNG):</b> Theo chiều thuận <code>Pyruvat + NADH + H⁺ ⟶ Lactat + NAD⁺</code>, nồng độ <code>[NADH]</code> giảm theo thời gian kéo theo <code>A₃₄₀ = ε₃₄₀ · ℓ · [NADH]</code> giảm tương ứng với tốc độ <code>v = |ΔA₃₄₀ ÷ Δt| ÷ (ε₃₄₀ · ℓ)</code>.</li><li><b>c) (SAI):</b> Theo <code>A = ε · ℓ · C</code>, độ hấp phụ tỉ lệ <b>thuận</b> với chiều dài đường truyền quang <code>ℓ</code>; giảm <code>ℓ</code> từ <code>1.0 cm</code> xuống <code>0.5 cm</code> làm <code>A₃₄₀</code> <b>giảm một nửa</b> chứ không phải tăng gấp đôi!</li><li><b>d) (ĐÚNG):</b> Ở <code>A &gt; 3.0</code> (<code>T &lt; 10⁻³</code>), lượng photon đích đi tới detector quá nhỏ so với nhiễu nền và ánh sáng tán xạ lạc trong buồng đo khiến định luật Beer–Lambert mất tính tuyến tính, vì vậy thực hành chuẩn luôn pha loãng mẫu về vùng tối ưu <code>A ∈ [0.1 ; 1.5]</code>.</li></ul>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'cell',
        topicId: 309,
        subExam: 4,
        sourceTag: 'USABO Nucleic Acid Quantitation',
        unit: 'μg/mL',
        acceptedAnswers: ['600', '600.0', '600,0'],
        tolerance: { value: 600, relTol: 0.005, absTol: 2 },
        placeholder: 'Nhập nồng độ dsDNA mẫu gốc (μg/mL)...',
        promptHtml: '<p>Hút chính xác <code>20 μL</code> dung dịch ADN sợi kép (<code>dsDNA</code>) tinh sạch gốc hòa trộn đều với <code>480 μL</code> đệm <code>TE</code> tạo thành <code>500 μL</code> dung dịch đo rồi đưa vào cuvet thạch anh <code>ℓ = 1.0 cm</code>. Kết quả đo quang ở <code>260 nm</code> (đã hiệu chỉnh mẫu trắng đệm <code>TE</code>) ghi nhận <code>A₂₆₀ = 0.48</code>. Biết chuẩn quy đổi <code>A₂₆₀ = 1.0</code> trong cuvet <code>1.0 cm</code> tương ứng nồng độ <code>50 μg/mL</code> <code>dsDNA</code>. Tính nồng độ <code>dsDNA</code> trong mẫu gốc trước khi pha loãng (theo <code>μg/mL</code>).</p>',
        explanationHtml: '<p><b>Bước 1: Tính hệ số pha loãng thực tế DF từ tổng thể tích sau trộn:</b> Lấy <code>V<sub>gốc</sub> = 20 μL</code> trộn với <code>480 μL</code> đệm cho tổng thể tích <code>V<sub>đo</sub> = 20 + 480 = 500 μL</code>:</p><div class="math-block">DF = ' + FE('V<sub>đo</sub>', 'V<sub>gốc</sub>') + ' = ' + FE('20 + 480', '20') + ' = ' + FE('500', '20') + ' = 25 lần</div><p><b>Bước 2: Tính nồng độ dsDNA trong cuvet đo C<sub>đo</sub> từ A₂₆₀ = 0.48:</b></p><div class="math-block">C<sub>đo</sub> = A₂₆₀ × 50 μg/mL = 0.48 × 50 = 24 μg/mL</div><p><b>Bước 3: Nhân trả hệ số pha loãng DF = 25 tìm nồng độ mẫu gốc C<sub>gốc</sub>:</b></p><div class="math-block">C<sub>gốc</sub> = C<sub>đo</sub> × DF = 24 × 25 = <b>600 μg/mL</b></div><p><b>Bước 4: Kiểm chứng &amp; Bẫy cần tránh:</b> Kiểm tra bảo toàn khối lượng ADN trong cuvet <code>0.5 mL</code>: <code>24 μg/mL × 0.5 mL = 12 μg</code> ADN, đến từ <code>0.020 mL</code> mẫu gốc ⇒ <code>12 ÷ 0.020 = 600 μg/mL</code> (khớp 100%). <i>Bẫy cần tránh:</i> Tính nhầm hệ số pha loãng thành <code>480 ÷ 20 = 24</code> lần (ra đáp số sai <code>576 μg/mL</code>) hoặc dùng nhầm hệ số <code>40 μg/mL</code> của ARN mạch đơn!</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'mol',
        topicId: 310,
        subExam: 3,
        sourceTag: 'Olympic 30/4 Phân Tử & Biểu Sinh',
        unit: 'nuclêôtit',
        acceptedAnswers: ['31'],
        tolerance: { value: 31, relTol: 0.005, absTol: 0.1 },
        placeholder: 'Nhập tổng số nuclêôtit T sau bisulfit-PCR...',
        promptHtml: '<p>Một đoạn mạch đơn ADN vùng khởi động dài <code>80</code> nuclêôtit gồm <code>18 A</code>, <code>16 T</code>, <code>22 G</code> và <code>24 X</code> (trong số <code>24</code> gốc Xitôzin này có <code>9</code> vị trí là <code>5-methylxitôzin</code> đã methyl hóa tại đảo <code>CpG</code>, còn <code>15</code> vị trí <code>X</code> không bị methyl hóa). Sau khi xử lý natri bisulfit hoàn toàn (hiệu suất chuyển hóa <code>100%</code>) và khuếch đại bằng <code>PCR</code>, trên mạch đơn sản phẩm <code>PCR</code> cùng chiều tương ứng với mạch gốc ban đầu có tổng cộng bao nhiêu nuclêôtit loại Timin (<code>T</code>)?</p>',
        explanationHtml: '<p><b>Bước 1: Kiểm tra cân bằng thành phần đơn phân trên mạch gốc 80 nuclêôtit:</b> Tổng số đơn phân <code>18 A + 16 T + 22 G + 24 X = 80</code> nuclêôtit, trong đó <code>24 X = 9 (5-mX đã methyl hóa) + 15 (X không methyl hóa)</code>.</p><p><b>Bước 2: Theo dõi số phận hóa học của từng nhóm Xitôzin qua xử lý Bisulfit &amp; Nhân bản PCR:</b> Natri bisulfit khử amin <code>100%</code> số gốc <code>X</code> không methyl hóa (<code>15</code> vị trí) thành <code>U</code> (khi chạy PCR bắt cặp với <code>A</code> ở mạch đối diện rồi tái tổng hợp lại mạch cùng chiều thành <code>T</code>), trong khi <code>9</code> gốc <code>5-mX</code> được nhóm methyl bảo vệ nên vẫn giữ nguyên là <code>X</code>; đồng thời <code>16</code> gốc <code>T</code> sẵn có từ đầu giữ nguyên là <code>T</code>:</p><div class="math-block">T<sub>sau PCR</sub> = T<sub>ban đầu</sub> + X<sub>không methyl hóa</sub></div><p><b>Bước 3: Thay số tính tổng số nuclêôtit T trên mạch cùng chiều sau PCR:</b></p><div class="math-block">T<sub>sau PCR</sub> = 16 + 15 = <b>31 nuclêôtit</b></div><p><b>Bước 4: Kiểm chứng tổng 80 nuclêôtit sau PCR &amp; Bẫy cần tránh:</b> Thành phần mạch cùng chiều sau PCR là <code>18 A + 31 T + 22 G + 9 X = 80</code> nuclêôtit (bảo toàn đúng <code>80</code> vị trí!). Tránh bẫy cộng nhầm cả <code>9</code> gốc <code>5-mX</code> (ra <code>40</code>) hoặc quên cộng <code>16</code> gốc <code>T</code> ban đầu (ra <code>15</code>)!</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'eco',
        topicId: 312,
        subExam: 3,
        sourceTag: 'BBO Life Table Analysis',
        unit: '',
        acceptedAnswers: ['2.4', '2,4', '2.40', '2,40', '12/5'],
        tolerance: { value: 2.4, relTol: 0.005, absTol: 0.02 },
        placeholder: 'Nhập hệ số nhân ròng R₀...',
        promptHtml: '<p>Khảo sát bảng sống đoàn hệ của một loài côn trùng đẻ theo mùa có <code>3</code> lớp tuổi sinh sản (<code>x = 1, 2, 3</code>): tỉ lệ sống sót từ lúc nở tới từng tuổi <code>lₓ</code> và sức sinh sản đặc trưng theo tuổi <code>mₓ</code> (số con cái sinh ra trên mỗi con cái sống ở tuổi <code>x</code>) lần lượt là <code>l₁ = 0.75, m₁ = 0.80</code>; <code>l₂ = 0.40, m₂ = 2.50</code>; và <code>l₃ = 0.20, m₃ = 4.00</code> (sau tuổi <code>3</code> tất cả cá thể trưởng thành đều chết). Tính hệ số nhân ròng <code>R₀ = ∑ lₓ · mₓ</code> của quần thể này.</p>',
        explanationHtml: '<p><b>Bước 1: Tính kỳ vọng đóng góp con cái lₓ · mₓ ở từng lớp tuổi x = 1, 2, 3:</b> Nhân xác suất sống sót tới tuổi <code>x</code> với số con cái trung bình mỗi mẹ sinh ra tại tuổi đó:</p><div class="math-block">Tuổi 1: l₁m₁ = 0.75 × 0.80 = 0.60 &nbsp;|&nbsp; Tuổi 2: l₂m₂ = 0.40 × 2.50 = 1.00 &nbsp;|&nbsp; Tuổi 3: l₃m₃ = 0.20 × 4.00 = 0.80</div><p><b>Bước 2: Công thức tổng hợp hệ số nhân ròng R₀ qua toàn bộ vòng đời:</b></p><div class="math-block">R₀ = l₁m₁ + l₂m₂ + l₃m₃</div><p><b>Bước 3: Cộng gộp ba lớp tuổi:</b></p><div class="math-block">R₀ = 0.60 + 1.00 + 0.80 = <b>2.4</b></div><p><b>Bước 4: Diễn giải sinh thái &amp; Bẫy cần tránh:</b> Vì <code>R₀ = 2.4 &gt; 1.0</code>, sau mỗi thế hệ kích thước quần thể cái nhân lên gấp <code>2.4</code> lần. Tránh bẫy cộng riêng <code>(∑ lₓ) × (∑ mₓ) = 1.35 × 7.30 = 9.855</code> thay vì lấy tổng của từng tích <code>∑ (lₓ · mₓ)</code>!</p>'
      }
    ]
  });

  /* ------------------------------------------------------------------------
     BỘ ĐỀ SENIOR MỚI 3 (CẤP 4 — HSG QUỐC GIA & QUỐC TẾ): VBO & USABO SEMIFINAL
     ------------------------------------------------------------------------ */
  E.push({
    id: 'bio_exam_19',
    level: 4,
    sourceBadge: 'HSG Quốc Gia (VBO) & USABO Semifinal',
    title: 'Đề Thi Số 19 (Cấp 4): Động Học Dị Lập Thể, Nhiệt Động Oxy Hóa Khử & Sinh Lý Tim Mạch – Nội Môi',
    subtitle: 'Đồ thị song song ức chế phi cạnh tranh, phù nề Starling giảm albumin, nguy cơ tương đối bệnh lặn hiếm cận huyết Wright, nhiệt động ti thể & phá ghép DNP, toan–kiềm Henderson–Hasselbalch, k_cat carbonic anhydrase, phân rã LD và cung lượng tim ECG.',
    description: 'Đề thi chuẩn HSG Quốc gia VBO Vòng 2 & USABO Semifinal (90 phút): đòi hỏi phân tích sâu đồ thị nghịch đảo kép Lineweaver–Burk, năng lượng học chuỗi truyền điện tử, di truyền quần thể nội phối và huyết động học lâm sàng.',
    durationMinutes: 90,
    questions: [
      {
        type: 'mcq',
        points: 1.0,
        domain: 'cell',
        topicId: 409,
        subExam: 2,
        sourceTag: 'USABO Semifinal Enzymology',
        promptHtml: '<p>Trên đồ thị nghịch đảo kép Lineweaver–Burk (<code>1/v</code> theo <code>1/[S]</code>), khi bổ sung một chất ức chế thuận nghịch <code>I</code> ở các nồng độ tăng dần vào hỗn hợp phản ứng enzyme tuân theo động học Michaelis–Menten, người ta thu được một họ các <b>đường thẳng song song hoàn toàn</b> với đường không có chất ức chế (cả <code>V<sub>max,app</sub></code> và <code>K<sub>m,app</sub></code> đều giảm đi cùng một thừa số <code>α\' = 1 + [I] ÷ K\'<sub>I</sub></code>). Cơ chế phân tử của chất ức chế <code>I</code> này là:</p>',
        options: [
          { key: 'A', html: 'Ức chế cạnh tranh (<i>competitive</i>) — chất <code>I</code> chỉ gắn vào enzyme tự do <code>E</code> tại tâm hoạt động để tranh chấp trực tiếp với cơ chất <code>S</code>.' },
          { key: 'B', html: 'Ức chế phi cạnh tranh (<i>uncompetitive</i>) — chất <code>I</code> không gắn vào enzyme tự do <code>E</code> mà chỉ gắn chọn lọc vào phức hợp <code>ES</code> tạo phức bất hoạt <code>ESI</code>, làm rút bớt <code>ES</code> kéo <code>K<sub>m,app</sub></code> giảm cùng tỷ lệ với <code>V<sub>max,app</sub></code>.' },
          { key: 'C', html: 'Ức chế không cạnh tranh thuần túy (<i>pure noncompetitive</i>) — chất <code>I</code> gắn vào <code>E</code> và <code>ES</code> với ái lực bằng nhau (<code>K<sub>I</sub> = K\'<sub>I</sub></code>), giữ nguyên <code>K<sub>m,app</sub></code> không đổi.' },
          { key: 'D', html: 'Hoạt hóa dị lập thể hợp tác dương biến đổi đường thẳng Lineweaver–Burk thành họ đường thẳng song song đi xuống.' }
        ],
        correctOption: 'B',
        explanationHtml: '<p><b>Bước 1: Chứng minh bất biến hệ số góc Lineweaver–Burk trong ức chế phi cạnh tranh (<i>uncompetitive inhibition</i>):</b> Phương trình nghịch đảo kép tổng quát khi chất <code>I</code> chỉ gắn vào phức <code>ES</code> (<code>ES + I ⇌ ESI</code>, <code>α\' = 1 + [I] ÷ K\'<sub>I</sub></code>) có dạng:</p><div class="math-block">' + FE('1', 'v') + ' = (' + FE('K<sub>m</sub>', 'V<sub>max</sub>') + ') × ' + FE('1', '[S]') + ' + ' + FE('α\'', 'V<sub>max</sub>') + ' &nbsp;⇒&nbsp; Hệ số góc = ' + FE('K<sub>m,app</sub>', 'V<sub>max,app</sub>') + ' = ' + FE('K<sub>m</sub> ÷ α\'', 'V<sub>max</sub> ÷ α\'') + ' = ' + FE('K<sub>m</sub>', 'V<sub>max</sub>') + ' (không đổi!)</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Ức chế cạnh tranh làm tăng hệ số góc <code>αK<sub>m</sub> ÷ V<sub>max</sub></code> nhưng giữ nguyên tung độ gốc <code>1 ÷ V<sub>max</sub></code>, tạo họ đường thẳng <b>cắt nhau trên trục tung</b> chứ không song song.</li><li><b>Phương án B (ĐÚNG):</b> Trong ức chế phi cạnh tranh, <code>I</code> chỉ nhận diện túi gắn xuất hiện sau khi <code>S</code> đã khớp vào <code>E</code> (gắn riêng vào <code>ES</code>); việc rút <code>ES</code> sang <code>ESI</code> theo nguyên lý Le Chatelier làm tăng ái lực biểu kiến (<code>K<sub>m,app</sub> = K<sub>m</sub> ÷ α\'</code>) đúng bằng tỷ lệ sụt giảm <code>V<sub>max,app</sub> = V<sub>max</sub> ÷ α\'</code>, tạo họ đường thẳng song song đặc trưng.</li><li><b>Phương án C (SAI):</b> Ức chế không cạnh tranh thuần túy giữ nguyên <code>K<sub>m,app</sub> = K<sub>m</sub></code> nhưng tăng hệ số góc, tạo họ đường thẳng <b>cắt nhau trên trục hoành</b> tại <code>−1 ÷ K<sub>m</sub></code>.</li><li><b>Phương án D (SAI):</b> Enzyme dị lập thể hợp tác dương (<code>n &gt; 1</code>) cho đồ thị <code>1/v</code> theo <code>1/[S]</code> là đường cong lõm hướng lên chứ không phải đường thẳng song song, và chất hoạt hóa làm giảm <code>1/v</code> chứ không tăng <code>α\' ÷ V<sub>max</sub></code>.</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'anim',
        topicId: 411,
        subExam: 2,
        sourceTag: 'VBO Sinh Lý Người & Lâm Sàng',
        promptHtml: '<p>Theo phương trình cân bằng trao đổi dịch qua thành mao mạch ngoại vi của Starling <code>NFP = (P<sub>c</sub> − P<sub>i</sub>) − σ(π<sub>c</sub> − π<sub>i</sub>)</code>, bệnh nhân xơ gan mạn tính giai đoạn mất bù hoặc suy dinh dưỡng thiếu protein trầm trọng (<i>Kwashiorkor</i>) thường xuất hiện triệu chứng <b>phù nề mô kẽ và cổ trướng</b>. Nguyên nhân huyết động học trực tiếp nhất dẫn tới hiện tượng phù này là:</p>',
        options: [
          { key: 'A', html: 'Tăng tổng hợp albumin quá mức ở tế bào gan làm áp suất keo huyết tương <code>π<sub>c</sub></code> tăng vọt đẩy dịch từ lòng mạch tràn ra mô kẽ.' },
          { key: 'B', html: 'Giảm mạnh nồng độ albumin huyết tương làm sụt giảm áp suất keo mao mạch <code>π<sub>c</sub></code>, khiến lực hút thẩm thấu kéo dịch tái hấp thu ở đầu tiểu tĩnh mạch suy yếu nên dịch lọc tích tụ dư thừa trong khoảng kẽ vượt quá công suất dẫn lưu bạch huyết.' },
          { key: 'C', html: 'Áp suất thủy tĩnh dịch kẽ <code>P<sub>i</sub></code> tự phát tăng vọt lên <code>+120 mmHg</code> ép dẹp toàn bộ hệ tiểu động mạch trước mao mạch.' },
          { key: 'D', html: 'Màng đáy mao mạch dày lên làm hệ số phản xạ protein <code>σ</code> tăng gấp <code>10</code> lần bình thường, ngăn cản hoàn toàn nước đi qua thành mạch.' }
        ],
        correctOption: 'B',
        explanationHtml: '<p><b>Bước 1: Phân tích vai trò của albumin đối với áp suất keo huyết tương <code>π<sub>c</sub></code> trong cân bằng Starling:</b> Gan là cơ quan duy nhất tổng hợp albumin — loại protein đóng góp khoảng <code>75%–80%</code> áp suất thẩm thấu keo của huyết tương (<code>π<sub>c</sub> ≈ 25–28 mmHg</code>). Trong phương trình <code>NFP = (P<sub>c</sub> − P<sub>i</sub>) − σ(π<sub>c</sub> − π<sub>i</sub>)</code>, số hạng <code>π<sub>c</sub></code> mang dấu trừ đóng vai trò <b>lực giữ và kéo nước trở lại lòng mao mạch</b>.</p><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Xơ gan mất bù và thiếu đạm làm <b>giảm</b> chứ không tăng albumin; hơn nữa nếu <code>π<sub>c</sub></code> tăng thì lực hút nước vào lòng mạch càng mạnh (chống phù chứ không gây phù).</li><li><b>Phương án B (ĐÚNG):</b> Khi thiếu hụt albumin máu (<i>hypoalbuminemia</i>), <code>π<sub>c</sub></code> giảm sâu làm tăng áp suất lọc ròng <code>NFP</code> ở đầu tiểu động mạch và làm suy sụp khả năng tái hấp thu ở đầu tiểu tĩnh mạch; lượng dịch lọc ròng vượt ngưỡng bơm trả của hệ bạch huyết gây phù mô kẽ và tràn dịch ổ bụng.</li><li><b>Phương án C (SAI):</b> Áp suất thủy tĩnh mô kẽ bình thường rất nhỏ (thậm chí hơi âm <code>−2</code> đến <code>+2 mmHg</code>), và nếu <code>P<sub>i</sub></code> cao hơn <code>P<sub>c</sub></code> thì dịch sẽ bị ép ngược vào mạch chứ không thoát ra mô kẽ.</li><li><b>Phương án D (SAI):</b> Hệ số phản xạ <code>σ</code> chỉ nhận giá trị trong đoạn <code>[0 ; 1]</code> (với <code>σ = 1</code> là màng không thấm protein hoàn hảo), không thể tăng gấp <code>10</code> lần.</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'gen',
        topicId: 410,
        subExam: 2,
        sourceTag: 'VBO Di Truyền Quần Thể',
        promptHtml: '<p>Trong một quần thể người quy mô lớn, xét hai bệnh di truyền lặn trên NST thường: <b>Bệnh X</b> khá phổ biến có tần số alen lặn <code>q<sub>X</sub> = 0.10</code>; <b>Bệnh Y</b> cực hiếm có tần số alen lặn <code>q<sub>Y</sub> = 0.0005</code>. Khi hai anh chị em họ đời thứ nhất kết hôn cận huyết (hệ số cận huyết của con là <code>F = 1/16 = 0.0625</code>), tỉ số nguy cơ tương đối <code>RR = P(aa | F = 1/16) ÷ P(aa | F = 0)</code> giữa hôn nhân cận huyết so với hôn nhân ngẫu phối khác biệt như thế nào giữa hai bệnh (biết định luật Wright <code>P(aa) = q²(1 − F) + q · F</code>)?</p>',
        options: [
          { key: 'A', html: 'Tỉ số nguy cơ tương đối <code>RR</code> hoàn toàn không phụ thuộc tần số alen <code>q</code> và luôn cố định bằng <code>16</code> lần cho cả hai bệnh.' },
          { key: 'B', html: 'Bệnh phổ biến <code>X</code> có tỉ số tăng nguy cơ tương đối <code>RR</code> cao gấp hơn một trăm lần so với bệnh cực hiếm <code>Y</code>.' },
          { key: 'C', html: 'Alen bệnh càng hiếm (<code>q</code> càng nhỏ) thì tỉ số tăng nguy cơ tương đối <code>RR = (1 − F) + F ÷ q</code> do hôn nhân cận huyết càng tăng vọt (<code>RR ≈ 1.56</code> lần ở bệnh <code>X</code> nhưng vọt lên <code>RR ≈ 125.9</code> lần ở bệnh cực hiếm <code>Y</code>).' },
          { key: 'D', html: 'Hôn nhân cận huyết chỉ làm tăng tần số alen lặn <code>q</code> trong quần thể chứ không làm tăng xác suất kiểu gen đồng hợp lặn <code>aa</code> ở đời con.' }
        ],
        correctOption: 'C',
        explanationHtml: '<p><b>Bước 1: Thiết lập biểu thức giải tích Tỉ số nguy cơ tương đối <code>RR</code> theo <code>F</code> và <code>q</code>:</b> Chia xác suất sinh con đồng hợp lặn khi nội phối <code>P(aa | F) = q²(1 − F) + qF</code> cho xác suất ngẫu phối Hardy–Weinberg <code>P(aa | 0) = q²</code>:</p><div class="math-block">RR = ' + FE('q²(1 − F) + qF', 'q²') + ' = (1 − F) + ' + FE('F', 'q') + '</div><div class="math-block">Với F = 0.0625: &nbsp;RR<sub>X</sub> (q = 0.10) = 0.9375 + ' + FE('0.0625', '0.10') + ' = 1.5625 lần &nbsp;|&nbsp; RR<sub>Y</sub> (q = 0.0005) = 0.9375 + ' + FE('0.0625', '0.0005') + ' = 125.9375 lần</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Biểu thức <code>RR = (1 − F) + F ÷ q</code> phụ thuộc nghịch biến rất mạnh vào tần số alen <code>q</code> chứ không phải hằng số <code>16</code>.</li><li><b>Phương án B (SAI):</b> Đảo ngược hoàn toàn chiều biến thiên: khi <code>q</code> lớn (<code>0.10</code>), thành phần ngẫu phối <code>q²</code> đã khá lớn nên nội phối chỉ làm tăng nguy cơ tương đối <code>~1.56</code> lần.</li><li><b>Phương án C (ĐÚNG):</b> Vì số hạng <code>F ÷ q</code> có <code>q</code> ở mẫu số nên alen lặn càng hiếm, hôn nhân cận huyết càng làm bùng nổ nguy cơ tương đối (vọt lên <code>~125.9</code> lần ở <code>q = 0.0005</code>), giải thích vì sao các bệnh lặn cực hiếm trên lâm sàng gặp tỷ lệ bố mẹ kết hôn cận huyết rất cao!</li><li><b>Phương án D (SAI):</b> Nội phối tự thân <b>không làm thay đổi tần số alen <code>q</code></b> mà chỉ tái phân bố kiểu gen theo hướng tăng đồng hợp tử (<code>+pqF</code>) và giảm dị hợp tử (<code>−2pqF</code>).</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'cell',
        topicId: 409,
        subExam: 3,
        sourceTag: 'IBO Bioenergetics & Redox',
        promptHtml: '<p>Phân tích nhiệt động lực học chuỗi truyền điện tử hô hấp ti thể ở điều kiện chuẩn sinh hóa (<code>pH = 7.0, 25 °C</code>, <code>F = 96.5 kJ/(V·mol)</code>) và động học xúc tác enzyme. Xác định tính Đúng/Sai của mỗi mệnh đề sau:</p>',
        statements: [
          { html: 'Trong chuỗi hô hấp hiếu khí chuẩn, dòng điện tử di chuyển theo chiều thế khử chuẩn <code>E°\'</code> tăng dần từ cặp <code>NAD⁺/NADH</code> (<code>−0.320 V</code>) qua ubiquinone và các cytochrome tới cặp <code>1/2 O₂/H₂O</code> (<code>+0.820 V</code>), đảm bảo <code>ΔE°\' &gt; 0</code> và <code>ΔG°\' = −nFΔE°\' &lt; 0</code>.', isTrue: true },
          { html: 'Chất phá ghép <code>2,4-dinitrophenol</code> (<code>DNP</code>) là axit yếu ưa lipid vận chuyển proton xuyên qua màng trong ti thể làm xẹp gradient <code>H⁺</code>: khi thêm <code>DNP</code>, tốc độ tổng hợp <code>ATP</code> hóa thẩm giảm mạnh nhưng tốc độ tiêu thụ <code>O₂</code> và sinh nhiệt lại tăng vọt.', isTrue: true },
          { html: 'Hằng số xúc tác <code>k<sub>cat</sub> = V<sub>max</sub> ÷ [E]<sub>t</sub></code> (số phân tử cơ chất được một tâm hoạt động chuyển hóa trong <code>1</code> giây khi bão hòa cơ chất) sẽ tăng tuyến tính gấp đôi nếu ta pha gấp đôi nồng độ enzyme tổng <code>[E]<sub>t</sub></code> trong cùng thể tích phản ứng.', isTrue: false },
          { html: 'Một enzyme dị lập thể có hệ số hợp tác Hill <code>n<sub>H</sub> = 2.8 &gt; 1</code> biểu hiện tính hợp tác dương khi gắn cơ chất, có đồ thị <code>v</code> theo <code>[S]</code> dạng chữ <code>S</code> (<i>sigmoid</i>) thay vì đường cong hyperbol Michaelis–Menten.', isTrue: true }
        ],
        explanationHtml: '<p><b>Bước 1: Nền tảng nhiệt động oxy hóa – khử <code>ΔG°\' = −nF(E°\'<sub>nhận</sub> − E°\'<sub>cho</sub>)</code> &amp; Bản chất hằng số nội tại <code>k<sub>cat</sub></code>:</b> Điện tử tự phát chảy từ cặp có thế khử âm hơn (ái lực điện tử thấp) sang cặp có thế khử dương hơn (ái lực điện tử cao); còn <code>k<sub>cat</sub></code> là hằng số tốc độ bậc nhất nội tại của bước phá vỡ phức <code>ES ⟶ E + P</code>.</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) (ĐÚNG):</b> Với <code>ΔE°\' = +0.820 − (−0.320) = +1.140 V &gt; 0</code>, biến thiên năng lượng tự do chuẩn <code>ΔG°\' = −2 × 96.5 × 1.140 ≈ −220 kJ/mol &lt; 0</code> đủ cung cấp năng lượng bơm proton tổng hợp nhiều phân tử <code>ATP</code>.</li><li><b>b) (ĐÚNG):</b> <code>DNP</code> giải phóng chuỗi truyền điện tử khỏi "áp lực ngược" của gradient proton xuyên màng: <code>F₀F₁-ATP synthase</code> mất lực vận động proton nên ngừng tạo <code>ATP</code>, trong khi chuỗi truyền điện tử chạy hết tốc lực đốt <code>NADH</code> khử <code>O₂</code> và giải phóng toàn bộ năng lượng tự do thành nhiệt năng.</li><li><b>c) (SAI):</b> Khi tăng gấp đôi nồng độ enzyme tổng <code>[E]<sub>t</sub></code>, tốc độ cực đại <code>V<sub>max</sub> = k<sub>cat</sub> · [E]<sub>t</sub></code> tăng gấp đôi nên thương số <code>k<sub>cat</sub> = V<sub>max</sub> ÷ [E]<sub>t</sub></code> là <b>hằng số đặc trưng của bản thân phân tử enzyme, hoàn toàn không đổi</b> theo <code>[E]<sub>t</sub></code>!</li><li><b>d) (ĐÚNG):</b> Hệ số Hill <code>n<sub>H</sub> = 2.8 &gt; 1</code> chứng tỏ việc gắn phân tử cơ chất đầu tiên chuyển cấu hình các tiểu phần kế cận từ trạng thái <code>T</code> (ái lực thấp) sang trạng thái <code>R</code> (ái lực cao), tạo đường cong đáp ứng nhạy dạng chữ <code>S</code>.</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'anim',
        topicId: 411,
        subExam: 1,
        sourceTag: 'USABO Semifinal Cardiopulmonary',
        promptHtml: '<p>Khảo sát cân bằng toan – kiềm hệ đệm bicarbonat máu động mạch theo phương trình Henderson–Hasselbalch <code>pH = 6.10 + log₁₀([HCO₃⁻] ÷ (0.03 × pCO₂))</code> (mức sinh lý chuẩn <code>pH ≈ 7.40</code>, <code>[HCO₃⁻] ≈ 24 mM</code>, <code>pCO₂ ≈ 40 mmHg</code>) và huyết động học tim phổi. Xác định tính Đúng/Sai của mỗi mệnh đề sau:</p>',
        statements: [
          { html: 'Cơn hen phế quản cấp gây co thắt tiểu phế quản làm giảm thông khí phế nang khiến <code>pCO₂</code> máu động mạch ứ đọng tăng cao (<code>&gt; 45 mmHg</code>), trực tiếp gây tình trạng <b>nhiễm toan hô hấp cấp</b> (<code>pH &lt; 7.35</code>).', isTrue: true },
          { html: 'Để bù trừ sinh lý cho tình trạng nhiễm toan chuyển hóa (giảm <code>[HCO₃⁻]</code> máu do tích tụ axit lactic hoặc thể ceton), các thụ thể hóa học kích thích trung khu hô hấp tăng thông khí sâu và nhanh nhằm đào thải bớt <code>CO₂</code> (hạ <code>pCO₂</code> máu).', isTrue: true },
          { html: 'Trên băng ghi điện tâm đồ (<code>ECG</code>) đạo trình chuẩn, phức bộ sóng <code>QRS</code> phản ánh quá trình tái phân cực chậm của hai tâm nhĩ, còn sóng <code>P</code> phản ánh quá trình khử cực nhanh của hai tâm thất.', isTrue: false },
          { html: 'Theo nguyên lý bảo toàn khối lượng Fick <code>CO = VO₂ ÷ (C<sub>a</sub> − C<sub>v</sub>)</code>, nếu tốc độ tiêu thụ oxy toàn cơ thể <code>VO₂</code> tăng gấp <code>4</code> lần khi vận động bền trong khi hiệu hàm lượng oxy động – tĩnh mạch <code>(C<sub>a</sub> − C<sub>v</sub>)</code> tăng gấp <code>2</code> lần, thì cung lượng tim <code>CO</code> đã tăng gấp <code>8</code> lần.', isTrue: false }
        ],
        explanationHtml: '<p><b>Bước 1: Cơ chế điều hòa tỷ số <code>[HCO₃⁻] ÷ (0.03 × pCO₂)</code> bởi Phổi – Thận, sóng Điện tâm đồ &amp; Phương trình Fick:</b> Giá trị <code>pH</code> máu quyết định bởi tỷ số giữa thành phần chuyển hóa ở tử số (<code>[HCO₃⁻]</code> do thận điều chỉnh chậm) và thành phần hô hấp ở mẫu số (<code>0.03 × pCO₂</code> do thông khí phế nang điều chỉnh nhanh từng phút).</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) (ĐÚNG):</b> Giảm thông khí phế nang làm tăng mẫu số <code>0.03 × pCO₂</code>, đẩy cân bằng <code>CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻</code> sang phải làm giảm tỷ số lôgarit và hạ <code>pH &lt; 7.35</code> (nhiễm toan hô hấp cấp).</li><li><b>b) (ĐÚNG):</b> Khi tử số <code>[HCO₃⁻]</code> giảm trong toan chuyển hóa, nồng độ <code>H⁺</code> cao kích thích thụ thể hóa học ngoại vi và trung ương gây nhịp thở sâu Kussmaul để kéo mẫu số <code>pCO₂</code> giảm theo, đưa tỷ số <code>[HCO₃⁻] ÷ (0.03 × pCO₂)</code> tiến trở lại gần <code>20</code>.</li><li><b>c) (SAI):</b> Bị đảo ngược hoàn toàn: sóng <code>P</code> phản ánh sự <b>khử cực hai tâm nhĩ</b>, phức bộ <code>QRS</code> biên độ lớn phản ánh sự <b>khử cực hai tâm thất</b> (che lấp sóng tái phân cực nhĩ), còn sóng <code>T</code> phản ánh sự tái phân cực tâm thất!</li><li><b>d) (SAI):</b> Vì <code>(C<sub>a</sub> − C<sub>v</sub>)</code> nằm ở <b>mẫu số</b> của công thức <code>CO = VO₂ ÷ (C<sub>a</sub> − C<sub>v</sub>)</code> nên khi tử số tăng gấp <code>4</code> lần và mẫu số tăng gấp <code>2</code> lần thì cung lượng tim <code>CO</code> chỉ tăng gấp <code>4 ÷ 2 = 2</code> lần chứ không phải <code>4 × 2 = 8</code> lần!</li></ul>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'cell',
        topicId: 409,
        subExam: 4,
        sourceTag: 'IBO Enzyme Kinetics',
        unit: 's⁻¹',
        acceptedAnswers: ['600000'],
        tolerance: { value: 600000, relTol: 0.005, absTol: 500 },
        placeholder: 'Nhập hằng số xúc tác k_cat (s⁻¹)...',
        promptHtml: '<p>Một chế phẩm enzyme <i>carbonic anhydrase</i> tinh sạch hoàn toàn có khối lượng mol phân tử <code>M = 30000 g/mol</code> (mỗi phân tử enzyme chứa đúng <code>1</code> tâm hoạt động gắn ion <code>Zn²⁺</code>). Trong <code>1.0 L</code> dung dịch đệm chứa <code>0.15 mg</code> enzyme này ở trạng thái bão hòa cơ chất <code>CO₂</code>, tốc độ hidrat hóa cực đại đo được là <code>V<sub>max</sub> = 180 mmol/(L·phút)</code>. Tính hằng số xúc tác <code>k<sub>cat</sub></code> (số vòng quay phân tử) theo đơn vị <code>s⁻¹</code>.</p>',
        explanationHtml: '<p><b>Bước 1: Quy đổi nồng độ khối lượng enzyme sang nồng độ mol tâm hoạt động [E]<sub>t</sub>:</b> Đổi <code>0.15 mg = 1.5 × 10⁻⁴ g</code> trong <code>1.0 L</code> và chia cho <code>M = 30000 g/mol</code>:</p><div class="math-block">[E]<sub>t</sub> = ' + FE('1.5 × 10⁻⁴ g/L', '30000 g/mol') + ' = 5.0 × 10⁻⁹ mol/L</div><p><b>Bước 2: Quy đổi tốc độ cực đại V<sub>max</sub> sang đơn vị chuẩn mol/(L·s):</b> Với <code>1 mmol = 10⁻³ mol</code> và <code>1 phút = 60 s</code>:</p><div class="math-block">V<sub>max</sub> = ' + FE('180 × 10⁻³ mol/L', '60 s') + ' = 3.0 × 10⁻³ mol/(L·s)</div><p><b>Bước 3: Tính hằng số xúc tác k<sub>cat</sub> = V<sub>max</sub> ÷ [E]<sub>t</sub>:</b></p><div class="math-block">k<sub>cat</sub> = ' + FE('3.0 × 10⁻³ mol/(L·s)', '5.0 × 10⁻⁹ mol/L') + ' = 0.6 × 10⁶ s⁻¹ = <b>600000 s⁻¹</b></div><p><b>Bước 4: Kiểm chứng sinh hóa &amp; Bẫy cần tránh:</b> Giá trị <code>600000 s⁻¹</code> (<code>6 × 10⁵</code> phân tử <code>CO₂</code> trên mỗi tâm <code>Zn²⁺</code> mỗi giây) phản ánh đúng tốc độ khuếch tán giới hạn siêu nhanh của <i>carbonic anhydrase</i> trong hồng cầu. Tránh bẫy quên chia <code>60</code> đổi phút ra giây (ra <code>3.6 × 10⁷</code>) hoặc lệch bậc lũy thừa giữa <code>mg</code> và <code>mmol</code>!</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'gen',
        topicId: 410,
        subExam: 4,
        sourceTag: 'USABO Semifinal Linkage Disequilibrium',
        unit: '',
        acceptedAnswers: ['0.0675', '0,0675', '27/400'],
        tolerance: { value: 0.0675, relTol: 0.005, absTol: 0.0005 },
        placeholder: 'Nhập hệ số mất cân bằng liên kết D₂...',
        promptHtml: '<p>Xét hai lôcut đa hình <code>A/a</code> và <code>B/b</code> cùng nằm trên một nhiễm sắc thể thường với tần số hoán vị gen <code>r = 0.25</code>. Ở thế hệ xuất phát (<code>t = 0</code>), tần số 4 loại giao tử trong quần thể ngẫu phối lớn lần lượt là <code>p(AB) = 0.48</code>, <code>p(Ab) = 0.12</code>, <code>p(aB) = 0.12</code> và <code>p(ab) = 0.28</code>. Tính hệ số mất cân bằng liên kết <code>D₂</code> của quần thể sau <code>2</code> thế hệ ngẫu phối liên tiếp (theo quy luật phân rã <code>D<sub>t</sub> = D₀ · (1 − r)<sup>t</sup></code>).</p>',
        explanationHtml: '<p><b>Bước 1: Tính hệ số mất cân bằng liên kết ban đầu D₀ từ định thức tần số giao tử:</b> Kiểm tra tổng tần số giao tử <code>0.48 + 0.12 + 0.12 + 0.28 = 1.00</code>, áp dụng định nghĩa <code>D₀ = p(AB)·p(ab) − p(Ab)·p(aB)</code>:</p><div class="math-block">D₀ = 0.48 × 0.28 − 0.12 × 0.12 = 0.1344 − 0.0144 = 0.1200</div><p><b>Bước 2: Áp dụng phương trình suy giảm mất cân bằng liên kết do trao đổi chéo qua t = 2 thế hệ:</b> Sau mỗi thế hệ ngẫu phối, chỉ các giao tử không tái tổ hợp (tỉ lệ <code>1 − r = 1 − 0.25 = 0.75</code>) bảo toàn tương quan pha liên kết:</p><div class="math-block">D₂ = D₀ × (1 − r)² = 0.1200 × (0.75)²</div><p><b>Bước 3: Thay số hoàn tất kết quả:</b></p><div class="math-block">D₂ = 0.1200 × 0.5625 = ' + FE('27', '400') + ' = <b>0.0675</b></div><p><b>Bước 4: Kiểm chứng chéo bằng p(AB) − p(A)·p(B) &amp; Bẫy cần tránh:</b> Tần số alen <code>p(A) = 0.48 + 0.12 = 0.60</code> và <code>p(B) = 0.48 + 0.12 = 0.60</code> ⇒ <code>D₀ = 0.48 − 0.60 × 0.60 = 0.12</code> (khớp 100%). Tránh bẫy nhân nhầm với <code>r² = (0.25)²</code> thay vì <code>(1 − r)² = (0.75)²</code>!</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'anim',
        topicId: 411,
        subExam: 3,
        sourceTag: 'VBO Sinh Lý Tuần Hoàn',
        unit: 'L/phút',
        acceptedAnswers: ['5.4', '5,4', '5.40', '5,40'],
        tolerance: { value: 5.4, relTol: 0.005, absTol: 0.05 },
        placeholder: 'Nhập cung lượng tim CO (L/phút)...',
        promptHtml: '<p>Băng ghi điện tâm đồ (<code>ECG</code>) chuẩn của một vận động viên chạy tốc độ giấy <code>v = 25.0 mm/s</code> cho thấy khoảng cách đều giữa hai đỉnh sóng <code>R</code> liên tiếp là <code>d<sub>R–R</sub> = 25.0 mm</code>. Siêu âm tim đồng thời ghi nhận thể tích cuối tâm trương thất trái <code>EDV = 145 mL</code> và thể tích cuối tâm thu thất trái <code>ESV = 55 mL</code>. Tính cung lượng tim <code>CO</code> lúc nghỉ của vận động viên này theo đơn vị <code>L/phút</code>.</p>',
        explanationHtml: '<p><b>Bước 1: Xác định thời gian chu kỳ tim T và tần số tim HR từ băng ghi ECG:</b> Chia khoảng cách <code>R–R</code> cho tốc độ chạy giấy chuẩn:</p><div class="math-block">T = ' + FE('d<sub>R–R</sub>', 'v') + ' = ' + FE('25.0 mm', '25.0 mm/s') + ' = 1.00 s/nhịp &nbsp;⇒&nbsp; HR = ' + FE('60', '1.00') + ' = 60 nhịp/phút</div><p><b>Bước 2: Tính thể tích tâm thu SV từ thông số siêu âm thất trái:</b></p><div class="math-block">SV = EDV − ESV = 145 − 55 = 90 mL/nhịp</div><p><b>Bước 3: Tính cung lượng tim CO và quy đổi sang L/phút:</b></p><div class="math-block">CO = HR × SV = 60 × 90 = 5400 mL/phút = ' + FE('5400', '1000') + ' = <b>5.4 L/phút</b></div><p><b>Bước 4: Kiểm chứng sinh lý thể thao &amp; Bẫy cần tránh:</b> Vận động viên sức bền có cường phế vị lúc nghỉ nên nhịp tim chậm (<code>60 nhịp/phút</code>) bù lại bởi thể tích tâm thu lớn (<code>90 mL</code>, phân suất tống máu <code>EF = 90/145 ≈ 62.1%</code>) giữ cung lượng tim chuẩn <code>5.4 L/phút</code>. Tránh bẫy cộng nhầm <code>EDV + ESV</code> hoặc quên chia <code>1000</code> đổi <code>mL</code> sang <code>L</code>!</p>'
      }
    ]
  });

  /* ------------------------------------------------------------------------
     BỘ ĐỀ SENIOR MỚI 4 (CẤP 4 — ĐỈNH CAO QUỐC TẾ): IBO INTERNATIONAL & VBO VÒNG 2
     ------------------------------------------------------------------------ */
  E.push({
    id: 'bio_exam_20',
    level: 4,
    sourceBadge: 'IBO International Biology Olympiad & VBO Vòng 2',
    title: 'Đề Thi Số 20 (Cấp 4): Tin Sinh Học Phân Tử IBO, Gióng Hàng Trình Tự & Tiến Hóa Hệ Gen',
    subtitle: 'Bão hòa đột biến ẩn Jukes–Cantor, gióng hàng cục bộ Smith–Waterman vs toàn cục Needleman–Wunsch, giới hạn chọn lọc cạn phương sai cộng gộp V_A, bản đồ cắt ADN vòng/thẳng & ORF, phả hệ cận huyết Wright, điểm gióng hàng tối ưu và nhiệt động Succinat–O₂.',
    description: 'Đề thi tổng hợp đỉnh cao Cấp 4 (90 phút) theo chuẩn IBO Quốc tế hiện đại: trọng tâm Tin sinh học thuật toán, tiến hóa phân tử, di truyền số lượng – cận huyết và tích hợp năng lượng học ti thể.',
    durationMinutes: 90,
    questions: [
      {
        type: 'mcq',
        points: 1.0,
        domain: 'mol',
        topicId: 412,
        subExam: 2,
        sourceTag: 'IBO Molecular Phylogenetics',
        promptHtml: '<p>Khi so sánh hai trình tự ADN trực hệ đã phân ly từ rất lâu trong lịch sử tiến hóa, khoảng cách tiến hóa thực <code>d</code> (số đột biến thay thế thực sự đã tích lũy trên mỗi vị trí nucleotide) tính theo mô hình Jukes–Cantor <code>d = −(3/4) · ln(1 − (4/3)p)</code> luôn <b>lớn hơn</b> tỉ lệ vị trí khác biệt quan sát trực tiếp <code>p</code> (<code>0 &lt; p &lt; 0.75</code>). Nguyên nhân sinh học cốt lõi của phép hiệu chỉnh lôgarit này là gì?</p>',
        options: [
          { key: 'A', html: 'Do máy giải trình tự thế hệ mới luôn bỏ sót ngẫu nhiên <code>25%</code> chiều dài của mọi phân tử ADN cổ đại.' },
          { key: 'B', html: 'Do hiện tượng <b>đột biến chồng lấp và đột biến hồi biến</b> tại cùng một vị trí nucleotide (ví dụ <code>A ⟶ G ⟶ A</code> hoặc hai nhánh cùng đổi sang một bazơ), khiến tỉ lệ khác biệt nhìn thấy ở hiện tại <code>p</code> bị bão hòa tiến dần tới giới hạn ngẫu nhiên <code>75%</code> và che khuất nhiều biến cố thay thế thực.' },
          { key: 'C', html: 'Do chọn lọc tự nhiên luôn nhân đôi tổng chiều dài hệ gen sau mỗi triệu năm phân ly.' },
          { key: 'D', html: 'Do mô hình Jukes–Cantor giả định chỉ có riêng bazơ Adenin (<code>A</code>) được phép đột biến còn <code>T, G, X</code> bất biến tuyệt đối.' }
        ],
        correctOption: 'B',
        explanationHtml: '<p><b>Bước 1: Phân tích hiện tượng bão hòa thay thế nucleotide (<i>mutational saturation</i>):</b> Trong mô hình Jukes–Cantor đẳng hướng (4 loại bazơ <code>A, T, G, X</code> có tần số <code>25%</code> và tốc độ thay thế bằng nhau), hai chuỗi hoàn toàn ngẫu nhiên không có họ hàng vẫn tình cờ giống nhau ở <code>1/4 = 25%</code> số vị trí và khác nhau tối đa ở <code>p<sub>max</sub> = 3/4 = 75%</code> số vị trí (khi <code>p ⟶ 3/4</code> thì <code>1 − (4/3)p ⟶ 0⁺</code> và <code>d ⟶ +∞</code>).</p><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Hằng số <code>3/4</code> xuất phát từ <code>3</code> trạng thái bazơ khác nhau trong không gian <code>4</code> loại nucleotide chứ hoàn toàn không phải lỗi thiết bị đọc sót <code>25%</code> trình tự.</li><li><b>Phương án B (ĐÚNG):</b> Khi thời gian phân ly lớn, một vị trí có thể đột biến nhiều lần liên tiếp (<i>multiple hits</i>: thay thế nối tiếp <code>A ⟶ G ⟶ T</code> chỉ đếm được <code>1</code> khác biệt, hoặc hồi biến <code>A ⟶ G ⟶ A</code> đếm thành <code>0</code> khác biệt!), nên phép biến đổi <code>d = −(3/4) ln(1 − 4p/3)</code> là bắt buộc để khôi phục tổng số biến cố thay thế ẩn đã xảy ra.</li><li><b>Phương án C (SAI):</b> Mô hình Jukes–Cantor xét sự thay thế điểm trên vùng trình tự tương đồng độ dài cố định <code>L</code> (không xét nhân đôi hệ gen).</li><li><b>Phương án D (SAI):</b> Ngược lại hoàn toàn: giả định cơ sở của Jukes–Cantor là cả <code>4</code> loại bazơ <code>A, T, G, X</code> đều đột biến sang <code>3</code> loại còn lại với tốc độ hoàn toàn đối xứng bằng nhau!</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'mol',
        topicId: 412,
        subExam: 1,
        sourceTag: 'IBO Bioinformatics Algorithms',
        promptHtml: '<p>Trong tin sinh học phân tử, khi cần dò tìm một <b>miền chức năng bảo tồn ngắn</b> (ví dụ miền gắn ADN <i>homeodomain</i> dài <code>60</code> axit amin) nằm lọt giữa hai protein có tổng chiều dài rất khác nhau và có các vùng đầu <code>N</code>, đầu <code>C</code> hoàn toàn không tương đồng, nhà nghiên cứu nên sử dụng thuật toán quy hoạch động nào thay vì gióng hàng toàn cục Needleman–Wunsch?</p>',
        options: [
          { key: 'A', html: 'Thuật toán gióng hàng cục bộ <b>Smith–Waterman</b> (khởi tạo hàng/cột biên bằng <code>0</code> và chặn dưới mọi ô ma trận không âm <code>max(0, ...)</code>, giúp định vị chính xác đoạn con tương đồng điểm cao nhất mà không bị điểm phạt kéo sập bởi hai đầu không tương đồng).' },
          { key: 'B', html: 'Thuật toán gom cụm khoảng cách trung bình <b>UPGMA</b> dùng để dựng cây phát sinh chủng loại mà không cần gióng hàng trình tự.' },
          { key: 'C', html: 'Phương trình cân bằng <b>Hardy–Weinberg</b> áp dụng trực tiếp cho thứ tự sắp xếp axit amin trên một chuỗi pôlipeptit đơn lẻ.' },
          { key: 'D', html: 'Phép biến đổi nghịch đảo kép <b>Lineweaver–Burk</b> để cắt bỏ hai đầu <code>N</code> và <code>C</code> của phân tử protein.' }
        ],
        correctOption: 'A',
        explanationHtml: '<p><b>Bước 1: Đối chiếu Gióng hàng toàn cục (<i>Global — Needleman–Wunsch</i>) và Gióng hàng cục bộ (<i>Local — Smith–Waterman</i>):</b> Needleman–Wunsch ép buộc gióng hàng kéo dài từ đầu mút đầu tiên tới đầu mút cuối cùng của cả hai chuỗi (khởi tạo biên <code>−k · d<sub>gap</sub></code>, truy vết từ góc dưới phải), trong khi Smith–Waterman tìm cặp đoạn con cục bộ đạt tổng điểm dương cực đại (truy vết từ ô có điểm cao nhất bất kỳ trong ma trận về tới ô <code>0</code>).</p><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (ĐÚNG):</b> Với hai protein đa miền chỉ chia sẻ chung một miền bảo tồn ngắn <code>60 aa</code>, gióng hàng toàn cục sẽ bị hàng trăm điểm phạt khớp lệch và gap ở hai đầu vùi lấp mất miền bảo tồn; ngược lại chốt chặn <code>max(0, ...)</code> của <b>Smith–Waterman</b> xóa sạch mọi điểm âm ở vùng không tương đồng để làm nổi bật chính xác miền <i>homeodomain</i>!</li><li><b>Phương án B (SAI):</b> <code>UPGMA</code> là thuật toán dựng cây phân loại từ ma trận khoảng cách đã tính sẵn chứ không phải thuật toán gióng hàng cặp trình tự.</li><li><b>Phương án C (SAI):</b> Định luật Hardy–Weinberg mô tả tần số kiểu gen trong quần thể sinh sản hữu tính chứ không liên quan tới gióng hàng chuỗi axit amin.</li><li><b>Phương án D (SAI):</b> Đồ thị Lineweaver–Burk thuộc động học xúc tác enzyme chứ không phải thuật toán tin sinh học.</li></ul>'
      },
      {
        type: 'mcq',
        points: 1.0,
        domain: 'gen',
        topicId: 410,
        subExam: 3,
        sourceTag: 'IBO Quantitative Genetics',
        promptHtml: '<p>Ở một quần thể ngô giao phấn tự do trải qua <code>35</code> thế hệ chọn giống nhân tạo liên tục theo hướng tăng hàm lượng dầu trong hạt cho tới khi chạm <b>cao nguyên giới hạn chọn lọc</b>: dù nhà chọn giống vẫn duy trì chênh lệch chọn lọc dương rất lớn (<code>S = M<sub>chọn</sub> − M₀ &gt; 0</code>), đáp ứng chọn lọc ở thế hệ kế tiếp lại giảm về xấp xỉ không (<code>R ≈ 0</code>), mặc dù phương sai kiểu hình tổng cộng <code>V<sub>P</sub></code> giữa các cây trong ruộng vẫn còn đáng kể. Giải thích di truyền học chính xác nhất là:</p>',
        options: [
          { key: 'A', html: 'Phương sai môi trường <code>V<sub>E</sub></code> đã giảm hoàn toàn về <code>0</code> làm hệ số di truyền nghĩa hẹp <code>h²</code> tiến tới <code>1.0</code>.' },
          { key: 'B', html: 'Các alen cộng gộp có lợi quy định hàm lượng dầu cao đã tiến tới cố định (<code>p ≈ 1</code>), làm cạn kiệt <b>phương sai di truyền cộng gộp</b> (<code>V<sub>A</sub> ≈ 0 ⇒ h² = V<sub>A</sub> ÷ V<sub>P</sub> ≈ 0</code>); biến dị kiểu hình còn lại chủ yếu do ngoại cảnh <code>V<sub>E</sub></code> và tương tác không cộng gộp.' },
          { key: 'C', html: 'Quần thể ngô đã chuyển toàn bộ các lôcut quy định hàm lượng dầu từ nhân sang hệ gen lục lạp.' },
          { key: 'D', html: 'Chênh lệch chọn lọc dương <code>S &gt; 0</code> luôn bắt buộc sinh ra đáp ứng âm <code>R &lt; 0</code> ở mọi loài thực vật giao phấn.' }
        ],
        correctOption: 'B',
        explanationHtml: '<p><b>Bước 1: Phân tích phương trình nhà chọn giống <code>R = h² · S = (V<sub>A</sub> ÷ V<sub>P</sub>) · S</code> tại giới hạn chọn lọc:</b> Khi chênh lệch chọn lọc <code>S &gt; 0</code> và phương sai kiểu hình <code>V<sub>P</sub> &gt; 0</code> mà đáp ứng chọn lọc <code>R = h² · S ≈ 0</code>, điều kiện toán học tất yếu là tử số của hệ số di truyền nghĩa hẹp phải tiến về không (<code>V<sub>A</sub> ≈ 0</code>).</p><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Nếu <code>V<sub>E</sub> = 0</code> và <code>h² = 1.0</code> thì đáp ứng chọn lọc phải đạt mức tối đa <code>R = S &gt; 0</code> chứ không thể bằng <code>0</code>!</li><li><b>Phương án B (ĐÚNG):</b> Chọn lọc định hướng lâu dài đẩy tần số các alen cộng gộp tăng dầu lên cố định (<code>p = 1, q = 0</code>) khiến <code>V<sub>A</sub> = ∑ 2pq a² ⟶ 0</code> và <code>h² ⟶ 0</code>; ruộng ngô vẫn có cây cao dầu hơn cây khác (<code>V<sub>P</sub> &gt; 0</code>) nhưng đó là biến động vi khí hậu/dinh dưỡng đất <code>V<sub>E</sub></code> (hoặc ưu thế dị hợp <code>V<sub>D</sub></code>) không truyền cộng gộp sang đời sau.</li><li><b>Phương án C (SAI):</b> Chọn giống nhân tạo chỉ thay đổi tần số alen chứ không di chuyển toàn bộ lôcut nhân sang bào quan lục lạp.</li><li><b>Phương án D (SAI):</b> Vì <code>h² ∈ [0 ; 1]</code> không âm nên với <code>S &gt; 0</code> thì kỳ vọng <code>R = h² · S ≥ 0</code> chứ không bao giờ bắt buộc âm.</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'mol',
        topicId: 412,
        subExam: 3,
        sourceTag: 'IBO Restriction Mapping & ORF',
        promptHtml: '<p>Xét một phân tử plasmid ADN mạch kép <b>dạng vòng khép kín</b> dài <code>8192 bp</code> và một phân tử ADN thực khuẩn thể mạch kép <b>dạng thẳng</b> cũng dài <code>8192 bp</code>, cùng được xử lý cắt hoàn toàn bằng enzyme giới hạn loại II và quét tin sinh học khung đọc mở (<code>ORF</code>). Xác định tính Đúng/Sai của mỗi mệnh đề sau:</p>',
        statements: [
          { html: 'Nếu plasmid dạng vòng <code>8192 bp</code> chứa đúng <code>3</code> vị trí nhận biết của enzyme <i>EcoRI</i> (<code>5\'-GAATTC-3\'</code>), cắt hoàn toàn plasmid này bằng <i>EcoRI</i> sẽ tạo ra đúng <code>3</code> đoạn ADN mạch thẳng; ngược lại nếu phân tử ADN dạng thẳng chứa <code>3</code> vị trí cắt <i>EcoRI</i> thì cắt hoàn toàn sẽ tạo ra <code>4</code> đoạn ADN.', isTrue: true },
          { html: 'Trong một hệ gen ngẫu nhiên đẳng xác suất (<code>A = T = G = X = 25%</code>), một enzyme giới hạn nhận biết trình tự <code>4 bp</code> (tần suất trung bình <code>1 ÷ 4⁴ = 1 ÷ 256 bp</code>) cắt ADN với mật độ vị trí cắt dày hơn gấp <code>16</code> lần so với một enzyme nhận biết trình tự <code>6 bp</code> (tần suất trung bình <code>1 ÷ 4⁶ = 1 ÷ 4096 bp</code>).', isTrue: true },
          { html: 'Trình tự nhận biết <code>5\'-GGATCC-3\'</code> của enzyme <i>BamHI</i> là trình tự đối xứng thuận nghịch (<i>palindrome</i>) trên ADN mạch kép vì mạch bổ sung đọc theo đúng chiều <code>5\' ⟶ 3\'</code> cũng là <code>5\'-GGATCC-3\'</code>.', isTrue: true },
          { html: 'Trên một phân tử mARN ngẫu nhiên đẳng xác suất (<code>25%</code> mỗi loại <code>A, U, G, X</code>), tổng xác suất gặp bộ ba kết thúc ở một khung đọc cho trước chỉ bằng <code>1 ÷ 64</code>, do đó độ dài trung bình của một khung đọc mở ngẫu nhiên luôn vượt quá <code>5000</code> bộ ba.', isTrue: false }
        ],
        explanationHtml: '<p><b>Bước 1: Hình học tôpô cắt ADN vòng vs ADN thẳng, xác suất motif <code>(1/4)<sup>k</sup></code> &amp; Thống kê chiều dài khung đọc mở <code>ORF</code>:</b> Với <code>n ≥ 1</code> nhát cắt rời nhau, phân tử vòng cho đúng <code>n</code> đoạn còn phân tử thẳng cho <code>n + 1</code> đoạn; xác suất motif đặc hiệu dài <code>k</code> bp trên trình tự đẳng xác suất là <code>(1/4)<sup>k</sup></code>.</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) (ĐÚNG):</b> Nhát cắt thứ nhất trên plasmid vòng chỉ mở vòng thành <code>1</code> sợi thẳng duy nhất, còn <code>2</code> nhát cắt tiếp theo mới chia sợi thẳng đó thành <code>1 + 2 = 3</code> đoạn; trong khi trên ADN sẵn dạng thẳng, <code>3</code> nhát cắt chia phân tử thành <code>3 + 1 = 4</code> đoạn.</li><li><b>b) (ĐÚNG):</b> Tỉ số mật độ vị trí cắt kỳ vọng giữa enzyme <code>4-cutter</code> và enzyme <code>6-cutter</code> là <code>(1 ÷ 4⁴) ÷ (1 ÷ 4⁶) = 4⁶ ÷ 4⁴ = 4² = 16</code> lần (<code>4096 ÷ 256 = 16</code>).</li><li><b>c) (ĐÚNG):</b> Mạch đối diện bổ sung với <code>5\'-G G A T C C-3\'</code> là <code>3\'-C C T A G G-5\'</code>; khi đọc ngược lại theo đúng chuẩn chiều <code>5\' ⟶ 3\'</code> ta thu được chính xác <code>5\'-G G A T C C-3\'</code> (trục đối xứng bậc 2 giúp enzyme homodimer cắt đồng thời hai mạch).</li><li><b>d) (SAI):</b> Trong bảng mã chuẩn có tới <b><code>3</code> bộ ba kết thúc</b> (<code>UAA, UAG, UGA</code>) chứ không phải <code>1</code>, nên xác suất dừng ở mỗi bước codon ngẫu nhiên là <code>3 ÷ 64 ≈ 4.69%</code> ⇒ chiều dài trung bình của một <code>ORF</code> ngẫu nhiên chỉ khoảng <code>64 ÷ 3 ≈ 21.3</code> bộ ba (chính vì thế một <code>ORF</code> dài hàng trăm codon trên hệ gen mới là bằng chứng thống kê mạnh mẽ chỉ ra gen mã hóa protein thật!).</li></ul>'
      },
      {
        type: 'tf4',
        points: 2.0,
        domain: 'gen',
        topicId: 410,
        subExam: 1,
        sourceTag: 'VBO & IBO Pedigree / Bioenergetics',
        promptHtml: '<p>Đánh giá các quy luật di truyền học quần thể nội phối (hệ số Wright <code>F</code>), động học mất cân bằng liên kết hai lôcut (<code>LD</code>) và hiệu suất năng lượng chuỗi hô hấp ti thể. Xác định tính Đúng/Sai của mỗi mệnh đề sau:</p>',
        statements: [
          { html: 'Hệ số cận huyết Wright <code>F</code> của một cá thể được định nghĩa là xác suất để hai alen tại một lôcut trên NST thường của cá thể đó <b>đồng nhất do nguồn gốc</b> (<i>identical by descent — IBD</i>, tức cùng bắt nguồn từ một bản sao alen duy nhất ở một tổ tiên chung).', isTrue: true },
          { html: 'Trong cuộc hôn nhân cận huyết giả định giữa hai anh chị em cùng cha khác mẹ (có chung đúng một người cha không cận huyết <code>F<sub>cha</sub> = 0</code> và hai người mẹ không có quan hệ họ hàng), hệ số cận huyết của đứa con sinh ra là <code>F = (1/2)³ = 1/8 = 0.125</code>.', isTrue: true },
          { html: 'Nếu hai lôcut <code>A/a</code> và <code>B/b</code> nằm trên hai cặp NST thường khác nhau (phân ly độc lập với <code>r = 0.50</code>), một quần thể lai mới trộn có hệ số mất cân bằng liên kết ban đầu <code>D₀ ≠ 0</code> sẽ lập tức đạt cân bằng liên kết hoàn toàn <code>D₁ = 0</code> chỉ ngay sau <code>1</code> thế hệ ngẫu phối duy nhất.', isTrue: false },
          { html: 'Trong chuỗi truyền điện tử ti thể, cặp điện tử từ <code>FADH₂</code> của phức II (cặp fumarat/succinat có <code>E°\' ≈ +0.030 V</code>) đi vào bể ubiquinone bỏ qua trạm bơm proton ở phức I, nên giải phóng ít năng lượng tự do <code>|ΔG°\'|</code> hơn và tổng hợp ít <code>ATP</code> hơn so với cặp điện tử từ <code>NADH</code>.', isTrue: true }
        ],
        explanationHtml: '<p><b>Bước 1: Công thức đường đi phả hệ của Sewall Wright <code>F = ∑ (1/2)<sup>n₁ + n₂ + 1</sup>(1 + F<sub>A</sub>)</code>, phương trình phân rã <code>D<sub>t</sub> = D₀(1 − r)<sup>t</sup></code> &amp; Dòng điện tử Phức II:</b> Trong công thức Wright, <code>n₁</code> và <code>n₂</code> là số bước thế hệ từ bố và từ mẹ của đứa con ngược lên từng tổ tiên chung <code>A</code>.</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) (ĐÚNG):</b> Đây là định nghĩa chuẩn xác của Sewall Wright phân biệt đồng nhất do nguồn gốc tổ tiên chung (<code>IBD</code>) với đồng nhất trạng thái ngẫu nhiên trong quần thể (<code>IBS</code>).</li><li><b>b) (ĐÚNG):</b> Hai anh chị em cùng cha khác mẹ có duy nhất <code>1</code> tổ tiên chung là người cha (<code>F<sub>A</sub> = 0</code>), với <code>n₁ = 1</code> bước từ người anh lên cha và <code>n₂ = 1</code> bước từ người em lên cha ⇒ <code>F = (1/2)<sup>1 + 1 + 1</sup> × (1 + 0) = (1/2)³ = 1/8 = 0.125</code>.</li><li><b>c) (SAI):</b> Đây là bẫy phân biệt kinh điển giữa cân bằng đơn lôcut Hardy–Weinberg (đạt ngay sau <code>1</code> thế hệ) với cân bằng hai lôcut: ngay cả khi phân ly độc lập <code>r = 0.50</code>, ta có <code>D₁ = D₀ × (1 − 0.50)¹ = 0.50 · D₀ ≠ 0</code> (hệ số <code>D</code> chỉ giảm đi <b>một nửa sau mỗi thế hệ</b> và tiệm cận dần về <code>0</code> chứ không bằng <code>0</code> ngay ở thế hệ <code>1</code>!).</li><li><b>d) (ĐÚNG):</b> Vì <code>E°\'(fumarat/succinat) = +0.030 V</code> cao hơn nhiều so với <code>E°\'(NAD⁺/NADH) = −0.320 V</code>, độ chênh thế tới <code>O₂ (+0.820 V)</code> chỉ còn <code>0.790 V</code> (so với <code>1.140 V</code> của <code>NADH</code>) và không bơm <code>4 H⁺</code> tại phức I, nên mỗi <code>FADH₂</code> chỉ tạo khoảng <code>1.5 ATP</code> thay vì <code>2.5 ATP</code>.</li></ul>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'mol',
        topicId: 412,
        subExam: 1,
        sourceTag: 'IBO Global Sequence Alignment',
        unit: 'điểm',
        acceptedAnswers: ['10', '+10', '10.0', '10,0'],
        tolerance: { value: 10, relTol: 0.005, absTol: 0.01 },
        placeholder: 'Nhập tổng điểm gióng hàng tối ưu Score_max...',
        promptHtml: '<p>Thực hiện gióng hàng toàn cục theo thuật toán quy hoạch động Needleman–Wunsch cho hai đoạn trình tự ADN ngắn <code>S₁ = 5\'-GATTACA-3\'</code> (dài <code>7</code> nu) và <code>S₂ = 5\'-GATACA-3\'</code> (dài <code>6</code> nu) với thang điểm tuyến tính: khớp đúng (<i>match</i>) <code>+2</code> điểm, khớp lệch (<i>mismatch</i>) <code>−1</code> điểm và mỗi khoảng trống đơn (<i>gap</i>) <code>−2</code> điểm. Tính tổng điểm gióng hàng toàn cục tối ưu cao nhất <code>Score<sub>max</sub></code> của cặp trình tự này.</p>',
        explanationHtml: '<p><b>Bước 1: Phân tích cấu trúc chênh lệch độ dài &amp; Phương án chèn gap tối thiểu:</b> Trình tự <code>S₁</code> dài <code>7</code> nu và <code>S₂</code> dài <code>6</code> nu (chênh nhau <code>7 − 6 = 1</code> vị trí) nên mọi phép gióng hàng toàn cục bắt buộc phải chứa <b>ít nhất <code>1</code> khoảng trống đơn (gap)</b> trên <code>S₂</code>.</p><p><b>Bước 2: Thiết lập phép gióng hàng khớp hoàn toàn 6 bazơ của S₂ vào S₁:</b> Chèn đúng <code>1</code> gap đối diện một trong hai bazơ <code>T</code> liên tiếp ở giữa <code>S₁</code>:</p><div class="math-block">S₁: &nbsp;5\' — G &nbsp;A &nbsp;T &nbsp;T &nbsp;A &nbsp;C &nbsp;A — 3\'<br/>S₂: &nbsp;5\' — G &nbsp;A &nbsp;T &nbsp;− &nbsp;A &nbsp;C &nbsp;A — 3\' &nbsp;⇒&nbsp; 6 vị trí khớp đúng (+2) và 1 vị trí gap (−2), 0 khớp lệch</div><p><b>Bước 3: Tính tổng điểm và chứng minh tính cực đại toàn cục:</b> Nếu thêm <code>k ≥ 1</code> cặp gap phụ nữa sẽ mất thêm ít nhất <code>2k × (−2)</code> điểm mà số cặp khớp đúng không thể vượt quá độ dài của chuỗi ngắn hơn (<code>6</code> vị trí):</p><div class="math-block">Score<sub>max</sub> = 6 × (+2) + 1 × (−2) = 12 − 2 = <b>10 điểm</b></div><p><b>Bước 4: Kiểm chứng quy hoạch động &amp; Bẫy cần tránh:</b> Thượng cận toán học cho mọi gióng hàng giữa chuỗi dài <code>7</code> và chuỗi dài <code>6</code> là <code>6 × (+2) + (7 − 6) × (−2) = 10</code> điểm, và phương án trên chạm đúng thượng cận <code>10</code> điểm! Tránh bẫy quên trừ điểm phạt <code>−2</code> của khoảng trống (ghi nhầm <code>12</code>) hoặc tính nhầm <code>7 × 2 = 14</code>!</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'mol',
        topicId: 412,
        subExam: 2,
        sourceTag: 'IBO Jukes–Cantor Molecular Clock',
        unit: '',
        acceptedAnswers: ['0.3831', '0,3831', '0.383', '0,383'],
        tolerance: { value: 0.3831, relTol: 0.005, absTol: 0.0005 },
        placeholder: 'Nhập khoảng cách tiến hóa thực d...',
        promptHtml: '<p>So sánh hai đoạn trình tự gen trực hệ dài <code>L = 800 bp</code> (đã gióng hàng không có khoảng trống) giữa hai loài linh trưởng ghi nhận có đúng <code>240</code> vị trí nucleotide khác nhau. Áp dụng công thức hiệu chỉnh đột biến chồng lấp Jukes–Cantor <code>d = −(3/4) · ln(1 − (4/3)p)</code> (với <code>p</code> là tỉ lệ vị trí khác biệt quan sát được, lấy <code>ln(0.60) = −0.5108</code>), tính khoảng cách tiến hóa thực <code>d</code>.</p>',
        explanationHtml: '<p><b>Bước 1: Tính tỉ lệ vị trí nucleotide khác biệt quan sát trực tiếp p:</b></p><div class="math-block">p = ' + FE('240', '800') + ' = 0.30</div><p><b>Bước 2: Tính biểu thức bên trong hàm lôgarit tự nhiên 1 − (4/3)p:</b></p><div class="math-block">1 − ' + FE('4', '3') + ' × 0.30 = 1 − 0.40 = 0.60 &nbsp;⇒&nbsp; ln(0.60) = −0.5108</div><p><b>Bước 3: Nhân với hệ số −3/4 (= −0.75) tìm khoảng cách tiến hóa thực d:</b></p><div class="math-block">d = −' + FE('3', '4') + ' × (−0.5108) = 0.75 × 0.5108 = <b>0.3831</b></div><p><b>Bước 4: Kiểm chứng bất đẳng thức tiến hóa d &gt; p &amp; Bẫy cần tránh:</b> Giá trị hiệu chỉnh <code>d = 0.3831 &gt; p = 0.3000</code> (tương ứng khoảng <code>800 × 0.3831 ≈ 306.5</code> biến cố thay thế thực so với <code>240</code> khác biệt nhìn thấy, tức khôi phục <code>~66.5</code> đột biến ẩn chồng lấp). Tránh bẫy dùng nhầm <code>log₁₀(0.60)</code> thay vì <code>ln(0.60)</code> hoặc nhân nhầm <code>4/3</code> ra ngoài hàm <code>ln</code>!</p>'
      },
      {
        type: 'short',
        points: 1.0,
        domain: 'cell',
        topicId: 409,
        subExam: 3,
        sourceTag: 'IBO Bioenergetics Redox',
        unit: 'kJ/mol',
        acceptedAnswers: ['152.47', '152,47', '152.5', '152,5'],
        tolerance: { value: 152.47, relTol: 0.005, absTol: 0.4 },
        placeholder: 'Nhập độ lớn |ΔG°\'| giải phóng (kJ/mol)...',
        promptHtml: '<p>Ở điều kiện chuẩn sinh hóa (<code>pH = 7.0, 25 °C</code>, hằng số Faraday <code>F = 96.5 kJ/(V·mol)</code>), nửa phản ứng <code>Fumarat + 2H⁺ + 2e⁻ ⇌ Succinat</code> có thế khử chuẩn <code>E°\'₁ = +0.030 V</code> và nửa phản ứng <code>(1/2) O₂ + 2H⁺ + 2e⁻ ⇌ H₂O</code> có thế khử chuẩn <code>E°\'₂ = +0.820 V</code>. Tính độ lớn năng lượng tự do chuẩn giải phóng <code>|ΔG°\'| = n · F · ΔE°\'</code> khi chuyển <code>n = 2</code> mol electron từ <code>1</code> mol <code>Succinat</code> qua phức II tới <code>O₂</code> (theo <code>kJ/mol</code>).</p>',
        explanationHtml: '<p><b>Bước 1: Xác định chất cho điện tử, chất nhận điện tử và hiệu điện thế khử chuẩn ΔE°\':</b> <code>Succinat</code> (<code>E°\'₁ = +0.030 V</code>) là chất cho điện tử bị oxy hóa thành <code>Fumarat</code>, còn <code>O₂</code> (<code>E°\'₂ = +0.820 V</code>) là chất nhận điện tử cuối cùng:</p><div class="math-block">ΔE°\' = E°\'<sub>nhận</sub> − E°\'<sub>cho</sub> = (+0.820) − (+0.030) = +0.790 V</div><p><b>Bước 2: Áp dụng hệ thức nhiệt động điện hóa ΔG°\' = −n · F · ΔE°\' cho n = 2 mol electron:</b></p><div class="math-block">ΔG°\' = −2 × 96.5 × 0.790 = −193 × 0.790 = −152.47 kJ/mol</div><p><b>Bước 3: Kết luận độ lớn năng lượng tự do chuẩn giải phóng |ΔG°\'|:</b></p><div class="math-block">|ΔG°\'| = <b>152.47 kJ/mol</b></div><p><b>Bước 4: Đối chiếu với NADH &amp; Bẫy cần tránh:</b> Con số <code>152.47 kJ/mol</code> nhỏ hơn rõ rệt so với <code>220.02 kJ/mol</code> của <code>NADH</code>, lý giải chính xác về mặt nhiệt động vì sao con đường phức II chỉ tổng hợp khoảng <code>1.5 ATP</code> thay vì <code>2.5 ATP</code>. Tránh hai bẫy: cộng nhầm <code>0.820 + 0.030 = 0.850 V</code> (quen tay với dấu âm của <code>NADH</code>!) hoặc quên hệ số <code>n = 2</code> electron!</p>'
      }
    ]
  });

  /* ========================================================================
     PHẦN 3: SẮP XẾP ỔN ĐỊNH THEO CẤP ĐỘ (1 ⟶ 2 ⟶ 3 ⟶ 4), ĐÁNH SỐ LẠI
     bio_exam_01..20, ĐỒNG BỘ TIÊU ĐỀ & BACKFILL TOLERANCE CHO MỌI CÂU SHORT
     ======================================================================== */
  function parseCanonicalNumeric(raw) {
    var s = String(raw || '').trim().replace(/−/g, '-').replace(/,/g, '.');
    if (!s) return NaN;
    var slashPos = s.indexOf('/');
    if (slashPos > 0) {
      var numPart = parseFloat(s.slice(0, slashPos));
      var denPart = parseFloat(s.slice(slashPos + 1));
      if (Number.isFinite(numPart) && Number.isFinite(denPart) && !(denPart === 0)) {
        return numPart / denPart;
      }
    }
    return parseFloat(s);
  }

  var decorated = [];
  for (var sIdx = 0; sIdx < E.length; sIdx++) {
    decorated.push({ item: E[sIdx], origIdx: sIdx });
  }
  decorated.sort(function (a, b) {
    var lvA = Number(a.item && a.item.level) || 1;
    var lvB = Number(b.item && b.item.level) || 1;
    var diff = lvA - lvB;
    return !(diff === 0) ? diff : (a.origIdx - b.origIdx);
  });

  var titlePrefixRe = /^Đề\s+(?:Thi\s+)?Số\s+\S+(?:\s*\(\s*Cấp\s+\d+\s*\))?\s*[:\-–—]\s*/i;
  for (var idx = 0; idx < decorated.length; idx++) {
    var es = decorated[idx].item;
    E[idx] = es;
    if (!es) continue;
    var examNo = idx + 1;
    var padNo = examNo < 10 ? ('0' + String(examNo)) : String(examNo);
    var lv = Number(es.level) || 1;
    es.id = 'bio_exam_' + padNo;
    var cleanBody = String(es.title || '').replace(titlePrefixRe, '');
    es.title = 'Đề Thi Số ' + String(examNo) + ' (Cấp ' + String(lv) + '): ' + cleanBody;

    var qs = Array.isArray(es.questions) ? es.questions : [];
    for (var qIdx = 0; qIdx < qs.length; qIdx++) {
      var q = qs[qIdx];
      if (!q || !(q.type === 'short')) continue;
      if (!Array.isArray(q.acceptedAnswers)) q.acceptedAnswers = [];
      var firstAns = q.acceptedAnswers[0];
      var parsedVal = parseCanonicalNumeric(firstAns);
      var hasTolObj = Boolean(q.tolerance && typeof q.tolerance === 'object');
      var tolVal = (hasTolObj && Number.isFinite(q.tolerance.value)) ? q.tolerance.value : parsedVal;
      var tolRel = (hasTolObj && Number.isFinite(q.tolerance.relTol) && q.tolerance.relTol > 0) ? q.tolerance.relTol : 0.005;
      var tolAbs = (hasTolObj && Number.isFinite(q.tolerance.absTol) && q.tolerance.absTol > 0)
        ? q.tolerance.absTol
        : Math.max(0.0005, Math.abs(Number.isFinite(tolVal) ? tolVal : 0) * 0.005);
      q.tolerance = {
        value: Number.isFinite(tolVal) ? tolVal : 0,
        relTol: tolRel,
        absTol: tolAbs
      };
      if (String(firstAns || '').indexOf('/') > 0 && Number.isFinite(q.tolerance.value)) {
        q.acceptedAnswers.push(q.tolerance.value.toFixed(4));
      }
      q.acceptedAnswers = buildTwins(q.acceptedAnswers);
    }
  }
})();
