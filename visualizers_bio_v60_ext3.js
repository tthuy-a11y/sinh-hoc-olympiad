/* ==========================================================================
   SINH HỌC OLYMPIAD STUDIO v6.0 — INTERACTIVE 5-STAGE SVG VIRTUAL LABS (EXT 3)
   Topics 214, 215, 309, 310, 311 • 5 Primary Labs + 15 Variant Labs = 20 Labs (100 States)
   viewBox="0 0 520 276" • Zero Stage-0 Spoilers • Strict Stage-4 Canonical Lock
   ========================================================================== */

(function () {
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
    if (Array.isArray(config.modes) && config.modes.length > 0) {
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
      if (typeof config.bindSvg === 'function') {
        config.bindSvg(svg, function (nextVal, nextMode) {
          if (typeof nextVal === 'number') {
            val = nextVal;
            slider.value = String(val);
          }
          if (typeof nextMode === 'number') mode = nextMode;
          render();
        }, st, val, mode);
      }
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
      '<text x="24" y="26.5" font-size="9.8" font-weight="800" fill="var(--fg)">' + leftTitle + '</text>' +
      '<text x="492" y="26.5" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="end">' + rightTag + '</text>'
    );
  }

  function svgStageBanner(st, texts) {
    var isWin = st === 4;
    var bg = isWin ? 'rgba(16,185,129,0.16)' : (st === 0 ? 'var(--card-alt)' : 'rgba(2,132,199,0.12)');
    var stroke = isWin ? '#10b981' : (st === 0 ? 'var(--border)' : '#0284c7');
    var col = isWin ? '#059669' : 'var(--fg)';
    return (
      '<rect x="14" y="242" width="492" height="24" rx="6" fill="' + bg + '" stroke="' + stroke + '" stroke-width="' + (isWin ? '1.8' : '1.1') + '"/>' +
      '<text x="260" y="258" font-size="9.4" font-weight="800" fill="' + col + '" text-anchor="middle">' + (texts[st] || texts[0]) + '</text>'
    );
  }

  /* ==========================================================================
     TOPIC 214: HÔ HẤP KÝ PHỔI, THÔNG KHÍ PHẾ NANG, MIỄN DỊCH CỘNG ĐỒNG & IgG
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_214_spirometry_vaccine'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt mức thể tích phổi tức thời <code>V</code> để quan sát lồng ngực giãn nở và bút ghi hô hấp ký dao động quanh nhịp thở nghỉ.',
    '👣 <b>Bước 1/4:</b> Nhận diện nhịp thở lưu thông bình thường <code>TV = 500 mL</code> (dao động từ <code>2300</code> tới <code>2800 mL</code>) và phần khí cặn đáy phổi <code>RV = 1200 mL</code>.',
    '🔎 <b>Bước 2/4:</b> Hít vào gắng sức tối đa huy động thêm thể tích dự trữ hít vào <code>IRV = 2800 mL</code>, nâng tổng thể tích khí trong phổi chạm đỉnh <code>5600 mL</code>.',
    '📐 <b>Bước 3/4:</b> Thở ra gắng sức tối đa tống hết dự trữ thở ra <code>ERV = 1100 mL</code>; cảnh báo bẫy: khí cặn <code>RV = 1200 mL</code> luôn ở lại phế nang, không thuộc <code>VC</code>!',
    '🎯 <b>Bước 4/4:</b> Cộng ba thể tích trao đổi tối đa qua miệng <code>VC = TV + IRV + ERV = 500 + 2800 + 1100 = 4400 mL</code> ⇒ chốt đáp số <b>VC = 4.4 L</b>!'
  ];

  window.VIZ_REGISTRY['bio_214_spirometry_vaccine'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình băng ghi hô hấp ký phổi và phép đo dung tích sống VC',
      sliderLabel: 'Mức thể tích khí trong phổi V (mL):',
      min: 1200, max: 5600, step: 100, initVal: 2500,
      formatVal: function (v) { return v + ' mL (' + (v / 1000).toFixed(2) + ' L)'; },
      stagePreset: function (st) {
        if (st === 0) return { val: 2500 };
        if (st === 1) return { val: 2800 };
        if (st === 2) return { val: 5600 };
        if (st === 3) return { val: 1200 };
        return { val: 5600 };
      },
      render: function (st, V) {
        var frac = (V - 1200) / 4400;
        var lungRx = (26 + frac * 11).toFixed(1);
        var lungRy = (38 + frac * 16).toFixed(1);
        var diaphY = (176 + frac * 14).toFixed(1);
        var yOf = function (ml) { return 212 - (ml / 6000) * 140; };
        var yTLC = yOf(5600).toFixed(1);
        var yTidalHi = yOf(2800).toFixed(1);
        var yTidalLo = yOf(2300).toFixed(1);
        var yRV = yOf(1200).toFixed(1);
        var yCur = yOf(V).toFixed(1);

        var trace = [
          '286,' + yTidalLo, '300,' + yTidalHi, '314,' + yTidalLo, '328,' + yTidalHi,
          '342,' + yTidalLo, '366,' + yTLC, '396,' + yRV, '418,' + yTidalHi, '436,' + yTidalLo
        ].join(' ');

        var phaseTxt = V > 2850 ? 'Hít gắng sức (+IRV)' : (V < 2250 ? 'Thở gắng sức (−ERV)' : 'Nhịp thở nghỉ (TV)');
        var svg =
          svgTopBar('Phổi & Cơ Hoành (RV = 1200 mL)', 'Băng Ghi Hô Hấp Ký Phổi') +
          '<rect x="16" y="38" width="228" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="130" y="55" font-size="9.6" font-weight="800" fill="#0284c7" text-anchor="middle">' + phaseTxt + '</text>' +
          '<rect x="125" y="64" width="10" height="30" rx="3" fill="rgba(2,132,199,0.22)" stroke="#0284c7" stroke-width="1.4"/>' +
          '<path d="M130,92 L96,112 M130,92 L164,112" stroke="#0284c7" stroke-width="3" fill="none"/>' +
          '<ellipse cx="92" cy="134" rx="' + lungRx + '" ry="' + lungRy + '" fill="rgba(14,165,233,0.18)" stroke="#0284c7" stroke-width="1.8"/>' +
          '<ellipse cx="168" cy="134" rx="' + lungRx + '" ry="' + lungRy + '" fill="rgba(14,165,233,0.18)" stroke="#0284c7" stroke-width="1.8"/>' +
          '<ellipse cx="92" cy="156" rx="20" ry="11" fill="rgba(217,119,6,0.22)" stroke="#d97706" stroke-width="1" stroke-dasharray="3 2"/>' +
          '<ellipse cx="168" cy="156" rx="20" ry="11" fill="rgba(217,119,6,0.22)" stroke="#d97706" stroke-width="1" stroke-dasharray="3 2"/>' +
          '<path d="M52,188 Q130,' + diaphY + ' 208,188" fill="none" stroke="#dc2626" stroke-width="3"/>' +
          '<text x="130" y="206" font-size="9.5" font-weight="750" fill="var(--fg)" text-anchor="middle">V hiện tại = ' + V + ' mL</text>' +
          '<text x="130" y="224" font-size="9.4" font-weight="700" fill="#d97706" text-anchor="middle">Đáy cam: Khí cặn RV = 1200 mL</text>' +

          '<rect x="254" y="38" width="250" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="379" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Đồ thị thể tích phổi V(t)</text>' +
          '<line x1="284" y1="68" x2="284" y2="212" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<line x1="284" y1="212" x2="488" y2="212" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<line x1="284" y1="' + yTLC + '" x2="486" y2="' + yTLC + '" stroke="#0284c7" stroke-width="1" stroke-dasharray="3 3"/>' +
          '<line x1="284" y1="' + yRV + '" x2="486" y2="' + yRV + '" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 2"/>' +
          '<rect x="285" y="' + yRV + '" width="200" height="' + (212 - parseFloat(yRV)).toFixed(1) + '" fill="rgba(217,119,6,0.10)"/>' +
          '<polyline points="' + trace + '" fill="none" stroke="#0284c7" stroke-width="2.3"/>' +
          '<line x1="284" y1="' + yCur + '" x2="444" y2="' + yCur + '" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="2 2"/>' +
          '<circle cx="366" cy="' + yTLC + '" r="4" fill="#0284c7"/>' +
          '<circle cx="396" cy="' + yRV + '" r="4" fill="#d97706"/>' +
          '<text x="279" y="84" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="end">5.6</text>' +
          '<text x="279" y="148" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">2.8</text>' +
          '<text x="279" y="186" font-size="9.4" font-weight="750" fill="#d97706" text-anchor="end">1.2</text>' +
          (st > 0 ? '<text x="434" y="112" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">IRV 2.8 L</text>' : '') +
          (st > 2 ? '<text x="434" y="169" font-size="9.4" font-weight="750" fill="#dc2626" text-anchor="middle">ERV 1.1 L</text>' : '') +
          (st === 4
            ? '<line x1="468" y1="' + yTLC + '" x2="468" y2="' + yRV + '" stroke="#10b981" stroke-width="2.6"/>' +
              '<rect x="334" y="191" width="126" height="19" rx="5" fill="#10b981"/>' +
              '<text x="397" y="204.5" font-size="9.5" font-weight="900" fill="#ffffff" text-anchor="middle">VC = 4.4 L</text>'
            : '<text x="386" y="206" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="middle">TV=500 · IRV=2800 · ERV=1100</text>') +
          '<text x="386" y="224" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Trục tung: Lít (L) · RV = 1.2 L cố định</text>' +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt V thăm dò nhịp thở và biên độ giãn nở phổi (RV = 1200 mL)',
            'Bước 1: Ghi nhận khí lưu thông TV = 500 mL và khí cặn đáy phổi RV = 1200 mL',
            'Bước 2: Hít vào gắng sức tối đa nạp thêm dự trữ hít vào IRV = 2800 mL',
            'Bước 3: Thở ra gắng sức tống hết ERV = 1100 mL (khí cặn RV không thoát ra ngoài)',
            'Bước 4: Dung tích sống VC = TV + IRV + ERV = 4400 mL ⇔ Đáp số: VC = 4.4 L ★'
          ]);

        var readout = st < 4
          ? 'Đang thăm dò <b>V = ' + V + ' mL</b> (<code>' + (V / 1000).toFixed(2) + ' L</code>): các phân đoạn đo được gồm <code>TV = 500 mL</code>, <code>IRV = 2800 mL</code>, <code>ERV = 1100 mL</code>, <code>RV = 1200 mL</code>.'
          : '<b>Đáp số: VC = 4.4 L</b> (<code>4400 mL = 500 + 2800 + 1100 mL</code>; đã loại trừ khí cặn <code>RV = 1200 mL</code> luôn nằm lại trong phổi).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 214-2: True Alveolar Ventilation V_A = f * (TV - V_D) */
  window.VARIANT_STAGE_CAPTIONS['214-2'] = {
    title: 'Thông Khí Phế Nang Thực V_A & Khoảng Chết Giải Phẫu Khí Quản – Phế Quản',
    guide: 'Kéo thanh trượt thể tích khí lưu thông <b>TV</b> để so sánh lượng khí kẹt ở khoảng chết giải phẫu <code>V_D = 150 mL</code> với lượng khí tươi thực sự chạm tới màng phế nang.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Thay đổi thể tích khí lưu thông <code>TV</code> ở tần số thở nhanh <code>f = 30 nhịp/phút</code> để quan sát sự phân chia khí vào ống dẫn khí và túi phế nang.',
      '👣 <b>Bước 1/4:</b> Mỗi nhịp hít vào, <code>V_D = 150 mL</code> đầu tiên luôn nằm lại ở mũi, khí quản và phế quản (khoảng chết giải phẫu không có mao mạch trao đổi khí).',
      '🔎 <b>Bước 2/4:</b> Khi bệnh nhân thở nông <code>TV = 250 mL</code>, lượng khí tươi thực sự đi vào tới phế nang trong mỗi nhịp chỉ còn <code>TV − V_D = 250 − 150 = 100 mL</code>.',
      '📐 <b>Bước 3/4:</b> Cảnh báo bẫy kinh điển: thông khí phút tổng <code>V_E = 30 × 250 = 7.5 L/phút</code> bao gồm cả <code>4.5 L/phút</code> khí quẩn quanh vô ích ở khoảng chết!',
      '🎯 <b>Bước 4/4:</b> Nhân với tần số <code>f = 30 nhịp/phút</code>: lưu lượng thông khí phế nang thực <code>V_A = 30 × 100 = 3000 mL/phút</code> ⇒ chốt đáp số <b>V_A = 3 L/phút</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['214-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình khoảng chết giải phẫu và lưu lượng thông khí phế nang thực',
      sliderLabel: 'Khí lưu thông mỗi nhịp TV (mL, ở f = 30 nhịp/phút):',
      min: 200, max: 500, step: 25, initVal: 400,
      formatVal: function (v) { return v + ' mL/nhịp'; },
      stagePreset: function (st) {
        if (st === 0) return { val: 400 };
        if (st === 1) return { val: 350 };
        return { val: 250 };
      },
      render: function (st, tv) {
        var vd = 150;
        var fresh = tv - vd;
        var veL = (30 * tv) / 1000;
        var vdL = (30 * vd) / 1000;
        var vaL = (30 * fresh) / 1000;
        var sacR = (20 + (fresh / 350) * 20).toFixed(1);
        var hOf = function (lpm) { return (lpm / 16) * 116; };
        var hVE = hOf(veL), hVD = hOf(vdL), hVA = hOf(vaL);

        var svg =
          svgTopBar('Đường Dẫn Khí (V_D = 150 mL) & Phế Nang', 'f = 30 nhịp/phút') +
          '<rect x="16" y="38" width="228" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="130" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Phân bố 1 nhịp hít TV = ' + tv + ' mL</text>' +
          '<rect x="118" y="64" width="24" height="58" rx="5" fill="rgba(217,119,6,0.24)" stroke="#d97706" stroke-width="1.8"/>' +
          '<text x="130" y="93" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">V_D 150</text>' +
          '<circle cx="130" cy="154" r="' + sacR + '" fill="rgba(16,185,129,0.20)" stroke="#059669" stroke-width="2"/>' +
          '<text x="130" y="157" font-size="9.5" font-weight="800" fill="#059669" text-anchor="middle">+' + fresh + ' mL</text>' +
          '<text x="130" y="206" font-size="9.4" font-weight="750" fill="#d97706" text-anchor="middle">Ống dẫn: 150 mL không trao đổi O₂</text>' +
          '<text x="130" y="224" font-size="9.4" font-weight="750" fill="#059669" text-anchor="middle">Phế nang nhận: TV − 150 = ' + fresh + ' mL</text>' +

          '<rect x="254" y="38" width="250" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="379" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Lưu lượng thông khí (L/phút)</text>' +
          '<line x1="278" y1="186" x2="486" y2="186" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<rect x="296" y="' + (186 - hVE).toFixed(1) + '" width="42" height="' + hVE.toFixed(1) + '" rx="4" fill="rgba(2,132,199,0.28)" stroke="#0284c7" stroke-width="1.5"/>' +
          '<rect x="360" y="' + (186 - hVD).toFixed(1) + '" width="42" height="' + hVD.toFixed(1) + '" rx="4" fill="rgba(217,119,6,0.28)" stroke="#d97706" stroke-width="1.5"/>' +
          '<rect x="424" y="' + (186 - hVA).toFixed(1) + '" width="42" height="' + hVA.toFixed(1) + '" rx="4" fill="rgba(16,185,129,0.32)" stroke="#059669" stroke-width="1.8"/>' +
          '<text x="317" y="74" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">' + veL.toFixed(1) + '</text>' +
          '<text x="381" y="74" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">' + vdL.toFixed(1) + '</text>' +
          '<text x="445" y="74" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">' + (st === 0 ? vaL.toFixed(1) : (st === 4 ? '3.0' : vaL.toFixed(1))) + '</text>' +
          '<text x="317" y="204" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">V_E tổng</text>' +
          '<text x="381" y="204" font-size="9.4" font-weight="750" fill="#d97706" text-anchor="middle">Khoảng chết</text>' +
          '<text x="445" y="204" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">V_A thực</text>' +
          (st === 4
            ? '<rect x="316" y="210" width="132" height="19" rx="5" fill="#10b981"/>' +
              '<text x="382" y="223.5" font-size="9.5" font-weight="900" fill="#ffffff" text-anchor="middle">V_A = 3 L/phút</text>'
            : '<text x="381" y="224" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="middle">V_A = f × (TV − V_D)</text>') +
          svgStageBanner(st, [
            'Bước 0: Thử thay đổi TV để so sánh thông khí tổng V_E với thông khí phế nang V_A',
            'Bước 1: Trừ khoảng chết giải phẫu cố định V_D = 150 mL trên mỗi nhịp thở',
            'Bước 2: Với TV = 250 mL, mỗi nhịp chỉ đưa 250 − 150 = 100 mL khí tươi vào phế nang',
            'Bước 3: Tránh bẫy V_E = 7.5 L/phút vì 4.5 L/phút chỉ dịch chuyển ở khoảng chết',
            'Bước 4: V_A = 30 × 100 mL = 3000 mL/phút ⇔ Đáp số: V_A = 3 L/phút ★'
          ]);

        var readout = st < 4
          ? 'Với <b>TV = ' + tv + ' mL</b> (<code>f = 30 nhịp/phút</code>): khí tươi tới phế nang là <code>' + fresh + ' mL/nhịp</code>, thông khí tổng <code>V_E = ' + veL.toFixed(2) + ' L/phút</code>.'
          : '<b>Đáp số: V_A = 3 L/phút</b> (<code>3.0 L/phút = 30 nhịp/phút × (250 − 150) mL</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 214-3: Herd Immunity Threshold p_c = 1 - 1 / R0 (R0 = 5.0) */
  window.VARIANT_STAGE_CAPTIONS['214-3'] = {
    title: 'Ngưỡng Miễn Dịch Cộng Đồng p_c = 1 − 1/R₀ Với Hệ Số Lây Cơ Bản R₀ = 5.0',
    guide: 'Kéo thanh trượt tỉ lệ tiêm chủng <b>p (%)</b> để chặn các tia lây truyền từ ca bệnh đầu tiên <code>F₀</code> và đưa hệ số lây thực tế <code>R_eff</code> xuống ngưỡng <code>1.0</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt độ bao phủ vắc-xin <code>p (%)</code> để xem lá chắn miễn dịch cắt đứt các chuỗi lây truyền xung quanh ca nhiễm gốc <code>F₀</code>.',
      '👣 <b>Bước 1/4:</b> Khi quần thể chưa tiêm chủng (<code>p = 0%</code>), trung bình <code>1</code> ca bệnh lây trực tiếp cho <code>R₀ = 5.0</code> người tiếp xúc nhạy cảm.',
      '🔎 <b>Bước 2/4:</b> Với vắc-xin hiệu lực bảo vệ <code>100%</code>, tỉ lệ người còn nhạy cảm là <code>1 − p</code> nên hệ số sinh sản hiệu dụng còn <code>R_eff = 5.0 × (1 − p)</code>.',
      '📐 <b>Bước 3/4:</b> Để dịch không thể bùng phát dây chuyền, bắt buộc <code>R_eff ≤ 1.0</code>, tức tối thiểu phải chặn đứng <code>4</code> trên mỗi <code>5</code> nhánh lây nhiễm tiềm năng.',
      '🎯 <b>Bước 4/4:</b> Giải ngưỡng tới hạn <code>p_c = 1 − 1/R₀ = 1 − 1/5.0 = 0.80</code> ⇒ cần tiêm chủng tối thiểu <b>80%</b> dân số!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['214-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mạng lưới lây truyền dịch tễ R0 = 5 và đồ thị ngưỡng miễn dịch cộng đồng',
      sliderLabel: 'Tỉ lệ bao phủ tiêm chủng vắc-xin p (%):',
      min: 0, max: 95, step: 5, initVal: 40,
      formatVal: function (v) { return v + '% dân số'; },
      stagePreset: function (st) {
        if (st === 0) return { val: 40 };
        if (st === 1) return { val: 0 };
        if (st === 2) return { val: 60 };
        if (st === 3) return { val: 75 };
        return { val: 80 };
      },
      render: function (st, p) {
        var reff = 5.0 * (1 - p / 100);
        var shielded = Math.round((p / 100) * 5);
        var nodes = [
          { x: 130, y: 76 }, { x: 184, y: 112 }, { x: 164, y: 172 },
          { x: 96, y: 172 }, { x: 76, y: 112 }
        ];
        var netSvg = nodes.map(function (nd, idx) {
          var isSafe = idx < shielded;
          var col = isSafe ? '#10b981' : '#dc2626';
          var dash = isSafe ? '3 3' : 'none';
          return (
            '<line x1="130" y1="128" x2="' + nd.x + '" y2="' + nd.y + '" stroke="' + col + '" stroke-width="2" stroke-dasharray="' + dash + '"/>' +
            '<circle cx="' + nd.x + '" cy="' + nd.y + '" r="11" fill="' + (isSafe ? 'rgba(16,185,129,0.22)' : 'rgba(220,38,38,0.20)') + '" stroke="' + col + '" stroke-width="1.8"/>'
          );
        }).join('');

        var xOf = function (pct) { return 288 + (pct / 100) * 194; };
        var yOf = function (r) { return 188 - (r / 5.5) * 112; };
        var curX = xOf(p).toFixed(1), curY = yOf(reff).toFixed(1);
        var yOne = yOf(1.0).toFixed(1), xCrit = xOf(80).toFixed(1);

        var svg =
          svgTopBar('Mạng Lây Truyền R₀ = 5.0 (Hiệu lực 100%)', 'Đồ Thị R_eff = 5 × (1 − p)') +
          '<rect x="16" y="38" width="228" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="130" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Chặn ' + shielded + '/5 nhánh lây quanh F₀</text>' +
          netSvg +
          '<circle cx="130" cy="128" r="14" fill="#dc2626" stroke="#ffffff" stroke-width="1.8"/>' +
          '<text x="130" y="131.5" font-size="9.4" font-weight="900" fill="#ffffff" text-anchor="middle">F₀</text>' +
          '<text x="130" y="206" font-size="9.5" font-weight="800" fill="' + (reff > 1.001 ? '#dc2626' : '#059669') + '" text-anchor="middle">R_eff = ' + reff.toFixed(2) + (reff > 1.001 ? ' (Dịch lan)' : ' (Dịch tắt)') + '</text>' +
          '<text x="130" y="224" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="middle">Xanh: Đã miễn dịch · Đỏ: Nhạy cảm</text>' +

          '<rect x="254" y="38" width="250" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="379" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Hệ số lây thực tế R_eff(p)</text>' +
          '<line x1="288" y1="70" x2="288" y2="188" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<line x1="288" y1="188" x2="488" y2="188" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<line x1="288" y1="' + yOne + '" x2="486" y2="' + yOne + '" stroke="#059669" stroke-width="1.4" stroke-dasharray="4 3"/>' +
          '<line x1="' + xOf(0).toFixed(1) + '" y1="' + yOf(5).toFixed(1) + '" x2="' + xOf(100).toFixed(1) + '" y2="' + yOf(0).toFixed(1) + '" stroke="#0284c7" stroke-width="2.4"/>' +
          '<circle cx="' + curX + '" cy="' + curY + '" r="5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4"/>' +
          '<text x="282" y="90" font-size="9.4" font-weight="750" fill="#dc2626" text-anchor="end">5</text>' +
          '<text x="282" y="170" font-size="9.4" font-weight="800" fill="#059669" text-anchor="end">1</text>' +
          '<text x="292" y="204" font-size="9.4" font-weight="700" fill="var(--muted)">0%</text>' +
          '<text x="482" y="204" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">100%</text>' +
          (st === 4
            ? '<circle cx="' + xCrit + '" cy="' + yOne + '" r="6" fill="#10b981" stroke="#ffffff" stroke-width="1.6"/>' +
              '<rect x="318" y="210" width="128" height="19" rx="5" fill="#10b981"/>' +
              '<text x="382" y="223.5" font-size="9.5" font-weight="900" fill="#ffffff" text-anchor="middle">p_c = 80%</text>'
            : '<text x="384" y="224" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Ngưỡng dập dịch: R_eff = 1.0</text>') +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt p (%) để giảm số người nhạy cảm quanh ca nhiễm F₀',
            'Bước 1: Khi p = 0%, mỗi ca bệnh sơ cấp lây cho trung bình R₀ = 5.0 người',
            'Bước 2: Tỉ lệ người chưa miễn dịch còn (1 − p), suy ra R_eff = 5.0 × (1 − p)',
            'Bước 3: Đặt điều kiện miễn dịch cộng đồng R_eff = 1.0 để chặn bùng phát dịch',
            'Bước 4: p_c = 1 − 1/5.0 = 0.80 ⇔ Đáp số: Tiêm chủng tối thiểu 80% dân số ★'
          ]);

        var readout = st < 4
          ? 'Đang thử độ bao phủ <b>p = ' + p + '%</b>: hệ số sinh sản thực tế <code>R_eff = 5.0 × ' + (1 - p / 100).toFixed(2) + ' = ' + reff.toFixed(2) + '</code>.'
          : '<b>Đáp số: p_c = 80%</b> (<code>p_c = 1 − 1/5.0 = 0.80 = 80%</code> dân số cần được tiêm chủng bảo vệ).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 214-4: IgG Biological Half-Life First-Order Decay */
  window.VARIANT_STAGE_CAPTIONS['214-4'] = {
    title: 'Động Học Bán Hủy Sinh Học Kháng Thể IgG (C₀ = 128 IU/mL, t₁/₂ = 21 Ngày)',
    guide: 'Kéo thanh trượt thời gian <b>t (ngày)</b> sau đỉnh tiêm nhắc để đếm số chu kỳ bán hủy <code>n = t / 21</code> và theo dõi nồng độ huyết thanh <code>IgG</code> giảm theo hàm mũ.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt thời gian <code>t</code> sau mũi tiêm nhắc để quan sát lượng kháng thể <code>IgG</code> trong ống huyết thanh phân rã theo động học bậc nhất.',
      '👣 <b>Bước 1/4:</b> Sau chu kỳ bán hủy đầu tiên (<code>t = 21 ngày, n = 1</code>), nồng độ <code>IgG</code> giảm đúng một nửa từ đỉnh <code>128 IU/mL</code> xuống <code>64 IU/mL</code>.',
      '🔎 <b>Bước 2/4:</b> Sau <code>42 ngày</code> (<code>n = 2</code> chu kỳ) nồng độ còn <code>32 IU/mL</code>; cảnh báo bẫy: không được trừ tuyến tính <code>64 IU/mL</code> mỗi <code>21 ngày</code>!',
      '📐 <b>Bước 3/4:</b> Tại mốc <code>84 ngày</code> không tổng hợp thêm mới, tổng số chu kỳ bán hủy đã trôi qua là <code>n = 84 ÷ 21 = 4</code> chu kỳ chia đôi liên tiếp.',
      '🎯 <b>Bước 4/4:</b> Áp dụng công thức <code>C(84) = C₀ ÷ 2⁴ = 128 ÷ 16</code> ⇒ nồng độ kháng thể <code>IgG</code> còn lại trong máu là <b>8 IU/mL</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['214-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Đồ thị bán hủy sinh học bậc nhất của kháng thể IgG trong huyết thanh',
      sliderLabel: 'Thời gian sau đỉnh tiêm nhắc t (ngày):',
      min: 0, max: 105, step: 7, initVal: 35,
      formatVal: function (v) { return v + ' ngày (n = ' + (v / 21).toFixed(2) + ')'; },
      stagePreset: function (st) {
        if (st === 0) return { val: 35 };
        if (st === 1) return { val: 21 };
        if (st === 2) return { val: 42 };
        if (st === 3) return { val: 63 };
        return { val: 84 };
      },
      render: function (st, t) {
        var cCur = 128 * Math.pow(0.5, t / 21);
        var activeUnits = Math.max(1, Math.round((cCur / 128) * 16));
        var icons = [];
        for (var i = 0; i < 16; i++) {
          var col = i < activeUnits ? '#0284c7' : 'rgba(148,163,184,0.28)';
          var ix = 56 + (i % 4) * 48;
          var iy = 86 + Math.floor(i / 4) * 26;
          icons.push('<path d="M' + (ix - 6) + ',' + (iy - 5) + ' L' + ix + ',' + iy + ' L' + (ix + 6) + ',' + (iy - 5) + ' M' + ix + ',' + iy + ' L' + ix + ',' + (iy + 8) + '" fill="none" stroke="' + col + '" stroke-width="2.2"/>');
        }
        var xOf = function (d) { return 288 + (d / 105) * 194; };
        var yOf = function (c) { return 188 - (c / 136) * 112; };
        var pts = [];
        for (var k = 0; k < 22; k++) {
          var dk = k * 5;
          pts.push(xOf(dk).toFixed(1) + ',' + yOf(128 * Math.pow(0.5, dk / 21)).toFixed(1));
        }

        var svg =
          svgTopBar('Huyết Thanh IgG (16 Đơn Vị Tỉ Lệ)', 'Đường Cong Phân Rã C(t)') +
          '<rect x="16" y="38" width="228" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="130" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Phân tử IgG hoạt tính (' + activeUnits + '/16)</text>' +
          icons.join('') +
          '<text x="130" y="206" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">t = ' + t + ' ngày · C = ' + cCur.toFixed(1) + ' IU/mL</text>' +
          '<text x="130" y="224" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="middle">Đỉnh C₀ = 128 IU/mL · t₁/₂ = 21 ngày</text>' +

          '<rect x="254" y="38" width="250" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="379" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">C(t) = 128 × (1/2)^(t/21)</text>' +
          '<line x1="288" y1="70" x2="288" y2="188" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<line x1="288" y1="188" x2="488" y2="188" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#0284c7" stroke-width="2.4"/>' +
          '<circle cx="' + xOf(t).toFixed(1) + '" cy="' + yOf(cCur).toFixed(1) + '" r="5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4"/>' +
          '<text x="282" y="86" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="end">128</text>' +
          '<text x="282" y="138" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">64</text>' +
          '<text x="282" y="185" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">0</text>' +
          '<text x="' + xOf(21).toFixed(1) + '" y="204" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="middle">21d</text>' +
          '<text x="' + xOf(42).toFixed(1) + '" y="204" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="middle">42d</text>' +
          '<text x="' + xOf(84).toFixed(1) + '" y="204" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">84d</text>' +
          (st === 4
            ? '<circle cx="' + xOf(84).toFixed(1) + '" cy="' + yOf(8).toFixed(1) + '" r="6" fill="#10b981" stroke="#ffffff" stroke-width="1.6"/>' +
              '<rect x="314" y="210" width="136" height="19" rx="5" fill="#10b981"/>' +
              '<text x="382" y="223.5" font-size="9.5" font-weight="900" fill="#ffffff" text-anchor="middle">C = 8 IU/mL</text>'
            : '<text x="384" y="224" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Mỗi 21 ngày nồng độ giảm một nửa</text>') +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt t để theo dõi sự phân rã hàm mũ của kháng thể IgG',
            'Bước 1: Sau 21 ngày (n = 1 chu kỳ bán hủy): C = 128 ÷ 2 = 64 IU/mL',
            'Bước 2: Sau 42 ngày (n = 2 chu kỳ bán hủy): C = 128 ÷ 4 = 32 IU/mL',
            'Bước 3: Sau 63 ngày (n = 3): C = 16 IU/mL; tại 84 ngày có đúng n = 4 chu kỳ',
            'Bước 4: C(84) = 128 ÷ 2⁴ = 128 ÷ 16 ⇔ Đáp số: C = 8 IU/mL ★'
          ]);

        var readout = st < 4
          ? 'Tại <b>t = ' + t + ' ngày</b> (<code>n = ' + (t / 21).toFixed(2) + '</code> chu kỳ bán hủy): nồng độ kháng thể <code>C = ' + cCur.toFixed(2) + ' IU/mL</code>.'
          : '<b>Đáp số: C = 8 IU/mL</b> (<code>84 ÷ 21 = 4</code> chu kỳ bán hủy; <code>C = 128 ÷ 2⁴ = 8 IU/mL</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 215: CHAI SÁNG – CHAI TỐI GPP/NPP, HIỆU SUẤT NPE & DIỄN THẾ NEP
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_215_npp_succession'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt thời gian ủ bình <code>t (giờ)</code> dưới mặt hồ để theo dõi oxy hòa tan <code>DO</code> tăng trong chai sáng và giảm trong chai tối.',
    '👣 <b>Bước 1/4:</b> Tại thời điểm bắt đầu <code>t = 0</code>, mẫu nước tảo gốc có nồng độ oxy hòa tan ban đầu <code>DO₀ = 7.2 mg O₂/L</code> như nhau ở mọi bình.',
    '🔎 <b>Bước 2/4:</b> Sau <code>6 giờ</code> chiếu sáng, chai sáng vừa quang hợp vừa hô hấp nên tăng lên <code>DO_sáng = 10.4 mg O₂/L</code> ⇒ <code>NPP = 10.4 − 7.2 = 3.2 mg O₂/L</code>.',
    '📐 <b>Bước 3/4:</b> Chai bọc giấy bạc tối chỉ diễn ra hô hấp nên hạ xuống <code>DO_tối = 5.6 mg O₂/L</code> ⇒ lượng oxy tiêu hao do hô hấp <code>R = 7.2 − 5.6 = 1.6 mg O₂/L</code>.',
    '🎯 <b>Bước 4/4:</b> Năng suất sơ cấp thô <code>GPP = NPP + R = DO_sáng − DO_tối = 10.4 − 5.6</code> ⇒ chốt đáp số <b>GPP = 4.8 mg O₂/L</b>!'
  ];

  window.VIZ_REGISTRY['bio_215_npp_succession'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Thí nghiệm chai sáng chai tối đo năng suất sơ cấp thô GPP của tảo phù du',
      sliderLabel: 'Thời gian phơi mẫu tảo dưới nước t (giờ):',
      min: 0, max: 6, step: 0.5, initVal: 3.0,
      formatVal: function (v) { return v.toFixed(1) + ' giờ'; },
      stagePreset: function (st) {
        if (st === 0) return { val: 3.0 };
        if (st === 1) return { val: 0.0 };
        if (st === 2) return { val: 4.5 };
        return { val: 6.0 };
      },
      render: function (st, t) {
        var doL = 7.2 + (3.2 / 6) * t;
        var doD = 7.2 - (1.6 / 6) * t;
        var xOf = function (hr) { return 288 + (hr / 6) * 190; };
        var yOf = function (ox) { return 188 - ((ox - 4.5) / 7.0) * 112; };

        var svg =
          svgTopBar('Chai Gốc · Chai Sáng · Chai Tối', 'Đồ Thị Oxy Hòa Tan DO(t)') +
          '<rect x="16" y="38" width="228" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="130" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Hệ 3 bình BOD tại t = ' + t.toFixed(1) + ' giờ</text>' +
          '<rect x="36" y="84" width="44" height="86" rx="8" fill="rgba(2,132,199,0.16)" stroke="#0284c7" stroke-width="1.6"/>' +
          '<rect x="108" y="84" width="44" height="86" rx="8" fill="rgba(16,185,129,0.22)" stroke="#059669" stroke-width="1.8"/>' +
          '<rect x="180" y="84" width="44" height="86" rx="8" fill="rgba(51,65,85,0.78)" stroke="#334155" stroke-width="1.8"/>' +
          '<text x="58" y="131" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">7.2</text>' +
          '<text x="130" y="131" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">' + doL.toFixed(1) + '</text>' +
          '<text x="202" y="131" font-size="9.4" font-weight="800" fill="#ffffff" text-anchor="middle">' + doD.toFixed(1) + '</text>' +
          '<text x="58" y="188" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">DO₀</text>' +
          '<text x="130" y="188" font-size="9.4" font-weight="750" fill="#059669" text-anchor="middle">Sáng</text>' +
          '<text x="202" y="188" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Tối</text>' +
          '<text x="130" y="224" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="middle">Đơn vị đo: mg O₂/L trong bình kín</text>' +

          '<rect x="254" y="38" width="250" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="379" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Phân kỳ DO_sáng và DO_tối</text>' +
          '<line x1="288" y1="70" x2="288" y2="188" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<line x1="288" y1="188" x2="486" y2="188" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<line x1="288" y1="' + yOf(7.2).toFixed(1) + '" x2="478" y2="' + yOf(7.2).toFixed(1) + '" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="3 3"/>' +
          '<line x1="288" y1="' + yOf(7.2).toFixed(1) + '" x2="478" y2="' + yOf(10.4).toFixed(1) + '" stroke="#059669" stroke-width="2.3"/>' +
          '<line x1="288" y1="' + yOf(7.2).toFixed(1) + '" x2="478" y2="' + yOf(5.6).toFixed(1) + '" stroke="#dc2626" stroke-width="2.3"/>' +
          '<circle cx="' + xOf(t).toFixed(1) + '" cy="' + yOf(doL).toFixed(1) + '" r="4.5" fill="#059669"/>' +
          '<circle cx="' + xOf(t).toFixed(1) + '" cy="' + yOf(doD).toFixed(1) + '" r="4.5" fill="#dc2626"/>' +
          '<text x="282" y="96" font-size="9.4" font-weight="750" fill="#059669" text-anchor="end">10.4</text>' +
          '<text x="282" y="146" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">7.2</text>' +
          '<text x="282" y="174" font-size="9.4" font-weight="750" fill="#dc2626" text-anchor="end">5.6</text>' +
          '<text x="292" y="204" font-size="9.4" font-weight="700" fill="var(--muted)">0h</text>' +
          '<text x="478" y="204" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="end">6.0h</text>' +
          (st === 4
            ? '<line x1="478" y1="' + yOf(10.4).toFixed(1) + '" x2="478" y2="' + yOf(5.6).toFixed(1) + '" stroke="#10b981" stroke-width="3"/>' +
              '<rect x="308" y="210" width="150" height="19" rx="5" fill="#10b981"/>' +
              '<text x="383" y="223.5" font-size="9.5" font-weight="900" fill="#ffffff" text-anchor="middle">GPP = 4.8 mg O₂/L</text>'
            : '<text x="383" y="224" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">GPP = DO_sáng − DO_tối</text>') +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt t để quan sát DO tăng ở chai sáng và giảm ở chai tối',
            'Bước 1: Ghi nhận mốc oxy hòa tan ban đầu DO₀ = 7.2 mg O₂/L tại t = 0 giờ',
            'Bước 2: Chai sáng tăng thêm NPP = DO_sáng − DO₀ (+3.2 mg O₂/L sau 6 giờ)',
            'Bước 3: Chai tối tiêu thụ R = DO₀ − DO_tối = 7.2 − 5.6 = 1.6 mg O₂/L sau 6 giờ',
            'Bước 4: GPP = DO_sáng − DO_tối = 10.4 − 5.6 ⇔ Đáp số: GPP = 4.8 mg O₂/L ★'
          ]);

        var readout = st < 4
          ? 'Sau <b>t = ' + t.toFixed(1) + ' giờ</b>: <code>DO_sáng = ' + doL.toFixed(2) + ' mg O₂/L</code>, <code>DO_tối = ' + doD.toFixed(2) + ' mg O₂/L</code> (mốc đầu <code>DO₀ = 7.20 mg O₂/L</code>).'
          : '<b>Đáp số: GPP = 4.8 mg O₂/L</b> (trong <code>6 giờ</code>: <code>GPP = NPP + R = 3.2 + 1.6 = 10.4 − 5.6 = 4.8 mg O₂/L</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 215-2: Grassland Net Primary Productivity NPP = GPP - R_a */
  window.VARIANT_STAGE_CAPTIONS['215-2'] = {
    title: 'Dòng Năng Lượng Thảm Cỏ: Năng Suất Sơ Cấp Tinh NPP = GPP − R_a',
    guide: 'Kéo thanh trượt tỉ lệ hô hấp tự dưỡng <b>R_a / GPP (%)</b> để tách dòng năng lượng tiêu hao duy trì thực vật khỏi sinh khối tích lũy <code>NPP</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt phần trăm hô hấp tự dưỡng <code>R_a (%)</code> để quan sát sự phân luồng từ tổng quang hợp <code>GPP = 4500 kcal/(m²·năm)</code>.',
      '👣 <b>Bước 1/4:</b> Toàn bộ năng lượng ánh sáng được lục lạp đồng hóa thành chất hữu cơ ban đầu đạt <code>GPP = 4500 kcal/(m²·năm)</code>.',
      '🔎 <b>Bước 2/4:</b> Thực vật đồng cỏ tiêu dùng <code>36%</code> tổng quang hợp cho hô hấp tự dưỡng: <code>R_a = 0.36 × 4500 = 1620 kcal/(m²·năm)</code>.',
      '📐 <b>Bước 3/4:</b> Phần còn lại chiếm <code>100% − 36% = 64%</code> <code>GPP</code> được kết tinh thành sinh khối mới sẵn sàng cho sinh vật tiêu thụ bậc một.',
      '🎯 <b>Bước 4/4:</b> Tính năng suất sơ cấp tinh <code>NPP = 4500 − 1620 = 0.64 × 4500</code> ⇒ chốt đáp số <b>NPP = 2880 kcal/(m²·năm)</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['215-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Sơ đồ Sankey dòng năng lượng đồng cỏ GPP tách thành hô hấp Ra và NPP',
      sliderLabel: 'Tỉ lệ hô hấp tự dưỡng R_a / GPP (%):',
      min: 20, max: 60, step: 2, initVal: 44,
      formatVal: function (v) { return v + '% GPP'; },
      stagePreset: function (st) {
        if (st === 0) return { val: 44 };
        if (st === 1) return { val: 28 };
        return { val: 36 };
      },
      render: function (st, raPct) {
        var gpp = 4500;
        var ra = Math.round(gpp * raPct / 100);
        var npp = gpp - ra;
        var wRa = ((raPct / 100) * 196).toFixed(1);
        var wNpp = (196 - parseFloat(wRa)).toFixed(1);
        var svg =
          svgTopBar('Sankey Đồng Cỏ (GPP = 4500)', 'Phân Chia R_a & Sinh Khối NPP') +
          '<rect x="16" y="38" width="228" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="130" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">GPP = 4500 kcal/(m²·năm)</text>' +
          '<rect x="34" y="108" width="66" height="36" rx="6" fill="rgba(2,132,199,0.22)" stroke="#0284c7" stroke-width="1.8"/>' +
          '<text x="67" y="130" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">GPP 100%</text>' +
          '<path d="M100,118 C132,118 134,88 160,88" fill="none" stroke="#dc2626" stroke-width="6"/>' +
          '<path d="M100,134 C132,134 134,164 160,164" fill="none" stroke="#059669" stroke-width="8"/>' +
          '<rect x="160" y="72" width="68" height="30" rx="5" fill="rgba(220,38,38,0.16)" stroke="#dc2626" stroke-width="1.5"/>' +
          '<text x="194" y="91" font-size="9.4" font-weight="800" fill="#dc2626" text-anchor="middle">R_a ' + raPct + '%</text>' +
          '<rect x="160" y="148" width="68" height="32" rx="5" fill="rgba(16,185,129,0.20)" stroke="#059669" stroke-width="1.6"/>' +
          '<text x="194" y="168" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">NPP ' + (100 - raPct) + '%</text>' +
          '<text x="130" y="206" font-size="9.4" font-weight="750" fill="#dc2626" text-anchor="middle">Hô hấp R_a = ' + ra + ' kcal/(m²·năm)</text>' +
          '<text x="130" y="224" font-size="9.4" font-weight="750" fill="#059669" text-anchor="middle">Tích lũy = ' + (st === 2 ? 'GPP − 1620' : (npp + ' kcal/(m²·năm)')) + '</text>' +

          '<rect x="254" y="38" width="250" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="379" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Thanh tỉ trọng năng lượng (100%)</text>' +
          '<rect x="281" y="96" width="' + wRa + '" height="34" rx="4" fill="rgba(220,38,38,0.32)" stroke="#dc2626" stroke-width="1.5"/>' +
          '<rect x="' + (281 + parseFloat(wRa)).toFixed(1) + '" y="96" width="' + wNpp + '" height="34" rx="4" fill="rgba(16,185,129,0.34)" stroke="#059669" stroke-width="1.6"/>' +
          '<text x="379" y="82" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Đỏ: Hô hấp R_a · Xanh: Sinh khối NPP</text>' +
          '<text x="379" y="154" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">NPP = GPP × (100% − ' + raPct + '%)</text>' +
          '<text x="379" y="178" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="middle">Giữ lại ' + (100 - raPct) + '% tổng quang hợp thô</text>' +
          (st === 4
            ? '<rect x="282" y="204" width="194" height="20" rx="5" fill="#10b981"/>' +
              '<text x="379" y="218" font-size="9.4" font-weight="900" fill="#ffffff" text-anchor="middle">NPP = 2880 kcal/(m²·năm)</text>'
            : '<text x="379" y="220" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">NPP = GPP − R_a</text>') +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt R_a (%) để quan sát phân chia năng lượng quang hợp',
            'Bước 1: Tổng quang hợp thô của đồng cỏ đạt GPP = 4500 kcal/(m²·năm)',
            'Bước 2: Hô hấp tự dưỡng tiêu hao R_a = 36% × 4500 = 1620 kcal/(m²·năm)',
            'Bước 3: Tỉ lệ chuyển thành sinh khối thực vật là 100% − 36% = 64% GPP',
            'Bước 4: NPP = 4500 − 1620 ⇔ Đáp số: NPP = 2880 kcal/(m²·năm) ★'
          ]);
        var readout = st < 4
          ? 'Tại <b>R_a = ' + raPct + '% GPP</b>: tiêu hao hô hấp <code>R_a = ' + ra + ' kcal/(m²·năm)</code> trên tổng <code>GPP = 4500 kcal/(m²·năm)</code>.'
          : '<b>Đáp số: NPP = 2880 kcal/(m²·năm)</b> (<code>4500 × 64% = 4500 − 1620 = 2880 kcal/(m²·năm)</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 215-3: Net Production Efficiency NPE = P / (I - F) * 100% */
  window.VARIANT_STAGE_CAPTIONS['215-3'] = {
    title: 'Ngân Sách Năng Lượng Sâu Ăn Lá & Hiệu Suất Sinh Trưởng Tinh NPE',
    guide: 'Kéo thanh trượt năng lượng hô hấp <b>R (J)</b> của sâu ăn lá (với <code>I = 250 J, F = 150 J</code>) để đối chiếu hiệu suất sinh trưởng tinh <code>NPE = P / A</code> với hiệu suất thô <code>P / I</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt chi phí hô hấp <code>R</code> của sâu ăn lá để xem phần năng lượng đồng hóa <code>A</code> còn lại cho tăng trưởng mô mới <code>P</code>.',
      '👣 <b>Bước 1/4:</b> Trong <code>I = 250 J</code> lá ăn vào, có <code>F = 150 J</code> xenlulozơ thải qua phân; năng lượng thực sự đồng hóa qua thành ruột là <code>A = I − F = 100 J</code>.',
      '🔎 <b>Bước 2/4:</b> Khi sâu tiêu tốn <code>R = 64 J</code> cho hô hấp tế bào và vận động, phần năng lượng tích lũy tạo sinh khối mới là <code>P = A − R</code>.',
      '📐 <b>Bước 3/4:</b> Cảnh báo bẫy: hiệu suất sinh trưởng tinh <code>NPE</code> chia cho năng lượng đồng hóa <code>A = 100 J</code>, tuyệt đối không chia cho thức ăn ăn vào <code>I = 250 J</code>!',
      '🎯 <b>Bước 4/4:</b> Với <code>P = 100 − 64 = 36 J</code>, hiệu suất sinh trưởng tinh <code>NPE = (36 ÷ 100) × 100%</code> ⇒ chốt đáp số <b>NPE = 36%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['215-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình ngân sách năng lượng sâu ăn lá I = F + R + P và hiệu suất NPE',
      sliderLabel: 'Năng lượng hô hấp tế bào R của sâu (J):',
      min: 40, max: 84, step: 2, initVal: 54,
      formatVal: function (v) { return v + ' J (trên A = 100 J)'; },
      stagePreset: function (st) {
        if (st === 0) return { val: 54 };
        if (st === 1) return { val: 50 };
        return { val: 64 };
      },
      render: function (st, R) {
        var I = 250, F = 150, A = 100;
        var P = A - R;
        var npe = (P / A) * 100;
        var wR = ((R / 100) * 192).toFixed(1);
        var wP = (192 - parseFloat(wR)).toFixed(1);
        var svg =
          svgTopBar('Sâu Ăn Lá: I = 250 J · F = 150 J', 'Đồng Hóa A = I − F = 100 J') +
          '<rect x="16" y="38" width="228" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="130" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Tách dòng tiêu hóa ở ruột sâu</text>' +
          '<rect x="30" y="76" width="200" height="24" rx="5" fill="rgba(2,132,199,0.20)" stroke="#0284c7" stroke-width="1.5"/>' +
          '<text x="130" y="92" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Ăn vào I = 250 J (100%)</text>' +
          '<rect x="30" y="114" width="118" height="26" rx="5" fill="rgba(217,119,6,0.22)" stroke="#d97706" stroke-width="1.5"/>' +
          '<rect x="152" y="114" width="78" height="26" rx="5" fill="rgba(16,185,129,0.22)" stroke="#059669" stroke-width="1.6"/>' +
          '<text x="89" y="131" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">Phân F=150</text>' +
          '<text x="191" y="131" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">A=100 J</text>' +
          '<text x="130" y="169" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Hô hấp R = ' + R + ' J</text>' +
          '<text x="130" y="206" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">' + (st < 4 && R === 64 ? 'Sinh khối P = A − R' : ('Sinh khối mới P = ' + P + ' J')) + '</text>' +
          '<text x="130" y="224" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="middle">Chỉ A = 100 J mới vào máu sâu</text>' +

          '<rect x="254" y="38" width="250" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="379" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Chia 100 J đồng hóa: R và P</text>' +
          '<rect x="283" y="96" width="' + wR + '" height="34" rx="4" fill="rgba(220,38,38,0.30)" stroke="#dc2626" stroke-width="1.5"/>' +
          '<rect x="' + (283 + parseFloat(wR)).toFixed(1) + '" y="96" width="' + wP + '" height="34" rx="4" fill="rgba(16,185,129,0.34)" stroke="#059669" stroke-width="1.6"/>' +
          '<text x="379" y="82" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Đỏ: Hô hấp R · Xanh: Tăng trưởng P</text>' +
          '<text x="379" y="154" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">NPE = P ÷ (I − F) × 100%</text>' +
          '<text x="379" y="178" font-size="9.4" font-weight="750" fill="#dc2626" text-anchor="middle">Tránh bẫy P ÷ I (chia nhầm cho 250 J)</text>' +
          (st === 4
            ? '<rect x="314" y="204" width="130" height="20" rx="5" fill="#10b981"/>' +
              '<text x="379" y="218" font-size="9.5" font-weight="900" fill="#ffffff" text-anchor="middle">NPE = 36%</text>'
            : '<text x="379" y="220" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Mẫu số chuẩn của NPE là A = 100 J</text>') +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt R để xem phần năng lượng đồng hóa còn lại cho P',
            'Bước 1: Năng lượng đồng hóa thực qua ống tiêu hóa A = 250 − 150 = 100 J',
            'Bước 2: Trừ chi phí hô hấp R = 64 J để xác định phần tạo sinh khối mới P',
            'Bước 3: Áp dụng đúng mẫu số A = I − F = 100 J (không chia cho I = 250 J)',
            'Bước 4: P = 36 J trên A = 100 J ⇔ Đáp số: Hiệu suất NPE = 36% ★'
          ]);
        var readout = st < 4
          ? 'Đang xét <b>R = ' + R + ' J</b> trên lượng đồng hóa <code>A = 250 − 150 = 100 J</code> (thải qua phân <code>F = 150 J</code>).'
          : '<b>Đáp số: NPE = 36%</b> (<code>P = 250 − 150 − 64 = 36 J</code>; <code>NPE = 36 ÷ 100 × 100% = 36%</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 215-4: Primary Succession Net Ecosystem Production NEP = GPP - R_he */
  window.VARIANT_STAGE_CAPTIONS['215-4'] = {
    title: 'Diễn Thế Nguyên Sinh Rừng & Năng Suất Hệ Sinh Thái Ròng NEP = GPP − R_hệ',
    guide: 'Kéo thanh trượt tuổi diễn thế <b>t (năm)</b> từ trảng cỏ non tới rừng già cực đỉnh để quan sát đường hô hấp toàn quần xã <code>R_hệ</code> tiến sát dần tới <code>GPP</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt tuổi diễn thế <code>t (năm)</code> để quan sát tầng tán rừng cao dần và khoảng chênh lệch giữa <code>GPP</code> với tổng hô hấp <code>R_hệ</code>.',
      '👣 <b>Bước 1/4:</b> Ở giai đoạn trẻ của diễn thế, quang hợp <code>GPP</code> vượt xa hô hấp toàn quần xã nên sinh khối rừng tích lũy nhanh (<code>NEP</code> dương lớn).',
      '🔎 <b>Bước 2/4:</b> Tại năm thứ <code>120</code>, rừng đạt tổng quang hợp <code>GPP = 40 tấn/(ha·năm)</code> trong khi tổng hô hấp toàn quần xã <code>R_hệ</code> chiếm <code>90% GPP</code>.',
      '📐 <b>Bước 3/4:</b> Tính tổng hô hấp quần xã (gồm thực vật, động vật và sinh vật phân giải): <code>R_hệ = 0.90 × 40 = 36 tấn/(ha·năm)</code>.',
      '🎯 <b>Bước 4/4:</b> Năng suất hệ sinh thái ròng <code>NEP = GPP − R_hệ = 40 − 36</code> ⇒ chốt đáp số <b>NEP = 4 tấn/(ha·năm)</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['215-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Đồ thị diễn thế nguyên sinh Odum biểu diễn GPP, R_he và NEP theo thời gian',
      sliderLabel: 'Tuổi diễn thế nguyên sinh của rừng t (năm):',
      min: 20, max: 180, step: 20, initVal: 60,
      formatVal: function (v) { return 'Năm thứ ' + v; },
      stagePreset: function (st) {
        if (st === 0) return { val: 60 };
        if (st === 1) return { val: 40 };
        if (st === 2) return { val: 100 };
        if (st === 3) return { val: 180 };
        return { val: 120 };
      },
      render: function (st, t) {
        var gpp = t < 120 ? (20 + (t / 120) * 20) : 40;
        var rhe = t < 120 ? (9 + (t / 120) * 27) : (36 + ((t - 120) / 60) * 4);
        var nep = gpp - rhe;
        var treeH = (24 + (t / 180) * 66).toFixed(1);
        var xOf = function (yr) { return 288 + (yr / 180) * 190; };
        var yOf = function (v) { return 188 - (v / 45) * 112; };
        var svg =
          svgTopBar('Phát Triển Tầng Tán Diễn Thế', 'Đồ Thị Odum: GPP(t) & R_hệ(t)') +
          '<rect x="16" y="38" width="228" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="130" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Quần xã năm thứ ' + t + '</text>' +
          '<line x1="36" y1="176" x2="224" y2="176" stroke="#78350f" stroke-width="3"/>' +
          '<rect x="78" y="' + (176 - parseFloat(treeH) * 0.45).toFixed(1) + '" width="8" height="' + (parseFloat(treeH) * 0.45).toFixed(1) + '" fill="#92400e"/>' +
          '<circle cx="82" cy="' + (172 - parseFloat(treeH) * 0.7).toFixed(1) + '" r="' + (12 + t * 0.08).toFixed(1) + '" fill="rgba(16,185,129,0.35)" stroke="#059669" stroke-width="1.6"/>' +
          '<rect x="158" y="' + (176 - parseFloat(treeH) * 0.55).toFixed(1) + '" width="10" height="' + (parseFloat(treeH) * 0.55).toFixed(1) + '" fill="#92400e"/>' +
          '<circle cx="163" cy="' + (170 - parseFloat(treeH) * 0.8).toFixed(1) + '" r="' + (14 + t * 0.09).toFixed(1) + '" fill="rgba(5,150,105,0.35)" stroke="#059669" stroke-width="1.6"/>' +
          '<text x="130" y="202" font-size="9.4" font-weight="750" fill="#059669" text-anchor="middle">GPP = ' + gpp.toFixed(1) + ' · R_hệ = ' + rhe.toFixed(1) + '</text>' +
          '<text x="130" y="222" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Chênh lệch NEP = ' + nep.toFixed(1) + ' tấn/(ha·năm)</text>' +

          '<rect x="254" y="38" width="250" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="379" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Hội tụ GPP và R_hệ về cực đỉnh</text>' +
          '<line x1="288" y1="70" x2="288" y2="188" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<line x1="288" y1="188" x2="486" y2="188" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<polyline points="288,' + yOf(20).toFixed(1) + ' ' + xOf(120).toFixed(1) + ',' + yOf(40).toFixed(1) + ' 478,' + yOf(40).toFixed(1) + '" fill="none" stroke="#059669" stroke-width="2.4"/>' +
          '<polyline points="288,' + yOf(9).toFixed(1) + ' ' + xOf(120).toFixed(1) + ',' + yOf(36).toFixed(1) + ' 478,' + yOf(40).toFixed(1) + '" fill="none" stroke="#dc2626" stroke-width="2.3" stroke-dasharray="4 2"/>' +
          '<line x1="' + xOf(t).toFixed(1) + '" y1="' + yOf(gpp).toFixed(1) + '" x2="' + xOf(t).toFixed(1) + '" y2="' + yOf(rhe).toFixed(1) + '" stroke="#0284c7" stroke-width="2.6"/>' +
          '<text x="282" y="92" font-size="9.4" font-weight="750" fill="#059669" text-anchor="end">40</text>' +
          '<text x="282" y="185" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">0</text>' +
          '<text x="' + xOf(60).toFixed(1) + '" y="204" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="middle">60n</text>' +
          '<text x="' + xOf(120).toFixed(1) + '" y="204" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">120n</text>' +
          '<text x="478" y="204" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">180n</text>' +
          (st === 4
            ? '<rect x="292" y="209" width="176" height="19" rx="5" fill="#10b981"/>' +
              '<text x="380" y="222.5" font-size="9.4" font-weight="900" fill="#ffffff" text-anchor="middle">NEP = 4 tấn/(ha·năm)</text>'
            : '<text x="380" y="223" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Xanh: GPP · Đỏ đứt: R_hệ</text>') +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt t (năm) theo dõi sự thu hẹp khoảng cách GPP − R_hệ',
            'Bước 1: Giai đoạn trẻ có GPP vượt xa R_hệ nên sinh khối tích lũy nhanh',
            'Bước 2: Tại năm thứ 120, rừng đạt GPP = 40 tấn/(ha·năm) và R_hệ = 90% GPP',
            'Bước 3: Khi tiến tới quần xã cực đỉnh (180 năm), R_hệ tiệm cận GPP (NEP ≈ 0)',
            'Bước 4: Năm 120: NEP = 40 − 36 ⇔ Đáp số: NEP = 4 tấn/(ha·năm) ★'
          ]);
        var readout = st < 4
          ? 'Ở <b>năm thứ ' + t + '</b>: <code>GPP = ' + gpp.toFixed(1) + ' tấn/(ha·năm)</code>, tổng hô hấp <code>R_hệ = ' + rhe.toFixed(1) + ' tấn/(ha·năm)</code>.'
          : '<b>Đáp số: NEP = 4 tấn/(ha·năm)</b> (tại năm thứ <code>120</code>: <code>NEP = 40 − 0.90 × 40 = 4 tấn/(ha·năm)</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 309: QUANG PHỔ BEER–LAMBERT NADH 340 nm, %T, SẮC KÝ TLC Rf & A260 ADN
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_309_beer_chromatog'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt thời gian phản ứng <code>t (phút)</code> để quan sát chùm tia tử ngoại <code>340 nm</code> bị hấp thụ mạnh dần khi <code>NAD⁺</code> khử thành <code>NADH</code>.',
    '👣 <b>Bước 1/4:</b> Tại thời điểm khởi đầu <code>t = 0.0 phút</code> trong cuvet thạch anh dày <code>ℓ = 1.0 cm</code>, độ hấp phụ nền đọc được là <code>A₀ = 0.150</code>.',
    '🔎 <b>Bước 2/4:</b> Sau <code>Δt = 2.0 phút</code> phản ứng enzyme <code>LDH</code>, độ hấp phụ tăng tuyến tính lên <code>A₂ = 0.772</code> ⇒ độ tăng <code>ΔA = 0.772 − 0.150 = 0.622</code>.',
    '📐 <b>Bước 3/4:</b> Theo Beer–Lambert với <code>ε = 6220 M⁻¹·cm⁻¹</code>: <code>ΔC = 0.622 ÷ (6220 × 1.0) = 1.0 × 10⁻⁴ M = 100 μM</code> (nhớ nhân <code>10⁶</code> đổi <code>M</code> sang <code>μM</code>!).',
    '🎯 <b>Bước 4/4:</b> Chia cho thời gian phản ứng <code>Δt = 2.0 phút</code>: tốc độ tạo <code>NADH</code> bằng <code>100 ÷ 2.0</code> ⇒ chốt đáp số <b>v = 50 μM/phút</b>!'
  ];

  window.VIZ_REGISTRY['bio_309_beer_chromatog'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Máy quang phổ hấp phụ tử ngoại 340 nm đo động học tạo NADH theo Beer-Lambert',
      sliderLabel: 'Thời điểm đo quang phản ứng LDH t (phút):',
      min: 0, max: 2.0, step: 0.25, initVal: 1.0,
      formatVal: function (v) { return v.toFixed(2) + ' phút'; },
      stagePreset: function (st) {
        if (st === 0) return { val: 1.0 };
        if (st === 1) return { val: 0.0 };
        return { val: 2.0 };
      },
      render: function (st, t) {
        var aCur = 0.150 + 0.311 * t;
        var beamOp = Math.max(0.18, 0.85 - aCur * 0.7).toFixed(2);
        var xOf = function (m) { return 288 + (m / 2.0) * 188; };
        var yOf = function (a) { return 188 - (a / 0.90) * 110; };
        var svg =
          svgTopBar('Buồng Đo Cuvet ℓ = 1.0 cm (λ = 340 nm)', 'Động Học Tuyến Tính A₃₄₀(t)') +
          '<rect x="16" y="38" width="228" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="130" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Chùm UV 340 nm qua cuvet NADH</text>' +
          '<rect x="28" y="110" width="34" height="28" rx="5" fill="#7c3aed"/>' +
          '<text x="45" y="128" font-size="9.4" font-weight="800" fill="#ffffff" text-anchor="middle">UV</text>' +
          '<rect x="62" y="119" width="46" height="10" fill="rgba(124,58,237,0.72)"/>' +
          '<rect x="108" y="84" width="44" height="78" rx="4" fill="rgba(2,132,199,' + (0.14 + aCur * 0.42).toFixed(2) + ')" stroke="#0284c7" stroke-width="2"/>' +
          '<rect x="152" y="119" width="46" height="10" fill="rgba(124,58,237,' + beamOp + ')"/>' +
          '<rect x="198" y="108" width="34" height="32" rx="5" fill="#334155"/>' +
          '<text x="215" y="128" font-size="9.4" font-weight="800" fill="#ffffff" text-anchor="middle">Det</text>' +
          '<text x="130" y="186" font-size="9.5" font-weight="800" fill="#7c3aed" text-anchor="middle">A₃₄₀(' + t.toFixed(2) + ' ph) = ' + aCur.toFixed(3) + '</text>' +
          '<text x="130" y="222" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="middle">ε = 6220 M⁻¹·cm⁻¹ · ℓ = 1.0 cm</text>' +

          '<rect x="254" y="38" width="250" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="379" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Đường tăng hấp phụ A₃₄₀ theo t</text>' +
          '<line x1="288" y1="72" x2="288" y2="188" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<line x1="288" y1="188" x2="484" y2="188" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<line x1="' + xOf(0).toFixed(1) + '" y1="' + yOf(0.150).toFixed(1) + '" x2="' + xOf(2.0).toFixed(1) + '" y2="' + yOf(0.772).toFixed(1) + '" stroke="#7c3aed" stroke-width="2.4"/>' +
          '<circle cx="' + xOf(t).toFixed(1) + '" cy="' + yOf(aCur).toFixed(1) + '" r="5" fill="#0284c7" stroke="#ffffff" stroke-width="1.4"/>' +
          '<text x="282" y="96" font-size="9.4" font-weight="750" fill="#7c3aed" text-anchor="end">0.77</text>' +
          '<text x="282" y="172" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">0.15</text>' +
          '<text x="292" y="204" font-size="9.4" font-weight="700" fill="var(--muted)">0.0</text>' +
          '<text x="476" y="204" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="end">2.0 ph</text>' +
          (st === 4
            ? '<rect x="308" y="209" width="144" height="19" rx="5" fill="#10b981"/>' +
              '<text x="380" y="222.5" font-size="9.5" font-weight="900" fill="#ffffff" text-anchor="middle">v = 50 μM/phút</text>'
            : '<text x="380" y="223" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">A = ε × ℓ × C</text>') +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt t (phút) quan sát độ hấp phụ A₃₄₀ tăng tuyến tính',
            'Bước 1: Ghi nhận độ hấp phụ đầu A₀ = 0.150 tại t = 0.0 phút (ℓ = 1.0 cm)',
            'Bước 2: Tại t = 2.0 phút đạt A₂ = 0.772, suy ra ΔA = 0.772 − 0.150 = 0.622',
            'Bước 3: ΔC = 0.622 ÷ 6220 = 0.00010 M = 100 μM NADH sinh ra trong 2.0 phút',
            'Bước 4: Tốc độ phản ứng v = 100 ÷ 2.0 ⇔ Đáp số: v = 50 μM/phút ★'
          ]);
        var readout = st < 4
          ? 'Tại <b>t = ' + t.toFixed(2) + ' phút</b>: máy đọc <code>A₃₄₀ = ' + aCur.toFixed(3) + '</code> (cuvet <code>ℓ = 1.0 cm</code>, <code>ε = 6220 M⁻¹·cm⁻¹</code>).'
          : '<b>Đáp số: v = 50 μM/phút</b> (<code>ΔA = 0.622</code> trong <code>2.0 phút</code> ⇒ <code>ΔC = 100 μM</code> ⇒ <code>v = 50 μM/phút</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 309-2: Chlorophyll Transmittance %T to Absorbance & Dilution */
  window.VARIANT_STAGE_CAPTIONS['309-2'] = {
    title: 'Chuyển Đổi Độ Truyền Quang %T Sang Độ Hấp Phụ A = −log₁₀(T) Khi Pha Loãng',
    guide: 'Kéo thanh trượt hệ số pha loãng <b>k (lần)</b> của dịch chiết diệp lục để kiểm chứng <code>A</code> giảm tỉ lệ nghịch theo <code>k</code> trong khi <code>%T</code> biến thiên hàm mũ.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt hệ số pha loãng <code>k</code> để quan sát dung dịch diệp lục nhạt màu dần và tia đỏ đi qua cuvet tăng cường độ truyền quang.',
      '👣 <b>Bước 1/4:</b> Ở dung dịch gốc (<code>k = 1.0</code>), độ truyền quang <code>T₀ = 25.0% = 0.25 = 1/4</code> ⇒ độ hấp phụ gốc <code>A₀ = −log₁₀(1/4) = 2 × log₁₀(2) = 0.602</code>.',
      '🔎 <b>Bước 2/4:</b> Theo định luật Beer–Lambert, độ hấp phụ <code>A</code> mới tỉ lệ thuận với nồng độ <code>C</code>, nghĩa là pha loãng <code>k</code> lần làm <code>A\' = A₀ ÷ k</code>.',
      '📐 <b>Bước 3/4:</b> Cảnh báo bẫy: tuyệt đối không áp dụng quy tắc tam suất trực tiếp lên <code>%T</code> (ví dụ pha loãng <code>4</code> lần không thể cho <code>T = 100%</code>)!',
      '🎯 <b>Bước 4/4:</b> Pha loãng dung dịch gấp <code>k = 2</code> lần trong cùng cuvet <code>1.0 cm</code>: <code>A\' = 0.602 ÷ 2</code> ⇒ chốt đáp số <b>A\' = 0.301</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['309-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình chuyển đổi độ truyền quang phần trăm T sang độ hấp phụ A của diệp lục',
      sliderLabel: 'Hệ số pha loãng dịch diệp lục k (lần):',
      min: 1.0, max: 4.0, step: 0.5, initVal: 1.5,
      formatVal: function (v) { return 'Pha loãng ' + v.toFixed(1) + '×'; },
      stagePreset: function (st) {
        if (st === 0) return { val: 1.5 };
        if (st === 1) return { val: 1.0 };
        if (st === 2) return { val: 3.0 };
        if (st === 3) return { val: 4.0 };
        return { val: 2.0 };
      },
      render: function (st, k) {
        var aCur = 0.602 / k;
        var tPct = Math.pow(10, -aCur) * 100;
        var xOf = function (df) { return 288 + ((df - 1.0) / 3.0) * 188; };
        var yOf = function (a) { return 188 - (a / 0.70) * 110; };
        var pts = [];
        for (var i = 0; i < 13; i++) {
          var kv = 1.0 + i * 0.25;
          pts.push(xOf(kv).toFixed(1) + ',' + yOf(0.602 / kv).toFixed(1));
        }
        var svg =
          svgTopBar('Cuvet Diệp Lục (Gốc T₀ = 25.0%)', 'Đường Cong A\'(k) = A₀ ÷ k') +
          '<rect x="16" y="38" width="228" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="130" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Truyền quang T = ' + tPct.toFixed(1) + '%</text>' +
          '<rect x="34" y="118" width="74" height="10" fill="rgba(220,38,38,0.82)"/>' +
          '<rect x="108" y="82" width="44" height="80" rx="5" fill="rgba(5,150,105,' + (0.68 / k).toFixed(2) + ')" stroke="#059669" stroke-width="2"/>' +
          '<rect x="152" y="118" width="74" height="10" fill="rgba(220,38,38,' + (tPct / 100).toFixed(2) + ')"/>' +
          '<text x="130" y="186" font-size="9.5" font-weight="800" fill="#059669" text-anchor="middle">Pha loãng k = ' + k.toFixed(1) + ' lần</text>' +
          '<text x="130" y="222" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Độ hấp phụ A\' = ' + aCur.toFixed(3) + '</text>' +

          '<rect x="254" y="38" width="250" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="379" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Giảm hypebol A\' theo hệ số k</text>' +
          '<line x1="288" y1="72" x2="288" y2="188" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<line x1="288" y1="188" x2="484" y2="188" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#059669" stroke-width="2.4"/>' +
          '<circle cx="' + xOf(k).toFixed(1) + '" cy="' + yOf(aCur).toFixed(1) + '" r="5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4"/>' +
          '<text x="282" y="96" font-size="9.4" font-weight="750" fill="#059669" text-anchor="end">0.60</text>' +
          '<text x="282" y="185" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">0.00</text>' +
          '<text x="292" y="204" font-size="9.4" font-weight="700" fill="var(--muted)">1× (Gốc)</text>' +
          '<text x="' + xOf(2.0).toFixed(1) + '" y="204" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">2×</text>' +
          '<text x="478" y="204" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">4×</text>' +
          (st === 4
            ? '<rect x="314" y="209" width="132" height="19" rx="5" fill="#10b981"/>' +
              '<text x="380" y="222.5" font-size="9.5" font-weight="900" fill="#ffffff" text-anchor="middle">A\' = 0.301</text>'
            : '<text x="380" y="223" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">A = −log₁₀(T) tỉ lệ thuận với C</text>') +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt k để quan sát %T tăng và A\' giảm khi pha loãng',
            'Bước 1: Dịch gốc T₀ = 25% = 1/4 cho A₀ = −log₁₀(0.25) = 0.602',
            'Bước 2: Định luật Beer–Lambert: C giảm k lần thì A\' = A₀ ÷ k',
            'Bước 3: Tránh bẫy tính tuyến tính trên %T (vì T = 10^(−A) là hàm mũ)',
            'Bước 4: Với k = 2 lần: A\' = 0.602 ÷ 2 ⇔ Đáp số: A\' = 0.301 ★'
          ]);
        var readout = st < 4
          ? 'Ở mức pha loãng <b>k = ' + k.toFixed(1) + ' lần</b>: độ truyền quang <code>T = ' + tPct.toFixed(1) + '%</code>, độ hấp phụ <code>A\' = ' + aCur.toFixed(3) + '</code>.'
          : '<b>Đáp số: A\' = 0.301</b> (<code>A₀ = −log₁₀(0.25) = 0.602</code>; pha loãng <code>2</code> lần cho <code>A\' = 0.602 ÷ 2 = 0.301</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 309-3: Thin-Layer Chromatography TLC Rf of beta-Carotene */
  window.VARIANT_STAGE_CAPTIONS['309-3'] = {
    title: 'Sắc Ký Lớp Mỏng TLC Sắc Tố Quang Hợp & Hệ Số Lưu Rf Của β-Caroten',
    guide: 'Kéo thanh trượt tiến độ sắc ký <b>(% hành trình)</b> để theo dõi tiền tuyến dung môi dâng lên bản mỏng silica và đo đúng quãng đường tính từ vạch xuất phát <code>1.5 cm</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt tiến độ triển khai sắc ký để xem dung môi không phân cực kéo vệt vàng cam <code>β-caroten</code> chạy sát tiền tuyến dung môi.',
      '👣 <b>Bước 1/4:</b> Khi kết thúc sắc ký, thước đo tính từ mép dưới bản ghi nhận: vạch xuất phát ở <code>1.5 cm</code>, vệt <code>β-caroten</code> ở <code>11.0 cm</code>, dung môi ở <code>11.5 cm</code>.',
      '🔎 <b>Bước 2/4:</b> Mọi quãng đường trong công thức <code>Rf</code> bắt buộc lấy gốc tại vạch chấm mẫu: quãng đường dung môi <code>D_f = 11.5 − 1.5 = 10.0 cm</code>.',
      '📐 <b>Bước 3/4:</b> Quãng đường thực của <code>β-caroten</code> là <code>D_s = 11.0 − 1.5 = 9.5 cm</code> (cảnh báo bẫy quên trừ <code>1.5 cm</code> chia nhầm <code>11.0 ÷ 11.5</code>!).',
      '🎯 <b>Bước 4/4:</b> Tính hệ số lưu <code>Rf = D_s ÷ D_f = 9.5 ÷ 10.0</code> ⇒ chốt đáp số chính xác <b>Rf = 0.95</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['309-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Bản sắc ký lớp mỏng TLC tách sắc tố lá và phép đo hệ số lưu Rf của beta-caroten',
      sliderLabel: 'Tiến độ chạy sắc ký lớp mỏng (% hành trình):',
      min: 20, max: 100, step: 10, initVal: 50,
      formatVal: function (v) { return v + '% hành trình'; },
      stagePreset: function (st) {
        if (st === 0) return { val: 50 };
        return { val: 100 };
      },
      render: function (st, prog) {
        var frac = prog / 100;
        var cmFront = 1.5 + 10.0 * frac;
        var cmSpot = 1.5 + 9.5 * frac;
        var yCm = function (cm) { return 212 - (cm / 12.5) * 142; };
        var svg =
          svgTopBar('Bình Sắc Ký Silica Gel (Gốc 1.5 cm)', 'Thước Quy Chiếu D_s & D_f') +
          '<rect x="16" y="38" width="228" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="130" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Bản TLC tại ' + prog + '% hành trình</text>' +
          '<rect x="82" y="66" width="96" height="146" rx="3" fill="rgba(248,250,252,0.9)" stroke="var(--fg)" stroke-width="1.5"/>' +
          '<rect x="83" y="200" width="94" height="11" fill="rgba(2,132,199,0.22)"/>' +
          '<line x1="82" y1="' + yCm(1.5).toFixed(1) + '" x2="178" y2="' + yCm(1.5).toFixed(1) + '" stroke="var(--fg)" stroke-width="1.3" stroke-dasharray="3 2"/>' +
          '<line x1="82" y1="' + yCm(cmFront).toFixed(1) + '" x2="178" y2="' + yCm(cmFront).toFixed(1) + '" stroke="#0284c7" stroke-width="1.8"/>' +
          '<ellipse cx="130" cy="' + yCm(1.5 + 3.2 * frac).toFixed(1) + '" rx="14" ry="3.2" fill="#65a30d"/>' +
          '<ellipse cx="130" cy="' + yCm(1.5 + 4.8 * frac).toFixed(1) + '" rx="15" ry="3.5" fill="#059669"/>' +
          '<ellipse cx="130" cy="' + yCm(cmSpot).toFixed(1) + '" rx="15" ry="3.8" fill="#ea580c"/>' +
          '<text x="130" y="226" font-size="9.4" font-weight="750" fill="#ea580c" text-anchor="middle">Cam: β-caroten (' + cmSpot.toFixed(2) + ' cm)</text>' +

          '<rect x="254" y="38" width="250" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="379" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Trừ độ cao vạch xuất phát 1.5 cm</text>' +
          '<text x="274" y="84" font-size="9.4" font-weight="750" fill="#0284c7">• Tiền tuyến dung môi: ' + cmFront.toFixed(1) + ' cm</text>' +
          '<text x="274" y="108" font-size="9.4" font-weight="750" fill="#ea580c">• Tâm vệt β-caroten: ' + cmSpot.toFixed(2) + ' cm</text>' +
          '<text x="274" y="132" font-size="9.4" font-weight="750" fill="var(--fg)">• Vạch chấm mẫu y₀: 1.5 cm</text>' +
          '<text x="274" y="158" font-size="9.4" font-weight="800" fill="#059669">• D_f = ' + (cmFront - 1.5).toFixed(1) + ' cm · D_s = ' + (cmSpot - 1.5).toFixed(2) + ' cm</text>' +
          '<text x="274" y="182" font-size="9.4" font-weight="750" fill="#dc2626">• Bẫy sai: lấy y_s ÷ y_f quên trừ 1.5</text>' +
          (st === 4
            ? '<rect x="314" y="206" width="130" height="20" rx="5" fill="#10b981"/>' +
              '<text x="379" y="220" font-size="9.5" font-weight="900" fill="#ffffff" text-anchor="middle">Rf = 0.95</text>'
            : '<text x="379" y="220" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Rf = (y_s − y₀) ÷ (y_f − y₀)</text>') +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt tiến độ xem các sắc tố lá tách thành 3–4 dải màu',
            'Bước 1: Đọc tọa độ từ mép dưới bản: y₀ = 1.5 cm, y_s = 11.0 cm, y_f = 11.5 cm',
            'Bước 2: Quãng đường dung môi thực đi từ vạch gốc: D_f = 11.5 − 1.5 = 10.0 cm',
            'Bước 3: Quãng đường β-caroten từ vạch gốc: D_s = 11.0 − 1.5 = 9.5 cm',
            'Bước 4: Hệ số lưu Rf = 9.5 ÷ 10.0 ⇔ Đáp số: Rf = 0.95 ★'
          ]);
        var readout = st < 4
          ? 'Ở <b>' + prog + '% hành trình</b>: dung môi ở <code>' + cmFront.toFixed(2) + ' cm</code>, vệt <code>β-caroten</code> ở <code>' + cmSpot.toFixed(2) + ' cm</code> (vạch xuất phát <code>1.50 cm</code>).'
          : '<b>Đáp số: Rf = 0.95</b> (<code>D_s = 11.0 − 1.5 = 9.5 cm</code>; <code>D_f = 11.5 − 1.5 = 10.0 cm</code>; <code>Rf = 9.5 ÷ 10.0 = 0.95</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 309-4: UV Spectrophotometric dsDNA Quantification at A260 */
  window.VARIANT_STAGE_CAPTIONS['309-4'] = {
    title: 'Định Lượng Quang Phổ Tử Ngoại A₂₆₀ Mẫu ADN Sợi Kép Pha Loãng 20 Lần',
    guide: 'Kéo thanh trượt hệ số pha loãng <b>DF (lần)</b> khi hút mẫu gốc ADN vào cuvet thạch anh để kiểm tra mối liên hệ <code>C_gốc = A₂₆₀ × 50 × DF</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt hệ số pha loãng <code>DF</code> để quan sát giá trị đọc <code>A₂₆₀</code> trong cuvet <code>1.0 cm</code> biến đổi tỉ lệ nghịch với độ pha loãng.',
      '👣 <b>Bước 1/4:</b> Khi pha loãng mẫu <code>dsDNA</code> gốc đúng <code>DF = 20</code> lần, máy quang phổ ghi nhận đỉnh hấp thụ bazơ nitơ <code>A₂₆₀ = 0.64</code>.',
      '🔎 <b>Bước 2/4:</b> Theo chuẩn quang học <code>A₂₆₀ = 1.0</code> ứng với <code>50 μg/mL</code> <code>dsDNA</code>, nồng độ ADN trong cuvet sau pha loãng là <code>C_đo = 0.64 × 50 = 32 μg/mL</code>.',
      '📐 <b>Bước 3/4:</b> Cảnh báo hai bẫy phổ biến: dừng nhầm ở <code>32 μg/mL</code> (quên nhân trả <code>DF = 20</code>) hoặc dùng nhầm hệ số <code>40</code> của ARN đơn mạch!',
      '🎯 <b>Bước 4/4:</b> Quy đổi ngược về ống mẫu ban đầu: <code>C_gốc = 32 × 20</code> ⇒ chốt nồng độ ADN sợi kép gốc là <b>640 μg/mL</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['309-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Phổ hấp thụ tử ngoại 260 nm định lượng nồng độ dsDNA gốc sau pha loãng 20 lần',
      sliderLabel: 'Hệ số pha loãng mẫu đo DF (lần):',
      min: 10, max: 50, step: 5, initVal: 40,
      formatVal: function (v) { return 'Pha loãng 1 : ' + v; },
      stagePreset: function (st) {
        if (st === 0) return { val: 40 };
        return { val: 20 };
      },
      render: function (st, df) {
        var a260 = 12.8 / df;
        var cCuvet = a260 * 50;
        var peakY = (186 - Math.min(1.15, a260) * 92).toFixed(1);
        var svg =
          svgTopBar('Ống Gốc dsDNA ⟶ Pha Loãng Cuvet', 'Phổ Hấp Thụ Đỉnh λ = 260 nm') +
          '<rect x="16" y="38" width="228" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="130" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Quy trình pha loãng 1 : ' + df + '</text>' +
          '<rect x="44" y="84" width="38" height="72" rx="10" fill="rgba(124,58,237,0.22)" stroke="#7c3aed" stroke-width="1.8"/>' +
          '<text x="63" y="124" font-size="9.4" font-weight="800" fill="#7c3aed" text-anchor="middle">Gốc</text>' +
          '<line x1="90" y1="120" x2="148" y2="120" stroke="#0284c7" stroke-width="2.2"/>' +
          '<text x="119" y="108" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">÷ ' + df + '</text>' +
          '<rect x="156" y="82" width="44" height="76" rx="4" fill="rgba(2,132,199,0.18)" stroke="#0284c7" stroke-width="1.8"/>' +
          '<text x="178" y="124" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Cuvet</text>' +
          '<text x="130" y="186" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">Đọc A₂₆₀ = ' + a260.toFixed(2) + '</text>' +
          '<text x="130" y="222" font-size="9.4" font-weight="750" fill="var(--muted)" text-anchor="middle">Chuẩn: 1.0 A₂₆₀ = 50 μg/mL dsDNA</text>' +

          '<rect x="254" y="38" width="250" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="379" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Đường phổ UV (230 – 300 nm)</text>' +
          '<line x1="288" y1="74" x2="288" y2="186" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<line x1="288" y1="186" x2="482" y2="186" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<path d="M294,168 Q336,180 356,' + peakY + ' Q382,' + peakY + ' 412,146 Q444,182 476,184" fill="none" stroke="#0284c7" stroke-width="2.4"/>' +
          '<line x1="369" y1="' + peakY + '" x2="369" y2="186" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="3 2"/>' +
          '<circle cx="369" cy="' + peakY + '" r="4.8" fill="#7c3aed"/>' +
          '<text x="282" y="92" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="end">1.0</text>' +
          '<text x="282" y="184" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">0.0</text>' +
          '<text x="304" y="203" font-size="9.4" font-weight="700" fill="var(--muted)">230</text>' +
          '<text x="369" y="203" font-size="9.4" font-weight="800" fill="#7c3aed" text-anchor="middle">260 nm</text>' +
          '<text x="476" y="203" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">300</text>' +
          (st === 4
            ? '<rect x="304" y="209" width="152" height="19" rx="5" fill="#10b981"/>' +
              '<text x="380" y="222.5" font-size="9.5" font-weight="900" fill="#ffffff" text-anchor="middle">C_gốc = 640 μg/mL</text>'
            : '<text x="380" y="223" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">C_cuvet = ' + cCuvet.toFixed(1) + ' μg/mL</text>') +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt DF kiểm nghiệm A₂₆₀ tỉ lệ nghịch với độ pha loãng',
            'Bước 1: Với DF = 20 lần, máy quang phổ đọc chính xác A₂₆₀ = 0.64',
            'Bước 2: Nồng độ dsDNA trong cuvet: C_đo = 0.64 × 50 = 32 μg/mL',
            'Bước 3: Nhân trả hệ số pha loãng DF = 20 (không dừng lại ở 32 μg/mL)',
            'Bước 4: C_gốc = 32 × 20 ⇔ Đáp số: Nồng độ gốc 640 μg/mL ★'
          ]);
        var readout = st < 4
          ? 'Khi pha loãng <b>DF = ' + df + ' lần</b>: <code>A₂₆₀ = ' + a260.toFixed(2) + '</code> ứng với nồng độ trong cuvet <code>C_đo = ' + cCuvet.toFixed(1) + ' μg/mL</code>.'
          : '<b>Đáp số: C_gốc = 640 μg/mL</b> (<code>C_đo = 0.64 × 50 = 32 μg/mL</code>; nhân <code>DF = 20</code> được <code>640 μg/mL</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 310: OPERON TRP, GIẢI TRÌNH TỰ SANGER ddATP, BISULFIT CpG & IN VẾT Igf2
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_310_trp_sanger'] = [
    '🖼️ <b>Bước 0/4:</b> Chuyển các chế độ điều hòa và kéo thanh trượt nồng độ <code>L-Tryptophan</code> để quan sát dòng phiên mã đi qua vùng chỉ huy <code>O</code> và vùng dẫn đầu <code>trpL</code>.',
    '👣 <b>Bước 1/4:</b> Chốt chặn 1 tại <code>O</code>: khi dư Tryptophan, phức hợp đồng ức chế <code>TrpR–Trp</code> khóa vùng chỉ huy <code>O</code>, hạ tần suất khởi đầu phiên mã xuống <code>70</code> lần.',
    '🔎 <b>Bước 2/4:</b> Chốt chặn 2 tại <code>trpL</code>: số ít ARN polymerase lọt qua <code>O</code> gặp ribôxôm trượt nhanh qua vùng <code>1</code>, ép tạo kẹp tóc kết thúc <code>3–4</code> làm giảm tiếp <code>8</code> lần.',
    '📐 <b>Bước 3/4:</b> Hai cơ chế kiểm soát mắc nối tiếp độc lập trên cùng dòng phiên mã nên xác suất lọt qua nhân nhau: <code>(1/70) × (1/8)</code> (tránh bẫy cộng <code>70 + 8 = 78</code>!).',
    '🎯 <b>Bước 4/4:</b> Ở chủng kiểu dại <code>trpR⁺ trpL⁺</code> khi dư thừa Tryptophan, tổng mức phiên mã operon <i>trp</i> giảm <code>70 × 8</code> ⇒ chốt đáp số <b>560 lần</b>!'
  ];

  window.VIZ_REGISTRY['bio_310_trp_sanger'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình điều hòa kép operon tryptophan bởi chất ức chế TrpR và phiên mã dở dang trpL',
      modes: ['Thiếu Trp (Mở)', 'Chỉ TrpR (70×)', 'Chỉ trpL (8×)', 'Kiểu dại Dư Trp'],
      initMode: 0,
      sliderLabel: 'Mức bão hòa L-Tryptophan nội bào (%):',
      min: 0, max: 100, step: 10, initVal: 20,
      formatVal: function (v) { return v + '% bão hòa'; },
      stagePreset: function (st) {
        if (st === 0) return { val: 20, mode: 0 };
        if (st === 1) return { val: 100, mode: 1 };
        if (st === 2) return { val: 100, mode: 2 };
        if (st === 3) return { val: 90, mode: 3 };
        return { val: 100, mode: 3 };
      },
      render: function (st, trp, mode) {
        var g1 = (mode === 1 || mode === 3) ? 70 : 1;
        var g2 = (mode === 2 || mode === 3) ? 8 : 1;
        var foldTxt = (st < 4 && mode === 3) ? '70 × 8' : String(g1 * g2);
        var lockO = g1 > 1;
        var lockL = g2 > 1;
        var svg =
          svgTopBar('Cấu Trúc Operon trp: P – O – trpL – trpE..A', 'Hai Cổng Lọc Nối Tiếp') +
          '<rect x="16" y="38" width="228" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="130" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Bản đồ ADN &amp; kẹp tóc mARN trpL</text>' +
          '<rect x="26" y="86" width="34" height="22" rx="4" fill="rgba(2,132,199,0.20)" stroke="#0284c7" stroke-width="1.5"/>' +
          '<rect x="64" y="86" width="38" height="22" rx="4" fill="' + (lockO ? 'rgba(220,38,38,0.25)' : 'rgba(16,185,129,0.18)') + '" stroke="' + (lockO ? '#dc2626' : '#059669') + '" stroke-width="1.6"/>' +
          '<rect x="106" y="86" width="50" height="22" rx="4" fill="' + (lockL ? 'rgba(217,119,6,0.25)' : 'rgba(16,185,129,0.18)') + '" stroke="' + (lockL ? '#d97706' : '#059669') + '" stroke-width="1.6"/>' +
          '<rect x="160" y="86" width="72" height="22" rx="4" fill="rgba(124,58,237,0.18)" stroke="#7c3aed" stroke-width="1.5"/>' +
          '<text x="43" y="101" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">P</text>' +
          '<text x="83" y="101" font-size="9.4" font-weight="800" fill="' + (lockO ? '#dc2626' : '#059669') + '" text-anchor="middle">O</text>' +
          '<text x="131" y="101" font-size="9.4" font-weight="800" fill="' + (lockL ? '#d97706' : '#059669') + '" text-anchor="middle">trpL</text>' +
          '<text x="196" y="101" font-size="9.4" font-weight="800" fill="#7c3aed" text-anchor="middle">trpE..A</text>' +
          '<path d="M118,164 L118,136 Q131,122 144,136 L144,164" fill="none" stroke="' + (lockL ? '#dc2626' : '#059669') + '" stroke-width="2.4"/>' +
          '<text x="130" y="186" font-size="9.4" font-weight="800" fill="' + (lockL ? '#dc2626' : '#059669') + '" text-anchor="middle">' + (lockL ? 'Kẹp tóc 3–4 (Dừng sớm 8×)' : 'Kẹp tóc 2–3 (Phiên mã tiếp)') + '</text>' +
          '<text x="130" y="222" font-size="9.4" font-weight="750" fill="' + (lockO ? '#dc2626' : '#0284c7') + '" text-anchor="middle">' + (lockO ? 'TrpR–Trp khóa vùng O (70×)' : 'Vùng O mở (TrpR bất hoạt)') + '</text>' +

          '<rect x="254" y="38" width="250" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="379" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Tầng suy giảm dòng phiên mã</text>' +
          '<rect x="276" y="76" width="206" height="24" rx="5" fill="rgba(2,132,199,0.16)" stroke="#0284c7" stroke-width="1.4"/>' +
          '<text x="379" y="92" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Cổng 1 (TrpR tại O): Giảm ' + g1 + ' lần</text>' +
          '<rect x="276" y="114" width="206" height="24" rx="5" fill="rgba(217,119,6,0.16)" stroke="#d97706" stroke-width="1.4"/>' +
          '<text x="379" y="130" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">Cổng 2 (Attenuation trpL): Giảm ' + g2 + ' lần</text>' +
          '<text x="379" y="164" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Quy tắc nối tiếp: Hệ số = Cổng 1 × Cổng 2</text>' +
          '<text x="379" y="186" font-size="9.4" font-weight="750" fill="#dc2626" text-anchor="middle">Bẫy sai: Cộng đại số 70 + 8 = 78 lần</text>' +
          (st === 4
            ? '<rect x="304" y="206" width="150" height="20" rx="5" fill="#10b981"/>' +
              '<text x="379" y="220" font-size="9.5" font-weight="900" fill="#ffffff" text-anchor="middle">Giảm 560 lần</text>'
            : '<text x="379" y="220" font-size="9.5" font-weight="800" fill="#7c3aed" text-anchor="middle">Mức giảm hiện tại: ' + foldTxt + ' lần</text>') +
          svgStageBanner(st, [
            'Bước 0: Chọn chế độ điều hòa để thử riêng từng cổng O và vùng dẫn đầu trpL',
            'Bước 1: Phức hợp TrpR–Trp khóa vùng chỉ huy O làm giảm phiên mã 70 lần',
            'Bước 2: Kẹp tóc kết thúc 3–4 tại vùng trpL chặn giảm thêm 8 lần nữa',
            'Bước 3: Hai chốt kiểm soát nối tiếp nhân hệ số ức chế (không cộng 70 + 8)',
            'Bước 4: Tổng mức giảm = 70 × 8 ⇔ Đáp số: Giảm 560 lần ★'
          ]);
        var readout = st < 4
          ? 'Chế độ đang chọn: cổng <code>O</code> giảm <code>' + g1 + '×</code>, vùng <code>trpL</code> giảm <code>' + g2 + '×</code> (bão hòa Trp <code>' + trp + '%</code>).'
          : '<b>Đáp số: 560 lần</b> (phối hợp nhân hai cổng nối tiếp: <code>70 × 8 = 560 lần</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 310-2: Sanger Sequencing ddATP Chain Termination Probability */
  window.VARIANT_STAGE_CAPTIONS['310-2'] = {
    title: 'Giải Trình Tự ADN Sanger ddATP ([ddATP]:[dATP] = 1:9) & Đỉnh Dừng Vị Trí T₃',
    guide: 'Kéo thanh trượt tỉ lệ phần trăm <b>ddATP (%)</b> trong kho nuclêôtit A để quan sát phân bố xác suất dừng mạch hình học <code>P(k) = (1 − p)^(k−1) × p</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt phần trăm <code>ddATP</code> để xem cường độ các đỉnh điện di mao quản thay đổi giữa các đoạn ngắn và đoạn dài trên khuôn.',
      '👣 <b>Bước 1/4:</b> Từ tỉ lệ mol <code>[ddATP] : [dATP] = 1 : 9</code>, xác suất gắn <code>ddATP</code> tại mỗi khuôn <code>T</code> là <code>p = 1 ÷ (1 + 9) = 0.10</code> (tránh bẫy <code>1/9</code>!).',
      '🔎 <b>Bước 2/4:</b> Để mạch mới vượt qua hai vị trí khuôn <code>T₁</code> và <code>T₂</code> đầu tiên, polymerase phải gắn <code>dATP</code> hai lần liên tiếp: <code>0.90 × 0.90 = 0.81</code>.',
      '📐 <b>Bước 3/4:</b> Đúng tại vị trí khuôn <code>T₃</code> thứ ba, mạch mới gắn <code>ddATP</code> (thiếu nhóm <code>3\'-OH</code>) để kết thúc kéo dài với xác suất <code>p = 0.10</code>.',
      '🎯 <b>Bước 4/4:</b> Nhân ba biến cố độc lập nối tiếp <code>P(T₃) = 0.90 × 0.90 × 0.10 = 0.081</code> ⇒ chốt xác suất dừng tại <code>T₃</code> là <b>8.1%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['310-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Phổ điện di mao quản Sanger và phân bố hình học dừng mạch ddATP tại khuôn T thứ 3',
      sliderLabel: 'Tỉ lệ ddATP trong tổng kho nuclêôtit loại A (%):',
      min: 5, max: 30, step: 5, initVal: 20,
      formatVal: function (v) { return 'p = ' + v + '% ddATP'; },
      stagePreset: function (st) {
        if (st === 0) return { val: 20 };
        return { val: 10 };
      },
      render: function (st, pPct) {
        var p = pPct / 100;
        var q = 1 - p;
        var p3 = q * q * p * 100;
        var bars = [1, 2, 3, 4].map(function (k) {
          var pk = Math.pow(q, k - 1) * p * 100;
          var bh = Math.min(102, pk * 3.8);
          var bx = 288 + (k - 1) * 48;
          var col = k === 3 ? '#059669' : '#0284c7';
          return (
            '<rect x="' + bx + '" y="' + (182 - bh).toFixed(1) + '" width="28" height="' + bh.toFixed(1) + '" rx="4" fill="' + (k === 3 ? 'rgba(16,185,129,0.34)' : 'rgba(2,132,199,0.22)') + '" stroke="' + col + '" stroke-width="1.6"/>' +
            '<text x="' + (bx + 14) + '" y="200" font-size="9.4" font-weight="800" fill="' + col + '" text-anchor="middle">T' + k + '</text>'
          );
        }).join('');
        var svg =
          svgTopBar('Mạch Khuôn 3\'..T₁..T₂..T₃..5\'', 'Phổ Đỉnh Dừng Sanger P(T_k)') +
          '<rect x="16" y="38" width="228" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="130" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Hành trình dừng đúng tại T₃</text>' +
          '<rect x="34" y="84" width="54" height="26" rx="5" fill="rgba(2,132,199,0.18)" stroke="#0284c7" stroke-width="1.5"/>' +
          '<rect x="102" y="84" width="54" height="26" rx="5" fill="rgba(2,132,199,0.18)" stroke="#0284c7" stroke-width="1.5"/>' +
          '<rect x="170" y="84" width="58" height="26" rx="5" fill="rgba(220,38,38,0.20)" stroke="#dc2626" stroke-width="1.8"/>' +
          '<text x="61" y="101" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">T₁: dA</text>' +
          '<text x="129" y="101" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">T₂: dA</text>' +
          '<text x="199" y="101" font-size="9.4" font-weight="800" fill="#dc2626" text-anchor="middle">T₃: ddA</text>' +
          '<text x="130" y="138" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Xác suất đi tiếp 1 − p = ' + q.toFixed(2) + '</text>' +
          '<text x="130" y="162" font-size="9.4" font-weight="750" fill="#dc2626" text-anchor="middle">Xác suất kết thúc p = ' + p.toFixed(2) + '</text>' +
          '<text x="130" y="192" font-size="9.5" font-weight="800" fill="#059669" text-anchor="middle">' + (st < 4 && pPct === 10 ? 'P(T₃) = (0.90)² × 0.10' : ('P(T₃) = ' + p3.toFixed(2) + '%')) + '</text>' +
          '<text x="130" y="222" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="middle">ddATP thiếu 3\'-OH chặn kéo dài</text>' +

          '<rect x="254" y="38" width="250" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="379" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Phân bố đỉnh đoạn dừng T₁..T₄</text>' +
          '<line x1="276" y1="182" x2="484" y2="182" stroke="var(--fg)" stroke-width="1.3"/>' +
          bars +
          (st === 4
            ? '<rect x="312" y="208" width="134" height="19" rx="5" fill="#10b981"/>' +
              '<text x="379" y="221.5" font-size="9.5" font-weight="900" fill="#ffffff" text-anchor="middle">P(T₃) = 8.1%</text>'
            : '<text x="379" y="222" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">P(T_k) = (1 − p)^(k−1) × p</text>') +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt p (%) quan sát tỉ trọng các băng dừng mạch T₁..T₄',
            'Bước 1: Tỉ lệ [ddATP]:[dATP] = 1:9 cho p = 1 ÷ 10 = 0.10 và 1 − p = 0.90',
            'Bước 2: Vượt qua T₁ và T₂ cần gắn 2 dATP liên tiếp: 0.90 × 0.90 = 0.81',
            'Bước 3: Gắn ddATP đúng tại T₃ nhân thêm p = 0.10 để dừng kéo dài mạch',
            'Bước 4: P(T₃) = 0.81 × 0.10 = 0.081 ⇔ Đáp số: Xác suất 8.1% ★'
          ]);
        var readout = st < 4
          ? 'Với <b>p = ' + pPct + '% ddATP</b> (<code>1 − p = ' + (100 - pPct) + '% dATP</code>): mạch cần gắn <code>2</code> lần <code>dATP</code> rồi gắn <code>1</code> lần <code>ddATP</code> tại <code>T₃</code>.'
          : '<b>Đáp số: 8.1%</b> (<code>p = 1/10 = 0.10</code>; <code>P(T₃) = 0.90² × 0.10 = 0.081 = 8.1%</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 310-3: Bisulfite Sequencing CpG Conversion X to U to T */
  window.VARIANT_STAGE_CAPTIONS['310-3'] = {
    title: 'Giải Trình Tự Bisulfit Đảo CpG: Bảo Toàn 5-mX & Chuyển Đổi X ⟶ U ⟶ T',
    guide: 'Kéo thanh trượt số vị trí <b>5-mX đã methyl hóa</b> (trong tổng <code>18 X</code>, cùng <code>15 T</code> gốc) để theo dõi số <code>X</code> không methyl hóa biến thành <code>T</code> sau PCR.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt số gốc <code>5-mX</code> mang nhóm methyl bảo vệ để quan sát số gốc <code>X</code> trần bị natri bisulfit khử amin thành <code>U</code> rồi thành <code>T</code>.',
      '👣 <b>Bước 1/4:</b> Trên mạch đơn ADN gốc dài <code>60</code> nu có sẵn <code>15 T</code>, cùng <code>18 X</code> gồm <code>6</code> vị trí <code>5-mX</code> đã methyl hóa và <code>12</code> vị trí <code>X</code> không methyl hóa.',
      '🔎 <b>Bước 2/4:</b> Xử lý natri bisulfit hoàn toàn biến cả <code>12</code> vị trí <code>X</code> không methyl hóa thành uracil <code>U</code>, nhưng giữ nguyên <code>6</code> vị trí <code>5-mX</code> là <code>X</code>.',
      '📐 <b>Bước 3/4:</b> Qua phản ứng PCR, ADN polymerase đọc mọi vị trí <code>U</code> như <code>T</code> nên mạch đơn cùng chiều sinh thêm đúng <code>12</code> nuclêôtit <code>T</code> mới.',
      '🎯 <b>Bước 4/4:</b> Cộng số <code>T</code> gốc với số <code>T</code> chuyển từ <code>X</code> không methyl hóa: <code>15 + 12</code> ⇒ chốt tổng cộng <b>27 nuclêôtit</b> loại <code>T</code>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['310-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Sơ đồ biến đổi hóa học bisulfit-PCR phân biệt 5-methylcytosine với cytosine thường',
      sliderLabel: 'Số vị trí 5-mX đã methyl hóa (trong tổng 18 X):',
      min: 0, max: 18, step: 2, initVal: 10,
      formatVal: function (v) { return v + ' gốc 5-mX (' + (18 - v) + ' X trần)'; },
      stagePreset: function (st) {
        if (st === 0) return { val: 10 };
        return { val: 6 };
      },
      render: function (st, mX) {
        var unmethX = 18 - mX;
        var totalT = 15 + unmethX;
        var svg =
          svgTopBar('Mạch Đơn 60 Nu (12A · 15T · 18X · 15G)', 'Sau Bisulfit + Khuếch Đại PCR') +
          '<rect x="16" y="38" width="228" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="130" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Số phận 18 vị trí X khi xử lý</text>' +
          '<rect x="30" y="76" width="200" height="34" rx="6" fill="rgba(124,58,237,0.16)" stroke="#7c3aed" stroke-width="1.5"/>' +
          '<text x="130" y="97" font-size="9.4" font-weight="800" fill="#7c3aed" text-anchor="middle">' + mX + ' vị trí 5-mX (+CH₃) ⟶ Giữ là X</text>' +
          '<rect x="30" y="124" width="200" height="34" rx="6" fill="rgba(217,119,6,0.18)" stroke="#d97706" stroke-width="1.5"/>' +
          '<text x="130" y="145" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">' + unmethX + ' vị trí X trần ⟶ ' + unmethX + ' U ⟶ +' + unmethX + ' T</text>' +
          '<text x="130" y="186" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Số T ban đầu trên mạch: 15 T</text>' +
          '<text x="130" y="222" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="middle">12 A và 15 G giữ nguyên không đổi</text>' +

          '<rect x="254" y="38" width="250" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="379" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Kiểm kê thành phần sau PCR (60 nu)</text>' +
          '<text x="276" y="84" font-size="9.4" font-weight="750" fill="var(--fg)">• Adenin (A): 12 nuclêôtit</text>' +
          '<text x="276" y="108" font-size="9.4" font-weight="750" fill="var(--fg)">• Guanin (G): 15 nuclêôtit</text>' +
          '<text x="276" y="132" font-size="9.4" font-weight="800" fill="#7c3aed">• Xitôzin còn lại (từ 5-mX): ' + mX + ' nu</text>' +
          '<text x="276" y="156" font-size="9.4" font-weight="800" fill="#059669">• Timin tổng = 15 T gốc + ' + unmethX + ' T mới</text>' +
          '<text x="276" y="180" font-size="9.4" font-weight="750" fill="#dc2626">• Bẫy sai: cộng cả 5-mX thành 33 T</text>' +
          (st === 4
            ? '<rect x="296" y="206" width="166" height="20" rx="5" fill="#10b981"/>' +
              '<text x="379" y="220" font-size="9.5" font-weight="900" fill="#ffffff" text-anchor="middle">T = 27 nuclêôtit</text>'
            : '<text x="379" y="220" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">' + (st < 4 && mX === 6 ? 'T_sau = 15 + (18 − 6)' : ('Tổng T hiện tại: ' + totalT + ' nuclêôtit')) + '</text>') +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt số vị trí 5-mX để phân biệt X bảo toàn và X bị khử amin',
            'Bước 1: Mạch gốc 60 nu có 15 T gốc, 6 vị trí 5-mX và 12 vị trí X không methyl',
            'Bước 2: Bisulfit biến toàn bộ 12 X không methyl thành 12 U (giữ nguyên 6 5-mX)',
            'Bước 3: Sau PCR, 12 vị trí U được chép thành 12 nuclêôtit T trên mạch cùng chiều',
            'Bước 4: Tổng T = 15 + 12 ⇔ Đáp số: 27 nuclêôtit loại T ★'
          ]);
        var readout = st < 4
          ? 'Với <b>' + mX + ' vị trí 5-mX</b> được bảo vệ: có <code>' + unmethX + '</code> vị trí <code>X</code> không methyl hóa chuyển thành <code>U ⟶ T</code> cộng vào <code>15 T</code> gốc.'
          : '<b>Đáp số: 27 nuclêôtit</b> (<code>15 T</code> ban đầu + <code>12 T</code> biến đổi từ <code>12 X</code> không methyl hóa = <code>27 nuclêôtit</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 310-4: Maternal Genomic Imprinting of Mouse Igf2 (male Aa x female Aa) */
  window.VARIANT_STAGE_CAPTIONS['310-4'] = {
    title: 'In Vết Hệ Gen Mẹ Tại Lôcut Igf2 Ở Chuột (Phép Lai ♂ Aa × ♀ Aa)',
    guide: 'Dùng thanh trượt soi từng ô <b>1..4</b> của bảng Punnett để đối chiếu alen hoạt động từ bố với alen bị khóa methyl hóa từ mẹ (<code>A*</code>, <code>a*</code>).',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt soi từng ô tổ hợp giao tử trong phép lai <code>♂ Aa × ♀ Aa</code> trước khi bật dấu khóa in vết di truyền biểu sinh.',
      '👣 <b>Bước 1/4:</b> Gen <i>Igf2</i> bị in vết hệ gen mẹ: mọi alen truyền qua trứng mẹ (<code>A*_mẹ, a*_mẹ</code>) đều bị bất hoạt phiên mã, chỉ alen truyền từ tinh trùng bố mới biểu hiện.',
      '🔎 <b>Bước 2/4:</b> Hai tổ hợp nhận tinh trùng <code>A_bố</code> (<code>A_bố A*_mẹ</code> và <code>A_bố a*_mẹ</code>) đều tổng hợp yếu tố tăng trưởng bình thường ⇒ chuột kích thước chuẩn.',
      '📐 <b>Bước 3/4:</b> Tổ hợp <code>a_bố A*_mẹ</code> dù có mặt alen trội <code>A</code> từ mẹ nhưng alen này bị tắt hoàn toàn nên vẫn biểu hiện kiểu hình chuột còi cọc (khác tỉ lệ <code>75%</code> Mendel!).',
      '🎯 <b>Bước 4/4:</b> Tổng hợp <code>4</code> ô đồng xác suất ở <code>F₁</code>: có đúng <code>2/4</code> tổ hợp cho chuột kích thước chuẩn ⇒ chốt đáp số <b>50%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['310-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Bảng Punnett in vết hệ gen mẹ tại gen Igf2 chuột phép lai đực Aa nhân cái Aa',
      sliderLabel: 'Ô tổ hợp Punnett F₁ đang kiểm tra (1 – 4):',
      min: 1, max: 4, step: 1, initVal: 1,
      formatVal: function (v) { return 'Ô số ' + v + ' / 4'; },
      stagePreset: function (st) {
        if (st === 0) return { val: 1 };
        return { val: st };
      },
      render: function (st, cellIdx) {
        var cells = [
          { x: 306, y: 92, g: 'A_bố A*_mẹ', std: true },
          { x: 396, y: 92, g: 'A_bố a*_mẹ', std: true },
          { x: 306, y: 144, g: 'a_bố A*_mẹ', std: false },
          { x: 396, y: 144, g: 'a_bố a*_mẹ', std: false }
        ];
        var idx0 = Math.max(0, Math.min(3, Math.round(cellIdx) - 1));
        var cur = cells[idx0];
        var gridSvg = cells.map(function (c, i) {
          var active = (i + 1) === cellIdx;
          var showPheno = st > 0;
          var fill = !showPheno ? 'rgba(2,132,199,0.12)' : (c.std ? 'rgba(16,185,129,0.24)' : 'rgba(217,119,6,0.20)');
          var strk = active ? '#7c3aed' : (!showPheno ? '#0284c7' : (c.std ? '#059669' : '#d97706'));
          return (
            '<rect x="' + c.x + '" y="' + c.y + '" width="84" height="44" rx="6" fill="' + fill + '" stroke="' + strk + '" stroke-width="' + (active ? '2.4' : '1.4') + '"/>' +
            '<text x="' + (c.x + 42) + '" y="' + (c.y + 26) + '" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">' + c.g + '</text>'
          );
        }).join('');
        var svg =
          svgTopBar('Cơ Chế In Vết Mẹ Lôcut Igf2 Chuột', 'Bảng Punnett ♂ Aa × ♀ Aa') +
          '<rect x="16" y="38" width="228" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="130" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Biểu hiện theo nguồn gốc bố mẹ</text>' +
          '<rect x="30" y="78" width="200" height="36" rx="6" fill="rgba(16,185,129,0.18)" stroke="#059669" stroke-width="1.6"/>' +
          '<text x="130" y="100" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">NST từ Bố (♂): Igf2 BẬT (ON)</text>' +
          '<rect x="30" y="128" width="200" height="36" rx="6" fill="rgba(220,38,38,0.16)" stroke="#dc2626" stroke-width="1.6"/>' +
          '<text x="130" y="150" font-size="9.4" font-weight="800" fill="#dc2626" text-anchor="middle">NST từ Mẹ (♀): In vết TẮT (A*, a*)</text>' +
          '<text x="130" y="192" font-size="9.4" font-weight="800" fill="#7c3aed" text-anchor="middle">Đang soi Ô ' + cellIdx + ': ' + cur.g + '</text>' +
          '<text x="130" y="222" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">' + (st === 0 ? 'Chỉ alen từ bố quyết định kích thước' : (cur.std ? 'Kiểu hình: Chuột kích thước chuẩn' : 'Kiểu hình: Chuột còi cọc')) + '</text>' +

          '<rect x="254" y="38" width="250" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="379" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">♂ (A_bố, a_bố) × ♀ (A*_mẹ, a*_mẹ)</text>' +
          '<text x="348" y="80" font-size="9.4" font-weight="800" fill="#dc2626" text-anchor="middle">♀ A*_mẹ</text>' +
          '<text x="438" y="80" font-size="9.4" font-weight="800" fill="#dc2626" text-anchor="middle">♀ a*_mẹ</text>' +
          '<text x="284" y="118" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">♂ A</text>' +
          '<text x="284" y="170" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">♂ a</text>' +
          gridSvg +
          (st === 4
            ? '<rect x="302" y="206" width="156" height="20" rx="5" fill="#10b981"/>' +
              '<text x="380" y="220" font-size="9.5" font-weight="900" fill="#ffffff" text-anchor="middle">Chuột chuẩn = 50%</text>'
            : '<text x="380" y="220" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">A* từ mẹ bị khóa không cứu được a_bố</text>') +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt soi từng ô trong 4 tổ hợp giao tử F₁ của ♂ Aa × ♀ Aa',
            'Bước 1: Alen từ mẹ (A*, a*) bị in vết tắt, chỉ alen từ bố quyết định kiểu hình',
            'Bước 2: Hai ô nhận A_bố (A_bố A*_mẹ và A_bố a*_mẹ) đều cho chuột chuẩn',
            'Bước 3: Ô a_bố A*_mẹ vẫn còi cọc vì A*_mẹ bất hoạt (khác 75% của Mendel)',
            'Bước 4: Có 2/4 tổ hợp kích thước chuẩn ⇔ Đáp số: Tỉ lệ 50% ★'
          ]);
        var readout = st < 4
          ? 'Đang soi <b>Ô ' + cellIdx + ' (' + cur.g + ')</b>: alen <code>' + (cellIdx < 3 ? 'A_bố' : 'a_bố') + '</code> hoạt động, còn alen nhận từ mẹ bị khóa in vết biểu sinh.'
          : '<b>Đáp số: 50%</b> (<code>2/4 = 50%</code> đời con <code>F₁</code> nhận alen <code>A</code> hoạt động từ bố đạt kích thước chuẩn).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 311: ĐIỆN THẾ NERNST, ĐỈNH GHK, CỘNG GỘP EPSP–IPSP & CO CƠ SARCOMERE
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_311_nernst_sarcomere'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt nồng độ kali ngoại bào <code>[K⁺]_out</code> để quan sát gradien hóa học qua kênh rò <code>K⁺</code> và sự dịch chuyển kim vôn kế màng tế bào.',
    '👣 <b>Bước 1/4:</b> Ở <code>37 °C</code> (hệ số Nernst <code>61.5 mV</code>) và nội bào <code>[K⁺]_in = 140 mM</code>, nồng độ ngoại bào sinh lý thấp giữ điện thế cân bằng âm sâu quanh <code>−89 mV</code>.',
    '🔎 <b>Bước 2/4:</b> Khi tăng kali máu cấp làm <code>[K⁺]_out</code> dâng cao, lực đẩy khuếch tán <code>K⁺</code> ra ngoài yếu đi khiến màng nơron và cơ tim bị khử cực nguy hiểm.',
    '📐 <b>Bước 3/4:</b> Tại <code>[K⁺]_out = 14.0 mM</code>, tỉ số <code>[K⁺]_out ÷ [K⁺]_in = 14.0 ÷ 140 = 0.10</code> ⇒ <code>log₁₀(0.10) = −1</code> (cảnh báo bẫy quên dấu âm của điện thế nội bào!).',
    '🎯 <b>Bước 4/4:</b> Thay vào phương trình Nernst <code>E_K = 61.5 × (−1)</code> ⇒ chốt điện thế cân bằng của ion kali là <b>E_K = −61.5 mV</b>!'
  ];

  window.VIZ_REGISTRY['bio_311_nernst_sarcomere'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Kênh rò Kali qua màng sinh chất và đồ thị phương trình Nernst theo nồng độ Kali ngoại bào',
      sliderLabel: 'Nồng độ Kali ngoại bào [K⁺]_out (mM):',
      min: 3.5, max: 20.0, step: 0.5, initVal: 5.0,
      formatVal: function (v) { return v.toFixed(1) + ' mM'; },
      stagePreset: function (st) {
        if (st === 0) return { val: 5.0 };
        if (st === 1) return { val: 4.0 };
        if (st === 2) return { val: 10.0 };
        return { val: 14.0 };
      },
      render: function (st, kOut) {
        var ek = 61.5 * (Math.log(kOut / 140) / Math.LN10);
        var xOf = function (k) { return 288 + ((k - 3.5) / 16.5) * 188; };
        var yOf = function (mv) { return 82 + ((-45 - mv) / 60) * 104; };
        var pts = [];
        for (var i = 0; i < 18; i++) {
          var kv = 3.5 + i * 0.97;
          var ev = 61.5 * (Math.log(kv / 140) / Math.LN10);
          pts.push(xOf(kv).toFixed(1) + ',' + yOf(ev).toFixed(1));
        }
        var svg =
          svgTopBar('Màng Sinh Chất ([K⁺]_in = 140 mM, 37 °C)', 'Đường Khử Cực Nernst E_K') +
          '<rect x="16" y="38" width="228" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="130" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Cân bằng điện – hóa kênh K⁺</text>' +
          '<text x="130" y="80" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Ngoại bào: [K⁺]_out = ' + kOut.toFixed(1) + ' mM</text>' +
          '<rect x="34" y="108" width="76" height="22" rx="4" fill="rgba(217,119,6,0.25)" stroke="#d97706" stroke-width="1.4"/>' +
          '<rect x="150" y="108" width="76" height="22" rx="4" fill="rgba(217,119,6,0.25)" stroke="#d97706" stroke-width="1.4"/>' +
          '<rect x="114" y="100" width="32" height="38" rx="6" fill="rgba(124,58,237,0.24)" stroke="#7c3aed" stroke-width="1.8"/>' +
          '<text x="130" y="123" font-size="9.4" font-weight="800" fill="#7c3aed" text-anchor="middle">K⁺</text>' +
          '<text x="130" y="160" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">Nội bào: [K⁺]_in = 140 mM</text>' +
          '<text x="130" y="192" font-size="9.5" font-weight="800" fill="#dc2626" text-anchor="middle">' + (st < 4 && Math.abs(kOut - 14) < 0.01 ? 'Tỉ số 14 ÷ 140 = 0.10' : ('Vôn kế E_K = ' + ek.toFixed(1) + ' mV')) + '</text>' +
          '<text x="130" y="222" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="middle">K⁺ đi ra để lại điện tích âm nội bào</text>' +

          '<rect x="254" y="38" width="250" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="379" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">E_K theo [K⁺]_out (mV)</text>' +
          '<line x1="288" y1="74" x2="288" y2="188" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<line x1="288" y1="188" x2="482" y2="188" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#0284c7" stroke-width="2.4"/>' +
          '<circle cx="' + xOf(kOut).toFixed(1) + '" cy="' + yOf(ek).toFixed(1) + '" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.4"/>' +
          '<text x="282" y="88" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">−45</text>' +
          '<text x="282" y="185" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">−105</text>' +
          '<text x="292" y="204" font-size="9.4" font-weight="700" fill="var(--muted)">3.5</text>' +
          '<text x="' + xOf(14.0).toFixed(1) + '" y="204" font-size="9.4" font-weight="800" fill="#dc2626" text-anchor="middle">14 mM</text>' +
          '<text x="478" y="204" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">20</text>' +
          (st === 4
            ? '<rect x="304" y="209" width="152" height="19" rx="5" fill="#10b981"/>' +
              '<text x="380" y="222.5" font-size="9.5" font-weight="900" fill="#ffffff" text-anchor="middle">E_K = −61.5 mV</text>'
            : '<text x="380" y="223" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">log₁₀([K⁺]_out ÷ [K⁺]_in)</text>') +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt [K⁺]_out quan sát màng khử cực khi tăng kali ngoại bào',
            'Bước 1: Ở 37 °C hệ số Nernst bằng 61.5 mV với [K⁺]_in = 140 mM nội bào',
            'Bước 2: Tăng [K⁺]_out làm thu hẹp chênh lệch nồng độ, E_K bớt âm hơn',
            'Bước 3: Tại [K⁺]_out = 14.0 mM, tỉ số 14 ÷ 140 = 0.10 cho log₁₀(0.10) = −1',
            'Bước 4: E_K = 61.5 × (−1) ⇔ Đáp số: E_K = −61.5 mV (-61.5 mV) ★'
          ]);
        var readout = st < 4
          ? 'Tại <b>[K⁺]_out = ' + kOut.toFixed(1) + ' mM</b> và <code>[K⁺]_in = 140 mM</code>: tỉ số ngoại/nội bào bằng <code>' + (kOut / 140).toFixed(3) + '</code>.'
          : '<b>Đáp số: E_K = −61.5 mV</b> (<code>-61.5 mV</code>; <code>61.5 × log₁₀(14.0 ÷ 140) = −61.5 mV</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 311-2: Goldman-Hodgkin-Katz Peak Action Potential V_m */
  window.VARIANT_STAGE_CAPTIONS['311-2'] = {
    title: 'Phương Trình Goldman–Hodgkin–Katz (GHK) Tại Đỉnh Điện Thế Hoạt Động',
    guide: 'Kéo thanh trượt tỉ số độ thấm <b>P_Na / P_K</b> khi kênh <code>Na⁺</code> mở ồ ạt để xem điện thế màng <code>V_m</code> đảo cực từ âm sang đỉnh dương.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt tỉ số độ thấm tương đối <code>P_Na ÷ P_K</code> để quan sát dòng <code>Na⁺</code> ùa vào đảo chiều điện thế màng sợi trục nơron.',
      '👣 <b>Bước 1/4:</b> Ở <code>37 °C</code> (hệ số <code>61.5 mV</code>, bỏ qua <code>Cl⁻</code>), phương trình <code>GHK</code> lấy logarit tỉ số tổng nồng độ ngoại bào trên nội bào có nhân trọng số độ thấm.',
      '🔎 <b>Bước 2/4:</b> Tại đỉnh xung với <code>P_Na : P_K = 15 : 1</code>, tử số ngoại bào bằng <code>1 × [K⁺]_out + 15 × [Na⁺]_out = 5 + 15 × 143 = 2150</code>.',
      '📐 <b>Bước 3/4:</b> Mẫu số nội bào bằng <code>1 × [K⁺]_in + 15 × [Na⁺]_in = 140 + 15 × 5 = 215</code> ⇒ tỉ số tử trên mẫu đúng bằng <code>2150 ÷ 215 = 10</code>!',
      '🎯 <b>Bước 4/4:</b> Lấy <code>log₁₀(10) = +1</code> nhân với hệ số nhiệt động ở <code>37 °C</code> ⇒ chốt điện thế đỉnh hoạt động <b>V_m = 61.5 mV</b> (<code>+61.5 mV</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['311-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình mở kênh Natri điện thế đỉnh hoạt động theo phương trình Goldman-Hodgkin-Katz',
      sliderLabel: 'Tỉ số độ thấm tương đối P_Na ÷ P_K:',
      min: 1, max: 20, step: 1, initVal: 5,
      formatVal: function (v) { return v + ' : 1'; },
      stagePreset: function (st) {
        if (st === 0) return { val: 5 };
        if (st === 1) return { val: 1 };
        return { val: 15 };
      },
      render: function (st, ratio) {
        var num = 5 + ratio * 143;
        var den = 140 + ratio * 5;
        var vm = 61.5 * (Math.log(num / den) / Math.LN10);
        var xOf = function (r) { return 288 + ((r - 1) / 19) * 188; };
        var yOf = function (v) { return 184 - ((v + 5) / 75) * 106; };
        var pts = [];
        for (var r = 1; r < 21; r++) {
          var vr = 61.5 * (Math.log((5 + r * 143) / (140 + r * 5)) / Math.LN10);
          pts.push(xOf(r).toFixed(1) + ',' + yOf(vr).toFixed(1));
        }
        var svg =
          svgTopBar('Kênh Na⁺ Mở Ồ Ạt Đỉnh Xung (37 °C)', 'Đường Đảo Cực Đỉnh GHK V_m') +
          '<rect x="16" y="38" width="228" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="130" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Cân trọng số GHK (P_Na:P_K = ' + ratio + ':1)</text>' +
          '<rect x="28" y="78" width="204" height="36" rx="6" fill="rgba(2,132,199,0.16)" stroke="#0284c7" stroke-width="1.5"/>' +
          '<text x="130" y="100" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Tử ngoại bào: 5 + ' + ratio + '×143 = ' + num + '</text>' +
          '<rect x="28" y="128" width="204" height="36" rx="6" fill="rgba(217,119,6,0.16)" stroke="#d97706" stroke-width="1.5"/>' +
          '<text x="130" y="150" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">Mẫu nội bào: 140 + ' + ratio + '×5 = ' + den + '</text>' +
          '<text x="130" y="190" font-size="9.4" font-weight="800" fill="#7c3aed" text-anchor="middle">Tỉ số Tử ÷ Mẫu = ' + (num / den).toFixed(2) + '</text>' +
          '<text x="130" y="222" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">' + (st < 4 && ratio === 15 ? 'log₁₀(2150 ÷ 215) = log₁₀(10) = 1' : ('Điện thế V_m = +' + vm.toFixed(1) + ' mV')) + '</text>' +

          '<rect x="254" y="38" width="250" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="379" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">V_m(P_Na ÷ P_K) tiến về đỉnh dương</text>' +
          '<line x1="288" y1="74" x2="288" y2="184" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<line x1="288" y1="184" x2="482" y2="184" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#059669" stroke-width="2.4"/>' +
          '<circle cx="' + xOf(ratio).toFixed(1) + '" cy="' + yOf(vm).toFixed(1) + '" r="5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4"/>' +
          '<text x="282" y="90" font-size="9.4" font-weight="750" fill="#059669" text-anchor="end">+65</text>' +
          '<text x="282" y="182" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">0</text>' +
          '<text x="292" y="203" font-size="9.4" font-weight="700" fill="var(--muted)">1:1</text>' +
          '<text x="' + xOf(15).toFixed(1) + '" y="203" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">15:1</text>' +
          '<text x="480" y="203" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">20</text>' +
          (st === 4
            ? '<rect x="304" y="209" width="152" height="19" rx="5" fill="#10b981"/>' +
              '<text x="380" y="222.5" font-size="9.5" font-weight="900" fill="#ffffff" text-anchor="middle">V_m = 61.5 mV</text>'
            : '<text x="380" y="223" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Đảo cực mạnh khi P_Na vượt xa P_K</text>') +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt P_Na ÷ P_K theo dõi sự đảo cực dương tại đỉnh xung',
            'Bước 1: Áp dụng phương trình GHK ở 37 °C cho hai ion Na⁺ và K⁺',
            'Bước 2: Với P_Na:P_K = 15:1, tử số ngoại bào bằng 5 + 15 × 143 = 2150',
            'Bước 3: Mẫu số nội bào bằng 140 + 15 × 5 = 215, suy ra tỉ số 2150 ÷ 215 = 10',
            'Bước 4: V_m = +61.5 × log₁₀(10) ⇔ Đáp số: Đỉnh V_m = 61.5 mV ★'
          ]);
        var readout = st < 4
          ? 'Với <b>P_Na : P_K = ' + ratio + ' : 1</b>: tử số <code>' + num + '</code>, mẫu số <code>' + den + '</code> (tỉ số <code>' + (num / den).toFixed(2) + '</code>).'
          : '<b>Đáp số: V_m = 61.5 mV</b> (<code>+61.5 mV</code>; <code>61.5 × log₁₀(2150 ÷ 215) = 61.5 × 1 = 61.5 mV</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 311-3: Spatial Summation 6 EPSP - 2 IPSP at Axon Hillock */
  window.VARIANT_STAGE_CAPTIONS['311-3'] = {
    title: 'Cộng Gộp Không Gian 6 EPSP − 2 IPSP Tại Gò Sợi Trục & Độ Vượt Ngưỡng',
    guide: 'Kéo thanh trượt số xináp kích thích <b>EPSP (+4.2 mV/xung)</b> phát xung đồng thời cùng <code>2 IPSP (−3.5 mV/xung)</code> để xem điện thế gò sợi trục vượt qua <code>V_th = −55.0 mV</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt số xung kích thích <code>EPSP</code> hội tụ về thân nơron (khi luôn có mặt <code>2</code> xung ức chế <code>IPSP</code>) để xem đáp ứng tại gò sợi trục.',
      '👣 <b>Bước 1/4:</b> Từ điện thế nghỉ <code>V₀ = −70.0 mV</code> tới ngưỡng phát xung <code>V_th = −55.0 mV</code>, màng gò sợi trục cần được khử cực tối thiểu <code>+15.0 mV</code>.',
      '🔎 <b>Bước 2/4:</b> Cộng đại số <code>6</code> xung <code>EPSP</code> (<code>6 × 4.2 = +25.2 mV</code>) và <code>2</code> xung <code>IPSP</code> (<code>2 × (−3.5) = −7.0 mV</code>) cho biến thiên ròng <code>ΔV = +18.2 mV</code>.',
      '📐 <b>Bước 3/4:</b> Điện thế tại gò sợi trục đạt <code>V_m = −70.0 + 18.2 = −51.8 mV</code> (cảnh báo bẫy dừng nhầm ở <code>18.2</code> hoặc <code>−51.8</code> thay vì trừ ngưỡng <code>−55.0 mV</code>!).',
      '🎯 <b>Bước 4/4:</b> Độ vượt ngưỡng phát xung <code>V_m − V_th = −51.8 − (−55.0)</code> ⇒ chốt điện thế gò sợi trục vượt quá ngưỡng đúng <b>3.2 mV</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['311-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình cộng gộp không gian 6 EPSP và 2 IPSP tại gò sợi trục vượt ngưỡng phát xung',
      sliderLabel: 'Số xung kích thích EPSP đồng thời (+4.2 mV/xung):',
      min: 0, max: 8, step: 1, initVal: 4,
      formatVal: function (v) { return v + ' EPSP (cùng 2 IPSP)'; },
      stagePreset: function (st) {
        if (st === 0) return { val: 4 };
        if (st === 1) return { val: 5 };
        return { val: 6 };
      },
      render: function (st, nEpsp) {
        var dv = nEpsp * 4.2 - 2 * 3.5;
        var vm = -70.0 + dv;
        var over = vm - (-55.0);
        var yOf = function (mv) { return 76 + ((-42 - mv) / 36) * 108; };
        var yRest = yOf(-70).toFixed(1);
        var yTh = yOf(-55).toFixed(1);
        var yCur = yOf(vm).toFixed(1);
        var svg =
          svgTopBar('Thân Nơron & Gò Sợi Trục (V₀ = −70 mV)', 'Tích Hợp Điện Thế Sau Xináp') +
          '<rect x="16" y="38" width="228" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="130" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">' + nEpsp + ' EPSP (+4.2) &amp; 2 IPSP (−3.5)</text>' +
          '<circle cx="122" cy="126" r="32" fill="rgba(2,132,199,0.16)" stroke="#0284c7" stroke-width="2"/>' +
          '<polygon points="152,116 196,126 152,136" fill="' + (over > 0 ? 'rgba(16,185,129,0.28)' : 'rgba(217,119,6,0.22)') + '" stroke="' + (over > 0 ? '#059669' : '#d97706') + '" stroke-width="1.8"/>' +
          '<line x1="52" y1="92" x2="94" y2="110" stroke="#059669" stroke-width="2.4"/>' +
          '<line x1="52" y1="160" x2="94" y2="142" stroke="#dc2626" stroke-width="2.4"/>' +
          '<text x="122" y="130" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Soma</text>' +
          '<text x="130" y="188" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">Tổng khử cực ròng ΔV = ' + (dv > 0 ? '+' : '') + dv.toFixed(1) + ' mV</text>' +
          '<text x="130" y="222" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">' + (st < 4 && nEpsp === 6 ? 'V_m = −70.0 + 18.2 = −51.8 mV' : ('Gò sợi trục V_m = ' + vm.toFixed(1) + ' mV')) + '</text>' +

          '<rect x="254" y="38" width="250" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="379" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">So sánh V_m với ngưỡng −55.0 mV</text>' +
          '<line x1="292" y1="74" x2="292" y2="188" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<line x1="292" y1="' + yTh + '" x2="482" y2="' + yTh + '" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>' +
          '<line x1="292" y1="' + yRest + '" x2="482" y2="' + yRest + '" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="2 2"/>' +
          '<path d="M296,' + yRest + ' L332,' + yRest + ' Q376,' + yCur + ' 392,' + yCur + ' Q418,' + yRest + ' 474,' + yRest + '" fill="none" stroke="' + (over > 0 ? '#059669' : '#0284c7') + '" stroke-width="2.5"/>' +
          '<circle cx="384" cy="' + yCur + '" r="4.8" fill="' + (over > 0 ? '#059669' : '#0284c7') + '"/>' +
          '<text x="286" y="' + (parseFloat(yTh) + 3).toFixed(1) + '" font-size="9.4" font-weight="800" fill="#dc2626" text-anchor="end">−55</text>' +
          '<text x="286" y="' + (parseFloat(yRest) + 3).toFixed(1) + '" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">−70</text>' +
          '<text x="384" y="202" font-size="9.4" font-weight="750" fill="var(--muted)" text-anchor="middle">Đỉnh cộng gộp tại gò sợi trục</text>' +
          (st === 4
            ? '<rect x="296" y="208" width="168" height="19" rx="5" fill="#10b981"/>' +
              '<text x="380" y="221.5" font-size="9.5" font-weight="900" fill="#ffffff" text-anchor="middle">Vượt ngưỡng 3.2 mV</text>'
            : '<text x="380" y="222" font-size="9.4" font-weight="750" fill="' + (over > 0 ? '#059669' : '#d97706') + '" text-anchor="middle">' + (over > 0 ? 'Đã vượt ngưỡng V_th = −55.0 mV' : 'Chưa chạm ngưỡng −55.0 mV') + '</text>') +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt số EPSP quan sát đỉnh cộng gộp tiến dần tới ngưỡng',
            'Bước 1: Ngưỡng phát xung V_th = −55.0 mV đòi hỏi khử cực tối thiểu +15.0 mV',
            'Bước 2: Cộng đại số 6 × (+4.2) + 2 × (−3.5) = +25.2 − 7.0 = +18.2 mV',
            'Bước 3: Điện thế gò sợi trục đạt V_m = −70.0 + 18.2 = −51.8 mV',
            'Bước 4: V_m − V_th = −51.8 − (−55.0) ⇔ Đáp số: Vượt ngưỡng 3.2 mV ★'
          ]);
        var readout = st < 4
          ? 'Với <b>' + nEpsp + ' EPSP</b> và <b>2 IPSP</b>: biến thiên ròng <code>ΔV = ' + (dv > 0 ? '+' : '') + dv.toFixed(1) + ' mV</code> (ngưỡng phát xung <code>V_th = −55.0 mV</code>).'
          : '<b>Đáp số: 3.2 mV</b> (<code>V_m = −70.0 + 25.2 − 7.0 = −51.8 mV</code>; vượt ngưỡng <code>−51.8 − (−55.0) = 3.2 mV</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 311-4: Huxley Sliding Filament Sarcomere H-Zone Width */
  window.VARIANT_STAGE_CAPTIONS['311-4'] = {
    title: 'Thuyết Trượt Sợi Cơ Huxley & Bề Rộng Dải Sáng H Khi Sarcomere Co Ngắn',
    guide: 'Kéo thanh trượt chiều dài sarcomere <b>L (μm)</b> để quan sát hai vạch <code>Z</code> kéo các nhánh sợi mảnh actin (<code>1.00 μm</code>/nhánh) trượt khép dần dải sáng <code>H</code> ở giữa đĩa <code>A</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt chiều dài <code>L</code> của đơn vị co cơ sarcomere để quan sát hai nhánh sợi mảnh actin trượt sâu vào giữa các sợi dày myosin.',
      '👣 <b>Bước 1/4:</b> Ở trạng thái nghỉ <code>L₀ = 2.60 μm</code>: sợi dày myosin cố định <code>L_A = 1.60 μm</code>, hai nhánh actin tổng dài <code>2 × 1.00 = 2.00 μm</code> nên dải <code>H₀ = 0.60 μm</code>.',
      '🔎 <b>Bước 2/4:</b> Khi cơ co, chiều dài bản thân sợi dày myosin và sợi mảnh actin hoàn toàn không đổi; chỉ có hai vạch <code>Z</code> tiến lại gần nhau làm đĩa <code>I</code> và dải <code>H</code> hẹp lại.',
      '📐 <b>Bước 3/4:</b> Dải sáng <code>H</code> là khoảng hở giữa hai đầu mút trong của hai nhánh actin đối diện: <code>L_H = L₁ − 2 × 1.00</code> (tránh bẫy trừ một nửa <code>0.60 − 0.20</code>!).',
      '🎯 <b>Bước 4/4:</b> Khi sarcomere rút ngắn còn <code>L₁ = 2.20 μm</code>, bề rộng dải sáng <code>H</code> bằng <code>2.20 − 2.00</code> ⇒ chốt đáp số <b>H = 0.20 μm</b> (<code>0.2 μm</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['311-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình trượt sợi mảnh actin trên sợi dày myosin và phép đo dải sáng H của sarcomere',
      sliderLabel: 'Chiều dài tức thời của sarcomere L (μm):',
      min: 2.05, max: 2.75, step: 0.05, initVal: 2.50,
      formatVal: function (v) { return 'L = ' + v.toFixed(2) + ' μm'; },
      stagePreset: function (st) {
        if (st === 0) return { val: 2.50 };
        if (st === 1) return { val: 2.60 };
        if (st === 2) return { val: 2.40 };
        return { val: 2.20 };
      },
      render: function (st, L) {
        var hZone = Math.max(0, L - 2.00);
        var iBand = L - 1.60;
        var sc = 68;
        var cx = 130;
        var zL = cx - (L * sc) / 2;
        var zR = cx + (L * sc) / 2;
        var aL = cx - (1.60 * sc) / 2;
        var aR = cx + (1.60 * sc) / 2;
        var actInL = zL + 1.00 * sc;
        var actInR = zR - 1.00 * sc;
        var svg =
          svgTopBar('Sarcomere: Myosin 1.60 μm · Actin 1.00 μm', 'Biến Thiên Các Dải A · I · H') +
          '<rect x="16" y="38" width="228" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="130" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Cấu trúc trượt sợi tại L = ' + L.toFixed(2) + ' μm</text>' +
          '<rect x="' + actInL.toFixed(1) + '" y="82" width="' + Math.max(2, actInR - actInL).toFixed(1) + '" height="78" fill="rgba(217,119,6,0.18)"/>' +
          '<line x1="' + zL.toFixed(1) + '" y1="78" x2="' + zL.toFixed(1) + '" y2="164" stroke="#7c3aed" stroke-width="3.2"/>' +
          '<line x1="' + zR.toFixed(1) + '" y1="78" x2="' + zR.toFixed(1) + '" y2="164" stroke="#7c3aed" stroke-width="3.2"/>' +
          '<line x1="' + aL.toFixed(1) + '" y1="102" x2="' + aR.toFixed(1) + '" y2="102" stroke="#dc2626" stroke-width="4.5"/>' +
          '<line x1="' + aL.toFixed(1) + '" y1="140" x2="' + aR.toFixed(1) + '" y2="140" stroke="#dc2626" stroke-width="4.5"/>' +
          '<line x1="' + zL.toFixed(1) + '" y1="90" x2="' + actInL.toFixed(1) + '" y2="90" stroke="#0284c7" stroke-width="2.4"/>' +
          '<line x1="' + actInR.toFixed(1) + '" y1="90" x2="' + zR.toFixed(1) + '" y2="90" stroke="#0284c7" stroke-width="2.4"/>' +
          '<line x1="' + zL.toFixed(1) + '" y1="121" x2="' + actInL.toFixed(1) + '" y2="121" stroke="#0284c7" stroke-width="2.4"/>' +
          '<line x1="' + actInR.toFixed(1) + '" y1="121" x2="' + zR.toFixed(1) + '" y2="121" stroke="#0284c7" stroke-width="2.4"/>' +
          '<line x1="' + zL.toFixed(1) + '" y1="152" x2="' + actInL.toFixed(1) + '" y2="152" stroke="#0284c7" stroke-width="2.4"/>' +
          '<line x1="' + actInR.toFixed(1) + '" y1="152" x2="' + zR.toFixed(1) + '" y2="152" stroke="#0284c7" stroke-width="2.4"/>' +
          '<text x="130" y="190" font-size="9.4" font-weight="800" fill="#dc2626" text-anchor="middle">Đỏ: Myosin (Đĩa A = 1.60 μm cố định)</text>' +
          '<text x="130" y="222" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Xanh: 2 nhánh Actin (2 × 1.00 = 2.00 μm)</text>' +

          '<rect x="254" y="38" width="250" height="198" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="379" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Bảng kích thước dải sarcomere</text>' +
          '<text x="274" y="84" font-size="9.4" font-weight="750" fill="#7c3aed">• Khoảng Z–Z (L): ' + L.toFixed(2) + ' μm</text>' +
          '<text x="274" y="108" font-size="9.4" font-weight="750" fill="#dc2626">• Bề rộng đĩa tối A: 1.60 μm (bất biến)</text>' +
          '<text x="274" y="132" font-size="9.4" font-weight="750" fill="#0284c7">• Tổng hai nửa đĩa sáng I: ' + iBand.toFixed(2) + ' μm</text>' +
          '<text x="274" y="156" font-size="9.4" font-weight="800" fill="#d97706">• Công thức dải H: L − 2 × L_actin</text>' +
          '<text x="274" y="180" font-size="9.4" font-weight="750" fill="var(--fg)">• ' + (st < 4 && Math.abs(L - 2.20) < 0.01 ? 'Thay số: H = L₁ − 2.00 μm' : ('Dải sáng H tức thời: ' + hZone.toFixed(2) + ' μm')) + '</text>' +
          (st === 4
            ? '<rect x="288" y="206" width="182" height="20" rx="5" fill="#10b981"/>' +
              '<text x="379" y="220" font-size="9.4" font-weight="900" fill="#ffffff" text-anchor="middle">H = 0.20 μm (0.2 μm)</text>'
            : '<text x="379" y="220" font-size="9.4" font-weight="750" fill="var(--muted)" text-anchor="middle">Dải H thu hẹp đúng bằng độ co ΔL</text>') +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt L (μm) xem hai nhánh actin trượt khép dải sáng H',
            'Bước 1: Lúc nghỉ L₀ = 2.60 μm, hai nhánh actin 2.00 μm để hở H₀ = 0.60 μm',
            'Bước 2: Khi co cơ, đĩa tối A giữ nguyên 1.60 μm còn dải H thu hẹp đúng ΔL',
            'Bước 3: Áp dụng L_H = L₁ − 2 × L_actin = L₁ − 2.00 μm tại L₁ = 2.20 μm',
            'Bước 4: L_H = 2.20 − 2.00 ⇔ Đáp số: Dải sáng H = 0.20 μm (0.2 μm) ★'
          ]);
        var readout = st < 4
          ? 'Ở chiều dài <b>L = ' + L.toFixed(2) + ' μm</b>: đĩa tối <code>A = 1.60 μm</code> không đổi, hai nhánh actin dài tổng <code>2.00 μm</code>.'
          : '<b>Đáp số: H = 0.20 μm</b> (<code>0.2 μm</code>; <code>L_H = 2.20 − 2 × 1.00 = 0.20 μm</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };
})();
