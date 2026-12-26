/* ==========================================================================
   SINH HỌC OLYMPIAD STUDIO v6.0 — INTERACTIVE 5-STAGE SVG VIRTUAL LABS (EXT 1: 109..113)
   5 Primary Virtual Labs (109..113) + 15 Variant Virtual Labs (109-2..113-4)
   20 Labs × 5 Stages = 100 States • 100% Pure Offline Vector Biology & Glassware SVG
   viewBox="0 0 520 276" • Zero Stage-0 Spoilers • Stage-4 Canonical Lock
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
    if (Array.isArray(config.modes) && config.modes.length) {
      modesHtml = '<div class="ctrl-row" style="gap:5px;justify-content:flex-start;flex-wrap:wrap;">' +
        config.modes.map(function (m, idx) {
          return '<button type="button" class="btn-strip-action bio-mode-btn ' + (idx === mode ? 'active-tool' : '') + '" data-m="' + idx + '">' + m + '</button>';
        }).join('') +
        '</div>';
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

  function svgStepBox(y, h, txt, col, fillBg, isWin) {
    if (isWin) {
      return '<rect x="274" y="' + y + '" width="220" height="' + h + '" rx="7" fill="#10b981"/>' +
        '<text x="384" y="' + (y + h * 0.64).toFixed(1) + '" font-size="10" font-weight="900" fill="#ffffff" text-anchor="middle">' + txt + '</text>';
    }
    return '<rect x="274" y="' + y + '" width="220" height="' + h + '" rx="7" fill="' + (fillBg || 'var(--card-alt)') + '" stroke="' + (col || 'var(--border)') + '" stroke-width="1.3"/>' +
      '<text x="384" y="' + (y + h * 0.63).toFixed(1) + '" font-size="9.5" font-weight="800" fill="' + (col || 'var(--fg)') + '" text-anchor="middle">' + txt + '</text>';
  }

  /* ==========================================================================
     TOPIC 109: VI KHUẨN E. COLI, THỰC KHUẨN THỂ T4, PASTEUR & LYSOZYME (109-1..109-4)
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_109_microbe_phage'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt thời gian nuôi cấy <code>t</code> ở <code>37 °C</code> để quan sát quần thể trực khuẩn <i>E. coli</i> nhân đôi theo cấp số nhân từ nhóm giống ban đầu.',
    '👣 <b>Bước 1/4:</b> Xác lập thông số sinh trưởng chuẩn: quần thể xuất phát từ <code>N₀ = 15</code> tế bào với thời gian thế hệ <code>g = 20 phút</code> (mỗi thế hệ tăng gấp đôi).',
    '🔎 <b>Bước 2/4:</b> Đổi thời gian nuôi <code>t = 2 giờ = 120 phút</code> để tính tổng số lần phân đôi liên tiếp của trực khuẩn: <code>n = t ÷ g = 120 ÷ 20 = 6</code> thế hệ.',
    '📐 <b>Bước 3/4:</b> Tính hệ số khuếch đại nhị phân sau <code>n = 6</code> chu kỳ trực phân không có tế bào chết: <code>2⁶ = 64</code> tế bào con cháu từ mỗi tế bào gốc.',
    '🎯 <b>Bước 4/4:</b> Nhân số tế bào ban đầu với hệ số lũy thừa nhị phân chốt tổng quân số thu được: <code>N = 15 × 64 =</code> <b>960 tế bào</b>!'
  ];

  window.VIZ_REGISTRY['bio_109_microbe_phage'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình phân đôi nhân sơ E. coli theo cấp số nhân 2 mũ n',
      sliderLabel: 'Thời gian nuôi cấy t (phút):',
      min: 0, max: 140, step: 20, initVal: 60,
      formatVal: function (t) { return t + ' phút (n = ' + Math.round(t / 20) + ' thế hệ)'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 60 } : (st === 1 ? { val: 20 } : (st === 2 ? { val: 80 } : (st === 3 ? { val: 100 } : { val: 120 })));
      },
      render: function (st, t) {
        var n = Math.round(t / 20);
        var mult = Math.pow(2, n);
        var totalN = 15 * mult;
        var drawCount = Math.min(36, 3 + n * 5);
        var rods = [];
        for (var i = 0; i < drawCount; i++) {
          var ang = i * 2.39996;
          var rad = 11 * Math.pow(i + 0.6, 0.5);
          var cx = 134 + rad * Math.cos(ang);
          var cy = 134 + rad * Math.sin(ang) * 0.78;
          var rot = ((i * 37) % 180) - 90;
          rods.push('<g transform="translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') rotate(' + rot + ')"><rect x="-7" y="-3" width="14" height="6" rx="3" fill="rgba(16,185,129,0.28)" stroke="#059669" stroke-width="1.3"/><line x1="0" y1="-3" x2="0" y2="3" stroke="#10b981" stroke-width="0.9" stroke-dasharray="1.5 1"/></g>');
        }
        var pts = [];
        for (var k = 0; k < 8; k++) {
          var px = 286 + (k / 7) * 198;
          var py = 186 - (Math.pow(2, k) / 128) * 108;
          pts.push(px.toFixed(1) + ',' + py.toFixed(1));
        }
        var curX = (286 + (n / 7) * 198).toFixed(1);
        var curY = (186 - (mult / 128) * 108).toFixed(1);
        var svg =
          svgTopBar('Buồng Ủ E. coli 37 °C (g = 20 phút)', 'Đường Cong Nhân Đôi N₀ · 2ⁿ') +
          '<rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="134" y="57" font-size="9.6" font-weight="800" fill="#059669" text-anchor="middle">Đĩa canh thang N₀ = 15 tế bào</text>' +
          '<ellipse cx="134" cy="134" rx="92" ry="62" fill="rgba(16,185,129,0.06)" stroke="#059669" stroke-width="2"/>' +
          rods.join('') +
          '<text x="134" y="210" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Thế hệ n = ' + n + ' ⇒ Hệ số 2ⁿ = ' + mult + '</text>' +
          '<text x="134" y="227" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Quân số hiện tại: N = ' + totalN + ' tế bào</text>' +
          '<rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="384" y="57" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Đồ thị tăng trưởng mũ N(t)</text>' +
          '<line x1="286" y1="74" x2="286" y2="188" stroke="var(--muted)" stroke-width="1.3"/>' +
          '<line x1="286" y1="188" x2="490" y2="188" stroke="var(--fg)" stroke-width="1.3"/>' +
          '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#0284c7" stroke-width="2.3"/>' +
          '<circle cx="' + curX + '" cy="' + curY + '" r="5.2" fill="' + (st === 4 ? '#10b981' : '#7c3aed') + '" stroke="#ffffff" stroke-width="1.6"/>' +
          '<text x="384" y="206" font-size="9.4" font-weight="750" fill="var(--muted)" text-anchor="middle">' +
            (st === 0 ? 'Trục hoành t: 0 ⟶ 140 phút (mỗi nấc 20 phút)' : (st === 1 ? 'N₀ = 15 tế bào; g = 20 phút/thế hệ' : (st === 2 ? 'Tại t = 120 phút ⇒ n = 120 ÷ 20 = 6' : 'Hệ số nhân nhị phân: 2⁶ = 64 lần'))) +
          '</text>' +
          (st === 4 ? '<rect x="284" y="116" width="186" height="24" rx="6" fill="#10b981"/><text x="377" y="131.5" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">N = 15 × 64 = 960 tế bào ★</text>' : '') +
          '<text x="384" y="226" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">' + (st === 4 ? 'Đáp số khóa chuẩn tại t = 120 phút: 960' : 'Công thức: N(t) = N₀ × 2^(t ÷ g)') + '</text>' +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt t để quan sát trực khuẩn nhân đôi sau mỗi 20 phút',
            'Bước 1: Ghi nhận mốc giống N₀ = 15 tế bào và chu kỳ phân đôi g = 20 phút',
            'Bước 2: Đổi 2 giờ = 120 phút ⇒ Số lần phân chia n = 120 ÷ 20 = 6 thế hệ',
            'Bước 3: Sau n = 6 đợt phân đôi liên tục, mỗi tế bào gốc tạo 2⁶ = 64 tế bào',
            'Bước 4: Tổng số tế bào E. coli thu được là N = 15 × 64 = 960 tế bào ★'
          ]);
        var readout = !(st === 4)
          ? 'Ở thời điểm <b>t = ' + t + ' phút</b> (<code>n = ' + n + '</code> lần phân đôi): hệ số nhân <code>2ⁿ = ' + mult + '</code> ⇒ quần thể đạt <b>' + totalN + ' tế bào</b>.'
          : 'Chốt tại <b>t = 120 phút (2 giờ)</b>: <code>n = 6</code> thế hệ, <code>N = 15 × 2⁶ = 15 × 64 =</code> <b>960 tế bào</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 109-2: Bacteriophage T4 Two-Cycle Lytic Burst */
  window.VARIANT_STAGE_CAPTIONS['109-2'] = {
    title: 'Chu Kỳ Sinh Tan Thực Khuẩn Thể T₄: Hệ Số Bùng Nổ B = 50 & Hiệu Suất Hấp Phụ',
    guide: 'Kéo thanh trượt <b>hiệu suất xâm nhiễm chu kỳ II (%)</b> để xem số tế bào chủ bị nhiễm mới và tổng số hạt phage T₄ phóng thích ở phút thứ 60.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt hiệu suất xâm nhiễm ở chu kỳ sinh tan thứ hai để quan sát tỉ lệ hạt thực khuẩn thể T₄ bám thụ thể thành công trên màng vi khuẩn mới.',
      '👣 <b>Bước 1/4:</b> Kết thúc chu kỳ sinh tan thứ nhất (<code>30 phút</code>), <code>1</code> tế bào chủ bị phá vỡ giải phóng đúng <code>B = 50</code> hạt phage T₄ thế hệ một.',
      '🔎 <b>Bước 2/4:</b> Sang chu kỳ thứ hai, chỉ có <code>40%</code> số phage mới tìm trúng vi khuẩn chủ (mỗi tế bào nhiễm <code>1</code> phage): <code>N_nhiễm = 50 × 40% = 20</code> tế bào.',
      '📐 <b>Bước 3/4:</b> Mỗi vi khuẩn chủ bị xâm nhiễm ở chu kỳ hai đều nhân bản độc lập và giải phóng tiếp một mẻ sinh tan chuẩn <code>B = 50</code> hạt phage mới.',
      '🎯 <b>Bước 4/4:</b> Cuối chu kỳ thứ hai (<code>60 phút</code>), tổng lượng thực khuẩn thể T₄ mới giải phóng đạt <code>N₂ = 20 × 50 =</code> <b>1000 hạt</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['109-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình hai chu kỳ sinh tan liên tiếp của thực khuẩn thể T4',
      sliderLabel: 'Hiệu suất xâm nhiễm chu kỳ II (%):',
      min: 10, max: 80, step: 10, initVal: 30,
      formatVal: function (p) { return p + '% (' + Math.round(50 * p / 100) + ' vi khuẩn nhiễm)'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 30 } : (st === 1 ? { val: 20 } : (st === 2 ? { val: 40 } : (st === 3 ? { val: 50 } : { val: 40 })));
      },
      render: function (st, pct) {
        var inf = Math.round(50 * pct / 100);
        var burst2 = inf * 50;
        var hosts = [];
        for (var i = 0; i < 8; i++) {
          var hx = 44 + (i % 4) * 50;
          var hy = 136 + Math.floor(i / 4) * 34;
          var active = i < Math.round(pct / 10);
          hosts.push('<rect x="' + hx + '" y="' + hy + '" width="36" height="16" rx="8" fill="' + (active ? 'rgba(124,58,237,0.22)' : 'rgba(148,163,184,0.16)') + '" stroke="' + (active ? '#7c3aed' : 'var(--muted)') + '" stroke-width="1.4"/>');
          if (active) {
            hosts.push('<polygon points="' + (hx + 18) + ',' + (hy - 11) + ' ' + (hx + 23) + ',' + (hy - 6) + ' ' + (hx + 18) + ',' + (hy - 1) + ' ' + (hx + 13) + ',' + (hy - 6) + '" fill="#0284c7"/>');
          }
        }
        var svg =
          svgTopBar('Chu Kỳ Sinh Tan Thực Khuẩn Thể T₄', 'B = 50 hạt / tế bào chủ') +
          '<rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="134" y="57" font-size="9.6" font-weight="800" fill="#7c3aed" text-anchor="middle">Sơ đồ 2 đợt sinh tan (0 ⟶ 60 phút)</text>' +
          '<polygon points="134,68 145,75 145,87 134,94 123,87 123,75" fill="rgba(2,132,199,0.24)" stroke="#0284c7" stroke-width="1.8"/>' +
          '<line x1="134" y1="94" x2="134" y2="108" stroke="#0284c7" stroke-width="2.2"/>' +
          '<line x1="134" y1="104" x2="120" y2="114" stroke="#0284c7" stroke-width="1.4"/>' +
          '<line x1="134" y1="104" x2="148" y2="114" stroke="#0284c7" stroke-width="1.4"/>' +
          '<text x="196" y="86" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Chu kỳ I: 50 hạt</text>' +
          hosts.join('') +
          '<text x="134" y="206" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Hấp phụ: ' + pct + '% × 50 = ' + inf + ' tế bào chủ</text>' +
          '<text x="134" y="225" font-size="9.4" font-weight="750" fill="#7c3aed" text-anchor="middle">Phóng thích đợt II: ' + burst2 + ' hạt phage</text>' +
          '<rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="384" y="57" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Sổ cái khuếch đại sinh tan</text>' +
          svgStepBox(68, 32, !(st < 1) ? 'Đợt I (30 phút): 1 × 50 = 50 phage' : 'Mỗi tế bào nhiễm vỡ ra B = 50 hạt', '#0284c7', 'var(--card-alt)', false) +
          svgStepBox(108, 32, !(st < 2) ? 'Đợt II hấp phụ 40%: 50 × 0,4 = 20 TB' : 'Tế bào nhiễm mới: N₁ = 50 × ' + pct + '% = ' + inf, '#7c3aed', 'var(--card-alt)', false) +
          svgStepBox(148, 32, !(st < 3) ? 'Nhân bản đợt II: N₂ = N(nhiễm) × 50' : 'Hạt phage không bám đích bị hao hụt', '#d97706', 'rgba(217,119,6,0.10)', false) +
          (st === 4
            ? svgStepBox(188, 36, 'N₂ = 20 × 50 = 1000 hạt ★', '#10b981', '#10b981', true)
            : svgStepBox(188, 36, 'Thử ' + pct + '% ⇒ N₂ = ' + burst2 + ' hạt', 'var(--muted)', 'var(--card-alt)', false)) +
          svgStageBanner(st, [
            'Bước 0: Thay đổi tỉ lệ hấp phụ chu kỳ II để quan sát số vi khuẩn chủ mới bị nhiễm',
            'Bước 1: Sau 30 phút đầu tiên, 1 thực khuẩn thể T₄ tạo ra B = 50 phage thế hệ I',
            'Bước 2: Ở chu kỳ II, 40% của 50 phage xâm nhiễm thành công vào 20 vi khuẩn chủ mới',
            'Bước 3: Mỗi vi khuẩn trong 20 tế bào chủ lại tổng hợp và giải phóng B = 50 phage mới',
            'Bước 4: Cuối phút 60, tổng số hạt phage T₄ giải phóng là 20 × 50 = 1000 hạt ★'
          ]);
        var readout = !(st === 4)
          ? 'Với hiệu suất hấp phụ <b>' + pct + '%</b>: có <code>' + inf + '</code> vi khuẩn bị nhiễm ở chu kỳ II ⇒ giải phóng <b>' + burst2 + ' hạt</b> phage.'
          : 'Chốt ở hiệu suất <b>40%</b>: <code>20</code> vi khuẩn chủ bị nhiễm × <code>50</code> hạt/tế bào = <b>1000 hạt</b> phage T₄.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 109-3: Pasteurization Survival CFU */
  window.VARIANT_STAGE_CAPTIONS['109-3'] = {
    title: 'Thanh Trùng Pasteur Nhanh 72 °C: Tỉ Lệ Sống Sót 0,5% & Tổng Khuẩn Lạc CFU',
    guide: 'Điều chỉnh <b>thể tích ống mẫu kiểm nghiệm V (mL)</b> để theo dõi số vi khuẩn còn sống sót sau khi thanh trùng tiêu diệt 99,5% quần thể ban đầu.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt thể tích ống mẫu sữa <code>V</code> để quan sát lượng vi khuẩn sống sót còn lại sau khi đi qua dàn trao đổi nhiệt Pasteur <code>72 °C</code>.',
      '👣 <b>Bước 1/4:</b> Xác định phân số vi khuẩn sống sót sau thanh trùng: tiêu diệt <code>99,5%</code> nghĩa là còn lại đúng <code>100% − 99,5% = 0,5% = 0,005</code>.',
      '🔎 <b>Bước 2/4:</b> Tính mật độ vi khuẩn sống còn lại trong mỗi mililít sữa sau thanh trùng: <code>C₁ = 80000 × 0,005 = 400 CFU/mL</code>.',
      '📐 <b>Bước 3/4:</b> Tổng số đơn vị hình thành khuẩn lạc sống trong ống mẫu tỉ lệ thuận với thể tích lấy mẫu theo hệ thức <code>N = C₁ × V</code>.',
      '🎯 <b>Bước 4/4:</b> Với ống mẫu kiểm nghiệm chuẩn <code>V = 25 mL</code>, tổng số vi khuẩn sống còn lại bằng <code>N = 400 × 25 =</code> <b>10000 CFU</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['109-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô phỏng thanh trùng sữa Pasteur 72 độ C và đếm CFU trong ống mẫu',
      sliderLabel: 'Thể tích ống mẫu sữa V (mL):',
      min: 5, max: 40, step: 5, initVal: 15,
      formatVal: function (v) { return v + ' mL'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 15 } : (st === 1 ? { val: 10 } : (st === 2 ? { val: 20 } : (st === 3 ? { val: 30 } : { val: 25 })));
      },
      render: function (st, vol) {
        var c1 = 400;
        var totalCfu = c1 * vol;
        var fillH = Math.round((vol / 40) * 102);
        var fillY = 188 - fillH;
        var dots = [];
        var nDots = Math.min(20, Math.max(3, Math.round(vol / 2)));
        for (var i = 0; i < nDots; i++) {
          var dx = 156 + (i % 3) * 13;
          var dy = 182 - Math.floor(i / 3) * Math.max(6, Math.floor(fillH / 7));
          if (!(dy < fillY + 4)) {
            dots.push('<circle cx="' + dx + '" cy="' + dy + '" r="2.5" fill="#d97706"/>');
          }
        }
        var svg =
          svgTopBar('Thanh Trùng Sữa Pasteur 72 °C (99,5%)', 'Mật độ gốc C₀ = 80000 CFU/mL') +
          '<rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="134" y="57" font-size="9.6" font-weight="800" fill="#dc2626" text-anchor="middle">Ống nhiệt 72 °C ⟶ Ống mẫu V mL</text>' +
          '<rect x="34" y="84" width="76" height="86" rx="8" fill="rgba(220,38,38,0.10)" stroke="#dc2626" stroke-width="1.6"/>' +
          '<path d="M46,102 L98,102 L46,126 L98,126 L46,150 L98,150" fill="none" stroke="#dc2626" stroke-width="2.2"/>' +
          '<text x="72" y="185" font-size="9.3" font-weight="800" fill="#dc2626" text-anchor="middle">Diệt 99,5%</text>' +
          '<path d="M112,126 L140,126" stroke="#0284c7" stroke-width="2.2"/>' +
          '<rect x="146" y="82" width="46" height="108" rx="8" fill="rgba(2,132,199,0.06)" stroke="#0284c7" stroke-width="1.8"/>' +
          '<rect x="148" y="' + fillY + '" width="42" height="' + fillH + '" rx="5" fill="rgba(253,230,138,0.52)"/>' +
          dots.join('') +
          '<text x="218" y="138" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">V=' + vol + '</text>' +
          '<text x="134" y="208" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Sống sót 0,5% ⇒ C₁ = 400 CFU/mL</text>' +
          '<text x="134" y="226" font-size="9.4" font-weight="750" fill="#d97706" text-anchor="middle">Ống ' + vol + ' mL chứa: ' + totalCfu + ' CFU</text>' +
          '<rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="384" y="57" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Kiểm nghiệm vi sinh sau Pasteur</text>' +
          svgStepBox(68, 32, !(st < 1) ? 'Tỉ lệ sống: 100% − 99,5% = 0,5%' : 'Khử khuẩn nhiệt độ cao thời gian ngắn', '#dc2626', 'var(--card-alt)', false) +
          svgStepBox(108, 32, !(st < 2) ? 'C₁ = 80000 × 0,005 = 400 CFU/mL' : 'Mật độ giảm 200 lần sau 1 đợt xử lý', '#0284c7', 'var(--card-alt)', false) +
          svgStepBox(148, 32, !(st < 3) ? 'Tổng khuẩn lạc sống: N = 400 × V' : 'Đang đo ống mẫu V = ' + vol + ' mL', '#d97706', 'rgba(217,119,6,0.10)', false) +
          (st === 4
            ? svgStepBox(188, 36, 'N = 400 × 25 = 10000 CFU ★', '#10b981', '#10b981', true)
            : svgStepBox(188, 36, 'Với V = ' + vol + ' mL ⇒ N = ' + totalCfu + ' CFU', 'var(--muted)', 'var(--card-alt)', false)) +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt thể tích V để xem tổng số vi khuẩn sống trong ống kiểm nghiệm',
            'Bước 1: Diệt 99,5% vi khuẩn đồng nghĩa còn đúng 0,5% (0,005) vi khuẩn sống sót',
            'Bước 2: Mật độ sau thanh trùng còn C₁ = 80000 × 0,005 = 400 CFU/mL',
            'Bước 3: Nhân mật độ sống sót C₁ với thể tích mẫu sữa lấy kiểm tra V (mL)',
            'Bước 4: Trong ống mẫu V = 25 mL còn lại N = 400 × 25 = 10000 CFU ★'
          ]);
        var readout = !(st === 4)
          ? 'Mẫu <b>V = ' + vol + ' mL</b> sau thanh trùng (<code>C₁ = 400 CFU/mL</code>) còn lại tổng cộng <b>' + totalCfu + ' CFU</b>.'
          : 'Chốt mẫu kiểm nghiệm <b>V = 25 mL</b>: <code>N = 80000 × 0,005 × 25 =</code> <b>10000 CFU</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 109-4: Lysozyme Inhibition Annulus Area */
  window.VARIANT_STAGE_CAPTIONS['109-4'] = {
    title: 'Đĩa Khuếch Tán Thạch Lysozyme: Hình Vành Khuyên Vô Khuẩn Staphylococcus',
    guide: 'Thay đổi <b>đường kính ngoài vòng vô khuẩn D (mm)</b> quanh khoanh giấy <code>d₀ = 6,0 mm</code> để tính diện tích vùng thạch sạch khuẩn.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt đường kính ngoài <code>D</code> để quan sát enzyme lysozyme khuếch tán từ khoanh giấy <code>d₀ = 6,0 mm</code> phân giải thành peptidoglycan.',
      '👣 <b>Bước 1/4:</b> Đổi đường kính khoanh giấy lọc ở tâm ra bán kính trong: <code>r₀ = d₀ ÷ 2 = 6,0 ÷ 2 = 3,0 mm</code> (<code>r₀² = 9,0 mm²</code>).',
      '🔎 <b>Bước 2/4:</b> Tại rìa vòng vô khuẩn sau <code>24 giờ</code> (<code>D = 22,0 mm</code>), bán kính ngoài đạt <code>R = D ÷ 2 = 11,0 mm</code> (<code>R² = 121,0 mm²</code>).',
      '📐 <b>Bước 3/4:</b> Phần thạch vô khuẩn là hình vành khuyên đồng tâm nên phải lấy diện tích hình tròn lớn trừ diện tích khoanh giấy: <code>R² − r₀² = 112 mm²</code>.',
      '🎯 <b>Bước 4/4:</b> Nhân với <code>π = 3,14</code> chốt diện tích vòng khuyên vô khuẩn: <code>S = 3,14 × 112 =</code> <b>351.68 mm²</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['109-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Đĩa thạch nuôi Staphylococcus và vòng khuyên vô khuẩn lysozyme đồng tâm',
      sliderLabel: 'Đường kính ngoài vòng vô khuẩn D (mm):',
      min: 10, max: 26, step: 2, initVal: 16,
      formatVal: function (d) { return 'D = ' + d.toFixed(1) + ' mm (R = ' + (d / 2).toFixed(1) + ' mm)'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 16 } : (st === 1 ? { val: 14 } : (st === 2 ? { val: 18 } : (st === 3 ? { val: 20 } : { val: 22 })));
      },
      render: function (st, D) {
        var R = D / 2;
        var r0 = 3.0;
        var diffSq = R * R - r0 * r0;
        var area = (3.14 * diffSq).toFixed(2);
        var pxR = (R / 14) * 58;
        var pxr0 = (r0 / 14) * 58;
        var svg =
          svgTopBar('Đĩa Thạch Khuếch Tán Lysozyme (π = 3,14)', 'Khoanh giấy d₀ = 6,0 mm') +
          '<rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="134" y="57" font-size="9.6" font-weight="800" fill="#d97706" text-anchor="middle">Thảm Staphylococcus sau 24 giờ</text>' +
          '<circle cx="134" cy="128" r="64" fill="rgba(245,158,11,0.28)" stroke="#b45309" stroke-width="2.2"/>' +
          '<circle cx="134" cy="128" r="' + pxR.toFixed(1) + '" fill="rgba(2,132,199,0.18)" stroke="#0284c7" stroke-width="1.8"/>' +
          '<circle cx="134" cy="128" r="' + pxr0.toFixed(1) + '" fill="#ffffff" stroke="#475569" stroke-width="1.6"/>' +
          '<line x1="134" y1="128" x2="' + (134 + pxR).toFixed(1) + '" y2="128" stroke="#0284c7" stroke-width="1.6"/>' +
          '<text x="134" y="208" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">r₀ = 3,0 mm • R = ' + R.toFixed(1) + ' mm</text>' +
          '<text x="134" y="226" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">S(khuyên) = ' + area + ' mm²</text>' +
          '<rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="384" y="57" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Hình học vành khuyên S = π(R² − r₀²)</text>' +
          svgStepBox(68, 32, !(st < 1) ? 'Khoanh giấy: r₀ = 6 ÷ 2 = 3 mm (r₀² = 9)' : 'Trừ bỏ phần diện tích khoanh giấy tâm', '#475569', 'var(--card-alt)', false) +
          svgStepBox(108, 32, !(st < 2) ? 'Vòng ngoài D = 22 ⇒ R = 11 mm (R² = 121)' : 'Đang đo bán kính ngoài R = ' + R.toFixed(1) + ' mm', '#0284c7', 'var(--card-alt)', false) +
          svgStepBox(148, 32, !(st < 3) ? 'Hiệu bình phương: 121 − 9 = 112 mm²' : 'R² − r₀² = ' + diffSq.toFixed(1) + ' mm²', '#7c3aed', 'var(--card-alt)', false) +
          (st === 4
            ? svgStepBox(188, 36, 'S = 3,14 × 112 = 351.68 mm² ★', '#10b981', '#10b981', true)
            : svgStepBox(188, 36, 'Thử D = ' + D + ' mm ⇒ S = ' + area + ' mm²', 'var(--muted)', 'var(--card-alt)', false)) +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt D để thấy vùng thạch trong suốt mở rộng quanh khoanh giấy',
            'Bước 1: Bán kính khoanh giấy lọc là r₀ = 6,0 ÷ 2 = 3,0 mm ⇒ r₀² = 9,0 mm²',
            'Bước 2: Đường kính ngoài D = 22,0 mm ⇒ bán kính R = 11,0 mm ⇒ R² = 121,0 mm²',
            'Bước 3: Hiệu bình phương hai bán kính đồng tâm: R² − r₀² = 121 − 9 = 112 mm²',
            'Bước 4: Diện tích vòng khuyên vô khuẩn S = 3,14 × 112 = 351.68 mm² ★'
          ]);
        var readout = !(st === 4)
          ? 'Tại <b>D = ' + D.toFixed(1) + ' mm</b> (<code>R = ' + R.toFixed(1) + ' mm, r₀ = 3,0 mm</code>): diện tích vòng khuyên vô khuẩn đạt <b>' + area + ' mm²</b>.'
          : 'Chốt tại <b>D = 22,0 mm</b>: <code>S = 3,14 × (11² − 3²) = 3,14 × 112 =</code> <b>351.68 mm²</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 110: HÔ HẤP HẠT NẢY MẦM, ÁP SUẤT RỄ, MAO DẪN MẠCH GỖ & VÒNG GỖ (110-1..110-4)
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_110_seed_xylem'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt độ dịch chuyển giọt mực <code>L</code> trên ống mao dẫn tiết diện <code>S = 2,0 mm²</code> để quan sát hạt đậu xanh nảy mầm hút khí <code>O₂</code>.',
    '👣 <b>Bước 1/4:</b> Cốc kiềm <code>KOH</code> hấp thụ triệt để khí <code>CO₂</code> hô hấp thải ra, nên độ sụt giảm thể tích khí trong bình kín đúng bằng thể tích <code>O₂</code> hạt đã tiêu thụ.',
    '🔎 <b>Bước 2/4:</b> Tính tổng thể tích khí <code>O₂</code> khối hạt đậu đã hút sau <code>30 phút</code> từ thể tích hình trụ mao dẫn: <code>V(O₂) = S × L = 2,0 × 75,0 = 150,0 mm³</code>.',
    '📐 <b>Bước 3/4:</b> Trong điều kiện đẳng nhiệt, tốc độ tiêu thụ <code>O₂</code> trung bình bằng tổng thể tích <code>O₂</code> chia cho thời gian theo dõi <code>t = 30 phút</code>.',
    '🎯 <b>Bước 4/4:</b> Chia thể tích khí tiêu thụ cho thời gian đo chốt tốc độ hô hấp hiếu khí của khối hạt: <code>v = 150,0 ÷ 30 =</code> <b>5 mm³/phút</b>!'
  ];

  window.VIZ_REGISTRY['bio_110_seed_xylem'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Hô hấp kế hạt đậu xanh nảy mầm có cốc KOH và giọt mực mao dẫn',
      sliderLabel: 'Quãng đường giọt mực dịch chuyển L (mm):',
      min: 30, max: 90, step: 3, initVal: 48,
      formatVal: function (L) { return 'L = ' + L.toFixed(1) + ' mm'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 48 } : (st === 1 ? { val: 54 } : (st === 2 ? { val: 66 } : (st === 3 ? { val: 72 } : { val: 75 })));
      },
      render: function (st, L) {
        var volO2 = 2.0 * L;
        var rate = volO2 / 30;
        var dropX = 228 - ((L - 30) / 60) * 86;
        var svg =
          svgTopBar('Hô Hấp Kế Hạt Đậu Nảy Mầm + KOH', 'Ống mao dẫn S = 2,0 mm²') +
          '<rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="134" y="57" font-size="9.6" font-weight="800" fill="#059669" text-anchor="middle">Bình kín đẳng nhiệt (t = 30 phút)</text>' +
          '<path d="M56,92 L82,92 L96,178 L42,178 Z" fill="rgba(16,185,129,0.08)" stroke="#059669" stroke-width="1.8"/>' +
          '<rect x="61" y="83" width="16" height="10" rx="2" fill="#475569"/>' +
          '<rect x="52" y="144" width="16" height="24" rx="2" fill="rgba(2,132,199,0.20)" stroke="#0284c7" stroke-width="1.3"/>' +
          '<circle cx="76" cy="166" r="5" fill="#10b981"/><circle cx="84" cy="168" r="4.5" fill="#10b981"/><circle cx="79" cy="157" r="4.5" fill="#059669"/>' +
          '<rect x="77" y="87" width="162" height="8" rx="3" fill="rgba(148,163,184,0.22)" stroke="#64748b" stroke-width="1.2"/>' +
          '<rect x="' + dropX.toFixed(1) + '" y="88" width="10" height="6" rx="2" fill="#dc2626"/>' +
          '<path d="M226,112 L152,112 M159,108 L152,112 L159,116" stroke="#dc2626" stroke-width="1.6" fill="none"/>' +
          '<text x="188" y="132" font-size="9.4" font-weight="800" fill="#dc2626" text-anchor="middle">Giọt mực lùi L</text>' +
          '<text x="134" y="206" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">L = ' + L.toFixed(1) + ' mm ⇒ V(O₂) = ' + volO2.toFixed(1) + ' mm³</text>' +
          '<text x="134" y="225" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Tốc độ hút O₂: ' + rate.toFixed(2) + ' mm³/phút</text>' +
          '<rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="384" y="57" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Cân bằng thể tích khí tiêu thụ</text>' +
          svgStepBox(68, 32, 'Cốc KOH khóa toàn bộ CO₂ thải ra', '#0284c7', 'var(--card-alt)', false) +
          svgStepBox(108, 32, !(st < 2) ? 'Tại L = 75 mm: V = 2,0 × 75 = 150 mm³' : 'Thể tích O₂ hút: V = 2,0 × ' + L.toFixed(1) + ' = ' + volO2.toFixed(1), '#059669', 'var(--card-alt)', false) +
          svgStepBox(148, 32, !(st < 3) ? 'Tốc độ trung bình: v = V(O₂) ÷ 30' : 'Chia đều trong khoảng đo t = 30 phút', '#7c3aed', 'var(--card-alt)', false) +
          (st === 4
            ? svgStepBox(188, 36, 'v = 150 ÷ 30 = 5 mm³/phút ★', '#10b981', '#10b981', true)
            : svgStepBox(188, 36, 'Thử L = ' + L + ' mm ⇒ v = ' + rate.toFixed(2) + ' mm³/phút', 'var(--muted)', 'var(--card-alt)', false)) +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt L để quan sát giọt mực lùi vào bình khi hạt hút O₂',
            'Bước 1: KOH hấp thụ hết CO₂ nên độ hụt thể tích khí đúng bằng V(O₂) đã dùng',
            'Bước 2: Nhân tiết diện lòng ống với đoạn dịch chuyển: V = 2,0 × 75,0 = 150,0 mm³',
            'Bước 3: Lấy tổng thể tích O₂ tiêu thụ chia cho thời gian t = 30 phút đẳng nhiệt',
            'Bước 4: Tốc độ tiêu thụ O₂ trung bình đạt v = 150,0 ÷ 30 = 5 mm³/phút ★'
          ]);
        var readout = !(st === 4)
          ? 'Khi giọt mực dịch <b>L = ' + L.toFixed(1) + ' mm</b> trong <code>30 phút</code> (<code>S = 2,0 mm²</code>): <code>V(O₂) = ' + volO2.toFixed(1) + ' mm³</code> ⇒ tốc độ <b>' + rate.toFixed(2) + ' mm³/phút</b>.'
          : 'Chốt tại <b>L = 75,0 mm</b>: <code>V(O₂) = 150,0 mm³</code> trong <code>30 phút</code> ⇒ Đáp số: <b>5 mm³/phút</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 110-2: Root Pressure Mercury Manometer vs Xylem Sap Column */
  window.VARIANT_STAGE_CAPTIONS['110-2'] = {
    title: 'Áp Kế Thủy Ngân Chữ U & Cột Nhựa Nguyên Do Áp Suất Rễ Đẩy Lên',
    guide: 'Điều chỉnh <b>độ chênh cột thủy ngân h<sub>Hg</sub> (cm)</b> ở gốc rễ cà chua để đối chiếu chiều cao cột nhựa nguyên tương đương trong ống đứng.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt độ chênh mức thủy ngân <code>h_Hg</code> trên áp kế chữ U nối với gốc cây cà chua để quan sát sức đẩy rỉ nhựa nguyên từ hệ rễ.',
      '👣 <b>Bước 1/4:</b> Điều kiện cân bằng thủy tĩnh tại mặt cắt gốc thân: áp suất rễ cân bằng đồng thời với cột thủy ngân <code>d_Hg × h_Hg</code> và cột nhựa <code>d_nhựa × H</code>.',
      '🔎 <b>Bước 2/4:</b> Vì thủy ngân nặng gấp <code>13,6</code> lần dịch mạch gỗ loãng nên chiều cao cột nhựa nguyên luôn gấp <code>13,6</code> lần độ chênh cột thủy ngân: <code>H = 13,6 × h_Hg</code>.',
      '📐 <b>Bước 3/4:</b> Thay giá trị thực nghiệm <code>h_Hg = 15,0 cm</code> vào hệ thức quy đổi tỷ trọng: <code>H = 13,6 × 15,0 = 204,0 cm</code>.',
      '🎯 <b>Bước 4/4:</b> Đổi chiều cao cột dịch mạch gỗ từ xentimét sang đơn vị mét chuẩn quốc tế: <code>H = 204,0 ÷ 100 =</code> <b>2.04 m</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['110-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Áp kế thủy ngân chữ U đo áp suất rễ và cột nhựa nguyên dâng cao',
      sliderLabel: 'Độ chênh cột thủy ngân h<sub>Hg</sub> (cm):',
      min: 6, max: 21, step: 3, initVal: 9,
      formatVal: function (h) { return h.toFixed(1) + ' cm Hg'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 9 } : (st === 1 ? { val: 12 } : (st === 2 ? { val: 15 } : (st === 3 ? { val: 18 } : { val: 15 })));
      },
      render: function (st, hHg) {
        var hCm = 13.6 * hHg;
        var hM = (hCm / 100).toFixed(2);
        var sapPx = Math.round((hHg / 21) * 108);
        var hgShift = Math.round((hHg / 21) * 24);
        var svg =
          svgTopBar('Áp Suất Rễ Cây Cà Chua (Tỷ trọng Hg 13,6×)', 'Cân Bằng Thủy Tĩnh Cột Dịch') +
          '<rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="134" y="57" font-size="9.6" font-weight="800" fill="#059669" text-anchor="middle">Áp kế chữ U (Hg) vs Ống nhựa đứng</text>' +
          '<rect x="34" y="168" width="56" height="24" rx="4" fill="rgba(180,83,9,0.22)" stroke="#b45309" stroke-width="1.3"/>' +
          '<line x1="62" y1="168" x2="62" y2="140" stroke="#15803d" stroke-width="5"/>' +
          '<path d="M62,140 L62,126 L94,126 L94,174 L124,174 L124,96" fill="none" stroke="#64748b" stroke-width="5"/>' +
          '<path d="M94,' + (152 + hgShift) + ' L94,174 L124,174 L124,' + (152 - hgShift) + '" fill="none" stroke="#475569" stroke-width="4.2"/>' +
          '<rect x="174" y="74" width="20" height="118" rx="4" fill="rgba(16,185,129,0.08)" stroke="#059669" stroke-width="1.6"/>' +
          '<rect x="176" y="' + (190 - sapPx) + '" width="16" height="' + sapPx + '" rx="2" fill="rgba(16,185,129,0.45)"/>' +
          '<text x="218" y="136" font-size="9.3" font-weight="800" fill="#059669" text-anchor="middle">' + hM + ' m</text>' +
          '<text x="134" y="208" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">h(Hg) = ' + hHg.toFixed(1) + ' cm ⇔ H = ' + hCm.toFixed(1) + ' cm</text>' +
          '<text x="134" y="226" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Cột nhựa nguyên dâng: H = ' + hM + ' m</text>' +
          '<rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="384" y="57" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Quy đổi áp suất cột thủy ngân</text>' +
          svgStepBox(68, 32, !(st < 1) ? 'P(rễ) = d(Hg) · h(Hg) = d(nhựa) · H' : 'Cùng một áp suất rễ đẩy hai chất lỏng', '#475569', 'var(--card-alt)', false) +
          svgStepBox(108, 32, !(st < 2) ? 'Tỉ số H ÷ h(Hg) = 13,6 lần' : 'Thủy ngân nặng gấp 13,6 lần dịch gỗ', '#0284c7', 'var(--card-alt)', false) +
          svgStepBox(148, 32, !(st < 3) ? 'H = 13,6 × 15,0 cm = 204,0 cm' : 'Đang thử: 13,6 × ' + hHg.toFixed(1) + ' = ' + hCm.toFixed(1) + ' cm', '#059669', 'var(--card-alt)', false) +
          (st === 4
            ? svgStepBox(188, 36, 'H = 204,0 ÷ 100 = 2.04 m ★', '#10b981', '#10b981', true)
            : svgStepBox(188, 36, 'Đổi mét: H = ' + hM + ' m', 'var(--muted)', 'var(--card-alt)', false)) +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt h(Hg) để so sánh độ chênh Hg với cột nhựa nguyên dâng lên',
            'Bước 1: Áp suất thủy tĩnh cân bằng tại cổ rễ: d(nhựa) × H = d(Hg) × h(Hg)',
            'Bước 2: Do d(Hg) = 13,6 × d(nhựa) nên cột nhựa luôn cao gấp 13,6 lần cột Hg',
            'Bước 3: Với h(Hg) = 15,0 cm, chiều cao cột nhựa đạt H = 13,6 × 15,0 = 204,0 cm',
            'Bước 4: Đổi sang mét chốt chiều cao tối đa cột nhựa nguyên H = 2.04 m ★'
          ]);
        var readout = !(st === 4)
          ? 'Với độ chênh <b>h<sub>Hg</sub> = ' + hHg.toFixed(1) + ' cm</b>: áp suất rễ đẩy cột nhựa nguyên dâng cao <code>' + hCm.toFixed(1) + ' cm</code> (<b>' + hM + ' m</b>).'
          : 'Chốt tại <b>h<sub>Hg</sub> = 15,0 cm</b>: <code>H = 13,6 × 15,0 cm = 204,0 cm =</code> <b>2.04 m</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 110-3: Jurin Capillary Rise in Xylem Tracheids */
  window.VARIANT_STAGE_CAPTIONS['110-3'] = {
    title: 'Định Luật Mao Dẫn Jurin Trong Quản Bào Gỗ: h = (1,5 × 10⁻⁵) ÷ r',
    guide: 'Thay đổi <b>đường kính lòng quản bào d (μm)</b> để kiểm nghiệm quy luật ống mạch càng hẹp thì lực bám dính thành mạch nâng cột nước càng cao.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt đường kính lòng quản bào <code>d</code> để quan sát mặt khum lõm thấm ướt thành mạch lignin–xenlulozơ và độ dâng cột nước mao dẫn.',
      '👣 <b>Bước 1/4:</b> Chú ý bẫy đường kính và bán kính: quản bào có đường kính trong <code>d = 24 μm</code> thì bán kính lòng ống là <code>r = d ÷ 2 = 12 μm</code>.',
      '🔎 <b>Bước 2/4:</b> Đồng nhất đơn vị hệ SI sang mét trước khi thế vào công thức Jurin: <code>r = 12 μm = 12 × 10⁻⁶ m = 1,2 × 10⁻⁵ m</code>.',
      '📐 <b>Bước 3/4:</b> Thay bán kính vào hệ thức Jurin <code>h = (1,5 × 10⁻⁵) ÷ (1,2 × 10⁻⁵)</code>, giản ước thừa số <code>10⁻⁵</code> ở cả tử và mẫu còn <code>1,5 ÷ 1,2</code>.',
      '🎯 <b>Bước 4/4:</b> Kết quả chia chốt độ cao cột nước do riêng lực mao dẫn nâng lên trong quản bào là <b>1.25 m</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['110-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô phỏng độ dâng mao dẫn Jurin theo đường kính lòng quản bào mạch gỗ',
      sliderLabel: 'Đường kính lòng quản bào d (μm):',
      min: 12, max: 40, step: 4, initVal: 20,
      formatVal: function (d) { return 'd = ' + d + ' μm (r = ' + (d / 2) + ' μm)'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 20 } : (st === 1 ? { val: 16 } : (st === 2 ? { val: 28 } : (st === 3 ? { val: 32 } : { val: 24 })));
      },
      render: function (st, dUm) {
        var rUm = dUm / 2;
        var hVal = 15 / rUm;
        var tubeW = Math.round(10 + (dUm / 40) * 26);
        var colH = Math.min(108, Math.round((hVal / 2.5) * 108));
        var tx = 134 - Math.round(tubeW / 2);
        var svg =
          svgTopBar('Mao Dẫn Quản Bào Mạch Gỗ (Định Luật Jurin)', 'h = (1,5 × 10⁻⁵) ÷ r') +
          '<rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="134" y="57" font-size="9.6" font-weight="800" fill="#0284c7" text-anchor="middle">Mặt khum bám dính thành quản bào</text>' +
          '<rect x="56" y="172" width="156" height="18" rx="4" fill="rgba(2,132,199,0.20)" stroke="#0284c7" stroke-width="1.2"/>' +
          '<rect x="' + tx + '" y="72" width="' + tubeW + '" height="114" fill="rgba(248,250,252,0.5)" stroke="#92400e" stroke-width="2.4"/>' +
          '<rect x="' + (tx + 2) + '" y="' + (186 - colH) + '" width="' + (tubeW - 4) + '" height="' + colH + '" fill="rgba(2,132,199,0.38)"/>' +
          '<path d="M' + (tx + 2) + ',' + (186 - colH) + ' Q134,' + (192 - colH) + ' ' + (tx + tubeW - 2) + ',' + (186 - colH) + '" fill="none" stroke="#0369a1" stroke-width="2"/>' +
          '<text x="134" y="208" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">d = ' + dUm + ' μm ⇒ r = ' + rUm + ' μm</text>' +
          '<text x="134" y="226" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Độ dâng mao dẫn: h = ' + hVal.toFixed(2) + ' m</text>' +
          '<rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="384" y="57" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Biến đổi đơn vị SI &amp; rút gọn</text>' +
          svgStepBox(68, 32, !(st < 1) ? 'Bán kính trong: r = 24 ÷ 2 = 12 μm' : 'Lấy bán kính r = d ÷ 2 (không thay d)', '#92400e', 'var(--card-alt)', false) +
          svgStepBox(108, 32, !(st < 2) ? 'Đổi mét: r = 12 × 10⁻⁶ = 1,2 × 10⁻⁵ m' : 'Hiện tại: r = ' + rUm + ' × 10⁻⁶ m', '#0284c7', 'var(--card-alt)', false) +
          svgStepBox(148, 32, !(st < 3) ? 'h = (1,5 × 10⁻⁵) ÷ (1,2 × 10⁻⁵) = 15 ÷ 12' : 'Tỉ lệ nghịch: ống hẹp dâng nước cao hơn', '#7c3aed', 'var(--card-alt)', false) +
          (st === 4
            ? svgStepBox(188, 36, 'h = 1,5 ÷ 1,2 = 1.25 m ★', '#10b981', '#10b981', true)
            : svgStepBox(188, 36, 'Với d = ' + dUm + ' μm ⇒ h = ' + hVal.toFixed(2) + ' m', 'var(--muted)', 'var(--card-alt)', false)) +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt d để thấy lòng quản bào càng hẹp cột nước dâng càng cao',
            'Bước 1: Từ đường kính d = 24 μm suy ra bán kính trong r = 24 ÷ 2 = 12 μm',
            'Bước 2: Đổi bán kính sang mét: r = 12 μm = 12 × 10⁻⁶ m = 1,2 × 10⁻⁵ m',
            'Bước 3: Thế vào công thức Jurin và triệt tiêu 10⁻⁵: h = 1,5 ÷ 1,2',
            'Bước 4: Riêng lực mao dẫn trong quản bào nâng cột nước cao h = 1.25 m ★'
          ]);
        var readout = !(st === 4)
          ? 'Ở đường kính lòng mạch <b>d = ' + dUm + ' μm</b> (<code>r = ' + rUm + ' μm</code>): lực mao dẫn nâng cột nước đạt <b>' + hVal.toFixed(2) + ' m</b>.'
          : 'Chốt tại <b>d = 24 μm</b> (<code>r = 1,2 × 10⁻⁵ m</code>): <code>h = 1,5 ÷ 1,2 =</code> <b>1.25 m</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 110-4: Oak Annual Tree Rings Dendrochronology */
  window.VARIANT_STAGE_CAPTIONS['110-4'] = {
    title: 'Sinh Trưởng Thứ Cấp Thân Gỗ Sồi: Vòng Gỗ Hàng Năm Mưa Thuận & Hạn Hán',
    guide: 'Điều chỉnh <b>số năm hạn hán tiếp theo n₂</b> sau 10 năm mưa thuận đầu tiên để quan sát sự thu hẹp vòng gỗ và tổng bán kính lõi gỗ tới tượng tầng.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt số năm hạn hán tiếp theo <code>n₂</code> trên lát cắt ngang thân gỗ sồi để so sánh dải vòng gỗ rộng thời kỳ ẩm với vòng gỗ hẹp thời kỳ khô hạn.',
      '👣 <b>Bước 1/4:</b> Nhận diện giải phẫu chuẩn: mỗi vòng gỗ hàng năm gồm <code>1</code> dải gỗ xuân mạch rộng cộng <code>1</code> dải gỗ thu vách dày, nên <code>18</code> cặp dải ứng với đúng <code>18</code> năm.',
      '🔎 <b>Bước 2/4:</b> Tính độ dày lớp gỗ tích lũy trong <code>10</code> năm đầu mưa thuận gió hòa: <code>R₁ = 10 × 4,5 mm = 45,0 mm</code>.',
      '📐 <b>Bước 3/4:</b> Tính tiếp độ dày lớp gỗ hình thành trong <code>8</code> năm hạn hán kế tiếp sát phía trong tượng tầng: <code>R₂ = 8 × 2,5 mm = 20,0 mm</code>.',
      '🎯 <b>Bước 4/4:</b> Cộng hai phân đoạn sinh trưởng hướng tâm chốt bán kính phần lõi gỗ từ tâm tới tượng tầng: <code>R = 45,0 + 20,0 =</code> <b>65 mm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['110-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Lát cắt ngang thân cây gỗ sồi ôn đới hiển thị các vòng gỗ hàng năm',
      sliderLabel: 'Số năm hạn hán tiếp theo n₂ (năm):',
      min: 2, max: 10, step: 2, initVal: 4,
      formatVal: function (n2) { return n2 + ' năm hạn (Tổng ' + (10 + n2) + ' vòng)'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 4 } : (st === 1 ? { val: 2 } : (st === 2 ? { val: 6 } : (st === 3 ? { val: 10 } : { val: 8 })));
      },
      render: function (st, n2) {
        var r1 = 45.0;
        var r2 = n2 * 2.5;
        var rTot = r1 + r2;
        var rings = [];
        for (var i = 1; i < 6; i++) {
          rings.push('<circle cx="134" cy="128" r="' + (i * 7.6).toFixed(1) + '" fill="none" stroke="#b45309" stroke-width="1.5"/>');
        }
        var n2Draw = Math.round(n2 / 2);
        for (var j = 1; j < n2Draw + 1; j++) {
          rings.push('<circle cx="134" cy="128" r="' + (38 + j * 4.2).toFixed(1) + '" fill="none" stroke="#78350f" stroke-width="1.3" stroke-dasharray="3 1.5"/>');
        }
        var outerR = (38 + n2Draw * 4.2 + 3).toFixed(1);
        var svg =
          svgTopBar('Niên Đại Học Vòng Gỗ Sồi Ôn Đới', '10 năm ẩm (4,5 mm) + n₂ năm hạn (2,5 mm)') +
          '<rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="134" y="57" font-size="9.6" font-weight="800" fill="#92400e" text-anchor="middle">Thiết đồ ngang từ tâm ⟶ tượng tầng</text>' +
          '<circle cx="134" cy="128" r="' + outerR + '" fill="rgba(245,158,11,0.18)" stroke="#059669" stroke-width="2.4"/>' +
          rings.join('') +
          '<circle cx="134" cy="128" r="2.5" fill="#78350f"/>' +
          '<line x1="134" y1="128" x2="' + (134 + parseFloat(outerR)).toFixed(1) + '" y2="128" stroke="#dc2626" stroke-width="1.8"/>' +
          '<text x="134" y="208" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">R₁ = 45,0 mm • R₂ = ' + r2.toFixed(1) + ' mm</text>' +
          '<text x="134" y="226" font-size="9.4" font-weight="750" fill="#92400e" text-anchor="middle">Bán kính lõi gỗ R = ' + rTot.toFixed(1) + ' mm</text>' +
          '<rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="384" y="57" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Cộng dồn sinh trưởng tượng tầng</text>' +
          svgStepBox(68, 32, !(st < 1) ? '1 vòng năm = 1 gỗ xuân + 1 gỗ thu' : 'Không nhân đôi nhầm 18 vòng thành 36', '#92400e', 'var(--card-alt)', false) +
          svgStepBox(108, 32, !(st < 2) ? '10 năm đầu: R₁ = 10 × 4,5 = 45,0 mm' : 'Giai đoạn mưa thuận: 4,5 mm / vòng', '#059669', 'var(--card-alt)', false) +
          svgStepBox(148, 32, !(st < 3) ? '8 năm hạn: R₂ = 8 × 2,5 = 20,0 mm' : 'Đang cộng ' + n2 + ' năm hạn: R₂ = ' + r2.toFixed(1) + ' mm', '#d97706', 'rgba(217,119,6,0.10)', false) +
          (st === 4
            ? svgStepBox(188, 36, 'R = 45,0 + 20,0 = 65 mm ★', '#10b981', '#10b981', true)
            : svgStepBox(188, 36, 'Tổng bán kính hiện tại: ' + rTot.toFixed(1) + ' mm', 'var(--muted)', 'var(--card-alt)', false)) +
          svgStageBanner(st, [
            'Bước 0: Thay đổi số năm hạn hán n₂ để quan sát bề dày phần gỗ thứ cấp ngoài cùng',
            'Bước 1: Mỗi năm tượng tầng sinh 1 dải gỗ xuân + 1 dải gỗ thu hợp thành 1 vòng gỗ',
            'Bước 2: Mười năm đầu thuận lợi tạo lớp gỗ dày R₁ = 10 × 4,5 = 45,0 mm',
            'Bước 3: Tám năm hạn hán kế tiếp tạo lớp gỗ dày R₂ = 8 × 2,5 = 20,0 mm',
            'Bước 4: Tổng bán kính lõi gỗ tới tượng tầng là R = 45,0 + 20,0 = 65 mm ★'
          ]);
        var readout = !(st === 4)
          ? 'Sau <code>10</code> năm đầu (<code>45,0 mm</code>) và <b>' + n2 + ' năm hạn</b> (<code>' + r2.toFixed(1) + ' mm</code>): bán kính lõi gỗ đạt <b>' + rTot.toFixed(1) + ' mm</b>.'
          : 'Chốt đủ <b>18 vòng gỗ</b> (<code>10</code> năm đầu + <code>8</code> năm hạn): <code>R = 45,0 + 20,0 =</code> <b>65 mm</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 111: ENZYME AMYLASE, NHUNG MAO RUỘT NON, MỒ HÔI & CANXI (111-1..111-4)
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_111_digest_thermo'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt thời gian mất màu thuốc thử Lugol <code>t</code> ở <code>37 °C, pH 7,0</code> để quan sát tốc độ α-amylase cắt mạch hồ tinh bột thành đường mantôzơ.',
    '👣 <b>Bước 1/4:</b> Xác định tổng khối lượng tinh bột nguyên chất có trong <code>20,0 mL</code> dung dịch hồ tinh bột <code>1,0%</code>: <code>m = 20,0 × 10 mg/mL = 200 mg</code>.',
    '🔎 <b>Bước 2/4:</b> Điểm cuối mất hẳn màu xanh tím iốt–Lugol chứng tỏ toàn bộ <code>200 mg</code> cơ chất tinh bột ban đầu đã bị thủy phân hoàn toàn.',
    '📐 <b>Bước 3/4:</b> Lập biểu thức tốc độ chuyển hóa cơ chất trung bình theo thời gian phản ứng: <code>v = m(tinh bột) ÷ t</code> (đơn vị <code>mg/phút</code>).',
    '🎯 <b>Bước 4/4:</b> Tại mốc mất màu thực nghiệm <code>t = 4,0 phút</code>, tốc độ phân giải tinh bột trung bình đạt <code>v = 200 ÷ 4,0 =</code> <b>50 mg/phút</b>!'
  ];

  window.VIZ_REGISTRY['bio_111_digest_thermo'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Thí nghiệm thủy phân tinh bột bằng enzyme alpha-amylase kiểm tra bằng thuốc thử Lugol',
      sliderLabel: 'Thời gian mất màu Lugol t (phút):',
      min: 2, max: 10, step: 1, initVal: 8,
      formatVal: function (t) { return 't = ' + t.toFixed(1) + ' phút'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 8 } : (st === 1 ? { val: 6 } : (st === 2 ? { val: 5 } : (st === 3 ? { val: 3 } : { val: 4 })));
      },
      render: function (st, tMin) {
        var rate = 200 / tMin;
        var wells = [];
        var cols = ['#312e81', '#4c1d95', '#7c2d12', '#b45309', '#f59e0b'];
        for (var i = 0; i < 5; i++) {
          var wx = 44 + i * 44;
          wells.push('<circle cx="' + wx + '" cy="134" r="15" fill="' + cols[i] + '" fill-opacity="0.78" stroke="var(--border)" stroke-width="1.4"/>');
        }
        var svg =
          svgTopBar('Thủy Phân Hồ Tinh Bột (α-Amylase 37 °C)', '20,0 mL dung dịch 1,0% (200 mg)') +
          '<rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="134" y="57" font-size="9.6" font-weight="800" fill="#7c3aed" text-anchor="middle">Khay sứ nhỏ giọt chỉ thị iốt Lugol</text>' +
          '<rect x="24" y="106" width="220" height="56" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.3"/>' +
          wells.join('') +
          '<text x="134" y="92" font-size="9.4" font-weight="750" fill="var(--muted)" text-anchor="middle">Xanh tím (0 phút) ⟶ Vàng nhạt (' + tMin.toFixed(1) + ' phút)</text>' +
          '<text x="134" y="206" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Phân giải hết m = 200 mg trong ' + tMin.toFixed(1) + ' phút</text>' +
          '<text x="134" y="225" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Tốc độ trung bình: ' + rate.toFixed(1) + ' mg/phút</text>' +
          '<rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="384" y="57" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Động học enzyme α-amylase nước bọt</text>' +
          svgStepBox(68, 32, !(st < 1) ? 'Lượng cơ chất: 20 mL × 1% = 200 mg' : 'Môi trường tối ưu: 37 °C và pH = 7,0', '#7c3aed', 'var(--card-alt)', false) +
          svgStepBox(108, 32, !(st < 2) ? 'Mất màu Lugol ⇒ còn 0 mg tinh bột' : 'Tinh bột cắt thành dextrin rồi mantôzơ', '#0284c7', 'var(--card-alt)', false) +
          svgStepBox(148, 32, !(st < 3) ? 'Công thức: v = 200 mg ÷ t (phút)' : 'Thời gian mất màu đang xét: ' + tMin.toFixed(1) + ' phút', '#d97706', 'rgba(217,119,6,0.10)', false) +
          (st === 4
            ? svgStepBox(188, 36, 'v = 200 ÷ 4,0 = 50 mg/phút ★', '#10b981', '#10b981', true)
            : svgStepBox(188, 36, 'Thử t = ' + tMin + ' phút ⇒ v = ' + rate.toFixed(1) + ' mg/phút', 'var(--muted)', 'var(--card-alt)', false)) +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt thời gian mất màu t để theo dõi tốc độ xúc tác amylase',
            'Bước 1: 20,0 mL hồ tinh bột 1,0% chứa đúng m = 0,20 g = 200 mg tinh bột',
            'Bước 2: Mất hoàn toàn màu xanh tím Lugol xác nhận 200 mg tinh bột đã hết',
            'Bước 3: Tốc độ phân giải trung bình v bằng khối lượng cơ chất chia thời gian t',
            'Bước 4: Với t = 4,0 phút, tốc độ phân giải đạt v = 200 ÷ 4,0 = 50 mg/phút ★'
          ]);
        var readout = !(st === 4)
          ? 'Nếu mất màu Lugol ở <b>t = ' + tMin.toFixed(1) + ' phút</b> (hết <code>200 mg</code> tinh bột): tốc độ xúc tác đạt <b>' + rate.toFixed(1) + ' mg/phút</b>.'
          : 'Chốt tại thời điểm mất màu <b>t = 4,0 phút</b>: <code>v = 200 mg ÷ 4,0 phút =</code> <b>50 mg/phút</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 111-2: Small Intestine Surface Area Amplification */
  window.VARIANT_STAGE_CAPTIONS['111-2'] = {
    title: 'Ba Tầng Khuếch Đại Diện Tích Hấp Thu Ruột Non: Nếp Gấp × Nhung Mao × Vi Nhung Mao',
    guide: 'Điều chỉnh <b>hệ số vi nhung mao k₃</b> ở diềm bàn chải biểu mô ruột để thấy hiệu ứng nhân chồng 3 cấp giải phẫu so với ống trụ trơn <code>S₀</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt hệ số khuếch đại vi nhung mao <code>k₃</code> để quan sát cách ba tầng nếp gấp niêm mạc ruột non nhân bội diện tích bề mặt hấp thu dưỡng chất.',
      '👣 <b>Bước 1/4:</b> Tầng giải phẫu thứ nhất: các nếp gấp van ngang vòng (van Kerckring) làm diện tích mặt trong tăng gấp <code>k₁ = 3</code> lần so với ống trơn <code>S₀</code>.',
      '🔎 <b>Bước 2/4:</b> Tầng giải phẫu thứ hai: hệ thống lông ruột (nhung mao) phủ dày trên nếp gấp nhân tiếp diện tích lên <code>10</code> lần, đạt <code>3 × 10 = 30</code> lần <code>S₀</code>.',
      '📐 <b>Bước 3/4:</b> Tầng siêu hiển vi thứ ba: diềm bàn chải vi nhung mao trên đỉnh mỗi tế bào biểu mô tác động theo quy tắc nhân chồng <code>K = k₁ × k₂ × k₃</code> (không phải phép cộng).',
      '🎯 <b>Bước 4/4:</b> Với hệ số vi nhung mao chuẩn <code>k₃ = 20</code>, tổng diện tích bề mặt hấp thu thực tế gấp <code>3 × 10 × 20 =</code> <b>600 lần</b> <code>S₀</code>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['111-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình ba tầng khuếch đại diện tích bề mặt hấp thu ở niêm mạc ruột non người',
      sliderLabel: 'Hệ số khuếch đại vi nhung mao k₃:',
      min: 5, max: 25, step: 5, initVal: 10,
      formatVal: function (k3) { return 'k₃ = ' + k3 + '× (3 × 10 × ' + k3 + ')'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 10 } : (st === 1 ? { val: 5 } : (st === 2 ? { val: 15 } : (st === 3 ? { val: 25 } : { val: 20 })));
      },
      render: function (st, k3) {
        var totalMult = 3 * 10 * k3;
        var brush = [];
        var nBr = Math.min(18, Math.max(6, Math.round(k3 * 0.7)));
        for (var i = 0; i < nBr; i++) {
          var bx = 42 + i * (180 / nBr);
          brush.push('<rect x="' + bx.toFixed(1) + '" y="148" width="5" height="28" rx="2.5" fill="rgba(220,38,38,0.28)" stroke="#dc2626" stroke-width="1.1"/>');
        }
        var svg =
          svgTopBar('Giải Phẫu Niêm Mạc Ruột Non Người', 'Quy Tắc Nhân Chồng 3 Cấp Độ') +
          '<rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="134" y="57" font-size="9.6" font-weight="800" fill="#dc2626" text-anchor="middle">Van ngang (3×) ⟶ Lông ruột (10×)</text>' +
          '<path d="M32,108 Q52,72 72,108 Q92,72 112,108 Q132,72 152,108 Q172,72 192,108 Q212,72 232,108" fill="none" stroke="#e11d48" stroke-width="2.6"/>' +
          '<text x="134" y="136" font-size="9.3" font-weight="800" fill="#7c3aed" text-anchor="middle">Diềm bàn chải vi nhung mao (' + k3 + '×)</text>' +
          brush.join('') +
          '<line x1="36" y1="176" x2="232" y2="176" stroke="#dc2626" stroke-width="2"/>' +
          '<text x="134" y="206" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">S = 3 × 10 × ' + k3 + ' × S₀</text>' +
          '<text x="134" y="225" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Tổng độ phóng đại diện tích: ' + totalMult + ' lần</text>' +
          '<rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="384" y="57" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Chuỗi cấp số nhân hình học phân tầng</text>' +
          svgStepBox(68, 32, !(st < 1) ? 'Cấp 1 — Nếp gấp van ngang: 3 × S₀' : 'Ống trơn cơ sở ban đầu có diện tích S₀', '#e11d48', 'var(--card-alt)', false) +
          svgStepBox(108, 32, !(st < 2) ? 'Cấp 2 — Lông ruột: 3 × 10 = 30 × S₀' : 'Nhung mao mọc phủ khắp mặt nếp gấp', '#7c3aed', 'var(--card-alt)', false) +
          svgStepBox(148, 32, !(st < 3) ? 'Cấp 3 — Vi nhung mao: nhân tiếp k₃ lần' : 'Bẫy sai: không lấy 3 + 10 + ' + k3, '#d97706', 'rgba(217,119,6,0.10)', false) +
          (st === 4
            ? svgStepBox(188, 36, 'K = 3 × 10 × 20 = 600 lần ★', '#10b981', '#10b981', true)
            : svgStepBox(188, 36, 'Thử k₃ = ' + k3 + ' ⇒ K = ' + totalMult + ' lần', 'var(--muted)', 'var(--card-alt)', false)) +
          svgStageBanner(st, [
            'Bước 0: Thay đổi hệ số vi nhung mao k₃ để thấy diện tích hấp thu tăng vọt theo tích số',
            'Bước 1: Hệ nếp gấp van ngang nhân diện tích ống trụ trơn lên 3 lần S₀',
            'Bước 2: Hệ nhung mao nhân tiếp 10 lần trên nền nếp gấp: 3 × 10 = 30 lần S₀',
            'Bước 3: Hệ vi nhung mao đỉnh tế bào biểu mô nhân chồng thêm k₃ = 20 lần nữa',
            'Bước 4: Tổng diện tích hấp thu thực tế của ruột non gấp 600 lần S₀ ★'
          ]);
        var readout = !(st === 4)
          ? 'Với hệ số vi nhung mao <b>k₃ = ' + k3 + '</b>: tổng diện tích bề mặt niêm mạc đạt <code>3 × 10 × ' + k3 + ' =</code> <b>' + totalMult + ' lần</b> <code>S₀</code>.'
          : 'Chốt với <b>k₃ = 20</b>: <code>S ÷ S₀ = 3 × 10 × 20 =</code> <b>600 lần</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 111-3: Evaporative Sweat Thermoregulation */
  window.VARIANT_STAGE_CAPTIONS['111-3'] = {
    title: 'Điều Hòa Thân Nhiệt Khi Vận Động Bền: Bay Hơi Mồ Hôi (580 kcal / L)',
    guide: 'Thay đổi <b>tổng nhiệt dư thừa Q (kcal)</b> để tính phần nhiệt thải qua kênh bay hơi mồ hôi (80%) và thể tích mồ hôi cần bay hơi hết trên da.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt tổng nhiệt lượng dư thừa <code>Q</code> khi chạy bền để quan sát tuyến mồ hôi ngoại tiết bài xuất nước làm mát bề mặt da.',
      '👣 <b>Bước 1/4:</b> Phân tách ngân sách thải nhiệt cơ thể: trừ đi <code>20%</code> thải qua bức xạ–đối lưu và hơi thở, còn đúng <code>80%</code> tổng nhiệt dư phải thải nhờ mồ hôi.',
      '🔎 <b>Bước 2/4:</b> Tính nhiệt lượng thực tế phải giải phóng qua con đường bay hơi mồ hôi: <code>Q(mồ hôi) = 1450 × 80% = 1160 kcal</code>.',
      '📐 <b>Bước 3/4:</b> Mỗi <code>1,0 L</code> mồ hôi hóa hơi hoàn toàn trên mặt da hấp thụ ẩn nhiệt <code>λ = 580 kcal</code> (mồ hôi nhỏ giọt không kịp bay hơi sẽ không lấy nhiệt này).',
      '🎯 <b>Bước 4/4:</b> Chia nhiệt lượng bay hơi cho ẩn nhiệt hóa hơi chốt thể tích mồ hôi cần bay hơi hết: <code>V = 1160 ÷ 580 =</code> <b>2 L</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['111-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình cân bằng thải nhiệt và bay hơi mồ hôi qua tuyến mồ hôi da',
      sliderLabel: 'Tổng nhiệt lượng dư thừa Q (kcal):',
      min: 725, max: 1740, step: 145, initVal: 1305,
      formatVal: function (q) { return q + ' kcal'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 1305 } : (st === 1 ? { val: 870 } : (st === 2 ? { val: 1160 } : (st === 3 ? { val: 1595 } : { val: 1450 })));
      },
      render: function (st, Q) {
        var qSweat = Math.round(Q * 0.8);
        var volL = qSweat / 580;
        var svg =
          svgTopBar('Điều Hòa Thân Nhiệt & Bay Hơi Mồ Hôi', 'Ẩn nhiệt hóa hơi λ = 580 kcal/L') +
          '<rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="134" y="57" font-size="9.6" font-weight="800" fill="#0284c7" text-anchor="middle">Tuyến mồ hôi da (80% nhiệt dư)</text>' +
          '<rect x="34" y="138" width="200" height="44" rx="6" fill="rgba(251,146,60,0.20)" stroke="#ea580c" stroke-width="1.5"/>' +
          '<path d="M114,174 C104,174 104,162 116,162 C126,162 124,172 118,166 L118,138" fill="none" stroke="#0284c7" stroke-width="2.2"/>' +
          '<path d="M84,132 L84,88 M79,95 L84,88 L89,95" stroke="#0284c7" stroke-width="2" fill="none"/>' +
          '<path d="M134,132 L134,84 M129,91 L134,84 L139,91" stroke="#0284c7" stroke-width="2.2" fill="none"/>' +
          '<path d="M184,132 L184,96 M179,103 L184,96 L189,103" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="3 2" fill="none"/>' +
          '<text x="134" y="206" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Q(mồ hôi) = ' + qSweat + ' kcal</text>' +
          '<text x="134" y="225" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Thể tích bay hơi: ' + volL.toFixed(2) + ' L</text>' +
          '<rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="384" y="57" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Cân bằng thải nhiệt khi vận động bền</text>' +
          svgStepBox(68, 32, !(st < 1) ? '20% bức xạ–hơi thở • 80% qua mồ hôi' : 'Bay hơi mồ hôi gánh 80% tổng nhiệt dư', '#ea580c', 'var(--card-alt)', false) +
          svgStepBox(108, 32, !(st < 2) ? 'Q(mồ hôi) = 1450 × 0,80 = 1160 kcal' : 'Mỗi 1,0 L mồ hôi mang đi 580 kcal', '#0284c7', 'var(--card-alt)', false) +
          svgStepBox(148, 32, !(st < 3) ? 'Công thức: V = Q(mồ hôi) ÷ 580' : 'Thể tích cần tiết: V = Q(mồ hôi) ÷ 580', '#7c3aed', 'var(--card-alt)', false) +
          (st === 4
            ? svgStepBox(188, 36, 'V = 1160 ÷ 580 = 2 L ★', '#10b981', '#10b981', true)
            : svgStepBox(188, 36, 'Thử Q = ' + Q + ' kcal ⇒ V = ' + volL.toFixed(2) + ' L', 'var(--muted)', 'var(--card-alt)', false)) +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt Q để quan sát lượng mồ hôi cần bay hơi làm mát cơ thể',
            'Bước 1: Trừ 20% thải khô và hô hấp, đúng 80% nhiệt dư thải qua bay hơi mồ hôi',
            'Bước 2: Với Q = 1450 kcal, nhiệt thải qua mồ hôi là 1450 × 80% = 1160 kcal',
            'Bước 3: Chia cho ẩn nhiệt hóa hơi của mồ hôi trên mặt da (580 kcal / 1,0 L)',
            'Bước 4: Thể tích mồ hôi cần bay hơi hoàn toàn là V = 1160 ÷ 580 = 2 L ★'
          ]);
        var readout = !(st === 4)
          ? 'Khi nhiệt dư thừa là <b>Q = ' + Q + ' kcal</b>: phần thải qua mồ hôi (<code>80%</code>) là <code>' + qSweat + ' kcal</code> ⇒ cần bay hơi <b>' + volL.toFixed(2) + ' L</b>.'
          : 'Chốt tại <b>Q = 1450 kcal</b>: <code>Q(mồ hôi) = 1160 kcal</code> ÷ <code>580 kcal/L</code> ⇒ Đáp số: <b>2 L</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 111-4: Dietary Calcium RDI Percentage */
  window.VARIANT_STAGE_CAPTIONS['111-4'] = {
    title: 'Định Lượng Khẩu Phần Khoáng Canxi: Sữa Tươi + Cam Tươi So Với Nhu Cầu 1000 mg',
    guide: 'Điều chỉnh <b>thể tích sữa tươi V<sub>sữa</sub> (mL)</b> kết hợp cùng <code>150 g</code> cam tươi để xem tỉ lệ phần trăm đáp ứng nhu cầu Canxi hàng ngày.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt thể tích sữa tươi uống trong bữa phụ để quan sát thanh tích lũy khoáng chất Canxi (<code>Ca²⁺</code>) tiến dần tới ngưỡng khuyến nghị thiếu niên.',
      '👣 <b>Bước 1/4:</b> Tính hàm lượng Canxi thu nhận từ <code>250 mL</code> sữa tươi (mật độ <code>120 mg / 100 mL</code>): <code>m₁ = (250 ÷ 100) × 120 = 300 mg</code>.',
      '🔎 <b>Bước 2/4:</b> Tính hàm lượng Canxi bổ sung từ <code>150 g</code> cam tươi (mật độ <code>40 mg / 100 g</code>): <code>m₂ = (150 ÷ 100) × 40 = 60 mg</code>.',
      '📐 <b>Bước 3/4:</b> Cộng lượng Canxi từ cả hai nguồn thực phẩm trong bữa phụ: <code>m(tổng) = 300 + 60 = 360 mg</code> trên tổng nhu cầu <code>1000 mg/ngày</code>.',
      '🎯 <b>Bước 4/4:</b> Quy đổi sang tỉ lệ phần trăm đáp ứng nhu cầu khuyến nghị hàng ngày: <code>(360 ÷ 1000) × 100% =</code> <b>36 %</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['111-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Biểu đồ khẩu phần Canxi từ sữa tươi và cam tươi so với nhu cầu 1000 mg mỗi ngày',
      sliderLabel: 'Thể tích sữa tươi V<sub>sữa</sub> (mL):',
      min: 100, max: 350, step: 50, initVal: 150,
      formatVal: function (v) { return v + ' mL sữa + 150 g cam'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 150 } : (st === 1 ? { val: 200 } : (st === 2 ? { val: 100 } : (st === 3 ? { val: 300 } : { val: 250 })));
      },
      render: function (st, vMilk) {
        var caMilk = Math.round((vMilk / 100) * 120);
        var caOrange = 60;
        var caTot = caMilk + caOrange;
        var pct = (caTot / 10).toFixed(1);
        var wMilk = Math.round((caMilk / 1000) * 188);
        var wOrg = Math.round((caOrange / 1000) * 188);
        var svg =
          svgTopBar('Khẩu Phần Canxi Thiếu Niên (RDI = 1000 mg)', 'Sữa 120 mg/100mL • Cam 40 mg/100g') +
          '<rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="134" y="57" font-size="9.6" font-weight="800" fill="#0284c7" text-anchor="middle">Bữa phụ: Sữa tươi + 150 g cam</text>' +
          '<rect x="52" y="76" width="44" height="62" rx="6" fill="rgba(2,132,199,0.16)" stroke="#0284c7" stroke-width="1.8"/>' +
          '<text x="74" y="112" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">' + vMilk + 'mL</text>' +
          '<circle cx="176" cy="108" r="26" fill="rgba(249,115,22,0.28)" stroke="#ea580c" stroke-width="1.8"/>' +
          '<text x="176" y="112" font-size="9.4" font-weight="800" fill="#c2410c" text-anchor="middle">150 g</text>' +
          '<rect x="40" y="158" width="188" height="18" rx="5" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<rect x="40" y="158" width="' + wMilk + '" height="18" rx="4" fill="#0284c7"/>' +
          '<rect x="' + (40 + wMilk) + '" y="158" width="' + wOrg + '" height="18" fill="#f97316"/>' +
          '<text x="134" y="206" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Ca = ' + caMilk + ' + 60 = ' + caTot + ' mg / 1000 mg</text>' +
          '<text x="134" y="225" font-size="9.4" font-weight="750" fill="#059669" text-anchor="middle">Mức đáp ứng RDI: ' + pct + '%</text>' +
          '<rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="384" y="57" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Cộng gộp khoáng chất khẩu phần</text>' +
          svgStepBox(68, 32, !(st < 1) ? '250 mL sữa: 2,5 × 120 = 300 mg Ca' : 'Sữa hiện cung cấp: ' + caMilk + ' mg Ca', '#0284c7', 'var(--card-alt)', false) +
          svgStepBox(108, 32, !(st < 2) ? '150 g cam: 1,5 × 40 = 60 mg Ca' : '150 g cam cố định góp thêm 60 mg Ca', '#ea580c', 'var(--card-alt)', false) +
          svgStepBox(148, 32, !(st < 3) ? 'Tổng bữa phụ: 300 + 60 = 360 mg' : 'Tổng hiện tại: ' + caTot + ' mg / 1000 mg', '#7c3aed', 'var(--card-alt)', false) +
          (st === 4
            ? svgStepBox(188, 36, '360 ÷ 1000 × 100% = 36 % ★', '#10b981', '#10b981', true)
            : svgStepBox(188, 36, 'Tỉ lệ hiện đạt: ' + pct + '% nhu cầu', 'var(--muted)', 'var(--card-alt)', false)) +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt V(sữa) để quan sát tỉ lệ Canxi lấp đầy thanh nhu cầu 1000 mg',
            'Bước 1: 250 mL sữa tươi cung cấp (250 ÷ 100) × 120 = 300 mg Canxi',
            'Bước 2: 150 g cam tươi cung cấp (150 ÷ 100) × 40 = 60 mg Canxi',
            'Bước 3: Tổng lượng Canxi hấp thu từ khẩu phần bữa phụ là 300 + 60 = 360 mg',
            'Bước 4: Đối chiếu nhu cầu 1000 mg/ngày chốt tỉ lệ đáp ứng 36 % ★'
          ]);
        var readout = !(st === 4)
          ? 'Với <b>' + vMilk + ' mL sữa</b> (<code>' + caMilk + ' mg</code>) và <code>150 g cam</code> (<code>60 mg</code>): tổng Canxi đạt <code>' + caTot + ' mg</code> (<b>' + pct + '%</b> nhu cầu).'
          : 'Chốt với <b>250 mL sữa + 150 g cam</b>: <code>360 mg ÷ 1000 mg × 100% =</code> <b>36 %</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 112: NST GIỚI TÍNH XO – ZW, CHỈ SỐ NGUYÊN PHÂN & SINH ĐÔI WEINBERG (112-1..112-4)
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_112_sex_chrom_twins'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt bộ NST lưỡng bội con cái <code>2n (XX)</code> ở côn trùng cánh thẳng để quan sát sự phân ly bất đối xứng của chiếc <code>X</code> đơn độc ở con đực <code>XO</code>.',
    '👣 <b>Bước 1/4:</b> Ở hệ xác định giới tính <code>XX – XO</code>, con đực chỉ mang <code>1</code> chiếc NST giới tính <code>X</code> không có bản sao tương đồng nên tổng số NST sinh dưỡng là <code>2n − 1</code>.',
    '🔎 <b>Bước 2/4:</b> Với châu chấu cái <code>2n = 24</code> (<code>22A + XX</code>), tế bào sinh tinh châu chấu đực <code>XO</code> chứa <code>23</code> NST gồm <code>22</code> NST thường (<code>11</code> cặp) và <code>1</code> NST <code>X</code>.',
    '📐 <b>Bước 3/4:</b> Khi giảm phân bình thường, <code>11</code> cặp NST thường phân ly đều mỗi cực <code>11A</code>, còn chiếc <code>X</code> đi độc lập về một cực tạo hai loại tinh trùng <code>(11A + X)</code> và <code>(11A + O)</code>.',
    '🎯 <b>Bước 4/4:</b> Loại tinh trùng không mang NST giới tính <code>X</code> (<code>11A + O</code>) chứa tổng cộng đúng <b>11 NST</b> đơn!'
  ];

  window.VIZ_REGISTRY['bio_112_sex_chrom_twins'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình giảm phân tế bào sinh tinh châu chấu đực kiểu nhiễm sắc thể XO',
      sliderLabel: 'Bộ NST lưỡng bội con cái 2n (XX):',
      min: 16, max: 28, step: 4, initVal: 20,
      formatVal: function (n2) { return 'Cái 2n = ' + n2 + ' • Đực XO = ' + (n2 - 1); },
      stagePreset: function (st) {
        return st === 0 ? { val: 20 } : (st === 1 ? { val: 16 } : (st === 2 ? { val: 28 } : { val: 24 }));
      },
      render: function (st, fem2n) {
        var maleTot = fem2n - 1;
        var autoPairs = (fem2n - 2) / 2;
        var spWithX = autoPairs + 1;
        var spNoX = autoPairs;
        var svg =
          svgTopBar('Giảm Phân Côn Trùng Đực Hệ XX – XO', 'Phân Ly Chiếc X Đơn Độc') +
          '<rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="134" y="57" font-size="9.6" font-weight="800" fill="#7c3aed" text-anchor="middle">Tế bào sinh tinh (' + (autoPairs * 2) + 'A + X = ' + maleTot + ')</text>' +
          '<ellipse cx="134" cy="126" rx="88" ry="52" fill="rgba(124,58,237,0.06)" stroke="#7c3aed" stroke-width="1.8"/>' +
          '<line x1="134" y1="76" x2="134" y2="176" stroke="var(--border)" stroke-width="1.3" stroke-dasharray="4 3"/>' +
          '<circle cx="88" cy="126" r="30" fill="rgba(2,132,199,0.14)" stroke="#0284c7" stroke-width="1.6"/>' +
          '<text x="88" y="122" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">' + autoPairs + 'A + X</text>' +
          '<text x="88" y="140" font-size="9.4" font-weight="800" fill="#7c3aed" text-anchor="middle">(' + spWithX + ' NST)</text>' +
          '<circle cx="180" cy="126" r="30" fill="rgba(16,185,129,0.14)" stroke="#059669" stroke-width="1.6"/>' +
          '<text x="180" y="122" font-size="9.5" font-weight="800" fill="#059669" text-anchor="middle">' + autoPairs + 'A + O</text>' +
          '<text x="180" y="140" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">(' + spNoX + ' NST)</text>' +
          '<text x="134" y="206" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Tinh trùng có X: ' + spWithX + ' • Không X: ' + spNoX + '</text>' +
          '<text x="134" y="225" font-size="9.4" font-weight="750" fill="#059669" text-anchor="middle">Giao tử O chỉ mang ' + spNoX + ' NST thường</text>' +
          '<rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="384" y="57" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Kiểm toán bộ NST đơn bội giao tử</text>' +
          svgStepBox(68, 32, !(st < 1) ? 'Đực XO thiếu 1 chiếc X ⇒ số NST lẻ' : 'Cái XX chẵn • Đực XO lẻ (2n − 1)', '#7c3aed', 'var(--card-alt)', false) +
          svgStepBox(108, 32, !(st < 2) ? 'Châu chấu đực: 22 NST thường + 1 X' : 'Số cặp NST thường hiện tại: ' + autoPairs + ' cặp', '#0284c7', 'var(--card-alt)', false) +
          svgStepBox(148, 32, !(st < 3) ? '2 loại giao tử: (11A + X) và (11A + O)' : 'Tránh bẫy chia đôi 23 ÷ 2 = 11,5!', '#d97706', 'rgba(217,119,6,0.10)', false) +
          (st === 4
            ? svgStepBox(188, 36, 'Tinh trùng không X: 11 NST ★', '#10b981', '#10b981', true)
            : svgStepBox(188, 36, 'Giao tử không X hiện mang: ' + spNoX + ' NST', 'var(--muted)', 'var(--card-alt)', false)) +
          svgStageBanner(st, [
            'Bước 0: Thay đổi bộ NST 2n (XX) để quan sát hai loại tinh trùng chênh nhau 1 chiếc X',
            'Bước 1: Con đực XO có tổng số NST lẻ vì chỉ mang duy nhất 1 NST giới tính X',
            'Bước 2: Châu chấu đực 2n = 23 gồm 22 NST thường (11 cặp tương đồng) và 1 NST X',
            'Bước 3: Giảm phân chia đều 11 NST thường về mỗi cực, chiếc X chỉ về 1 cực',
            'Bước 4: Tinh trùng không mang X (giao tử O) chứa đúng 11 NST đơn ★'
          ]);
        var readout = !(st === 4)
          ? 'Với loài có cái <b>2n = ' + fem2n + ' (XX)</b> và đực <code>' + maleTot + ' (XO)</code>: tinh trùng không mang <code>X</code> chứa <b>' + spNoX + ' NST</b> đơn.'
          : 'Chốt ở châu chấu (cái <code>2n = 24</code>, đực <code>XO = 23</code>): loại tinh trùng không mang <code>X</code> chứa đúng <b>11 NST</b> đơn.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 112-2: Z-Linked Inheritance in Poultry (ZW) */
  window.VARIANT_STAGE_CAPTIONS['112-2'] = {
    title: 'Di Truyền Liên Kết Giới Tính Ở Gà (Trống ZZ – Mái ZW): Phép Lai ♂ ZᴬZᵃ × ♀ ZᵃW',
    guide: 'Điều chỉnh <b>tỉ lệ giao tử Zᴬ từ bố (%)</b> trên khung Punnett để kiểm chứng cơ chế di truyền chéo từ gà trống sang gà mái con ở hệ <code>ZZ – ZW</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt tần số tinh trùng mang alen trội <code>Zᴬ</code> phối hợp với hai loại trứng đồng xác suất <code>Zᵃ</code> và <code>W</code> của gà mái để quan sát bảng Punnett.',
      '👣 <b>Bước 1/4:</b> Ngược với hệ <code>XX – XY</code> ở thú, ở loài gà con trống mang cặp tương đồng <code>ZZ</code> còn con mái thuộc giới dị giao tử <code>ZW</code> (<code>W</code> không mang alen tương ứng).',
      '🔎 <b>Bước 2/4:</b> Gà trống dị hợp lông vằn đậm <code>♂ ZᴬZᵃ</code> giảm phân bình thường tạo <code>50% Zᴬ : 50% Zᵃ</code>; gà mái <code>♀ ZᵃW</code> tạo <code>50% Zᵃ : 50% W</code>.',
      '📐 <b>Bước 3/4:</b> Nhân độc lập tạo <code>4</code> tổ hợp đồng tỉ lệ ở <code>F₁</code>: <code>ZᴬZᵃ</code> (trống đậm), <code>ZᵃZᵃ</code> (trống nhạt), <code>ZᴬW</code> (mái đậm) và <code>ZᵃW</code> (mái nhạt).',
      '🎯 <b>Bước 4/4:</b> Tính trên tổng số gà con toàn đàn <code>F₁</code>, tỉ lệ gà mái lông vằn đậm (<code>♀ ZᴬW</code>) chiếm đúng <code>0,50 × 0,50 =</code> <b>25 %</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['112-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Khung Punnett di truyền liên kết giới tính Z-W màu lông vằn ở gà',
      sliderLabel: 'Tỉ lệ giao tử đực Zᴬ (%):',
      min: 20, max: 80, step: 10, initVal: 60,
      formatVal: function (p) { return 'Zᴬ = ' + p + '% • Zᵃ = ' + (100 - p) + '%'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 60 } : (st === 1 ? { val: 40 } : (st === 2 ? { val: 70 } : (st === 3 ? { val: 30 } : { val: 50 })));
      },
      render: function (st, pZA) {
        var pZa = 100 - pZA;
        var fZAW = (pZA * 0.5).toFixed(1);
        var fZaW = (pZa * 0.5).toFixed(1);
        var svg =
          svgTopBar('Di Truyền Giới Tính Hệ ZZ – ZW Ở Gà', 'A: vằn đậm > a: vằn nhạt') +
          '<rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="134" y="57" font-size="9.6" font-weight="800" fill="#0284c7" text-anchor="middle">Bảng Punnett: ♂(Zᴬ, Zᵃ) × ♀(Zᵃ, W)</text>' +
          '<rect x="44" y="76" width="88" height="48" rx="6" fill="rgba(2,132,199,0.12)" stroke="#0284c7" stroke-width="1.4"/>' +
          '<text x="88" y="96" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">♂ ZᴬZᵃ</text>' +
          '<text x="88" y="114" font-size="9.3" font-weight="700" fill="var(--fg)" text-anchor="middle">' + fZAW + '%</text>' +
          '<rect x="138" y="76" width="88" height="48" rx="6" fill="rgba(16,185,129,0.18)" stroke="#059669" stroke-width="1.8"/>' +
          '<text x="182" y="96" font-size="9.5" font-weight="900" fill="#059669" text-anchor="middle">♀ ZᴬW ★</text>' +
          '<text x="182" y="114" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">' + fZAW + '%</text>' +
          '<rect x="44" y="130" width="88" height="48" rx="6" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.3"/>' +
          '<text x="88" y="150" font-size="9.5" font-weight="800" fill="var(--muted)" text-anchor="middle">♂ ZᵃZᵃ</text>' +
          '<text x="88" y="168" font-size="9.3" font-weight="700" fill="var(--muted)" text-anchor="middle">' + fZaW + '%</text>' +
          '<rect x="138" y="130" width="88" height="48" rx="6" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.3"/>' +
          '<text x="182" y="150" font-size="9.5" font-weight="800" fill="var(--muted)" text-anchor="middle">♀ ZᵃW</text>' +
          '<text x="182" y="168" font-size="9.3" font-weight="700" fill="var(--muted)" text-anchor="middle">' + fZaW + '%</text>' +
          '<text x="134" y="206" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Trứng ♀: 50% Zᵃ • 50% W</text>' +
          '<text x="134" y="225" font-size="9.4" font-weight="750" fill="#059669" text-anchor="middle">Gà mái vằn đậm ZᴬW: ' + fZAW + '% đàn F₁</text>' +
          '<rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="384" y="57" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Tổ hợp giao tử giới tính chim</text>' +
          svgStepBox(68, 32, !(st < 1) ? 'Trống ZZ • Mái ZW (dị giao tử)' : 'Mái nhận Z duy nhất trực tiếp từ bố', '#0284c7', 'var(--card-alt)', false) +
          svgStepBox(108, 32, !(st < 2) ? '♂ ZᴬZᵃ cho 1/2 Zᴬ • ♀ ZᵃW cho 1/2 W' : 'Trứng W luôn chiếm đúng 50% giao tử cái', '#7c3aed', 'var(--card-alt)', false) +
          svgStepBox(148, 32, !(st < 3) ? 'Tính trên TỔNG F₁ (không chỉ riêng mái)' : 'Tránh bẫy trả lời 50% trong riêng nhóm mái', '#d97706', 'rgba(217,119,6,0.10)', false) +
          (st === 4
            ? svgStepBox(188, 36, 'P(♀ ZᴬW) = 1/2 × 1/2 = 25 % ★', '#10b981', '#10b981', true)
            : svgStepBox(188, 36, 'Hiện tại P(♀ ZᴬW) = ' + fZAW + '%', 'var(--muted)', 'var(--card-alt)', false)) +
          svgStageBanner(st, [
            'Bước 0: Thay đổi tần số tinh trùng Zᴬ để quan sát 4 ô kiểu gen F₁ biến thiên',
            'Bước 1: Ở gà, con mái mang cặp ZW nên nhận chiếc Z duy nhất từ gà trống bố',
            'Bước 2: Bố ZᴬZᵃ cho 50% tinh trùng Zᴬ; mẹ ZᵃW cho 50% trứng W',
            'Bước 3: Xác suất tổ hợp gà mái vằn đậm ZᴬW bằng tích hai phân số độc lập',
            'Bước 4: Tỉ lệ gà mái lông vằn đậm ZᴬW trên tổng đàn F₁ bằng 25 % ★'
          ]);
        var readout = !(st === 4)
          ? 'Khi tinh trùng <code>Zᴬ</code> chiếm <b>' + pZA + '%</b> và trứng <code>W</code> chiếm <code>50%</code>: tổ hợp gà mái vằn đậm <code>ZᴬW</code> đạt <b>' + fZAW + '%</b> toàn đàn.'
          : 'Chốt phép lai <b>♂ ZᴬZᵃ × ♀ ZᵃW</b>: <code>P(♀ ZᴬW) = 50% × 50% =</code> <b>25 %</b> tổng số gà con <code>F₁</code>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 112-3: Sea Urchin Embryo Mitotic Index */
  window.VARIANT_STAGE_CAPTIONS['112-3'] = {
    title: 'Chu Kỳ Tế Bào Phôi Nhím Biển Bất Đồng Bộ & Kỳ Vọng Chỉ Số Nguyên Phân Pha M',
    guide: 'Điều chỉnh <b>tổng số tế bào trên ảnh chụp N</b> của quần thể phân chia bất đồng bộ (pha M chiếm 20% chu kỳ) để đếm số tế bào đang nguyên phân.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt tổng số tế bào phôi nhím biển <code>N</code> trên vi trường chụp tức thời để quan sát phân bố giữa kỳ trung gian (<code>80%</code>) và pha <code>M</code> (<code>20%</code>).',
      '👣 <b>Bước 1/4:</b> Trong quần thể phân chia hoàn toàn bất đồng bộ và ổn định, xác suất bắt gặp một tế bào ở một pha bằng đúng tỷ phần thời gian của pha đó trong chu kỳ.',
      '🔎 <b>Bước 2/4:</b> Chu kỳ tế bào dài <code>90 phút</code> với kỳ trung gian chiếm <code>80%</code> và pha nguyên phân <code>M</code> chiếm <code>20%</code> (<code>p_M = 0,20</code>, tức <code>18 phút</code>).',
      '📐 <b>Bước 3/4:</b> Số tế bào kỳ vọng đang có thoi phân bào ở pha <code>M</code> trên ảnh chụp tức thời tuân theo công thức <code>N_M = N × p_M = N × 0,20</code>.',
      '🎯 <b>Bước 4/4:</b> Với quần thể chuẩn gồm <code>N = 450</code> tế bào phôi nhím biển, số tế bào kỳ vọng đang ở pha <code>M</code> bằng <code>450 × 20% =</code> <b>90 tế bào</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['112-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Đồng hồ chu kỳ tế bào phôi nhím biển và vi trường đếm chỉ số nguyên phân pha M',
      sliderLabel: 'Tổng số tế bào trên ảnh chụp N:',
      min: 200, max: 550, step: 50, initVal: 300,
      formatVal: function (N) { return 'N = ' + N + ' tế bào'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 300 } : (st === 1 ? { val: 250 } : (st === 2 ? { val: 350 } : (st === 3 ? { val: 500 } : { val: 450 })));
      },
      render: function (st, N) {
        var nM = Math.round(N * 0.20);
        var nInter = N - nM;
        var cells = [];
        for (var i = 0; i < 20; i++) {
          var cx = 56 + (i % 5) * 38;
          var cy = 92 + Math.floor(i / 5) * 26;
          var isM = (i % 5) === 0;
          cells.push('<circle cx="' + cx + '" cy="' + cy + '" r="9" fill="' + (isM ? 'rgba(220,38,38,0.22)' : 'rgba(2,132,199,0.14)') + '" stroke="' + (isM ? '#dc2626' : '#0284c7') + '" stroke-width="1.5"/>');
          if (isM) {
            cells.push('<line x1="' + (cx - 4) + '" y1="' + cy + '" x2="' + (cx + 4) + '" y2="' + cy + '" stroke="#dc2626" stroke-width="2"/>');
          } else {
            cells.push('<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="#0284c7"/>');
          }
        }
        var svg =
          svgTopBar('Chỉ Số Nguyên Phân Phôi Nhím Biển', 'Trung gian 80% • Pha M 20%') +
          '<rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="134" y="57" font-size="9.6" font-weight="800" fill="#dc2626" text-anchor="middle">Ảnh chụp tức thời quần thể bất đồng bộ</text>' +
          cells.join('') +
          '<text x="134" y="206" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Trung gian: ' + nInter + ' • Pha M: ' + nM + ' tế bào</text>' +
          '<text x="134" y="225" font-size="9.4" font-weight="750" fill="#dc2626" text-anchor="middle">Tỷ phần pha M cố định: 20% tổng N</text>' +
          '<rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="384" y="57" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Tương đương thời gian ⇔ tần suất pha</text>' +
          svgStepBox(68, 32, !(st < 1) ? 'Chu kỳ 90 phút: Pha M chiếm 20%' : 'Chu kỳ 1,5 giờ: Kỳ trung gian 80%, M 20%', '#0284c7', 'var(--card-alt)', false) +
          svgStepBox(108, 32, !(st < 2) ? 'Xác suất gặp tế bào pha M: p = 0,20' : 'Mỗi 5 tế bào bất kỳ có trung bình 1 pha M', '#dc2626', 'var(--card-alt)', false) +
          svgStepBox(148, 32, !(st < 3) ? 'Kỳ vọng số tế bào M: N(M) = 0,20 × N' : 'Đang đếm trên mẫu N = ' + N + ' tế bào', '#7c3aed', 'var(--card-alt)', false) +
          (st === 4
            ? svgStepBox(188, 36, 'N(M) = 450 × 20% = 90 tế bào ★', '#10b981', '#10b981', true)
            : svgStepBox(188, 36, 'Với N = ' + N + ' ⇒ N(M) = ' + nM + ' tế bào', 'var(--muted)', 'var(--card-alt)', false)) +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt N để quan sát số tế bào đỏ đang ở pha phân chia M (20%)',
            'Bước 1: Trong quần thể bất đồng bộ, tỷ lệ tế bào ở mỗi pha bằng tỷ lệ thời gian pha',
            'Bước 2: Pha nguyên phân M chiếm 20% thời gian chu kỳ ⇒ chỉ số nguyên phân MI = 0,20',
            'Bước 3: Nhân tổng số tế bào khảo sát N với xác suất bắt gặp pha M (0,20)',
            'Bước 4: Trên mẫu N = 450 tế bào kỳ vọng thấy 450 × 0,20 = 90 tế bào pha M ★'
          ]);
        var readout = !(st === 4)
          ? 'Trên ảnh chụp <b>N = ' + N + ' tế bào</b> (pha <code>M</code> chiếm <code>20%</code> thời lượng chu kỳ): kỳ vọng bắt gặp <b>' + nM + ' tế bào</b> đang ở pha <code>M</code>.'
          : 'Chốt với <b>N = 450 tế bào</b> (chu kỳ <code>90 phút</code>, pha <code>M</code> chiếm <code>20%</code>): <code>450 × 0,20 =</code> <b>90 tế bào</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 112-4: Weinberg Differential Rule for Monozygotic Twins */
  window.VARIANT_STAGE_CAPTIONS['112-4'] = {
    title: 'Quy Tắc Vi Phân Weinberg Trong Di Truyền Quần Thể Người: Ước Lượng Sinh Đôi Cùng Trứng MZ',
    guide: 'Thay đổi <b>số cặp sinh đôi khác giới (1 trai – 1 gái)</b> trong tổng <code>32</code> cặp sinh đôi để suy ra tổng số cặp khác trứng <code>DZ</code> và số cặp cùng trứng <code>MZ</code>.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt số cặp sinh đôi khác giới trong đoàn hệ <code>32</code> cặp trẻ song sinh để quan sát cách quy tắc Weinberg tách nhóm khác trứng <code>DZ</code> và cùng trứng <code>MZ</code>.',
      '👣 <b>Bước 1/4:</b> Sinh đôi cùng trứng <code>MZ</code> có chung kiểu gen nên luôn cùng giới; do đó mọi cặp gồm <code>1</code> trai và <code>1</code> gái chắc chắn <code>100%</code> là sinh đôi khác trứng <code>DZ</code>.',
      '🔎 <b>Bước 2/4:</b> Ở sinh đôi khác trứng <code>DZ</code> (hai hợp tử độc lập, tỉ lệ nam : nữ <code>1 : 1</code>): xác suất cùng giới (<code>1/4</code> nam–nam + <code>1/4</code> nữ–nữ = <code>1/2</code>) đúng bằng xác suất khác giới (<code>1/2</code>).',
      '📐 <b>Bước 3/4:</b> Với <code>10</code> cặp <code>DZ</code> khác giới, suy ra có xấp xỉ <code>10</code> cặp <code>DZ</code> cùng giới ⇒ tổng số cặp sinh đôi khác trứng là <code>N(DZ) = 2 × 10 = 20</code> cặp.',
      '🎯 <b>Bước 4/4:</b> Lấy tổng số cặp song sinh trừ tổng số cặp khác trứng chốt ước lượng sinh đôi cùng trứng: <code>N(MZ) = 32 − 20 =</code> <b>12 cặp</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['112-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Biểu đồ phân tách cặp sinh đôi cùng trứng MZ và khác trứng DZ theo quy tắc Weinberg',
      sliderLabel: 'Số cặp sinh đôi khác giới (1 trai – 1 gái):',
      min: 4, max: 14, step: 2, initVal: 8,
      formatVal: function (k) { return k + ' cặp khác giới / 32 cặp'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 8 } : (st === 1 ? { val: 6 } : (st === 2 ? { val: 10 } : (st === 3 ? { val: 14 } : { val: 10 })));
      },
      render: function (st, dzOpp) {
        var dzSame = dzOpp;
        var dzTot = 2 * dzOpp;
        var mz = 32 - dzTot;
        var wOpp = Math.round((dzOpp / 32) * 192);
        var wSame = Math.round((dzSame / 32) * 192);
        var wMz = 192 - wOpp - wSame;
        var svg =
          svgTopBar('Quy Tắc Sinh Đôi Weinberg (Tổng 32 Cặp)', 'N(MZ) = Tổng − 2 × N(khác giới)') +
          '<rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="134" y="57" font-size="9.6" font-weight="800" fill="#7c3aed" text-anchor="middle">Cấu trúc 32 cặp trẻ sinh đôi</text>' +
          '<rect x="38" y="96" width="' + wOpp + '" height="34" fill="rgba(2,132,199,0.35)" stroke="#0284c7" stroke-width="1.4"/>' +
          '<rect x="' + (38 + wOpp) + '" y="96" width="' + wSame + '" height="34" fill="rgba(217,119,6,0.35)" stroke="#d97706" stroke-width="1.4"/>' +
          '<rect x="' + (38 + wOpp + wSame) + '" y="96" width="' + wMz + '" height="34" fill="rgba(16,185,129,0.38)" stroke="#059669" stroke-width="1.6"/>' +
          '<text x="134" y="84" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">Xanh lam: DZ ♂♀ • Cam: DZ cùng giới • Lục: MZ</text>' +
          '<text x="134" y="156" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">DZ khác giới: ' + dzOpp + ' • DZ cùng giới: ' + dzSame + '</text>' +
          '<text x="134" y="206" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Tổng khác trứng DZ = 2 × ' + dzOpp + ' = ' + dzTot + ' cặp</text>' +
          '<text x="134" y="225" font-size="9.4" font-weight="750" fill="#059669" text-anchor="middle">Ước tính cùng trứng MZ: ' + mz + ' cặp</text>' +
          '<rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="384" y="57" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Suy diễn thống kê di truyền người</text>' +
          svgStepBox(68, 32, !(st < 1) ? 'Cặp 1 trai – 1 gái luôn là khác trứng DZ' : 'MZ chung hợp tử nên không thể khác giới', '#0284c7', 'var(--card-alt)', false) +
          svgStepBox(108, 32, !(st < 2) ? 'P(DZ cùng giới) = P(DZ khác giới) = 1/2' : 'DZ cùng giới xấp xỉ bằng DZ khác giới', '#d97706', 'var(--card-alt)', false) +
          svgStepBox(148, 32, !(st < 3) ? 'Tổng DZ = 10 + 10 = 20 cặp' : 'Tổng DZ hiện tại: 2 × ' + dzOpp + ' = ' + dzTot + ' cặp', '#7c3aed', 'var(--card-alt)', false) +
          (st === 4
            ? svgStepBox(188, 36, 'N(MZ) = 32 − 20 = 12 cặp ★', '#10b981', '#10b981', true)
            : svgStepBox(188, 36, 'Thử ' + dzOpp + ' cặp ♂♀ ⇒ MZ = ' + mz + ' cặp', 'var(--muted)', 'var(--card-alt)', false)) +
          svgStageBanner(st, [
            'Bước 0: Thay đổi số cặp 1 trai – 1 gái để quan sát phần bù sinh đôi cùng trứng MZ',
            'Bước 1: 10 cặp khác giới bắt buộc thuộc nhóm sinh đôi khác trứng (DZ khác giới)',
            'Bước 2: Theo xác suất nhị thức giới tính 1:1, số cặp DZ cùng giới cũng xấp xỉ 10 cặp',
            'Bước 3: Cộng hai nhóm DZ được tổng số cặp sinh đôi khác trứng N(DZ) = 20 cặp',
            'Bước 4: Số cặp sinh đôi cùng trứng ước tính là N(MZ) = 32 − 20 = 12 cặp ★'
          ]);
        var readout = !(st === 4)
          ? 'Trong <code>32</code> cặp sinh đôi có <b>' + dzOpp + ' cặp khác giới</b>: ước tính <code>N(DZ) = ' + dzTot + '</code> cặp và <code>N(MZ) =</code> <b>' + mz + ' cặp</b>.'
          : 'Chốt với <b>10 cặp khác giới</b> trên tổng <code>32</code> cặp: <code>N(MZ) = 32 − 2 × 10 =</code> <b>12 cặp</b> sinh đôi cùng trứng.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 113: ĐA DẠNG SIMPSON D, CACBON RỪNG NGẬP MẶN, RÙA NÚI VÀNG & ĐÔ THỊ (113-1..113-4)
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_113_simpson_carbon'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt quân số loài ong <code>n₁</code> (giữ cố định tổng <code>N = 25</code> và <code>n₃ = 6</code>) để quan sát sự đồng đều tương đối làm thay đổi chỉ số đa dạng Simpson <code>D</code>.',
    '👣 <b>Bước 1/4:</b> Tính mẫu số tổ hợp chọn không hoàn lại hai cá thể từ ô tiêu chuẩn <code>N = 10 + 9 + 6 = 25</code> cá thể: <code>N(N − 1) = 25 × 24 = 600</code>.',
    '🔎 <b>Bước 2/4:</b> Tính tử số cùng loài cho ba loài côn trùng thụ phấn (<code>10, 9, 6</code>): <code>∑ nᵢ(nᵢ − 1) = 10×9 + 9×8 + 6×5 = 90 + 72 + 30 = 192</code>.',
    '📐 <b>Bước 3/4:</b> Suy ra xác suất chọn ngẫu nhiên hai cá thể trùng cùng một loài trong quần xã: <code>λ = 192 ÷ 600 = 8 ÷ 25 = 0,32</code>.',
    '🎯 <b>Bước 4/4:</b> Lấy phần bù xác suất khác loài chốt chỉ số đa dạng sinh học Simpson của ô khảo sát: <code>D = 1 − 0,32 =</code> <b>0.68</b> (<code>17/25</code>)!'
  ];

  window.VIZ_REGISTRY['bio_113_simpson_carbon'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Ô tiêu chuẩn khảo sát côn trùng thụ phấn và chỉ số đa dạng sinh học Simpson D',
      sliderLabel: 'Số cá thể loài A là n₁ (với n₂ = 19 − n₁, n₃ = 6):',
      min: 7, max: 16, step: 1, initVal: 14,
      formatVal: function (n1) { return 'A:' + n1 + ' • B:' + (19 - n1) + ' • C:6 (N=25)'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 14 } : (st === 1 ? { val: 12 } : (st === 2 ? { val: 11 } : (st === 3 ? { val: 9 } : { val: 10 })));
      },
      render: function (st, n1) {
        var n2 = 19 - n1;
        var n3 = 6;
        var num = n1 * (n1 - 1) + n2 * (n2 - 1) + n3 * (n3 - 1);
        var dVal = 1 - (num / 600);
        var bugs = [];
        for (var i = 0; i < 25; i++) {
          var gx = 52 + (i % 5) * 40;
          var gy = 84 + Math.floor(i / 5) * 24;
          var col = i < n1 ? '#d97706' : (i < n1 + n2 ? '#0284c7' : '#059669');
          bugs.push('<circle cx="' + gx + '" cy="' + gy + '" r="6.5" fill="' + col + '" fill-opacity="0.82"/>');
        }
        var svg =
          svgTopBar('Ô Khảo Sát Côn Trùng Thụ Phấn (N = 25)', 'D = 1 − ∑nᵢ(nᵢ−1) ÷ N(N−1)') +
          '<rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="134" y="57" font-size="9.6" font-weight="800" fill="#059669" text-anchor="middle">Lưới ô vuông 25 cá thể (3 loài A, B, C)</text>' +
          bugs.join('') +
          '<text x="134" y="206" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">∑nᵢ(nᵢ−1) = ' + num + ' • N(N−1) = 600</text>' +
          '<text x="134" y="225" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Chỉ số đa dạng Simpson D = ' + dVal.toFixed(3) + '</text>' +
          '<rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="384" y="57" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Định lượng độ giàu &amp; độ đồng đều</text>' +
          svgStepBox(68, 32, !(st < 1) ? 'Mẫu số: N(N − 1) = 25 × 24 = 600' : 'Chọn ngẫu nhiên 2 cá thể không hoàn lại', '#0284c7', 'var(--card-alt)', false) +
          svgStepBox(108, 32, !(st < 2) ? 'Tử số: 90 + 72 + 30 = 192' : 'Tử số hiện tại: ∑nᵢ(nᵢ − 1) = ' + num, '#d97706', 'var(--card-alt)', false) +
          svgStepBox(148, 32, !(st < 3) ? 'Trùng loài: λ = 192 ÷ 600 = 0.32' : 'Loài phân bố càng đều thì D càng cao', '#7c3aed', 'var(--card-alt)', false) +
          (st === 4
            ? svgStepBox(188, 36, 'D = 1 − 0.32 = 0.68 ★', '#10b981', '#10b981', true)
            : svgStepBox(188, 36, 'Với n₁ = ' + n1 + ' ⇒ D = ' + dVal.toFixed(3), 'var(--muted)', 'var(--card-alt)', false)) +
          svgStageBanner(st, [
            'Bước 0: Thay đổi phân bố n₁, n₂ để thấy độ đồng đều cao làm tăng chỉ số Simpson D',
            'Bước 1: Tổng quân số N = 25 cá thể ⇒ mẫu số N(N − 1) = 25 × 24 = 600',
            'Bước 2: Với (10, 9, 6), tử số ∑nᵢ(nᵢ − 1) = 10×9 + 9×8 + 6×5 = 192',
            'Bước 3: Tỷ số đồng loài λ = 192 ÷ 600 = 0.32 (tức phân số tối giản 8/25)',
            'Bước 4: Chỉ số đa dạng sinh học Simpson chốt tại D = 1 − 0.32 = 0.68 ★'
          ]);
        var readout = !(st === 4)
          ? 'Với cấu trúc loài <b>(' + n1 + ', ' + n2 + ', 6)</b>: <code>∑nᵢ(nᵢ−1) = ' + num + '</code> trên <code>600</code> ⇒ <b>D = ' + dVal.toFixed(3) + '</b>.'
          : 'Chốt cấu trúc chuẩn <b>(10, 9, 6)</b>: <code>D = 1 − 192 ÷ 600 =</code> <b>0.68</b> (<code>17/25</code>).';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 113-2: Mangrove Blue Carbon Sink CO2 Equivalent */
  window.VARIANT_STAGE_CAPTIONS['113-2'] = {
    title: 'Bể Chứa Cacbon Xanh Rừng Ngập Mặn: Sinh Khối Khô ⟶ Cacbon ⟶ Khí Nhà Kính CO₂',
    guide: 'Điều chỉnh <b>diện tích rừng ngập mặn S (ha)</b> để theo dõi chuỗi quy đổi từ sinh khối khô (150 tấn/ha) sang Cacbon (48%) và tổng đương lượng khí <code>CO₂</code> cố định.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt diện tích khu rừng ngập mặn <code>S</code> để quan sát lượng sinh khối gỗ–rễ chống tích lũy Cacbon hữu cơ ven biển.',
      '👣 <b>Bước 1/4:</b> Tính tổng sinh khối khô trên toàn khu rừng ngập mặn rộng <code>40 ha</code> (năng suất <code>150 tấn/ha</code>): <code>M(khô) = 40 × 150 = 6000 tấn</code>.',
      '🔎 <b>Bước 2/4:</b> Xác định khối lượng nguyên tố Cacbon nằm trong sinh khối khô (chiếm <code>48%</code>): <code>M(C) = 6000 × 0,48 = 2880 tấn C</code>.',
      '📐 <b>Bước 3/4:</b> Áp dụng định luật bảo toàn nguyên tố theo khối lượng mol phân tử: mỗi <code>12 g C</code> cố định tương ứng hấp thụ <code>44 g CO₂</code> (hệ số <code>44 ÷ 12</code>).',
      '🎯 <b>Bước 4/4:</b> Nhân trữ lượng Cacbon với hệ số <code>44 ÷ 12</code> chốt tổng lượng khí <code>CO₂</code> đang lưu giữ: <code>2880 × 44 ÷ 12 =</code> <b>10560 tấn</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['113-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình bể chứa Cacbon rừng ngập mặn quy đổi sinh khối khô sang tấn CO2',
      sliderLabel: 'Diện tích rừng ngập mặn S (ha):',
      min: 10, max: 50, step: 5, initVal: 25,
      formatVal: function (s) { return s + ' ha rừng ngập mặn'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 25 } : (st === 1 ? { val: 20 } : (st === 2 ? { val: 30 } : (st === 3 ? { val: 35 } : { val: 40 })));
      },
      render: function (st, areaHa) {
        var dryM = areaHa * 150;
        var carbM = Math.round(dryM * 0.48);
        var co2M = Math.round(carbM * 44 / 12);
        var trees = [];
        var nT = Math.min(7, Math.max(2, Math.round(areaHa / 7)));
        for (var i = 0; i < nT; i++) {
          var tx = 44 + i * 28;
          trees.push('<circle cx="' + tx + '" cy="108" r="14" fill="rgba(16,185,129,0.34)" stroke="#059669" stroke-width="1.5"/><line x1="' + tx + '" y1="122" x2="' + tx + '" y2="156" stroke="#78350f" stroke-width="2.4"/><path d="M' + (tx - 9) + ',168 Q' + tx + ',146 ' + (tx + 9) + ',168" fill="none" stroke="#78350f" stroke-width="1.6"/>');
        }
        var svg =
          svgTopBar('Bể Chứa Cacbon Xanh Rừng Ngập Mặn', '150 tấn khô/ha • 48% C • Hệ số 44/12') +
          '<rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="134" y="57" font-size="9.6" font-weight="800" fill="#059669" text-anchor="middle">Hệ rễ chống đước – vẹt cố định CO₂</text>' +
          '<rect x="28" y="160" width="212" height="24" rx="4" fill="rgba(2,132,199,0.18)"/>' +
          trees.join('') +
          '<text x="134" y="206" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Khô: ' + dryM + ' tấn • Cacbon: ' + carbM + ' tấn</text>' +
          '<text x="134" y="225" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Lưu giữ tương đương: ' + co2M + ' tấn CO₂</text>' +
          '<rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="384" y="57" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Chuỗi chuyển đổi Cacbon hệ sinh thái</text>' +
          svgStepBox(68, 32, !(st < 1) ? 'Sinh khối khô: 40 × 150 = 6000 tấn' : 'Sinh khối khô hiện tại: ' + dryM + ' tấn', '#059669', 'var(--card-alt)', false) +
          svgStepBox(108, 32, !(st < 2) ? 'Trữ lượng C: 6000 × 48% = 2880 tấn' : 'Hàm lượng C hữu cơ: ' + carbM + ' tấn', '#78350f', 'var(--card-alt)', false) +
          svgStepBox(148, 32, !(st < 3) ? 'Quy đổi phân tử: M(CO₂) = M(C) × 44 ÷ 12' : 'Tỉ lệ mol khối lượng CO₂ ÷ C = 44 ÷ 12', '#0284c7', 'var(--card-alt)', false) +
          (st === 4
            ? svgStepBox(188, 36, '2880 × 44 ÷ 12 = 10560 tấn ★', '#10b981', '#10b981', true)
            : svgStepBox(188, 36, 'Với S = ' + areaHa + ' ha ⇒ ' + co2M + ' tấn CO₂', 'var(--muted)', 'var(--card-alt)', false)) +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt diện tích S để xem trữ lượng sinh khối và CO₂ tăng tuyến tính',
            'Bước 1: Trên 40 ha rừng ngập mặn có tổng sinh khối khô 40 × 150 = 6000 tấn',
            'Bước 2: Lượng Cacbon cố định chiếm 48% sinh khối khô: 6000 × 0,48 = 2880 tấn C',
            'Bước 3: Mỗi 1 tấn Cacbon tương đương hấp thụ (44 ÷ 12) tấn khí nhà kính CO₂',
            'Bước 4: Tổng lượng CO₂ lưu giữ trong sinh khối rừng đạt 10560 tấn ★'
          ]);
        var readout = !(st === 4)
          ? 'Trên <b>S = ' + areaHa + ' ha</b>: sinh khối khô <code>' + dryM + ' tấn</code> chứa <code>' + carbM + ' tấn C</code>, tương đương <b>' + co2M + ' tấn</b> <code>CO₂</code>.'
          : 'Chốt trên <b>S = 40 ha</b>: <code>2880 tấn C × (44 ÷ 12) =</code> <b>10560 tấn</b> <code>CO₂</code>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 113-3: Elongated Tortoise Population Growth */
  window.VARIANT_STAGE_CAPTIONS['113-3'] = {
    title: 'Động Học Quần Thể Rùa Núi Vàng Khu Bảo Tồn 250 ha: Mật Độ, Sinh Thô & Tử Vong',
    guide: 'Thay đổi <b>tỷ suất sinh thô trong năm b (%)</b> (với tỷ suất tử vong <code>d = 5%</code>, diện tích <code>250 ha</code>) để dự báo kích thước quần thể rùa cuối năm.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt tỷ suất sinh thô <code>b</code> của quần thể rùa núi vàng trong khu bảo tồn khép kín <code>250 ha</code> để quan sát biến động quân số sau một năm.',
      '👣 <b>Bước 1/4:</b> Xác định kích thước quần thể ban đầu vào đầu năm từ mật độ và diện tích sinh cảnh: <code>N₀ = 250 ha × 1,6 cá thể/ha = 400 cá thể</code>.',
      '🔎 <b>Bước 2/4:</b> Khi không có xuất cư và nhập cư, tốc độ tăng trưởng tự nhiên ròng bằng hiệu suất sinh trừ tử vong: <code>r = b − d = 15% − 5% = 10%</code>.',
      '📐 <b>Bước 3/4:</b> Số cá thể rùa tăng thêm ròng sau một năm sinh sản và chọn lọc tự nhiên là <code>ΔN = N₀ × r = 400 × 10% = +40 cá thể</code>.',
      '🎯 <b>Bước 4/4:</b> Cộng mức tăng ròng vào quân số gốc đầu năm chốt tổng kích thước quần thể cuối năm: <code>N₁ = 400 + 40 =</code> <b>440 cá thể</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['113-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình tăng trưởng quần thể rùa núi vàng trong khu bảo tồn 250 ha',
      sliderLabel: 'Tỷ suất sinh thô trong năm b (%):',
      min: 7, max: 21, step: 2, initVal: 11,
      formatVal: function (b) { return 'Sinh b = ' + b + '% • Tử d = 5%'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 11 } : (st === 1 ? { val: 9 } : (st === 2 ? { val: 13 } : (st === 3 ? { val: 17 } : { val: 15 })));
      },
      render: function (st, bPct) {
        var n0 = 400;
        var rPct = bPct - 5;
        var dN = Math.round(n0 * rPct / 100);
        var n1 = n0 + dN;
        var h0 = 86;
        var h1 = Math.round((n1 / 400) * 86);
        var svg =
          svgTopBar('Bảo Tồn Rùa Núi Vàng (250 ha × 1,6/ha)', 'Không di cư: r = b − d') +
          '<rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="134" y="57" font-size="9.6" font-weight="800" fill="#d97706" text-anchor="middle">Biến động quân số đầu năm ⟶ cuối năm</text>' +
          '<rect x="68" y="' + (182 - h0) + '" width="46" height="' + h0 + '" rx="5" fill="rgba(2,132,199,0.32)" stroke="#0284c7" stroke-width="1.6"/>' +
          '<text x="91" y="90" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">N₀=400</text>' +
          '<rect x="154" y="' + (182 - h1) + '" width="46" height="' + h1 + '" rx="5" fill="rgba(16,185,129,0.36)" stroke="#059669" stroke-width="1.8"/>' +
          '<text x="177" y="' + (176 - h1) + '" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">N₁=' + n1 + '</text>' +
          '<line x1="42" y1="182" x2="226" y2="182" stroke="var(--fg)" stroke-width="1.4"/>' +
          '<text x="134" y="206" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">r = ' + bPct + '% − 5% = +' + rPct + '% (ΔN = +' + dN + ')</text>' +
          '<text x="134" y="225" font-size="9.4" font-weight="750" fill="#059669" text-anchor="middle">Quần thể cuối năm: ' + n1 + ' cá thể</text>' +
          '<rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="384" y="57" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Phương trình cân bằng nhân khẩu học</text>' +
          svgStepBox(68, 32, !(st < 1) ? 'Đầu năm: N₀ = 250 × 1,6 = 400 cá thể' : 'Nhân mật độ ban đầu với diện tích 250 ha', '#0284c7', 'var(--card-alt)', false) +
          svgStepBox(108, 32, !(st < 2) ? 'Tăng tự nhiên: r = 15% − 5% = 10%' : 'Tốc độ tăng ròng hiện tại: r = ' + rPct + '%', '#d97706', 'var(--card-alt)', false) +
          svgStepBox(148, 32, !(st < 3) ? 'Mức tăng ròng: ΔN = 400 × 10% = +40' : 'Sinh thêm ' + Math.round(4 * bPct) + ' con • Chết 20 con', '#7c3aed', 'var(--card-alt)', false) +
          (st === 4
            ? svgStepBox(188, 36, 'N₁ = 400 + 40 = 440 cá thể ★', '#10b981', '#10b981', true)
            : svgStepBox(188, 36, 'Thử b = ' + bPct + '% ⇒ N₁ = ' + n1 + ' cá thể', 'var(--muted)', 'var(--card-alt)', false)) +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt tỷ suất sinh b để quan sát cột quân số cuối năm N₁ dâng cao',
            'Bước 1: Kích thước quần thể đầu năm N₀ = 250 ha × 1,6 cá thể/ha = 400 cá thể',
            'Bước 2: Tỷ lệ tăng trưởng tự nhiên trong năm r = 15% − 5% = 10% = 0,10',
            'Bước 3: Số cá thể tăng thêm ròng trong năm là ΔN = 400 × 0,10 = 40 cá thể',
            'Bước 4: Tổng số rùa núi vàng vào cuối năm đạt N₁ = 400 + 40 = 440 cá thể ★'
          ]);
        var readout = !(st === 4)
          ? 'Với <code>N₀ = 400</code>, tỷ suất sinh <b>b = ' + bPct + '%</b> và tử <code>5%</code> (<code>r = ' + rPct + '%</code>): cuối năm đạt <b>' + n1 + ' cá thể</b>.'
          : 'Chốt với <b>b = 15%, d = 5%</b> trên <code>N₀ = 400</code>: <code>N₁ = 400 × 1,10 =</code> <b>440 cá thể</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };

  /* Variant 113-4: Urban Park Transpiration Evaporative Cooling */
  window.VARIANT_STAGE_CAPTIONS['113-4'] = {
    title: 'Dịch Vụ Hệ Sinh Thái Đô Thị: Thoát Hơi Nước Tán Cây Công Viên Hạ Nhiệt Đảo Nhiệt',
    guide: 'Điều chỉnh <b>số lượng cây xanh trưởng thành N<sub>cây</sub></b> trong dải công viên để tính tổng nhiệt ẩn hóa hơi (theo <code>MJ</code>) hấp thụ khỏi không khí ngày nắng.',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt số cây xanh trưởng thành <code>N_cây</code> trong dải công viên để quan sát luồng thoát hơi nước qua khí khổng rút nhiệt ẩn làm mát không khí đô thị.',
      '👣 <b>Bước 1/4:</b> Tính nhiệt lượng ẩn mà <code>1</code> cây xanh hấp thụ khi làm bay hơi <code>45 kg</code> nước mỗi ngày nắng: <code>q₁ = 45 × 2400 kJ = 108000 kJ</code>.',
      '🔎 <b>Bước 2/4:</b> Quy đổi ngay nhiệt lượng làm mát của mỗi cây sang đơn vị mêgajun (<code>1 MJ = 1000 kJ</code>) để tránh nhầm số không: <code>q₁ = 108000 ÷ 1000 = 108 MJ/cây</code>.',
      '📐 <b>Bước 3/4:</b> Tổng nhiệt lượng hấp thụ của toàn công viên tỉ lệ thuận với số cây xanh trưởng thành theo hệ thức <code>Q = N_cây × 108 MJ</code>.',
      '🎯 <b>Bước 4/4:</b> Với dải công viên quy hoạch chuẩn <code>200</code> cây xanh, tổng nhiệt lượng hấp thụ làm mát đô thị trong một ngày nắng đạt <code>200 × 108 =</code> <b>21600 MJ</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['113-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình thoát hơi nước làm mát vi khí hậu đô thị của dải công viên cây xanh',
      sliderLabel: 'Số lượng cây xanh công viên N<sub>cây</sub>:',
      min: 50, max: 250, step: 25, initVal: 125,
      formatVal: function (n) { return n + ' cây xanh (' + (n * 45) + ' kg H₂O)'; },
      stagePreset: function (st) {
        return st === 0 ? { val: 125 } : (st === 1 ? { val: 100 } : (st === 2 ? { val: 150 } : (st === 3 ? { val: 175 } : { val: 200 })));
      },
      render: function (st, nTrees) {
        var waterKg = nTrees * 45;
        var qMj = nTrees * 108;
        var barW = Math.round((nTrees / 250) * 188);
        var svg =
          svgTopBar('Thoát Hơi Nước Làm Mát Công Viên Đô Thị', '45 kg H₂O/cây • 2400 kJ/kg') +
          '<rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="134" y="57" font-size="9.6" font-weight="800" fill="#059669" text-anchor="middle">Tán lá thoát hơi hút nhiệt không khí</text>' +
          '<circle cx="74" cy="112" r="22" fill="rgba(16,185,129,0.28)" stroke="#059669" stroke-width="1.6"/><line x1="74" y1="134" x2="74" y2="156" stroke="#78350f" stroke-width="3"/>' +
          '<circle cx="134" cy="106" r="25" fill="rgba(16,185,129,0.34)" stroke="#059669" stroke-width="1.8"/><line x1="134" y1="131" x2="134" y2="156" stroke="#78350f" stroke-width="3.2"/>' +
          '<circle cx="194" cy="112" r="22" fill="rgba(16,185,129,0.28)" stroke="#059669" stroke-width="1.6"/><line x1="194" y1="134" x2="194" y2="156" stroke="#78350f" stroke-width="3"/>' +
          '<rect x="40" y="166" width="188" height="14" rx="4" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>' +
          '<rect x="40" y="166" width="' + barW + '" height="14" rx="4" fill="#0284c7"/>' +
          '<text x="134" y="206" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Hơi nước: ' + waterKg + ' kg / ngày nắng</text>' +
          '<text x="134" y="225" font-size="9.4" font-weight="750" fill="#0284c7" text-anchor="middle">Nhiệt hấp thụ: ' + qMj + ' MJ</text>' +
          '<rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="384" y="57" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Năng lượng ẩn hóa hơi quy đổi MJ</text>' +
          svgStepBox(68, 32, !(st < 1) ? '1 cây: 45 kg × 2400 kJ = 108000 kJ' : 'Mỗi kg nước bay hơi thu 2400 kJ nhiệt', '#059669', 'var(--card-alt)', false) +
          svgStepBox(108, 32, !(st < 2) ? 'Đổi 1 MJ = 1000 kJ ⇒ q₁ = 108 MJ/cây' : 'Đổi kJ sang MJ chia cho 1000', '#0284c7', 'var(--card-alt)', false) +
          svgStepBox(148, 32, !(st < 3) ? 'Toàn công viên: Q = N(cây) × 108 MJ' : 'Đang tính cho ' + nTrees + ' cây xanh', '#7c3aed', 'var(--card-alt)', false) +
          (st === 4
            ? svgStepBox(188, 36, 'Q = 200 × 108 = 21600 MJ ★', '#10b981', '#10b981', true)
            : svgStepBox(188, 36, 'Với ' + nTrees + ' cây ⇒ Q = ' + qMj + ' MJ', 'var(--muted)', 'var(--card-alt)', false)) +
          svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt số lượng cây xanh để xem công suất làm mát tự nhiên (MJ)',
            'Bước 1: Một cây thoát 45 kg hơi nước hút 45 × 2400 = 108000 kJ nhiệt ẩn mỗi ngày',
            'Bước 2: Quy đổi đơn vị chuẩn 1 MJ = 1000 kJ ⇒ mỗi cây hấp thụ đúng 108 MJ',
            'Bước 3: Nhân công suất làm mát đơn lẻ 108 MJ/cây với tổng số cây công viên',
            'Bước 4: Dải công viên 200 cây xanh hấp thụ tổng cộng 200 × 108 = 21600 MJ ★'
          ]);
        var readout = !(st === 4)
          ? 'Dải công viên <b>' + nTrees + ' cây xanh</b> thoát <code>' + waterKg + ' kg</code> hơi nước/ngày, hấp thụ <b>' + qMj + ' MJ</b> nhiệt làm mát.'
          : 'Chốt với <b>200 cây xanh</b> (<code>9000 kg</code> hơi nước × <code>2,4 MJ/kg</code>): tổng nhiệt hấp thụ đạt <b>21600 MJ</b>.';
        return { svg: svg, readout: readout };
      }
    });
  };
})();
