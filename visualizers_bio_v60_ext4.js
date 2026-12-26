/* ==========================================================================
   SINH HỌC OLYMPIAD STUDIO v6.0 — INTERACTIVE 5-STAGE SVG VIRTUAL LABS (EXT 4)
   Topics 312, 409, 410, 411, 412 • 20 Labs × 5 Stages = 100 Vector States
   viewBox="0 0 520 276" • Zero Stage-0 Spoilers • Strict Geometry & Typography
   ========================================================================== */

(function () {
  window.VIZ_REGISTRY = window.VIZ_REGISTRY || {};
  window.VIZ_STAGE_CAPTIONS_EXT = window.VIZ_STAGE_CAPTIONS_EXT || {};
  window.VARIANT_VIZ_REGISTRY = window.VARIANT_VIZ_REGISTRY || {};
  window.VARIANT_STAGE_CAPTIONS = window.VARIANT_STAGE_CAPTIONS || {};

  function atLeast(a, b) { return !(a < b); }
  function atMost(a, b) { return !(a > b); }

  function createBioLab(mountEl, config) {
    if (!mountEl) return;
    var st = 0;
    var val = config.initVal;
    var mode = config.initMode || 0;

    var modesHtml = (Array.isArray(config.modes) && config.modes.length)
      ? '<div class="ctrl-row" style="gap:5px;justify-content:flex-start;flex-wrap:wrap;">' +
        config.modes.map(function (m, idx) {
          return '<button type="button" class="btn-strip-action bio-mode-btn ' + (idx === mode ? 'active-tool' : '') + '" data-m="' + idx + '">' + m + '</button>';
        }).join('') +
        '</div>'
      : '';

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
      modeBtns.forEach(function (b, idx) { b.classList.toggle('active-tool', idx === mode); });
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
      st = Math.max(0, Math.min(4, parseInt(nextStage, 10) || 0));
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
    return '<rect x="14" y="12" width="492" height="22" rx="6" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1"/>' +
      '<text x="24" y="26.5" font-size="10" font-weight="800" fill="var(--fg)">' + leftTitle + '</text>' +
      '<text x="492" y="26.5" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="end">' + rightTag + '</text>';
  }

  function svgStageBanner(st, texts) {
    var isWin = st === 4;
    var bg = isWin ? 'rgba(16,185,129,0.16)' : (st === 0 ? 'var(--card-alt)' : 'rgba(2,132,199,0.12)');
    var stroke = isWin ? '#10b981' : (st === 0 ? 'var(--border)' : '#0284c7');
    var col = isWin ? '#059669' : 'var(--fg)';
    return '<rect x="14" y="243" width="492" height="24" rx="6" fill="' + bg + '" stroke="' + stroke + '" stroke-width="' + (isWin ? '1.8' : '1.1') + '"/>' +
      '<text x="260" y="258.5" font-size="9.5" font-weight="800" fill="' + col + '" text-anchor="middle">' + (texts[st] || texts[0]) + '</text>';
  }

  /* ==========================================================================
     TOPIC 312: CẠNH TRANH LOTKA–VOLTERRA, ĐẢO MACARTHUR–WILSON & BẢNG SỐNG
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_312_lotka_island'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt kích thước quần thể loài cạnh tranh <code>N₂</code> để quan sát đường đẳng trị loài 1 và phần sức chứa <code>K₁ = 600</code> bị chiếm chỗ.',
    '👣 <b>Bước 1/4:</b> Khi vắng mặt loài 2 (<code>N₂ = 0</code>), loài 1 đạt sức chứa tối đa <code>K₁ = 600 cá thể</code>; đường đẳng trị cắt trục tung tại <code>K₁ ÷ α₁₂ = 400</code>.',
    '🔎 <b>Bước 2/4:</b> Hệ số cạnh tranh <code>α₁₂ = 1.5</code> nghĩa là mỗi cá thể loài 2 tiêu thụ nguồn sống tương đương <code>1.5</code> cá thể loài 1 trên mặt phẳng pha.',
    '📐 <b>Bước 3/4:</b> Thiết lập điều kiện dừng tăng trưởng <code>dN₁/dt = 0</code> tại cân bằng đồng tồn tại: <code>N₁* = K₁ − α₁₂ × N₂* = 600 − 1.5 × N₂*</code>.',
    '🎯 <b>Bước 4/4:</b> Thay <code>N₂* = 220 cá thể</code> cho lượng chèn ép <code>1.5 × 220 = 330</code>, xác định kích thước cân bằng của loài 1 là <b>N₁* = 270 cá thể</b>!'
  ];

  window.VIZ_REGISTRY['bio_312_lotka_island'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mặt phẳng pha cạnh tranh Lotka–Volterra và đường đẳng trị không tăng trưởng',
      sliderLabel: 'Quần thể loài cạnh tranh N₂ (cá thể):',
      min: 0, max: 360, step: 20, initVal: 120,
      formatVal: function (v) { return v + ' cá thể'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 120 } : (st === 1 ? { val: 0 } : (st === 2 ? { val: 160 } : (st === 3 ? { val: 200 } : { val: 220 })));
      },
      render: function (st, n2) {
        var press = Math.round(1.5 * n2);
        var n1 = Math.max(0, 600 - press);
        var px = function (x) { return (54 + (x / 640) * 172).toFixed(1); };
        var py = function (y) { return (194 - (y / 430) * 116).toFixed(1); };
        var barPressW = Math.min(204, (press / 600) * 204).toFixed(1);
        var barN1W = Math.max(0, 204 - parseFloat(barPressW)).toFixed(1);
        var svg = svgTopBar('Mặt Phẳng Pha Lotka–Volterra', 'K₁ = 600 · α₁₂ = 1.5') +
          '<rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="132" y="54" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Đường đẳng trị dN₁/dt = 0</text>' +
          '<line x1="54" y1="74" x2="54" y2="194" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<line x1="54" y1="194" x2="232" y2="194" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<text x="48" y="86" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">400</text>' +
          '<text x="48" y="140" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">200</text>' +
          '<text x="48" y="194" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">0</text>' +
          '<text x="135" y="212" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="middle">300</text>' +
          '<text x="215" y="212" font-size="9.4" font-weight="700" fill="#0284c7" text-anchor="middle">K₁=600</text>' +
          '<line x1="' + px(0) + '" y1="' + py(400) + '" x2="' + px(600) + '" y2="' + py(0) + '" stroke="#0284c7" stroke-width="2.4"/>' +
          (atLeast(st, 3) ? '<line x1="' + px(0) + '" y1="' + py(310) + '" x2="' + px(480) + '" y2="' + py(150) + '" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4 3"/>' : '') +
          '<line x1="54" y1="' + py(n2) + '" x2="' + px(n1) + '" y2="' + py(n2) + '" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="3 2"/>' +
          '<line x1="' + px(n1) + '" y1="' + py(n2) + '" x2="' + px(n1) + '" y2="194" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="3 2"/>' +
          '<circle cx="' + px(n1) + '" cy="' + py(n2) + '" r="' + (st === 4 ? '6.2' : '5') + '" fill="' + (st === 4 ? '#10b981' : '#7c3aed') + '" stroke="#ffffff" stroke-width="1.6"/>' +
          '<text x="132" y="230" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">N₁ + 1.5·N₂ = 600</text>' +
          '<rect x="258" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="381" y="54" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Phân bổ sức chứa K₁ = 600</text>' +
          '<rect x="279" y="66" width="' + barN1W + '" height="18" rx="4" fill="#10b981"/>' +
          '<rect x="' + (279 + parseFloat(barN1W)).toFixed(1) + '" y="66" width="' + barPressW + '" height="18" rx="4" fill="#ef4444" opacity="0.82"/>' +
          '<text x="381" y="102" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Đang xét: N₂ = ' + n2 + ' cá thể</text>' +
          '<text x="381" y="126" font-size="9.4" font-weight="750" fill="#dc2626" text-anchor="middle">Chèn ép α₁₂·N₂ = 1.5 × ' + n2 + ' = ' + press + '</text>' +
          '<text x="381" y="150" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">Còn lại N₁ = 600 − ' + press + ' = ' + n1 + '</text>' +
          (atLeast(st, 2) ? '<rect x="272" y="164" width="218" height="24" rx="6" fill="var(--card-alt)" stroke="#0284c7" stroke-width="1.1"/><text x="381" y="180" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Công thức: N₁* = K₁ − α₁₂ · N₂*</text>' : '') +
          (st === 4 ? '<rect x="272" y="198" width="218" height="28" rx="6" fill="#10b981"/><text x="381" y="216" font-size="10" font-weight="900" fill="#ffffff" text-anchor="middle">N₁* = 270 cá thể ★</text>' : '') +
          svgStageBanner(st, [
            'Bước 0: Trượt N₂ để xem mức chèn ép cạnh tranh α₁₂·N₂ thu hẹp không gian sống của loài 1',
            'Bước 1: Khi N₂ = 0 thì N₁ đạt cực đại K₁ = 600 cá thể; chặn trục tung tại 600 ÷ 1.5 = 400',
            'Bước 2: Mỗi cá thể loài 2 quy đổi thành α₁₂ = 1.5 đương lượng cạnh tranh của loài 1',
            'Bước 3: Trên đường đẳng trị dN₁/dt = 0 luôn có N₁* = 600 − 1.5 × N₂*',
            'Bước 4: Tại N₂* = 220 ⇒ N₁* = 600 − 330 = 270 cá thể ★'
          ]);
        var readout = st < 4
          ? 'Thăm dò tại <b>N₂ = ' + n2 + ' cá thể</b>: mức chèn ép <code>α₁₂·N₂ = ' + press + '</code>, vị trí đường đẳng trị loài 1 là <code>N₁ = ' + n1 + ' cá thể</code>.'
          : 'Tại giao điểm đồng tồn tại <b>N₂* = 220 cá thể</b>: lượng chèn ép <code>1.5 × 220 = 330</code> ⇒ <b>N₁* = 270 cá thể</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 312-2: MacArthur-Wilson Island Biogeography */
  window.VARIANT_STAGE_CAPTIONS['312-2'] = {
    title: 'Đảo Sinh Địa Lý MacArthur–Wilson: Cân Bằng Nhập Cư I(S) & Tuyệt Chủng E(S)',
    guide: 'Kéo thanh trượt số loài hiện có S trên đảo để đối chiếu tốc độ nhập cư từ đất liền I(S) với tốc độ tuyệt chủng E(S).',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt số loài <code>S</code> hiện diện trên đảo để quan sát dòng nhập cư từ nguồn đất liền <code>P = 120 loài</code> và dòng tuyệt chủng nội tại.',
      '👣 <b>Bước 1/4:</b> Khi đảo hoàn toàn trống (<code>S = 0</code>), tốc độ nhập cư đạt cực đại <code>I₀ = 2.40 loài/năm</code>; khi <code>S = P = 120</code> thì <code>I(120) = 0</code>.',
      '🔎 <b>Bước 2/4:</b> Rút gọn hàm nhập cư tuyến tính <code>I(S) = 2.4 × (1 − S ÷ 120) = 2.4 − 0.02 S</code> đối nghịch với hàm tuyệt chủng <code>E(S) = 0.03 S</code>.',
      '📐 <b>Bước 3/4:</b> Thiết lập cân bằng động số loài trên đảo <code>I(S*) = E(S*) ⇔ 2.4 − 0.02 S* = 0.03 S* ⇔ 0.05 S* = 2.4</code>.',
      '🎯 <b>Bước 4/4:</b> Giải phương trình giao điểm thu được số loài cân bằng động trên đảo là <b>S* = 48 loài</b> (tốc độ luân chuyển <code>1.44 loài/năm</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['312-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình đảo sinh địa lý MacArthur–Wilson cân bằng nhập cư và tuyệt chủng',
      sliderLabel: 'Số loài hiện có trên đảo S (loài):',
      min: 0, max: 120, step: 6, initVal: 30,
      formatVal: function (v) { return v + ' loài'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 30 } : (st === 1 ? { val: 0 } : (st === 2 ? { val: 60 } : (st === 3 ? { val: 36 } : { val: 48 })));
      },
      render: function (st, s) {
        var imm = 2.4 * (1 - s / 120);
        var ext = 0.03 * s;
        var gx = function (v) { return (298 + (v / 120) * 188).toFixed(1); };
        var gy = function (r) { return (186 - (r / 3.6) * 108).toFixed(1); };
        var dots = [];
        var nDots = Math.min(12, Math.round(s / 10));
        for (var d = 0; d < nDots; d++) {
          var dx = 162 + (d % 4) * 18;
          var dy = 112 + Math.floor(d / 4) * 14;
          dots.push('<circle cx="' + dx + '" cy="' + dy + '" r="3.6" fill="#059669"/>');
        }
        var svg = svgTopBar('Đảo Sinh Địa Lý MacArthur–Wilson', 'Nguồn đất liền P = 120 loài') +
          '<rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="132" y="54" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Đất liền (P=120) ⟶ Đảo (S=' + s + ')</text>' +
          '<rect x="24" y="88" width="216" height="76" rx="8" fill="rgba(2,132,199,0.09)"/>' +
          '<polygon points="24,88 76,88 86,126 72,164 24,164" fill="rgba(5,150,105,0.28)" stroke="#059669" stroke-width="1.6"/>' +
          '<ellipse cx="188" cy="126" rx="44" ry="30" fill="rgba(16,185,129,0.22)" stroke="#059669" stroke-width="1.8"/>' +
          dots.join('') +
          '<path d="M88,110 Q116,96 142,110" fill="none" stroke="#0284c7" stroke-width="2.2"/>' +
          '<polygon points="144,111 136,106 138,114" fill="#0284c7"/>' +
          '<text x="132" y="76" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Nhập cư I = ' + imm.toFixed(2) + ' loài/năm</text>' +
          '<text x="132" y="182" font-size="9.4" font-weight="800" fill="#dc2626" text-anchor="middle">Tuyệt chủng E = ' + ext.toFixed(2) + ' loài/năm</text>' +
          '<text x="132" y="204" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">' + (atLeast(st, 2) ? 'I(S) = 2.4 − 0.02·S | E(S) = 0.03·S' : 'Độ lệch ròng: ' + (imm - ext).toFixed(2) + ' loài/năm') + '</text>' +
          '<text x="132" y="226" font-size="9.4" font-weight="800" fill="#7c3aed" text-anchor="middle">' + (atLeast(st, 3) ? 'Cân bằng: 0.05 · S* = 2.4' : 'Nguồn phát tán P = 120 loài') + '</text>' +
          '<rect x="258" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="381" y="54" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Giao điểm I(S) và E(S)</text>' +
          '<line x1="298" y1="76" x2="298" y2="186" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<line x1="298" y1="186" x2="490" y2="186" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<text x="292" y="82" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">3.6</text>' +
          '<text x="292" y="116" font-size="9.4" font-weight="700" fill="#0284c7" text-anchor="end">2.4</text>' +
          '<text x="292" y="152" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">1.2</text>' +
          '<text x="292" y="186" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">0</text>' +
          '<text x="392" y="203" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="middle">S=60</text>' +
          '<text x="482" y="203" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="middle">120</text>' +
          '<line x1="' + gx(0) + '" y1="' + gy(2.4) + '" x2="' + gx(120) + '" y2="' + gy(0) + '" stroke="#0284c7" stroke-width="2.3"/>' +
          '<line x1="' + gx(0) + '" y1="' + gy(0) + '" x2="' + gx(120) + '" y2="' + gy(3.6) + '" stroke="#dc2626" stroke-width="2.3"/>' +
          '<circle cx="' + gx(s) + '" cy="' + gy(imm) + '" r="4.5" fill="#0284c7"/>' +
          '<circle cx="' + gx(s) + '" cy="' + gy(ext) + '" r="4.5" fill="#dc2626"/>' +
          (st === 4 ? '<circle cx="' + gx(48) + '" cy="' + gy(1.44) + '" r="6.2" fill="#10b981" stroke="#ffffff" stroke-width="1.6"/><rect x="278" y="210" width="208" height="21" rx="5" fill="#10b981"/><text x="382" y="224.5" font-size="9.6" font-weight="900" fill="#ffffff" text-anchor="middle">Cân bằng S* = 48 loài ★</text>' : '<text x="382" y="225" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Xanh: I(S) · Đỏ: E(S)</text>') +
          svgStageBanner(st, [
            'Bước 0: Thay đổi số loài S trên đảo để so sánh tốc độ nhập cư I(S) và tuyệt chủng E(S)',
            'Bước 1: Đảo trống S = 0 có I₀ = 2.40 loài/năm; khi lấp đầy S = 120 thì I(120) = 0',
            'Bước 2: Đường nhập cư I(S) = 2.4 − 0.02·S dốc xuống cắt đường tuyệt chủng E(S) = 0.03·S',
            'Bước 3: Tại điểm cân bằng động I(S*) = E(S*) ta có 0.05 · S* = 2.4',
            'Bước 4: Giao điểm MacArthur–Wilson chốt số loài cân bằng S* = 48 loài ★'
          ]);
        var readout = st < 4
          ? 'Tại <b>S = ' + s + ' loài</b>: nhập cư <code>I(S) = ' + imm.toFixed(2) + ' loài/năm</code>, tuyệt chủng <code>E(S) = ' + ext.toFixed(2) + ' loài/năm</code>.'
          : 'Tại điểm cân bằng động <b>S* = 48 loài</b>: tốc độ nhập cư bằng tốc độ tuyệt chủng (<code>I = E = 1.44 loài/năm</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };
  /* Variant 312-3: Net Reproductive Rate R0 from Cohort Life Table */
  window.VARIANT_STAGE_CAPTIONS['312-3'] = {
    title: 'Bảng Sống Đoàn Hệ 3 Lớp Tuổi: Tỷ Suất Sống Sót lₓ & Hệ Số Nhân Ròng R₀',
    guide: 'Điều chỉnh sức sinh sản lớp tuổi giữa m₂ để kiểm chứng quy luật cộng dồn đóng góp con cái ròng lₓ·mₓ qua từng lớp tuổi.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Điều chỉnh sức sinh sản thử nghiệm <code>m₂</code> để quan sát diện tích từng cột đóng góp con cái ròng <code>lₓ × mₓ</code> của ba lớp tuổi trong bảng sống.',
      '👣 <b>Bước 1/4:</b> Tính đóng góp sinh sản của lớp tuổi đầu tiên (<code>x = 1</code>): tỷ suất sống sót <code>l₁ = 0.80</code> nhân sức sinh sản <code>m₁ = 0.5</code> cho <code>0.40</code> con cái.',
      '🔎 <b>Bước 2/4:</b> Khóa thông số thực nghiệm lớp tuổi đỉnh cao (<code>x = 2</code>): với <code>l₂ = 0.50</code> và <code>m₂ = 2.4</code>, đóng góp đạt <code>0.50 × 2.4 = 1.20</code> con cái.',
      '📐 <b>Bước 3/4:</b> Cộng thêm lớp tuổi già (<code>x = 3</code>) có <code>l₃ = 0.20, m₃ = 3.0</code> đóng góp <code>0.20 × 3.0 = 0.60</code> con cái vào tổng <code>R₀ = ∑ lₓ mₓ</code>.',
      '🎯 <b>Bước 4/4:</b> Tổng hợp cả ba lớp tuổi <code>0.40 + 1.20 + 0.60</code> xác định chính xác hệ số nhân ròng của quần thể là <b>R₀ = 2.2</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['312-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Biểu đồ bảng sống 3 lớp tuổi và phép tính hệ số nhân ròng R0',
      sliderLabel: 'Sức sinh sản lớp tuổi giữa m₂:',
      min: 1.2, max: 3.0, step: 0.2, initVal: 1.6,
      formatVal: function (v) { return 'm₂ = ' + v.toFixed(1); },
      stagePreset: function (st) {
        return st === 0 ? { val: 1.6 } : (st === 1 ? { val: 1.8 } : (st === 2 ? { val: 2.0 } : (st === 3 ? { val: 2.6 } : { val: 2.4 })));
      },
      render: function (st, m2) {
        var c1 = 0.40;
        var c2 = 0.50 * m2;
        var c3 = 0.60;
        var r0Cur = c1 + c2 + c3;
        var hOf = function (v) { return Math.min(104, (v / 1.60) * 96).toFixed(1); };
        var h1 = hOf(c1), h2 = hOf(c2), h3 = hOf(c3);
        var svg = svgTopBar('Bảng Sống 3 Lớp Tuổi (lₓ · mₓ)', 'Công thức R₀ = ∑ lₓ·mₓ') +
          '<rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="132" y="54" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Đóng góp con cái ròng lₓ·mₓ</text>' +
          '<line x1="44" y1="186" x2="228" y2="186" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<rect x="58" y="' + (186 - parseFloat(h1)).toFixed(1) + '" width="34" height="' + h1 + '" rx="4" fill="#0284c7"/>' +
          '<rect x="118" y="' + (186 - parseFloat(h2)).toFixed(1) + '" width="34" height="' + h2 + '" rx="4" fill="#7c3aed"/>' +
          '<rect x="178" y="' + (186 - parseFloat(h3)).toFixed(1) + '" width="34" height="' + h3 + '" rx="4" fill="#d97706"/>' +
          '<text x="75" y="204" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">x = 1</text>' +
          '<text x="135" y="204" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">x = 2</text>' +
          '<text x="195" y="204" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">x = 3</text>' +
          '<text x="132" y="226" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">l₁=0.80 · l₂=0.50 · l₃=0.20</text>' +
          '<rect x="258" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="381" y="54" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Cộng gộp sinh sản theo tuổi</text>' +
          '<text x="381" y="80" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Tuổi 1: 0.80 × 0.5 = 0.40</text>' +
          '<text x="381" y="106" font-size="9.4" font-weight="750" fill="#7c3aed" text-anchor="middle">Tuổi 2: 0.50 × ' + m2.toFixed(1) + ' = ' + c2.toFixed(2) + '</text>' +
          '<text x="381" y="132" font-size="9.4" font-weight="750" fill="#d97706" text-anchor="middle">Tuổi 3: 0.20 × 3.0 = 0.60</text>' +
          '<text x="381" y="160" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">' + (atLeast(st, 2) ? 'Mốc đề bài m₂ = 2.4 ⟶ l₂m₂ = 1.20' : 'Mỗi lớp đóng góp lₓ × mₓ con cái') + '</text>' +
          '<text x="381" y="186" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">' + (atLeast(st, 3) ? 'Phép cộng: 0.40 + 1.20 + 0.60' : 'Tổng R₀ đang thử = ' + r0Cur.toFixed(2)) + '</text>' +
          (st === 4 ? '<rect x="276" y="201" width="210" height="23" rx="6" fill="#10b981"/><text x="381" y="216.5" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Hệ số nhân ròng R₀ = 2.2 ★</text>' : '') +
          svgStageBanner(st, [
            'Bước 0: Trượt m₂ để quan sát sự thay đổi chiều cao cột đóng góp sinh sản ròng lₓ·mₓ',
            'Bước 1: Lớp tuổi 1 có l₁ = 0.80 và m₁ = 0.5 ⇒ đóng góp l₁·m₁ = 0.40 con cái',
            'Bước 2: Lớp tuổi 2 đề bài có l₂ = 0.50 và m₂ = 2.4 ⇒ đóng góp l₂·m₂ = 1.20 con cái',
            'Bước 3: Lớp tuổi 3 có l₃ = 0.20 và m₃ = 3.0 ⇒ đóng góp l₃·m₃ = 0.60 con cái',
            'Bước 4: Cộng ba lớp 0.40 + 1.20 + 0.60 chốt hệ số nhân ròng R₀ = 2.2 ★'
          ]);
        var readout = st < 4
          ? 'Với <b>m₂ = ' + m2.toFixed(1) + '</b>: ba hạng tử <code>0.40 + ' + c2.toFixed(2) + ' + 0.60</code> cho tổng thử nghiệm <code>R₀ = ' + r0Cur.toFixed(2) + '</code>.'
          : 'Với dữ kiện đề bài <b>m₂ = 2.4</b>: tổng <code>R₀ = 0.40 + 1.20 + 0.60</code> = <b>2.2</b> (quần thể đang tăng trưởng vì <code>R₀ &gt; 1</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 312-4: Cohort Generation Time G */
  window.VARIANT_STAGE_CAPTIONS['312-4'] = {
    title: 'Đòn Bẩy Trọng Tâm Sinh Sản Đoàn Hệ & Thời Gian Thế Hệ Trung Bình G',
    guide: 'Di chuyển con lăn điểm tựa tuổi p dưới thanh đòn bẩy để tìm đúng trọng tâm cân bằng mômen tuổi sinh sản G của đoàn hệ.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt điểm tựa thử nghiệm <code>p</code> dưới đòn bẩy tuổi mẹ để cảm nhận sự cân bằng mômen giữa ba khối lượng sinh sản <code>lₓ·mₓ</code>.',
      '👣 <b>Bước 1/4:</b> Tính khối lượng sinh sản ròng từng tuổi với <code>l₃ = 0.25, m₃ = 3.6</code>: thu được <code>0.40</code>, <code>1.20</code> và <code>0.90</code> ⇒ tổng mẫu số <code>R₀ = 2.50</code>.',
      '🔎 <b>Bước 2/4:</b> Nhân trọng số tuổi mẹ <code>x</code> cho từng lớp để tính mômen tử số: <code>1×0.40 = 0.40</code>, <code>2×1.20 = 2.40</code>, và <code>3×0.90 = 2.70</code>.',
      '📐 <b>Bước 3/4:</b> Cộng tổng mômen tử số <code>∑ x·lₓmₓ = 0.40 + 2.40 + 2.70 = 5.50</code> rồi chia cho tổng mẫu số <code>∑ lₓmₓ = 2.50</code>.',
      '🎯 <b>Bước 4/4:</b> Đòn bẩy sinh thái nằm ngang cân bằng tuyệt đối tại trọng tâm <code>5.50 ÷ 2.50</code> ⇒ Thời gian thế hệ <b>G = 2.2 năm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['312-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình đòn bẩy trọng tâm tuổi sinh sản và thời gian thế hệ đoàn hệ G',
      sliderLabel: 'Điểm tựa tuổi thử nghiệm p (năm):',
      min: 1.2, max: 2.8, step: 0.2, initVal: 1.8,
      formatVal: function (v) { return v.toFixed(1) + ' năm'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 1.8 } : (st === 1 ? { val: 1.6 } : (st === 2 ? { val: 2.0 } : (st === 3 ? { val: 2.4 } : { val: 2.2 })));
      },
      render: function (st, p) {
        var torque = 5.50 - 2.50 * p;
        var tilt = Math.max(-10, Math.min(10, -torque * 6));
        var fx = (56 + ((p - 1.0) / 2.0) * 152).toFixed(1);
        var svg = svgTopBar('Trọng Tâm Thời Gian Thế Hệ G', 'Đoàn hệ 3 lớp tuổi (năm)') +
          '<rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="132" y="54" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Đòn bẩy mômen tuổi sinh sản</text>' +
          '<g transform="rotate(' + tilt.toFixed(1) + ' ' + fx + ' 136)">' +
            '<line x1="44" y1="136" x2="220" y2="136" stroke="var(--fg)" stroke-width="4" stroke-linecap="round"/>' +
            '<circle cx="56" cy="122" r="8" fill="#0284c7"/>' +
            '<circle cx="132" cy="116" r="13" fill="#7c3aed"/>' +
            '<circle cx="208" cy="118" r="11" fill="#d97706"/>' +
          '</g>' +
          '<polygon points="' + fx + ',138 ' + (parseFloat(fx) - 11).toFixed(1) + ',160 ' + (parseFloat(fx) + 11).toFixed(1) + ',160" fill="' + (Math.abs(torque) < 0.05 ? '#10b981' : '#dc2626') + '"/>' +
          '<text x="56" y="180" font-size="9.4" font-weight="750" fill="var(--muted)" text-anchor="middle">x=1</text>' +
          '<text x="132" y="180" font-size="9.4" font-weight="750" fill="var(--muted)" text-anchor="middle">x=2</text>' +
          '<text x="208" y="180" font-size="9.4" font-weight="750" fill="var(--muted)" text-anchor="middle">x=3</text>' +
          '<text x="132" y="204" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Điểm tựa p = ' + p.toFixed(1) + ' năm</text>' +
          '<text x="132" y="226" font-size="9.4" font-weight="800" fill="' + (Math.abs(torque) < 0.05 ? '#059669' : '#dc2626') + '" text-anchor="middle">' + (Math.abs(torque) < 0.05 ? 'Cân bằng mômen tuyệt đối!' : 'Mômen lệch = ' + torque.toFixed(2)) + '</text>' +
          '<rect x="258" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="381" y="54" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Phân tích tử số &amp; mẫu số</text>' +
          '<text x="381" y="80" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">lₓmₓ: 0.40 ; 1.20 ; 0.90</text>' +
          '<text x="381" y="106" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">' + (atLeast(st, 1) ? 'Mẫu số ∑ lₓmₓ = 2.50' : 'Bước đầu: tính tổng mẫu số ∑ lₓmₓ') + '</text>' +
          '<text x="381" y="132" font-size="9.4" font-weight="750" fill="#7c3aed" text-anchor="middle">' + (atLeast(st, 2) ? 'x·lₓmₓ: 0.40 ; 2.40 ; 2.70' : 'Nhân tuổi mẹ x vào từng lₓmₓ') + '</text>' +
          '<text x="381" y="158" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">' + (atLeast(st, 2) ? 'Tử số ∑ x·lₓmₓ = 5.50' : 'Tổng hợp mômen sinh sản tử số') + '</text>' +
          '<text x="381" y="184" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">' + (atLeast(st, 3) ? 'G = 5.50 ÷ 2.50' : 'G = (∑ x·lₓmₓ) ÷ (∑ lₓmₓ)') + '</text>' +
          (st === 4 ? '<rect x="274" y="201" width="214" height="23" rx="6" fill="#10b981"/><text x="381" y="216.5" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Thời gian thế hệ G = 2.2 năm ★</text>' : '') +
          svgStageBanner(st, [
            'Bước 0: Dịch chuyển điểm tựa p để tìm vị trí làm thanh đòn bẩy tuổi sinh sản nằm ngang',
            'Bước 1: Với l₃ = 0.25 và m₃ = 3.6, tổng mẫu số R₀ = 0.40 + 1.20 + 0.90 = 2.50',
            'Bước 2: Tổng mômen tuổi tử số ∑ x·lₓmₓ = 0.40 + 2.40 + 2.70 = 5.50',
            'Bước 3: Lập thương số trọng tâm đoàn hệ G = 5.50 ÷ 2.50',
            'Bước 4: Đòn bẩy cân bằng chính xác tại thời gian thế hệ G = 2.2 năm ★'
          ]);
        var readout = st < 4
          ? 'Điểm tựa <b>p = ' + p.toFixed(1) + ' năm</b>: độ lệch mômen <code>∑(x − p)lₓmₓ = ' + torque.toFixed(2) + '</code> (chưa đạt trạng thái cân bằng ngang).'
          : 'Chốt trọng tâm đoàn hệ: <code>G = 5.50 ÷ 2.50</code> = <b>2.2 năm</b> (độ lệch mômen bằng <code>0.00</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 409: ĐỘNG HỌC DỊ LẬP THỂ HILL, ỨC CHẾ PHI CẠNH TRANH, REDOX & K_CAT
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_409_allosteric_redox'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt nồng độ cơ chất <code>[S]</code> để so sánh đường cong hợp tác chữ S Hill (<code>n = 2.0</code>) với đường hypebol không hợp tác và trạng thái tiểu phần.',
    '👣 <b>Bước 1/4:</b> Tại mốc nửa bão hòa <code>[S] = K₀.₅ = 2.0 mM</code>, hai tiểu phần chuyển đổi cân bằng <code>T ⇌ R</code> cho tốc độ đúng bằng <code>50.0% Vmax</code>.',
    '🔎 <b>Bước 2/4:</b> Với hệ số hợp tác dương <code>n = 2.0</code>, phương trình Hill nâng bậc lũy thừa hai: <code>v ÷ Vmax = [S]² ÷ (K₀.₅² + [S]²)</code> với <code>K₀.₅² = 4.0</code>.',
    '📐 <b>Bước 3/4:</b> Khi tăng cơ chất vượt <code>K₀.₅</code> lên mốc mục tiêu <code>[S] = 4.0 mM</code>, tử số vọt lên <code>4.0² = 16.0</code> và mẫu số đạt <code>4.0 + 16.0 = 20.0</code>.',
    '🎯 <b>Bước 4/4:</b> Tỉ số bão hòa đạt <code>16.0 ÷ 20.0 = 0.80</code> ⇒ Tốc độ phản ứng dị lập thể đạt chính xác <b>80%</b> của <code>Vmax</code>!'
  ];

  window.VIZ_REGISTRY['bio_409_allosteric_redox'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Đồ thị động học enzyme dị lập thể chữ S Hill n = 2 và chuyển đổi tiểu phần T-R',
      sliderLabel: 'Nồng độ cơ chất [S] (mM):',
      min: 0.5, max: 5.0, step: 0.5, initVal: 1.5,
      formatVal: function (v) { return v.toFixed(1) + ' mM'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 1.5 } : (st === 1 ? { val: 2.0 } : (st === 2 ? { val: 3.0 } : (st === 3 ? { val: 3.5 } : { val: 4.0 })));
      },
      render: function (st, s) {
        var s2 = s * s;
        var k2 = 4.0;
        var pct = (s2 / (k2 + s2)) * 100;
        var sx = function (x) { return (58 + (x / 5.0) * 170).toFixed(1); };
        var sy = function (p) { return (186 - (p / 100) * 108).toFixed(1); };
        var hillPts = [], mmPts = [];
        for (var i = 0; i < 26; i++) {
          var xi = i * 0.2;
          var yh = (xi * xi) / (4.0 + xi * xi) * 100;
          var ym = (xi / (2.0 + xi)) * 100;
          hillPts.push(sx(xi) + ',' + sy(yh));
          mmPts.push(sx(xi) + ',' + sy(ym));
        }
        var nActive = Math.round((pct / 100) * 4);
        var subs = [];
        for (var u = 0; u < 4; u++) {
          var on = u < nActive;
          subs.push('<rect x="' + (304 + u * 40) + '" y="66" width="30" height="22" rx="' + (on ? '11' : '4') + '" fill="' + (on ? 'rgba(16,185,129,0.25)' : 'var(--card-alt)') + '" stroke="' + (on ? '#059669' : 'var(--muted)') + '" stroke-width="1.6"/>');
        }
        var svg = svgTopBar('Động Học Dị Lập Thể Hill (n = 2.0)', 'K₀.₅ = 2.0 mM') +
          '<rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="132" y="54" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Đường cong chữ S Hill vs Hypebol</text>' +
          '<line x1="58" y1="76" x2="58" y2="186" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<line x1="58" y1="186" x2="232" y2="186" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<text x="52" y="82" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">100%</text>' +
          '<text x="52" y="133" font-size="9.4" font-weight="700" fill="#0284c7" text-anchor="end">50%</text>' +
          '<text x="52" y="186" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">0%</text>' +
          '<text x="126" y="204" font-size="9.4" font-weight="700" fill="#0284c7" text-anchor="middle">2.0</text>' +
          '<text x="194" y="204" font-size="9.4" font-weight="700" fill="var(--fg)" text-anchor="middle">4.0 mM</text>' +
          '<polyline points="' + mmPts.join(' ') + '" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
          '<polyline points="' + hillPts.join(' ') + '" fill="none" stroke="#059669" stroke-width="2.4"/>' +
          '<circle cx="' + sx(s) + '" cy="' + sy(pct) + '" r="' + (st === 4 ? '6' : '4.8') + '" fill="' + (st === 4 ? '#10b981' : '#7c3aed') + '" stroke="#ffffff" stroke-width="1.5"/>' +
          '<text x="132" y="226" font-size="9.4" font-weight="750" fill="#059669" text-anchor="middle">Liền: Hill n=2 · Đứt: MM</text>' +
          '<rect x="258" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="381" y="54" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Tiểu phần T ⇌ R &amp; Tỉ số Hill</text>' +
          subs.join('') +
          '<text x="381" y="110" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Đang xét [S] = ' + s.toFixed(1) + ' mM</text>' +
          '<text x="381" y="136" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">[S]² = ' + s2.toFixed(2) + ' | K₀.₅² = 4.00</text>' +
          '<text x="381" y="162" font-size="9.4" font-weight="750" fill="#7c3aed" text-anchor="middle">Mẫu số K₀.₅² + [S]² = ' + (4.0 + s2).toFixed(2) + '</text>' +
          '<text x="381" y="188" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">' + (atLeast(st, 3) ? 'Tại 4.0 mM: 16.0 ÷ 20.0 = 0.80' : 'Độ bão hòa v/Vmax = ' + pct.toFixed(1) + '%') + '</text>' +
          (st === 4 ? '<rect x="276" y="201" width="210" height="23" rx="6" fill="#10b981"/><text x="381" y="216.5" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Đạt v / Vmax = 80% ★</text>' : '') +
          svgStageBanner(st, [
            'Bước 0: Trượt [S] để quan sát hiệu ứng hợp tác dương làm đường chữ S dốc đứng quanh K₀.₅',
            'Bước 1: Tại [S] = K₀.₅ = 2.0 mM, v/Vmax = 4.0 ÷ (4.0 + 4.0) = 50.0%',
            'Bước 2: Hệ số Hill n = 2.0 khuếch đại tử số theo bình phương nồng độ cơ chất [S]²',
            'Bước 3: Thay [S] = 4.0 mM cho tử số 16.0 và mẫu số 4.0 + 16.0 = 20.0',
            'Bước 4: Tốc độ enzyme dị lập thể đạt 16.0 ÷ 20.0 = 80% Vmax ★'
          ]);
        var readout = st < 4
          ? 'Ở <b>[S] = ' + s.toFixed(1) + ' mM</b>: <code>[S]² = ' + s2.toFixed(2) + '</code> ⇒ mức bão hòa dị lập thể <code>v / Vmax = ' + pct.toFixed(1) + '%</code>.'
          : 'Tại <b>[S] = 4.0 mM</b> (<code>n = 2.0, K₀.₅ = 2.0 mM</code>): <code>v / Vmax = 16.0 ÷ 20.0</code> = <b>80%</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 409-2: Uncompetitive Inhibition Parallel Lineweaver-Burk */
  window.VARIANT_STAGE_CAPTIONS['409-2'] = {
    title: 'Ức Chế Phi Cạnh Tranh (Uncompetitive): Họ Đường Song Song Lineweaver–Burk',
    guide: 'Kéo thanh trượt nồng độ [I] để quan sát sự dịch chuyển song song của họ đường thẳng nghịch đảo kép và sự suy giảm đồng thời Vmax,app cùng Km,app.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt nồng độ chất ức chế phi cạnh tranh <code>[I]</code> để quan sát đường thẳng Lineweaver–Burk dịch chuyển song song lên phía trên.',
      '👣 <b>Bước 1/4:</b> Khi chưa có chất ức chế (<code>[I] = 0 mM</code>), enzyme có <code>Vmax = 120 μmol/(L·phút)</code> và <code>Km = 4.0 mM</code> (cắt trục hoành tại <code>−0.25</code>).',
      '🔎 <b>Bước 2/4:</b> Chất ức chế phi cạnh tranh chỉ khóa phức <code>ES ⟶ ESI</code> với <code>K\'I = 2.0 mM</code>, tạo thừa số <code>α\' = 1 + [I] ÷ K\'I</code> chia đều cho cả <code>Vmax</code> và <code>Km</code>.',
      '📐 <b>Bước 3/4:</b> Tại nồng độ đề bài <code>[I] = 6.0 mM</code>, hệ số ức chế là <code>α\' = 1 + 6.0 ÷ 2.0 = 4.0</code>; độ dốc <code>Km ÷ Vmax</code> giữ nguyên không đổi.',
      '🎯 <b>Bước 4/4:</b> Hằng số Michaelis biểu kiến giảm đúng bốn lần: <code>Km,app = 4.0 ÷ 4.0</code> ⇒ <b>Km,app = 1 mM</b> (<code>1.0 mM</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['409-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Đồ thị Lineweaver–Burk hai đường thẳng song song của ức chế phi cạnh tranh',
      sliderLabel: 'Nồng độ chất ức chế [I] (mM):',
      min: 0.0, max: 8.0, step: 2.0, initVal: 2.0,
      formatVal: function (v) { return v.toFixed(1) + ' mM'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 2.0 } : (st === 1 ? { val: 0.0 } : (st === 2 ? { val: 4.0 } : (st === 3 ? { val: 8.0 } : { val: 6.0 })));
      },
      render: function (st, inh) {
        var alpha = 1.0 + inh / 2.0;
        var kmApp = 4.0 / alpha;
        var vmApp = 120.0 / alpha;
        var lx = function (invS) { return (142 + (invS / 1.4) * 82).toFixed(1); };
        var ly = function (invV) { return (186 - (invV / 0.06) * 106).toFixed(1); };
        var svg = svgTopBar('Ức Chế Phi Cạnh Tranh (ESI)', 'Km = 4.0 mM · K\'I = 2.0 mM') +
          '<rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="132" y="54" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Đồ thị nghịch đảo kép song song</text>' +
          '<line x1="34" y1="186" x2="232" y2="186" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<line x1="142" y1="76" x2="142" y2="192" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<text x="142" y="204" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="middle">0</text>' +
          '<text x="84" y="204" font-size="9.4" font-weight="700" fill="#dc2626" text-anchor="middle">−0.50</text>' +
          '<line x1="' + lx(-0.25) + '" y1="' + ly(0) + '" x2="' + lx(1.1) + '" y2="' + ly((1 + 4.0 * 1.1) / 120) + '" stroke="#0284c7" stroke-width="2" stroke-dasharray="4 3"/>' +
          '<line x1="' + lx(-1.0 / kmApp) + '" y1="' + ly(0) + '" x2="' + lx(0.6) + '" y2="' + ly((alpha + 4.0 * 0.6) / 120) + '" stroke="#dc2626" stroke-width="2.4"/>' +
          '<circle cx="' + lx(-1.0 / kmApp) + '" cy="186" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.3"/>' +
          '<text x="132" y="226" font-size="9.4" font-weight="750" fill="#dc2626" text-anchor="middle">Chất ức chế khóa phức ES ⟶ ESI</text>' +
          '<rect x="258" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="381" y="54" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Thông số biểu kiến theo α\'</text>' +
          '<text x="381" y="82" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Nồng độ thử [I] = ' + inh.toFixed(1) + ' mM</text>' +
          '<text x="381" y="108" font-size="9.4" font-weight="800" fill="#7c3aed" text-anchor="middle">Hệ số ức chế α\' = ' + alpha.toFixed(2) + '</text>' +
          '<text x="381" y="134" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Vmax,app = ' + vmApp.toFixed(1) + ' μmol/(L·phút)</text>' +
          '<text x="381" y="160" font-size="9.5" font-weight="800" fill="#dc2626" text-anchor="middle">Km,app = ' + kmApp.toFixed(2) + ' mM</text>' +
          '<text x="381" y="186" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">' + (atLeast(st, 3) ? 'Tại [I]=6.0 mM: α\' = 4.00' : 'Độ dốc Km/Vmax bảo toàn không đổi') + '</text>' +
          (st === 4 ? '<rect x="276" y="201" width="210" height="23" rx="6" fill="#10b981"/><text x="381" y="216.5" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Km,app = 4.0 ÷ 4.0 = 1 mM ★</text>' : '') +
          svgStageBanner(st, [
            'Bước 0: Trượt [I] để xem họ đường thẳng nghịch đảo kép tịnh tiến song song cùng độ dốc',
            'Bước 1: Trạng thái gốc [I] = 0 mM có Km = 4.0 mM và Vmax = 120 μmol/(L·phút)',
            'Bước 2: Phức bất hoạt ESI làm giảm đồng thời cả Vmax và Km theo thừa số α\' = 1 + [I]/K\'I',
            'Bước 3: Thay [I] = 6.0 mM và K\'I = 2.0 mM được hệ số α\' = 1 + 3.0 = 4.0',
            'Bước 4: Chốt hằng số Michaelis biểu kiến Km,app = 4.0 ÷ 4.0 = 1 mM (1.0 mM) ★'
          ]);
        var readout = st < 4
          ? 'Đang thử <b>[I] = ' + inh.toFixed(1) + ' mM</b>: hệ số <code>α\' = ' + alpha.toFixed(2) + '</code> cho <code>Vmax,app = ' + vmApp.toFixed(1) + '</code> và <code>Km,app = ' + kmApp.toFixed(2) + ' mM</code>.'
          : 'Tại <b>[I] = 6.0 mM</b> (<code>α\' = 4.0</code>): hai đường Lineweaver–Burk song song và <b>Km,app = 1 mM</b> (<code>1.0 mM</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };
  /* Variant 409-3: Redox Potential Staircase NADH to O2 */
  window.VARIANT_STAGE_CAPTIONS['409-3'] = {
    title: 'Bậc Thang Thế Khử Chuỗi Hô Hấp Ty Thể: NADH ⟶ O₂ & Năng Lượng Tự Do |ΔG°\'|',
    guide: 'Kéo thanh trượt thế khử trạm nhận electron E°\' để theo dõi dòng điện tử rơi từ NADH (−0.320 V) xuống các phức hợp màng trong ty thể.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt thế khử chuẩn của trạm nhận điện tử <code>E°\'</code> để quan sát độ chênh thế điện hóa và năng lượng giải phóng dọc chuỗi hô hấp.',
      '👣 <b>Bước 1/4:</b> Tại đỉnh bậc thang khử, cặp <code>NAD⁺/NADH</code> có thế khử chuẩn <code>E°\'₁ = −0.320 V</code> và nhường <code>n = 2</code> mol electron cho mỗi mol <code>NADH</code>.',
      '🔎 <b>Bước 2/4:</b> Tại đáy bậc thang oxy hóa, cặp <code>1/2 O₂/H₂O</code> có <code>E°\'₂ = +0.820 V</code> ⇒ tổng độ sụt thế <code>ΔE°\' = 0.820 − (−0.320) = 1.140 V</code>.',
      '📐 <b>Bước 3/4:</b> Theo phương trình nhiệt động điện hóa <code>|ΔG°\'| = n × F × ΔE°\'</code> với <code>F = 96.5 kJ/(V·mol)</code>, tích <code>n × F = 193.0 kJ/V</code>.',
      '🎯 <b>Bước 4/4:</b> Nhân <code>193.0 × 1.140</code> xác định năng lượng tự do chuẩn giải phóng toàn chuỗi là <b>|ΔG°\'| = 220.02 kJ/mol</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['409-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Bậc thang thế khử chuỗi truyền electron ty thể từ NADH tới oxy phân tử',
      sliderLabel: 'Thế khử trạm nhận E°\' (V):',
      min: 0.02, max: 0.82, step: 0.04, initVal: 0.26,
      formatVal: function (v) { return '+' + v.toFixed(2) + ' V'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 0.26 } : (st === 1 ? { val: 0.06 } : (st === 2 ? { val: 0.46 } : (st === 3 ? { val: 0.70 } : { val: 0.82 })));
      },
      render: function (st, eAcc) {
        var dE = eAcc - (-0.320);
        var dg = 2.0 * 96.5 * dE;
        var ey = function (e) { return (80 + ((e + 0.32) / 1.14) * 98).toFixed(1); };
        var svg = svgTopBar('Bậc Thang Thế Khử Chuỗi Hô Hấp', 'F = 96.5 kJ/(V·mol) · n = 2') +
          '<rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="132" y="54" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Thác điện tử NADH ⟶ O₂</text>' +
          '<rect x="64" y="76" width="38" height="12" rx="3" fill="#0284c7"/>' +
          '<rect x="106" y="108" width="38" height="12" rx="3" fill="#7c3aed"/>' +
          '<rect x="148" y="132" width="38" height="12" rx="3" fill="#d97706"/>' +
          '<rect x="190" y="172" width="38" height="12" rx="3" fill="#059669"/>' +
          '<line x1="83" y1="80" x2="205" y2="' + ey(eAcc) + '" stroke="#ef4444" stroke-width="2.2" stroke-dasharray="4 2"/>' +
          '<circle cx="205" cy="' + ey(eAcc) + '" r="5.2" fill="#ef4444" stroke="#ffffff" stroke-width="1.4"/>' +
          '<text x="58" y="84" font-size="9.4" font-weight="700" fill="#0284c7" text-anchor="end">−0.32V</text>' +
          '<text x="58" y="132" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">+0.25V</text>' +
          '<text x="58" y="180" font-size="9.4" font-weight="700" fill="#059669" text-anchor="end">+0.82V</text>' +
          '<text x="132" y="204" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">ΔE°\' hiện tại = ' + dE.toFixed(3) + ' V</text>' +
          '<text x="132" y="226" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Chuyển n = 2 mol e⁻ / mol NADH</text>' +
          '<rect x="258" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="381" y="54" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Năng lượng tự do |ΔG°\'| = nFΔE°\'</text>' +
          '<text x="381" y="80" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Trạm cho NADH: E°\'₁ = −0.320 V</text>' +
          '<text x="381" y="106" font-size="9.4" font-weight="750" fill="#7c3aed" text-anchor="middle">Trạm nhận đang đo: +' + eAcc.toFixed(3) + ' V</text>' +
          '<text x="381" y="132" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Tích n·F = 2 × 96.5 = 193.0 kJ/V</text>' +
          '<text x="381" y="158" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">' + (atLeast(st, 2) ? 'Toàn thác O₂: ΔE°\' = 1.140 V' : '|ΔG°\'| trạm thử = ' + dg.toFixed(2) + ' kJ/mol') + '</text>' +
          '<text x="381" y="184" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">' + (atLeast(st, 3) ? 'Phép nhân: 193.0 × 1.140' : 'Đủ bơm H⁺ tổng hợp nhiều ATP') + '</text>' +
          (st === 4 ? '<rect x="270" y="201" width="222" height="23" rx="6" fill="#10b981"/><text x="381" y="216.5" font-size="9.7" font-weight="900" fill="#ffffff" text-anchor="middle">|ΔG°\'| = 220.02 kJ/mol ★</text>' : '') +
          svgStageBanner(st, [
            'Bước 0: Kéo E°\' trạm nhận để thấy điện tử rơi càng sâu thì năng lượng giải phóng càng lớn',
            'Bước 1: Cặp cho điện tử NAD⁺/NADH đứng ở đỉnh thế khử âm E°\'₁ = −0.320 V (n = 2)',
            'Bước 2: Cặp nhận cuối 1/2 O₂/H₂O ở +0.820 V tạo tổng hiệu thế ΔE°\' = 1.140 V',
            'Bước 3: Áp dụng |ΔG°\'| = n · F · ΔE°\' = 2 × 96.5 × 1.140',
            'Bước 4: Chốt năng lượng tự do chuẩn giải phóng |ΔG°\'| = 220.02 kJ/mol ★'
          ]);
        var readout = st < 4
          ? 'Trạm nhận <b>+' + eAcc.toFixed(2) + ' V</b>: độ sụt thế <code>ΔE°\' = ' + dE.toFixed(3) + ' V</code> giải phóng <code>|ΔG°\'| = ' + dg.toFixed(2) + ' kJ/mol</code>.'
          : 'Toàn chuỗi <b>NADH ⟶ O₂</b> (<code>ΔE°\' = 1.140 V</code>): <code>|ΔG°\'| = 2 × 96.5 × 1.140</code> = <b>220.02 kJ/mol</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 409-4: Catalytic Constant k_cat (Turnover Number) */
  window.VARIANT_STAGE_CAPTIONS['409-4'] = {
    title: 'Số Vòng Quay Tâm Hoạt Động Enzyme & Hằng Số Xúc Tác Chuẩn Giây kcat',
    guide: 'Thay đổi hàm lượng khối lượng enzyme tinh sạch m (mg/L) ở mức Vmax cố định để quan sát mối quan hệ tỉ lệ nghịch giữa [E]t và kcat.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Điều chỉnh hàm lượng enzyme tinh sạch (khối lượng phân tử <code>50 kDa</code>, một tâm xúc tác) để quan sát tốc độ quay vòng tại <code>Vmax = 12.0 mmol/(L·phút)</code>.',
      '👣 <b>Bước 1/4:</b> Tính nồng độ mol tâm hoạt động tại mốc đề bài <code>2.0 mg/L</code> với <code>M = 50000 g/mol</code>: <code>[E]t = 0.002 ÷ 50000 = 4.0 × 10⁻⁸ M = 0.040 μM</code>.',
      '🔎 <b>Bước 2/4:</b> Quy đổi tốc độ cực đại từ phút sang giây: <code>Vmax = 12.0 mmol/(L·phút) = 12000 μM ÷ 60 s = 200 μM/s</code> (<code>2.0 × 10⁻⁴ M/s</code>).',
      '📐 <b>Bước 3/4:</b> Áp dụng định nghĩa hằng số xúc tác khi enzyme bão hòa hoàn toàn cơ chất: <code>kcat = Vmax ÷ [E]t = 200 μM/s ÷ 0.040 μM</code>.',
      '🎯 <b>Bước 4/4:</b> Thương số tốc độ cực đại trên nồng độ tâm hoạt động xác định chính xác hằng số xúc tác <b>kcat = 5000 s⁻¹</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['409-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình vòng quay tâm hoạt động enzyme bão hòa và phép tính kcat',
      sliderLabel: 'Hàm lượng enzyme tinh sạch m (mg/L):',
      min: 1.0, max: 4.5, step: 0.5, initVal: 4.0,
      formatVal: function (v) { return v.toFixed(1) + ' mg/L'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 4.0 } : (st === 1 ? { val: 2.5 } : (st === 2 ? { val: 3.0 } : (st === 3 ? { val: 2.5 } : { val: 2.0 })));
      },
      render: function (st, mMg) {
        var etUm = (mMg * 0.001 / 50000) * 1e6;
        var vmaxUmS = 200.0;
        var kcatCur = Math.round(vmaxUmS / etUm);
        var svg = svgTopBar('Vòng Quay Tâm Hoạt Động (kcat)', 'Enzyme 50 kDa · Vmax = 12.0 mmol/(L·phút)') +
          '<rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="132" y="54" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Chu kỳ xúc tác bão hòa E + S ⟶ E + P</text>' +
          '<circle cx="132" cy="116" r="34" fill="none" stroke="#0284c7" stroke-width="2.4" stroke-dasharray="6 3"/>' +
          '<circle cx="132" cy="116" r="18" fill="rgba(124,58,237,0.22)" stroke="#7c3aed" stroke-width="2"/>' +
          '<circle cx="98" cy="116" r="6" fill="#d97706"/>' +
          '<circle cx="166" cy="116" r="6" fill="#10b981"/>' +
          '<text x="132" y="120" font-size="9.4" font-weight="800" fill="#7c3aed" text-anchor="middle">E</text>' +
          '<text x="132" y="176" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Khối lượng phân tử: 50 kDa</text>' +
          '<text x="132" y="200" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">[E]t đang thử = ' + etUm.toFixed(3) + ' μM</text>' +
          '<text x="132" y="224" font-size="9.4" font-weight="750" fill="#059669" text-anchor="middle">Tốc độ cố định Vmax = 200 μM/s</text>' +
          '<rect x="258" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="381" y="54" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Đồng bộ đơn vị mol và giây</text>' +
          '<text x="381" y="80" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Đang đặt m = ' + mMg.toFixed(1) + ' mg trong 1.0 L</text>' +
          '<text x="381" y="106" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">' + (atLeast(st, 1) ? 'Tại 2.0 mg/L: [E]t = 0.040 μM' : 'Mỗi phân tử mang 1 tâm hoạt động') + '</text>' +
          '<text x="381" y="132" font-size="9.4" font-weight="750" fill="#7c3aed" text-anchor="middle">' + (atLeast(st, 2) ? '12.0 mmol/(L·phút) = 200 μM/s' : 'Cần đổi phút sang giây (÷ 60)') + '</text>' +
          '<text x="381" y="158" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">' + (atLeast(st, 3) ? 'kcat = 200 μM/s ÷ 0.040 μM' : 'kcat thử = ' + kcatCur + ' vòng/giây') + '</text>' +
          '<text x="381" y="184" font-size="9.4" font-weight="750" fill="var(--muted)" text-anchor="middle">Đơn vị chuẩn quốc tế: s⁻¹</text>' +
          (st === 4 ? '<rect x="274" y="201" width="214" height="23" rx="6" fill="#10b981"/><text x="381" y="216.5" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Hằng số kcat = 5000 s⁻¹ ★</text>' : '') +
          svgStageBanner(st, [
            'Bước 0: Thay đổi hàm lượng enzyme m để thấy cùng Vmax nhưng ít enzyme hơn thì kcat lớn hơn',
            'Bước 1: Với m = 2.0 mg/L và M = 50000 g/mol, nồng độ tâm xúc tác [E]t = 0.040 μM',
            'Bước 2: Đổi Vmax = 12.0 mmol/(L·phút) chia 60 giây được Vmax = 200 μM/s',
            'Bước 3: Lập tỉ số vòng quay tâm hoạt động kcat = 200 ÷ 0.040',
            'Bước 4: Chốt hằng số xúc tác của enzyme kcat = 5000 s⁻¹ ★'
          ]);
        var readout = st < 4
          ? 'Ở hàm lượng thử <b>' + mMg.toFixed(1) + ' mg/L</b> (<code>[E]t = ' + etUm.toFixed(3) + ' μM</code>): số vòng quay tương ứng là <code>' + kcatCur + ' s⁻¹</code>.'
          : 'Tại <b>2.0 mg/L</b> (<code>[E]t = 0.040 μM</code>, <code>Vmax = 200 μM/s</code>): <b>kcat = 5000 s⁻¹</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 410: CẬN HUYẾT WRIGHT, NGUY CƠ BỆNH LẶN, CHỌN GIỐNG & DI TRUYỀN LD
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_410_wright_qtl_ld'] = [
    '🖼️ <b>Bước 0/4:</b> Thay đổi độ dài số nút cá thể <code>n</code> trên mỗi vòng đường đi phả hệ để quan sát xác suất đồng nhất do nguồn gốc (<code>IBD</code>) suy giảm theo lũy thừa <code>(1/2)ⁿ</code>.',
    '👣 <b>Bước 1/4:</b> Dựng phả hệ hôn nhân anh chị em họ đời thứ nhất: bố <code>P₁</code> và mẹ <code>P₂</code> có chung hai tổ tiên độc lập là ông nội <code>G₁</code> và bà nội <code>G₂</code> (<code>F = 0</code>).',
    '🔎 <b>Bước 2/4:</b> Đếm số cá thể trên vòng nối từ bố qua tổ tiên tới mẹ (<code>P₁ ← B₁ ← G → B₂ → P₂</code>): mỗi nhánh vòng đi qua đúng <code>n = 5</code> nút cá thể.',
    '📐 <b>Bước 3/4:</b> Áp dụng công thức đường đi Wright cho riêng từng tổ tiên chung: mỗi vòng đóng góp <code>(1/2)⁵ × (1 + 0) = 1/32 = 0.03125</code>.',
    '🎯 <b>Bước 4/4:</b> Cộng gộp hai vòng tổ tiên độc lập <code>1/32 + 1/32 = 2/32</code> xác định hệ số cận huyết của đứa con là <b>F = 1/16</b> (<code>0.0625</code>)!'
  ];

  window.VIZ_REGISTRY['bio_410_wright_qtl_ld'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Sơ đồ vòng phả hệ cận huyết Sewall Wright và phép tính hệ số F = 1/16',
      sliderLabel: 'Số nút cá thể trên 1 vòng tổ tiên n:',
      min: 3, max: 6, step: 1, initVal: 3,
      formatVal: function (v) { return 'n = ' + v + ' nút'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 3 } : (st === 1 ? { val: 4 } : (st === 2 ? { val: 4 } : (st === 3 ? { val: 6 } : { val: 5 })));
      },
      render: function (st, n) {
        var oneDen = Math.pow(2, n);
        var twoDen = oneDen / 2;
        var fCur = 2.0 / oneDen;
        var svg = svgTopBar('Vòng Phả Hệ Cận Huyết Wright', 'Công thức F = ∑ (1/2)ⁿ(1 + F_A)') +
          '<rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="132" y="54" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Hai vòng IBD qua Ông G₁ &amp; Bà G₂</text>' +
          '<polyline points="84,150 84,112 110,76 180,112 180,150" fill="none" stroke="#0284c7" stroke-width="2.1"/>' +
          '<polyline points="84,150 84,112 154,76 180,112 180,150" fill="none" stroke="#d97706" stroke-width="2.1" stroke-dasharray="4 2"/>' +
          '<line x1="84" y1="150" x2="132" y2="180" stroke="#7c3aed" stroke-width="1.8"/>' +
          '<line x1="180" y1="150" x2="132" y2="180" stroke="#7c3aed" stroke-width="1.8"/>' +
          '<rect x="102" y="68" width="16" height="16" rx="2" fill="#0284c7"/>' +
          '<circle cx="154" cy="76" r="8" fill="#d97706"/>' +
          '<rect x="76" y="104" width="16" height="16" rx="2" fill="#64748b"/>' +
          '<circle cx="180" cy="112" r="8" fill="#64748b"/>' +
          '<rect x="76" y="142" width="16" height="16" rx="2" fill="#7c3aed"/>' +
          '<circle cx="180" cy="150" r="8" fill="#7c3aed"/>' +
          '<polygon points="132,171 141,180 132,189 123,180" fill="#10b981"/>' +
          '<text x="132" y="206" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Đang quét bậc vòng n = ' + n + ' nút</text>' +
          '<text x="132" y="226" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Ông G₁ &amp; Bà G₂ không cận huyết</text>' +
          '<rect x="258" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="381" y="54" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Tính hệ số đồng nhất alen IBD</text>' +
          '<text x="381" y="80" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">1 vòng n=' + n + ': (1/2)^' + n + ' = 1/' + oneDen + '</text>' +
          '<text x="381" y="106" font-size="9.4" font-weight="750" fill="#d97706" text-anchor="middle">2 vòng chung ông bà: 1/' + twoDen + ' (' + fCur.toFixed(4) + ')</text>' +
          '<text x="381" y="132" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">' + (atLeast(st, 1) ? 'Anh chị em họ đời 1: P₁–B₁–G–B₂–P₂' : 'Bậc càng xa thì F giảm theo 1/2') + '</text>' +
          '<text x="381" y="158" font-size="9.4" font-weight="800" fill="#7c3aed" text-anchor="middle">' + (atLeast(st, 2) ? 'Số nút chuẩn trên mỗi vòng: n = 5' : 'Đếm cả bố P₁, tổ tiên G và mẹ P₂') + '</text>' +
          '<text x="381" y="184" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">' + (atLeast(st, 3) ? 'Mỗi tổ tiên đóng góp (1/2)⁵ = 1/32' : 'Cộng hai nhánh tổ tiên G₁ và G₂') + '</text>' +
          (st === 4 ? '<rect x="268" y="201" width="226" height="23" rx="6" fill="#10b981"/><text x="381" y="216.5" font-size="9.6" font-weight="900" fill="#ffffff" text-anchor="middle">Hệ số Wright F = 1/16 (0.0625) ★</text>' : '') +
          svgStageBanner(st, [
            'Bước 0: Thay đổi số nút n trên vòng phả hệ để xem quy luật suy giảm xác suất (1/2)ⁿ',
            'Bước 1: Xác định 2 tổ tiên chung độc lập của anh chị em họ đời 1 là Ông G₁ và Bà G₂',
            'Bước 2: Mỗi đường nối P₁ – B₁ – G – B₂ – P₂ chứa đúng n = 5 nút cá thể',
            'Bước 3: Riêng từng tổ tiên đóng góp (1/2)⁵ = 1/32 = 0.03125',
            'Bước 4: Cộng hai tổ tiên 1/32 + 1/32 chốt hệ số cận huyết F = 1/16 (0.0625) ★'
          ]);
        var readout = st < 4
          ? 'Với bậc thử <b>n = ' + n + ' nút</b>: mỗi tổ tiên cho <code>1/' + oneDen + '</code>, tổng hai tổ tiên là <code>1/' + twoDen + ' = ' + fCur.toFixed(4) + '</code>.'
          : 'Hôn nhân anh chị em họ đời thứ nhất (<code>n = 5</code>, <code>2</code> tổ tiên): <b>F = 1/16</b> (<code>0.0625</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 410-2: Recessive Disease Risk Amplification under Inbreeding */
  window.VARIANT_STAGE_CAPTIONS['410-2'] = {
    title: 'Khuếch Đại Nguy Cơ Bệnh Lặn Dưới Nội Phối: P(aa) = q²(1 − F) + q·F',
    guide: 'Kéo thanh trượt tần số alen lặn q để thấy alen bệnh càng hiếm trong quần thể thì hôn nhân cận huyết (F = 1/16) càng làm tăng vọt tỉ số nguy cơ.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt tần số alen bệnh lặn <code>q</code> để so sánh cột xác suất mắc bệnh <code>aa</code> khi ngẫu phối (<code>F = 0</code>) với khi cận huyết (<code>F = 1/16</code>).',
      '👣 <b>Bước 1/4:</b> Tại tần số đề bài <code>q = 0.04</code>, xác suất sinh con bệnh <code>aa</code> trong hôn nhân ngẫu phối là <code>P₀(aa) = q² = 0.04² = 0.0016</code>.',
      '🔎 <b>Bước 2/4:</b> Khi cận huyết <code>F = 1/16 = 0.0625</code>, phần ngẫu nhiên còn <code>q²(1 − F) = 0.0015</code> và phần đồng nhất nguồn gốc thêm <code>q·F = 0.0025</code>.',
      '📐 <b>Bước 3/4:</b> Tổng xác suất sinh con bệnh khi cận huyết là <code>P_F(aa) = 0.0015 + 0.0025 = 0.0040</code>; lập tỉ số <code>0.0040 ÷ 0.0016</code>.',
      '🎯 <b>Bước 4/4:</b> Nguy cơ sinh con mắc bệnh di truyền lặn tăng gấp <b>2.5 lần</b> so với hôn nhân ngẫu phối trong cùng quần thể!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['410-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Biểu đồ so sánh xác suất bệnh lặn aa giữa ngẫu phối và cận huyết Wright',
      sliderLabel: 'Tần số alen lặn gây bệnh q:',
      min: 0.02, max: 0.12, step: 0.02, initVal: 0.10,
      formatVal: function (v) { return 'q = ' + v.toFixed(2); },
      stagePreset: function (st) {
        return st === 0 ? { val: 0.10 } : (st === 1 ? { val: 0.08 } : (st === 2 ? { val: 0.08 } : (st === 3 ? { val: 0.06 } : { val: 0.04 })));
      },
      render: function (st, q) {
        var f = 0.0625;
        var p0 = q * q;
        var pf = p0 * (1 - f) + q * f;
        var ratio = pf / p0;
        var scaleMax = Math.max(pf * 1.15, 0.005);
        var h0 = Math.max(8, (p0 / scaleMax) * 96).toFixed(1);
        var hf = Math.max(12, (pf / scaleMax) * 96).toFixed(1);
        var svg = svgTopBar('Nguy Cơ Bệnh Lặn Nội Phối (F = 1/16)', 'P(aa) = q²(1 − F) + q·F') +
          '<rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="132" y="54" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">So sánh P₀(aa) và P_F(aa)</text>' +
          '<line x1="48" y1="184" x2="218" y2="184" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<rect x="74" y="' + (184 - parseFloat(h0)).toFixed(1) + '" width="42" height="' + h0 + '" rx="4" fill="#0284c7"/>' +
          '<rect x="148" y="' + (184 - parseFloat(hf)).toFixed(1) + '" width="42" height="' + hf + '" rx="4" fill="#dc2626"/>' +
          '<text x="95" y="202" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">F = 0</text>' +
          '<text x="169" y="202" font-size="9.4" font-weight="750" fill="#dc2626" text-anchor="middle">F = 1/16</text>' +
          '<text x="132" y="225" font-size="9.4" font-weight="800" fill="#7c3aed" text-anchor="middle">Hệ số tăng hiện tại: ' + ratio.toFixed(2) + ' lần</text>' +
          '<rect x="258" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="381" y="54" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Tách thành phần xác suất Wright</text>' +
          '<text x="381" y="80" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Đang thử tần số q = ' + q.toFixed(2) + '</text>' +
          '<text x="381" y="106" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Ngẫu phối q² = ' + p0.toFixed(4) + '</text>' +
          '<text x="381" y="132" font-size="9.4" font-weight="750" fill="#dc2626" text-anchor="middle">Cận huyết P_F = ' + pf.toFixed(4) + '</text>' +
          '<text x="381" y="158" font-size="9.4" font-weight="800" fill="#7c3aed" text-anchor="middle">' + (atLeast(st, 2) ? 'Tại q=0.04: 0.0015 + 0.0025 = 0.0040' : 'Hạng tử IBD q·F chi phối khi q nhỏ') + '</text>' +
          '<text x="381" y="184" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">' + (atLeast(st, 3) ? 'Tỉ số: 0.0040 ÷ 0.0016' : 'Tỉ số P_F ÷ P₀ = 1 − F + F/q') + '</text>' +
          (st === 4 ? '<rect x="272" y="201" width="218" height="23" rx="6" fill="#10b981"/><text x="381" y="216.5" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Nguy cơ tăng gấp 2.5 lần ★</text>' : '') +
          svgStageBanner(st, [
            'Bước 0: Trượt q về phía nhỏ để thấy alen hiếm bị nội phối khuếch đại nguy cơ rất mạnh',
            'Bước 1: Tại q = 0.04, xác suất mắc bệnh nền khi ngẫu phối là P₀ = 0.04² = 0.0016',
            'Bước 2: Với F = 1/16, P_F(aa) = 0.0016×(15/16) + 0.04×(1/16) = 0.0015 + 0.0025',
            'Bước 3: Tổng nguy cơ cận huyết P_F = 0.0040 đem chia cho nguy cơ nền 0.0016',
            'Bước 4: Xác suất sinh con mắc bệnh lặn cao gấp 2.5 lần ngẫu phối ★'
          ]);
        var readout = st < 4
          ? 'Tại <b>q = ' + q.toFixed(2) + '</b>: ngẫu phối <code>P₀ = ' + p0.toFixed(4) + '</code>, cận huyết <code>P_F = ' + pf.toFixed(4) + '</code> (gấp <code>' + ratio.toFixed(2) + ' lần</code>).'
          : 'Tại <b>q = 0.04, F = 1/16</b>: <code>P_F ÷ P₀ = 0.0040 ÷ 0.0016</code> = <b>2.5 lần</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };
  /* Variant 410-3: Breeder's Equation R = h^2 * S in Tilapia Selection */
  window.VARIANT_STAGE_CAPTIONS['410-3'] = {
    title: 'Phương Trình Chọn Giống R = h²·S & Phân Tách Phương Sai Cộng Gộp Đàn Cá Rô Phi',
    guide: 'Kéo thanh trượt khối lượng trung bình đàn bố mẹ được chọn M(chọn) để quan sát sự dịch chuyển trung bình đời con F₁ theo hệ số di truyền nghĩa hẹp h².',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt khối lượng bố mẹ chọn giống <code>M(chọn)</code> trên đàn cá gốc <code>M₀ = 500 g</code> để quan sát mức dịch chuyển đường cong kiểu hình đời <code>F₁</code>.',
      '👣 <b>Bước 1/4:</b> Tách riêng phương sai di truyền cộng gộp truyền ổn định qua giao tử: <code>V_A = V_P − V_E − (V_D + V_I) = 1600 − 700 − 260 = 640 g²</code>.',
      '🔎 <b>Bước 2/4:</b> Tính hệ số di truyền nghĩa hẹp (không cộng <code>V_D + V_I</code>!): <code>h² = V_A ÷ V_P = 640 ÷ 1600 = 0.40</code>.',
      '📐 <b>Bước 3/4:</b> Với đàn bố mẹ ưu tú <code>M(chọn) = 650 g</code>, hiệu số chọn lọc là <code>S = 650 − 500 = 150 g</code> ⇒ đáp ứng <code>R = 0.40 × 150 = 60 g</code>.',
      '🎯 <b>Bước 4/4:</b> Cộng đáp ứng chọn lọc vào trung bình quần thể gốc <code>M₁ = 500 + 60</code> chốt khối lượng kỳ vọng đời <code>F₁</code> là <b>560 g</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['410-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Đồ thị phân bố chuẩn chọn giống cá rô phi theo phương trình R = h2 S',
      sliderLabel: 'Khối lượng bố mẹ ưu tú M(chọn) (g):',
      min: 550, max: 700, step: 25, initVal: 575,
      formatVal: function (v) { return v + ' g'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 575 } : (st === 1 ? { val: 600 } : (st === 2 ? { val: 625 } : (st === 3 ? { val: 675 } : { val: 650 })));
      },
      render: function (st, mSel) {
        var h2 = 0.40;
        var sDiff = mSel - 500;
        var rGain = h2 * sDiff;
        var m1Cur = 500 + rGain;
        var bx = function (m) { return (36 + ((m - 400) / 340) * 192).toFixed(1); };
        var bell = function (mean) {
          var pts = [];
          for (var m = 410; m < 735; m += 15) {
            var z = (m - mean) / 40.0;
            var y = 170 - 82 * Math.exp(-0.5 * z * z);
            pts.push(bx(m) + ',' + y.toFixed(1));
          }
          return pts.join(' ');
        };
        var svg = svgTopBar('Chọn Giống Định Lượng R = h² · S', 'M₀ = 500 g · V_P = 1600 g²') +
          '<rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="132" y="54" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Dịch chuyển phân bố P ⟶ F₁</text>' +
          '<line x1="34" y1="170" x2="232" y2="170" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<polyline points="' + bell(500) + '" fill="none" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="4 3"/>' +
          '<polyline points="' + bell(m1Cur) + '" fill="none" stroke="#059669" stroke-width="2.3"/>' +
          '<line x1="' + bx(mSel) + '" y1="78" x2="' + bx(mSel) + '" y2="170" stroke="#d97706" stroke-width="2"/>' +
          '<text x="92" y="188" font-size="9.4" font-weight="700" fill="#0284c7" text-anchor="middle">M₀=500</text>' +
          '<text x="186" y="188" font-size="9.4" font-weight="700" fill="#d97706" text-anchor="middle">Chọn ' + mSel + '</text>' +
          '<text x="132" y="208" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Hiệu số S = ' + sDiff + ' g ⟶ R = ' + rGain.toFixed(0) + ' g</text>' +
          '<text x="132" y="227" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">Trung bình F₁ thử: ' + m1Cur.toFixed(0) + ' g</text>' +
          '<rect x="258" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="381" y="54" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Tách phương sai cộng gộp V_A</text>' +
          '<rect x="279" y="64" width="82" height="14" rx="3" fill="#10b981"/>' +
          '<rect x="361" y="64" width="33" height="14" rx="3" fill="#d97706"/>' +
          '<rect x="394" y="64" width="89" height="14" rx="3" fill="#94a3b8"/>' +
          '<text x="381" y="98" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">V_P=1600 | V_E=700 | V_D+I=260</text>' +
          '<text x="381" y="124" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">' + (atLeast(st, 1) ? 'V_A = 1600 − 700 − 260 = 640 g²' : 'Xanh: V_A · Cam: V_D+I · Xám: V_E') + '</text>' +
          '<text x="381" y="150" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">' + (atLeast(st, 2) ? 'Hệ số h² = 640 ÷ 1600 = 0.40' : 'Chỉ dùng h² nghĩa hẹp = V_A ÷ V_P') + '</text>' +
          '<text x="381" y="178" font-size="9.4" font-weight="800" fill="#7c3aed" text-anchor="middle">' + (atLeast(st, 3) ? 'M(chọn)=650 ⇒ S=150 g, R=60 g' : 'R = h² × (M(chọn) − M₀)') + '</text>' +
          (st === 4 ? '<rect x="274" y="201" width="214" height="23" rx="6" fill="#10b981"/><text x="381" y="216.5" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Khối lượng F₁ M₁ = 560 g ★</text>' : '') +
          svgStageBanner(st, [
            'Bước 0: Kéo ngưỡng M(chọn) để xem đỉnh phân bố F₁ dịch chuyển theo tỉ lệ h²·S',
            'Bước 1: Trừ bỏ phương sai môi trường và trội–át chế: V_A = 1600 − 700 − 260 = 640 g²',
            'Bước 2: Hệ số di truyền nghĩa hẹp h² = 640 ÷ 1600 = 0.40',
            'Bước 3: Với M(chọn) = 650 g ⇒ S = 150 g và đáp ứng chọn lọc R = 0.40 × 150 = 60 g',
            'Bước 4: Khối lượng trung bình kỳ vọng ở đời con F₁ là M₁ = 500 + 60 = 560 g ★'
          ]);
        var readout = st < 4
          ? 'Thử <b>M(chọn) = ' + mSel + ' g</b> (<code>S = ' + sDiff + ' g</code>): với <code>h² = 0.40</code>, đáp ứng <code>R = ' + rGain.toFixed(0) + ' g</code> cho <code>M₁ = ' + m1Cur.toFixed(0) + ' g</code>.'
          : 'Với <b>M(chọn) = 650 g</b> (<code>h² = 0.40, S = 150 g</code>): <code>R = 60 g</code> ⇒ <b>M₁ = 560 g</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 410-4: Linkage Disequilibrium Decay D_t = D0 * (1 - r)^t */
  window.VARIANT_STAGE_CAPTIONS['410-4'] = {
    title: 'Suy Giảm Mất Cân Bằng Liên Kết (LD): D_t = D₀ · (1 − r)ᵗ Qua Ngẫu Phối',
    guide: 'Kéo thanh trượt thế hệ ngẫu phối t để theo dõi tốc độ tái tổ hợp (r = 0.20) bào mòn hệ số mất cân bằng liên kết D_t về 0.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt số thế hệ ngẫu phối <code>t</code> để quan sát sự bào mòn mất cân bằng liên kết giữa hai lôcut có tần số hoán vị <code>r = 0.20</code>.',
      '👣 <b>Bước 1/4:</b> Tính hệ số mất cân bằng ban đầu ở <code>t = 0</code> bằng định thức giao tử: <code>D₀ = 0.52×0.22 − 0.08×0.18 = 0.1144 − 0.0144 = 0.100</code>.',
      '🔎 <b>Bước 2/4:</b> Mỗi thế hệ ngẫu phối làm <code>D</code> giữ lại tỉ lệ không tái tổ hợp <code>1 − r = 0.80</code> ⇒ sau một thế hệ còn <code>D₁ = 0.100 × 0.80 = 0.080</code>.',
      '📐 <b>Bước 3/4:</b> Áp dụng quy luật lũy thừa cho thế hệ thứ hai (<code>t = 2</code>): <code>D₂ = D₀ × (1 − r)² = 0.100 × (0.80)² = 0.100 × 0.64</code>.',
      '🎯 <b>Bước 4/4:</b> Sau hai thế hệ ngẫu phối liên tiếp, hệ số mất cân bằng liên kết giảm xuống còn <b>D₂ = 0.064</b> (<code>8/125</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['410-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Đồ thị suy giảm hệ số mất cân bằng liên kết LD theo thế hệ ngẫu phối',
      sliderLabel: 'Thế hệ ngẫu phối t:',
      min: 0, max: 5, step: 1, initVal: 3,
      formatVal: function (v) { return 't = ' + v + ' thế hệ'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 3 } : (st === 1 ? { val: 0 } : (st === 2 ? { val: 1 } : (st === 3 ? { val: 4 } : { val: 2 })));
      },
      render: function (st, t) {
        var d0 = 0.10;
        var dt = d0 * Math.pow(0.80, t);
        var tx = function (g) { return (58 + (g / 5.0) * 168).toFixed(1); };
        var dy = function (d) { return (186 - (d / 0.11) * 106).toFixed(1); };
        var pts = [];
        for (var g = 0; g < 6; g++) {
          pts.push(tx(g) + ',' + dy(0.10 * Math.pow(0.80, g)));
        }
        var svg = svgTopBar('Suy Giảm Mất Cân Bằng Liên Kết LD', 'Tần số hoán vị r = 0.20') +
          '<rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="132" y="54" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Đường phân rã D_t = D₀·(1 − r)ᵗ</text>' +
          '<line x1="58" y1="78" x2="58" y2="186" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<line x1="58" y1="186" x2="232" y2="186" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<text x="52" y="92" font-size="9.4" font-weight="700" fill="#0284c7" text-anchor="end">0.10</text>' +
          '<text x="52" y="138" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">0.05</text>' +
          '<text x="52" y="186" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">0</text>' +
          '<text x="58" y="204" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="middle">t=0</text>' +
          '<text x="125" y="204" font-size="9.4" font-weight="700" fill="#059669" text-anchor="middle">t=2</text>' +
          '<text x="226" y="204" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="middle">t=5</text>' +
          '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#0284c7" stroke-width="2.3"/>' +
          '<circle cx="' + tx(t) + '" cy="' + dy(dt) + '" r="' + (st === 4 ? '6.2' : '5') + '" fill="' + (st === 4 ? '#10b981' : '#7c3aed') + '" stroke="#ffffff" stroke-width="1.5"/>' +
          '<text x="132" y="226" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Mỗi thế hệ giữ lại 1 − r = 80%</text>' +
          '<rect x="258" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="381" y="54" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Định thức giao tử &amp; Lũy thừa</text>' +
          '<text x="381" y="80" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">AB=0.52, ab=0.22 | Ab=0.08, aB=0.18</text>' +
          '<text x="381" y="106" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">' + (atLeast(st, 1) ? 'D₀ = 0.1144 − 0.0144 = 0.100' : 'D₀ = p(AB)p(ab) − p(Ab)p(aB)') + '</text>' +
          '<text x="381" y="132" font-size="9.4" font-weight="750" fill="#7c3aed" text-anchor="middle">Đang đo tại t = ' + t + ': D_t = ' + dt.toFixed(4) + '</text>' +
          '<text x="381" y="158" font-size="9.4" font-weight="750" fill="#d97706" text-anchor="middle">' + (atLeast(st, 2) ? 'Sau 1 thế hệ: D₁ = 0.080' : 'Trao đổi chéo phá vỡ tổ hợp cis/trans') + '</text>' +
          '<text x="381" y="184" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">' + (atLeast(st, 3) ? 'Tại t = 2: 0.100 × 0.80² = 0.100 × 0.64' : 'Công thức tổng quát: D₀ × 0.80ᵗ') + '</text>' +
          (st === 4 ? '<rect x="274" y="201" width="214" height="23" rx="6" fill="#10b981"/><text x="381" y="216.5" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Hệ số LD D₂ = 0.064 ★</text>' : '') +
          svgStageBanner(st, [
            'Bước 0: Kéo số thế hệ t để thấy tái tổ hợp r = 0.20 làm D_t tiệm cận dần về 0',
            'Bước 1: Hiệu tích chéo giao tử cho D₀ = 0.52×0.22 − 0.08×0.18 = 0.100',
            'Bước 2: Hệ số bảo toàn không hoán vị sau mỗi thế hệ là 1 − r = 0.80',
            'Bước 3: Sau 2 thế hệ ngẫu phối: D₂ = 0.100 × (0.80)² = 0.100 × 0.64',
            'Bước 4: Chốt hệ số mất cân bằng liên kết D₂ = 0.064 (8/125) ★'
          ]);
        var readout = st < 4
          ? 'Tại thế hệ thử <b>t = ' + t + '</b>: hệ số mất cân bằng liên kết là <code>D_' + t + ' = ' + dt.toFixed(4) + '</code>.'
          : 'Sau <b>t = 2 thế hệ</b> (<code>D₀ = 0.100, r = 0.20</code>): <code>D₂ = 0.100 × 0.64</code> = <b>0.064</b> (<code>8/125</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 411: ĐỆM BICARBONAT MÁU, LỌC MAO MẠCH STARLING, ECG & NGUYÊN LÝ FICK
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_411_bicarb_starling'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt phân áp <code>pCO₂</code> động mạch (khi giữ <code>[HCO₃⁻] = 24.0 mM</code>) để quan sát sự dịch chuyển kim chỉ thị trên thang đo toan–kiềm sinh lý.',
    '👣 <b>Bước 1/4:</b> Trong cơn hen phế quản cấp tính, co thắt đường thở làm ứ trệ thông khí phế nang khiến <code>pCO₂</code> tăng vọt lên <code>80.0 mmHg</code> khi thận chưa kịp bù.',
    '🔎 <b>Bước 2/4:</b> Đổi áp suất riêng phần sang nồng độ <code>CO₂</code> hòa tan ở <code>37 °C</code>: <code>0.03 × pCO₂ = 0.03 × 80.0 = 2.40 mM</code>.',
    '📐 <b>Bước 3/4:</b> Tính tỉ số bazơ/axit trong phương trình Henderson–Hasselbalch: <code>24.0 ÷ 2.40 = 10.0</code> ⇒ <code>log₁₀(10.0) = 1.00</code>.',
    '🎯 <b>Bước 4/4:</b> Cộng với hằng số <code>pKa = 6.10</code> xác định chính xác độ toan máu động mạch trong cơn hen cấp là <b>pH = 7.1</b> (<code>7.10</code>)!'
  ];

  window.VIZ_REGISTRY['bio_411_bicarb_starling'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Thang đo pH máu động mạch hệ đệm bicarbonat Henderson–Hasselbalch trong cơn hen cấp',
      sliderLabel: 'Phân áp pCO₂ động mạch (mmHg):',
      min: 20, max: 90, step: 10, initVal: 40,
      formatVal: function (v) { return v + ' mmHg'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 40 } : (st === 1 ? { val: 50 } : (st === 2 ? { val: 60 } : (st === 3 ? { val: 60 } : { val: 80 })));
      },
      render: function (st, pco2) {
        var co2Dis = 0.03 * pco2;
        var ratio = 24.0 / co2Dis;
        var phCur = 6.10 + (Math.log(ratio) / Math.LN10);
        var px = Math.max(40, Math.min(224, 40 + ((phCur - 6.80) / 1.00) * 184)).toFixed(1);
        var svg = svgTopBar('Hệ Đệm Bicarbonat Máu (37 °C)', '[HCO₃⁻] = 24.0 mM · pKa = 6.10') +
          '<rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="132" y="54" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Thang đo toan–kiềm máu động mạch</text>' +
          '<text x="54" y="84" font-size="9.4" font-weight="700" fill="#dc2626" text-anchor="middle">Toan 6.8</text>' +
          '<text x="150" y="84" font-size="9.4" font-weight="700" fill="#059669" text-anchor="middle">Chuẩn 7.4</text>' +
          '<text x="216" y="84" font-size="9.4" font-weight="700" fill="#7c3aed" text-anchor="middle">7.8</text>' +
          '<rect x="40" y="96" width="100" height="16" rx="4" fill="rgba(239,68,68,0.28)" stroke="#dc2626" stroke-width="1"/>' +
          '<rect x="140" y="96" width="24" height="16" rx="2" fill="rgba(16,185,129,0.35)" stroke="#059669" stroke-width="1.2"/>' +
          '<rect x="164" y="96" width="60" height="16" rx="4" fill="rgba(124,58,237,0.24)" stroke="#7c3aed" stroke-width="1"/>' +
          '<polygon points="' + px + ',114 ' + (parseFloat(px) - 7).toFixed(1) + ',128 ' + (parseFloat(px) + 7).toFixed(1) + ',128" fill="var(--fg)"/>' +
          '<text x="132" y="152" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Đang xét pCO₂ = ' + pco2 + ' mmHg</text>' +
          '<text x="132" y="178" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">CO₂ tan = 0.03 × ' + pco2 + ' = ' + co2Dis.toFixed(2) + ' mM</text>' +
          '<text x="132" y="204" font-size="9.4" font-weight="800" fill="#7c3aed" text-anchor="middle">Tỉ số đệm = ' + ratio.toFixed(2) + ' : 1</text>' +
          '<text x="132" y="226" font-size="9.4" font-weight="750" fill="var(--muted)" text-anchor="middle">Cố định [HCO₃⁻] = 24.0 mM</text>' +
          '<rect x="258" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="381" y="54" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Phương trình Henderson–Hasselbalch</text>' +
          '<text x="381" y="80" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">pH = 6.10 + log₁₀([HCO₃⁻] ÷ CO₂ tan)</text>' +
          '<text x="381" y="106" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">pH đang đo = ' + phCur.toFixed(2) + '</text>' +
          '<text x="381" y="132" font-size="9.4" font-weight="750" fill="#dc2626" text-anchor="middle">' + (atLeast(st, 1) ? 'Hen cấp ứ khí: pCO₂ = 80.0 mmHg' : 'Sinh lý bình thường: pCO₂ = 40 mmHg') + '</text>' +
          '<text x="381" y="158" font-size="9.4" font-weight="750" fill="#7c3aed" text-anchor="middle">' + (atLeast(st, 2) ? 'Ở 80 mmHg: CO₂ tan = 2.40 mM' : 'Tăng pCO₂ làm mẫu số axit tăng lên') + '</text>' +
          '<text x="381" y="184" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">' + (atLeast(st, 3) ? '24.0 ÷ 2.40 = 10.0 ⟶ log₁₀(10) = 1.00' : 'Bù thận cần nhiều giờ đến nhiều ngày') + '</text>' +
          (st === 4 ? '<rect x="272" y="201" width="218" height="23" rx="6" fill="#10b981"/><text x="381" y="216.5" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Toan hô hấp cấp: pH = 7.1 ★</text>' : '') +
          svgStageBanner(st, [
            'Bước 0: Kéo pCO₂ tăng dần để thấy ứ đọng CO₂ đẩy kim máu sang vùng nhiễm toan hô hấp',
            'Bước 1: Cơn hen cấp làm pCO₂ vọt lên 80.0 mmHg trong khi [HCO₃⁻] vẫn ở 24.0 mM',
            'Bước 2: Nồng độ CO₂ hòa tan dạng axit là 0.03 × 80.0 = 2.40 mM',
            'Bước 3: Tỉ số đệm giảm từ 20 xuống 24.0 ÷ 2.40 = 10.0 ⇒ log₁₀(10.0) = 1.00',
            'Bước 4: Chốt độ toan máu động mạch pH = 6.10 + 1.00 = 7.1 (7.10) ★'
          ]);
        var readout = st < 4
          ? 'Ở <b>pCO₂ = ' + pco2 + ' mmHg</b>: <code>CO₂ tan = ' + co2Dis.toFixed(2) + ' mM</code>, tỉ số <code>' + ratio.toFixed(1) + '</code> cho <code>pH = ' + phCur.toFixed(2) + '</code>.'
          : 'Ở cơn hen cấp <b>pCO₂ = 80.0 mmHg</b> (<code>[HCO₃⁻] = 24.0 mM</code>): <code>6.10 + log₁₀(10.0)</code> ⇒ <b>pH = 7.1</b> (<code>7.10</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 411-2: Starling Capillary Net Filtration Pressure */
  window.VARIANT_STAGE_CAPTIONS['411-2'] = {
    title: 'Cân Bằng Lực Starling Mao Mạch: Áp Suất Thủy Tĩnh vs Áp Suất Keo Huyết Tương',
    guide: 'Trượt áp suất thủy tĩnh lòng mao mạch Pc dọc từ đầu tiểu tĩnh mạch (15 mmHg) tới đầu tiểu động mạch (35 mmHg) để xem sự đảo chiều lọc–tái hấp thu.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt áp suất thủy tĩnh lòng mạch <code>Pc</code> dọc mao mạch để quan sát sự đối kháng giữa mũi tên đẩy dịch ra và mũi tên kéo dịch vào.',
      '👣 <b>Bước 1/4:</b> Xác định bốn thành phần Starling tại đầu tiểu động mạch: <code>Pc = 35.0</code>, <code>Pi = 2.0</code>, <code>πc = 25.0</code> và <code>πi = 3.0 mmHg</code> (<code>σ = 1.0</code>).',
      '🔎 <b>Bước 2/4:</b> Tính độ chênh áp suất thủy tĩnh đẩy dịch từ lòng mạch ra khoảng kẽ: <code>ΔP = Pc − Pi = 35.0 − 2.0 = 33.0 mmHg</code>.',
      '📐 <b>Bước 3/4:</b> Tính độ chênh áp suất keo protein giữ dịch ở lại lòng mạch: <code>Δπ = πc − πi = 25.0 − 3.0 = 22.0 mmHg</code>.',
      '🎯 <b>Bước 4/4:</b> Lấy hiệu số <code>NFP = 33.0 − 22.0</code> xác định áp suất lọc ròng tại đầu tiểu động mạch là <b>11 mmHg</b> (<code>11.0 mmHg</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['411-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Sơ đồ bốn áp suất Starling qua thành mao mạch và áp suất lọc ròng NFP',
      sliderLabel: 'Áp suất thủy tĩnh mao mạch Pc (mmHg):',
      min: 15, max: 35, step: 5, initVal: 25,
      formatVal: function (v) { return v.toFixed(1) + ' mmHg'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 25 } : (st === 1 ? { val: 20 } : (st === 2 ? { val: 30 } : (st === 3 ? { val: 30 } : { val: 35 })));
      },
      render: function (st, pc) {
        var dp = pc - 2.0;
        var dpi = 25.0 - 3.0;
        var nfp = dp - dpi;
        var dirTxt = nfp > 0 ? 'Lọc dịch ra mô kẽ' : 'Tái hấp thu về mạch';
        var svg = svgTopBar('Áp Suất Lọc Ròng Starling Mao Mạch', 'Pi = 2.0 · πc = 25.0 · πi = 3.0 mmHg') +
          '<rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="132" y="54" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Lòng mao mạch &amp; Khoảng dịch kẽ</text>' +
          '<rect x="30" y="96" width="204" height="44" rx="14" fill="rgba(239,68,68,0.16)" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 3"/>' +
          '<line x1="92" y1="112" x2="92" y2="164" stroke="#dc2626" stroke-width="2.4"/>' +
          '<polygon points="92,168 87,159 97,159" fill="#dc2626"/>' +
          '<line x1="172" y1="164" x2="172" y2="112" stroke="#0284c7" stroke-width="2.4"/>' +
          '<polygon points="172,108 167,117 177,117" fill="#0284c7"/>' +
          '<text x="132" y="82" font-size="9.4" font-weight="750" fill="#dc2626" text-anchor="middle">Pc đang đặt = ' + pc.toFixed(1) + ' mmHg</text>' +
          '<text x="132" y="184" font-size="9.4" font-weight="800" fill="' + (nfp > 0 ? '#dc2626' : '#0284c7') + '" text-anchor="middle">' + dirTxt + '</text>' +
          '<text x="132" y="206" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">ΔP = ' + dp.toFixed(1) + ' | Δπ = 22.0 mmHg</text>' +
          '<text x="132" y="226" font-size="9.4" font-weight="800" fill="#7c3aed" text-anchor="middle">NFP đang thử = ' + (nfp > 0 ? '+' : '') + nfp.toFixed(1) + ' mmHg</text>' +
          '<rect x="258" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="381" y="54" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Cân bằng hợp lực Starling</text>' +
          '<text x="381" y="80" font-size="9.4" font-weight="750" fill="#dc2626" text-anchor="middle">Lực đẩy ra: Pc + πi = ' + (pc + 3.0).toFixed(1) + ' mmHg</text>' +
          '<text x="381" y="106" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Lực kéo vào: πc + Pi = 27.0 mmHg</text>' +
          '<text x="381" y="132" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">' + (atLeast(st, 2) ? 'Đầu động mạch: ΔP = 35.0 − 2.0 = 33.0' : 'NFP = (Pc − Pi) − (πc − πi)') + '</text>' +
          '<text x="381" y="158" font-size="9.4" font-weight="750" fill="#7c3aed" text-anchor="middle">' + (atLeast(st, 3) ? 'Hiệu áp keo: Δπ = 25.0 − 3.0 = 22.0' : 'Albumin huyết tương tạo áp suất keo πc') + '</text>' +
          '<text x="381" y="184" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">' + (atLeast(st, 3) ? 'NFP = 33.0 − 22.0 mmHg' : 'Đầu tĩnh mạch Pc giảm ⟶ tái hấp thu') + '</text>' +
          (st === 4 ? '<rect x="272" y="201" width="218" height="23" rx="6" fill="#10b981"/><text x="381" y="216.5" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Áp suất lọc NFP = 11 mmHg ★</text>' : '') +
          svgStageBanner(st, [
            'Bước 0: Trượt Pc dọc mao mạch để đối chiếu lực lọc dịch ra và lực hút dịch vào',
            'Bước 1: Đầu tiểu động mạch có Pc = 35.0, Pi = 2.0, πc = 25.0 và πi = 3.0 mmHg',
            'Bước 2: Chênh lệch thủy tĩnh đẩy dịch ra ngoài là ΔP = 35.0 − 2.0 = 33.0 mmHg',
            'Bước 3: Chênh lệch áp suất keo hút dịch vào trong là Δπ = 25.0 − 3.0 = 22.0 mmHg',
            'Bước 4: Chốt áp suất lọc ròng Starling NFP = 33.0 − 22.0 = 11 mmHg ★'
          ]);
        var readout = st < 4
          ? 'Tại vị trí thử <b>Pc = ' + pc.toFixed(1) + ' mmHg</b>: <code>ΔP = ' + dp.toFixed(1) + ' mmHg</code> đối kháng <code>Δπ = 22.0 mmHg</code> cho <code>NFP = ' + nfp.toFixed(1) + ' mmHg</code>.'
          : 'Tại đầu tiểu động mạch (<b>Pc = 35.0 mmHg</b>): <code>NFP = 33.0 − 22.0</code> = <b>11 mmHg</b> (<code>11.0 mmHg</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 411-3: ECG R-R Interval & Echocardiogram Cardiac Output */
  window.VARIANT_STAGE_CAPTIONS['411-3'] = {
    title: 'Băng Điện Tâm Đồ ECG (25.0 mm/s) & Siêu Âm Thất Trái Tính Cung Lượng Tim CO',
    guide: 'Kéo thanh trượt khoảng cách đỉnh R–R trên giấy ECG chuẩn 25.0 mm/s để thấy tần số tim HR và cung lượng tim CO biến thiên nghịch đảo với chu kỳ T.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt khoảng cách giữa hai đỉnh sóng <code>R–R</code> trên băng giấy điện tâm đồ <code>25.0 mm/s</code> để quan sát sự thay đổi tần số đập của thất trái.',
      '👣 <b>Bước 1/4:</b> Với khoảng <code>R–R = 20.0 mm</code> và tốc độ giấy <code>25.0 mm/s</code>, thời gian một chu kỳ tim là <code>T = 20.0 ÷ 25.0 = 0.80 s</code> ⇒ <code>HR = 60 ÷ 0.80 = 75 nhịp/phút</code>.',
      '🔎 <b>Bước 2/4:</b> Từ siêu âm tim thất trái, thể tích máu bơm ra trong một nhát bóp tâm thu là <code>SV = EDV − ESV = 120 − 48 = 72 mL/nhịp</code>.',
      '📐 <b>Bước 3/4:</b> Nhân tần số tim với thể tích tâm thu: <code>CO = HR × SV = 75 × 72 mL/phút</code> rồi chia <code>1000</code> để quy đổi sang đơn vị <code>L/phút</code>.',
      '🎯 <b>Bước 4/4:</b> Phép nhân <code>75 × 72 = 5400 mL/phút</code> xác định chính xác cung lượng tim của bệnh nhân là <b>CO = 5.4 L/phút</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['411-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Băng giấy điện tâm đồ ECG khoảng R-R và siêu âm thất trái tính cung lượng tim',
      sliderLabel: 'Khoảng R–R trên giấy ECG (mm):',
      min: 15.0, max: 25.0, step: 2.5, initVal: 25.0,
      formatVal: function (v) { return v.toFixed(1) + ' mm'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 25.0 } : (st === 1 ? { val: 22.5 } : (st === 2 ? { val: 22.5 } : (st === 3 ? { val: 17.5 } : { val: 20.0 })));
      },
      render: function (st, rr) {
        var tSec = rr / 25.0;
        var hr = 60.0 / tSec;
        var sv = 72.0;
        var coL = (hr * sv) / 1000.0;
        var r2x = Math.round(68 + (rr / 25.0) * 116);
        var wave = 'M34,124 L46,124 Q52,114 58,124 L63,124 L65,132 L68,78 L72,138 L76,124 L88,124 Q98,110 108,124 L' +
          (r2x - 22) + ',124 Q' + (r2x - 16) + ',114 ' + (r2x - 10) + ',124 L' + (r2x - 5) + ',124 L' + (r2x - 3) + ',132 L' +
          r2x + ',78 L' + (r2x + 4) + ',138 L' + (r2x + 8) + ',124 L228,124';
        var svg = svgTopBar('Điện Tâm Đồ ECG &amp; Cung Lượng Tim', 'Giấy 25.0 mm/s · EDV=120, ESV=48 mL') +
          '<rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="132" y="54" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Băng ECG chuẩn 25.0 mm/s</text>' +
          '<rect x="28" y="66" width="208" height="86" rx="6" fill="rgba(239,68,68,0.06)" stroke="rgba(239,68,68,0.35)" stroke-width="1"/>' +
          '<path d="' + wave + '" fill="none" stroke="#dc2626" stroke-width="2.1" stroke-linejoin="round"/>' +
          '<line x1="68" y1="74" x2="' + r2x + '" y2="74" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="3 2"/>' +
          '<text x="132" y="174" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Khoảng R–R thử = ' + rr.toFixed(1) + ' mm</text>' +
          '<text x="132" y="200" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">T = ' + tSec.toFixed(2) + ' s ⟶ HR = ' + Math.round(hr) + ' nhịp/phút</text>' +
          '<text x="132" y="225" font-size="9.4" font-weight="750" fill="var(--muted)" text-anchor="middle">EDV = 120 mL · ESV = 48 mL</text>' +
          '<rect x="258" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="381" y="54" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Thể tích tâm thu &amp; Lưu lượng</text>' +
          '<text x="381" y="80" font-size="9.4" font-weight="750" fill="#7c3aed" text-anchor="middle">SV = EDV − ESV = 120 − 48 = 72 mL</text>' +
          '<text x="381" y="106" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">CO đang thử = ' + coL.toFixed(2) + ' L/phút</text>' +
          '<text x="381" y="132" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">' + (atLeast(st, 1) ? 'Tại R–R = 20.0 mm: T = 0.80 s, HR = 75' : 'Chu kỳ T = (R–R) ÷ tốc độ giấy') + '</text>' +
          '<text x="381" y="158" font-size="9.4" font-weight="750" fill="#d97706" text-anchor="middle">' + (atLeast(st, 2) ? 'Mỗi nhịp thất trái tống ra 72 mL' : 'Phân suất tống máu EF = 72 ÷ 120 = 60%') + '</text>' +
          '<text x="381" y="184" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">' + (atLeast(st, 3) ? 'CO = 75 × 72 ÷ 1000 L/phút' : 'Đổi mL/phút sang L/phút (÷ 1000)') + '</text>' +
          (st === 4 ? '<rect x="270" y="201" width="222" height="23" rx="6" fill="#10b981"/><text x="381" y="216.5" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Cung lượng tim CO = 5.4 L/phút ★</text>' : '') +
          svgStageBanner(st, [
            'Bước 0: Trượt khoảng R–R trên giấy ECG để xem tần số tim HR điều khiển lưu lượng',
            'Bước 1: Khoảng R–R = 20.0 mm ở tốc độ 25.0 mm/s ứng với T = 0.80 s ⇒ HR = 75 nhịp/phút',
            'Bước 2: Thể tích tâm thu thất trái là SV = 120 − 48 = 72 mL/nhịp',
            'Bước 3: Nhân HR × SV rồi đổi ra lít: (75 × 72) ÷ 1000',
            'Bước 4: Chốt cung lượng tim CO = 5.4 L/phút (5400 mL/phút) ★'
          ]);
        var readout = st < 4
          ? 'Ở <b>R–R = ' + rr.toFixed(1) + ' mm</b> (<code>HR = ' + Math.round(hr) + ' nhịp/phút</code>, <code>SV = 72 mL</code>): cung lượng thử là <code>' + coL.toFixed(2) + ' L/phút</code>.'
          : 'Với <b>R–R = 20.0 mm</b> (<code>HR = 75 nhịp/phút</code>) và <b>SV = 72 mL</b>: <b>CO = 5.4 L/phút</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 411-4: Fick Principle Cardiac Output during Cycling Exercise */
  window.VARIANT_STAGE_CAPTIONS['411-4'] = {
    title: 'Nguyên Lý Bảo Toàn Khối Lượng Oxy Fick: VO₂ = CO × (Ca − Cv)',
    guide: 'Kéo thanh trượt tốc độ tiêu thụ oxy VO₂ khi đạp xe gắng sức để theo dõi lưu lượng máu tim cần bơm qua phổi để nạp đủ lượng O₂ tiêu hao.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt tốc độ tiêu thụ oxy toàn cơ thể <code>VO₂</code> để quan sát dòng máu tĩnh mạch trộn nhận thêm <code>O₂</code> tại mao mạch phế nang.',
      '👣 <b>Bước 1/4:</b> Ghi nhận hàm lượng oxy máu động mạch rời phổi <code>Ca = 200 mL O₂/L</code> và máu tĩnh mạch trộn trở về phổi <code>Cv = 110 mL O₂/L</code>.',
      '🔎 <b>Bước 2/4:</b> Hiệu số oxy được mỗi lít máu nạp tại phổi (cũng là lượng nhả cho cơ vân) bằng <code>Ca − Cv = 200 − 110 = 90 mL O₂/L</code>.',
      '📐 <b>Bước 3/4:</b> Theo nguyên lý bảo toàn dòng khối Fick tại mức đạp xe <code>VO₂ = 1440 mL O₂/phút</code>: <code>CO = VO₂ ÷ (Ca − Cv) = 1440 ÷ 90</code>.',
      '🎯 <b>Bước 4/4:</b> Thực hiện phép chia bảo toàn oxy xác định cung lượng tim khi vận động là <b>CO = 16 L/phút</b> (<code>16.0 L/phút</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['411-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Sơ đồ nguyên lý Fick trao đổi oxy tại phổi và tính cung lượng tim khi đạp xe',
      sliderLabel: 'Tiêu thụ oxy VO₂ (mL O₂/phút):',
      min: 540, max: 1800, step: 90, initVal: 900,
      formatVal: function (v) { return v + ' mL/phút'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 900 } : (st === 1 ? { val: 1080 } : (st === 2 ? { val: 1170 } : (st === 3 ? { val: 1350 } : { val: 1440 })));
      },
      render: function (st, vo2) {
        var diff = 90.0;
        var coCur = vo2 / diff;
        var svg = svgTopBar('Nguyên Lý Fick Đo Cung Lượng Tim', 'Ca = 200 · Cv = 110 mL O₂/L') +
          '<rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="132" y="54" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Nạp oxy qua mao mạch phế nang</text>' +
          '<circle cx="132" cy="88" r="21" fill="rgba(2,132,199,0.14)" stroke="#0284c7" stroke-width="1.8"/>' +
          '<line x1="132" y1="109" x2="132" y2="128" stroke="#059669" stroke-width="2.3"/>' +
          '<polygon points="132,132 127,124 137,124" fill="#059669"/>' +
          '<rect x="34" y="134" width="98" height="20" rx="6" fill="rgba(2,132,199,0.28)" stroke="#0284c7" stroke-width="1.4"/>' +
          '<rect x="132" y="134" width="98" height="20" rx="6" fill="rgba(239,68,68,0.28)" stroke="#dc2626" stroke-width="1.4"/>' +
          '<text x="132" y="176" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Tĩnh mạch trộn vào: Cv = 110 mL/L</text>' +
          '<text x="132" y="200" font-size="9.4" font-weight="750" fill="#dc2626" text-anchor="middle">Động mạch rời phổi: Ca = 200 mL/L</text>' +
          '<text x="132" y="224" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">Dòng nạp VO₂ = ' + vo2 + ' mL/phút</text>' +
          '<rect x="258" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="381" y="54" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Bảo toàn khối lượng oxy Fick</text>' +
          '<text x="381" y="80" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Công thức: CO = VO₂ ÷ (Ca − Cv)</text>' +
          '<text x="381" y="106" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">Lưu lượng đang thử = ' + coCur.toFixed(1) + ' L/phút</text>' +
          '<text x="381" y="132" font-size="9.4" font-weight="750" fill="#7c3aed" text-anchor="middle">' + (atLeast(st, 1) ? 'Ca = 200 mL O₂/L | Cv = 110 mL O₂/L' : 'Đo Cv từ catheter động mạch phổi') + '</text>' +
          '<text x="381" y="158" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">' + (atLeast(st, 2) ? 'Mỗi lít máu nạp 200 − 110 = 90 mL O₂' : 'Hiệu số chiết tách ΔC = Ca − Cv') + '</text>' +
          '<text x="381" y="184" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">' + (atLeast(st, 3) ? 'Tại VO₂ = 1440: CO = 1440 ÷ 90' : 'Đơn vị mL O₂ triệt tiêu còn L/phút') + '</text>' +
          (st === 4 ? '<rect x="270" y="201" width="222" height="23" rx="6" fill="#10b981"/><text x="381" y="216.5" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Cung lượng tim CO = 16 L/phút ★</text>' : '') +
          svgStageBanner(st, [
            'Bước 0: Tăng VO₂ để thấy tim phải tăng mạnh lưu lượng bơm nhằm cung cấp đủ oxy cho cơ',
            'Bước 1: Máu tĩnh mạch trộn mang 110 mL O₂/L vào phổi và rời đi với 200 mL O₂/L',
            'Bước 2: Mỗi lít máu trao đổi đúng Ca − Cv = 200 − 110 = 90 mL O₂',
            'Bước 3: Với VO₂ = 1440 mL O₂/phút, lập thương số CO = 1440 ÷ 90',
            'Bước 4: Chốt cung lượng tim theo nguyên lý Fick CO = 16 L/phút ★'
          ]);
        var readout = st < 4
          ? 'Với mức thử <b>VO₂ = ' + vo2 + ' mL O₂/phút</b> và <code>Ca − Cv = 90 mL O₂/L</code>: cung lượng tim tương ứng là <code>' + coCur.toFixed(1) + ' L/phút</code>.'
          : 'Khi đạp xe <b>VO₂ = 1440 mL O₂/phút</b> (<code>Ca − Cv = 90 mL/L</code>): <code>1440 ÷ 90</code> ⇒ <b>CO = 16 L/phút</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 412: TIN SINH HỌC NEEDLEMAN–WUNSCH, JUKES–CANTOR, BAMHI & STOP CODON
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_412_bioinfo_clock'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt mặt sóng quy hoạch động <code>w</code> để điền dần bảng điểm Needleman–Wunsch cho <code>ATGCA</code> và <code>AGCA</code> (khớp <code>+2</code>, lệch <code>−1</code>, gap <code>−2</code>).',
    '👣 <b>Bước 1/4:</b> Khởi tạo hàng và cột biên phạt khoảng trống bội số <code>−2</code>; sau khớp đầu <code>A=A (+2)</code>, chèn gap đối diện <code>T</code> cho ô <code>(2,1) = 0</code>.',
    '🔎 <b>Bước 2/4:</b> Từ ô <code>(2,1) = 0</code>, bước chéo khớp đúng cặp <code>G=G (+2)</code> nâng điểm tối ưu tại ô <code>(3,2)</code> lên <code>0 + 2 = +2</code>.',
    '📐 <b>Bước 3/4:</b> Tiếp tục đi chéo khớp cặp <code>C=C (+2)</code> đưa ô <code>(4,3)</code> đạt <code>+4</code>, vượt trội hơn mọi nhánh chèn thêm khoảng trống phụ.',
    '🎯 <b>Bước 4/4:</b> Bước chéo cuối khớp <code>A=A (+2)</code> tại ô đích <code>(5,4)</code> hoàn tất gióng hàng <code>ATGCA / A−GCA</code> với tổng điểm tối ưu <b>6 điểm</b> (<code>+6 điểm</code>)!'
  ];

  window.VIZ_REGISTRY['bio_412_bioinfo_clock'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Ma trận quy hoạch động gióng hàng toàn cục Needleman–Wunsch ATGCA và AGCA',
      sliderLabel: 'Mặt sóng quy hoạch động w (i + j):',
      min: 2, max: 9, step: 1, initVal: 2,
      formatVal: function (v) { return 'w = ' + v; },
      stagePreset: function (st) {
        return st === 0 ? { val: 2 } : (st === 1 ? { val: 4 } : (st === 2 ? { val: 6 } : (st === 3 ? { val: 8 } : { val: 9 })));
      },
      render: function (st, w) {
        var mat = [
          [0, -2, -4, -6, -8],
          [-2, 2, 0, -2, -4],
          [-4, 0, 1, -1, -3],
          [-6, -2, 2, 0, -2],
          [-8, -4, 0, 4, 2],
          [-10, -6, -2, 2, 6]
        ];
        var s1 = ['−', 'A', 'T', 'G', 'C', 'A'];
        var s2 = ['−', 'A', 'G', 'C', 'A'];
        var onPath = function (r, c) {
          return (r === 0 && c === 0) || (r === 1 && c === 1) || (r === 2 && c === 1) ||
                 (r === 3 && c === 2) || (r === 4 && c === 3) || (r === 5 && c === 4);
        };
        var cells = [];
        for (var j = 0; j < 5; j++) {
          cells.push('<text x="' + (72 + j * 36) + '" y="62" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">' + s2[j] + '</text>');
        }
        for (var i = 0; i < 6; i++) {
          var ry = 86 + i * 24;
          cells.push('<text x="36" y="' + ry + '" font-size="9.5" font-weight="800" fill="#7c3aed" text-anchor="middle">' + s1[i] + '</text>');
          for (var c = 0; c < 5; c++) {
            var cx = 72 + c * 36;
            var shown = atMost(i + c, w);
            var isOpt = shown && atLeast(st, 3) && onPath(i, c);
            if (isOpt) {
              cells.push('<rect x="' + (cx - 14) + '" y="' + (ry - 13) + '" width="28" height="18" rx="4" fill="' + (i === 5 && c === 4 && st === 4 ? '#10b981' : 'rgba(16,185,129,0.22)') + '"/>');
            }
            var v = mat[i][c];
            var txt = shown ? (v > 0 ? '+' + v : (v < 0 ? '−' + Math.abs(v) : '0')) : '·';
            var col = (i === 5 && c === 4 && st === 4) ? '#ffffff' : (shown ? 'var(--fg)' : 'var(--muted)');
            cells.push('<text x="' + cx + '" y="' + ry + '" font-size="9.4" font-weight="750" fill="' + col + '" text-anchor="middle">' + txt + '</text>');
          }
        }
        var svg = svgTopBar('Quy Hoạch Động Needleman–Wunsch', 'Khớp +2 · Lệch −1 · Gap −2') +
          '<rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          cells.join('') +
          '<rect x="258" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="381" y="54" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Truy vết gióng hàng toàn cục</text>' +
          '<text x="381" y="80" font-size="9.4" font-weight="750" fill="#7c3aed" text-anchor="middle">Trình tự dọc S₁: 5\'-ATGCA-3\' (5 nu)</text>' +
          '<text x="381" y="106" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Trình tự ngang S₂: 5\'-AGCA-3\' (4 nu)</text>' +
          '<text x="381" y="132" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Mặt sóng hiện tại: i + j ≤ ' + w + '</text>' +
          '<text x="381" y="158" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">' + (atLeast(st, 2) ? 'Gióng tối ưu: ATGCA / A−GCA' : 'F(i,j) = max(chéo, trên−2, trái−2)') + '</text>' +
          '<text x="381" y="184" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">' + (atLeast(st, 3) ? '4 cặp khớp (+8) và 1 gap (−2)' : 'Ô (1,1) khớp A=A đạt +2 điểm') + '</text>' +
          (st === 4 ? '<rect x="268" y="201" width="226" height="23" rx="6" fill="#10b981"/><text x="381" y="216.5" font-size="9.7" font-weight="900" fill="#ffffff" text-anchor="middle">Điểm tối ưu Score = 6 điểm ★</text>' : '') +
          svgStageBanner(st, [
            'Bước 0: Kéo mặt sóng w để điền tuần tự ma trận điểm quy hoạch động từ góc gốc (0,0)',
            'Bước 1: Sau khớp A=A (+2), bước chèn gap đối diện T giữ ô (2,1) ở mức 0 điểm',
            'Bước 2: Đi chéo khớp G=G (+2) nâng điểm tại ô (3,2) lên +2',
            'Bước 3: Đi chéo khớp C=C (+2) nâng điểm tại ô (4,3) lên +4',
            'Bước 4: Khớp cuối A=A (+2) tại ô đích (5,4) chốt tổng điểm tối ưu = 6 điểm (+6) ★'
          ]);
        var readout = st < 4
          ? 'Mặt sóng <b>w = ' + w + '</b>: biên khởi tạo phạt gap <code>−2</code> mỗi bước, quy tắc chuyển trạng thái chọn nhánh điểm cao nhất tại từng ô.'
          : 'Ô đích <b>(5,4)</b> (gióng hàng <code>ATGCA</code> vs <code>A−GCA</code>: <code>4 × (+2) + 1 × (−2)</code>): <b>Score = 6 điểm</b> (<code>+6 điểm</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 412-2: Jukes-Cantor Multiple-Hit Evolutionary Distance Correction */
  window.VARIANT_STAGE_CAPTIONS['412-2'] = {
    title: 'Hiệu Chỉnh Đột Biến Chồng Lấp Jukes–Cantor: d = −(3/4) · ln(1 − 4p/3)',
    guide: 'Kéo thanh trượt số vị trí khác biệt quan sát được m trên đoạn 500 bp để so sánh tỉ lệ sai khác biểu kiến p với khoảng cách tiến hóa thực d.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt số vị trí khác biệt quan sát được <code>m</code> trên <code>L = 500 bp</code> để thấy đường cong Jukes–Cantor tách dần lên trên đường thẳng <code>d = p</code>.',
      '👣 <b>Bước 1/4:</b> Với <code>75</code> vị trí khác biệt trên <code>500 bp</code> không có khoảng trống, tỉ lệ sai khác biểu kiến là <code>p = 75 ÷ 500 = 0.15</code>.',
      '🔎 <b>Bước 2/4:</b> Tính biểu thức bên trong lôgarit tự nhiên theo ngưỡng bão hòa <code>3/4</code>: <code>1 − (4/3) × p = 1 − (4/3) × 0.15 = 1 − 0.20 = 0.80</code>.',
      '📐 <b>Bước 3/4:</b> Thay giá trị <code>ln(0.80) = −0.2232</code> vào phương trình Jukes–Cantor: <code>d = −(3/4) × (−0.2232) = 0.75 × 0.2232</code>.',
      '🎯 <b>Bước 4/4:</b> Sau khi bù các đột biến chồng lấp và hồi biến bị che khuất, khoảng cách tiến hóa thực là <b>d = 0.1674</b> thay thế/vị trí!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['412-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Đồ thị hiệu chỉnh khoảng cách tiến hóa phân tử Jukes–Cantor',
      sliderLabel: 'Số vị trí khác biệt m (trên 500 bp):',
      min: 25, max: 200, step: 25, initVal: 100,
      formatVal: function (v) { return v + ' / 500 bp'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 100 } : (st === 1 ? { val: 50 } : (st === 2 ? { val: 125 } : (st === 3 ? { val: 150 } : { val: 75 })));
      },
      render: function (st, m) {
        var p = m / 500.0;
        var dVal = (m === 75) ? 0.1674 : (-0.75 * Math.log(1.0 - (4.0 / 3.0) * p));
        var px = function (pv) { return (58 + (pv / 0.55) * 168).toFixed(1); };
        var dy = function (dv) { return (186 - (dv / 0.95) * 106).toFixed(1); };
        var jcPts = [];
        for (var k = 0; k < 26; k++) {
          var pk = k * 0.02;
          var dk = -0.75 * Math.log(1.0 - (4.0 / 3.0) * pk);
          jcPts.push(px(pk) + ',' + dy(dk));
        }
        var svg = svgTopBar('Khoảng Cách Tiến Hóa Jukes–Cantor', 'Trình tự trực hệ L = 500 bp') +
          '<rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="132" y="54" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Đường cong d(p) vs Đường chéo p</text>' +
          '<line x1="58" y1="78" x2="58" y2="186" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<line x1="58" y1="186" x2="232" y2="186" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<text x="52" y="88" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">0.90</text>' +
          '<text x="52" y="138" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">0.45</text>' +
          '<text x="52" y="186" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="end">0</text>' +
          '<text x="104" y="204" font-size="9.4" font-weight="700" fill="#059669" text-anchor="middle">p=0.15</text>' +
          '<text x="196" y="204" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="middle">0.45</text>' +
          '<line x1="' + px(0) + '" y1="' + dy(0) + '" x2="' + px(0.50) + '" y2="' + dy(0.50) + '" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
          '<polyline points="' + jcPts.join(' ') + '" fill="none" stroke="#0284c7" stroke-width="2.3"/>' +
          '<circle cx="' + px(p) + '" cy="' + dy(dVal) + '" r="' + (st === 4 ? '6.2' : '5') + '" fill="' + (st === 4 ? '#10b981' : '#7c3aed') + '" stroke="#ffffff" stroke-width="1.5"/>' +
          '<text x="132" y="226" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Cong: thực d(p) · Đứt: biểu kiến p</text>' +
          '<rect x="258" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="381" y="54" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Bù đột biến chồng lấp &amp; hồi biến</text>' +
          '<text x="381" y="80" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Đang đo m = ' + m + ' / 500 ⟶ p = ' + p.toFixed(2) + '</text>' +
          '<text x="381" y="106" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">Khoảng cách thử d = ' + dVal.toFixed(4) + '</text>' +
          '<text x="381" y="132" font-size="9.4" font-weight="750" fill="#7c3aed" text-anchor="middle">' + (atLeast(st, 1) ? 'Đề bài m = 75 ⟶ p = 75÷500 = 0.15' : 'Đột biến kép tại 1 vị trí bị che khuất') + '</text>' +
          '<text x="381" y="158" font-size="9.4" font-weight="750" fill="#d97706" text-anchor="middle">' + (atLeast(st, 2) ? '1 − (4/3)×0.15 = 1 − 0.20 = 0.80' : 'd = −(3/4) × ln(1 − 4p/3)') + '</text>' +
          '<text x="381" y="184" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">' + (atLeast(st, 3) ? 'd = −0.75 × (−0.2232)' : 'Ngưỡng bão hòa ngẫu nhiên ở p = 0.75') + '</text>' +
          (st === 4 ? '<rect x="270" y="201" width="222" height="23" rx="6" fill="#10b981"/><text x="381" y="216.5" font-size="9.7" font-weight="900" fill="#ffffff" text-anchor="middle">Khoảng cách thực d = 0.1674 ★</text>' : '') +
          svgStageBanner(st, [
            'Bước 0: Kéo m tăng dần để thấy khoảng cách thực d luôn lớn hơn tỉ lệ sai khác quan sát p',
            'Bước 1: Với 75 vị trí khác nhau trên 500 bp, tỉ lệ khác biệt quan sát p = 0.15',
            'Bước 2: Đại lượng dưới dấu ln là 1 − (4/3)×0.15 = 1 − 0.20 = 0.80',
            'Bước 3: Thay ln(0.80) = −0.2232 vào d = −(3/4) × ln(0.80)',
            'Bước 4: Chốt khoảng cách tiến hóa Jukes–Cantor d = 0.1674 ★'
          ]);
        var readout = st < 4
          ? 'Ở mức thử <b>m = ' + m + ' vị trí</b> (<code>p = ' + p.toFixed(2) + '</code>): khoảng cách hiệu chỉnh Jukes–Cantor là <code>d = ' + dVal.toFixed(4) + '</code>.'
          : 'Với <b>75 / 500 bp</b> (<code>p = 0.15, ln(0.80) = −0.2232</code>): <code>−0.75 × (−0.2232)</code> ⇒ <b>d = 0.1674</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 412-3: BamHI Restriction Digest on Circular Bacterial Chromosome */
  window.VARIANT_STAGE_CAPTIONS['412-3'] = {
    title: 'Tần Suất Cắt Enzyme Giới Hạn BamHI (5\'-GGATCC-3\') Trên Nhiễm Sắc Thể Vòng',
    guide: 'Thay đổi chiều dài trình tự nhận biết k (bp) của enzyme giới hạn để quan sát khoảng cách cắt trung bình 4^k và số đoạn ADN sinh ra từ NST vòng.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Thay đổi chiều dài motif nhận biết <code>k (bp)</code> để quan sát mật độ vết cắt trên nhiễm sắc thể vòng khép kín <code>G = 4.9152 × 10⁶ bp</code>.',
      '👣 <b>Bước 1/4:</b> Enzyme <i>BamHI</i> nhận biết trình tự đặc hiệu <code>5\'-GGATCC-3\'</code> dài <code>k = 6 bp</code>; với <code>4</code> loại nu đẳng xác suất <code>25%</code>, xác suất mỗi vị trí là <code>(1/4)⁶</code>.',
      '🔎 <b>Bước 2/4:</b> Khoảng cách trung bình giữa hai vị trí cắt <i>BamHI</i> kế tiếp trên hệ gen ngẫu nhiên là <code>4⁶ = 4096 bp</code>.',
      '📐 <b>Bước 3/4:</b> Tổng số điểm cắt kỳ vọng trên hệ gen <code>G = 4915200 bp</code> là <code>N = 4915200 ÷ 4096</code>; trên ADN vòng, <code>N</code> vết cắt tạo đúng <code>N</code> đoạn.',
      '🎯 <b>Bước 4/4:</b> Phép chia <code>4915200 ÷ 4096</code> xác định số đoạn cắt ADN kỳ vọng thu được là <b>1200 đoạn</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['412-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Sơ đồ cắt nhiễm sắc thể vòng vi khuẩn bằng enzyme giới hạn BamHI',
      sliderLabel: 'Chiều dài motif nhận biết k (bp):',
      min: 4, max: 8, step: 1, initVal: 5,
      formatVal: function (v) { return 'k = ' + v + ' bp'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 5 } : (st === 1 ? { val: 4 } : (st === 2 ? { val: 7 } : (st === 3 ? { val: 8 } : { val: 6 })));
      },
      render: function (st, k) {
        var stepBp = Math.pow(4, k);
        var nFrag = Math.round(4915200 / stepBp);
        var nTicks = k === 4 ? 16 : (k === 5 ? 12 : (k === 6 ? 10 : (k === 7 ? 6 : 4)));
        var ticks = [];
        for (var t = 0; t < nTicks; t++) {
          var ang = (t / nTicks) * Math.PI * 2;
          var x1 = (132 + 33 * Math.cos(ang)).toFixed(1);
          var y1 = (114 + 33 * Math.sin(ang)).toFixed(1);
          var x2 = (132 + 47 * Math.cos(ang)).toFixed(1);
          var y2 = (114 + 47 * Math.sin(ang)).toFixed(1);
          ticks.push('<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#dc2626" stroke-width="2.2"/>');
        }
        var svg = svgTopBar('Cắt NST Vòng Bằng Enzyme Giới Hạn', 'Hệ gen G = 4.9152 × 10⁶ bp') +
          '<rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="132" y="54" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">NST vòng khép kín (A=T=G=C=25%)</text>' +
          '<circle cx="132" cy="114" r="40" fill="none" stroke="#0284c7" stroke-width="4.5"/>' +
          ticks.join('') +
          '<text x="132" y="180" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">ADN vòng: n nhát cắt = n đoạn</text>' +
          '<text x="132" y="203" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Motif ' + k + ' bp ⟶ cách đều ' + stepBp + ' bp</text>' +
          '<text x="132" y="225" font-size="9.4" font-weight="800" fill="#7c3aed" text-anchor="middle">Kỳ vọng đang thử: ' + nFrag + ' đoạn</text>' +
          '<rect x="258" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="381" y="54" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Xác suất tổ hợp &amp; Hình học vòng</text>' +
          '<text x="381" y="80" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">Xác suất mỗi nu xác định = 1/4</text>' +
          '<text x="381" y="106" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">' + (atLeast(st, 1) ? 'BamHI (5\'-GGATCC-3\'): k = 6 bp' : 'Đang quét enzyme nhận biết k = ' + k + ' bp') + '</text>' +
          '<text x="381" y="132" font-size="9.4" font-weight="750" fill="#7c3aed" text-anchor="middle">' + (atLeast(st, 2) ? 'Bước cắt BamHI: 4⁶ = 4096 bp' : 'Chu kỳ gặp motif: 4^k bp') + '</text>' +
          '<text x="381" y="158" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">' + (atLeast(st, 3) ? 'Số điểm cắt: 4915200 ÷ 4096' : 'Tổng chiều dài G = 4915200 bp') + '</text>' +
          '<text x="381" y="184" font-size="9.4" font-weight="750" fill="#dc2626" text-anchor="middle">Cảnh giác bẫy ADN thẳng (n + 1)!</text>' +
          (st === 4 ? '<rect x="272" y="201" width="218" height="23" rx="6" fill="#10b981"/><text x="381" y="216.5" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Kỳ vọng 1200 đoạn ADN ★</text>' : '') +
          svgStageBanner(st, [
            'Bước 0: Thay đổi chiều dài motif k để thấy mỗi thêm 1 bp làm số đoạn cắt giảm đi 4 lần',
            'Bước 1: Trình tự đối xứng ngược BamHI 5\'-GGATCC-3\' gồm đúng k = 6 cặp bazơ',
            'Bước 2: Xác suất xuất hiện tại mỗi vị trí là (1/4)⁶ = 1 / 4096',
            'Bước 3: Trên NST vòng 4915200 bp, số đoạn bằng đúng số điểm cắt 4915200 ÷ 4096',
            'Bước 4: Chốt số đoạn cắt kỳ vọng thu được là 1200 đoạn ★'
          ]);
        var readout = st < 4
          ? 'Với motif thử <b>k = ' + k + ' bp</b> (bước lặp <code>' + stepBp + ' bp</code>): NST vòng <code>4.9152 Mb</code> bị chia thành <code>' + nFrag + ' đoạn</code>.'
          : 'Với <i>BamHI</i> (<b>k = 6 bp</b>, bước cắt <code>4096 bp</code>) trên NST vòng: <code>4915200 ÷ 4096</code> = <b>1200 đoạn</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 412-4: Stop Codon Probability in A-U Rich Random mRNA */
  window.VARIANT_STAGE_CAPTIONS['412-4'] = {
    title: 'Xác Suất Gặp Bộ Ba Kết Thúc (UAA, UAG, UGA) Trên mARN Ngẫu Nhiên Giàu A–U',
    guide: 'Kéo thanh trượt hàm lượng mỗi bazơ A = U (với G = X = 50% − A) để xem thiên lệch thành phần A–U làm tăng xác suất xuất hiện codon kết thúc.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt tỉ lệ bazơ <code>A = U</code> (khi <code>G = X = 50% − A</code>) để quan sát sự biến thiên chiều cao ba cột xác suất <code>UAA</code>, <code>UAG</code> và <code>UGA</code>.',
      '👣 <b>Bước 1/4:</b> Với phân tử mARN giàu <code>A–U</code> của đề bài, xác suất độc lập tại mỗi vị trí ribônuclêôtit là <code>p(A) = p(U) = 0.30</code> và <code>p(G) = p(X) = 0.20</code>.',
      '🔎 <b>Bước 2/4:</b> Tính xác suất bộ ba kết thúc <i>ochre</i> <code>UAA</code> theo quy tắc nhân độc lập: <code>P(UAA) = 0.30 × 0.30 × 0.30 = 0.027 = 2.7%</code>.',
      '📐 <b>Bước 3/4:</b> Tính xác suất hai bộ ba <i>amber</i> <code>UAG</code> và <i>opal</i> <code>UGA</code>: <code>P(UAG) = P(UGA) = 0.30 × 0.30 × 0.20 = 0.018 = 1.8%</code> mỗi bộ.',
      '🎯 <b>Bước 4/4:</b> Cộng ba biến cố xung khắc <code>2.7% + 1.8% + 1.8%</code> xác định tổng xác suất gặp bộ ba kết thúc là <b>6.3%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['412-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Biểu đồ xác suất ba bộ ba kết thúc UAA UAG UGA trên mARN giàu A-U',
      sliderLabel: 'Tỉ lệ mỗi bazơ A = U (%):',
      min: 15, max: 35, step: 5, initVal: 25,
      formatVal: function (v) { return 'A = U = ' + v + '% (G = X = ' + (50 - v) + '%)'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 25 } : (st === 1 ? { val: 20 } : (st === 2 ? { val: 20 } : (st === 3 ? { val: 35 } : { val: 30 })));
      },
      render: function (st, auPct) {
        var gxPct = 50 - auPct;
        var pa = auPct / 100.0;
        var pg = gxPct / 100.0;
        var pUAA = pa * pa * pa * 100.0;
        var pUAG = pa * pa * pg * 100.0;
        var pUGA = pa * pg * pa * 100.0;
        var pStop = pUAA + pUAG + pUGA;
        var bh = function (v) { return Math.max(8, (v / 4.8) * 92).toFixed(1); };
        var h1 = bh(pUAA), h2 = bh(pUAG), h3 = bh(pUGA);
        var svg = svgTopBar('Xác Suất Bộ Ba Kết Thúc &amp; Khung Đọc ORF', '3 Stop Codon: UAA · UAG · UGA') +
          '<rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="132" y="54" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Đóng góp từng bộ ba kết thúc</text>' +
          '<line x1="44" y1="172" x2="224" y2="172" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<rect x="60" y="' + (172 - parseFloat(h1)).toFixed(1) + '" width="32" height="' + h1 + '" rx="4" fill="#dc2626"/>' +
          '<rect x="118" y="' + (172 - parseFloat(h2)).toFixed(1) + '" width="32" height="' + h2 + '" rx="4" fill="#d97706"/>' +
          '<rect x="176" y="' + (172 - parseFloat(h3)).toFixed(1) + '" width="32" height="' + h3 + '" rx="4" fill="#7c3aed"/>' +
          '<text x="76" y="190" font-size="9.4" font-weight="750" fill="#dc2626" text-anchor="middle">UAA</text>' +
          '<text x="134" y="190" font-size="9.4" font-weight="750" fill="#d97706" text-anchor="middle">UAG</text>' +
          '<text x="192" y="190" font-size="9.4" font-weight="750" fill="#7c3aed" text-anchor="middle">UGA</text>' +
          '<text x="132" y="210" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">A=U=' + auPct + '% · G=X=' + gxPct + '%</text>' +
          '<text x="132" y="229" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Tổng P(Stop) thử = ' + pStop.toFixed(2) + '%</text>' +
          '<rect x="258" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="381" y="54" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Quy tắc nhân &amp; cộng xác suất</text>' +
          '<text x="381" y="80" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">UAA=' + pUAA.toFixed(2) + '% | UAG=' + pUAG.toFixed(2) + '% | UGA=' + pUGA.toFixed(2) + '%</text>' +
          '<text x="381" y="106" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">' + (atLeast(st, 1) ? 'Mốc đề bài: A = U = 0.30, G = X = 0.20' : 'MARN đẳng xác suất 25%: 3/64 = 4.69%') + '</text>' +
          '<text x="381" y="132" font-size="9.4" font-weight="800" fill="#dc2626" text-anchor="middle">' + (atLeast(st, 2) ? 'P(UAA) = 0.30 × 0.30 × 0.30 = 2.7%' : 'UAA chứa cả 3 nu thuộc nhóm giàu A–U') + '</text>' +
          '<text x="381" y="158" font-size="9.4" font-weight="750" fill="#d97706" text-anchor="middle">' + (atLeast(st, 3) ? 'P(UAG) = P(UGA) = 0.30² × 0.20 = 1.8%' : 'UAG và UGA đều gồm 2 nu A/U và 1 nu G') + '</text>' +
          '<text x="381" y="184" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">' + (atLeast(st, 3) ? 'Tổng xung khắc: 2.7% + 1.8% + 1.8%' : 'Xác suất Stop cao làm ngắn ORF ngẫu nhiên') + '</text>' +
          (st === 4 ? '<rect x="274" y="201" width="214" height="23" rx="6" fill="#10b981"/><text x="381" y="216.5" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Xác suất P(Stop) = 6.3% ★</text>' : '') +
          svgStageBanner(st, [
            'Bước 0: Tăng tỉ lệ A = U để thấy cả ba cột bộ ba kết thúc vượt mốc chuẩn 4.69%',
            'Bước 1: Ghi nhận tần số bazơ độc lập: p(A) = p(U) = 0.30 và p(G) = p(X) = 0.20',
            'Bước 2: Riêng bộ ba UAA chiếm xác suất 0.30³ = 0.027 = 2.7%',
            'Bước 3: Hai bộ ba UAG và UGA mỗi bộ chiếm 0.30 × 0.30 × 0.20 = 0.018 = 1.8%',
            'Bước 4: Cộng ba nhánh 2.7% + 1.8% + 1.8% chốt xác suất kết thúc = 6.3% ★'
          ]);
        var readout = st < 4
          ? 'Với <b>A = U = ' + auPct + '%</b> (<code>G = X = ' + gxPct + '%</code>): tổng xác suất rơi vào một trong ba bộ ba kết thúc là <code>' + pStop.toFixed(2) + '%</code>.'
          : 'Với mARN giàu <code>A–U</code> (<b>A = U = 30%, G = X = 20%</b>): <code>2.7% + 1.8% + 1.8%</code> = <b>6.3%</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };
})();
