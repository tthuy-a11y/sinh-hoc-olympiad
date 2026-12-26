/* ==========================================================================
   SINH HỌC OLYMPIAD STUDIO v6.0 — INTERACTIVE 5-STAGE SVG VIRTUAL LABS (EXT 2)
   Topics 209..213: 5 Primary Labs + 15 Variant Labs = 20 Labs (100 States)
   viewBox="0 0 520 276" • Zero Stage-0 Spoilers • Strict Geometry & Typography
   ========================================================================== */

(function () {
  'use strict';

  window.VIZ_REGISTRY = window.VIZ_REGISTRY || {};
  window.VIZ_STAGE_CAPTIONS_EXT = window.VIZ_STAGE_CAPTIONS_EXT || {};
  window.VARIANT_VIZ_REGISTRY = window.VARIANT_VIZ_REGISTRY || {};
  window.VARIANT_STAGE_CAPTIONS = window.VARIANT_STAGE_CAPTIONS || {};

  function createBioLab(mountEl, config) {
    if (!mountEl) return;
    var st = 0;
    var val = config.initVal;
    var mode = config.initMode || 0;

    var modesHtml = '';
    if (Array.isArray(config.modes) && config.modes.length) {
      var btns = config.modes.map(function (m, idx) {
        var cls = idx === mode ? ' active-tool' : '';
        return '<button type="button" class="btn-strip-action bio-mode-btn' + cls + '" data-m="' + idx + '">' + m + '</button>';
      }).join('');
      modesHtml = '<div class="ctrl-row" style="gap:5px;justify-content:flex-start;flex-wrap:wrap;">' + btns + '</div>';
    }

    mountEl.innerHTML =
      '<div class="viz-svg-wrap">' +
        '<svg viewBox="0 0 520 276" class="viz-svg" role="img" aria-label="' + (config.aria || 'Mô hình thí nghiệm ảo Sinh học') + '"></svg>' +
      '</div>' +
      '<div class="viz-controls">' +
        modesHtml +
        '<div class="ctrl-row">' +
          '<span class="ctrl-label">' + config.sliderLabel + '</span>' +
          '<span class="readout-mono bio-val-lbl" style="color:var(--primary);font-weight:800;"></span>' +
        '</div>' +
        '<input type="range" class="ctrl-slider bio-slider" min="' + config.min + '" max="' + config.max + '" step="' + config.step + '" value="' + config.initVal + '" />' +
        '<div class="readout-box bio-readout"></div>' +
      '</div>';

    var svg = mountEl.querySelector('svg');
    var slider = mountEl.querySelector('.bio-slider');
    var valLbl = mountEl.querySelector('.bio-val-lbl');
    var readout = mountEl.querySelector('.bio-readout');
    var modeBtns = Array.from(mountEl.querySelectorAll('.bio-mode-btn'));

    function render() {
      valLbl.innerHTML = config.formatVal ? config.formatVal(val, mode, st) : String(val);
      var out = config.render(st, val, mode);
      svg.innerHTML = out.svg;
      readout.innerHTML = out.readout;
      modeBtns.forEach(function (b, idx) {
        b.classList.toggle('active-tool', idx === mode);
      });
    }

    slider.addEventListener('input', function () {
      val = parseFloat(slider.value);
      render();
    });

    modeBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        mode = parseInt(btn.getAttribute('data-m'), 10) || 0;
        render();
      });
    });

    window.VIZ_ACTIVE_SET_STAGE = function (nextStage) {
      var parsed = parseInt(nextStage, 10) || 0;
      st = Math.max(0, Math.min(4, parsed));
      if (typeof config.stagePreset === 'function') {
        var pre = config.stagePreset(st);
        if (pre && typeof pre.val === 'number') {
          val = pre.val;
          slider.value = String(val);
        }
        if (pre && typeof pre.mode === 'number') {
          mode = pre.mode;
        }
      }
      render();
    };

    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  function svgTopBar(leftTitle, rightTag) {
    return (
      '<rect x="14" y="12" width="492" height="22" rx="6" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1"/>' +
      '<text x="24" y="26.5" font-size="10" font-weight="800" fill="var(--fg)">' + leftTitle + '</text>' +
      '<text x="492" y="26.5" font-size="9.3" font-weight="750" fill="#0284c7" text-anchor="end">' + rightTag + '</text>'
    );
  }

  function svgStageBanner(st, texts) {
    var isWin = st === 4;
    var bg = isWin ? 'rgba(16,185,129,0.16)' : (st === 0 ? 'var(--card-alt)' : 'rgba(2,132,199,0.12)');
    var stroke = isWin ? '#10b981' : (st === 0 ? 'var(--border)' : '#0284c7');
    var col = isWin ? '#059669' : 'var(--fg)';
    var sw = isWin ? '1.8' : '1.1';
    return (
      '<rect x="14" y="243" width="492" height="24" rx="6" fill="' + bg + '" stroke="' + stroke + '" stroke-width="' + sw + '"/>' +
      '<text x="260" y="258.5" font-size="9.4" font-weight="800" fill="' + col + '" text-anchor="middle">' + (texts[st] || texts[0]) + '</text>'
    );
  }

  /* ==========================================================================
     TOPIC 209: CẮT NỐI THAY THẾ INTRON-EXON, ATP DỊCH MÃ & POLYSOME (209-1..4)
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_209_splicing_tx'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt chọn phương án nối Exon trên tiền-mARN nhân thực (gồm <code>E₁ = 360</code>, <code>E₂ = 450</code>, <code>E₃ = 300</code>, <code>E₄ = 390</code> ribônu) để so sánh chiều dài vùng mã hóa.',
    '👣 <b>Bước 1/4:</b> Tại mô cơ vân, phức hệ cắt nối loại bỏ toàn bộ <code>3</code> đoạn Intron và bỏ qua luôn <code>E₃</code>, chỉ ghép nối <code>E₁–E₂–E₄</code> tạo mARN dài <code>360 + 450 + 390 = 1200</code> ribônu.',
    '🔎 <b>Bước 2/4:</b> Tính số bộ ba mã sao trên mARN trưởng thành <code>E₁–E₂–E₄</code>: cứ <code>3</code> ribônu tạo một codon nên có tất cả <code>1200 ÷ 3 = 400</code> bộ ba từ đầu <code>AUG</code> tới <code>UAA</code>.',
    '📐 <b>Bước 3/4:</b> Bộ ba kết thúc ở cuối <code>E₄</code> không mã hóa axit amin nào, do đó chuỗi pôlipeptit sơ khai vừa dịch mã xong chứa <code>400 − 1 = 399</code> axit amin (tính cả <i>Methionine</i> đầu tiên).',
    '🎯 <b>Bước 4/4:</b> Sau dịch mã, enzyme cắt bỏ axit amin mở đầu <i>Methionine</i> khỏi chuỗi sơ khai <code>399</code> axit amin, chốt chuỗi pôlipeptit trưởng thành có đúng <b>398 axit amin</b>!'
  ];

  window.VIZ_REGISTRY['bio_209_splicing_tx'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình cắt nối thay thế Exon tiền-mARN mô cơ vân và dịch mã chuỗi pôlipeptit trưởng thành',
      sliderLabel: 'Phương án cắt nối mARN mô chuyên hóa:',
      min: 1, max: 3, step: 1, initVal: 1,
      formatVal: function (v) {
        if (v === 1) return ' Giữ đủ E₁–E₂–E₃–E₄ (1500 nu)';
        if (v === 2) return ' Bỏ E₂: nối E₁–E₃–E₄ (1050 nu)';
        return ' Mô cơ vân: nối E₁–E₂–E₄ (1200 nu)';
      },
      stagePreset: function (st) {
        return st === 0 ? { val: 1 } : { val: 3 };
      },
      render: function (st, opt) {
        var keep2 = !(opt === 2);
        var keep3 = opt < 3;
        var nNu = 360 + (keep2 ? 450 : 0) + (keep3 ? 300 : 0) + 390;
        var nCodon = nNu / 3;
        var nRawAa = nCodon - 1;
        var nMatAa = nRawAa - 1;
        var e2Op = keep2 ? '1' : '0.32';
        var e3Op = keep3 ? '1' : '0.30';
        var spliceArc = !keep3
          ? '<path d="M236,74 Q311,48 386,74" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="4 2"/>'
          : (!keep2 ? '<path d="M116,74 Q195,48 274,74" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="4 2"/>' : '');
        var isoName = opt === 1 ? 'E₁–E₂–E₃–E₄' : (opt === 2 ? 'E₁–E₃–E₄' : 'E₁–E₂–E₄');

        var svg =
          svgTopBar('Tiền-mARN Nhân Thực (4 Exon − 3 Intron)', 'Cắt Nối Thay Thế Mô Cơ Vân') +
          '<rect x="16" y="40" width="488" height="92" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="260" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Tiền-mARN sơ khai 5′ ⟶ 3′ (Spliceosome cắt bỏ Intron)</text>' +
          '<line x1="34" y1="86" x2="486" y2="86" stroke="var(--muted)" stroke-width="2.2"/>' +
          spliceArc +
          '<rect x="44" y="74" width="72" height="24" rx="5" fill="rgba(2,132,199,0.20)" stroke="#0284c7" stroke-width="1.6"/>' +
          '<text x="80" y="90" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">E₁ (360)</text>' +
          '<rect x="154" y="74" width="82" height="24" rx="5" fill="rgba(124,58,237,0.18)" stroke="#7c3aed" stroke-width="1.6" opacity="' + e2Op + '"/>' +
          '<text x="195" y="90" font-size="9.3" font-weight="800" fill="#7c3aed" text-anchor="middle" opacity="' + e2Op + '">E₂ (450)</text>' +
          '<rect x="274" y="74" width="74" height="24" rx="5" fill="rgba(217,119,6,0.18)" stroke="#d97706" stroke-width="1.6" opacity="' + e3Op + '"/>' +
          '<text x="311" y="90" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle" opacity="' + e3Op + '">E₃ (300)</text>' +
          '<rect x="386" y="74" width="78" height="24" rx="5" fill="rgba(16,185,129,0.20)" stroke="#059669" stroke-width="1.6"/>' +
          '<text x="425" y="90" font-size="9.3" font-weight="800" fill="#059669" text-anchor="middle">E₄ (390)</text>' +
          '<text x="80" y="120" font-size="9.3" font-weight="700" fill="#0284c7" text-anchor="middle">Đầu 5′ AUG</text>' +
          '<text x="260" y="120" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">Bản ghép đang chọn: ' + isoName + '</text>' +
          '<text x="425" y="120" font-size="9.3" font-weight="700" fill="#dc2626" text-anchor="middle">Đuôi Stop 3′</text>' +

          '<rect x="16" y="138" width="234" height="98" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="133" y="156" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">mARN trưởng thành &amp; Ribôxôm</text>' +
          '<rect x="36" y="166" width="194" height="16" rx="4" fill="rgba(2,132,199,0.16)" stroke="#0284c7" stroke-width="1.3"/>' +
          '<text x="133" y="201" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Chiều dài N = ' + nNu + ' ribônu</text>' +
          '<text x="133" y="222" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">Số bộ ba mã sao: ' + nCodon + ' codon</text>' +

          '<rect x="260" y="138" width="244" height="98" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="382" y="156" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Khấu trừ Stop &amp; aa mở đầu Met</text>' +
          '<text x="382" y="178" font-size="9.3" font-weight="750" fill="#7c3aed" text-anchor="middle">' + (st > 1 ? '400 codon − 1 bộ ba kết thúc' : 'Chuỗi sơ khai = N ÷ 3 − 1 (trừ Stop)') + '</text>' +
          '<text x="382" y="198" font-size="9.3" font-weight="750" fill="#d97706" text-anchor="middle">' + (st > 2 ? 'Sơ khai = 399 aa (gồm Met đầu)' : 'Cắt tiếp 1 Met mở đầu sau dịch mã') + '</text>' +
          (st === 4
            ? '<rect x="276" y="207" width="212" height="21" rx="5" fill="#10b981"/><text x="382" y="221" font-size="9.6" font-weight="900" fill="#ffffff" text-anchor="middle">Trưởng thành = 398 axit amin ★</text>'
            : '<text x="382" y="221" font-size="9.3" font-weight="800" fill="var(--fg)" text-anchor="middle">Đang tính: ' + (st === 0 ? nMatAa + ' aa trưởng thành' : 'Chờ cắt Met mở đầu') + '</text>') +

          svgStageBanner(st, [
            'Bước 0: Chọn phương án ghép Exon để quan sát chiều dài mARN trưởng thành thay đổi',
            'Bước 1: Mô cơ vân bỏ E₃, ghép E₁–E₂–E₄ có N = 360 + 450 + 390 = 1200 ribônu',
            'Bước 2: Chia chiều dài mARN cho 3 thu được tổng số 1200 ÷ 3 = 400 bộ ba mã sao',
            'Bước 3: Trừ 1 bộ ba kết thúc không mã hóa aa ⇒ Chuỗi sơ khai có 399 axit amin',
            'Bước 4: Cắt bỏ 1 axit amin mở đầu Methionine ⇒ Pôlipeptit có 398 axit amin ★'
          ]);

        var readout = st < 4
          ? 'Phương án <b>' + isoName + '</b>: mARN dài <code>' + nNu + ' ribônu</code> (<code>' + nCodon + ' bộ ba</code>), tạo chuỗi sơ khai <code>' + nRawAa + ' aa</code>.'
          : 'Chốt mô cơ vân <b>E₁–E₂–E₄</b> (<code>1200 nu = 400 bộ ba</code>): trừ <code>1</code> Stop và cắt <code>1</code> Met mở đầu còn đúng <b>398 axit amin</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 209-2: Combinatorial Alternative Splicing (2^3 = 8 mRNAs) */
  window.VARIANT_STAGE_CAPTIONS['209-2'] = {
    title: 'Tổ Hợp Cắt Nối Thay Thế 5 Exon: 2 Exon Khung Bắt Buộc & 3 Exon Tùy Chọn',
    guide: 'Kéo thanh trượt duyệt qua các mã nhị phân trạng thái Giữ/Cắt của bộ ba Exon giữa <code>(E₂, E₃, E₄)</code> trong khi <code>E₁</code> và <code>E₅</code> luôn cố định.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt đổi trạng thái Giữ lại hoặc Cắt bỏ của ba đoạn Exon giữa <code>E₂, E₃, E₄</code> trên tiền-mARN <code>5</code> Exon giữ nguyên trật tự <code>5′ ⟶ 3′</code>.',
      '👣 <b>Bước 1/4:</b> Hai đoạn Exon đầu–cuối <code>E₁</code> và <code>E₅</code> bắt buộc có mặt trong mọi phân tử mARN trưởng thành nên mỗi đoạn chỉ có đúng <code>1</code> cách chọn cố định.',
      '🔎 <b>Bước 2/4:</b> Mỗi đoạn trong <code>3</code> Exon băng cassette ở giữa (<code>E₂, E₃, E₄</code>) hoạt động độc lập với <code>2</code> khả năng nhị phân: được giữ lại (<code>1</code>) hoặc bị loại bỏ (<code>0</code>).',
      '📐 <b>Bước 3/4:</b> Vì thứ tự <code>5′ ⟶ 3′</code> không đảo lộn và các quyết định cắt nối độc lập nhau, áp dụng quy tắc nhân tổ hợp trên toàn chuỗi <code>5</code> Exon.',
      '🎯 <b>Bước 4/4:</b> Nhân số lựa chọn từng vị trí <code>1 × 2 × 2 × 2 × 1 = 2³</code>, chốt tối đa tạo được <b>8 loại</b> phân tử mARN trưởng thành khác nhau!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['209-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình tổ hợp cắt nối thay thế 5 Exon với 3 Exon giữa độc lập',
      sliderLabel: 'Duyệt mã trạng thái (E₂, E₃, E₄):',
      min: 0, max: 7, step: 1, initVal: 5,
      formatVal: function (v) {
        var b2 = (v >> 2) & 1;
        var b3 = (v >> 1) & 1;
        var b4 = v & 1;
        return '(' + b2 + b3 + b4 + '): E₁' + (b2 ? '–E₂' : '') + (b3 ? '–E₃' : '') + (b4 ? '–E₄' : '') + '–E₅';
      },
      stagePreset: function (st) {
        if (st === 0) return { val: 5 };
        if (st === 1) return { val: 0 };
        if (st === 2) return { val: 3 };
        if (st === 3) return { val: 6 };
        return { val: 7 };
      },
      render: function (st, mask) {
        var b2 = (mask >> 2) & 1;
        var b3 = (mask >> 1) & 1;
        var b4 = mask & 1;
        var seq = 'E₁' + (b2 ? '–E₂' : '') + (b3 ? '–E₃' : '') + (b4 ? '–E₄' : '') + '–E₅';
        var keptCount = 2 + b2 + b3 + b4;

        function exBox(cx, lbl, on, fixed) {
          var col = fixed ? '#059669' : (on ? '#0284c7' : '#94a3b8');
          var bg = fixed ? 'rgba(16,185,129,0.20)' : (on ? 'rgba(2,132,199,0.20)' : 'rgba(148,163,184,0.12)');
          var dash = on ? 'none' : '3 2';
          return (
            '<rect x="' + (cx - 17) + '" y="76" width="34" height="24" rx="5" fill="' + bg + '" stroke="' + col + '" stroke-width="1.6" stroke-dasharray="' + dash + '"/>' +
            '<text x="' + cx + '" y="92" font-size="9.4" font-weight="800" fill="' + col + '" text-anchor="middle">' + lbl + '</text>'
          );
        }

        var svg =
          svgTopBar('Tiền-mARN 5 Exon (Trật Tự 5′ ⟶ 3′)', 'Tổ Hợp Nhị Phân Cắt Nối') +
          '<rect x="16" y="40" width="234" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="133" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Cấu trúc 5 Exon trên tiền-mARN</text>' +
          '<line x1="26" y1="88" x2="240" y2="88" stroke="var(--muted)" stroke-width="2"/>' +
          exBox(45, 'E₁', 1, true) +
          exBox(89, 'E₂', b2, false) +
          exBox(133, 'E₃', b3, false) +
          exBox(177, 'E₄', b4, false) +
          exBox(221, 'E₅', 1, true) +
          '<text x="133" y="122" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">Xanh lá: Bắt buộc · Lam: Đang giữ</text>' +
          '<text x="133" y="156" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Phân tử mARN trưởng thành:</text>' +
          '<rect x="34" y="166" width="198" height="22" rx="5" fill="rgba(2,132,199,0.13)" stroke="#0284c7" stroke-width="1.4"/>' +
          '<text x="133" y="181" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">5′–' + seq + '–3′</text>' +
          '<text x="133" y="216" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">Gồm ' + keptCount + ' đoạn Exon nối tiếp</text>' +

          '<rect x="260" y="40" width="244" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="382" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Quy tắc nhân trạng thái độc lập</text>' +
          '<rect x="276" y="68" width="212" height="26" rx="6" fill="var(--card-alt)" stroke="#059669" stroke-width="1.2"/>' +
          '<text x="382" y="85" font-size="9.3" font-weight="800" fill="#059669" text-anchor="middle">Hai đầu bắt buộc: E₁ (1) và E₅ (1)</text>' +
          '<rect x="276" y="102" width="212" height="26" rx="6" fill="var(--card-alt)" stroke="#0284c7" stroke-width="1.2"/>' +
          '<text x="382" y="119" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">' + (st > 1 ? 'E₂ (2 cách) · E₃ (2 cách) · E₄ (2 cách)' : 'Mỗi Exon giữa: Giữ (1) hoặc Cắt (0)') + '</text>' +
          '<text x="382" y="150" font-size="9.4" font-weight="800" fill="#7c3aed" text-anchor="middle">' + (st > 2 ? 'Phép nhân: 1 × 2 × 2 × 2 × 1' : 'Mã nhị phân hiện tại: (' + b2 + ', ' + b3 + ', ' + b4 + ')') + '</text>' +
          '<text x="382" y="176" font-size="9.3" font-weight="750" fill="#d97706" text-anchor="middle">' + (st > 2 ? 'Lũy thừa cơ số 2: N = 2³' : 'Mỗi bộ (b₂, b₃, b₄) cho 1 trình tự riêng') + '</text>' +
          (st === 4
            ? '<rect x="276" y="198" width="212" height="25" rx="6" fill="#10b981"/><text x="382" y="214.5" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Tối đa 2³ = 8 loại mARN ★</text>'
            : '<text x="382" y="214" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">Kéo thanh trượt để thử từng tổ hợp</text>') +

          svgStageBanner(st, [
            'Bước 0: Thử bật/tắt trạng thái giữ lại của ba đoạn Exon giữa E₂, E₃, E₄',
            'Bước 1: Exon E₁ và E₅ luôn có mặt cố định nên mỗi vị trí chỉ có 1 lựa chọn',
            'Bước 2: Mỗi Exon tùy chọn E₂, E₃, E₄ có 2 trạng thái độc lập (Giữ hoặc Cắt)',
            'Bước 3: Áp dụng quy tắc nhân độc lập theo trật tự 5′ ⟶ 3′: 1 × 2 × 2 × 2 × 1',
            'Bước 4: Chốt tổng số phân tử mARN trưởng thành tối đa là 2³ = 8 loại ★'
          ]);

        var readout = st < 4
          ? 'Trạng thái nhị phân <b>(' + b2 + ', ' + b3 + ', ' + b4 + ')</b> tạo bản ghép <code>5′–' + seq + '–3′</code> gồm <code>' + keptCount + '</code> đoạn Exon.'
          : 'Ba Exon giữa độc lập (<code>2 × 2 × 2 = 2³</code>) ghép giữa khung <code>E₁...E₅</code> tạo tối đa <b>8 loại</b> mARN trưởng thành.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 209-3: Prokaryotic Translation ATP Budget (4k = 600 ATP) */
  window.VARIANT_STAGE_CAPTIONS['209-3'] = {
    title: 'Ngân Sách Năng Lượng ATP/GTP Dịch Mã Chuỗi Pôlipeptit Nhân Sơ (Quy Luật 4k)',
    guide: 'Kéo thanh trượt thay đổi số axit amin <code>k</code> của chuỗi pôlipeptit sơ khai (kể cả <code>fMet</code>) để tách bạch chi phí hoạt hóa tARN, khởi đầu, kéo dài và kết thúc.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt số axit amin <code>k</code> để theo dõi đồng thời lượng <code>ATP</code> hoạt hóa axit amin và lượng <code>GTP</code> tiêu thụ trên ribôxôm nhân sơ.',
      '👣 <b>Bước 1/4:</b> Khâu hoạt hóa <code>k</code> axit amin gắn vào <code>tARN</code> tương ứng tiêu tốn <code>2</code> liên kết phôtphat cao năng cho mỗi phân tử, tức là <code>2k ATP</code>.',
      '🔎 <b>Bước 2/4:</b> Trên ribôxôm: lắp ráp khởi đầu tốn <code>1 GTP</code>, mỗi bước nối kéo dài (<code>k − 1</code> liên kết peptit) tốn <code>2 GTP</code>, và giải phóng kết thúc tốn <code>1 GTP</code>.',
      '📐 <b>Bước 3/4:</b> Quy đổi <code>1 GTP = 1 ATP</code> rồi cộng đại số toàn trình: <code>E(k) = 2k + 1 + 2(k − 1) + 1 = 4k</code> đương lượng <code>ATP</code>.',
      '🎯 <b>Bước 4/4:</b> Thay số axit amin của chuỗi sơ khai <code>k = 150</code> (kể cả <code>fMet</code>): tổng chi phí dịch mã là <code>4 × 150</code> = <b>600 ATP</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['209-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình chi phí năng lượng ATP và GTP dịch mã chuỗi pôlipeptit ở vi khuẩn',
      sliderLabel: 'Chiều dài chuỗi sơ khai k (aa):',
      min: 50, max: 180, step: 10, initVal: 80,
      formatVal: function (v) { return 'k = ' + v + ' axit amin'; },
      stagePreset: function (st) {
        if (st === 0) return { val: 80 };
        if (st === 1) return { val: 100 };
        if (st === 2) return { val: 120 };
        return { val: 150 };
      },
      render: function (st, k) {
        var eAct = 2 * k;
        var eElong = 2 * (k - 1);
        var eInitTerm = 2;
        var eTot = 4 * k;
        var wAct = Math.round((eAct / 720) * 190);
        var wElong = Math.round((eElong / 720) * 190);

        var svg =
          svgTopBar('Ngân Sách Năng Lượng Dịch Mã Nhân Sơ', 'Quy Đổi 1 GTP = 1 ATP') +
          '<rect x="16" y="40" width="234" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="133" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Phân bổ tiêu hao cho k = ' + k + ' aa</text>' +
          '<text x="30" y="82" font-size="9.3" font-weight="750" fill="#0284c7">1. Hoạt hóa aa-tARN: ' + eAct + ' ATP</text>' +
          '<rect x="30" y="90" width="' + Math.max(12, wAct) + '" height="14" rx="4" fill="rgba(2,132,199,0.30)" stroke="#0284c7" stroke-width="1.3"/>' +
          '<text x="30" y="126" font-size="9.3" font-weight="750" fill="#7c3aed">2. Kéo dài (' + (k - 1) + ' bước): ' + eElong + ' GTP</text>' +
          '<rect x="30" y="134" width="' + Math.max(12, wElong) + '" height="14" rx="4" fill="rgba(124,58,237,0.28)" stroke="#7c3aed" stroke-width="1.3"/>' +
          '<text x="30" y="170" font-size="9.3" font-weight="750" fill="#d97706">3. Khởi đầu + Kết thúc: 1 + 1 = 2 GTP</text>' +
          '<rect x="30" y="178" width="18" height="14" rx="4" fill="rgba(217,119,6,0.30)" stroke="#d97706" stroke-width="1.3"/>' +
          '<text x="133" y="218" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">Tổng hiện tại: ' + eTot + ' đương lượng ATP</text>' +

          '<rect x="260" y="40" width="244" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="382" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Rút gọn công thức tổng quát 4k</text>' +
          '<text x="382" y="84" font-size="9.3" font-weight="750" fill="#0284c7" text-anchor="middle">' + (st > 0 ? 'Hoạt hóa tARN: 2 × k = 2k ATP' : 'Mỗi aa gắn tARN cắt 2 liên kết ~P') + '</text>' +
          '<text x="382" y="112" font-size="9.3" font-weight="750" fill="#7c3aed" text-anchor="middle">' + (st > 1 ? 'Ribôxôm: 1 + 2(k − 1) + 1 = 2k GTP' : 'IF2 (1) + EF-Tu/EF-G + RF3 (1)') + '</text>' +
          '<text x="382" y="142" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">' + (st > 2 ? 'Cộng gộp: 2k + 2k = 4k (ATP)' : 'Hai số hạng +2 và −2 tự triệt tiêu') + '</text>' +
          '<text x="382" y="172" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">' + (st > 2 ? 'Với k = 150 aa (gồm cả fMet):' : 'Đặt k = 150 để chốt bài toán') + '</text>' +
          (st === 4
            ? '<rect x="276" y="196" width="212" height="26" rx="6" fill="#10b981"/><text x="382" y="213" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">E = 4 × 150 = 600 ATP ★</text>'
            : '<text x="382" y="212" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">Mỗi aa tốn ròng đúng 4 ATP</text>') +

          svgStageBanner(st, [
            'Bước 0: Thay đổi số axit amin k để quan sát tỉ lệ năng lượng hoạt hóa và kéo dài',
            'Bước 1: Hoạt hóa k axit amin gắn tARN tốn 2k ATP (với k = 150 là 300 ATP)',
            'Bước 2: Khởi đầu (1 GTP) + Kéo dài 2(k − 1) GTP + Kết thúc (1 GTP) = 2k GTP',
            'Bước 3: Cộng toàn trình E = 2k + 2k = 4k đương lượng ATP cho chuỗi k axit amin',
            'Bước 4: Với chuỗi sơ khai k = 150 aa (kể cả fMet), tổng tiêu hao = 600 ATP ★'
          ]);

        var readout = st < 4
          ? 'Với <b>k = ' + k + ' aa</b>: hoạt hóa <code>' + eAct + ' ATP</code> + kéo dài <code>' + eElong + ' GTP</code> + khởi/kết <code>' + eInitTerm + ' GTP</code> = <b>' + eTot + ' ATP</b>.'
          : 'Chốt tại <b>k = 150 aa</b>: <code>300 ATP</code> (hoạt hóa) + <code>1 + 298 + 1 = 300 GTP</code> (ribôxôm) = <b>600 ATP</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };
  /* Variant 209-4: Polysome Sliding Kinematics (22.4 s) */
  window.VARIANT_STAGE_CAPTIONS['209-4'] = {
    title: 'Động Học Đoàn 5 Ribôxôm (Polysome) Trượt Trên Phân Tử mARN Vi Khuẩn',
    guide: 'Kéo thanh trượt thời gian <code>t (s)</code> để quan sát vị trí tức thời của cả <code>5</code> ribôxôm trượt nối đuôi cách đều <code>91,8 Å</code> dọc vùng mã hóa <code>L = 3060 Å</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt thời gian <code>t</code> để theo dõi đoàn <code>5</code> ribôxôm trượt cùng vận tốc <code>v = 15 axit amin/giây</code> trên vùng mã hóa dài <code>L = 3060 Å</code>.',
      '👣 <b>Bước 1/4:</b> Đổi chiều dài sang đơn vị bộ ba: mỗi bộ ba gồm <code>3</code> ribônu dài <code>3 × 3,4 = 10,2 Å</code>, nên vùng mã hóa chứa <code>3060 ÷ 10,2 = 300</code> bộ ba (vận tốc <code>153 Å/s</code>).',
      '🔎 <b>Bước 2/4:</b> Thời gian riêng để ribôxôm thứ nhất (<code>R₁</code>) trượt hết toàn bộ vùng mã hóa là <code>t₁ = 300 ÷ 15 = 20,0 s</code> (tương đương <code>3060 ÷ 153 = 20,0 s</code>).',
      '📐 <b>Bước 3/4:</b> Hai ribôxôm kế tiếp cách nhau <code>91,8 Å</code> (<code>9</code> bộ ba), ứng với độ trễ <code>Δt = 9 ÷ 15 = 0,6 s</code>; ribôxôm thứ năm (<code>R₅</code>) đi sau <code>R₁</code> đúng <code>4</code> khoảng cách (<code>4 × 0,6 = 2,4 s</code>).',
      '🎯 <b>Bước 4/4:</b> Cộng thời gian trượt của <code>R₁</code> với độ trễ của <code>R₅</code>: tổng thời gian hoàn tất đoàn polysome là <code>T = 20,0 + 2,4</code> = <b>22.4 s</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['209-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình động học đoàn 5 ribôxôm trượt dịch mã trên mARN vi khuẩn',
      sliderLabel: 'Thời điểm quan sát t (s):',
      min: 0, max: 24, step: 0.4, initVal: 10.0,
      formatVal: function (v) { return 't = ' + v.toFixed(1) + ' s'; },
      stagePreset: function (st) {
        if (st === 0) return { val: 10.0 };
        if (st === 1) return { val: 6.0 };
        if (st === 2) return { val: 20.0 };
        if (st === 3) return { val: 21.6 };
        return { val: 22.4 };
      },
      render: function (st, t) {
        var vAng = 153;
        var ribos = [];
        var i;
        for (i = 0; i < 5; i++) {
          var pos = vAng * t - i * 91.8;
          var clamped = Math.max(0, Math.min(3060, pos));
          var rx = 38 + (clamped / 3060) * 188;
          var active = !(pos < 0) && !(pos > 3060);
          var col = i === 0 ? '#0284c7' : (i === 4 ? '#059669' : '#7c3aed');
          var op = active ? '0.95' : '0.32';
          var tailH = Math.round((clamped / 3060) * 26);
          ribos.push(
            '<line x1="' + rx.toFixed(1) + '" y1="108" x2="' + rx.toFixed(1) + '" y2="' + (106 - tailH) + '" stroke="' + col + '" stroke-width="2" opacity="' + op + '"/>' +
            '<ellipse cx="' + rx.toFixed(1) + '" cy="113" rx="6.5" ry="5" fill="' + col + '" opacity="' + op + '"/>' +
            '<ellipse cx="' + rx.toFixed(1) + '" cy="121" rx="5.5" ry="3.5" fill="' + col + '" opacity="' + op + '"/>'
          );
        }
        var p1 = Math.max(0, Math.min(3060, Math.round(vAng * t)));
        var p5 = Math.max(0, Math.min(3060, Math.round(vAng * t - 4 * 91.8)));

        var svg =
          svgTopBar('Đoàn 5 Ribôxôm Trượt mARN (L = 3060 Å)', 'v = 15 aa/s · Δd = 91,8 Å') +
          '<rect x="16" y="40" width="234" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="133" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Polysome 5 ribôxôm trên mARN</text>' +
          '<text x="133" y="76" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">5′ AUG (0 Å) ⟶ Stop (3060 Å) 3′</text>' +
          '<line x1="34" y1="117" x2="230" y2="117" stroke="#d97706" stroke-width="3"/>' +
          ribos.join('') +
          '<text x="133" y="156" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">R₁ (đầu): ' + p1 + ' Å · R₅ (cuối): ' + p5 + ' Å</text>' +
          '<text x="133" y="184" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">Vận tốc dài: 15 × 10,2 = 153 Å/s</text>' +
          '<text x="133" y="214" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">Khoảng cách đều: 91,8 Å (9 codon)</text>' +

          '<rect x="260" y="40" width="244" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="382" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Tách thời gian trượt &amp; độ trễ</text>' +
          '<text x="382" y="84" font-size="9.3" font-weight="750" fill="#0284c7" text-anchor="middle">' + (st > 0 ? 'Tổng bộ ba: 3060 ÷ 10,2 = 300 codon' : '1 codon = 3 × 3,4 = 10,2 Å') + '</text>' +
          '<text x="382" y="112" font-size="9.3" font-weight="750" fill="#7c3aed" text-anchor="middle">' + (st > 1 ? 'R₁ đi hết L: t₁ = 300 ÷ 15 = 20,0 s' : 'R₁ xuất phát đầu tiên tại t = 0 s') + '</text>' +
          '<text x="382" y="142" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">' + (st > 2 ? 'Độ trễ R₅: 4 × (9 ÷ 15) = 2,4 s' : '5 ribôxôm có 4 khoảng cách Δd') + '</text>' +
          '<text x="382" y="172" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">' + (st > 2 ? 'T = t₁ + 4 × Δt (R₅ rời mã kết thúc)' : 'Đang quan sát tại t = ' + t.toFixed(1) + ' s') + '</text>' +
          (st === 4
            ? '<rect x="276" y="196" width="212" height="26" rx="6" fill="#10b981"/><text x="382" y="213" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">T = 20.0 + 2.4 = 22.4 s ★</text>'
            : '<text x="382" y="212" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">Kéo thanh trượt t để xem R₅ về đích</text>') +

          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt thời gian t để quan sát đoàn 5 ribôxôm trượt nối đuôi',
            'Bước 1: Đổi L = 3060 Å sang 900 ribônu = 300 bộ ba (vận tốc trượt 153 Å/s)',
            'Bước 2: Ribôxôm đầu tiên R₁ trượt hết 300 bộ ba mất t₁ = 300 ÷ 15 = 20,0 s',
            'Bước 3: Ribôxôm cuối R₅ cách R₁ 4 khoảng 91,8 Å nên trễ thêm 4 × 0,6 = 2,4 s',
            'Bước 4: Ribôxôm thứ 5 trượt hết vùng mã hóa tại T = 20.0 + 2.4 = 22.4 s ★'
          ]);

        var readout = st < 4
          ? 'Tại <b>t = ' + t.toFixed(1) + ' s</b>: ribôxôm đầu <code>R₁</code> ở mốc <code>' + p1 + ' Å</code> và ribôxôm thứ năm <code>R₅</code> ở mốc <code>' + p5 + ' Å</code>.'
          : 'Chốt động học polysome: <code>R₁</code> trượt hết <code>3060 Å</code> trong <code>20,0 s</code> + độ trễ <code>4 × 0,6 = 2,4 s</code> của <code>R₅</code> = <b>22.4 s</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 210: ĐA BỘI 4n, CHUYỂN ĐOẠN ROBERTSONIAN, SONG NHỊ BỘI & ĐẢO ĐOẠN
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_210_chrom_polyploid'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt duyệt qua <code>6</code> cạnh của tứ diện đều biểu diễn <code>4</code> nhiễm sắc thể tương đồng (<code>A₁, A₂, a₁, a₂</code>) ở cây cà chua tứ bội <code>AAaa</code>.',
    '👣 <b>Bước 1/4:</b> Khi giảm phân bình thường tạo giao tử <code>2n</code>, mỗi giao tử ứng với <code>1</code> cạnh nối hai đỉnh trên tứ diện đều gồm <code>6</code> cạnh đẳng xác suất.',
    '🔎 <b>Bước 2/4:</b> Thống kê cả <code>6</code> cạnh của cơ thể <code>AAaa</code>: có <code>1</code> cạnh <code>AA</code>, <code>4</code> cạnh <code>Aa</code> và đúng <code>1</code> cạnh <code>aa</code> ⇒ tỉ lệ giao tử lặn là <code>P(aa) = 1/6</code>.',
    '📐 <b>Bước 3/4:</b> Khi cho cây <code>AAaa</code> tự thụ phấn (<code>♀ AAaa × ♂ AAaa</code>), cây con quả vàng lặn <code>aaaa</code> chỉ xuất hiện khi giao tử cái <code>aa</code> kết hợp giao tử đực <code>aa</code>.',
    '🎯 <b>Bước 4/4:</b> Nhân xác suất hai giao tử lặn độc lập từ bố và mẹ: tỉ lệ cây quả vàng <code>aaaa</code> ở <code>F₁</code> là <code>(1/6) × (1/6)</code> = <b>1/36</b>!'
  ];

  window.VIZ_REGISTRY['bio_210_chrom_polyploid'] = function (mountEl) {
    var edges = [
      { a: 0, b: 1, name: 'A₁–A₂', gam: 'AA' },
      { a: 0, b: 2, name: 'A₁–a₁', gam: 'Aa' },
      { a: 0, b: 3, name: 'A₁–a₂', gam: 'Aa' },
      { a: 1, b: 2, name: 'A₂–a₁', gam: 'Aa' },
      { a: 1, b: 3, name: 'A₂–a₂', gam: 'Aa' },
      { a: 2, b: 3, name: 'a₁–a₂', gam: 'aa' }
    ];
    var pts = [
      { x: 133, y: 82, lbl: 'A₁', col: '#dc2626' },
      { x: 133, y: 134, lbl: 'A₂', col: '#dc2626' },
      { x: 68, y: 176, lbl: 'a₁', col: '#d97706' },
      { x: 198, y: 176, lbl: 'a₂', col: '#d97706' }
    ];
    createBioLab(mountEl, {
      aria: 'Mô hình tứ diện đều 6 cạnh giảm phân cây tứ bội AAaa tự thụ phấn',
      sliderLabel: 'Chọn cạnh giao tử 2n (1..6):',
      min: 1, max: 6, step: 1, initVal: 2,
      formatVal: function (v) {
        var e = edges[v - 1];
        return 'Cạnh #' + v + ' (' + e.name + ' ⟶ ' + e.gam + ')';
      },
      stagePreset: function (st) {
        if (st === 0) return { val: 2 };
        if (st === 1) return { val: 1 };
        return { val: 6 };
      },
      render: function (st, idx) {
        var cur = edges[idx - 1];
        var linesHtml = edges.map(function (e, i) {
          var pA = pts[e.a];
          var pB = pts[e.b];
          var sel = (i + 1) === idx;
          var col = sel ? (e.gam === 'aa' ? '#059669' : '#0284c7') : '#94a3b8';
          var sw = sel ? '3.2' : '1.4';
          var dash = (i === 1 || i === 2) && !sel ? '3 2' : 'none';
          return '<line x1="' + pA.x + '" y1="' + pA.y + '" x2="' + pB.x + '" y2="' + pB.y + '" stroke="' + col + '" stroke-width="' + sw + '" stroke-dasharray="' + dash + '"/>';
        }).join('');
        var nodesHtml = pts.map(function (p) {
          return (
            '<circle cx="' + p.x + '" cy="' + p.y + '" r="13" fill="var(--card)" stroke="' + p.col + '" stroke-width="2"/>' +
            '<text x="' + p.x + '" y="' + (p.y + 4) + '" font-size="9.4" font-weight="800" fill="' + p.col + '" text-anchor="middle">' + p.lbl + '</text>'
          );
        }).join('');

        var svg =
          svgTopBar('Giảm Phân Tứ Bội 4n: Quy Tắc Tứ Diện 6 Cạnh', 'Phép Lai AAaa × AAaa') +
          '<rect x="16" y="40" width="234" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="133" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Tứ diện 4 alen (A₁, A₂, a₁, a₂)</text>' +
          linesHtml +
          nodesHtml +
          '<text x="133" y="216" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Cạnh #' + idx + ' (' + cur.name + ') ⟶ Giao tử ' + cur.gam + '</text>' +

          '<rect x="260" y="40" width="244" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="382" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Phổ giao tử 2n &amp; xác suất F₁</text>' +
          '<text x="382" y="84" font-size="9.3" font-weight="750" fill="#0284c7" text-anchor="middle">' + (st > 0 ? '6 cạnh: 1 AA : 4 Aa : 1 aa' : '4 đỉnh tạo tổ hợp C(4, 2) = 6 cạnh') + '</text>' +
          '<text x="382" y="112" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">' + (st > 1 ? 'Tần số giao tử lặn: P(aa) = 1/6' : 'Giao tử đang chọn: ' + cur.gam) + '</text>' +
          '<text x="382" y="142" font-size="9.3" font-weight="750" fill="#7c3aed" text-anchor="middle">' + (st > 2 ? 'Tự thụ: ♀ aa (1/6) × ♂ aa (1/6)' : 'Quả vàng cần kiểu gen đồng hợp lặn aaaa') + '</text>' +
          '<text x="382" y="172" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">' + (st > 2 ? 'Tổ hợp hai giao tử lặn độc lập:' : 'Đỏ A trội hoàn toàn so với vàng a') + '</text>' +
          (st === 4
            ? '<rect x="276" y="196" width="212" height="26" rx="6" fill="#10b981"/><text x="382" y="213" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Quả vàng aaaa = 1/36 ★</text>'
            : '<text x="382" y="212" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">Duyệt cạnh #6 để xem giao tử aa</text>') +

          svgStageBanner(st, [
            'Bước 0: Chọn từng cạnh trên tứ diện đều để đọc kiểu gen giao tử lưỡng bội 2n',
            'Bước 1: Sáu cạnh của tứ diện AAaa cho tỉ lệ giao tử 2n là 1 AA : 4 Aa : 1 aa',
            'Bước 2: Chỉ duy nhất cạnh đáy a₁–a₂ tạo giao tử lặn aa ⇒ xác suất P(aa) = 1/6',
            'Bước 3: Tự thụ phấn AAaa × AAaa tạo cây quả vàng aaaa khi cả 2 giao tử đều là aa',
            'Bước 4: Nhân xác suất (1/6) × (1/6) chốt tỉ lệ cây quả vàng F₁ bằng 1/36 ★'
          ]);

        var readout = st < 4
          ? 'Đang xét <b>Cạnh #' + idx + ' (' + cur.name + ')</b>: tạo giao tử lưỡng bội <code>' + cur.gam + '</code> trong tổng số <code>6</code> cạnh của tứ diện.'
          : 'Mỗi bên bố/mẹ <code>AAaa</code> cho giao tử <code>aa = 1/6</code> ⇒ tỉ lệ cây cà chua quả vàng <code>aaaa</code> ở <code>F₁</code> = <b>1/36</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };
  /* Variant 210-2: Balanced Robertsonian Translocation rob(14;21) -> 45 NST */
  window.VARIANT_STAGE_CAPTIONS['210-2'] = {
    title: 'Chuyển Đoạn Robertsonian Cân Bằng rob(14;21) Ở Người Lành Mang Đột Biến',
    guide: 'Kéo thanh trượt tiến trình sáp nhập hai nhiễm sắc thể tâm mút số <code>14</code> và số <code>21</code> để theo dõi sự thay đổi tổng số lượng nhiễm sắc thể trong tế bào sinh dưỡng.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt quan sát bộ nhiễm sắc thể lưỡng bội bình thường ở người (<code>2n = 46</code>) với cặp nhiễm sắc thể tâm mút số <code>14</code> và cặp số <code>21</code> đứng độc lập.',
      '👣 <b>Bước 1/4:</b> Xét riêng nhóm hai cặp số <code>14</code> và <code>21</code>: tế bào bình thường có <code>2</code> chiếc số <code>14</code> và <code>2</code> chiếc số <code>21</code> (tổng <code>4</code> chiếc), cùng <code>42</code> chiếc thuộc các cặp còn lại.',
      '🔎 <b>Bước 2/4:</b> Đột biến chuyển đoạn Robertsonian làm đứt gãy sát tâm động và sáp nhập nhánh dài <code>14q</code> của <code>1</code> chiếc số <code>14</code> với nhánh dài <code>21q</code> của <code>1</code> chiếc số <code>21</code>.',
      '📐 <b>Bước 3/4:</b> Mảnh nhỏ gồm hai nhánh ngắn tâm mút không mang gen thiết yếu bị tiêu biến, để lại trong nhóm này gồm: <code>1</code> chiếc <code>14</code> + <code>1</code> chiếc <code>21</code> + <code>1</code> chiếc lai <code>rob(14;21)</code>.',
      '🎯 <b>Bước 4/4:</b> Cộng <code>42</code> nhiễm sắc thể bình thường khác với <code>3</code> chiếc của nhóm <code>(14; 21)</code>: tế bào sinh dưỡng người lành mang chuyển đoạn có <b>45 NST</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['210-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình chuyển đoạn Robertsonian sáp nhập NST 14 và 21 tạo 45 NST ở người lành',
      sliderLabel: 'Giai đoạn sáp nhập rob(14;21):',
      min: 0, max: 3, step: 1, initVal: 0,
      formatVal: function (v) {
        if (v === 0) return 'Bộ gốc bình thường (2n = 46)';
        if (v === 1) return 'Tiếp cận tâm mút 14 và 21';
        if (v === 2) return 'Nối nhánh dài 14q + 21q';
        return 'Hoàn tất rob(14;21) cân bằng';
      },
      stagePreset: function (st) {
        if (st === 0) return { val: 0 };
        if (st === 1) return { val: 0 };
        if (st === 2) return { val: 2 };
        return { val: 3 };
      },
      render: function (st, ph) {
        var fused = ph > 1;
        var midVisual = fused
          ? '<rect x="127" y="76" width="12" height="32" rx="5" fill="#0284c7"/><circle cx="133" cy="110" r="4.5" fill="#d97706"/><rect x="127" y="113" width="12" height="22" rx="5" fill="#7c3aed"/>' +
            (ph === 2 ? '<circle cx="156" cy="84" r="4" fill="#94a3b8"/>' : '')
          : '<rect x="112" y="80" width="11" height="46" rx="5" fill="#0284c7"/><circle cx="117.5" cy="82" r="3.5" fill="#d97706"/>' +
            '<rect x="142" y="96" width="11" height="30" rx="5" fill="#7c3aed"/><circle cx="147.5" cy="98" r="3.5" fill="#d97706"/>';

        var svg =
          svgTopBar('Chuyển Đoạn Robertsonian Cân Bằng Ở Người', 'Nhóm Tâm Mút 14 & 21') +
          '<rect x="16" y="40" width="234" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="133" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Karyotype nhóm NST số 14 &amp; 21</text>' +
          '<rect x="58" y="80" width="11" height="46" rx="5" fill="#0284c7"/><circle cx="63.5" cy="82" r="3.5" fill="#d97706"/>' +
          midVisual +
          '<rect x="196" y="96" width="11" height="30" rx="5" fill="#7c3aed"/><circle cx="201.5" cy="98" r="3.5" fill="#d97706"/>' +
          '<text x="64" y="160" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">NST 14</text>' +
          '<text x="133" y="160" font-size="9.3" font-weight="800" fill="#059669" text-anchor="middle">' + (fused ? 'rob(14;21)' : '14 + 21 rời') + '</text>' +
          '<text x="202" y="160" font-size="9.3" font-weight="800" fill="#7c3aed" text-anchor="middle">NST 21</text>' +
          '<text x="133" y="190" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">Nhóm (14, 21) hiện có: ' + (fused ? '3 chiếc' : '4 chiếc') + '</text>' +
          '<text x="133" y="216" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">21 cặp NST khác giữ nguyên: 42 chiếc</text>' +

          '<rect x="260" y="40" width="244" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="382" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Kiểm toán số lượng NST tế bào</text>' +
          '<text x="382" y="84" font-size="9.3" font-weight="750" fill="#0284c7" text-anchor="middle">Bộ lưỡng bội chuẩn: 2n = 46 NST</text>' +
          '<text x="382" y="112" font-size="9.3" font-weight="750" fill="#7c3aed" text-anchor="middle">' + (st > 1 ? '2 chiếc (14 và 21) nhập thành 1 chiếc' : 'Gồm 42 NST khác + 2 chiếc 14 + 2 chiếc 21') + '</text>' +
          '<text x="382" y="142" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">' + (st > 2 ? 'Mảnh tâm mút nhỏ không tâm tiêu biến' : 'Bảo toàn vật chất di truyền nhánh dài') + '</text>' +
          '<text x="382" y="172" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">' + (st > 2 ? 'Phép đếm: 46 − 2 + 1 (hoặc 42 + 3)' : 'Kéo thanh trượt sang phải để sáp nhập') + '</text>' +
          (st === 4
            ? '<rect x="276" y="196" width="212" height="26" rx="6" fill="#10b981"/><text x="382" y="213" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Tế bào mang 45 NST ★</text>'
            : '<text x="382" y="212" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">Người mang cân bằng vẫn khỏe mạnh</text>') +

          svgStageBanner(st, [
            'Bước 0: Quan sát bộ NST lưỡng bội chuẩn 2n = 46 trước khi xảy ra chuyển đoạn',
            'Bước 1: Tách riêng 42 NST không liên quan và 4 chiếc tâm mút thuộc cặp 14, 21',
            'Bước 2: Nhánh dài của 1 NST 14 và 1 NST 21 sáp nhập tạo NST kép rob(14;21)',
            'Bước 3: Mảnh vụn nhánh ngắn tiêu biến ⇒ nhóm (14, 21) giảm từ 4 xuống 3 chiếc',
            'Bước 4: Tổng số NST trong tế bào sinh dưỡng là 46 − 2 + 1 = 45 NST ★'
          ]);

        var curTotal = fused ? (st === 0 ? 46 : 45) : 46;
        var readout = st < 4
          ? 'Trạng thái hiện tại: nhóm <code>(14; 21)</code> có <code>' + (fused ? '3' : '4') + '</code> chiếc, đi kèm <code>42</code> chiếc thuộc các cặp còn lại' + (st > 0 ? ' (tổng <code>' + curTotal + ' NST</code>).' : '.')
          : 'Sáp nhập <code>1</code> chiếc số <code>14</code> với <code>1</code> chiếc số <code>21</code> thành <code>rob(14;21)</code> làm bộ NST sinh dưỡng còn đúng <b>45 NST</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 210-3: Amphidiploid Mitotic Anaphase (64 single chromosomes) */
  window.VARIANT_STAGE_CAPTIONS['210-3'] = {
    title: 'Lai Xa & Đa Bội Hóa Song Nhị Bội (2nA = 14 × 2nB = 18) Ở Kỳ Sau Nguyên Phân',
    guide: 'Kéo thanh trượt qua <code>4</code> mốc tiến hóa và phân bào: từ con lai xa bất thụ <code>F₁</code> tới cây song nhị bội và thời điểm tách tâm động ở kỳ sau nguyên phân.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt theo dõi quá trình lai xa giữa loài <code>A (2n_A = 14)</code> với loài <code>B (2n_B = 18)</code> và diễn biến nhiễm sắc thể qua các kỳ nguyên phân.',
      '👣 <b>Bước 1/4:</b> Giao tử đơn bội loài <code>A (n_A = 7)</code> thụ tinh với giao tử loài <code>B (n_B = 9)</code> tạo hợp tử lai xa <code>F₁</code> chứa <code>7 + 9 = 16</code> chiếc không tương đồng.',
      '🔎 <b>Bước 2/4:</b> Đa bội hóa con lai xa bằng <i>colchicine</i> nhân đôi toàn bộ hệ gen tạo loài song nhị bội hữu thụ có bộ nhiễm sắc thể lưỡng bội kép <code>2n = 14 + 18 = 32</code> chiếc.',
      '📐 <b>Bước 3/4:</b> Bước vào nguyên phân, ở kỳ giữa tế bào xếp <code>32</code> nhiễm sắc thể kép trên mặt phẳng xích đạo; sang kỳ sau, mọi tâm động tách đôi hoàn toàn.',
      '🎯 <b>Bước 4/4:</b> Tại kỳ sau nguyên phân (màng tế bào chưa phân cắt), hai nhóm nhiễm sắc thể đơn phân ly về hai cực nâng tổng số lên <code>32 × 2</code> = <b>64 NST đơn</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['210-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình lai xa đa bội hóa tạo cây song nhị bội và đếm NST đơn ở kỳ sau nguyên phân',
      sliderLabel: 'Giai đoạn tế bào học (1..4):',
      min: 1, max: 4, step: 1, initVal: 1,
      formatVal: function (v) {
        if (v === 1) return '1. Con lai xa F₁ (nA + nB = 16)';
        if (v === 2) return '2. Song nhị bội 2nA + 2nB = 32';
        if (v === 3) return '3. Kỳ giữa nguyên phân (32 kép)';
        return '4. Kỳ sau nguyên phân (tách đơn)';
      },
      stagePreset: function (st) {
        if (st === 0) return { val: 1 };
        return { val: st };
      },
      render: function (st, ph) {
        var isAna = ph === 4 && st > 0;
        var cellInner = isAna
          ? '<ellipse cx="133" cy="126" rx="86" ry="44" fill="rgba(16,185,129,0.10)" stroke="#059669" stroke-width="2"/>' +
            '<text x="84" y="130" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">32 đơn ⟵</text>' +
            '<text x="182" y="130" font-size="9.4" font-weight="800" fill="#7c3aed" text-anchor="middle">⟶ 32 đơn</text>'
          : '<circle cx="133" cy="126" r="48" fill="rgba(2,132,199,0.10)" stroke="#0284c7" stroke-width="2"/>' +
            '<text x="133" y="122" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">' + (ph === 1 ? '7A + 9B = 16' : '14A + 18B = 32') + '</text>' +
            '<text x="133" y="140" font-size="9.3" font-weight="750" fill="#7c3aed" text-anchor="middle">' + (ph === 3 ? '(32 NST kép)' : (ph === 1 ? '(Đơn lẻ bất thụ)' : '(Cặp tương đồng)')) + '</text>';

        var svg =
          svgTopBar('Song Nhị Bội (2nA = 14 × 2nB = 18)', 'Nguyên Phân Tế Bào Sinh Dưỡng') +
          '<rect x="16" y="40" width="234" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="133" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Mô hình tế bào qua các mốc</text>' +
          cellInner +
          '<text x="133" y="192" font-size="9.3" font-weight="800" fill="var(--fg)" text-anchor="middle">Loài A: nA = 7 · Loài B: nB = 9</text>' +
          '<text x="133" y="216" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">' + (isAna ? 'Hai cực đang kéo 2 nhóm NST đơn' : 'Xử lý colchicine gấp đôi bộ NST') + '</text>' +

          '<rect x="260" y="40" width="244" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="382" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Chuỗi biến đổi bộ nhiễm sắc thể</text>' +
          '<text x="382" y="84" font-size="9.3" font-weight="750" fill="#0284c7" text-anchor="middle">Lai xa F₁: nA + nB = 7 + 9 = 16 NST</text>' +
          '<text x="382" y="112" font-size="9.3" font-weight="750" fill="#7c3aed" text-anchor="middle">' + (st > 1 ? 'Đa bội hóa: 2nA + 2nB = 32 NST' : 'Đa bội hóa nhân đôi bộ NST con lai') + '</text>' +
          '<text x="382" y="142" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">' + (st > 2 ? 'Kỳ giữa: 32 NST kép xếp mặt xích đạo' : 'Nhân đôi ở pha S tạo các NST kép') + '</text>' +
          '<text x="382" y="172" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">' + (st > 2 ? 'Kỳ sau: mỗi NST kép tách thành 2 đơn' : 'Kéo thanh trượt để tiến tới kỳ sau') + '</text>' +
          (st === 4
            ? '<rect x="276" y="196" width="212" height="26" rx="6" fill="#10b981"/><text x="382" y="213" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Kỳ sau: 32 × 2 = 64 NST đơn ★</text>'
            : '<text x="382" y="212" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">Chưa chia tế bào chất ở kỳ sau</text>') +

          svgStageBanner(st, [
            'Bước 0: Quan sát hợp tử lai xa nhận giao tử nA = 7 và nB = 9 từ hai loài bố mẹ',
            'Bước 1: Con lai xa ban đầu chứa nA + nB = 7 + 9 = 16 chiếc NST đơn lẻ bất thụ',
            'Bước 2: Đa bội hóa tạo cây song nhị bội hữu thụ mang 14 + 18 = 32 NST sinh dưỡng',
            'Bước 3: Kỳ giữa nguyên phân có 32 NST kép; bước sang kỳ sau tâm động tách đôi',
            'Bước 4: Tế bào kỳ sau nguyên phân chứa tổng cộng 32 × 2 = 64 NST đơn ★'
          ]);

        var readout = st < 4
          ? 'Mốc đang xét: từ con lai xa <code>7 + 9 = 16 NST</code> đa bội hóa thành cây song nhị bội <code>2n = 32 NST</code> trước khi tách tâm động.'
          : 'Ở kỳ sau nguyên phân của cây song nhị bội (<code>2n = 32</code>), mọi NST kép tách đôi thành <b>64 NST đơn</b> phân ly về hai cực.';
        return { svg: svg, readout: readout };
      }
    });
  };
  /* Variant 210-4: Paracentric Inversion Loop Crossover -> 20% Dead Sperm */
  window.VARIANT_STAGE_CAPTIONS['210-4'] = {
    title: 'Vòng Đảo Đoạn Ngoài Tâm Động & Tỉ Lệ Tinh Trùng Bất Thường Do Trao Đổi Chéo',
    guide: 'Kéo thanh trượt thay đổi tỉ lệ phần trăm tế bào sinh tinh xảy ra trao đổi chéo đơn bên trong vòng đảo đoạn ngoài tâm động để tính tỉ lệ giao tử mất–lặp đoạn bị chết.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt tần suất tế bào sinh tinh có trao đổi chéo đơn trong vòng đảo đoạn ngoài tâm động để quan sát sự hình thành cầu hai tâm động và mảnh không tâm.',
      '👣 <b>Bước 1/4:</b> Mỗi tế bào sinh tinh không xảy ra trao đổi chéo trong vòng đảo đoạn tạo ra <code>4</code> tinh trùng đều cân bằng gen (<code>2</code> chuẩn + <code>2</code> mang đảo đoạn sống bình thường).',
      '🔎 <b>Bước 2/4:</b> Ngược lại, mỗi tế bào sinh tinh có <code>1</code> trao đổi chéo đơn trong vòng đảo đoạn tạo <code>2</code> tinh trùng cân bằng sống sót và <code>2</code> tinh trùng mất–lặp đoạn bị chết (chiếm <code>50%</code>).',
      '📐 <b>Bước 3/4:</b> Công thức tổng quát: tỉ lệ tinh trùng bất thường bị chết bằng một nửa tỉ lệ tế bào sinh tinh có trao đổi chéo đơn bên trong vòng đảo đoạn.',
      '🎯 <b>Bước 4/4:</b> Với <code>40%</code> tế bào sinh tinh xảy ra trao đổi chéo đơn trong vòng đảo đoạn, tỉ lệ tinh trùng bất thường bị chết là <code>40% × (2/4)</code> = <b>20%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['210-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình trao đổi chéo trong vòng đảo đoạn ngoài tâm động và tỉ lệ tinh trùng bất thụ',
      sliderLabel: 'Tế bào sinh tinh có TĐC f (%):',
      min: 10, max: 60, step: 10, initVal: 30,
      formatVal: function (v) { return 'f = ' + v + '% tế bào có TĐC'; },
      stagePreset: function (st) {
        if (st === 0 || st === 1) return { val: 30 };
        if (st === 2) return { val: 50 };
        return { val: 40 };
      },
      render: function (st, f) {
        var deadPct = f * 0.5;
        var noCoPct = 100 - f;
        var svg =
          svgTopBar('Đảo Đoạn Ngoài Tâm Động (Dị Hợp Tử)', 'Trao Đổi Chéo Đơn Trong Vòng') +
          '<rect x="16" y="40" width="234" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="133" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Vòng tiếp hợp đảo đoạn giảm phân I</text>' +
          '<line x1="36" y1="112" x2="226" y2="112" stroke="#0284c7" stroke-width="3"/>' +
          '<circle cx="52" cy="112" r="5.5" fill="#d97706"/>' +
          '<path d="M36,126 L96,126 C110,72 178,72 192,126 L226,126" fill="none" stroke="#7c3aed" stroke-width="2.6"/>' +
          '<circle cx="52" cy="126" r="5.5" fill="#d97706"/>' +
          '<text x="144" y="96" font-size="9.8" font-weight="900" fill="#dc2626" text-anchor="middle">✕ TĐC</text>' +
          '<text x="133" y="158" font-size="9.3" font-weight="750" fill="#059669" text-anchor="middle">2 crômatit không TĐC ⟶ 2 tinh trùng sống</text>' +
          '<text x="133" y="186" font-size="9.3" font-weight="750" fill="#dc2626" text-anchor="middle">1 cầu hai tâm + 1 mảnh không tâm ⟶ chết</text>' +
          '<text x="133" y="214" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">Nhóm không TĐC (' + noCoPct + '%): 100% sống</text>' +

          '<rect x="260" y="40" width="244" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="382" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Hạch toán tỉ lệ tinh trùng chết</text>' +
          '<text x="382" y="84" font-size="9.3" font-weight="750" fill="#059669" text-anchor="middle">Không TĐC: ' + noCoPct + '% × 0% = 0% chết</text>' +
          '<text x="382" y="112" font-size="9.3" font-weight="750" fill="#7c3aed" text-anchor="middle">' + (st > 1 ? 'Mỗi tế bào có TĐC: chết 2/4 = 50%' : 'Đang thử tần suất TĐC f = ' + f + '%') + '</text>' +
          '<text x="382" y="142" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">' + (st > 2 ? 'Tỉ lệ chết = f × (2 ÷ 4) = 0,5 × f' : 'Mất–lặp đoạn gây mất cân bằng gen') + '</text>' +
          '<text x="382" y="172" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">' + (st > 2 ? 'Thay số đề bài f = 40% tế bào:' : 'Hao hụt hiện tại: ' + deadPct + '% tinh trùng') + '</text>' +
          (st === 4
            ? '<rect x="276" y="196" width="212" height="26" rx="6" fill="#10b981"/><text x="382" y="213" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">40% × 50% = 20% bất thụ ★</text>'
            : '<text x="382" y="212" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">Tâm động nằm ngoài vòng đảo đoạn</text>') +

          svgStageBanner(st, [
            'Bước 0: Thay đổi tần suất tế bào sinh tinh f xảy ra trao đổi chéo trong vòng đảo',
            'Bước 1: Nhóm tế bào không trao đổi chéo trong vòng đảo cho 100% tinh trùng sống',
            'Bước 2: Mỗi tế bào có 1 TĐC đơn tạo 2 tinh trùng sống và 2 tinh trùng chết (50%)',
            'Bước 3: Tỉ lệ tinh trùng bất thường bị chết luôn bằng f × 50% (tức f ÷ 2)',
            'Bước 4: Với f = 40% tế bào có TĐC, tỉ lệ tinh trùng bị chết là 20% ★'
          ]);

        var readout = st < 4
          ? 'Với <b>f = ' + f + '%</b> tế bào sinh tinh có trao đổi chéo trong vòng đảo: tỉ lệ tinh trùng mất–lặp đoạn bị chết là <code>' + deadPct + '%</code>.'
          : 'Chốt với <code>40%</code> tế bào sinh tinh có TĐC đơn (mỗi tế bào hỏng <code>2/4</code> giao tử): tỉ lệ tinh trùng chết = <b>20%</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 211: LAI ĐA TÍNH TRẠNG MENDEL & XÁC SUẤT CÓ ĐIỀU KIỆN (211-1..4)
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_211_mendel_multigene'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt duyệt qua <code>4</code> trường hợp lặn đơn lẻ trong phép lai <code>4</code> cặp gen phân ly độc lập <code>P: AaBbDdEe × AaBbddee</code>.',
    '👣 <b>Bước 1/4:</b> Tách thành <code>4</code> phép lai đơn độc lập: <code>Aa×Aa</code> cho <code>3/4 A- : 1/4 aa</code>; <code>Bb×Bb</code> cho <code>3/4 B- : 1/4 bb</code>; <code>Dd×dd</code> và <code>Ee×ee</code> đều cho <code>1/2</code> trội : <code>1/2</code> lặn.',
    '🔎 <b>Bước 2/4:</b> Hai trường hợp lặn ở cặp lai phân tích (<code>A-B-D-ee</code> và <code>A-B-ddE-</code>) mỗi trường hợp có xác suất <code>(3/4)×(3/4)×(1/2)×(1/2) = 9/64</code>.',
    '📐 <b>Bước 3/4:</b> Hai trường hợp lặn ở cặp dị hợp (<code>A-bbD-E-</code> và <code>aaB-D-E-</code>) mỗi trường hợp có xác suất <code>(3/4)×(1/4)×(1/2)×(1/2) = 3/64</code>.',
    '🎯 <b>Bước 4/4:</b> Cộng <code>4</code> biến cố xung khắc <code>(9 + 9 + 3 + 3) / 64 = 24/64 = 3/8</code>, chốt tỉ lệ trội đúng <code>3/4</code> tính trạng là <b>37.5%</b>!'
  ];

  window.VIZ_REGISTRY['bio_211_mendel_multigene'] = function (mountEl) {
    var cases = [
      { code: 'A-B-D-ee', num: 9, rec: 3 },
      { code: 'A-B-ddE-', num: 9, rec: 2 },
      { code: 'A-bbD-E-', num: 3, rec: 1 },
      { code: 'aaB-D-E-', num: 3, rec: 0 }
    ];
    createBioLab(mountEl, {
      aria: 'Mô hình phép lai 4 cặp gen phân ly độc lập tính xác suất trội đúng 3 trong 4 tính trạng',
      sliderLabel: 'Chọn nhánh trội 3 · lặn 1 (1..4):',
      min: 1, max: 4, step: 1, initVal: 1,
      formatVal: function (v) { return 'Nhánh #' + v + ': ' + cases[v - 1].code + ' (' + cases[v - 1].num + '/64)'; },
      stagePreset: function (st) {
        if (st === 0 || st === 1) return { val: 1 };
        if (st === 2) return { val: 2 };
        return { val: 3 };
      },
      render: function (st, idx) {
        var c = cases[idx - 1];
        var loci = [
          { dom: 'A- (3/4)', rec: 'aa (1/4)', cx: 46 },
          { dom: 'B- (3/4)', rec: 'bb (1/4)', cx: 104 },
          { dom: 'D- (1/2)', rec: 'dd (1/2)', cx: 162 },
          { dom: 'E- (1/2)', rec: 'ee (1/2)', cx: 220 }
        ];
        var cards = loci.map(function (L, i) {
          var isRec = i === c.rec;
          var col = isRec ? '#d97706' : '#0284c7';
          var txt = isRec ? L.rec.split(' ')[0] : L.dom.split(' ')[0];
          var fr = isRec ? (i < 2 ? '1/4' : '1/2') : (i < 2 ? '3/4' : '1/2');
          return (
            '<rect x="' + (L.cx - 24) + '" y="76" width="48" height="48" rx="6" fill="var(--card-alt)" stroke="' + col + '" stroke-width="1.6"/>' +
            '<text x="' + L.cx + '" y="95" font-size="9.4" font-weight="800" fill="' + col + '" text-anchor="middle">' + txt + '</text>' +
            '<text x="' + L.cx + '" y="115" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">' + fr + '</text>'
          );
        }).join('');

        var svg =
          svgTopBar('Phép Lai 4 Cặp Gen: AaBbDdEe × AaBbddee', 'Trội Đúng 3/4 Tính Trạng') +
          '<rect x="16" y="40" width="234" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="133" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Tích xác suất nhánh #' + idx + ' (' + c.code + ')</text>' +
          cards +
          '<text x="133" y="156" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Xác suất nhánh #' + idx + ' = ' + c.num + '/64</text>' +
          '<text x="133" y="186" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">Lam: 3 tính trạng trội · Cam: 1 lặn</text>' +
          '<text x="133" y="214" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">Có C(4, 3) = 4 nhánh xung khắc</text>' +

          '<rect x="260" y="40" width="244" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="382" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Tổng hợp 4 trường hợp xung khắc</text>' +
          '<text x="382" y="84" font-size="9.3" font-weight="750" fill="#0284c7" text-anchor="middle">A-, B- = 3/4 · D-, E- = 1/2</text>' +
          '<text x="382" y="112" font-size="9.3" font-weight="750" fill="#7c3aed" text-anchor="middle">' + (st > 1 ? 'Lặn ở D hoặc E: 9/64 + 9/64 = 18/64' : 'Nhân xác suất 4 lôcut độc lập') + '</text>' +
          '<text x="382" y="142" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">' + (st > 2 ? 'Lặn ở A hoặc B: 3/64 + 3/64 = 6/64' : 'Duyệt 4 nhánh để xem từng tích số') + '</text>' +
          '<text x="382" y="172" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">' + (st > 2 ? 'Cộng 4 nhánh: (18 + 6) ÷ 64' : 'Các nhánh đôi một xung khắc nhau') + '</text>' +
          (st === 4
            ? '<rect x="276" y="196" width="212" height="26" rx="6" fill="#10b981"/><text x="382" y="213" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">24/64 = 3/8 = 37.5% ★</text>'
            : '<text x="382" y="212" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">Kéo thanh trượt kiểm tra cả 4 nhánh</text>') +

          svgStageBanner(st, [
            'Bước 0: Chọn từng nhánh tổ hợp mang đúng 3 tính trạng trội và 1 tính trạng lặn',
            'Bước 1: Xác suất trội từng cặp lần lượt là 3/4 (A), 3/4 (B), 1/2 (D) và 1/2 (E)',
            'Bước 2: Lặn ở E hoặc D cho 2 nhánh lớn, mỗi nhánh bằng (3/4)²×(1/2)² = 9/64',
            'Bước 3: Lặn ở B hoặc A cho 2 nhánh nhỏ, mỗi nhánh bằng (3/4)(1/4)(1/2)² = 3/64',
            'Bước 4: Cộng 4 nhánh (9 + 9 + 3 + 3)/64 = 24/64 = 3/8 = 37.5% ★'
          ]);

        var readout = st < 4
          ? 'Đang xét <b>Nhánh #' + idx + ' (' + c.code + ')</b>: tích xác suất độc lập bằng <code>' + c.num + '/64</code>.'
          : 'Tổng <code>4</code> trường hợp trội đúng <code>3/4</code> tính trạng: <code>(9 + 9 + 3 + 3)/64 = 24/64</code> = <b>37.5%</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 211-2: Number of Genotypes in AaBbDd x AaBbdd (3 x 3 x 2 = 18) */
  window.VARIANT_STAGE_CAPTIONS['211-2'] = {
    title: 'Đếm Số Loại Kiểu Gen Tối Đa Ở Đời Con F₁: Phép Lai AaBbDd × AaBbdd',
    guide: 'Kéo thanh trượt mở rộng dần số cặp gen phân ly độc lập từ <code>1</code> tới <code>3</code> cặp để kiểm chứng quy tắc nhân số loại kiểu gen thành phần.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt mở rộng từng lôcut gen phân ly độc lập trong phép lai <code>P: AaBbDd × AaBbdd</code> để theo dõi sự nhân lên của không gian kiểu gen.',
      '👣 <b>Bước 1/4:</b> Xét riêng cặp gen thứ nhất <code>Aa × Aa</code>: tạo ra tối đa <code>3</code> loại kiểu gen khác nhau ở <code>F₁</code> gồm <code>AA, Aa, aa</code>.',
      '🔎 <b>Bước 2/4:</b> Xét tiếp cặp gen thứ hai <code>Bb × Bb</code> cũng cho <code>3</code> loại kiểu gen (<code>BB, Bb, bb</code>) ⇒ gộp hai cặp đầu đã có <code>3 × 3 = 9</code> kiểu gen.',
      '📐 <b>Bước 3/4:</b> Xét cặp gen thứ ba <code>Dd × dd</code> (lai phân tích một cặp gen): đời con tạo ra đúng <code>2</code> loại kiểu gen là <code>Dd</code> và <code>dd</code>.',
      '🎯 <b>Bước 4/4:</b> Vì <code>3</code> cặp gen phân ly độc lập trên <code>3</code> cặp NST khác nhau, tổng số loại kiểu gen tối đa ở <code>F₁</code> là <code>3 × 3 × 2</code> = <b>18 kiểu gen</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['211-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình đếm số kiểu gen tối đa của phép lai 3 cặp gen phân ly độc lập AaBbDd x AaBbdd',
      sliderLabel: 'Số cặp gen nhân gộp (1..3):',
      min: 1, max: 3, step: 1, initVal: 1,
      formatVal: function (v) { return v === 1 ? '1 cặp (Aa×Aa: 3 KG)' : (v === 2 ? '2 cặp (3×3 = 9 KG)' : 'Đủ 3 cặp gen độc lập'); },
      stagePreset: function (st) { return st < 2 ? { val: 1 } : (st === 2 ? { val: 2 } : { val: 3 }); },
      render: function (st, m) {
        var curKg = m === 1 ? 3 : (m === 2 ? 9 : (st === 0 ? 9 : 18));
        var svg =
          svgTopBar('Đếm Kiểu Gen Đời F₁: AaBbDd × AaBbdd', 'Quy Tắc Nhân Độc Lập') +
          '<rect x="16" y="40" width="234" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="133" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Tách riêng từng cặp alen ở P</text>' +
          '<rect x="30" y="70" width="206" height="34" rx="6" fill="rgba(2,132,199,0.14)" stroke="#0284c7" stroke-width="1.5"/>' +
          '<text x="133" y="91" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">1. Aa × Aa ⟶ {AA, Aa, aa} (3 KG)</text>' +
          '<rect x="30" y="114" width="206" height="34" rx="6" fill="rgba(124,58,237,0.14)" stroke="#7c3aed" stroke-width="1.5" opacity="' + (m > 1 ? '1' : '0.35') + '"/>' +
          '<text x="133" y="135" font-size="9.3" font-weight="800" fill="#7c3aed" text-anchor="middle" opacity="' + (m > 1 ? '1' : '0.45') + '">2. Bb × Bb ⟶ {BB, Bb, bb} (3 KG)</text>' +
          '<rect x="30" y="158" width="206" height="34" rx="6" fill="rgba(217,119,6,0.14)" stroke="#d97706" stroke-width="1.5" opacity="' + (m > 2 ? '1' : '0.35') + '"/>' +
          '<text x="133" y="179" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle" opacity="' + (m > 2 ? '1' : '0.45') + '">3. Dd × dd ⟶ {Dd, dd} (2 KG)</text>' +
          '<text x="133" y="216" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">Ba cặp gen trên 3 cặp NST thường</text>' +

          '<rect x="260" y="40" width="244" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="382" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Cây tổ hợp kiểu gen tích lũy</text>' +
          '<text x="382" y="84" font-size="9.3" font-weight="750" fill="#0284c7" text-anchor="middle">Lôcut 1 (A/a): N₁ = 3 kiểu gen</text>' +
          '<text x="382" y="112" font-size="9.3" font-weight="750" fill="#7c3aed" text-anchor="middle">' + (st > 1 ? 'Gộp A &amp; B: 3 × 3 = 9 kiểu gen' : 'Lôcut 2 (B/b) phân ly độc lập A/a') + '</text>' +
          '<text x="382" y="142" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">' + (st > 2 ? 'Lôcut 3 (Dd × dd): N₃ = 2 kiểu gen' : 'Mỗi nhánh kiểu gen nhân tiếp với N₃') + '</text>' +
          '<text x="382" y="172" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">' + (st > 2 ? 'Công thức nhân: N = N₁ × N₂ × N₃' : 'Đang gộp ' + m + ' cặp gen đầu tiên') + '</text>' +
          (st === 4
            ? '<rect x="276" y="196" width="212" height="26" rx="6" fill="#10b981"/><text x="382" y="213" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">3 × 3 × 2 = 18 kiểu gen ★</text>'
            : '<text x="382" y="212" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">Tăng số cặp gen trên thanh trượt</text>') +

          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt mở rộng dần số cặp gen được đưa vào phép nhân tổ hợp',
            'Bước 1: Cặp dị hợp thứ nhất Aa × Aa tạo 3 loại kiểu gen (1 AA : 2 Aa : 1 aa)',
            'Bước 2: Cặp dị hợp thứ hai Bb × Bb tạo 3 kiểu gen ⇒ hai cặp đầu có 3 × 3 = 9',
            'Bước 3: Cặp thứ ba Dd × dd chỉ cho 2 loại kiểu gen là Dd và dd',
            'Bước 4: Nhân độc lập cả 3 cặp chốt 3 × 3 × 2 = 18 kiểu gen ở đời F₁ ★'
          ]);

        var readout = st < 4
          ? 'Khi xét <b>' + m + ' cặp gen</b> đầu tiên: không gian tổ hợp thu được <code>' + curKg + '</code> loại kiểu gen.'
          : 'Tách <code>3</code> cặp độc lập <code>(Aa×Aa) × (Bb×Bb) × (Dd×dd)</code> cho tối đa <code>3 × 3 × 2</code> = <b>18 kiểu gen</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };
  /* Variant 211-3: Conditional Probability P(AABB | A-B-) = 1/9 */
  window.VARIANT_STAGE_CAPTIONS['211-3'] = {
    title: 'Xác Suất Có Điều Kiện Mendel: Chọn Hạt Thuần Chủng AABB Trong Nhóm Vàng, Trơn',
    guide: 'Kéo thanh trượt thu hẹp dần không gian mẫu từ <code>16</code> ô bảng Punnett của phép tự thụ <code>AaBb × AaBb</code> về riêng <code>9</code> ô hạt vàng, trơn <code>(A-B-)</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt quan sát bảng Punnett <code>4 × 4 = 16</code> tổ hợp giao tử đồng khả năng khi cho đậu Hà Lan dị hợp hai cặp gen <code>AaBb</code> tự thụ phấn.',
      '👣 <b>Bước 1/4:</b> Trên toàn bộ quần thể <code>F₁</code>, kiểu hình hạt vàng, trơn mang ít nhất một alen trội ở mỗi lôcut (<code>A-B-</code>) chiếm tỉ lệ <code>(3/4) × (3/4) = 9/16</code> (ứng với <code>9</code> ô).',
      '🔎 <b>Bước 2/4:</b> Khi đề bài chỉ chọn ngẫu nhiên trong các hạt vàng, trơn <code>F₁</code>, không gian mẫu thu hẹp từ <code>16</code> ô xuống còn đúng <code>9</code> ô đồng khả năng thuộc nhóm <code>A-B-</code>.',
      '📐 <b>Bước 3/4:</b> Trong nhóm <code>A-B-</code> (<code>1 AABB : 2 AABb : 2 AaBB : 4 AaBb</code>), chỉ có duy nhất <code>1</code> ô góc trái trên mang kiểu gen thuần chủng cả hai cặp <code>AABB</code> (<code>1/16</code> toàn bảng).',
      '🎯 <b>Bước 4/4:</b> Lấy tỉ số xác suất có điều kiện <code>P(AABB | A-B-) = (1/16) ÷ (9/16)</code>, chốt xác suất hạt vàng, trơn đó thuần chủng là <b>1/9</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['211-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Bảng Punnett 16 ô thu hẹp không gian mẫu tính xác suất có điều kiện AABB trong nhóm A-B-',
      sliderLabel: 'Chế độ lọc không gian mẫu (1..3):',
      min: 1, max: 3, step: 1, initVal: 1,
      formatVal: function (v) { return v === 1 ? '1. Toàn bảng F₁ (16 ô)' : (v === 2 ? '2. Lọc hạt vàng, trơn A-B- (9 ô)' : '3. Ô thuần chủng AABB'); },
      stagePreset: function (st) { return st < 2 ? { val: 1 } : (st === 2 ? { val: 2 } : { val: 3 }); },
      render: function (st, modeV) {
        var cells = [];
        var r, c;
        for (r = 0; r < 4; r++) {
          for (c = 0; c < 4; c++) {
            var hasA = (r < 2) || (c < 2);
            var hasB = (r === 0) || (r === 2) || (c === 0) || (c === 2);
            var isAB = hasA && hasB;
            var isPure = (r === 0) && (c === 0);
            var fill = isPure && modeV === 3 ? '#10b981' : (isAB ? 'rgba(217,119,6,0.34)' : 'rgba(148,163,184,0.16)');
            var stroke = isPure && modeV === 3 ? '#059669' : (isAB ? '#d97706' : '#94a3b8');
            var op = (modeV > 1 && !isAB) ? '0.22' : '1';
            cells.push('<rect x="' + (69 + c * 33) + '" y="' + (68 + r * 24) + '" width="28" height="19" rx="4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4" opacity="' + op + '"/>');
          }
        }
        var svg =
          svgTopBar('Bảng Punnett AaBb × AaBb (16 Tổ Hợp)', 'Xác Suất Có Điều Kiện') +
          '<rect x="16" y="40" width="234" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="133" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Lưới 16 tổ hợp giao tử (AB, Ab, aB, ab)</text>' +
          cells.join('') +
          '<text x="133" y="186" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">Cam: 9 ô vàng, trơn A-B- (9/16)</text>' +
          '<text x="133" y="214" font-size="9.3" font-weight="750" fill="#059669" text-anchor="middle">Xanh lục: 1 ô thuần chủng AABB (1/16)</text>' +
          '<rect x="260" y="40" width="244" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="382" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Công thức Bayes / Không gian mẫu con</text>' +
          '<text x="382" y="84" font-size="9.3" font-weight="750" fill="#0284c7" text-anchor="middle">P(A-B-) = (3/4) × (3/4) = 9/16</text>' +
          '<text x="382" y="112" font-size="9.3" font-weight="750" fill="#d97706" text-anchor="middle">' + (st > 1 ? 'Không gian mẫu mới: 9 ô A-B-' : 'Loại bỏ 7 ô xanh hoặc nhăn khỏi mẫu') + '</text>' +
          '<text x="382" y="142" font-size="9.3" font-weight="800" fill="#7c3aed" text-anchor="middle">' + (st > 2 ? 'Biến cố thuận lợi AABB: 1 ô (1/16)' : 'Tách riêng: P(AA|A-) × P(BB|B-)') + '</text>' +
          '<text x="382" y="172" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">' + (st > 2 ? 'Tỉ số: (1/16) ÷ (9/16) = (1/3)×(1/3)' : 'Đang hiển thị chế độ lọc #' + modeV) + '</text>' +
          (st === 4
            ? '<rect x="276" y="196" width="212" height="26" rx="6" fill="#10b981"/><text x="382" y="213" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">P(AABB | A-B-) = 1/9 ★</text>'
            : '<text x="382" y="212" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">Kéo thanh trượt để thu hẹp 9 ô</text>') +
          svgStageBanner(st, [
            'Bước 0: Quan sát 16 ô tổ hợp giao tử của phép tự thụ phấn hai cặp gen AaBb',
            'Bước 1: Nhóm hạt vàng, trơn A-B- chiếm 9 trong tổng số 16 ô tổ hợp (9/16)',
            'Bước 2: Thu hẹp không gian mẫu về đúng 9 ô đồng khả năng mang kiểu hình A-B-',
            'Bước 3: Trong 9 ô vàng, trơn đó chỉ có duy nhất 1 ô mang kiểu gen thuần AABB',
            'Bước 4: Xác suất hạt vàng, trơn F₁ thuần chủng AABB bằng (1/16)÷(9/16) = 1/9 ★'
          ]);
        var readout = st < 4
          ? 'Chế độ <b>#' + modeV + '</b>: nhóm hạt vàng, trơn <code>A-B-</code> gồm <code>9</code> ô trên tổng <code>16</code> ô của bảng Punnett.'
          : 'Trong <code>9</code> phần hạt vàng, trơn <code>A-B-</code> chỉ có <code>1</code> phần <code>AABB</code> ⇒ xác suất thuần chủng = <b>1/9</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 211-4: Phenotype Frequency A-bbD- in AaBbDd x AabbDd -> 28.125% */
  window.VARIANT_STAGE_CAPTIONS['211-4'] = {
    title: 'Tỉ Lệ Kiểu Hình A-bbD- Ở Đời F₁ Của Phép Lai Ba Cặp Gen AaBbDd × AabbDd',
    guide: 'Kéo thanh trượt nhân tích lũy xác suất kiểu hình từng cặp tính trạng của phép lai <code>AaBbDd × AabbDd</code> đối chiếu với cơ thể mẫu <code>AabbDd</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt tách phép lai <code>3</code> cặp gen độc lập <code>P: AaBbDd × AabbDd</code> thành <code>3</code> phép lai đơn để xác định kiểu hình mục tiêu giống <code>AabbDd</code>.',
      '👣 <b>Bước 1/4:</b> Cơ thể <code>AabbDd</code> biểu hiện kiểu hình trội <code>A-</code>, lặn <code>bb</code> và trội <code>D-</code>; ở cặp thứ nhất <code>Aa × Aa</code> cho tỉ lệ trội <code>P(A-) = 3/4 = 75%</code>.',
      '🔎 <b>Bước 2/4:</b> Ở cặp thứ hai <code>Bb × bb</code>, tỉ lệ kiểu hình lặn <code>P(bb) = 1/2 = 50%</code> ⇒ nhân hai cặp đầu được <code>(3/4) × (1/2) = 3/8 = 37,5%</code>.',
      '📐 <b>Bước 3/4:</b> Ở cặp thứ ba <code>Dd × Dd</code>, tỉ lệ kiểu hình trội <code>P(D-) = 3/4 = 75%</code>; do <code>3</code> cặp gen phân ly độc lập nên ta nhân cả ba xác suất lại.',
      '🎯 <b>Bước 4/4:</b> Tính tích <code>P(A-bbD-) = (3/4) × (1/2) × (3/4) = 9/32 = 0,28125</code>, chốt tỉ lệ cá thể giống kiểu hình <code>AabbDd</code> là <b>28.125%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['211-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình nhân xác suất kiểu hình A-bbD- trong phép lai AaBbDd x AabbDd',
      sliderLabel: 'Tích lũy theo cặp tính trạng (1..3):',
      min: 1, max: 3, step: 1, initVal: 1,
      formatVal: function (v) { return v === 1 ? '1. P(A-) = 3/4' : (v === 2 ? '2. P(A-bb) = 3/8' : '3. Ghép đủ A-bbD-'); },
      stagePreset: function (st) { return st < 2 ? { val: 1 } : (st === 2 ? { val: 2 } : { val: 3 }); },
      render: function (st, m) {
        var pctTxt = m === 1 ? '75,0%' : (m === 2 ? '37,5%' : (st === 0 ? '37,5%' : '28.125%'));
        var svg =
          svgTopBar('Phép Lai AaBbDd × AabbDd', 'Kiểu Hình Đích A-bbD-') +
          '<rect x="16" y="40" width="234" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="133" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Xác suất từng tính trạng độc lập</text>' +
          '<rect x="30" y="72" width="206" height="32" rx="6" fill="rgba(2,132,199,0.14)" stroke="#0284c7" stroke-width="1.5"/>' +
          '<text x="133" y="92" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">Aa × Aa ⟶ P(A-) = 3/4 (75%)</text>' +
          '<rect x="30" y="114" width="206" height="32" rx="6" fill="rgba(217,119,6,0.14)" stroke="#d97706" stroke-width="1.5" opacity="' + (m > 1 ? '1' : '0.35') + '"/>' +
          '<text x="133" y="134" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle" opacity="' + (m > 1 ? '1' : '0.45') + '">Bb × bb ⟶ P(bb) = 1/2 (50%)</text>' +
          '<rect x="30" y="156" width="206" height="32" rx="6" fill="rgba(124,58,237,0.14)" stroke="#7c3aed" stroke-width="1.5" opacity="' + (m > 2 ? '1' : '0.35') + '"/>' +
          '<text x="133" y="176" font-size="9.3" font-weight="800" fill="#7c3aed" text-anchor="middle" opacity="' + (m > 2 ? '1' : '0.45') + '">Dd × Dd ⟶ P(D-) = 3/4 (75%)</text>' +
          '<text x="133" y="216" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">Kiểu hình mẫu AabbDd là A-bbD-</text>' +
          '<rect x="260" y="40" width="244" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="382" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Nhân xác suất kiểu hình độc lập</text>' +
          '<text x="382" y="84" font-size="9.3" font-weight="750" fill="#0284c7" text-anchor="middle">Bước A: P(A-) = 3/4</text>' +
          '<text x="382" y="112" font-size="9.3" font-weight="750" fill="#d97706" text-anchor="middle">' + (st > 1 ? 'Bước A×B: (3/4) × (1/2) = 3/8' : 'Cặp B cần kiểu hình lặn đồng hợp bb') + '</text>' +
          '<text x="382" y="142" font-size="9.3" font-weight="800" fill="#7c3aed" text-anchor="middle">' + (st > 2 ? 'Nhân tiếp P(D-) = 3/4 ⟶ 9/32' : 'Cặp D dị hợp tự lai cho 3/4 trội D-') + '</text>' +
          '<text x="382" y="172" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">' + (st > 2 ? 'Đổi ra %: 9 ÷ 32 × 100%' : 'Tích tạm thời: ' + pctTxt) + '</text>' +
          (st === 4
            ? '<rect x="276" y="196" width="212" height="26" rx="6" fill="#10b981"/><text x="382" y="213" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">9/32 = 28.125% A-bbD- ★</text>'
            : '<text x="382" y="212" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">Kéo thanh trượt ghép đủ 3 tính trạng</text>') +
          svgStageBanner(st, [
            'Bước 0: Xác định tổ hợp kiểu hình của cơ thể AabbDd là trội A-, lặn bb, trội D-',
            'Bước 1: Phép lai đơn Aa × Aa cho xác suất kiểu hình trội P(A-) = 3/4',
            'Bước 2: Phép lai đơn Bb × bb cho P(bb) = 1/2 ⇒ hai cặp đầu đạt 3/8',
            'Bước 3: Nhân tiếp P(D-) = 3/4 từ phép lai Dd × Dd thu được phân số 9/32',
            'Bước 4: Đổi 9/32 sang phần trăm chốt tỉ lệ kiểu hình A-bbD- là 28.125% ★'
          ]);
        var readout = st < 4
          ? 'Đang nhân gộp <b>' + m + ' tính trạng</b> đầu tiên: tỉ lệ tích lũy đạt <code>' + pctTxt + '</code>.'
          : 'Tích ba cặp phân ly độc lập <code>(3/4) × (1/2) × (3/4) = 9/32</code> = <b>28.125%</b> cá thể mang kiểu hình <code>A-bbD-</code>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 212: DI TRUYỀN TẾ BÀO CHẤT CMS, LỤC LẠP, mtDNA & HIỆU ỨNG DÒNG MẸ
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_212_cytoplasmic_cms'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt theo dõi đường truyền tế bào chất bất thụ <code>S</code> qua noãn mẹ và sự phục hồi hữu thụ hạt phấn nhờ alen trội nhân <code>Rf</code> ở cây ngô.',
    '👣 <b>Bước 1/4:</b> Phép lai <code>♀ S(rfrf) × ♂ N(Rfrf)</code> truyền <code>100%</code> tế bào chất <code>S</code> của mẹ cho <code>F₁</code>, tạo <code>1/2 S(Rfrf)</code> hữu thụ và <code>1/2 S(rfrf)</code> bất thụ đực.',
    '🔎 <b>Bước 2/4:</b> Tuyển riêng các cây <code>F₁</code> hữu thụ (chỉ gồm kiểu gen <code>S(Rfrf)</code>) đem tự thụ phấn: <code>♀ S(Rfrf) × ♂ S(Rfrf)</code>.',
    '📐 <b>Bước 3/4:</b> Toàn bộ đời con <code>F₂</code> của nhóm này tiếp tục nhận tế bào chất <code>S</code> từ noãn mẹ <code>F₁</code>, trong khi cặp gen nhân <code>Rfrf × Rfrf</code> phân ly <code>1 RfRf : 2 Rfrf : 1 rfrf</code>.',
    '🎯 <b>Bước 4/4:</b> Cây bất thụ đực chỉ xuất hiện khi tế bào chất <code>S</code> đi kèm đồng hợp lặn <code>rfrf</code>, chiếm đúng <code>1/4</code> đời <code>F₂</code> = <b>25%</b>!'
  ];

  window.VIZ_REGISTRY['bio_212_cytoplasmic_cms'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình bất thụ đực tế bào chất CMS ở ngô và gen nhân phục hồi hữu thụ Rf',
      sliderLabel: 'Thế hệ theo dõi phép lai (1..3):',
      min: 1, max: 3, step: 1, initVal: 1,
      formatVal: function (v) { return v === 1 ? '1. Lai P: ♀S(rfrf) × ♂N(Rfrf)' : (v === 2 ? '2. Chọn F₁ hữu thụ S(Rfrf)' : '3. Tự thụ F₁ ⟶ Phân ly F₂'); },
      stagePreset: function (st) { return st < 2 ? { val: 1 } : (st === 2 ? { val: 2 } : { val: 3 }); },
      render: function (st, g) {
        var svg =
          svgTopBar('Bất Thụ Đực Tế Bào Chất Ngô (CMS)', 'Tương Tác Tế Bào Chất S × Nhân Rf') +
          '<rect x="16" y="40" width="234" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="133" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Truyền tế bào chất S theo dòng mẹ</text>' +
          '<ellipse cx="78" cy="108" rx="34" ry="24" fill="rgba(220,38,38,0.14)" stroke="#dc2626" stroke-width="1.8"/>' +
          '<text x="78" y="112" font-size="9.3" font-weight="800" fill="#dc2626" text-anchor="middle">' + (g === 1 ? '♀ S(rfrf)' : '♀ S(Rfrf)') + '</text>' +
          '<ellipse cx="188" cy="108" rx="34" ry="24" fill="' + (g === 1 ? 'rgba(2,132,199,0.14)' : 'rgba(16,185,129,0.14)') + '" stroke="' + (g === 1 ? '#0284c7' : '#059669') + '" stroke-width="1.8"/>' +
          '<text x="188" y="112" font-size="9.3" font-weight="800" fill="' + (g === 1 ? '#0284c7' : '#059669') + '" text-anchor="middle">' + (g === 1 ? '♂ N(Rfrf)' : '♂ S(Rfrf)') + '</text>' +
          '<text x="133" y="112" font-size="10" font-weight="900" fill="var(--fg)" text-anchor="middle">×</text>' +
          '<text x="133" y="160" font-size="9.3" font-weight="800" fill="#7c3aed" text-anchor="middle">' + (g === 1 ? 'F₁: 50% S(Rfrf) : 50% S(rfrf)' : 'Mọi cây con đều mang tế bào chất S') + '</text>' +
          '<text x="133" y="188" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">S + Rf- ⟶ Hữu thụ (phục hồi phấn)</text>' +
          '<text x="133" y="214" font-size="9.3" font-weight="750" fill="#dc2626" text-anchor="middle">S + rfrf ⟶ Bất thụ đực (hạt phấn lép)</text>' +
          '<rect x="260" y="40" width="244" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="382" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Phân tích kiểu gen nhóm tự thụ F₁</text>' +
          '<text x="382" y="84" font-size="9.3" font-weight="750" fill="#0284c7" text-anchor="middle">F₁: 1/2 S(Rfrf) hữu thụ : 1/2 S(rfrf)</text>' +
          '<text x="382" y="112" font-size="9.3" font-weight="750" fill="#059669" text-anchor="middle">' + (st > 1 ? 'Lọc riêng F₁ hữu thụ: 100% S(Rfrf)' : 'Hạt phấn bố N không truyền TBC N') + '</text>' +
          '<text x="382" y="142" font-size="9.3" font-weight="800" fill="#7c3aed" text-anchor="middle">' + (st > 2 ? 'Tự thụ Rfrf × Rfrf ⟶ 3/4 Rf- : 1/4 rfrf' : 'Cây bất thụ S(rfrf) không tự thụ được') + '</text>' +
          '<text x="382" y="172" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">' + (st > 2 ? 'Ghép TBC S mẹ: 3/4 S(Rf-) : 1/4 S(rfrf)' : 'Chuyển thanh trượt sang thế hệ F₂') + '</text>' +
          (st === 4
            ? '<rect x="276" y="196" width="212" height="26" rx="6" fill="#10b981"/><text x="382" y="213" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Bất thụ đực S(rfrf) = 25% ★</text>'
            : '<text x="382" y="212" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">Noãn truyền 100% tế bào chất mẹ</text>') +
          svgStageBanner(st, [
            'Bước 0: Quan sát quy luật tương tác giữa tế bào chất S và gen nhân phục hồi Rf',
            'Bước 1: Lai ♀S(rfrf) × ♂N(Rfrf) thu F₁ gồm 50% S(Rfrf) hữu thụ và 50% S(rfrf)',
            'Bước 2: Chọn riêng cây F₁ hữu thụ S(Rfrf) cho tự thụ phấn ♀S(Rfrf) × ♂S(Rfrf)',
            'Bước 3: Đời F₂ nhận 100% tế bào chất S và phân ly nhân 3/4 Rf- : 1/4 rfrf',
            'Bước 4: Tỉ lệ cây ngô bất thụ đực S(rfrf) ở đời F₂ chiếm 1/4 = 25% ★'
          ]);
        var readout = st < 4
          ? 'Giai đoạn <b>#' + g + '</b>: noãn mẹ truyền nguyên vẹn tế bào chất <code>S</code>; chỉ những cây mang ít nhất một alen <code>Rf</code> mới có hạt phấn hữu thụ.'
          : 'Tự thụ cây <code>F₁</code> hữu thụ <code>S(Rfrf)</code> cho đời <code>F₂</code> gồm <code>75% S(Rf-)</code> hữu thụ và <b>25%</b> cây bất thụ đực <code>S(rfrf)</code>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 212-2: Random Plastid Segregation C(6,5)/C(10,5) = 1/42 */
  window.VARIANT_STAGE_CAPTIONS['212-2'] = {
    title: 'Phân Ly Ngẫu Nhiên Lục Lạp Cây Hoa Phấn: Tổ Hợp C(6, 5) ÷ C(10, 5)',
    guide: 'Kéo thanh trượt thay đổi số lục lạp trắng <code>w</code> đi vào tế bào con đỉnh (trong tổng số <code>5</code> lục lạp được chia từ hợp tử mang <code>6</code> trắng + <code>4</code> xanh).',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt thử phân chia ngẫu nhiên <code>10</code> lục lạp của hợp tử (gồm <code>6</code> lục lạp đột biến trắng và <code>4</code> lục lạp xanh) thành hai phần bằng nhau <code>5 : 5</code>.',
      '👣 <b>Bước 1/4:</b> Không gian mẫu của lần nguyên phân đầu tiên là tổng số cách chọn ngẫu nhiên <code>5</code> lục lạp bất kỳ từ <code>10</code> lục lạp cho tế bào đỉnh: <code>C(10, 5) = 252</code> cách.',
      '🔎 <b>Bước 2/4:</b> Để chồi phát triển từ tế bào đỉnh thuần khiết màu trắng ngay từ đầu, cả <code>5</code> lục lạp mà tế bào đỉnh nhận được đều phải lấy từ nhóm <code>6</code> lục lạp trắng.',
      '📐 <b>Bước 3/4:</b> Số cách chọn <code>5</code> lục lạp trắng từ <code>6</code> lục lạp trắng (và <code>0</code> lục lạp xanh từ <code>4</code> lục lạp xanh) là <code>C(6, 5) × C(4, 0) = 6 × 1 = 6</code> cách.',
      '🎯 <b>Bước 4/4:</b> Rút gọn phân số xác suất <code>P = 6 / 252 = 1 / 42</code>, chốt xác suất tế bào con đỉnh nhận cả <code>5</code> lục lạp trắng là <b>1/42</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['212-2'] = function (mountEl) {
    var comb = [0, 24, 90, 120, 60, 6];
    createBioLab(mountEl, {
      aria: 'Mô hình phân ly ngẫu nhiên 6 lục lạp trắng và 4 lục lạp xanh khi hợp tử nguyên phân',
      sliderLabel: 'Số lục lạp trắng vào tế bào đỉnh w:',
      min: 1, max: 5, step: 1, initVal: 3,
      formatVal: function (v) { return 'w = ' + v + ' trắng + ' + (5 - v) + ' xanh'; },
      stagePreset: function (st) { return st === 0 ? { val: 3 } : (st === 1 ? { val: 2 } : (st === 2 ? { val: 4 } : { val: 5 })); },
      render: function (st, w) {
        var dots = [];
        var i;
        for (i = 0; i < 5; i++) {
          var isW = i < w;
          dots.push('<circle cx="' + (65 + i * 34) + '" cy="112" r="9" fill="' + (isW ? '#f8fafc' : '#10b981') + '" stroke="' + (isW ? '#64748b' : '#059669') + '" stroke-width="2"/>');
        }
        var ways = st === 0 && w === 5 ? 60 : comb[w];
        var svg =
          svgTopBar('Phân Ly Lục Lạp Cây Hoa Phấn (6 Trắng + 4 Xanh)', 'Chia Đều 5 : 5 Nguyên Phân Đầu') +
          '<rect x="16" y="40" width="234" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="133" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">5 lục lạp đi vào tế bào con đỉnh</text>' +
          '<rect x="36" y="84" width="194" height="56" rx="26" fill="rgba(2,132,199,0.08)" stroke="#0284c7" stroke-width="1.6"/>' +
          dots.join('') +
          '<text x="133" y="166" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">Đang nhận: ' + w + ' trắng + ' + (5 - w) + ' xanh</text>' +
          '<text x="133" y="192" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">Hợp tử gốc: 6 trắng + 4 xanh = 10</text>' +
          '<text x="133" y="216" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">Tế bào đáy nhận 5 lục lạp còn lại</text>' +
          '<rect x="260" y="40" width="244" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="382" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Xác suất siêu bội phân chia bào quan</text>' +
          '<text x="382" y="84" font-size="9.3" font-weight="750" fill="#0284c7" text-anchor="middle">' + (st > 0 ? 'Tổng cách chia: C(10, 5) = 252' : 'Chọn ngẫu nhiên 5 bào quan từ 10') + '</text>' +
          '<text x="382" y="112" font-size="9.3" font-weight="750" fill="#7c3aed" text-anchor="middle">' + (st > 1 ? 'Biến cố đích: w = 5 trắng, 0 xanh' : 'Số tổ hợp nhánh này: ' + ways + ' cách') + '</text>' +
          '<text x="382" y="142" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">' + (st > 2 ? 'Số cách thuận lợi: C(6, 5) = 6 cách' : 'C(6, w) × C(4, 5 − w)') + '</text>' +
          '<text x="382" y="172" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">' + (st > 2 ? 'Rút gọn tối giản: 6 ÷ 252' : 'Tăng w lên 5 để xét chồi trắng') + '</text>' +
          (st === 4
            ? '<rect x="276" y="196" width="212" height="26" rx="6" fill="#10b981"/><text x="382" y="213" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">P = 6/252 = 1/42 ★</text>'
            : '<text x="382" y="212" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">Lục lạp không phân chia đồng đều</text>') +
          svgStageBanner(st, [
            'Bước 0: Thử thay đổi số lục lạp trắng w đi vào tế bào con đỉnh ở lần phân bào đầu',
            'Bước 1: Tổng số cách chọn 5 lục lạp từ 10 lục lạp hợp tử là C(10, 5) = 252',
            'Bước 2: Tế bào đỉnh thuần lục lạp trắng khi nhận đủ w = 5 trắng và 0 xanh',
            'Bước 3: Số cách chọn 5 lục lạp trắng từ 6 lục lạp trắng là C(6, 5) = 6 cách',
            'Bước 4: Rút gọn tỉ số 6 ÷ 252 chốt xác suất tế bào đỉnh thuần trắng là 1/42 ★'
          ]);
        var readout = st < 4
          ? 'Với <b>w = ' + w + ' lục lạp trắng</b> và <code>' + (5 - w) + ' lục lạp xanh</code>: có <code>' + ways + '</code> cách chọn tổ hợp.'
          : 'Tỉ số tổ hợp thuận lợi trên không gian mẫu <code>C(6, 5) ÷ C(10, 5) = 6 ÷ 252</code> = <b>1/42</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 212-3: Maternal mtDNA LHON & Incomplete Penetrance -> 25% */
  window.VARIANT_STAGE_CAPTIONS['212-3'] = {
    title: 'Di Truyền Ti Thể mtDNA Bệnh Thần Kinh Thị Giác Leber (LHON) & Độ Thấm Theo Giới',
    guide: 'Kéo thanh trượt so sánh nhánh sinh con gái (độ thấm <code>10%</code>) và nhánh sinh con trai (độ thấm <code>50%</code>) khi mẹ mang đột biến <code>mtDNA</code> đồng chất.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt chuyển đổi giữa nhánh sinh con gái và nhánh sinh con trai trong phả hệ bệnh thần kinh thị giác Leber (<code>LHON</code>) do đột biến <code>mtDNA</code>.',
      '👣 <b>Bước 1/4:</b> Vì ti thể của hợp tử nhận hoàn toàn từ tế bào chất trứng của mẹ đồng chất đột biến, <code>100%</code> số con sinh ra (cả trai lẫn gái) đều mang <code>mtDNA</code> đột biến.',
      '🔎 <b>Bước 2/4:</b> Với tỉ lệ giới tính tự nhiên <code>1 : 1</code>, xác suất đứa con đầu lòng sinh ra là con trai bằng <code>P(trai) = 1/2 = 50%</code>.',
      '📐 <b>Bước 3/4:</b> Ở nam giới mang <code>mtDNA</code> đột biến, độ thấm biểu hiện thành bệnh lâm sàng <code>LHON</code> là <code>P(bệnh | trai, mtDNA*) = 50%</code> (cao gấp <code>5</code> lần nữ giới).',
      '🎯 <b>Bước 4/4:</b> Nhân chuỗi xác suất có điều kiện <code>100% × 50% × 50% = 0,25</code>, chốt xác suất sinh con đầu lòng là con trai mắc bệnh <code>LHON</code> bằng <b>25%</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['212-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Phả hệ di truyền ti thể mtDNA bệnh LHON theo dòng mẹ và độ thấm phụ thuộc giới tính',
      sliderLabel: 'Nhánh giới tính con đầu lòng (1..2):',
      min: 1, max: 2, step: 1, initVal: 1,
      formatVal: function (v) { return v === 1 ? '1. Nhánh con gái (độ thấm 10%)' : '2. Nhánh con trai (độ thấm 50%)'; },
      stagePreset: function (st) { return st < 2 ? { val: 1 } : { val: 2 }; },
      render: function (st, br) {
        var pen = br === 1 ? 10 : 50;
        var joint = st === 0 && br === 2 ? 5 : (0.5 * pen);
        var svg =
          svgTopBar('Di Truyền Ti Thể LHON (100% Dòng Mẹ)', 'Độ Thấm Nam 50% · Nữ 10%') +
          '<rect x="16" y="40" width="234" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="133" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Sơ đồ truyền mtDNA đột biến từ mẹ</text>' +
          '<circle cx="84" cy="92" r="15" fill="rgba(220,38,38,0.22)" stroke="#dc2626" stroke-width="2"/><text x="84" y="96" font-size="9.3" font-weight="800" fill="#dc2626" text-anchor="middle">♀M*</text>' +
          '<rect x="167" y="77" width="30" height="30" rx="4" fill="rgba(2,132,199,0.16)" stroke="#0284c7" stroke-width="2"/><text x="182" y="96" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">♂B</text>' +
          '<line x1="99" y1="92" x2="167" y2="92" stroke="var(--fg)" stroke-width="1.6"/><line x1="133" y1="92" x2="133" y2="128" stroke="#dc2626" stroke-width="2"/>' +
          '<text x="133" y="152" font-size="9.3" font-weight="800" fill="#dc2626" text-anchor="middle">100% con nhận mtDNA* qua trứng</text>' +
          '<text x="133" y="182" font-size="9.3" font-weight="750" fill="#0284c7" text-anchor="middle">Đang xét: ' + (br === 1 ? 'Con gái (50%) · thấm 10%' : 'Con trai (50%) · thấm 50%') + '</text>' +
          '<text x="133" y="214" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">Tinh trùng bố không truyền mtDNA</text>' +
          '<rect x="260" y="40" width="244" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="382" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Chuỗi xác suất nhân có điều kiện</text>' +
          '<text x="382" y="84" font-size="9.3" font-weight="750" fill="#dc2626" text-anchor="middle">1. Nhận mtDNA* từ mẹ: P₁ = 100%</text>' +
          '<text x="382" y="112" font-size="9.3" font-weight="750" fill="#0284c7" text-anchor="middle">' + (st > 1 ? '2. Giới tính con trai: P₂ = 50%' : 'Tỉ lệ sinh trai : gái = 1 : 1 (50%)') + '</text>' +
          '<text x="382" y="142" font-size="9.3" font-weight="800" fill="#7c3aed" text-anchor="middle">' + (st > 2 ? '3. Độ thấm ở nam: P₃ = 50%' : 'Độ thấm nhánh đang chọn: ' + pen + '%') + '</text>' +
          '<text x="382" y="172" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">' + (st > 2 ? 'Tích P = 1,0 × 0,50 × 0,50' : 'Xác suất nhánh hiện tại: ' + joint + '%') + '</text>' +
          (st === 4
            ? '<rect x="276" y="196" width="212" height="26" rx="6" fill="#10b981"/><text x="382" y="213" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Trai mắc LHON = 25% ★</text>'
            : '<text x="382" y="212" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">Chuyển nhánh #2 để xét con trai</text>') +
          svgStageBanner(st, [
            'Bước 0: So sánh xác suất biểu hiện bệnh LHON giữa nhánh con gái và nhánh con trai',
            'Bước 1: Mẹ đồng chất đột biến truyền 100% mtDNA bệnh cho mọi người con (P₁ = 1)',
            'Bước 2: Xác suất sinh con đầu lòng là con trai bằng P₂ = 1/2 = 50%',
            'Bước 3: Nam giới mang mtDNA đột biến có độ thấm biểu hiện bệnh P₃ = 50%',
            'Bước 4: Nhân 100% × 50% × 50% chốt xác suất sinh con trai mắc LHON là 25% ★'
          ]);
        var readout = st < 4
          ? 'Nhánh <b>' + (br === 1 ? 'con gái' : 'con trai') + '</b>: nhận <code>100% mtDNA*</code>, tỉ lệ giới tính <code>50%</code>, độ thấm <code>' + pen + '%</code>.'
          : 'Tích xác suất <code>P(mtDNA*) × P(trai) × P(bệnh | trai) = 100% × 50% × 50%</code> = <b>25%</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 212-4: Maternal Effect Snail Shell Coiling Limnaea F3 -> 75% Dextral */
  window.VARIANT_STAGE_CAPTIONS['212-4'] = {
    title: 'Hiệu Ứng Dòng Mẹ Ở Ốc Limnaea peregra: Độ Trễ Một Thế Hệ Tới Đời F₃',
    guide: 'Kéo thanh trượt lần lượt qua ba thế hệ <code>F₁ ⟶ F₂ ⟶ F₃</code> từ phép lai <code>♀ dd × ♂ DD</code> để thấy kiểu hình chiều xoắn vỏ luôn lệch pha một thế hệ sau kiểu gen mẹ.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt qua các thế hệ con cháu của phép lai <code>♀ dd</code> (xoắn trái) <code>× ♂ DD</code> (xoắn phải) để quan sát hiện tượng kiểu hình do kiểu gen nhân của mẹ tiền định.',
      '👣 <b>Bước 1/4:</b> Đời <code>F₁</code> có kiểu gen đồng nhất <code>100% Dd</code>, nhưng vì mẹ <code>P</code> có kiểu gen <code>dd</code> định hướng thoi phân cắt trứng nên <code>100%</code> ốc <code>F₁</code> đều mang vỏ xoắn trái.',
      '🔎 <b>Bước 2/4:</b> Cho ốc <code>F₁ (Dd)</code> tự thụ phấn thu đời <code>F₂</code>: kiểu gen nhân phân ly <code>1/4 DD : 2/4 Dd : 1/4 dd</code>, nhưng vì mẹ <code>F₁</code> mang alen trội <code>D</code> nên <code>100%</code> ốc <code>F₂</code> đều xoắn phải.',
      '📐 <b>Bước 3/4:</b> Khi từng cá thể <code>F₂</code> tự thụ đẻ các ổ trứng <code>F₃</code> bằng nhau: nhóm mẹ <code>1/4 DD</code> và <code>2/4 Dd</code> đẻ toàn con xoắn phải, còn nhóm mẹ <code>1/4 dd</code> đẻ toàn con xoắn trái.',
      '🎯 <b>Bước 4/4:</b> Kiểu hình đời <code>F₃</code> phản ánh đúng tỉ lệ kiểu gen của mẹ <code>F₂</code> (<code>1/4 + 2/4 = 3/4</code> trội), chốt ốc <code>F₃</code> vỏ xoắn phải chiếm <b>75%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['212-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình hiệu ứng dòng mẹ chiều xoắn vỏ ốc Limnaea peregra từ P tới F3',
      sliderLabel: 'Thế hệ quan sát (F₁..F₃):',
      min: 1, max: 3, step: 1, initVal: 1,
      formatVal: function (v) { return v === 1 ? 'F₁ (KG Dd · mẹ P là dd)' : (v === 2 ? 'F₂ (1DD:2Dd:1dd · mẹ F₁ là Dd)' : 'F₃ (do kiểu gen mẹ F₂ quyết định)'); },
      stagePreset: function (st) { return st < 2 ? { val: 1 } : (st === 2 ? { val: 2 } : { val: 3 }); },
      render: function (st, g) {
        var phTxt = g === 1 ? '100% vỏ xoắn trái (do mẹ dd)' : (g === 2 ? '100% vỏ xoắn phải (do mẹ Dd)' : (st === 0 ? 'Phụ thuộc tỉ lệ mẹ F₂' : '3/4 phải : 1/4 trái (theo mẹ F₂)'));
        var svg =
          svgTopBar('Hiệu Ứng Dòng Mẹ Ốc Limnaea (D Phải > d Trái)', 'Lai ♀ dd × ♂ DD ⟶ Tự Thụ Tới F₃') +
          '<rect x="16" y="40" width="234" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="133" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Xoắn vỏ thế hệ F' + g + ' (trễ 1 thế hệ)</text>' +
          '<circle cx="133" cy="110" r="34" fill="rgba(124,58,237,0.12)" stroke="#7c3aed" stroke-width="2"/>' +
          '<circle cx="133" cy="110" r="21" fill="none" stroke="#0284c7" stroke-width="2" stroke-dasharray="5 2"/>' +
          '<circle cx="133" cy="110" r="9" fill="#d97706"/>' +
          '<text x="133" y="166" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">' + phTxt + '</text>' +
          '<text x="133" y="192" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">mARN/protein mẹ định hướng thoi phân bào</text>' +
          '<text x="133" y="216" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">Kiểu hình con = Kiểu gen nhân của mẹ</text>' +
          '<rect x="260" y="40" width="244" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="382" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Dịch pha kiểu gen ⟶ kiểu hình</text>' +
          '<text x="382" y="84" font-size="9.3" font-weight="750" fill="#dc2626" text-anchor="middle">P (♀dd × ♂DD) ⟶ F₁: 100% Dd (trái)</text>' +
          '<text x="382" y="112" font-size="9.3" font-weight="750" fill="#0284c7" text-anchor="middle">' + (st > 1 ? 'F₂: 1/4 DD : 2/4 Dd : 1/4 dd (100% phải)' : 'F₁ tự thụ phấn tạo 3 nhóm kiểu gen F₂') + '</text>' +
          '<text x="382" y="142" font-size="9.3" font-weight="800" fill="#7c3aed" text-anchor="middle">' + (st > 2 ? 'Mẹ F₂ (DD + Dd = 3/4) ⟶ F₃ xoắn phải' : 'Mỗi cá thể F₂ tự thụ sinh ổ trứng F₃') + '</text>' +
          '<text x="382" y="172" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">' + (st > 2 ? 'Mẹ F₂ (dd = 1/4) ⟶ F₃ xoắn trái' : 'Kéo thanh trượt tới thế hệ F₃') + '</text>' +
          (st === 4
            ? '<rect x="276" y="196" width="212" height="26" rx="6" fill="#10b981"/><text x="382" y="213" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">F₃ vỏ xoắn phải = 75% ★</text>'
            : '<text x="382" y="212" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">Phân ly 3 : 1 lùi sang đời F₃</text>') +
          svgStageBanner(st, [
            'Bước 0: Theo dõi sự lệch pha một thế hệ giữa kiểu gen nhân và chiều xoắn vỏ ốc',
            'Bước 1: Đời F₁ có kiểu gen 100% Dd nhưng vỏ xoắn trái 100% theo kiểu gen mẹ dd',
            'Bước 2: Đời F₂ có 1/4 DD : 2/4 Dd : 1/4 dd nhưng xoắn phải 100% theo mẹ F₁ (Dd)',
            'Bước 3: Có 3/4 số mẹ F₂ mang alen trội D (DD, Dd) sinh ổ trứng F₃ vỏ xoắn phải',
            'Bước 4: Chốt tỉ lệ ốc vỏ xoắn phải ở thế hệ F₃ bằng 3/4 = 75% ★'
          ]);
        var readout = st < 4
          ? 'Tại thế hệ <b>F' + g + '</b>: ' + phTxt + '.'
          : 'Ở đời <code>F₃</code>, chiều xoắn vỏ biểu hiện theo tỉ lệ kiểu gen của mẹ <code>F₂</code> (<code>3/4 D- : 1/4 dd</code>) ⇒ xoắn phải = <b>75%</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 213: CỐ ĐỊNH ĐẠM RHIZOBIUM, PHÂN NPK, HOAGLAND & ĐỊNH LUẬT LIEBIG
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_213_npk_rhizobium'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt khối lượng <code>NH₃</code> tổng hợp trong nốt sần cây họ Đậu để quan sát lượng <code>ATP</code> tiêu tốn bởi phức hệ enzyme <i>nitrogenase</i>.',
    '👣 <b>Bước 1/4:</b> Phương trình chuẩn cố định đạm sinh học: khử <code>1 mol N₂</code> tạo <code>2 mol NH₃</code> (kèm <code>1 mol H₂</code>) tiêu tốn tối thiểu <code>16 mol ATP</code> ⇒ mỗi <code>1 mmol NH₃</code> tốn <code>8 mmol ATP</code>.',
    '🔎 <b>Bước 2/4:</b> Quy đổi khối lượng sản phẩm <code>m(NH₃) = 68,0 mg</code> với khối lượng mol <code>M = 17,0 g/mol = 17,0 mg/mmol</code>.',
    '📐 <b>Bước 3/4:</b> Số milimol amôniăc được vi khuẩn nốt sần tổng hợp là <code>n(NH₃) = 68,0 ÷ 17,0 = 4,0 mmol</code> (ứng với khử <code>2,0 mmol N₂</code>).',
    '🎯 <b>Bước 4/4:</b> Nhân theo tỉ lệ hợp thức <code>n(ATP) = 4,0 × 8</code> (hoặc <code>2,0 × 16</code>), chốt lượng <code>ATP</code> tối thiểu tiêu tốn là <b>32 mmol</b>!'
  ];

  window.VIZ_REGISTRY['bio_213_npk_rhizobium'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình nốt sần Rhizobium cố định đạm N2 thành NH3 tiêu tốn 16 ATP trên mỗi N2',
      sliderLabel: 'Khối lượng NH₃ tổng hợp (mg):',
      min: 17, max: 85, step: 17, initVal: 34,
      formatVal: function (v) { return v + ',0 mg NH₃ (' + (v / 17).toFixed(1) + ' mmol)'; },
      stagePreset: function (st) { return st === 0 ? { val: 34 } : (st === 1 ? { val: 17 } : (st === 2 ? { val: 51 } : { val: 68 })); },
      render: function (st, mg) {
        var mmolNh3 = mg / 17;
        var mmolAtp = st === 0 && mg === 68 ? 16 : (mmolNh3 * 8);
        var svg =
          svgTopBar('Nốt Sần Họ Đậu Rhizobium (Nitrogenase)', 'N₂ + 8H⁺ + 8e⁻ + 16 ATP ⟶ 2 NH₃ + H₂') +
          '<rect x="16" y="40" width="234" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="133" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Bacteroid &amp; Leghemoglobin khử N₂</text>' +
          '<ellipse cx="133" cy="110" rx="68" ry="34" fill="rgba(220,38,38,0.12)" stroke="#dc2626" stroke-width="2"/>' +
          '<text x="133" y="114" font-size="9.4" font-weight="800" fill="#dc2626" text-anchor="middle">N₂ + 16 ATP ⟶ 2 NH₃ + H₂</text>' +
          '<text x="133" y="164" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">Sản lượng: ' + mg + ',0 mg = ' + mmolNh3.toFixed(1) + ' mmol NH₃</text>' +
          '<text x="133" y="190" font-size="9.3" font-weight="750" fill="#d97706" text-anchor="middle">Chi phí hiện tại: ' + mmolAtp + ' mmol ATP</text>' +
          '<text x="133" y="216" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">Leghemoglobin giữ môi trường vi hiếu khí</text>' +
          '<rect x="260" y="40" width="244" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="382" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Tính hợp thức mol phản ứng</text>' +
          '<text x="382" y="84" font-size="9.3" font-weight="750" fill="#0284c7" text-anchor="middle">Tỉ lệ chuẩn: 16 ATP ÷ 2 NH₃ = 8 ATP/NH₃</text>' +
          '<text x="382" y="112" font-size="9.3" font-weight="750" fill="#7c3aed" text-anchor="middle">' + (st > 1 ? 'M(NH₃) = 17,0 mg/mmol' : 'Đổi mg sang mmol qua M = 17,0') + '</text>' +
          '<text x="382" y="142" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">' + (st > 2 ? 'n(NH₃) = 68,0 ÷ 17,0 = 4,0 mmol' : 'Tăng lượng NH₃ trên thanh trượt') + '</text>' +
          '<text x="382" y="172" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">' + (st > 2 ? 'n(ATP) = 4,0 × 8 (tức 2,0 × 16)' : 'Bẻ liên kết ba N≡N cần nhiều ATP') + '</text>' +
          (st === 4
            ? '<rect x="276" y="196" width="212" height="26" rx="6" fill="#10b981"/><text x="382" y="213" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Tiêu tốn 32 mmol ATP ★</text>'
            : '<text x="382" y="212" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">Đặt m = 68,0 mg để chốt đáp án</text>') +
          svgStageBanner(st, [
            'Bước 0: Thay đổi lượng NH₃ tổng hợp để theo dõi mức tiêu thụ ATP của nitrogenase',
            'Bước 1: Theo phương trình chuẩn, tạo 2 mol NH₃ tốn 16 mol ATP (8 ATP / 1 NH₃)',
            'Bước 2: Sử dụng khối lượng mol M(NH₃) = 17,0 g/mol = 17,0 mg/mmol',
            'Bước 3: Số mol NH₃ cần tổng hợp là 68,0 ÷ 17,0 = 4,0 mmol NH₃',
            'Bước 4: Lượng ATP tối thiểu tiêu tốn là 4,0 × 8 = 32 mmol ATP ★'
          ]);
        var readout = st < 4
          ? 'Tổng hợp <b>' + mg + ',0 mg NH₃</b> (<code>' + mmolNh3.toFixed(1) + ' mmol</code>) cần tối thiểu <code>' + mmolAtp + ' mmol ATP</code>.'
          : 'Để tổng hợp <code>68,0 mg</code> (<code>4,0 mmol</code>) <code>NH₃</code>, enzyme nitrogenase tiêu tốn <code>4,0 × 8</code> = <b>32 mmol</b> <code>ATP</code>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 213-2: NPK 16-16-8 Fertilizer Dosage -> 150 kg */
  window.VARIANT_STAGE_CAPTIONS['213-2'] = {
    title: 'Định Lượng Phân Hỗn Hợp NPK 16–16–8 Cung Cấp 24,0 kg Đạm Nguyên Chất',
    guide: 'Kéo thanh trượt khối lượng phân <code>NPK 16–16–8 (kg)</code> bón cho <code>1 ha</code> ngô để đối chiếu hàm lượng nguyên tố <code>N</code> thực nhận với định mức <code>24,0 kg N</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt điều chỉnh tổng khối lượng bao phân hỗn hợp <code>NPK 16–16–8</code> rải trên <code>1 ha</code> ngô và theo dõi lượng đạm nguyên chất <code>N</code> tương ứng.',
      '👣 <b>Bước 1/4:</b> Ký hiệu thương phẩm <code>NPK 16–16–8</code> cho biết chỉ số đầu tiên là hàm lượng phần trăm khối lượng nguyên tố đạm: <code>%N = 16% = 0,16</code>.',
      '🔎 <b>Bước 2/4:</b> Nghĩa là cứ <code>100 kg</code> phân <code>NPK 16–16–8</code> cung cấp đúng <code>16,0 kg</code> nguyên tố <code>N</code> (cùng <code>16% P₂O₅</code> và <code>8% K₂O</code>).',
      '📐 <b>Bước 3/4:</b> Muốn cung cấp đủ khối lượng đạm mục tiêu <code>m_N = 24,0 kg</code>, lập phương trình bảo toàn nguyên tố: <code>M_phân × 0,16 = 24,0</code>.',
      '🎯 <b>Bước 4/4:</b> Giải thương số <code>M_phân = 24,0 ÷ 0,16</code>, chốt lượng phân <code>NPK 16–16–8</code> cần bón cho <code>1 ha</code> ngô là <b>150 kg</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['213-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình tính lượng phân bón hỗn hợp NPK 16-16-8 cung cấp 24 kg đạm nguyên chất',
      sliderLabel: 'Lượng phân NPK 16–16–8 (kg):',
      min: 50, max: 200, step: 25, initVal: 100,
      formatVal: function (v) { return v + ' kg NPK ⟶ ' + (v * 0.16).toFixed(1) + ' kg N'; },
      stagePreset: function (st) { return st < 2 ? { val: 100 } : (st === 2 ? { val: 125 } : { val: 150 }); },
      render: function (st, kg) {
        var mUse = st === 0 && kg === 150 ? 100 : kg;
        var nKg = mUse * 0.16;
        var barW = Math.round((nKg / 32) * 184);
        var svg =
          svgTopBar('Phân Bón Hỗn Hợp NPK 16–16–8', 'Mục Tiêu: 24,0 kg N / 1 ha Ngô') +
          '<rect x="16" y="40" width="234" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="133" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Bao phân NPK 16% N · 16% P₂O₅ · 8% K₂O</text>' +
          '<rect x="38" y="80" width="190" height="36" rx="6" fill="rgba(2,132,199,0.12)" stroke="#0284c7" stroke-width="1.5"/>' +
          '<text x="133" y="102" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Đang bón: ' + mUse + ' kg phân NPK</text>' +
          '<rect x="38" y="134" width="' + barW + '" height="16" rx="4" fill="#10b981"/>' +
          '<text x="133" y="172" font-size="9.3" font-weight="800" fill="#059669" text-anchor="middle">Đạm nguyên chất thu được: ' + nKg.toFixed(1) + ' kg N</text>' +
          '<text x="133" y="208" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">Định mức nông học cần: 24,0 kg N</text>' +
          '<rect x="260" y="40" width="244" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="382" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Quy đổi hàm lượng nguyên tố N</text>' +
          '<text x="382" y="84" font-size="9.3" font-weight="750" fill="#0284c7" text-anchor="middle">Chỉ số đầu 16 ⇔ 16% khối lượng N</text>' +
          '<text x="382" y="112" font-size="9.3" font-weight="750" fill="#7c3aed" text-anchor="middle">' + (st > 1 ? '1 kg NPK chứa 0,16 kg N nguyên chất' : '100 kg NPK cung cấp 16,0 kg N') + '</text>' +
          '<text x="382" y="142" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">' + (st > 2 ? 'Công thức: M = m(N) ÷ 0,16' : 'Tăng lượng phân để chạm mốc 24,0 kg N') + '</text>' +
          '<text x="382" y="172" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">' + (st > 2 ? 'Thay số: M = 24,0 ÷ 0,16' : 'Chênh lệch hiện tại: ' + (nKg - 24).toFixed(1) + ' kg N') + '</text>' +
          (st === 4
            ? '<rect x="276" y="196" width="212" height="26" rx="6" fill="#10b981"/><text x="382" y="213" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Cần bón 150 kg NPK ★</text>'
            : '<text x="382" y="212" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">Không nhầm sang P₂O₅ hay K₂O</text>') +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt thử khối lượng phân NPK để so với mốc 24,0 kg N',
            'Bước 1: Đọc công thức NPK 16–16–8 xác định tỉ lệ đạm nguyên chất %N = 16%',
            'Bước 2: Mỗi 1 kg phân hỗn hợp cung cấp đúng 0,16 kg nguyên tố đạm N',
            'Bước 3: Thiết lập thương số khối lượng phân cần dùng M = 24,0 ÷ 0,16',
            'Bước 4: Chốt khối lượng phân NPK 16–16–8 cần bón cho 1 ha là 150 kg ★'
          ]);
        var readout = st < 4
          ? 'Bón <b>' + mUse + ' kg</b> phân <code>NPK 16–16–8</code> cung cấp được <code>' + nKg.toFixed(1) + ' kg N</code> (mục tiêu <code>24,0 kg N</code>).'
          : 'Để đạt đúng <code>24,0 kg</code> đạm nguyên chất <code>N</code> từ phân <code>16% N</code>, cần bón <code>24,0 ÷ 0,16</code> = <b>150 kg</b> phân.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 213-3: Hoagland Hydroponic KNO3 Preparation -> 25.25 g */
  window.VARIANT_STAGE_CAPTIONS['213-3'] = {
    title: 'Pha Chế Dung Dịch Thủy Canh Hoagland: Cân Muối KNO₃ Đạt Nồng Độ 5,0 mM',
    guide: 'Kéo thanh trượt thể tích bồn dinh dưỡng thủy canh <code>V (L)</code> để tính số mol và khối lượng muối <code>KNO₃</code> tinh khiết (<code>M = 101 g/mol</code>) cần hòa tan.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt thay đổi thể tích bồn thủy canh Hoagland <code>V</code> ở nồng độ cố định <code>[KNO₃] = 5,0 mM</code> để quan sát lượng muối tinh khiết cần cân.',
      '👣 <b>Bước 1/4:</b> Đổi đơn vị nồng độ mol từ milimol/lít sang mol/lít chuẩn: <code>C = 5,0 mM = 5,0 × 10⁻³ M = 0,0050 mol/L</code>.',
      '🔎 <b>Bước 2/4:</b> Tính số mol muối kali nitrat cần có trong bồn <code>V = 50,0 L</code>: <code>n(KNO₃) = C × V = 0,0050 × 50,0 = 0,250 mol</code>.',
      '📐 <b>Bước 3/4:</b> Nhân số mol <code>n = 0,250 mol</code> với khối lượng mol phân tử <code>M(KNO₃) = 39 + 14 + 48 = 101 g/mol</code>.',
      '🎯 <b>Bước 4/4:</b> Phép nhân <code>m = 0,250 × 101</code> cho kết quả chính xác khối lượng <code>KNO₃</code> tinh khiết cần hòa tan là <b>25.25 g</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['213-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình pha 50 L dung dịch thủy canh Hoagland nồng độ KNO3 5.0 mM',
      sliderLabel: 'Thể tích bồn thủy canh V (L):',
      min: 10, max: 60, step: 10, initVal: 20,
      formatVal: function (v) { return 'V = ' + v + ',0 L (5,0 mM KNO₃)'; },
      stagePreset: function (st) { return st === 0 ? { val: 20 } : (st === 1 ? { val: 30 } : (st === 2 ? { val: 40 } : { val: 50 })); },
      render: function (st, vL) {
        var vol = st === 0 && vL === 50 ? 20 : vL;
        var mol = vol * 0.005;
        var grams = mol * 101;
        var hLiq = Math.round((vol / 60) * 76);
        var svg =
          svgTopBar('Bồn Thủy Canh Hoagland (C = 5,0 mM KNO₃)', 'M(KNO₃) = 101 g/mol') +
          '<rect x="16" y="40" width="234" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="133" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Bể dinh dưỡng K⁺ &amp; NO₃⁻ nuôi rễ</text>' +
          '<rect x="68" y="72" width="130" height="86" rx="6" fill="none" stroke="var(--fg)" stroke-width="1.8"/>' +
          '<rect x="70" y="' + (156 - hLiq) + '" width="126" height="' + hLiq + '" rx="4" fill="rgba(2,132,199,0.22)"/>' +
          '<text x="133" y="182" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">V = ' + vol + ',0 L ⟶ n = ' + mol.toFixed(3) + ' mol</text>' +
          '<text x="133" y="212" font-size="9.3" font-weight="750" fill="#059669" text-anchor="middle">Lượng cân: m = ' + grams.toFixed(2) + ' g KNO₃</text>' +
          '<rect x="260" y="40" width="244" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="382" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Các bước tính lượng cân hóa chất</text>' +
          '<text x="382" y="84" font-size="9.3" font-weight="750" fill="#0284c7" text-anchor="middle">1. Đổi 5,0 mM = 0,0050 mol/L</text>' +
          '<text x="382" y="112" font-size="9.3" font-weight="750" fill="#7c3aed" text-anchor="middle">' + (st > 1 ? '2. Tại 50,0 L: n = 0,250 mol' : 'Số mol tỉ lệ thuận với thể tích V') + '</text>' +
          '<text x="382" y="142" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">' + (st > 2 ? '3. Nhân M = 101 g/mol: 0,250 × 101' : 'Cung cấp đồng thời Kali và Nitrat') + '</text>' +
          '<text x="382" y="172" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">' + (st > 2 ? 'Hòa tan rồi định mức đủ 50,0 L' : 'Kéo V lên 50 L để xem lượng cân') + '</text>' +
          (st === 4
            ? '<rect x="276" y="196" width="212" height="26" rx="6" fill="#10b981"/><text x="382" y="213" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">m(KNO₃) = 25.25 g ★</text>'
            : '<text x="382" y="212" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">1 mM = 1 mmol/L = 10⁻³ mol/L</text>') +
          svgStageBanner(st, [
            'Bước 0: Thay đổi thể tích bể thủy canh V để thấy khối lượng KNO₃ tăng tuyến tính',
            'Bước 1: Đổi nồng độ mục tiêu 5,0 mM sang đơn vị chuẩn C = 0,0050 mol/L',
            'Bước 2: Với V = 50,0 L dung dịch, tổng số mol muối là n = 0,250 mol',
            'Bước 3: Áp dụng m = n × M với khối lượng mol M(KNO₃) = 101 g/mol',
            'Bước 4: Khối lượng muối KNO₃ tinh khiết cần cân hòa tan là 25.25 g ★'
          ]);
        var readout = st < 4
          ? 'Pha <b>V = ' + vol + ',0 L</b> dung dịch <code>5,0 mM</code> chứa <code>' + mol.toFixed(3) + ' mol</code> (tương ứng <code>' + grams.toFixed(2) + ' g KNO₃</code>).'
          : 'Với <code>V = 50,0 L</code> ở <code>5,0 mM</code> (<code>n = 0,250 mol</code>), khối lượng <code>KNO₃</code> cần cân là <code>0,250 × 101</code> = <b>25.25 g</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 213-4: Liebig's Law of the Minimum Barrel -> 5.2 t/ha */
  window.VARIANT_STAGE_CAPTIONS['213-4'] = {
    title: 'Thùng Gỗ Định Luật Tối Thiểu Liebig: Nhân Tố Giới Hạn Lân (P = 65%)',
    guide: 'Kéo thanh trượt điều chỉnh chiều cao thanh gỗ Lân khả dụng <code>P (%)</code> so với <code>N = 90%</code> và <code>K = 85%</code> trên tiềm năng tối đa <code>8,0 tấn/ha</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt thay đổi mức đáp ứng Lân khả dụng <code>P (%)</code> trong mô hình thùng gỗ Liebig (với Đạm <code>N = 90%</code>, Kali <code>K = 85%</code>, tiềm năng <code>8,0 tấn/ha</code>).',
      '👣 <b>Bước 1/4:</b> Theo định luật tối thiểu Liebig, mức nước chứa trong thùng (năng suất thực tế) không do trung bình cộng mà bị khống chế bởi thanh gỗ thấp nhất.',
      '🔎 <b>Bước 2/4:</b> Đối chiếu ba nguyên tố đa lượng trên ruộng lúa: <code>N = 90%</code>, <code>P = 65%</code> và <code>K = 85%</code> ⇒ nguyên tố Lân (<code>P = 65%</code>) là nhân tố giới hạn.',
      '📐 <b>Bước 3/4:</b> Khi không bón bổ sung thêm <code>P</code>, cây lúa không thể khai thác phần dư thừa của <code>N</code> và <code>K</code> vượt quá ngưỡng trần <code>65%</code> tiềm năng giống.',
      '🎯 <b>Bước 4/4:</b> Nhân năng suất tiềm năng tối đa với tỉ lệ nhân tố giới hạn <code>8,0 × 65% = 8,0 × 0,65</code>, chốt năng suất tối đa đạt <b>5.2 tấn/ha</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['213-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình thùng gỗ định luật tối thiểu Liebig xác định năng suất lúa theo nhân tố giới hạn P',
      sliderLabel: 'Mức đáp ứng Lân khả dụng P (%):',
      min: 50, max: 95, step: 5, initVal: 80,
      formatVal: function (v) { return 'P = ' + v + '% (N = 90%, K = 85%)'; },
      stagePreset: function (st) { return st === 0 ? { val: 80 } : (st === 1 ? { val: 85 } : (st === 2 ? { val: 70 } : { val: 65 })); },
      render: function (st, pVal) {
        var pUse = st === 0 && pVal === 65 ? 80 : pVal;
        var lim = Math.min(90, Math.min(pUse, 85));
        var yld = (8.0 * lim / 100).toFixed(2);
        var hN = Math.round(0.90 * 88), hP = Math.round((pUse / 100) * 88), hK = Math.round(0.85 * 88), hW = Math.round((lim / 100) * 88);
        var svg =
          svgTopBar('Thùng Gỗ Tối Thiểu Liebig (Ymax = 8,0 tấn/ha)', 'N = 90% · P = 65% · K = 85%') +
          '<rect x="16" y="40" width="234" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="133" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Mực năng suất tràn tại thanh thấp nhất</text>' +
          '<rect x="50" y="' + (158 - hW) + '" width="166" height="' + hW + '" fill="rgba(2,132,199,0.22)"/>' +
          '<rect x="50" y="' + (158 - hN) + '" width="44" height="' + hN + '" rx="3" fill="none" stroke="#059669" stroke-width="2"/>' +
          '<rect x="111" y="' + (158 - hP) + '" width="44" height="' + hP + '" rx="3" fill="none" stroke="#dc2626" stroke-width="2.2"/>' +
          '<rect x="172" y="' + (158 - hK) + '" width="44" height="' + hK + '" rx="3" fill="none" stroke="#7c3aed" stroke-width="2"/>' +
          '<text x="72" y="176" font-size="9.3" font-weight="800" fill="#059669" text-anchor="middle">N 90%</text>' +
          '<text x="133" y="176" font-size="9.3" font-weight="800" fill="#dc2626" text-anchor="middle">P ' + pUse + '%</text>' +
          '<text x="194" y="176" font-size="9.3" font-weight="800" fill="#7c3aed" text-anchor="middle">K 85%</text>' +
          '<text x="133" y="202" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">Ngưỡng tràn: ' + lim + '% ⟶ ' + yld + ' tấn/ha</text>' +
          '<text x="133" y="224" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">Tiềm năng giống tối đa: 8,0 tấn/ha</text>' +
          '<rect x="260" y="40" width="244" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="382" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Tìm nhân tố giới hạn sinh trưởng</text>' +
          '<text x="382" y="84" font-size="9.3" font-weight="750" fill="#0284c7" text-anchor="middle">Y = Ymax × min(%N, %P, %K)</text>' +
          '<text x="382" y="112" font-size="9.3" font-weight="750" fill="#dc2626" text-anchor="middle">' + (st > 1 ? 'min(90%, 65%, 85%) = 65% (Lân P)' : 'So sánh chiều cao 3 ván N, P, K') + '</text>' +
          '<text x="382" y="142" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">' + (st > 2 ? 'P thiếu hụt khóa trần hấp thu N, K' : 'Không lấy trung bình cộng 3 nguyên tố') + '</text>' +
          '<text x="382" y="172" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">' + (st > 2 ? 'Tính năng suất: 8,0 × 0,65' : 'Hạ P xuống 65% theo dữ kiện đề') + '</text>' +
          (st === 4
            ? '<rect x="276" y="196" width="212" height="26" rx="6" fill="#10b981"/><text x="382" y="213" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Y = 5.2 tấn/ha ★</text>'
            : '<text x="382" y="212" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">Muốn tăng Y phải bón thêm Lân P</text>') +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt P (%) để quan sát mực năng suất bị chặn bởi ván thấp nhất',
            'Bước 1: Định luật Liebig khẳng định năng suất bị quyết định bởi yếu tố thiếu nhất',
            'Bước 2: Giữa N (90%), P (65%) và K (85%) thì P = 65% là nhân tố giới hạn',
            'Bước 3: Áp dụng Y = Ymax × 65% với năng suất tiềm năng Ymax = 8,0 tấn/ha',
            'Bước 4: Không bón thêm P, năng suất lúa tối đa thu được là 5.2 tấn/ha ★'
          ]);
        var readout = st < 4
          ? 'Khi <b>P = ' + pUse + '%</b> (cùng <code>N = 90%, K = 85%</code>): thanh thấp nhất là <code>' + lim + '%</code>, cho năng suất <code>' + yld + ' tấn/ha</code>.'
          : 'Nhân tố giới hạn <code>P = 65%</code> khống chế trần năng suất: <code>8,0 × 0,65</code> = <b>5.2 tấn/ha</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };
})();
