/* ==========================================================================
   SINH HỌC OLYMPIAD STUDIO v6.0 — EXTENSION 1 (JUNIOR & FULL DRILL COVERAGE)
   32 Bộ Sinh Phiếu Luyện Biến Số Động (20 Chuyên Đề Hiện Hữu + 12 Chuyên Đề Mới Cấp 1–2)
   & 4 Bộ Đề Thi Tuyển Chọn Cấp 1–2 Mới (32 Câu Hỏi Chuẩn Olympiad 10.0 Điểm)
   ========================================================================== */

(function () {
  function FE(n, d) {
    return '<span class="m-frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>';
  }

  function mkAcc(main, extras) {
    var out = [];
    function pushUniq(s) {
      var str = String(s);
      if (out.indexOf(str) === -1) out.push(str);
    }
    pushUniq(main);
    var mStr = String(main);
    if (mStr.indexOf('.') > -1) {
      pushUniq(mStr.replace('.', ','));
    } else if (mStr.indexOf('/') === -1) {
      pushUniq(mStr + '.0');
      pushUniq(mStr + ',0');
    }
    if (Array.isArray(extras)) {
      for (var i = 0; i < extras.length; i++) {
        var eStr = String(extras[i]);
        pushUniq(eStr);
        if (eStr.indexOf('.') > -1) pushUniq(eStr.replace('.', ','));
      }
    }
    return out;
  }

  var defaultRng = {
    next: function () { return Math.random(); },
    pick: function (arr) { return arr[Math.floor(Math.random() * arr.length)]; },
    int: function (min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  };

  window.PARAMETRIC_DRILL_GENERATORS = window.PARAMETRIC_DRILL_GENERATORS || {};

  Object.assign(window.PARAMETRIC_DRILL_GENERATORS, {
    // 1. Topic 101 (Level 1): Kính hiển vi quang học & Đo chiều dài tế bào biểu bì
    101: function (rng) {
      var t = (rng || defaultRng).pick([
        [4, 4500, 40, 15, 450, 30], [4, 4000, 40, 16, 400, 25],
        [10, 1800, 40, 10, 450, 45], [10, 1600, 40, 20, 400, 20],
        [4, 4800, 40, 12, 480, 40], [10, 2100, 40, 15, 525, 35],
        [4, 5000, 20, 20, 1000, 50]
      ]);
      var m1 = t[0], d1 = t[1], m2 = t[2], k = t[3], d2 = t[4], ans = t[5];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Đo Chiều Dài Tế Bào Theo Đường Kính Vi Trường Kính Hiển Vi',
        statementHtml: 'Quan sát tiêu bản biểu bì vảy hành dưới kính hiển vi quang học (thị kính cố định <code>10×</code>): khi dùng vật kính <code>' + m1 + '×</code> thì đường kính vi trường đo được là <code>D₁ = ' + d1 + ' μm</code>. Xoay mâm sang vật kính <code>' + m2 + '×</code>, đếm dọc theo đường kính vi trường thấy đúng <code>k = ' + k + '</code> tế bào biểu bì xếp nối tiếp khít nhau. Tính chiều dài trung bình <code>L</code> của một tế bào biểu bì (theo <code>μm</code>).',
        unit: 'μm',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.2 },
        answerDisplay: String(ans),
        hintHtml: 'Đường kính vi trường tỉ lệ nghịch với độ phóng đại vật kính: <code>D₂ = D₁ × (' + m1 + ' / ' + m2 + ')</code>, sau đó chia đều cho <code>' + k + '</code> tế bào.',
        solutionHtml: '<p><b>Bước 1 (Tóm tắt thông số quang học kính hiển vi):</b> Vật kính thấp <code>M₁ = ' + m1 + '×</code> có đường kính vi trường <code>D₁ = ' + d1 + ' μm</code>; chuyển sang vật kính cao <code>M₂ = ' + m2 + '×</code> đếm được <code>k = ' + k + '</code> tế bào dọc đường kính.</p><p><b>Bước 2 (Tính đường kính vi trường D₂ ở vật kính ' + m2 + '×):</b> Khi giữ nguyên thị kính, đường kính vùng quan sát thu hẹp tỉ lệ nghịch với tỉ số độ phóng đại vật kính:</p><div class="math-block">D₂ = D₁ × ' + FE(m1, m2) + ' = ' + d1 + ' × ' + FE(m1, m2) + ' = ' + d2 + ' μm</div><p><b>Bước 3 (Tính chiều dài trung bình mỗi tế bào biểu bì):</b> Chia đường kính vi trường <code>D₂</code> cho số tế bào xếp nối tiếp <code>k = ' + k + '</code>:</p><div class="math-block">L = ' + FE('D₂', 'k') + ' = ' + FE(d2, k) + ' = <b>' + ans + ' μm</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Tổng chiều dài <code>' + k + ' × ' + ans + ' = ' + d2 + ' μm = D₂</code>. Tránh bẫy nhân thuận <code>D₁ × (' + m2 + '/' + m1 + ')</code> làm vi trường phình to vô lý khi tăng độ phóng đại!</p>'
      };
    },

    // 2. Topic 103 (Level 1): Lai phân tích kiểm định độ thuần chủng lô hạt giống Mendel
    103: function (rng) {
      var t = (rng || defaultRng).pick([
        [850, 150, 1000, 30, 70], [900, 100, 1000, 20, 80],
        [704, 96, 800, 24, 76], [672, 128, 800, 32, 68],
        [460, 40, 500, 16, 84], [516, 84, 600, 28, 72],
        [380, 20, 400, 10, 90]
      ]);
      var nRed = t[0], nYel = t[1], nTot = t[2], pctAa = t[3], ans = t[4];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Phép Lai Phân Tích Kiểm Định Độ Thuần Chủng Lô Hạt Giống',
        statementHtml: 'Một lô hạt giống cà chua quả đỏ (<code>A</code> quả đỏ trội hoàn toàn so với <code>a</code> quả vàng) gồm các hạt thuần chủng <code>AA</code> bị lẫn một tỉ lệ hạt dị hợp <code>Aa</code>. Đem gieo toàn bộ lô hạt rồi cho lai phân tích từng cây với cây quả vàng (<code>aa</code>), thu được đời con <code>F<sub>a</sub></code> gồm <code>' + nRed + '</code> cây quả đỏ và <code>' + nYel + '</code> cây quả vàng (sức sinh sản các cây ngang nhau). Tính tỉ lệ phần trăm (<code>%</code>) hạt giống <b>thuần chủng (<code>AA</code>)</b> trong lô hạt ban đầu.',
        unit: '%',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.2 },
        answerDisplay: String(ans),
        hintHtml: 'Trong phép lai phân tích với <code>aa</code>, cây <code>Aa</code> chỉ cho <code>1/2</code> giao tử <code>a</code> ⇒ Tỉ lệ cây dị hợp <code>Aa</code> trong lô gốc bằng <b>gấp đôi</b> tỉ lệ cây quả vàng <code>aa</code> ở đời con!',
        solutionHtml: '<p><b>Bước 1 (Tổng hợp số liệu đời con lai phân tích F<sub>a</sub>):</b> Tổng số cây đời con <code>N = ' + nRed + ' + ' + nYel + ' = ' + nTot + '</code> cây, trong đó cây quả vàng lặn (<code>aa</code>) chiếm tỉ lệ <code>q<sub>aa</sub> = ' + FE(nYel, nTot) + ' = ' + (pctAa / 2) + '%</code>.</p><p><b>Bước 2 (Truy ngược tỉ lệ cây dị hợp Aa trong lô giống gốc):</b> Cây <code>AA × aa</code> cho <code>0%</code> quả vàng; riêng cây <code>Aa × aa</code> cho <code>50%</code> quả vàng. Gọi <code>x</code> là tỉ lệ hạt <code>Aa</code> trong lô gốc thì <code>' + FE('x', '2') + ' = ' + (pctAa / 2) + '% ⇒ x = ' + pctAa + '%</code>.</p><p><b>Bước 3 (Tính độ thuần chủng AA của lô hạt giống):</b> Phần bù của tỉ lệ dị hợp chính là tỉ lệ hạt đồng hợp trội <code>AA</code>:</p><div class="math-block">%AA = 100% − ' + pctAa + '% = <b>' + ans + '%</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Thử lại: <code>(' + (ans / 100).toFixed(2) + ' AA + ' + (pctAa / 100).toFixed(2) + ' Aa) × aa</code> sinh ra <code>' + (pctAa / 2) + '% aa</code> (đúng <code>' + nYel + '/' + nTot + '</code> cây). Tránh bẫy quên nhân đôi mà lấy luôn <code>100% − ' + (pctAa / 2) + '%</code>!</p>'
      };
    },

    // 3. Topic 104 (Level 1): Thí nghiệm bôi vaseline hai mặt lá & Cường độ thoát hơi nước
    104: function (rng) {
      var t = (rng || defaultRng).pick([
        [90, 390, 40, 2, 6], [90, 360, 50, 2, 4.5],
        [80, 370, 30, 3, 5], [110, 385, 45, 2, 5.5],
        [75, 345, 35, 3, 4], [110, 430, 36, 2, 7.5],
        [95, 425, 40, 2, 6.5]
      ]);
      var mTop = t[0], mBot = t[1], areaS = t[2], hrs = t[3], ans = t[4];
      var mSum = mTop + mBot;
      return {
        title: 'Biến Số Thực Nghiệm Mới: Thí Nghiệm Vaseline Hai Mặt Lá &amp; Cường Độ Thoát Hơi Nước',
        statementHtml: 'Khảo sát hai lá cây dâm bụt tươi cùng kích thước (diện tích phiến lá tính theo một mặt là <code>S = ' + areaS + ' cm²</code>) trong <code>t = ' + hrs + ' giờ</code> chiếu sáng: Lá 1 bôi kín vaseline ở <b>mặt dưới</b> (chỉ thoát hơi nước qua mặt trên) giảm khối lượng <code>' + mTop + ' mg</code>; Lá 2 bôi kín vaseline ở <b>mặt trên</b> (chỉ thoát hơi nước qua mặt dưới) giảm khối lượng <code>' + mBot + ' mg</code>. Tính tổng cường độ thoát hơi nước qua cả hai mặt lá tính trên mỗi <code>1 cm²</code> phiến lá trong <code>1 giờ</code> (theo <code>mg/(cm²·giờ)</code>).',
        unit: 'mg/(cm²·giờ)',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.05 },
        answerDisplay: String(ans),
        hintHtml: 'Cộng tổng lượng nước thoát qua mặt trên và mặt dưới <code>m<sub>tổng</sub> = ' + mTop + ' + ' + mBot + '</code> (mg), rồi chia cho tích diện tích phiến lá nhân thời gian <code>(S × t)</code>.',
        solutionHtml: '<p><b>Bước 1 (Tóm tắt dữ kiện cân khối lượng lá):</b> Lượng nước thoát qua mặt trên (chủ yếu qua lớp cutin) là <code>m₁ = ' + mTop + ' mg</code>; qua mặt dưới (giàu khí khổng) là <code>m₂ = ' + mBot + ' mg</code>; diện tích phiến lá <code>S = ' + areaS + ' cm²</code>, thời gian <code>t = ' + hrs + ' giờ</code>.</p><p><b>Bước 2 (Tính tổng lượng hơi nước thoát ra từ cả hai mặt của một lá không bôi):</b></p><div class="math-block">m<sub>tổng</sub> = m₁ + m₂ = ' + mTop + ' + ' + mBot + ' = ' + mSum + ' mg</div><p><b>Bước 3 (Tính cường độ thoát hơi nước trung bình I):</b> Chia tổng khối lượng nước mất đi cho diện tích phiến lá và thời gian khảo sát:</p><div class="math-block">I = ' + FE('m<sub>tổng</sub>', 'S × t') + ' = ' + FE(mSum, areaS + ' × ' + hrs) + ' = ' + FE(mSum, areaS * hrs) + ' = <b>' + ans + ' mg/(cm²·giờ)</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Mặt dưới thoát gấp <code>' + (mBot / mTop).toFixed(1) + '</code> lần mặt trên do tập trung mật độ khí khổng cao; kiểm tra <code>' + ans + ' × ' + areaS + ' × ' + hrs + ' = ' + mSum + ' mg</code>. Không quên chia cho thời gian <code>t = ' + hrs + ' giờ</code>!</p>'
      };
    },

    // 4. Topic 106 (Level 1): Khuếch đại sinh học độc tố ưa lipid qua chuỗi thức ăn
    106: function (rng) {
      var t = (rng || defaultRng).pick([
        [0.02, 5, 125, 2.5], [0.04, 5, 125, 5],
        [0.05, 6, 216, 10.8], [0.015, 10, 1000, 15],
        [0.025, 8, 512, 12.8], [0.05, 4, 64, 3.2],
        [0.03, 10, 1000, 30]
      ]);
      var c1 = t[0], k = t[1], kCube = t[2], ans = t[3];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Khuếch Đại Sinh Học Độc Tố Qua Chuỗi Thức Ăn 4 Bậc',
        statementHtml: 'Trong chuỗi thức ăn hồ nước ngọt gồm <code>4</code> bậc dinh dưỡng: <code>Tảo lục (bậc 1) ⟶ Giáp xác chân chèo (bậc 2) ⟶ Cá mương (bậc 3) ⟶ Chim cốc (bậc 4)</code>, một hợp chất độc ưa lipid bền vững không bị phân giải có nồng độ trong sinh khối tảo lục là <code>C₁ = ' + c1 + ' ppm</code>. Biết qua mỗi bước chuyển lên một bậc dinh dưỡng kế tiếp, nồng độ độc tố trong mô cơ thể tăng gấp <code>k = ' + k + '</code> lần. Tính nồng độ độc tố tích lũy trong cơ thể <b>Chim cốc</b> (theo <code>ppm</code>).',
        unit: 'ppm',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.05 },
        answerDisplay: String(ans),
        hintHtml: 'Từ bậc dinh dưỡng cấp <code>1</code> lên bậc dinh dưỡng cấp <code>4</code> có đúng <code>4 − 1 = 3</code> bước chuyển bậc ⇒ <code>C₄ = C₁ × k³</code>.',
        solutionHtml: '<p><b>Bước 1 (Xác định số nấc khuếch đại sinh học):</b> Tảo lục ở bậc dinh dưỡng cấp <code>1</code> (<code>C₁ = ' + c1 + ' ppm</code>), Chim cốc ở bậc dinh dưỡng cấp <code>4</code> ⇒ qua <code>n − 1 = 4 − 1 = 3</code> bước chuyển bậc liên tiếp.</p><p><b>Bước 2 (Thiết lập cấp số nhân khuếch đại nồng độ độc tố):</b> Mỗi bước chuyển bậc cô đặc độc tố gấp <code>k = ' + k + '</code> lần nên hệ số khuếch đại tổng cộng từ tảo lên chim cốc là <code>k³ = ' + k + '³ = ' + kCube + '</code> lần.</p><p><b>Bước 3 (Thay số tính nồng độ độc tố ở Chim cốc):</b></p><div class="math-block">C₄ = C₁ × k³ = ' + c1 + ' × ' + kCube + ' = <b>' + ans + ' ppm</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Dãy nồng độ qua 4 bậc: <code>' + c1 + ' ⟶ ' + +(c1 * k).toFixed(4) + ' ⟶ ' + +(c1 * k * k).toFixed(4) + ' ⟶ ' + ans + ' ppm</code>. Tránh bẫy lũy thừa nhầm <code>k⁴</code> thay vì <code>k³</code> cho chuỗi 4 mắt xích!</p>'
      };
    },

    // 5. Topic 108 (Level 1): Ước lượng kích thước quần thể thực vật bằng ô tiêu chuẩn Quadrat
    108: function (rng) {
      var t = (rng || defaultRng).pick([
        [60, 80, 0.5, 16, 28, 4800, 33600], [50, 70, 0.5, 20, 45, 3500, 31500],
        [40, 60, 1.0, 10, 65, 2400, 15600], [50, 80, 1.0, 16, 96, 4000, 24000],
        [45, 60, 0.5, 12, 24, 2700, 21600], [50, 60, 1.0, 15, 75, 3000, 15000],
        [80, 90, 0.5, 20, 30, 7200, 43200]
      ]);
      var w = t[0], len = t[1], aSide = t[2], nQ = t[3], mSum = t[4], areaTot = t[5], ans = t[6];
      var sSample = +(nQ * aSide * aSide).toFixed(2);
      var dens = +(mSum / sSample).toFixed(2);
      return {
        title: 'Biến Số Thực Nghiệm Mới: Lấy Mẫu Ô Tiêu Chuẩn Quadrat Ước Tính Kích Thước Quần Thể',
        statementHtml: 'Để ước tính số lượng cây cỏ ba lá trên một đồng cỏ hình chữ nhật kích thước <code>' + w + ' m × ' + len + ' m</code>, nhóm sinh thái đặt ngẫu nhiên <code>n = ' + nQ + '</code> khung ô tiêu chuẩn (quadrat) hình vuông có cạnh <code>a = ' + aSide + ' m</code> và đếm được tổng cộng <code>' + mSum + '</code> cây nằm trong toàn bộ <code>' + nQ + '</code> ô đó. Tính tổng số lượng cây cỏ ba lá ước tính trên toàn đồng cỏ.',
        unit: 'cây',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 2 },
        answerDisplay: String(ans),
        hintHtml: 'Tính tổng diện tích lấy mẫu <code>S<sub>mẫu</sub> = n × a²</code> (m²) để tìm mật độ trung bình <code>D = ' + mSum + ' / S<sub>mẫu</sub></code> (cây/m²), sau đó nhân với diện tích đồng cỏ <code>' + w + ' × ' + len + '</code>.',
        solutionHtml: '<p><b>Bước 1 (Tính diện tích mỗi ô quadrat &amp; Tổng diện tích lấy mẫu):</b> Mỗi ô vuông cạnh <code>a = ' + aSide + ' m</code> có diện tích <code>a² = ' + +(aSide * aSide).toFixed(2) + ' m²</code> ⇒ tổng diện tích của <code>' + nQ + '</code> ô mẫu là <code>S<sub>mẫu</sub> = ' + nQ + ' × ' + +(aSide * aSide).toFixed(2) + ' = ' + sSample + ' m²</code>.</p><p><b>Bước 2 (Tính mật độ quần thể trung bình D):</b></p><div class="math-block">D = ' + FE(mSum, sSample) + ' = ' + dens + ' cây/m²</div><p><b>Bước 3 (Nhân rộng ra toàn bộ diện tích đồng cỏ S = ' + w + ' × ' + len + ' = ' + areaTot + ' m²):</b></p><div class="math-block">N = D × S = ' + dens + ' × ' + areaTot + ' = <b>' + ans + ' cây</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Tỉ số diện tích toàn đồng cỏ so với diện tích mẫu là <code>' + areaTot + ' ÷ ' + sSample + ' = ' + (areaTot / sSample) + '</code> lần; lấy <code>' + mSum + ' × ' + (areaTot / sSample) + ' = ' + ans + ' cây</code>. Cẩn thận tránh quên bình phương cạnh <code>a = ' + aSide + ' m</code> khi tính diện tích ô vuông!</p>'
      };
    },

    // 6. Topic 109 (Level 1 New): Phân đôi nhân sơ vi khuẩn N = N₀ · 2ⁿ
    109: function (rng) {
      var t = (rng || defaultRng).pick([
        [15, 20, 120, 6, 960], [12, 20, 140, 7, 1536],
        [25, 30, 150, 5, 800], [18, 24, 120, 5, 576],
        [10, 20, 160, 8, 2560], [35, 25, 100, 4, 560],
        [20, 30, 180, 6, 1280]
      ]);
      var n0 = t[0], gMin = t[1], tMin = t[2], nGen = t[3], ans = t[4];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Động Học Phân Đôi Nhân Sơ N = N₀ · 2ⁿ Ở Pha Lũy Thừa',
        statementHtml: 'Nuôi cấy vi khuẩn <i>Escherichia coli</i> trong môi trường dinh dưỡng tối ưu ở <code>37 °C</code> có thời gian thế hệ không đổi <code>g = ' + gMin + ' phút</code>. Khởi đầu pha lũy thừa từ <code>N₀ = ' + n0 + '</code> tế bào sống phân chia đồng bộ không có tế bào chết, sau thời gian <code>t = ' + tMin + ' phút</code> thu được tổng cộng bao nhiêu tế bào vi khuẩn?',
        unit: 'tế bào',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 1 },
        answerDisplay: String(ans),
        hintHtml: 'Tính số lần phân đôi (số thế hệ) <code>n = t / g = ' + tMin + ' / ' + gMin + '</code>, rồi thay vào hàm mũ <code>N = N₀ × 2ⁿ</code>.',
        solutionHtml: '<p><b>Bước 1 (Tính số thế hệ phân đôi n):</b> Thời gian nuôi <code>t = ' + tMin + ' phút</code> và thời gian thế hệ <code>g = ' + gMin + ' phút</code> đã cùng đơn vị phút:</p><div class="math-block">n = ' + FE('t', 'g') + ' = ' + FE(tMin, gMin) + ' = ' + nGen + ' lần phân đôi</div><p><b>Bước 2 (Áp dụng phương trình sinh trưởng phân đôi nhân sơ):</b> Mỗi tế bào nhân sơ phân đôi trực phân tạo <code>2</code> tế bào con sau mỗi thời gian thế hệ <code>g</code> nên hệ số nhân sau <code>' + nGen + '</code> thế hệ là <code>2<sup>' + nGen + '</sup> = ' + Math.pow(2, nGen) + '</code>.</p><p><b>Bước 3 (Tính tổng số tế bào thu được):</b></p><div class="math-block">N = N₀ × 2<sup>n</sup> = ' + n0 + ' × 2<sup>' + nGen + '</sup> = ' + n0 + ' × ' + Math.pow(2, nGen) + ' = <b>' + ans + ' tế bào</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Số tế bào mới tăng thêm là <code>' + (ans - n0) + '</code>, cộng với <code>' + n0 + '</code> tương đương gốc bằng đúng <code>' + ans + '</code>. Tuyệt đối không lấy <code>N₀ × 2 × n = ' + (n0 * 2 * nGen) + '</code> (nhầm hàm mũ với cấp số cộng)!</p>'
      };
    },

    // 7. Topic 110 (Level 1 New): Hô hấp kế mao dẫn KOH đo tốc độ tiêu thụ O₂ hạt nảy mầm
    110: function (rng) {
      var t = (rng || defaultRng).pick([
        [2.0, 75.0, 30, 150, 5], [2.5, 84.0, 30, 210, 7],
        [1.5, 90.0, 25, 135, 5.4], [2.0, 96.0, 24, 192, 8],
        [3.0, 65.0, 25, 195, 7.8], [2.5, 72.0, 20, 180, 9],
        [1.6, 75.0, 20, 120, 6]
      ]);
      var areaS = t[0], lenL = t[1], timeT = t[2], volO2 = t[3], ans = t[4];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Hô Hấp Kế Mao Dẫn Có Cốc KOH Đo Tiêu Thụ O₂ Hạt Nảy Mầm',
        statementHtml: 'Đặt một mẻ hạt đậu xanh đang nảy mầm vào bình hô hấp kế kín đẳng nhiệt có cốc dung dịch <code>KOH</code> hấp thụ hoàn toàn khí <code>CO₂</code> thải ra, nắp bình nối với ống mao dẫn nằm ngang có tiết diện lòng ống <code>S = ' + areaS.toFixed(1) + ' mm²</code> chứa giọt mực màu chỉ thị. Sau <code>t = ' + timeT + ' phút</code>, giọt mực dịch chuyển vào phía bình một đoạn <code>L = ' + lenL.toFixed(1) + ' mm</code>. Tính tốc độ tiêu thụ khí <code>O₂</code> trung bình của mẻ hạt (theo <code>mm³/phút</code>).',
        unit: 'mm³/phút',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.05 },
        answerDisplay: String(ans),
        hintHtml: 'Vì <code>KOH</code> giữ hết <code>CO₂</code> nên thể tích khí giảm trong bình bằng đúng thể tích <code>O₂</code> đã tiêu thụ: <code>V(O₂) = S × L</code> (mm³), sau đó chia cho thời gian <code>' + timeT + ' phút</code>.',
        solutionHtml: '<p><b>Bước 1 (Phân tích nguyên lý hô hấp kế đẳng nhiệt có kiềm KOH):</b> Khí <code>CO₂</code> do hạt thải ra bị phản ứng <code>2KOH + CO₂ ⟶ K₂CO₃ + H₂O</code> khóa hoàn toàn vào pha lỏng, nên độ sụt giảm thể tích khí trong bình bằng đúng thể tích <code>O₂</code> hạt đã lấy vào.</p><p><b>Bước 2 (Tính thể tích khí O₂ tiêu thụ từ hình trụ ống mao dẫn):</b></p><div class="math-block">V<sub>O₂</sub> = S × L = ' + areaS.toFixed(1) + ' × ' + lenL.toFixed(1) + ' = ' + volO2 + ' mm³</div><p><b>Bước 3 (Tính tốc độ tiêu thụ O₂ trung bình mỗi phút):</b></p><div class="math-block">v<sub>O₂</sub> = ' + FE('V<sub>O₂</sub>', 't') + ' = ' + FE(volO2, timeT) + ' = <b>' + ans + ' mm³/phút</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Nếu bỏ cốc <code>KOH</code> và hạt hô hấp bằng glucose (<code>RQ = 1</code>), thể tích <code>CO₂</code> thải ra bù đúng thể tích <code>O₂</code> hút vào làm giọt mực đứng yên! Với <code>KOH</code>, <code>' + ans + ' mm³/phút × ' + timeT + ' phút = ' + volO2 + ' mm³</code>.</p>'
      };
    },

    // 8. Topic 111 (Level 1 New): Cân bằng điều hòa thân nhiệt & Thể tích mồ hôi bay hơi
    111: function (rng) {
      var t = (rng || defaultRng).pick([
        [1450, 20, 80, 1160, 2], [1740, 25, 75, 1305, 2.25],
        [1160, 30, 70, 812, 1.4], [2320, 25, 75, 1740, 3],
        [1450, 30, 70, 1015, 1.75], [2030, 20, 80, 1624, 2.8],
        [870, 20, 80, 696, 1.2]
      ]);
      var qTot = t[0], pRad = t[1], pSw = t[2], qSw = t[3], ans = t[4];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Ngân Sách Thải Nhiệt Vận Động &amp; Bay Hơi Mồ Hôi',
        statementHtml: 'Trong một buổi chạy việt dã, cơ thể vận động viên sinh ra tổng nhiệt lượng dư thừa <code>Q = ' + qTot + ' kcal</code>. Biết <code>' + pRad + '%</code> lượng nhiệt này thoát qua bức xạ – đối lưu và hơi thở, còn lại <code>' + pSw + '%</code> được thải hoàn toàn nhờ bay hơi mồ hôi trên bề mặt da (mỗi <code>1.0 L</code> mồ hôi bay hơi hoàn toàn lấy đi <code>580 kcal</code> nhiệt ẩn). Tính thể tích mồ hôi cần bay hơi hết để giữ thân nhiệt ổn định (theo <code>L</code>).',
        unit: 'L',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.02 },
        answerDisplay: String(ans),
        hintHtml: 'Tính phần nhiệt thải qua bay hơi mồ hôi <code>Q<sub>mồ hôi</sub> = ' + pSw + '% × ' + qTot + '</code> (kcal), rồi chia cho ẩn nhiệt hóa hơi <code>580 kcal/L</code>.',
        solutionHtml: '<p><b>Bước 1 (Tách thành phần nhiệt thải qua con đường bay hơi mồ hôi):</b> Phần trăm nhiệt thải nhờ bay hơi mồ hôi là <code>100% − ' + pRad + '% = ' + pSw + '%</code>:</p><div class="math-block">Q<sub>mồ hôi</sub> = ' + pSw + '% × ' + qTot + ' = ' + qSw + ' kcal</div><p><b>Bước 2 (Áp dụng hệ số ẩn nhiệt bay hơi của mồ hôi trên da λ = 580 kcal/L):</b> Chỉ phần mồ hôi thực sự chuyển pha từ lỏng sang hơi mới lấy đi <code>580 kcal/L</code> từ da.</p><p><b>Bước 3 (Tính thể tích mồ hôi cần bay hơi V):</b></p><div class="math-block">V = ' + FE('Q<sub>mồ hôi</sub>', '580') + ' = ' + FE(qSw, '580') + ' = <b>' + ans + ' L</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Kiểm tra tổng năng lượng: <code>' + ans + ' × 580 + ' + (qTot - qSw) + ' = ' + qSw + ' + ' + (qTot - qSw) + ' = ' + qTot + ' kcal</code>. Tránh bẫy lấy toàn bộ <code>' + qTot + ' ÷ 580</code> mà quên trừ <code>' + pRad + '%</code> thoát qua bức xạ – đối lưu!</p>'
      };
    },

    // 9. Topic 112 (Level 1 New): Quy tắc sinh đôi Weinberg ước tính số cặp sinh đôi cùng trứng MZ
    112: function (rng) {
      var t = (rng || defaultRng).pick([
        [32, 10, 20, 12], [45, 14, 28, 17], [50, 16, 32, 18],
        [60, 19, 38, 22], [40, 13, 26, 14], [75, 24, 48, 27],
        [54, 17, 34, 20]
      ]);
      var nTot = t[0], nOpp = t[1], nDz = t[2], ans = t[3];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Quy Tắc Sinh Đôi Weinberg Ước Tính Số Cặp Sinh Đôi Cùng Trứng',
        statementHtml: 'Thống kê hồ sơ <code>N = ' + nTot + '</code> cặp trẻ sinh đôi tại một bệnh viện phụ sản trong năm ghi nhận có đúng <code>' + nOpp + '</code> cặp gồm <code>1</code> bé trai và <code>1</code> bé gái (sinh đôi khác trứng khác giới). Theo quy tắc Weinberg (với tỉ lệ nam : nữ sơ sinh xấp xỉ <code>1 : 1</code>, số cặp sinh đôi khác trứng cùng giới bằng số cặp sinh đôi khác trứng khác giới), ước tính có bao nhiêu cặp là <b>sinh đôi cùng trứng (<code>MZ</code>)</b>.',
        unit: 'cặp',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.2 },
        answerDisplay: String(ans),
        hintHtml: 'Ở sinh đôi khác trứng (<code>DZ</code>), xác suất khác giới (<code>trai–gái</code> hoặc <code>gái–trai</code>) là <code>1/2</code> và cùng giới là <code>1/2</code> ⇒ Tổng số cặp khác trứng <code>N(DZ) = 2 × ' + nOpp + '</code>, lấy <code>' + nTot + ' − N(DZ)</code>.',
        solutionHtml: '<p><b>Bước 1 (Phân tích xác suất giới tính của sinh đôi khác trứng DZ):</b> Hai hợp tử độc lập có phân bố giới tính <code>' + FE('1', '4') + ' TT : ' + FE('2', '4') + ' TG : ' + FE('1', '4') + ' GG</code> ⇒ số cặp <code>DZ</code> khác giới chiếm đúng <code>50%</code> tổng số cặp <code>DZ</code>.</p><p><b>Bước 2 (Tính tổng số cặp sinh đôi khác trứng N<sub>DZ</sub>):</b></p><div class="math-block">N<sub>DZ</sub> = 2 × N<sub>khác giới</sub> = 2 × ' + nOpp + ' = ' + nDz + ' cặp</div><p><b>Bước 3 (Tính số cặp sinh đôi cùng trứng N<sub>MZ</sub>):</b> Sinh đôi cùng trứng luôn cùng giới nên nằm trong phần còn lại:</p><div class="math-block">N<sub>MZ</sub> = N − N<sub>DZ</sub> = ' + nTot + ' − ' + nDz + ' = <b>' + ans + ' cặp</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Trong <code>' + (nTot - nOpp) + '</code> cặp cùng giới có <code>' + nOpp + '</code> cặp <code>DZ</code> cùng giới và <code>' + ans + '</code> cặp <code>MZ</code> (tổng <code>' + ans + ' + ' + nDz + ' = ' + nTot + '</code>). Tránh bẫy quên nhân đôi số cặp khác giới mà lấy luôn <code>' + nTot + ' − ' + nOpp + '</code>!</p>'
      };
    },

    // 10. Topic 113 (Level 1 New): Bể chứa Cacbon rừng ngập mặn quy đổi tương đương CO₂
    113: function (rng) {
      var t = (rng || defaultRng).pick([
        [40, 150, 48, 6000, 2880, 10560], [50, 180, 48, 9000, 4320, 15840],
        [30, 160, 45, 4800, 2160, 7920], [60, 140, 50, 8400, 4200, 15400],
        [25, 120, 48, 3000, 1440, 5280], [45, 160, 50, 7200, 3600, 13200],
        [80, 150, 45, 12000, 5400, 19800]
      ]);
      var sHa = t[0], bioHa = t[1], pctC = t[2], mDry = t[3], mC = t[4], ans = t[5];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Định Lượng Bể Chứa Cacbon &amp; Trữ Lượng CO₂ Rừng Ngập Mặn',
        statementHtml: 'Một khu bảo tồn rừng ngập mặn rộng <code>S = ' + sHa + ' ha</code> có sinh khối khô trung bình đạt <code>' + bioHa + ' tấn/ha</code>, trong đó nguyên tố Cacbon chiếm <code>' + pctC + '%</code> khối lượng sinh khối khô. Biết mỗi <code>1 tấn</code> Cacbon (<code>M<sub>C</sub> = 12</code>) tích lũy trong cây tương ứng với <code>(44 / 12)</code> tấn khí <code>CO₂</code> (<code>M<sub>CO₂</sub> = 44</code>) đã được cố định từ khí quyển. Tính tổng lượng khí <code>CO₂</code> đang lưu giữ trong sinh khối khô của khu rừng (theo <code>tấn</code>).',
        unit: 'tấn',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 5 },
        answerDisplay: String(ans),
        hintHtml: 'Tính tổng sinh khối khô <code>m<sub>khô</sub> = ' + sHa + ' × ' + bioHa + '</code>, tìm khối lượng Cacbon <code>m<sub>C</sub> = ' + pctC + '% × m<sub>khô</sub></code>, rồi nhân với tỉ số khối lượng mol <code>44 / 12</code>.',
        solutionHtml: '<p><b>Bước 1 (Tính tổng sinh khối khô và trữ lượng nguyên tố Cacbon):</b> Tổng sinh khối khô toàn rừng là <code>m<sub>khô</sub> = ' + sHa + ' × ' + bioHa + ' = ' + mDry + ' tấn</code> ⇒ khối lượng Cacbon hữu cơ là:</p><div class="math-block">m<sub>C</sub> = ' + pctC + '% × ' + mDry + ' = ' + mC + ' tấn C</div><p><b>Bước 2 (Hệ số quy đổi hợp thức từ nguyên tố C sang phân tử CO₂):</b> Do <code>1 mol CO₂ (44 g)</code> chứa đúng <code>1 mol C (12 g)</code> nên hệ số quy đổi khối lượng là <code>' + FE('44', '12') + ' = ' + FE('11', '3') + '</code>.</p><p><b>Bước 3 (Tính tổng lượng CO₂ tương đương được lưu giữ):</b></p><div class="math-block">m<sub>CO₂</sub> = ' + mC + ' × ' + FE('44', '12') + ' = <b>' + ans + ' tấn CO₂</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Kiểm tra ngược <code>' + ans + ' × 12 ÷ 44 = ' + mC + ' tấn C</code>. Tránh bẫy dừng lại ở <code>' + mC + ' tấn C</code> mà quên nhân hệ số hợp thức <code>44/12</code>, hoặc chia ngược <code>12/44</code>!</p>'
      };
    },

    // 11. Topic 203 (Level 2): Đột biến lệch bội thể ba 2n+1 ở kỳ sau nguyên phân
    203: function (rng) {
      var t = (rng || defaultRng).pick([
        [24, 3, 2], [14, 4, 3], [20, 5, 2],
        [16, 3, 4], [12, 6, 3], [18, 2, 5], [8, 5, 4]
      ]);
      var twoN = t[0], aN = t[1], bT = t[2];
      var nNormEach = 2 * twoN, nTriEach = 2 * (twoN + 1);
      var ans = aN * nNormEach + bT * nTriEach;
      return {
        title: 'Biến Số Thực Nghiệm Mới: Đếm NST Đơn Của Nhóm Tế Bào Lưỡng Bội &amp; Thể Ba (2n + 1) Ở Kỳ Sau',
        statementHtml: 'Ở một loài thực vật có bộ nhiễm sắc thể lưỡng bội <code>2n = ' + twoN + '</code>, trên một tiêu bản đỉnh sinh trưởng người ta quan sát thấy đồng thời <code>' + aN + '</code> tế bào sinh dưỡng lưỡng bội bình thường (<code>2n</code>) và <code>' + bT + '</code> tế bào sinh dưỡng đột biến <b>thể ba đơn (<code>2n + 1</code>)</b> đều đang ở <b>kỳ sau của nguyên phân</b> (tâm động đã tách đôi hoàn toàn). Tính tổng số nhiễm sắc thể đơn có trong cả <code>' + (aN + bT) + '</code> tế bào đang quan sát.',
        unit: 'NST đơn',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.5 },
        answerDisplay: String(ans),
        hintHtml: 'Ở kỳ sau nguyên phân mọi NST kép đều tách tâm động làm đôi: mỗi tế bào <code>2n</code> chứa <code>2 × ' + twoN + ' = ' + nNormEach + '</code> NST đơn, còn mỗi tế bào <code>2n + 1</code> chứa <code>2 × ' + (twoN + 1) + ' = ' + nTriEach + '</code> NST đơn!',
        solutionHtml: '<p><b>Bước 1 (Xác định số NST của từng loại tế bào trước khi tách tâm động):</b> Tế bào bình thường có <code>2n = ' + twoN + '</code> NST; tế bào thể ba đơn có thêm 1 chiếc ở một cặp nên chứa <code>2n + 1 = ' + (twoN + 1) + '</code> NST.</p><p><b>Bước 2 (Xác định số NST đơn ở kỳ sau nguyên phân):</b> Tại kỳ sau, 2 cromatit của mỗi NST kép tách rời tại tâm động biến số NST đơn trong mỗi tế bào tăng gấp đôi thành <code>' + nNormEach + '</code> NST đơn (tế bào <code>2n</code>) và <code>' + nTriEach + '</code> NST đơn (tế bào <code>2n + 1</code>).</p><p><b>Bước 3 (Cộng tổng số NST đơn trên toàn nhóm tế bào):</b></p><div class="math-block">N<sub>đơn</sub> = ' + aN + ' × ' + nNormEach + ' + ' + bT + ' × ' + nTriEach + ' = ' + (aN * nNormEach) + ' + ' + (bT * nTriEach) + ' = <b>' + ans + ' NST đơn</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Rút gọn nhanh: <code>' + (aN + bT) + ' × ' + nNormEach + ' + ' + bT + ' × 2 = ' + ((aN + bT) * nNormEach) + ' + ' + (2 * bT) + ' = ' + ans + ' NST đơn</code>. Tránh bẫy cộng nhầm <code>4n + 1 = ' + (2 * twoN + 1) + '</code> thay vì <code>2 × (2n + 1) = ' + nTriEach + '</code> ở kỳ sau!</p>'
      };
    },

    // 12. Topic 204 (Level 2): Tương tác bổ sung 9 : 6 : 1 hình dạng quả bí ngô
    204: function (rng) {
      var nTot = (rng || defaultRng).pick([320, 480, 640, 800, 960, 1120, 1280]);
      var nRound = (nTot * 6) / 16;
      var ans = nTot / 8;
      return {
        title: 'Biến Số Thực Nghiệm Mới: Tương Tác Bổ Sung 9 : 6 : 1 &amp; Số Quả Tròn Thuần Chủng',
        statementHtml: 'Ở bí ngô, hình dạng quả do hai cặp gen không alen <code>(A, a)</code> và <code>(B, b)</code> phân ly độc lập tương tác bổ sung kiểu <code>9 : 6 : 1</code> quy định: kiểu gen có cả hai alen trội (<code>A−B−</code>) cho quả dẹt; chỉ có một trong hai loại alen trội (<code>A−bb</code> hoặc <code>aaB−</code>) cho quả tròn; đồng hợp lặn (<code>aabb</code>) cho quả dài. Cho cây quả dẹt dị hợp hai cặp gen (<code>AaBb</code>) tự thụ phấn thu được <code>N = ' + nTot + '</code> quả ở <code>F₁</code>. Theo lý thuyết, ở <code>F₁</code> có bao nhiêu <b>quả tròn mang kiểu gen thuần chủng</b>?',
        unit: 'quả',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.5 },
        answerDisplay: String(ans),
        hintHtml: 'Trong <code>16</code> tổ hợp của <code>AaBb × AaBb</code>, nhóm quả tròn (<code>6/16</code>) gồm <code>1 AAbb : 2 Aabb : 1 aaBB : 2 aaBb</code> ⇒ chỉ có <code>2/16 = 1/8</code> tổng số quả là quả tròn thuần chủng (<code>AAbb</code> và <code>aaBB</code>).',
        solutionHtml: '<p><b>Bước 1 (Phân tích cấu trúc kiểu gen của nhóm quả tròn ở F₁):</b> Phép lai <code>AaBb × AaBb</code> tạo <code>16</code> tổ hợp giao tử, trong đó nhóm quả tròn (<code>' + FE('6', '16') + ' × ' + nTot + ' = ' + nRound + '</code> quả) gồm hai nhánh <code>A−bb</code> và <code>aaB−</code>.</p><p><b>Bước 2 (Lọc các kiểu gen đồng hợp thuần chủng trong nhóm quả tròn):</b> Nhánh <code>A−bb</code> có <code>' + FE('1', '16') + ' AAbb</code> thuần chủng; nhánh <code>aaB−</code> có <code>' + FE('1', '16') + ' aaBB</code> thuần chủng ⇒ tổng tỉ lệ quả tròn thuần chủng là <code>' + FE('2', '16') + ' = ' + FE('1', '8') + '</code>.</p><p><b>Bước 3 (Tính số lượng quả tròn thuần chủng trên mẫu N = ' + nTot + '):</b></p><div class="math-block">N<sub>tròn TC</sub> = ' + FE('1', '8') + ' × ' + nTot + ' = <b>' + ans + ' quả</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Còn lại <code>' + (nRound - ans) + '</code> quả tròn dị hợp (<code>Aabb, aaBb</code>); tổng <code>' + ans + ' + ' + (nRound - ans) + ' = ' + nRound + '</code> quả tròn (quả tròn thuần chủng chiếm đúng <code>1/3</code> số quả tròn). Tránh bẫy chỉ tính một kiểu gen <code>AAbb</code> (<code>1/16</code>) mà bỏ sót <code>aaBB</code>!</p>'
      };
    },

    // 13. Topic 205 (Level 2): Phả hệ bệnh lặn NST thường & Xác suất có điều kiện
    205: function (rng) {
      var t = (rng || defaultRng).pick([
        ['có em gái ruột mắc bệnh (bố mẹ chồng đều lành)', 'có mẹ mắc bệnh', 'con đầu lòng (không phân biệt trai gái) mắc bệnh', '2/3', '1', '1/4', '1/6', 1 / 6, '0.1667'],
        ['có em trai ruột mắc bệnh (bố mẹ chồng đều lành)', 'có chị gái ruột mắc bệnh (bố mẹ vợ đều lành)', 'con đầu lòng mắc bệnh', '2/3', '2/3', '1/4', '1/9', 1 / 9, '0.1111'],
        ['có chị gái ruột mắc bệnh (bố mẹ chồng đều lành)', 'có em trai ruột mắc bệnh (bố mẹ vợ đều lành)', 'con đầu lòng là con gái mắc bệnh', '2/3', '2/3', '1/8', '1/18', 1 / 18, '0.0556'],
        ['có em trai ruột mắc bệnh (bố mẹ chồng đều lành)', 'có bố mắc bệnh', 'con đầu lòng là con trai mắc bệnh', '2/3', '1', '1/8', '1/12', 1 / 12, '0.0833'],
        ['có bố mắc bệnh', 'có mẹ mắc bệnh', 'con đầu lòng là con gái bình thường không mắc bệnh', '1', '1', '3/8', '3/8', 3 / 8, '0.375'],
        ['có anh trai ruột mắc bệnh (bố mẹ chồng đều lành)', 'có em gái ruột mắc bệnh (bố mẹ vợ đều lành)', 'con đầu lòng bình thường không mắc bệnh', '2/3', '2/3', '8/9', '8/9', 8 / 9, '0.8889']
      ]);
      return {
        title: 'Biến Số Thực Nghiệm Mới: Phân Tích Phả Hệ Người &amp; Xác Suất Có Điều Kiện Sinh Con',
        statementHtml: 'Ở người, bệnh phêninkêtô niệu do alen lặn <code>a</code> trên nhiễm sắc thể thường quy định (<code>A</code> lành trội hoàn toàn). Một cặp vợ chồng đều có kiểu hình hoàn toàn bình thường: người chồng ' + t[0] + '; người vợ ' + t[1] + '. Tính xác suất (nhập phân số tối giản <code>a/b</code>) để cặp vợ chồng này sinh đứa <b>' + t[2] + '</b> (tỉ lệ sinh trai : gái là <code>1 : 1</code>).',
        unit: '',
        acceptedAnswers: mkAcc(t[6], [t[8]]),
        tolerance: { value: t[7], relTol: 0.005, absTol: 0.001 },
        answerDisplay: t[6],
        hintHtml: 'Người bình thường có anh/chị/em bệnh (từ bố mẹ lành <code>Aa × Aa</code>) có xác suất dị hợp <code>Aa</code> là <code>2/3</code>; người bình thường có bố hoặc mẹ bị bệnh (<code>aa</code>) chắc chắn <code>100%</code> mang kiểu gen <code>Aa</code>.',
        solutionHtml: '<p><b>Bước 1 (Xác định xác suất mang kiểu gen dị hợp Aa của chồng và vợ):</b> Thu hẹp không gian mẫu cho người đã biết kiểu hình bình thường (<code>A−</code>): xác suất người chồng mang <code>Aa</code> là <code>P<sub>chồng</sub>(Aa) = ' + t[3] + '</code>; xác suất người vợ mang <code>Aa</code> là <code>P<sub>vợ</sub>(Aa) = ' + t[4] + '</code>.</p><p><b>Bước 2 (Xác định xác suất tổ hợp giao tử và giới tính ở đời con):</b> Khi cả hai bố mẹ là <code>Aa × Aa</code>, xác suất con mắc bệnh <code>aa</code> là <code>1/4</code> (nếu tính riêng 1 giới là <code>1/4 × 1/2 = 1/8</code>; nếu tính biến cố con lành <code>A−</code> thì lấy phần bù <code>1 − P(aa)</code>).</p><p><b>Bước 3 (Nhân xác suất thu được kết quả tối giản):</b></p><div class="math-block">P = <b>' + t[6] + '</b> &nbsp;(≈ ' + t[8] + ')</div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Bẫy lớn nhất trong phả hệ người là gán nhầm xác suất dị hợp của người lành có anh em bệnh bằng <code>2/4 = 1/2</code> thay vì xác suất hậu nghiệm có điều kiện <code>2/3</code>!</p>'
      };
    },

    // 14. Topic 206 (Level 2): Tháp năng lượng sinh thái & Hiệu suất sinh thái Lindeman
    206: function (rng) {
      var t = (rng || defaultRng).pick([
        [12, 15, 18, 12], [16, 20, 25, 12.5], [10, 12, 18, 15],
        [20, 25, 20, 8], [18, 20, 22, 11], [25, 25, 35, 14],
        [14, 20, 19, 9.5]
      ]);
      var e1 = t[0], e2 = t[1], e3 = t[2], ans = t[3];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Hiệu Suất Sinh Thái Truyền Năng Lượng Qua Tháp Dinh Dưỡng',
        statementHtml: 'Trong chuỗi thức ăn đồng cỏ: <code>Cỏ (bậc 1) ⟶ Châu chấu (bậc 2) ⟶ Ếch đồng (bậc 3)</code>, năng lượng tích lũy hữu hiệu mỗi năm ở Cỏ là <code>E₁ = ' + e1 + ' × 10⁶ kcal</code>, ở Châu chấu là <code>E₂ = ' + e2 + ' × 10⁵ kcal</code> và ở Ếch đồng là <code>E₃ = ' + e3 + ' × 10⁴ kcal</code>. Tính hiệu suất sinh thái của bậc dinh dưỡng cấp <code>3</code> (Ếch đồng) so với bậc dinh dưỡng cấp <code>2</code> (Châu chấu) theo <code>%</code>.',
        unit: '%',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.05 },
        answerDisplay: String(ans),
        hintHtml: 'Đưa cả <code>E₃</code> và <code>E₂</code> về cùng lũy thừa <code>10⁴ kcal</code> (<code>E₂ = ' + (e2 * 10) + ' × 10⁴ kcal</code>), rồi tính <code>H = (E₃ / E₂) × 100%</code>.',
        solutionHtml: '<p><b>Bước 1 (Đồng nhất bậc lũy thừa năng lượng giữa hai bậc kế tiếp):</b> Bậc 2 (Châu chấu) có <code>E₂ = ' + e2 + ' × 10⁵ = ' + (e2 * 10) + ' × 10⁴ kcal</code>; Bậc 3 (Ếch đồng) có <code>E₃ = ' + e3 + ' × 10⁴ kcal</code>.</p><p><b>Bước 2 (Áp dụng công thức hiệu suất sinh thái Lindeman giữa bậc 3 và bậc 2):</b></p><div class="math-block">H<sub>3/2</sub> = ' + FE('E₃', 'E₂') + ' × 100%</div><p><b>Bước 3 (Thay số rút gọn):</b></p><div class="math-block">H<sub>3/2</sub> = ' + FE(e3 + ' × 10⁴', (e2 * 10) + ' × 10⁴') + ' × 100% = ' + FE(e3 * 100, e2 * 10) + '% = <b>' + ans + '%</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Phần hao hụt qua hô hấp và chất thải ở bậc này là <code>' + (100 - ans) + '%</code>. Cẩn thận tránh chia nhầm <code>E₂ / E₁</code> hoặc lệch số mũ giữa <code>10⁵</code> và <code>10⁴</code>!</p>'
      };
    },

    // 15. Topic 208 (Level 2): Định lượng độ trễ xináp hóa học trung ương trong cung phản xạ
    208: function (rng) {
      var t = (rng || defaultRng).pick([
        [0.72, 90, 0.72, 80, 0.8, 18.5, 8.0, 9.0, 0.7],
        [0.80, 100, 0.75, 75, 0.9, 19.5, 8.0, 10.0, 0.6],
        [0.60, 100, 0.60, 75, 0.7, 15.5, 6.0, 8.0, 0.8],
        [0.90, 90, 0.80, 80, 1.0, 21.9, 10.0, 10.0, 0.9],
        [0.75, 75, 0.64, 80, 0.8, 19.3, 10.0, 8.0, 0.5],
        [0.84, 120, 0.72, 90, 0.7, 16.8, 7.0, 8.0, 1.1],
        [0.66, 110, 0.63, 90, 0.8, 14.8, 6.0, 7.0, 1.0]
      ]);
      var L1 = t[0], v1 = t[1], L2 = t[2], v2 = t[3], tNmj = t[4], tTot = t[5], t1 = t[6], t2 = t[7], ans = t[8];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Định Lượng Độ Trễ Xináp Hóa Học Trung Ương Trong Cung Phản Xạ',
        statementHtml: 'Trong phản xạ gân gối đơn xináp, xung thần kinh đi từ thoi cơ theo sợi hướng tâm dài <code>L₁ = ' + L1.toFixed(2) + ' m</code> với vận tốc <code>v₁ = ' + v1 + ' m/s</code> về tủy sống, vượt qua <code>1</code> xináp hóa học trung ương ở sừng trước tủy sống, rồi theo sợi vận động dài <code>L₂ = ' + L2.toFixed(2) + ' m</code> với vận tốc <code>v₂ = ' + v2 + ' m/s</code> và qua xináp thần kinh – cơ (độ trễ đã biết <code>t<sub>NMJ</sub> = ' + tNmj.toFixed(1) + ' ms</code>) tới màng sợi cơ. Tổng thời gian tiềm tàng đo được là <code>T = ' + tTot.toFixed(1) + ' ms</code>. Tính <b>độ trễ truyền tin tại xináp hóa học trung ương</b> ở tủy sống (theo <code>ms</code>).',
        unit: 'ms',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.02 },
        answerDisplay: String(ans),
        hintHtml: 'Đổi thời gian dẫn truyền trên hai sợi trục sang <code>ms</code>: <code>t₁ = (L₁ / v₁) × 1000</code> và <code>t₂ = (L₂ / v₂) × 1000</code>, rồi lấy <code>T − (t₁ + t₂ + t<sub>NMJ</sub>)</code>.',
        solutionHtml: '<p><b>Bước 1 (Tính thời gian dẫn truyền xung điện nhảy cóc trên hai sợi trục):</b> Đổi từ giây sang mili-giây (<code>1 s = 1000 ms</code>):</p><div class="math-block">t₁ = ' + FE(L1.toFixed(2), v1) + ' × 1000 = ' + t1.toFixed(1) + ' ms &nbsp;;&nbsp; t₂ = ' + FE(L2.toFixed(2), v2) + ' × 1000 = ' + t2.toFixed(1) + ' ms</div><p><b>Bước 2 (Tổng hợp thời gian ngoài xináp trung ương):</b> Cộng thời gian trên hai sợi trục và bản vận động thần kinh – cơ: <code>' + t1.toFixed(1) + ' + ' + t2.toFixed(1) + ' + ' + tNmj.toFixed(1) + ' = ' + (t1 + t2 + tNmj).toFixed(1) + ' ms</code>.</p><p><b>Bước 3 (Tính độ trễ xináp hóa học trung ương Δt<sub>syn</sub>):</b></p><div class="math-block">Δt<sub>syn</sub> = ' + tTot.toFixed(1) + ' − ' + (t1 + t2 + tNmj).toFixed(1) + ' = <b>' + ans + ' ms</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Giá trị <code>' + ans + ' ms</code> (nằm đúng dải sinh lý <code>0.5–1.2 ms</code> của 1 xináp hóa học do xuất bào chất trung gian và khuếch tán qua khe xináp) chứng minh cung phản xạ gân gối là cung đơn xináp!</p>'
      };
    },

    // 16. Topic 209 (Level 2 New): Chi phí năng lượng ATP/GTP dịch mã nhân sơ (4k ATP / chuỗi)
    209: function (rng) {
      var t = (rng || defaultRng).pick([
        [1, 150, 600, 600], [4, 120, 480, 1920], [5, 180, 720, 3600],
        [3, 250, 1000, 3000], [6, 140, 560, 3360], [2, 310, 1240, 2480],
        [8, 95, 380, 3040]
      ]);
      var mCh = t[0], kAa = t[1], perCh = t[2], ans = t[3];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Ngân Sách Đương Lượng ATP &amp; GTP Dịch Mã Pôlixôm Nhân Sơ',
        statementHtml: 'Ở tế bào vi khuẩn, một phức hợp pôlixôm gồm <code>m = ' + mCh + '</code> ribôxôm cùng trượt hết <code>1</code> lượt trên một phân tử mARN có sẵn để tổng hợp <code>' + mCh + '</code> chuỗi pôlipeptit sơ khai giống hệt nhau, mỗi chuỗi dài <code>k = ' + kAa + '</code> axit amin (tính cả <code>fMet</code> mở đầu). Biết hoạt hóa mỗi axit amin gắn <code>tARN</code> tốn <code>2</code> liên kết cao năng (<code>2 ATP</code>), khởi đầu mỗi chuỗi tốn <code>1 GTP</code>, mỗi bước kéo dài (<code>k − 1</code> bước/chuỗi) tốn <code>2 GTP</code>, và kết thúc mỗi chuỗi tốn <code>1 GTP</code> (quy đổi <code>1 GTP = 1 ATP</code>). Tính tổng số đương lượng <code>ATP</code> tiêu tốn.',
        unit: 'ATP',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 1 },
        answerDisplay: String(ans),
        hintHtml: 'Chi phí dịch mã <code>1</code> chuỗi dài <code>k</code> axit amin là <code>2k + 1 + 2(k − 1) + 1 = 4k</code> đương lượng <code>ATP</code>, sau đó nhân với <code>m = ' + mCh + '</code> chuỗi.',
        solutionHtml: '<p><b>Bước 1 (Tính chi phí hoạt hóa axit amin cho 1 chuỗi):</b> Nạp <code>k = ' + kAa + '</code> axit amin lên <code>tARN</code> (<code>ATP ⟶ AMP + PPᵢ</code>) tiêu tốn <code>2 × ' + kAa + ' = ' + (2 * kAa) + ' ATP</code>.</p><p><b>Bước 2 (Tính chi phí GTP trên ribôxôm cho 1 chuỗi):</b> Khởi đầu (<code>1</code>) + Kéo dài <code>' + (kAa - 1) + '</code> bước (<code>2 × ' + (kAa - 1) + ' = ' + (2 * (kAa - 1)) + '</code>) + Kết thúc (<code>1</code>) = <code>' + (2 * kAa) + ' GTP</code> ⇒ Tổng mỗi chuỗi tốn <code>4k = 4 × ' + kAa + ' = ' + perCh + ' ATP</code>.</p><p><b>Bước 3 (Nhân cho m = ' + mCh + ' chuỗi pôlipeptit được tổng hợp):</b></p><div class="math-block">E<sub>tổng</sub> = ' + mCh + ' × ' + perCh + ' = <b>' + ans + ' ATP</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Mỗi liên kết peptit nối thêm và nạp aa tốn ròng đúng <code>4</code> liên kết phôtphat cao năng. Tránh bẫy tính nhầm <code>k</code> bước kéo dài thay vì <code>(k − 1)</code> bước làm dư <code>2 GTP/chuỗi</code>!</p>'
      };
    },

    // 17. Topic 210 (Level 2 New): Dị hợp tử đảo đoạn ngoài tâm động & Tỉ lệ giao tử mất cân bằng
    210: function (rng) {
      var t = (rng || defaultRng).pick([
        [24, 12], [32, 16], [40, 20], [48, 24], [36, 18], [52, 26], [28, 14]
      ]);
      var pCr = t[0], ans = t[1];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Trao Đổi Chéo Trong Vòng Đảo Đoạn Ngoài Tâm Động &amp; Tỉ Lệ Tinh Trùng Chết',
        statementHtml: 'Ở một cơ thể động vật đực dị hợp tử về đột biến đảo đoạn ngoài tâm động (mang <code>1</code> NST trình tự chuẩn và <code>1</code> NST đảo đoạn), theo dõi giảm phân thấy có <code>' + pCr + '%</code> số tế bào sinh tinh xảy ra đúng <code>1</code> trao đổi chéo đơn bên trong vòng đảo đoạn (mỗi tế bào như vậy tạo ra <code>2</code> tinh trùng cân bằng sống sót và <code>2</code> tinh trùng mất – lặp đoạn mất cân bằng bị chết), còn <code>' + (100 - pCr) + '%</code> số tế bào sinh tinh không trao đổi chéo trong vùng đảo đoạn cho <code>100%</code> tinh trùng sống. Tính tỉ lệ phần trăm (<code>%</code>) tinh trùng bất thường bị chết trong tổng số tinh trùng sinh ra.',
        unit: '%',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.1 },
        answerDisplay: String(ans),
        hintHtml: 'Trong mỗi tế bào sinh tinh có 1 trao đổi chéo đơn ở vòng đảo đoạn, chỉ có <code>2</code> cromatit tham gia trao đổi chéo bị hỏng (chiếm <code>2/4 = 50%</code> giao tử của tế bào đó) ⇒ Lấy <code>' + pCr + '% ÷ 2</code>.',
        solutionHtml: '<p><b>Bước 1 (Phân tích cơ chế tế bào học của vòng đảo đoạn ngoài tâm động):</b> Trong <code>1</code> tế bào sinh tinh xảy ra trao đổi chéo đơn giữa 2 cromatit khác nguồn trong vòng đảo đoạn, tạo ra <code>1</code> cromatit hai tâm động (cầu NST) và <code>1</code> mảnh không tâm động (bị tiêu biến), làm <code>2/4 = 50%</code> số tinh trùng của tế bào đó bị mất cân bằng gen và chết; <code>2</code> cromatit không trao đổi chéo vẫn sống bình thường.</p><p><b>Bước 2 (Tính đóng góp từ hai nhóm tế bào sinh tinh):</b> Nhóm <code>' + (100 - pCr) + '%</code> không TĐC cho <code>0%</code> tinh trùng chết; nhóm <code>' + pCr + '%</code> có TĐC cho một nửa số tinh trùng bị chết.</p><p><b>Bước 3 (Tính tỉ lệ tinh trùng chết toàn cục):</b></p><div class="math-block">%Tinh trùng chết = ' + pCr + '% × ' + FE('2', '4') + ' = <b>' + ans + '%</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Còn lại <code>' + (100 - ans) + '%</code> tinh trùng hữu thụ (gồm <code>' + (50 - ans / 2) + '%</code> mang NST chuẩn và <code>' + (50 - ans / 2) + '%</code> mang NST đảo đoạn, không có giao tử hoán vị sống sót!). Tránh bẫy trả lời luôn <code>' + pCr + '%</code>!</p>'
      };
    },

    // 18. Topic 211 (Level 2 New): Lai đa tính trạng Mendel & Quy tắc nhân xác suất độc lập
    211: function (rng) {
      var t = (rng || defaultRng).pick([
        ['AaBbDd × AabbDd', 'A−bbD−', '3/4', '1/2', '3/4', '9/32', 640, 180],
        ['AaBbDd × AaBbdd', 'A−B−dd', '3/4', '3/4', '1/2', '9/32', 960, 270],
        ['AaBbDd × AaBbDd', 'A−B−dd', '3/4', '3/4', '1/4', '9/64', 640, 90],
        ['AaBbdd × AabbDd', 'A−bbD−', '3/4', '1/2', '1/2', '3/16', 800, 150],
        ['AaBbDd × aabbDd', 'A−bbD−', '1/2', '1/2', '3/4', '3/16', 640, 120],
        ['AaBbDd × AaBbDd', 'A−B−D−', '3/4', '3/4', '3/4', '27/64', 1280, 540],
        ['AaBbDd × Aabbdd', 'A−B−dd', '3/4', '1/2', '1/2', '3/16', 1120, 210]
      ]);
      var cross = t[0], pheno = t[1], pA = t[2], pB = t[3], pD = t[4], pTot = t[5], nTot = t[6], ans = t[7];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Quy Tắc Nhân Xác Suất Độc Lập Trong Phép Lai Ba Cặp Tính Trạng',
        statementHtml: 'Xét <code>3</code> cặp gen <code>(A, a)</code>, <code>(B, b)</code> và <code>(D, d)</code> nằm trên <code>3</code> cặp nhiễm sắc thể thường khác nhau, các alen trội là trội hoàn toàn. Thực hiện phép lai <code>P: ' + cross + '</code> thu được tổng cộng <code>N = ' + nTot + '</code> cá thể đời con <code>F₁</code>. Theo lý thuyết, ở <code>F₁</code> có bao nhiêu cá thể mang kiểu hình <b><code>' + pheno + '</code></b>?',
        unit: 'cá thể',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.5 },
        answerDisplay: String(ans),
        hintHtml: 'Tách phép lai 3 tính trạng thành tích của 3 phép lai đơn độc lập, lấy tích xác suất từng kiểu hình thành phần (<code>' + pA + ' × ' + pB + ' × ' + pD + ' = ' + pTot + '</code>) rồi nhân với <code>' + nTot + '</code>.',
        solutionHtml: '<p><b>Bước 1 (Phân tách thành 3 phép lai một cặp tính trạng độc lập):</b> Từ <code>P: ' + cross + '</code>, tỉ lệ kiểu hình mong muốn <code>' + pheno + '</code> ở từng lôcut lần lượt là: cặp A cho <code>' + pA + '</code>; cặp B cho <code>' + pB + '</code>; cặp D cho <code>' + pD + '</code>.</p><p><b>Bước 2 (Áp dụng quy tắc nhân xác suất phân ly độc lập Mendel):</b></p><div class="math-block">P(' + pheno + ') = ' + pA + ' × ' + pB + ' × ' + pD + ' = ' + pTot + '</div><p><b>Bước 3 (Tính số lượng cá thể kỳ vọng trên mẫu N = ' + nTot + '):</b></p><div class="math-block">N(' + pheno + ') = ' + pTot + ' × ' + nTot + ' = <b>' + ans + ' cá thể</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Phương pháp nhân xác suất giúp giải trong vài giây mà không cần kẻ bảng Punnett 64 ô. Cẩn thận phân biệt tỉ lệ kiểu hình trội <code>A− (3/4)</code> với tỉ lệ kiểu gen dị hợp <code>Aa (2/4)</code>!</p>'
      };
    },

    // 19. Topic 212 (Level 2 New): Di truyền ti thể mtDNA dòng mẹ & Độ thấm phụ thuộc giới tính
    212: function (rng) {
      var t = (rng || defaultRng).pick([
        [50, 10, 30], [60, 20, 40], [48, 16, 32], [54, 14, 34],
        [70, 18, 44], [40, 12, 26], [64, 20, 42]
      ]);
      var pMale = t[0], pFem = t[1], ans = t[2];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Di Truyền Ti Thể mtDNA Dòng Mẹ &amp; Độ Thấm Biểu Hiện Theo Giới',
        statementHtml: 'Một hội chứng thoái hóa thần kinh thị giác do đột biến điểm trên <code>mtDNA</code> ti thể truyền <code>100%</code> theo dòng mẹ. Do khác biệt nội tiết tố bảo vệ thần kinh, độ thấm biểu hiện thành bệnh lâm sàng ở nam giới mang <code>mtDNA</code> đột biến là <code>' + pMale + '%</code>, còn ở nữ giới mang <code>mtDNA</code> đột biến chỉ là <code>' + pFem + '%</code> (tỉ lệ sinh trai : gái là <code>1 : 1</code>). Người mẹ mang <code>mtDNA</code> đột biến đồng chất kết hôn với người chồng khỏe mạnh. Tính tổng xác suất (<code>%</code>) để đứa con đầu lòng của họ (chưa biết giới tính) biểu hiện bệnh.',
        unit: '%',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.1 },
        answerDisplay: String(ans),
        hintHtml: 'Mọi người con (cả trai lẫn gái) đều nhận <code>100%</code> tế bào chất mang <code>mtDNA</code> đột biến từ trứng của mẹ ⇒ Áp dụng công thức xác suất toàn phần: <code>P = 0.5 × ' + pMale + '% + 0.5 × ' + pFem + '%</code>.',
        solutionHtml: '<p><b>Bước 1 (Quy luật di truyền tế bào chất dòng mẹ 100%):</b> Hợp tử nhận toàn bộ ti thể từ trứng của mẹ nên cả con trai lẫn con gái đều mang <code>100% mtDNA</code> đột biến đồng chất (kiểu gen của người bố không ảnh hưởng).</p><p><b>Bước 2 (Tách hai biến cố xung khắc theo giới tính con đầu lòng):</b> Xác suất sinh con trai và phát bệnh là <code>' + FE('1', '2') + ' × ' + pMale + '% = ' + (pMale / 2) + '%</code>; xác suất sinh con gái và phát bệnh là <code>' + FE('1', '2') + ' × ' + pFem + '% = ' + (pFem / 2) + '%</code>.</p><p><b>Bước 3 (Cộng xác suất toàn phần):</b></p><div class="math-block">P(con phát bệnh) = ' + (pMale / 2) + '% + ' + (pFem / 2) + '% = <b>' + ans + '%</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Ngược lại, nếu bố mang <code>mtDNA</code> đột biến lấy mẹ lành thì xác suất con mắc bệnh bằng đúng <code>0%</code>! Tránh nhầm với di truyền Mendel (nhân thêm <code>1/2</code> truyền alen từ mẹ là sai vì mẹ đồng chất truyền <code>100%</code>)!</p>'
      };
    },

    // 20. Topic 213 (Level 2 New): Cố định đạm sinh học Rhizobium (16 ATP / N₂ ⟶ 2 NH₃)
    213: function (rng) {
      var t = (rng || defaultRng).pick([
        [68.0, 4.0, 32], [85.0, 5.0, 40], [51.0, 3.0, 24],
        [102.0, 6.0, 48], [119.0, 7.0, 56], [42.5, 2.5, 20],
        [153.0, 9.0, 72]
      ]);
      var mNh3 = t[0], nNh3 = t[1], ans = t[2];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Chi Phí ATP Của Phức Hệ Nitrogenase Nốt Sần Họ Đậu',
        statementHtml: 'Trong nốt sần rễ cây họ Đậu, vi khuẩn <i>Rhizobium</i> khử nitơ phân tử theo phương trình chuẩn: <code>N₂ + 8H⁺ + 8e⁻ + 16 ATP ⟶ 2 NH₃ + H₂ + 16 ADP + 16 Pᵢ</code>. Để tổng hợp được đúng <code>m = ' + mNh3.toFixed(1) + ' mg</code> phân tử <code>NH₃</code> (<code>M = 17.0 g/mol</code>), hệ enzyme nitrogenase phải tiêu tốn tối thiểu bao nhiêu <code>mmol</code> <code>ATP</code> trực tiếp cho phản ứng trên?',
        unit: 'mmol',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.1 },
        answerDisplay: String(ans),
        hintHtml: 'Tính số mili-mol <code>NH₃</code> tạo thành <code>n(NH₃) = ' + mNh3.toFixed(1) + ' / 17.0</code> (mmol); từ phương trình cứ tạo <code>2 NH₃</code> tốn <code>16 ATP</code> nên mỗi <code>1 mmol NH₃</code> tốn đúng <code>8 mmol ATP</code>!',
        solutionHtml: '<p><b>Bước 1 (Quy đổi khối lượng NH₃ sang số mili-mol):</b> Vì <code>1 mmol NH₃ = 17.0 mg</code>:</p><div class="math-block">n<sub>NH₃</sub> = ' + FE(mNh3.toFixed(1) + ' mg', '17.0 mg/mmol') + ' = ' + nNh3.toFixed(1) + ' mmol</div><p><b>Bước 2 (Tỉ lệ hợp thức năng lượng của phức hệ nitrogenase):</b> Khử <code>1 N₂</code> kèm phản ứng phụ bắt buộc sinh <code>1 H₂</code> tiêu tốn <code>16 ATP</code> để thu <code>2 NH₃</code> ⇒ tỉ số <code>' + FE('n<sub>ATP</sub>', 'n<sub>NH₃</sub>') + ' = ' + FE('16', '2') + ' = 8</code>.</p><p><b>Bước 3 (Tính lượng ATP tối thiểu tiêu thụ):</b></p><div class="math-block">n<sub>ATP</sub> = 8 × ' + nNh3.toFixed(1) + ' = <b>' + ans + ' mmol ATP</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Số lượng <code>N₂</code> đã cố định là <code>' + (nNh3 / 2).toFixed(2) + ' mmol</code>, nhân với <code>16 ATP/N₂</code> cũng ra đúng <code>' + ans + ' mmol</code>. Tránh bẫy nhân nhầm <code>16 × n(NH₃)</code> (quên hệ số <code>2</code> trước <code>NH₃</code>)!</p>'
      };
    },

    // 21. Topic 214 (Level 2 New): Động học phân rã bán hủy kháng thể IgG sau tiêm nhắc lại
    214: function (rng) {
      var t = (rng || defaultRng).pick([
        [128, 21, 84, 4, 8], [240, 21, 63, 3, 30], [160, 20, 80, 4, 10],
        [192, 24, 96, 4, 12], [480, 18, 90, 5, 15], [200, 25, 75, 3, 25],
        [288, 21, 105, 5, 9]
      ]);
      var c0 = t[0], tHalf = t[1], tDays = t[2], kCyc = t[3], ans = t[4];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Động Học Bán Hủy Sinh Học Kháng Thể IgG Huyết Thanh',
        statementHtml: 'Sau mũi tiêm vắc-xin nhắc lại, nồng độ kháng thể <code>IgG</code> đặc hiệu trong huyết thanh đạt đỉnh <code>C₀ = ' + c0 + ' IU/mL</code> rồi phân rã bậc nhất với chu kỳ bán hủy sinh học <code>t<sub>1/2</sub> = ' + tHalf + ' ngày</code>. Giả sử trong giai đoạn khảo sát không có kháng thể mới tiết thêm, tính nồng độ <code>IgG</code> còn lại trong huyết thanh sau <code>T = ' + tDays + ' ngày</code> kể từ lúc đạt đỉnh (theo <code>IU/mL</code>).',
        unit: 'IU/mL',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.05 },
        answerDisplay: String(ans),
        hintHtml: 'Tính số chu kỳ bán hủy đã trôi qua <code>k = T / t<sub>1/2</sub> = ' + tDays + ' / ' + tHalf + '</code>, rồi lấy <code>C = C₀ / 2ᵏ</code>.',
        solutionHtml: '<p><b>Bước 1 (Xác định số chu kỳ bán hủy sinh học k):</b></p><div class="math-block">k = ' + FE('T', 't<sub>1/2</sub>') + ' = ' + FE(tDays, tHalf) + ' = ' + kCyc + ' chu kỳ bán hủy</div><p><b>Bước 2 (Quy luật phân rã bậc nhất của globulin miễn dịch IgG):</b> Cứ sau mỗi <code>' + tHalf + ' ngày</code>, nồng độ kháng thể giảm đi một nửa; sau <code>' + kCyc + '</code> chu kỳ nồng độ giảm <code>2<sup>' + kCyc + '</sup> = ' + Math.pow(2, kCyc) + '</code> lần.</p><p><b>Bước 3 (Tính hiệu giá kháng thể còn lại):</b></p><div class="math-block">C(T) = ' + FE('C₀', '2<sup>k</sup>') + ' = ' + FE(c0, Math.pow(2, kCyc)) + ' = <b>' + ans + ' IU/mL</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Nhân ngược <code>' + ans + ' × ' + Math.pow(2, kCyc) + ' = ' + c0 + ' IU/mL</code>. Tránh chia tuyến tính <code>C₀ / (2 × k)</code>!</p>'
      };
    },

    // 22. Topic 215 (Level 2 New): Phương pháp chai sáng – chai tối đo tốc độ quang hợp thô GPP
    215: function (rng) {
      var t = (rng || defaultRng).pick([
        [7.2, 10.4, 5.6, 4, 4.8, 1.2], [6.8, 10.4, 5.0, 6, 5.4, 0.9],
        [7.5, 11.5, 5.5, 4, 6.0, 1.5], [7.0, 10.2, 5.4, 6, 4.8, 0.8],
        [6.5, 11.0, 4.7, 6, 6.3, 1.05], [8.0, 12.4, 5.8, 6, 6.6, 1.1],
        [7.4, 11.6, 5.3, 5, 6.3, 1.26]
      ]);
      var do0 = t[0], doL = t[1], doD = t[2], hrs = t[3], gppTot = t[4], ans = t[5];
      var npp = +(doL - do0).toFixed(2), resp = +(do0 - doD).toFixed(2);
      return {
        title: 'Biến Số Thực Nghiệm Mới: Thí Nghiệm Chai Sáng – Chai Tối Đo Tốc Độ Quang Hợp Thô GPP',
        statementHtml: 'Đo năng suất sơ cấp của tảo phù du ở tầng mặt hồ bằng phương pháp chai sáng – chai tối: nồng độ oxy hòa tan ban đầu là <code>DO₀ = ' + do0.toFixed(1) + ' mg O₂/L</code>. Sau <code>t = ' + hrs + ' giờ</code> phơi tại cùng độ sâu, nồng độ oxy trong chai sáng đạt <code>DO<sub>sáng</sub> = ' + doL.toFixed(1) + ' mg O₂/L</code> và trong chai bọc kín tối còn <code>DO<sub>tối</sub> = ' + doD.toFixed(1) + ' mg O₂/L</code>. Tính tốc độ năng suất sơ cấp thô trung bình theo giờ <code>GPP</code> (đơn vị <code>mg O₂/(L·giờ)</code>).',
        unit: 'mg O₂/(L·giờ)',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.01 },
        answerDisplay: String(ans),
        hintHtml: 'Trong <code>' + hrs + ' giờ</code>, <code>NPP = DO<sub>sáng</sub> − DO₀</code> và <code>R = DO₀ − DO<sub>tối</sub></code> ⇒ Tổng <code>GPP = NPP + R = DO<sub>sáng</sub> − DO<sub>tối</sub></code> (<code>DO₀</code> tự triệt tiêu!), rồi chia cho <code>' + hrs + ' giờ</code>.',
        solutionHtml: '<p><b>Bước 1 (Tách năng suất tinh NPP và hô hấp R trong ' + hrs + ' giờ):</b> Chai sáng đo quang hợp ròng <code>NPP = ' + doL.toFixed(1) + ' − ' + do0.toFixed(1) + ' = ' + npp + ' mg O₂/L</code>; chai tối đo hô hấp <code>R = ' + do0.toFixed(1) + ' − ' + doD.toFixed(1) + ' = ' + resp + ' mg O₂/L</code>.</p><p><b>Bước 2 (Tính tổng năng suất sơ cấp thô tích lũy sau ' + hrs + ' giờ):</b></p><div class="math-block">GPP<sub>' + hrs + 'h</sub> = NPP + R = ' + doL.toFixed(1) + ' − ' + doD.toFixed(1) + ' = ' + gppTot.toFixed(1) + ' mg O₂/L</div><p><b>Bước 3 (Chia cho thời gian phơi mẫu t = ' + hrs + ' giờ):</b></p><div class="math-block">v<sub>GPP</sub> = ' + FE(gppTot.toFixed(1), hrs) + ' = <b>' + ans + ' mg O₂/(L·giờ)</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Bẫy phổ biến nhất là lấy nhầm <code>(DO<sub>sáng</sub> − DO₀) / t = ' + +(npp / hrs).toFixed(3) + '</code> (đó là <code>NPP</code> chứ không phải <code>GPP</code>) hoặc quên chia cho số giờ phơi mẫu!</p>'
      };
    },

    // 23. Topic 302 (Level 3): Thể lưỡng bội từng phần F' Operon Lac (Cis / Trans Jacob–Monod)
    302: function (rng) {
      var t = (rng || defaultRng).pick([
        ["I⁻ P⁺ Oᶜ Z⁺ / F' I⁺ P⁺ O⁺ Z⁺", 'Bản NST có Oᶜ (cis-trội) thoát ức chế hoàn toàn', "Bản F' có O⁺ bị LacI kiểu dại từ F' I⁺ khóa về mức nền", 100, 2, 100, 2, 102],
        ["I⁺ P⁺ Oᶜ Z⁻ / F' I⁺ P⁺ O⁺ Z⁺", 'Bản NST tuy có Oᶜ mở nhưng mang Z⁻ hỏng nên cho 0 đơn vị hoạt tính', "Bản F' có O⁺ bị LacI khóa ở mức rò rỉ nền", 120, 3, 0, 3, 3],
        ["I⁻ P⁺ O⁺ Z⁺ / F' I⁻ P⁺ O⁺ Z⁺", 'Cả hai bản sao đều không tạo được protein ức chế LacI hoạt động', 'Cả hai bản Z⁺ đều phiên mã cấu trúc cực đại', 150, 2, 150, 150, 300],
        ["Iˢ P⁺ Oᶜ Z⁺ / F' I⁺ P⁺ O⁺ Z⁺", 'Siêu ức chế Iˢ không thể bám vào vùng vận hành đột biến Oᶜ trên bản NST', "Bản F' mang O⁺ bị Iˢ khóa chặt ở mức nền", 200, 4, 200, 4, 204],
        ["I⁺ P⁻ Oᶜ Z⁺ / F' I⁻ P⁺ O⁺ Z⁺", 'Bản NST hỏng promoter P⁻ (cis) nên ARN polymerase không khởi đầu được (0 đơn vị)', "Bản F' mang O⁺ bị LacI khuếch tán từ I⁺ trên NST sang khóa ở mức nền", 180, 5, 0, 5, 5],
        ["I⁻ P⁺ Oᶜ Z⁺ / F' I⁻ P⁺ O⁺ Z⁻", 'Bản NST có P⁺ Z⁺ nguyên vẹn và thiếu LacI nên phiên mã cực đại', "Bản F' mang Z⁻ đột biến mất hoạt tính nên cho 0 đơn vị", 160, 2, 160, 0, 160]
      ]);
      var geno = t[0], d1 = t[1], d2 = t[2], uMax = t[3], uBase = t[4], u1 = t[5], u2 = t[6], ans = t[7];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Định Lượng Hoạt Độ β-Galactosidase Ở Thể Lưỡng Bội Từng Phần F\'',
        statementHtml: 'Khảo sát chủng <i>E. coli</i> lưỡng bội từng phần có kiểu gen <code>' + geno + '</code> nuôi trong môi trường <b>hoàn toàn không có lactose</b> (glucose thấp ổn định). Biết một bản sao operon <i>lac</i> có <code>P⁺</code> và <code>Z⁺</code> nguyên vẹn khi mở hoàn toàn tổng hợp được <code>U<sub>max</sub> = ' + uMax + ' đơn vị</code> enzyme <code>β-galactosidase</code>, còn khi có <code>O⁺</code> bị protein ức chế <code>LacI</code> hoạt động (<code>I⁺</code> hoặc <code>Iˢ</code>) bám khóa thì chỉ rò rỉ mức nền <code>u₀ = ' + uBase + ' đơn vị</code> (nếu mang <code>P⁻</code> hoặc <code>Z⁻</code> thì bằng <code>0 đơn vị</code>). Tính tổng hoạt độ <code>β-galactosidase</code> của chủng trên.',
        unit: 'đơn vị',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.5 },
        answerDisplay: String(ans),
        hintHtml: 'Xét quy tắc <i>trans</i> cho protein khuếch tán <code>LacI</code> (chỉ cần có ít nhất một alen <code>I⁺</code> hoặc <code>Iˢ</code> trong tế bào là mọi <code>O⁺</code> đều bị khóa) và quy tắc <i>cis</i> từng sợi ADN riêng rẽ cho <code>P, O, Z</code>!',
        solutionHtml: '<p><b>Bước 1 (Đánh giá trạng thái protein ức chế LacI tác động chéo trans):</b> Kiểm tra cả NST và plasmid <code>F\'</code> để biết trong bào tương có protein ức chế <code>LacI</code> hoạt động hay không, sau đó xét độc lập từng sợi ADN theo hiệu ứng <i>cis</i> (<code>P</code> và <code>O</code> chỉ điều khiển gen <code>Z</code> nằm cùng phân tử ADN với nó).</p><p><b>Bước 2 (Định lượng từng bản sao operon):</b> Bản sao 1 (NST): ' + d1 + ' ⟶ <code>' + u1 + ' đơn vị</code>. Bản sao 2 (<code>F\'</code>): ' + d2 + ' ⟶ <code>' + u2 + ' đơn vị</code>.</p><p><b>Bước 3 (Cộng gộp hoạt độ enzyme toàn tế bào):</b></p><div class="math-block">U<sub>tổng</sub> = ' + u1 + ' + ' + u2 + ' = <b>' + ans + ' đơn vị</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Bẫy kinh điển nhất là quên rằng <code>Oᶜ</code> chỉ giải phóng gen <code>Z</code> nằm <i>cùng sợi</i> với nó (nếu sợi đó mang <code>Z⁻</code> hoặc <code>P⁻</code> thì <code>Oᶜ</code> không cứu được <code>Z⁺</code> ở sợi kia)!</p>'
      };
    },

    // 24. Topic 303 (Level 3): Lập bản đồ di truyền ba điểm có cộng trao đổi chéo kép
    303: function (rng) {
      var t = (rng || defaultRng).pick([
        [1000, 132, 182, 18, 15, 20, 35], [1000, 92, 142, 8, 10, 15, 25],
        [2000, 216, 336, 24, 12, 18, 30], [1000, 146, 206, 14, 16, 22, 38],
        [2000, 260, 380, 20, 14, 20, 34], [1000, 75, 115, 5, 8, 12, 20],
        [2500, 345, 495, 30, 15, 21, 36]
      ]);
      var nTot = t[0], n1 = t[1], n2 = t[2], nDbl = t[3], d1 = t[4], d2 = t[5], ans = t[6];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Lập Bản Đồ Di Truyền Ba Điểm &amp; Hiệu Chỉnh Trao Đổi Chéo Kép',
        statementHtml: 'Trong phép lai phân tích 3 điểm ở ngô <code>AaBbDd × aabbdd</code> (3 lôcut liên kết theo đúng trật tự <code>A — B — D</code>), thu được tổng cộng <code>N = ' + nTot + '</code> cây đời con <code>F<sub>a</sub></code>: trong đó nhóm trao đổi chéo đơn ở đoạn I (<code>A–B</code>) có <code>' + n1 + '</code> cây, nhóm trao đổi chéo đơn ở đoạn II (<code>B–D</code>) có <code>' + n2 + '</code> cây, và nhóm <b>trao đổi chéo kép</b> đồng thời cả hai đoạn có <code>' + nDbl + '</code> cây (còn lại là nhóm liên kết không trao đổi chéo). Tính tổng khoảng cách bản đồ di truyền giữa hai lôcut đầu mút <code>A</code> và <code>D</code> (<code>d<sub>AB</sub> + d<sub>BD</sub></code>, theo đơn vị <code>cM</code>).',
        unit: 'cM',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.1 },
        answerDisplay: String(ans),
        hintHtml: 'Mỗi cá thể trao đổi chéo kép chứa đồng thời 1 trao đổi chéo ở đoạn <code>A–B</code> và 1 trao đổi chéo ở đoạn <code>B–D</code> ⇒ <code>d<sub>AD</sub> = [(n₁ + n<sub>kép</sub>) + (n₂ + n<sub>kép</sub>)] / N × 100</code>.',
        solutionHtml: '<p><b>Bước 1 (Tính khoảng cách bản đồ đoạn I giữa A và B):</b> Cộng số cá thể TĐC đơn đoạn I với số cá thể TĐC kép:</p><div class="math-block">d<sub>AB</sub> = ' + FE(n1 + ' + ' + nDbl, nTot) + ' × 100 = ' + d1 + ' cM</div><p><b>Bước 2 (Tính khoảng cách bản đồ đoạn II giữa B và D):</b> Cộng số cá thể TĐC đơn đoạn II với số cá thể TĐC kép:</p><div class="math-block">d<sub>BD</sub> = ' + FE(n2 + ' + ' + nDbl, nTot) + ' × 100 = ' + d2 + ' cM</div><p><b>Bước 3 (Cộng khoảng cách bản đồ cộng tính giữa hai đầu mút A và D):</b></p><div class="math-block">d<sub>AD</sub> = d<sub>AB</sub> + d<sub>BD</sub> = ' + d1 + ' + ' + d2 + ' = <b>' + ans + ' cM</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Nếu chỉ đo phép lai 2 điểm trực tiếp giữa <code>A</code> và <code>D</code> (bỏ mất gen đánh dấu <code>B</code> ở giữa), TĐC kép giữ nguyên tổ hợp <code>A–D</code> cũ nên bị ẩn đi làm hụt mất <code>2 × ' + ((nDbl / nTot) * 100).toFixed(1) + ' = ' + ((2 * nDbl / nTot) * 100).toFixed(1) + ' cM</code>!</p>'
      };
    },

    // 25. Topic 304 (Level 3): Cân bằng thế nước tế bào thực vật Ψ = Ψs + Ψp
    304: function (rng) {
      var t = (rng || defaultRng).pick([
        [0.36, 0.20, -0.90, -0.50, 0.4], [0.44, 0.16, -1.10, -0.40, 0.7],
        [0.50, 0.20, -1.25, -0.50, 0.75], [0.40, 0.14, -1.00, -0.35, 0.65],
        [0.48, 0.16, -1.20, -0.40, 0.8], [0.32, 0.10, -0.80, -0.25, 0.55],
        [0.56, 0.20, -1.40, -0.50, 0.9]
      ]);
      var cIn = t[0], cOut = t[1], psiIn = t[2], psiOut = t[3], ans = t[4];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Cân Bằng Thế Nước Tế Bào Thực Vật Ψ = Ψs + Ψp &amp; Áp Suất Trương',
        statementHtml: 'Một tế bào nhu mô lá có dịch không bào chứa các chất tan không điện ly nồng độ tương đương <code>C<sub>tb</sub> = ' + cIn.toFixed(2) + ' M</code> ở nhiệt độ <code>300 K</code> (lấy tích <code>R × T = 2.50 L·MPa/mol</code>, thế thẩm thấu <code>Ψ<sub>s</sub> = −C · R · T</code>). Ngâm tế bào vào cốc dung dịch sucrose hở nồng độ <code>C<sub>ngoài</sub> = ' + cOut.toFixed(2) + ' M</code> cho tới khi đạt cân bằng thế nước động (bỏ qua độ giãn thể tích nhỏ của thành tế bào). Tính <b>áp suất trương <code>Ψ<sub>p</sub></code></b> của tế bào tại trạng thái cân bằng (theo <code>MPa</code>).',
        unit: 'MPa',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.01 },
        answerDisplay: String(ans),
        hintHtml: 'Tính <code>Ψ<sub>s(tb)</sub> = −2.50 × ' + cIn.toFixed(2) + '</code> và thế nước dung dịch hở <code>Ψ<sub>ngoài</sub> = −2.50 × ' + cOut.toFixed(2) + '</code> (<code>Ψ<sub>p(ngoài)</sub> = 0</code>); tại cân bằng <code>Ψ<sub>s(tb)</sub> + Ψ<sub>p</sub> = Ψ<sub>ngoài</sub></code>.',
        solutionHtml: '<p><b>Bước 1 (Tính thế thẩm thấu dịch bào và thế nước dung dịch ngoài):</b> Dung dịch ngoài để hở ở áp suất khí quyển có <code>Ψ<sub>p(ngoài)</sub> = 0</code>:</p><div class="math-block">Ψ<sub>s(tb)</sub> = −2.50 × ' + cIn.toFixed(2) + ' = −' + Math.abs(psiIn).toFixed(2) + ' MPa &nbsp;;&nbsp; Ψ<sub>ngoài</sub> = −2.50 × ' + cOut.toFixed(2) + ' = −' + Math.abs(psiOut).toFixed(2) + ' MPa</div><p><b>Bước 2 (Thiết lập phương trình cân bằng thế nước động):</b> Nước ngừng dịch chuyển ròng khi <code>Ψ<sub>tb</sub> = Ψ<sub>ngoài</sub> ⇔ Ψ<sub>s(tb)</sub> + Ψ<sub>p</sub> = Ψ<sub>ngoài</sub></code>.</p><p><b>Bước 3 (Giải tìm áp suất trương thành tế bào Ψ<sub>p</sub>):</b></p><div class="math-block">Ψ<sub>p</sub> = Ψ<sub>ngoài</sub> − Ψ<sub>s(tb)</sub> = (−' + Math.abs(psiOut).toFixed(2) + ') − (−' + Math.abs(psiIn).toFixed(2) + ') = <b>' + ans + ' MPa</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Kiểm tra <code>Ψ<sub>tb</sub> = −' + Math.abs(psiIn).toFixed(2) + ' + ' + ans.toFixed(2) + ' = −' + Math.abs(psiOut).toFixed(2) + ' MPa = Ψ<sub>ngoài</sub></code>. Lưu ý áp suất trương ở tế bào trương nước luôn mang dấu dương (<code>Ψ<sub>p</sub> &gt; 0</code>)!</p>'
      };
    },

    // 26. Topic 305 (Level 3): Đường cong phân ly O₂–Hb & Lượng oxy giải phóng tăng thêm nhờ hiệu ứng Bohr
    305: function (rng) {
      var t = (rng || defaultRng).pick([
        [200, 98, 42, 27, 4.0, 120], [200, 98, 45, 25, 3.5, 140],
        [200, 97, 40, 22, 5.0, 180], [200, 98, 48, 32, 4.5, 144],
        [200, 99, 44, 29, 5.2, 156], [200, 98, 50, 28, 3.0, 132],
        [200, 97, 39, 25, 5.5, 154]
      ]);
      var cMax = t[0], sArt = t[1], sV0 = t[2], sVB = t[3], qFl = t[4], ans = t[5];
      var dS = sV0 - sVB;
      return {
        title: 'Biến Số Thực Nghiệm Mới: Hiệu Ứng Bohr Dịch Phải Đường Cong O₂–Hb Ở Cơ Xương Vận Động',
        statementHtml: 'Máu động mạch của một vận động viên có sức chứa oxy cực đại khi bão hòa <code>100%</code> Hb là <code>C<sub>max</sub> = ' + cMax + ' mL O₂/L</code> và rời phổi với độ bão hòa <code>S<sub>a</sub> = ' + sArt + '%</code>. Khi tưới cho khối cơ đùi đang co mạnh với lưu lượng <code>Q = ' + qFl.toFixed(1) + ' L/phút</code>, sự tích tụ <code>CO₂</code> và <code>H⁺</code> gây <b>hiệu ứng Bohr</b> làm độ bão hòa <code>O₂–Hb</code> của máu tĩnh mạch rời cơ giảm xuống còn <code>' + sVB + '%</code> (thay vì <code>' + sV0 + '%</code> nếu pH giữ ở mức nghỉ <code>7.4</code>). Tính thể tích <code>O₂</code> được giải phóng <b>tăng thêm mỗi phút</b> cho khối cơ riêng nhờ hiệu ứng Bohr (theo <code>mL/phút</code>).',
        unit: 'mL/phút',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.5 },
        answerDisplay: String(ans),
        hintHtml: 'Độ chênh phân suất nhả <code>O₂</code> thêm do hiệu ứng Bohr là <code>ΔS = ' + sV0 + '% − ' + sVB + '% = ' + dS + '%</code> ⇒ Nhân <code>Q × C<sub>max</sub> × (ΔS / 100)</code>.',
        solutionHtml: '<p><b>Bước 1 (Tính phân suất Hb nhả thêm O₂ nhờ hiệu ứng Bohr):</b> Tại cùng phân áp <code>pO₂</code> mô cơ, pH axit hơn làm đường cong phân ly dịch phải nhả thêm <code>ΔS = ' + sV0 + '% − ' + sVB + '% = ' + dS + '%</code> sức chứa <code>O₂</code> tối đa (độ bão hòa động mạch <code>' + sArt + '%</code> tự triệt tiêu khi trừ hai trạng thái).</p><p><b>Bước 2 (Tính thể tích O₂ nhả tăng thêm từ mỗi lít máu):</b></p><div class="math-block">ΔC<sub>O₂</sub> = ' + cMax + ' × ' + dS + '% = ' + (cMax * dS / 100) + ' mL O₂/L</div><p><b>Bước 3 (Nhân với lưu lượng máu tưới cơ Q = ' + qFl.toFixed(1) + ' L/phút):</b></p><div class="math-block">ΔV<sub>O₂</sub> = ' + qFl.toFixed(1) + ' × ' + (cMax * dS / 100) + ' = <b>' + ans + ' mL/phút</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Tổng <code>O₂</code> giao cho cơ khi có Bohr là <code>' + (qFl * cMax * (sArt - sVB) / 100) + ' mL/phút</code> so với không Bohr là <code>' + (qFl * cMax * (sArt - sV0) / 100) + ' mL/phút</code>, hiệu số đúng bằng <code>' + ans + ' mL/phút</code>!</p>'
      };
    },

    // 27. Topic 307 (Level 3): Pha loãng bậc 10 & Đếm khuẩn lạc trải đĩa CFU/mL
    307: function (rng) {
      var t = (rng || defaultRng).pick([
        [0.10, 124, 128, 132, 128, 12.8], [0.10, 82, 85, 88, 85, 8.5],
        [0.20, 146, 150, 154, 150, 7.5], [0.10, 161, 164, 167, 164, 16.4],
        [0.20, 188, 192, 196, 192, 9.6], [0.25, 135, 140, 145, 140, 5.6],
        [0.10, 205, 210, 215, 210, 21]
      ]);
      var vSp = t[0], c1 = t[1], c2 = t[2], c3 = t[3], cAvg = t[4], ans = t[5];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Định Lượng Mật Độ Vi Khuẩn Sống Bằng Đếm Khuẩn Lạc Trải Đĩa (CFU/mL)',
        statementHtml: 'Để xác định mật độ vi khuẩn <i>Bacillus subtilis</i> sống trong dịch lên men gốc, kỹ thuật viên pha loãng bậc <code>10</code> liên tiếp tới ống có độ pha loãng <code>10⁻⁶</code>, rồi hút chính xác <code>V = ' + vSp.toFixed(2) + ' mL</code> dịch từ ống <code>10⁻⁶</code> trải đều lên mỗi đĩa thạch. Sau <code>24 giờ</code> ủ ấm, số khuẩn lạc đếm được trên <code>3</code> đĩa lặp lại lần lượt là <code>' + c1 + '</code>, <code>' + c2 + '</code> và <code>' + c3 + ' CFU</code>. Tính mật độ tế bào sống trong dịch gốc theo đơn vị <code>× 10⁸ CFU/mL</code>.',
        unit: '× 10⁸ CFU/mL',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.05 },
        answerDisplay: String(ans),
        hintHtml: 'Tính số khuẩn lạc trung bình <code>N<sub>tb</sub> = (' + c1 + ' + ' + c2 + ' + ' + c3 + ') / 3 = ' + cAvg + '</code>, áp dụng <code>C₀ = (N<sub>tb</sub> / V) × 10⁶</code> rồi đổi về bậc <code>× 10⁸ CFU/mL</code>.',
        solutionHtml: '<p><b>Bước 1 (Tính số khuẩn lạc trung bình trên vùng đếm chuẩn 30–300 CFU):</b></p><div class="math-block">N<sub>tb</sub> = ' + FE(c1 + ' + ' + c2 + ' + ' + c3, '3') + ' = ' + cAvg + ' CFU</div><p><b>Bước 2 (Quy ngược hệ số thể tích trải đĩa V = ' + vSp.toFixed(2) + ' mL và hệ số pha loãng F = 10⁶):</b></p><div class="math-block">C₀ = ' + FE(cAvg, vSp.toFixed(2)) + ' × 10⁶ = ' + Math.round(cAvg / vSp) + ' × 10⁶ CFU/mL</div><p><b>Bước 3 (Quy đổi sang đơn vị chuẩn × 10⁸ CFU/mL):</b> Chia phần hệ số cho <code>100</code>:</p><div class="math-block">C₀ = <b>' + ans + ' × 10⁸ CFU/mL</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Bẫy phổ biến nhất là quên chia cho thể tích hút trải đĩa <code>V = ' + vSp.toFixed(2) + ' mL</code> khiến kết quả bị nhỏ hơn thực tế gấp <code>' + Math.round(1 / vSp) + '</code> lần!</p>'
      };
    },

    // 28. Topic 401 (Level 4): Cơ học vòng rotor c-ring ATP synthase & Tổng hợp ATP xuất bào tương
    401: function (rng) {
      var t = (rng || defaultRng).pick([
        [8, 11, 110, 30], [8, 22, 220, 60], [9, 16, 160, 40],
        [9, 18, 180, 45], [10, 39, 390, 90], [12, 14, 140, 28],
        [12, 25, 250, 50]
      ]);
      var nC = t[0], mNadh = t[1], hTot = t[2], ans = t[3];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Cơ Học Rotor c-Ring Của F₀F₁-ATP Synthase &amp; Hiệu Suất ATP Xuất Bào Tương',
        statementHtml: 'Ở màng trong ti thể một loài sinh vật nhân thực, phức hệ <code>F₀F₁-ATP synthase</code> có vòng rotor <code>c</code> gồm đúng <code>n<sub>c</sub> = ' + nC + '</code> tiểu đơn vị (mỗi vòng quay <code>360°</code> dẫn <code>' + nC + ' H⁺</code> chảy về chất nền tổng hợp <code>3 ATP</code>); đồng thời việc vận chuyển mỗi <code>1 ATP</code> ra bào tương đổi lấy <code>1 ADP + 1 Pᵢ</code> vào chất nền tiêu tốn thêm <code>1 H⁺</code>. Biết oxi hóa <code>1 NADH</code> trong chất nền bơm <code>10 H⁺</code> qua màng trong. Khi oxi hóa hoàn toàn <code>' + mNadh + '</code> phân tử <code>NADH</code>, thu được tối đa bao nhiêu phân tử <b><code>ATP</code> xuất ra bào tương</b>?',
        unit: 'ATP',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.2 },
        answerDisplay: String(ans),
        hintHtml: 'Để tạo <code>3 ATP</code> trong chất nền cần <code>' + nC + ' H⁺</code> và xuất cả <code>3 ATP</code> ra bào tương cần thêm <code>3 H⁺</code> ⇒ Tổng chi phí là <code>(' + nC + ' + 3) = ' + (nC + 3) + ' H⁺</code> cho mỗi <code>3 ATP</code>!',
        solutionHtml: '<p><b>Bước 1 (Tính tổng số proton H⁺ được chuỗi truyền điện tử bơm ra xoang gian màng):</b> Oxi hóa <code>' + mNadh + ' NADH</code> qua các phức hệ I, III, IV bơm <code>10 × ' + mNadh + ' = ' + hTot + ' H⁺</code>.</p><p><b>Bước 2 (Tính chi phí proton toàn phần cho mỗi phân tử ATP xuất bào tương):</b> Mỗi vòng quay <code>360°</code> tốn <code>' + nC + ' H⁺</code> tại <code>F₀</code> cộng <code>3 H⁺</code> đồng vận chuyển <code>Pᵢ/ANT</code> cho <code>3 ATP</code> ⇒ mỗi <code>1 ATP</code> xuất bào tương tiêu tốn <code>' + FE(nC + 3, '3') + ' H⁺</code>.</p><p><b>Bước 3 (Tính tổng số phân tử ATP xuất ra bào tương):</b></p><div class="math-block">N<sub>ATP</sub> = ' + hTot + ' ÷ ' + FE(nC + 3, '3') + ' = ' + FE(hTot + ' × 3', nC + 3) + ' = <b>' + ans + ' ATP</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Tỉ số <code>P/O</code> thực tế của <code>NADH</code> ở loài có vòng <code>c<sub>' + nC + '</sub></code> là <code>30 / ' + (nC + 3) + ' ≈ ' + (30 / (nC + 3)).toFixed(2) + ' ATP/NADH</code>. Tránh bẫy quên cộng chi phí vận chuyển <code>+1 H⁺/ATP</code> qua màng trong ti thể!</p>'
      };
    },

    // 29. Topic 403 (Level 4): Cân bằng Hardy–Weinberg gen lặn trên NST giới tính X
    403: function (rng) {
      var t = (rng || defaultRng).pick([
        [8, '0.92', '0.08', 14.72], [5, '0.95', '0.05', 9.5],
        [10, '0.90', '0.10', 18], [4, '0.96', '0.04', 7.68],
        [6, '0.94', '0.06', 11.28], [12, '0.88', '0.12', 21.12],
        [15, '0.85', '0.15', 25.5]
      ]);
      var qPct = t[0], pS = t[1], qS = t[2], ans = t[3];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Cân Bằng Hardy–Weinberg Gen Trên X &amp; Tần Số Nữ Lành Mang Gen Bệnh',
        statementHtml: 'Trong một quần thể người kích thước lớn đang đạt cân bằng di truyền Hardy–Weinberg, khảo sát bệnh mù màu đỏ – lục (do alen lặn <code>Xᵐ</code> nằm trên vùng không tương đồng của NST <code>X</code> quy định, <code>Xᴹ</code> nhìn màu bình thường) ghi nhận có đúng <code>' + qPct + '%</code> <b>nam giới</b> mắc bệnh mù màu. Tính tỉ lệ phần trăm (<code>%</code>) <b>nữ giới nhìn màu bình thường nhưng mang alen bệnh dị hợp (<code>XᴹXᵐ</code>)</b> tính trong tổng số nữ giới của quần thể.',
        unit: '%',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.05 },
        answerDisplay: String(ans),
        hintHtml: 'Ở nam giới đơn bội về NST <code>X</code> (<code>XY</code>), tỉ lệ bệnh bằng đúng tần số alen lặn <code>q = ' + qS + '</code> (không khai căn!), suy ra <code>p = 1 − q = ' + pS + '</code> và tỉ lệ nữ dị hợp trong giới nữ là <code>2pq × 100%</code>.',
        solutionHtml: '<p><b>Bước 1 (Suy ra tần số alen trực tiếp từ cấu trúc kiểu gen giới dị giao tử XY):</b> Nam giới chỉ mang <code>1</code> NST <code>X</code> (<code>p XᴹY + q XᵐY = 1</code>) nên tần số alen bệnh bằng đúng tỉ lệ nam mắc bệnh: <code>q(Xᵐ) = ' + qS + '</code> và <code>p(Xᴹ) = 1 − ' + qS + ' = ' + pS + '</code>.</p><p><b>Bước 2 (Thiết lập phân bố cân bằng Hardy–Weinberg trong giới nữ XX):</b> Cấu trúc kiểu gen trong nội bộ giới nữ là <code>p² XᴹXᴹ + 2pq XᴹXᵐ + q² XᵐXᵐ = 1</code>.</p><p><b>Bước 3 (Tính tỉ lệ nữ lành mang gen bệnh dị hợp 2pq):</b></p><div class="math-block">%XᴹXᵐ (trong giới nữ) = 2 × ' + pS + ' × ' + qS + ' × 100% = <b>' + ans + '%</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Tỉ lệ nữ bị mù màu <code>XᵐXᵐ</code> chỉ là <code>q² = ' + +((qPct * qPct) / 100).toFixed(2) + '%</code>. Tránh hai bẫy lớn: (1) Lấy căn bậc hai của <code>' + qS + '</code> như gen trên NST thường; (2) Chia đôi thêm lần nữa khi đề hỏi tỉ lệ <i>tính trong tổng số nữ giới</i>!</p>'
      };
    },

    // 30. Topic 405 (Level 4): Phả hệ hai bệnh liên kết chéo trên NST X có hoán vị gen
    405: function (rng) {
      var t = (rng || defaultRng).pick([
        [10, 5.0, 2.5], [12, 6.0, 3], [8, 4.0, 2],
        [16, 8.0, 4], [14, 7.0, 3.5], [20, 10.0, 5], [18, 9.0, 4.5]
      ]);
      var fCm = t[0], gPct = t[1], ans = t[2];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Hai Bệnh Liên Kết Chéo Trên NST X Có Hoán Vị Gen',
        statementHtml: 'Ở người, alen lặn <code>a</code> gây mù màu và alen lặn <code>b</code> gây máu khó đông cùng nằm trên vùng không tương đồng của NST <code>X</code> cách nhau <code>' + fCm + ' cM</code> (các alen trội <code>A, B</code> quy định bình thường). Một phụ nữ có kiểu hình hoàn toàn bình thường — biết bố cô ấy chỉ bị mù màu (<code>XᵃᴮY</code>) và mẹ cô ấy bị máu khó đông (<code>XᴬᵇXᴬᵇ</code>) — kết hôn với người chồng bình thường (<code>XᴬᴮY</code>). Tính xác suất (<code>%</code>) để đứa con đầu lòng của vợ chồng này là <b>con trai không mắc cả hai bệnh</b> (tỉ lệ trai : gái là <code>1 : 1</code>).',
        unit: '%',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.03 },
        answerDisplay: String(ans),
        hintHtml: 'Người vợ nhận <code>Xᵃᴮ</code> từ bố và <code>Xᴬᵇ</code> từ mẹ nên dị hợp chéo <code>Xᵃᴮ / Xᴬᵇ</code>! Trứng lành cả hai gen <code>Xᴬᴮ</code> là giao tử hoán vị chiếm <code>f / 2 = ' + gPct + '%</code>, kết hợp với tinh trùng <code>Y</code> (<code>50%</code>).',
        solutionHtml: '<p><b>Bước 1 (Xác định pha liên kết dị hợp tử của người vợ):</b> Nhận NST <code>Xᵃᴮ</code> từ bố và <code>Xᴬᵇ</code> từ mẹ nên người vợ có kiểu gen liên kết đối (dị hợp chéo) <code>Xᵃᴮ / Xᴬᵇ</code> với tần số hoán vị <code>f = ' + fCm + '%</code>.</p><p><b>Bước 2 (Tính tỉ lệ giao tử trứng hoán vị không mang alen bệnh Xᴬᴮ):</b> Bốn loại trứng gồm <code>Xᵃᴮ = Xᴬᵇ = ' + ((100 - fCm) / 2) + '%</code> (liên kết) và <code>Xᴬᴮ = Xᵃᵇ = ' + FE(fCm + '%', '2') + ' = ' + gPct + '%</code> (hoán vị).</p><p><b>Bước 3 (Tính xác suất sinh con trai hoàn toàn khỏe mạnh XᴬᴮY):</b> Chồng <code>XᴬᴮY</code> cho <code>50%</code> tinh trùng <code>Y</code>:</p><div class="math-block">P(con trai XᴬᴮY) = ' + gPct + '% × ' + FE('1', '2') + ' = <b>' + ans + '%</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Nếu đề hỏi "trong số các con trai thì bao nhiêu % khỏe mạnh" mới là <code>' + gPct + '%</code>; còn hỏi xác suất đứa con đầu lòng vừa là con trai vừa khỏe mạnh phải nhân <code>1/2</code> ra <code>' + ans + '%</code>. Tránh nhầm người vợ sang dị hợp đều <code>Xᴬᴮ / Xᵃᵇ</code>!</p>'
      };
    },

    // 31. Topic 406 (Level 4): Phân cụm UPGMA & Định tuổi tổ tiên chung theo đồng hồ phân tử
    406: function (rng) {
      var t = (rng || defaultRng).pick([
        [1000, 0.40, 32, 96, 104, 100, 10.0, 12.5],
        [1000, 0.25, 20, 76, 84, 80, 8.0, 16],
        [2000, 0.50, 60, 172, 188, 180, 9.0, 9],
        [1000, 0.50, 40, 114, 126, 120, 12.0, 12],
        [2000, 0.40, 56, 212, 228, 220, 11.0, 13.75],
        [1500, 0.30, 36, 130, 140, 135, 9.0, 15],
        [1000, 0.40, 28, 84, 92, 88, 8.8, 11]
      ]);
      var L = t[0], r = t[1], dXY = t[2], dXZ = t[3], dYZ = t[4], dAvg = t[5], dPct = t[6], ans = t[7];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Cây Chủng Loại UPGMA &amp; Định Tuổi MRCA Theo Đồng Hồ Phân Tử',
        statementHtml: 'Giải trình tự một vùng ADN trung tính dài <code>L = ' + L + ' bp</code> trên <code>3</code> loài chim <code>X, Y, Z</code> tuân theo đồng hồ phân tử đều với tốc độ đột biến thay thế tích lũy dọc theo <b>mỗi nhánh đơn lẻ</b> là <code>r = ' + r.toFixed(2) + '%</code> chiều dài trình tự trên mỗi <code>1 triệu năm</code>. Số vị trí cặp base khác nhau giữa các cặp loài là: <code>d(X, Y) = ' + dXY + ' bp</code>, <code>d(X, Z) = ' + dXZ + ' bp</code> và <code>d(Y, Z) = ' + dYZ + ' bp</code>. Theo thuật toán <b>UPGMA</b>, tổ tiên chung gần nhất của cả <code>3</code> loài đã phân ly cách ngày nay bao nhiêu <b>triệu năm</b>?',
        unit: 'triệu năm',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.05 },
        answerDisplay: String(ans),
        hintHtml: 'Gom cặp gần nhất <code>{X, Y}</code>, tính khoảng cách trung bình tới nhánh ngoài <code>Z</code> là <code>d<sub>gốc</sub> = (' + dXZ + ' + ' + dYZ + ') / 2 = ' + dAvg + ' bp</code> (ứng với <code>' + dPct + '%</code>), rồi chia cho tốc độ phân ly <b>hai nhánh song song</b> <code>2r = ' + (2 * r).toFixed(2) + '% / triệu năm</code>.',
        solutionHtml: '<p><b>Bước 1 (Gom cụm UPGMA và tính độ phân ly trung bình tại nút gốc):</b> Vì <code>d(X, Y) = ' + dXY + ' bp</code> nhỏ nhất nên <code>{X, Y}</code> gom cụm trước; khoảng cách từ cụm <code>{X, Y}</code> tới <code>Z</code> là <code>' + FE(dXZ + ' + ' + dYZ, '2') + ' = ' + dAvg + ' bp</code>, ứng với độ phân ly <code>D = ' + FE(dAvg, L) + ' × 100% = ' + dPct + '%</code>.</p><p><b>Bước 2 (Hiệu chỉnh hai nhánh tích lũy đột biến song song từ nút gốc):</b> Kể từ lúc tách khỏi tổ tiên chung cách nay <code>T</code> triệu năm, cả hai nhánh đều đột biến độc lập với tốc độ <code>r</code> nên khoảng cách giữa hai đầu mút tăng với tốc độ <code>2r = ' + (2 * r).toFixed(2) + '% / triệu năm</code>.</p><p><b>Bước 3 (Tính tuổi nút tổ tiên chung gần nhất T):</b></p><div class="math-block">T = ' + FE('D', '2r') + ' = ' + FE(dPct + '%', (2 * r).toFixed(2) + '%/triệu năm') + ' = <b>' + ans + ' triệu năm</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Mỗi nhánh từ gốc tới hiện tại tích lũy trung bình <code>' + (dAvg / 2) + ' bp</code>, cộng hai nhánh đúng bằng <code>' + dAvg + ' bp</code>. Tránh bẫy quên hệ số <code>2</code> ở mẫu số <code>2r</code> làm tuổi cổ gấp đôi thực tế!</p>'
      };
    },

    // 32. Topic 408 (Level 4): Dòng khối áp suất Münch trong mạch rây giữa lá nguồn và củ đích
    408: function (rng) {
      var t = (rng || defaultRng).pick([
        [0.80, -0.60, 0.20, -0.10, 1.40, 0.40, 1],
        [0.88, -0.60, 0.20, -0.10, 1.60, 0.40, 1.2],
        [0.76, -0.50, 0.16, -0.10, 1.40, 0.30, 1.1],
        [0.92, -0.70, 0.24, -0.15, 1.60, 0.45, 1.15],
        [0.68, -0.50, 0.16, -0.10, 1.20, 0.30, 0.9],
        [1.00, -0.75, 0.24, -0.15, 1.75, 0.45, 1.3],
        [0.84, -0.55, 0.12, -0.10, 1.55, 0.20, 1.35]
      ]);
      var cSrc = t[0], xSrc = t[1], cSnk = t[2], xSnk = t[3], pSrc = t[4], pSnk = t[5], ans = t[6];
      return {
        title: 'Biến Số Thực Nghiệm Mới: Độ Chênh Áp Suất Thủy Tĩnh Dòng Khối Mạch Rây Münch',
        statementHtml: 'Khảo sát vận chuyển dòng khối Münch ở <code>300 K</code> (lấy <code>R × T = 2.50 L·MPa/mol</code>, sucrose không điện ly <code>Ψ<sub>s</sub> = −C · R · T</code>): Tại <b>lá nguồn</b>, nồng độ sucrose trong ống rây được nạp lên <code>C<sub>nguồn</sub> = ' + cSrc.toFixed(2) + ' M</code> và mạch gỗ sát bên có thế nước <code>Ψ<sub>xylem(nguồn)</sub> = −' + Math.abs(xSrc).toFixed(2) + ' MPa</code>. Tại <b>củ đích</b>, sucrose tháo dỡ còn <code>C<sub>đích</sub> = ' + cSnk.toFixed(2) + ' M</code> và mạch gỗ sát bên có thế nước <code>Ψ<sub>xylem(đích)</sub> = −' + Math.abs(xSnk).toFixed(2) + ' MPa</code>. Giả sử nước cân bằng thế nước cục bộ giữa mạch gỗ và ống rây ở mỗi đầu, tính <b>độ chênh áp suất trương <code>ΔΨ<sub>p</sub> = Ψ<sub>p(nguồn)</sub> − Ψ<sub>p(đích)</sub></code></b> đẩy dịch mạch rây chảy từ lá xuống củ (theo <code>MPa</code>).',
        unit: 'MPa',
        acceptedAnswers: mkAcc(ans),
        tolerance: { value: ans, relTol: 0.005, absTol: 0.01 },
        answerDisplay: String(ans),
        hintHtml: 'Tại mỗi đầu <code>Ψ<sub>rây</sub> = Ψ<sub>xylem</sub> ⇒ Ψ<sub>p</sub> = Ψ<sub>xylem</sub> − Ψ<sub>s</sub> = Ψ<sub>xylem</sub> + 2.50 × C</code>. Tính riêng <code>Ψ<sub>p(nguồn)</sub></code> và <code>Ψ<sub>p(đích)</sub></code> rồi trừ cho nhau.',
        solutionHtml: '<p><b>Bước 1 (Tính áp suất thủy tĩnh Ψ<sub>p</sub> trong ống rây tại lá nguồn):</b> Thế thẩm thấu <code>Ψ<sub>s(nguồn)</sub> = −2.50 × ' + cSrc.toFixed(2) + ' = −' + (2.5 * cSrc).toFixed(2) + ' MPa</code>; cân bằng với mạch gỗ <code>−' + Math.abs(xSrc).toFixed(2) + ' MPa</code> cho <code>Ψ<sub>p(nguồn)</sub> = −' + Math.abs(xSrc).toFixed(2) + ' + ' + (2.5 * cSrc).toFixed(2) + ' = ' + pSrc.toFixed(2) + ' MPa</code>.</p><p><b>Bước 2 (Tính áp suất thủy tĩnh Ψ<sub>p</sub> trong ống rây tại củ đích):</b> Thế thẩm thấu <code>Ψ<sub>s(đích)</sub> = −2.50 × ' + cSnk.toFixed(2) + ' = −' + (2.5 * cSnk).toFixed(2) + ' MPa</code>; cân bằng với mạch gỗ <code>−' + Math.abs(xSnk).toFixed(2) + ' MPa</code> cho <code>Ψ<sub>p(đích)</sub> = −' + Math.abs(xSnk).toFixed(2) + ' + ' + (2.5 * cSnk).toFixed(2) + ' = ' + pSnk.toFixed(2) + ' MPa</code>.</p><p><b>Bước 3 (Tính gradien áp suất đẩy dòng khối ΔΨ<sub>p</sub>):</b></p><div class="math-block">ΔΨ<sub>p</sub> = ' + pSrc.toFixed(2) + ' − ' + pSnk.toFixed(2) + ' = <b>' + ans + ' MPa</b></div><p><b>Bước 4 (Kiểm chứng &amp; Bẫy cần tránh):</b> Bẫy rất hay gặp ở đề thi IBO là bỏ quên độ chênh thế nước âm của mạch gỗ giữa ngọn lá và rễ củ (lấy thẳng <code>2.50 × (' + cSrc.toFixed(2) + ' − ' + cSnk.toFixed(2) + ') = ' + (2.5 * (cSrc - cSnk)).toFixed(2) + ' MPa</code> là sai)!</p>'
      };
    }
  });

  /* ========================================================================
     PHẦN 2: 4 BỘ ĐỀ THI SINH HỌC JUNIOR & CHUYÊN MỚI (v6.0 — 32 CÂU HỎI)
     • 2 Bộ đề Cấp 1 (level: 1, 45 phút, _v60Order: 101, 102) phủ 109..113
     • 2 Bộ đề Cấp 2 (level: 2, 60 phút, _v60Order: 201, 202) phủ 209..215
     ======================================================================== */
  window.EXAM_SETS_DATA = window.EXAM_SETS_DATA || [];
  window.EXAM_SETS_DATA.push(
    /* ----------------------------------------------------------------------
       BỘ ĐỀ CẤP 1A MỚI (v6.0 — LỚP 6–7): VI SINH VẬT, MẠCH GỖ & RỪNG NGẬP MẶN
       ---------------------------------------------------------------------- */
    {
      id: 'bio_exam_v60_l1a',
      _v60Order: 101,
      level: 1,
      sourceBadge: 'Vanda Science Gold & KHTN Thực Nghiệm',
      title: 'Đề Thi Tuyển Chọn Cấp 1A (v6.0): Vi Khuẩn – Phage, Vận Chuyển Nhựa Nguyên & Đa Dạng Sinh Học',
      subtitle: 'Vòng vô khuẩn lysozyme – penicillin, áp suất rễ rỉ nhựa, di truyền giới tính gà ZZ/ZW, enzyme tiêu hóa amylase – pepsin, chỉ số đa dạng Simpson, chu kỳ sinh tan phage T₄ và làm mát đô thị.',
      description: 'Đề tích hợp Khoa học Tự nhiên nâng cao Lớp 6–7 & Vanda Science: kiểm tra sâu tư duy thí nghiệm đối chứng vi sinh, enzyme tiêu hóa, áp suất rễ và sinh thái định lượng.',
      durationMinutes: 45,
      questions: [
        {
          type: 'mcq',
          points: 1.0,
          domain: 'cell',
          topicId: 109,
          subExam: 4,
          sourceTag: 'Vanda Science Lab',
          promptHtml: '<p>Nuôi cấy dàn đều vi khuẩn Gram dương <i>Staphylococcus aureus</i> (có thành peptidoglycan dày) trên Đĩa thạch 1, và vi khuẩn <i>Mycoplasma pneumoniae</i> (loài vi khuẩn tự nhiên không có thành tế bào) trên Đĩa thạch 2. Đặt lên Đĩa 1 ba khoanh giấy lọc: <b>Khoanh ①</b> tẩm nước cất vô trùng, <b>Khoanh ②</b> tẩm enzyme lysozyme, <b>Khoanh ③</b> tẩm kháng sinh penicillin; đặt lên Đĩa 2 <b>Khoanh ④</b> tẩm kháng sinh penicillin. Ủ ở <code>37 °C</code> sau <code>24 giờ</code>, vòng vô khuẩn trong suốt xuất hiện rõ xung quanh các khoanh giấy nào?</p>',
          options: [
            { key: 'A', html: 'Cả bốn Khoanh ①, ②, ③ và ④ đều xuất hiện vòng vô khuẩn rộng ngang nhau.' },
            { key: 'B', html: 'Chỉ xuất hiện vòng vô khuẩn quanh <b>Khoanh ②</b> và <b>Khoanh ③</b>; không có vòng vô khuẩn quanh Khoanh ① và Khoanh ④.' },
            { key: 'C', html: 'Chỉ xuất hiện vòng vô khuẩn quanh Khoanh ③ và Khoanh ④ vì penicillin diệt mọi tế bào nhân sơ.' },
            { key: 'D', html: 'Chỉ xuất hiện vòng vô khuẩn quanh Khoanh ② vì lysozyme tiêu hủy màng sinh chất phospholipid của mọi vi khuẩn.' }
          ],
          correctOption: 'B',
          explanationHtml: '<p><b>Bước 1: Phân tích đích tác động phân tử của Lysozyme và Penicillin lên thành tế bào Peptidoglycan:</b> Cả hai tác nhân đều nhắm đặc hiệu vào <b>thành tế bào peptidoglycan</b>: enzyme lysozyme cắt đứt liên kết <code>β-1,4-glycosid</code> giữa <code>NAG</code> và <code>NAM</code> làm tan vách, còn kháng sinh nhóm β-lactam (penicillin) khóa enzyme <i>transpeptidase</i> ngăn khâu nối chéo cầu peptit khi vi khuẩn đang phân chia. Vi khuẩn <i>Mycoplasma</i> hoàn toàn không có thành peptidoglycan (màng sinh chất được gia cố bởi sterol) nên không có đích tác dụng cho penicillin.</p><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Khoanh ① chỉ chứa nước cất vô trùng (mẫu đối chứng âm bắt buộc trong thí nghiệm Kirby–Bauer) nên vi khuẩn mọc sát mép giấy; Khoanh ④ đặt trên <i>Mycoplasma</i> không có thành peptidoglycan nên kháng tự nhiên với penicillin.</li><li><b>Phương án B (ĐÚNG):</b> Trên Đĩa 1 nuôi <i>S. aureus</i> có thành peptidoglycan dày lộ trực tiếp ra mặt ngoài, cả lysozyme (Khoanh ②) và penicillin (Khoanh ③) đều khuếch tán ra thạch phá vỡ hoặc ngăn tổng hợp thành tế bào làm vi khuẩn vỡ thẩm thấu tạo vòng vô khuẩn trong suốt; Khoanh ① (đối chứng âm) và Khoanh ④ (<i>Mycoplasma</i> không thành tế bào) hoàn toàn không tạo vòng vô khuẩn.</li><li><b>Phương án C (SAI):</b> Ngộ nhận rằng penicillin tiêu diệt được mọi vi khuẩn nhân sơ; thực tế penicillin vô hiệu với <i>Mycoplasma</i> vì loài này thiếu hoàn toàn enzyme <i>transpeptidase</i> và khung peptidoglycan.</li><li><b>Phương án D (SAI):</b> Lysozyme không hề phân giải màng sinh chất phospholipid mà chỉ cắt khung đường của thành peptidoglycan, đồng thời bỏ sót tác dụng diệt khuẩn rõ rệt của penicillin ở Khoanh ③.</li></ul>'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'plant',
          topicId: 110,
          subExam: 2,
          sourceTag: 'KHTN Thực Nghiệm',
          promptHtml: '<p>Cắt ngang thân một cây cà chua non khỏe mạnh ở vị trí cách mặt đất ẩm <code>3 cm</code> rồi chụp một ống cao su nối với ống thủy tinh nhỏ thẳng đứng, sau vài chục phút thấy cột dịch nhựa nguyên trong ống dâng cao dần lên; tương tự, khi úp chuông thủy tinh kín bão hòa hơi nước lên chậu cây dâu tây vào ban đêm thấy các giọt nước rỉ ra ở mép lá (hiện tượng ứ giọt). Động lực trực tiếp quyết định cả hai hiện tượng trên là:</p>',
          options: [
            { key: 'A', html: 'Lực kéo do thoát hơi nước mạnh qua khí khổng ở phiến lá.' },
            { key: 'B', html: 'Dòng mạch rây vận chuyển đường sucrose từ lá đẩy ngược xuống rễ.' },
            { key: 'C', html: '<b>Áp suất rễ</b> sinh ra do rễ chủ động bơm tích lũy ion khoáng vào mạch gỗ kéo nước thẩm thấu từ đất đẩy cột nước từ dưới lên.' },
            { key: 'D', html: 'Áp suất khí quyển nén từ mặt đất ép nước chảy cơ học qua các tế bào chết của vỏ rễ.' }
          ],
          correctOption: 'C',
          explanationHtml: '<p><b>Bước 1: Phân tích điều kiện thí nghiệm loại trừ lực kéo thoát hơi nước:</b> Ở thí nghiệm cắt ngang gốc cây cà chua, toàn bộ tán lá phía trên đã bị cắt bỏ hoàn toàn; ở thí nghiệm úp chuông kín bão hòa ẩm độ <code>100%</code> ban đêm, khí khổng đóng và sự bay hơi nước ở lá bằng <code>0</code>. Do đó dòng nhựa nguyên vẫn dâng lên trong mạch gỗ chắc chắn phải xuất phát từ một động lực đẩy chủ động từ dưới hệ rễ.</p><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Thân lá đã bị cắt bỏ (ở cây cà chua) hoặc không khí đã bão hòa hơi nước làm ngừng thoát hơi nước (ở cây dâu tây) nên lực kéo thoát hơi nước lúc này bằng <code>0</code>.</li><li><b>Phương án B (SAI):</b> Hiện tượng rỉ nhựa ở gốc cắt và ứ giọt qua thủy khổng mép lá đều là dịch <b>mạch gỗ (xylem)</b> loãng giàu khoáng đi từ dưới lên, không phải dịch mạch rây đặc giàu sucrose chảy từ lá xuống.</li><li><b>Phương án C (ĐÚNG):</b> Tế bào nội bì (có đai Caspary chặn dòng gian bào rò ngược) và trung trụ rễ tiêu tốn <code>ATP</code> hô hấp để bơm chủ động ion khoáng vào lòng mạch gỗ, hạ thấp thế nước trong mạch gỗ và kéo nước thẩm thấu từ đất vào tạo nên <b>áp suất dương (áp suất rễ)</b> đẩy cột nhựa nguyên dâng lên gây rỉ nhựa và ứ giọt.</li><li><b>Phương án D (SAI):</b> Nếu rễ bị ngập úng thiếu <code>O₂</code> hoặc bị tưới chất ức chế hô hấp tế bào thì hiện tượng rỉ nhựa và ứ giọt ngừng ngay lập tức, bác bỏ hoàn toàn giả thuyết nén cơ học thuần túy của khí quyển.</li></ul>'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'gen',
          topicId: 112,
          subExam: 2,
          sourceTag: 'Biology Challenge Jr',
          promptHtml: '<p>Ở gà, giới đực (gà trống) mang cặp NST giới tính tương đồng <code>ZZ</code>, còn giới cái (gà mái) mang cặp NST giới tính <code>ZW</code>. Alen <code>A</code> nằm trên vùng không tương đồng của NST <code>Z</code> quy định lông vằn trội hoàn toàn so với alen <code>a</code> quy định lông đen không vằn. Để ngay khi trứng vừa nở có thể phân biệt chính xác <code>100%</code> gà trống con và gà mái con ở <code>F₁</code> chỉ dựa vào màu lông mà không cần khám cơ quan sinh dục, trại giống phải chọn cặp bố mẹ <code>P</code> nào?</p>',
          options: [
            { key: 'A', html: 'Gà trống lông đen (<code>ZᵃZᵃ</code>) × Gà mái lông vằn (<code>ZᴬW</code>)' },
            { key: 'B', html: 'Gà trống lông vằn thuần chủng (<code>ZᴬZᴬ</code>) × Gà mái lông đen (<code>ZᵃW</code>)' },
            { key: 'C', html: 'Gà trống lông vằn dị hợp (<code>ZᴬZᵃ</code>) × Gà mái lông đen (<code>ZᵃW</code>)' },
            { key: 'D', html: 'Gà trống lông vằn dị hợp (<code>ZᴬZᵃ</code>) × Gà mái lông vằn (<code>ZᴬW</code>)' }
          ],
          correctOption: 'A',
          explanationHtml: '<p><b>Bước 1: Nguyên lý di truyền chéo (criss-cross inheritance) phục vụ phân loại giới tính gà con 1 ngày tuổi:</b> Muốn hai giới ở <code>F₁</code> có hai màu lông hoàn toàn tách biệt nhau, giới đồng giao tử ở đời con (gà trống <code>ZZ</code>) phải nhận alen trội từ mẹ, còn giới dị giao tử ở đời con (gà mái <code>ZW</code>) chỉ nhận NST <code>W</code> từ mẹ và nhận duy nhất alen lặn từ bố:</p><div class="math-block">P: ♂ ZᵃZᵃ (đen) × ♀ ZᴬW (vằn) ⟶ F₁: 50% ♂ ZᴬZᵃ (100% trống lông vằn) : 50% ♀ ZᵃW (100% mái lông đen)</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (ĐÚNG):</b> Mọi gà trống con ở <code>F₁</code> đều nhận <code>Zᴬ</code> từ mẹ nên <code>100%</code> có lông vằn (<code>ZᴬZᵃ</code>), còn mọi gà mái con ở <code>F₁</code> đều nhận <code>W</code> từ mẹ và <code>Zᵃ</code> từ bố nên <code>100%</code> có lông đen (<code>ZᵃW</code>) — phân biệt giới tính chính xác tuyệt đối ngay khi mới nở!</li><li><b>Phương án B (SAI):</b> Phép lai <code>♂ ZᴬZᴬ × ♀ ZᵃW</code> cho <code>F₁</code> gồm <code>50% ♂ ZᴬZᵃ</code> và <code>50% ♀ ZᴬW</code> đều đồng loạt mang lông vằn (<code>100%</code> lông vằn), hoàn toàn không thể phân biệt trống – mái bằng màu lông.</li><li><b>Phương án C (SAI):</b> Phép lai <code>♂ ZᴬZᵃ × ♀ ZᵃW</code> cho cả gà trống lẫn gà mái ở <code>F₁</code> đều bị trộn lẫn cả lông vằn lẫn lông đen (<code>1 ♂ vằn : 1 ♂ đen : 1 ♀ vằn : 1 ♀ đen</code>).</li><li><b>Phương án D (SAI):</b> Phép lai <code>♂ ZᴬZᵃ × ♀ ZᴬW</code> cho <code>100%</code> gà trống lông vằn nhưng ở gà mái lại có một nửa lông vằn (<code>ZᴬW</code>) trùng màu với gà trống nên không tách riêng được toàn bộ gà mái.</li></ul>'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'anim',
          topicId: 111,
          subExam: 1,
          sourceTag: 'Chuẩn Đề Mới GDPT 2018',
          promptHtml: '<p>Chuẩn bị <code>4</code> ống nghiệm đặt trong bể ổn nhiệt <code>37 °C</code> suốt <code>15 phút</code>: <b>Ống 1</b> chứa <code>5 mL</code> hồ tinh bột <code>1%</code> + <code>1 mL</code> dung dịch α-amylase nước bọt tươi (<code>pH = 7.0</code>); <b>Ống 2</b> chứa <code>5 mL</code> hồ tinh bột <code>1%</code> + <code>1 mL</code> nước bọt đã đun sôi <code>100 °C</code> trong <code>10 phút</code> để nguội (<code>pH = 7.0</code>); <b>Ống 3</b> chứa <code>5 mL</code> hồ tinh bột <code>1%</code> + <code>1 mL</code> nước bọt tươi đã nhỏ dung dịch <code>HCl</code> hạ xuống <code>pH = 1.8</code>; <b>Ống 4</b> chứa mảnh lòng trắng trứng luộc băm mịn + dung dịch enzyme pepsin dạ dày + <code>HCl</code> (<code>pH = 1.8</code>). Sau <code>15 phút</code>, nhỏ thuốc thử iốt (Lugol) vào Ống 1, 2, 3 và quan sát độ đục Ống 4. Xác định tính Đúng/Sai của mỗi nhận định sau:</p>',
          statements: [
            { html: 'Ống 1 không xuất hiện màu xanh tím với thuốc thử Lugol vì α-amylase nước bọt hoạt động tối ưu ở <code>37 °C, pH = 7.0</code> đã thủy phân hết tinh bột thành đường đôi maltose.', isTrue: true },
            { html: 'Ống 2 vẫn làm mất màu xanh tím của tinh bột nhanh hơn Ống 1 vì việc đun sôi nước bọt trước đó đã cung cấp thêm năng lượng hoạt hóa cho enzyme α-amylase.', isTrue: false },
            { html: 'Ống 3 xuất hiện màu xanh tím đậm với Lugol, chứng minh rằng khi thức ăn từ khoang miệng xuống tới dịch vị axit mạnh của dạ dày (<code>pH ≈ 1.8</code>) thì α-amylase nước bọt bị biến tính mất hoạt tính.', isTrue: true },
            { html: 'Ở Ống 4, huyền phù lòng trắng trứng vẩn đục tan dần trở nên trong hơn vì pepsin có cấu hình tâm hoạt động thích nghi đặc hiệu với môi trường axit mạnh <code>HCl</code> để cắt chuỗi protein thành các đoạn peptit ngắn.', isTrue: true }
          ],
          explanationHtml: '<p><b>Bước 1: Cơ chế cốt lõi &amp; Tính đặc hiệu nhiệt độ – pH của hệ enzyme ống tiêu hóa người:</b> Mọi enzyme tiêu hóa đều có bản chất là protein cấu trúc bậc 3 xác định: <b>α-amylase nước bọt</b> thủy phân liên kết <code>α-1,4-glycosid</code> của tinh bột thành maltose tối ưu tại <code>37 °C, pH ≈ 6.8–7.2</code> (bị biến tính không thuận nghịch khi đun sôi <code>100 °C</code> hoặc khi gặp axit mạnh <code>pH = 1.8</code>); ngược lại <b>pepsin dạ dày</b> được hoạt hóa từ pepsinogen bởi <code>HCl</code> và chỉ giữ cấu hình xúc tác cắt liên kết peptit trong vùng axit mạnh <code>pH ≈ 1.5–2.2</code>.</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Tại <code>37 °C</code> và <code>pH = 7.0</code> trung tính, α-amylase cắt đứt hoàn toàn cấu trúc xoắn amylose của hồ tinh bột thành đường maltose mạch ngắn không còn khả năng bắt giữ phân tử <code>I₂</code>, nên dung dịch giữ màu vàng nhạt của Lugol (không có màu xanh tím).</li><li><b>b) [SAI]:</b> Đun sôi dịch nước bọt ở <code>100 °C</code> trong <code>10 phút</code> phá vỡ toàn bộ mạng liên kết hiđro và tương tác yếu duy trì cấu trúc không gian bậc 3 của protein α-amylase (<i>biến tính nhiệt không thuận nghịch</i>); khi để nguội về <code>37 °C</code> tâm hoạt động đã hỏng hoàn toàn nên tinh bột ở Ống 2 không bị phân giải và vẫn hiện màu xanh tím đậm với Lugol.</li><li><b>c) [ĐÚNG]:</b> Nồng độ proton <code>H⁺</code> rất cao ở <code>pH = 1.8</code> làm thay đổi trạng thái tích điện của các gốc axit amin trong phân tử α-amylase khiến enzyme biến tính ngừng xúc tác, tinh bột còn nguyên nên hiện màu xanh tím đậm (giải thích vì sao α-amylase nước bọt ngừng hoạt động khi dịch vị axit thấm đều khối thức ăn ở dạ dày).</li><li><b>d) [ĐÚNG]:</b> Axit <code>HCl</code> ở <code>pH = 1.8</code> vừa làm trương nở sợi albumin lòng trắng trứng vừa duy trì cặp gốc <i>aspartate</i> tại tâm hoạt động của pepsin ở trạng thái xúc tác tối ưu, cắt protein không tan thành các chuỗi polipeptit ngắn hòa tan làm dịch ống nghiệm trong dần.</li></ul>'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'eco',
          topicId: 113,
          subExam: 1,
          sourceTag: 'Vanda Ecology',
          promptHtml: '<p>Khảo sát quần xã côn trùng thụ phấn tại hai khu vườn có cùng diện tích, mỗi khu vườn thu ngẫu nhiên không hoàn lại <code>N = 20</code> cá thể và đều ghi nhận có mặt đúng <code>4</code> loài: ở <b>Khu vườn X</b> (canh tác hữu cơ đa tầng) số cá thể của 4 loài lần lượt là <code>5, 5, 5, 5</code>; ở <b>Khu vườn Y</b> (độc canh có phun hóa chất) số cá thể của 4 loài lần lượt là <code>17, 1, 1, 1</code>. Áp dụng chỉ số đa dạng sinh học Simpson cho mẫu hữu hạn <code>D = 1 − [Σ nᵢ(nᵢ − 1)] / [N(N − 1)]</code>, xác định tính Đúng/Sai của mỗi nhận định sau:</p>',
          statements: [
            { html: 'Hai Khu vườn X và Y có chỉ số đa dạng sinh học Simpson <code>D</code> hoàn toàn bằng nhau vì cả hai đều có cùng độ giàu loài (<code>S = 4</code> loài) và cùng tổng số cá thể (<code>N = 20</code>).', isTrue: false },
            { html: 'Tại Khu vườn X, chỉ số đa dạng Simpson bằng <code>D<sub>X</sub> = 15/19 ≈ 0.789</code>, thể hiện độ đồng đều phân bố tối đa giữa 4 loài.', isTrue: true },
            { html: 'Tại Khu vườn Y, do một loài chiếm ưu thế áp đảo (<code>17/20</code> cá thể) nên chỉ số đa dạng Simpson sụt xuống chỉ còn <code>D<sub>Y</sub> = 27/95 ≈ 0.284</code>, mạng lưới thụ phấn kém ổn định hơn Khu vườn X.', isTrue: true },
            { html: 'Nếu một ổ khảo sát thứ ba chỉ có duy nhất 1 loài độc chiếm toàn bộ <code>20</code> cá thể (<code>n₁ = 20</code>), thì chỉ số đa dạng Simpson <code>D</code> của ổ đó đạt giá trị cực đại bằng <code>1.0</code>.', isTrue: false }
          ],
          explanationHtml: '<p><b>Bước 1: Cơ chế cốt lõi &amp; Hai trục cấu thành đa dạng sinh học (Độ giàu loài + Độ đồng đều):</b> Chỉ số đa dạng Simpson <code>D = 1 − ' + FE('Σ nᵢ(nᵢ − 1)', 'N(N − 1)') + '</code> đo xác suất để <code>2</code> cá thể rút ngẫu nhiên không hoàn lại từ mẫu thuộc về <b>hai loài khác nhau</b>. Với <code>N = 20 ⇒ N(N − 1) = 20 × 19 = 380</code>: ở Khu vườn X có <code>Σ nᵢ(nᵢ − 1) = 4 × (5 × 4) = 80</code>; ở Khu vườn Y có <code>Σ nᵢ(nᵢ − 1) = 17 × 16 + 0 + 0 + 0 = 272</code>.</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [SAI]:</b> Đa dạng sinh học không chỉ phụ thuộc vào số lượng loài (<i>species richness</i> <code>S = 4</code>) mà còn phụ thuộc chặt chẽ vào <b>độ đồng đều (<i>evenness</i>)</b> về tỉ lệ cá thể giữa các loài; Khu vườn X phân bố đều còn Khu vườn Y lệch hẳn về 1 loài nên <code>D<sub>X</sub></code> lớn gần gấp <code>2.8</code> lần <code>D<sub>Y</sub></code>!</li><li><b>b) [ĐÚNG]:</b> Thay số cho Khu vườn X: <code>D<sub>X</sub> = 1 − ' + FE('80', '380') + ' = ' + FE('300', '380') + ' = ' + FE('15', '19') + ' ≈ 0.789</code> (giá trị cao nhất có thể đạt được với mẫu <code>20</code> cá thể chia cho <code>4</code> loài).</li><li><b>c) [ĐÚNG]:</b> Thay số cho Khu vườn Y: <code>D<sub>Y</sub> = 1 − ' + FE('272', '380') + ' = ' + FE('108', '380') + ' = ' + FE('27', '95') + ' ≈ 0.284</code>; khi 1 loài độc chiếm <code>85%</code> tổng cá thể còn 3 loài kia chỉ còn <code>1</code> cá thể bên bờ biến mất cục bộ, quần xã rất dễ sụp đổ dịch vụ thụ phấn nếu loài ưu thế gặp dịch bệnh.</li><li><b>d) [SAI]:</b> Khi chỉ có <code>1</code> loài duy nhất (<code>n₁ = 20 = N</code>), xác suất chọn được 2 cá thể cùng loài bằng <code>1</code> nên <code>D = 1 − ' + FE('20 × 19', '20 × 19') + ' = 1 − 1 = 0</code> (độ đa dạng bằng <b><code>0</code></b> — giá trị cực tiểu chứ không phải <code>1.0</code>!).</li></ul>'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'cell',
          topicId: 109,
          subExam: 2,
          sourceTag: 'Vanda Gold',
          unit: 'hạt',
          acceptedAnswers: ['1260', '1260.0', '1260,0'],
          tolerance: { value: 1260, relTol: 0.005, absTol: 1 },
          placeholder: 'Nhập số hạt phage giải phóng cuối chu kỳ 2...',
          promptHtml: '<p>Một thực khuẩn thể <code>T₄</code> xâm nhiễm vào <code>1</code> tế bào vi khuẩn <i>E. coli</i> chủ; sau chu kỳ sinh tan thứ nhất dài <code>30 phút</code>, tế bào vỡ ra giải phóng <code>B = 60</code> hạt phage <code>T₄</code> mới. Ngay sau đó, có đúng <code>35%</code> số hạt phage mới này tìm gặp và xâm nhiễm thành công vào các tế bào vi khuẩn chủ mới trong môi trường (mỗi tế bào vi khuẩn mới chỉ bị <code>1</code> hạt phage xâm nhiễm và hệ số bùng phát vẫn giữ nguyên <code>B = 60</code>). Tính tổng số hạt phage mới được giải phóng ra môi trường ở cuối chu kỳ sinh tan thứ hai (tại thời điểm <code>60 phút</code>).</p>',
          explanationHtml: '<p><b>Bước 1: Tóm tắt dữ kiện chu kỳ nhân lên hai đợt của thực khuẩn thể T₄:</b> Khởi đầu từ <code>1</code> vi khuẩn bị nhiễm; hệ số bùng phát (<i>burst size</i>) mỗi chu kỳ sinh tan <code>30 phút</code> là <code>B = 60 hạt/tế bào</code>; hiệu suất tái xâm nhiễm thành công sang tế bào chủ mới ở đầu chu kỳ 2 là <code>η = 35% = 0.35</code>.</p><p><b>Bước 2: Tính số lượng tế bào vi khuẩn chủ bị xâm nhiễm ở đầu chu kỳ thứ hai:</b> Cuối chu kỳ 1 (<code>30 phút</code>) có <code>N₁ = 60</code> hạt phage thoát ra, trong đó số hạt gắn thành công vào tế bào chủ mới (tỷ lệ <code>1 : 1</code>) là:</p><div class="math-block">N<sub>nhiễm đợt 2</sub> = 35% × 60 = 21 tế bào vi khuẩn chủ</div><p><b>Bước 3: Tính tổng số hạt phage mới giải phóng ở cuối chu kỳ thứ hai (60 phút):</b> Mỗi tế bào trong <code>21</code> vi khuẩn bị nhiễm lại vỡ ra giải phóng <code>B = 60</code> hạt phage con:</p><div class="math-block">N₂ = 21 × 60 = <b>1260 hạt</b></div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm tra bằng công thức gộp hai đợt <code>N₂ = η × B² = 0.35 × 60² = 0.35 × 3600 = 1260 hạt</code> (khớp 100%). <i>Bẫy cần tránh:</i> Không giả định <code>100%</code> phage đều tìm được vật chủ mới (<code>60 × 60 = 3600</code>), và không cộng gộp số hạt cũ chưa xâm nhiễm khi đề hỏi rõ số hạt phage mới được giải phóng ở cuối chu kỳ thứ hai.</p>'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'plant',
          topicId: 110,
          subExam: 2,
          sourceTag: 'IJSO Junior',
          unit: 'm',
          acceptedAnswers: ['1.7', '1,7', '1.70', '1,70'],
          tolerance: { value: 1.7, relTol: 0.005, absTol: 0.01 },
          placeholder: 'Nhập chiều cao cột nhựa nguyên tối đa (m)...',
          promptHtml: '<p>Cắt ngang thân cây đậu cô-ve non sát gốc rồi nối kín đầu gốc rễ với một áp kế thủy ngân hình chữ <code>U</code>, khi cân bằng thủy tĩnh ghi nhận áp suất rễ đẩy hai nhánh thủy ngân chênh nhau một đoạn <code>h<sub>Hg</sub> = 12.5 cm</code>. Biết khối lượng riêng của thủy ngân lớn gấp <code>13.6</code> lần khối lượng riêng của dịch nhựa nguyên loãng trong mạch gỗ. Nếu thay áp kế thủy ngân bằng một ống thủy tinh thẳng đứng hở đầu (bỏ qua lực mao dẫn của thành ống thủy tinh), áp suất rễ có thể đẩy cột nhựa nguyên dâng cao tối đa bao nhiêu mét (<code>m</code>)?</p>',
          explanationHtml: '<p><b>Bước 1: Tóm tắt dữ kiện áp kế thủy tĩnh &amp; Đổi đơn vị SI:</b> Độ chênh cột thủy ngân cân bằng với áp suất rễ là <code>h<sub>Hg</sub> = 12.5 cm = 0.125 m</code>; tỉ số khối lượng riêng <code>' + FE('ρ<sub>Hg</sub>', 'ρ<sub>nhựa</sub>') + ' = 13.6</code>. Đơn vị chiều cao cần tìm: <code>m</code>.</p><p><b>Bước 2: Thiết lập phương trình cân bằng áp suất thủy tĩnh P<sub>rễ</sub> = ρ · g · h:</b> Cùng một áp suất rễ dương <code>P<sub>rễ</sub></code> nâng được cột chất lỏng có chiều cao tỉ lệ nghịch với khối lượng riêng của chất lỏng đó:</p><div class="math-block">P<sub>rễ</sub> = ρ<sub>Hg</sub> · g · h<sub>Hg</sub> = ρ<sub>nhựa</sub> · g · h<sub>nhựa</sub> &nbsp;⇒&nbsp; h<sub>nhựa</sub> = ' + FE('ρ<sub>Hg</sub>', 'ρ<sub>nhựa</sub>') + ' × h<sub>Hg</sub></div><p><b>Bước 3: Thay số tính chiều cao tối đa của cột nhựa nguyên:</b></p><div class="math-block">h<sub>nhựa</sub> = 13.6 × 0.125 m = <b>1.7 m</b> &nbsp;(tức 170 cm)</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Ở mức áp suất rễ <code>P ≈ 17 kPa</code> này, cột nước chỉ dâng được <code>1.7 m</code> — chứng minh áp suất rễ đủ sức gây ứ giọt ở cây bụi/thân thảo thấp nhưng không thể tự đưa nước lên ngọn cây gỗ cao hàng chục mét (nơi phải nhờ lực kéo thoát hơi nước – cố kết trương lực!). <i>Bẫy cần tránh:</i> Quên đổi <code>170 cm</code> ra đơn vị <code>m</code> theo yêu cầu đề bài.</p>'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'eco',
          topicId: 113,
          subExam: 4,
          sourceTag: 'KHTN Môi Trường',
          unit: 'MJ',
          acceptedAnswers: ['18000', '18000.0', '18000,0'],
          tolerance: { value: 18000, relTol: 0.005, absTol: 10 },
          placeholder: 'Nhập tổng nhiệt lượng hấp thụ (MJ)...',
          promptHtml: '<p>Trong một ngày hè nắng nóng, mỗi cây bàng trưởng thành trên đại lộ thoát trung bình <code>50 L</code> hơi nước qua hệ thống khí khổng lá (khối lượng riêng của nước lỏng là <code>1.0 kg/L</code>). Biết mỗi <code>1.0 kg</code> nước chuyển từ thể lỏng sang hơi nước ở nhiệt độ môi trường hấp thụ <code>2400 kJ</code> nhiệt ẩn hóa hơi từ không khí xung quanh. Một tuyến phố xanh trồng <code>150</code> cây bàng trưởng thành đã hấp thụ tổng cộng bao nhiêu mêga-jun (<code>MJ</code>, với <code>1 MJ = 1000 kJ</code>) nhiệt lượng làm mát đô thị trong một ngày nắng?</p>',
          explanationHtml: '<p><b>Bước 1: Tóm tắt dữ kiện sinh thái đô thị &amp; Quy đổi đơn vị năng lượng:</b> Số cây xanh <code>N = 150 cây</code>; lượng nước thoát hơi mỗi cây/ngày <code>m₁ = 50 L × 1.0 kg/L = 50 kg/cây</code>; ẩn nhiệt hóa hơi của nước <code>λ = 2400 kJ/kg = 2.4 MJ/kg</code> (vì <code>1 MJ = 1000 kJ</code>).</p><p><b>Bước 2: Tính tổng khối lượng hơi nước thoát ra từ toàn tuyến phố xanh trong ngày:</b></p><div class="math-block">m<sub>tổng</sub> = N × m₁ = 150 × 50 = 7500 kg H₂O</div><p><b>Bước 3: Tính tổng nhiệt lượng làm mát không khí Q theo đơn vị MJ:</b></p><div class="math-block">Q = m<sub>tổng</sub> × λ = 7500 kg × 2.4 MJ/kg = <b>18000 MJ</b></div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Tính theo <code>kJ</code> trước: <code>7500 × 2400 = 18000000 kJ</code>; chia cho <code>1000 kJ/MJ</code> được đúng <code>18000 MJ</code> (tương đương công suất làm lạnh của hàng trăm máy điều hòa nhiệt độ chạy liên tục ban ngày mà không thải nhiệt ra cục nóng!). <i>Bẫy cần tránh:</i> Quên đổi từ <code>kJ</code> sang <code>MJ</code> hoặc tính cho <code>1</code> cây (<code>120 MJ</code>) mà quên nhân cho <code>150</code> cây.</p>'
        }
      ]
    },

    /* ----------------------------------------------------------------------
       BỘ ĐỀ CẤP 1B MỚI (v6.0 — LỚP 6–7): THANH TRÙNG, NHUNG MAO & NST XO
       ---------------------------------------------------------------------- */
    {
      id: 'bio_exam_v60_l1b',
      _v60Order: 102,
      level: 1,
      sourceBadge: 'IJSO Junior & Biology Challenge RSB',
      title: 'Đề Thi Tuyển Chọn Cấp 1B (v6.0): Nhung Mao Ruột Non, Châu Chấu XO, Vòng Gỗ Năm & Mao Dẫn Jurin',
      subtitle: 'Khuếch đại diện tích ruột non 600 lần, giảm phân châu chấu đực XO, giải phẫu gỗ xuân – gỗ thu, thanh trùng Pasteur vs. nội bào tử, chỉ số nguyên phân, khẩu phần Canxi, mao dẫn mạch gỗ và tăng trưởng quần thể.',
      description: 'Đề thi chuẩn Biology Challenge (Vương quốc Anh) & IJSO Junior: rèn luyện kỹ năng liên hệ cấu trúc – chức năng giải phẫu với bài toán thực tế sức khỏe và rừng tự nhiên.',
      durationMinutes: 45,
      questions: [
        {
          type: 'mcq',
          points: 1.0,
          domain: 'anim',
          topicId: 111,
          subExam: 2,
          sourceTag: 'Biology Challenge RSB',
          promptHtml: '<p>Niêm mạc ruột non người có cấu trúc gấp nếp ba tầng liên tiếp: các nếp gấp vòng (van ngang Kerckring) làm tăng diện tích gấp <code>3</code> lần so với ống trụ trơn, các lông ruột (nhung mao) làm tăng tiếp gấp <code>10</code> lần, và thảm vi nhung mao (diềm bàn chải) trên đỉnh mỗi tế bào biểu mô làm tăng thêm gấp <code>20</code> lần nữa. Ở bệnh nhân mắc bệnh <i>Celiac</i> nặng (dị ứng protein gluten gây viêm làm <b>teo phẳng các lông ruột và thoái hóa lớp vi nhung mao</b>), hệ quả sinh lý trực tiếp nào sau đây xảy ra?</p>',
          options: [
            { key: 'A', html: 'Tổng diện tích hấp thu của ruột non vẫn giữ mức <code>×600</code> lần nhờ các van ngang phì đại bù trừ tức thì.' },
            { key: 'B', html: 'Dạ dày ngừng hoàn toàn việc tiết axit <code>HCl</code> khiến thức ăn không thể xuống tá tràng.' },
            { key: 'C', html: 'Diện tích bề mặt hấp thu chỉ giảm nhẹ khoảng <code>30%</code> (vì <code>10 + 20 = 30</code>) nên không gây thiếu hụt dinh dưỡng.' },
            { key: 'D', html: 'Hệ số khuếch đại diện tích hấp thu sụt giảm hàng trăm lần (mất tích số nhân <code>10 × 20 = 200</code> lần), gây hội chứng kém hấp thu nghiêm trọng và tiêu chảy thẩm thấu.' }
          ],
          correctOption: 'D',
          explanationHtml: '<p><b>Bước 1: Phân tích quy luật nhân hình học ba tầng khuếch đại diện tích niêm mạc ruột non:</b> Ba cấp cấu trúc lồng vào nhau theo cấp số nhân chứ không phải phép cộng: <code>S<sub>thực</sub> = S₀ × 3 × 10 × 20 = 600 × S₀</code> (đưa diện tích hấp thu ruột non lên tới <code>~250–300 m²</code>). Trong đó hai tầng hiển vi là nhung mao (<code>×10</code>) và vi nhung mao (<code>×20</code>) đóng góp hệ số nhân gộp tới <code>10 × 20 = 200</code> lần đồng thời mang toàn bộ các enzyme disaccharidase/peptidase màng và kênh đồng vận chuyển <code>Na⁺–glucose</code>.</p><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Nếp gấp van ngang đại thể chỉ có hệ số khuếch đại khoảng <code>×3</code> lần, hoàn toàn không thể phì đại bù trừ cho hệ số nhân <code>×200</code> của lông ruột và vi nhung mao bị teo đét.</li><li><b>Phương án B (SAI):</b> Tổn thương bệnh Celiac khu trú tại niêm mạc ruột non khi tiếp xúc với mảnh gliadin của gluten, không làm dạ dày ngừng tiết <code>HCl</code> hay tắc môn vị.</li><li><b>Phương án C (SAI):</b> Mắc lỗi toán học cộng các hệ số phóng đại lồng nhau (<code>3 + 10 + 20</code>) thay vì nhân các hệ số (<code>3 × 10 × 20 = 600</code>).</li><li><b>Phương án D (ĐÚNG):</b> Khi nhung mao bị san phẳng và thảm vi nhung mao bị hủy hoại, ruột non đánh mất hệ số nhân <code>10 × 20 = 200</code> lần diện tích hấp thu; các chất dinh dưỡng hòa tan không được hấp thu bị ứ đọng lại trong lòng ruột làm tăng áp suất thẩm thấu dịch ruột, kéo nước ra lòng ruột gây tiêu chảy thẩm thấu và suy dinh dưỡng.</li></ul>'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'gen',
          topicId: 112,
          subExam: 1,
          sourceTag: 'KHTN Di Truyền Tế Bào',
          promptHtml: '<p>Ở châu chấu, con cái có bộ nhiễm sắc thể lưỡng bội <code>2n = 24</code> (gồm <code>22</code> NST thường + cặp <code>XX</code>), còn con đực chỉ có <code>2n = 23</code> nhiễm sắc thể (gồm <code>22</code> NST thường + <code>1</code> chiếc NST giới tính <code>X</code> đứng lẻ dạng <code>XO</code>). Khi <code>1</code> tế bào sinh tinh của châu chấu đực thực hiện giảm phân bình thường không có đột biến, kết quả thu được <code>4</code> tinh trùng có thành phần nhiễm sắc thể như thế nào?</p>',
          options: [
            { key: 'A', html: 'Cả <code>4</code> tinh trùng đều chứa <code>11.5</code> nhiễm sắc thể đơn.' },
            { key: 'B', html: 'Gồm <code>2</code> tinh trùng chứa <code>12</code> NST đơn (<code>11A + X</code>) và <code>2</code> tinh trùng chứa <code>11</code> NST đơn (<code>11A</code>, không mang NST giới tính).' },
            { key: 'C', html: 'Gồm <code>2</code> tinh trùng chứa <code>12</code> NST đơn (<code>11A + X</code>) và <code>2</code> tinh trùng chứa <code>12</code> NST đơn (<code>11A + Y</code>).' },
            { key: 'D', html: 'Gồm <code>1</code> tinh trùng chứa <code>23</code> NST đơn và <code>3</code> tinh trùng không chứa NST nào.' }
          ],
          correctOption: 'B',
          explanationHtml: '<p><b>Bước 1: Phân tích hành vi phân ly của bộ NST lẻ <code>22A + XO</code> trong giảm phân của châu chấu đực:</b> Ở kỳ sau giảm phân I, <code>11</code> cặp NST thường tương đồng phân ly đồng đều mỗi cực nhận <code>11</code> NST thường kép, trong khi chiếc NST kép <code>X</code> không có bạn tương đồng nên đi nguyên vẹn về <b>một trong hai cực</b> tế bào (cực còn lại không nhận NST giới tính nào, ký hiệu <code>O</code>). Sang giảm phân II, tâm động tách đôi ở cả hai tế bào con.</p><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Nhiễm sắc thể là cấu trúc vật chất nguyên vẹn không thể bị cắt nửa thành <code>0.5</code> chiếc trong giảm phân bình thường.</li><li><b>Phương án B (ĐÚNG):</b> Tế bào con thứ nhất nhận <code>(11A kép + X kép)</code> qua giảm phân II tạo <code>2</code> tinh trùng mang <code>12</code> NST đơn (<code>11A + X</code> — khi thụ tinh với trứng <code>11A + X</code> tạo con cái <code>2n = 24</code>); tế bào con thứ hai chỉ nhận <code>(11A kép)</code> qua giảm phân II tạo <code>2</code> tinh trùng mang <code>11</code> NST đơn (<code>11A + O</code> — khi thụ tinh với trứng <code>11A + X</code> tạo con đực <code>2n = 23</code>).</li><li><b>Phương án C (SAI):</b> Hệ giới tính của châu chấu là <code>XX / XO</code> hoàn toàn không tồn tại nhiễm sắc thể <code>Y</code>.</li><li><b>Phương án D (SAI):</b> Đó là đột biến không phân ly toàn bộ bộ NST, không phải giảm phân bình thường.</li></ul>'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'plant',
          topicId: 110,
          subExam: 4,
          sourceTag: 'Biology Challenge UK',
          promptHtml: '<p>Trên mặt cắt ngang thân một cây gỗ sồi ôn đới, mỗi <b>vòng gỗ hàng năm</b> được nhận diện bởi một dải gỗ sáng màu nằm phía trong ghép liền với một dải gỗ sẫm màu nằm sát phía ngoài nó. Giải thích giải phẫu – sinh lý thực vật nào sau đây là chính xác?</p>',
          options: [
            { key: 'A', html: 'Dải sáng màu là <b>gỗ xuân</b> (tế bào mạch gỗ lòng rộng, thành mỏng hình thành đầu mùa ấm ẩm); dải sẫm màu là <b>gỗ thu/hạ</b> (mạch gỗ lòng hẹp, thành dày hóa gỗ mạnh hình thành cuối mùa sinh trưởng) cùng tạo ra trong <code>1</code> năm.' },
            { key: 'B', html: 'Mỗi dải sáng là <code>1</code> năm mưa nhiều và mỗi dải sẫm là <code>1</code> năm hạn hán kế tiếp, nên cứ <code>1</code> cặp sáng – sẫm tương ứng với <code>2</code> năm tuổi của cây.' },
            { key: 'C', html: 'Dải sáng màu là lớp mạch rây dẫn đường sucrose, còn dải sẫm màu là lớp mạch gỗ dẫn nước khoáng xếp xen kẽ nhau.' },
            { key: 'D', html: 'Các vòng gỗ mới nhất vừa sinh ra trong năm hiện tại nằm ở chính giữa tâm thân cây, đẩy các vòng gỗ già nhất ra sát lớp vỏ ngoài.' }
          ],
          correctOption: 'A',
          explanationHtml: '<p><b>Bước 1: Cơ chế sinh trưởng thứ cấp của tầng sinh mạch (tượng tầng / vascular cambium) ở cây gỗ ôn đới:</b> Tượng tầng nằm giữa gỗ trong và libe (mạch rây) ngoài: hàng năm tượng tầng phân chia đẩy gỗ thứ cấp mới vào phía trong (nên gỗ già nhất ở tâm, gỗ trẻ nhất sát tượng tầng). Theo nhịp điệu mùa ôn đới, hoạt động của tượng tầng biến đổi rõ rệt giữa đầu mùa xuân và cuối mùa hè – thu rồi ngừng nghỉ suốt mùa đông tạo ranh giới sắc nét cho từng năm.</p><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (ĐÚNG):</b> Đầu mùa xuân chồi non bung mạnh tiết auxin dồi dào và đất thừa nước nên tượng tầng sinh ra các mạch gỗ có đường kính lòng ống lớn, vách mỏng (<i>gỗ xuân / earlywood</i> có mật độ vách thấp nên sáng màu); cuối mùa hè – thu khô lạnh hơn, tượng tầng sinh các yếu tố mạch hẹp, thành dày giàu lignin (<i>gỗ thu / latewood</i> đặc chắc sẫm màu) — hai dải này hợp thành đúng <b><code>1</code> vòng gỗ năm</b>!</li><li><b>Phương án B (SAI):</b> Nhầm lẫn rất phổ biến khi đếm tuổi cây: một cặp gồm <code>1</code> dải sáng + <code>1</code> dải sẫm được tạo ra trong cùng <code>1</code> năm chứ không phải <code>2</code> năm!</li><li><b>Phương án C (SAI):</b> Toàn bộ các vòng gỗ đồng tâm trong lõi thân đều là <b>mạch gỗ thứ cấp (secondary xylem)</b>; còn mạch rây thứ cấp nằm ở phía ngoài tượng tầng sát vỏ cây.</li><li><b>Phương án D (SAI):</b> Ngược chiều phân sinh của tượng tầng: gỗ cổ nhất (gỗ lõi) nằm ở chính tâm thân cây, còn vòng gỗ mới nhất của năm hiện tại nằm ở ngoài cùng ngay sát mặt trong của tượng tầng!</li></ul>'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'cell',
          topicId: 109,
          subExam: 3,
          sourceTag: 'KHTN Vi Sinh Ứng Dụng',
          promptHtml: '<p>So sánh quy trình <b>thanh trùng sữa tươi Pasteur nhanh (<code>HTST</code>: đun ở <code>72 °C</code> trong <code>15 giây</code> rồi làm lạnh nhanh xuống <code>4 °C</code>)</b> với quy trình <b>tiệt trùng nồi hấp áp lực (<code>Autoclave</code>: hơi nước bão hòa <code>121 °C</code> trong <code>15–20 phút</code>)</b> và đặc tính của <b>nội bào tử vi khuẩn (<i>endospore</i>)</b>. Xác định tính Đúng/Sai của mỗi nhận định sau:</p>',
          statements: [
            { html: 'Thanh trùng Pasteur ở <code>72 °C</code> tiêu diệt phần lớn vi khuẩn gây bệnh dạng tế bào sinh dưỡng (như <i>Salmonella, Mycobacterium</i>) đồng thời bảo toàn hương vị và hạn chế biến tính vitamin, protein của sữa tươi.', isTrue: true },
            { html: 'Một đợt thanh trùng Pasteur nhanh ở <code>72 °C</code> trong <code>15 giây</code> tiêu diệt tuyệt đối <code>100%</code> nội bào tử chịu nhiệt của chi <i>Bacillus</i>, nên sữa thanh trùng Pasteur có thể để ở nhiệt độ phòng <code>30 °C</code> suốt nhiều tháng mà không chua hỏng.', isTrue: false },
            { html: 'Nội bào tử ở vi khuẩn không phải là bào tử sinh sản làm tăng số lượng cá thể (<code>1</code> tế bào mẹ chỉ kết tạo <code>1</code> nội bào tử và khi nảy mầm chỉ cho lại <code>1</code> tế bào), mà là cấu trúc tiềm sinh chống chịu nhiệt và khô hạn khắc nghiệt.', isTrue: true },
            { html: 'Nếu sữa tươi nguyên liệu có mật độ <code>60000 CFU/mL</code> và quá trình thanh trùng Pasteur tiêu diệt được <code>99.5%</code> số vi khuẩn sống thì ngay sau thanh trùng mỗi <code>1 mL</code> sữa vẫn còn lại trung bình <code>300 CFU</code>.', isTrue: true }
          ],
          explanationHtml: '<p><b>Bước 1: Cơ chế cốt lõi phân biệt Thanh trùng (Pasteurization) với Tiệt trùng tuyệt đối (Sterilization):</b> Thanh trùng Pasteur (<code>72 °C / 15 s</code>) chỉ nhằm hạ mật độ tế bào sinh dưỡng xuống ngưỡng an toàn (giảm <code>2–5 log</code>) mà không làm chín khét thực phẩm, nhưng <b>không diệt được nội bào tử</b> (vốn có lõi khử nước gắn phức <code>Ca²⁺–axit dipicolinic</code> và protein <code>SASP</code> bảo vệ ADN, đòi hỏi hơi nước áp suất cao <code>121 °C / 15–20 phút</code> hoặc xử lý <code>UHT 135–140 °C</code> mới bất hoạt hết). Vì vậy sữa thanh trùng Pasteur bắt buộc phải bảo quản lạnh <code>2–6 °C</code>!</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Chế độ <code>72 °C / 15 s</code> được thiết kế chuẩn xác dựa trên đường cong tử vong nhiệt của các mầm bệnh không sinh bào tử nguy hiểm nhất trong sữa (như trực khuẩn lao bò và <i>Coxiella</i>) trong khi giữ nguyên giá trị cảm quan của sữa tươi.</li><li><b>b) [SAI]:</b> Nội bào tử của <i>Bacillus</i> và <i>Clostridium</i> sống sót dễ dàng qua <code>72 °C / 15 s</code> (thậm chí sốc nhiệt ấm còn kích hoạt chúng nảy mầm khi để ở <code>30 °C</code>!), cùng với nhóm vi khuẩn ưa nhiệt sống sót còn lại sẽ lên men làm hỏng sữa rất nhanh nếu không giữ lạnh <code>4 °C</code>.</li><li><b>c) [ĐÚNG]:</b> Khác hẳn bào tử nấm/dương xỉ dùng để nhân số lượng cá thể, quá trình tạo nội bào tử ở vi khuẩn có tỉ lệ bảo toàn <code>1 tế bào sinh dưỡng ⟶ 1 nội bào tử ⟶ 1 tế bào sinh dưỡng</code>, thuần túy là "kén trú ẩn" vượt qua điều kiện bất lợi.</li><li><b>d) [ĐÚNG]:</b> Tỉ lệ vi khuẩn sống sót là <code>100% − 99.5% = 0.5% = 0.005</code> ⇒ mật độ còn lại là <code>60000 × 0.005 = 300 CFU/mL</code>.</li></ul>'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'gen',
          topicId: 112,
          subExam: 3,
          sourceTag: 'IJSO Cell Cycle & Twins',
          promptHtml: '<p>Khảo sát động học chu kỳ tế bào ở mô phôi đang tăng trưởng nhanh và cơ chế di truyền của trẻ sinh đôi ở người. Xác định tính Đúng/Sai của mỗi nhận định sau:</p>',
          statements: [
            { html: 'Trong quần thể tế bào phôi phân chia bất đồng bộ liên tục với tổng thời gian một chu kỳ là <code>100 phút</code>, nếu trên ảnh chụp tức thời <code>500</code> tế bào đếm được <code>75</code> tế bào đang ở pha nguyên phân <code>M</code> thì thời gian trung bình của pha <code>M</code> ước tính khoảng <code>15 phút</code>.', isTrue: true },
            { html: 'Trẻ sinh đôi cùng trứng (<code>MZ</code>) được tạo thành do hai trứng rụng cùng lúc thụ tinh với hai tinh trùng khác nhau nên có xác suất <code>50%</code> là cặp sinh đôi khác giới (1 trai và 1 gái).', isTrue: false },
            { html: 'Mọi cặp trẻ sinh đôi gồm <code>1</code> bé trai (<code>XY</code>) và <code>1</code> bé gái (<code>XX</code>) bình thường đều thuộc nhóm sinh đôi khác trứng (<code>DZ</code>).', isTrue: true },
            { html: 'Kỳ trung gian (gồm các pha <code>G₁, S, G₂</code>) là giai đoạn tế bào hoàn toàn ngừng trao đổi chất, không nhân đôi ADN và không tổng hợp protein.', isTrue: false }
          ],
          explanationHtml: '<p><b>Bước 1: Cơ chế cốt lõi của Chỉ số nguyên phân (Mitotic Index) &amp; Cơ sở hợp tử của sinh đôi:</b> Ở quần thể tế bào bất đồng bộ phân bào đều, tỉ lệ phần trăm tế bào bắt gặp ở một pha tỷ lệ thuận với thời lượng của pha đó (<code>MI = ' + FE('N<sub>M</sub>', 'N<sub>tổng</sub>') + ' ≈ ' + FE('t<sub>M</sub>', 'T<sub>chu kỳ</sub>') + '</code>). Về sinh đôi: <b>cùng trứng (<code>MZ</code>)</b> phát sinh từ <code>1</code> hợp tử duy nhất tách đôi ở giai đoạn phôi sớm nên có hệ gen và giới tính giống hệt nhau <code>100%</code>; <b>khác trứng (<code>DZ</code>)</b> phát sinh từ <code>2</code> trứng độc lập thụ tinh với <code>2</code> tinh trùng riêng biệt.</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Chỉ số nguyên phân là <code>MI = ' + FE('75', '500') + ' = 0.15 = 15%</code> ⇒ thời lượng pha <code>M</code> ước tính <code>t<sub>M</sub> = 15% × 100 phút = 15 phút</code>.</li><li><b>b) [SAI]:</b> Đảo lộn định nghĩa sinh đôi cùng trứng với sinh đôi khác trứng! Sinh đôi cùng trứng (<code>MZ</code>) xuất phát từ <code>1</code> trứng thụ tinh bởi <code>1</code> tinh trùng nên <code>100%</code> cùng giới tính (hoặc cùng là <code>2</code> trai <code>XY</code>, hoặc cùng là <code>2</code> gái <code>XX</code>, xác suất khác giới bằng <code>0%</code>).</li><li><b>c) [ĐÚNG]:</b> Do một trẻ mang cặp NST giới tính <code>XY</code> (nhận tinh trùng <code>Y</code>) và trẻ kia mang <code>XX</code> (nhận tinh trùng <code>X</code>), hai trẻ bình thường này bắt buộc sinh ra từ hai biến cố thụ tinh độc lập của hai trứng khác nhau (<code>DZ</code>).</li><li><b>d) [SAI]:</b> Kỳ trung gian chiếm <code>80%–90%</code> thời gian chu kỳ lại chính là giai đoạn tế bào hoạt động sinh tổng hợp <b>mạnh mẽ nhất</b>: tổng hợp ARN, ribosome, enzyme ở <code>G₁</code>; nhân đôi toàn bộ hệ gen ADN và histon ở pha <code>S</code>; tổng hợp tubulin chuẩn bị thoi phân bào ở <code>G₂</code>!</li></ul>'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'anim',
          topicId: 111,
          subExam: 4,
          sourceTag: 'KHTN Dinh Dưỡng',
          unit: '%',
          acceptedAnswers: ['41.5', '41,5', '41.50', '41,50'],
          tolerance: { value: 41.5, relTol: 0.005, absTol: 0.1 },
          placeholder: 'Nhập tỉ lệ % nhu cầu Canxi đã đáp ứng...',
          promptHtml: '<p>Nhu cầu khoáng chất Canxi khuyến nghị hàng ngày cho học sinh lứa tuổi dậy thì là <code>1000 mg/ngày</code>. Trong bữa ăn sáng, một học sinh uống một hộp sữa tươi thể tích <code>200 mL</code> (nhãn dinh dưỡng ghi chứa <code>125 mg</code> Canxi trên mỗi <code>100 mL</code> sữa) và ăn thêm một hũ sữa chua Hy Lạp khối lượng <code>150 g</code> (chứa <code>110 mg</code> Canxi trên mỗi <code>100 g</code> sữa chua). Bữa sáng này đã đáp ứng được bao nhiêu phần trăm (<code>%</code>) tổng nhu cầu Canxi hàng ngày của học sinh đó?</p>',
          explanationHtml: '<p><b>Bước 1: Tóm tắt dữ kiện khẩu phần khoáng &amp; Quy chuẩn định lượng:</b> Mức nhu cầu chuẩn <code>M<sub>chuẩn</sub> = 1000 mg Ca/ngày</code>; khẩu phần gồm <code>200 mL</code> sữa tươi (<code>125 mg Ca / 100 mL</code>) và <code>150 g</code> sữa chua (<code>110 mg Ca / 100 g</code>).</p><p><b>Bước 2: Tính lượng Canxi hấp thu khẩu phần từ từng loại thực phẩm:</b></p><div class="math-block">m<sub>Ca (sữa tươi)</sub> = ' + FE('200', '100') + ' × 125 = 250 mg &nbsp;;&nbsp; m<sub>Ca (sữa chua)</sub> = ' + FE('150', '100') + ' × 110 = 165 mg</div><div class="math-block">m<sub>Ca (tổng)</sub> = 250 + 165 = 415 mg</div><p><b>Bước 3: Tính tỉ lệ phần trăm đáp ứng nhu cầu khuyến nghị hàng ngày:</b></p><div class="math-block">%Đáp ứng = ' + FE('415 mg', '1000 mg') + ' × 100% = <b>41.5%</b></div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Phần nhu cầu còn lại cho bữa trưa và bữa tối là <code>1000 − 415 = 585 mg</code> (<code>58.5%</code>), tổng <code>41.5% + 58.5% = 100%</code>. <i>Bẫy cần tránh:</i> Không cộng thô mật độ trên nhãn <code>125 + 110 = 235 mg</code> mà quên nhân hệ số khẩu phần <code>2.0</code> và <code>1.5</code>!</p>'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'plant',
          topicId: 110,
          subExam: 3,
          sourceTag: 'IJSO Biophysics',
          unit: 'm',
          acceptedAnswers: ['1', '1.0', '1,0', '1.00', '1,00'],
          tolerance: { value: 1.0, relTol: 0.005, absTol: 0.01 },
          placeholder: 'Nhập chiều cao cột nước mao dẫn h (m)...',
          promptHtml: '<p>Trong các ống mạch gỗ có thành thấm ướt hoàn toàn, chiều cao cột nước dâng lên riêng nhờ lực mao dẫn tuân theo công thức Jurin ở <code>20 °C</code>: <code>h = (1.5 × 10⁻⁵) / r</code>, trong đó cả chiều cao <code>h</code> và <b>bán kính trong lòng mạch <code>r</code></b> đều tính bằng đơn vị mét (<code>m</code>). Xét một mạch ống gỗ có <b>đường kính lòng ống</b> là <code>d = 30 μm</code> (biết <code>1 μm = 10⁻⁶ m</code>). Tính chiều cao tối đa <code>h</code> mà riêng lực mao dẫn có thể nâng cột nước trong mạch ống này (theo đơn vị <code>m</code>).</p>',
          explanationHtml: '<p><b>Bước 1: Tóm tắt dữ kiện lý sinh mạch gỗ &amp; Tránh bẫy đường kính – bán kính:</b> Đường kính trong lòng mạch ống là <code>d = 30 μm</code> ⇒ <b>bán kính trong</b> là <code>r = ' + FE('d', '2') + ' = 15 μm = 15 × 10⁻⁶ m = 1.5 × 10⁻⁵ m</code>.</p><p><b>Bước 2: Áp dụng định luật mao dẫn Jurin trong mạch gỗ:</b> Nhờ lực bám dính giữa phân tử <code>H₂O</code> phân cực với thành cellulose – lignin ưa nước và sức căng bề mặt nước:</p><div class="math-block">h = ' + FE('1.5 × 10⁻⁵', 'r') + '</div><p><b>Bước 3: Thay bán kính r = 1.5 × 10⁻⁵ m tính chiều cao cột nước:</b></p><div class="math-block">h = ' + FE('1.5 × 10⁻⁵ m²', '1.5 × 10⁻⁵ m') + ' = <b>1 m</b> &nbsp;(1.0 m)</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Ngay cả trong mạch gỗ mảnh <code>d = 30 μm</code>, mao dẫn thành mạch cũng chỉ nâng nước được <code>1.0 m</code> (còn để lên ngọn cây cao <code>50–100 m</code>, lực mao dẫn thực sự có ý nghĩa ở các lỗ vi mao dẫn siêu nhỏ <code>~10 nm</code> trên thành tế bào nhu mô lá tạo sức căng thoát hơi nước!). <i>Bẫy cần tránh:</i> Thay nhầm đường kính <code>30 μm</code> vào chỗ bán kính <code>r</code> ra đáp số sai <code>0.5 m</code>!</p>'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'eco',
          topicId: 113,
          subExam: 3,
          sourceTag: 'Vanda Conservation',
          unit: 'cá thể',
          acceptedAnswers: ['396', '396.0', '396,0'],
          tolerance: { value: 396, relTol: 0.005, absTol: 0.5 },
          placeholder: 'Nhập tổng số cá thể vào cuối năm...',
          promptHtml: '<p>Một quần thể voọc quần đùi trắng đặc hữu sống biệt lập trong khu bảo tồn núi đá vôi rộng <code>300 ha</code> có mật độ trung bình vào thời điểm đầu năm là <code>1.2 cá thể/ha</code>. Trong suốt năm đó, quần thể ghi nhận tỷ suất sinh thô là <code>12.5%</code> và tỷ suất tử vong là <code>2.5%</code> (không có cá thể xuất cư hay nhập cư). Tính tổng số cá thể của quần thể voọc này vào thời điểm cuối năm.</p>',
          explanationHtml: '<p><b>Bước 1: Tính kích thước quần thể ban đầu N₀ từ mật độ và diện tích sinh cảnh:</b></p><div class="math-block">N₀ = D₀ × S = 1.2 cá thể/ha × 300 ha = 360 cá thể</div><p><b>Bước 2: Tính tốc độ tăng trưởng tự nhiên ròng r của quần thể khép kín:</b> Khi xuất cư <code>E = 0</code> và nhập cư <code>I = 0</code>, tỉ lệ gia tăng tự nhiên trong năm là:</p><div class="math-block">r = b − d = 12.5% − 2.5% = 10.0% = 0.10</div><p><b>Bước 3: Tính kích thước quần thể vào cuối năm N₁:</b></p><div class="math-block">N₁ = N₀ × (1 + r) = 360 × (1 + 0.10) = 360 + 36 = <b>396 cá thể</b></div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm tra riêng từng luồng biến động: số con non sinh ra trong năm là <code>12.5% × 360 = 45</code> con; số cá thể tử vong là <code>2.5% × 360 = 9</code> con ⇒ <code>360 + 45 − 9 = 396 cá thể</code> (mật độ cuối năm tăng lên <code>1.32 cá thể/ha</code>). <i>Bẫy cần tránh:</i> Cộng nhầm <code>12.5% + 2.5% = 15%</code> thay vì trừ tỷ suất tử vong!</p>'
        }
      ]
    },

    /* ----------------------------------------------------------------------
       BỘ ĐỀ CẤP 2A MỚI (v6.0 — LỚP 8–9 CHUYÊN & IJSO): CẮT NỐI mARN, TỨ BỘI & HÔ HẤP KÝ
       ---------------------------------------------------------------------- */
    {
      id: 'bio_exam_v60_l2a',
      _v60Order: 201,
      level: 2,
      sourceBadge: 'Đề Tuyển Chuyên Sinh KHTN & IJSO',
      title: 'Đề Thi Tuyển Chọn Cấp 2A (v6.0): Cắt Nối Thay Thế Exon, Tứ Bội 4n, Hiệu Ứng Dòng Mẹ & Hô Hấp Ký',
      subtitle: 'Tổ hợp alternative splicing loại trừ lẫn nhau, di truyền chiều xoắn vỏ ốc Limnaea, leghemoglobin nốt sần, tứ bội AAaa & chuyển đoạn rob(14;21), thông khí phế nang, động học trượt pôlixôm, lai 4 cặp gen và hiệu suất NPE.',
      description: 'Mô phỏng trọn vẹn độ sâu phân hóa của kỳ thi Tuyển sinh lớp 10 Chuyên Sinh (KHTN, ĐHSP, PTNK) & IJSO quốc tế trên các chuyên đề mới v6.0.',
      durationMinutes: 60,
      questions: [
        {
          type: 'mcq',
          points: 1.0,
          domain: 'mol',
          topicId: 209,
          subExam: 2,
          sourceTag: 'Chuyên KHTN – Sinh Học Phân Tử',
          promptHtml: '<p>Một gen phân mảnh ở động vật có vú gồm <code>5</code> đoạn Exon sắp xếp theo chiều <code>5\'—E₁—E₂—E₃—E₄—E₅—3\'</code> xen kẽ với <code>4</code> đoạn Intron. Quá trình cắt nối thay thế (<i>alternative splicing</i>) luôn bảo toàn trật tự <code>5\' ⟶ 3\'</code> của các Exon theo quy tắc điều hòa mô: <code>E₁</code> (chứa bộ ba mở đầu <code>AUG</code>) và <code>E₅</code> (chứa bộ ba kết thúc) <b>luôn bắt buộc có mặt</b>; hai đoạn <code>E₂</code> và <code>E₃</code> <b>loại trừ lẫn nhau</b> (mỗi mARN trưởng thành bắt buộc chứa đúng <code>1</code> trong <code>2</code> đoạn <code>E₂</code> hoặc <code>E₃</code>, không bao giờ chứa đồng thời cả hai và không thể thiếu cả hai); còn đoạn <code>E₄</code> là exon tùy chọn có thể được giữ lại hoặc bị cắt bỏ độc lập. Từ gen này có thể tạo ra tối đa bao nhiêu loại phân tử mARN trưởng thành có trình tự khác nhau?</p>',
          options: [
            { key: 'A', html: '<code>8</code> loại mARN trưởng thành' },
            { key: 'B', html: '<code>4</code> loại mARN trưởng thành' },
            { key: 'C', html: '<code>6</code> loại mARN trưởng thành' },
            { key: 'D', html: '<code>2</code> loại mARN trưởng thành' }
          ],
          correctOption: 'B',
          explanationHtml: '<p><b>Bước 1: Lập tổ hợp quy tắc nhân độc lập trên các cụm Exon điều hòa:</b> Vì trật tự tuyến tính <code>5\' ⟶ 3\'</code> trên sợi tiền-mARN được giữ cố định (không hoán vị đảo chỗ các exon), ta đếm số phương án lựa chọn tại từng vị trí: Vị trí đầu (<code>E₁</code>): <code>1</code> cách (bắt buộc giữ); Cụm giữa (<code>E₂ / E₃</code> loại trừ nhau): <code>2</code> cách (chọn <code>E₂</code> hoặc chọn <code>E₃</code>); Vị trí <code>E₄</code>: <code>2</code> cách (giữ <code>E₄</code> hoặc bỏ <code>E₄</code>); Vị trí cuối (<code>E₅</code>): <code>1</code> cách (bắt buộc giữ):</p><div class="math-block">Số loại mARN = 1 × 2 × 2 × 1 = 4 loại: {E₁-E₂-E₅ ; E₁-E₂-E₄-E₅ ; E₁-E₃-E₅ ; E₁-E₃-E₄-E₅}</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Giá trị <code>8 = 2³</code> áp dụng máy móc công thức khi cả 3 exon giữa <code>E₂, E₃, E₄</code> đều tùy chọn độc lập (bao gồm cả tổ hợp chứa đồng thời <code>E₂-E₃</code> và tổ hợp mất cả hai — vi phạm điều kiện loại trừ lẫn nhau của đề bài!).</li><li><b>Phương án B (ĐÚNG):</b> Có đúng <code>4</code> đồng dạng (isoform) mARN trưởng thành hợp lệ như liệt kê ở Bước 1, mô phỏng cơ chế thật của gen <i>α-tropomyosin</i> và thụ thể <i>FGFR2</i> ở người.</li><li><b>Phương án C (SAI):</b> Giá trị <code>6</code> chỉ xảy ra khi tính nhầm tổ hợp cho phép thiếu cả <code>E₂</code> lẫn <code>E₃</code> (<code>3 × 2 = 6</code>), trái với điều kiện bắt buộc chọn <code>1</code> trong <code>2</code>.</li><li><b>Phương án D (SAI):</b> Giá trị <code>2</code> bỏ quên hai trạng thái giữ/cắt độc lập của exon tùy chọn <code>E₄</code>.</li></ul>'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'gen',
          topicId: 212,
          subExam: 4,
          sourceTag: 'Chuyên ĐHSP & IJSO',
          promptHtml: '<p>Ở loài ốc nước ngọt <i>Limnaea peregra</i>, chiều xoắn vỏ ốc do một cặp alen nằm trên NST thường trong nhân quy định (<code>D</code> quy định xoắn phải trội hoàn toàn so với <code>d</code> quy định xoắn trái) nhưng tuân theo <b>hiệu ứng dòng mẹ (<i>maternal effect</i>)</b>: kiểu hình chiều xoắn vỏ của cá thể con không do kiểu gen của chính nó quyết định mà do <b>kiểu gen nhân của ốc mẹ</b> định hướng sẵn trục thoi phân cắt trong bào tương trứng trước khi thụ tinh. Thực hiện phép lai <code>P: ♀ dd (vỏ xoắn trái) × ♂ DD (vỏ xoắn phải)</code> thu được đời <code>F₁</code>, sau đó cho các cá thể <code>F₁</code> tự thụ tinh thu được đời <code>F₂</code>. Tỉ lệ kiểu hình chiều xoắn vỏ ở <code>F₁</code> và <code>F₂</code> lần lượt là:</p>',
          options: [
            { key: 'A', html: '<code>F₁</code>: <code>100%</code> xoắn phải; <code>F₂</code>: <code>3</code> xoắn phải : <code>1</code> xoắn trái' },
            { key: 'B', html: '<code>F₁</code>: <code>100%</code> xoắn trái; <code>F₂</code>: <code>100%</code> xoắn trái' },
            { key: 'C', html: '<code>F₁</code>: <code>100%</code> xoắn trái; <code>F₂</code>: <code>100%</code> xoắn phải' },
            { key: 'D', html: '<code>F₁</code>: <code>100%</code> xoắn trái; <code>F₂</code>: <code>3</code> xoắn phải : <code>1</code> xoắn trái' }
          ],
          correctOption: 'C',
          explanationHtml: '<p><b>Bước 1: Truy vết sự lệch pha 1 thế hệ giữa Kiểu gen của con và Kiểu gen nhân của mẹ:</b> Trong hiệu ứng dòng mẹ (khác hẳn di truyền tế bào chất!), gen vẫn nằm trong nhân và phân ly đúng quy luật Mendel, nhưng kiểu hình của đời thứ <code>k</code> phản ánh kiểu gen nhân của mẹ ở đời <code>(k − 1)</code>:</p><div class="math-block">Mẹ P có KG (dd) ⟶ Trứng thiếu protein D ⟶ F₁ có KG 100% Dd nhưng KH <b>100% xoắn trái</b>!<br/>Mẹ F₁ có KG (Dd, có alen trội D) ⟶ Trứng tích sẵn protein D ⟶ F₂ (KG 1DD:2Dd:1dd) có KH <b>100% xoắn phải</b>!</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Giải theo quy luật trội lặn Mendel tức thời mà bỏ qua hoàn toàn hiệu ứng dòng mẹ (chỉ khi phép lai nghịch <code>♀ DD × ♂ dd</code> mới cho <code>F₁ 100%</code> phải, và ngay cả khi đó <code>F₂</code> vẫn <code>100%</code> phải chứ chưa phân ly <code>3 : 1</code>!).</li><li><b>Phương án B (SAI):</b> Nhầm lẫn hiệu ứng dòng mẹ (do gen nhân quy định) với <b>di truyền tế bào chất ngoài nhân</b> (<code>mtDNA</code>)! Nếu là gen tế bào chất thì mọi đời <code>F₁, F₂, F₃</code> đều xoắn trái mãi mãi theo mẹ <code>P</code>; nhưng ở đây gen <code>D</code> từ tinh trùng bố <code>P</code> đã đi vào nhân của <code>F₁ (Dd)</code> nên khi <code>F₁</code> làm mẹ tạo trứng sẽ tổng hợp protein <code>D</code> đổi toàn bộ <code>F₂</code> sang xoắn phải!</li><li><b>Phương án C (ĐÚNG):</b> Đời <code>F₁</code> phản ánh kiểu gen <code>dd</code> của mẹ <code>P</code> nên <code>100%</code> xoắn trái; đời <code>F₂</code> phản ánh kiểu gen dị hợp <code>Dd</code> của mẹ <code>F₁</code> nên đồng loạt <code>100%</code> xoắn phải (tỉ lệ phân ly kiểu hình <code>3 xoắn phải : 1 xoắn trái</code> bị trễ sang tận đời <code>F₃</code>!).</li><li><b>Phương án D (SAI):</b> Nhớ đúng <code>F₁</code> xoắn trái nhưng lại cho phân ly <code>3 : 1</code> sớm một thế hệ ngay ở <code>F₂</code> (quên rằng toàn bộ trứng sinh ra <code>F₂</code> đều do các bà mẹ <code>F₁</code> có cùng kiểu gen <code>Dd</code> đẻ ra).</li></ul>'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'plant',
          topicId: 213,
          subExam: 1,
          sourceTag: 'IJSO Plant Biochemistry',
          promptHtml: '<p>Trong tế bào nốt sần rễ cây đậu tương có mặt một nghịch lý hóa sinh nổi tiếng: phức hệ enzyme <i>nitrogenase</i> của vi khuẩn cộng sinh <i>Bradyrhizobium</i> cực kỳ nhạy cảm và bị <b>bất hoạt không thuận nghịch ngay khi tiếp xúc với phân tử <code>O₂</code> tự do</b>, nhưng bản thân vi khuẩn lại bắt buộc phải <b>hô hấp hiếu khí cần lượng lớn <code>O₂</code></b> để kịp tổng hợp <code>16 ATP</code> cho mỗi phân tử <code>N₂</code> được khử. Nốt sần họ Đậu hóa giải nghịch lý này nhờ sắc tố protein chuyên biệt nào?</p>',
          options: [
            { key: 'A', html: '<b>Leghemoglobin</b> (có màu hồng đỏ trong nốt sần hoạt động, gắn chặt giữ nồng độ <code>O₂</code> tự do cực thấp quanh <i>nitrogenase</i> nhưng vẫn chuyển giao thông lượng <code>O₂</code> tốc độ cao tới màng hô hấp vi khuẩn).' },
            { key: 'B', html: 'Diệp lục tố <i>a</i> (quang phân ly nước ngay trong nốt sần dưới đất để cấp <code>ATP</code> mà không cần hô hấp).' },
            { key: 'C', html: 'Phytochrome <code>Pfr</code> (hấp thụ ánh sáng đỏ xa mở cổng vận chuyển <code>NO₃⁻</code> thay cho cố định <code>N₂</code>).' },
            { key: 'D', html: 'Hemocyanin chứa ion đồng <code>Cu²⁺</code> màu xanh lam tiết ra từ mạch gỗ bao bọc kín vi khuẩn ngăn <code>100% O₂</code>.' }
          ],
          correctOption: 'A',
          explanationHtml: '<p><b>Bước 1: Phân tích cơ chế "đệm oxy thông lượng cao – phân áp tự do thấp" trong nốt sần họ Đậu:</b> Khi bổ đôi một nốt sần đậu tương đang cố định đạm mạnh, phần ruột nốt sần luôn có màu <b>đỏ hồng tươi</b> giống mô cơ động vật. Đó chính là protein <b>Leghemoglobin</b> (phần mạch globin do gen cây đậu mã hóa, nhân heme chứa <code>Fe²⁺</code> có sự phối hợp sinh tổng hợp với vi khuẩn) có ái lực gắn <code>O₂</code> cực cao (<code>K<sub>d</sub> ≈ 10 nM</code>).</p><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (ĐÚNG):</b> Leghemoglobin hoạt động tương tự myoglobin ở cơ xương: nó bắt giữ gần như toàn bộ <code>O₂</code> hòa tan làm nồng độ <code>O₂</code> tự do trong bào tương nốt sần hạ xuống mức hàng chục nanomol/L (hoàn toàn không làm hỏng tâm sắt–molypđen của <i>nitrogenase</i>), đồng thời tạo dòng khuếch tán thuận lợi mang <code>O₂</code> dạng gắn kết giao trực tiếp cho chuỗi truyền điện tử ái lực cao của thể giả khuẩn (<i>bacteroid</i>) sản xuất <code>ATP</code>!</li><li><b>Phương án B (SAI):</b> Nốt sần rễ nằm sâu trong đất tối không có lục lạp và tuyệt đối không quang phân ly nước (nếu sinh <code>O₂</code> quang hợp sẽ lập tức phá hủy <i>nitrogenase</i>!).</li><li><b>Phương án C (SAI):</b> Phytochrome là sắc tố cảm nhận quang chu kỳ và sự nảy mầm/vươn lóng, không phải chất mang oxy hô hấp trong nốt sần.</li><li><b>Phương án D (SAI):</b> Hemocyanin chỉ có ở máu một số thân mềm và chân khớp; hơn nữa nếu ngăn tuyệt đối <code>100% O₂</code> không cho tới chuỗi hô hấp thì <i>Rhizobium</i> sẽ thiếu hụt nghiêm trọng <code>ATP</code> và ngừng cố định đạm.</li></ul>'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'mol',
          topicId: 210,
          subExam: 1,
          sourceTag: 'Chuyên PTNK & Chuyên KHTN',
          promptHtml: '<p>Xét sự di truyền ở cây cà chua tứ bội hữu thụ <code>4n</code> (<code>A</code> quy định quả đỏ trội hoàn toàn so với <code>a</code> quy định quả vàng; quá trình giảm phân bình thường chỉ tạo các giao tử lưỡng bội <code>2n</code> theo quy tắc 6 cạnh tứ diện đều) và đột biến chuyển đoạn sáp nhập tâm Robertsonian ở người. Xác định tính Đúng/Sai của mỗi nhận định sau:</p>',
          statements: [
            { html: 'Cây cà chua tứ bội có kiểu gen <code>AAaa</code> khi giảm phân bình thường cho <code>3</code> loại giao tử lưỡng bội với tỉ lệ <code>1 AA : 4 Aa : 1 aa</code>.', isTrue: true },
            { html: 'Đem cây cà chua quả đỏ tứ bội <code>AAaa</code> lai phân tích với cây quả vàng <code>aaaa</code> sẽ thu được đời con có tỉ lệ kiểu hình <code>3 cây quả đỏ : 1 cây quả vàng</code>.', isTrue: false },
            { html: 'Cho phép lai giữa hai cây cà chua tứ bội <code>P: AAaa × Aaaa</code>, theo lý thuyết tỉ lệ cây con cho quả màu vàng (<code>aaaa</code>) ở <code>F₁</code> chiếm <code>1/12</code>.', isTrue: true },
            { html: 'Ở người (<code>2n = 46</code>), một người lành mang chuyển đoạn Robertsonian cân bằng <code>rob(14;21)</code> chỉ có <code>45</code> chiếc NST trong tế bào sinh dưỡng nhưng vẫn có kiểu hình bình thường và có nguy cơ tạo giao tử dẫn đến con mắc hội chứng Down chuyển đoạn.', isTrue: true }
          ],
          explanationHtml: '<p><b>Bước 1: Cơ chế giảm phân tứ bội <code>4n ⟶ 2n</code> (sơ đồ tứ diện / tổ hợp <code>C²₄ = 6</code>) &amp; Sáp nhập tâm mút Robertsonian:</b> Từ <code>4</code> alen <code>{A₁, A₂, a₁, a₂}</code> của kiểu gen <code>AAaa</code>, chọn ngẫu nhiên <code>2</code> alen đi vào một giao tử <code>2n</code> có <code>C²₄ = 6</code> cách đồng khả năng: <code>C²₂ = 1 AA</code>, <code>2 × 2 = 4 Aa</code>, <code>C²₂ = 1 aa</code>. Tương tự kiểu gen <code>Aaaa</code> (<code>{A, a₁, a₂, a₃}</code>) cho <code>3 Aa : 3 aa = 1/2 Aa : 1/2 aa</code>.</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Kiểu gen <code>AAaa</code> tạo đúng <code>' + FE('1', '6') + ' AA : ' + FE('4', '6') + ' Aa : ' + FE('1', '6') + ' aa</code> (rút gọn tỉ lệ <code>1 AA : 4 Aa : 1 aa</code>).</li><li><b>b) [SAI]:</b> Trong phép lai phân tích <code>AAaa × aaaa</code>, cây <code>aaaa</code> chỉ cho giao tử <code>aa</code>, còn cây <code>AAaa</code> chỉ cho <code>' + FE('1', '6') + '</code> giao tử lặn <code>aa</code> ⇒ đời con có <code>' + FE('1', '6') + ' aaaa</code> (quả vàng) và <code>' + FE('5', '6') + '</code> quả đỏ, tức tỉ lệ kiểu hình phải là <b><code>5 quả đỏ : 1 quả vàng</code></b> chứ không phải <code>3 : 1</code>!</li><li><b>c) [ĐÚNG]:</b> Cây <code>AAaa</code> tạo <code>' + FE('1', '6') + '</code> giao tử <code>aa</code>; cây <code>Aaaa</code> tạo <code>' + FE('3', '6') + ' = ' + FE('1', '2') + '</code> giao tử <code>aa</code> ⇒ xác suất tổ hợp cây quả vàng <code>aaaa</code> ở <code>F₁</code> là <code>' + FE('1', '6') + ' × ' + FE('1', '2') + ' = ' + FE('1', '12') + '</code>.</li><li><b>d) [ĐÚNG]:</b> Sáp nhập hai nhánh dài của <code>1</code> NST tâm mút số <code>14</code> và <code>1</code> NST tâm mút số <code>21</code> tạo thành <code>1</code> NST lớn <code>rob(14;21)</code> (mảnh nhánh ngắn nhỏ chỉ chứa cụm gen rARN dư thừa bị tiêu biến không gây hại), làm tổng số NST giảm còn <code>45</code> chiếc ở người lành mang gen; khi giảm phân, sự phân ly liền kề tạo giao tử mang đồng thời cả <code>rob(14;21)</code> lẫn chiếc NST <code>21</code> tự do, thụ tinh với giao tử bình thường tạo hợp tử <code>46</code> NST mang <code>3</code> bản sao nhánh dài NST <code>21</code> (Down chuyển đoạn di truyền được!).</li></ul>'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'anim',
          topicId: 214,
          subExam: 2,
          sourceTag: 'IJSO Human Physiology',
          promptHtml: '<p>Khảo sát thông khí phổi ở hai người có cùng lưu lượng thông khí phút tổng cộng <code>V<sub>E</sub> = f × TV = 6000 mL/phút</code> và cùng thể tích khoảng chết giải phẫu <code>V<sub>D</sub> = 150 mL</code>: <b>Người M</b> thở sâu nhịp độ chuẩn (<code>f₁ = 12 nhịp/phút, TV₁ = 500 mL</code>) và <b>Người N</b> thở nông gấp (<code>f₂ = 30 nhịp/phút, TV₂ = 200 mL</code>). Xác định tính Đúng/Sai của mỗi nhận định sinh lý – miễn dịch sau:</p>',
          statements: [
            { html: 'Vì cả Người M và Người N đều hít vào tổng cộng <code>6000 mL</code> không khí mỗi phút nên lưu lượng khí tươi thực sự đi vào tới các phế nang để trao đổi khí với máu mỗi phút của hai người hoàn toàn bằng nhau.', isTrue: false },
            { html: 'Lưu lượng thông khí phế nang thực của Người M đạt <code>4.2 L/phút</code>, lớn gấp <code>2.8</code> lần so với Người N (chỉ đạt <code>1.5 L/phút</code>).', isTrue: true },
            { html: 'Nếu đo hô hấp ký cho Người M ghi nhận thể tích khí dự trữ hít vào <code>IRV = 3000 mL</code>, khí dự trữ thở ra <code>ERV = 1100 mL</code> và khí cặn <code>RV = 1200 mL</code>, thì dung tích sống (<code>VC</code>) của Người M bằng <code>4.6 L</code>.', isTrue: true },
            { html: 'Đối với một virus đường hô hấp có hệ số lây nhiễm cơ bản <code>R₀ = 4.0</code>, nếu vắc-xin có hiệu lực bảo vệ thực tế <code>E = 80%</code> thì cần tiêm chủng tối thiểu cho <code>93.75%</code> dân số để đạt ngưỡng miễn dịch cộng đồng.', isTrue: true }
          ],
          explanationHtml: '<p><b>Bước 1: Cơ chế khoảng chết giải phẫu <code>V<sub>A</sub> = f × (TV − V<sub>D</sub>)</code>, dung tích sống <code>VC</code> &amp; Ngưỡng miễn dịch cộng đồng:</b> Trong mỗi nhịp hít vào <code>TV</code>, phần khí cuối cùng <code>V<sub>D</sub> = 150 mL</code> nằm lại trên cây khí – phế quản dẫn khí không tới được màng phế nang – mao mạch, nên chỉ có phần <code>(TV − V<sub>D</sub>)</code> tham gia đổi mới khí phế nang. Dung tích sống <code>VC = TV + IRV + ERV</code> (không bao gồm khí cặn <code>RV</code> luôn ở lại chống xẹp phổi).</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [SAI]:</b> Người thở nông gấp bị mất <code>30 × 150 = 4500 mL/phút</code> cho việc thông khí vô ích ở khoảng chết (so với chỉ mất <code>12 × 150 = 1800 mL/phút</code> khi thở sâu), khiến thông khí phế nang thực của Người N thấp hơn rất nhiều so với Người M và dễ dẫn đến ứ <code>CO₂</code> máu!</li><li><b>b) [ĐÚNG]:</b> Tính chính xác: <code>V<sub>A</sub>(M) = 12 × (500 − 150) = 12 × 350 = 4200 mL/phút = 4.2 L/phút</code>; <code>V<sub>A</sub>(N) = 30 × (200 − 150) = 30 × 50 = 1500 mL/phút = 1.5 L/phút</code>; tỉ số <code>4.2 ÷ 1.5 = 2.8</code> lần.</li><li><b>c) [ĐÚNG]:</b> Dung tích sống là thể tích khí thở ra tối đa sau khi đã hít vào gắng sức tối đa: <code>VC = TV + IRV + ERV = 500 + 3000 + 1100 = 4600 mL = 4.6 L</code> (nếu cộng cả <code>RV = 1200 mL</code> sẽ thành tổng dung tích phổi <code>TLC = 5.8 L</code> chứ không phải <code>VC</code>!).</li><li><b>d) [ĐÚNG]:</b> Tỉ lệ dân số cần miễn dịch hoàn toàn là <code>p<sub>c</sub> = 1 − ' + FE('1', 'R₀') + ' = 1 − ' + FE('1', '4.0') + ' = 0.75 (75%)</code>; hiệu chỉnh hiệu lực vắc-xin <code>E = 0.80</code> cho tỉ lệ cần tiêm chủng tối thiểu là <code>p<sub>v</sub> = ' + FE('0.75', '0.80') + ' = 0.9375 = 93.75%</code>.</li></ul>'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'mol',
          topicId: 209,
          subExam: 4,
          sourceTag: 'Chuyên Sinh Quốc Gia THCS',
          unit: 's',
          acceptedAnswers: ['25.8', '25,8', '25.80', '25,80'],
          tolerance: { value: 25.8, relTol: 0.005, absTol: 0.05 },
          placeholder: 'Nhập tổng thời gian trượt hết pôlixôm (s)...',
          promptHtml: '<p>Trên một phân tử mARN của vi khuẩn có vùng mã hóa dài <code>L = 3672 Å</code> (biết mỗi ribônuclêôtit dài <code>3.4 Å</code>, chiều dài vùng mã hóa tính từ đầu bộ ba mở đầu tới hết bộ ba kết thúc), có một phức hợp pôlixôm gồm <code>4</code> ribôxôm trượt nối đuôi nhau dịch mã với tốc độ đều <code>v = 15 bộ ba/giây</code> và khoảng cách đều giữa hai ribôxôm kế tiếp nhau là <code>ΔL = 91.8 Å</code>. Tính tổng thời gian (theo giây <code>s</code>) kể từ thời điểm ribôxôm thứ nhất bắt đầu chạm vào bộ ba mở đầu cho tới khi ribôxôm thứ <code>4</code> vừa trượt hết bộ ba kết thúc.</p>',
          explanationHtml: '<p><b>Bước 1: Quy đổi chiều dài vùng mã hóa L, khoảng cách ΔL và tốc độ trượt v về cùng hệ đơn vị:</b> Có thể quy đồng nhất theo <code>Å</code> hoặc theo <code>bộ ba</code> (<code>1 bộ ba = 3 × 3.4 = 10.2 Å</code>): tổng số bộ ba vùng mã hóa là <code>K = ' + FE('3672', '10.2') + ' = 360 bộ ba</code> (<code>1080 ribônu</code>); khoảng cách giữa hai ribôxôm liên tiếp là <code>ΔK = ' + FE('91.8', '10.2') + ' = 9 bộ ba</code>; vận tốc trượt <code>v = 15 bộ ba/s</code> (hay <code>15 × 10.2 = 153.0 Å/s</code>).</p><p><b>Bước 2: Thiết lập công thức tổng thời gian trượt của đoàn k = 4 ribôxôm nối đuôi đều:</b> Giữa ribôxôm thứ <code>1</code> và ribôxôm cuối cùng thứ <code>4</code> có đúng <code>(k − 1) = 3</code> khoảng cách <code>ΔL</code>, nên tổng quãng đường tương đương từ lúc ribôxôm 1 vào tới lúc ribôxôm 4 ra là <code>S = L + (k − 1) × ΔL</code>:</p><div class="math-block">T = t₁ + (k − 1) × Δt = ' + FE('L', 'v<sub>Å</sub>') + ' + ' + FE('(4 − 1) × ΔL', 'v<sub>Å</sub>') + '</div><p><b>Bước 3: Thay số tính thời gian trượt chính xác:</b></p><div class="math-block">t₁ = ' + FE('360 bộ ba', '15 bộ ba/s') + ' = 24.0 s &nbsp;;&nbsp; (4 − 1) × Δt = ' + FE('3 × 9 bộ ba', '15 bộ ba/s') + ' = ' + FE('27', '15') + ' = 1.8 s</div><div class="math-block">T = 24.0 + 1.8 = <b>25.8 s</b></div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm tra trực tiếp theo đơn vị Angstrom: <code>[3672 + 3 × 91.8] ÷ 153.0 = [3672 + 275.4] ÷ 153.0 = 3947.4 ÷ 153.0 = 25.8 s</code> (khớp tuyệt đối!). <i>Bẫy cần tránh:</i> Bẫy số 1 ở đề thi Chuyên là nhân với <code>4</code> khoảng cách thay vì <code>(4 − 1) = 3</code> khoảng cách giữa <code>4</code> ribôxôm (ra đáp số sai <code>26.4 s</code>)!</p>'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'gen',
          topicId: 211,
          subExam: 1,
          sourceTag: 'Chuyên Hà Nội – Amsterdam',
          unit: '%',
          acceptedAnswers: ['31.25', '31,25', '31.250', '31,250'],
          tolerance: { value: 31.25, relTol: 0.005, absTol: 0.05 },
          placeholder: 'Nhập tỉ lệ % cá thể trội đúng 3 tính trạng...',
          promptHtml: '<p>Xét <code>4</code> cặp gen <code>(A, a)</code>, <code>(B, b)</code>, <code>(D, d)</code> và <code>(E, e)</code> phân ly độc lập trên <code>4</code> cặp nhiễm sắc thể thường, mỗi gen quy định một tính trạng và alen trội là trội hoàn toàn. Thực hiện phép lai <code>P: AaBbDdee × aabbDdEe</code>. Theo lý thuyết, ở đời con <code>F₁</code> loại cá thể mang kiểu hình <b>trội về đúng <code>3</code> trong <code>4</code> tính trạng</b> (và lặn ở tính trạng còn lại) chiếm tỉ lệ bao nhiêu phần trăm (<code>%</code>)?</p>',
          explanationHtml: '<p><b>Bước 1: Tách thành 4 phép lai đơn độc lập và xác định tỉ lệ kiểu hình (Trội : Lặn) ở từng lôcut:</b><br/>• Cặp 1 (<code>Aa × aa</code>): <code>' + FE('1', '2') + ' A−</code> (trội) : <code>' + FE('1', '2') + ' aa</code> (lặn)<br/>• Cặp 2 (<code>Bb × bb</code>): <code>' + FE('1', '2') + ' B−</code> (trội) : <code>' + FE('1', '2') + ' bb</code> (lặn)<br/>• Cặp 3 (<code>Dd × Dd</code>): <code>' + FE('3', '4') + ' D−</code> (trội) : <code>' + FE('1', '4') + ' dd</code> (lặn)<br/>• Cặp 4 (<code>ee × Ee</code>): <code>' + FE('1', '2') + ' E−</code> (trội) : <code>' + FE('1', '2') + ' ee</code> (lặn).</p><p><b>Bước 2: Liệt kê đủ 4 trường hợp xung khắc có đúng 3 tính trạng trội và 1 tính trạng lặn:</b> Chia theo vị trí tính trạng duy nhất mang kiểu hình lặn (cặp 1, cặp 2, cặp 3 hoặc cặp 4):</p><div class="math-block">TH1 (aaB−D−E−) = ' + FE('1', '2') + ' × ' + FE('1', '2') + ' × ' + FE('3', '4') + ' × ' + FE('1', '2') + ' = ' + FE('3', '32') + ' &nbsp;;&nbsp; TH2 (A−bbD−E−) = ' + FE('1', '2') + ' × ' + FE('1', '2') + ' × ' + FE('3', '4') + ' × ' + FE('1', '2') + ' = ' + FE('3', '32') + '</div><div class="math-block">TH3 (A−B−ddE−) = ' + FE('1', '2') + ' × ' + FE('1', '2') + ' × ' + FE('1', '4') + ' × ' + FE('1', '2') + ' = ' + FE('1', '32') + ' &nbsp;;&nbsp; TH4 (A−B−D−ee) = ' + FE('1', '2') + ' × ' + FE('1', '2') + ' × ' + FE('3', '4') + ' × ' + FE('1', '2') + ' = ' + FE('3', '32') + '</div><p><b>Bước 3: Cộng 4 biến cố xung khắc và quy đổi ra phần trăm:</b></p><div class="math-block">P = ' + FE('3 + 3 + 1 + 3', '32') + ' = ' + FE('10', '32') + ' = ' + FE('5', '16') + ' = <b>31.25%</b></div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Ba cặp <code>(1, 2, 4)</code> đối xứng đồng nhất <code>(1/2 : 1/2)</code> còn riêng cặp <code>3</code> bất đối xứng <code>(3/4 : 1/4)</code>! <i>Bẫy cần tránh:</i> Không áp dụng bừa công thức tổ hợp <code>C³₄ × ...</code> như khi cả 4 cặp giống hệt nhau (sẽ tính nhầm TH3 thành <code>3/32</code> thay vì <code>1/32</code> dẫn tới kết quả sai <code>12/32 = 37.5%</code>!).</p>'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'eco',
          topicId: 215,
          subExam: 3,
          sourceTag: 'IJSO Bioenergetics & Ecology',
          unit: '%',
          acceptedAnswers: ['30', '30.0', '30,0'],
          tolerance: { value: 30, relTol: 0.005, absTol: 0.1 },
          placeholder: 'Nhập hiệu suất sinh trưởng tinh NPE (%)...',
          promptHtml: '<p>Theo dõi ngân sách phân bổ dòng năng lượng của một quần thể sâu tơ ăn lá cải trong suốt một lứa phát triển: tổng năng lượng thức ăn sâu ăn vào là <code>I = 400 kJ</code>, năng lượng không tiêu hóa được thải ra ngoài qua phân là <code>F = 240 kJ</code>, năng lượng tiêu hao cho hoạt động hô hấp tế bào là <code>R = 112 kJ</code>, và phần còn lại được tích lũy thành sinh khối tăng trưởng mới <code>P</code>. Tính <b>hiệu suất sinh trưởng tinh</b> (<i>Net Production Efficiency</i>, <code>NPE = P / A × 100%</code>, với <code>A</code> là năng lượng thực sự được đồng hóa qua thành ruột) theo đơn vị <code>%</code>.</p>',
          explanationHtml: '<p><b>Bước 1: Tính năng lượng đồng hóa thực tế A qua ống tiêu hóa:</b> Phần cellulose và lignin thải qua phân <code>F = 240 kJ</code> chưa từng đi vào nội môi tế bào sâu, nên năng lượng thực sự đồng hóa là:</p><div class="math-block">A = I − F = 400 − 240 = 160 kJ</div><p><b>Bước 2: Tính sản lượng thứ cấp tích lũy thành sinh khối mới P:</b> Từ nguồn năng lượng đồng hóa <code>A</code>, trừ đi chi phí hô hấp duy trì <code>R = 112 kJ</code>:</p><div class="math-block">P = A − R = 160 − 112 = 48 kJ</div><p><b>Bước 3: Tính hiệu suất sinh trưởng tinh NPE theo định nghĩa sinh thái học:</b></p><div class="math-block">NPE = ' + FE('P', 'A') + ' × 100% = ' + FE('48 kJ', '160 kJ') + ' × 100% = <b>30%</b></div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Động vật biến nhiệt như côn trùng không tốn năng lượng sưởi ấm cơ thể nên có <code>NPE</code> cao (<code>~30%–40%</code>), trái ngược với chim và thú hằng nhiệt (<code>NPE</code> chỉ <code>~1%–3%</code>). <i>Bẫy cần tránh:</i> Phân biệt rõ hiệu suất sinh trưởng tinh <code>NPE = P / A = 48 / 160 = 30%</code> với hiệu suất sản xuất gộp <code>P / I = 48 / 400 = 12%</code> và hiệu suất đồng hóa <code>A / I = 160 / 400 = 40%</code> (kiểm tra tích <code>40% × 30% = 12%</code> khớp tuyệt đối!).</p>'
        }
      ]
    },

    /* ----------------------------------------------------------------------
       BỘ ĐỀ CẤP 2B MỚI (v6.0 — LỚP 8–9 CHUYÊN & SJBO): SONG NHỊ BỘI, CMS & THỦY CANH
       ---------------------------------------------------------------------- */
    {
      id: 'bio_exam_v60_l2b',
      _v60Order: 202,
      level: 2,
      sourceBadge: 'SJBO Singapore & Chuyên Hà Nội – Amsterdam',
      title: 'Đề Thi Tuyển Chọn Cấp 2B (v6.0): Song Nhị Bội Hữu Thụ, Bất Thụ Đực CMS, Thủy Canh Hoagland & Diễn Thế',
      subtitle: 'Cơ chế hữu thụ cải lai Karpechenko, xác suất có điều kiện Mendel 2 tính trạng, diễn thế sinh thái NEP, hệ thống 3 dòng ngô lai CMS, dinh dưỡng khoáng Liebig, pha dung dịch Hoagland, phân ly lục lạp và vắc-xin.',
      description: 'Đề chuyên sâu theo phong cách Singapore Junior Biology Olympiad (SJBO) & Chuyên Sinh: tích hợp di truyền tế bào chất, hóa sinh dinh dưỡng thực vật và dịch tễ học định lượng.',
      durationMinutes: 60,
      questions: [
        {
          type: 'mcq',
          points: 1.0,
          domain: 'mol',
          topicId: 210,
          subExam: 3,
          sourceTag: 'SJBO & Chuyên KHTN',
          promptHtml: '<p>Trong thí nghiệm kinh điển của G. D. Karpechenko, lai xa giữa loài cải củ (<i>Raphanus sativus</i>, <code>2n<sub>R</sub> = 18</code>) với loài cải bắp (<i>Brassica oleracea</i>, <code>2n<sub>B</sub> = 18</code>) thu được cây lai xa <code>F₁</code> có <code>18</code> NST (<code>9R + 9B</code>) sinh trưởng khỏe nhưng <b>bất thụ hoàn toàn</b>. Tuy nhiên, khi đa bội hóa cây lai <code>F₁</code> bằng colchicine tạo ra thể <b>song nhị bội (dị tứ bội <code>2n<sub>R</sub> + 2n<sub>B</sub> = 36</code> NST)</b> thì cây mới lại <b>hữu thụ bình thường</b> và hình thành loài mới. Nguyên nhân tế bào học trực tiếp giải thích sự phục hồi tính hữu thụ này là:</p>',
          options: [
            { key: 'A', html: 'Ở cây lai <code>F₁</code> số lượng <code>18</code> NST là số lẻ nên không chia đôi được, còn <code>36</code> NST là số chẵn nên chia đôi được.' },
            { key: 'B', html: 'Colchicine làm biến đổi cấu trúc trình tự ADN của <code>9</code> NST cải củ thành giống hệt <code>9</code> NST cải bắp để chúng bắt cặp với nhau.' },
            { key: 'C', html: 'Ở cây lai <code>F₁ (9R + 9B)</code> các NST của hai loài không tương đồng nên không tiếp hợp thành cặp ở kỳ đầu giảm phân I; sau đa bội hóa (<code>18R + 18B</code>), mỗi chiếc NST đều có đúng <code>1</code> chiếc tương đồng cùng loài để tiếp hợp thành <code>18</code> cặp lưỡng trị và phân ly cân bằng tạo giao tử <code>(9R + 9B)</code>.' },
            { key: 'D', html: 'Cây song nhị bội ngừng hoàn toàn quá trình giảm phân và chuyển sang tạo hạt vô tính không cần thụ tinh.' }
          ],
          correctOption: 'C',
          explanationHtml: '<p><b>Bước 1: Điều kiện tiên quyết để giảm phân I phân ly chính xác là sự tiếp hợp của các cặp NST tương đồng:</b> Tuy cả cải củ và cải bắp tình cờ đều có <code>2n = 18 (n = 9)</code>, nhưng <code>9</code> NST đơn bội của cải củ (<code>9R</code>) khác biệt hoàn toàn về cấu trúc và lôcut gen so với <code>9</code> NST đơn bội của cải bắp (<code>9B</code>).</p><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Con số <code>18 = 9 + 9</code> bản thân đã là một số chẵn! Cây lai <code>F₁</code> bất thụ không phải vì tổng số NST lẻ mà vì <code>18</code> chiếc đó gồm <code>9</code> chiếc củ + <code>9</code> chiếc bắp đứng đơn độc không có cặp tương đồng.</li><li><b>Phương án B (SAI):</b> Colchicine chỉ gắn vào tiểu đơn vị <i>tubulin</i> ngăn hình thành vi ống thoi phân bào để giữ toàn bộ NST nhân đôi ở lại trong một nhân, hoàn toàn không biến đổi trình tự ADN của loài này thành loài kia.</li><li><b>Phương án C (ĐÚNG):</b> Khi nhân đôi bộ NST đơn bội kép <code>(9R + 9B)</code> lên thành thể song nhị bội <code>(18R + 18B = 36 NST)</code>, bộ NST lúc này gồm đủ <code>9</code> cặp tương đồng của cải củ và <code>9</code> cặp tương đồng của cải bắp (tổng <code>18</code> cặp lưỡng trị hoàn chỉnh), nhờ đó tiếp hợp và phân ly đều đặn qua giảm phân tạo <code>100%</code> giao tử cân bằng <code>(9R + 9B)</code> hữu thụ!</li><li><b>Phương án D (SAI):</b> Loài <i>Raphanobrassica</i> giảm phân hữu tính và thụ phấn tạo hợp tử bình thường chứ không phải trinh sản vô tính.</li></ul>'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'gen',
          topicId: 211,
          subExam: 3,
          sourceTag: 'Chuyên Hà Nội – Amsterdam',
          promptHtml: '<p>Ở đậu Hà Lan, alen <code>A</code> quy định hạt vàng trội hoàn toàn so với alen <code>a</code> quy định hạt xanh; alen <code>B</code> quy định vỏ hạt trơn trội hoàn toàn so với alen <code>b</code> quy định vỏ hạt nhăn; hai cặp gen nằm trên hai cặp NST thường khác nhau. Cho hai cây đậu hạt vàng, vỏ trơn dị hợp tử hai cặp gen giao phấn với nhau (<code>P: AaBb × AaBb</code>) thu được các hạt <code>F₁</code>. Lấy ngẫu nhiên <code>1</code> hạt có kiểu hình <b>hạt vàng, vỏ nhăn</b> ở <code>F₁</code>; xác suất để hạt được chọn đó có kiểu gen <b>không thuần chủng</b> là:</p>',
          options: [
            { key: 'A', html: '<code>1/8</code>' },
            { key: 'B', html: '<code>2/3</code>' },
            { key: 'C', html: '<code>1/3</code>' },
            { key: 'D', html: '<code>1/2</code>' }
          ],
          correctOption: 'B',
          explanationHtml: '<p><b>Bước 1: Thu hẹp không gian mẫu có điều kiện về tập con các hạt vàng, vỏ nhăn (<code>A−bb</code>) ở <code>F₁</code>:</b> Trong <code>16</code> tổ hợp của phép lai <code>AaBb × AaBb</code>, tập con hạt vàng, vỏ nhăn có công thức kiểu hình <code>A−bb</code> chiếm tổng tỉ lệ <code>' + FE('3', '4') + ' × ' + FE('1', '4') + ' = ' + FE('3', '16') + '</code>, bao gồm đúng hai loại kiểu gen:</p><div class="math-block">Nhóm hạt vàng, nhăn (3/16): &nbsp;' + FE('1', '16') + ' AAbb (thuần chủng) &nbsp;:&nbsp; ' + FE('2', '16') + ' Aabb (dị hợp không thuần chủng)</div><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Giá trị <code>' + FE('2', '16') + ' = ' + FE('1', '8') + '</code> là xác suất tiên nghiệm để chọn ngẫu nhiên 1 hạt từ <b>toàn bộ 4 loại kiểu hình của cả quần thể <code>F₁</code></b> mà trúng hạt <code>Aabb</code>; ở đây ta đã biết chắc chắn hạt được lấy thuộc nhóm vàng, nhăn (<code>3/16</code>) nên phải chia cho không gian mẫu điều kiện <code>3/16</code>!</li><li><b>Phương án B (ĐÚNG):</b> Áp dụng công thức xác suất có điều kiện Bayes: <code>P(Aabb | A−bb) = ' + FE('2/16', '3/16') + ' = ' + FE('2', '3') + '</code>.</li><li><b>Phương án C (SAI):</b> Giá trị <code>' + FE('1', '3') + '</code> là xác suất để hạt vàng, nhăn được chọn mang kiểu gen <b>thuần chủng (<code>AAbb</code>)</b>, ngược với yêu cầu tìm hạt không thuần chủng của đề bài.</li><li><b>Phương án D (SAI):</b> Ngộ nhận hai kiểu gen <code>AAbb</code> và <code>Aabb</code> có tần số bằng nhau <code>1 : 1</code> (bỏ quên hệ số tổ hợp <code>2 Aa : 1 AA</code>).</li></ul>'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'eco',
          topicId: 215,
          subExam: 4,
          sourceTag: 'SJBO Ecosystem Dynamics',
          promptHtml: '<p>Theo dõi diễn thế sinh thái nguyên sinh khởi đầu từ bãi nham thạch núi lửa nguội trơ trụi trải qua giai đoạn trảng cỏ – cây bụi trung gian tiến tới giai đoạn <b>rừng già nguyên sinh đỉnh cực (<i>climax community</i>)</b> ổn định lâu dài. Gọi <code>GPP</code> là năng suất sơ cấp thô của thực vật và <code>R<sub>hệ</sub></code> là tổng năng lượng hô hấp của toàn bộ quần xã (gồm cả thực vật tự dưỡng, động vật tiêu thụ và vi sinh vật phân giải); năng suất hệ sinh thái ròng là <code>NEP = GPP − R<sub>hệ</sub></code>. Quy luật biến đổi đúng theo thời gian diễn thế là:</p>',
          options: [
            { key: 'A', html: 'Ở rừng già đỉnh cực, <code>R<sub>hệ</sub></code> giảm về gần bằng <code>0</code> nên <code>NEP</code> đạt cực đại bằng đúng <code>GPP</code>.' },
            { key: 'B', html: 'Trong suốt mọi giai đoạn diễn thế, <code>GPP</code> luôn nhỏ hơn <code>R<sub>hệ</sub></code> (<code>NEP &lt; 0</code>) làm tổng sinh khối giảm dần.' },
            { key: 'C', html: 'Ở giai đoạn tiên phong ban đầu, tổng sinh khối tích lũy đã đạt mức cực đại rồi giảm dần khi chuyển sang rừng đỉnh cực.' },
            { key: 'D', html: 'Ở giai đoạn trẻ – trung gian đang tích lũy sinh khối mạnh có <code>GPP &gt; R<sub>hệ</sub></code> (<code>NEP &gt; 0</code>); khi đạt trạng thái rừng đỉnh cực ổn định, tổng sinh khối đạt cực đại nhưng chi phí hô hấp duy trì toàn hệ tăng lên xấp xỉ bằng tổng quang hợp (<code>GPP ≈ R<sub>hệ</sub></code>) nên <code>NEP</code> tiến dần về gần <code>0</code>.' }
          ],
          correctOption: 'D',
          explanationHtml: '<p><b>Bước 1: Phân biệt Tổng sinh khối đứng (Biomass <code>B</code>) với Tốc độ tích lũy sinh khối ròng toàn hệ (<code>NEP = dB/dt = GPP − R<sub>hệ</sub></code>):</b> Theo mô hình năng lượng diễn thế của Eugene Odum, tốc độ biến thiên tổng chất hữu cơ của toàn hệ sinh thái bằng hiệu số giữa tổng nguồn carbon cố định vào (<code>GPP</code>) và tổng carbon đốt cháy hô hấp của cả 3 nhóm sinh vật (<code>R<sub>hệ</sub> = R<sub>thực vật</sub> + R<sub>động vật</sub> + R<sub>phân giải</sub></code>).</p><p><b>Bước 2: Phân tích chi tiết cả 4 phương án A, B, C, D:</b></p><ul><li><b>Phương án A (SAI):</b> Rừng già đỉnh cực chứa khối lượng khổng lồ thân gỗ, rễ, động vật và thảm mục vi sinh vật nên tổng hô hấp duy trì <code>R<sub>hệ</sub></code> đạt mức <b>rất lớn</b> (xấp xỉ <code>GPP</code>) chứ hoàn toàn không giảm về <code>0</code>!</li><li><b>Phương án B (SAI):</b> Nếu <code>GPP &lt; R<sub>hệ</sub></code> suốt quá trình thì hệ sinh thái bị hao hụt hữu cơ liên tục và không bao giờ có thể xây dựng nên sinh khối rừng từ bãi đá trơ trụi.</li><li><b>Phương án C (SAI):</b> Giai đoạn tiên phong (địa y, rêu) có tổng sinh khối đứng thấp nhất; tổng sinh khối tăng dần theo đường cong chữ S và đạt cực đại ở rừng đỉnh cực.</li><li><b>Phương án D (ĐÚNG):</b> Ở các quần xã trẻ và trung gian, hệ gỗ chưa khổng lồ nên <code>GPP &gt; R<sub>hệ</sub></code> (tỉ số <code>GPP / R<sub>hệ</sub> &gt; 1, NEP &gt; 0</code>) giúp tích lũy thêm sinh khối và mùn đất hàng năm; khi đạt rừng đỉnh cực cân bằng động, hầu như toàn bộ năng lượng quang hợp <code>GPP</code> được dùng để bù đắp hô hấp duy trì khối sinh khối cực đại đó nên <code>GPP / R<sub>hệ</sub> ≈ 1</code> và <code>NEP ≈ 0</code>!</li></ul>'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'gen',
          topicId: 212,
          subExam: 1,
          sourceTag: 'Chuyên Sinh & Nông Học Lai Tạo',
          promptHtml: '<p>Trong công nghệ sản xuất hạt giống ngô lai <code>F₁</code> ưu thế lai cao bằng hệ thống <b>3 dòng dựa trên bất thụ đực tế bào chất (<code>CMS</code>)</b>: tế bào chất đột biến <code>S</code> gây bất thụ hạt phấn khi kiểu gen nhân đồng hợp lặn <code>rfrf</code>, nhưng cây hoàn toàn hữu thụ bình thường khi trong nhân có mặt ít nhất 1 alen trội phục hồi <code>Rf</code> (<code>Rfrf</code> hoặc <code>RfRf</code>); còn tế bào chất chuẩn <code>N</code> luôn cho hạt phấn hữu thụ với mọi kiểu gen nhân. Xác định tính Đúng/Sai của mỗi mệnh đề sau:</p>',
          statements: [
            { html: 'Trồng dòng mẹ bất thụ đực <code>♀ S(rfrf)</code> xen hàng với dòng bố cho phấn giúp loại bỏ hoàn toàn công đoạn rút cờ (khử đực thủ công) trên hàng vạn cây mẹ mà vẫn đảm bảo <code>100%</code> hạt thu trên cây mẹ là hạt lai khác dòng.', isTrue: true },
            { html: 'Để nhân giống duy trì dòng bất thụ đực <code>S(rfrf)</code> cho vụ sau, nhà chọn giống cho dòng mẹ <code>♀ S(rfrf)</code> nhận hạt phấn từ <b>dòng duy trì</b> có kiểu gen <code>♂ N(rfrf)</code>; toàn bộ hạt con thu được vẫn có kiểu gen <code>S(rfrf)</code> bất thụ đực.', isTrue: true },
            { html: 'Khi sản xuất hạt giống ngô lai thương phẩm bán cho nông dân trồng đại trà lấy bắp hạt (không trồng kèm dòng cho phấn nào khác), chỉ cần lấy hạt từ phép lai <code>♀ S(rfrf) × ♂ N(rfrf)</code> là ruộng ngô <code>F₁</code> của nông dân sẽ tự tung phấn kết hạt đạt năng suất cao.', isTrue: false },
            { html: 'Nếu nông dân giữ lại hạt từ ruộng ngô thương phẩm <code>F₁</code> có kiểu gen <code>S(Rfrf)</code> (được tạo ra nhờ dòng bố phục hồi <code>♂ N(RfRf)</code>) đem gieo tự thụ phấn ở vụ sau (<code>F₂</code>), thì trên ruộng <code>F₂</code> sẽ tái xuất hiện khoảng <code>25%</code> số cây bị bất thụ đực.', isTrue: true }
          ],
          explanationHtml: '<p><b>Bước 1: Cơ chế phối hợp Nhân – Tế bào chất của Hệ thống 3 dòng (Dòng A bất thụ <code>S(rfrf)</code> – Dòng B duy trì <code>N(rfrf)</code> – Dòng R phục hồi <code>N(RfRf)</code> hoặc <code>S(RfRf)</code>):</b> Hạt phấn hầu như chỉ đóng góp nhân đơn bội còn tế bào chất của hợp tử nhận <code>100%</code> từ noãn cây mẹ. Cây chỉ bị bất thụ đực khi hội đủ đồng thời <b>cả hai điều kiện</b>: tế bào chất là <code>S</code> <b>và</b> nhân là <code>rfrf</code>.</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Bông cờ của cây mẹ <code>S(rfrf)</code> không tạo được hạt phấn sống nên không thể tự thụ phấn; mọi hạt hình thành trên bắp của hàng mẹ đều bắt buộc nhận tinh tử từ hàng bố trồng xen, tiết kiệm chi phí khử cờ khổng lồ ở quy mô công nghiệp.</li><li><b>b) [ĐÚNG]:</b> Phép lai <code>♀ S(rfrf) × ♂ N(rfrf)</code> truyền tế bào chất <code>S</code> từ mẹ và tổ hợp nhân <code>rfrf</code> từ hai bên, tạo <code>100%</code> đời con <code>S(rfrf)</code> giữ nguyên đặc tính bất thụ đực (vì vậy <code>N(rfrf)</code> được gọi là dòng duy trì / <i>maintainer line</i>).</li><li><b>c) [SAI]:</b> Nếu bán hạt <code>S(rfrf)</code> cho nông dân trồng thuần trên cả cánh đồng để thu hoạch hạt ngô thì <code>100%</code> cây trên ruộng đều không có hạt phấn, bắp ngô sẽ trơ cùi không kết hạt! Để sản xuất hạt giống thương phẩm lấy hạt, bắt buộc phải dùng <b>dòng bố phục hồi hữu thụ <code>♂ N(RfRf)</code> (hoặc <code>S(RfRf)</code>)</b> thụ phấn cho <code>♀ S(rfrf)</code> để tạo <code>100%</code> hạt lai <code>F₁</code> mang kiểu gen <b><code>S(Rfrf)</code> hữu thụ bình thường</b>!</li><li><b>d) [ĐÚNG]:</b> Cây <code>F₁</code> có kiểu gen <code>S(Rfrf)</code> tự thụ phấn (<code>♀ S(Rfrf) × ♂ S(Rfrf)</code>) giữ nguyên tế bào chất <code>S</code> còn cặp gen nhân phân ly <code>1/4 RfRf : 2/4 Rfrf : 1/4 rfrf</code> ⇒ có đúng <code>1/4 = 25%</code> số cây <code>F₂</code> rơi vào tổ hợp <code>S(rfrf)</code> bị bất thụ đực (kèm theo giảm ưu thế lai)!</li></ul>'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'plant',
          topicId: 213,
          subExam: 4,
          sourceTag: 'SJBO Plant Mineral Nutrition',
          promptHtml: '<p>Khảo sát kỹ thuật trồng cây cà chua trong bể dung dịch thủy canh Hoagland chuẩn và nguyên lý bón phân cân đối theo định luật tối thiểu Liebig. Xác định tính Đúng/Sai của mỗi nhận định sau:</p>',
          statements: [
            { html: 'Hệ thống thủy canh bắt buộc phải sục khí <code>O₂</code> liên tục vào dung dịch ngâm rễ để duy trì hô hấp hiếu khí ở tế bào lông hút, cung cấp <code>ATP</code> cho bơm proton <code>H⁺-ATPase</code> và sự hấp thu chủ động các ion khoáng.', isTrue: true },
            { html: 'Khi cây thiếu hụt nguyên tố khoáng rất khó di động lại trong mạch rây như Canxi (<code>Ca²⁺</code>), triệu chứng vàng úa và chết mô luôn xuất hiện đầu tiên ở các <b>lá già nhất sát gốc</b> trong khi chồi đỉnh và lá non vẫn phát triển xanh tốt bình thường.', isTrue: false },
            { html: 'Theo định luật chiếc thùng gỗ Liebig, trên một chân đất phèn trồng giống lúa có năng suất tiềm năng tối đa <code>9.0 tấn/ha</code> mà lượng đạm <code>N</code> đáp ứng <code>95%</code>, kali <code>K</code> đáp ứng <code>90%</code> nhưng lân <code>P</code> dễ tiêu chỉ đáp ứng <code>60%</code> nhu cầu tối đa, thì dù bón thúc thêm đạm <code>N</code> mà không bón lân <code>P</code> năng suất vẫn bị khống chế ở mức khoảng <code>5.4 tấn/ha</code>.', isTrue: true },
            { html: 'Một bao phân hỗn hợp ghi chỉ số hàm lượng <code>NPK 20–10–10</code> (trong đó số đầu tiên biểu thị phần trăm khối lượng nguyên tố <code>N</code>) có khối lượng tịnh <code>150 kg</code> thì chứa đúng <code>30 kg</code> nguyên tố đạm <code>N</code>.', isTrue: true }
          ],
          explanationHtml: '<p><b>Bước 1: Cơ chế năng lượng hấp thu khoáng ở rễ, tính linh động tái phân phối trong mạch rây &amp; Định luật tối thiểu Liebig:</b> Tế bào lông hút tích lũy ion khoáng cao gấp hàng chục – hàng trăm lần dung dịch ngoài nhờ bơm <code>H⁺-ATPase</code> tiêu thụ <code>ATP</code> hô hấp. Trong cây, các nguyên tố <b>linh động</b> (<code>N, P, K, Mg</code>) có thể rút từ lá già chuyển qua mạch rây lên nuôi lá non (gây vàng lá già trước); trái lại các nguyên tố <b>cố định không di động trong mạch rây</b> (<code>Ca, B, Fe</code>) gắn chặt vào pectat vách tế bào cũ nên khi thiếu sẽ làm <b>chồi đỉnh, lá non và chóp quả bị thối hỏng trước tiên</b>!</p><p><b>Bước 2: Chứng minh chi tiết từng nhận định a – b – c – d:</b></p><ul><li><b>a) [ĐÚNG]:</b> Nước tĩnh hòa tan rất ít <code>O₂</code>; nếu ngừng sục khí, rễ chuyển sang lên men yếm khí thiếu hụt <code>ATP</code>, ngừng hấp thu khoáng chủ động, tích tụ ethanol gây thối rễ và héo cây dù ngập trong nước.</li><li><b>b) [SAI]:</b> Ion <code>Ca²⁺</code> gắn cố định vào canxi pectat của phiến giữa thành tế bào và hầu như không vận chuyển được trong mạch rây từ lá già lên lá non; do đó thiếu <code>Ca²⁺</code> luôn biểu hiện triệu chứng đầu tiên ở <b>mô phân sinh chồi đỉnh, lá non quăn queo hoại tử và thối đít quả cà chua</b> chứ không phải ở lá già!</li><li><b>c) [ĐÚNG]:</b> Năng suất thực tế bị giới hạn bởi nhân tố tối thiểu thấp nhất là lân <code>P (60%)</code>: <code>Y<sub>max</sub> = 60% × 9.0 tấn/ha = 5.4 tấn/ha</code> (bón dư <code>N</code> không khắc phục được nút thắt cổ chai tổng hợp <code>ATP</code> và axit nucleic do thiếu <code>P</code> mà còn làm lúa lốp đổ).</li><li><b>d) [ĐÚNG]:</b> Chỉ số đầu tiên của công thức <code>NPK 20–10–10</code> là <code>%N = 20%</code> ⇒ khối lượng nguyên tố đạm nguyên chất là <code>20% × 150 kg = 30 kg N</code>.</li></ul>'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'plant',
          topicId: 213,
          subExam: 3,
          sourceTag: 'IJSO Experimental Lab',
          unit: 'g',
          acceptedAnswers: ['40.4', '40,4', '40.40', '40,40'],
          tolerance: { value: 40.4, relTol: 0.005, absTol: 0.05 },
          placeholder: 'Nhập khối lượng KNO₃ cần cân (g)...',
          promptHtml: '<p>Để pha chế <code>V = 80.0 L</code> dung dịch dinh dưỡng thủy canh Hoagland chuẩn cho nhà kính có nồng độ muối kali nitrat <code>KNO₃</code> (khối lượng mol phân tử <code>M = 101 g/mol</code>) đạt đúng <code>C = 5.0 mM</code> (<code>1 mM = 10⁻³ mol/L</code>), kỹ thuật viên cần cân hòa tan chính xác bao nhiêu gam (<code>g</code>) muối <code>KNO₃</code> khan tinh khiết?</p>',
          explanationHtml: '<p><b>Bước 1: Quy đổi nồng độ mili-mol/L sang mol/L &amp; Tính tổng số mol KNO₃:</b> Với <code>C = 5.0 mM = 5.0 × 10⁻³ mol/L</code> và thể tích bể pha <code>V = 80.0 L</code>:</p><div class="math-block">n<sub>KNO₃</sub> = C × V = (5.0 × 10⁻³ mol/L) × 80.0 L = 0.40 mol</div><p><b>Bước 2: Áp dụng công thức khối lượng chất tan m = n × M:</b> Biết khối lượng mol của <code>KNO₃ (39 + 14 + 48)</code> là <code>M = 101 g/mol</code>.</p><p><b>Bước 3: Thay số tính khối lượng muối khan cần cân:</b></p><div class="math-block">m<sub>KNO₃</sub> = 0.40 mol × 101 g/mol = <b>40.4 g</b></div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Trong mỗi lít dung dịch có <code>40.4 ÷ 80.0 = 0.505 g/L = 505 mg/L KNO₃</code>, chia cho <code>101 mg/mmol</code> trả đúng <code>5.0 mmol/L = 5.0 mM</code> (cung cấp đồng thời <code>5.0 mM K⁺</code> và <code>5.0 mM NO₃⁻</code> chuẩn công thức Hoagland 1X!). <i>Bẫy cần tránh:</i> Quên hệ số <code>10⁻³</code> khi đổi từ <code>mM</code> sang <code>M</code> dẫn tới kết quả sai gấp 1000 lần.</p>'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'gen',
          topicId: 212,
          subExam: 2,
          sourceTag: 'SJBO Cytoplasmic Segregation',
          unit: '',
          acceptedAnswers: ['5/42', '0.119', '0,119', '0.1190', '0,1190'],
          tolerance: { value: 5 / 42, relTol: 0.005, absTol: 0.0005 },
          placeholder: 'Nhập phân số tối giản a/b...',
          promptHtml: '<p>Ở cây hoa phấn (<i>Mirabilis jalapa</i>), một tế bào hợp tử hình thành từ hoa trên cành lá đốm mang trạng thái dị chất (<i>heteroplasmy</i>) chứa tổng cộng <code>9</code> lục lạp, gồm <code>6</code> lục lạp đột biến trắng (mất diệp lục) và <code>3</code> lục lạp bình thường màu xanh. Trong lần nguyên phân đầu tiên của hợp tử tạo tế bào đáy và tế bào đỉnh (tế bào đỉnh phát triển thành chồi thân lá), giả sử <code>9</code> lục lạp (trước khi tự nhân đôi) phân chia ngẫu nhiên đồng khả năng sao cho tế bào đỉnh nhận đúng <code>4</code> lục lạp. Tính xác suất (nhập dưới dạng phân số tối giản <code>a/b</code>) để tế bào đỉnh nhận <b>cả <code>4</code> lục lạp đều là lục lạp trắng</b>.</p>',
          explanationHtml: '<p><b>Bước 1: Thiết lập bài toán phân phối siêu bội (tổ hợp rút không hoàn lại) cho bào quan tế bào chất:</b> Không giống nhiễm sắc thể trong nhân được thoi vô sắc chia đều chính xác cho hai cực, các lục lạp trong bào tương phân chia ngẫu nhiên khi vách ngăn tế bào hình thành. Không gian mẫu là số cách chọn ngẫu nhiên <code>4</code> lục lạp từ tổng số <code>9</code> lục lạp của hợp tử:</p><div class="math-block">|Ω| = C⁴₉ = ' + FE('9 × 8 × 7 × 6', '4 × 3 × 2 × 1') + ' = 126 cách</div><p><b>Bước 2: Đếm số kết quả thuận lợi cho biến cố tế bào đỉnh nhận thuần 4 lục lạp trắng:</b> Cả <code>4</code> lục lạp đi vào tế bào đỉnh đều được lấy từ nhóm <code>6</code> lục lạp đột biến trắng (và <code>0</code> lục lạp từ nhóm <code>3</code> lục lạp xanh):</p><div class="math-block">|A| = C⁴₆ × C⁰₃ = ' + FE('6 × 5', '2 × 1') + ' × 1 = 15 cách</div><p><b>Bước 3: Lập tỉ số xác suất và rút gọn về phân số tối giản (chia cả tử và mẫu cho 3):</b></p><div class="math-block">P = ' + FE('15', '126') + ' = <b>5/42</b> &nbsp;(≈ 0.1190)</div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm tra bằng tích xác suất rút liên tiếp không hoàn lại 4 lần: <code>' + FE('6', '9') + ' × ' + FE('5', '8') + ' × ' + FE('4', '7') + ' × ' + FE('3', '6') + ' = ' + FE('360', '3024') + ' = ' + FE('5', '42') + '</code> (khớp tuyệt đối! Giải thích vì sao trên cùng một hoa của cành đốm lại có thể nảy sinh hạt mọc thành cây bạch tạng hoàn toàn!). <i>Bẫy cần tránh:</i> Dùng nhầm lũy thừa có hoàn lại <code>(6/9)⁴ = 16/81</code>!</p>'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'anim',
          topicId: 214,
          subExam: 3,
          sourceTag: 'IJSO Epidemiology & Immunology',
          unit: '%',
          acceptedAnswers: ['75', '75.0', '75,0'],
          tolerance: { value: 75, relTol: 0.005, absTol: 0.2 },
          placeholder: 'Nhập tỉ lệ % dân số tối thiểu cần tiêm chủng...',
          promptHtml: '<p>Một bệnh truyền nhiễm đường hô hấp cấp tính có hệ số lây nhiễm cơ bản <code>R₀ = 2.5</code> trong cộng đồng chưa có miễn dịch. Chiến dịch y tế dự phòng sử dụng một loại vắc-xin có hiệu lực bảo vệ ngăn ngừa nhiễm và lây truyền đạt <code>E = 80%</code> (tức trong số những người được tiêm đủ liều có <code>80%</code> hình thành miễn dịch bảo vệ hoàn toàn). Cần tiêm vắc-xin cho tối thiểu bao nhiêu phần trăm (<code>%</code>) dân số để hệ số lây nhiễm hiệu dụng giảm xuống <code>R<sub>e</sub> ≤ 1.0</code> (đạt ngưỡng miễn dịch cộng đồng)?</p>',
          explanationHtml: '<p><b>Bước 1: Tính ngưỡng tỉ lệ người có miễn dịch thực sự cần thiết trong cộng đồng p<sub>c</sub>:</b> Để dập tắt chuỗi bùng phát dịch (<code>R<sub>e</sub> = R₀ × (1 − p<sub>miễn dịch</sub>) ≤ 1</code>), tỉ lệ dân số tối thiểu phải có miễn dịch bảo vệ thực sự là:</p><div class="math-block">p<sub>c</sub> = 1 − ' + FE('1', 'R₀') + ' = 1 − ' + FE('1', '2.5') + ' = 1 − 0.40 = 0.60 &nbsp;(tức 60% dân số)</div><p><b>Bước 2: Hiệu chỉnh theo hiệu lực bảo vệ thực tế E = 80% = 0.80 của vắc-xin:</b> Gọi <code>p<sub>v</sub></code> là tỉ lệ dân số được tiêm vắc-xin thì tỉ lệ người thực sự đạt miễn dịch là <code>p<sub>miễn dịch</sub> = E × p<sub>v</sub></code>. Đặt <code>E × p<sub>v</sub> = p<sub>c</sub></code>:</p><div class="math-block">p<sub>v</sub> = ' + FE('p<sub>c</sub>', 'E') + ' = ' + FE('1 − 1 / R₀', 'E') + '</div><p><b>Bước 3: Thay số tính độ bao phủ tiêm chủng tối thiểu theo %:</b></p><div class="math-block">p<sub>v</sub> = ' + FE('0.60', '0.80') + ' × 100% = 0.75 × 100% = <b>75%</b></div><p><b>Bước 4: Kiểm chứng sinh học &amp; Bẫy cần tránh:</b> Kiểm tra ngược: khi tiêm cho <code>75%</code> dân số với vắc-xin hiệu lực <code>80%</code>, tỉ lệ người được bảo vệ thực sự là <code>75% × 80% = 60%</code>, tỉ lệ người còn cảm nhiễm là <code>40%</code> ⇒ <code>R<sub>e</sub> = 2.5 × 0.40 = 1.0</code> (đúng ngưỡng chặn dịch!). <i>Bẫy cần tránh:</i> (1) Quên chia cho hiệu lực vắc-xin trả lời nhầm <code>60%</code>; (2) Nhân ngược <code>60% × 80% = 48%</code> (vắc-xin hiệu lực càng thấp hơn <code>100%</code> thì càng phải tiêm cho <i>nhiều người hơn</i> chứ không thể ít người hơn!).</p>'
        }
      ]
    }
  );
})();
