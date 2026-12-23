/* ==========================================================================
   SINH HỌC OLYMPIAD STUDIO v3.5 — INTERACTIVE 5-STAGE SVG VIRTUAL LABS (LEVELS 1 & 2)
   16 Primary Virtual Labs (101..108, 201..208) + 48 Variant Virtual Labs (101-2..208-4)
   64 Labs × 5 Stages = 320 States • 100% Pure Offline Vector Biology & Glassware SVG
   viewBox="0 0 520 276" • Zero Stage-0 Spoilers • Dual-Theme High Contrast
   ========================================================================== */

(function () {
  window.VIZ_REGISTRY = window.VIZ_REGISTRY || {};
  window.VIZ_STAGE_CAPTIONS_EXT = window.VIZ_STAGE_CAPTIONS_EXT || {};
  window.VARIANT_VIZ_REGISTRY = window.VARIANT_VIZ_REGISTRY || {};
  window.VARIANT_STAGE_CAPTIONS = window.VARIANT_STAGE_CAPTIONS || {};

  /* Shared Lab Mount Shell: SVG + Interactive Slider/Mode Controls + Readout + 5-Stage Hook */
  function createBioLab(mountEl, config) {
    if (!mountEl) return;
    let st = 0;
    let val = config.initVal;
    let mode = config.initMode || 0;

    const modesHtml = Array.isArray(config.modes) && config.modes.length
      ? `<div class="ctrl-row" style="gap:5px;justify-content:flex-start;flex-wrap:wrap;">
          ${config.modes.map((m, idx) => `<button type="button" class="btn-strip-action bio-mode-btn ${idx === mode ? 'active-tool' : ''}" data-m="${idx}">${m}</button>`).join('')}
        </div>`
      : '';

    mountEl.innerHTML = `
      <div class="viz-svg-wrap">
        <svg viewBox="0 0 520 276" class="viz-svg" role="img" aria-label="${config.aria || 'Mô hình thí nghiệm ảo Sinh học'}"></svg>
      </div>
      <div class="viz-controls">
        ${modesHtml}
        <div class="ctrl-row">
          <span>${config.sliderLabel}</span>
          <span class="readout-mono bio-val-lbl" style="color:var(--primary);font-weight:800;"></span>
        </div>
        <input type="range" class="ctrl-slider bio-slider" min="${config.min}" max="${config.max}" step="${config.step}" value="${config.initVal}" />
        <div class="readout-box bio-readout"></div>
      </div>
    `;

    const svg = mountEl.querySelector('svg');
    const slider = mountEl.querySelector('.bio-slider');
    const valLbl = mountEl.querySelector('.bio-val-lbl');
    const readout = mountEl.querySelector('.bio-readout');
    const modeBtns = Array.from(mountEl.querySelectorAll('.bio-mode-btn'));

    function render() {
      valLbl.innerHTML = config.formatVal ? config.formatVal(val, mode, st) : String(val);
      const out = config.render(st, val, mode);
      svg.innerHTML = out.svg;
      readout.innerHTML = out.readout;
      modeBtns.forEach((b, idx) => b.classList.toggle('active-tool', idx === mode));
      if (typeof config.bindSvg === 'function') {
        config.bindSvg(svg, (nextVal, nextMode) => {
          if (typeof nextVal === 'number') {
            val = nextVal;
            slider.value = String(val);
          }
          if (typeof nextMode === 'number') mode = nextMode;
          render();
        }, st, val, mode);
      }
    }

    slider.addEventListener('input', () => {
      val = parseFloat(slider.value);
      render();
    });

    modeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        mode = parseInt(btn.getAttribute('data-m'), 10) || 0;
        render();
      });
    });

    window.VIZ_ACTIVE_SET_STAGE = function (nextStage) {
      st = Math.max(0, Math.min(4, parseInt(nextStage, 10) || 0));
      if (typeof config.stagePreset === 'function') {
        const pre = config.stagePreset(st);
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
    return `
      <rect x="14" y="12" width="492" height="22" rx="6" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1"/>
      <text x="24" y="26.5" font-size="10" font-weight="800" fill="var(--fg)">${leftTitle}</text>
      <text x="480" y="26.5" font-size="9.3" font-weight="750" fill="#0284c7" text-anchor="end">${rightTag}</text>
    `;
  }

  function svgStageBanner(st, texts) {
    const isWin = st === 4;
    const bg = isWin ? 'rgba(16,185,129,0.16)' : (st === 0 ? 'var(--card-alt)' : 'rgba(2,132,199,0.12)');
    const stroke = isWin ? '#10b981' : (st === 0 ? 'var(--border)' : '#0284c7');
    const col = isWin ? '#059669' : 'var(--fg)';
    return `
      <rect x="14" y="243" width="492" height="24" rx="6" fill="${bg}" stroke="${stroke}" stroke-width="${isWin ? '1.8' : '1.1'}"/>
      <text x="260" y="258.5" font-size="9.6" font-weight="800" fill="${col}" text-anchor="middle">${texts[st] || texts[0]}</text>
    `;
  }

  /* ==========================================================================
     TOPIC 101: THẨM THẤU TẾ BÀO, KÍNH HIỂN VI & TỈ SỐ S/V (101-1 .. 101-4)
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_101_osmosis'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt nồng độ saccarozơ <code>C</code> để quan sát biến đổi không bào tế bào khoai tây và sự dịch chuyển khối lượng quanh mốc <code>m₀ = 4,00 g</code>.',
    '👣 <b>Bước 1/4:</b> Đánh dấu mốc nhược trương <code>C₁ = 0,20 M</code> — nước đi vào không bào làm thanh khoai tây trương nước tăng lên <code>4,24 g (+6,0%)</code>.',
    '🔎 <b>Bước 2/4:</b> Đánh dấu mốc ưu trương <code>C₂ = 0,40 M</code> — nước thoát ra ngoài làm thanh khoai tây giảm khối lượng còn <code>3,84 g (−4,0%)</code>.',
    '📐 <b>Bước 3/4:</b> Nối đường thẳng tuyến tính <code>Δm%(C)</code> giữa hai mốc thực nghiệm: độ dốc là <code>−10%</code> trên mỗi <code>0,20 M</code> (<code>−50 %/M</code>).',
    '🎯 <b>Bước 4/4:</b> Giao điểm với trục cân bằng <code>Δm% = 0%</code> xác định chính xác nồng độ đẳng trương của dịch bào khoai tây <b>C₀ = 0,32 M</b>!'
  ];

  window.VIZ_REGISTRY['bio_101_osmosis'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Thí nghiệm thẩm thấu tế bào khoai tây và đồ thị nội suy đẳng trương',
      sliderLabel: 'Nồng độ saccarozơ C (M):',
      min: 0.16, max: 0.44, step: 0.02, initVal: 0.24,
      formatVal: (v) => v.toFixed(2) + ' M',
      stagePreset: (st) => st === 0 ? { val: 0.24 } : (st === 1 ? { val: 0.20 } : (st === 2 ? { val: 0.40 } : (st === 3 ? { val: 0.28 } : { val: 0.32 }))),
      render: (st, C) => {
        const dmPct = 6.0 - 50 * (C - 0.20);
        const mCur = 4.00 * (1 + dmPct / 100);
        const vacScale = Math.max(0.56, Math.min(1.06, 0.84 + dmPct * 0.024));
        const vrx = (46 * vacScale).toFixed(1);
        const vry = (30 * vacScale).toFixed(1);
        const prx = Math.min(64, 46 * vacScale + 13).toFixed(1);
        const pry = Math.min(44, 30 * vacScale + 10).toFixed(1);

        const xOf = (c) => 286 + ((c - 0.15) / 0.30) * 198;
        const yOf = (p) => 145 - (p / 10) * 72;
        const curX = xOf(C).toFixed(1);
        const curY = yOf(dmPct).toFixed(1);
        const x1 = xOf(0.20).toFixed(1), y1 = yOf(6.0).toFixed(1);
        const x2 = xOf(0.40).toFixed(1), y2 = yOf(-4.0).toFixed(1);
        const x0 = xOf(0.32).toFixed(1), y0 = yOf(0).toFixed(1);

        const stateTxt = Math.abs(dmPct) < 0.25 ? 'Đẳng trương (H₂O vào = ra)' : (dmPct > 0 ? 'Nhược trương (H₂O đi vào)' : 'Ưu trương (H₂O thoát ra)');
        const fluxCol = Math.abs(dmPct) < 0.25 ? '#059669' : (dmPct > 0 ? '#0284c7' : '#dc2626');
        const arrowDir = Math.abs(dmPct) < 0.25
          ? `<path d="M32,134 L58,134 M53,130 L58,134 L53,138" stroke="#059669" stroke-width="2" fill="none"/><path d="M224,134 L198,134 M203,130 L198,134 L203,138" stroke="#059669" stroke-width="2" fill="none"/>`
          : (dmPct > 0
            ? `<path d="M30,134 L58,134 M51,129 L58,134 L51,139" stroke="#0284c7" stroke-width="2.2" fill="none"/><path d="M226,134 L198,134 M205,129 L198,134 L205,139" stroke="#0284c7" stroke-width="2.2" fill="none"/>`
            : `<path d="M58,134 L30,134 M37,129 L30,134 L37,139" stroke="#dc2626" stroke-width="2.2" fill="none"/><path d="M198,134 L226,134 M219,129 L226,134 L219,139" stroke="#dc2626" stroke-width="2.2" fill="none"/>`);

        const svg = `
          ${svgTopBar('Tế Bào Nhu Mô Khoai Tây (m₀ = 4,00 g)', 'Đồ Thị Thẩm Thấu Δm%(C)')}
          <rect x="16" y="40" width="224" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="128" y="56" font-size="9.8" font-weight="800" fill="${fluxCol}" text-anchor="middle">${stateTxt}</text>
          <polygon points="74,84 182,84 198,134 182,184 74,184 58,134" fill="rgba(16,185,129,0.08)" stroke="#059669" stroke-width="3.2"/>
          <polygon points="78,89 178,89 192,134 178,179 78,179 64,134" fill="none" stroke="#10b981" stroke-width="1" stroke-dasharray="3 2"/>
          <ellipse cx="128" cy="134" rx="${prx}" ry="${pry}" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.8" stroke-dasharray="${dmPct < -1 ? '4 2' : 'none'}"/>
          <ellipse cx="128" cy="134" rx="${vrx}" ry="${vry}" fill="rgba(2,132,199,0.24)" stroke="#0284c7" stroke-width="1.8"/>
          <circle cx="96" cy="108" r="6" fill="#7c3aed" opacity="0.85"/>
          <ellipse cx="160" cy="110" rx="5.5" ry="3.5" fill="#d97706" opacity="0.85"/>
          <ellipse cx="94" cy="158" rx="5.5" ry="3.5" fill="#d97706" opacity="0.85"/>
          <ellipse cx="162" cy="156" rx="5.5" ry="3.5" fill="#d97706" opacity="0.85"/>
          <text x="128" y="138" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Không bào</text>
          ${arrowDir}
          <text x="42" y="122" font-size="9.1" font-weight="800" fill="${fluxCol}" text-anchor="middle">H₂O</text>
          <text x="214" y="122" font-size="9.1" font-weight="800" fill="${fluxCol}" text-anchor="middle">H₂O</text>
          <text x="128" y="206" font-size="9.5" font-weight="750" fill="var(--fg)" text-anchor="middle">m₀ = 4,00 g → m = ${mCur.toFixed(2)} g</text>
          <text x="128" y="223" font-size="9.1" font-weight="700" fill="var(--muted)" text-anchor="middle">Thành xenlulozơ &amp; hạt tinh bột</text>

          <rect x="252" y="40" width="254" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="379" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Độ biến thiên Δm% theo C (M)</text>
          <line x1="286" y1="70" x2="286" y2="202" stroke="var(--muted)" stroke-width="1.3"/>
          <line x1="282" y1="145" x2="492" y2="145" stroke="var(--fg)" stroke-width="1.3"/>
          <line x1="283" y1="${y1}" x2="289" y2="${y1}" stroke="#0284c7" stroke-width="1.4"/>
          <line x1="283" y1="${y2}" x2="289" y2="${y2}" stroke="#dc2626" stroke-width="1.4"/>
          <line x1="${x1}" y1="142" x2="${x1}" y2="148" stroke="var(--muted)" stroke-width="1.2"/>
          <line x1="${x2}" y1="142" x2="${x2}" y2="148" stroke="var(--muted)" stroke-width="1.2"/>
          <text x="279" y="105" font-size="8.9" font-weight="700" fill="#0284c7" text-anchor="end">+6%</text>
          <text x="279" y="148" font-size="8.9" font-weight="700" fill="var(--muted)" text-anchor="end">0%</text>
          <text x="279" y="177" font-size="8.9" font-weight="700" fill="#dc2626" text-anchor="end">−4%</text>
          <text x="${x1}" y="220" font-size="9" font-weight="750" fill="var(--muted)" text-anchor="middle">C₁=0,20</text>
          <text x="${x2}" y="220" font-size="9" font-weight="750" fill="var(--muted)" text-anchor="middle">C₂=0,40</text>

          ${st >= 1 ? `<circle cx="${x1}" cy="${y1}" r="4.8" fill="#0284c7"/><line x1="${x1}" y1="${y1}" x2="${x1}" y2="145" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="3 2"/><text x="${parseFloat(x1) + 8}" y="${parseFloat(y1) - 6}" font-size="9" font-weight="800" fill="#0284c7">C₁ (+6%)</text>` : ''}
          ${st >= 2 ? `<circle cx="${x2}" cy="${y2}" r="4.8" fill="#dc2626"/><line x1="${x2}" y1="${y2}" x2="${x2}" y2="145" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3 2"/><text x="${parseFloat(x2) - 8}" y="${parseFloat(y2) + 15}" font-size="9" font-weight="800" fill="#dc2626" text-anchor="end">C₂ (−4%)</text>` : ''}
          ${st >= 3 ? `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#d97706" stroke-width="2.3" stroke-dasharray="${st === 3 ? '5 3' : 'none'}"/><text x="422" y="102" font-size="9" font-weight="800" fill="#d97706" text-anchor="middle">Dốc −50 %/M</text>` : ''}
          <circle cx="${curX}" cy="${curY}" r="5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4"/>
          ${st === 4 ? `<circle cx="${x0}" cy="${y0}" r="6.5" fill="#10b981" stroke="#ffffff" stroke-width="1.8"/><rect x="338" y="118" width="90" height="20" rx="5" fill="#10b981"/><text x="383" y="132" font-size="9.6" font-weight="900" fill="#ffffff" text-anchor="middle">C₀ = 0,32 M</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt C để thăm dò miền nhược trương (Δm > 0) và ưu trương (Δm < 0)',
            'Bước 1: Tại C₁ = 0,20 M → thanh khoai tây tăng từ 4,00 g lên 4,24 g (Δm₁ = +6,0%)',
            'Bước 2: Tại C₂ = 0,40 M → thanh khoai tây giảm từ 4,00 g còn 3,84 g (Δm₂ = −4,0%)',
            'Bước 3: Đường thẳng tuyến tính đi qua (0,20; +6%) và (0,40; −4%) cắt trục 0% theo tỉ lệ 3 : 2',
            'Bước 4: Giao điểm cân bằng thẩm thấu Δm% = 0% chốt nồng độ dịch bào C₀ = 0,32 M ★'
          ])}
        `;
        const readout = st < 4
          ? `Đang thử <b>C = ${C.toFixed(2)} M</b>: khối lượng mẫu <code>m = ${mCur.toFixed(2)} g</code> (độ lệch <b>${dmPct >= 0 ? '+' : ''}${dmPct.toFixed(1)}%</b> so với <code>m₀ = 4,00 g</code>).`
          : `Tại điểm đẳng trương <b>C₀ = 0,32 M</b>: dòng nước đi vào bằng dòng nước đi ra, <code>m = m₀ = 4,00 g</code> (<code>Δm% = 0%</code>).`;
        return { svg, readout };
      }
    });
  };

  /* Variant 101-2: Microscope Magnification & Onion Cell Length */
  window.VARIANT_STAGE_CAPTIONS['101-2'] = {
    title: 'Kính Hiển Vi Quang Học: Vi Trường Vật Kính 10× → 40× & Tế Bào Biểu Bì Hành',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Xoay mâm vật kính trên thanh trượt để quan sát vi trường thu hẹp lại khi các tế bào biểu bì hành phóng to lên.',
      '👣 <b>Bước 1/4:</b> Tại vật kính chuẩn <code>10×</code>, đường kính vùng mẫu vật nhìn thấy là <code>D₁₀ = 1,80 mm = 1800 μm</code>.',
      '🔎 <b>Bước 2/4:</b> Quy luật quang học hiển vi: tích <code>D × M</code> không đổi — tăng vật kính gấp <code>k</code> lần thì đường kính vi trường giảm <code>k</code> lần.',
      '📐 <b>Bước 3/4:</b> Chuyển sang vật kính <code>40×</code> (phóng đại gấp <code>4</code> lần <code>10×</code>) làm đường kính vi trường thu hẹp còn <code>D₄₀ = 450 μm</code>.',
      '🎯 <b>Bước 4/4:</b> Có đúng <code>3</code> tế bào hành xếp khít dọc đường kính <code>450 μm</code> ⇒ Chiều dài mỗi tế bào <b>L = 150 μm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['101-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô phỏng vi trường kính hiển vi quang học và tế bào biểu bì vảy hành',
      sliderLabel: 'Độ phóng đại vật kính M<sub>vk</sub>:',
      min: 10, max: 45, step: 5, initVal: 15,
      formatVal: (v) => v + '× (Tổng ' + (v * 10) + '×)',
      stagePreset: (st) => st === 0 ? { val: 15 } : (st === 1 ? { val: 10 } : (st === 2 ? { val: 20 } : { val: 40 })),
      render: (st, objMag) => {
        const fovUm = Math.round(18000 / objMag);
        const cellPxW = (150 / fovUm) * 156;
        const cells = [];
        const nDraw = Math.ceil(160 / cellPxW) + 1;
        const startX = 136 - (1.5 * cellPxW);
        for (let i = -2; i <= nDraw; i++) {
          const cx = startX + i * cellPxW;
          for (let row = -2; row <= 2; row++) {
            const cy = 138 + row * 26;
            const shift = (Math.abs(row) % 2) * (cellPxW * 0.45);
            const rx = cx + shift;
            cells.push(`<rect x="${rx.toFixed(1)}" y="${(cy - 12).toFixed(1)}" width="${Math.max(8, cellPxW - 2).toFixed(1)}" height="22" rx="4" fill="rgba(124,58,237,0.16)" stroke="#7c3aed" stroke-width="1.5"/>`);
            cells.push(`<circle cx="${(rx + cellPxW * 0.5).toFixed(1)}" cy="${cy.toFixed(1)}" r="3.3" fill="#7c3aed"/>`);
          }
        }
        const cellsCount = (fovUm / 150).toFixed(1);
        const svg = `
          ${svgTopBar('Vi Trường Kính Hiển Vi (Thị kính 10×)', 'Vật kính: ' + objMag + '×')}
          <defs>
            <clipPath id="fov-clip-101"><circle cx="136" cy="138" r="76"/></clipPath>
          </defs>
          <rect x="16" y="40" width="240" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <g clip-path="url(#fov-clip-101)">
            <circle cx="136" cy="138" r="76" fill="rgba(124,58,237,0.05)"/>
            ${cells.join('')}
            <line x1="60" y1="138" x2="212" y2="138" stroke="#d97706" stroke-width="2" stroke-dasharray="4 2"/>
          </g>
          <circle cx="136" cy="138" r="76" fill="none" stroke="var(--fg)" stroke-width="3"/>
          <text x="136" y="55" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Vi trường biểu bì vảy hành tím</text>
          <text x="136" y="229" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">Đường kính D = ${fovUm} μm</text>

          <rect x="266" y="40" width="240" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="386" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Quan hệ tỉ lệ nghịch D × M</text>
          <rect x="280" y="68" width="212" height="36" rx="7" fill="var(--card-alt)" stroke="#0284c7" stroke-width="1.3"/>
          <text x="386" y="83" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'Vật kính 10× → D₁₀ = 1800 μm' : 'Đổi đơn vị chuẩn: 1 mm = 1000 μm'}</text>
          <text x="386" y="98" font-size="8.9" font-weight="700" fill="var(--muted)" text-anchor="middle">(1,80 mm ở vật kính 10×)</text>

          ${st >= 2 ? `<rect x="280" y="112" width="212" height="34" rx="7" fill="var(--card-alt)" stroke="#7c3aed" stroke-width="1.3"/><text x="386" y="133" font-size="9.5" font-weight="800" fill="#7c3aed" text-anchor="middle">D = 1800 × (10 ÷ M(vk)) μm</text>` : `<rect x="280" y="112" width="212" height="34" rx="7" fill="var(--card-alt)" stroke="var(--border)"/><text x="386" y="133" font-size="9.3" font-weight="700" fill="var(--muted)" text-anchor="middle">Đang lọt ~${cellsCount} tế bào dọc D</text>`}

          ${st >= 3 ? `<rect x="280" y="154" width="212" height="32" rx="7" fill="rgba(217,119,6,0.12)" stroke="#d97706" stroke-width="1.4"/><text x="386" y="174" font-size="9.5" font-weight="800" fill="#d97706" text-anchor="middle">Tại 40×: D₄₀ = 1800 ÷ 4 = 450 μm</text>` : ''}
          ${st === 4 ? `<rect x="280" y="194" width="212" height="32" rx="7" fill="#10b981"/><text x="386" y="214" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">L = 450 ÷ 3 = 150 μm ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Tăng độ phóng đại vật kính để thấy ảnh tế bào to lên nhưng vùng nhìn D hẹp lại',
            'Bước 1: Đổi mốc chuẩn ban đầu ở vật kính 10×: D₁₀ = 1,80 mm = 1800 μm',
            'Bước 2: Tích (Đường kính vi trường × Độ phóng đại) luôn bảo toàn không đổi',
            'Bước 3: Tại vật kính 40× (gấp 4 lần 10×), đường kính vi trường còn D₄₀ = 450 μm',
            'Bước 4: Ba tế bào xếp nối tiếp vừa khít D₄₀ = 450 μm ⇒ Chiều dài L = 150 μm ★'
          ])}
        `;
        const readout = st < 4
          ? `Ở vật kính <b>${objMag}×</b> (độ phóng đại tổng <code>${objMag * 10}×</code>): đường kính vi trường thực tế là <code>D = ${fovUm} μm</code>.`
          : `Chốt tại vật kính <b>40×</b>: <code>D₄₀ = 450 μm</code> chứa khít <code>3</code> tế bào ⇒ <b>L = 150 μm</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 101-3: Agar Cube S/V Ratio */
  window.VARIANT_STAGE_CAPTIONS['101-3'] = {
    title: 'Thí Nghiệm Chia Nhỏ Khối Thạch Agar & Tốc Độ Khuếch Tán Qua Tỉ Số S/V',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt số nhát chia mỗi cạnh <code>k</code> để cắt khối thạch agar cạnh <code>a₁ = 6,0 cm</code> thành <code>k³</code> khối lập phương nhỏ.',
      '👣 <b>Bước 1/4:</b> Khối gốc ban đầu (<code>k = 1, a₁ = 6,0 cm</code>) có <code>S₁ = 216 cm²</code> và <code>V₁ = 216 cm³</code> ⇒ <code>(S/V)₁ = 1,0 cm⁻¹</code>.',
      '🔎 <b>Bước 2/4:</b> Rút gọn hình học: mọi hệ lập phương đồng nhất cạnh <code>a</code> đều có tỉ số <code>S/V = 6a² ÷ a³ = 6/a</code>.',
      '📐 <b>Bước 3/4:</b> Khi cắt thành các khối nhỏ cạnh <code>a₂ = 1,5 cm</code> (chia mỗi cạnh làm <code>k = 4</code> phần, tạo <code>64</code> khối nhỏ), tổng diện tích mặt cắt lộ thêm cực lớn.',
      '🎯 <b>Bước 4/4:</b> Tại <code>a₂ = 1,5 cm</code>, <code>(S/V)₂ = 6 ÷ 1,5 = 4,0 cm⁻¹</code> ⇒ Tỉ số <code>S/V</code> tăng đúng <b>4 lần</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['101-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình chia nhỏ khối thạch agar phenolphtalein trong cốc NaOH và tỉ số S/V',
      sliderLabel: 'Số phần chia trên mỗi cạnh k:',
      min: 1, max: 5, step: 1, initVal: 2,
      formatVal: (k) => `k = ${k} (${k * k * k} khối, a = ${(6 / k).toFixed(2)} cm)`,
      stagePreset: (st) => st === 0 ? { val: 2 } : (st === 1 ? { val: 1 } : (st === 2 ? { val: 2 } : (st === 3 ? { val: 3 } : { val: 4 }))),
      render: (st, k) => {
        const a = 6.0 / k;
        const sv = 6.0 / a;
        const totalS = 216 * k;
        const gridLines = [];
        const boxX = 64, boxY = 82, boxS = 104;
        for (let i = 1; i < k; i++) {
          const p = (boxS / k) * i;
          gridLines.push(`<line x1="${(boxX + p).toFixed(1)}" y1="${boxY}" x2="${(boxX + p).toFixed(1)}" y2="${boxY + boxS}" stroke="#ffffff" stroke-width="1.5"/>`);
          gridLines.push(`<line x1="${boxX}" y1="${(boxY + p).toFixed(1)}" x2="${boxX + boxS}" y2="${(boxY + p).toFixed(1)}" stroke="#ffffff" stroke-width="1.5"/>`);
          gridLines.push(`<line x1="${(boxX + p).toFixed(1)}" y1="${boxY}" x2="${(boxX + p + 22).toFixed(1)}" y2="${boxY - 16}" stroke="#ffffff" stroke-width="1.3"/>`);
          gridLines.push(`<line x1="${boxX + boxS}" y1="${(boxY + p).toFixed(1)}" x2="${boxX + boxS + 22}" y2="${(boxY + p - 16).toFixed(1)}" stroke="#ffffff" stroke-width="1.3"/>`);
        }
        const bar1H = 22;
        const bar2H = Math.min(88, 22 * k);

        const svg = `
          ${svgTopBar('Khối Thạch Agar Phenolphtalein (V = 216 cm³)', 'Quy luật S/V = 6 / a')}
          <rect x="16" y="40" width="234" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <path d="M36,60 L36,192 Q36,198 44,198 L220,198 Q228,198 228,192 L228,60" fill="rgba(2,132,199,0.06)" stroke="#0284c7" stroke-width="1.6"/>
          <path d="M37,72 Q132,76 227,72" fill="none" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="3 2"/>
          <polygon points="${boxX},${boxY} ${boxX + 22},${boxY - 16} ${boxX + boxS + 22},${boxY - 16} ${boxX + boxS},${boxY}" fill="#ec4899" opacity="0.74" stroke="#be185d" stroke-width="1.4"/>
          <polygon points="${boxX + boxS},${boxY} ${boxX + boxS + 22},${boxY - 16} ${boxX + boxS + 22},${boxY + boxS - 16} ${boxX + boxS},${boxY + boxS}" fill="#db2777" opacity="0.82" stroke="#be185d" stroke-width="1.4"/>
          <polygon points="${boxX},${boxY} ${boxX + boxS},${boxY} ${boxX + boxS},${boxY + boxS} ${boxX},${boxY + boxS}" fill="#f472b6" opacity="0.86" stroke="#be185d" stroke-width="1.6"/>
          ${gridLines.join('')}
          <path d="M44,120 L60,120 M55,116 L60,120 L55,124" stroke="#0284c7" stroke-width="1.8" fill="none"/>
          <path d="M44,154 L60,154 M55,150 L60,154 L55,158" stroke="#0284c7" stroke-width="1.8" fill="none"/>
          <path d="M218,128 L194,128 M199,124 L194,128 L199,132" stroke="#0284c7" stroke-width="1.8" fill="none"/>
          <circle cx="48" cy="96" r="2.6" fill="#0284c7"/><circle cx="212" cy="98" r="2.6" fill="#0284c7"/><circle cx="210" cy="166" r="2.6" fill="#0284c7"/>
          <text x="133" y="213" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">${k * k * k} khối × cạnh a = ${a.toFixed(2)} cm</text>
          <text x="133" y="228" font-size="8.9" font-weight="700" fill="var(--muted)" text-anchor="middle">Tổng diện tích tiếp xúc S = ${totalS} cm²</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">So sánh tỉ số S/V (cm⁻¹)</text>
          <line x1="286" y1="108" x2="286" y2="206" stroke="var(--muted)" stroke-width="1.2"/>
          <line x1="284" y1="206" x2="484" y2="206" stroke="var(--fg)" stroke-width="1.3"/>
          <line x1="282" y1="184" x2="290" y2="184" stroke="#0284c7" stroke-width="1.2"/>
          <line x1="282" y1="140" x2="290" y2="140" stroke="var(--muted)" stroke-width="1.2"/>
          <rect x="312" y="${206 - bar1H}" width="46" height="${bar1H}" rx="5" fill="#0284c7"/>
          <text x="335" y="${199 - bar1H}" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">1,0</text>
          <text x="335" y="221" font-size="9.1" font-weight="750" fill="var(--muted)" text-anchor="middle">a₁ = 6 cm</text>

          <rect x="404" y="${206 - bar2H}" width="50" height="${bar2H}" rx="5" fill="${st === 4 ? '#10b981' : '#7c3aed'}"/>
          <text x="429" y="${199 - bar2H}" font-size="9.6" font-weight="800" fill="${st === 4 ? '#059669' : '#7c3aed'}" text-anchor="middle">${sv.toFixed(1)}</text>
          <text x="429" y="221" font-size="9.1" font-weight="750" fill="var(--muted)" text-anchor="middle">a = ${a.toFixed(2)} cm</text>

          ${st >= 2 ? `<text x="383" y="75" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">S/V = 6a² ÷ a³ = 6 / a</text>` : ''}
          ${st === 4 ? `<rect x="292" y="84" width="104" height="22" rx="5" fill="#10b981"/><text x="344" y="99" font-size="9.4" font-weight="900" fill="#ffffff" text-anchor="middle">Tăng gấp 4 lần ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt k để cắt nhỏ khối thạch mà vẫn bảo toàn thể tích V = 216 cm³',
            'Bước 1: Khối lớn ban đầu a₁ = 6,0 cm có (S/V)₁ = 216 ÷ 216 = 1,0 cm⁻¹',
            'Bước 2: Rút gọn công thức tổng quát S/V = 6 / a (tỉ lệ nghịch bậc nhất với cạnh a)',
            'Bước 3: Càng chia nhỏ tế bào, diện tích màng tiếp xúc dung dịch OH⁻ càng tăng mạnh',
            'Bước 4: Với a₂ = 1,5 cm (k = 4, 64 khối con), S/V đạt 4,0 cm⁻¹ ⇒ Tăng gấp 4 lần ★'
          ])}
        `;
        const readout = st < 4
          ? `Khi chia mỗi cạnh thành <b>${k}</b> phần (cạnh <code>a = ${a.toFixed(2)} cm</code>): tổng <code>S = ${totalS} cm²</code>, tổng <code>V = 216 cm³</code>.`
          : `Tại <b>a₂ = 1,5 cm</b> (<code>64</code> khối nhỏ): <code>(S/V)₂ = 864 ÷ 216 = 4,0 cm⁻¹</code> ⇒ tăng đúng <b>4 lần</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 101-4: Plant Cell Plasmolysis (Hexagonal Wall + Hechtian Strands) vs RBC */
  window.VARIANT_STAGE_CAPTIONS['101-4'] = {
    title: 'Co Nguyên Sinh Tế Bào Thực Vật (V₀ = 2400 μm³) & Đối Chiếu Hồng Cầu',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt lượng nước thoát ra <code>ΔV</code> khi nhỏ dung dịch ưu trương <code>NaCl 2,5%</code> vào tiêu bản tế bào lá thài lài tía.',
      '👣 <b>Bước 1/4:</b> Ở trạng thái đẳng trương ban đầu, màng sinh chất áp sát kín <code>100%</code> khoang thành lục giác <code>V₀ = 2400 μm³</code>.',
      '🔎 <b>Bước 2/4:</b> Thành xenlulozơ cứng giữ nguyên khung <code>V₀</code>, còn không bào rút nước làm màng sinh chất co tách ở góc tạo các <b>dây Hecht</b>.',
      '📐 <b>Bước 3/4:</b> Khoảng trống giữa thành xenlulozơ và màng sinh chất chứa chính dung dịch muối <code>NaCl</code> bên ngoài thấm tự do qua thành.',
      '🎯 <b>Bước 4/4:</b> Khi mất <code>ΔV = 600 μm³</code> nước, nguyên sinh chất còn <code>1800 μm³</code> ⇒ Chiếm đúng <b>75%</b> thể tích khoang <code>V₀</code>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['101-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình co nguyên sinh tế bào thực vật có dây Hecht thành lục giác và đối chiếu hồng cầu',
      sliderLabel: 'Thể tích nước thoát ra ΔV (μm³):',
      min: 0, max: 960, step: 120, initVal: 240,
      formatVal: (dv) => `ΔV = ${dv} μm³`,
      stagePreset: (st) => st === 0 ? { val: 240 } : (st === 1 ? { val: 0 } : (st === 2 ? { val: 360 } : (st === 3 ? { val: 480 } : { val: 600 }))),
      render: (st, dv) => {
        const vRem = 2400 - dv;
        const pct = Math.round((vRem / 2400) * 100);
        const sc = Math.sqrt(vRem / 2400);
        const cx = 136, cy = 132;
        const corners = [
          [cx - 56, cy - 44], [cx + 56, cy - 44], [cx + 76, cy],
          [cx + 56, cy + 44], [cx - 56, cy + 44], [cx - 76, cy]
        ];
        const innerPts = corners.map(([x, y]) => [
          cx + (x - cx) * (0.93 * sc),
          cy + (y - cy) * (0.93 * sc)
        ]);
        const hechtLines = corners.map(([wx, wy], idx) => {
          const [ix, iy] = innerPts[idx];
          return `<line x1="${wx}" y1="${wy}" x2="${ix.toFixed(1)}" y2="${iy.toFixed(1)}" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="2 2" opacity="${dv > 0 ? '0.85' : '0.2'}"/>`;
        }).join('');

        const prx = (66 * sc).toFixed(1), pry = (40 * sc).toFixed(1);
        const vrx = (48 * sc).toFixed(1), vry = (27 * sc).toFixed(1);
        const rbcSc = 0.72 + 0.28 * sc;
        const rbcPath = dv > 180
          ? `M${(388 - 32 * rbcSc).toFixed(1)},112 Q370,${(90 * rbcSc + 20).toFixed(1)} 388,${(112 - 22 * rbcSc).toFixed(1)} Q406,${(90 * rbcSc + 20).toFixed(1)} ${(388 + 32 * rbcSc).toFixed(1)},112 Q404,${(112 + 28 * rbcSc).toFixed(1)} 388,${(112 + 18 * rbcSc).toFixed(1)} Q372,${(112 + 28 * rbcSc).toFixed(1)} ${(388 - 32 * rbcSc).toFixed(1)},112 Z`
          : `M352,112 C352,92 424,92 424,112 C424,132 352,132 352,112 Z`;

        const svg = `
          ${svgTopBar('Co Nguyên Sinh Tế Bào Lá Thài Lài Tía (NaCl 2,5%)', 'Khung thành V₀ = 2400 μm³')}
          <rect x="16" y="40" width="242" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="137" y="56" font-size="9.6" font-weight="800" fill="#059669" text-anchor="middle">Thành lục giác xenlulozơ &amp; dây Hecht</text>
          <polygon points="${corners.map(p => p.join(',')).join(' ')}" fill="rgba(217,119,6,0.09)" stroke="#059669" stroke-width="3.4"/>
          ${hechtLines}
          <ellipse cx="${cx}" cy="${cy}" rx="${prx}" ry="${pry}" fill="rgba(16,185,129,0.18)" stroke="#059669" stroke-width="1.9"/>
          <ellipse cx="${cx}" cy="${cy}" rx="${vrx}" ry="${vry}" fill="rgba(124,58,237,0.28)" stroke="#7c3aed" stroke-width="1.8"/>
          <circle cx="${(cx - 24 * sc).toFixed(1)}" cy="${(cy - 14 * sc).toFixed(1)}" r="5.2" fill="#be185d"/>
          <ellipse cx="${(cx + 28 * sc).toFixed(1)}" cy="${(cy - 12 * sc).toFixed(1)}" rx="4.8" ry="2.8" fill="#059669"/>
          <ellipse cx="${(cx - 26 * sc).toFixed(1)}" cy="${(cy + 15 * sc).toFixed(1)}" rx="4.8" ry="2.8" fill="#059669"/>
          <ellipse cx="${(cx + 24 * sc).toFixed(1)}" cy="${(cy + 15 * sc).toFixed(1)}" rx="4.8" ry="2.8" fill="#059669"/>
          <path d="M56,104 L34,94 M40,93 L34,94 L37,100" stroke="#0284c7" stroke-width="1.8" fill="none" opacity="${dv > 0 ? '1' : '0.3'}"/>
          <path d="M216,104 L238,94 M232,93 L238,94 L235,100" stroke="#0284c7" stroke-width="1.8" fill="none" opacity="${dv > 0 ? '1' : '0.3'}"/>
          <path d="M56,160 L34,170 M37,164 L34,170 L40,171" stroke="#0284c7" stroke-width="1.8" fill="none" opacity="${dv > 0 ? '1' : '0.3'}"/>
          <path d="M216,160 L238,170 M235,164 L238,170 L232,171" stroke="#0284c7" stroke-width="1.8" fill="none" opacity="${dv > 0 ? '1' : '0.3'}"/>
          <text x="${cx}" y="${cy + 4}" font-size="9.2" font-weight="800" fill="var(--fg)" text-anchor="middle">V' = ${vRem} μm³</text>
          ${st >= 3 && dv > 0 ? `<text x="137" y="196" font-size="8.9" font-weight="800" fill="#d97706" text-anchor="middle">Khe hở chứa dd NaCl (${dv} μm³)</text>` : `<text x="137" y="196" font-size="8.9" font-weight="750" fill="#0284c7" text-anchor="middle">H₂O thoát thẩm thấu qua màng</text>`}
          <text x="137" y="216" font-size="9.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Khung thành cố định V₀ = 2400 μm³</text>

          <rect x="268" y="40" width="238" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="387" y="56" font-size="9.6" font-weight="800" fill="#dc2626" text-anchor="middle">Đối chứng Hồng cầu (Không thành)</text>
          <path d="${rbcPath}" fill="rgba(220,38,38,0.22)" stroke="#dc2626" stroke-width="2.2"/>
          <ellipse cx="388" cy="112" rx="12" ry="6" fill="none" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3 2"/>
          <text x="388" y="150" font-size="9.1" font-weight="800" fill="#dc2626" text-anchor="middle">${dv > 0 ? 'Hồng cầu teo gai nhăn toàn bộ' : 'Đĩa lõm hai mặt đẳng trương'}</text>
          <rect x="288" y="162" width="198" height="15" rx="5" fill="var(--card-alt)" stroke="var(--border)"/>
          <rect x="288" y="162" width="${Math.round(1.98 * pct)}" height="15" rx="5" fill="${st === 4 ? '#10b981' : '#7c3aed'}"/>
          <text x="387" y="194" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">Nguyên sinh chất: ${vRem} / 2400 μm³</text>
          ${st === 4 ? `<rect x="311" y="204" width="152" height="22" rx="5" fill="#10b981"/><text x="387" y="219" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Tỉ lệ còn lại = 75% ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt ΔV để quan sát khối nguyên sinh chất co lại bên trong thành lục giác',
            'Bước 1: Trạng thái đẳng trương (ΔV = 0): nguyên sinh chất áp sát 100% thành V₀ = 2400 μm³',
            'Bước 2: Trong NaCl 2,5% ưu trương, màng co tách ở góc để lộ các dây nguyên sinh Hecht',
            'Bước 3: Thành xenlulozơ thấm tự do nên khe hở chứa dd muối, chỉ màng sinh chất bán thấm',
            'Bước 4: Thoát ΔV = 600 μm³ nước ⇒ V\' = 1800 μm³ chiếm đúng 75% thể tích V₀ ★'
          ])}
        `;
        const readout = st < 4
          ? `Khi thoát <b>ΔV = ${dv} μm³</b> nước: khối nguyên sinh chất còn <code>V' = ${vRem} μm³</code> trên khoang thành cố định <code>V₀ = 2400 μm³</code>.`
          : `Khi cân bằng ở <code>ΔV = 600 μm³</code>: <code>V' = 2400 − 600 = 1800 μm³</code> ⇒ đạt đúng <b>75%</b> khoang <code>V₀</code>.`;
        return { svg, readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 102: NGUYÊN TẮC BỔ SUNG CHARGAFF, CHIỀU DÀI & LIÊN KẾT HIĐRO ADN
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_102_macromol'] = [
    '🖼️ <b>Bước 0/4:</b> Điều chỉnh tỉ lệ <code>%A</code> trên thanh trượt để quan sát thang xoắn kép ADN với bậc <code>A = T</code> (2 nối hiđro) và <code>G ≡ X</code> (3 nối hiđro).',
    '👣 <b>Bước 1/4:</b> Từ chiều dài <code>L = 4080 Å</code> (mỗi cặp dài <code>3,4 Å</code>), xác định có <code>1200</code> cặp nuclêôtit ⇒ Tổng <code>N = 2400</code> nuclêôtit.',
    '🔎 <b>Bước 2/4:</b> Áp dụng quy tắc Chargaff <code>%A + %G = 50%</code>: với <code>%A = 20%</code> suy ra <code>%G = 30%</code> (<code>A = T = 480</code>, <code>G = X = 720</code>).',
    '📐 <b>Bước 3/4:</b> Đếm liên kết hiđro trên hai nhóm bậc thang: nhóm <code>A = T</code> góp <code>2A = 960</code> nối, nhóm <code>G ≡ X</code> góp <code>3G = 2160</code> nối.',
    '🎯 <b>Bước 4/4:</b> Cộng hai nhóm (hoặc dùng bất biến <code>H = N + G = 2400 + 720</code>) chốt tổng số liên kết hiđro <b>H = 3120</b>!'
  ];

  window.VIZ_REGISTRY['bio_102_macromol'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình thang xoắn kép ADN nguyên tắc bổ sung Chargaff và liên kết hiđro',
      sliderLabel: 'Tỉ lệ %A trên phân tử ADN (L = 4080 Å):',
      min: 10, max: 40, step: 5, initVal: 25,
      formatVal: (pctA) => `%A = %T = ${pctA}% | %G = %X = ${50 - pctA}%`,
      stagePreset: (st) => st === 0 ? { val: 25 } : { val: 20 },
      render: (st, pctA) => {
        const pctG = 50 - pctA;
        const N = 2400;
        const A = Math.round((pctA / 100) * N);
        const G = Math.round((pctG / 100) * N);
        const nAT = Math.round((pctA / 50) * 6);
        const rungs = [];
        for (let i = 0; i < 6; i++) {
          const y = 74 + i * 24;
          const isAT = i < nAT;
          const bL = isAT ? (i % 2 === 0 ? 'A' : 'T') : (i % 2 === 0 ? 'G' : 'X');
          const bR = isAT ? (bL === 'A' ? 'T' : 'A') : (bL === 'G' ? 'X' : 'G');
          const colL = isAT ? '#0284c7' : '#059669';
          const colR = isAT ? '#d97706' : '#7c3aed';
          const bonds = isAT
            ? `<line x1="116" y1="${y - 2.5}" x2="148" y2="${y - 2.5}" stroke="var(--fg)" stroke-width="1.5" stroke-dasharray="3 2"/><line x1="116" y1="${y + 2.5}" x2="148" y2="${y + 2.5}" stroke="var(--fg)" stroke-width="1.5" stroke-dasharray="3 2"/>`
            : `<line x1="116" y1="${y - 4}" x2="148" y2="${y - 4}" stroke="#059669" stroke-width="1.6" stroke-dasharray="3 2"/><line x1="116" y1="${y}" x2="148" y2="${y}" stroke="#059669" stroke-width="1.6" stroke-dasharray="3 2"/><line x1="116" y1="${y + 4}" x2="148" y2="${y + 4}" stroke="#059669" stroke-width="1.6" stroke-dasharray="3 2"/>`;
          rungs.push(`
            <circle cx="52" cy="${y}" r="3.5" fill="#0284c7"/>
            <circle cx="212" cy="${y}" r="3.5" fill="#7c3aed"/>
            <rect x="64" y="${y - 8}" width="50" height="16" rx="4" fill="${colL}"/>
            <text x="89" y="${y + 4}" font-size="9.5" font-weight="900" fill="#ffffff" text-anchor="middle">${bL}</text>
            ${bonds}
            <rect x="150" y="${y - 8}" width="50" height="16" rx="4" fill="${colR}"/>
            <text x="175" y="${y + 4}" font-size="9.5" font-weight="900" fill="#ffffff" text-anchor="middle">${bR}</text>
          `);
        }

        const svg = `
          ${svgTopBar('Thang Xoắn Kép ADN (3,4 Å / cặp bazơ)', 'Quy tắc Chargaff: A=T, G≡X')}
          <rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="52" y="56" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">5'</text>
          <text x="212" y="56" font-size="9.5" font-weight="800" fill="#7c3aed" text-anchor="middle">3'</text>
          <line x1="52" y1="62" x2="52" y2="205" stroke="#0284c7" stroke-width="3.6" stroke-linecap="round"/>
          <line x1="212" y1="62" x2="212" y2="205" stroke="#7c3aed" stroke-width="3.6" stroke-linecap="round"/>
          ${rungs.join('')}
          <text x="52" y="220" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">3'</text>
          <text x="212" y="220" font-size="9.5" font-weight="800" fill="#7c3aed" text-anchor="middle">5'</text>
          <text x="132" y="223" font-size="9.1" font-weight="750" fill="var(--muted)" text-anchor="middle">6 cặp đại diện tỉ lệ ${pctA}:${pctG}</text>

          <rect x="258" y="40" width="248" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="382" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Phân tích đoạn ADN dài L = 4080 Å</text>
          <rect x="274" y="66" width="216" height="30" rx="6" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="382" y="85" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">${st >= 1 ? 'N = 2 × (4080 ÷ 3,4) = 2400 nuclêôtit' : 'Mỗi cặp bazơ dài 3,4 Å dọc trục xoắn'}</text>

          <rect x="274" y="103" width="104" height="42" rx="6" fill="rgba(2,132,199,0.12)" stroke="#0284c7"/>
          <text x="326" y="120" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">Cặp A = T (2 nối)</text>
          <text x="326" y="137" font-size="9.5" font-weight="900" fill="var(--fg)" text-anchor="middle">${st >= 2 ? `A = T = ${A}` : `%A = ${pctA}%`}</text>

          <rect x="386" y="103" width="104" height="42" rx="6" fill="rgba(5,150,105,0.12)" stroke="#059669"/>
          <text x="438" y="120" font-size="9.2" font-weight="800" fill="#059669" text-anchor="middle">Cặp G ≡ X (3 nối)</text>
          <text x="438" y="137" font-size="9.5" font-weight="900" fill="var(--fg)" text-anchor="middle">${st >= 2 ? `G = X = ${G}` : `%G = ${pctG}%`}</text>

          ${st >= 3 ? `<rect x="274" y="152" width="216" height="32" rx="6" fill="var(--card-alt)" stroke="#d97706" stroke-width="1.4"/><text x="382" y="172" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">2A + 3G = ${2 * A} + ${3 * G}</text>` : `<rect x="274" y="152" width="216" height="32" rx="6" fill="var(--card-alt)" stroke="var(--border)"/><text x="382" y="172" font-size="9.3" font-weight="700" fill="var(--muted)" text-anchor="middle">Công thức: H = 2A + 3G = N + G</text>`}

          ${st === 4 ? `<rect x="274" y="192" width="216" height="31" rx="7" fill="#10b981"/><text x="382" y="212" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">Tổng liên kết H = 3120 ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt %A để thấy tỉ lệ G≡X càng cao thì mật độ nối hiđro càng dày',
            'Bước 1: Đổi chiều dài L = 4080 Å sang tổng số đơn phân N = 2 × 1200 = 2400 nuclêôtit',
            'Bước 2: Tại %A = 20% → %G = 30%, tìm được A = T = 480 và G = X = 720 nuclêôtit',
            'Bước 3: Nhân số liên kết hiđro: 2 × 480 (cặp A=T) + 3 × 720 (cặp G≡X) = 960 + 2160',
            'Bước 4: Chốt tổng liên kết hiđro của đoạn ADN là H = 3120 (khớp H = N + G = 3120) ★'
          ])}
        `;
        const readout = st < 4
          ? `Cấu hình đang thử: <code>%A = ${pctA}%</code>, <code>%G = ${pctG}%</code> trên đoạn ADN dài <code>L = 4080 Å</code>.`
          : `Với <code>L = 4080 Å (N = 2400)</code> và <code>%A = 20%</code>: <code>A = 480, G = 720</code> ⇒ <b>H = 3120 liên kết hiđro</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 102-2: Helical Turns C from H = 3900 & %G - %A = 10% */
  window.VARIANT_STAGE_CAPTIONS['102-2'] = {
    title: 'Chu Kỳ Xoắn Kép ADN (34 Å = 20 Nuclêôtit) & Hệ Phương Trình Tổng – Hiệu Bazơ',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt số chu kỳ xoắn <code>C</code> (mỗi chu kỳ gồm <code>10</code> cặp = <code>20</code> nuclêôtit) để quan sát mối liên hệ với tổng liên kết hiđro <code>H</code>.',
      '👣 <b>Bước 1/4:</b> Giải hệ <code>%G + %A = 50%</code> và <code>%G − %A = 10%</code> tìm được ngay <code>%G = 30%</code> và <code>%A = 20%</code>.',
      '🔎 <b>Bước 2/4:</b> Xét trên <code>1</code> chu kỳ xoắn (<code>20</code> nuclêôtit): có <code>4</code> cặp <code>A=T</code> và <code>6</code> cặp <code>G≡X</code> chứa đúng <code>2×4 + 3×6 = 26</code> liên kết hiđro!',
      '📐 <b>Bước 3/4:</b> Biểu diễn tổng liên kết hiđro toàn gen: <code>H = 1,30 × N = 26 × C = 3900</code>.',
      '🎯 <b>Bước 4/4:</b> Chia <code>3900 ÷ 26</code> (hoặc <code>N = 3000 ÷ 20</code>) thu được chính xác <b>C = 150 chu kỳ xoắn</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['102-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô phỏng chu kỳ xoắn B-ADN và tìm số chu kỳ xoắn từ liên kết hiđro',
      sliderLabel: 'Số chu kỳ xoắn thử nghiệm C:',
      min: 80, max: 180, step: 10, initVal: 110,
      formatVal: (c) => `C = ${c} chu kỳ (N = ${c * 20} Nu)`,
      stagePreset: (st) => st === 0 ? { val: 110 } : (st === 1 ? { val: 120 } : (st === 2 ? { val: 130 } : (st === 3 ? { val: 140 } : { val: 150 }))),
      render: (st, cVal) => {
        const N = cVal * 20;
        const Hcur = cVal * 26;
        const wave1 = [], wave2 = [], rungs = [];
        for (let x = 30; x <= 230; x += 5) {
          const rad = ((x - 30) / 50) * Math.PI;
          const y1 = 124 + 26 * Math.sin(rad);
          const y2 = 124 - 26 * Math.sin(rad);
          wave1.push(`${x},${y1.toFixed(1)}`);
          wave2.push(`${x},${y2.toFixed(1)}`);
          if ((x - 30) % 10 === 5) {
            const isGX = ((x - 35) / 10) % 5 >= 2;
            rungs.push(`<line x1="${x}" y1="${y1.toFixed(1)}" x2="${x}" y2="${y2.toFixed(1)}" stroke="${isGX ? '#059669' : '#0284c7'}" stroke-width="1.8" opacity="0.82"/>`);
          }
        }
        const svg = `
          ${svgTopBar('Chu Kỳ Xoắn B-ADN (1 Chu Kỳ = 20 Nu = 34 Å)', 'Mục tiêu H = 3900')}
          <rect x="16" y="40" width="234" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="133" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Xoắn kép B-ADN (2 chu kỳ mẫu)</text>
          ${rungs.join('')}
          <polyline points="${wave1.join(' ')}" fill="none" stroke="#0284c7" stroke-width="3"/>
          <polyline points="${wave2.join(' ')}" fill="none" stroke="#7c3aed" stroke-width="3"/>
          <circle cx="30" cy="124" r="3.5" fill="#d97706"/>
          <circle cx="130" cy="124" r="3.5" fill="#d97706"/>
          <circle cx="230" cy="124" r="3.5" fill="#d97706"/>
          <line x1="30" y1="170" x2="130" y2="170" stroke="#d97706" stroke-width="1.8"/>
          <line x1="30" y1="165" x2="30" y2="175" stroke="#d97706" stroke-width="1.8"/>
          <line x1="130" y1="165" x2="130" y2="175" stroke="#d97706" stroke-width="1.8"/>
          <text x="85" y="187" font-size="9.1" font-weight="800" fill="#d97706" text-anchor="middle">1 chu kỳ = 10 cặp = 34 Å</text>
          <text x="133" y="218" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">Đang thử: C = ${cVal} ⇒ N = ${N} Nu</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Giải khóa từ %G − %A = 10%</text>
          <rect x="276" y="68" width="214" height="34" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="383" y="89" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? '%G = 30%  |  %A = 20%' : 'Hệ Chargaff: %G + %A = 50%'}</text>

          ${st >= 2 ? `<rect x="276" y="110" width="214" height="34" rx="6" fill="rgba(5,150,105,0.11)" stroke="#059669"/><text x="383" y="131" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">1 chu kỳ xoắn chứa 26 nối H</text>` : `<rect x="276" y="110" width="214" height="34" rx="6" fill="var(--card-alt)" stroke="var(--border)"/><text x="383" y="131" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">H thử hiện tại = ${Hcur} liên kết</text>`}

          ${st >= 3 ? `<rect x="276" y="151" width="214" height="30" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="383" y="170" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">1,30 × N = 3900 ⇒ N = 3000 Nu</text>` : ''}
          ${st === 4 ? `<rect x="276" y="190" width="214" height="32" rx="7" fill="#10b981"/><text x="383" y="210" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">C = 3000 ÷ 20 = 150 chu kỳ ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo thử số chu kỳ xoắn C để đối chiếu tổng liên kết hiđro với mốc H = 3900',
            'Bước 1: Kết hợp %G + %A = 50% và %G − %A = 10% giải ra %G = 30%, %A = 20%',
            'Bước 2: Mỗi chu kỳ 20 Nu gồm 4 cặp A=T và 6 cặp G≡X nên chứa 26 liên kết hiđro',
            'Bước 3: Từ H = 1,30N = 3900 suy ra tổng số nuclêôtit toàn gen là N = 3000',
            'Bước 4: Chia N = 3000 cho 20 Nu/chu kỳ chốt chính xác C = 150 chu kỳ xoắn ★'
          ])}
        `;
        const readout = st < 4
          ? `Ở mức thử <b>C = ${cVal}</b> chu kỳ: <code>N = ${N}</code> nuclêôtit (tương ứng <code>H = ${Hcur}</code> nếu <code>%G = 30%</code>).`
          : `Khớp mục tiêu <code>H = 3900</code> tại <b>C = 150 chu kỳ xoắn</b> (<code>N = 3000</code> nuclêôtit, dài <code>5100 Å</code>).`;
        return { svg, readout };
      }
    });
  };

  /* Variant 102-3: Cross-Strand Complementarity A1=T2, G2=X1 */
  window.VARIANT_STAGE_CAPTIONS['102-3'] = {
    title: 'Bảng Đối Chiếu Bổ Sung Chéo Giữa Mạch Đơn 1 & Mạch Đơn 2 (L = 5100 Å)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt để kiểm tra quy luật bắt cặp chéo giữa Mạch 1 (<code>5\'→3\'</code>) và Mạch 2 (<code>3\'→5\'</code>) của ADN.',
      '👣 <b>Bước 1/4:</b> Chiều dài <code>L = 5100 Å</code> cho biết mỗi mạch đơn chứa đúng <code>N₁ = N₂ = 5100 ÷ 3,4 = 1500</code> nuclêôtit.',
      '🔎 <b>Bước 2/4:</b> Ánh xạ bổ sung chéo: vì <code>A₂ = 350</code> trên mạch 2 bắt cặp với <code>T₁</code> trên mạch 1 nên <code>T₁ = A₂ = 350</code>!',
      '📐 <b>Bước 3/4:</b> Tính phần bù trên Mạch 1: <code>X₁ = 1500 − (A₁ + T₁ + G₁) = 1500 − (250 + 350 + 400)</code>.',
      '🎯 <b>Bước 4/4:</b> Vì <code>G₂</code> bắt cặp bổ sung với <code>X₁</code> nên chốt ngay <b>G₂ = X₁ = 500 nuclêôtit</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['102-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Cấu trúc hai mạch đơn ADN đối song và nguyên tắc bổ sung chéo',
      sliderLabel: 'Giá trị thử cho X₁ (= G₂) trên tổng mạch đơn:',
      min: 300, max: 650, step: 50, initVal: 400,
      formatVal: (x1) => `Thử X₁ = ${x1} Nu`,
      stagePreset: (st) => st === 0 ? { val: 400 } : (st === 4 ? { val: 500 } : { val: 450 }),
      render: (st, x1Try) => {
        const sum1 = 250 + 350 + 400 + x1Try;
        const cols = [
          { m1: 'A₁ = 250', m2: st >= 2 ? 'T₂ = 250' : 'T₂ = A₁', c: '#0284c7', hb: 2 },
          { m1: st >= 2 ? 'T₁ = 350' : 'T₁ = ?', m2: 'A₂ = 350', c: '#d97706', hb: 2 },
          { m1: 'G₁ = 400', m2: st >= 2 ? 'X₂ = 400' : 'X₂ = G₁', c: '#059669', hb: 3 },
          { m1: st === 4 ? 'X₁ = 500' : `X₁(${x1Try})`, m2: st === 4 ? 'G₂ = 500 ★' : 'G₂ = X₁', c: st === 4 ? '#10b981' : '#7c3aed', hb: 3 }
        ];
        const boxes = cols.map((it, idx) => {
          const bx = 32 + idx * 116;
          const cx = bx + 52;
          const hLines = it.hb === 2
            ? `<line x1="${cx - 4}" y1="114" x2="${cx - 4}" y2="144" stroke="${it.c}" stroke-width="1.8" stroke-dasharray="3 2"/><line x1="${cx + 4}" y1="114" x2="${cx + 4}" y2="144" stroke="${it.c}" stroke-width="1.8" stroke-dasharray="3 2"/>`
            : `<line x1="${cx - 6}" y1="114" x2="${cx - 6}" y2="144" stroke="${it.c}" stroke-width="1.8" stroke-dasharray="3 2"/><line x1="${cx}" y1="114" x2="${cx}" y2="144" stroke="${it.c}" stroke-width="1.8" stroke-dasharray="3 2"/><line x1="${cx + 6}" y1="114" x2="${cx + 6}" y2="144" stroke="${it.c}" stroke-width="1.8" stroke-dasharray="3 2"/>`;
          return `
            <circle cx="${cx}" cy="70" r="4" fill="#0284c7"/>
            <rect x="${bx}" y="78" width="104" height="34" rx="7" fill="var(--card-alt)" stroke="${it.c}" stroke-width="1.8"/>
            <text x="${cx}" y="99" font-size="9.8" font-weight="800" fill="${it.c}" text-anchor="middle">${it.m1}</text>
            ${hLines}
            <rect x="${bx}" y="144" width="104" height="34" rx="7" fill="var(--card-alt)" stroke="${it.c}" stroke-width="1.8"/>
            <text x="${cx}" y="165" font-size="9.8" font-weight="800" fill="${it.c}" text-anchor="middle">${it.m2}</text>
            <circle cx="${cx}" cy="186" r="4" fill="#7c3aed"/>
          `;
        }).join('');

        const svg = `
          ${svgTopBar('Hai Mạch Đơn Đối Song (L = 5100 Å)', st >= 1 ? 'N₁ = N₂ = 1500 Nu/mạch' : 'Mỗi cặp dài 3,4 Å')}
          <rect x="16" y="40" width="488" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="260" y="56" font-size="9.6" font-weight="800" fill="#0284c7" text-anchor="middle">Khung đường–phôtphat Mạch 1 (5' ────────► 3')</text>
          <path d="M36,70 L484,70 M477,66 L484,70 L477,74" stroke="#0284c7" stroke-width="2.2" fill="none"/>
          ${boxes}
          <path d="M484,186 L36,186 M43,182 L36,186 L43,190" stroke="#7c3aed" stroke-width="2.2" fill="none"/>
          <text x="260" y="204" font-size="9.6" font-weight="800" fill="#7c3aed" text-anchor="middle">Khung đường–phôtphat Mạch 2 (3' ◄──────── 5')</text>
          <text x="260" y="224" font-size="9.5" font-weight="800" fill="${sum1 === 1500 && st >= 3 ? '#059669' : '#d97706'}" text-anchor="middle">${st >= 3 ? 'Bảo toàn Mạch 1: 250 + 350 + 400 + X₁ = 1500 Nu' : `Tổng Mạch 1 khi thử X₁=${x1Try}: 250 + 350 + 400 + ${x1Try} = ${sum1} Nu`}</text>

          ${svgStageBanner(st, [
            'Bước 0: Quan sát 4 cột bắt cặp chéo A₁=T₂, T₁=A₂, G₁≡X₂, X₁≡G₂ giữa hai mạch đối song',
            'Bước 1: Tính tổng số đơn phân trên 1 mạch đơn: N₁ = 5100 ÷ 3,4 = 1500 nuclêôtit',
            'Bước 2: Ánh xạ chéo từ mạch 2 lên mạch 1: vì A₂ = 350 nên bắt buộc T₁ = A₂ = 350',
            'Bước 3: Khóa tổng trên Mạch 1: A₁(250) + T₁(350) + G₁(400) + X₁ = 1500',
            'Bước 4: Rút ra X₁ = 1500 − 1000 = 500 ⇒ G₂ = X₁ = 500 nuclêôtit ★'
          ])}
        `;
        const readout = st < 4
          ? `Đang thử <b>X₁ = ${x1Try}</b>: tổng nuclêôtit trên Mạch 1 bằng <code>${sum1}</code> (cần khớp chiều dài <code>L = 5100 Å</code>).`
          : `Khớp tuyệt đối <code>N₁ = 1500</code>: <code>G₂ = X₁ = 1500 − (250 + 350 + 400) =</code> <b>500 nuclêôtit</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 102-4: Comparing Thermal Stability & H-Bond Difference of Two DNAs */
  window.VARIANT_STAGE_CAPTIONS['102-4'] = {
    title: 'Độ Bền Nhiệt Tₘ & Hiệu Liên Kết Hiđro Giữa ADN-I (Vi Khuẩn Ưa Nhiệt) và ADN-II',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt nhiệt độ dung dịch để quan sát đường cong biến tính tách mạch (Melting curve) của hai phân tử ADN cùng dài <code>3400 Å</code>.',
      '👣 <b>Bước 1/4:</b> Cùng chiều dài <code>L = 3400 Å</code> nên cả hai mẫu đều có đúng <code>1000</code> cặp bazơ (<code>N = 2000</code> nuclêôtit).',
      '🔎 <b>Bước 2/4:</b> Dùng bất biến <code>H = N + G</code>: vì <code>N₁ = N₂ = 2000</code> nên hiệu liên kết hiđro chỉ còn là <code>ΔH = G₁ − G₂</code>!',
      '📐 <b>Bước 3/4:</b> Tính Guanin từng mẫu: <code>ADN-I</code> có <code>%G₁ = 64% ÷ 2 = 32% ⇒ G₁ = 640</code>; <code>ADN-II</code> có <code>G₂ = 1000 − 560 = 440</code>.',
      '🎯 <b>Bước 4/4:</b> Mẫu <code>ADN-I</code> bền nhiệt hơn <code>ADN-II</code> với hiệu số <b>ΔH = 640 − 440 = 200 liên kết hiđro</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['102-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Đường cong nóng chảy ADN và so sánh số liên kết hiđro giữa hai mẫu ADN',
      sliderLabel: 'Nhiệt độ đun nóng dung dịch ADN (°C):',
      min: 65, max: 100, step: 1, initVal: 78,
      formatVal: (t) => t + ' °C',
      stagePreset: (st) => st === 0 ? { val: 78 } : (st === 1 ? { val: 82 } : (st === 2 ? { val: 86 } : (st === 3 ? { val: 90 } : { val: 94 }))),
      render: (st, temp) => {
        const sig = (t, tm) => 100 / (1 + Math.exp(-(t - tm) / 2.4));
        const pts1 = [], pts2 = [];
        const xOf = (t) => 56 + ((t - 65) / 35) * 174;
        const yOf = (p) => 196 - (p / 100) * 114;
        for (let t = 65; t <= 100; t += 1) {
          pts1.push(`${xOf(t).toFixed(1)},${yOf(sig(t, 93)).toFixed(1)}`);
          pts2.push(`${xOf(t).toFixed(1)},${yOf(sig(t, 84)).toFixed(1)}`);
        }
        const curX = xOf(temp).toFixed(1);
        const den1 = sig(temp, 93);
        const den2 = sig(temp, 84);
        const tm1X = xOf(93).toFixed(1), tm2X = xOf(84).toFixed(1), y50 = yOf(50).toFixed(1);

        const svg = `
          ${svgTopBar('Biến Tính Nhiệt ADN-I (64% G+X) vs ADN-II', 'Cùng L = 3400 Å')}
          <rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="132" y="56" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">% Tách mạch đơn theo nhiệt độ</text>
          <line x1="56" y1="74" x2="56" y2="198" stroke="var(--muted)" stroke-width="1.2"/>
          <line x1="54" y1="196" x2="234" y2="196" stroke="var(--fg)" stroke-width="1.2"/>
          <line x1="56" y1="${y50}" x2="232" y2="${y50}" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3"/>
          <line x1="${tm2X}" y1="${y50}" x2="${tm2X}" y2="196" stroke="#d97706" stroke-width="1.1" stroke-dasharray="2 2"/>
          <line x1="${tm1X}" y1="${y50}" x2="${tm1X}" y2="196" stroke="#0284c7" stroke-width="1.1" stroke-dasharray="2 2"/>
          <text x="50" y="${(parseFloat(y50) + 3).toFixed(1)}" font-size="8.8" font-weight="700" fill="var(--muted)" text-anchor="end">50%</text>
          <polyline points="${pts2.join(' ')}" fill="none" stroke="#d97706" stroke-width="2.3"/>
          <polyline points="${pts1.join(' ')}" fill="none" stroke="#0284c7" stroke-width="2.5"/>
          <circle cx="${tm2X}" cy="${y50}" r="3.6" fill="#d97706"/>
          <circle cx="${tm1X}" cy="${y50}" r="3.6" fill="#0284c7"/>
          <line x1="${curX}" y1="76" x2="${curX}" y2="196" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="3 2"/>
          <circle cx="${curX}" cy="${yOf(den2).toFixed(1)}" r="4" fill="#d97706" stroke="#ffffff" stroke-width="1"/>
          <circle cx="${curX}" cy="${yOf(den1).toFixed(1)}" r="4" fill="#0284c7" stroke="#ffffff" stroke-width="1"/>
          <path d="M68,176 Q76,170 84,176 Q92,182 100,176" fill="none" stroke="#059669" stroke-width="1.6"/>
          <path d="M68,180 Q76,186 84,180 Q92,174 100,180" fill="none" stroke="#059669" stroke-width="1.6"/>
          <path d="M188,92 Q198,84 210,88" fill="none" stroke="#dc2626" stroke-width="1.5"/>
          <path d="M188,100 Q198,108 210,103" fill="none" stroke="#dc2626" stroke-width="1.5"/>
          <text x="104" y="98" font-size="9" font-weight="800" fill="#d97706">ADN-II</text>
          <text x="184" y="158" font-size="9" font-weight="800" fill="#0284c7">ADN-I</text>
          <text x="142" y="218" font-size="9.1" font-weight="750" fill="var(--muted)" text-anchor="middle">Nhiệt độ T (Tm₂=84°C • Tm₁=93°C)</text>

          <rect x="258" y="40" width="248" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="382" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Đối chiếu số cặp G≡X trên 1000 cặp</text>
          <rect x="274" y="68" width="216" height="30" rx="6" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="382" y="87" font-size="9.3" font-weight="800" fill="var(--fg)" text-anchor="middle">${st >= 1 ? 'N₁ = N₂ = 2 × (3400 ÷ 3,4) = 2000 Nu' : 'Hai phân tử ADN có cùng chiều dài 3400 Å'}</text>

          ${st >= 2 ? `<rect x="274" y="105" width="216" height="30" rx="6" fill="rgba(2,132,199,0.11)" stroke="#0284c7"/><text x="382" y="124" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">Bất biến: ΔH = (N + G₁) − (N + G₂) = G₁ − G₂</text>` : `<rect x="274" y="105" width="216" height="30" rx="6" fill="var(--card-alt)" stroke="var(--border)"/><text x="382" y="124" font-size="9.2" font-weight="700" fill="var(--muted)" text-anchor="middle">Ở ${temp}°C: tách mạch II=${den2.toFixed(0)}%, I=${den1.toFixed(0)}%</text>`}

          ${st >= 3 ? `<rect x="274" y="142" width="216" height="38" rx="6" fill="rgba(217,119,6,0.11)" stroke="#d97706"/><text x="382" y="157" font-size="9.1" font-weight="800" fill="#d97706" text-anchor="middle">ADN-I: %G₁ = 32% ⇒ G₁ = 640</text><text x="382" y="173" font-size="9.1" font-weight="800" fill="#d97706" text-anchor="middle">ADN-II: A₂ = 560 ⇒ G₂ = 1000 − 560 = 440</text>` : ''}

          ${st === 4 ? `<rect x="274" y="188" width="216" height="34" rx="7" fill="#10b981"/><text x="382" y="209" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">ΔH = 640 − 440 = 200 nối H ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Đun nóng dung dịch để thấy ADN-I giàu G+X có nhiệt độ nóng chảy Tm cao hơn hẳn ADN-II',
            'Bước 1: Chiều dài chung L = 3400 Å ứng với 1000 cặp nuclêôtit (N = 2000) cho mỗi phân tử',
            'Bước 2: Hiệu liên kết hiđro ΔH = H₁ − H₂ triệt tiêu N, chỉ còn bằng hiệu Guanin G₁ − G₂',
            'Bước 3: Từ %G₁ + %X₁ = 64% được G₁ = 640; từ A₂ = 560 trên 1000 cặp được G₂ = 440',
            'Bước 4: Chốt hiệu số liên kết hiđro ΔH = 2640 − 2440 = 200 liên kết ★'
          ])}
        `;
        const readout = st < 4
          ? `Tại <b>${temp} °C</b>: mẫu <code>ADN-II</code> đã tách <b>${den2.toFixed(0)}%</b> mạch đơn, trong khi mẫu <code>ADN-I</code> (giàu <code>G≡X</code>) mới tách <b>${den1.toFixed(0)}%</b>.`
          : `<code>H₁ = 2640</code> (<code>G₁ = 640</code>) so với <code>H₂ = 2440</code> (<code>G₂ = 440</code>) ⇒ <b>ΔH = 200 liên kết hiđro</b>.`;
        return { svg, readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 103: MENDEL 1 CẶP TÍNH TRẠNG & LAI PHÂN TÍCH (103-1 .. 103-4)
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_103_mendel1'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt cỡ mẫu gieo hạt <code>F₂</code> từ phép lai <code>Aa × Aa</code> để quan sát phân bố 4 ô khung Punnett ở đậu Hà Lan.',
    '👣 <b>Bước 1/4:</b> Mỗi bên <code>F₁ (Aa)</code> tạo giao tử <code>1/2 A : 1/2 a</code>, lập nên <code>4</code> ô Punnett đồng khả năng: <code>1 AA : 2 Aa : 1 aa</code>.',
    '🔎 <b>Bước 2/4:</b> Vì đề bài chỉ chọn cây trong nhóm <b>kiểu hình trội (A–)</b>, ô lặn <code>aa (1/4)</code> bị gạch chéo loại khỏi không gian mẫu!',
    '📐 <b>Bước 3/4:</b> Ngoặc điều kiện bao trọn đúng <code>3</code> ô trội đồng khả năng gồm <code>{1 ô AA, 2 ô Aa}</code>.',
    '🎯 <b>Bước 4/4:</b> Trong <code>3</code> ô trội ở <code>F₂</code> có đúng <code>1</code> ô thuần chủng <code>AA</code> ⇒ Xác suất cần tìm là <b>1/3</b>!'
  ];

  window.VIZ_REGISTRY['bio_103_mendel1'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Khung Punnett 2x2 đậu Hà Lan Mendel với vòng giao tử và ngoặc xác suất có điều kiện',
      sliderLabel: 'Số cây F₂ gieo trồng thử nghiệm:',
      min: 120, max: 600, step: 120, initVal: 240,
      formatVal: (n) => `${n} cây F₂`,
      stagePreset: (st) => st === 0 ? { val: 240 } : { val: 480 },
      render: (st, nPlants) => {
        const nCell = nPlants / 4;
        const dimAA = st >= 2;
        const cells = [
          { cx: 112, cy: 116, gt: 'AA', dom: true, win: st === 4 },
          { cx: 186, cy: 116, gt: 'Aa', dom: true, win: false },
          { cx: 112, cy: 178, gt: 'Aa', dom: true, win: false },
          { cx: 186, cy: 178, gt: 'aa', dom: false, win: false }
        ];
        const cellIcons = cells.map((c, idx) => {
          const isEx = idx === 3 && dimAA;
          const seedFill = c.dom ? '#eab308' : '#16a34a';
          const petalStroke = c.dom ? '#dc2626' : '#64748b';
          return `
            <g opacity="${isEx ? '0.28' : '1'}">
              ${c.win ? `<circle cx="${c.cx}" cy="${c.cy - 4}" r="22" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="2.4"/>` : ''}
              <circle cx="${c.cx - 12}" cy="${c.cy - 6}" r="10.5" fill="${seedFill}" stroke="${petalStroke}" stroke-width="1.8"/>
              <path d="M${c.cx - 16},${c.cy - 10} A6,6 0 0,1 ${c.cx - 9},${c.cy - 11}" fill="none" stroke="#ffffff" stroke-width="1.3"/>
              <text x="${c.cx + 12}" y="${c.cy - 2}" font-size="11.5" font-weight="900" fill="${c.dom ? '#dc2626' : 'var(--muted)'}" text-anchor="middle">${c.gt}</text>
              <text x="${c.cx}" y="${c.cy + 16}" font-size="8.8" font-weight="750" fill="var(--fg)" text-anchor="middle">${c.dom ? 'Hoa đỏ' : 'Trắng'}</text>
            </g>
            ${isEx ? `<line x1="${c.cx - 28}" y1="${c.cy - 22}" x2="${c.cx + 28}" y2="${c.cy + 20}" stroke="#dc2626" stroke-width="2.2"/><line x1="${c.cx + 28}" y1="${c.cy - 22}" x2="${c.cx - 28}" y2="${c.cy + 20}" stroke="#dc2626" stroke-width="2.2"/>` : ''}
          `;
        }).join('');

        const svg = `
          ${svgTopBar('Khung Punnett 2×2 Đậu Hà Lan F₁ × F₁ (Aa × Aa)', 'A: Đỏ > a: Trắng')}
          <rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <circle cx="112" cy="68" r="12" fill="rgba(2,132,199,0.16)" stroke="#0284c7" stroke-width="1.6"/>
          <text x="112" y="72" font-size="10" font-weight="900" fill="#0284c7" text-anchor="middle">A</text>
          <circle cx="186" cy="68" r="12" fill="rgba(124,58,237,0.16)" stroke="#7c3aed" stroke-width="1.6"/>
          <text x="186" y="72" font-size="10" font-weight="900" fill="#7c3aed" text-anchor="middle">a</text>
          <circle cx="50" cy="116" r="12" fill="rgba(2,132,199,0.16)" stroke="#0284c7" stroke-width="1.6"/>
          <text x="50" y="120" font-size="10" font-weight="900" fill="#0284c7" text-anchor="middle">A</text>
          <circle cx="50" cy="178" r="12" fill="rgba(124,58,237,0.16)" stroke="#7c3aed" stroke-width="1.6"/>
          <text x="50" y="182" font-size="10" font-weight="900" fill="#7c3aed" text-anchor="middle">a</text>

          <line x1="75" y1="86" x2="223" y2="86" stroke="var(--border-bright)" stroke-width="1.6"/>
          <line x1="75" y1="147" x2="223" y2="147" stroke="var(--border-bright)" stroke-width="1.5"/>
          <line x1="75" y1="208" x2="223" y2="208" stroke="var(--border-bright)" stroke-width="1.6"/>
          <line x1="75" y1="86" x2="75" y2="208" stroke="var(--border-bright)" stroke-width="1.6"/>
          <line x1="149" y1="86" x2="149" y2="208" stroke="var(--border-bright)" stroke-width="1.5"/>
          <line x1="223" y1="86" x2="223" y2="208" stroke="var(--border-bright)" stroke-width="1.6"/>
          ${cellIcons}
          ${st >= 3 ? `<path d="M72,83 L226,83 L226,149 L151,149 L151,211 L72,211 Z" fill="none" stroke="#10b981" stroke-width="2.2" stroke-dasharray="5 3"/>` : ''}
          <text x="136" y="227" font-size="9" font-weight="750" fill="var(--muted)" text-anchor="middle">Mỗi ô ~${nCell} cây (trên ${nPlants} cây F₂)</text>

          <rect x="258" y="40" width="248" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="382" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Thu hẹp không gian mẫu có điều kiện</text>
          <rect x="274" y="68" width="216" height="34" rx="6" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="382" y="89" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">Toàn bộ F₂: ${3 * nCell} Đỏ : ${nCell} Trắng (3 : 1)</text>

          ${st >= 2 ? `<rect x="274" y="109" width="216" height="34" rx="6" fill="rgba(220,38,38,0.10)" stroke="#dc2626"/><text x="382" y="130" font-size="9.4" font-weight="800" fill="#dc2626" text-anchor="middle">Loại bỏ ô aa trắng → Còn 3 ô Hoa đỏ!</text>` : `<rect x="274" y="109" width="216" height="34" rx="6" fill="var(--card-alt)" stroke="var(--border)"/><text x="382" y="130" font-size="9.3" font-weight="700" fill="var(--muted)" text-anchor="middle">Cây AA và Aa đều mang kiểu hình trội</text>`}

          ${st >= 3 ? `<rect x="274" y="150" width="216" height="32" rx="6" fill="rgba(2,132,199,0.11)" stroke="#0284c7"/><text x="382" y="170" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Ngoặc xanh: {1 ô AA : 2 ô Aa}</text>` : ''}

          ${st === 4 ? `<rect x="274" y="190" width="216" height="33" rx="7" fill="#10b981"/><text x="382" y="211" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">P(AA | Hoa đỏ) = 1/3 ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Quan sát 4 tổ hợp giao tử của F₂ (3 ô biểu hiện trội và 1 ô biểu hiện lặn)',
            'Bước 1: Toàn bộ đời F₂ phân ly kiểu gen 1/4 AA : 2/4 Aa : 1/4 aa',
            'Bước 2: Điều kiện "chọn 1 cây hoa đỏ" gạch bỏ hoàn toàn ô aa ra khỏi mẫu số',
            'Bước 3: Khung ngoặc xanh giữ lại 3 ô trội gồm 1 ô thuần chủng AA và 2 ô dị hợp Aa',
            'Bước 4: Xác suất cây hoa đỏ F₂ mang kiểu gen thuần chủng AA chính xác bằng 1/3 ★'
          ])}
        `;
        const readout = st < 4
          ? `Trên cỡ mẫu <b>${nPlants} cây F₂</b>: kỳ vọng có <code>${3 * nCell}</code> cây hoa đỏ và <code>${nCell}</code> cây hoa trắng.`
          : `Trong <code>${3 * nCell}</code> cây hoa đỏ có <code>${nCell}</code> cây <code>AA</code> ⇒ xác suất thuần chủng là <b>1/3</b> (tránh bẫy <code>1/4</code>!).`;
        return { svg, readout };
      }
    });
  };

  /* Variant 103-2: Test Cross on Mixed Tomato Seed Lot */
  window.VARIANT_STAGE_CAPTIONS['103-2'] = {
    title: 'Phép Lai Phân Tích Kiểm Định Độ Thuần Chủng Lô Giống Cà Chua Quả Đỏ',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt tỉ lệ cây dị hợp <code>%Aa</code> lẫn trong lô giống quả đỏ để xem cây lai phân tích <code>aa</code> phát hiện tạp nhiễm.',
      '👣 <b>Bước 1/4:</b> Lô cây quả đỏ của đề gồm <code>60% AA</code> và <code>40% Aa</code>; cây quả vàng đem lai phân tích có kiểu gen <code>100% aa</code>.',
      '🔎 <b>Bước 2/4:</b> Cây <code>aa</code> chỉ cho duy nhất giao tử lặn <code>a</code> nên tỉ lệ kiểu hình đời con <code>Fₐ</code> phản ánh đúng tỉ lệ giao tử của lô cây đỏ!',
      '📐 <b>Bước 3/4:</b> Tính bể giao tử của lô cây đỏ: <code>60% AA</code> cho <code>0% a</code>; <code>40% Aa</code> cho một nửa là giao tử <code>a</code>.',
      '🎯 <b>Bước 4/4:</b> Tần số giao tử <code>a</code> bằng <code>40% × 1/2 = 20%</code> ⇒ Đời lai phân tích xuất hiện đúng <b>20% cây quả vàng</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['103-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Khung Punnett lai phân tích lô giống cà chua hỗn hợp AA và Aa với cây quả vàng aa',
      sliderLabel: 'Tỉ lệ cây dị hợp %Aa trong lô quả đỏ:',
      min: 10, max: 80, step: 10, initVal: 50,
      formatVal: (pAa) => `${100 - pAa}% AA + ${pAa}% Aa`,
      stagePreset: (st) => st === 0 ? { val: 50 } : { val: 40 },
      render: (st, pAa) => {
        const pAA = 100 - pAa;
        const qA = pAa / 2;
        const pBigA = 100 - qA;
        const wRed = Math.round((pBigA / 100) * 196);
        const wYel = 196 - wRed;

        const svg = `
          ${svgTopBar('Lai Phân Tích Lô Giống: (AA + Aa) × Quả Vàng (aa)', 'A: Đỏ > a: Vàng')}
          <rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="132" y="56" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Khung giao tử Lô Đỏ × Cây thử aa</text>

          <circle cx="114" cy="78" r="13" fill="rgba(220,38,38,0.16)" stroke="#dc2626" stroke-width="1.6"/>
          <text x="114" y="82" font-size="9.6" font-weight="900" fill="#dc2626" text-anchor="middle">A</text>
          <text x="114" y="102" font-size="8.8" font-weight="800" fill="#dc2626" text-anchor="middle">${pBigA}%</text>

          <circle cx="192" cy="78" r="13" fill="rgba(234,179,8,0.22)" stroke="#d97706" stroke-width="1.6"/>
          <text x="192" y="82" font-size="9.6" font-weight="900" fill="#d97706" text-anchor="middle">a</text>
          <text x="192" y="102" font-size="8.8" font-weight="800" fill="#d97706" text-anchor="middle">${qA}%</text>

          <circle cx="48" cy="148" r="13" fill="rgba(22,163,74,0.16)" stroke="#16a34a" stroke-width="1.6"/>
          <text x="48" y="152" font-size="9.6" font-weight="900" fill="#16a34a" text-anchor="middle">a</text>
          <text x="48" y="173" font-size="8.6" font-weight="800" fill="#16a34a" text-anchor="middle">100%</text>

          <line x1="74" y1="110" x2="232" y2="110" stroke="var(--border-bright)" stroke-width="1.6"/>
          <line x1="74" y1="194" x2="232" y2="194" stroke="var(--border-bright)" stroke-width="1.6"/>
          <line x1="74" y1="110" x2="74" y2="194" stroke="var(--border-bright)" stroke-width="1.6"/>
          <line x1="153" y1="110" x2="153" y2="194" stroke="var(--border-bright)" stroke-width="1.5"/>
          <line x1="232" y1="110" x2="232" y2="194" stroke="var(--border-bright)" stroke-width="1.6"/>

          <circle cx="114" cy="142" r="14" fill="#dc2626" stroke="#991b1b" stroke-width="1.5"/>
          <polygon points="114,125 110,131 118,131" fill="#16a34a"/>
          <path d="M107,138 A7,7 0 0,1 115,134" fill="none" stroke="#ffffff" stroke-width="1.3"/>
          <text x="114" y="172" font-size="9.2" font-weight="800" fill="#dc2626" text-anchor="middle">Aa (${pBigA}%)</text>
          <text x="114" y="186" font-size="8.6" font-weight="700" fill="var(--fg)" text-anchor="middle">Quả đỏ</text>

          <circle cx="192" cy="142" r="14" fill="#eab308" stroke="#ca8a04" stroke-width="1.5"/>
          <polygon points="192,125 188,131 196,131" fill="#16a34a"/>
          <path d="M185,138 A7,7 0 0,1 193,134" fill="none" stroke="#ffffff" stroke-width="1.3"/>
          <text x="192" y="172" font-size="9.2" font-weight="800" fill="#d97706" text-anchor="middle">aa (${qA}%)</text>
          <text x="192" y="186" font-size="8.6" font-weight="700" fill="var(--fg)" text-anchor="middle">Quả vàng</text>

          ${st >= 3 ? `<path d="M156,107 L235,107 L235,197 L156,197 Z" fill="none" stroke="#10b981" stroke-width="2.2" stroke-dasharray="4 2"/>` : ''}
          <text x="132" y="219" font-size="9" font-weight="750" fill="var(--muted)" text-anchor="middle">Lô mẹ: ${pAA}% AA + ${pAa}% Aa</text>

          <rect x="258" y="40" width="248" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="382" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Kết quả phân ly đời lai phân tích Fₐ</text>
          <rect x="284" y="72" width="${wRed}" height="24" rx="4" fill="#dc2626"/>
          <rect x="${284 + wRed}" y="72" width="${Math.max(4, wYel)}" height="24" rx="4" fill="#eab308"/>
          <text x="382" y="114" font-size="9.3" font-weight="800" fill="var(--fg)" text-anchor="middle">${st >= 1 ? 'Lô đề cho: 60% AA + 40% Aa × 100% aa' : 'Thanh tỉ lệ Quả đỏ (Aa) : Quả vàng (aa)'}</text>

          ${st >= 2 ? `<rect x="276" y="124" width="212" height="28" rx="6" fill="var(--card-alt)" stroke="#0284c7"/><text x="382" y="142" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">Tỉ lệ kiểu hình Fₐ = Tỉ lệ giao tử lô đỏ</text>` : ''}
          ${st >= 3 ? `<rect x="276" y="158" width="212" height="28" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="382" y="176" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">Giao tử a = 40% × (1/2) = 20%</text>` : ''}
          ${st === 4 ? `<rect x="276" y="192" width="212" height="32" rx="7" fill="#10b981"/><text x="382" y="212" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">Quả vàng (aa) ở Fₐ = 20% ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt %Aa để thấy phép lai phân tích làm lộ ngay alen lặn a ẩn trong lô giống',
            'Bước 1: Chốt cấu trúc lô cây đỏ đề cho: 60% AA và 40% Aa đem lai với cây vàng 100% aa',
            'Bước 2: Cây aa chỉ góp giao tử a nên %aa ở đời con bằng đúng % giao tử a của lô cây đỏ',
            'Bước 3: Nhóm 60% AA không tạo a; nhóm 40% Aa tạo 40% ÷ 2 = 20% giao tử a',
            'Bước 4: Kết hợp với 100% a từ cây vàng thu được đúng 20% cây con quả vàng ★'
          ])}
        `;
        const readout = st < 4
          ? `Khi lô giống chứa <b>${pAa}% Aa</b>: bể giao tử chung của lô cây đỏ có <code>${pBigA}% A</code> và <code>${qA}% a</code>.`
          : `Với lô giống <code>60% AA + 40% Aa</code>: đời con lai phân tích <code>Fₐ</code> gồm <code>80%</code> quả đỏ và <b>20% quả vàng</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 103-3: Incomplete Dominance Mirabilis jalapa */
  window.VARIANT_STAGE_CAPTIONS['103-3'] = {
    title: 'Trội Không Hoàn Toàn Ở Hoa Phấn (Mirabilis jalapa): Hồng × Hồng (Aa × Aa)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt tổng số cây con thu được để quan sát sự phân ly 3 màu hoa (Đỏ – Hồng – Trắng) của trội không hoàn toàn.',
      '👣 <b>Bước 1/4:</b> Hai cây đem lai đều nở <b>hoa hồng</b> nên kiểu gen bố mẹ bắt buộc là <code>P: Aa × Aa</code>.',
      '🔎 <b>Bước 2/4:</b> Phép lai <code>Aa × Aa</code> tạo tỉ lệ kiểu gen cố định <code>1/4 AA : 2/4 Aa : 1/4 aa</code>.',
      '📐 <b>Bước 3/4:</b> Do trội không hoàn toàn, chỉ riêng kiểu gen dị hợp <code>Aa</code> (chiếm <code>2/4 = 1/2</code>) mới tạo sắc tố trung gian màu hồng.',
      '🎯 <b>Bước 4/4:</b> Trên tổng <code>320</code> cây con, số cây hoa hồng theo lý thuyết là <code>320 × 1/2 =</code> <b>160 cây</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['103-3'] = function (mountEl) {
    function flowerIcon(cx, cy, petalFill, petalStroke, gt, txtFill) {
      const petals = [0, 72, 144, 216, 288].map(deg => {
        const rad = (deg * Math.PI) / 180;
        const px = (cx + 13 * Math.cos(rad)).toFixed(1);
        const py = (cy + 13 * Math.sin(rad)).toFixed(1);
        return `<circle cx="${px}" cy="${py}" r="10.5" fill="${petalFill}" stroke="${petalStroke}" stroke-width="1.3"/>`;
      }).join('');
      return `
        <line x1="${cx}" y1="${cy + 20}" x2="${cx}" y2="${cy + 34}" stroke="#16a34a" stroke-width="2.4" stroke-linecap="round"/>
        ${petals}
        <circle cx="${cx}" cy="${cy}" r="11" fill="${petalFill}" stroke="${petalStroke}" stroke-width="1.4"/>
        <text x="${cx}" y="${cy + 4}" font-size="9.8" font-weight="900" fill="${txtFill}" text-anchor="middle">${gt}</text>
      `;
    }

    createBioLab(mountEl, {
      aria: 'Mô phỏng di truyền trội không hoàn toàn ở cây hoa phấn Mirabilis jalapa',
      sliderLabel: 'Tổng số cây con đời lai N:',
      min: 80, max: 400, step: 40, initVal: 200,
      formatVal: (n) => `N = ${n} cây`,
      stagePreset: (st) => st === 0 ? { val: 200 } : (st === 1 ? { val: 240 } : (st === 2 ? { val: 280 } : { val: 320 })),
      render: (st, totalN) => {
        const nRed = totalN / 4, nPink = totalN / 2, nWhite = totalN / 4;
        const svg = `
          ${svgTopBar('Trội Không Hoàn Toàn: Hoa Hồng (Aa) × Hoa Hồng (Aa)', 'Phân ly 1 : 2 : 1')}
          <rect x="16" y="40" width="488" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <path d="M34,64 L168,64 L168,188 L34,188 Z" fill="rgba(220,38,38,0.10)" stroke="#dc2626" stroke-width="1.5"/>
          ${flowerIcon(101, 98, '#dc2626', '#991b1b', 'AA', '#ffffff')}
          <text x="101" y="152" font-size="9.8" font-weight="800" fill="#dc2626" text-anchor="middle">1/4 Hoa Đỏ</text>
          <text x="101" y="172" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">${nRed} cây (2 liều A)</text>

          <path d="M192,56 L328,56 L328,194 L192,194 Z" fill="${st === 4 ? 'rgba(16,185,129,0.14)' : 'rgba(236,72,153,0.13)'}" stroke="${st === 4 ? '#10b981' : '#db2777'}" stroke-width="${st === 4 ? '2.6' : '1.9'}"/>
          ${flowerIcon(260, 96, '#f472b6', '#be185d', 'Aa', '#ffffff')}
          <text x="260" y="152" font-size="10.2" font-weight="900" fill="#db2777" text-anchor="middle">2/4 Hoa Hồng</text>
          <text x="260" y="174" font-size="9.8" font-weight="800" fill="${st === 4 ? '#059669' : 'var(--fg)'}" text-anchor="middle">${st === 4 ? '160 cây ★' : `${nPink} cây (1 liều A)`}</text>

          <path d="M352,64 L486,64 L486,188 L352,188 Z" fill="var(--card-alt)" stroke="var(--border-bright)" stroke-width="1.5"/>
          ${flowerIcon(419, 98, '#f8fafc', '#64748b', 'aa', '#334155')}
          <text x="419" y="152" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">1/4 Hoa Trắng</text>
          <text x="419" y="172" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">${nWhite} cây (0 liều A)</text>

          <text x="260" y="218" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">${st >= 2 ? 'Mỗi kiểu gen biểu hiện 1 màu riêng: 1 AA (Đỏ) : 2 Aa (Hồng) : 1 aa (Trắng)' : 'Hàm lượng sắc tố cánh hoa tỉ lệ thuận với số alen trội A (0, 1 hoặc 2)'}</text>

          ${svgStageBanner(st, [
            'Bước 0: Kéo cỡ mẫu N để thấy cây hoa hồng dị hợp Aa luôn chiếm đúng một nửa đời con',
            'Bước 1: Cây hoa hồng chỉ có kiểu gen duy nhất Aa nên sơ đồ lai là Aa × Aa',
            'Bước 2: Tỉ lệ kiểu gen 1/4 AA : 2/4 Aa : 1/4 aa tách thẳng thành 3 màu hoa 1 : 2 : 1',
            'Bước 3: Tránh bẫy 3:1 của trội hoàn toàn — ở đây AA là hoa đỏ chứ không phải hoa hồng!',
            'Bước 4: Với N = 320 cây con, số cây hoa hồng Aa là (2/4) × 320 = 160 cây ★'
          ])}
        `;
        const readout = st < 4
          ? `Với tổng số <b>N = ${totalN} cây</b>: phân bố lý thuyết gồm <code>${nRed}</code> đỏ : <code>${nPink}</code> hồng : <code>${nWhite}</code> trắng.`
          : `Trên tổng số <b>320 cây con</b>: thu được <code>80</code> đỏ, <b>160 cây hoa hồng</b> và <code>80</code> trắng.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 103-4: Self-pollination F1 -> F2 (cull aa) -> F3 */
  window.VARIANT_STAGE_CAPTIONS['103-4'] = {
    title: 'Tự Thụ Phấn Qua Hai Thế Hệ Kèm Nhổ Bỏ Cây Thân Thấp (aa) Ở F₂',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chuyển qua các thế hệ trên thanh trượt để quan sát quá trình tự thụ phấn kèm chọn lọc loại bỏ kiểu hình lặn.',
      '👣 <b>Bước 1/4:</b> Từ <code>F₁: 100% Aa</code> tự thụ phấn, đời <code>F₂</code> ban đầu phân ly <code>1/4 AA : 2/4 Aa : 1/4 aa</code>.',
      '🔎 <b>Bước 2/4:</b> Nhổ bỏ toàn bộ <code>1/4 aa</code> (thân thấp) ⇒ Bắt buộc <b>chuẩn hóa lại</b> nhóm thân cao <code>F₂</code> thành <code>1/3 AA : 2/3 Aa</code>!',
      '📐 <b>Bước 3/4:</b> Cho nhóm thân cao <code>F₂</code> tự thụ phấn: <code>1/3 AA</code> không sinh cây thấp; riêng <code>2/3 Aa</code> tự thụ sinh ra <code>1/4</code> con là <code>aa</code>.',
      '🎯 <b>Bước 4/4:</b> Tỉ lệ cây lúa thân thấp (<code>aa</code>) xuất hiện ở thế hệ <code>F₃</code> bằng <code>(2/3) × (1/4) =</code> <b>1/6</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['103-4'] = function (mountEl) {
    function stalk(x, yBase, h, col, culled) {
      return `
        <line x1="${x}" y1="${yBase}" x2="${x}" y2="${yBase - h}" stroke="${col}" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M${x},${yBase - h * 0.5} Q${x - 8},${yBase - h * 0.72} ${x - 11},${yBase - h * 0.65}" fill="none" stroke="${col}" stroke-width="1.5"/>
        <ellipse cx="${x + 2}" cy="${yBase - h - 3}" rx="3.2" ry="5.5" fill="#eab308"/>
        ${culled ? `<line x1="${x - 8}" y1="${yBase - h - 6}" x2="${x + 8}" y2="${yBase}" stroke="#dc2626" stroke-width="2"/><line x1="${x + 8}" y1="${yBase - h - 6}" x2="${x - 8}" y2="${yBase}" stroke="#dc2626" stroke-width="2"/>` : ''}
      `;
    }

    createBioLab(mountEl, {
      aria: 'Sơ đồ tự thụ phấn cây lúa kèm chọn lọc loại bỏ đồng hợp lặn qua các thế hệ F1, F2, F3',
      sliderLabel: 'Thế hệ chọn giống tự thụ phấn:',
      min: 1, max: 3, step: 1, initVal: 1,
      formatVal: (g) => 'Thế hệ F' + g,
      stagePreset: (st) => st === 0 ? { val: 1 } : (st === 1 ? { val: 2 } : { val: 3 }),
      render: (st, gen) => {
        const svg = `
          ${svgTopBar('Chọn Giống Lúa Tự Thụ Phấn & Loại Bỏ aa Ở F₂', 'Đang xem tới F' + gen)}
          <rect x="16" y="40" width="488" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <path d="M28,64 L138,64 L138,188 L28,188 Z" fill="rgba(2,132,199,0.10)" stroke="#0284c7" stroke-width="1.6"/>
          <text x="83" y="82" font-size="9.8" font-weight="900" fill="#0284c7" text-anchor="middle">Thế hệ F₁</text>
          ${stalk(83, 138, 34, '#059669', false)}
          <text x="83" y="158" font-size="10.8" font-weight="900" fill="var(--fg)" text-anchor="middle">100% Aa</text>
          <text x="83" y="176" font-size="8.9" font-weight="700" fill="var(--muted)" text-anchor="middle">100% Thân cao</text>

          <path d="M144,126 L174,126 M168,121 L174,126 L168,131" stroke="var(--fg)" stroke-width="1.8" fill="none"/>

          <path d="M178,56 L334,56 L334,194 L178,194 Z" fill="var(--card-alt)" stroke="#d97706" stroke-width="1.6"/>
          <text x="256" y="74" font-size="9.8" font-weight="900" fill="#d97706" text-anchor="middle">Thế hệ F₂ (Chọn lọc)</text>
          ${stalk(204, 132, 34, '#059669', false)}
          ${stalk(238, 132, 34, '#059669', false)}
          ${stalk(272, 132, 34, '#059669', false)}
          ${stalk(308, 132, 17, '#94a3b8', st >= 2)}
          <text x="256" y="150" font-size="9" font-weight="750" fill="var(--fg)" text-anchor="middle">1 AA : 2 Aa : 1 aa (loại)</text>
          <rect x="190" y="158" width="132" height="28" rx="6" fill="rgba(5,150,105,0.14)" stroke="#059669"/>
          <text x="256" y="176" font-size="9.3" font-weight="900" fill="#059669" text-anchor="middle">${st >= 2 ? 'Giữ: 1/3 AA : 2/3 Aa' : 'Chuẩn hóa nhóm Cao'}</text>

          <path d="M340,126 L370,126 M364,121 L370,126 L364,131" stroke="var(--fg)" stroke-width="1.8" fill="none"/>

          <path d="M374,64 L492,64 L492,188 L374,188 Z" fill="${st === 4 ? 'rgba(16,185,129,0.16)' : 'var(--card-alt)'}" stroke="${st === 4 ? '#10b981' : '#7c3aed'}" stroke-width="${st === 4 ? '2.4' : '1.6'}"/>
          <text x="433" y="82" font-size="9.8" font-weight="900" fill="${st === 4 ? '#059669' : '#7c3aed'}" text-anchor="middle">Thế hệ F₃</text>
          ${stalk(414, 130, 32, '#059669', false)}
          ${stalk(452, 130, 16, '#d97706', false)}
          <text x="433" y="150" font-size="9.1" font-weight="750" fill="var(--fg)" text-anchor="middle">${st >= 3 ? '2/3 Aa × (1/4 aa)' : 'Tự thụ phấn F₂'}</text>
          <text x="433" y="173" font-size="10.8" font-weight="900" fill="${st === 4 ? '#059669' : 'var(--fg)'}" text-anchor="middle">${st === 4 ? 'aa = 1/6 ★' : (gen === 3 && st >= 3 ? '2/3 × 1/4' : 'Đang trổ bông')}</text>

          <text x="260" y="219" font-size="9.3" font-weight="800" fill="var(--fg)" text-anchor="middle">${st >= 2 ? 'Bước bản lề: Bỏ 1/4 aa thì mẫu số còn 3/4 ⇒ Tỉ lệ Aa trong nhóm giữ lại là (2/4) ÷ (3/4) = 2/3!' : 'Alen lặn a vẫn ẩn trong các cây lúa thân cao dị hợp Aa ở F₂'}</text>

          ${svgStageBanner(st, [
            'Bước 0: Theo dõi quy trình chọn lọc giống lúa tự thụ phấn từ F₁ qua F₂ sang F₃',
            'Bước 1: F₁ (100% Aa) tự thụ phấn tạo F₂ gồm 1/4 AA : 2/4 Aa : 1/4 aa',
            'Bước 2: Nhổ bỏ 1/4 aa → chuẩn hóa quần thể thân cao F₂ làm giống thành 1/3 AA : 2/3 Aa',
            'Bước 3: Khi tự thụ phấn, chỉ nhóm 2/3 Aa mới phân tính tạo 1/4 đời con thân thấp aa',
            'Bước 4: Tỉ lệ cây thân thấp xuất hiện ở F₃ là (2/3) × (1/4) = 1/6 ★'
          ])}
        `;
        const readout = st < 4
          ? `Đang khảo sát <b>Thế hệ F${gen}</b>: chú ý chuẩn hóa lại tỉ lệ <code>AA : Aa</code> ngay sau khi loại bỏ cây thân thấp ở <code>F₂</code>.`
          : `Kết quả ở <b>F₃</b>: <code>1/2 AA + 1/3 Aa</code> (<code>5/6</code> thân cao) và <b>1/6 aa</b> (thân thấp).`;
        return { svg, readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 104: KHÍ KHỔNG, THOÁT HƠI NƯỚC & QUANG HỢP – HÔ HẤP (104-1 .. 104-4)
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_104_photosyn'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt số giờ chiếu sáng trong ngày để quan sát độ mở tế bào hạt đậu khí khổng và cán cân khí <code>O₂</code> sáng – tối.',
    '👣 <b>Bước 1/4:</b> Ngoài sáng, cảm biến đo <code>P<sub>thực</sub> = +18 mL O₂/giờ</code> (con số này ĐÃ trừ phần hô hấp diễn ra đồng thời ngoài sáng!).',
    '🔎 <b>Bước 2/4:</b> Trong <code>10 giờ</code> chiếu sáng, bình rong tích lũy ròng <code>ΔV<sub>sáng</sub> = 10 × 18 = +180 mL O₂</code>.',
    '📐 <b>Bước 3/4:</b> Trong <code>14 giờ</code> tối hoàn toàn, quang hợp dừng hẳn, cành rong hô hấp tiêu thụ <code>ΔV<sub>tối</sub> = 14 × 6 = 84 mL O₂</code>.',
    '🎯 <b>Bước 4/4:</b> Cộng cân bằng trọn chu kỳ 24 giờ: <code>180 − 84 =</code> <b>96 mL O₂</b> tích lũy ròng (khớp <code>10×24 − 24×6 = 96 mL</code>)!'
  ];

  window.VIZ_REGISTRY['bio_104_photosyn'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình đóng mở khí khổng và cân bằng trao đổi khí O2 quang hợp hô hấp 24 giờ',
      sliderLabel: 'Số giờ chiếu sáng trong ngày t<sub>sáng</sub> (giờ):',
      min: 4, max: 16, step: 2, initVal: 12,
      formatVal: (h) => `${h}h sáng / ${24 - h}h tối`,
      stagePreset: (st) => st === 0 ? { val: 12 } : { val: 10 },
      render: (st, hLight) => {
        const hDark = 24 - hLight;
        const vLight = hLight * 18;
        const vDark = hDark * 6;
        const poreOpen = Math.max(4, Math.round((hLight / 16) * 18));
        const splitX = 278 + Math.round((hLight / 24) * 206);

        const svg = `
          ${svgTopBar('Khí Khổng & Cán Cân Khí O₂ Rong Hydrilla (25 °C)', 'P(thực)=+18 | R=6 mL/h')}
          <rect x="16" y="40" width="228" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="130" y="56" font-size="9.8" font-weight="800" fill="#059669" text-anchor="middle">Tế bào hạt đậu khí khổng</text>
          <path d="M130,78 C84,78 80,174 130,174 C114,152 114,100 130,78 Z" fill="rgba(16,185,129,0.28)" stroke="#059669" stroke-width="2.4"/>
          <path d="M130,78 C176,78 180,174 130,174 C146,152 146,100 130,78 Z" fill="rgba(16,185,129,0.28)" stroke="#059669" stroke-width="2.4"/>
          <ellipse cx="130" cy="126" rx="${poreOpen}" ry="27" fill="var(--canvas-bg)" stroke="#0284c7" stroke-width="1.6"/>
          <circle cx="104" cy="108" r="4" fill="#059669"/><circle cx="102" cy="138" r="4" fill="#059669"/><circle cx="108" cy="156" r="3.5" fill="#059669"/>
          <circle cx="156" cy="108" r="4" fill="#059669"/><circle cx="158" cy="138" r="4" fill="#059669"/><circle cx="152" cy="156" r="3.5" fill="#059669"/>
          <circle cx="130" cy="86" r="3" fill="#0284c7"/><circle cx="126" cy="70" r="2.5" fill="#0284c7"/><circle cx="136" cy="66" r="2.2" fill="#0284c7"/>
          <text x="130" y="130" font-size="9.1" font-weight="900" fill="#0284c7" text-anchor="middle">O₂↑</text>
          <text x="130" y="198" font-size="9.3" font-weight="800" fill="var(--fg)" text-anchor="middle">P(tổng) = P(thực) + R = 24 mL/h</text>
          <text x="130" y="216" font-size="9" font-weight="700" fill="var(--muted)" text-anchor="middle">Lục lạp nhả O₂ • Ti thể hút O₂</text>

          <rect x="254" y="40" width="252" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="380" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Đồ thị tích lũy O₂ qua 24 giờ</text>
          <line x1="278" y1="142" x2="488" y2="142" stroke="var(--fg)" stroke-width="1.3"/>
          <line x1="278" y1="74" x2="278" y2="196" stroke="var(--muted)" stroke-width="1.2"/>
          <line x1="${splitX}" y1="78" x2="${splitX}" y2="182" stroke="var(--border-bright)" stroke-width="1.1" stroke-dasharray="3 2"/>

          <polygon points="278,86 ${splitX},86 ${splitX},142 278,142" fill="rgba(16,185,129,0.22)" stroke="#059669" stroke-width="1.5"/>
          <text x="${((278 + splitX) / 2).toFixed(1)}" y="117" font-size="9.1" font-weight="800" fill="#059669" text-anchor="middle">+18 mL/h</text>

          <polygon points="${splitX},142 484,142 484,174 ${splitX},174" fill="rgba(220,38,38,0.18)" stroke="#dc2626" stroke-width="1.5"/>
          <text x="${((splitX + 484) / 2).toFixed(1)}" y="162" font-size="9.1" font-weight="800" fill="#dc2626" text-anchor="middle">−6 mL/h</text>

          ${st >= 2 ? `<text x="328" y="79" font-size="9.1" font-weight="800" fill="#059669" text-anchor="middle">Sáng: +${vLight} mL</text>` : ''}
          ${st >= 3 ? `<text x="432" y="189" font-size="9.1" font-weight="800" fill="#dc2626" text-anchor="middle">Tối: −${vDark} mL</text>` : ''}
          ${st === 4 ? `<rect x="284" y="198" width="196" height="26" rx="6" fill="#10b981"/><text x="382" y="215" font-size="10" font-weight="900" fill="#ffffff" text-anchor="middle">Tích lũy 24h = +96 mL O₂ ★</text>` : `<text x="380" y="216" font-size="9.2" font-weight="750" fill="var(--muted)" text-anchor="middle">Trục thời gian: ${hLight}h chiếu sáng + ${hDark}h tối</text>`}

          ${svgStageBanner(st, [
            'Bước 0: Thay đổi số giờ chiếu sáng để thấy diện tích dương (sáng) đối trọng diện tích âm (tối)',
            'Bước 1: Ngoài sáng bình tăng ròng +18 mL/h (đã tự trừ 6 mL/h hô hấp bên trong tế bào!)',
            'Bước 2: Sau 10 giờ chiếu sáng: lượng O₂ tăng thêm ΔV(sáng) = 10 × 18 = +180 mL',
            'Bước 3: Sau 14 giờ tối: chỉ còn hô hấp lấy đi ΔV(tối) = 14 × 6 = −84 mL',
            'Bước 4: Cán cân O₂ tích lũy ròng trọn 24 giờ là 180 − 84 = 96 mL ★'
          ])}
        `;
        const readout = st < 4
          ? `Chế độ <b>${hLight}h sáng / ${hDark}h tối</b>: pha sáng thu ròng <code>+${vLight} mL</code>, pha tối tiêu thụ <code>${vDark} mL O₂</code>.`
          : `Với <code>10h sáng + 14h tối</code>: <code>180 − 84 =</code> <b>96 mL O₂</b> (kiểm chứng: <code>10×24 − 24×6 = 96 mL</code>).`;
        return { svg, readout };
      }
    });
  };

  /* Variant 104-2: Vaseline Leaf Transpiration Experiment (Authentic Leaf Cross-Section) */
  window.VARIANT_STAGE_CAPTIONS['104-2'] = {
    title: 'Thí Nghiệm Bôi Vaseline Hai Mặt Lá & Tách Dòng Thoát Hơi Nước Khí Khổng vs. Cutin',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chuyển chế độ bôi vaseline hoặc kéo thời gian khảo sát để quan sát hơi nước thoát qua mặt trên (chỉ cutin) và mặt dưới (cutin + khí khổng).',
      '👣 <b>Bước 1/4:</b> Lá 2 bôi kín mặt dưới nên chỉ thoát hơi nước qua lớp sáp cutin mặt trên: mất <code>0,08 g = 80 mg</code> sau <code>2 giờ</code>.',
      '🔎 <b>Bước 2/4:</b> Lá 1 bôi kín mặt trên nên thoát hơi nước qua toàn bộ mặt dưới (gồm cả khí khổng lẫn cutin mặt dưới): mất <code>0,72 g = 720 mg</code>.',
      '📐 <b>Bước 3/4:</b> Trừ phần thoát qua lớp cutin mặt dưới (<code>80 mg</code>) được lượng nước thoát riêng qua khí khổng: <code>720 − 80 = 640 mg</code>.',
      '🎯 <b>Bước 4/4:</b> Chuẩn hóa trên diện tích <code>20 cm²</code> và <code>2 giờ</code>: <code>640 ÷ (20 × 2) =</code> <b>16 mg/(cm²·giờ)</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['104-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Giải phẫu thiết diện ngang lá cây gồm tầng cutin mô giậu mô xốp khí khổng và lớp bôi vaseline',
      modes: ['Đối chứng (0 bôi)', 'Lá 1 (Bôi mặt trên)', 'Lá 2 (Bôi mặt dưới)'],
      initMode: 0,
      sliderLabel: 'Thời gian treo lá thoáng gió t (giờ):',
      min: 1, max: 4, step: 1, initVal: 1,
      formatVal: (t) => `t = ${t} giờ (S = 20 cm²)`,
      stagePreset: (st) => st === 0 ? { val: 1, mode: 0 } : (st === 1 ? { val: 2, mode: 2 } : { val: 2, mode: 1 }),
      render: (st, tHr, mode) => {
        const topBlocked = mode === 1;
        const botBlocked = mode === 2;
        const topLoss = topBlocked ? 0 : 40 * tHr;
        const botLoss = botBlocked ? 0 : 360 * tHr;
        const totLoss = topLoss + botLoss;

        const palisade = [48, 72, 96, 120, 144, 168, 192, 216].map(cx =>
          `<ellipse cx="${cx}" cy="113" rx="9.5" ry="14" fill="rgba(16,185,129,0.28)" stroke="#059669" stroke-width="1.3"/>` +
          `<circle cx="${cx - 3}" cy="108" r="2.2" fill="#047857"/><circle cx="${cx + 3}" cy="118" r="2.2" fill="#047857"/>`
        ).join('');

        const spongy = [[56, 140], [88, 144], [128, 138], [164, 144], [206, 139]].map(([sx, sy]) =>
          `<circle cx="${sx}" cy="${sy}" r="8" fill="rgba(16,185,129,0.18)" stroke="#059669" stroke-width="1.2"/>`
        ).join('');

        const svg = `
          ${svgTopBar('Giải Phẫu Thiết Diện Lá & Lớp Bôi Vaseline', 'Diện tích 1 mặt S = 20 cm²')}
          <rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="134" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Vi phẫu phiến lá (Khí khổng ở mặt dưới)</text>

          ${topBlocked
            ? `<path d="M36,78 L230,78 L230,86 L36,86 Z" fill="#d97706"/><text x="134" y="72" font-size="8.9" font-weight="800" fill="#d97706" text-anchor="middle">Vaseline khóa kín tầng cutin trên</text>`
            : `<path d="M76,82 L76,65 M72,69 L76,65 L80,69 M190,82 L190,65 M186,69 L190,65 L194,69" stroke="#0284c7" stroke-width="1.6" fill="none"/><text x="134" y="72" font-size="8.9" font-weight="750" fill="#0284c7" text-anchor="middle">Cutin trên (${topLoss} mg)</text>`}

          <path d="M36,86 Q85,83 134,86 Q183,89 230,86" fill="none" stroke="#eab308" stroke-width="2.6"/>
          <path d="M36,88 L230,88 L230,98 L36,98 Z" fill="rgba(5,150,105,0.22)" stroke="#059669" stroke-width="1.2"/>
          ${palisade}
          ${spongy}
          <path d="M36,154 L84,154 L84,164 L36,164 Z M108,154 L158,154 L158,164 L108,164 Z M182,154 L230,154 L230,164 L182,164 Z" fill="rgba(5,150,105,0.24)" stroke="#059669" stroke-width="1.2"/>
          <ellipse cx="89" cy="159" rx="4.5" ry="6" fill="#10b981" stroke="#047857" stroke-width="1.4"/>
          <ellipse cx="103" cy="159" rx="4.5" ry="6" fill="#10b981" stroke="#047857" stroke-width="1.4"/>
          <ellipse cx="163" cy="159" rx="4.5" ry="6" fill="#10b981" stroke="#047857" stroke-width="1.4"/>
          <ellipse cx="177" cy="159" rx="4.5" ry="6" fill="#10b981" stroke="#047857" stroke-width="1.4"/>

          ${botBlocked
            ? `<path d="M36,166 L230,166 L230,174 L36,174 Z" fill="#d97706"/><text x="134" y="192" font-size="8.9" font-weight="800" fill="#d97706" text-anchor="middle">Vaseline bít kín khí khổng dưới</text>`
            : `<path d="M96,152 L96,186 M91,180 L96,186 L101,180 M170,152 L170,186 M165,180 L170,186 L175,180" stroke="#0284c7" stroke-width="2.2" fill="none"/><text x="134" y="203" font-size="9" font-weight="800" fill="#0284c7" text-anchor="middle">Khí khổng + Cutin dưới (${botLoss} mg)</text>`}
          <text x="134" y="223" font-size="8.8" font-weight="700" fill="var(--muted)" text-anchor="middle">Sáp cutin • Mô giậu • Mô xốp • Tế bào bảo vệ</text>

          <rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="384" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Bóc tách hai con đường (t = 2 giờ)</text>
          <rect x="278" y="68" width="212" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="384" y="88" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'Lá 2 (chỉ Cutin trên): 0,08 g = 80 mg' : 'Tổng nước hao hụt mẫu này: ' + totLoss + ' mg'}</text>

          ${st >= 2 ? `<rect x="278" y="107" width="212" height="32" rx="6" fill="var(--card-alt)" stroke="#059669"/><text x="384" y="127" font-size="9.3" font-weight="800" fill="#059669" text-anchor="middle">Lá 1 (Mặt dưới): 0,72 g = 720 mg</text>` : ''}
          ${st >= 3 ? `<rect x="278" y="146" width="212" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="384" y="166" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">Riêng khí khổng: 720 − 80 = 640 mg</text>` : ''}
          ${st === 4 ? `<rect x="278" y="186" width="212" height="35" rx="7" fill="#10b981"/><text x="384" y="208" font-size="10" font-weight="900" fill="#ffffff" text-anchor="middle">640 ÷ (20×2) = 16 mg/(cm²·giờ) ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Bấm đổi 3 chế độ bôi Vaseline để thấy mặt nào bị bôi thì mặt đối diện thoát hơi nước',
            'Bước 1: Lá 2 khóa mặt dưới → đo riêng lớp cutin 1 mặt trong 2 giờ là 0,08 g = 80 mg',
            'Bước 2: Lá 1 khóa mặt trên → tổng thoát hơi nước mặt dưới trong 2 giờ là 0,72 g = 720 mg',
            'Bước 3: Trừ 80 mg cutin mặt dưới → lượng nước qua riêng khí khổng là 640 mg',
            'Bước 4: Chia cho 20 cm² × 2 giờ chốt tốc độ qua khí khổng = 16 mg/(cm²·giờ) ★'
          ])}
        `;
        const readout = st < 4
          ? `Sau <b>${tHr} giờ</b> ở chế độ đang chọn: tổng khối lượng nước giảm là <code>${totLoss} mg</code> (<code>${(totLoss / 1000).toFixed(2)} g</code>).`
          : `Tốc độ thoát hơi nước riêng qua khí khổng đạt <b>16 mg/(cm²·giờ)</b> (gấp <code>8</code> lần qua tầng cutin <code>2 mg/(cm²·giờ)</code>).`;
        return { svg, readout };
      }
    });
  };

  /* Variant 104-3: CO2 Fixation to Glucose Stoichiometry */
  window.VARIANT_STAGE_CAPTIONS['104-3'] = {
    title: 'Buồng Vi Khí Hậu Quang Hợp: Bảo Toàn Cacbon Từ 6 CO₂ Thành C₆H₁₂O₆',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt thời gian chiếu sáng buồng kính để theo dõi lượng <code>CO₂</code> cây cà chua hấp thụ ròng (<code>2,64 g/giờ</code>).',
      '👣 <b>Bước 1/4:</b> Sau <code>10 giờ</code> chiếu sáng, tổng khối lượng <code>CO₂</code> hấp thụ ròng là <code>2,64 × 10 = 26,4 g</code>.',
      '🔎 <b>Bước 2/4:</b> Đổi sang số mol với <code>M(CO₂) = 44 g/mol</code>: cây đã cố định ròng <code>n(CO₂) = 26,4 ÷ 44 = 0,60 mol</code>.',
      '📐 <b>Bước 3/4:</b> Theo phương trình <code>6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂</code>, cần <code>6 mol CO₂</code> để ghép đủ <code>1 mol</code> đường <code>C₆H₁₂O₆</code>.',
      '🎯 <b>Bước 4/4:</b> Số mol glucozơ là <code>0,60 ÷ 6 = 0,10 mol</code> ⇒ Khối lượng tích lũy <code>0,10 × 180 =</code> <b>18 g glucozơ</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['104-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô phỏng lục lạp grana thylakoid và chu trình Calvin cố định CO2 thành vòng hexose glucozơ',
      sliderLabel: 'Thời gian chiếu sáng nhà kính t (giờ):',
      min: 2, max: 12, step: 2, initVal: 6,
      formatVal: (t) => `t = ${t} giờ`,
      stagePreset: (st) => st === 0 ? { val: 6 } : { val: 10 },
      render: (st, tHr) => {
        const mCO2 = 2.64 * tHr;
        const nCO2 = mCO2 / 44;

        const svg = `
          ${svgTopBar('Chu Trình Calvin Lục Lạp: 6 CO₂ (44) → 1 C₆H₁₂O₆ (180)', 'Hấp thụ 2,64 g CO₂/h')}
          <rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <ellipse cx="132" cy="132" rx="94" ry="56" fill="rgba(16,185,129,0.14)" stroke="#059669" stroke-width="2.5"/>
          <ellipse cx="132" cy="132" rx="87" ry="50" fill="none" stroke="#10b981" stroke-width="1.1"/>
          <ellipse cx="76" cy="122" rx="13" ry="4.5" fill="#059669"/><ellipse cx="76" cy="131" rx="13" ry="4.5" fill="#059669"/><ellipse cx="76" cy="140" rx="13" ry="4.5" fill="#059669"/>
          <ellipse cx="192" cy="124" rx="11" ry="4" fill="#059669"/><ellipse cx="192" cy="132" rx="11" ry="4" fill="#059669"/><ellipse cx="192" cy="140" rx="11" ry="4" fill="#059669"/>
          <line x1="89" y1="131" x2="110" y2="131" stroke="#059669" stroke-width="1.4"/>
          <line x1="166" y1="132" x2="181" y2="132" stroke="#059669" stroke-width="1.4"/>
          <circle cx="138" cy="132" r="28" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="4 2"/>
          <polygon points="166,130 162,138 170,138" fill="#059669"/>
          <text x="138" y="129" font-size="9.2" font-weight="900" fill="#059669" text-anchor="middle">Calvin</text>
          <text x="138" y="142" font-size="9" font-weight="800" fill="#059669" text-anchor="middle">(RuBisCO)</text>
          <text x="64" y="64" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">6 CO₂ vào</text>
          <path d="M84,68 L114,98 M108,97 L114,98 L113,92" stroke="#0284c7" stroke-width="2" fill="none"/>
          <polygon points="198,196 208,202 208,214 198,220 188,214 188,202" fill="rgba(217,119,6,0.20)" stroke="#d97706" stroke-width="1.8"/>
          <circle cx="204" cy="199" r="2.8" fill="#dc2626"/>
          <path d="M158,158 L184,196 M178,194 L184,196 L183,189" stroke="#d97706" stroke-width="2" fill="none"/>
          <text x="122" y="213" font-size="9.2" font-weight="800" fill="#d97706" text-anchor="middle">Vòng C₆H₁₂O₆ ra</text>

          <rect x="258" y="40" width="248" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="382" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Bảo toàn nguyên tố Cacbon (10 giờ)</text>
          <rect x="274" y="68" width="216" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="382" y="88" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'm(CO₂) = 2,64 × 10 = 26,4 g' : `Sau ${tHr}h: hấp thụ ${mCO2.toFixed(2)} g CO₂`}</text>

          ${st >= 2 ? `<rect x="274" y="107" width="216" height="32" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="382" y="127" font-size="9.4" font-weight="800" fill="#7c3aed" text-anchor="middle">n(CO₂) = 26,4 ÷ 44 = 0,60 mol</text>` : ''}
          ${st >= 3 ? `<rect x="274" y="146" width="216" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="382" y="166" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">n(C₆H₁₂O₆) = 0,60 ÷ 6 = 0,10 mol</text>` : ''}
          ${st === 4 ? `<rect x="274" y="186" width="216" height="35" rx="7" fill="#10b981"/><text x="382" y="208" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">m(C₆H₁₂O₆) = 0,10 × 180 = 18 g ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo thời gian chiếu sáng t để theo dõi dòng CO₂ đi vào lục lạp cố định thành đường',
            'Bước 1: Tổng khối lượng CO₂ cây hấp thụ ròng trong 10 giờ là 2,64 × 10 = 26,4 g',
            'Bước 2: Chia cho M(CO₂) = 44 g/mol được số mol CO₂ cố định là 0,60 mol',
            'Bước 3: Sáu phân tử CO₂ (1C) mới ghép thành 1 phân tử glucozơ (6C) ⇒ n = 0,10 mol',
            'Bước 4: Nhân với M(C₆H₁₂O₆) = 180 g/mol chốt khối lượng glucozơ = 18 g ★'
          ])}
        `;
        const readout = st < 4
          ? `Sau <b>${tHr} giờ</b> chiếu sáng: cây hấp thụ ròng <code>${mCO2.toFixed(2)} g CO₂</code> (tương đương <code>${nCO2.toFixed(2)} mol CO₂</code>).`
          : `Sau <b>10 giờ</b>: <code>0,60 mol CO₂ → 0,10 mol C₆H₁₂O₆</code> ⇒ tích lũy ròng <b>18 g glucozơ</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 104-4: Light Compensation Point Distance Inverse-Square Law */
  window.VARIANT_STAGE_CAPTIONS['104-4'] = {
    title: 'Thí Nghiệm Đèn LED Chiếu Rong Elodea: Định Luật Nghịch Đảo Bình Phương & Điểm Bù',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt dịch chuyển bóng đèn LED xa/gần bình rong <code>d (cm)</code> để quan sát tốc độ sủi bọt khí ròng <code>P<sub>thực</sub></code>.',
      '👣 <b>Bước 1/4:</b> Tại <code>d₁ = 20 cm</code>, <code>P<sub>thực</sub> = 15</code> và hô hấp <code>R = 5</code> ⇒ Khôi phục quang hợp tổng <code>P<sub>tổng</sub>(20) = 15 + 5 = 20</code>!',
      '🔎 <b>Bước 2/4:</b> Tại điểm bù ánh sáng <code>d₀</code>, trao đổi khí ròng bằng <code>0</code> nghĩa là <code>P<sub>tổng</sub>(d₀) = R = 5</code>.',
      '📐 <b>Bước 3/4:</b> Để <code>P<sub>tổng</sub></code> giảm từ <code>20</code> xuống <code>5</code> (giảm <code>4</code> lần), theo <code>I = k/d²</code> khoảng cách phải tăng <code>√4 = 2</code> lần!',
      '🎯 <b>Bước 4/4:</b> Lùi đèn tới khoảng cách <b>d₀ = 2 × 20 = 40 cm</b> thì cành rong đạt đúng điểm bù ánh sáng (<code>P<sub>thực</sub> = 0</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['104-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Thí nghiệm khoảng cách đèn LED và điểm bù ánh sáng ở cành rong Elodea',
      sliderLabel: 'Khoảng cách từ đèn LED đến bình rong d (cm):',
      min: 15, max: 55, step: 5, initVal: 25,
      formatVal: (d) => `d = ${d} cm`,
      stagePreset: (st) => st === 0 ? { val: 25 } : (st === 1 ? { val: 20 } : (st === 4 ? { val: 40 } : { val: 30 })),
      render: (st, dCm) => {
        const pGross = 8000 / (dCm * dCm);
        const pNet = pGross - 5;
        const lampX = 64 + Math.round(((dCm - 15) / 40) * 144);

        const curvePts = [];
        const gx = (d) => 282 + ((d - 15) / 40) * 198;
        const gy = (pn) => 174 - (pn / 32) * 84;
        for (let d = 16; d <= 55; d += 2) {
          const pn = 8000 / (d * d) - 5;
          curvePts.push(`${gx(d).toFixed(1)},${gy(pn).toFixed(1)}`);
        }

        const svg = `
          ${svgTopBar('Ống Rong Elodea & Nguồn Sáng Điểm (I = k / d²)', 'Hô hấp R = 5 đv/phút')}
          <rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <path d="M30,72 L30,162 A13,10 0 0,0 56,162 L56,72" fill="rgba(2,132,199,0.18)" stroke="#0284c7" stroke-width="1.8"/>
          <path d="M31,82 Q43,86 55,82" fill="none" stroke="#0284c7" stroke-width="1.3"/>
          <path d="M43,160 C38,136 48,116 43,92" stroke="#059669" stroke-width="2.6" fill="none"/>
          <ellipse cx="38" cy="138" rx="5" ry="2.2" fill="#059669"/><ellipse cx="48" cy="122" rx="5" ry="2.2" fill="#059669"/><ellipse cx="38" cy="106" rx="5" ry="2.2" fill="#059669"/>
          ${pNet > 0 ? `<circle cx="44" cy="86" r="2.2" fill="#0284c7"/><circle cx="40" cy="77" r="2" fill="#0284c7"/>` : ''}
          <polygon points="56,120 ${lampX - 13},106 ${lampX - 13},142 56,128" fill="rgba(245,158,11,0.14)"/>
          <circle cx="${lampX}" cy="124" r="13" fill="#f59e0b" stroke="#d97706" stroke-width="2"/>
          <text x="${lampX}" y="128" font-size="8.8" font-weight="900" fill="#ffffff" text-anchor="middle">LED</text>
          <line x1="56" y1="124" x2="${lampX - 14}" y2="124" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 3"/>
          <line x1="43" y1="178" x2="216" y2="178" stroke="var(--muted)" stroke-width="1.2"/>
          <line x1="43" y1="174" x2="43" y2="182" stroke="var(--muted)" stroke-width="1.2"/>
          <line x1="${lampX}" y1="174" x2="${lampX}" y2="182" stroke="#d97706" stroke-width="1.5"/>
          <text x="132" y="198" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">Khoảng cách d = ${dCm} cm</text>
          <text x="132" y="218" font-size="9.1" font-weight="750" fill="${pNet >= 0 ? '#059669' : '#dc2626'}" text-anchor="middle">P(tổng) = ${pGross.toFixed(1)} | P(thực) = ${pNet >= 0 ? '+' : ''}${pNet.toFixed(1)}</text>

          <rect x="258" y="40" width="248" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="382" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Đường cong P(thực) = 8000/d² − 5</text>
          <line x1="282" y1="74" x2="282" y2="198" stroke="var(--muted)" stroke-width="1.2"/>
          <line x1="278" y1="174" x2="488" y2="174" stroke="var(--fg)" stroke-width="1.3"/>
          <text x="275" y="177" font-size="8.8" font-weight="700" fill="var(--muted)" text-anchor="end">0</text>
          <polyline points="${curvePts.join(' ')}" fill="none" stroke="#0284c7" stroke-width="2.3"/>
          <circle cx="${gx(dCm).toFixed(1)}" cy="${gy(pNet).toFixed(1)}" r="4.8" fill="#7c3aed" stroke="#ffffff" stroke-width="1.3"/>

          ${st >= 1 ? `<circle cx="${gx(20).toFixed(1)}" cy="${gy(15).toFixed(1)}" r="4.5" fill="#0284c7"/><text x="${(gx(20) + 8).toFixed(1)}" y="${(gy(15) + 4).toFixed(1)}" font-size="8.9" font-weight="800" fill="#0284c7">d₁=20 (P tổng=20)</text>` : ''}
          ${st >= 2 ? `<line x1="282" y1="158" x2="484" y2="158" stroke="#059669" stroke-width="1" stroke-dasharray="3 3"/>` : ''}
          ${st >= 3 ? `<text x="396" y="112" font-size="9.1" font-weight="800" fill="#d97706" text-anchor="middle">(d₀ ÷ 20)² = 20 ÷ 5 = 4</text>` : ''}
          ${st === 4 ? `<circle cx="${gx(40).toFixed(1)}" cy="174" r="6" fill="#10b981" stroke="#ffffff" stroke-width="1.6"/><rect x="330" y="196" width="142" height="24" rx="6" fill="#10b981"/><text x="401" y="212" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Điểm bù d₀ = 40 cm ★</text>` : `<text x="384" y="218" font-size="9.1" font-weight="750" fill="var(--muted)" text-anchor="middle">Khoảng cách đèn d (15 cm → 55 cm)</text>`}

          ${svgStageBanner(st, [
            'Bước 0: Kéo đèn LED ra xa để thấy tốc độ bọt khí O₂ giảm theo bình phương khoảng cách',
            'Bước 1: Tại d₁ = 20 cm có P(thực) = 15 và R = 5 ⇒ Quang hợp tổng P(tổng) tại 20 cm = 20',
            'Bước 2: Tại điểm bù ánh sáng d₀ thì P(thực) = 0 ⇒ Quang hợp tổng P(tổng) tại d₀ = R = 5',
            'Bước 3: Áp dụng P(tổng) ∝ 1/d²: tỉ số (d₀ / 20)² = 20 / 5 = 4 ⇒ d₀ / 20 = 2',
            'Bước 4: Chốt khoảng cách điểm bù ánh sáng d₀ = 40 cm ★'
          ])}
        `;
        const readout = st < 4
          ? `Ở khoảng cách <b>d = ${dCm} cm</b>: <code>P<sub>tổng</sub> = ${pGross.toFixed(1)}</code>, trừ hô hấp <code>R = 5</code> còn <code>P<sub>thực</sub> = ${pNet.toFixed(1)}</code> đv/phút.`
          : `Tại <b>d₀ = 40 cm</b> (xa gấp đôi <code>20 cm</code>): cường độ sáng giảm <code>4</code> lần làm <code>P<sub>tổng</sub> = 5 = R ⇒ P<sub>thực</sub> = 0</code>.`;
        return { svg, readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 105: CHU KỲ TIM, LƯU LƯỢNG TIM & TRAO ĐỔI KHÍ PHẾ NANG (105-1 .. 105-4)
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_105_circul'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt thời điểm <code>t</code> dọc chu kỳ tim <code>0,8 giây</code> để quan sát 3 pha hoạt động của tâm nhĩ và tâm thất.',
    '👣 <b>Bước 1/4:</b> Pha 1 (<code>0,0 → 0,1 s</code>): Tâm nhĩ co đẩy máu xuống thất — lưu ý lúc này <b>cơ tâm thất đang dãn</b> để nhận máu!',
    '🔎 <b>Bước 2/4:</b> Pha 2 (<code>0,1 → 0,4 s</code>): Tâm thất co trong đúng <code>0,3 giây</code> bơm máu vào động mạch chủ và động mạch phổi.',
    '📐 <b>Bước 3/4:</b> Pha 3 (<code>0,4 → 0,8 s</code>): Pha dãn chung <code>0,4 giây</code>. Tổng thời gian tâm thất nghỉ trong mỗi chu kỳ là <code>0,1 + 0,4 = 0,5 giây</code>!',
    '🎯 <b>Bước 4/4:</b> Tỉ lệ tâm thất nghỉ là <code>0,5 ÷ 0,8 = 5/8</code> ⇒ Trong <code>24 giờ</code> tâm thất được nghỉ ngơi đúng <b>15 giờ</b>!'
  ];

  window.VIZ_REGISTRY['bio_105_circul'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Vòng tròn động học chu kỳ tim 3 pha 0,8 giây và băng thời gian co dãn tâm thất',
      sliderLabel: 'Thời điểm trong 1 chu kỳ tim t (giây):',
      min: 0.05, max: 0.75, step: 0.05, initVal: 0.20,
      formatVal: (t) => `t = ${t.toFixed(2)} s / 0,80 s`,
      stagePreset: (st) => st === 0 ? { val: 0.20 } : (st === 1 ? { val: 0.05 } : (st === 2 ? { val: 0.25 } : { val: 0.60 })),
      render: (st, tSec) => {
        const phase = tSec <= 0.10 ? 1 : (tSec <= 0.40 ? 2 : 3);
        const phaseName = phase === 1 ? 'Pha 1: Nhĩ co (0,1 s)' : (phase === 2 ? 'Pha 2: Thất co (0,3 s)' : 'Pha 3: Dãn chung (0,4 s)');
        const ang = (tSec / 0.80) * 2 * Math.PI - Math.PI / 2;
        const px = (128 + 56 * Math.cos(ang)).toFixed(1);
        const py = (134 + 56 * Math.sin(ang)).toFixed(1);

        const ticks = [0, 1, 2, 3, 4, 5, 6, 7].map(i => {
          const a = (i / 8) * 2 * Math.PI - Math.PI / 2;
          return `<line x1="${(128 + 46 * Math.cos(a)).toFixed(1)}" y1="${(134 + 46 * Math.sin(a)).toFixed(1)}" x2="${(128 + 65 * Math.cos(a)).toFixed(1)}" y2="${(134 + 65 * Math.sin(a)).toFixed(1)}" stroke="var(--card)" stroke-width="1.4"/>`;
        }).join('');

        const svg = `
          ${svgTopBar('Chu Kỳ Tim Chuẩn (75 nhịp/phút ⇒ T = 0,8 s)', phaseName)}
          <rect x="16" y="40" width="224" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="128" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Vòng 3 pha (0,1s + 0,3s + 0,4s)</text>
          <circle cx="128" cy="134" r="56" fill="none" stroke="var(--border)" stroke-width="14"/>
          <path d="M128,78 A56,56 0 0,1 167.6,94.4" fill="none" stroke="#0284c7" stroke-width="14"/>
          <path d="M167.6,94.4 A56,56 0 0,1 128,190" fill="none" stroke="#dc2626" stroke-width="14"/>
          <path d="M128,190 A56,56 0 1,1 128,78" fill="none" stroke="#10b981" stroke-width="14"/>
          ${ticks}
          <path d="M128,148 C114,136 108,125 114,117 C119,111 126,114 128,120 C130,114 137,111 142,117 C148,125 142,136 128,148 Z" fill="${phase === 2 ? 'rgba(220,38,38,0.35)' : 'rgba(16,185,129,0.25)'}" stroke="${phase === 2 ? '#dc2626' : '#059669'}" stroke-width="1.6"/>
          <circle cx="${px}" cy="${py}" r="6" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
          <text x="128" y="106" font-size="9" font-weight="900" fill="var(--fg)" text-anchor="middle">T = 0,8 s</text>
          <text x="128" y="164" font-size="8.9" font-weight="800" fill="${phase === 2 ? '#dc2626' : '#059669'}" text-anchor="middle">${phase === 2 ? 'Thất CO' : 'Thất NGHỈ'}</text>
          <text x="128" y="218" font-size="8.9" font-weight="750" fill="var(--muted)" text-anchor="middle">Lam: Nhĩ co • Đỏ: Thất co • Lục: Dãn</text>

          <rect x="250" y="40" width="256" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="378" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Băng trạng thái Tâm thất (0 → 0,8 s)</text>

          <rect x="270" y="76" width="27" height="32" rx="4" fill="rgba(16,185,129,0.22)" stroke="#059669" stroke-width="1.5"/>
          <rect x="299" y="76" width="81" height="32" rx="4" fill="rgba(220,38,38,0.22)" stroke="#dc2626" stroke-width="1.5"/>
          <rect x="382" y="76" width="108" height="32" rx="4" fill="rgba(16,185,129,0.22)" stroke="#059669" stroke-width="1.5"/>
          <text x="283.5" y="96" font-size="8.8" font-weight="800" fill="#059669" text-anchor="middle">0,1</text>
          <text x="339.5" y="96" font-size="9.2" font-weight="800" fill="#dc2626" text-anchor="middle">Co 0,3 s</text>
          <text x="436" y="96" font-size="9.2" font-weight="800" fill="#059669" text-anchor="middle">Dãn 0,4 s</text>

          ${st >= 1 ? `<text x="378" y="128" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">Khi nhĩ co (0,1 s), tâm thất vẫn đang DÃN!</text>` : `<text x="378" y="128" font-size="9.1" font-weight="700" fill="var(--muted)" text-anchor="middle">Kéo kim đồng hồ để kiểm tra từng pha</text>`}
          ${st >= 2 && st < 3 ? `<rect x="270" y="142" width="220" height="32" rx="6" fill="rgba(220,38,38,0.11)" stroke="#dc2626"/><text x="380" y="162" font-size="9.3" font-weight="800" fill="#dc2626" text-anchor="middle">Tâm thất chỉ co làm việc đúng 0,3 s / chu kỳ</text>` : ''}
          ${st >= 3 ? `<rect x="270" y="142" width="220" height="32" rx="6" fill="rgba(5,150,105,0.12)" stroke="#059669"/><text x="380" y="162" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">Thất nghỉ = 0,1 + 0,4 = 0,5 s / 0,8 s (5/8)</text>` : ''}
          ${st === 4 ? `<rect x="270" y="184" width="220" height="35" rx="7" fill="#10b981"/><text x="380" y="206" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">Trong 24h: (5/8) × 24 = 15 giờ ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo kim thời gian t để theo dõi luân phiên co – dãn của tâm nhĩ và tâm thất',
            'Bước 1: Pha nhĩ co 0,1 s: van nhĩ–thất mở, cơ tâm thất hoàn toàn ở trạng thái dãn nghỉ',
            'Bước 2: Pha thất co 0,3 s: khoảng thời gian duy nhất trong chu kỳ cơ tâm thất làm việc',
            'Bước 3: Cộng pha nhĩ co (0,1 s) và pha dãn chung (0,4 s) → tâm thất nghỉ 0,5 s mỗi chu kỳ',
            'Bước 4: Quy đổi ra 1 ngày đêm: (0,5 ÷ 0,8) × 24 giờ = 15 giờ nghỉ ngơi ★'
          ])}
        `;
        const readout = st < 4
          ? `Thời điểm <b>t = ${tSec.toFixed(2)} s</b>: đang ở <b>${phaseName}</b>.`
          : `Mỗi chu kỳ <code>0,8 s</code> tâm thất chỉ co <code>0,3 s</code> và nghỉ <code>0,5 s</code> ⇒ trong <code>24 giờ</code> tâm thất nghỉ <b>15 giờ</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 105-2: Left Ventricle Cross-Section (EDV=140 mL vs ESV=50 mL, Vs=90 mL) */
  window.VARIANT_STAGE_CAPTIONS['105-2'] = {
    title: 'Giải Phẫu Buồng Tâm Thất Trái (EDV – ESV) & Lưu Lượng Tim Q = f × Vs',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt nhịp tim <code>f</code> từ lúc nghỉ lên mức chạy bền để quan sát buồng thất trái bơm máu qua van động mạch chủ.',
      '👣 <b>Bước 1/4:</b> Cuối tâm trương buồng thất trái nạp đầy <code>EDV = 140 mL</code>; cuối tâm thu co bóp còn sót lại <code>ESV = 50 mL</code>.',
      '🔎 <b>Bước 2/4:</b> Thể tích máu tống qua van động mạch chủ mỗi nhát bóp (thể tích tâm thu) là <code>V<sub>s</sub> = EDV − ESV = 140 − 50 = 90 mL</code>.',
      '📐 <b>Bước 3/4:</b> Nhân với tần số tim của vận động viên <code>f = 150 nhịp/phút</code>: <code>Q = 150 × 90 = 13 500 mL/phút</code>.',
      '🎯 <b>Bước 4/4:</b> Đổi sang đơn vị lít/phút (<code>÷ 1000</code>) chốt lưu lượng tim <b>Q = 13,5 L/phút</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['105-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Thiết diện giải phẫu buồng tâm thất trái cuối tâm trương EDV 140 mL và cuối tâm thu ESV 50 mL tống máu qua động mạch chủ',
      sliderLabel: 'Tần số nhịp tim vận động viên f (nhịp/phút):',
      min: 70, max: 170, step: 10, initVal: 90,
      formatVal: (f) => `f = ${f} nhịp/phút`,
      stagePreset: (st) => st === 0 ? { val: 90 } : (st === 1 ? { val: 100 } : (st === 2 ? { val: 120 } : (st === 3 ? { val: 140 } : { val: 150 }))),
      render: (st, fHr) => {
        const vs = 90;
        const qL = (fHr * vs) / 1000;

        const svg = `
          ${svgTopBar('Thiết Diện Thất Trái: EDV (140) → ESV (50 mL)', 'Q = f × (EDV − ESV)')}
          <rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="134" y="56" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Tâm trương (Nạp) vs. Tâm thu (Tống)</text>

          <path d="M40,94 C34,142 50,188 76,192 C102,188 116,142 110,94 Z" fill="rgba(220,38,38,0.14)" stroke="#be123c" stroke-width="3.5"/>
          <path d="M47,98 C43,138 55,178 76,181 C97,178 107,138 103,98 Z" fill="rgba(220,38,38,0.34)" stroke="#dc2626" stroke-width="1.4"/>
          <line x1="56" y1="96" x2="64" y2="112" stroke="#0284c7" stroke-width="2.2"/>
          <line x1="78" y1="96" x2="72" y2="112" stroke="#0284c7" stroke-width="2.2"/>
          <path d="M67,72 L67,104 M63,98 L67,104 L71,98" stroke="#0284c7" stroke-width="2" fill="none"/>
          <line x1="86" y1="95" x2="102" y2="95" stroke="#991b1b" stroke-width="2.4"/>
          <text x="76" y="140" font-size="9.4" font-weight="900" fill="var(--fg)" text-anchor="middle">EDV</text>
          <text x="76" y="154" font-size="9.1" font-weight="800" fill="#dc2626" text-anchor="middle">140 mL</text>
          <text x="76" y="212" font-size="8.9" font-weight="750" fill="var(--muted)" text-anchor="middle">Tâm trương</text>

          <path d="M120,136 L144,136 M138,131 L144,136 L138,141" stroke="#059669" stroke-width="2.2" fill="none"/>

          <path d="M196,94 L196,74 C196,64 222,64 226,76" fill="none" stroke="#dc2626" stroke-width="7" opacity="0.25"/>
          <path d="M156,102 C152,144 164,184 188,188 C212,184 224,144 218,102 Z" fill="rgba(220,38,38,0.16)" stroke="#be123c" stroke-width="5.5"/>
          <path d="M169,124 C167,150 175,172 188,175 C201,172 208,150 205,124 Z" fill="rgba(220,38,38,0.34)" stroke="#dc2626" stroke-width="1.4"/>
          <line x1="164" y1="102" x2="186" y2="102" stroke="#0284c7" stroke-width="2.4"/>
          <line x1="192" y1="102" x2="190" y2="88" stroke="#059669" stroke-width="2"/>
          <line x1="208" y1="102" x2="210" y2="88" stroke="#059669" stroke-width="2"/>
          <path d="M198,118 L198,74 C198,66 216,66 224,74" stroke="#059669" stroke-width="2.4" fill="none"/>
          <polygon points="227,77 219,75 224,69" fill="#059669"/>
          <text x="186" y="70" font-size="8.9" font-weight="900" fill="#059669" text-anchor="end">${st >= 2 ? 'Vs=90' : 'ĐM chủ'}</text>
          <text x="188" y="148" font-size="9.1" font-weight="900" fill="var(--fg)" text-anchor="middle">ESV</text>
          <text x="188" y="161" font-size="8.9" font-weight="800" fill="#dc2626" text-anchor="middle">50 mL</text>
          <text x="188" y="212" font-size="8.9" font-weight="750" fill="var(--muted)" text-anchor="middle">Tâm thu</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Lưu lượng tim Q theo nhịp tim f</text>
          <rect x="276" y="70" width="214" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="383" y="90" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 2 ? 'Vs = 140 − 50 = 90 mL / nhịp' : (st === 1 ? 'EDV = 140 mL  |  ESV = 50 mL' : 'Đang thử nhịp f = ' + fHr + ' nhịp/phút')}</text>

          ${st >= 3 ? `<rect x="276" y="110" width="214" height="34" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="383" y="131" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">Q = 150 × 90 = 13 500 mL/phút</text>` : `<rect x="276" y="110" width="214" height="34" rx="6" fill="var(--card-alt)" stroke="var(--border)"/><text x="383" y="131" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">${st < 2 ? 'Van ĐM chủ mở tống Vs mỗi nhát bóp' : `Với f=${fHr} → Q = ${qL.toFixed(1)} L/phút`}</text>`}

          ${st === 4 ? `<rect x="276" y="158" width="214" height="36" rx="7" fill="#10b981"/><text x="383" y="181" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">Q = 13,5 L/phút ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Thay đổi tần số tim f để quan sát công suất bơm máu qua van động mạch chủ',
            'Bước 1: Đọc hai thể tích siêu âm tim: đầy cuối tâm trương EDV = 140 mL, cặn ESV = 50 mL',
            'Bước 2: Lượng máu tống ra động mạch chủ mỗi nhát bóp là Vs = 140 − 50 = 90 mL',
            'Bước 3: Nhân với tần số tim f = 150 nhịp/phút thu được 13 500 mL/phút',
            'Bước 4: Đổi 13 500 mL sang lít chốt lưu lượng tim Q = 13,5 L/phút ★'
          ])}
        `;
        const readout = st < 4
          ? `Ở nhịp tim thử <b>f = ${fHr} nhịp/phút</b> (với <code>EDV = 140 mL, ESV = 50 mL</code>): lưu lượng bơm đạt <code>${qL.toFixed(2)} L/phút</code>.`
          : `Tại <b>f = 150 nhịp/phút</b> và <code>Vs = 90 mL</code>: lưu lượng tim đạt chính xác <b>Q = 13,5 L/phút</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 105-3: Trachea-Bronchi Anatomical Dead Space V_D=150 mL vs Alveolar Acinus V_A */
  window.VARIANT_STAGE_CAPTIONS['105-3'] = {
    title: 'Cây Khí – Phế Quản (Khoảng Chết V_D = 150 mL) & Chùm Túi Phế Nang Trao Đổi Khí',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt thể tích khí lưu thông mỗi nhịp thở <code>V<sub>T</sub></code> để xem phần khí kẹt ở cây phế quản và phần vào tới chùm phế nang.',
      '👣 <b>Bước 1/4:</b> Mỗi lần hít vào <code>V<sub>T</sub> = 500 mL</code>, luôn có <code>V<sub>D</sub> = 150 mL</code> nằm lại ở mũi – khí quản – phế quản (khoảng chết giải phẫu).',
      '🔎 <b>Bước 2/4:</b> Thể tích không khí tươi thực sự vào tới phế nang trong <b>mỗi nhịp thở</b> là <code>500 − 150 = 350 mL</code>.',
      '📐 <b>Bước 3/4:</b> Với tần số hô hấp <code>16 nhịp/phút</code>, tổng khí tươi vào phế nang mỗi phút là <code>16 × 350 = 5600 mL/phút</code>.',
      '🎯 <b>Bước 4/4:</b> Đổi sang lít/phút chốt lưu lượng thông khí phế nang hữu hiệu bằng <b>5,6 L/phút</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['105-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Giải phẫu khí quản phế quản khoảng chết 150 mL và chùm phế nang trao đổi khí',
      sliderLabel: 'Thể tích khí lưu thông mỗi nhịp V<sub>T</sub> (mL):',
      min: 250, max: 650, step: 50, initVal: 400,
      formatVal: (vt) => `V<sub>T</sub> = ${vt} mL (f = 16 nhịp/phút)`,
      stagePreset: (st) => st === 0 ? { val: 400 } : { val: 500 },
      render: (st, vt) => {
        const vd = 150;
        const vaPer = vt - vd;
        const vaMin = (16 * vaPer) / 1000;
        const sc = 0.85 + (vaPer / 500) * 0.30;
        const rMain = (17 * sc).toFixed(1);
        const rSub = (13 * sc).toFixed(1);

        const rings = [64, 73, 82, 91, 100].map(y =>
          `<line x1="120" y1="${y}" x2="140" y2="${y}" stroke="#d97706" stroke-width="2.2" stroke-linecap="round"/>`
        ).join('');

        const svg = `
          ${svgTopBar('Khí – Phế Quản (V_D = 150 mL) & Chùm Phế Nang', 'f(hh) = 16 nhịp/phút')}
          <rect x="16" y="40" width="230" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <path d="M118,54 L118,104 L86,132 L96,140 L128,114 L164,140 L174,132 L142,104 L142,54 Z" fill="rgba(217,119,6,0.22)" stroke="#d97706" stroke-width="1.8"/>
          ${rings}
          <text x="192" y="82" font-size="8.9" font-weight="800" fill="#d97706" text-anchor="middle">Khoảng chết</text>
          <text x="192" y="95" font-size="8.9" font-weight="900" fill="#d97706" text-anchor="middle">V(D) = 150 mL</text>

          <circle cx="72" cy="154" r="${rSub}" fill="rgba(2,132,199,0.20)" stroke="#0284c7" stroke-width="1.6"/>
          <circle cx="94" cy="156" r="${rSub}" fill="rgba(2,132,199,0.20)" stroke="#0284c7" stroke-width="1.6"/>
          <circle cx="82" cy="172" r="${rMain}" fill="rgba(2,132,199,0.24)" stroke="#0284c7" stroke-width="1.8"/>

          <circle cx="166" cy="156" r="${rSub}" fill="rgba(2,132,199,0.20)" stroke="#0284c7" stroke-width="1.6"/>
          <circle cx="188" cy="154" r="${rSub}" fill="rgba(2,132,199,0.20)" stroke="#0284c7" stroke-width="1.6"/>
          <circle cx="178" cy="172" r="${rMain}" fill="rgba(2,132,199,0.24)" stroke="#0284c7" stroke-width="1.8"/>

          <path d="M56,184 Q82,198 108,184" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 2"/>
          <path d="M152,184 Q178,198 204,184" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 2"/>
          <text x="130" y="210" font-size="9.3" font-weight="900" fill="#0284c7" text-anchor="middle">Chùm phế nang: +${vaPer} mL tươi</text>
          <text x="130" y="226" font-size="8.8" font-weight="700" fill="var(--muted)" text-anchor="middle">Sụn khí quản • Phế quản • Mao mạch</text>

          <rect x="256" y="40" width="250" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="381" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Phân tích thông khí trong 1 phút</text>
          <rect x="272" y="68" width="218" height="32" rx="6" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="381" y="88" font-size="9.3" font-weight="800" fill="var(--fg)" text-anchor="middle">${st >= 1 ? 'V(T) = 500 mL  |  Khoảng chết V(D) = 150 mL' : `Mỗi nhịp hít V(T) = ${vt} mL, kẹt V(D) = 150 mL`}</text>

          ${st >= 2 ? `<rect x="272" y="107" width="218" height="32" rx="6" fill="rgba(2,132,199,0.11)" stroke="#0284c7"/><text x="381" y="127" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">Khí tươi / nhịp = 500 − 150 = 350 mL</text>` : ''}
          ${st >= 3 ? `<rect x="272" y="146" width="218" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="381" y="166" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">16 nhịp/phút × 350 mL = 5600 mL/phút</text>` : ''}
          ${st === 4 ? `<rect x="272" y="186" width="218" height="35" rx="7" fill="#10b981"/><text x="381" y="208" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">Thông khí phế nang = 5,6 L/phút ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo V(T) để thấy thở càng sâu thì tỷ trọng khí tươi vượt qua khoảng chết càng cao',
            'Bước 1: Ghi nhận V(T) = 500 mL/nhịp và thể tích khoảng chết giải phẫu V(D) = 150 mL/nhịp',
            'Bước 2: Trừ khoảng chết ở TỪNG nhịp thở: 500 − 150 = 350 mL khí tươi tới phế nang',
            'Bước 3: Nhân với tần số 16 nhịp/phút được 5600 mL/phút (khác tổng thông khí 8000 mL!)',
            'Bước 4: Đổi sang lít/phút chốt lưu lượng thông khí phế nang = 5,6 L/phút ★'
          ])}
        `;
        const readout = st < 4
          ? `Khi hít <b>V<sub>T</sub> = ${vt} mL/nhịp</b> (tần số <code>16 nhịp/phút</code>): thông khí phế nang đạt <code>${vaMin.toFixed(2)} L/phút</code>.`
          : `Với <code>V<sub>T</sub> = 500 mL, V<sub>D</sub> = 150 mL, f = 16 nhịp/phút</code>: thông khí phế nang bằng <b>5,6 L/phút</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 105-4: Fick Principle Cardiac Output */
  window.VARIANT_STAGE_CAPTIONS['105-4'] = {
    title: 'Nguyên Lý Bảo Toàn Ôxi Của Fick Đo Lưu Lượng Tim Qua Mao Mạch Phổi',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt lưu lượng máu thử nghiệm <code>Q</code> chảy qua mao mạch phế nang để đối chiếu lượng <code>O₂</code> máu nhận thêm mỗi phút.',
      '👣 <b>Bước 1/4:</b> Máu tĩnh mạch trộn vào phổi có <code>C<sub>v</sub> = 150 mL O₂/L</code>; máu động mạch rời phổi có <code>C<sub>a</sub> = 200 mL O₂/L</code>.',
      '🔎 <b>Bước 2/4:</b> Mỗi <code>1 lít</code> máu chảy qua phổi nhận thêm đúng <code>ΔC = 200 − 150 = 50 mL O₂</code>.',
      '📐 <b>Bước 3/4:</b> Toàn cơ thể hấp thụ qua phổi <code>V̇(O₂) = 250 mL O₂/phút</code> ⇒ Phương trình bảo toàn Fick: <code>50 × Q = 250</code>.',
      '🎯 <b>Bước 4/4:</b> Giải phương trình thu được lưu lượng tim <b>Q = 250 ÷ 50 = 5 L/phút</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['105-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Sơ đồ nguyên lý Fick trao đổi khí O2 tại mao mạch phế nang đo lưu lượng tim',
      sliderLabel: 'Lưu lượng máu qua phổi thử nghiệm Q (L/phút):',
      min: 3, max: 8, step: 0.5, initVal: 4,
      formatVal: (q) => `Q = ${q.toFixed(1)} L/phút`,
      stagePreset: (st) => st === 0 ? { val: 4.0 } : (st === 1 ? { val: 3.5 } : (st === 2 ? { val: 4.5 } : (st === 3 ? { val: 5.5 } : { val: 5.0 }))),
      render: (st, qTry) => {
        const o2Picked = qTry * 50;
        const svg = `
          ${svgTopBar('Nguyên Lý Fick Tại Mao Mạch Phế Nang', 'V̇(O₂) = 250 mL/phút')}
          <rect x="16" y="40" width="242" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <line x1="129" y1="50" x2="129" y2="66" stroke="#0284c7" stroke-width="2"/>
          <line x1="145" y1="50" x2="145" y2="66" stroke="#0284c7" stroke-width="2"/>
          <circle cx="116" cy="92" r="24" fill="rgba(2,132,199,0.13)" stroke="#0284c7" stroke-width="1.7"/>
          <circle cx="158" cy="92" r="24" fill="rgba(2,132,199,0.13)" stroke="#0284c7" stroke-width="1.7"/>
          <circle cx="137" cy="96" r="28" fill="rgba(2,132,199,0.18)" stroke="#0284c7" stroke-width="2"/>
          <text x="137" y="92" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Phế nang</text>
          <text x="137" y="106" font-size="9" font-weight="800" fill="#059669" text-anchor="middle">+250 mL O₂/p</text>
          <path d="M122,126 L122,150 M118,145 L122,150 L126,145" stroke="#059669" stroke-width="2" fill="none"/>
          <path d="M152,126 L152,150 M148,145 L152,150 L156,145" stroke="#059669" stroke-width="2" fill="none"/>

          <path d="M28,154 Q137,160 246,154" fill="none" stroke="var(--border-bright)" stroke-width="2"/>
          <path d="M28,186 Q137,192 246,186" fill="none" stroke="var(--border-bright)" stroke-width="2"/>
          <ellipse cx="52" cy="171" rx="8" ry="5" fill="#7c3aed"/>
          <ellipse cx="92" cy="173" rx="8" ry="5" fill="#9333ea"/>
          <ellipse cx="137" cy="174" rx="8" ry="5" fill="#be185d"/>
          <ellipse cx="182" cy="173" rx="8" ry="5" fill="#dc2626"/>
          <ellipse cx="222" cy="171" rx="8" ry="5" fill="#ef4444"/>
          <text x="64" y="203" font-size="8.9" font-weight="800" fill="#7c3aed" text-anchor="middle">Cv = 150 mL/L</text>
          <text x="208" y="203" font-size="8.9" font-weight="800" fill="#dc2626" text-anchor="middle">Ca = 200 mL/L</text>
          <text x="137" y="222" font-size="8.9" font-weight="750" fill="var(--muted)" text-anchor="middle">Hồng cầu nạp O₂ dọc mao mạch phổi</text>

          <rect x="268" y="40" width="238" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="387" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Cân bằng dòng O₂ theo Fick</text>
          <rect x="282" y="70" width="210" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="387" y="90" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 2 ? 'ΔC = 200 − 150 = 50 mL O₂ / 1 L máu' : (st === 1 ? 'Cv = 150 mL/L → Ca = 200 mL/L' : `Thử Q=${qTry.toFixed(1)} L/p → nhận ${o2Picked.toFixed(0)} mL/p`)}</text>

          ${st >= 3 ? `<rect x="282" y="112" width="210" height="34" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="387" y="133" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">Q = V̇(O₂) ÷ ΔC = 250 ÷ 50</text>` : ''}
          ${st === 4 ? `<rect x="282" y="160" width="210" height="36" rx="7" fill="#10b981"/><text x="387" y="183" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">Lưu lượng tim Q = 5 L/phút ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo thử lưu lượng máu Q để xem lượng O₂ máu lấy đi mỗi phút khớp 250 mL khi nào',
            'Bước 1: Đọc nồng độ O₂ đầu vào Cv = 150 mL/L (không phải 0!) và đầu ra Ca = 200 mL/L',
            'Bước 2: Mỗi 1 lít máu đi qua mao mạch phổi nạp thêm ΔC = 200 − 150 = 50 mL O₂',
            'Bước 3: Áp dụng bảo toàn khối lượng Fick: Q × 50 mL/L = 250 mL/phút',
            'Bước 4: Chốt lưu lượng tim lúc nghỉ ngơi Q = 250 ÷ 50 = 5 L/phút ★'
          ])}
        `;
        const readout = st < 4
          ? `Nếu lưu lượng máu là <b>Q = ${qTry.toFixed(1)} L/phút</b>: dòng máu nhận thêm <code>${o2Picked.toFixed(0)} mL O₂/phút</code> (mục tiêu thực tế: <code>250 mL/phút</code>).`
          : `Bảo toàn dòng ôxi khớp <code>250 mL/phút</code> tại đúng <b>Q = 5 L/phút</b>.`;
        return { svg, readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 106: LƯỚI THỨC ĂN & KHUẾCH ĐẠI ĐỘC TỐ SINH HỌC (106-1 .. 106-4)
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_106_foodweb'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt hệ số khuếch đại <code>k</code> qua mỗi mắt xích để thấy mật độ chấm đỏ <code>CH₃Hg⁺</code> cô đặc ngược chiều tháp sinh khối.',
    '👣 <b>Bước 1/4:</b> Xác định <code>4</code> bậc dinh dưỡng: TV phù du (<code>0,004 ppm</code>) → ĐV phù du → Cá trích nhỏ → Chim bói cá.',
    '🔎 <b>Bước 2/4:</b> Chuỗi gồm <code>4</code> bậc dinh dưỡng chỉ có <code>4 − 1 = 3</code> bước truyền khuếch đại (tránh bẫy mũ 4!).',
    '📐 <b>Bước 3/4:</b> Với <code>k = 15</code>: ĐV phù du = <code>0,06 ppm</code> → Cá trích nhỏ = <code>0,90 ppm</code> → nhân tiếp <code>15</code> lên Chim bói cá.',
    '🎯 <b>Bước 4/4:</b> Nồng độ metyl thủy ngân trong mô Chim bói cá đạt <code>0,004 × 15³ =</code> <b>13,5 ppm</b>!'
  ];

  window.VIZ_REGISTRY['bio_106_foodweb'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Tháp hình thang khuếch đại sinh học độc tố metyl thủy ngân qua 4 bậc dinh dưỡng thủy sinh',
      sliderLabel: 'Hệ số khuếch đại độc tố mỗi bậc k:',
      min: 5, max: 20, step: 5, initVal: 10,
      formatVal: (k) => `k = ${k} lần / bậc`,
      stagePreset: (st) => st === 0 ? { val: 10 } : { val: 15 },
      render: (st, kVal) => {
        const c1 = 0.004;
        const c2 = c1 * kVal;
        const c3 = c2 * kVal;
        const c4 = c3 * kVal;

        const hgDots = [
          [52, 198], [212, 198],
          [66, 160], [80, 164], [184, 164], [198, 160],
          [82, 122], [92, 126], [87, 117], [172, 122], [182, 126], [177, 117],
          [106, 78], [112, 85], [116, 76], [148, 76], [152, 85], [158, 78]
        ].map(([dx, dy]) => `<circle cx="${dx}" cy="${dy}" r="2.5" fill="#dc2626"/>`).join('');

        const svg = `
          ${svgTopBar('Tháp Khuếch Đại Thủy Ngân CH₃Hg⁺ (4 Bậc Thủy Sinh)', 'C₁ = 0,004 ppm')}
          <rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="132" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Sinh khối giảm • Mật độ Hg đỏ tăng</text>

          <polygon points="30,210 234,210 212,176 52,176" fill="rgba(5,150,105,0.16)" stroke="#059669" stroke-width="1.8"/>
          <text x="132" y="198" font-size="9.1" font-weight="800" fill="#059669" text-anchor="middle">1. TV phù du</text>

          <polygon points="54,172 210,172 188,138 76,138" fill="rgba(2,132,199,0.16)" stroke="#0284c7" stroke-width="1.8"/>
          <text x="132" y="160" font-size="9.1" font-weight="800" fill="#0284c7" text-anchor="middle">2. ĐV phù du</text>

          <polygon points="78,134 186,134 166,100 98,100" fill="rgba(217,119,6,0.16)" stroke="#d97706" stroke-width="1.8"/>
          <text x="132" y="122" font-size="9.1" font-weight="800" fill="#d97706" text-anchor="middle">3. Cá trích</text>

          <polygon points="100,96 164,96 150,64 114,64" fill="${st === 4 ? 'rgba(16,185,129,0.24)' : 'rgba(220,38,38,0.18)'}" stroke="${st === 4 ? '#10b981' : '#dc2626'}" stroke-width="2"/>
          <text x="132" y="85" font-size="8.9" font-weight="900" fill="${st === 4 ? '#059669' : '#dc2626'}" text-anchor="middle">4. Bói cá</text>

          ${hgDots}
          <text x="132" y="227" font-size="8.9" font-weight="750" fill="var(--muted)" text-anchor="middle">4 bậc dinh dưỡng ⇒ đúng 3 bước nhân k</text>

          <rect x="258" y="40" width="248" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="382" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Nồng độ CH₃Hg⁺ tích lũy từng bậc</text>
          <rect x="274" y="68" width="216" height="28" rx="5" fill="var(--card-alt)" stroke="#059669"/>
          <text x="382" y="86" font-size="9.2" font-weight="800" fill="#059669" text-anchor="middle">Bậc 1 (TV phù du): C₁ = 0,004 ppm</text>

          <rect x="274" y="102" width="216" height="28" rx="5" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="382" y="120" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 2 ? `Bước 1 (×${kVal}): C₂ = ${c2.toFixed(2)} ppm` : `ĐV phù du nhân hệ số k = ${kVal}`}</text>

          <rect x="274" y="136" width="216" height="28" rx="5" fill="var(--card-alt)" stroke="#d97706"/>
          <text x="382" y="154" font-size="9.2" font-weight="800" fill="#d97706" text-anchor="middle">${st >= 3 ? `Bước 2 (×${kVal}): C₃ = ${c3.toFixed(2)} ppm` : 'Cá trích nhỏ tích lũy độc tố bậc 3'}</text>

          <rect x="274" y="172" width="216" height="36" rx="7" fill="${st === 4 ? '#10b981' : 'var(--card-alt)'}" stroke="${st === 4 ? '#10b981' : '#dc2626'}" stroke-width="1.8"/>
          <text x="382" y="194" font-size="10" font-weight="900" fill="${st === 4 ? '#ffffff' : '#dc2626'}" text-anchor="middle">${st === 4 ? 'Chim bói cá C₄ = 13,5 ppm ★' : (st >= 3 ? 'Bước 3: C₄ = 0,004 × 15³' : `Với k=${kVal}: C₄ = ${c4.toFixed(1)} ppm`)}</text>

          ${svgStageBanner(st, [
            'Bước 0: Kéo hệ số k để thấy độc tố kỵ nước tăng theo cấp số nhân qua các mắt xích',
            'Bước 1: Ghi nhận mốc gốc ở Sinh vật sản xuất (TV phù du): C₁ = 0,004 ppm',
            'Bước 2: Đếm số mũi tên chuyển bậc: 4 loài nối tiếp chỉ có 4 − 1 = 3 bước nhân k!',
            'Bước 3: Với k = 15: C₂ = 0,06 ppm → C₃ = 0,90 ppm → C₄ = 0,90 × 15',
            'Bước 4: Nồng độ độc tố ở Chim bói cá đạt 13,5 ppm (cao gấp 3375 lần TV phù du!) ★'
          ])}
        `;
        const readout = st < 4
          ? `Thử hệ số khuếch đại <b>k = ${kVal}</b>: qua <code>3</code> bước chuyển bậc, độc tố ở bậc 4 gấp <code>${kVal * kVal * kVal}</code> lần bậc 1.`
          : `Với <b>k = 15</b> qua <code>3</code> bước chuyển: <code>0,004 × 15³ =</code> <b>13,5 ppm</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 106-2: Counting Food Chains in Grassland Food Web DAG */
  window.VARIANT_STAGE_CAPTIONS['106-2'] = {
    title: 'Đồ Thị Lưới Thức Ăn Đồng Cỏ 8 Loài & Quy Hoạch Động Đếm Chuỗi Thức Ăn',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt duyệt từng chuỗi thức ăn đơn lẻ từ gốc <code>Cỏ</code> tới loài tiêu thụ đỉnh <code>Đại bàng</code>.',
      '👣 <b>Bước 1/4:</b> Tách 3 nhánh rời nhau xuất phát từ <code>Cỏ</code>: qua <code>Châu chấu</code>, qua <code>Chuột đồng</code> và qua <code>Thỏ</code>.',
      '🔎 <b>Bước 2/4:</b> Nhánh <code>Châu chấu</code> rẽ qua <code>Ếch → Rắn → Đại bàng</code> (1 chuỗi) và <code>Chim sẻ → (Rắn / thẳng) → Đại bàng</code> (2 chuỗi) = <code>3</code> chuỗi.',
      '📐 <b>Bước 3/4:</b> Nhánh <code>Chuột đồng</code> đi thẳng hoặc qua <code>Rắn</code> tới <code>Đại bàng</code> = <code>2</code> chuỗi; nhánh <code>Thỏ → Đại bàng</code> = <code>1</code> chuỗi.',
      '🎯 <b>Bước 4/4:</b> Cộng tổng 3 nhánh rời nhau (<code>3 + 2 + 1</code>) chốt lưới thức ăn có đúng <b>6 chuỗi thức ăn hoàn chỉnh</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['106-2'] = function (mountEl) {
    const chains = [
      ['co', 'cc', 'ech', 'ran', 'db'],
      ['co', 'cc', 'cs', 'ran', 'db'],
      ['co', 'cc', 'cs', 'db'],
      ['co', 'ch', 'ran', 'db'],
      ['co', 'ch', 'db'],
      ['co', 'tho', 'db']
    ];
    const nodes = {
      co: { x: 56, y: 138, lbl: 'Cỏ' },
      cc: { x: 156, y: 74, lbl: 'Châu chấu' },
      ch: { x: 156, y: 138, lbl: 'Chuột' },
      tho: { x: 156, y: 202, lbl: 'Thỏ' },
      ech: { x: 274, y: 58, lbl: 'Ếch' },
      cs: { x: 274, y: 108, lbl: 'Chim sẻ' },
      ran: { x: 378, y: 96, lbl: 'Rắn' },
      db: { x: 462, y: 146, lbl: 'Đại bàng' }
    };
    const edges = [
      ['co', 'cc'], ['co', 'ch'], ['co', 'tho'],
      ['cc', 'ech'], ['cc', 'cs'], ['ech', 'ran'],
      ['cs', 'ran'], ['cs', 'db'], ['ch', 'ran'],
      ['ch', 'db'], ['tho', 'db'], ['ran', 'db']
    ];

    createBioLab(mountEl, {
      aria: 'Sơ đồ lưới thức ăn đồng cỏ 8 loài từ Cỏ đến Đại bàng',
      sliderLabel: 'Soi từng lộ trình truyền năng lượng:',
      min: 1, max: 5, step: 1, initVal: 1,
      formatVal: (idx, _m, st) => st === 4 ? 'Đã gom đủ tất cả lộ trình' : 'Lộ trình mẫu #' + idx,
      stagePreset: (st) => ({ val: Math.min(5, st + 1) }),
      render: (st, cIdx) => {
        const activeChain = chains[(st === 4 ? 5 : cIdx - 1) % chains.length];
        const isEdgeActive = (u, v) => {
          for (let i = 0; i < activeChain.length - 1; i++) {
            if (activeChain[i] === u && activeChain[i + 1] === v) return true;
          }
          return false;
        };

        const edgeHtml = edges.map(([u, v]) => {
          const act = isEdgeActive(u, v);
          const x1 = nodes[u].x + 30, y1 = nodes[u].y;
          const x2 = nodes[v].x - 32, y2 = nodes[v].y;
          const mx = ((x1 + x2) / 2).toFixed(1), my = ((y1 + y2) / 2).toFixed(1);
          return `
            <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${act ? '#10b981' : 'var(--border-bright)'}" stroke-width="${act ? '2.6' : '1.4'}"/>
            <circle cx="${mx}" cy="${my}" r="${act ? '2.6' : '1.7'}" fill="${act ? '#10b981' : '#0284c7'}"/>
          `;
        }).join('');

        const nodeHtml = Object.keys(nodes).map(k => {
          const nd = nodes[k];
          const act = activeChain.indexOf(k) !== -1;
          const dpBadge = st >= 3 ? ({ co: '', cc: '(3)', ch: '(2)', tho: '(1)', ech: '(1)', cs: '(2)', ran: '(1)', db: st === 4 ? '★6' : '' }[k] || '') : '';
          return `
            <rect x="${nd.x - 32}" y="${nd.y - 13}" width="64" height="26" rx="7" fill="${act ? 'rgba(16,185,129,0.18)' : 'var(--card-alt)'}" stroke="${act ? '#10b981' : '#0284c7'}" stroke-width="${act ? '2.2' : '1.3'}"/>
            <text x="${nd.x}" y="${nd.y + 4}" font-size="9" font-weight="800" fill="var(--fg)" text-anchor="middle">${nd.lbl}${dpBadge ? ' ' + dpBadge : ''}</text>
          `;
        }).join('');

        const svg = `
          ${svgTopBar('Đồ Thị Lưới Thức Ăn Đồng Cỏ (Cỏ → ... → Đại Bàng)', st === 4 ? 'Tổng = 6 chuỗi ★' : 'Lộ trình #' + cIdx)}
          <rect x="16" y="40" width="488" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          ${edgeHtml}
          ${nodeHtml}
          ${st === 4 ? `<rect x="336" y="196" width="156" height="28" rx="6" fill="#10b981"/><text x="414" y="214" font-size="10" font-weight="900" fill="#ffffff" text-anchor="middle">Tổng = 6 chuỗi ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt để tô sáng từng lộ trình truyền năng lượng từ Cỏ lên Đại bàng',
            'Bước 1: Phân hoạch thành 3 nhánh rời nhau theo loài ăn cỏ: Châu chấu, Chuột đồng, Thỏ',
            'Bước 2: Nhánh Châu chấu có 1 đường qua Ếch + 2 đường qua Chim sẻ = 3 chuỗi thức ăn',
            'Bước 3: Nhánh Chuột đồng có 2 đường (qua Rắn / trực tiếp); nhánh Thỏ có 1 đường trực tiếp',
            'Bước 4: Cộng tổng quy hoạch động 3 + 2 + 1 = 6 chuỗi thức ăn hoàn chỉnh ★'
          ])}
        `;
        const chainStr = activeChain.map(k => nodes[k].lbl).join(' → ');
        const readout = st < 4
          ? `Đang tô sáng lộ trình: <b>${chainStr}</b> (bậc dinh dưỡng của Đại bàng ở nhánh này là <b>cấp ${activeChain.length}</b>).`
          : `Lưới thức ăn có chính xác <b>6 chuỗi thức ăn hoàn chỉnh</b> dẫn từ <code>Cỏ</code> tới đỉnh <code>Đại bàng</code>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 106-3: Omnivorous Tilapia Dual-Pathway Biomass Cost */
  window.VARIANT_STAGE_CAPTIONS['106-3'] = {
    title: 'Chi Phí Sinh Khối Tảo Lục Nuôi Cá Rô Phi Ăn Tạp (Hiệu Suất 10% Mỗi Bậc)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt tỷ trọng khẩu phần cá ăn trực tiếp từ <code>Tảo lục (%)</code> để thấy sự chênh lệch tiêu tốn tài nguyên sơ cấp.',
      '👣 <b>Bước 1/4:</b> Để đàn cá tăng <code>10 kg</code> theo đề bài: <code>60%</code> (<code>6 kg</code>) đến từ ăn Tảo lục trực tiếp và <code>40%</code> (<code>4 kg</code>) đến từ ăn Giáp xác.',
      '🔎 <b>Bước 2/4:</b> Nhánh ngắn 1 bậc (<code>Tảo → Cá</code>, hiệu suất <code>10%</code>): tạo <code>6 kg</code> cá chỉ cần <code>6 ÷ 0,10 = 60 kg</code> Tảo lục.',
      '📐 <b>Bước 3/4:</b> Nhánh dài 2 bậc (<code>Tảo → Giáp xác → Cá</code>, hiệu suất <code>1%</code>): tạo <code>4 kg</code> cá cần <code>40 kg</code> Giáp xác, tức <code>400 kg</code> Tảo lục!',
      '🎯 <b>Bước 4/4:</b> Cộng hai nhánh cung cấp thu được tổng sinh khối Tảo lục cần thiết là <code>60 + 400 =</code> <b>460 kg</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['106-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Sơ đồ dòng sinh khối hai nhánh nuôi cá rô phi ăn tạp từ tảo lục và giáp xác',
      sliderLabel: 'Tỷ trọng tăng trọng cá từ ăn Tảo trực tiếp (%):',
      min: 20, max: 90, step: 10, initVal: 50,
      formatVal: (p) => `${p}% từ Tảo / ${100 - p}% từ Giáp xác`,
      stagePreset: (st) => st === 0 ? { val: 50 } : { val: 60 },
      render: (st, pctAlg) => {
        const mFish1 = (pctAlg / 100) * 10;
        const mFish2 = 10 - mFish1;
        const alg1 = mFish1 / 0.1;
        const crust = mFish2 / 0.1;
        const alg2 = crust / 0.1;

        const svg = `
          ${svgTopBar('Hai Nhánh Sinh Khối Nuôi 10 kg Cá Rô Phi', 'Hiệu suất H = 10%/bậc')}
          <rect x="16" y="40" width="488" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <path d="M28,62 L166,62 L166,112 L28,112 Z" fill="rgba(16,185,129,0.15)" stroke="#059669" stroke-width="1.8"/>
          <circle cx="44" cy="76" r="5" fill="#10b981"/><circle cx="54" cy="80" r="4" fill="#059669"/>
          <text x="104" y="81" font-size="9.3" font-weight="800" fill="#059669" text-anchor="middle">Tảo lục (Nhánh 1)</text>
          <text x="98" y="100" font-size="9.8" font-weight="900" fill="var(--fg)" text-anchor="middle">${alg1.toFixed(0)} kg Tảo</text>

          <path d="M170,88 L338,116 M331,111 L338,116 L330,119" stroke="#059669" stroke-width="2.3" fill="none"/>
          <text x="254" y="92" font-size="9" font-weight="800" fill="#059669" text-anchor="middle">H = 10% (+${mFish1.toFixed(1)} kg cá)</text>

          <path d="M28,146 L166,146 L166,200 L28,200 Z" fill="rgba(217,119,6,0.14)" stroke="#d97706" stroke-width="1.8"/>
          <circle cx="44" cy="162" r="5" fill="#10b981"/><circle cx="54" cy="166" r="4" fill="#059669"/><circle cx="48" cy="174" r="4" fill="#10b981"/>
          <text x="104" y="167" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">Tảo lục (Nhánh 2)</text>
          <text x="98" y="187" font-size="9.8" font-weight="900" fill="#d97706" text-anchor="middle">${alg2.toFixed(0)} kg Tảo</text>

          <path d="M170,174 L206,174 M200,170 L206,174 L200,178" stroke="#d97706" stroke-width="2.1" fill="none"/>
          <path d="M210,150 L314,150 L314,196 L210,196 Z" fill="rgba(2,132,199,0.13)" stroke="#0284c7" stroke-width="1.6"/>
          <ellipse cx="226" cy="166" rx="6" ry="3.5" fill="#0284c7"/>
          <text x="268" y="169" font-size="9.1" font-weight="800" fill="#0284c7" text-anchor="middle">Giáp xác</text>
          <text x="262" y="186" font-size="9.4" font-weight="900" fill="var(--fg)" text-anchor="middle">${crust.toFixed(0)} kg</text>
          <path d="M318,172 L344,148 M337,149 L344,148 L342,155" stroke="#0284c7" stroke-width="2.1" fill="none"/>

          <path d="M346,98 L490,98 L490,168 L346,168 Z" fill="${st === 4 ? 'rgba(16,185,129,0.18)' : 'var(--card-alt)'}" stroke="${st === 4 ? '#10b981' : '#7c3aed'}" stroke-width="2.1"/>
          <ellipse cx="384" cy="122" rx="18" ry="9" fill="#0284c7"/>
          <polygon points="366,122 356,114 356,130" fill="#0284c7"/>
          <circle cx="394" cy="120" r="2" fill="#ffffff"/>
          <text x="444" y="126" font-size="9.5" font-weight="900" fill="var(--fg)" text-anchor="middle">Rô Phi</text>
          <text x="418" y="153" font-size="9.6" font-weight="800" fill="#7c3aed" text-anchor="middle">+10 kg sinh khối</text>

          ${st >= 2 && st < 4 ? `<text x="416" y="192" font-size="9.1" font-weight="800" fill="#059669" text-anchor="middle">${st === 2 ? 'Nhánh 1: 6 ÷ 0,1 = 60 kg' : 'Nhánh 2: 4 ÷ 0,01 = 400 kg'}</text>` : ''}
          ${st === 4 ? `<rect x="336" y="184" width="156" height="34" rx="7" fill="#10b981"/><text x="414" y="205" font-size="10" font-weight="900" fill="#ffffff" text-anchor="middle">Tổng Tảo = 460 kg ★</text>` : (st < 2 ? `<text x="414" y="204" font-size="9.1" font-weight="800" fill="var(--muted)" text-anchor="middle">Nhánh 2 tốn Tảo gấp 10 lần/kg!</text>` : '')}

          ${svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt khẩu phần để thấy ăn qua bậc trung gian Giáp xác làm tốn Tảo gấp bội',
            'Bước 1: Tách 10 kg cá tăng trưởng thành 6 kg (từ ăn Tảo) và 4 kg (từ ăn Giáp xác)',
            'Bước 2: Nhánh 1 qua 1 bậc 10%: cần 6 ÷ 0,10 = 60 kg Tảo lục',
            'Bước 3: Nhánh 2 qua 2 bậc (10% × 10% = 1%): cần 4 ÷ 0,01 = 400 kg Tảo lục',
            'Bước 4: Cộng tổng hai nguồn sơ cấp: 60 + 400 = 460 kg Tảo lục ★'
          ])}
        `;
        const readout = st < 4
          ? `Khẩu phần thử <b>${pctAlg}% Tảo / ${100 - pctAlg}% Giáp xác</b>: nhánh 1 cần <code>${alg1.toFixed(0)} kg</code>, nhánh 2 cần <code>${alg2.toFixed(0)} kg</code> Tảo.`
          : `Với khẩu phần <code>60% Tảo : 40% Giáp xác</code>: tổng sinh khối Tảo lục cần cung cấp là <b>460 kg</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 106-4: Island Trophic Cascade (Spider -> Caterpillar -> Shrub Leaf) */
  window.VARIANT_STAGE_CAPTIONS['106-4'] = {
    title: 'Hiệu Ứng Thác Dinh Dưỡng Trên Đảo: Cây Bụi → Sâu Ăn Lá → Nhện ← Rắn Ngoại Lai',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt tỉ lệ sâu non bị Nhện tiêu diệt <code>(%)</code> để quan sát chuỗi thác dinh dưỡng và lượng lá cây bụi bị phần sâu <b>sống sót</b> ăn.',
      '👣 <b>Bước 1/4:</b> Ban đầu Nhện tiêu diệt <code>75%</code> sâu non ⇒ Chỉ còn <code>100% − 75% = 25%</code> sâu sống sót ăn <code>120 kg</code> lá/tháng.',
      '🔎 <b>Bước 2/4:</b> Suy ra sức ăn tiềm năng của toàn bộ <code>100%</code> lứa sâu là <code>120 ÷ 25% = 480 kg</code> lá/tháng.',
      '📐 <b>Bước 3/4:</b> Khi rắn ngoại lai ăn thịt Nhện làm Nhện chỉ còn diệt được <code>25%</code> sâu ⇒ Tỉ lệ sâu sống sót vọt lên <code>100% − 25% = 75%</code> (gấp <code>3</code> lần!).',
      '🎯 <b>Bước 4/4:</b> Lượng lá cây bụi bị sâu ăn tăng gấp <code>3</code> lần lên thành <code>120 × 3 =</code> <b>360 kg/tháng</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['106-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình thác dinh dưỡng Nhện săn Sâu ăn Lá cây bụi khi Rắn ngoại lai xâm nhập',
      sliderLabel: 'Tỉ lệ sâu non bị Nhện tiêu diệt (%):',
      min: 15, max: 85, step: 10, initVal: 65,
      formatVal: (kill) => `Nhện diệt ${kill}% (Sâu sống ${100 - kill}%)`,
      stagePreset: (st) => st === 0 ? { val: 65 } : (st <= 2 ? { val: 75 } : { val: 25 }),
      render: (st, killPct) => {
        const survPct = 100 - killPct;
        const leafLost = 480 * (survPct / 100);
        const greenRem = Math.max(12, Math.round(162 * (1 - leafLost / 480)));

        const svg = `
          ${svgTopBar('Thác Dinh Dưỡng: Rắn → Nhện ↓ → Sâu ↑ → Lá Cây ↓', 'Tiềm năng 480 kg/tháng')}
          <rect x="16" y="40" width="234" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="133" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Chuỗi thác: Nhện → Sâu → Lá cây bụi</text>

          <circle cx="54" cy="84" r="7" fill="#0284c7"/>
          <circle cx="46" cy="84" r="4.5" fill="#0284c7"/>
          <line x1="50" y1="77" x2="42" y2="70" stroke="#0284c7" stroke-width="1.5"/>
          <line x1="56" y1="77" x2="64" y2="70" stroke="#0284c7" stroke-width="1.5"/>
          <line x1="50" y1="91" x2="42" y2="98" stroke="#0284c7" stroke-width="1.5"/>
          <line x1="56" y1="91" x2="64" y2="98" stroke="#0284c7" stroke-width="1.5"/>
          <text x="54" y="112" font-size="8.8" font-weight="800" fill="#0284c7" text-anchor="middle">Nhện (${killPct}%)</text>

          <path d="M72,84 L100,84 M95,80 L100,84 L95,88" stroke="#dc2626" stroke-width="1.9" fill="none"/>

          <circle cx="116" cy="84" r="5.5" fill="#eab308" stroke="#ca8a04" stroke-width="1.2"/>
          <circle cx="126" cy="82" r="5.5" fill="#eab308" stroke="#ca8a04" stroke-width="1.2"/>
          <circle cx="136" cy="85" r="5.5" fill="#eab308" stroke="#ca8a04" stroke-width="1.2"/>
          <circle cx="146" cy="83" r="6" fill="#d97706"/>
          <text x="132" y="112" font-size="8.8" font-weight="800" fill="#d97706" text-anchor="middle">Sâu (${survPct}%)</text>

          <path d="M160,84 L186,84 M181,80 L186,84 L181,88" stroke="#059669" stroke-width="1.9" fill="none"/>

          <path d="M194,86 C202,68 224,68 232,84 C224,100 202,100 194,86 Z" fill="rgba(16,185,129,0.28)" stroke="#059669" stroke-width="1.8"/>
          <line x1="195" y1="85" x2="229" y2="84" stroke="#047857" stroke-width="1.4"/>
          <text x="213" y="112" font-size="8.8" font-weight="800" fill="#059669" text-anchor="middle">Lá bụi</text>

          <rect x="34" y="124" width="${Math.round(1.98 * killPct)}" height="16" rx="4" fill="#0284c7"/>
          <rect x="${34 + Math.round(1.98 * killPct)}" y="124" width="${Math.max(4, Math.round(1.98 * survPct))}" height="16" rx="4" fill="#dc2626"/>
          <text x="133" y="154" font-size="8.9" font-weight="800" fill="var(--fg)" text-anchor="middle">Diệt ${killPct}% • Sống sót ${survPct}%</text>

          <rect x="52" y="166" width="162" height="18" rx="5" fill="var(--card-alt)" stroke="#059669"/>
          <rect x="52" y="166" width="${greenRem}" height="18" rx="5" fill="rgba(16,185,129,0.45)"/>
          <text x="133" y="200" font-size="9.1" font-weight="800" fill="#059669" text-anchor="middle">Thảm lá cây bụi còn lại</text>
          <text x="133" y="218" font-size="9.1" font-weight="800" fill="#dc2626" text-anchor="middle">Lá bị sâu ăn: ${leafLost.toFixed(0)} kg/tháng</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Đổi sang phần bù Sâu Sống Sót!</text>
          <rect x="276" y="70" width="214" height="34" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="383" y="91" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'Trước: Diệt 75% ⇒ Sống 25% → ăn 120 kg' : 'Chỉ những con sâu sống sót mới ăn lá!'}</text>

          ${st >= 2 ? `<rect x="276" y="111" width="214" height="32" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="383" y="131" font-size="9.3" font-weight="800" fill="#7c3aed" text-anchor="middle">100% lứa sâu tương ứng 480 kg lá</text>` : ''}
          ${st >= 3 ? `<rect x="276" y="149" width="214" height="32" rx="6" fill="rgba(220,38,38,0.11)" stroke="#dc2626"/><text x="383" y="169" font-size="9.3" font-weight="800" fill="#dc2626" text-anchor="middle">Sau: Diệt 25% ⇒ Sống 75% (Gấp 3 lần!)</text>` : ''}
          ${st === 4 ? `<rect x="276" y="188" width="214" height="34" rx="7" fill="#10b981"/><text x="383" y="209" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">Lá bị ăn = 120 × 3 = 360 kg ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo giảm tỉ lệ Nhện diệt sâu để quan sát thác dinh dưỡng tàn phá thảm cây bụi',
            'Bước 1: Ban đầu Nhện diệt 75% → phần bù 25% sâu sống sót tiêu thụ 120 kg lá/tháng',
            'Bước 2: Quy về 100% tiềm năng lứa sâu: 120 ÷ 0,25 = 480 kg lá/tháng',
            'Bước 3: Sau khi rắn xâm nhập, Nhện chỉ diệt 25% → sâu sống sót tăng lên 75% (gấp 3 lần 25%)',
            'Bước 4: Khối lượng lá cây bụi bị sâu ăn tăng vọt lên 120 × 3 = 360 kg/tháng ★'
          ])}
        `;
        const readout = st < 4
          ? `Khi Nhện tiêu diệt <b>${killPct}%</b>: có <b>${survPct}%</b> sâu non sống sót, tiêu thụ <code>${leafLost.toFixed(0)} kg</code> lá mỗi tháng.`
          : `Tỉ lệ sâu sống sót tăng từ <code>25%</code> lên <code>75%</code> (gấp <code>3</code> lần) ⇒ lượng lá bị ăn là <b>360 kg/tháng</b>.`;
        return { svg, readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 107 (NEW): NĂNG LƯỢNG KHẨU PHẦN (4-9-4), NHIỆT LƯỢNG KẾ & THUỐC THỬ HÓA SINH
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_107_nutritest'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt khối lượng khẩu phần bánh ngũ cốc để quan sát cơ cấu chất dinh dưỡng và thanh năng lượng sinh học Atwater.',
    '👣 <b>Bước 1/4:</b> Trong gói bánh <code>100 g</code>: tách riêng <code>23 g</code> chất xơ không tiêu hóa, nước và khoáng chất (nhóm này cung cấp <code>0 kcal</code>!).',
    '🔎 <b>Bước 2/4:</b> Áp dụng hệ số Atwater <code>4,0 kcal/g</code> cho nhóm Cacbohiđrat tiêu hóa (<code>55 × 4 = 220 kcal</code>) và Prôtêin (<code>12 × 4 = 48 kcal</code>).',
    '📐 <b>Bước 3/4:</b> Nhóm Lipit giàu liên kết <code>C–H</code> khử có mật độ năng lượng gấp hơn đôi (<code>9,0 kcal/g</code>): <code>10 × 9 = 90 kcal</code>.',
    '🎯 <b>Bước 4/4:</b> Cộng ba nguồn sinh năng lượng: <code>220 + 48 + 90 =</code> <b>358 kcal</b> cho gói bánh <code>100 g</code>!'
  ];

  window.VIZ_REGISTRY['bio_107_nutritest'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Nhãn dinh dưỡng gói bánh ngũ cốc 100 g và biểu đồ thanh năng lượng sinh học Atwater 4-9-4 kcal/g',
      modes: ['Cơ cấu khối lượng (g)', 'Đóng góp năng lượng (kcal)'],
      initMode: 0,
      sliderLabel: 'Khối lượng khẩu phần bánh khảo sát m (g):',
      min: 60, max: 140, step: 20, initVal: 80,
      formatVal: (m) => `m = ${m} g khẩu phần`,
      stagePreset: (st) => st === 0 ? { val: 80, mode: 0 } : (st === 1 ? { val: 100, mode: 0 } : { val: 100, mode: 1 }),
      render: (st, mServ, mode) => {
        const sc = mServ / 100;
        const gCarb = 55 * sc, gProt = 12 * sc, gLip = 10 * sc, gFib = 23 * sc;
        const eCarb = gCarb * 4, eProt = gProt * 4, eLip = gLip * 9;
        const eTot = eCarb + eProt + eLip;

        const wCarb = Math.round((eCarb / 520) * 168);
        const wProt = Math.round((eProt / 520) * 168);
        const wLip = Math.round((eLip / 520) * 168);

        const svg = `
          ${svgTopBar('Nhãn Dinh Dưỡng & Hệ Số Năng Lượng Atwater (4 – 9 – 4)', mode === 0 ? 'Theo gam (g)' : 'Theo kcal')}
          <rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="134" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Phân tích khẩu phần m = ${mServ} g bánh</text>

          <circle cx="68" cy="106" r="30" fill="none" stroke="#64748b" stroke-width="12" opacity="0.35"/>
          <path d="M68,76 A30,30 0 1,1 58.7,134.5" fill="none" stroke="#0284c7" stroke-width="12"/>
          <path d="M58.7,134.5 A30,30 0 0,1 39.5,115.3" fill="none" stroke="#7c3aed" stroke-width="12"/>
          <path d="M39.5,115.3 A30,30 0 0,1 43.7,88.4" fill="none" stroke="#d97706" stroke-width="12"/>
          <circle cx="68" cy="106" r="17" fill="var(--card)"/>
          <text x="68" y="109" font-size="8.9" font-weight="900" fill="var(--fg)" text-anchor="middle">${mServ}g</text>

          <circle cx="118" cy="82" r="4" fill="#0284c7"/>
          <text x="127" y="85" font-size="8.8" font-weight="800" fill="#0284c7">Carb: ${gCarb.toFixed(1)}g (×4)</text>
          <circle cx="118" cy="99" r="4" fill="#7c3aed"/>
          <text x="127" y="102" font-size="8.8" font-weight="800" fill="#7c3aed">Đạm: ${gProt.toFixed(1)}g (×4)</text>
          <circle cx="118" cy="116" r="4" fill="#d97706"/>
          <text x="127" y="119" font-size="8.8" font-weight="800" fill="#d97706">Lipit: ${gLip.toFixed(1)}g (×9)</text>
          <circle cx="118" cy="133" r="4" fill="#64748b"/>
          <text x="127" y="136" font-size="8.8" font-weight="750" fill="var(--muted)">Xơ/Nước: ${gFib.toFixed(1)}g (×0)</text>

          <line x1="34" y1="152" x2="236" y2="152" stroke="var(--border)" stroke-width="1.2"/>
          <text x="134" y="167" font-size="9" font-weight="800" fill="var(--fg)" text-anchor="middle">Thanh quy đổi năng lượng Atwater</text>
          <rect x="34" y="176" width="${wCarb}" height="16" rx="3" fill="#0284c7"/>
          <rect x="${34 + wCarb}" y="176" width="${wProt}" height="16" rx="3" fill="#7c3aed"/>
          <rect x="${34 + wCarb + wProt}" y="176" width="${wLip}" height="16" rx="3" fill="#d97706"/>
          <line x1="34" y1="196" x2="236" y2="196" stroke="var(--muted)" stroke-width="1.1"/>
          <line x1="34" y1="193" x2="34" y2="199" stroke="var(--muted)" stroke-width="1.1"/>
          <line x1="98" y1="193" x2="98" y2="199" stroke="var(--muted)" stroke-width="1.1"/>
          <line x1="162" y1="193" x2="162" y2="199" stroke="var(--muted)" stroke-width="1.1"/>
          <line x1="226" y1="193" x2="226" y2="199" stroke="var(--muted)" stroke-width="1.1"/>
          <text x="134" y="216" font-size="9.1" font-weight="800" fill="var(--fg)" text-anchor="middle">${eCarb.toFixed(0)} + ${eProt.toFixed(0)} + ${eLip.toFixed(0)} = ${eTot.toFixed(1)} kcal</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Tính năng lượng gói bánh 100 g</text>
          <rect x="276" y="68" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#64748b"/>
          <text x="383" y="87" font-size="9.2" font-weight="800" fill="var(--fg)" text-anchor="middle">${st >= 1 ? 'Loại 23 g xơ + nước + khoáng (0 kcal)' : 'Chỉ chất hữu cơ tiêu hóa mới sinh kcal'}</text>

          ${st >= 2 ? `<rect x="276" y="105" width="214" height="34" rx="6" fill="rgba(2,132,199,0.11)" stroke="#0284c7"/><text x="383" y="120" font-size="9" font-weight="800" fill="#0284c7" text-anchor="middle">Carb: 55 × 4,0 = 220 kcal</text><text x="383" y="133" font-size="9" font-weight="800" fill="#7c3aed" text-anchor="middle">Prôtêin: 12 × 4,0 = 48 kcal</text>` : ''}
          ${st >= 3 ? `<rect x="276" y="146" width="214" height="30" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="383" y="165" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">Lipit: 10 × 9,0 = 90 kcal (gấp 2,25×/g)</text>` : ''}
          ${st === 4 ? `<rect x="276" y="185" width="214" height="36" rx="7" fill="#10b981"/><text x="383" y="208" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">Tổng E = 220 + 48 + 90 = 358 kcal ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo khối lượng bánh m và đổi chế độ xem để đối chiếu khối lượng (g) với năng lượng (kcal)',
            'Bước 1: Trên 100 g bánh, phần còn lại 23 g (xơ không tiêu hóa, nước, khoáng) cho 0 kcal',
            'Bước 2: Nhân hệ số Atwater 4 kcal/g: Cacbohiđrat cho 220 kcal và Prôtêin cho 48 kcal',
            'Bước 3: Nhân hệ số Atwater 9 kcal/g cho chất béo: 10 g Lipit cung cấp 90 kcal',
            'Bước 4: Cộng tổng năng lượng sinh học của gói bánh 100 g: E = 358 kcal ★'
          ])}
        `;
        const readout = st < 4
          ? `Khẩu phần thử <b>m = ${mServ} g</b> cung cấp <code>${eTot.toFixed(1)} kcal</code> (gồm <code>${eCarb.toFixed(0)}</code> từ Carb, <code>${eProt.toFixed(0)}</code> từ Đạm và <code>${eLip.toFixed(0)}</code> từ Lipit).`
          : `Với gói bánh <b>100 g</b>: <code>55×4 + 12×4 + 10×9 = 220 + 48 + 90 =</code> <b>358 kcal</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 107-2: Burning Cashew Nut Food Calorimeter (40% Captured vs 60% Lost) */
  window.VARIANT_STAGE_CAPTIONS['107-2'] = {
    title: 'Nhiệt Lượng Kế Đốt Hạt Điều (0,80 g) Dưới Ống Nghiệm 50 g Nước & Hiệu Suất Hấp Thụ 40%',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt nhiệt độ nước tăng dần khi đốt mẩu hạt điều khô <code>0,80 g</code> trên kim mũi mác dưới đáy ống nghiệm.',
      '👣 <b>Bước 1/4:</b> Nước (<code>m = 50,0 g, c = 4,20 J/(g·°C)</code>) tăng từ <code>22,0 °C</code> lên <code>54,0 °C</code> ⇒ Độ tăng nhiệt độ <code>ΔT = 32,0 °C</code>.',
      '🔎 <b>Bước 2/4:</b> Nhiệt lượng nước thu vào là <code>Q<sub>nước</sub> = 50,0 × 4,20 × 32,0 = 6720 J = 6,72 kJ</code>.',
      '📐 <b>Bước 3/4:</b> Do thất thoát <code>60%</code> ra không khí, <code>6,72 kJ</code> chỉ bằng <code>40%</code> nhiệt tỏa thực ⇒ <code>Q<sub>thực</sub> = 6,72 ÷ 0,40 = 16,8 kJ</code>.',
      '🎯 <b>Bước 4/4:</b> Chuẩn hóa cho <code>1 gam</code> hạt điều (<code>÷ 0,80 g</code>): <code>16,8 ÷ 0,80 =</code> <b>21,0 kJ/g</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['107-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Bộ giá đỡ ống nghiệm 50 mL nước nhiệt kế và ngọn lửa đốt hạt điều khô có mũi tên nhiệt thu 40% và thất thoát 60%',
      sliderLabel: 'Nhiệt độ nước đo trên nhiệt kế T (°C):',
      min: 22, max: 54, step: 4, initVal: 38,
      formatVal: (t) => `T = ${t.toFixed(1)} °C (ΔT = +${(t - 22).toFixed(1)} °C)`,
      stagePreset: (st) => st === 0 ? { val: 38 } : { val: 54 },
      render: (st, tempC) => {
        const dT = tempC - 22;
        const qWatKj = (50 * 4.2 * dT) / 1000;
        const mercTop = 136 - Math.round((dT / 32) * 44);

        const svg = `
          ${svgTopBar('Nhiệt Lượng Kế Đốt Hạt Điều (m = 0,80 g, 50 g Nước)', 'Hiệu suất thu nhiệt 40%')}
          <rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <line x1="38" y1="216" x2="108" y2="216" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>
          <line x1="52" y1="62" x2="52" y2="216" stroke="#64748b" stroke-width="3.2"/>
          <line x1="52" y1="98" x2="114" y2="98" stroke="#64748b" stroke-width="2.6"/>
          <circle cx="52" cy="98" r="4" fill="#475569"/>

          <path d="M114,68 L114,144 A18,16 0 0,0 150,144 L150,68" fill="rgba(2,132,199,0.10)" stroke="var(--fg)" stroke-width="1.9"/>
          <path d="M115,106 L115,144 A17,15 0 0,0 149,144 L149,106 Z" fill="rgba(2,132,199,0.28)"/>
          <path d="M115,106 Q132,110 149,106" fill="none" stroke="#0284c7" stroke-width="1.4"/>

          <line x1="132" y1="54" x2="132" y2="140" stroke="#94a3b8" stroke-width="3.4" stroke-linecap="round"/>
          <line x1="132" y1="${mercTop}" x2="132" y2="140" stroke="#dc2626" stroke-width="2"/>
          <circle cx="132" cy="142" r="5" fill="#dc2626"/>
          <text x="160" y="84" font-size="8.9" font-weight="800" fill="#dc2626">${tempC}°C</text>
          <text x="160" y="128" font-size="8.8" font-weight="800" fill="#0284c7">50 g H₂O</text>

          <path d="M132,184 C121,176 123,163 132,155 C141,163 143,176 132,184 Z" fill="#f59e0b" opacity="0.88"/>
          <path d="M132,183 C126,178 128,169 132,163 C136,169 138,178 132,183 Z" fill="#ef4444"/>
          <ellipse cx="132" cy="189" rx="9" ry="5.5" fill="#92400e" stroke="#78350f" stroke-width="1.3"/>
          <line x1="141" y1="190" x2="210" y2="212" stroke="#475569" stroke-width="2.2" stroke-linecap="round"/>

          <path d="M132,164 L132,149 M128,153 L132,149 L136,153" stroke="#059669" stroke-width="1.8" fill="none"/>
          <path d="M118,172 Q94,166 84,152 M84,158 L84,152 L90,154" stroke="#d97706" stroke-width="1.7" fill="none" stroke-dasharray="3 2"/>
          <path d="M146,172 Q176,166 192,152 M186,153 L192,152 L191,158" stroke="#d97706" stroke-width="1.7" fill="none" stroke-dasharray="3 2"/>
          <text x="86" y="146" font-size="8.6" font-weight="800" fill="#d97706" text-anchor="middle">Thất thoát</text>
          <text x="202" y="146" font-size="8.6" font-weight="800" fill="#d97706" text-anchor="middle">60% nhiệt</text>
          <text x="156" y="226" font-size="8.9" font-weight="750" fill="var(--muted)" text-anchor="middle">Hạt điều 0,80 g • Nước thu 40%</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Hiệu chỉnh thất thoát nhiệt lượng kế</text>
          <rect x="276" y="68" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="383" y="87" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'ΔT = 54,0 − 22,0 = 32,0 °C' : `Nước đang thu Q = ${qWatKj.toFixed(2)} kJ`}</text>

          ${st >= 2 ? `<rect x="276" y="105" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#059669"/><text x="383" y="124" font-size="9.2" font-weight="800" fill="#059669" text-anchor="middle">Q(nước) = 50 × 4,2 × 32 = 6,72 kJ</text>` : ''}
          ${st >= 3 ? `<rect x="276" y="142" width="214" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="383" y="162" font-size="9.2" font-weight="800" fill="#d97706" text-anchor="middle">Q(thực) = 6,72 ÷ 0,40 = 16,8 kJ (0,80 g)</text>` : ''}
          ${st === 4 ? `<rect x="276" y="183" width="214" height="36" rx="7" fill="#10b981"/><text x="383" y="206" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">E = 16,8 ÷ 0,80 = 21,0 kJ/g ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo nhiệt độ T để quan sát cột nhiệt kế dâng lên khi hạt điều cháy dưới đáy ống',
            'Bước 1: Đốt hết 0,80 g hạt điều làm 50,0 g nước tăng ΔT = 54,0 − 22,0 = 32,0 °C',
            'Bước 2: Tính nhiệt lượng nước hấp thụ: Q(nước) = m·c·ΔT = 6720 J = 6,72 kJ',
            'Bước 3: Khôi phục 100% nhiệt tỏa của mẩu hạt: Q(thực) = 6,72 ÷ 40% = 16,8 kJ',
            'Bước 4: Chia cho khối lượng mẫu 0,80 g chốt mật độ năng lượng = 21,0 kJ/g ★'
          ])}
        `;
        const readout = st < 4
          ? `Ở mức nhiệt độ <b>${tempC.toFixed(1)} °C</b> (<code>ΔT = ${dT.toFixed(1)} °C</code>): phần nhiệt nước giữ được (<code>40%</code>) là <code>${qWatKj.toFixed(2)} kJ</code>.`
          : `Hiệu chỉnh đủ <code>40%</code> hấp thụ và chia cho <code>0,80 g</code>: năng lượng thực của hạt điều đạt <b>21,0 kJ/g</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 107-3: 4-Test-Tube Biochemical Matrix (Lugol, Benedict, Biuret, Emulsion) */
  window.VARIANT_STAGE_CAPTIONS['107-3'] = {
    title: 'Ma Trận Định Danh 4 Ống Nghiệm Mất Nhãn: Lugol – Benedict – Biuret & Nhũ Tương Lipit',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chuyển qua từng phép thử hóa sinh trên giá 4 ống nghiệm mất nhãn <code>1, 2, 3, 4</code> để quan sát biến đổi màu sắc đặc trưng.',
      '👣 <b>Bước 1/4:</b> Thuốc thử <code>Lugol (I₂/KI)</code> chỉ làm <b>Ống 3</b> hóa xanh tím đậm ⇒ <code>Ống 3</code> là <b>Hồ tinh bột</b>!',
      '🔎 <b>Bước 2/4:</b> Đun nóng với <code>Benedict</code> tạo kết tủa đỏ gạch <code>Cu₂O↓</code> ở <b>Ống 1</b> ⇒ <code>Ống 1</code> là đường khử <b>Glucozơ</b>!',
      '📐 <b>Bước 3/4:</b> Thuốc thử <code>Biuret</code> làm <b>Ống 4</b> hóa tím hồng ⇒ <code>Ống 4 = Albumin (4 kcal/g)</code>; loại trừ suy ra <code>Ống 2 = Dầu thực vật (9 kcal/g)</code>!',
      '🎯 <b>Bước 4/4:</b> Oxy hóa <code>20 g</code> chất khô Ống 4 + <code>10 g</code> chất khô Ống 2: <code>20×4 + 10×9 = 80 + 90 =</code> <b>170 kcal</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['107-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Giá 4 ống nghiệm hóa sinh thử Lugol xanh tím Benedict kết tủa đỏ gạch Cu2O Biuret tím hồng và nhũ tương dầu',
      modes: ['Chưa thử', '+ Lugol', '+ Benedict Δt°', '+ Biuret (Đủ 4 ống)'],
      initMode: 0,
      sliderLabel: 'Bước nhỏ thuốc thử định danh (0 → 3):',
      min: 0, max: 3, step: 1, initVal: 0,
      formatVal: (m) => ['Mẫu gốc chưa nhỏ thuốc thử', 'Phép thử 1: Iod Lugol', 'Phép thử 2: Benedict đun nóng', 'Phép thử 3: Biuret & Loại trừ'][m],
      stagePreset: (st) => st === 0 ? { val: 0, mode: 0 } : (st === 1 ? { val: 1, mode: 1 } : (st === 2 ? { val: 2, mode: 2 } : { val: 3, mode: 3 })),
      render: (st, vSlider, mode) => {
        const stepM = Math.max(mode, st >= 3 ? 3 : vSlider);
        const tubes = [
          { idx: 1, x: 52, col: stepM >= 2 ? 'rgba(194,65,12,0.34)' : 'rgba(148,163,184,0.18)', brd: stepM >= 2 ? '#c2410c' : '#64748b', tag: stepM >= 2 ? 'Glucozơ' : '?' },
          { idx: 2, x: 104, col: 'rgba(234,179,8,0.22)', brd: stepM >= 3 ? '#d97706' : '#64748b', tag: stepM >= 3 ? 'Lipit (9)' : '?' },
          { idx: 3, x: 156, col: stepM >= 1 ? 'rgba(30,58,138,0.68)' : 'rgba(148,163,184,0.18)', brd: stepM >= 1 ? '#1d4ed8' : '#64748b', tag: stepM >= 1 ? 'Tinh bột' : '?' },
          { idx: 4, x: 208, col: stepM >= 3 ? 'rgba(124,58,237,0.38)' : 'rgba(148,163,184,0.18)', brd: stepM >= 3 ? '#7c3aed' : '#64748b', tag: stepM >= 3 ? 'Đạm (4)' : '?' }
        ];

        const tubesHtml = tubes.map(tb => `
          <path d="M${tb.x - 13},76 L${tb.x - 13},166 A13,12 0 0,0 ${tb.x + 13},166 L${tb.x + 13},76" fill="none" stroke="var(--fg)" stroke-width="1.7"/>
          <path d="M${tb.x - 12},112 L${tb.x - 12},166 A12,11 0 0,0 ${tb.x + 12},166 L${tb.x + 12},112 Z" fill="${tb.col}"/>
          <ellipse cx="${tb.x}" cy="76" rx="13" ry="3" fill="none" stroke="var(--border-bright)" stroke-width="1.2"/>
          ${tb.idx === 1 && stepM >= 2 ? `<circle cx="${tb.x - 5}" cy="168" r="2.6" fill="#c2410c"/><circle cx="${tb.x}" cy="171" r="2.8" fill="#9a3412"/><circle cx="${tb.x + 5}" cy="168" r="2.6" fill="#c2410c"/>` : ''}
          ${tb.idx === 2 ? `<circle cx="${tb.x - 4}" cy="132" r="2.5" fill="#eab308"/><circle cx="${tb.x + 4}" cy="144" r="2.8" fill="#eab308"/><circle cx="${tb.x - 2}" cy="156" r="2.3" fill="#ca8a04"/>` : ''}
          <text x="${tb.x}" y="194" font-size="9.2" font-weight="900" fill="var(--fg)" text-anchor="middle">#${tb.idx}</text>
          <text x="${tb.x}" y="210" font-size="8.6" font-weight="800" fill="${tb.brd}" text-anchor="middle">${tb.tag}</text>
        `).join('');

        const svg = `
          ${svgTopBar('Giá 4 Ống Nghiệm Hóa Sinh: Lugol • Benedict • Biuret', 'Hệ số Atwater 4–9–4')}
          <rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="134" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Quan sát màu đặc trưng &amp; kết tủa</text>
          <line x1="28" y1="100" x2="236" y2="100" stroke="#64748b" stroke-width="2.4"/>
          <line x1="28" y1="180" x2="236" y2="180" stroke="#64748b" stroke-width="3"/>
          ${tubesHtml}
          <text x="134" y="227" font-size="8.8" font-weight="700" fill="var(--muted)" text-anchor="middle">Đỏ gạch Cu₂O (#1) • Nhũ dầu (#2) • Tím (#4)</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Khóa nhãn 4 ống &amp; Tính năng lượng</text>
          <rect x="276" y="68" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#1d4ed8"/>
          <text x="383" y="87" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'Lugol xanh tím ⇒ Ống 3: Hồ tinh bột' : 'Bấm các thuốc thử để mở khóa từng ống'}</text>

          ${st >= 2 ? `<rect x="276" y="105" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#c2410c"/><text x="383" y="124" font-size="9.2" font-weight="800" fill="#d97706" text-anchor="middle">Benedict đỏ gạch Cu₂O ⇒ Ống 1: Glucozơ</text>` : ''}
          ${st >= 3 ? `<rect x="276" y="142" width="214" height="34" rx="6" fill="rgba(124,58,237,0.11)" stroke="#7c3aed"/><text x="383" y="157" font-size="8.9" font-weight="800" fill="#7c3aed" text-anchor="middle">Biuret tím ⇒ Ống 4: Albumin (4 kcal/g)</text><text x="383" y="170" font-size="8.9" font-weight="800" fill="#d97706" text-anchor="middle">Còn lại ⇒ Ống 2: Dầu thực vật (9 kcal/g)</text>` : ''}
          ${st === 4 ? `<rect x="276" y="184" width="214" height="36" rx="7" fill="#10b981"/><text x="383" y="207" font-size="10.1" font-weight="900" fill="#ffffff" text-anchor="middle">20×4 + 10×9 = 170 kcal ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Thực hiện lần lượt 3 thuốc thử Lugol, Benedict, Biuret trên giá 4 ống nghiệm',
            'Bước 1: Ống 3 hóa xanh tím với Lugol (I₂ chui vào xoắn amylozơ) → Ống 3 là Tinh bột',
            'Bước 2: Ống 1 khử Cu²⁺ thành kết tủa đỏ gạch Cu₂O với Benedict nóng → Ống 1 là Glucozơ',
            'Bước 3: Ống 4 tạo phức tím với Biuret → Albumin (4 kcal/g); loại trừ → Ống 2 là Lipit (9 kcal/g)',
            'Bước 4: Tổng năng lượng của 20 g chất khô ống 4 và 10 g ống 2 là 80 + 90 = 170 kcal ★'
          ])}
        `;
        const readout = st < 4
          ? `Đang ở <b>${['mẫu chưa thử thuốc thử', 'phép thử Iod Lugol (định danh ống 3)', 'phép thử Benedict đun nóng (định danh ống 1)', 'phép thử Biuret (khóa ống 4 là Đạm, ống 2 là Lipit)'][stepM]}</b>.`
          : `<code>Ống 4</code> = Prôtêin (<code>20 g × 4 = 80 kcal</code>) + <code>Ống 2</code> = Lipit (<code>10 g × 9 = 90 kcal</code>) ⇒ tổng bằng <b>170 kcal</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 107-4: Vitamin C Titration Bleaching Blue DCPIP */
  window.VARIANT_STAGE_CAPTIONS['107-4'] = {
    title: 'Chuẩn Độ Nhỏ Giọt Vitamin C Làm Mất Màu Thuốc Thử Xanh DCPIP (8 Giọt vs. 16 Giọt)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chọn dung dịch trên pipet nhỏ giọt và kéo số giọt nhỏ vào <code>1,0 mL DCPIP</code> màu xanh lam để quan sát điểm kết thúc mất màu.',
      '👣 <b>Bước 1/4:</b> Dung dịch chuẩn Vitamin C (<code>C₀ = 0,50 mg/mL</code>) làm mất màu hoàn toàn <code>1,0 mL DCPIP</code> tại đúng <code>n₀ = 8 giọt</code>.',
      '🔎 <b>Bước 2/4:</b> Thay bằng nước cam tươi (cùng thể tích giọt), phải nhỏ tới <code>n₁ = 16 giọt</code> (gấp đôi số giọt chuẩn!) mới làm mất màu hết <code>DCPIP</code>.',
      '📐 <b>Bước 3/4:</b> Tỉ lệ nghịch nồng độ – số giọt: <code>C₁ = C₀ × (n₀ ÷ n₁) = 0,50 × (8 ÷ 16) = 0,25 mg/mL</code>.',
      '🎯 <b>Bước 4/4:</b> Để nạp đủ nhu cầu <code>75 mg</code> Vitamin C, thể tích nước cam cần uống là <code>75 ÷ 0,25 =</code> <b>300 mL</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['107-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Pipet nhỏ giọt chuẩn độ dung dịch Vitamin C chuẩn và nước cam tươi làm mất màu xanh thuốc thử DCPIP',
      modes: ['Chuẩn Vit C (0,50 mg/mL)', 'Nước cam tươi (C₁ = ?)'],
      initMode: 0,
      sliderLabel: 'Số giọt đã nhỏ vào 1,0 mL DCPIP:',
      min: 0, max: 20, step: 2, initVal: 4,
      formatVal: (n, mode) => `${n} giọt (${mode === 0 ? 'Chuẩn 0,50 mg/mL' : 'Nước cam tươi'})`,
      stagePreset: (st) => st === 0 ? { val: 4, mode: 0 } : (st === 1 ? { val: 8, mode: 0 } : { val: 16, mode: 1 }),
      render: (st, nDrops, mode) => {
        const endPt = mode === 0 ? 8 : 16;
        const frac = Math.min(1, nDrops / endPt);
        const blueAlpha = (0.72 * (1 - frac) + 0.06).toFixed(2);
        const isClear = nDrops >= endPt;

        const segs = [0, 60, 120].map(deg => {
          const r = (deg * Math.PI) / 180;
          return `<line x1="${(194 - 16 * Math.cos(r)).toFixed(1)}" y1="${(152 - 16 * Math.sin(r)).toFixed(1)}" x2="${(194 + 16 * Math.cos(r)).toFixed(1)}" y2="${(152 + 16 * Math.sin(r)).toFixed(1)}" stroke="#fed7aa" stroke-width="1.2"/>`;
        }).join('');

        const svg = `
          ${svgTopBar('Chuẩn Độ Ôxi Hóa–Khử: Axit Ascorbic + DCPIP Xanh → Không Màu', mode === 0 ? 'Mẫu chuẩn C₀' : 'Mẫu nước cam')}
          <rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="134" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Pipet nhỏ giọt vào 1,0 mL DCPIP</text>

          <ellipse cx="96" cy="68" rx="9" ry="11" fill="${mode === 0 ? '#0284c7' : '#f59e0b'}" stroke="var(--fg)" stroke-width="1.4"/>
          <polygon points="91,78 101,78 98,106 94,106" fill="rgba(148,163,184,0.35)" stroke="var(--fg)" stroke-width="1.3"/>
          <circle cx="96" cy="118" r="3.4" fill="${mode === 0 ? '#38bdf8' : '#fbbf24'}"/>

          <path d="M74,104 L74,182 A22,18 0 0,0 118,182 L118,104" fill="none" stroke="var(--fg)" stroke-width="2"/>
          <path d="M76,144 L76,182 A20,16 0 0,0 116,182 L116,144 Z" fill="rgba(29,78,216,${blueAlpha})" stroke="${isClear ? '#10b981' : '#1d4ed8'}" stroke-width="1.3"/>
          <path d="M76,144 Q96,148 116,144" fill="none" stroke="#1d4ed8" stroke-width="1.2"/>
          <line x1="74" y1="126" x2="80" y2="126" stroke="var(--muted)" stroke-width="1.1"/>
          <line x1="74" y1="144" x2="80" y2="144" stroke="var(--muted)" stroke-width="1.1"/>
          <line x1="74" y1="162" x2="80" y2="162" stroke="var(--muted)" stroke-width="1.1"/>
          <circle cx="96" cy="132" r="2.1" fill="${mode === 0 ? '#38bdf8' : '#fbbf24'}"/>
          <text x="96" y="214" font-size="9.1" font-weight="800" fill="${isClear ? '#059669' : '#0284c7'}" text-anchor="middle">${isClear ? 'Đã mất màu hoàn toàn!' : `Còn xanh (${Math.round((1 - frac) * 100)}%)`}</text>

          <circle cx="194" cy="152" r="21" fill="#f97316" stroke="#ea580c" stroke-width="2"/>
          <circle cx="194" cy="152" r="17" fill="#fb923c"/>
          ${segs}
          <text x="194" y="188" font-size="8.9" font-weight="800" fill="#d97706" text-anchor="middle">Cam tươi</text>
          <text x="194" y="202" font-size="8.8" font-weight="750" fill="var(--muted)" text-anchor="middle">Cần đủ 75 mg</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Quy luật tỉ lệ nghịch Số giọt – Nồng độ</text>
          <rect x="276" y="68" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="383" y="87" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'Chuẩn C₀ = 0,50 mg/mL cần n₀ = 8 giọt' : `Đã nhỏ ${nDrops} giọt vào ống DCPIP`}</text>

          ${st >= 2 ? `<rect x="276" y="105" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#d97706"/><text x="383" y="124" font-size="9.2" font-weight="800" fill="#d97706" text-anchor="middle">Nước cam cần n₁ = 16 giọt (gấp 2 lần n₀)</text>` : ''}
          ${st >= 3 ? `<rect x="276" y="142" width="214" height="32" rx="6" fill="rgba(5,150,105,0.11)" stroke="#059669"/><text x="383" y="162" font-size="9.2" font-weight="800" fill="#059669" text-anchor="middle">C₁ = 0,50 × (8 ÷ 16) = 0,25 mg/mL</text>` : ''}
          ${st === 4 ? `<rect x="276" y="183" width="214" height="36" rx="7" fill="#10b981"/><text x="383" y="206" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">V = 75 ÷ 0,25 = 300 mL ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Nhỏ từng giọt Vitamin C khử thuốc thử DCPIP từ màu xanh lam sang không màu',
            'Bước 1: Ghi điểm tương đương mẫu chuẩn: 8 giọt × C₀ (0,50 mg/mL) khử vừa hết 1,0 mL DCPIP',
            'Bước 2: Mẫu nước cam tốn 16 giọt (nhiều gấp đôi số giọt) ⇒ nồng độ loãng bằng một nửa!',
            'Bước 3: Tính nồng độ Vitamin C trong nước cam: C₁ = 0,50 ÷ 2 = 0,25 mg/mL',
            'Bước 4: Thể tích nước cam cung cấp đủ 75 mg Vitamin C là 75 ÷ 0,25 = 300 mL ★'
          ])}
        `;
        const readout = st < 4
          ? `Khi nhỏ <b>${nDrops} giọt</b> (${mode === 0 ? 'mẫu chuẩn 0,50 mg/mL' : 'nước cam tươi'}): ống <code>DCPIP</code> ${isClear ? 'đã chuyển sang không màu!' : `đã khử được <b>${Math.round(frac * 100)}%</b> lượng DCPIP.`}`
          : `Nồng độ Vitamin C nước cam <code>C₁ = 0,25 mg/mL</code> ⇒ để đủ <code>75 mg</code> cần uống đúng <b>300 mL</b>.`;
        return { svg, readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 108 (NEW): Ô TIÊU CHUẨN QUADRAT, LOÀI – DIỆN TÍCH & KHÓA LƯỠNG PHÂN
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_108_quadrat'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt số khung ô tiêu chuẩn Quadrat (<code>0,50 m × 0,50 m</code>) đặt ngẫu nhiên trên bãi cỏ <code>60 m × 40 m</code> để đếm hoa cúc dại.',
    '👣 <b>Bước 1/4:</b> Tránh bẫy diện tích: khung cạnh <code>a = 0,50 m</code> có diện tích <code>A<sub>ô</sub> = 0,50 × 0,50 = 0,25 m²</code> ⇒ Cả <code>10</code> khung rộng <code>2,50 m²</code>!',
    '🔎 <b>Bước 2/4:</b> Đếm tổng cộng <code>35</code> cây cúc dại trong <code>2,50 m²</code> ⇒ Mật độ trung bình <code>D = 35 ÷ 2,50 = 14 cây/m²</code>.',
    '📐 <b>Bước 3/4:</b> Diện tích toàn bộ bãi cỏ hình chữ nhật là <code>A<sub>bãi</sub> = 60 × 40 = 2400 m²</code>.',
    '🎯 <b>Bước 4/4:</b> Nhân mật độ với tổng diện tích bãi cỏ: <code>N = 14 × 2400 =</code> <b>33 600 cây hoa cúc dại</b>!'
  ];

  window.VIZ_REGISTRY['bio_108_quadrat'] = function (mountEl) {
    const qCoords = [
      [42, 78, 3], [74, 114, 4], [52, 152, 3], [98, 84, 4], [116, 138, 3],
      [88, 166, 4], [136, 94, 3], [148, 156, 4], [126, 116, 4], [66, 134, 3]
    ];
    function daisy(cx, cy) {
      return `
        <circle cx="${cx - 4.5}" cy="${cy}" r="2.6" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.7"/>
        <circle cx="${cx + 4.5}" cy="${cy}" r="2.6" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.7"/>
        <circle cx="${cx}" cy="${cy - 4.5}" r="2.6" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.7"/>
        <circle cx="${cx}" cy="${cy + 4.5}" r="2.6" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.7"/>
        <circle cx="${cx}" cy="${cy}" r="3" fill="#eab308"/>
      `;
    }

    createBioLab(mountEl, {
      aria: 'Bản đồ bãi cỏ 60m x 40m đặt ngẫu nhiên 10 khung Quadrat 0.5m x 0.5m và ô phóng cận cảnh hoa cúc dại',
      sliderLabel: 'Số khung Quadrat ngẫu nhiên đã khảo sát:',
      min: 2, max: 10, step: 2, initVal: 4,
      formatVal: (k) => `${k} / 10 khung (${(k * 0.25).toFixed(2)} m²)`,
      stagePreset: (st) => st === 0 ? { val: 4 } : { val: 10 },
      render: (st, kQuad) => {
        let sumPlants = 0;
        const quadsHtml = qCoords.map(([qx, qy, cnt], idx) => {
          const act = idx < kQuad;
          if (act) sumPlants += cnt;
          return `<polygon points="${qx},${qy} ${qx + 12},${qy} ${qx + 12},${qy + 12} ${qx},${qy + 12}" fill="${act ? 'rgba(234,179,8,0.28)' : 'rgba(148,163,184,0.12)'}" stroke="${act ? '#d97706' : '#64748b'}" stroke-width="${act ? '1.6' : '1'}"/>`;
        }).join('');
        const areaSample = kQuad * 0.25;
        const dens = sumPlants / areaSample;

        const svg = `
          ${svgTopBar('Lấy Mẫu Ô Tiêu Chuẩn Quadrat (Bãi Cỏ 60 m × 40 m)', '10 ô × (0,5 m × 0,5 m)')}
          <rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="98" y="56" font-size="9.2" font-weight="800" fill="#059669" text-anchor="middle">Bãi cỏ 60m × 40m</text>
          <path d="M32,68 L166,68 L166,186 L32,186 Z" fill="rgba(16,185,129,0.12)" stroke="#059669" stroke-width="1.8"/>
          ${quadsHtml}

          <line x1="148" y1="94" x2="180" y2="82" stroke="#d97706" stroke-width="1.1" stroke-dasharray="2 2"/>
          <line x1="148" y1="106" x2="180" y2="142" stroke="#d97706" stroke-width="1.1" stroke-dasharray="2 2"/>
          <path d="M180,82 L240,82 L240,142 L180,142 Z" fill="rgba(16,185,129,0.18)" stroke="#d97706" stroke-width="2"/>
          ${daisy(196, 98)}${daisy(224, 102)}${daisy(198, 126)}${daisy(222, 126)}
          <text x="210" y="75" font-size="8.6" font-weight="800" fill="#d97706" text-anchor="middle">0,5×0,5m</text>
          <text x="210" y="156" font-size="8.6" font-weight="800" fill="#d97706" text-anchor="middle">0,25 m²</text>

          <text x="134" y="206" font-size="9.1" font-weight="800" fill="var(--fg)" text-anchor="middle">${kQuad} ô (${areaSample.toFixed(2)} m²): đếm được ${sumPlants} cây</text>
          <text x="134" y="223" font-size="8.8" font-weight="700" fill="var(--muted)" text-anchor="middle">Mật độ mẫu hiện tại: ${dens.toFixed(1)} cây/m²</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Ước lượng kích thước quần thể N</text>
          <rect x="276" y="68" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#d97706"/>
          <text x="383" y="87" font-size="9.1" font-weight="800" fill="#d97706" text-anchor="middle">${st >= 1 ? 'A(10 ô) = 10 × 0,5² = 2,50 m² (khác 5 m²!)' : 'Cẩn thận: (0,50 m)² = 0,25 m² mỗi khung!'}</text>

          ${st >= 2 ? `<rect x="276" y="105" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#0284c7"/><text x="383" y="124" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">Mật độ D = 35 ÷ 2,50 = 14 cây/m²</text>` : ''}
          ${st >= 3 ? `<rect x="276" y="142" width="214" height="30" rx="6" fill="rgba(5,150,105,0.11)" stroke="#059669"/><text x="383" y="161" font-size="9.2" font-weight="800" fill="#059669" text-anchor="middle">Diện tích bãi cỏ A = 60 × 40 = 2400 m²</text>` : ''}
          ${st === 4 ? `<rect x="276" y="181" width="214" height="38" rx="7" fill="#10b981"/><text x="383" y="204" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">N = 14 × 2400 = 33 600 cây ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo tăng số ô Quadrat ngẫu nhiên để ước lượng mật độ trung bình của hoa cúc dại',
            'Bước 1: Tính diện tích mẫu thực tế: 10 khung × (0,50 m × 0,50 m) = 2,50 m²',
            'Bước 2: Chia 35 cây đếm được cho 2,50 m² thu được mật độ D = 14 cây/m²',
            'Bước 3: Tính tổng diện tích bãi cỏ hình chữ nhật: 60 m × 40 m = 2400 m²',
            'Bước 4: Nhân 14 cây/m² × 2400 m² chốt quần thể ước lượng N = 33 600 cây ★'
          ])}
        `;
        const readout = st < 4
          ? `Qua <b>${kQuad} khung Quadrat</b> (tổng diện tích mẫu <code>${areaSample.toFixed(2)} m²</code>): đếm được <code>${sumPlants}</code> cây hoa cúc dại.`
          : `Từ <code>35 cây / 2,50 m² = 14 cây/m²</code> trên bãi cỏ <code>2400 m²</code> ⇒ tổng cộng có <b>33 600 cây</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 108-2: 5x5 Gridded 1m x 1m Quadrat Local Frequency % (Clover 15/25 vs Fern 4/25) */
  window.VARIANT_STAGE_CAPTIONS['108-2'] = {
    title: 'Khung Lưới Quadrat 5×5 (25 Ô Con): Tần Số Xuất Hiện % Cỏ Ba Lá vs. Dương Xỉ',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chuyển chế độ lọc loài trên khung lưới Quadrat <code>5 × 5</code> (<code>25</code> ô vuông con bằng nhau) đặt ven suối.',
      '👣 <b>Bước 1/4:</b> Mỗi ô vuông con có mặt loài khảo sát đóng góp đúng <code>1 ÷ 25 = 4%</code> vào tần số xuất hiện địa phương <code>F%</code>.',
      '🔎 <b>Bước 2/4:</b> Đếm số ô chứa <b>Cỏ ba lá</b>: có mặt ở <code>15/25</code> ô vuông con ⇒ <code>F₁ = (15 ÷ 25) × 100% = 60%</code>.',
      '📐 <b>Bước 3/4:</b> Đếm số ô chứa <b>Dương xỉ nhỏ</b>: có mặt ở <code>4/25</code> ô vuông con ⇒ <code>F₂ = (4 ÷ 25) × 100% = 16%</code>.',
      '🎯 <b>Bước 4/4:</b> Hiệu tần số xuất hiện địa phương giữa cỏ ba lá và dương xỉ là <code>ΔF% = 60% − 16% =</code> <b>44%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['108-2'] = function (mountEl) {
    const cloverSet = new Set([0, 1, 2, 4, 5, 7, 8, 10, 12, 13, 16, 18, 20, 22, 24]);
    const fernSet = new Set([3, 8, 14, 19]);

    createBioLab(mountEl, {
      aria: 'Khung lưới Quadrat 5x5 gồm 25 ô vuông con đối chiếu tần số xuất hiện cỏ ba lá 15/25 và dương xỉ 4/25',
      modes: ['Chỉ Cỏ ba lá (15 ô)', 'Chỉ Dương xỉ (4 ô)', 'Cả hai loài trên lưới'],
      initMode: 0,
      sliderLabel: 'Chế độ lọc loài trên lưới 5 × 5:',
      min: 0, max: 2, step: 1, initVal: 0,
      formatVal: (_v, mode) => ['Đang lọc Cỏ ba lá', 'Đang lọc Dương xỉ', 'Hiển thị cả 2 loài'][mode],
      stagePreset: (st) => st === 0 ? { val: 0, mode: 0 } : (st === 1 ? { val: 0, mode: 0 } : (st === 2 ? { val: 0, mode: 0 } : (st === 3 ? { val: 1, mode: 1 } : { val: 2, mode: 2 }))),
      render: (st, _v, mode) => {
        const showClover = mode === 0 || mode === 2;
        const showFern = mode === 1 || mode === 2;
        const gx0 = 72, gy0 = 66, cellS = 25;

        const wires = [];
        for (let i = 0; i <= 5; i++) {
          const p = i * cellS;
          wires.push(`<line x1="${gx0 + p}" y1="${gy0}" x2="${gx0 + p}" y2="${gy0 + 125}" stroke="#047857" stroke-width="${i === 0 || i === 5 ? '2.2' : '1.1'}"/>`);
          wires.push(`<line x1="${gx0}" y1="${gy0 + p}" x2="${gx0 + 125}" y2="${gy0 + p}" stroke="#047857" stroke-width="${i === 0 || i === 5 ? '2.2' : '1.1'}"/>`);
        }

        const flora = [];
        for (let idx = 0; idx < 25; idx++) {
          const r = Math.floor(idx / 5), c = idx % 5;
          const cx = gx0 + c * cellS + 12.5;
          const cy = gy0 + r * cellS + 12.5;
          if (showClover && cloverSet.has(idx)) {
            flora.push(
              `<circle cx="${cx - 3.2}" cy="${cy + 1}" r="3.2" fill="#10b981"/>` +
              `<circle cx="${cx + 3.2}" cy="${cy + 1}" r="3.2" fill="#10b981"/>` +
              `<circle cx="${cx}" cy="${cy - 3.5}" r="3.2" fill="#059669"/>`
            );
          }
          if (showFern && fernSet.has(idx)) {
            flora.push(`<path d="M${cx + 4},${cy + 6} L${cx + 4},${cy - 6} M${cx + 1},${cy - 2} L${cx + 7},${cy - 4} M${cx + 1},${cy + 2} L${cx + 7},${cy}" stroke="#d97706" stroke-width="1.8" fill="none"/>`);
          }
        }

        const svg = `
          ${svgTopBar('Khung Lưới Quadrat 1,0 m × 1,0 m (5 × 5 = 25 Ô Con)', '1 ô con = 4%')}
          <rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="134" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Lưới dây đồng 25 ô ven suối</text>
          <path d="M${gx0},${gy0} L${gx0 + 125},${gy0} L${gx0 + 125},${gy0 + 125} L${gx0},${gy0 + 125} Z" fill="rgba(16,185,129,0.07)"/>
          ${wires.join('')}
          ${flora.join('')}
          <text x="134" y="209" font-size="9" font-weight="800" fill="#059669" text-anchor="middle">Lục: Cỏ ba lá (15 ô) • Cam: Dương xỉ (4 ô)</text>
          <text x="134" y="224" font-size="8.7" font-weight="700" fill="var(--muted)" text-anchor="middle">Tính theo sự CÓ MẶT trong từng ô con</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">So sánh tần số xuất hiện địa phương</text>
          <rect x="276" y="68" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="383" y="87" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'Tổng lưới = 5 × 5 = 25 ô (4% / ô)' : 'Bấm nút lọc để đếm số ô chứa mỗi loài'}</text>

          ${st >= 2 ? `<rect x="276" y="105" width="214" height="30" rx="6" fill="rgba(16,185,129,0.12)" stroke="#059669"/><text x="383" y="124" font-size="9.2" font-weight="800" fill="#059669" text-anchor="middle">Cỏ ba lá: F₁ = (15 ÷ 25) × 100% = 60%</text>` : ''}
          ${st >= 3 ? `<rect x="276" y="142" width="214" height="30" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="383" y="161" font-size="9.2" font-weight="800" fill="#d97706" text-anchor="middle">Dương xỉ: F₂ = (4 ÷ 25) × 100% = 16%</text>` : ''}
          ${st === 4 ? `<rect x="276" y="181" width="214" height="38" rx="7" fill="#10b981"/><text x="383" y="204" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">ΔF% = 60% − 16% = 44% ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Chuyển 3 nút lọc loài để đếm số ô vuông con có mặt cỏ ba lá và dương xỉ',
            'Bước 1: Khung 1 m × 1 m chia 5 × 5 gồm 25 ô con ⇒ mỗi ô ứng với đúng 100% ÷ 25 = 4%',
            'Bước 2: Cỏ ba lá xuất hiện trong 15 ô ⇒ tần số địa phương F₁ = 15 × 4% = 60%',
            'Bước 3: Dương xỉ nhỏ xuất hiện trong 4 ô ⇒ tần số địa phương F₂ = 4 × 4% = 16%',
            'Bước 4: Hiệu tần số xuất hiện địa phương ΔF% = 60% − 16% = 44% ★'
          ])}
        `;
        const readout = st < 4
          ? `Chế độ đang xem: <b>${['Cỏ ba lá (có mặt ở 15/25 ô vuông con)', 'Dương xỉ nhỏ (có mặt ở 4/25 ô vuông con)', 'Cả hai loài chồng trên lưới 25 ô'][mode]}</b>.`
          : `<code>F(cỏ ba lá) = 60%</code> trừ <code>F(dương xỉ) = 16%</code> (hoặc <code>(15 − 4) ÷ 25 × 100%</code>) = <b>44%</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 108-3: MacArthur-Wilson Island Species-Area Curve S = c * A^0.25 */
  window.VARIANT_STAGE_CAPTIONS['108-3'] = {
    title: 'Địa Sinh Học Đảo MacArthur – Wilson: Quy Luật Loài – Diện Tích S = c × A⁰·²⁵',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt diện tích đảo <code>A (km²)</code> để quan sát đường cong lũy thừa số loài bọ cánh cứng trên quần đảo.',
      '👣 <b>Bước 1/4:</b> Neo mốc thực địa tại đảo nhỏ: diện tích <code>A₁ = 10 km²</code> có <code>S₁ = 24</code> loài bọ cánh cứng.',
      '🔎 <b>Bước 2/4:</b> Lập tỉ số diện tích đảo lớn so với đảo nhỏ: <code>A₂ ÷ A₁ = 160 ÷ 10 = 16</code> lần (tránh bẫy nhân <code>16</code> lần số loài!).',
      '📐 <b>Bước 3/4:</b> Với số mũ <code>z = 0,25 = 1/4</code>, tỉ số loài tăng theo căn bậc bốn: <code>S₂ ÷ S₁ = 16^(1/4) = 2</code> lần (vì <code>2⁴ = 16</code>).',
      '🎯 <b>Bước 4/4:</b> Số loài bọ cánh cứng lý thuyết trên đảo lớn <code>160 km²</code> là <code>24 × 2 =</code> <b>48 loài</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['108-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Bản đồ quần đảo 10 km2 so với 160 km2 và đường cong loài diện tích MacArthur-Wilson S = c A^0.25',
      sliderLabel: 'Diện tích hòn đảo khảo sát A (km²):',
      min: 10, max: 180, step: 10, initVal: 50,
      formatVal: (a) => `A = ${a} km²`,
      stagePreset: (st) => st === 0 ? { val: 50 } : (st === 1 ? { val: 10 } : (st <= 3 ? { val: 80 } : { val: 160 })),
      render: (st, areaA) => {
        const sOf = (a) => 24 * Math.pow(a / 10, 0.25);
        const curS = sOf(areaA);
        const xOf = (a) => 54 + (a / 180) * 178;
        const yOf = (s) => 204 - (s / 56) * 82;
        const pts = [];
        for (let a = 5; a <= 180; a += 5) {
          pts.push(`${xOf(a).toFixed(1)},${yOf(sOf(a)).toFixed(1)}`);
        }

        const svg = `
          ${svgTopBar('Quy Luật Loài – Diện Tích Đảo: S = c × A⁰·²⁵', 'z = 0,25 = 1/4')}
          <rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <path d="M30,50 L240,50 L240,108 L30,108 Z" fill="rgba(2,132,199,0.10)" stroke="#0284c7" stroke-width="1"/>
          <path d="M54,84 C50,74 64,68 72,76 C78,84 62,92 54,84 Z" fill="rgba(16,185,129,0.34)" stroke="#059669" stroke-width="1.6"/>
          <text x="64" y="102" font-size="8.6" font-weight="800" fill="#059669" text-anchor="middle">A₁=10 km²</text>
          <path d="M136,82 C132,62 166,54 196,62 C222,68 224,90 194,94 C164,98 140,94 136,82 Z" fill="rgba(16,185,129,0.34)" stroke="#059669" stroke-width="1.8"/>
          <ellipse cx="178" cy="76" rx="5" ry="3.5" fill="#d97706"/><circle cx="184" cy="76" r="1.8" fill="#78350f"/>
          <line x1="175" y1="72" x2="173" y2="69" stroke="#78350f" stroke-width="1.1"/><line x1="180" y1="72" x2="181" y2="69" stroke="#78350f" stroke-width="1.1"/>
          <line x1="175" y1="80" x2="173" y2="83" stroke="#78350f" stroke-width="1.1"/><line x1="180" y1="80" x2="181" y2="83" stroke="#78350f" stroke-width="1.1"/>
          <path d="M104,70 C101,65 111,63 114,68 C116,72 106,75 104,70 Z" fill="rgba(16,185,129,0.26)" stroke="#059669" stroke-width="1.2"/>
          <text x="180" y="104" font-size="8.6" font-weight="800" fill="#059669" text-anchor="middle">A₂=160 km² (16×)</text>

          <line x1="54" y1="118" x2="54" y2="206" stroke="var(--muted)" stroke-width="1.2"/>
          <line x1="52" y1="204" x2="236" y2="204" stroke="var(--fg)" stroke-width="1.2"/>
          <text x="48" y="${(yOf(24) + 3).toFixed(1)}" font-size="8.5" font-weight="700" fill="#0284c7" text-anchor="end">24</text>
          ${st === 4 ? `<text x="48" y="${(yOf(48) + 3).toFixed(1)}" font-size="8.5" font-weight="800" fill="#059669" text-anchor="end">48</text>` : ''}
          <polyline points="${pts.join(' ')}" fill="none" stroke="#0284c7" stroke-width="2.3"/>
          <circle cx="${xOf(10).toFixed(1)}" cy="${yOf(24).toFixed(1)}" r="4.2" fill="#0284c7"/>
          <circle cx="${xOf(areaA).toFixed(1)}" cy="${yOf(curS).toFixed(1)}" r="5" fill="${st === 4 ? '#10b981' : '#7c3aed'}" stroke="#ffffff" stroke-width="1.3"/>
          <text x="145" y="223" font-size="8.9" font-weight="750" fill="var(--muted)" text-anchor="middle">Diện tích đảo A (10 → 160 km²)</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Tỉ số lũy thừa MacArthur – Wilson</text>
          <rect x="276" y="68" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="383" y="87" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'Đảo nhỏ A₁ = 10 km² → S₁ = 24 loài' : `Tại A = ${areaA} km² → S ≈ ${curS.toFixed(1)} loài`}</text>

          ${st >= 2 ? `<rect x="276" y="105" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="383" y="124" font-size="9.2" font-weight="800" fill="#7c3aed" text-anchor="middle">Tỉ số diện tích: A₂ ÷ A₁ = 160 ÷ 10 = 16</text>` : ''}
          ${st >= 3 ? `<rect x="276" y="142" width="214" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="383" y="162" font-size="9.2" font-weight="800" fill="#d97706" text-anchor="middle">S₂ ÷ S₁ = (16)⁰·²⁵ = (2⁴)¹/⁴ = 2 lần!</text>` : ''}
          ${st === 4 ? `<rect x="276" y="183" width="214" height="36" rx="7" fill="#10b981"/><text x="383" y="206" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">S₂ = 24 × 2 = 48 loài ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo diện tích A để thấy số loài tăng chậm dần theo hàm căn bậc bốn A⁰·²⁵',
            'Bước 1: Ghi nhận mốc chuẩn đảo nhỏ A₁ = 10 km² có S₁ = 24 loài bọ cánh cứng',
            'Bước 2: Đảo lớn A₂ = 160 km² có diện tích gấp 160 ÷ 10 = 16 lần đảo nhỏ',
            'Bước 3: Diện tích gấp 16 lần ⇒ số loài tăng gấp 16^(1/4) = 2 lần (quy tắc 10× diện tích ≈ 2× loài)',
            'Bước 4: Nhân 24 × 2 chốt số loài bọ cánh cứng trên đảo lớn là S₂ = 48 loài ★'
          ])}
        `;
        const readout = st < 4
          ? `Trên hòn đảo diện tích <b>A = ${areaA} km²</b>: mô hình <code>S = c·A⁰·²⁵</code> dự báo khoảng <code>${curS.toFixed(1)}</code> loài bọ cánh cứng.`
          : `Diện tích tăng <code>16</code> lần (<code>10 → 160 km²</code>) làm số loài tăng <code>16⁰·²⁵ = 2</code> lần ⇒ <b>S₂ = 48 loài</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 108-4: Dichotomous Taxonomic Tree Invariant (N Leaves -> N - 1 Decision Nodes) */
  window.VARIANT_STAGE_CAPTIONS['108-4'] = {
    title: 'Cây Phân Loại Khóa Lưỡng Phân: Bất Biến N Loài Tận Cùng Cần (N − 1) Nút Quyết Định',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt số loài côn trùng cần phân biệt <code>N</code> để đếm trực tiếp số nút câu hỏi rẽ đôi (chấm cam) trên cây lưỡng phân.',
      '👣 <b>Bước 1/4:</b> Kiểm chứng quy nạp nhỏ: <code>N = 2</code> loài cần <code>1</code> câu hỏi; <code>N = 4</code> loài cần <code>1 + 2 = 3</code> câu hỏi; <code>N = 8</code> loài cần <code>7</code> câu hỏi.',
      '🔎 <b>Bước 2/4:</b> Tìm bất biến đồ thị: ban đầu cả bộ mẫu là <code>1</code> nhóm gộp; mỗi câu hỏi lưỡng phân tách <code>1</code> nhóm thành <code>2</code> nhóm con không rỗng!',
      '📐 <b>Bước 3/4:</b> Tức là cứ thêm <b>1 nút quyết định</b> thì tổng số nhánh tận cùng tăng thêm đúng <b>+1</b> nhánh (<code>1 → 2 → 3 → ... → N</code>)!',
      '🎯 <b>Bước 4/4:</b> Để tách từ <code>1</code> nhóm gốc thành <code>N = 16</code> nhánh đơn loài cần chính xác <code>16 − 1 =</code> <b>15 bước câu hỏi</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['108-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Cây khóa phân loại lưỡng phân nhị phân 4 tầng tách 16 loài côn trùng qua 15 nút quyết định',
      sliderLabel: 'Số loài côn trùng cần định danh N:',
      min: 2, max: 16, step: 2, initVal: 8,
      formatVal: (n) => `N = ${n} loài`,
      stagePreset: (st) => st === 0 ? { val: 8 } : (st === 1 ? { val: 4 } : { val: 16 }),
      render: (st, nSp) => {
        const yLv = [66, 98, 132, 166, 198];
        const xAt = (lv, idx) => {
          const cnt = Math.pow(2, lv);
          return 28 + ((idx + 0.5) / cnt) * 212;
        };
        const edges = [];
        const intNodes = [];
        const leafNodes = [];

        for (let lv = 0; lv < 4; lv++) {
          const cnt = Math.pow(2, lv);
          for (let i = 0; i < cnt; i++) {
            const px = xAt(lv, i), py = yLv[lv];
            const lx = xAt(lv + 1, 2 * i), rx = xAt(lv + 1, 2 * i + 1), cy = yLv[lv + 1];
            const maxLeafUnderRight = (2 * i + 1) * Math.pow(2, 3 - lv);
            const activeSplit = maxLeafUnderRight < nSp;
            edges.push(`<line x1="${px.toFixed(1)}" y1="${py}" x2="${lx.toFixed(1)}" y2="${cy}" stroke="${activeSplit ? '#0284c7' : 'var(--border)'}" stroke-width="${activeSplit ? '1.6' : '1'}"/>`);
            edges.push(`<line x1="${px.toFixed(1)}" y1="${py}" x2="${rx.toFixed(1)}" y2="${cy}" stroke="${activeSplit ? '#0284c7' : 'var(--border)'}" stroke-width="${activeSplit ? '1.6' : '1'}"/>`);
            intNodes.push(`<circle cx="${px.toFixed(1)}" cy="${py}" r="${activeSplit ? '4.2' : '2.6'}" fill="${activeSplit ? '#d97706' : 'var(--border)'}"/>`);
          }
        }
        for (let j = 0; j < 16; j++) {
          const lx = xAt(4, j);
          const act = j < nSp;
          leafNodes.push(`<circle cx="${lx.toFixed(1)}" cy="${yLv[4]}" r="${act ? '3.5' : '2.2'}" fill="${act ? '#10b981' : 'var(--border)'}"/>`);
        }

        const svg = `
          ${svgTopBar('Cây Khóa Lưỡng Phân Chuẩn: N Nhánh Tận Cùng ↔ (N − 1) Nút', `Đang tách N = ${nSp} loài`)}
          <rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="134" y="55" font-size="9.3" font-weight="800" fill="var(--fg)" text-anchor="middle">Cam: Nút câu hỏi (${nSp - 1}) • Lục: Loài (${nSp})</text>
          ${edges.join('')}
          ${intNodes.join('')}
          ${leafNodes.join('')}
          <text x="134" y="220" font-size="9" font-weight="800" fill="#d97706" text-anchor="middle">N = ${nSp} loài ⇒ Đếm được đúng ${nSp - 1} nút cam!</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Chứng minh bất biến cây nhị phân</text>
          <rect x="276" y="68" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="383" y="87" font-size="9.1" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'N=2 → 1 nút  |  N=4 → 3 nút  |  N=8 → 7 nút' : 'Đừng nhầm số tầng (log₂N) với tổng số nút!'}</text>

          ${st >= 2 ? `<rect x="276" y="105" width="214" height="32" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="383" y="125" font-size="9.1" font-weight="800" fill="#7c3aed" text-anchor="middle">Mỗi câu hỏi tách 1 nhóm → 2 nhóm (+1 nhóm)</text>` : ''}
          ${st >= 3 ? `<rect x="276" y="144" width="214" height="30" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="383" y="163" font-size="9.2" font-weight="800" fill="#d97706" text-anchor="middle">Từ 1 nhóm lên N nhóm: K = N − 1 nút</text>` : ''}
          ${st === 4 ? `<rect x="276" y="182" width="214" height="37" rx="7" fill="#10b981"/><text x="383" y="205" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">Với N = 16 ⇒ K = 16 − 1 = 15 bước ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo N từ 2 đến 16 loài để kiểm chứng số nút rẽ nhánh cam luôn kém số lá lục đúng 1',
            'Bước 1: Cây đối xứng 16 loài cao 4 tầng (log₂16 = 4), nhưng tổng số nút là 1 + 2 + 4 + 8!',
            'Bước 2: Bất kể cây cân đối hay lệch, mỗi bước rẽ đôi chỉ làm số nhóm tăng thêm +1',
            'Bước 3: Muốn đi từ 1 tập hợp gốc sang 16 nhánh đơn lẻ bắt buộc qua 16 − 1 lần tách',
            'Bước 4: Chốt tổng số bước câu hỏi rẽ nhánh của khóa lưỡng phân = 15 bước ★'
          ])}
        `;
        const readout = st < 4
          ? `Khi định danh <b>N = ${nSp} loài</b>: cây khóa lưỡng phân kích hoạt <code>${nSp - 1}</code> nút quyết định rẽ nhánh để tạo <code>${nSp}</code> nhánh tận cùng.`
          : `Bất biến cây nhị phân đầy đủ: với <b>N = 16 loài</b>, tổng số bước câu hỏi rẽ nhánh luôn bằng <code>16 − 1 =</code> <b>15 bước</b>.`;
        return { svg, readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 201: ĐỘNG HỌC NST, CROMATIT & HÀM LƯỢNG ADN (201-1 .. 201-4)
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_201_mitomeio'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt số đợt nguyên phân liên tiếp <code>k</code> của nhóm <code>a = 5</code> tế bào ruồi giấm (<code>2n = 8</code>) để quan sát sự nhân đôi dòng tế bào.',
    '👣 <b>Bước 1/4:</b> Năm tế bào mẹ ban đầu mang sẵn <code>N<sub>đầu</sub> = 5 × 8 = 40</code> NST đơn vốn có (được bảo toàn xuyên suốt các thế hệ!).',
    '🔎 <b>Bước 2/4:</b> Sau <code>k = 4</code> đợt nguyên phân, mỗi tế bào mẹ tạo <code>2⁴ = 16</code> tế bào con ⇒ Tổng cộng có <code>5 × 16 = 80</code> tế bào con.',
    '📐 <b>Bước 3/4:</b> Tổng số NST chứa trong <code>80</code> tế bào con ở cuối đợt 4 là <code>N<sub>cuối</sub> = 80 × 8 = 640</code> NST đơn.',
    '🎯 <b>Bước 4/4:</b> Trừ đi <code>40</code> NST gốc sẵn có, môi trường nội bào đã cung cấp đúng <code>640 − 40 =</code> <b>600 NST đơn</b>!'
  ];

  window.VIZ_REGISTRY['bio_201_mitomeio'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình thoi phân bào nguyên phân ruồi giấm 2n=8 và đếm số NST môi trường cung cấp',
      sliderLabel: 'Số đợt nguyên phân liên tiếp k (từ a = 5 tế bào):',
      min: 1, max: 5, step: 1, initVal: 2,
      formatVal: (k) => `k = ${k} đợt (${5 * Math.pow(2, k)} tế bào con)`,
      stagePreset: (st) => st === 0 ? { val: 2 } : (st === 1 ? { val: 1 } : (st === 2 ? { val: 3 } : { val: 4 })),
      render: (st, kVal) => {
        const nCells = 5 * Math.pow(2, kVal);
        const nTot = nCells * 8;
        const fibers = [-36, -18, 0, 18, 36].map(dy =>
          `<path d="M42,136 Q130,${136 + dy * 1.4} 218,136" fill="none" stroke="var(--border-bright)" stroke-width="1.3" stroke-dasharray="3 2"/>` +
          `<line x1="126" y1="${136 + dy - 7}" x2="134" y2="${136 + dy + 7}" stroke="#7c3aed" stroke-width="2.6" stroke-linecap="round"/>` +
          `<line x1="134" y1="${136 + dy - 7}" x2="126" y2="${136 + dy + 7}" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round"/>`
        ).join('');

        const svg = `
          ${svgTopBar('Thoi Phân Bào Ruồi Giấm (2n = 8) • a = 5 Tế Bào Gốc', 'N(mt) = a·2n·(2ᵏ − 1)')}
          <rect x="16" y="40" width="228" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="130" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Thoi vô sắc &amp; NST kép mặt phẳng xích đạo</text>
          <ellipse cx="130" cy="136" rx="96" ry="56" fill="rgba(2,132,199,0.06)" stroke="#0284c7" stroke-width="1.8"/>
          <circle cx="42" cy="136" r="5" fill="#d97706"/>
          <circle cx="218" cy="136" r="5" fill="#d97706"/>
          <line x1="130" y1="82" x2="130" y2="190" stroke="#10b981" stroke-width="1.2" stroke-dasharray="3 3"/>
          ${fibers}
          <text x="130" y="216" font-size="9.3" font-weight="800" fill="var(--fg)" text-anchor="middle">Sau k = ${kVal} đợt → ${nCells} tế bào con</text>

          <rect x="254" y="40" width="252" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="380" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Bảo toàn NST gốc &amp; Nguyên liệu mới</text>
          <rect x="270" y="68" width="220" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="380" y="88" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'N(đầu) = 5 × 8 = 40 NST sẵn có' : 'Mỗi tế bào con luôn mang 2n = 8 NST'}</text>

          ${st >= 2 ? `<rect x="270" y="107" width="220" height="32" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="380" y="127" font-size="9.3" font-weight="800" fill="#7c3aed" text-anchor="middle">Tại k = 4: Số TB con = 5 × 2⁴ = 80 TB</text>` : `<rect x="270" y="107" width="220" height="32" rx="6" fill="var(--card-alt)" stroke="var(--border)"/><text x="380" y="127" font-size="9.2" font-weight="750" fill="var(--muted)" text-anchor="middle">Ở k = ${kVal}: tổng N(cuối) = ${nTot} NST</text>`}

          ${st >= 3 ? `<rect x="270" y="146" width="220" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="380" y="166" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">N(cuối) = 80 × 8 = 640 NST đơn</text>` : ''}
          ${st === 4 ? `<rect x="270" y="186" width="220" height="35" rx="7" fill="#10b981"/><text x="380" y="208" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">N(mt) = 640 − 40 = 600 NST ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo số đợt nguyên phân k để quan sát số tế bào con tăng theo hàm mũ 2ᵏ',
            'Bước 1: Năm tế bào gốc ban đầu đã có sẵn 5 × 8 = 40 NST đơn không cần môi trường cấp',
            'Bước 2: Sau k = 4 đợt phân bào, tổng số tế bào con tạo thành là 5 × 2⁴ = 80 tế bào',
            'Bước 3: Tám mươi tế bào con chứa tổng cộng 80 × 8 = 640 NST đơn',
            'Bước 4: Lấy N(cuối) − N(đầu) = 640 − 40 chốt môi trường cung cấp 600 NST đơn ★'
          ])}
        `;
        const readout = st < 4
          ? `Ở mức thử <b>k = ${kVal} đợt</b>: tạo ra <code>${nCells}</code> tế bào con chứa tổng cộng <code>${nTot}</code> NST (bao gồm cả <code>40</code> NST gốc).`
          : `Tại <b>k = 4 đợt</b>: <code>5 × 8 × (2⁴ − 1) = 40 × 15 =</code> <b>600 NST đơn</b> do môi trường cung cấp.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 201-2: Finding 2n from Anaphase Simple Chromosome Count */
  window.VARIANT_STAGE_CAPTIONS['201-2'] = {
    title: 'Động Học Tách Tâm Động Ở Kỳ Sau Nguyên Phân (2n Kép → 4n Đơn)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chuyển qua các kỳ của đợt nguyên phân thứ 4 trên thanh trượt để quan sát thời điểm tâm động tách đôi làm số NST đơn tăng vọt.',
      '👣 <b>Bước 1/4:</b> Sau <code>3</code> đợt nguyên phân hoàn tất từ <code>4</code> tế bào gốc, có <code>4 × 2³ = 32</code> tế bào bước vào đợt nguyên phân thứ <code>4</code>.',
      '🔎 <b>Bước 2/4:</b> Tại <b>Kỳ sau</b>, hai cromatit chị em tách nhau hoàn toàn ở tâm động ⇒ Mỗi tế bào chứa <code>4n = 2 × (2n)</code> NST đơn (<code>0</code> cromatit)!',
      '📐 <b>Bước 3/4:</b> Tổng số NST đơn trong cả <code>32</code> tế bào đang ở kỳ sau là <code>32 × 2 × (2n) = 64 × (2n) = 1536</code>.',
      '🎯 <b>Bước 4/4:</b> Chia <code>1536 ÷ 64</code> xác định chính xác bộ NST lưỡng bội của loài là <b>2n = 24</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['201-2'] = function (mountEl) {
    const phases = ['Kỳ đầu (2n kép)', 'Kỳ giữa (2n kép)', 'Kỳ sau (4n đơn!)', 'Kỳ cuối (chia 2 TB)'];
    createBioLab(mountEl, {
      aria: 'Mô phỏng sự tách tâm động ở kỳ sau nguyên phân nâng số NST lên 4n đơn',
      sliderLabel: 'Diễn biến trong đợt nguyên phân thứ 4:',
      min: 0, max: 3, step: 1, initVal: 0,
      formatVal: (idx) => phases[idx],
      stagePreset: (st) => st === 0 ? { val: 0 } : (st === 1 ? { val: 1 } : { val: 2 }),
      render: (st, pIdx) => {
        const isAna = pIdx >= 2;
        const leftGrp = [-28, -10, 10, 28].map(dy =>
          isAna
            ? `<line x1="46" y1="136" x2="86" y2="${136 + dy}" stroke="var(--border-bright)" stroke-width="1.1" stroke-dasharray="2 2"/>` +
              `<line x1="214" y1="136" x2="174" y2="${136 + dy}" stroke="var(--border-bright)" stroke-width="1.1" stroke-dasharray="2 2"/>` +
              `<path d="M92,${136 + dy} L78,${130 + dy} M92,${136 + dy} L78,${142 + dy}" stroke="#059669" stroke-width="2.4" fill="none"/>` +
              `<path d="M168,${136 + dy} L182,${130 + dy} M168,${136 + dy} L182,${142 + dy}" stroke="#0284c7" stroke-width="2.4" fill="none"/>`
            : `<path d="M46,136 Q130,${136 + dy * 1.3} 214,136" fill="none" stroke="var(--border-bright)" stroke-width="1.1" stroke-dasharray="2 2"/>` +
              `<line x1="124" y1="${129 + dy}" x2="136" y2="${143 + dy}" stroke="#7c3aed" stroke-width="2.5"/>` +
              `<line x1="136" y1="${129 + dy}" x2="124" y2="${143 + dy}" stroke="#7c3aed" stroke-width="2.5"/>`
        ).join('');

        const svg = `
          ${svgTopBar('Đợt Nguyên Phân Thứ 4 (32 Tế Bào Đang Phân Chia)', phases[pIdx])}
          <rect x="16" y="40" width="228" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="130" y="56" font-size="9.5" font-weight="800" fill="${isAna ? '#059669' : '#7c3aed'}" text-anchor="middle">${isAna ? 'Kỳ sau: Tâm động tách → 4n NST đơn!' : 'Trước Kỳ sau: 2n NST kép (4n cromatit)'}</text>
          <ellipse cx="130" cy="136" rx="94" ry="54" fill="rgba(16,185,129,0.06)" stroke="${isAna ? '#059669' : '#7c3aed'}" stroke-width="2"/>
          <circle cx="46" cy="136" r="4.5" fill="#d97706"/><circle cx="214" cy="136" r="4.5" fill="#d97706"/>
          ${leftGrp}
          <text x="130" y="216" font-size="9.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Số tế bào đang ở đợt 4: 4 × 2³ = 32 TB</text>

          <rect x="254" y="40" width="252" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="380" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Giải phương trình tổng NST đơn = 1536</text>
          <rect x="270" y="68" width="220" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="380" y="88" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'Hết đợt 3 → Có 4 × 8 = 32 tế bào vào đợt 4' : '4 tế bào gốc trải qua 3 đợt hoàn tất trước đó'}</text>

          ${st >= 2 ? `<rect x="270" y="107" width="220" height="32" rx="6" fill="rgba(5,150,105,0.12)" stroke="#059669"/><text x="380" y="127" font-size="9.3" font-weight="800" fill="#059669" text-anchor="middle">Ở Kỳ sau: 1 tế bào chứa 2 × (2n) NST đơn</text>` : ''}
          ${st >= 3 ? `<rect x="270" y="146" width="220" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="380" y="166" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">32 × 2 × (2n) = 64 × (2n) = 1536</text>` : ''}
          ${st === 4 ? `<rect x="270" y="186" width="220" height="35" rx="7" fill="#10b981"/><text x="380" y="208" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">Bộ NST lưỡng bội 2n = 24 ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo qua các kỳ phân bào để thấy khoảnh khắc NST kép tách đôi ở Kỳ sau',
            'Bước 1: Sau 3 đợt nguyên phân đầu tiên, có 4 × 2³ = 32 tế bào bước vào đợt thứ 4',
            'Bước 2: Tại Kỳ sau, mỗi NST kép tách thành 2 NST đơn ⇒ Mỗi tế bào có 4n NST đơn!',
            'Bước 3: Thiết lập phương trình cho 32 tế bào: 32 × (2 × 2n) = 1536 NST đơn',
            'Bước 4: Chia 1536 ÷ 64 chốt bộ NST lưỡng bội của loài là 2n = 24 ★'
          ])}
        `;
        const readout = st < 4
          ? `Đang quan sát <b>${phases[pIdx]}</b> trên nhóm <code>32</code> tế bào tham gia đợt phân bào thứ 4.`
          : `<code>1536</code> NST đơn ở Kỳ sau đợt 4 chia đều về <code>64</code> tế bào con cuối đợt 4 ⇒ <b>2n = 24</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 201-3: Spermatogenesis vs Oogenesis & Polar Bodies */
  window.VARIANT_STAGE_CAPTIONS['201-3'] = {
    title: 'Bất Đối Xứng Giảm Phân Đực – Cái, Cầu Nối Hợp Tử & Đếm Số Thể Cực',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt số tế bào sinh tinh tham gia giảm phân để quan sát cầu nối thụ tinh sang số trứng và thể cực.',
      '👣 <b>Bước 1/4:</b> <code>25</code> tế bào sinh tinh tạo <code>25 × 4 = 100</code> tinh trùng; hiệu suất thụ tinh <code>8%</code> tạo ra đúng <code>8</code> hợp tử.',
      '🔎 <b>Bước 2/4:</b> Cầu nối bất biến: <code>8</code> hợp tử cần chính xác <code>8</code> trứng được thụ tinh! Với hiệu suất trứng <code>50%</code>, tổng số trứng là <code>8 ÷ 0,5 = 16</code>.',
      '📐 <b>Bước 3/4:</b> Mỗi tế bào sinh trứng giảm phân chỉ tạo <code>1</code> trứng lớn và <code>3</code> thể cực ⇒ Đã có <code>16</code> tế bào sinh trứng giảm phân!',
      '🎯 <b>Bước 4/4:</b> Tổng số thể cực (thể định hướng) được tạo ra là <code>16 × 3 =</code> <b>48 thể cực</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['201-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Sơ đồ so sánh giảm phân tạo tinh trùng có đuôi và giảm phân tạo trứng kèm 3 thể cực',
      sliderLabel: 'Số tế bào sinh tinh giảm phân (H<sub>tt</sub> = 8%, H<sub>trứng</sub> = 50%):',
      min: 10, max: 35, step: 5, initVal: 15,
      formatVal: (n) => `${n} TB sinh tinh (${n * 4} tinh trùng)`,
      stagePreset: (st) => st === 0 ? { val: 15 } : { val: 25 },
      render: (st, nSpCell) => {
        const nSperm = nSpCell * 4;
        const nZyg = nSperm * 0.08;
        const nEggs = nZyg / 0.5;
        const spIcons = [56, 82, 108, 134].map(sx =>
          `<line x1="96" y1="118" x2="${sx}" y2="142" stroke="var(--border-bright)" stroke-width="1.1"/>` +
          `<ellipse cx="${sx}" cy="148" rx="4.8" ry="6.2" fill="#0284c7"/>` +
          `<path d="M${sx},154 Q${sx - 4},162 ${sx + 2},170" fill="none" stroke="#0284c7" stroke-width="1.4"/>`
        ).join('');

        const svg = `
          ${svgTopBar('Giảm Phân Đực (1 → 4 Tinh Trùng) ↔ Cái (1 → 1 Trứng + 3 Thể Cực)', '2n = 38')}
          <rect x="16" y="40" width="488" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <path d="M28,60 L164,60 L164,216 L28,216 Z" fill="rgba(2,132,199,0.09)" stroke="#0284c7" stroke-width="1.6"/>
          <text x="96" y="78" font-size="9.5" font-weight="900" fill="#0284c7" text-anchor="middle">Bên Đực (${nSpCell} TB)</text>
          <circle cx="96" cy="103" r="14" fill="rgba(2,132,199,0.28)" stroke="#0284c7" stroke-width="1.5"/>
          <text x="96" y="107" font-size="8.9" font-weight="800" fill="var(--fg)" text-anchor="middle">1♂</text>
          ${spIcons}
          <text x="96" y="186" font-size="9.3" font-weight="800" fill="var(--fg)" text-anchor="middle">${nSperm} tinh trùng</text>
          <text x="96" y="203" font-size="8.9" font-weight="750" fill="#0284c7" text-anchor="middle">Thụ tinh 8% → ${nZyg.toFixed(1)} HT</text>

          <path d="M166,138 L184,138 M179,134 L184,138 L179,142" stroke="#d97706" stroke-width="1.8" fill="none"/>
          <path d="M186,96 L320,96 L320,180 L186,180 Z" fill="rgba(217,119,6,0.12)" stroke="#d97706" stroke-width="1.8"/>
          <text x="253" y="116" font-size="9.5" font-weight="900" fill="#d97706" text-anchor="middle">Trạm Cầu Nối Hợp Tử</text>
          <text x="253" y="140" font-size="10.5" font-weight="900" fill="var(--fg)" text-anchor="middle">${st >= 1 ? '8 Hợp tử = 8 Trứng TT' : `${nZyg.toFixed(1)} Hợp tử`}</text>
          <text x="253" y="162" font-size="8.9" font-weight="750" fill="var(--muted)" text-anchor="middle">1 Tinh trùng + 1 Trứng</text>
          <path d="M338,138 L322,138 M327,134 L322,138 L327,142" stroke="#d97706" stroke-width="1.8" fill="none"/>

          <path d="M340,60 L492,60 L492,216 L340,216 Z" fill="${st === 4 ? 'rgba(16,185,129,0.14)' : 'rgba(124,58,237,0.09)'}" stroke="${st === 4 ? '#10b981' : '#7c3aed'}" stroke-width="${st === 4 ? '2.4' : '1.6'}"/>
          <text x="416" y="78" font-size="9.5" font-weight="900" fill="${st === 4 ? '#059669' : '#7c3aed'}" text-anchor="middle">Bên Cái (H(trứng)=50%)</text>
          <circle cx="382" cy="126" r="19" fill="rgba(236,72,153,0.28)" stroke="#db2777" stroke-width="1.8"/>
          <circle cx="382" cy="126" r="5" fill="#be185d" opacity="0.45"/>
          <text x="382" y="156" font-size="8.9" font-weight="800" fill="#db2777" text-anchor="middle">1 Trứng</text>
          <circle cx="436" cy="110" r="5.5" fill="#7c3aed"/><circle cx="454" cy="126" r="5.5" fill="#7c3aed"/><circle cx="436" cy="142" r="5.5" fill="#7c3aed"/>
          <text x="450" y="162" font-size="8.9" font-weight="800" fill="#7c3aed" text-anchor="middle">3 Thể cực</text>
          <text x="416" y="184" font-size="9.2" font-weight="800" fill="var(--fg)" text-anchor="middle">${st >= 2 ? '16 Trứng (16 TB mẹ)' : `Cần ${nEggs.toFixed(1)} trứng`}</text>
          <text x="416" y="204" font-size="10" font-weight="900" fill="${st === 4 ? '#059669' : '#7c3aed'}" text-anchor="middle">${st === 4 ? '48 Thể cực ★' : (st >= 3 ? '16 × 3 thể cực' : 'Tế bào chất dồn trứng')}</text>

          ${svgStageBanner(st, [
            'Bước 0: Kéo số tế bào sinh tinh để thấy tỉ lệ bất đối xứng 4 tinh trùng vs 1 trứng + 3 thể cực',
            'Bước 1: 25 tế bào sinh tinh → 100 tinh trùng; thụ tinh 8% tạo ra đúng 8 hợp tử',
            'Bước 2: Có 8 trứng thụ tinh chiếm 50% tổng trứng ⇒ Có 16 trứng từ 16 tế bào sinh trứng',
            'Bước 3: Mỗi tế bào sinh trứng giảm phân tạo 1 trứng hữu thụ kèm 3 thể cực tiêu biến',
            'Bước 4: Nhân 16 tế bào sinh trứng × 3 chốt tổng cộng 48 thể cực ★'
          ])}
        `;
        const readout = st < 4
          ? `Thử với <b>${nSpCell} tế bào sinh tinh</b>: tạo <code>${nSperm}</code> tinh trùng → <code>${nZyg.toFixed(1)}</code> hợp tử (ứng với <code>${nEggs.toFixed(1)}</code> tế bào sinh trứng).`
          : `Từ <code>25</code> TB sinh tinh → <code>8</code> hợp tử → <code>16</code> TB sinh trứng ⇒ tạo ra đúng <b>48 thể cực</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 201-4: Germ Cell Mitosis + Meiosis & Picogram DNA Content */
  window.VARIANT_STAGE_CAPTIONS['201-4'] = {
    title: 'Toàn Tuyến Vùng Sinh Sản → Vùng Chín & Biến Thiên Hàm Lượng ADN (2c → 4c → 2c → 1c)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt số đợt nguyên phân <code>k</code> ở vùng sinh sản của 1 tế bào mầm (<code>2n = 20, 2c = 6,0 pg</code>) trước khi giảm phân.',
      '👣 <b>Bước 1/4:</b> Nguyên phân <code>k</code> đợt cần <code>(2ᵏ − 1)×20</code> NST; giảm phân của <code>2ᵏ</code> tế bào sinh tinh cần thêm <code>2ᵏ×20</code> NST (chỉ nhân đôi 1 lần!).',
      '🔎 <b>Bước 2/4:</b> Giải <code>(2·2ᵏ − 1) × 20 = 1260 ⇒ 2·2ᵏ − 1 = 63 ⇒ 2ᵏ = 32</code> tế bào sinh tinh (<code>k = 5</code> đợt nguyên phân).',
      '📐 <b>Bước 3/4:</b> <code>32</code> tế bào sinh tinh giảm phân tạo <code>32 × 4 = 128</code> tinh trùng; mỗi tinh trùng đơn bội <code>n</code> mang hàm lượng ADN <code>1c = 6,0 ÷ 2 = 3,0 pg</code>.',
      '🎯 <b>Bước 4/4:</b> Tổng hàm lượng ADN nhân trong cả <code>128</code> tinh trùng bằng <code>128 × 3,0 =</code> <b>384 pg</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['201-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Đồ thị hàm lượng ADN nhân 2c 4c 1c và tổng nguyên liệu NST vùng sinh sản đến vùng chín',
      sliderLabel: 'Số đợt nguyên phân vùng sinh sản thử nghiệm k:',
      min: 2, max: 6, step: 1, initVal: 3,
      formatVal: (k) => `k = ${k} đợt (${Math.pow(2, k)} TB sinh tinh)`,
      stagePreset: (st) => st === 0 ? { val: 3 } : (st === 1 ? { val: 4 } : { val: 5 }),
      render: (st, kVal) => {
        const twoK = Math.pow(2, kVal);
        const envNst = (2 * twoK - 1) * 20;
        const nSperm = twoK * 4;
        const svg = `
          ${svgTopBar('Đồ Thị Hàm Lượng ADN 1 Nhân (2c = 6,0 pg) & Tinh Trùng', '2n = 20')}
          <rect x="16" y="40" width="230" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="131" y="56" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">Biến thiên ADN qua Giảm phân (pg)</text>
          <line x1="48" y1="74" x2="48" y2="196" stroke="var(--muted)" stroke-width="1.2"/>
          <line x1="44" y1="196" x2="232" y2="196" stroke="var(--fg)" stroke-width="1.2"/>
          <line x1="48" y1="89" x2="228" y2="89" stroke="var(--border)" stroke-width="0.9" stroke-dasharray="3 3"/>
          <line x1="48" y1="135" x2="228" y2="135" stroke="var(--border)" stroke-width="0.9" stroke-dasharray="3 3"/>
          <line x1="48" y1="165" x2="228" y2="165" stroke="var(--border)" stroke-width="0.9" stroke-dasharray="3 3"/>
          <text x="42" y="92" font-size="8.8" font-weight="800" fill="#dc2626" text-anchor="end">12</text>
          <text x="42" y="138" font-size="8.8" font-weight="800" fill="#0284c7" text-anchor="end">6</text>
          <text x="42" y="168" font-size="8.8" font-weight="800" fill="#059669" text-anchor="end">3</text>
          <polyline points="52,135 84,135 106,89 144,89 144,135 184,135 184,165 226,165" fill="none" stroke="#0284c7" stroke-width="2.6"/>
          <circle cx="68" cy="135" r="3.5" fill="#0284c7"/>
          <circle cx="125" cy="89" r="3.5" fill="#dc2626"/>
          <circle cx="164" cy="135" r="3.5" fill="#7c3aed"/>
          <circle cx="206" cy="165" r="4" fill="#059669"/>
          <ellipse cx="218" cy="181" rx="4.5" ry="3" fill="#059669"/><path d="M213,181 Q204,179 199,184" fill="none" stroke="#059669" stroke-width="1.3"/>
          <text x="68" y="126" font-size="8.8" font-weight="800" fill="#0284c7" text-anchor="middle">2c</text>
          <text x="125" y="81" font-size="8.8" font-weight="800" fill="#dc2626" text-anchor="middle">4c (GP I)</text>
          <text x="204" y="156" font-size="8.9" font-weight="900" fill="#059669" text-anchor="middle">1c = 3 pg</text>
          <text x="134" y="218" font-size="8.8" font-weight="750" fill="var(--muted)" text-anchor="middle">G₁(6) → S → GP I(12) → GP II → Giao tử(3)</text>

          <rect x="256" y="40" width="250" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="381" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Truy tìm k từ N(mt) tổng = 1260 NST</text>
          <rect x="272" y="68" width="218" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="381" y="88" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'N(mt) = [(2ᵏ − 1) + 2ᵏ] × 20 = (2·2ᵏ − 1)×20' : `Thử k = ${kVal} → N(mt) tổng = ${envNst} NST`}</text>

          ${st >= 2 ? `<rect x="272" y="107" width="218" height="32" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="381" y="127" font-size="9.2" font-weight="800" fill="#7c3aed" text-anchor="middle">2·2ᵏ − 1 = 1260 ÷ 20 = 63 ⇒ 2ᵏ = 32 (k=5)</text>` : ''}
          ${st >= 3 ? `<rect x="272" y="146" width="218" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="381" y="166" font-size="9.2" font-weight="800" fill="#d97706" text-anchor="middle">32 TB sinh tinh → 128 tinh trùng × 3,0 pg</text>` : ''}
          ${st === 4 ? `<rect x="272" y="186" width="218" height="35" rx="7" fill="#10b981"/><text x="381" y="208" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">Tổng ADN tinh trùng = 384 pg ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo số đợt k để tìm điểm khớp tổng 1260 NST môi trường cấp cho cả NP và GP',
            'Bước 1: Cộng nguyên liệu NP (2ᵏ−1)·2n và nguyên liệu 1 lần nhân đôi GP (2ᵏ·2n)',
            'Bước 2: Giải (2·2ᵏ − 1) × 20 = 1260 tìm được 2ᵏ = 32 tế bào sinh tinh (k = 5)',
            'Bước 3: Tạo 32 × 4 = 128 tinh trùng, mỗi tinh trùng đơn bội chứa 1c = 3,0 pg ADN',
            'Bước 4: Nhân 128 × 3,0 pg chốt tổng hàm lượng ADN nhân = 384 pg ★'
          ])}
        `;
        const readout = st < 4
          ? `Khi thử <b>k = ${kVal} đợt</b>: tổng NST môi trường cung cấp cho cả hai vùng là <code>${envNst}</code> NST (tạo <code>${nSperm}</code> tinh trùng).`
          : `Khớp <code>1260</code> NST tại <b>k = 5</b> (<code>128</code> tinh trùng × <code>3,0 pg</code>) ⇒ tổng ADN bằng <b>384 pg</b>.`;
        return { svg, readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 202: NHÂN ĐÔI BÁN BẢO TOÀN ¹⁵N/¹⁴N, DỊCH MÃ & ĐỘT BIẾN ĐIỂM (202-1..4)
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_202_replictx'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt qua từng thế hệ thí nghiệm của <code>3</code> vi khuẩn *E. coli* (gốc <code>¹⁵N/¹⁵N</code>) để quan sát ống ly tâm <code>CsCl</code> và chạc nhân đôi chữ Y.',
    '👣 <b>Bước 1/4:</b> Thế hệ <code>0</code> có <code>3</code> phân tử nặng <code>¹⁵N/¹⁵N</code> gồm đúng <code>6</code> sợi mạch đơn <code>¹⁵N</code> (6 sợi này không bao giờ mất đi!).',
    '🔎 <b>Bước 2/4:</b> Sau <code>4</code> thế hệ trong <code>¹⁴N</code>: có <code>3 × 2⁴ = 48</code> ADN (<code>96</code> mạch đơn), gồm <code>6</code> mạch đơn <code>¹⁵N</code> và <code>96 − 6 = 90</code> mạch đơn <code>¹⁴N</code>!',
    '📐 <b>Bước 3/4:</b> Đảo sang môi trường <code>¹⁵N</code> ở thế hệ thứ <code>5</code>: cả <code>96</code> mạch đơn tách ở chạc chữ Y và mỗi mạch lắp thêm <code>1</code> mạch mới <code>¹⁵N</code>!',
    '🎯 <b>Bước 4/4:</b> Sáu mạch <code>¹⁵N</code> tạo <code>6</code> ADN nặng; toàn bộ <code>90</code> mạch khuôn <code>¹⁴N</code> ghép với <code>¹⁵N</code> mới tạo đúng <b>90 phân tử ADN lai ¹⁵N/¹⁴N</b>!'
  ];

  window.VIZ_REGISTRY['bio_202_replictx'] = function (mountEl) {
    const genStates = [
      { lbl: 'Thế hệ 0 (Gốc ¹⁵N)', heavy: 3, hyb: 0, light: 0 },
      { lbl: 'Thế hệ 1 (trong ¹⁴N)', heavy: 0, hyb: 6, light: 0 },
      { lbl: 'Thế hệ 2 (trong ¹⁴N)', heavy: 0, hyb: 6, light: 6 },
      { lbl: 'Thế hệ 3 (trong ¹⁴N)', heavy: 0, hyb: 6, light: 18 },
      { lbl: 'Thế hệ 4 (trong ¹⁴N)', heavy: 0, hyb: 6, light: 42 },
      { lbl: 'Thế hệ 5 (Đảo về ¹⁵N!)', heavy: 6, hyb: 90, light: 0 }
    ];

    createBioLab(mountEl, {
      aria: 'Ống ly tâm thang nồng độ CsCl Meselson-Stahl kèm chạc ba tái bản ADN mạch dẫn đầu và Okazaki',
      sliderLabel: 'Thế hệ nhân đôi của 3 vi khuẩn E. coli:',
      min: 0, max: 4, step: 1, initVal: 1,
      formatVal: (g, _m, st) => st === 4 ? genStates[5].lbl : genStates[g].lbl,
      stagePreset: (st) => st === 0 ? { val: 1 } : (st === 1 ? { val: 0 } : (st >= 2 ? { val: 4 } : { val: 2 })),
      render: (st, gSlider) => {
        const gIdx = st === 4 ? 5 : gSlider;
        const cur = genStates[gIdx];
        const tot = cur.heavy + cur.hyb + cur.light;
        const newCol = gIdx === 5 ? '#dc2626' : '#0284c7';

        const band = (y, cnt, col, tag) => cnt <= 0 ? '' : `
          <polygon points="44,${y} 108,${y} 108,${y + Math.max(6, Math.min(14, 5 + Math.round((cnt / tot) * 10)))} 44,${y + Math.max(6, Math.min(14, 5 + Math.round((cnt / tot) * 10)))}" fill="${col}"/>
          <text x="76" y="${y - 3}" font-size="8.4" font-weight="800" fill="${col}" text-anchor="middle">${tag}</text>
        `;

        const svg = `
          ${svgTopBar('Ống Ly Tâm CsCl Meselson–Stahl & Chạc Chữ Y', cur.lbl)}
          <rect x="16" y="40" width="234" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="76" y="56" font-size="9" font-weight="800" fill="var(--fg)" text-anchor="middle">Ống CsCl</text>
          <text x="184" y="56" font-size="9" font-weight="800" fill="var(--fg)" text-anchor="middle">Chạc tái bản Y</text>

          <ellipse cx="76" cy="70" rx="34" ry="4.5" fill="rgba(2,132,199,0.12)" stroke="var(--fg)" stroke-width="1.6"/>
          <path d="M42,70 L42,174 A34,20 0 0,0 110,174 L110,70" fill="rgba(2,132,199,0.08)" stroke="var(--fg)" stroke-width="1.8"/>
          <path d="M43,82 Q76,86 109,82" fill="none" stroke="#0284c7" stroke-width="1.2"/>
          ${band(102, cur.light, '#0284c7', '¹⁴N/¹⁴N')}
          ${band(136, cur.hyb, '#059669', '¹⁵N/¹⁴N')}
          ${band(168, cur.heavy, '#dc2626', '¹⁵N/¹⁵N')}

          <line x1="180" y1="68" x2="180" y2="114" stroke="#dc2626" stroke-width="2.6"/>
          <line x1="190" y1="68" x2="190" y2="114" stroke="${gIdx >= 2 ? '#0284c7' : '#dc2626'}" stroke-width="2.6"/>
          <line x1="181" y1="78" x2="189" y2="78" stroke="var(--muted)" stroke-width="1.3"/>
          <line x1="181" y1="92" x2="189" y2="92" stroke="var(--muted)" stroke-width="1.3"/>
          <line x1="181" y1="106" x2="189" y2="106" stroke="var(--muted)" stroke-width="1.3"/>

          <path d="M180,114 L144,178" fill="none" stroke="#dc2626" stroke-width="2.5"/>
          <path d="M190,114 L226,178" fill="none" stroke="${gIdx >= 2 ? '#0284c7' : '#dc2626'}" stroke-width="2.5"/>
          <path d="M153,178 L181,128 M176,130 L181,128 L181,134" fill="none" stroke="${newCol}" stroke-width="2.1"/>
          <path d="M191,130 L202,150 M198,149 L202,150 L203,146" fill="none" stroke="${newCol}" stroke-width="2"/>
          <path d="M206,158 L217,178 M213,177 L217,178 L218,174" fill="none" stroke="${newCol}" stroke-width="2"/>
          <text x="185" y="196" font-size="8.6" font-weight="800" fill="${newCol}" text-anchor="middle">Mạch dẫn &amp; Okazaki</text>

          <text x="133" y="220" font-size="9.1" font-weight="750" fill="var(--muted)" text-anchor="middle">Tổng phân tử ADN hiện có: ${tot}</text>

          <rect x="258" y="40" width="248" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="382" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Phương pháp Bảo toàn Mạch đơn!</text>
          <rect x="274" y="68" width="216" height="32" rx="6" fill="var(--card-alt)" stroke="#dc2626"/>
          <text x="382" y="88" font-size="9.2" font-weight="800" fill="#dc2626" text-anchor="middle">${st >= 1 ? 'Gốc: 3 ADN ¹⁵N/¹⁵N = 6 sợi mạch đơn ¹⁵N' : 'Mỗi ADN kép tách 2 mạch khuôn ở chạc Y'}</text>

          ${st >= 2 ? `<rect x="274" y="107" width="216" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/><text x="382" y="127" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">Hết đợt 4 (¹⁴N): 6 sợi ¹⁵N + 90 sợi ¹⁴N</text>` : `<rect x="274" y="107" width="216" height="32" rx="6" fill="var(--card-alt)" stroke="var(--border)"/><text x="382" y="127" font-size="9.1" font-weight="700" fill="var(--muted)" text-anchor="middle">Đang ở ${cur.lbl}: ${cur.hyb} lai, ${cur.light} nhẹ</text>`}

          ${st >= 3 ? `<rect x="274" y="146" width="216" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="382" y="166" font-size="9.2" font-weight="800" fill="#d97706" text-anchor="middle">Đợt 5 sang ¹⁵N: mỗi sợi ¹⁴N + 1 sợi ¹⁵N mới!</text>` : ''}
          ${st === 4 ? `<rect x="274" y="186" width="216" height="35" rx="7" fill="#10b981"/><text x="382" y="208" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">Vạch lai ¹⁵N/¹⁴N = 90 phân tử ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo qua 4 thế hệ đầu trong ¹⁴N để thấy ADN nhẹ tăng lên còn ADN lai giữ mức 6',
            'Bước 1: Ba phân tử gốc chứa đúng 6 mạch đơn ¹⁵N được bảo tồn nguyên vẹn mãi mãi',
            'Bước 2: Hết thế hệ 4 có 48 ADN = 96 mạch đơn ⇒ có 6 mạch ¹⁵N và 90 mạch ¹⁴N',
            'Bước 3: Chuyển về ¹⁵N nhân đôi 1 lần: tất cả 90 mạch khuôn ¹⁴N đều ghép với mạch mới ¹⁵N!',
            'Bước 4: Thu được 6 ADN nặng và đúng 90 phân tử ADN lai tỷ trọng trung gian ★'
          ])}
        `;
        const readout = st < 4
          ? `Tại <b>${cur.lbl}</b>: có <code>${cur.heavy}</code> nặng, <code>${cur.hyb}</code> lai và <code>${cur.light}</code> nhẹ (hãy xét khi chuyển ngược cả 48 ADN sang <code>¹⁵N</code>!).`
          : `Sau 1 thế hệ đảo sang <code>¹⁵N</code>: <code>6</code> phân tử nặng (<code>¹⁵N/¹⁵N</code>), <b>90 phân tử lai (<code>¹⁵N/¹⁴N</code>)</b> và <code>0</code> phân tử nhẹ.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 202-2: Polyribosome Translation Kinetics (50S+30S + Pearl-Chain Polypeptides) */
  window.VARIANT_STAGE_CAPTIONS['202-2'] = {
    title: 'Băng Chuyền Dịch Mã Polyribosome (6 Ribôxôm 50S+30S Cách Đều Δd = 204 Å)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt thời gian dịch mã <code>t (giây)</code> để quan sát đoàn tàu <code>6</code> ribôxôm trượt từ <code>5\'-AUG</code> tới <code>UAA-3\'</code> kéo dài chuỗi ngọc axit amin.',
      '👣 <b>Bước 1/4:</b> Mỗi bộ ba dài <code>3 × 3,4 = 10,2 Å</code> ⇒ Vận tốc trượt <code>10 bộ ba/giây</code> bằng đúng <code>v = 102 Å/giây</code>!',
      '🔎 <b>Bước 2/4:</b> Thời gian để riêng ribôxôm đầu tiên (<code>Rb₁</code>) trượt hết vùng mã hóa <code>L = 4590 Å</code> là <code>t₁ = 4590 ÷ 102 = 45 giây</code>.',
      '📐 <b>Bước 3/4:</b> Sáu ribôxôm chỉ có <code>6 − 1 = 5</code> khoảng cách ở giữa ⇒ <code>Rb₆</code> đi sau <code>Rb₁</code> đoạn <code>5 × 204 = 1020 Å</code> (trễ <code>10 giây</code>).',
      '🎯 <b>Bước 4/4:</b> Tổng thời gian từ lúc <code>Rb₁</code> chạm <code>AUG</code> tới khi <code>Rb₆</code> rời khỏi <code>UAA</code> là <code>45 + 10 =</code> <b>55 giây</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['202-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô phỏng polyribosome 6 hạt hai tiểu phần 50S và 30S trượt trên mARN tổng hợp chuỗi ngọc polipeptit',
      sliderLabel: 'Thời điểm dịch mã t (giây):',
      min: 10, max: 50, step: 5, initVal: 20,
      formatVal: (t, _m, st) => `t = ${st === 4 ? 55 : t} giây`,
      stagePreset: (st) => st === 0 ? { val: 20 } : (st === 1 ? { val: 25 } : (st === 2 ? { val: 45 } : { val: 35 })),
      render: (st, tSlider) => {
        const t = st === 4 ? 55 : tSlider;
        const xAug = 62, xUaa = 442;
        const spanPx = xUaa - xAug;
        const rbHtml = [];
        for (let i = 0; i < 6; i++) {
          const posAng = (t - i * 2) * 102;
          if (posAng >= 0 && posAng <= 4590) {
            const rx = xAug + (posAng / 4590) * spanPx;
            const nBeads = Math.max(1, Math.round((posAng / 4590) * 5));
            let beads = '';
            for (let b = 1; b <= nBeads; b++) {
              beads += `<circle cx="${(rx - 3 + (b % 2) * 5).toFixed(1)}" cy="${110 - b * 8}" r="3.1" fill="#10b981" stroke="#047857" stroke-width="0.8"/>`;
            }
            rbHtml.push(`
              <path d="M${rx.toFixed(1)},112 L${rx.toFixed(1)},${110 - nBeads * 8}" stroke="#059669" stroke-width="1.6" fill="none"/>
              ${beads}
              <ellipse cx="${rx.toFixed(1)}" cy="119" rx="11" ry="7.5" fill="#7c3aed"/>
              <ellipse cx="${rx.toFixed(1)}" cy="131" rx="9" ry="4.8" fill="#0284c7"/>
              <text x="${rx.toFixed(1)}" y="150" font-size="8.7" font-weight="800" fill="var(--fg)" text-anchor="middle">R${i + 1}</text>
            `);
          } else if (posAng > 4590) {
            const fx = 300 + i * 26;
            rbHtml.push(`
              <path d="M${fx},94 Q${fx + 6},78 ${fx},64" stroke="#10b981" stroke-width="2" fill="none"/>
              <circle cx="${fx + 1}" cy="92" r="3" fill="#10b981"/>
              <circle cx="${fx + 3}" cy="83" r="3" fill="#10b981"/>
              <circle cx="${fx + 2}" cy="74" r="3" fill="#10b981"/>
              <circle cx="${fx}" cy="65" r="3" fill="#059669"/>
            `);
          }
        }

        const svg = `
          ${svgTopBar('Polysome 6 Ribôxôm (50S+30S) Trên mARN (L = 4590 Å)', 'v = 10 bộ ba/s')}
          <rect x="16" y="40" width="488" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="26" y="122" font-size="8.9" font-weight="800" fill="#d97706">5'</text>
          <text x="488" y="122" font-size="8.9" font-weight="800" fill="#d97706">3'</text>
          <line x1="36" y1="126" x2="482" y2="126" stroke="#d97706" stroke-width="3.8" stroke-linecap="round"/>
          <rect x="44" y="116" width="34" height="19" rx="4" fill="#059669"/>
          <text x="61" y="129" font-size="9" font-weight="900" fill="#ffffff" text-anchor="middle">AUG</text>
          <rect x="426" y="116" width="34" height="19" rx="4" fill="#dc2626"/>
          <text x="443" y="129" font-size="9" font-weight="900" fill="#ffffff" text-anchor="middle">UAA</text>
          ${rbHtml.join('')}

          <rect x="34" y="168" width="212" height="52" rx="7" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="140" y="187" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'v = 10 × (3 × 3,4) = 102 Å/giây' : '1 bộ ba = 3 rNu = 3 × 3,4 = 10,2 Å'}</text>
          <text x="140" y="206" font-size="9.1" font-weight="750" fill="var(--fg)" text-anchor="middle">${st >= 2 ? 't₁ = 4590 ÷ 102 = 45 giây (Rb₁ xong)' : 'Mỗi ribôxôm nối dài 1 chuỗi polipeptit'}</text>

          <rect x="264" y="168" width="222" height="52" rx="7" fill="${st === 4 ? '#10b981' : 'var(--card-alt)'}" stroke="${st === 4 ? '#10b981' : '#7c3aed'}"/>
          <text x="375" y="187" font-size="9.2" font-weight="800" fill="${st === 4 ? '#ffffff' : '#7c3aed'}" text-anchor="middle">${st >= 3 ? 'Độ trễ Rb₆: 5 × 204 ÷ 102 = 10 giây' : '6 ribôxôm có (6 − 1) = 5 khoảng cách Δd'}</text>
          <text x="375" y="207" font-size="10" font-weight="900" fill="${st === 4 ? '#ffffff' : 'var(--fg)'}" text-anchor="middle">${st === 4 ? 'Tổng thời gian T = 45 + 10 = 55 s ★' : `Đang mô phỏng tại mốc t = ${t} giây`}</text>

          ${svgStageBanner(st, [
            'Bước 0: Kéo thời gian t để thấy đoàn 6 ribôxôm (50S+30S) trượt và đính hạt axit amin',
            'Bước 1: Đổi vận tốc sang Å/giây: 10 bộ ba/s × 3 rNu × 3,4 Å = 102 Å/giây',
            'Bước 2: Tại t = 45 s, Rb₁ vừa trượt hết 4590 Å để rời khỏi bộ ba kết thúc UAA',
            'Bước 3: Sáu ribôxôm cách nhau 5 khoảng 204 Å = 1020 Å ⇒ Rb₆ về đích trễ hơn Rb₁ đúng 10 s',
            'Bước 4: Tổng thời gian hoàn tất cả đoàn polyribosome là 45 + 10 = 55 giây ★'
          ])}
        `;
        const readout = st < 4
          ? `Tại <b>t = ${t} giây</b>: các ribôxôm hai tiểu phần đang trượt đều với khoảng cách <code>Δd = 204 Å</code> (<code>20</code> bộ ba).`
          : `Tại <b>T = 55 giây</b>: ribôxôm cuối cùng (<code>Rb₆</code>) vừa rời khỏi <code>UAA</code>, giải phóng đủ <code>6</code> chuỗi polipeptit!`;
        return { svg, readout };
      }
    });
  };

  /* Variant 202-3: Point Mutation Bb Replication & Hydrogen Bonds (Duplex Codon Comparison) */
  window.VARIANT_STAGE_CAPTIONS['202-3'] = {
    title: 'Đối Chiếu Cặp Bazơ Đột Biến Điểm Trên Cặp Gen Bb Qua 3 Đợt Nhân Đôi (6727 Guanin)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chuyển chế độ loại đột biến điểm thử nghiệm ở vị trí điểm nóng của alen <code>b</code> để đối chiếu lượng Guanin môi trường cấp.',
      '👣 <b>Bước 1/4:</b> Alen bình thường <code>B</code> có <code>1200</code> cặp (<code>N<sub>B</sub> = 2400</code>) và <code>%A = 30%</code> ⇒ <code>A<sub>B</sub> = 720, G<sub>B</sub> = 480</code> (<code>H<sub>B</sub> = 2880</code>).',
      '🔎 <b>Bước 2/4:</b> Cặp gen <code>Bb</code> cùng nhân đôi <code>3</code> đợt cần <code>(2³ − 1)(G<sub>B</sub> + G<sub>b</sub>) = 6727 ⇒ G<sub>B</sub> + G<sub>b</sub> = 6727 ÷ 7 = 961</code>.',
      '📐 <b>Bước 3/4:</b> Rút ra <code>G<sub>b</sub> = 961 − 480 = 481</code>; vì chiều dài không đổi (<code>N<sub>b</sub> = 2400</code>), đột biến là <b>thay 1 cặp A=T bằng 1 cặp G≡X</b>!',
      '🎯 <b>Bước 4/4:</b> Dùng bất biến <code>H<sub>b</sub> = N<sub>b</sub> + G<sub>b</sub> = 2400 + 481</code> chốt liên kết hiđro của alen <code>b</code> bằng <b>2881</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['202-3'] = function (mountEl) {
    const mutTypes = [
      { name: 'Chưa đột biến: A=T (2 nối)', dG: 0, pair: 'A=T', hb: 2, col: '#0284c7' },
      { name: 'Thay G≡X → A=T (G_b = 479)', dG: -1, pair: 'A=T', hb: 2, col: '#d97706' },
      { name: 'Thay A=T → G≡X (G_b = 481)', dG: 1, pair: 'G≡X', hb: 3, col: '#059669' }
    ];
    createBioLab(mountEl, {
      aria: 'Đối chiếu trình tự mạch kép ADN alen gốc B và alen đột biến điểm thay cặp A-T bằng G-X',
      modes: ['Gốc (A=T)', 'Thay G–X → A–T', 'Thay A–T → G–X'],
      initMode: 0,
      sliderLabel: 'Số đợt nhân đôi của cặp gen Bb:',
      min: 1, max: 4, step: 1, initVal: 2,
      formatVal: (k) => `k = ${k} đợt (2ᵏ−1 = ${Math.pow(2, k) - 1})`,
      stagePreset: (st) => st === 0 ? { val: 2, mode: 0 } : (st <= 2 ? { val: 3, mode: 1 } : { val: 3, mode: 2 }),
      render: (st, kVal, mode) => {
        const m = mutTypes[mode];
        const Gb = 480 + m.dG;
        const Ab = 720 - m.dG;
        const gSupply = (Math.pow(2, kVal) - 1) * (480 + Gb);

        const ladderRungs = (yTop, isMut) => [64, 98, 132, 166, 200].map((rx, idx) => {
          const hot = idx === 2;
          const threeH = hot ? (isMut ? m.hb === 3 : false) : (idx % 2 === 1);
          const col = hot && isMut ? m.col : '#0284c7';
          return `
            <circle cx="${rx}" cy="${yTop}" r="3.2" fill="${col}"/>
            <circle cx="${rx}" cy="${yTop + 26}" r="3.2" fill="${col}"/>
            <line x1="${rx - 2}" y1="${yTop + 4}" x2="${rx - 2}" y2="${yTop + 22}" stroke="${col}" stroke-width="1.4"/>
            <line x1="${rx + 2}" y1="${yTop + 4}" x2="${rx + 2}" y2="${yTop + 22}" stroke="${col}" stroke-width="1.4"/>
            ${threeH ? `<line x1="${rx}" y1="${yTop + 4}" x2="${rx}" y2="${yTop + 22}" stroke="#059669" stroke-width="1.5"/>` : ''}
            ${hot ? `<circle cx="${rx}" cy="${yTop + 13}" r="11" fill="none" stroke="${isMut ? '#dc2626' : '#0284c7'}" stroke-width="1.6" stroke-dasharray="3 2"/>` : ''}
          `;
        }).join('');

        const svg = `
          ${svgTopBar('Đối Chiếu Cặp Bazơ Đột Biến Điểm Trên Cặp Gen Bb', 'G(mt, 3 đợt) = 6727')}
          <rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="132" y="56" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Alen B (G_B = 480 • Điểm nóng A=T)</text>
          <line x1="44" y1="68" x2="220" y2="68" stroke="#0284c7" stroke-width="2.4"/>
          <line x1="44" y1="94" x2="220" y2="94" stroke="#0284c7" stroke-width="2.4"/>
          ${ladderRungs(68, false)}

          <text x="132" y="124" font-size="9.3" font-weight="800" fill="#7c3aed" text-anchor="middle">Alen b (${m.name})</text>
          <line x1="44" y1="136" x2="220" y2="136" stroke="#7c3aed" stroke-width="2.4"/>
          <line x1="44" y1="162" x2="220" y2="162" stroke="#7c3aed" stroke-width="2.4"/>
          ${ladderRungs(136, true)}

          <text x="132" y="192" font-size="9.1" font-weight="800" fill="#d97706" text-anchor="middle">G(mt, ${kVal} đợt) = ${gSupply} Nu</text>
          <text x="132" y="216" font-size="8.8" font-weight="750" fill="var(--muted)" text-anchor="middle">5'→3' / 3'→5' bảo toàn chiều dài 2400 Nu</text>

          <rect x="256" y="40" width="250" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="381" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Biện luận từ G(mt) = 6727 Nu</text>
          <rect x="272" y="68" width="218" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="381" y="88" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'Alen B: A(B)=720, G(B)=480, H(B)=2880' : 'Cả hai alen B và b đều nhân đôi k đợt!'}</text>

          ${st >= 2 ? `<rect x="272" y="107" width="218" height="32" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="381" y="127" font-size="9.2" font-weight="800" fill="#7c3aed" text-anchor="middle">G(B) + G(b) = 6727 ÷ (2³ − 1) = 961</text>` : ''}
          ${st >= 3 ? `<rect x="272" y="146" width="218" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="381" y="166" font-size="9.2" font-weight="800" fill="#d97706" text-anchor="middle">G(b) = 961 − 480 = 481 (Thay A=T → G≡X)</text>` : ''}
          ${st === 4 ? `<rect x="272" y="185" width="218" height="36" rx="7" fill="#10b981"/><text x="381" y="208" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">H(b) = 2400 + 481 = 2881 nối H ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Bấm chọn 3 kịch bản đột biến điểm nóng và số đợt nhân đôi để khớp G(mt) = 6727',
            'Bước 1: Tính alen gốc B: N(B) = 2400, A(B) = 720, G(B) = 480 (liên kết hiđro H(B) = 2880)',
            'Bước 2: Chia 6727 cho (2³ − 1) = 7 thu được tổng Guanin cặp Bb là G(B) + G(b) = 961',
            'Bước 3: Suy ra G(b) = 481 và A(b) = 719 (thay thế 1 cặp A=T bằng 1 cặp G≡X thêm 1 nối H)',
            'Bước 4: Tổng liên kết hiđro của alen đột biến b là 2(719) + 3(481) = 2881 ★'
          ])}
        `;
        const readout = st < 4
          ? `Kịch bản đang chọn (<code>A<sub>b</sub> = ${Ab}, G<sub>b</sub> = ${Gb}</code>) sau <b>${kVal} đợt</b> cần môi trường cấp <code>${gSupply}</code> nuclêôtit loại <code>G</code>.`
          : `Khớp <code>7 × (480 + 481) = 6727</code> ⇒ alen <code>b</code> tăng <code>+1</code> nối hiđro lên <b>H<sub>b</sub> = 2881</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 202-4: Nonsense Mutation Premature Stop Codon (mRNA / tRNA Anticodon / Ribosome) */
  window.VARIANT_STAGE_CAPTIONS['202-4'] = {
    title: 'Đột Biến Vô Nghĩa Xuất Hiện Bộ Ba Kết Thúc Sớm 5\'-UAG-3\' & Giải Phóng Ribôxôm',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt vị trí bộ ba bị đột biến thành <code>5\'-UAG-3\'</code> trên <code>mARN</code> (<code>300</code> bộ ba) để quan sát ribôxôm nhả sớm chuỗi ngọc.',
      '👣 <b>Bước 1/4:</b> Vùng mã hóa <code>900</code> Nu gồm <code>300</code> bộ ba (<code>#1</code> là <code>fMet</code> bị cắt sau dịch mã, <code>#300</code> là kết thúc gốc) ⇒ Prôtêin hoàn chỉnh gốc có <code>300 − 2 = 298</code> aa.',
      '🔎 <b>Bước 2/4:</b> Khi bộ ba <code>#185</code> biến thành <code>5\'-UAG-3\'</code>, không có <code>tARN</code> đối mã khớp — yếu tố kết thúc tách ribôxôm ngay tại <code>#185</code>!',
      '📐 <b>Bước 3/4:</b> Sau khi cắt bỏ <code>fMet</code> (<code>#1</code>), prôtêin hoàn chỉnh đột biến chỉ còn từ <code>#2</code> đến <code>#184</code>, tức <code>185 − 2 = 183</code> axit amin.',
      '🎯 <b>Bước 4/4:</b> Số axit amin bị giảm đi là <code>298 − 183 =</code> <b>115 axit amin</b> (mất trọn đoạn bộ ba từ <code>#185</code> đến <code>#299</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['202-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô phỏng mARN tARN vòng đối mã và ribôxôm dừng sớm tại bộ ba vô nghĩa 5-UAG-3',
      sliderLabel: 'Vị trí bộ ba xuất hiện UAG kết thúc sớm:',
      min: 115, max: 250, step: 15, initVal: 160,
      formatVal: (pos, _m, st) => `Bộ ba #${st >= 2 ? 185 : pos} / 300`,
      stagePreset: (st) => st === 0 ? { val: 160 } : (st === 1 ? { val: 205 } : { val: 185 }),
      render: (st, posSlider) => {
        const stopPos = st >= 2 ? 185 : posSlider;
        const mutAa = stopPos - 2;
        const cutX = 64 + Math.round((stopPos / 300) * 384);
        const beads = [-36, -27, -18, -9, 0].map((dx, i) =>
          `<circle cx="${cutX - 24 + dx}" cy="${74 - (i % 2) * 5}" r="3.6" fill="#10b981" stroke="#047857" stroke-width="0.9"/>`
        ).join('');

        const svg = `
          ${svgTopBar('Đột Biến Vô Nghĩa 5\'-UAG-3\' Trên mARN (900 Nu = 300 Bộ Ba)', 'Cắt fMet (#1)')}
          <rect x="16" y="40" width="488" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          ${beads}
          <path d="M${cutX - 60},74 L${cutX - 24},74 L${cutX - 18},92" fill="none" stroke="#059669" stroke-width="1.8"/>
          <ellipse cx="${cutX - 18}" cy="103" rx="16" ry="10" fill="rgba(124,58,237,0.28)" stroke="#7c3aed" stroke-width="1.6"/>
          <ellipse cx="${cutX - 18}" cy="121" rx="13" ry="6" fill="rgba(2,132,199,0.28)" stroke="#0284c7" stroke-width="1.5"/>
          <path d="M${cutX - 22},94 C${cutX - 28},82 ${cutX - 10},82 ${cutX - 15},94 L${cutX - 18},112 Z" fill="rgba(16,185,129,0.25)" stroke="#059669" stroke-width="1.3"/>
          <polygon points="${cutX + 8},92 ${cutX + 20},92 ${cutX + 14},108" fill="#dc2626"/>
          <text x="${cutX + 14}" y="87" font-size="8.6" font-weight="900" fill="#dc2626" text-anchor="middle">RF dừng!</text>

          <line x1="42" y1="114" x2="478" y2="114" stroke="#d97706" stroke-width="3.6" stroke-linecap="round"/>
          <text x="32" y="117" font-size="8.9" font-weight="800" fill="#d97706">5'</text>
          <text x="486" y="117" font-size="8.9" font-weight="800" fill="#d97706">3'</text>
          <rect x="52" y="105" width="32" height="18" rx="4" fill="#059669"/>
          <text x="68" y="117" font-size="8.6" font-weight="900" fill="#ffffff" text-anchor="middle">AUG</text>
          <rect x="${cutX}" y="105" width="34" height="18" rx="4" fill="#dc2626"/>
          <text x="${cutX + 17}" y="117" font-size="8.6" font-weight="900" fill="#ffffff" text-anchor="middle">UAG</text>
          <rect x="444" y="105" width="32" height="18" rx="4" fill="#64748b"/>
          <text x="460" y="117" font-size="8.5" font-weight="900" fill="#ffffff" text-anchor="middle">#300</text>

          <path d="M64,138 L${cutX},138 L${cutX},156 L64,156 Z" fill="rgba(16,185,129,0.22)" stroke="#059669" stroke-width="1.6"/>
          <path d="M${cutX},138 L448,138 L448,156 L${cutX},156 Z" fill="rgba(220,38,38,0.11)" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 2"/>
          <text x="${((64 + cutX) / 2).toFixed(1)}" y="150" font-size="8.8" font-weight="800" fill="#059669" text-anchor="middle">#2..#${stopPos - 1} (${mutAa} aa)</text>
          <text x="${((cutX + 448) / 2).toFixed(1)}" y="150" font-size="8.8" font-weight="800" fill="#dc2626" text-anchor="middle">Mất #${stopPos}..#299</text>

          <rect x="40" y="174" width="208" height="46" rx="7" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="144" y="193" font-size="9.2" font-weight="800" fill="var(--fg)" text-anchor="middle">${st >= 1 ? 'Gốc hoàn chỉnh: 300 − 2 = 298 aa' : 'tARN đối mã 3\'→5\' dừng trước UAG'}</text>
          <text x="144" y="210" font-size="8.9" font-weight="750" fill="var(--muted)" text-anchor="middle">${st >= 3 ? 'Đột biến còn: 185 − 2 = 183 aa' : 'fMet (#1) bị cắt ở cả hai chuỗi'}</text>

          <rect x="266" y="174" width="216" height="46" rx="7" fill="${st === 4 ? '#10b981' : 'var(--card-alt)'}" stroke="${st === 4 ? '#10b981' : '#d97706'}"/>
          <text x="374" y="201" font-size="10.2" font-weight="900" fill="${st === 4 ? '#ffffff' : '#d97706'}" text-anchor="middle">${st === 4 ? 'Giảm đi 298 − 183 = 115 aa ★' : `Dừng tại #${stopPos}: cắt bỏ đoạn sau`}</text>

          ${svgStageBanner(st, [
            'Bước 0: Dịch chuyển vị trí UAG dừng sớm để thấy yếu tố RF tách ribôxôm và chuỗi polipeptit',
            'Bước 1: Gen gốc có 900 ÷ 3 = 300 bộ ba; trừ 1 mở đầu + 1 kết thúc còn 298 axit amin hoàn chỉnh',
            'Bước 2: Đột biến biến bộ ba #185 thành 5\'-UAG-3\' nên không có tARN đối mã, dịch mã dừng ở #185',
            'Bước 3: Chuỗi hoàn chỉnh đột biến chỉ gồm các bộ ba từ #2 tới #184 → có 183 axit amin',
            'Bước 4: Chốt độ ngắn đi của prôtêin là 298 − 183 = 115 axit amin ★'
          ])}
        `;
        const readout = st < 4
          ? `Nếu <code>5'-UAG-3'</code> xuất hiện ở <b>bộ ba #${stopPos}</b>: prôtêin hoàn chỉnh chỉ còn <code>${mutAa}</code> axit amin (mất đoạn từ <code>#${stopPos}</code> đến <code>#299</code>).`
          : `Dừng tại <code>#185</code>: mất toàn bộ dãy <code>#185..#299</code> (<code>299 − 185 + 1</code>) = <b>115 axit amin</b>.`;
        return { svg, readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 203: ĐỘT BIẾN LỆCH BỘI & KHÔNG PHÂN LY GIẢM PHÂN I vs. II (203-1..4)
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_203_aneuploid'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt số đợt nguyên phân <code>k</code> của tế bào sinh dưỡng thể ba đơn (<code>2n + 1</code>) ở cây cà độc dược (<code>2n = 24</code>).',
    '👣 <b>Bước 1/4:</b> Thể ba đơn (<code>2n + 1</code>) chỉ dư <code>1</code> chiếc NST ở một cặp tương đồng ⇒ Mỗi tế bào chứa <code>24 + 1 = 25</code> NST (khác tam bội <code>3n = 36</code>!).',
    '🔎 <b>Bước 2/4:</b> Trong nguyên phân bình thường, cả <code>25</code> chiếc NST đều tự nhân đôi và phân ly đều vào các tế bào con.',
    '📐 <b>Bước 3/4:</b> Sau <code>k = 3</code> đợt nguyên phân từ <code>1</code> tế bào, tạo ra <code>2³ = 8</code> tế bào con thể ba (tổng <code>8 × 25 = 200</code> NST).',
    '🎯 <b>Bước 4/4:</b> Trừ <code>25</code> NST của tế bào mẹ ban đầu, môi trường đã cung cấp <code>25 × (2³ − 1) =</code> <b>175 NST đơn</b>!'
  ];

  window.VIZ_REGISTRY['bio_203_aneuploid'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Bộ NST thể ba đơn 2n+1=25 ở cà độc dược và nguyên phân 3 đợt',
      sliderLabel: 'Số đợt nguyên phân của 1 tế bào thể ba (2n + 1):',
      min: 1, max: 4, step: 1, initVal: 2,
      formatVal: (k) => `k = ${k} đợt (${Math.pow(2, k)} tế bào con)`,
      stagePreset: (st) => st === 0 ? { val: 2 } : (st === 1 ? { val: 1 } : { val: 3 }),
      render: (st, kVal) => {
        const pairsHtml = [];
        for (let i = 0; i < 12; i++) {
          const col = i % 4, row = Math.floor(i / 4);
          const gx = 42 + col * 50, gy = 84 + row * 40;
          const isTri = i === 0;
          pairsHtml.push(`
            <rect x="${gx - 12}" y="${gy - 12}" width="${isTri ? 36 : 28}" height="28" rx="5" fill="${isTri ? 'rgba(220,38,38,0.15)' : 'var(--card-alt)'}" stroke="${isTri ? '#dc2626' : '#0284c7'}" stroke-width="${isTri ? '1.8' : '1.1'}"/>
            <line x1="${gx - 4}" y1="${gy - 6}" x2="${gx - 4}" y2="${gy + 10}" stroke="${isTri ? '#dc2626' : '#0284c7'}" stroke-width="2.4" stroke-linecap="round"/>
            <line x1="${gx + 4}" y1="${gy - 6}" x2="${gx + 4}" y2="${gy + 10}" stroke="${isTri ? '#dc2626' : '#0284c7'}" stroke-width="2.4" stroke-linecap="round"/>
            ${isTri ? `<line x1="${gx + 12}" y1="${gy - 6}" x2="${gx + 12}" y2="${gy + 10}" stroke="#dc2626" stroke-width="2.4" stroke-linecap="round"/>` : ''}
          `);
        }

        const nCon = Math.pow(2, kVal);
        const nEnv = 25 * (nCon - 1);

        const svg = `
          ${svgTopBar('Bộ NST Cà Độc Dược Thể Ba Đơn (2n + 1 = 25 NST)', '11 cặp đôi + 1 bộ ba')}
          <rect x="16" y="40" width="234" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="133" y="56" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">Karyotype 12 nhóm NST (Cặp #1 có 3 chiếc!)</text>
          ${pairsHtml.join('')}
          <text x="133" y="218" font-size="9.2" font-weight="800" fill="#dc2626" text-anchor="middle">Tổng sĩ số 1 tế bào = 24 + 1 = 25 NST</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Nguyên phân tế bào lệch bội 2n + 1</text>
          <rect x="276" y="70" width="214" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="383" y="90" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'Thể ba đơn: 2n + 1 = 25 NST (khác 3n=36!)' : `Đang thử k = ${kVal} đợt → ${nCon} tế bào con`}</text>

          ${st >= 2 ? `<rect x="276" y="110" width="214" height="32" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="383" y="130" font-size="9.3" font-weight="800" fill="#7c3aed" text-anchor="middle">Sau 3 đợt: 2³ = 8 TB con × 25 = 200 NST</text>` : ''}
          ${st >= 3 ? `<rect x="276" y="149" width="214" height="30" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="383" y="168" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">N(mt) = (2n + 1) × (2³ − 1) = 25 × 7</text>` : ''}
          ${st === 4 ? `<rect x="276" y="186" width="214" height="35" rx="7" fill="#10b981"/><text x="383" y="208" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">Môi trường cấp = 175 NST ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Quan sát NST thừa màu đỏ ở cặp số 1 làm tổng số NST mỗi tế bào là 25',
            'Bước 1: Phân biệt chuẩn: Thể ba đơn (2n + 1 = 25) chỉ dư 1 chiếc NST',
            'Bước 2: Khi nguyên phân bình thường, chiếc NST thứ 25 cũng tự nhân đôi 3 lần',
            'Bước 3: Áp dụng công thức (2n + 1) × (2³ − 1) = 25 × 7',
            'Bước 4: Chốt tổng số NST đơn môi trường nội bào cung cấp là 175 NST ★'
          ])}
        `;
        const readout = st < 4
          ? `Qua <b>k = ${kVal} đợt</b> nguyên phân: tế bào thể ba (<code>25</code> NST) tạo <code>${nCon}</code> tế bào con, cần môi trường cấp <code>${nEnv}</code> NST.`
          : `Qua <b>3 đợt</b> nguyên phân: <code>25 × (8 − 1) =</code> <b>175 NST đơn</b> (168 cho bộ <code>2n</code> + 7 cho chiếc NST thừa).`;
        return { svg, readout };
      }
    });
  };

  /* Variant 203-2: Nondisjunction in Meiosis I vs Meiosis II (XY Spermatocytes) */
  window.VARIANT_STAGE_CAPTIONS['203-2'] = {
    title: 'Cây Phân Nhánh Không Phân Ly Cặp XY Ở Giảm Phân I vs. Giảm Phân II',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chuyển đổi 3 chế độ giảm phân của tế bào sinh tinh <code>XY</code> để đối chiếu trực tiếp 4 tinh trùng sinh ra từ 1 tế bào.',
      '👣 <b>Bước 1/4:</b> Tổng <code>10</code> tế bào sinh tinh tạo <code>10 × 4 = 40</code> tinh trùng; trong đó <code>8</code> tế bào bình thường tạo <code>32</code> tinh trùng bình thường (<code>16 X + 16 Y</code>).',
      '🔎 <b>Bước 2/4:</b> <code>1</code> tế bào không phân ly <code>XY</code> ở <b>Giảm phân I</b> tạo <code>2 XY + 2 O</code> ⇒ Cả <b>4/4 tinh trùng</b> của tế bào này đều lệch bội!',
      '📐 <b>Bước 3/4:</b> <code>1</code> tế bào không phân ly NST <code>X</code> ở <b>Giảm phân II</b> tạo <code>1 XX + 1 O + 2 Y</code> ⇒ Chỉ có <b>2/4 tinh trùng</b> lệch bội (nhánh <code>Y</code> vẫn bình thường!).',
      '🎯 <b>Bước 4/4:</b> Tổng tinh trùng lệch bội là <code>4 + 2 = 6</code> trên <code>40</code> tinh trùng ⇒ Chiếm tỉ lệ đúng <b>15%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['203-2'] = function (mountEl) {
    const treeModes = [
      { title: 'Bình thường (8 TB)', m1L: 'X kép', m1R: 'Y kép', g: ['X', 'X', 'Y', 'Y'], sub: ['n', 'n', 'n', 'n'], mut: [false, false, false, false] },
      { title: 'Lỗi GP I (1 TB → 4 lỗi)', m1L: 'XY kép', m1R: 'O', g: ['XY', 'XY', 'O', 'O'], sub: ['n+1', 'n+1', 'n−1', 'n−1'], mut: [true, true, true, true] },
      { title: 'Lỗi GP II nhánh X (1 TB → 2 lỗi)', m1L: 'X kép', m1R: 'Y kép', g: ['XX', 'O', 'Y', 'Y'], sub: ['n+1', 'n−1', 'n', 'n'], mut: [true, true, false, false] }
    ];
    createBioLab(mountEl, {
      aria: 'Cây giảm phân 2 tầng so sánh không phân ly cặp XY ở Giảm phân I và Giảm phân II',
      modes: ['Bình thường', 'Không phân ly GP I', 'Không phân ly GP II (X)'],
      initMode: 0,
      sliderLabel: 'Chế độ khảo sát cây giảm phân (0 → 2):',
      min: 0, max: 2, step: 1, initVal: 0,
      formatVal: (_v, mode) => treeModes[mode].title,
      stagePreset: (st) => st === 0 ? { val: 0, mode: 0 } : (st === 1 ? { val: 0, mode: 0 } : (st === 2 ? { val: 1, mode: 1 } : { val: 2, mode: 2 })),
      render: (st, _v, mode) => {
        const tm = treeModes[mode];
        const gamBoxes = tm.g.map((lbl, i) => {
          const gx = 52 + i * 57;
          const isM = tm.mut[i];
          const col = isM ? '#dc2626' : '#059669';
          return `
            <circle cx="${gx}" cy="182" r="16" fill="${isM ? 'rgba(220,38,38,0.16)' : 'rgba(16,185,129,0.15)'}" stroke="${col}" stroke-width="1.6"/>
            <path d="M${gx},198 Q${gx - 4},210 ${gx + 3},220" fill="none" stroke="${col}" stroke-width="1.5"/>
            <text x="${gx}" y="181" font-size="8.9" font-weight="900" fill="${col}" text-anchor="middle">${lbl}</text>
            <text x="${gx}" y="192" font-size="8.4" font-weight="800" fill="var(--fg)" text-anchor="middle">${tm.sub[i]}</text>
          `;
        }).join('');

        const svg = `
          ${svgTopBar('Cây Giảm Phân Cặp XY (10 TB → 40 Tinh Trùng)', tm.title)}
          <rect x="16" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <circle cx="138" cy="68" r="16" fill="var(--card-alt)" stroke="#0284c7" stroke-width="1.7"/>
          <text x="138" y="72" font-size="9.2" font-weight="900" fill="#0284c7" text-anchor="middle">XY</text>

          <line x1="125" y1="81" x2="86" y2="112" stroke="var(--muted)" stroke-width="1.6"/>
          <line x1="151" y1="81" x2="190" y2="112" stroke="var(--muted)" stroke-width="1.6"/>
          <ellipse cx="82" cy="124" rx="28" ry="13" fill="var(--card-alt)" stroke="#7c3aed" stroke-width="1.5"/>
          <text x="82" y="128" font-size="8.9" font-weight="800" fill="#7c3aed" text-anchor="middle">${tm.m1L}</text>
          <ellipse cx="194" cy="124" rx="28" ry="13" fill="var(--card-alt)" stroke="#7c3aed" stroke-width="1.5"/>
          <text x="194" y="128" font-size="8.9" font-weight="800" fill="#7c3aed" text-anchor="middle">${tm.m1R}</text>

          <line x1="72" y1="137" x2="52" y2="166" stroke="var(--muted)" stroke-width="1.4"/>
          <line x1="92" y1="137" x2="109" y2="166" stroke="var(--muted)" stroke-width="1.4"/>
          <line x1="184" y1="137" x2="166" y2="166" stroke="var(--muted)" stroke-width="1.4"/>
          <line x1="204" y1="137" x2="223" y2="166" stroke="var(--muted)" stroke-width="1.4"/>
          ${gamBoxes}

          <rect x="268" y="40" width="238" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="387" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Tổng kết 40 tinh trùng từ 10 TB</text>
          <rect x="282" y="68" width="210" height="30" rx="6" fill="var(--card-alt)" stroke="#059669"/>
          <text x="387" y="87" font-size="9.2" font-weight="800" fill="#059669" text-anchor="middle">${st >= 1 ? '8 TB thường → 32 bình thường (0 lỗi)' : 'Bấm 3 nút chế độ để đếm giao tử đỏ'}</text>

          ${st >= 2 ? `<rect x="282" y="105" width="210" height="32" rx="6" fill="rgba(220,38,38,0.11)" stroke="#dc2626"/><text x="387" y="125" font-size="9.2" font-weight="800" fill="#dc2626" text-anchor="middle">1 TB lỗi GP I → 4/4 tinh trùng lỗi!</text>` : ''}
          ${st >= 3 ? `<rect x="282" y="144" width="210" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="387" y="164" font-size="9.1" font-weight="800" fill="#d97706" text-anchor="middle">1 TB lỗi GP II (X) → Chỉ 2/4 lỗi (+2 Y thường)</text>` : ''}
          ${st === 4 ? `<rect x="282" y="184" width="210" height="36" rx="7" fill="#10b981"/><text x="387" y="207" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">(4 + 2) ÷ 40 = 15% lệch bội ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Bấm chuyển 3 nút chế độ trên bảng điều khiển để so sánh GP I vs GP II',
            'Bước 1: Mười tế bào sinh tinh tạo không gian mẫu 40 tinh trùng (8 TB đầu cho 0 lỗi)',
            'Bước 2: Lỗi ở nút gốc Giảm phân I làm hỏng toàn bộ 4 tinh trùng (2 XY + 2 O)',
            'Bước 3: Lỗi ở 1 nhánh Giảm phân II chỉ làm hỏng 2 tinh trùng (1 XX + 1 O), còn 2 Y bình thường!',
            'Bước 4: Tỉ lệ tinh trùng lệch bội = (4 + 2) ÷ 40 × 100% = 15% ★'
          ])}
        `;
        const readout = st < 4
          ? `Đang xem cây phân bào: <b>${tm.title}</b> — chú ý số tinh trùng đỏ (lệch bội) ở hàng đáy.`
          : `Tổng tinh trùng đột biến là <code>4 + 2 = 6</code> trên <code>40</code> tinh trùng ⇒ chiếm đúng <b>15%</b> (tránh bẫy <code>20%</code>!).`;
        return { svg, readout };
      }
    });
  };

  /* Variant 203-3: Meiosis II Nondisjunction Spindle Apparatus (Aa x Aa, 20% Male M-II Error) */
  window.VARIANT_STAGE_CAPTIONS['203-3'] = {
    title: 'Thoi Phân Bào Không Phân Ly 1 Nhánh Giảm Phân II (♂ Aa) × Noãn Bình Thường (♀ Aa)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt tỉ lệ tế bào sinh hạt phấn bị lỗi thoi vô sắc ở 1 nhánh Giảm phân II để xem NST chữ V dồn về 1 cực (<code>AA, aa, O</code>).',
      '👣 <b>Bước 1/4:</b> Cây mẹ <code>♀ Aa</code> giảm phân bình thường cho <code>50% A : 50% a</code> (không tạo giao tử thừa NST nào).',
      '🔎 <b>Bước 2/4:</b> Với <code>20%</code> tế bào bố lỗi 1 nhánh ở GP II: chỉ <code>1/4</code> giao tử của nhóm này là <code>(n + 1)</code> ⇒ Tổng hạt phấn <code>(n + 1)</code> là <code>5%</code> (<code>2,5% AA + 2,5% aa</code>)!',
      '📐 <b>Bước 3/4:</b> Tổng hợp tử thể ba (<code>2n + 1</code>) ở <code>F₁</code> là <code>5,0%</code>, trong đó hợp tử thể ba thân thấp <code>aaa</code> chiếm <code>2,5%(aa) × 50%(a) = 1,25%</code>.',
      '🎯 <b>Bước 4/4:</b> Lấy <code>5,0% − 1,25%</code> (hoặc <code>2,5% + 1,25%</code>) chốt hợp tử thể ba thân cao chiếm <b>3,75%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['203-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Thoi phân bào Giảm phân II không phân ly kéo cả hai cromatit chữ V về một cực tạo hạt phấn n+1 và n-1',
      sliderLabel: 'Tỉ lệ % tế bào sinh hạt phấn lỗi 1 nhánh GP II:',
      min: 8, max: 40, step: 4, initVal: 16,
      formatVal: (p) => `${p}% tế bào bố lỗi GP II`,
      stagePreset: (st) => st === 0 ? { val: 16 } : { val: 20 },
      render: (st, pctErr) => {
        const pAA = pctErr * 0.125;
        const paa = pctErr * 0.125;
        const pO = pctErr * 0.25;
        const pNorm = (100 - (pAA + paa + pO)) / 2;

        const svg = `
          ${svgTopBar('Thoi Vô Sắc Lỗi 1 Nhánh GP II (♂ Aa) × Noãn (♀ Aa)', 'A: Cao > a: Thấp')}
          <rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="134" y="56" font-size="9.3" font-weight="800" fill="var(--fg)" text-anchor="middle">1 Nhánh thường + 1 Nhánh đứt tơ GP II</text>

          <ellipse cx="96" cy="88" rx="54" ry="20" fill="rgba(2,132,199,0.08)" stroke="#0284c7" stroke-width="1.5"/>
          <circle cx="48" cy="88" r="3.2" fill="#d97706"/><circle cx="144" cy="88" r="3.2" fill="#d97706"/>
          <line x1="48" y1="88" x2="76" y2="88" stroke="#0284c7" stroke-width="1.2"/>
          <line x1="144" y1="88" x2="116" y2="88" stroke="#0284c7" stroke-width="1.2"/>
          <path d="M78,88 L70,83 M78,88 L70,93" stroke="#0284c7" stroke-width="2.2" fill="none"/>
          <path d="M114,88 L122,83 M114,88 L122,93" stroke="#0284c7" stroke-width="2.2" fill="none"/>
          <text x="200" y="91" font-size="8.7" font-weight="800" fill="#0284c7" text-anchor="middle">n: ${pNorm.toFixed(1)}%×2</text>

          <ellipse cx="96" cy="142" rx="54" ry="22" fill="rgba(220,38,38,0.08)" stroke="#dc2626" stroke-width="1.6"/>
          <circle cx="48" cy="142" r="3.2" fill="#d97706"/><circle cx="144" cy="142" r="3.2" fill="#d97706"/>
          <path d="M48,142 Q66,133 78,136" fill="none" stroke="#dc2626" stroke-width="1.3"/>
          <path d="M48,142 Q66,151 78,148" fill="none" stroke="#dc2626" stroke-width="1.3"/>
          <line x1="108" y1="142" x2="144" y2="142" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="2 2"/>
          <path d="M80,136 L71,132 M80,136 L71,140" stroke="#dc2626" stroke-width="2.2" fill="none"/>
          <path d="M80,148 L71,144 M80,148 L71,152" stroke="#dc2626" stroke-width="2.2" fill="none"/>
          <text x="122" y="138" font-size="8.4" font-weight="800" fill="var(--muted)" text-anchor="middle">O (${pO.toFixed(1)}%)</text>
          <text x="200" y="138" font-size="8.7" font-weight="900" fill="#059669" text-anchor="middle">AA: ${pAA.toFixed(2)}%</text>
          <text x="200" y="152" font-size="8.7" font-weight="900" fill="#d97706" text-anchor="middle">aa: ${paa.toFixed(2)}%</text>

          <circle cx="88" cy="188" r="11" fill="rgba(124,58,237,0.16)" stroke="#7c3aed" stroke-width="1.4"/>
          <text x="88" y="191" font-size="8.6" font-weight="900" fill="#7c3aed" text-anchor="middle">♀A</text>
          <circle cx="176" cy="188" r="11" fill="rgba(124,58,237,0.16)" stroke="#7c3aed" stroke-width="1.4"/>
          <text x="176" y="191" font-size="8.6" font-weight="900" fill="#7c3aed" text-anchor="middle">♀a</text>
          <text x="134" y="219" font-size="8.9" font-weight="800" fill="#7c3aed" text-anchor="middle">Noãn mẹ ♀ Aa: 50% A + 50% a</text>

          <rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="384" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Lọc hợp tử Thể ba (2n+1) Thân cao</text>
          <rect x="278" y="68" width="212" height="32" rx="6" fill="var(--card-alt)" stroke="#059669"/>
          <text x="384" y="88" font-size="9.2" font-weight="800" fill="#059669" text-anchor="middle">${st >= 2 ? 'Tại 20% lỗi: AA = 2,5% và aa = 2,5%' : (st === 1 ? 'Noãn ♀ bình thường: 0% giao tử n+1' : 'Hợp tử 2n+1 sinh từ phấn (AA, aa)')}</text>

          ${st >= 3 ? `<rect x="278" y="107" width="212" height="38" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="384" y="123" font-size="9.1" font-weight="800" fill="#d97706" text-anchor="middle">AAA + AAa = 2,5% × 100% = 2,50%</text><text x="384" y="138" font-size="9.1" font-weight="800" fill="#d97706" text-anchor="middle">Aaa = 2,5% × 50%(A) = 1,25% (bỏ aaa!)</text>` : ''}
          ${st === 4 ? `<rect x="278" y="158" width="212" height="38" rx="7" fill="#10b981"/><text x="384" y="182" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">Thể ba thân cao = 3,75% ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo tỉ lệ lỗi thoi GP II để xem 2 cromatit chữ V dồn về 1 cực tạo phấn AA, aa, O',
            'Bước 1: Mẹ giảm phân bình thường cho 50% A : 50% a nên mọi giao tử n+1 đến từ bố',
            'Bước 2: Với 20% TB bố lỗi 1 nhánh GP II → tạo 2,5% phấn AA và 2,5% phấn aa',
            'Bước 3: Ghép với noãn (50% A : 50% a), loại trừ 1,25% hợp tử thể ba thân thấp aaa',
            'Bước 4: Cộng AAA (1,25%) + AAa (1,25%) + Aaa (1,25%) = 3,75% ★'
          ])}
        `;
        const readout = st < 4
          ? `Khi <b>${pctErr}%</b> tế bào bố lỗi 1 nhánh GP II: hạt phấn <code>(n+1)</code> gồm <code>${pAA.toFixed(2)}% AA</code> và <code>${paa.toFixed(2)}% aa</code>.`
          : `Với <b>20%</b> tế bào bố lỗi GP II: tổng hợp tử thể ba <code>5,0%</code> trừ <code>1,25% aaa</code> còn <b>3,75% thể ba thân cao</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 203-4: Trisomic Triangle Cross ♀ AAa x ♂ Aaa with Sterile n+1 Pollen Tubes */
  window.VARIANT_STAGE_CAPTIONS['203-4'] = {
    title: 'Quy Tắc Tam Giác Thể Ba (♀ AAa × ♂ Aaa) & Màng Lọc Ống Phấn Bất Thụ (n + 1)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chuyển đổi chế độ xem Tam giác giao tử của mẹ <code>♀ AAa</code> và bố <code>♂ Aaa</code> khi hạt phấn thừa NST <code>(n + 1)</code> không mọc được ống phấn.',
      '👣 <b>Bước 1/4:</b> Tam giác mẹ <code>♀ AAa</code> cho <code>6</code> phần noãn đều hữu thụ: <code>1/6 AA : 2/6 Aa : 2/6 A : 1/6 a</code> ⇒ Noãn lặn <code>a = 1/6</code>.',
      '🔎 <b>Bước 2/4:</b> Tam giác bố <code>♂ Aaa</code> ban đầu cho <code>1 A : 2 a : 2 Aa : 1 aa</code>, nhưng cả <code>3</code> phần hạt phấn <code>(n + 1)</code> (<code>2 Aa, 1 aa</code>) tịt ống phấn bị loại!',
      '📐 <b>Bước 3/4:</b> Chuẩn hóa lại bể hạt phấn mọc được ống phấn chỉ còn <code>(1 A : 2 a)</code> ⇒ Tỉ lệ hạt phấn lặn hữu thụ là <code>2/3 a</code> (không phải <code>2/6</code>!).',
      '🎯 <b>Bước 4/4:</b> Nhân xác suất noãn lặn với phấn lặn hữu thụ: <code>(1/6) × (2/3) =</code> <b>1/9 cây quả vàng</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['203-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Sơ đồ tam giác giảm phân bộ ba NST AAa lai Aaa và sự nảy mầm ống phấn hạt phấn đơn bội',
      modes: ['Tam giác ♀ AAa (Noãn)', 'Tam giác ♂ Aaa (Lọc phấn)', 'Ghép thụ tinh F₁'],
      initMode: 0,
      sliderLabel: 'Bước phân tích tam giác giao tử:',
      min: 0, max: 2, step: 1, initVal: 0,
      formatVal: (_v, mode) => ['Noãn ♀ AAa', 'Hạt phấn ♂ Aaa', 'Thụ tinh ♀ × ♂'][mode],
      stagePreset: (st) => st <= 1 ? { val: 0, mode: 0 } : (st <= 3 ? { val: 1, mode: 1 } : { val: 2, mode: 2 }),
      render: (st, _v, mode) => {
        const svg = `
          ${svgTopBar('Lai Thể Ba: ♀ AAa × ♂ Aaa • Phấn (n+1) Không Mọc Ống Phấn', 'A: Đỏ > a: Vàng')}
          <rect x="16" y="40" width="234" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="133" y="56" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">Tam giác ♀ AAa (6/6 noãn hữu thụ)</text>
          <polygon points="133,76 82,154 184,154" fill="rgba(2,132,199,0.10)" stroke="#0284c7" stroke-width="2"/>
          <circle cx="133" cy="76" r="10" fill="var(--card)" stroke="#0284c7" stroke-width="1.6"/>
          <circle cx="82" cy="154" r="10" fill="var(--card)" stroke="#0284c7" stroke-width="1.6"/>
          <circle cx="184" cy="154" r="10" fill="rgba(234,179,8,0.22)" stroke="#d97706" stroke-width="1.8"/>
          <circle cx="107.5" cy="115" r="4" fill="#0284c7"/>
          <circle cx="158.5" cy="115" r="4" fill="#0284c7"/>
          <circle cx="133" cy="154" r="4" fill="#0284c7"/>
          <text x="133" y="80" font-size="8.8" font-weight="900" fill="#0284c7" text-anchor="middle">A₁</text>
          <text x="82" y="158" font-size="8.8" font-weight="900" fill="#0284c7" text-anchor="middle">A₂</text>
          <text x="184" y="158" font-size="9" font-weight="900" fill="#d97706" text-anchor="middle">a</text>
          <text x="133" y="184" font-size="9.1" font-weight="800" fill="var(--fg)" text-anchor="middle">1AA : 2Aa : 2A : 1a</text>
          <text x="133" y="212" font-size="9.2" font-weight="900" fill="#d97706" text-anchor="middle">${st >= 1 ? 'Noãn lặn duy nhất = 1/6 (a)' : 'Đỉnh = đơn bội n • Cạnh = thừa n+1'}</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="56" font-size="9.5" font-weight="800" fill="#7c3aed" text-anchor="middle">Tam giác ♂ Aaa &amp; Ống phấn sống</text>
          <polygon points="344,74 304,136 384,136" fill="rgba(124,58,237,0.10)" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="${mode >= 1 || st >= 2 ? '4 2' : 'none'}"/>
          <circle cx="344" cy="74" r="9" fill="var(--card)" stroke="#7c3aed" stroke-width="1.5"/>
          <circle cx="304" cy="136" r="9" fill="rgba(16,185,129,0.2)" stroke="#059669" stroke-width="1.6"/>
          <circle cx="384" cy="136" r="9" fill="rgba(16,185,129,0.2)" stroke="#059669" stroke-width="1.6"/>
          <text x="344" y="78" font-size="8.6" font-weight="900" fill="#7c3aed" text-anchor="middle">A</text>
          <text x="304" y="140" font-size="8.6" font-weight="900" fill="#059669" text-anchor="middle">a₁</text>
          <text x="384" y="140" font-size="8.6" font-weight="900" fill="#059669" text-anchor="middle">a₂</text>

          <circle cx="432" cy="82" r="7" fill="rgba(16,185,129,0.25)" stroke="#059669" stroke-width="1.4"/>
          <path d="M439,82 Q466,84 474,116" fill="none" stroke="#059669" stroke-width="2.2"/>
          <text x="454" y="72" font-size="8.4" font-weight="800" fill="#059669" text-anchor="middle">n mọc ống</text>

          <circle cx="432" cy="130" r="7" fill="rgba(220,38,38,0.2)" stroke="#dc2626" stroke-width="1.4"/>
          <line x1="424" y1="122" x2="440" y2="138" stroke="#dc2626" stroke-width="2"/>
          <line x1="440" y1="122" x2="424" y2="138" stroke="#dc2626" stroke-width="2"/>
          <text x="466" y="133" font-size="8.4" font-weight="800" fill="#dc2626" text-anchor="middle">n+1 tịt</text>

          <text x="383" y="168" font-size="9" font-weight="800" fill="#dc2626" text-anchor="middle">${st >= 2 ? '✕ Loại 2Aa, 1aa bất thụ → Còn 1A : 2a' : 'Gốc: 1A : 2a : 2Aa : 1aa'}</text>
          ${st >= 3 && st < 4 ? `<rect x="278" y="182" width="210" height="34" rx="6" fill="rgba(5,150,105,0.13)" stroke="#059669"/><text x="383" y="203" font-size="9.3" font-weight="900" fill="#059669" text-anchor="middle">Chuẩn hóa phấn sống: 1/3 A : 2/3 a!</text>` : ''}
          ${st === 4 ? `<rect x="278" y="182" width="210" height="36" rx="7" fill="#10b981"/><text x="383" y="205" font-size="10.1" font-weight="900" fill="#ffffff" text-anchor="middle">Quả vàng = (1/6) × (2/3) = 1/9 ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: So sánh hai tam giác giảm phân 6 phần của mẹ ♀ AAa và bố ♂ Aaa',
            'Bước 1: Cây mẹ ♀ AAa hữu thụ cả 6 phần → tỉ lệ noãn lặn duy nhất không có A là 1/6 a',
            'Bước 2: Cây bố ♂ Aaa bị hỏng toàn bộ 3 phần hạt phấn thừa NST (2 Aa và 1 aa)',
            'Bước 3: Chuẩn hóa 3 phần hạt phấn đơn bội mọc được ống phấn (1 A : 2 a) → phấn a chiếm 2/3!',
            'Bước 4: Tỉ lệ cây con quả vàng aa ở F₁ bằng (1/6) × (2/3) = 2/18 = 1/9 ★'
          ])}
        `;
        const readout = st < 4
          ? `Đang xem chế độ <b>${['Noãn ♀ AAa', 'Hạt phấn ♂ Aaa', 'Thụ tinh F₁'][mode]}</b>: chú ý sự bất đối xứng mọc ống phấn giữa hạt phấn <code>n</code> và hạt phấn <code>(n+1)</code>.`
          : `Chuẩn hóa hạt phấn sống về mẫu số <code>3</code>: <code>P(quả vàng) = (1/6) × (2/3) =</code> <b>1/9</b> (tránh bẫy <code>1/18</code>!).`;
        return { svg, readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 204: TƯƠNG TÁC GEN & LIÊN KẾT GIỚI TÍNH X (204-1 .. 204-4)
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_204_interact'] = [
    '🖼️ <b>Bước 0/4:</b> Bấm chọn chế độ soi trên bảng Punnett <code>4×4</code> (<code>AaBb × AaBb</code>) của hoa đậu thơm tương tác bổ sung 2 bước enzyme <code>9 đỏ thẫm : 7 trắng</code>.',
    '👣 <b>Bước 1/4:</b> Chín ô có đồng thời cả <code>A</code> và <code>B</code> (<code>9/16 A–B–</code>) hoàn tất chuỗi <code>Tiền chất →[A]→ Trung gian →[B]→ Đỏ</code>; <code>7</code> ô còn lại nở hoa trắng.',
    '🔎 <b>Bước 2/4:</b> Điều kiện "chọn ngẫu nhiên 1 cây <b>hoa trắng</b>" thu hẹp không gian mẫu về đúng <code>7</code> ô màu trắng!',
    '📐 <b>Bước 3/4:</b> Bật đèn soi <code>4</code> ô thuần chủng trên đường chéo chính (<code>AABB, AAbb, aaBB, aabb</code>): trừ <code>AABB</code> màu đỏ, cả <code>3</code> ô thuần chủng kia đều nằm trong nhóm trắng!',
    '🎯 <b>Bước 4/4:</b> Trong <code>7</code> ô hoa trắng có đúng <code>3</code> ô thuần chủng (<code>AAbb, aaBB, aabb</code>) ⇒ Xác suất bằng <b>3/7</b>!'
  ];

  window.VIZ_REGISTRY['bio_204_interact'] = function (mountEl) {
    const gams = ['AB', 'Ab', 'aB', 'ab'];
    const genoAt = (r, c) => {
      const a1 = gams[r][0], a2 = gams[c][0];
      const b1 = gams[r][1], b2 = gams[c][1];
      const pairA = (a1 === 'A' || a2 === 'A') ? (a1 === a2 ? 'AA' : 'Aa') : 'aa';
      const pairB = (b1 === 'B' || b2 === 'B') ? (b1 === b2 ? 'BB' : 'Bb') : 'bb';
      return { txt: pairA + pairB, isRed: pairA !== 'aa' && pairB !== 'bb', isHomo: a1 === a2 && b1 === b2 };
    };

    createBioLab(mountEl, {
      aria: 'Bàn cờ Punnett 4x4 16 ô kèm chấm tròn kiểu hình tương tác bổ sung 9 đỏ 7 trắng ở hoa đậu thơm',
      sliderLabel: 'Chế độ lọc trên lưới 16 ô Punnett:',
      min: 0, max: 2, step: 1, initVal: 0,
      formatVal: (m) => ['Tất cả 16 ô F₂', 'Lọc riêng 7 ô Hoa trắng', 'Soi đường chéo Thuần chủng'][m],
      stagePreset: (st) => st <= 1 ? { val: 0 } : (st === 2 ? { val: 1 } : { val: 2 }),
      render: (st, fMode) => {
        const gridLines = [];
        for (let i = 0; i <= 4; i++) {
          gridLines.push(`<line x1="56" y1="${68 + i * 39}" x2="240" y2="${68 + i * 39}" stroke="var(--border-bright)" stroke-width="1.2"/>`);
          gridLines.push(`<line x1="${56 + i * 46}" y1="68" x2="${56 + i * 46}" y2="224" stroke="var(--border-bright)" stroke-width="1.2"/>`);
        }

        const cells = [];
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 4; c++) {
            const g = genoAt(r, c);
            const cx = 79 + c * 46, cy = 87.5 + r * 39;
            const dim = (fMode >= 1 || st >= 2) && g.isRed;
            const win = (fMode === 2 || st >= 3) && !g.isRed && g.isHomo;
            cells.push(`
              <g opacity="${dim ? '0.22' : '1'}">
                <circle cx="${cx}" cy="${cy - 5}" r="${win ? '8.2' : '6.8'}" fill="${g.isRed ? '#dc2626' : '#f8fafc'}" stroke="${win ? '#10b981' : (g.isRed ? '#991b1b' : '#64748b')}" stroke-width="${win ? '2.5' : '1.4'}"/>
                <text x="${cx}" y="${cy + 13}" font-size="8.4" font-weight="800" fill="${win ? '#059669' : 'var(--fg)'}" text-anchor="middle">${g.txt}</text>
              </g>
            `);
          }
        }
        const hdrs = gams.map((gm, i) =>
          `<text x="${79 + i * 46}" y="61" font-size="9" font-weight="800" fill="#0284c7" text-anchor="middle">${gm}</text>` +
          `<text x="38" y="${91 + i * 39}" font-size="9" font-weight="800" fill="#0284c7" text-anchor="middle">${gm}</text>`
        ).join('');

        const svg = `
          ${svgTopBar('Khung Punnett 4×4 Tương Tác Bổ Sung 9 : 7 (AaBb × AaBb)', 'Enzim A → B → Sắc tố')}
          <rect x="16" y="40" width="238" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          ${hdrs}
          ${gridLines.join('')}
          ${cells.join('')}

          <rect x="264" y="40" width="242" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="385" y="56" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Chuỗi 2 Enzim: Trắng →[A]→ Trắng →[B]→ Đỏ</text>
          <circle cx="304" cy="76" r="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.4"/>
          <path d="M316,76 L364,76 M358,72 L364,76 L358,80" stroke="#0284c7" stroke-width="1.8" fill="none"/>
          <text x="340" y="70" font-size="8.4" font-weight="800" fill="#0284c7" text-anchor="middle">Enzim A</text>
          <circle cx="378" cy="76" r="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.4"/>
          <path d="M390,76 L440,76 M434,72 L440,76 L434,80" stroke="#059669" stroke-width="1.8" fill="none"/>
          <text x="415" y="70" font-size="8.4" font-weight="800" fill="#059669" text-anchor="middle">Enzim B</text>
          <circle cx="456" cy="76" r="8.5" fill="#dc2626" stroke="#991b1b" stroke-width="1.4"/>

          <rect x="278" y="94" width="214" height="26" rx="5" fill="var(--card-alt)" stroke="#dc2626"/>
          <text x="385" y="111" font-size="9.1" font-weight="800" fill="#dc2626" text-anchor="middle">${st >= 1 ? '9 ô A–B– Đỏ : 7 ô thiếu A hoặc B Trắng' : 'Cần đủ cả A và B để tạo sắc tố đỏ'}</text>

          ${st >= 2 ? `<rect x="278" y="125" width="214" height="26" rx="5" fill="var(--card-alt)" stroke="#0284c7"/><text x="385" y="142" font-size="9.1" font-weight="800" fill="#0284c7" text-anchor="middle">Không gian mẫu thu về 7 ô Hoa trắng</text>` : ''}
          ${st >= 3 ? `<rect x="278" y="156" width="214" height="28" rx="5" fill="rgba(16,185,129,0.12)" stroke="#059669"/><text x="385" y="174" font-size="9.1" font-weight="800" fill="#059669" text-anchor="middle">Chéo thuần chủng trắng: AAbb, aaBB, aabb</text>` : ''}
          ${st === 4 ? `<rect x="278" y="190" width="214" height="33" rx="7" fill="#10b981"/><text x="385" y="211" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">P(Thuần chủng | Trắng) = 3/7 ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo thanh lọc 16 ô Punnett để đối chiếu 9 chấm hoa đỏ thẫm và 7 chấm hoa trắng',
            'Bước 1: Con đường 2 enzyme đòi hỏi cả A và B để tạo màu đỏ; thiếu 1 trong 2 đều trắng',
            'Bước 2: Chọn ngẫu nhiên 1 cây hoa trắng → làm mờ 9 ô đỏ, giữ lại đúng 7 ô trắng',
            'Bước 3: Trên đường chéo chính có 3 ô trắng thuần chủng là AAbb, aaBB và aabb (không chỉ aabb!)',
            'Bước 4: Xác suất cây hoa trắng F₂ thuần chủng là 3/7 ★'
          ])}
        `;
        const readout = st < 4
          ? `Đang xem <b>${['toàn bộ 16 ô F₂', 'riêng 7 ô hoa trắng', 'đường chéo 4 ô đồng hợp tử'][fMode]}</b> trên bàn cờ Punnett <code>4 × 4</code>.`
          : `Trong <code>7</code> phần hoa trắng có <code>3</code> dòng thuần chủng (<code>1 AAbb + 1 aaBB + 1 aabb</code>) ⇒ xác suất bằng <b>3/7</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 204-2: Pumpkin 9:6:1 Cross AaBb x Aabb (4x2 Gamete Checkerboard with Vector Pumpkins) */
  window.VARIANT_STAGE_CAPTIONS['204-2'] = {
    title: 'Bàn Cờ Giao Tử 4×2 Hình Dạng Quả Bí Ngô (Tương Tác 9:6:1 Trong Phép Lai AaBb × Aabb)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt tổng số quả bí thu hoạch để quan sát bàn cờ <code>4 × 2 = 8</code> ô giao tử đồng khả năng (Dẹt – Tròn – Dài) từ phép lai <code>AaBb × Aabb</code>.',
      '👣 <b>Bước 1/4:</b> Cây <code>AaBb</code> tạo <code>4</code> giao tử (<code>AB, Ab, aB, ab</code>); cây <code>Aabb</code> tạo <code>2</code> giao tử (<code>Ab, ab</code>) ⇒ Khung <code>8</code> ô bằng nhau!',
      '🔎 <b>Bước 2/4:</b> Quả tròn gồm <b>hai nhóm kiểu gen</b> chỉ có 1 loại alen trội: <code>3</code> ô <code>A–bb</code> và <code>1</code> ô <code>aaBb</code> (đừng bỏ sót <code>aaBb</code>!).',
      '📐 <b>Bước 3/4:</b> Cộng số ô quả tròn màu lục trên bàn cờ: <code>3/8 + 1/8 = 4/8 = 1/2</code> tổng số quả đời con!',
      '🎯 <b>Bước 4/4:</b> Trên tổng <code>320</code> quả bí thu hoạch, số quả bí tròn theo lý thuyết là <code>320 × 1/2 =</code> <b>160 quả</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['204-2'] = function (mountEl) {
    const gL = ['AB', 'Ab', 'aB', 'ab'];
    const gT = ['Ab', 'ab'];

    createBioLab(mountEl, {
      aria: 'Bàn cờ Punnett 4x2 phép lai bí ngô AaBb lai Aabb với hình quả bí dẹt tròn và dài',
      sliderLabel: 'Tổng số quả bí thu hoạch ở đời con N:',
      min: 80, max: 400, step: 80, initVal: 240,
      formatVal: (n) => `N = ${n} quả`,
      stagePreset: (st) => st === 0 ? { val: 240 } : { val: 320 },
      render: (st, totalQ) => {
        const qDet = (3 / 8) * totalQ;
        const qTron = (4 / 8) * totalQ;
        const qDai = (1 / 8) * totalQ;

        const gridLines = [];
        for (let r = 0; r <= 4; r++) {
          gridLines.push(`<line x1="68" y1="${70 + r * 37}" x2="236" y2="${70 + r * 37}" stroke="var(--border-bright)" stroke-width="1.3"/>`);
        }
        for (let c = 0; c <= 2; c++) {
          gridLines.push(`<line x1="${68 + c * 84}" y1="70" x2="${68 + c * 84}" y2="218" stroke="var(--border-bright)" stroke-width="1.3"/>`);
        }

        const cellsHtml = [];
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 2; c++) {
            const a1 = gL[r][0], a2 = gT[c][0], b1 = gL[r][1], b2 = gT[c][1];
            const hasA = a1 === 'A' || a2 === 'A';
            const hasB = b1 === 'B' || b2 === 'B';
            const pA = hasA ? (a1 === a2 ? 'AA' : 'Aa') : 'aa';
            const pB = hasB ? 'Bb' : 'bb';
            const cx = 110 + c * 84, cy = 88.5 + r * 37;
            let icon = '';
            if (hasA && hasB) {
              icon = `<ellipse cx="${cx - 18}" cy="${cy + 1}" rx="11" ry="6" fill="#f59e0b" stroke="#b45309" stroke-width="1.4"/><line x1="${cx - 18}" y1="${cy - 5}" x2="${cx - 18}" y2="${cy - 9}" stroke="#16a34a" stroke-width="1.8"/>`;
            } else if (hasA || hasB) {
              icon = `<circle cx="${cx - 18}" cy="${cy + 1}" r="8.2" fill="#10b981" stroke="#047857" stroke-width="1.5"/><line x1="${cx - 18}" y1="${cy - 7}" x2="${cx - 18}" y2="${cy - 11}" stroke="#047857" stroke-width="1.8"/>`;
            } else {
              icon = `<ellipse cx="${cx - 18}" cy="${cy + 1}" rx="5.5" ry="9.5" fill="#94a3b8" stroke="#475569" stroke-width="1.4"/><line x1="${cx - 18}" y1="${cy - 8.5}" x2="${cx - 18}" y2="${cy - 12}" stroke="#16a34a" stroke-width="1.6"/>`;
            }
            cellsHtml.push(`
              ${icon}
              <text x="${cx + 12}" y="${cy + 4}" font-size="8.9" font-weight="800" fill="${(hasA !== hasB) ? '#059669' : 'var(--fg)'}" text-anchor="middle">${pA + pB}</text>
            `);
          }
        }

        const hdrs = gT.map((g, c) => `<text x="${110 + c * 84}" y="62" font-size="9" font-weight="800" fill="#0284c7" text-anchor="middle">${g}</text>`).join('') +
          gL.map((g, r) => `<text x="46" y="${92 + r * 37}" font-size="9" font-weight="800" fill="#0284c7" text-anchor="middle">${g}</text>`).join('');

        const svg = `
          ${svgTopBar('Khung Giao Tử 4×2 Bí Ngô: AaBb (Dẹt) × Aabb (Tròn)', 'Tương tác 9 : 6 : 1')}
          <rect x="16" y="40" width="238" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          ${hdrs}
          ${gridLines.join('')}
          ${cellsHtml.join('')}

          <rect x="264" y="40" width="242" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="385" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Tỉ lệ phân ly: 3 Dẹt : 4 Tròn : 1 Dài</text>
          <rect x="280" y="68" width="210" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="385" y="88" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? '(3/4 A– : 1/4 aa) × (1/2 Bb : 1/2 bb)' : `Thử N = ${totalQ}: ${qDet} dẹt, ${qDai} dài`}</text>

          ${st >= 2 ? `<rect x="280" y="107" width="210" height="32" rx="6" fill="var(--card-alt)" stroke="#059669"/><text x="385" y="127" font-size="9.2" font-weight="800" fill="#059669" text-anchor="middle">4 ô Tròn lục: 3 ô A–bb + 1 ô aaBb</text>` : ''}
          ${st >= 3 ? `<rect x="280" y="146" width="210" height="30" rx="6" fill="rgba(5,150,105,0.12)" stroke="#059669"/><text x="385" y="165" font-size="9.3" font-weight="800" fill="#059669" text-anchor="middle">P(Tròn) = 3/8 + 1/8 = 4/8 = 1/2</text>` : ''}
          ${st === 4 ? `<rect x="280" y="184" width="210" height="36" rx="7" fill="#10b981"/><text x="385" y="207" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">320 × (1/2) = 160 quả tròn ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Đếm trên bàn cờ 8 ô: 3 quả cam dẹt (A–Bb), 4 quả lục tròn và 1 quả xám dài (aabb)',
            'Bước 1: Tách cặp A (Aa×Aa → 3/4 A– : 1/4 aa) và cặp B (Bb×bb → 1/2 Bb : 1/2 bb)',
            'Bước 2: Gom đủ cả 2 nhóm quả tròn gồm 3/8 A–bb và 1/8 aaBb',
            'Bước 3: Cộng tổng tỉ lệ quả tròn bằng 3/8 + 1/8 = 4/8 = 1/2 đời con',
            'Bước 4: Nhân với 320 quả thu hoạch chốt số lượng = 160 quả bí tròn ★'
          ])}
        `;
        const readout = st < 4
          ? `Trên cỡ mẫu thử <b>${totalQ} quả</b>: thu được <code>${qDet}</code> quả dẹt, <code>${qTron}</code> quả tròn và <code>${qDai}</code> quả dài.`
          : `Trên tổng số <b>320 quả</b>: có <code>120</code> quả dẹt, <b>160 quả tròn</b> và <code>40</code> quả dài.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 204-3: Additive Polygenic Inheritance Bell Curve (120..180 cm) */
  window.VARIANT_STAGE_CAPTIONS['204-3'] = {
    title: 'Đường Cong Chuông Nhị Thức Pascal C(6, k) Tương Tác Cộng Gộp 3 Cặp Gen Ngô',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt số alen trội <code>k (0..6)</code> có mặt trong kiểu gen <code>F₂</code> để quan sát biểu đồ cột và đường chuông Gauss từ <code>120 cm</code> đến <code>180 cm</code>.',
      '👣 <b>Bước 1/4:</b> <code>F₁</code> dị hợp 3 cặp gen (<code>AaBbDd</code>) tự thụ phấn tạo ra <code>4³ = 64</code> tổ hợp giao tử với <code>2n = 6</code> vị trí alen.',
      '🔎 <b>Bước 2/4:</b> Cây cao <code>150 cm</code> tăng thêm <code>30 cm</code> so với mốc lặn <code>120 cm</code> (<code>10 cm/alen</code>) ⇒ Cần đúng <code>k = 3</code> alen trội!',
      '📐 <b>Bước 3/4:</b> Số tổ hợp chứa đúng <code>3</code> alen trội trong <code>6</code> vị trí là hệ số trung tâm Tam giác Pascal: <code>C(6, 3) = 20</code> phần trên <code>64</code>.',
      '🎯 <b>Bước 4/4:</b> Rút gọn phân số <code>20 ÷ 64</code> chốt tỉ lệ cây cao <code>150 cm</code> ở <code>F₂</code> bằng <b>5/16</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['204-3'] = function (mountEl) {
    const binom6 = [1, 6, 15, 20, 15, 6, 1];
    createBioLab(mountEl, {
      aria: 'Biểu đồ cột và đường cong hình chuông tương tác cộng gộp 3 cặp gen quy định chiều cao cây ngô',
      sliderLabel: 'Số alen trội k trong kiểu gen F₂ (Chiều cao 120 + 10k cm):',
      min: 0, max: 6, step: 1, initVal: 2,
      formatVal: (k) => `k = ${k} alen trội → Cao ${120 + 10 * k} cm`,
      stagePreset: (st) => st === 0 ? { val: 2 } : (st === 1 ? { val: 1 } : { val: 3 }),
      render: (st, kSel) => {
        const bellPts = [];
        const peakDots = [];
        const bars = binom6.map((cnt, k) => {
          const x = 36 + k * 31;
          const bh = Math.round((cnt / 20) * 108);
          const y = 196 - bh;
          const isAct = k === kSel;
          const fill = (st === 4 && k === 3) ? '#10b981' : (isAct ? '#0284c7' : 'rgba(2,132,199,0.24)');
          bellPts.push(`${x + 12},${y}`);
          peakDots.push(`<circle cx="${x + 12}" cy="${y}" r="${isAct ? '3.8' : '2.6'}" fill="${isAct ? '#d97706' : '#0284c7'}"/>`);
          return `
            <rect x="${x}" y="${y}" width="24" height="${bh}" rx="4" fill="${fill}" stroke="#0284c7" stroke-width="${isAct ? '1.8' : '1'}"/>
            <text x="${x + 12}" y="${y - 6}" font-size="8.6" font-weight="800" fill="var(--fg)" text-anchor="middle">${cnt}</text>
            <text x="${x + 12}" y="211" font-size="8.6" font-weight="750" fill="var(--muted)" text-anchor="middle">${120 + 10 * k}</text>
          `;
        }).join('');

        const alleleCircles = [0, 1, 2, 3, 4, 5].map(idx =>
          `<circle cx="${330 + idx * 21}" cy="108" r="6.5" fill="${idx < kSel ? '#10b981' : 'var(--card-alt)'}" stroke="${idx < kSel ? '#047857' : 'var(--border-bright)'}" stroke-width="1.5"/>`
        ).join('');

        const svg = `
          ${svgTopBar('Phân Phối Chuông Cộng Gộp F₂ (AaBbDd × AaBbDd → 64 Tổ Hợp)', 'H = 120 + 10k cm')}
          <rect x="16" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="139" y="56" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">Đường chuông C(6, k) theo chiều cao (cm)</text>
          <line x1="28" y1="196" x2="254" y2="196" stroke="var(--fg)" stroke-width="1.2"/>
          ${bars}
          <polyline points="${bellPts.join(' ')}" fill="none" stroke="#d97706" stroke-width="2"/>
          ${peakDots.join('')}
          <text x="139" y="227" font-size="8.8" font-weight="750" fill="var(--muted)" text-anchor="middle">Pascal bậc 6: 1 – 6 – 15 – 20 – 15 – 6 – 1</text>

          <rect x="270" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="388" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">6 Lôcut alen &amp; Tỉ lệ cao 150 cm</text>
          <rect x="284" y="66" width="208" height="28" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="388" y="84" font-size="9.1" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? '6 vị trí alen độc lập (2⁶ = 64 tổ hợp)' : `Mức k=${kSel}: cao ${120 + 10 * kSel} cm (${binom6[kSel]}/64)`}</text>
          ${alleleCircles}

          ${st >= 2 ? `<rect x="284" y="122" width="208" height="28" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="388" y="140" font-size="9.1" font-weight="800" fill="#7c3aed" text-anchor="middle">120 + 10k = 150 ⇒ Cần k = 3 alen trội</text>` : ''}
          ${st >= 3 ? `<rect x="284" y="155" width="208" height="28" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="388" y="173" font-size="9.2" font-weight="800" fill="#d97706" text-anchor="middle">C(6, 3) ÷ 64 = 20 ÷ 64</text>` : ''}
          ${st === 4 ? `<rect x="284" y="189" width="208" height="33" rx="7" fill="#10b981"/><text x="388" y="210" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">Rút gọn = 5/16 ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt k từ 0 đến 6 alen trội để quan sát tháp chuông Gauss đối xứng',
            'Bước 1: Hợp tử lưỡng bội nhận 3 alen từ bố + 3 alen từ mẹ = 6 vị trí alen độc lập (2⁶ = 64)',
            'Bước 2: Để cao 150 cm (hơn aabbdd 30 cm), cây cần mang đúng k = 3 alen trội',
            'Bước 3: Số cách chọn 3 vị trí alen trội trong 6 vị trí là C(6, 3) = 20 tổ hợp',
            'Bước 4: Rút gọn tối giản 20/64 chốt tỉ lệ cây cao 150 cm là 5/16 ★'
          ])}
        `;
        const readout = st < 4
          ? `Ở mức <b>k = ${kSel} alen trội</b> (chiều cao <code>${120 + 10 * kSel} cm</code>): có <code>C(6, ${kSel}) = ${binom6[kSel]}</code> phần trên tổng <code>64</code> tổ hợp.`
          : `Đỉnh trung tâm <b>k = 3 (150 cm)</b> chiếm <code>20/64 =</code> <b>5/16</b> toàn bộ quần thể <code>F₂</code>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 204-4: Morgan Sex-Linked Cross Aa X^W X^w x Aa X^W Y (Drosophila Red/White Eyes) */
  window.VARIANT_STAGE_CAPTIONS['204-4'] = {
    title: 'Di Truyền Chéo NST Giới Tính X Ở Ruồi Giấm Morgan (Aa XᵂXʷ × Aa XᵂY)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chuyển qua 4 ô tổ hợp NST giới tính <code>XX / XY</code> của phép lai màu mắt <code>XᵂXʷ × XᵂY</code> kết hợp phân ly màu thân <code>Aa × Aa</code>.',
      '👣 <b>Bước 1/4:</b> Cặp gen màu thân trên NST thường: <code>Aa × Aa</code> cho <code>3/4</code> thân xám (<code>A–</code>) và <code>1/4</code> thân đen (<code>aa</code>).',
      '🔎 <b>Bước 2/4:</b> Cặp gen màu mắt trên NST <code>X</code>: <code>XᵂXʷ × XᵂY</code> cho <code>1/4 XᵂXᵂ : 1/4 XᵂXʷ : 1/4 XᵂY : 1/4 XʷY</code>.',
      '📐 <b>Bước 3/4:</b> Cá thể <b>ruồi đực mắt trắng</b> (<code>XʷY</code>) chiếm đúng <code>1/4</code> tổng số con (đã bao gồm giới tính đực — không nhân <code>1/2</code> nữa!).',
      '🎯 <b>Bước 4/4:</b> Nhân hai cặp độc lập: <code>(3/4) × (1/4) = 3/16 =</code> <b>18,75%</b> tổng số ruồi <code>F₁</code>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['204-4'] = function (mountEl) {
    const sexCells = [
      { gt: 'XᵂXᵂ', desc: '♀ Đỏ (1/4)', isWhite: false, isY: false },
      { gt: 'XᵂY', desc: '♂ Đỏ (1/4)', isWhite: false, isY: true },
      { gt: 'XᵂXʷ', desc: '♀ Đỏ (1/4)', isWhite: false, isY: false },
      { gt: 'XʷY', desc: '♂ Trắng (1/4)', isWhite: true, isY: true }
    ];
    function flyHead(cx, cy, isWhite) {
      const eyeFill = isWhite ? '#f8fafc' : '#dc2626';
      const eyeStroke = isWhite ? '#0284c7' : '#991b1b';
      return `
        <ellipse cx="${cx}" cy="${cy}" rx="12" ry="8" fill="#a16207" opacity="0.35" stroke="#78350f" stroke-width="1.2"/>
        <circle cx="${cx - 8}" cy="${cy - 1}" r="5.5" fill="${eyeFill}" stroke="${eyeStroke}" stroke-width="1.4"/>
        <circle cx="${cx + 8}" cy="${cy - 1}" r="5.5" fill="${eyeFill}" stroke="${eyeStroke}" stroke-width="1.4"/>
      `;
    }

    createBioLab(mountEl, {
      aria: 'Bàn cờ di truyền chéo NST X ruồi giấm Morgan mắt đỏ và đực mắt trắng XwY',
      sliderLabel: 'Soi từng tổ hợp NST giới tính ở F₁:',
      min: 0, max: 3, step: 1, initVal: 0,
      formatVal: (idx) => `${sexCells[idx].gt} — ${sexCells[idx].desc}`,
      stagePreset: (st) => st <= 1 ? { val: 0 } : { val: 3 },
      render: (st, idxSel) => {
        const cellIcons = sexCells.map((sc, i) => {
          const cx = 114 + (i % 2) * 82, cy = 115 + Math.floor(i / 2) * 60;
          const act = i === idxSel || (st >= 3 && i === 3);
          const col = sc.isWhite ? '#0284c7' : '#dc2626';
          return `
            ${act ? `<path d="M${cx - 37},${cy - 26} L${cx + 37},${cy - 26} L${cx + 37},${cy + 26} L${cx - 37},${cy + 26} Z" fill="${i === 3 && st === 4 ? 'rgba(16,185,129,0.18)' : 'rgba(2,132,199,0.08)'}" stroke="${i === 3 && st === 4 ? '#10b981' : col}" stroke-width="2"/>` : ''}
            ${flyHead(cx - 12, cy - 4, sc.isWhite)}
            <text x="${cx + 18}" y="${cy - 2}" font-size="9.4" font-weight="900" fill="${col}" text-anchor="middle">${sc.gt}</text>
            <text x="${cx}" y="${cy + 18}" font-size="8.4" font-weight="800" fill="var(--fg)" text-anchor="middle">${sc.desc}</text>
          `;
        }).join('');

        const svg = `
          ${svgTopBar('Ruồi Giấm Morgan: ♀ Aa XᵂXʷ (Xám, Đỏ) × ♂ Aa XᵂY (Xám, Đỏ)', 'Mắt trên NST X')}
          <rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <circle cx="114" cy="68" r="11" fill="rgba(220,38,38,0.15)" stroke="#dc2626" stroke-width="1.4"/>
          <text x="114" y="72" font-size="8.6" font-weight="900" fill="#dc2626" text-anchor="middle">♂Xᵂ</text>
          <circle cx="196" cy="68" r="11" fill="rgba(124,58,237,0.15)" stroke="#7c3aed" stroke-width="1.4"/>
          <path d="M194,63 L194,72 Q194,75 198,74" fill="none" stroke="#7c3aed" stroke-width="1.8"/>
          <text x="215" y="72" font-size="8.4" font-weight="900" fill="#7c3aed">Y</text>

          <circle cx="48" cy="115" r="11" fill="rgba(220,38,38,0.15)" stroke="#dc2626" stroke-width="1.4"/>
          <text x="48" y="119" font-size="8.6" font-weight="900" fill="#dc2626" text-anchor="middle">♀Xᵂ</text>
          <circle cx="48" cy="175" r="11" fill="rgba(2,132,199,0.15)" stroke="#0284c7" stroke-width="1.4"/>
          <text x="48" y="179" font-size="8.6" font-weight="900" fill="#0284c7" text-anchor="middle">♀Xʷ</text>

          <line x1="73" y1="86" x2="237" y2="86" stroke="var(--border-bright)" stroke-width="1.4"/>
          <line x1="73" y1="145" x2="237" y2="145" stroke="var(--border-bright)" stroke-width="1.4"/>
          <line x1="73" y1="204" x2="237" y2="204" stroke="var(--border-bright)" stroke-width="1.4"/>
          <line x1="73" y1="86" x2="73" y2="204" stroke="var(--border-bright)" stroke-width="1.4"/>
          <line x1="155" y1="86" x2="155" y2="204" stroke="var(--border-bright)" stroke-width="1.4"/>
          <line x1="237" y1="86" x2="237" y2="204" stroke="var(--border-bright)" stroke-width="1.4"/>
          ${cellIcons}
          <text x="144" y="223" font-size="8.8" font-weight="750" fill="#0284c7" text-anchor="middle">Di truyền chéo: Mẹ Xʷ → Con đực XʷY!</text>

          <rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="384" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Ghép NST thường × NST giới tính</text>
          <rect x="278" y="70" width="212" height="32" rx="6" fill="var(--card-alt)" stroke="#059669"/>
          <text x="384" y="90" font-size="9.3" font-weight="800" fill="#059669" text-anchor="middle">${st >= 1 ? 'Màu thân Aa × Aa → 3/4 Thân xám (A–)' : 'Cặp Aa phân ly độc lập với cặp XX/XY'}</text>

          ${st >= 2 ? `<rect x="278" y="109" width="212" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/><text x="384" y="129" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">Đực mắt trắng P(XʷY) = 1/4 tổng F₁</text>` : ''}
          ${st >= 3 ? `<rect x="278" y="148" width="212" height="30" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="384" y="167" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">P(A– XʷY) = (3/4) × (1/4) = 3/16</text>` : ''}
          ${st === 4 ? `<rect x="278" y="185" width="212" height="35" rx="7" fill="#10b981"/><text x="384" y="207" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">Tỉ lệ = 3/16 = 18,75% ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Duyệt 4 ô giới tính để thấy 100% ruồi cái mắt đỏ, còn ruồi đực 1 đỏ : 1 trắng',
            'Bước 1: Xét riêng màu thân trên NST thường: Aa × Aa cho 3/4 thân xám (A–)',
            'Bước 2: Xét riêng cặp NST giới tính: tổ hợp đực mắt trắng XʷY chiếm 1/4 toàn bộ đời F₁',
            'Bước 3: Nhân (3/4) × (1/4) = 3/16 (lưu ý 1/4 của XʷY đã bao hàm giới tính đực!)',
            'Bước 4: Đổi 3/16 sang phần trăm chốt đáp số 18,75% tổng số ruồi F₁ ★'
          ])}
        `;
        const readout = st < 4
          ? `Đang soi ô <b>${sexCells[idxSel].gt}</b> (${sexCells[idxSel].desc}) kết hợp với phân ly màu thân <code>3 xám : 1 đen</code>.`
          : `Tỉ lệ ruồi đực thân xám, mắt trắng (<code>A– XʷY</code>) trên tổng số ruồi <code>F₁</code> là <code>3/16 =</code> <b>18,75%</b>.`;
        return { svg, readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 205: PHÂN TÍCH CÂY PHẢ HỆ NGƯỜI (205-1 .. 205-4)
     ========================================================================== */
  function pedNode(x, y, sex, affected, label, subTxt, highlight, carrierDot) {
    const fill = affected ? '#dc2626' : (highlight ? 'rgba(16,185,129,0.22)' : 'var(--card-alt)');
    const stroke = affected ? '#991b1b' : (highlight ? '#10b981' : 'var(--fg)');
    const sw = highlight ? '2.4' : '1.7';
    const shape = sex === 'M'
      ? `<polygon points="${x - 13},${y - 13} ${x + 13},${y - 13} ${x + 13},${y + 13} ${x - 13},${y + 13}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
      : (sex === 'F'
        ? `<circle cx="${x}" cy="${y}" r="13" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
        : `<polygon points="${x},${y - 14} ${x + 14},${y} ${x},${y + 14} ${x - 14},${y}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`);
    return `
      ${shape}
      ${carrierDot ? `<circle cx="${x + 7}" cy="${y - 7}" r="2.6" fill="#7c3aed"/>` : ''}
      <text x="${x}" y="${y + 3.5}" font-size="8.8" font-weight="900" fill="${affected ? '#ffffff' : 'var(--fg)'}" text-anchor="middle">${label}</text>
      ${subTxt ? `<text x="${x}" y="${y + 25}" font-size="8.6" font-weight="800" fill="${highlight ? '#059669' : '#0284c7'}" text-anchor="middle">${subTxt}</text>` : ''}
    `;
  }

  window.VIZ_STAGE_CAPTIONS_EXT['bio_205_pedigree'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt soi từng cá thể trên cây phả hệ 3 thế hệ (<code>□</code> Nam, <code>○</code> Nữ, tô đỏ = mắc bệnh bạch tạng <code>aa</code>).',
    '👣 <b>Bước 1/4:</b> Vì <code>II-1 (aa)</code> và <code>II-4 (aa)</code> bị bệnh trong khi bố mẹ đều bình thường ⇒ cả 4 ông bà <code>I-1, I-2, I-3, I-4</code> chắc chắn là <code>Aa</code>!',
    '🔎 <b>Bước 2/4:</b> Chồng <code>II-2</code> và vợ <code>II-3</code> đều có da bình thường (đã loại <code>aa</code>) ⇒ Mỗi người có xác suất mang gen <code>Aa</code> là <b>2/3</b>!',
    '📐 <b>Bước 3/4:</b> Xác suất con đầu lòng <code>III-1</code> bị bạch tạng (<code>aa</code>) là <code>(2/3) × (2/3) × (1/4) = 1/9</code>.',
    '🎯 <b>Bước 4/4:</b> Nhân thêm xác suất sinh <b>bé gái</b> (<code>1/2</code>): <code>(1/9) × (1/2) =</code> <b>1/18</b>!'
  ];

  window.VIZ_REGISTRY['bio_205_pedigree'] = function (mountEl) {
    const focusList = ['Toàn phả hệ', 'Ông bà thế hệ I', 'Em bệnh II-1 & II-4', 'Vợ chồng II-2 × II-3', 'Con gái III-1'];
    createBioLab(mountEl, {
      aria: 'Cây phả hệ 3 thế hệ bệnh bạch tạng lặn trên NST thường',
      sliderLabel: 'Điểm soi biện luận trên cây phả hệ:',
      min: 0, max: 4, step: 1, initVal: 0,
      formatVal: (idx) => focusList[idx],
      stagePreset: (st) => ({ val: st }),
      render: (st, fIdx) => {
        const svg = `
          ${svgTopBar('Phả Hệ 3 Thế Hệ Bệnh Bạch Tạng (a Lặn NST Thường)', '□ Nam • ○ Nữ • Đỏ: aa')}
          <rect x="16" y="40" width="286" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <line x1="62" y1="68" x2="122" y2="68" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="92" y1="68" x2="92" y2="106" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="58" y1="106" x2="126" y2="106" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="58" y1="106" x2="58" y2="120" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="126" y1="106" x2="126" y2="120" stroke="var(--fg)" stroke-width="1.5"/>

          <line x1="196" y1="68" x2="256" y2="68" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="226" y1="68" x2="226" y2="106" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="192" y1="106" x2="260" y2="106" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="192" y1="106" x2="192" y2="120" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="260" y1="106" x2="260" y2="120" stroke="var(--fg)" stroke-width="1.5"/>

          <line x1="126" y1="133" x2="192" y2="133" stroke="#0284c7" stroke-width="2"/>
          <line x1="159" y1="133" x2="159" y2="182" stroke="#0284c7" stroke-width="2"/>

          ${pedNode(62, 68, 'M', false, 'I-1', st >= 1 ? 'Aa' : '', fIdx === 1, st >= 1)}
          ${pedNode(122, 68, 'F', false, 'I-2', st >= 1 ? 'Aa' : '', fIdx === 1, st >= 1)}
          ${pedNode(196, 68, 'M', false, 'I-3', st >= 1 ? 'Aa' : '', fIdx === 1, st >= 1)}
          ${pedNode(256, 68, 'F', false, 'I-4', st >= 1 ? 'Aa' : '', fIdx === 1, st >= 1)}

          ${pedNode(58, 133, 'F', true, 'II-1', 'aa', fIdx === 2, false)}
          ${pedNode(126, 133, 'M', false, 'II-2', st >= 2 ? '2/3 Aa' : '', fIdx === 3 || st === 2, false)}
          ${pedNode(192, 133, 'F', false, 'II-3', st >= 2 ? '2/3 Aa' : '', fIdx === 3 || st === 2, false)}
          ${pedNode(260, 133, 'M', true, 'II-4', 'aa', fIdx === 2, false)}

          ${pedNode(159, 196, 'F', false, 'III-1', st === 4 ? '♀ aa = 1/18' : '♀ ?', fIdx === 4 || st === 4, false)}

          <rect x="310" y="40" width="196" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="408" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Chuỗi xác suất Mendel</text>
          <rect x="322" y="68" width="172" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="408" y="88" font-size="9.1" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'I-1..I-4 đều là Aa (100%)' : 'Soi phả hệ từ thế hệ con bệnh'}</text>

          ${st >= 2 ? `<rect x="322" y="107" width="172" height="32" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="408" y="127" font-size="9.1" font-weight="800" fill="#7c3aed" text-anchor="middle">P(II-2=Aa) = P(II-3=Aa) = 2/3</text>` : ''}
          ${st >= 3 ? `<rect x="322" y="146" width="172" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="408" y="166" font-size="9.1" font-weight="800" fill="#d97706" text-anchor="middle">P(aa) = (2/3)×(2/3)×(1/4) = 1/9</text>` : ''}
          ${st === 4 ? `<rect x="322" y="186" width="172" height="35" rx="7" fill="#10b981"/><text x="408" y="208" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">♀ Bạch tạng = 1/18 ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt để kiểm tra quan hệ huyết thống qua 3 thế hệ I → II → III',
            'Bước 1: Hai người em II-1 và II-4 bị bệnh (aa) ép cả 4 ông bà thế hệ I đều là Aa',
            'Bước 2: Chồng II-2 và vợ II-3 có kiểu hình trội bình thường nên mỗi người có 2/3 là Aa',
            'Bước 3: Xác suất sinh con bị bệnh aa là (2/3) × (2/3) × (1/4) = 1/9',
            'Bước 4: Nhân xác suất giới tính nữ (1/2) chốt P(bé gái bạch tạng) = 1/18 ★'
          ])}
        `;
        const readout = st < 4
          ? `Đang soi: <b>${focusList[fIdx]}</b> — chú ý phân biệt người bình thường có em ruột bị bệnh với quần thể ngẫu phối.`
          : `Kết quả tư vấn di truyền cho <code>III-1</code>: xác suất sinh <b>con gái mắc bệnh bạch tạng</b> là <b>1/18</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 205-2: X-Linked Hemophilia Pedigree */
  window.VARIANT_STAGE_CAPTIONS['205-2'] = {
    title: 'Phả Hệ Bệnh Máu Khó Đông Liên Kết NST Giới Tính X (P(II-2 = XᴴXʰ) = 1/2)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt theo dõi đường truyền NST <code>Xʰ</code> gây bệnh máu khó đông qua 3 thế hệ.',
      '👣 <b>Bước 1/4:</b> Bố <code>I-1</code> bình thường là <code>XᴴY</code>; anh trai <code>II-1</code> bị bệnh là <code>XʰY</code> (nhận <code>Xʰ</code> từ mẹ) ⇒ Mẹ <code>I-2</code> chắc chắn là <code>XᴴXʰ</code>!',
      '🔎 <b>Bước 2/4:</b> Phép lai <code>XᴴY × XᴴXʰ</code> tạo giới nữ <code>1/2 XᴴXᴴ : 1/2 XᴴXʰ</code> (không có nữ bệnh bị loại!) ⇒ <code>P(II-2 = XᴴXʰ) = 1/2</code>!',
      '📐 <b>Bước 3/4:</b> Chồng <code>II-3</code> bình thường là <code>XᴴY</code>. Nếu vợ <code>II-2</code> là <code>XᴴXʰ</code>, tỉ lệ sinh con mắc bệnh (<code>XʰY</code>) trên tổng số con là <code>1/4</code>.',
      '🎯 <b>Bước 4/4:</b> Xác suất con đầu lòng <code>III-1</code> mắc bệnh máu khó đông bằng <code>(1/2) × (1/4) =</code> <b>1/8</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['205-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Cây phả hệ 3 thế hệ bệnh máu khó đông liên kết gen lặn trên NST giới tính X',
      sliderLabel: 'Bước truy vết chiếc NST Xʰ trên phả hệ:',
      min: 0, max: 3, step: 1, initVal: 0,
      formatVal: (idx) => ['Quan sát chung', 'Ông bà I-1 × I-2', 'Người mẹ II-2 (1/2)', 'Con đầu lòng III-1'][idx],
      stagePreset: (st) => ({ val: Math.min(3, st) }),
      render: (st, fIdx) => {
        const svg = `
          ${svgTopBar('Phả Hệ Máu Khó Đông Trên NST X (Xᴴ Đông Máu > Xʰ Khó Đông)', 'Di truyền chéo')}
          <rect x="16" y="40" width="272" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <line x1="88" y1="68" x2="164" y2="68" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="126" y1="68" x2="126" y2="106" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="82" y1="106" x2="168" y2="106" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="82" y1="106" x2="82" y2="120" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="168" y1="106" x2="168" y2="120" stroke="var(--fg)" stroke-width="1.5"/>

          <line x1="168" y1="133" x2="238" y2="133" stroke="#0284c7" stroke-width="2"/>
          <line x1="203" y1="133" x2="203" y2="182" stroke="#0284c7" stroke-width="2"/>

          ${pedNode(88, 68, 'M', false, 'I-1', st >= 1 ? 'XᴴY' : '', fIdx === 1, false)}
          ${pedNode(164, 68, 'F', false, 'I-2', st >= 1 ? 'XᴴXʰ' : '', fIdx === 1, st >= 1)}
          ${pedNode(82, 133, 'M', true, 'II-1', 'XʰY', fIdx === 1, false)}
          ${pedNode(168, 133, 'F', false, 'II-2', st >= 2 ? '1/2 XᴴXʰ' : '', fIdx === 2 || st === 2, st >= 2)}
          ${pedNode(238, 133, 'M', false, 'II-3', st >= 1 ? 'XᴴY' : '', fIdx === 2, false)}
          ${pedNode(203, 196, 'U', false, 'III-1', st === 4 ? 'P = 1/8 ★' : '?', fIdx === 3 || st === 4, false)}

          <circle cx="48" cy="188" r="14" fill="rgba(124,58,237,0.10)" stroke="#7c3aed" stroke-width="1.2"/>
          <line x1="44" y1="181" x2="44" y2="195" stroke="#0284c7" stroke-width="2"/>
          <line x1="52" y1="181" x2="52" y2="195" stroke="#dc2626" stroke-width="2"/>
          <circle cx="52" cy="184" r="2.2" fill="#dc2626"/>
          <text x="48" y="213" font-size="8.2" font-weight="800" fill="#7c3aed" text-anchor="middle">Thể mang XᴴXʰ</text>

          <rect x="298" y="40" width="208" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="402" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Khác biệt vàng: 1/2 vs 2/3!</text>
          <rect x="310" y="68" width="184" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="402" y="88" font-size="9.1" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'II-1 (XʰY) ⇒ Mẹ I-2 là XᴴXʰ' : 'Nam bình thường luôn là XᴴY'}</text>

          ${st >= 2 ? `<rect x="310" y="107" width="184" height="34" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="402" y="128" font-size="9.1" font-weight="800" fill="#7c3aed" text-anchor="middle">Con gái II-2: 1/2 XᴴXᴴ : 1/2 XᴴXʰ</text>` : ''}
          ${st >= 3 ? `<rect x="310" y="148" width="184" height="30" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="402" y="167" font-size="9.1" font-weight="800" fill="#d97706" text-anchor="middle">XᴴXʰ × XᴴY → 1/4 con là XʰY</text>` : ''}
          ${st === 4 ? `<rect x="310" y="185" width="184" height="35" rx="7" fill="#10b981"/><text x="402" y="207" font-size="10" font-weight="900" fill="#ffffff" text-anchor="middle">P(III-1 bị bệnh) = 1/8 ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Soi phả hệ bệnh liên kết NST X (hình thoi III-1 là thai nhi chưa biết giới tính)',
            'Bước 1: Anh trai II-1 (XʰY) nhận Xʰ từ mẹ I-2 bình thường ⇒ I-2 chắc chắn là XᴴXʰ',
            'Bước 2: Từ XᴴY × XᴴXʰ mọi con gái đều khỏe mạnh ⇒ P(II-2 mang XᴴXʰ) = 1/2 (khác 2/3!)',
            'Bước 3: Nếu II-2 là XᴴXʰ kết hôn với XᴴY, tổ hợp bị bệnh duy nhất XʰY chiếm 1/4 tổng số con',
            'Bước 4: Nhân (1/2) × (1/4) chốt xác suất con đầu lòng mắc máu khó đông = 1/8 ★'
          ])}
        `;
        const readout = st < 4
          ? `Lưu ý mấu chốt: ở gen lặn trên <code>X</code>, bố <code>I-1 (XᴴY)</code> truyền <code>Xᴴ</code> cho mọi con gái nên không có ô nữ bệnh bị loại khỏi mẫu số.`
          : `Xác suất con đầu lòng <code>III-1</code> mắc bệnh máu khó đông là <code>(1/2) × (1/4) =</code> <b>1/8</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 205-3: Two-Child Total Probability Pedigree (17/24 vs 25/36 trap) */
  window.VARIANT_STAGE_CAPTIONS['205-3'] = {
    title: 'Phả Hệ Bệnh PKU & Cây Xác Suất Toàn Phần Khi Sinh 2 Người Con Cùng Cặp Bố Mẹ',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chuyển giữa hai nhánh trường hợp kiểu gen của người bố <code>II-2</code> để hiểu vì sao 2 người con chung bố mẹ không độc lập biên!',
      '👣 <b>Bước 1/4:</b> Bố <code>II-2</code> có cô <code>II-1 (aa)</code> nên <code>II-2</code> là <code>(1/3 AA : 2/3 Aa)</code>; mẹ <code>II-3</code> có ông ngoại <code>I-3 (aa)</code> nên <code>II-3</code> là <code>100% Aa</code>!',
      '🔎 <b>Bước 2/4:</b> Nhánh 1 (xác suất <code>1/3</code>): cặp vợ chồng là <code>AA × Aa</code> ⇒ Cả 2 con đều bình thường với xác suất <code>1 × 1 = 1</code>!',
      '📐 <b>Bước 3/4:</b> Nhánh 2 (xác suất <code>2/3</code>): cặp vợ chồng là <code>Aa × Aa</code> ⇒ Cả 2 con đều bình thường với xác suất <code>(3/4) × (3/4) = 9/16</code>.',
      '🎯 <b>Bước 4/4:</b> Cộng xác suất toàn phần: <code>(1/3)×1 + (2/3)×(9/16) = 1/3 + 3/8 =</code> <b>17/24</b> (khác bẫy sai <code>(5/6)² = 25/36</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['205-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Phả hệ PKU và sơ đồ cây xác suất toàn phần sinh hai con đều bình thường',
      sliderLabel: 'Soi nhánh kiểu gen của cặp bố mẹ II-2 × II-3:',
      min: 0, max: 2, step: 1, initVal: 0,
      formatVal: (m) => ['Sơ đồ phả hệ chung', 'Nhánh 1: AA × Aa (1/3)', 'Nhánh 2: Aa × Aa (2/3)'][m],
      stagePreset: (st) => st <= 1 ? { val: 0 } : (st === 2 ? { val: 1 } : { val: 2 }),
      render: (st, bMode) => {
        const svg = `
          ${svgTopBar('Phả Hệ PKU & Sinh 2 Con (III-1, III-2) Bình Thường', 'Tránh bẫy (5/6)²!')}
          <rect x="16" y="40" width="248" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <line x1="52" y1="68" x2="102" y2="68" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="77" y1="68" x2="77" y2="104" stroke="var(--fg)" stroke-width="1.4"/>
          <line x1="48" y1="104" x2="108" y2="104" stroke="var(--fg)" stroke-width="1.4"/>
          <line x1="48" y1="104" x2="48" y2="118" stroke="var(--fg)" stroke-width="1.4"/>
          <line x1="108" y1="104" x2="108" y2="118" stroke="var(--fg)" stroke-width="1.4"/>

          <line x1="176" y1="68" x2="228" y2="68" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="202" y1="68" x2="202" y2="118" stroke="var(--fg)" stroke-width="1.4"/>

          <line x1="108" y1="131" x2="202" y2="131" stroke="#0284c7" stroke-width="2"/>
          <line x1="155" y1="131" x2="155" y2="168" stroke="#0284c7" stroke-width="1.8"/>
          <line x1="122" y1="168" x2="188" y2="168" stroke="#0284c7" stroke-width="1.8"/>
          <line x1="122" y1="168" x2="122" y2="184" stroke="#0284c7" stroke-width="1.8"/>
          <line x1="188" y1="168" x2="188" y2="184" stroke="#0284c7" stroke-width="1.8"/>

          ${pedNode(52, 68, 'M', false, 'I-1', '', false, false)}
          ${pedNode(102, 68, 'F', false, 'I-2', '', false, false)}
          ${pedNode(176, 68, 'M', true, 'I-3', 'aa', false, false)}
          ${pedNode(228, 68, 'F', false, 'I-4', '', false, false)}

          ${pedNode(48, 131, 'F', true, 'II-1', 'aa', false, false)}
          ${pedNode(108, 131, 'M', false, 'II-2', st >= 1 ? '1/3:2/3' : '', bMode >= 1, false)}
          ${pedNode(202, 131, 'F', false, 'II-3', st >= 1 ? '100%Aa' : '', bMode >= 1, st >= 1)}

          ${pedNode(122, 197, 'U', false, 'III-1', '', st === 4, false)}
          ${pedNode(188, 197, 'U', false, 'III-2', '', st === 4, false)}

          <rect x="274" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="390" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Phân hoạch kiểu gen bố mẹ</text>
          <rect x="286" y="68" width="208" height="34" rx="6" fill="${bMode === 1 ? 'rgba(2,132,199,0.14)' : 'var(--card-alt)'}" stroke="#0284c7"/>
          <text x="390" y="89" font-size="9.1" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 2 ? 'TH1 (1/3): AA × Aa → P(2 BT) = 1² = 1' : 'Bố II-2 là AA (1/3) hoặc Aa (2/3)'}</text>

          <rect x="286" y="109" width="208" height="34" rx="6" fill="${bMode === 2 ? 'rgba(124,58,237,0.14)' : 'var(--card-alt)'}" stroke="#7c3aed"/>
          <text x="390" y="130" font-size="9.1" font-weight="800" fill="#7c3aed" text-anchor="middle">${st >= 3 ? 'TH2 (2/3): Aa × Aa → P(2 BT) = (3/4)²' : 'Mẹ II-3 chắc chắn 100% là Aa'}</text>

          ${st >= 3 && st < 4 ? `<rect x="286" y="151" width="208" height="34" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="390" y="172" font-size="9.2" font-weight="800" fill="#d97706" text-anchor="middle">Tổng = 1/3 × 1 + 2/3 × 9/16</text>` : ''}
          ${st === 4 ? `<rect x="286" y="153" width="208" height="66" rx="7" fill="#10b981"/><text x="390" y="179" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">P(Cả 2 con BT) = 17/24 ★</text><text x="390" y="202" font-size="8.9" font-weight="800" fill="#ffffff" text-anchor="middle">(Khác hẳn bẫy sai 25/36!)</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Soi hai đứa con III-1 và III-2 cùng sinh ra từ cặp bố mẹ II-2 × II-3',
            'Bước 1: Chốt bố II-2 là (1/3 AA : 2/3 Aa) còn mẹ II-3 chắc chắn 100% là Aa (do I-3 là aa)',
            'Bước 2: Trường hợp 1 (trọng số 1/3): AA × Aa luôn sinh 100% con bình thường (1 × 1 = 1)',
            'Bước 3: Trường hợp 2 (2/3): Aa × Aa sinh cả 2 con bình thường với xác suất (3/4)² = 9/16',
            'Bước 4: Cộng xác suất toàn phần: 1/3 + (2/3)×(9/16) = 1/3 + 3/8 = 17/24 ★'
          ])}
        `;
        const readout = st < 4
          ? `Đang soi <b>${['toàn bộ phả hệ', 'Trường hợp 1 (AA × Aa)', 'Trường hợp 2 (Aa × Aa)'][bMode]}</b>: hai đứa con dùng chung kiểu gen thật của bố <code>II-2</code>!`
          : `Công thức xác suất toàn phần cho chính xác <b>17/24</b> (lớn hơn <code>25/36</code> đúng <code>1/72</code>).`;
        return { svg, readout };
      }
    });
  };

  /* Variant 205-4: Two-Trait ABO Blood Group + Albinism Pedigree */
  window.VARIANT_STAGE_CAPTIONS['205-4'] = {
    title: 'Phả Hệ Phối Hợp Nhóm Máu ABO (NST Số 9) & Bệnh Bạch Tạng (NST Số 11)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt xem sự di truyền độc lập của nhóm máu <code>ABO</code> và sắc tố da từ bố chồng/mẹ vợ xuống con đầu lòng.',
      '👣 <b>Bước 1/4:</b> Bố chồng có nhóm máu O, bạch tạng (<code>IᴼIᴼ aa</code>) ⇒ Người chồng (máu A, da thường) chắc chắn <code>100%</code> là <code>IᴬIᴼ Aa</code>!',
      '🔎 <b>Bước 2/4:</b> Mẹ vợ có nhóm máu O, bạch tạng (<code>IᴼIᴼ aa</code>) ⇒ Người vợ (máu B, da thường) chắc chắn <code>100%</code> là <code>IᴮIᴼ Aa</code>!',
      '📐 <b>Bước 3/4:</b> Tách hai phép lai: <code>IᴬIᴼ × IᴮIᴼ</code> cho <code>1/4</code> máu <code>AB</code> (<code>IᴬIᴮ</code>); <code>Aa × Aa</code> cho <code>3/4</code> da bình thường (<code>A–</code>).',
      '🎯 <b>Bước 4/4:</b> Nhân hai tính trạng phân ly độc lập: <code>(1/4) × (3/4) =</code> <b>3/16</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['205-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Phả hệ hai tính trạng nhóm máu ABO và bệnh bạch tạng phân ly độc lập',
      sliderLabel: 'Soi từng nhóm máu có thể có ở con đầu lòng:',
      min: 0, max: 3, step: 1, initVal: 0,
      formatVal: (idx) => ['Nhóm máu A (1/4)', 'Nhóm máu B (1/4)', 'Nhóm máu O (1/4)', 'Nhóm máu AB (1/4)'][idx],
      stagePreset: (st) => st <= 2 ? { val: st } : { val: 3 },
      render: (st, bgIdx) => {
        const bgNames = ['Máu A (IᴬIᴼ)', 'Máu B (IᴮIᴼ)', 'Máu O (IᴼIᴼ)', 'Máu AB (IᴬIᴮ)'];
        const svg = `
          ${svgTopBar('Phả Hệ Kép: Nhóm Máu ABO (NST 9) × Bạch Tạng (NST 11)', 'Phân ly độc lập')}
          <rect x="16" y="40" width="252" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <line x1="74" y1="68" x2="74" y2="118" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="208" y1="68" x2="208" y2="118" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="74" y1="131" x2="208" y2="131" stroke="#0284c7" stroke-width="2"/>
          <line x1="141" y1="131" x2="141" y2="182" stroke="#0284c7" stroke-width="2"/>

          <circle cx="44" cy="186" r="14" fill="rgba(2,132,199,0.09)" stroke="#0284c7" stroke-width="1.2"/>
          <line x1="40" y1="179" x2="40" y2="193" stroke="#0284c7" stroke-width="2"/>
          <line x1="48" y1="181" x2="48" y2="191" stroke="#059669" stroke-width="2"/>
          <text x="44" y="211" font-size="8.4" font-weight="800" fill="#0284c7" text-anchor="middle">NST 9 &amp; 11</text>

          <ellipse cx="236" cy="186" rx="13" ry="8" fill="rgba(220,38,38,0.22)" stroke="#dc2626" stroke-width="1.4"/>
          <circle cx="228" cy="178" r="2.3" fill="#0284c7"/>
          <circle cx="244" cy="178" r="2.3" fill="#d97706"/>
          <text x="236" y="211" font-size="8.4" font-weight="800" fill="#dc2626" text-anchor="middle">Kháng nguyên</text>

          ${pedNode(74, 68, 'M', true, 'Bố', 'Máu O, aa', false, false)}
          ${pedNode(208, 68, 'F', true, 'Mẹ', 'Máu O, aa', false, false)}
          ${pedNode(74, 131, 'M', false, 'Chồng', st >= 1 ? 'IᴬIᴼ Aa' : 'Máu A, BT', st >= 1, st >= 1)}
          ${pedNode(208, 131, 'F', false, 'Vợ', st >= 2 ? 'IᴮIᴼ Aa' : 'Máu B, BT', st >= 2, st >= 2)}
          ${pedNode(141, 196, 'U', false, 'Con', st === 4 ? 'AB, BT: 3/16' : bgNames[bgIdx], st === 4, false)}

          <rect x="278" y="40" width="228" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="392" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Chốt kiểu gen 100% không hệ số 2/3!</text>
          <rect x="290" y="68" width="204" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="392" y="88" font-size="9.1" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'Chồng: IᴬIᴼ Aa (nhận Iᴼ, a từ bố)' : 'Bố chồng máu O, aa chỉ truyền (Iᴼ a)'}</text>

          ${st >= 2 ? `<rect x="290" y="107" width="204" height="32" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="392" y="127" font-size="9.1" font-weight="800" fill="#7c3aed" text-anchor="middle">Vợ: IᴮIᴼ Aa (nhận Iᴼ, a từ mẹ)</text>` : ''}
          ${st >= 3 ? `<rect x="290" y="146" width="204" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="392" y="166" font-size="9.1" font-weight="800" fill="#d97706" text-anchor="middle">P(Máu AB) = 1/4  |  P(Da thường) = 3/4</text>` : ''}
          ${st === 4 ? `<rect x="290" y="185" width="204" height="35" rx="7" fill="#10b981"/><text x="392" y="207" font-size="10" font-weight="900" fill="#ffffff" text-anchor="middle">P(AB, bình thường) = 3/16 ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Cặp vợ chồng Máu A × Máu B này có thể sinh con mang đủ cả 4 nhóm máu A, B, AB, O!',
            'Bước 1: Chồng máu A, da thường có bố đẻ IᴼIᴼ aa nên kiểu gen chồng khóa cứng 100% là IᴬIᴼ Aa',
            'Bước 2: Vợ máu B, da thường có mẹ đẻ IᴼIᴼ aa nên kiểu gen vợ khóa cứng 100% là IᴮIᴼ Aa',
            'Bước 3: Tính riêng P(IᴬIᴮ) = 1/4 trên NST số 9 và P(A–) = 3/4 trên NST số 11',
            'Bước 4: Nhân hai biến cố độc lập (1/4) × (3/4) chốt đáp số = 3/16 ★'
          ])}
        `;
        const readout = st < 4
          ? `Đang khảo sát khả năng sinh con <b>${bgNames[bgIdx]}</b>: mỗi nhóm máu <code>A, B, AB, O</code> đều có xác suất <code>1/4</code>.`
          : `Kiểu gen hai vợ chồng đã xác định chắc chắn <code>100%</code> ⇒ xác suất con đầu lòng máu AB, da thường là <b>3/16</b>.`;
        return { svg, readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 206: THÁP NĂNG LƯỢNG SINH THÁI & CHU TRÌNH C–N (206-1 .. 206-4)
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_206_energy10'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt soi từng tầng hình thang của Tháp năng lượng đồng cỏ (<code>kcal/m²/năm</code>) và các mũi tên thất thoát nhiệt hô hấp.',
    '👣 <b>Bước 1/4:</b> Ánh xạ chuẩn thuật ngữ: Bậc dinh dưỡng cấp 1 = SVSX (<code>2,0×10⁶</code>); Bậc dinh dưỡng cấp 2 = SVTT bậc 1 (<code>2,4×10⁵</code>).',
    '🔎 <b>Bước 2/4:</b> Bậc dinh dưỡng cấp 3 chính là <b>Sinh vật tiêu thụ bậc 2</b> (Chim ăn côn trùng) với <code>E₃ = 3,0×10⁴ kcal/m²/năm</code>!',
    '📐 <b>Bước 3/4:</b> Lập tỉ số hiệu suất sinh thái Lindeman giữa bậc cấp 3 và bậc cấp 2: <code>H = (3,0×10⁴ ÷ 2,4×10⁵) × 100% = (30 ÷ 240) × 100%</code>.',
    '🎯 <b>Bước 4/4:</b> Rút gọn <code>(1 ÷ 8) × 100%</code> chốt hiệu suất sinh thái <b>H = 12,5%</b>!'
  ];

  window.VIZ_REGISTRY['bio_206_energy10'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Tháp hình thang năng lượng sinh thái Lindeman 3 bậc kèm mũi tên cong thất thoát nhiệt hô hấp',
      sliderLabel: 'Soi cặp chuyển hóa trên tháp năng lượng:',
      min: 1, max: 3, step: 1, initVal: 1,
      formatVal: (lv) => ['Bậc 1 (Cỏ: 2,0×10⁶)', 'Bậc 2 / Bậc 1 (Côn trùng)', 'Bậc 3 / Bậc 2 (Chim ăn sâu)'][lv - 1],
      stagePreset: (st) => st === 0 ? { val: 1 } : (st === 1 ? { val: 2 } : { val: 3 }),
      render: (st, lvSel) => {
        const svg = `
          ${svgTopBar('Tháp Năng Lượng Lindeman (kcal/m²/năm) & Nhiệt Hô Hấp', 'Quy luật ~10%')}
          <rect x="16" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="138" y="56" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">Hình thang năng lượng &amp; dòng tỏa nhiệt</text>

          <circle cx="42" cy="78" r="7" fill="#f59e0b"/>
          <line x1="51" y1="84" x2="64" y2="96" stroke="#f59e0b" stroke-width="1.4"/>
          <line x1="46" y1="88" x2="54" y2="104" stroke="#f59e0b" stroke-width="1.4"/>

          <polygon points="88,108 164,108 150,72 102,72" fill="${lvSel === 3 ? 'rgba(16,185,129,0.22)' : 'rgba(220,38,38,0.14)'}" stroke="${st === 4 ? '#10b981' : '#dc2626'}" stroke-width="2"/>
          <text x="126" y="88" font-size="8.6" font-weight="900" fill="#dc2626" text-anchor="middle">Bậc 3 (SVTT 2)</text>
          <text x="126" y="101" font-size="8.8" font-weight="800" fill="var(--fg)" text-anchor="middle">3,0×10⁴</text>
          <path d="M160,90 Q196,88 214,76" fill="none" stroke="#d97706" stroke-width="1.6" stroke-dasharray="3 2"/>
          <polygon points="217,74 209,75 213,81" fill="#d97706"/>

          <polygon points="60,154 192,154 170,114 82,114" fill="${lvSel >= 2 ? 'rgba(2,132,199,0.18)' : 'var(--card-alt)'}" stroke="#0284c7" stroke-width="2"/>
          <text x="126" y="132" font-size="8.9" font-weight="900" fill="#0284c7" text-anchor="middle">Bậc 2 (SVTT 1)</text>
          <text x="126" y="146" font-size="9" font-weight="800" fill="var(--fg)" text-anchor="middle">2,4×10⁵</text>
          <path d="M184,134 Q214,132 228,118" fill="none" stroke="#d97706" stroke-width="1.7" stroke-dasharray="3 2"/>
          <polygon points="231,115 223,117 228,123" fill="#d97706"/>

          <polygon points="30,204 222,204 198,160 54,160" fill="rgba(5,150,105,0.18)" stroke="#059669" stroke-width="2"/>
          <text x="126" y="179" font-size="9" font-weight="900" fill="#059669" text-anchor="middle">Bậc 1 (SVSX — Cỏ)</text>
          <text x="126" y="195" font-size="9.1" font-weight="800" fill="var(--fg)" text-anchor="middle">2,0×10⁶</text>
          <path d="M212,182 Q234,178 244,164" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="3 2"/>
          <polygon points="246,161 239,164 244,169" fill="#d97706"/>
          <text x="224" y="102" font-size="8.4" font-weight="800" fill="#d97706" text-anchor="middle">Nhiệt↑</text>
          <text x="138" y="223" font-size="8.8" font-weight="750" fill="var(--muted)" text-anchor="middle">~88–90% tỏa nhiệt qua mỗi bậc chuyển hóa</text>

          <rect x="268" y="40" width="238" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="387" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Ánh xạ Bậc dinh dưỡng &amp; Hiệu suất</text>
          <rect x="282" y="68" width="210" height="34" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="387" y="89" font-size="9.1" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'Bậc DD cấp 2 = SVTT 1 = 240 000' : 'Cẩn thận lệch chỉ số SVTT và Bậc DD!'}</text>

          ${st >= 2 ? `<rect x="282" y="109" width="210" height="32" rx="6" fill="var(--card-alt)" stroke="#dc2626"/><text x="387" y="129" font-size="9.2" font-weight="800" fill="#dc2626" text-anchor="middle">Bậc DD cấp 3 = SVTT 2 = 30 000</text>` : ''}
          ${st >= 3 ? `<rect x="282" y="148" width="210" height="30" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="387" y="167" font-size="9.2" font-weight="800" fill="#d97706" text-anchor="middle">H = (30 000 ÷ 240 000) × 100%</text>` : ''}
          ${st === 4 ? `<rect x="282" y="185" width="210" height="35" rx="7" fill="#10b981"/><text x="387" y="207" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">Hiệu suất H = 12,5% ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Soi 3 tầng hình thang năng lượng và mũi tên nhiệt hô hấp thất thoát sang bên phải',
            'Bước 1: Đổi về cùng đơn vị: Bậc dinh dưỡng cấp 2 (Côn trùng) có E₂ = 240 000 kcal/m²/năm',
            'Bước 2: Bậc dinh dưỡng cấp 3 (Chim ăn sâu) có E₃ = 30 000 kcal/m²/năm',
            'Bước 3: Lập tỉ số hiệu suất sinh thái H₃/₂ = (E₃ ÷ E₂) × 100% = (1/8) × 100%',
            'Bước 4: Chốt hiệu suất sinh thái giữa bậc 3 và bậc 2 là H = 12,5% ★'
          ])}
        `;
        const readout = st < 4
          ? `Đang soi tầng <b>#${lvSel}</b>: nhớ quy tắc vàng <code>Bậc dinh dưỡng cấp k = Sinh vật tiêu thụ bậc (k − 1)</code>.`
          : `<code>H₃/₂ = (3,0×10⁴ ÷ 2,4×10⁵) × 100% =</code> <b>12,5%</b> (cao hơn <code>H₂/₁ = 12,0%</code>).`;
        return { svg, readout };
      }
    });
  };

  /* Variant 206-2: Caterpillar Bioenergetic Budget Sankey (I = A + F, A = P + R) */
  window.VARIANT_STAGE_CAPTIONS['206-2'] = {
    title: 'Giản Đồ Sankey Dòng Năng Lượng Sâu Ăn Lá: Ăn Vào (I) = Phân (F) + Đồng Hóa (A = R + P)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt mức tiêu hao hô hấp <code>R</code> trên nền năng lượng ăn vào <code>I = 4000</code> và phân thải <code>F = 2400 kcal/m²</code>.',
      '👣 <b>Bước 1/4:</b> Tách phần không tiêu hóa được qua phân <code>F = 2400</code> ⇒ Năng lượng thực sự <b>đồng hóa</b> qua thành ruột là <code>A = 4000 − 2400 = 1600 kcal/m²</code>!',
      '🔎 <b>Bước 2/4:</b> Từ <code>A = 1600</code>, trừ đi nhiệt hô hấp tế bào <code>R = 1280</code> còn sản lượng sinh khối mới <code>P = 1600 − 1280 = 320 kcal/m²</code>.',
      '📐 <b>Bước 3/4:</b> Hiệu suất sản xuất ròng (<code>NPE</code>) tính trên mẫu số là năng lượng <b>đã đồng hóa <code>A = 1600</code></b> (không chia cho <code>I = 4000</code>!): <code>320 ÷ 1600</code>.',
      '🎯 <b>Bước 4/4:</b> Chốt hiệu suất sản xuất ròng của quần thể sâu ăn lá <b>NPE = 20%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['206-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Giản đồ Sankey ngân sách phân bổ năng lượng ở quần thể sâu ăn lá',
      sliderLabel: 'Mức năng lượng tiêu hao hô hấp R (kcal/m²):',
      min: 960, max: 1440, step: 160, initVal: 1120,
      formatVal: (r, _m, st) => `R = ${st >= 2 ? 1280 : r} kcal/m²`,
      stagePreset: (st) => st === 0 ? { val: 1120 } : (st === 1 ? { val: 960 } : { val: 1280 }),
      render: (st, rSlider) => {
        const R = st >= 2 ? 1280 : rSlider;
        const A = 1600;
        const P = A - R;

        const svg = `
          ${svgTopBar('Ngân Sách Năng Lượng Sâu Ăn Lá (kcal/m²)', 'I = F + A • A = R + P')}
          <rect x="16" y="40" width="248" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="140" y="56" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">Dòng băng chuyền Sankey (I = 4000)</text>

          <circle cx="52" cy="76" r="5" fill="#10b981"/><circle cx="61" cy="75" r="5" fill="#10b981"/><circle cx="70" cy="77" r="5" fill="#10b981"/><circle cx="79" cy="75" r="5.5" fill="#059669"/>
          <line x1="83" y1="71" x2="87" y2="66" stroke="#047857" stroke-width="1.3"/>

          <path d="M28,100 L86,100 L86,166 L28,166 Z" fill="rgba(5,150,105,0.22)" stroke="#059669" stroke-width="1.8"/>
          <text x="57" y="128" font-size="9" font-weight="900" fill="#059669" text-anchor="middle">Ăn vào I</text>
          <text x="57" y="144" font-size="9.2" font-weight="800" fill="var(--fg)" text-anchor="middle">4000</text>

          <path d="M86,136 C112,136 118,176 142,176 L142,204 C112,204 108,166 86,166 Z" fill="rgba(217,119,6,0.20)" stroke="#d97706" stroke-width="1.4"/>
          <path d="M142,172 L248,172 L248,206 L142,206 Z" fill="rgba(217,119,6,0.16)" stroke="#d97706" stroke-width="1.5"/>
          <text x="195" y="193" font-size="8.9" font-weight="800" fill="#d97706" text-anchor="middle">Phân thải F = 2400</text>

          <path d="M86,100 C104,100 108,88 122,88 L122,122 C108,122 104,132 86,132 Z" fill="rgba(2,132,199,0.20)" stroke="#0284c7" stroke-width="1.4"/>
          <path d="M122,82 L182,82 L182,126 L122,126 Z" fill="rgba(2,132,199,0.18)" stroke="#0284c7" stroke-width="1.6"/>
          <text x="152" y="101" font-size="8.8" font-weight="900" fill="#0284c7" text-anchor="middle">Đồng hóa</text>
          <text x="152" y="116" font-size="9" font-weight="800" fill="var(--fg)" text-anchor="middle">A = 1600</text>

          <path d="M182,92 L198,80 M193,79 L198,80 L197,85" stroke="#dc2626" stroke-width="1.8" fill="none"/>
          <rect x="200" y="66" width="54" height="26" rx="5" fill="rgba(220,38,38,0.15)" stroke="#dc2626"/>
          <text x="227" y="83" font-size="8.7" font-weight="800" fill="#dc2626" text-anchor="middle">R=${R}</text>

          <path d="M182,114 L198,124 M197,119 L198,124 L193,125" stroke="#10b981" stroke-width="1.8" fill="none"/>
          <rect x="200" y="112" width="54" height="28" rx="5" fill="rgba(16,185,129,0.22)" stroke="#059669"/>
          <text x="227" y="130" font-size="8.9" font-weight="900" fill="#059669" text-anchor="middle">P=${P}</text>

          <rect x="274" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="390" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Tính hiệu suất sản xuất ròng NPE</text>
          <rect x="286" y="68" width="208" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="390" y="88" font-size="9.1" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'Đồng hóa A = I − F = 4000 − 2400 = 1600' : 'Phân F = 2400 chưa hề đi qua thành ruột!'}</text>

          ${st >= 2 ? `<rect x="286" y="107" width="208" height="32" rx="6" fill="var(--card-alt)" stroke="#059669"/><text x="390" y="127" font-size="9.1" font-weight="800" fill="#059669" text-anchor="middle">Sản lượng P = A − R = 1600 − 1280 = 320</text>` : ''}
          ${st >= 3 ? `<rect x="286" y="146" width="208" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="390" y="166" font-size="9.1" font-weight="800" fill="#d97706" text-anchor="middle">NPE = (P ÷ A) × 100% = 320 ÷ 1600</text>` : ''}
          ${st === 4 ? `<rect x="286" y="185" width="208" height="35" rx="7" fill="#10b981"/><text x="390" y="207" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">Hiệu suất NPE = 20% ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Quan sát dòng thức ăn I = 4000 chẻ làm hai nhánh Phân F và Đồng hóa A',
            'Bước 1: Trừ phần thải qua phân F = 2400 được năng lượng đồng hóa A = 1600 kcal/m²',
            'Bước 2: Trừ tiếp nhiệt hô hấp R = 1280 được sản lượng sinh khối mới P = 320 kcal/m²',
            'Bước 3: Chia sản lượng P = 320 cho năng lượng ĐÃ ĐỒNG HÓA A = 1600 (tránh bẫy chia 4000!)',
            'Bước 4: Chốt hiệu suất sản xuất ròng NPE = (320 ÷ 1600) × 100% = 20% ★'
          ])}
        `;
        const readout = st < 4
          ? `Với <code>A = 1600 kcal/m²</code> và mức thử <b>R = ${R} kcal/m²</b>: phần tích lũy vào sinh khối mới là <code>P = ${P} kcal/m²</code>.`
          : `Bảo toàn hoàn chỉnh: <code>2400 (F) + 1280 (R) + 320 (P) = 4000 (I)</code> ⇒ <b>NPE = 320 ÷ 1600 = 20%</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 206-3: Solar PAR -> GPP -> NPP -> Cattle Energy Cascade */
  window.VARIANT_STAGE_CAPTIONS['206-3'] = {
    title: 'Chuỗi Chuyển Hóa Năng Lượng Cánh Đồng Ngô: Bức Xạ PAR → GPP → NPP → Đàn Bò',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt tỷ lệ hô hấp tự dưỡng <code>%R<sub>a</sub></code> của cây ngô để xem phần năng suất sơ cấp tinh <code>NPP</code> còn lại cho gia súc.',
      '👣 <b>Bước 1/4:</b> Từ <code>PAR = 1250 triệu kcal/ha</code>, cây ngô quang hợp <code>2,0%</code> tạo ra <code>GPP = 25 triệu kcal/ha</code>.',
      '🔎 <b>Bước 2/4:</b> Cây ngô tự đốt cháy <code>36% GPP</code> cho hô hấp (<code>R<sub>a</sub> = 9 triệu kcal</code>) ⇒ Còn lại <code>NPP = 64% × 25 = 16 triệu kcal/ha</code>!',
      '📐 <b>Bước 3/4:</b> Đàn bò chỉ ăn được sinh khối <code>NPP</code> và đồng hóa được <code>10%</code> nguồn năng lượng <code>NPP</code> đó.',
      '🎯 <b>Bước 4/4:</b> Năng lượng đàn bò đồng hóa được trên 1 ha ngô là <code>10% × 16 =</code> <b>1,6 triệu kcal</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['206-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Dòng năng lượng từ bức xạ PAR mặt trời qua GPP và NPP của ngô tới đàn bò',
      sliderLabel: 'Tỉ lệ hô hấp tự dưỡng của cây ngô (%GPP):',
      min: 20, max: 50, step: 4, initVal: 28,
      formatVal: (ra, _m, st) => `%R<sub>a</sub> = ${st >= 2 ? 36 : ra}% GPP`,
      stagePreset: (st) => st === 0 ? { val: 28 } : (st === 1 ? { val: 32 } : { val: 36 }),
      render: (st, raSlider) => {
        const raPct = st >= 2 ? 36 : raSlider;
        const gpp = 25;
        const npp = gpp * (1 - raPct / 100);
        const cow = npp * 0.10;
        const rays = [0, 45, 90, 135, 180, 225, 270, 315].map(deg => {
          const r = (deg * Math.PI) / 180;
          return `<line x1="${(76 + 11 * Math.cos(r)).toFixed(1)}" y1="${(64 + 11 * Math.sin(r)).toFixed(1)}" x2="${(76 + 16 * Math.cos(r)).toFixed(1)}" y2="${(64 + 16 * Math.sin(r)).toFixed(1)}" stroke="#f59e0b" stroke-width="1.5"/>`;
        }).join('');

        const svg = `
          ${svgTopBar('Chuỗi Năng Lượng 1 ha Ngô: PAR (1250) → GPP → NPP → Đàn Bò', 'Đơn vị: triệu kcal')}
          <rect x="16" y="40" width="488" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <circle cx="76" cy="64" r="8.5" fill="#f59e0b"/>
          ${rays}
          <path d="M28,88 L124,88 L124,152 L28,152 Z" fill="rgba(245,158,11,0.15)" stroke="#d97706" stroke-width="1.8"/>
          <text x="76" y="112" font-size="9.3" font-weight="900" fill="#d97706" text-anchor="middle">Bức xạ PAR</text>
          <text x="76" y="132" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">1250 triệu</text>

          <path d="M126,120 L152,120 M146,116 L152,120 L146,124" stroke="#059669" stroke-width="2.1" fill="none"/>
          <text x="139" y="111" font-size="8.7" font-weight="800" fill="#059669" text-anchor="middle">2%</text>

          <line x1="202" y1="54" x2="202" y2="84" stroke="#16a34a" stroke-width="2.2"/>
          <path d="M202,72 Q190,62 184,68 M202,66 Q214,56 220,62" fill="none" stroke="#16a34a" stroke-width="1.8"/>
          <path d="M154,88 L250,88 L250,152 L154,152 Z" fill="rgba(16,185,129,0.15)" stroke="#059669" stroke-width="1.8"/>
          <text x="202" y="112" font-size="9.3" font-weight="900" fill="#059669" text-anchor="middle">Sơ cấp thô GPP</text>
          <text x="202" y="132" font-size="10" font-weight="900" fill="var(--fg)" text-anchor="middle">${st >= 1 ? '25 triệu' : '2% × PAR'}</text>
          <path d="M202,152 L202,186 M198,180 L202,186 L206,180" stroke="#dc2626" stroke-width="1.8" fill="none"/>
          <text x="202" y="202" font-size="9" font-weight="800" fill="#dc2626" text-anchor="middle">Hô hấp Rₐ (${raPct}%)</text>

          <path d="M252,120 L282,120 M276,116 L282,120 L276,124" stroke="#0284c7" stroke-width="2.1" fill="none"/>
          <text x="267" y="111" font-size="8.7" font-weight="800" fill="#0284c7" text-anchor="middle">${100 - raPct}%</text>

          <path d="M284,88 L378,88 L378,152 L284,152 Z" fill="rgba(2,132,199,0.15)" stroke="#0284c7" stroke-width="1.8"/>
          <text x="331" y="112" font-size="9.3" font-weight="900" fill="#0284c7" text-anchor="middle">Sơ cấp tinh NPP</text>
          <text x="331" y="132" font-size="10" font-weight="900" fill="var(--fg)" text-anchor="middle">${npp.toFixed(1)} triệu</text>

          <path d="M380,120 L406,120 M400,116 L406,120 L400,124" stroke="#7c3aed" stroke-width="2.1" fill="none"/>
          <text x="393" y="111" font-size="8.7" font-weight="800" fill="#7c3aed" text-anchor="middle">10%</text>

          <ellipse cx="450" cy="68" rx="14" ry="8" fill="#a16207" opacity="0.45"/><circle cx="464" cy="65" r="5" fill="#78350f" opacity="0.5"/>
          <path d="M408,86 L492,86 L492,154 L408,154 Z" fill="${st === 4 ? '#10b981' : 'rgba(124,58,237,0.15)'}" stroke="${st === 4 ? '#10b981' : '#7c3aed'}" stroke-width="2"/>
          <text x="450" y="112" font-size="9.3" font-weight="900" fill="${st === 4 ? '#ffffff' : '#7c3aed'}" text-anchor="middle">Đàn Bò</text>
          <text x="450" y="133" font-size="10" font-weight="900" fill="${st === 4 ? '#ffffff' : 'var(--fg)'}" text-anchor="middle">${st === 4 ? '1,6 triệu ★' : (st === 0 ? '10% NPP' : cow.toFixed(2))}</text>

          <text x="382" y="202" font-size="9.1" font-weight="800" fill="var(--fg)" text-anchor="middle">${st >= 2 ? 'NPP = 25 × 64% = 16 triệu kcal' : 'Gia súc chỉ ăn được sinh khối NPP!'}</text>

          ${svgStageBanner(st, [
            'Bước 0: Kéo %Rₐ để thấy hô hấp thực vật lấy đi một phần GPP trước khi tới động vật ăn cỏ',
            'Bước 1: Đổi 1,25 × 10⁹ kcal = 1250 triệu kcal ⇒ GPP = 2% × 1250 = 25 triệu kcal',
            'Bước 2: Trừ 36% hô hấp tự dưỡng của cây ngô → còn lại NPP = 64% × 25 = 16 triệu kcal',
            'Bước 3: Đàn bò thịt đồng hóa 10% nguồn thức ăn NPP trên cánh đồng',
            'Bước 4: Chốt năng lượng đàn bò đồng hóa = 10% × 16 = 1,6 triệu kcal ★'
          ])}
        `;
        const readout = st < 4
          ? `Khi cây ngô tiêu dùng <b>${raPct}% GPP</b> cho hô hấp: <code>NPP</code> còn lại đạt <code>${npp.toFixed(2)} triệu kcal/ha</code>.`
          : `Với <code>GPP = 25</code>, <code>R<sub>a</sub> = 36%</code> ⇒ <code>NPP = 16 triệu kcal</code> ⇒ đàn bò đồng hóa <b>1,6 triệu kcal</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 206-4: Agricultural Nitrogen Cycle Mass Balance */
  window.VARIANT_STAGE_CAPTIONS['206-4'] = {
    title: 'Mô Hình Hộp Đen Chu Trình Nitơ Đồng Đậu Tương & Bẫy Chuyển Hóa Nội Bộ (Nitrat Hóa)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt soi từng dòng Nitơ quanh đường biên "Bể Nitơ khoáng khả dụng trong đất <code>{NH₄⁺ + NO₃⁻}</code>" có nốt sần *Rhizobium*.',
      '👣 <b>Bước 1/4:</b> Cộng <code>3</code> dòng ĐI VÀO cắt qua biên: Cố định đạm *Rhizobium* (<code>140</code>) + Amôn hóa mùn (<code>85</code>) + Mưa dông (<code>15</code>) = <code>240 kg N/ha</code>.',
      '🔎 <b>Bước 2/4:</b> Phát hiện bẫy: Quá trình <b>nitrat hóa</b> (<code>90 kg N</code> từ <code>NH₄⁺ → NO₃⁻</code>) nằm trọn BÊN TRONG bể đất nên tổng biến thiên bằng <code>0</code>!',
      '📐 <b>Bước 3/4:</b> Cộng <code>3</code> dòng ĐI RA cắt qua biên: Phản nitrat hóa <code>N₂↑</code> (<code>30</code>) + Rửa trôi (<code>20</code>) + Thu hoạch đậu (<code>165</code>) = <code>215 kg N/ha</code>.',
      '🎯 <b>Bước 4/4:</b> Cán cân nitơ khoáng tích lũy ròng lại trong đất sau 1 năm là <code>ΔN = 240 − 215 =</code> <b>+25 kg N/ha</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['206-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Sơ đồ hộp đen cân bằng chu trình nitơ khoáng NH4+ và NO3- trên cánh đồng đậu tương có nốt sần Rhizobium',
      sliderLabel: 'Soi từng nhóm dòng chảy trong chu trình Nitơ:',
      min: 0, max: 3, step: 1, initVal: 0,
      formatVal: (m) => ['Toàn cảnh chu trình', '3 Dòng đầu vào (+240)', 'Dòng nội bộ Nitrat hóa (±0!)', '3 Dòng đầu ra (−215)'][m],
      stagePreset: (st) => st === 0 ? { val: 0 } : (st === 1 ? { val: 1 } : (st === 2 ? { val: 2 } : { val: 3 })),
      render: (st, fMode) => {
        const hlIn = fMode === 1 || st === 1;
        const hlInt = fMode === 2 || st === 2;
        const hlOut = fMode === 3 || st === 3;

        const svg = `
          ${svgTopBar('Hộp Đen Cân Bằng Bể Nitơ Khoáng Đất {NH₄⁺ + NO₃⁻} (kg N/ha/năm)', 'Đậu tương Rhizobium')}
          <rect x="16" y="40" width="488" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <path d="M26,54 L158,54 L158,100 L26,100 Z" fill="${hlIn ? 'rgba(16,185,129,0.2)' : 'var(--card-alt)'}" stroke="#059669" stroke-width="${hlIn ? '2.2' : '1.3'}"/>
          <text x="92" y="73" font-size="9" font-weight="800" fill="#059669" text-anchor="middle">Rhizobium: +140</text>
          <text x="92" y="89" font-size="8.8" font-weight="750" fill="var(--fg)" text-anchor="middle">Mùn: +85 • Mưa: +15</text>
          <path d="M160,78 L186,102 M179,101 L186,102 L185,95" stroke="#059669" stroke-width="2.1" fill="none"/>

          <line x1="92" y1="158" x2="92" y2="196" stroke="#16a34a" stroke-width="2.2"/>
          <path d="M92,172 L72,190 M92,176 L112,192 M92,186 L78,204" fill="none" stroke="#a16207" stroke-width="1.6"/>
          <circle cx="78" cy="184" r="3.4" fill="#ec4899"/><circle cx="104" cy="185" r="3.4" fill="#ec4899"/><circle cx="84" cy="198" r="3.2" fill="#ec4899"/><circle cx="92" cy="182" r="3.5" fill="#db2777"/>
          <text x="92" y="218" font-size="8.4" font-weight="800" fill="#db2777" text-anchor="middle">Nốt sần cố định N₂</text>

          <path d="M188,64 L332,64 L332,186 L188,186 Z" fill="rgba(2,132,199,0.08)" stroke="#0284c7" stroke-width="2.3" stroke-dasharray="6 3"/>
          <text x="260" y="81" font-size="9.3" font-weight="900" fill="#0284c7" text-anchor="middle">BỂ N KHOÁNG ĐẤT</text>
          <circle cx="224" cy="112" r="19" fill="var(--card-alt)" stroke="#0284c7" stroke-width="1.5"/>
          <text x="224" y="116" font-size="9.2" font-weight="900" fill="var(--fg)" text-anchor="middle">NH₄⁺</text>
          <circle cx="296" cy="112" r="19" fill="var(--card-alt)" stroke="#0284c7" stroke-width="1.5"/>
          <text x="296" y="116" font-size="9.2" font-weight="900" fill="var(--fg)" text-anchor="middle">NO₃⁻</text>
          <path d="M245,112 L274,112 M268,108 L274,112 L268,116" stroke="${hlInt ? '#d97706' : 'var(--fg)'}" stroke-width="2.1" fill="none"/>
          <text x="260" y="148" font-size="8.8" font-weight="800" fill="#d97706" text-anchor="middle">Nitrat hóa: 90 kg N</text>
          <text x="260" y="164" font-size="8.8" font-weight="800" fill="${hlInt ? '#dc2626' : 'var(--muted)'}" text-anchor="middle">(Nội bộ bể: Δ = 0!)</text>

          <path d="M334,102 L360,78 M353,79 L360,78 L359,85" stroke="#dc2626" stroke-width="2.1" fill="none"/>
          <path d="M362,54 L494,54 L494,114 L362,114 Z" fill="${hlOut ? 'rgba(220,38,38,0.16)' : 'var(--card-alt)'}" stroke="#dc2626" stroke-width="${hlOut ? '2.2' : '1.3'}"/>
          <text x="428" y="72" font-size="8.9" font-weight="800" fill="#dc2626" text-anchor="middle">Thu hoạch: −165</text>
          <text x="428" y="88" font-size="8.8" font-weight="750" fill="var(--fg)" text-anchor="middle">Phản nitrat N₂↑: −30</text>
          <text x="428" y="104" font-size="8.8" font-weight="750" fill="var(--fg)" text-anchor="middle">Rửa trôi ngầm: −20</text>

          ${st >= 1 && st < 4 ? `<text x="92" y="136" font-size="9.3" font-weight="900" fill="#059669" text-anchor="middle">Tổng VÀO = 240</text>` : ''}
          ${st >= 3 && st < 4 ? `<text x="428" y="148" font-size="9.3" font-weight="900" fill="#dc2626" text-anchor="middle">Tổng RA = 215</text>` : ''}
          ${st === 4 ? `<rect x="182" y="196" width="168" height="31" rx="7" fill="#10b981"/><text x="266" y="216" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">ΔN = 240 − 215 = +25 ★</text>` : `<text x="320" y="214" font-size="8.9" font-weight="750" fill="var(--muted)" text-anchor="middle">Chỉ tính mũi tên cắt qua biên đứt nét của Bể đất!</text>`}

          ${svgStageBanner(st, [
            'Bước 0: Vẽ biên hệ thống quanh Bể N khoáng {NH₄⁺ + NO₃⁻} để phân loại dòng chảy',
            'Bước 1: Tổng đầu vào qua biên: 140 (cố định N₂) + 85 (amôn hóa) + 15 (mưa) = 240 kg N/ha',
            'Bước 2: Loại bỏ bẫy 90 kg N nitrat hóa vì NH₄⁺ → NO₃⁻ không hề rời khỏi bể khoáng đất!',
            'Bước 3: Tổng đầu ra khỏi biên: 30 (phản nitrat) + 20 (rửa trôi) + 165 (thu hoạch) = 215',
            'Bước 4: Lượng đạm khoáng tích lũy ròng trong đất ΔN = 240 − 215 = 25 kg N/ha ★'
          ])}
        `;
        const readout = st < 4
          ? `Đang soi <b>${['toàn bộ hộp đen hệ thống', '3 nguồn đầu vào', 'phản ứng nội bộ Nitrat hóa (NH₄⁺ → NO₃⁻)', '3 dòng thất thoát & thu hoạch'][fMode]}</b>.`
          : `Loại bỏ dòng nội bộ <code>90 kg N</code>: cán cân nitơ khoáng tích lũy ròng đạt <b>+25 kg N/ha</b>.`;
        return { svg, readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 207 (NEW): KHÍ KẾ POTOMETER, HÔ HẤP KẾ KOH & THƯƠNG SỐ HÔ HẤP (RQ)
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_207_potomrq'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt thời gian đo <code>t (phút)</code> trên khí kế mao quản Ganong Potometer để quan sát bọt khí chỉ thị trôi sang trái khi cành lá thoát hơi nước.',
    '👣 <b>Bước 1/4:</b> Ống mao quản đường kính trong <code>d = 2,00 mm</code> có bán kính <code>r = 1,00 mm = 0,100 cm</code> ⇒ Tiết diện lòng ống <code>A = 3,14 × 0,100² = 0,0314 cm²</code>.',
    '🔎 <b>Bước 2/4:</b> Bọt khí dịch chuyển <code>L = 15,0 cm</code> trong <code>30 phút (0,50 giờ)</code> ⇒ Thể tích nước hút vào là <code>V = 0,0314 × 15,0 = 0,471 cm³ (mL)</code>.',
    '📐 <b>Bước 3/4:</b> Đổi diện tích lá sang mét vuông: <code>S = 200 cm² = 0,0200 m²</code> (vì <code>1 m² = 10 000 cm²</code>).',
    '🎯 <b>Bước 4/4:</b> Cường độ thoát hơi nước <code>I = 0,471 ÷ (0,0200 × 0,50) = 0,471 ÷ 0,0100 =</code> <b>47,1 mL/(m²·giờ)</b>!'
  ];

  window.VIZ_REGISTRY['bio_207_potomrq'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Bộ khí kế mao quản Ganong Potometer gồm cành lá nút cao su bình chứa có khóa ống mao quản chia vạch bọt khí và cốc nước',
      sliderLabel: 'Thời gian theo dõi bọt khí t (phút):',
      min: 5, max: 30, step: 5, initVal: 10,
      formatVal: (t) => `t = ${t} phút (L = ${(t * 0.5).toFixed(1)} cm)`,
      stagePreset: (st) => st === 0 ? { val: 10 } : { val: 30 },
      render: (st, tMin) => {
        const Lcm = tMin * 0.5;
        const volMl = 0.0314 * Lcm;
        const bubX = 202 - Math.round((Lcm / 15) * 86);
        const rulerTicks = [0, 1, 2, 3, 4, 5, 6].map(i => {
          const tx = 112 + i * 16;
          return `<line x1="${tx}" y1="142" x2="${tx}" y2="148" stroke="var(--fg)" stroke-width="1.1"/>`;
        }).join('');

        const svg = `
          ${svgTopBar('Khí Kế Mao Quản Ganong Potometer (d = 2,00 mm, S = 200 cm²)', 'π = 3,14')}
          <rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <path d="M56,116 L56,64" fill="none" stroke="#16a34a" stroke-width="2.8" stroke-linecap="round"/>
          <ellipse cx="43" cy="88" rx="11" ry="5" fill="#10b981" stroke="#047857" stroke-width="1.2"/>
          <ellipse cx="69" cy="80" rx="11" ry="5" fill="#10b981" stroke="#047857" stroke-width="1.2"/>
          <ellipse cx="44" cy="70" rx="10" ry="4.5" fill="#10b981" stroke="#047857" stroke-width="1.2"/>
          <ellipse cx="68" cy="64" rx="9" ry="4" fill="#10b981" stroke="#047857" stroke-width="1.2"/>
          <path d="M32,62 L32,50 M29,54 L32,50 L35,54" stroke="#0284c7" stroke-width="1.4" fill="none"/>

          <polygon points="44,112 68,112 65,124 47,124" fill="#475569"/>
          <path d="M47,124 L47,162 L65,162 L65,152 L226,152 L226,184 L234,184 L234,144 L98,144 L98,114 L90,114 L90,144 L65,144 L65,124 Z" fill="rgba(2,132,199,0.24)" stroke="var(--fg)" stroke-width="1.5"/>

          <path d="M84,82 L104,82 L98,114 L90,114 Z" fill="rgba(2,132,199,0.20)" stroke="var(--fg)" stroke-width="1.4"/>
          <line x1="84" y1="124" x2="104" y2="124" stroke="#d97706" stroke-width="2.6"/>
          <circle cx="94" cy="124" r="3" fill="#d97706"/>

          ${rulerTicks}
          <ellipse cx="${bubX}" cy="148" rx="5.5" ry="3.3" fill="#ffffff" stroke="#d97706" stroke-width="1.6"/>
          <path d="M214,164 L214,196 L244,196 L244,164" fill="rgba(2,132,199,0.18)" stroke="#0284c7" stroke-width="1.6"/>
          <path d="M215,172 Q229,175 243,172" fill="none" stroke="#0284c7" stroke-width="1.2"/>

          <text x="156" y="135" font-size="8.7" font-weight="800" fill="#d97706" text-anchor="middle">Bọt khí trôi L = ${Lcm.toFixed(1)} cm</text>
          <text x="134" y="216" font-size="9" font-weight="800" fill="var(--fg)" text-anchor="middle">Hút V = ${volMl.toFixed(3)} mL sau ${tMin} phút</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Đổi đơn vị hình trụ &amp; Diện tích lá</text>
          <rect x="276" y="68" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="383" y="87" font-size="9.1" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'r = 0,10 cm ⇒ A = 3,14 × 0,10² = 0,0314 cm²' : 'Cẩn thận đổi d = 2,00 mm → r = 0,100 cm!'}</text>

          ${st >= 2 ? `<rect x="276" y="105" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#059669"/><text x="383" y="124" font-size="9.1" font-weight="800" fill="#059669" text-anchor="middle">V = 0,0314 × 15,0 = 0,471 mL (trong 0,5 h)</text>` : ''}
          ${st >= 3 ? `<rect x="276" y="142" width="214" height="30" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="383" y="161" font-size="9.1" font-weight="800" fill="#d97706" text-anchor="middle">S = 200 cm² = 0,0200 m² • t = 0,50 giờ</text>` : ''}
          ${st === 4 ? `<rect x="276" y="180" width="214" height="39" rx="7" fill="#10b981"/><text x="383" y="204" font-size="10" font-weight="900" fill="#ffffff" text-anchor="middle">I = 0,471 ÷ 0,01 = 47,1 mL/(m²·h) ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo thời gian t để thấy thoát hơi nước kéo bọt khí dịch chuyển dọc ống mao quản',
            'Bước 1: Bán kính trong r = d/2 = 1,00 mm = 0,100 cm ⇒ tiết diện A = πr² = 0,0314 cm²',
            'Bước 2: Nhân quãng đường L = 15,0 cm thu được thể tích nước V = 0,471 cm³ = 0,471 mL',
            'Bước 3: Quy đổi diện tích lá S = 200 ÷ 10 000 = 0,0200 m² và t = 30 phút = 0,50 giờ',
            'Bước 4: Chia 0,471 ÷ (0,0200 × 0,50) chốt cường độ thoát hơi nước = 47,1 mL/(m²·giờ) ★'
          ])}
        `;
        const readout = st < 4
          ? `Sau <b>${tMin} phút</b>: bọt khí dịch chuyển <code>L = ${Lcm.toFixed(1)} cm</code>, ứng với thể tích nước cành cây hút vào là <code>${volMl.toFixed(3)} mL</code>.`
          : `Trong <code>0,50 giờ</code> trên diện tích lá <code>0,0200 m²</code>: cường độ thoát hơi nước đạt <b>47,1 mL/(m²·giờ)</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 207-2: Dual Manometric Respirometer with/without KOH (Castor Seeds RQ = 0.70) */
  window.VARIANT_STAGE_CAPTIONS['207-2'] = {
    title: 'Hô Hấp Kế Áp Kế Chữ U Hai Chế Độ (Có KOH vs. Nước Cất) Đo RQ Hạt Thầu Dầu',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chuyển giữa Lần đo 1 (cốc <code>KOH</code>) và Lần đo 2 (cốc <code>H₂O</code>) trên bình hạt thầu dầu nảy mầm để quan sát độ chênh cột dịch chữ U.',
      '👣 <b>Bước 1/4:</b> Lần 1 có <code>KOH</code> hấp thụ sạch <code>CO₂</code> thải ra ⇒ Độ giảm thể tích <code>ΔV₁ = 30,0 mL</code> chính là lượng <code>O₂</code> hạt tiêu thụ: <code>V(O₂) = 30,0 mL</code>!',
      '🔎 <b>Bước 2/4:</b> Lần 2 thay bằng nước cất (giữ nguyên <code>CO₂</code> trong bình): thể tích vẫn giảm <code>ΔV₂ = 9,0 mL</code> do hạt giàu dầu hút <code>O₂</code> nhiều hơn nhả <code>CO₂</code>!',
      '📐 <b>Bước 3/4:</b> Thiết lập phương trình chênh lệch khí: <code>ΔV₂ = V(O₂) − V(CO₂) = 9,0 ⇒ V(CO₂) = 30,0 − 9,0 = 21,0 mL</code>.',
      '🎯 <b>Bước 4/4:</b> Thương số hô hấp của hạt thầu dầu giàu lipit là <code>RQ = 21,0 ÷ 30,0 =</code> <b>0,70</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['207-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Bình hô hấp kế hạt thầu dầu nảy mầm có giếng KOH hoặc nước cất nối ống áp kế chữ U',
      modes: ['Lần 1: Cốc KOH (Hút CO₂)', 'Lần 2: Cốc H₂O (Giữ CO₂)'],
      initMode: 0,
      sliderLabel: 'Tiến trình thời gian ủ hô hấp (%):',
      min: 20, max: 100, step: 20, initVal: 60,
      formatVal: (pct, mode) => `${pct}% thời gian (${mode === 0 ? 'Có KOH' : 'Nước cất'})`,
      stagePreset: (st) => st === 0 ? { val: 60, mode: 0 } : (st === 1 ? { val: 100, mode: 0 } : { val: 100, mode: 1 }),
      render: (st, pctT, mode) => {
        const dV = (mode === 0 ? 30.0 : 9.0) * (pctT / 100);
        const shiftPx = Math.round((dV / 30) * 24);
        const leftY = 148 - shiftPx;
        const rightY = 148 + shiftPx;

        const seeds = [[66, 178], [86, 180], [106, 178], [124, 180]].map(([sx, sy]) =>
          `<ellipse cx="${sx}" cy="${sy}" rx="6.5" ry="4.5" fill="#92400e"/>` +
          `<path d="M${sx + 4},${sy - 2} Q${sx + 9},${sy - 9} ${sx + 6},${sy - 13}" fill="none" stroke="#16a34a" stroke-width="1.6"/>`
        ).join('');

        const svg = `
          ${svgTopBar('Hô Hấp Kế Đẳng Nhiệt Hạt Thầu Dầu & Áp Kế Chữ U', mode === 0 ? 'Cốc KOH' : 'Cốc H₂O')}
          <rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <polygon points="82,78 108,78 105,90 85,90" fill="#475569"/>
          <path d="M85,90 L85,108 L44,186 Q40,194 50,194 L140,194 Q150,194 146,186 L105,108 L105,90" fill="rgba(16,185,129,0.07)" stroke="var(--fg)" stroke-width="1.8"/>
          <line x1="52" y1="185" x2="138" y2="185" stroke="#64748b" stroke-width="1.4" stroke-dasharray="3 2"/>
          ${seeds}

          <path d="M82,138 L82,162 L108,162 L108,138" fill="${mode === 0 ? 'rgba(124,58,237,0.24)' : 'rgba(2,132,199,0.22)'}" stroke="${mode === 0 ? '#7c3aed' : '#0284c7'}" stroke-width="1.6"/>
          <text x="95" y="154" font-size="8.4" font-weight="900" fill="${mode === 0 ? '#7c3aed' : '#0284c7'}" text-anchor="middle">${mode === 0 ? 'KOH' : 'H₂O'}</text>

          <path d="M95,78 L95,64 L182,64 L182,174 A18,18 0 0,0 218,174 L218,86" fill="none" stroke="var(--fg)" stroke-width="3.2"/>
          <path d="M182,${leftY} L182,174 A18,18 0 0,0 218,174 L218,${rightY}" fill="none" stroke="#dc2626" stroke-width="4.2"/>
          <line x1="172" y1="148" x2="228" y2="148" stroke="var(--muted)" stroke-width="1" stroke-dasharray="2 2"/>
          <circle cx="182" cy="${leftY}" r="3" fill="#dc2626"/>
          <circle cx="218" cy="${rightY}" r="3" fill="#dc2626"/>

          <text x="200" y="206" font-size="8.8" font-weight="800" fill="#dc2626" text-anchor="middle">ΔV = −${dV.toFixed(1)} mL</text>
          <text x="116" y="222" font-size="8.8" font-weight="750" fill="var(--muted)" text-anchor="middle">Hạt thầu dầu nảy mầm giàu dầu</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Tách V(O₂) và V(CO₂) từ 2 lần đo</text>
          <rect x="276" y="68" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/>
          <text x="383" y="87" font-size="9.1" font-weight="800" fill="#7c3aed" text-anchor="middle">${st >= 1 ? 'Lần 1 (KOH hút hết CO₂): V(O₂) = 30,0 mL' : 'Bấm đổi Lần 1 (KOH) và Lần 2 (H₂O)'}</text>

          ${st >= 2 ? `<rect x="276" y="105" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#0284c7"/><text x="383" y="124" font-size="9.1" font-weight="800" fill="#0284c7" text-anchor="middle">Lần 2 (H₂O): V(O₂) − V(CO₂) = 9,0 mL</text>` : ''}
          ${st >= 3 ? `<rect x="276" y="142" width="214" height="30" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="383" y="161" font-size="9.2" font-weight="800" fill="#d97706" text-anchor="middle">V(CO₂) = 30,0 − 9,0 = 21,0 mL</text>` : ''}
          ${st === 4 ? `<rect x="276" y="181" width="214" height="38" rx="7" fill="#10b981"/><text x="383" y="204" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">RQ = 21,0 ÷ 30,0 = 0,70 ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: So sánh mực dịch chữ U dâng cao ở nhánh nối bình khi có KOH vs khi thay bằng H₂O',
            'Bước 1: Khi có KOH khóa sạch CO₂, độ hụt khí ΔV₁ = 30,0 mL bằng đúng V(O₂) tiêu thụ',
            'Bước 2: Khi không có KOH, bình vẫn hụt ΔV₂ = 9,0 mL chứng tỏ V(CO₂) < V(O₂)',
            'Bước 3: Suy ra thể tích CO₂ thải ra là V(CO₂) = 30,0 − 9,0 = 21,0 mL',
            'Bước 4: Thương số hô hấp RQ = V(CO₂) ÷ V(O₂) = 21 ÷ 30 = 0,70 (đặc trưng cơ chất Lipit) ★'
          ])}
        `;
        const readout = st < 4
          ? `Ở <b>${mode === 0 ? 'Lần 1 (cốc KOH)' : 'Lần 2 (cốc nước cất)'}</b> sau <code>${pctT}%</code> thời gian: thể tích khí trong bình giảm <code>ΔV = ${dV.toFixed(1)} mL</code>.`
          : `Từ <code>ΔV₁ = 30,0 mL</code> và <code>ΔV₂ = 9,0 mL</code> ⇒ <code>V(CO₂) = 21,0 mL</code> ⇒ <b>RQ = 0,70</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 207-3: Respiratory Quotient of Oxygen-Rich Tartaric Acid C4H6O6 (RQ = 1.60) */
  window.VARIANT_STAGE_CAPTIONS['207-3'] = {
    title: 'Thương Số Hô Hấp RQ Của Axit Hữu Cơ Giàu Ôxi: Axit Tartaric C₄H₆O₆ Trong Quả Chín',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chuyển qua 3 nhóm cơ chất hô hấp tiêu biểu (Axit béo, Glucozơ, Axit tartaric <code>C₄H₆O₆</code>) để so sánh nhu cầu <code>O₂</code> ngoại sinh.',
      '👣 <b>Bước 1/4:</b> Viết sơ đồ bảo toàn nguyên tử cho <code>1</code> phân tử <code>C₄H₆O₆</code>: <code>4</code> nguyên tử <code>C</code> tạo <code>4 CO₂</code>; <code>6</code> nguyên tử <code>H</code> tạo <code>3 H₂O</code>.',
      '🔎 <b>Bước 2/4:</b> Đếm tổng nguyên tử Ôxi ở vế sản phẩm (<code>4 CO₂ + 3 H₂O</code>): cần tất cả <code>4×2 + 3×1 = 11</code> nguyên tử <code>O</code>.',
      '📐 <b>Bước 3/4:</b> Bản thân phân tử <code>C₄H₆O₆</code> đã có sẵn <code>6</code> nguyên tử <code>O</code> ⇒ Chỉ cần lấy thêm <code>11 − 6 = 5</code> nguyên tử <code>O</code>, tức <code>2,5</code> phân tử <code>O₂</code>!',
      '🎯 <b>Bước 4/4:</b> Thương số hô hấp lý thuyết <code>RQ = n(CO₂) ÷ n(O₂) = 4 ÷ 2,5 = 8/5 =</code> <b>1,60</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['207-3'] = function (mountEl) {
    const subs = [
      { name: 'Palmitic C₁₆H₃₂O₂', co2: 16, o2: 23, rqTxt: '0,70', col: '#d97706' },
      { name: 'Glucozơ C₆H₁₂O₆', co2: 6, o2: 6, rqTxt: '1,00', col: '#0284c7' },
      { name: 'Tartaric C₄H₆O₆', co2: 4, o2: 2.5, rqTxt: '?', col: '#059669' }
    ];
    createBioLab(mountEl, {
      aria: 'Cấu trúc phân tử axit tartaric C4H6O6 ti thể hô hấp hiếu khí và phổ thương số hô hấp RQ từ 0.7 đến 1.6',
      modes: ['Lipit (C₁₆H₃₂O₂)', 'Glucozơ (C₆H₁₂O₆)', 'Axit Tartaric (C₄H₆O₆)'],
      initMode: 1,
      sliderLabel: 'Chọn cơ chất đưa vào ti thể oxy hóa:',
      min: 0, max: 2, step: 1, initVal: 1,
      formatVal: (_v, mode) => subs[mode].name,
      stagePreset: (st) => st === 0 ? { val: 1, mode: 1 } : { val: 2, mode: 2 },
      render: (st, _v, mode) => {
        const cur = subs[mode];
        const rqShow = mode === 2 ? (st === 4 ? '1,60 ★' : (st >= 3 ? '4 ÷ 2,5' : 'RQ > 1')) : cur.rqTxt;

        const cChain = [56, 76, 96, 116].map((cx, i) =>
          (i < 3 ? `<line x1="${cx}" y1="88" x2="${cx + 20}" y2="88" stroke="var(--fg)" stroke-width="2"/>` : '') +
          `<circle cx="${cx}" cy="88" r="5.5" fill="#334155"/>` +
          `<line x1="${cx}" y1="82" x2="${cx}" y2="73" stroke="#dc2626" stroke-width="1.5"/>` +
          `<circle cx="${cx}" cy="70" r="3.5" fill="#dc2626"/>`
        ).join('');

        const svg = `
          ${svgTopBar('Hóa Lượng Hô Hấp Ti Thể & Thương Số RQ = n(CO₂) / n(O₂)', cur.name)}
          <rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="86" y="56" font-size="9" font-weight="800" fill="var(--fg)" text-anchor="middle">Khung C₄H₆O₆ (6 Ôxi)</text>
          ${cChain}
          <circle cx="50" cy="100" r="3.3" fill="#dc2626"/><circle cx="122" cy="100" r="3.3" fill="#dc2626"/>

          <path d="M130,88 L148,104 M142,104 L148,104 L147,98" stroke="#059669" stroke-width="1.8" fill="none"/>
          <ellipse cx="192" cy="116" rx="44" ry="26" fill="rgba(217,119,6,0.14)" stroke="#d97706" stroke-width="2"/>
          <path d="M156,116 Q168,98 176,118 Q184,134 192,112 Q200,96 208,120 Q216,134 226,114" fill="none" stroke="#d97706" stroke-width="1.5"/>
          <text x="192" y="153" font-size="8.6" font-weight="800" fill="#d97706" text-anchor="middle">Ti thể: +O₂ → CO₂↑</text>

          <line x1="38" y1="186" x2="230" y2="186" stroke="var(--fg)" stroke-width="2"/>
          <circle cx="62" cy="186" r="5.5" fill="#d97706"/>
          <circle cx="122" cy="186" r="5.5" fill="#0284c7"/>
          <circle cx="206" cy="186" r="6" fill="#10b981"/>
          <text x="62" y="175" font-size="8.5" font-weight="800" fill="#d97706" text-anchor="middle">Lipit</text>
          <text x="122" y="175" font-size="8.5" font-weight="800" fill="#0284c7" text-anchor="middle">Đường</text>
          <text x="206" y="175" font-size="8.5" font-weight="800" fill="#059669" text-anchor="middle">C₄H₆O₆</text>
          <text x="62" y="203" font-size="8.6" font-weight="800" fill="#d97706" text-anchor="middle">0,70</text>
          <text x="122" y="203" font-size="8.6" font-weight="800" fill="#0284c7" text-anchor="middle">1,00</text>
          <text x="206" y="203" font-size="8.8" font-weight="900" fill="#059669" text-anchor="middle">${rqShow}</text>
          <text x="134" y="223" font-size="8.7" font-weight="750" fill="var(--muted)" text-anchor="middle">Cơ chất càng giàu O sẵn có → RQ càng lớn</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Cân bằng oxy hóa hoàn toàn C₄H₆O₆</text>
          <rect x="276" y="68" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="383" y="87" font-size="9.1" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'C₄H₆O₆ + x O₂ → 4 CO₂ + 3 H₂O' : 'So sánh tỷ lệ O/C của 3 nhóm cơ chất'}</text>

          ${st >= 2 ? `<rect x="276" y="105" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="383" y="124" font-size="9.1" font-weight="800" fill="#7c3aed" text-anchor="middle">Vế phải cần 4×2 + 3×1 = 11 nguyên tử O</text>` : ''}
          ${st >= 3 ? `<rect x="276" y="142" width="214" height="30" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="383" y="161" font-size="9.1" font-weight="800" fill="#d97706" text-anchor="middle">2x = 11 − 6 = 5 ⇒ x = 2,5 mol O₂</text>` : ''}
          ${st === 4 ? `<rect x="276" y="181" width="214" height="38" rx="7" fill="#10b981"/><text x="383" y="204" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">RQ = 4 ÷ 2,5 = 8/5 = 1,60 ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Chuyển 3 cơ chất để thấy Lipit nghèo O có RQ < 1, còn Axit hữu cơ giàu O có RQ > 1',
            'Bước 1: Cân bằng C và H cho 1 mol C₄H₆O₆ thu được đúng 4 mol CO₂ và 3 mol H₂O',
            'Bước 2: Tổng nguyên tử Ôxi ở sản phẩm là 8 + 3 = 11 nguyên tử O',
            'Bước 3: Trừ 6 nguyên tử O có sẵn trong C₄H₆O₆ → chỉ cần 5/2 = 2,5 mol O₂ khí trời',
            'Bước 4: Lập tỉ số RQ = n(CO₂) ÷ n(O₂) = 4 ÷ 2,5 = 1,60 ★'
          ])}
        `;
        const readout = st < 4
          ? `Đang khảo sát cơ chất <b>${cur.name}</b>: mỗi phân tử tạo <code>${cur.co2} CO₂</code> khi oxy hóa hiếu khí hoàn toàn trong ti thể.`
          : `Phương trình nguyên: <code>2 C₄H₆O₆ + 5 O₂ → 8 CO₂ + 6 H₂O</code> ⇒ <b>RQ = 8 ÷ 5 = 1,60</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 207-4: Sealed Leaf Chamber Gross Photosynthesis (+22 mg Dark, -110 mg Light -> 90 mg Glucose) */
  window.VARIANT_STAGE_CAPTIONS['207-4'] = {
    title: 'Buồng Kín Đo Quang Hợp Tổng Có Bù Hô Hấp (+22 mg CO₂ Tối, −110 mg Sáng → Glucozơ)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chuyển chế độ Che tối / Chiếu sáng của buồng đo lá kín và kéo thời gian khảo sát để theo dõi cảm biến <code>CO₂</code>.',
      '👣 <b>Bước 1/4:</b> Che tối hoàn toàn trong <code>1,0 giờ</code>: lá thải ra <code>R = +22,0 mg CO₂/giờ</code> (dòng hô hấp này vẫn tiếp diễn y hệt khi chiếu sáng!).',
      '🔎 <b>Bước 2/4:</b> Chiếu sáng <code>1,0 giờ</code>: lá hút ròng từ buồng <code>P<sub>thực</sub> = 110,0 mg CO₂</code>, đồng thời lục lạp tái cố định luôn cả <code>22,0 mg CO₂</code> do ti thể nhả ra!',
      '📐 <b>Bước 3/4:</b> Tổng <code>CO₂</code> lục lạp thực sự cố định (quang hợp tổng): <code>P<sub>tổng</sub> = 110,0 + 22,0 = 132,0 mg</code> ⇒ <code>132 ÷ 44 = 3,00 mmol CO₂</code>.',
      '🎯 <b>Bước 4/4:</b> Theo tỉ lệ <code>6 CO₂ → 1 C₆H₁₂O₆</code>: <code>(3,00 ÷ 6) × 180 = 0,50 × 180 =</code> <b>90 mg glucozơ</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['207-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Buồng kính đo trao đổi khí CO2 của lá cây trong tối và ngoài sáng kèm lục lạp tổng hợp vòng glucozơ',
      modes: ['Che tối (Đo hô hấp R)', 'Chiếu sáng (Đo P thực)', 'Lục lạp (P tổng = P thực + R)'],
      initMode: 0,
      sliderLabel: 'Thời gian đo trong buồng kín t (giờ):',
      min: 0.25, max: 1.00, step: 0.25, initVal: 0.50,
      formatVal: (t) => `t = ${t.toFixed(2)} giờ`,
      stagePreset: (st) => st === 0 ? { val: 0.50, mode: 0 } : (st === 1 ? { val: 1.00, mode: 0 } : (st === 2 ? { val: 1.00, mode: 1 } : { val: 1.00, mode: 2 })),
      render: (st, tHr, mode) => {
        const isDark = mode === 0;
        const rFlux = 22.0 * tHr;
        const netFlux = 110.0 * tHr;
        const grossFlux = 132.0 * tHr;

        const svg = `
          ${svgTopBar('Buồng Kín IRGA Đo CO₂ Lá Xanh (M(CO₂)=44, M(Glucozơ)=180)', isDark ? 'Chế độ Tối' : 'Chế độ Sáng')}
          <rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          ${isDark
            ? `<circle cx="52" cy="68" r="10" fill="#475569"/><circle cx="56" cy="65" r="8" fill="var(--card)"/><text x="138" y="56" font-size="9.3" font-weight="800" fill="#dc2626" text-anchor="middle">Che tối: Chỉ hô hấp (+${rFlux.toFixed(1)} mg CO₂)</text>`
            : `<circle cx="52" cy="68" r="9" fill="#f59e0b"/><line x1="52" y1="54" x2="52" y2="50" stroke="#f59e0b" stroke-width="1.6"/><line x1="64" y1="68" x2="68" y2="68" stroke="#f59e0b" stroke-width="1.6"/><line x1="61" y1="77" x2="65" y2="81" stroke="#f59e0b" stroke-width="1.6"/><text x="142" y="56" font-size="9.2" font-weight="800" fill="#059669" text-anchor="middle">Chiếu sáng: Hút ròng −${netFlux.toFixed(1)} mg CO₂</text>`}

          <path d="M36,88 Q36,78 46,78 L222,78 Q232,78 232,88 L232,174 Q232,184 222,184 L46,184 Q36,184 36,174 Z" fill="${isDark ? 'rgba(71,85,105,0.12)' : 'rgba(245,158,11,0.08)'}" stroke="#0284c7" stroke-width="1.8"/>
          <path d="M62,134 C86,98 158,98 186,132 C158,166 86,166 62,134 Z" fill="rgba(16,185,129,0.28)" stroke="#059669" stroke-width="2"/>
          <line x1="50" y1="134" x2="184" y2="132" stroke="#047857" stroke-width="1.8"/>
          <line x1="84" y1="133" x2="98" y2="119" stroke="#047857" stroke-width="1.1"/>
          <line x1="104" y1="133" x2="120" y2="116" stroke="#047857" stroke-width="1.2"/>
          <line x1="134" y1="133" x2="150" y2="148" stroke="#047857" stroke-width="1.2"/>
          <line x1="154" y1="132" x2="168" y2="119" stroke="#047857" stroke-width="1.1"/>
          <ellipse cx="96" cy="142" rx="7" ry="3.8" fill="rgba(217,119,6,0.28)" stroke="#d97706" stroke-width="1.1"/>
          <ellipse cx="128" cy="122" rx="8" ry="4.2" fill="rgba(16,185,129,0.38)" stroke="#047857" stroke-width="1.1"/>

          ${isDark
            ? `<path d="M124,146 L124,174 M120,169 L124,174 L128,169" stroke="#dc2626" stroke-width="2" fill="none"/>`
            : `<path d="M114,86 L114,112 M110,107 L114,112 L118,107" stroke="#0284c7" stroke-width="2.1" fill="none"/><path d="M144,148 C156,162 168,148 156,134" stroke="#d97706" stroke-width="1.7" fill="none"/>`}

          <polygon points="208,120 218,126 218,138 208,144 198,138 198,126" fill="rgba(16,185,129,0.20)" stroke="#059669" stroke-width="1.6"/>
          <circle cx="214" cy="123" r="2.4" fill="#dc2626"/>

          <text x="134" y="204" font-size="9" font-weight="800" fill="var(--fg)" text-anchor="middle">${mode === 2 ? `Lục lạp cố định tổng: ${grossFlux.toFixed(1)} mg CO₂` : (isDark ? 'Ti thể nhả CO₂ ra buồng đo' : 'Lục lạp hút cả CO₂ buồng + CO₂ ti thể!')}</text>
          <text x="134" y="222" font-size="8.7" font-weight="700" fill="var(--muted)" text-anchor="middle">P(tổng) = P(thực) + R • 6 CO₂ → 1 C₆H₁₂O₆</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Tính khối lượng Glucozơ sau 1,0 giờ</text>
          <rect x="276" y="68" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#dc2626"/>
          <text x="383" y="87" font-size="9.1" font-weight="800" fill="#dc2626" text-anchor="middle">${st >= 1 ? 'Tối 1h: Hô hấp R = +22,0 mg CO₂' : 'Bước 1 cần đo cường độ hô hấp R trong tối'}</text>

          ${st >= 2 ? `<rect x="276" y="105" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#0284c7"/><text x="383" y="124" font-size="9.1" font-weight="800" fill="#0284c7" text-anchor="middle">P(tổng) = 110,0 + 22,0 = 132,0 mg CO₂</text>` : ''}
          ${st >= 3 ? `<rect x="276" y="142" width="214" height="30" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="383" y="161" font-size="9.1" font-weight="800" fill="#d97706" text-anchor="middle">n(CO₂) = 3,00 mmol ⇒ n(Đường) = 0,50 mmol</text>` : ''}
          ${st === 4 ? `<rect x="276" y="181" width="214" height="38" rx="7" fill="#10b981"/><text x="383" y="204" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">m(C₆H₁₂O₆) = 0,50 × 180 = 90 mg ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Bấm chuyển chế độ Tối / Sáng để thấy sự bù trừ giữa ti thể và lục lạp trong lá',
            'Bước 1: Trong 1,0 giờ che tối lá thải ra R = 22,0 mg CO₂ (tốc độ hô hấp nền)',
            'Bước 2: Ngoài sáng 1,0 giờ lá hút ròng 110,0 mg ⇒ Quang hợp tổng = 110 + 22 = 132,0 mg CO₂',
            'Bước 3: Đổi sang milimol: 132,0 ÷ 44 = 3,00 mmol CO₂ ⇒ tạo 3,00 ÷ 6 = 0,50 mmol glucozơ',
            'Bước 4: Nhân với M = 180 mg/mmol chốt lục lạp tổng hợp được 90 mg glucozơ ★'
          ])}
        `;
        const readout = st < 4
          ? `Sau <b>${tHr.toFixed(2)} giờ</b> (${isDark ? 'che tối' : 'chiếu sáng'}): buồng ghi nhận <code>${isDark ? '+' + rFlux.toFixed(1) : '−' + netFlux.toFixed(1)} mg CO₂</code>.`
          : `Quang hợp tổng cố định <code>132,0 mg CO₂</code> (<code>3,00 mmol</code>) ⇒ tổng hợp chính xác <b>90 mg glucozơ</b>.`;
        return { svg, readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 208 (NEW): NHÓM MÁU ABO – Rh, CUNG PHẢN XẠ & ĐIỀU HÒA ĐƯỜNG HUYẾT
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_208_aborh'] = [
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt soi các kiểu hình hồng cầu đời con và quan sát các glycoprotein kháng nguyên bề mặt (<code>A, B, Rh-D</code>).',
    '👣 <b>Bước 1/4:</b> Chồng <code>A, Rh⁺</code> có mẹ <code>O, Rh⁻ (IᴼIᴼ dd)</code> nên nhận bắt buộc <code>(Iᴼ d)</code> ⇒ Kiểu gen chồng là <code>IᴬIᴼ Dd</code>!',
    '🔎 <b>Bước 2/4:</b> Vợ <code>B, Rh⁺</code> có bố <code>O, Rh⁻ (IᴼIᴼ dd)</code> nên nhận bắt buộc <code>(Iᴼ d)</code> ⇒ Kiểu gen vợ là <code>IᴮIᴼ Dd</code>!',
    '📐 <b>Bước 3/4:</b> Hai hệ nằm trên NST số 9 và NST số 1 phân ly độc lập: <code>P(IᴼIᴼ) = 1/4</code> và <code>P(dd) = 1/4</code>.',
    '🎯 <b>Bước 4/4:</b> Xác suất sinh con đầu lòng mang hồng cầu nhẵn <code>O, Rh⁻</code> là <code>(1/4) × (1/4) = 1/16 =</code> <b>6,25%</b>!'
  ];

  window.VIZ_REGISTRY['bio_208_aborh'] = function (mountEl) {
    const childTypes = [
      { lbl: 'Máu A, Rh⁺', hasA: true, hasB: false, hasD: true },
      { lbl: 'Máu B, Rh⁺', hasA: false, hasB: true, hasD: true },
      { lbl: 'Máu AB, Rh⁺', hasA: true, hasB: true, hasD: true },
      { lbl: 'Máu O, Rh⁻ (Nhẵn)', hasA: false, hasB: false, hasD: false }
    ];
    function rbcAntigen(cx, cy, hasA, hasB, hasD, hl) {
      return `
        <ellipse cx="${cx}" cy="${cy}" rx="22" ry="13" fill="rgba(220,38,38,0.26)" stroke="${hl ? '#10b981' : '#dc2626'}" stroke-width="${hl ? '2.4' : '1.7'}"/>
        <ellipse cx="${cx}" cy="${cy}" rx="10" ry="5" fill="none" stroke="#dc2626" stroke-width="0.9" opacity="0.6"/>
        ${hasA ? `<circle cx="${cx - 14}" cy="${cy - 12}" r="3" fill="#0284c7"/><circle cx="${cx + 14}" cy="${cy + 12}" r="3" fill="#0284c7"/>` : ''}
        ${hasB ? `<polygon points="${cx + 14},${cy - 15} ${cx + 18},${cy - 11} ${cx + 14},${cy - 7} ${cx + 10},${cy - 11}" fill="#d97706"/><polygon points="${cx - 14},${cy + 7} ${cx - 10},${cy + 11} ${cx - 14},${cy + 15} ${cx - 18},${cy + 11}" fill="#d97706"/>` : ''}
        ${hasD ? `<line x1="${cx}" y1="${cy - 13}" x2="${cx}" y2="${cy - 19}" stroke="#7c3aed" stroke-width="2.2"/><line x1="${cx}" y1="${cy + 13}" x2="${cx}" y2="${cy + 19}" stroke="#7c3aed" stroke-width="2.2"/>` : ''}
      `;
    }

    createBioLab(mountEl, {
      aria: 'Di truyền hai hệ nhóm máu ABO và Rh độc lập kèm kháng nguyên bề mặt hồng cầu A B và D',
      sliderLabel: 'Soi cấu trúc kháng nguyên hồng cầu đời con:',
      min: 0, max: 3, step: 1, initVal: 2,
      formatVal: (idx) => childTypes[idx].lbl,
      stagePreset: (st) => st <= 2 ? { val: 2 } : { val: 3 },
      render: (st, cIdx) => {
        const ct = childTypes[cIdx];
        const svg = `
          ${svgTopBar('Di Truyền Nhóm Máu ABO (NST 9) × Hệ Rh (NST 1)', 'Iᴬ = Iᴮ > Iᴼ • D > d')}
          <rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="134" y="56" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">Kháng nguyên màng Hồng cầu Bố × Mẹ → Con</text>

          ${rbcAntigen(74, 96, true, false, true, false)}
          <text x="74" y="125" font-size="8.7" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? '♂ IᴬIᴼ Dd' : '♂ A, Rh⁺'}</text>

          <line x1="104" y1="96" x2="164" y2="96" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="3 2"/>
          <line x1="134" y1="96" x2="134" y2="146" stroke="var(--fg)" stroke-width="1.6"/>

          ${rbcAntigen(194, 96, false, true, true, false)}
          <text x="194" y="125" font-size="8.7" font-weight="800" fill="#d97706" text-anchor="middle">${st >= 2 ? '♀ IᴮIᴼ Dd' : '♀ B, Rh⁺'}</text>

          ${rbcAntigen(134, 170, ct.hasA, ct.hasB, ct.hasD, st === 4 && cIdx === 3)}
          <text x="134" y="201" font-size="9.1" font-weight="900" fill="${cIdx === 3 ? '#059669' : 'var(--fg)'}" text-anchor="middle">Con: ${ct.lbl}</text>
          <text x="134" y="221" font-size="8.6" font-weight="750" fill="var(--muted)" text-anchor="middle">Tròn lam: A • Thoi cam: B • Gai tím: Rh-D</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Tách 2 cặp gen phân ly độc lập</text>
          <rect x="276" y="68" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="383" y="87" font-size="9.1" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'Mẹ chồng O, Rh⁻ ⇒ Chồng là IᴬIᴼ Dd' : 'Truy kiểu gen ẩn từ ông bà O, Rh⁻'}</text>

          ${st >= 2 ? `<rect x="276" y="105" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#d97706"/><text x="383" y="124" font-size="9.1" font-weight="800" fill="#d97706" text-anchor="middle">Bố vợ O, Rh⁻ ⇒ Vợ là IᴮIᴼ Dd</text>` : ''}
          ${st >= 3 ? `<rect x="276" y="142" width="214" height="30" rx="6" fill="rgba(124,58,237,0.11)" stroke="#7c3aed"/><text x="383" y="161" font-size="9.1" font-weight="800" fill="#7c3aed" text-anchor="middle">P(Máu O) = 1/4  |  P(Rh⁻ dd) = 1/4</text>` : ''}
          ${st === 4 ? `<rect x="276" y="181" width="214" height="38" rx="7" fill="#10b981"/><text x="383" y="204" font-size="10.1" font-weight="900" fill="#ffffff" text-anchor="middle">P(O, Rh⁻) = 1/4 × 1/4 = 6,25% ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt để đối chiếu kháng nguyên bề mặt A, B, Rh-D trên màng hồng cầu',
            'Bước 1: Chồng A, Rh⁺ nhận Iᴼ và d từ mẹ đẻ O, Rh⁻ nên kiểu gen chắc chắn là IᴬIᴼ Dd',
            'Bước 2: Vợ B, Rh⁺ nhận Iᴼ và d từ bố đẻ O, Rh⁻ nên kiểu gen chắc chắn là IᴮIᴼ Dd',
            'Bước 3: IᴬIᴼ × IᴮIᴼ cho 1/4 IᴼIᴼ; Dd × Dd cho 1/4 dd (hai NST phân ly độc lập)',
            'Bước 4: Xác suất sinh con đầu lòng nhóm máu O, Rh⁻ là (1/4)×(1/4) = 6,25% ★'
          ])}
        `;
        const readout = st < 4
          ? `Đang quan sát kiểu hình hồng cầu <b>${ct.lbl}</b>: hồng cầu nhóm <code>O, Rh⁻</code> hoàn toàn không mang cả 3 kháng nguyên <code>A, B, D</code>.`
          : `Từ phép lai <code>IᴬIᴼ Dd × IᴮIᴼ Dd</code>: xác suất con mang nhóm máu <code>O, Rh⁻</code> bằng <code>1/16 =</code> <b>6,25%</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 208-2: Monosynaptic Patellar Reflex Arc Synaptic Delay (0.70 ms) */
  window.VARIANT_STAGE_CAPTIONS['208-2'] = {
    title: 'Cung Phản Xạ Gân Gối Đơn Xináp & Đo Độ Trễ Xináp Hóa Học Trung Ương Δt_syn',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt thời điểm <code>t (ms)</code> sau cú gõ búa cao su vào gân bánh chè để theo dõi xung thần kinh chạy dọc cung phản xạ.',
      '👣 <b>Bước 1/4:</b> Xung chạy dọc sợi cảm giác <code>L₁ = 0,60 m</code> lên sừng sau tủy sống với tốc độ <code>80 m/s</code> mất <code>t₁ = 0,60 ÷ 80 = 0,0075 s = 7,50 ms</code>.',
      '🔎 <b>Bước 2/4:</b> Xung chạy dọc sợi vận động α <code>L₂ = 0,60 m</code> từ sừng trước về cơ đùi cũng mất <code>t₂ = 7,50 ms</code> ⇒ Tổng dẫn truyền trên sợi trục là <code>15,0 ms</code>!',
      '📐 <b>Bước 3/4:</b> Cộng thêm thời gian truyền qua bản vận động thần kinh – cơ (<code>NMJ = 0,50 ms</code>) được <code>15,0 + 0,50 = 15,50 ms</code>.',
      '🎯 <b>Bước 4/4:</b> Trừ khỏi tổng thời gian đo <code>16,2 ms</code> chốt độ trễ qua xináp hóa học tủy sống <code>Δt<sub>syn</sub> = 16,2 − 15,5 =</code> <b>0,70 ms</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['208-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Cung phản xạ gân gối đơn xináp gồm búa gõ thoi cơ đùi nơron cảm giác hạch gai chất xám hình cánh bướm tủy sống và nơron vận động',
      sliderLabel: 'Thời điểm dẫn truyền xung thần kinh t (ms):',
      min: 2, max: 16, step: 2, initVal: 4,
      formatVal: (t, _m, st) => `t = ${(st === 4 ? 16.2 : t).toFixed(1)} ms`,
      stagePreset: (st) => st === 0 ? { val: 4 } : (st === 1 ? { val: 8 } : (st === 2 ? { val: 12 } : { val: 16 })),
      render: (st, tMs) => {
        const tCur = st === 4 ? 16.2 : tMs;
        let px = 90, py = 126;
        if (tCur <= 7.5) {
          const f = tCur / 7.5;
          px = 58 + f * 136;
          py = 148 - f * 52;
        } else if (tCur <= 8.2) {
          px = 196;
          py = 108;
        } else {
          const f = Math.min(1, (tCur - 8.2) / 8.0);
          px = 194 - f * 126;
          py = 124 + f * 30;
        }

        const svg = `
          ${svgTopBar('Cung Phản Xạ Gân Gối Đơn Xináp (L₁ = L₂ = 0,60 m, v = 80 m/s)', 't(tổng) = 16,2 ms')}
          <rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="134" y="56" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">Thoi cơ → Tủy sống (Chất xám) → Cơ đùi</text>

          <polygon points="28,166 42,158 42,174" fill="#d97706"/>
          <line x1="28" y1="166" x2="28" y2="192" stroke="#78350f" stroke-width="2.4"/>

          <ellipse cx="68" cy="154" rx="26" ry="12" fill="rgba(220,38,38,0.24)" stroke="#dc2626" stroke-width="1.7"/>
          <ellipse cx="66" cy="151" rx="11" ry="4" fill="rgba(2,132,199,0.28)" stroke="#0284c7" stroke-width="1.2"/>
          <text x="68" y="182" font-size="8.6" font-weight="800" fill="#dc2626" text-anchor="middle">Cơ tứ đầu đùi</text>

          <ellipse cx="198" cy="112" rx="36" ry="32" fill="rgba(148,163,184,0.14)" stroke="var(--fg)" stroke-width="1.7"/>
          <path d="M184,92 C192,102 192,108 198,108 C204,108 204,102 212,92 C208,108 208,116 212,132 C204,122 204,116 198,116 C192,116 192,122 184,132 C188,116 188,108 184,92 Z" fill="rgba(124,58,237,0.26)" stroke="#7c3aed" stroke-width="1.3"/>
          <circle cx="194" cy="112" r="4.2" fill="#f59e0b" stroke="#b45309" stroke-width="1.2"/>

          <path d="M66,147 Q122,94 192,106" fill="none" stroke="#0284c7" stroke-width="2.2"/>
          <circle cx="136" cy="96" r="5.2" fill="#0284c7"/>
          <text x="118" y="83" font-size="8.5" font-weight="800" fill="#0284c7" text-anchor="middle">Cảm giác 0,60m</text>

          <path d="M194,118 Q134,158 78,158" fill="none" stroke="#dc2626" stroke-width="2.2"/>
          <polygon points="76,158 84,154 84,162" fill="#059669"/>
          <text x="144" y="164" font-size="8.5" font-weight="800" fill="#dc2626" text-anchor="middle">Vận động 0,60m</text>

          <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="5" fill="#10b981" stroke="#ffffff" stroke-width="1.4"/>
          <text x="134" y="216" font-size="8.9" font-weight="750" fill="var(--muted)" text-anchor="middle">Xináp tủy (chấm cam) + Bản vận động NMJ</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Ngân sách thời gian phản xạ (ms)</text>
          <rect x="276" y="68" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="383" y="87" font-size="9.1" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 't₁ = 0,60 ÷ 80 = 0,0075 s = 7,50 ms' : 'Đổi chuẩn: 1 giây (s) = 1000 mili-giây (ms)'}</text>

          ${st >= 2 ? `<rect x="276" y="105" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#dc2626"/><text x="383" y="124" font-size="9.1" font-weight="800" fill="#dc2626" text-anchor="middle">Hai chiều sợi trục: 7,50 + 7,50 = 15,0 ms</text>` : ''}
          ${st >= 3 ? `<rect x="276" y="142" width="214" height="30" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="383" y="161" font-size="9.1" font-weight="800" fill="#d97706" text-anchor="middle">Cộng trễ NMJ (0,50 ms) → 15,50 ms</text>` : ''}
          ${st === 4 ? `<rect x="276" y="181" width="214" height="38" rx="7" fill="#10b981"/><text x="383" y="204" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">Δt(syn) = 16,2 − 15,5 = 0,70 ms ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo thời gian t để xem xung điện thế hoạt động chạy từ thoi cơ lên tủy rồi quay về',
            'Bước 1: Thời gian dẫn truyền hướng tâm L₁/v = 0,60 ÷ 80 = 7,50 ms',
            'Bước 2: Thời gian dẫn truyền ly tâm L₂/v = 7,50 ms ⇒ Tổng trên sợi thần kinh = 15,0 ms',
            'Bước 3: Trừ tiếp thời gian truyền qua xináp thần kinh–cơ NMJ (0,50 ms)',
            'Bước 4: Chốt độ trễ tại xináp hóa học trung ương Δt(syn) = 16,2 − 15,50 = 0,70 ms ★'
          ])}
        `;
        const readout = st < 4
          ? `Tại thời điểm <b>t = ${tCur.toFixed(1)} ms</b>: xung thần kinh đang đi qua ${tCur <= 7.5 ? 'sợi cảm giác hướng tâm' : (tCur <= 8.2 ? 'khe xináp chất xám tủy sống' : 'sợi vận động α xuống cơ đùi')}.`
          : `Khớp tổng thời gian <code>7,50 + 0,70 + 7,50 + 0,50 = 16,2 ms</code> ⇒ độ trễ xináp trung ương là <b>0,70 ms</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 208-3: Pancreatic Islet Insulin/Glucagon & Blood Glucose 252 mg/dL -> 14.0 mmol/L */
  window.VARIANT_STAGE_CAPTIONS['208-3'] = {
    title: 'Điều Hòa Đường Huyết Đảo Tụy (Insulin – Glucagon) & Quy Đổi mg/dL Sang mmol/L',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt mức glucozơ huyết tương <code>(mg/dL)</code> để quan sát phản ứng tiết <code>Insulin</code> của tế bào <code>β</code> đảo tụy và mật độ đường trong mạch máu.',
      '👣 <b>Bước 1/4:</b> Đổi đơn vị thể tích chuẩn: vì <code>1 dL = 100 mL = 0,100 L</code> nên <code>1 L = 10 dL</code> ⇒ Nhân <code>10</code> để chuyển sang <code>mg/L</code>!',
      '🔎 <b>Bước 2/4:</b> Với mẫu bệnh nhân <code>252 mg/dL</code>: nồng độ khối lượng theo lít là <code>252 × 10 = 2520 mg/L</code> (<code>2,52 g/L</code>).',
      '📐 <b>Bước 3/4:</b> Glucozơ (<code>C₆H₁₂O₆</code>) có <code>M = 180 g/mol = 180 mg/mmol</code> ⇒ Hệ số quy đổi nhanh từ <code>mg/dL</code> sang <code>mmol/L</code> là <b>chia cho 18</b>!',
      '🎯 <b>Bước 4/4:</b> Nồng độ glucozơ huyết tương theo chuẩn quốc tế là <code>2520 ÷ 180 = 252 ÷ 18 =</code> <b>14,0 mmol/L</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['208-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Đảo tụy Langerhans tiết insulin điều hòa đường huyết mạch máu và máy đo quy đổi 252 mg/dL sang 14.0 mmol/L',
      sliderLabel: 'Nồng độ glucozơ huyết tương đo được (mg/dL):',
      min: 72, max: 288, step: 36, initVal: 108,
      formatVal: (g) => `${g} mg/dL`,
      stagePreset: (st) => st === 0 ? { val: 108 } : { val: 252 },
      render: (st, gMgDl) => {
        const mmol = gMgDl / 18;
        const isHigh = gMgDl >= 140;
        const nDots = Math.max(2, Math.round(gMgDl / 36));
        const gluDots = [];
        for (let i = 0; i < nDots; i++) {
          const gx = 48 + i * 22;
          const gy = 148 + (i % 2 === 0 ? -6 : 6);
          gluDots.push(`<polygon points="${gx},${gy - 4} ${gx + 4},${gy - 2} ${gx + 4},${gy + 2} ${gx},${gy + 4} ${gx - 4},${gy + 2} ${gx - 4},${gy - 2}" fill="#f59e0b" stroke="#b45309" stroke-width="0.9"/>`);
        }

        const svg = `
          ${svgTopBar('Điều Hòa Đường Huyết Đảo Tụy & Quy Đổi SI (M = 180 g/mol)', '1 dL = 0,100 L')}
          <rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="134" y="56" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">Đảo tụy Langerhans &amp; Mạch máu</text>

          <ellipse cx="86" cy="88" rx="38" ry="18" fill="rgba(16,185,129,0.16)" stroke="#059669" stroke-width="1.6"/>
          <circle cx="70" cy="88" r="5" fill="#059669"/><circle cx="84" cy="84" r="5" fill="#059669"/><circle cx="98" cy="91" r="5" fill="#0284c7"/>
          <text x="86" y="117" font-size="8.5" font-weight="800" fill="${isHigh ? '#059669' : '#0284c7'}" text-anchor="middle">${isHigh ? 'TB β tiết Insulin ↓' : 'Đường huyết ổn định'}</text>
          <path d="M126,88 L156,88 M150,84 L156,88 L150,92" stroke="#059669" stroke-width="1.8" fill="none"/>

          <path d="M162,72 L232,72 L232,108 L162,108 Z" fill="rgba(2,132,199,0.12)" stroke="#0284c7" stroke-width="1.5"/>
          <text x="197" y="88" font-size="8.8" font-weight="900" fill="#0284c7" text-anchor="middle">Máy đo</text>
          <text x="197" y="102" font-size="8.8" font-weight="800" fill="var(--fg)" text-anchor="middle">${gMgDl} mg/dL</text>

          <line x1="34" y1="132" x2="236" y2="132" stroke="#dc2626" stroke-width="2.2"/>
          <line x1="34" y1="166" x2="236" y2="166" stroke="#dc2626" stroke-width="2.2"/>
          <ellipse cx="62" cy="150" rx="8" ry="4.5" fill="rgba(220,38,38,0.35)" stroke="#dc2626" stroke-width="1.1"/>
          <ellipse cx="136" cy="148" rx="8" ry="4.5" fill="rgba(220,38,38,0.35)" stroke="#dc2626" stroke-width="1.1"/>
          <ellipse cx="206" cy="151" rx="8" ry="4.5" fill="rgba(220,38,38,0.35)" stroke="#dc2626" stroke-width="1.1"/>
          ${gluDots.join('')}

          <text x="134" y="192" font-size="9.1" font-weight="800" fill="${isHigh ? '#d97706' : '#059669'}" text-anchor="middle">${st === 0 ? `Mức đói chuẩn: ${mmol.toFixed(1)} mmol/L` : (st === 4 ? 'Chuẩn quốc tế SI = 14,0 mmol/L ★' : 'Đang quy đổi 252 mg/dL sang mmol/L')}</text>
          <text x="134" y="216" font-size="8.7" font-weight="750" fill="var(--muted)" text-anchor="middle">Lục giác vàng: Phân tử C₆H₁₂O₆ huyết tương</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Phân tích thứ nguyên mg/dL → mmol/L</text>
          <rect x="276" y="68" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="383" y="87" font-size="9.1" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? '1 L = 10 dL ⇒ C = 252 × 10 = 2520 mg/L' : 'Chú ý: 1 dL = 100 mL = 1/10 Lít!'}</text>

          ${st >= 2 ? `<rect x="276" y="105" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="383" y="124" font-size="9.1" font-weight="800" fill="#7c3aed" text-anchor="middle">M(C₆H₁₂O₆) = 180 g/mol = 180 mg/mmol</text>` : ''}
          ${st >= 3 ? `<rect x="276" y="142" width="214" height="30" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="383" y="161" font-size="9.1" font-weight="800" fill="#d97706" text-anchor="middle">C(mmol/L) = 2520 ÷ 180 = 252 ÷ 18</text>` : ''}
          ${st === 4 ? `<rect x="276" y="181" width="214" height="38" rx="7" fill="#10b981"/><text x="383" y="204" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">Nồng độ = 14,0 mmol/L ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo nồng độ glucozơ để thấy mật độ phân tử đường lục giác trong lòng mạch thay đổi',
            'Bước 1: Quy đổi từ đêxilit sang lít: 252 mg/dL × 10 dL/L = 2520 mg/L',
            'Bước 2: Đổi khối lượng mol glucozơ về cùng bậc mili: 180 g/mol = 180 mg/mmol',
            'Bước 3: Rút ra quy tắc vàng y sinh quốc tế: mmol/L = (mg/dL) ÷ 18',
            'Bước 4: Chia 252 ÷ 18 chốt nồng độ đường huyết bằng 14,0 mmol/L ★'
          ])}
        `;
        const readout = st < 4
          ? `Ở mức <b>${gMgDl} mg/dL</b>: tương ứng <code>${gMgDl * 10} mg</code> glucozơ trong mỗi <code>1 L</code> huyết tương.`
          : `Quy đổi chính xác: <code>252 mg/dL = 2520 mg/L ÷ 180 mg/mmol =</code> <b>14,0 mmol/L</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 208-4: Porcelain Blood-Typing Plate & Washed Packed-RBC Donor Funnel (276 Donors) */
  window.VARIANT_STAGE_CAPTIONS['208-4'] = {
    title: 'Phiến Sứ Định Nhóm Máu (Anti-A, Anti-B) & Sàng Lọc Khối Hồng Cầu Rửa Cho Bệnh Nhân Nhóm A',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chọn thử từng nhóm người hiến (<code>O, A, B, AB</code>) trên phiến sứ 2 giếng huyết thanh mẫu <code>Anti-A</code> và <code>Anti-B</code>.',
      '👣 <b>Bước 1/4:</b> Bệnh nhân nhận mang <b>nhóm máu A</b> nên trong huyết tương của bệnh nhân luôn lưu hành kháng thể <b>Anti-B (β)</b> (không có Anti-A).',
      '🔎 <b>Bước 2/4:</b> Khi truyền <b>khối hồng cầu rửa sạch</b> (đã loại bỏ huyết tương người cho), chỉ cần xét kháng nguyên hồng cầu người cho với <code>Anti-B</code> của người nhận!',
      '📐 <b>Bước 3/4:</b> Mọi hồng cầu mang kháng nguyên <code>B</code> sẽ bị <code>Anti-B</code> làm ngưng kết ⇒ Loại bỏ nhóm <code>B (104 người)</code> và nhóm <code>AB (20 người)</code>!',
      '🎯 <b>Bước 4/4:</b> Giữ lại nhóm <code>O (180)</code> và nhóm <code>A (96)</code> đều không ngưng kết với <code>Anti-B</code> ⇒ Tổng cộng có <code>180 + 96 =</code> <b>276 người hiến tương thích</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['208-4'] = function (mountEl) {
    const cohorts = [
      { grp: 'O', cnt: 180, aggA: false, aggB: false, ok: true },
      { grp: 'A', cnt: 96, aggA: true, aggB: false, ok: true },
      { grp: 'B', cnt: 104, aggA: false, aggB: true, ok: false },
      { grp: 'AB', cnt: 20, aggA: true, aggB: true, ok: false }
    ];
    function wellSvg(cx, cy, isAgg, title) {
      const dots = isAgg
        ? `<circle cx="${cx - 5}" cy="${cy - 3}" r="3.4" fill="#991b1b"/><circle cx="${cx - 2}" cy="${cy - 1}" r="3.4" fill="#dc2626"/><circle cx="${cx + 6}" cy="${cy + 4}" r="3.5" fill="#991b1b"/><circle cx="${cx + 3}" cy="${cy + 6}" r="3.2" fill="#dc2626"/>`
        : `<circle cx="${cx}" cy="${cy}" r="11" fill="rgba(220,38,38,0.36)"/><ellipse cx="${cx - 4}" cy="${cy - 3}" rx="3.2" ry="1.9" fill="#dc2626"/><ellipse cx="${cx + 4}" cy="${cy + 1}" rx="3.2" ry="1.9" fill="#dc2626"/><ellipse cx="${cx - 1}" cy="${cy + 5}" rx="3.2" ry="1.9" fill="#dc2626"/>`;
      return `
        <circle cx="${cx}" cy="${cy}" r="16" fill="var(--card-alt)" stroke="var(--border-bright)" stroke-width="1.5"/>
        ${dots}
        <text x="${cx}" y="${cy - 20}" font-size="8.4" font-weight="800" fill="var(--fg)" text-anchor="middle">${title}</text>
      `;
    }

    createBioLab(mountEl, {
      aria: 'Phiến sứ định nhóm máu 2 giếng Anti-A Anti-B và phễu lọc người hiến khối hồng cầu rửa cho bệnh nhân nhóm A',
      modes: ['Nhóm O (180)', 'Nhóm A (96)', 'Nhóm B (104)', 'Nhóm AB (20)'],
      initMode: 2,
      sliderLabel: 'Thử mẫu hồng cầu từng nhóm tình nguyện viên:',
      min: 0, max: 3, step: 1, initVal: 2,
      formatVal: (_v, mode) => `Nhóm ${cohorts[mode].grp} (${cohorts[mode].cnt} người)`,
      stagePreset: (st) => st === 0 ? { val: 2, mode: 2 } : (st <= 2 ? { val: 3, mode: 3 } : { val: 0, mode: 0 }),
      render: (st, _v, mode) => {
        const cur = cohorts[mode];
        const pillHtml = cohorts.map((c, idx) => {
          const bx = 30 + idx * 53;
          const sel = idx === mode;
          const col = c.ok ? '#059669' : '#dc2626';
          return `
            <polygon points="${bx},142 ${bx + 47},142 ${bx + 47},174 ${bx},174" fill="${sel ? (c.ok ? 'rgba(16,185,129,0.22)' : 'rgba(220,38,38,0.20)') : 'var(--card-alt)'}" stroke="${st >= 3 ? col : (sel ? col : 'var(--border-bright)')}" stroke-width="${sel ? '2' : '1.2'}"/>
            <text x="${bx + 23.5}" y="156" font-size="8.9" font-weight="900" fill="${col}" text-anchor="middle">${c.grp}</text>
            <text x="${bx + 23.5}" y="169" font-size="8.4" font-weight="800" fill="var(--fg)" text-anchor="middle">${c.cnt}</text>
          `;
        }).join('');

        const svg = `
          ${svgTopBar('Phiến Sứ Ngưng Kết & Truyền Khối Hồng Cầu Rửa (Nhận: Nhóm A)', '400 Tình nguyện viên')}
          <rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <path d="M38,60 L230,60 L230,118 L38,118 Z" fill="rgba(2,132,199,0.06)" stroke="var(--border-bright)" stroke-width="1.4"/>
          ${wellSvg(84, 94, cur.aggA, 'Giếng Anti-A')}
          ${wellSvg(182, 94, cur.aggB, 'Giếng Anti-B (Người nhận A!)')}

          <text x="134" y="134" font-size="8.9" font-weight="800" fill="${cur.ok ? '#059669' : '#dc2626'}" text-anchor="middle">Mẫu ${cur.grp}: ${cur.aggB ? '✕ Bị Anti-B làm vón cục!' : '✓ Không ngưng kết với Anti-B'}</text>
          ${pillHtml}

          <path d="M126,184 L126,196 M126,188 L120,182 M126,188 L132,182" stroke="#0284c7" stroke-width="1.9" fill="none"/>
          <text x="134" y="216" font-size="8.8" font-weight="800" fill="#0284c7" text-anchor="middle">Màng lọc kháng thể Anti-B huyết tương nhận</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Quy tắc Khối Hồng Cầu Rửa Sạch</text>
          <rect x="276" y="68" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="383" y="87" font-size="9.1" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'Người nhận máu A có kháng thể Anti-B' : 'Bấm thử 4 nhóm máu trên phiến sứ'}</text>

          ${st >= 2 ? `<rect x="276" y="105" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="383" y="124" font-size="9.1" font-weight="800" fill="#7c3aed" text-anchor="middle">Đã rửa sạch huyết tương cho ⇒ Xét hồng cầu cho!</text>` : ''}
          ${st >= 3 ? `<rect x="276" y="142" width="214" height="30" rx="6" fill="rgba(220,38,38,0.11)" stroke="#dc2626"/><text x="383" y="161" font-size="9.1" font-weight="800" fill="#dc2626" text-anchor="middle">Loại B (104) &amp; AB (20) • Giữ O (180) &amp; A (96)</text>` : ''}
          ${st === 4 ? `<rect x="276" y="181" width="214" height="38" rx="7" fill="#10b981"/><text x="383" y="204" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">Tương thích = 180 + 96 = 276 người ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Thử từng nhóm máu trên giếng Anti-A và Anti-B để quan sát hiện tượng ngưng kết hồng cầu',
            'Bước 1: Huyết tương bệnh nhân nhóm máu A chỉ chứa kháng thể Anti-B (không có Anti-A)',
            'Bước 2: Truyền khối hồng cầu rửa sạch đã bỏ kháng thể người cho → nhóm O truyền được cho A!',
            'Bước 3: Loại mọi hồng cầu có kháng nguyên B (nhóm B: 104, nhóm AB: 20)',
            'Bước 4: Cộng nhóm O (180) + nhóm A (96) chốt tối đa 276 tình nguyện viên tương thích ★'
          ])}
        `;
        const readout = st < 4
          ? `Thử hồng cầu <b>Nhóm ${cur.grp}</b> (${cur.cnt} người): giếng <code>Anti-B</code> ${cur.aggB ? '<b>ngưng kết</b> (không thể truyền cho bệnh nhân nhóm A)' : '<b>không ngưng kết</b> (tương thích truyền khối hồng cầu)'}.`
          : `Khối hồng cầu rửa tương thích cho bệnh nhân nhóm A gồm <code>180 (nhóm O) + 96 (nhóm A) =</code> <b>276 người</b>.`;
        return { svg, readout };
      }
    });
  };
})();
