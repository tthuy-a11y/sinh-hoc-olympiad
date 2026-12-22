/* ==========================================================================
   SINH HỌC OLYMPIAD STUDIO — INTERACTIVE 5-STAGE SVG VIRTUAL LABS (LEVELS 1 & 2)
   12 Primary Virtual Labs (101..106, 201..206) + 36 Variant Virtual Labs (101-2..206-4)
   100% Pure Offline SVG (viewBox="0 0 520 276") • Zero Stage-0 Spoilers • Dual-Theme Contrast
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
      ? `<div class="ctrl-row" style="gap:5px;justify-content:flex-start;">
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
      if (config.onStageVal && typeof config.onStageVal === 'function') {
        valLbl.innerHTML = config.formatVal ? config.formatVal(val, mode, st) : String(val);
      } else {
        valLbl.innerHTML = config.formatVal ? config.formatVal(val, mode, st) : String(val);
      }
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
      <text x="24" y="27" font-size="10.5" font-weight="800" fill="var(--fg)">${leftTitle}</text>
      <text x="478" y="27" font-size="9.6" font-weight="750" fill="#0284c7" text-anchor="end">${rightTag}</text>
    `;
  }

  function svgStageBanner(st, texts) {
    const isWin = st === 4;
    const bg = isWin ? 'rgba(16,185,129,0.16)' : (st === 0 ? 'var(--card-alt)' : 'rgba(2,132,199,0.12)');
    const stroke = isWin ? '#10b981' : (st === 0 ? 'var(--border)' : '#0284c7');
    const col = isWin ? '#059669' : 'var(--fg)';
    return `
      <rect x="14" y="243" width="492" height="24" rx="6" fill="${bg}" stroke="${stroke}" stroke-width="${isWin ? '1.8' : '1.1'}"/>
      <text x="260" y="259" font-size="10" font-weight="800" fill="${col}" text-anchor="middle">${texts[st] || texts[0]}</text>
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
      stagePreset: (st) => st === 0 ? { val: 0.24 } : (st === 1 ? { val: 0.20 } : (st === 2 ? { val: 0.40 } : (st === 4 ? { val: 0.32 } : { val: 0.28 }))),
      render: (st, C) => {
        const dmPct = 6.0 - 50 * (C - 0.20);
        const mCur = 4.00 * (1 + dmPct / 100);
        const vacScale = Math.max(0.56, Math.min(1.06, 0.84 + dmPct * 0.024));
        const vw = Math.round(92 * vacScale);
        const vh = Math.round(64 * vacScale);
        const vx = 128 - Math.round(vw / 2);
        const vy = 136 - Math.round(vh / 2);
        const pw = Math.min(132, vw + 26);
        const ph = Math.min(96, vh + 22);
        const px = 128 - Math.round(pw / 2);
        const py = 136 - Math.round(ph / 2);

        const xOf = (c) => 286 + ((c - 0.15) / 0.30) * 198;
        const yOf = (p) => 145 - (p / 10) * 76;
        const curX = xOf(C).toFixed(1);
        const curY = yOf(dmPct).toFixed(1);
        const x1 = xOf(0.20).toFixed(1), y1 = yOf(6.0).toFixed(1);
        const x2 = xOf(0.40).toFixed(1), y2 = yOf(-4.0).toFixed(1);
        const x0 = xOf(0.32).toFixed(1), y0 = yOf(0).toFixed(1);

        const stateTxt = Math.abs(dmPct) < 0.25 ? 'Đẳng trương (H₂O vào = ra)' : (dmPct > 0 ? 'Nhược trương (H₂O đi vào)' : 'Ưu trương (H₂O thoát ra)');
        const fluxCol = Math.abs(dmPct) < 0.25 ? '#059669' : (dmPct > 0 ? '#0284c7' : '#dc2626');
        const arrowDir = Math.abs(dmPct) < 0.25
          ? `<line x1="36" y1="136" x2="62" y2="136" stroke="#059669" stroke-width="2.2"/><line x1="194" y1="136" x2="220" y2="136" stroke="#059669" stroke-width="2.2"/>`
          : (dmPct > 0
            ? `<path d="M32,136 L60,136 M53,131 L60,136 L53,141" stroke="#0284c7" stroke-width="2.3" fill="none"/><path d="M224,136 L196,136 M203,131 L196,136 L203,141" stroke="#0284c7" stroke-width="2.3" fill="none"/>`
            : `<path d="M60,136 L32,136 M39,131 L32,136 L39,141" stroke="#dc2626" stroke-width="2.3" fill="none"/><path d="M196,136 L224,136 M217,131 L224,136 L217,141" stroke="#dc2626" stroke-width="2.3" fill="none"/>`);

        const svg = `
          ${svgTopBar('Tế Bào Mô Khoai Tây (m₀ = 4,00 g)', 'Đồ Thị Thẩm Thấu Δm%(C)')}
          <rect x="16" y="40" width="224" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="128" y="57" font-size="10.2" font-weight="800" fill="${fluxCol}" text-anchor="middle">${stateTxt}</text>
          <rect x="58" y="84" width="140" height="104" rx="12" fill="rgba(16,185,129,0.07)" stroke="#059669" stroke-width="3.2"/>
          <rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="16" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.8" stroke-dasharray="${dmPct < -1 ? '4 2' : 'none'}"/>
          <rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" rx="18" fill="rgba(2,132,199,0.24)" stroke="#0284c7" stroke-width="1.8"/>
          <circle cx="${px + 15}" cy="${py + 16}" r="6.5" fill="#7c3aed" opacity="0.82"/>
          <text x="128" y="140" font-size="9.8" font-weight="800" fill="#0284c7" text-anchor="middle">Không bào</text>
          ${arrowDir}
          <text x="44" y="123" font-size="9.4" font-weight="800" fill="${fluxCol}" text-anchor="middle">H₂O</text>
          <text x="212" y="123" font-size="9.4" font-weight="800" fill="${fluxCol}" text-anchor="middle">H₂O</text>
          <text x="128" y="206" font-size="9.8" font-weight="750" fill="var(--fg)" text-anchor="middle">m₀ = 4,00 g → m = ${mCur.toFixed(2)} g</text>
          <text x="128" y="224" font-size="9.5" font-weight="700" fill="var(--muted)" text-anchor="middle">Thành xenlulozơ cố định khung ngoài</text>

          <rect x="252" y="40" width="254" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="379" y="57" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Độ biến thiên Δm% theo C (M)</text>
          <line x1="286" y1="70" x2="286" y2="206" stroke="var(--muted)" stroke-width="1.3"/>
          <line x1="282" y1="145" x2="492" y2="145" stroke="var(--fg)" stroke-width="1.3"/>
          <text x="278" y="102" font-size="9" font-weight="700" fill="#0284c7" text-anchor="end">+6%</text>
          <text x="278" y="148" font-size="9" font-weight="700" fill="var(--muted)" text-anchor="end">0%</text>
          <text x="278" y="179" font-size="9" font-weight="700" fill="#dc2626" text-anchor="end">−4%</text>
          <text x="${x1}" y="221" font-size="9.2" font-weight="750" fill="var(--muted)" text-anchor="middle">C₁=0,20</text>
          <text x="${x2}" y="221" font-size="9.2" font-weight="750" fill="var(--muted)" text-anchor="middle">C₂=0,40</text>

          ${st >= 1 ? `<circle cx="${x1}" cy="${y1}" r="4.8" fill="#0284c7"/><line x1="${x1}" y1="${y1}" x2="${x1}" y2="145" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="3 2"/><text x="${parseFloat(x1) + 6}" y="${parseFloat(y1) - 6}" font-size="9.2" font-weight="800" fill="#0284c7">C₁ (+6%)</text>` : ''}
          ${st >= 2 ? `<circle cx="${x2}" cy="${y2}" r="4.8" fill="#dc2626"/><line x1="${x2}" y1="${y2}" x2="${x2}" y2="145" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3 2"/><text x="${parseFloat(x2) - 8}" y="${parseFloat(y2) + 15}" font-size="9.2" font-weight="800" fill="#dc2626" text-anchor="end">C₂ (−4%)</text>` : ''}
          ${st >= 3 ? `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#d97706" stroke-width="2.3" stroke-dasharray="${st === 3 ? '5 3' : 'none'}"/><text x="415" y="104" font-size="9.2" font-weight="800" fill="#d97706" text-anchor="middle">Độ dốc −50 %/M</text>` : ''}
          <circle cx="${curX}" cy="${curY}" r="5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4"/>
          ${st === 4 ? `<circle cx="${x0}" cy="${y0}" r="6.5" fill="#10b981" stroke="#ffffff" stroke-width="1.8"/><rect x="338" y="120" width="90" height="20" rx="5" fill="#10b981"/><text x="383" y="134" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">C₀ = 0,32 M</text>` : ''}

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
      stagePreset: (st) => st <= 1 ? { val: 10 } : (st === 2 ? { val: 20 } : { val: 40 }),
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
          ${svgTopBar('Vi Trường Kính Hiển Vi (Thị kính 10×)', 'Vật kính hiện tại: ' + objMag + '×')}
          <defs>
            <clipPath id="fov-clip-101"><circle cx="136" cy="138" r="78"/></clipPath>
          </defs>
          <rect x="16" y="40" width="240" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <g clip-path="url(#fov-clip-101)">
            <rect x="56" y="58" width="160" height="160" fill="rgba(124,58,237,0.05)"/>
            ${cells.join('')}
            <line x1="58" y1="138" x2="214" y2="138" stroke="#d97706" stroke-width="2" stroke-dasharray="4 2"/>
          </g>
          <circle cx="136" cy="138" r="78" fill="none" stroke="var(--fg)" stroke-width="3.2"/>
          <text x="136" y="54" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Vi trường biểu bì vảy hành tím</text>
          <text x="136" y="229" font-size="9.6" font-weight="800" fill="#d97706" text-anchor="middle">Đường kính D = ${fovUm} μm</text>

          <rect x="266" y="40" width="240" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="386" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Quan hệ tỉ lệ nghịch D × M</text>
          <rect x="282" y="72" width="208" height="36" rx="7" fill="var(--card-alt)" stroke="#0284c7" stroke-width="1.3"/>
          <text x="386" y="88" font-size="9.6" font-weight="800" fill="#0284c7" text-anchor="middle">Vật kính 10× → D₁₀ = 1800 μm</text>
          <text x="386" y="102" font-size="9" font-weight="700" fill="var(--muted)" text-anchor="middle">(1,80 mm = 1800 μm chuẩn)</text>

          ${st >= 2 ? `<rect x="282" y="116" width="208" height="34" rx="7" fill="var(--card-alt)" stroke="#7c3aed" stroke-width="1.3"/><text x="386" y="137" font-size="9.8" font-weight="800" fill="#7c3aed" text-anchor="middle">D = 1800 × (10 ÷ M(vk)) μm</text>` : `<rect x="282" y="116" width="208" height="34" rx="7" fill="var(--card-alt)" stroke="var(--border)"/><text x="386" y="137" font-size="9.5" font-weight="700" fill="var(--muted)" text-anchor="middle">Đang lọt ~${cellsCount} tế bào dọc D</text>`}

          ${st >= 3 ? `<rect x="282" y="157" width="208" height="32" rx="7" fill="rgba(217,119,6,0.12)" stroke="#d97706" stroke-width="1.4"/><text x="386" y="177" font-size="9.8" font-weight="800" fill="#d97706" text-anchor="middle">Tại 40×: D₄₀ = 1800 ÷ 4 = 450 μm</text>` : ''}
          ${st === 4 ? `<rect x="282" y="196" width="208" height="30" rx="7" fill="#10b981"/><text x="386" y="215" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">L = 450 ÷ 3 = 150 μm ★</text>` : ''}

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
      aria: 'Mô hình chia nhỏ khối thạch agar và tỉ số diện tích trên thể tích S/V',
      sliderLabel: 'Số phần chia trên mỗi cạnh k:',
      min: 1, max: 5, step: 1, initVal: 2,
      formatVal: (k) => `k = ${k} (${k * k * k} khối, a = ${(6 / k).toFixed(2)} cm)`,
      stagePreset: (st) => st <= 1 ? { val: 1 } : (st === 2 ? { val: 2 } : (st === 3 ? { val: 3 } : { val: 4 })),
      render: (st, k) => {
        const a = 6.0 / k;
        const sv = 6.0 / a;
        const totalS = 216 * k;
        const gridLines = [];
        const boxX = 56, boxY = 66, boxS = 132;
        for (let i = 1; i < k; i++) {
          const p = (boxS / k) * i;
          gridLines.push(`<line x1="${(boxX + p).toFixed(1)}" y1="${boxY}" x2="${(boxX + p).toFixed(1)}" y2="${boxY + boxS}" stroke="#ffffff" stroke-width="1.6"/>`);
          gridLines.push(`<line x1="${boxX}" y1="${(boxY + p).toFixed(1)}" x2="${boxX + boxS}" y2="${(boxY + p).toFixed(1)}" stroke="#ffffff" stroke-width="1.6"/>`);
          gridLines.push(`<line x1="${(boxX + p).toFixed(1)}" y1="${boxY}" x2="${(boxX + p + 24).toFixed(1)}" y2="${boxY - 18}" stroke="#ffffff" stroke-width="1.3"/>`);
          gridLines.push(`<line x1="${boxX + boxS}" y1="${(boxY + p).toFixed(1)}" x2="${boxX + boxS + 24}" y2="${(boxY + p - 18).toFixed(1)}" stroke="#ffffff" stroke-width="1.3"/>`);
        }
        const bar1H = 22;
        const bar2H = Math.min(92, 22 * k);

        const svg = `
          ${svgTopBar('Khối Thạch Agar Phenolphtalein (V = 216 cm³)', 'Quy luật S/V = 6 / a')}
          <rect x="16" y="40" width="234" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <polygon points="${boxX},${boxY} ${boxX + 24},${boxY - 18} ${boxX + boxS + 24},${boxY - 18} ${boxX + boxS},${boxY}" fill="#ec4899" opacity="0.72" stroke="#be185d" stroke-width="1.4"/>
          <polygon points="${boxX + boxS},${boxY} ${boxX + boxS + 24},${boxY - 18} ${boxX + boxS + 24},${boxY + boxS - 18} ${boxX + boxS},${boxY + boxS}" fill="#db2777" opacity="0.82" stroke="#be185d" stroke-width="1.4"/>
          <rect x="${boxX}" y="${boxY}" width="${boxS}" height="${boxS}" fill="#f472b6" opacity="0.85" stroke="#be185d" stroke-width="1.6"/>
          ${gridLines.join('')}
          <text x="133" y="216" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">${k * k * k} khối × cạnh a = ${a.toFixed(2)} cm</text>
          <text x="133" y="230" font-size="9.2" font-weight="700" fill="var(--muted)" text-anchor="middle">Tổng diện tích S = ${totalS} cm²</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">So sánh tỉ số S/V (cm⁻¹)</text>
          <line x1="286" y1="206" x2="484" y2="206" stroke="var(--fg)" stroke-width="1.3"/>
          <rect x="312" y="${206 - bar1H}" width="48" height="${bar1H}" rx="5" fill="#0284c7"/>
          <text x="336" y="${200 - bar1H}" font-size="9.6" font-weight="800" fill="#0284c7" text-anchor="middle">1,0</text>
          <text x="336" y="221" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">a₁ = 6 cm</text>

          <rect x="404" y="${206 - bar2H}" width="52" height="${bar2H}" rx="5" fill="${st === 4 ? '#10b981' : '#7c3aed'}"/>
          <text x="430" y="${200 - bar2H}" font-size="9.8" font-weight="800" fill="${st === 4 ? '#059669' : '#7c3aed'}" text-anchor="middle">${sv.toFixed(1)}</text>
          <text x="430" y="221" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">a = ${a.toFixed(2)} cm</text>

          ${st >= 2 ? `<text x="383" y="76" font-size="9.6" font-weight="800" fill="#d97706" text-anchor="middle">S/V = 6a² ÷ a³ = 6 / a</text>` : ''}
          ${st === 4 ? `<rect x="286" y="86" width="110" height="22" rx="5" fill="#10b981"/><text x="341" y="101" font-size="9.8" font-weight="900" fill="#ffffff" text-anchor="middle">Tăng gấp 4 lần ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt k để cắt nhỏ khối thạch mà vẫn bảo toàn thể tích V = 216 cm³',
            'Bước 1: Khối lớn ban đầu a₁ = 6,0 cm có (S/V)₁ = 216 ÷ 216 = 1,0 cm⁻¹',
            'Bước 2: Rút gọn công thức tổng quát S/V = 6 / a (tỉ lệ nghịch bậc nhất với cạnh a)',
            'Bước 3: Càng chia nhỏ tế bào, diện tích màng tiếp xúc môi trường càng tăng mạnh',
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

  /* Variant 101-4: Plant Cell Plasmolysis vs RBC in Hypertonic NaCl */
  window.VARIANT_STAGE_CAPTIONS['101-4'] = {
    title: 'Co Nguyên Sinh Tế Bào Thực Vật (V₀ = 2400 μm³) & Đối Chiếu Hồng Cầu',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt lượng nước thoát ra <code>ΔV</code> khi nhỏ dung dịch ưu trương <code>NaCl 2,5%</code> vào tiêu bản tế bào lá.',
      '👣 <b>Bước 1/4:</b> Ở trạng thái đẳng trương ban đầu, khối nguyên sinh chất áp sát kín <code>100%</code> khoang thành tế bào <code>V₀ = 2400 μm³</code>.',
      '🔎 <b>Bước 2/4:</b> Thành xenlulozơ cứng giữ nguyên khung <code>V₀ = 2400 μm³</code>, trong khi màng sinh chất co tròn tách khỏi thành (co nguyên sinh).',
      '📐 <b>Bước 3/4:</b> Khoảng trống giữa thành xenlulozơ và màng sinh chất chứa chính dung dịch muối bên ngoài thấm tự do qua thành.',
      '🎯 <b>Bước 4/4:</b> Khi mất <code>ΔV = 600 μm³</code> nước, nguyên sinh chất còn <code>1800 μm³</code> ⇒ Chiếm đúng <b>75%</b> thể tích khoang <code>V₀</code>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['101-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô phỏng co nguyên sinh tế bào thực vật và đối chiếu tế bào hồng cầu',
      sliderLabel: 'Thể tích nước thoát ra ΔV (μm³):',
      min: 0, max: 960, step: 120, initVal: 240,
      formatVal: (dv) => `ΔV = ${dv} μm³`,
      stagePreset: (st) => st === 1 ? { val: 0 } : (st === 4 ? { val: 600 } : (st === 3 ? { val: 480 } : { val: 240 })),
      render: (st, dv) => {
        const vRem = 2400 - dv;
        const pct = Math.round((vRem / 2400) * 100);
        const sc = Math.sqrt(vRem / 2400);
        const pw = Math.round(148 * sc), ph = Math.round(96 * sc);
        const px = 138 - Math.round(pw / 2), py = 138 - Math.round(ph / 2);
        const rbcR = Math.round(34 * sc);

        const svg = `
          ${svgTopBar('Co Nguyên Sinh Tế Bào Thực Vật (NaCl 2,5%)', 'V₀ = 2400 μm³ cố định')}
          <rect x="16" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="138" y="57" font-size="10" font-weight="800" fill="#059669" text-anchor="middle">Tế bào lá thài lài tía (Có thành cứng)</text>
          <rect x="60" y="86" width="156" height="104" rx="10" fill="rgba(217,119,6,0.10)" stroke="#059669" stroke-width="3.5"/>
          <rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="22" fill="rgba(124,58,237,0.25)" stroke="#7c3aed" stroke-width="2"/>
          <ellipse cx="138" cy="138" rx="${Math.max(16, pw * 0.34).toFixed(1)}" ry="${Math.max(11, ph * 0.32).toFixed(1)}" fill="rgba(124,58,237,0.35)" stroke="#7c3aed" stroke-width="1.3"/>
          <text x="138" y="141" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">V' = ${vRem} μm³</text>
          ${st >= 3 && dv > 0 ? `<text x="138" y="100" font-size="8.9" font-weight="750" fill="#d97706" text-anchor="middle">Khe chứa dd NaCl (${dv} μm³)</text>` : ''}
          <text x="138" y="212" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Khung thành tế bào V₀ = 2400 μm³</text>

          <rect x="270" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="388" y="57" font-size="10" font-weight="800" fill="#dc2626" text-anchor="middle">Đối chứng Hồng cầu (Không thành)</text>
          <ellipse cx="388" cy="118" rx="${rbcR}" ry="${Math.round(rbcR * 0.72)}" fill="rgba(220,38,38,0.22)" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="${dv > 200 ? '4 2' : 'none'}"/>
          <text x="388" y="122" font-size="9.2" font-weight="800" fill="#dc2626" text-anchor="middle">${dv > 0 ? 'Teo nhăn cả TB' : 'Đẳng trương'}</text>
          <rect x="288" y="164" width="200" height="16" rx="5" fill="var(--card-alt)" stroke="var(--border)"/>
          <rect x="288" y="164" width="${Math.round(2 * pct)}" height="16" rx="5" fill="${st === 4 ? '#10b981' : '#7c3aed'}"/>
          <text x="388" y="197" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Nguyên sinh chất: ${vRem} / 2400 μm³</text>
          ${st === 4 ? `<rect x="312" y="205" width="152" height="22" rx="5" fill="#10b981"/><text x="388" y="220" font-size="10" font-weight="900" fill="#ffffff" text-anchor="middle">Tỉ lệ còn lại = 75% ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo thanh trượt ΔV để quan sát khối nguyên sinh chất co lại bên trong thành cứng',
            'Bước 1: Trạng thái đẳng trương (ΔV = 0): nguyên sinh chất áp sát 100% thành V₀ = 2400 μm³',
            'Bước 2: Trong NaCl 2,5% ưu trương, nước rút khỏi không bào gây co nguyên sinh lõm → lồi',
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
        const H = 2 * A + 3 * G;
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
            <rect x="64" y="${y - 8}" width="50" height="16" rx="4" fill="${colL}"/>
            <text x="89" y="${y + 4}" font-size="9.6" font-weight="900" fill="#ffffff" text-anchor="middle">${bL}</text>
            ${bonds}
            <rect x="150" y="${y - 8}" width="50" height="16" rx="4" fill="${colR}"/>
            <text x="175" y="${y + 4}" font-size="9.6" font-weight="900" fill="#ffffff" text-anchor="middle">${bR}</text>
          `);
        }

        const svg = `
          ${svgTopBar('Thang Xoắn Kép ADN (3,4 Å / cặp bazơ)', 'Quy tắc Chargaff: A=T, G≡X')}
          <rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="52" y="57" font-size="9.6" font-weight="800" fill="#0284c7" text-anchor="middle">5'</text>
          <text x="212" y="57" font-size="9.6" font-weight="800" fill="#7c3aed" text-anchor="middle">3'</text>
          <line x1="52" y1="63" x2="52" y2="205" stroke="#0284c7" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="212" y1="63" x2="212" y2="205" stroke="#7c3aed" stroke-width="4.5" stroke-linecap="round"/>
          ${rungs.join('')}
          <text x="52" y="220" font-size="9.6" font-weight="800" fill="#0284c7" text-anchor="middle">3'</text>
          <text x="212" y="220" font-size="9.6" font-weight="800" fill="#7c3aed" text-anchor="middle">5'</text>
          <text x="132" y="224" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">Mẫu 6 cặp đại diện tỉ lệ ${pctA}:${pctG}</text>

          <rect x="258" y="40" width="248" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="382" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Phân tích đoạn ADN dài L = 4080 Å</text>
          <rect x="274" y="68" width="216" height="30" rx="6" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="382" y="87" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">${st >= 1 ? 'N = 2 × (4080 ÷ 3,4) = 2400 nuclêôtit' : 'Mỗi cặp bazơ dài 3,4 Å dọc trục xoắn'}</text>

          <rect x="274" y="105" width="104" height="42" rx="6" fill="rgba(2,132,199,0.12)" stroke="#0284c7"/>
          <text x="326" y="122" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">Cặp A = T (2 nối)</text>
          <text x="326" y="139" font-size="9.8" font-weight="900" fill="var(--fg)" text-anchor="middle">${st >= 2 ? `A = T = ${A}` : `%A = ${pctA}%`}</text>

          <rect x="386" y="105" width="104" height="42" rx="6" fill="rgba(5,150,105,0.12)" stroke="#059669"/>
          <text x="438" y="122" font-size="9.5" font-weight="800" fill="#059669" text-anchor="middle">Cặp G ≡ X (3 nối)</text>
          <text x="438" y="139" font-size="9.8" font-weight="900" fill="var(--fg)" text-anchor="middle">${st >= 2 ? `G = X = ${G}` : `%G = ${pctG}%`}</text>

          ${st >= 3 ? `<rect x="274" y="154" width="216" height="32" rx="6" fill="var(--card-alt)" stroke="#d97706" stroke-width="1.4"/><text x="382" y="174" font-size="9.6" font-weight="800" fill="#d97706" text-anchor="middle">2A + 3G = ${2 * A} + ${3 * G}</text>` : `<rect x="274" y="154" width="216" height="32" rx="6" fill="var(--card-alt)" stroke="var(--border)"/><text x="382" y="174" font-size="9.5" font-weight="700" fill="var(--muted)" text-anchor="middle">Công thức: H = 2A + 3G = N + G</text>`}

          ${st === 4 ? `<rect x="274" y="194" width="216" height="30" rx="7" fill="#10b981"/><text x="382" y="214" font-size="10.5" font-weight="900" fill="#ffffff" text-anchor="middle">Tổng liên kết H = 3120 ★</text>` : ''}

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
      aria: 'Mô phỏng chu kỳ xoắn ADN và tìm số chu kỳ xoắn từ liên kết hiđro',
      sliderLabel: 'Số chu kỳ xoắn thử nghiệm C:',
      min: 80, max: 180, step: 10, initVal: 110,
      formatVal: (c) => `C = ${c} chu kỳ (N = ${c * 20} Nu)`,
      stagePreset: (st) => st === 0 ? { val: 110 } : (st === 4 ? { val: 150 } : { val: 130 }),
      render: (st, cVal) => {
        const N = cVal * 20;
        const Hcur = cVal * 26;
        const wave1 = [], wave2 = [];
        for (let x = 30; x <= 230; x += 5) {
          const rad = ((x - 30) / 50) * Math.PI;
          const y1 = 128 + 28 * Math.sin(rad);
          const y2 = 128 - 28 * Math.sin(rad);
          wave1.push(`${x},${y1.toFixed(1)}`);
          wave2.push(`${x},${y2.toFixed(1)}`);
        }
        const svg = `
          ${svgTopBar('Chu Kỳ Xoắn B-ADN (1 Chu Kỳ = 20 Nuclêôtit = 34 Å)', 'Mục tiêu H = 3900')}
          <rect x="16" y="40" width="234" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="133" y="58" font-size="10" font-weight="800" fill="var(--fg)" text-anchor="middle">Sóng xoắn kép đối song (2 vòng mẫu)</text>
          <polyline points="${wave1.join(' ')}" fill="none" stroke="#0284c7" stroke-width="3"/>
          <polyline points="${wave2.join(' ')}" fill="none" stroke="#7c3aed" stroke-width="3"/>
          <line x1="30" y1="176" x2="130" y2="176" stroke="#d97706" stroke-width="1.8"/>
          <line x1="30" y1="171" x2="30" y2="181" stroke="#d97706" stroke-width="1.8"/>
          <line x1="130" y1="171" x2="130" y2="181" stroke="#d97706" stroke-width="1.8"/>
          <text x="80" y="192" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">1 chu kỳ = 10 cặp = 20 Nu</text>
          <text x="133" y="218" font-size="9.5" font-weight="750" fill="var(--muted)" text-anchor="middle">Đang thử: C = ${cVal} ⇒ N = ${N} Nu</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Giải khóa từ %G − %A = 10%</text>
          <rect x="276" y="70" width="214" height="34" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="383" y="91" font-size="9.6" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? '%G = 30%  |  %A = 20%' : 'Hệ Chargaff: %G + %A = 50%'}</text>

          ${st >= 2 ? `<rect x="276" y="112" width="214" height="34" rx="6" fill="rgba(5,150,105,0.11)" stroke="#059669"/><text x="383" y="133" font-size="9.6" font-weight="800" fill="#059669" text-anchor="middle">1 chu kỳ xoắn chứa 26 nối H</text>` : `<rect x="276" y="112" width="214" height="34" rx="6" fill="var(--card-alt)" stroke="var(--border)"/><text x="383" y="133" font-size="9.5" font-weight="750" fill="var(--muted)" text-anchor="middle">H thử hiện tại = ${Hcur} liên kết</text>`}

          ${st >= 3 ? `<rect x="276" y="153" width="214" height="30" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="383" y="172" font-size="9.6" font-weight="800" fill="#d97706" text-anchor="middle">1,30 × N = 3900 ⇒ N = 3000 Nu</text>` : ''}
          ${st === 4 ? `<rect x="276" y="192" width="214" height="32" rx="7" fill="#10b981"/><text x="383" y="212" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">C = 3000 ÷ 20 = 150 chu kỳ ★</text>` : ''}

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
      '🖼️ <b>Bước 0/4:</b> Chọn từng ô bazơ hoặc kéo thanh trượt để kiểm tra quy luật bắt cặp chéo giữa Mạch 1 và Mạch 2 của ADN.',
      '👣 <b>Bước 1/4:</b> Chiều dài <code>L = 5100 Å</code> cho biết mỗi mạch đơn chứa đúng <code>N₁ = N₂ = 5100 ÷ 3,4 = 1500</code> nuclêôtit.',
      '🔎 <b>Bước 2/4:</b> Ánh xạ bổ sung chéo: vì <code>A₂ = 350</code> trên mạch 2 bắt cặp với <code>T₁</code> trên mạch 1 nên <code>T₁ = A₂ = 350</code>!',
      '📐 <b>Bước 3/4:</b> Tính phần bù trên Mạch 1: <code>X₁ = 1500 − (A₁ + T₁ + G₁) = 1500 − (250 + 350 + 400)</code>.',
      '🎯 <b>Bước 4/4:</b> Vì <code>G₂</code> bắt cặp bổ sung với <code>X₁</code> nên chốt ngay <b>G₂ = X₁ = 500 nuclêôtit</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['102-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Bảng đối chiếu nguyên tắc bổ sung chéo trên hai mạch đơn ADN',
      sliderLabel: 'Giá trị thử cho X₁ (= G₂) trên tổng mạch đơn:',
      min: 300, max: 650, step: 50, initVal: 400,
      formatVal: (x1) => `Thử X₁ = ${x1} Nu`,
      stagePreset: (st) => st === 0 ? { val: 400 } : (st === 4 ? { val: 500 } : { val: 450 }),
      render: (st, x1Try) => {
        const sum1 = 250 + 350 + 400 + x1Try;
        const cols = [
          { m1: 'A₁ = 250', m2: st >= 2 ? 'T₂ = 250' : 'T₂ = A₁', c: '#0284c7' },
          { m1: st >= 2 ? 'T₁ = 350' : 'T₁ = ?', m2: 'A₂ = 350', c: '#d97706' },
          { m1: 'G₁ = 400', m2: st >= 2 ? 'X₂ = 400' : 'X₂ = G₁', c: '#059669' },
          { m1: st === 4 ? 'X₁ = 500' : `X₁(${x1Try})`, m2: st === 4 ? 'G₂ = 500 ★' : 'G₂ = X₁', c: st === 4 ? '#10b981' : '#7c3aed' }
        ];
        const boxes = cols.map((it, idx) => {
          const bx = 28 + idx * 118;
          return `
            <rect x="${bx}" y="76" width="108" height="38" rx="7" fill="var(--card-alt)" stroke="${it.c}" stroke-width="1.8"/>
            <text x="${bx + 54}" y="100" font-size="10.2" font-weight="800" fill="${it.c}" text-anchor="middle">${it.m1}</text>
            <line x1="${bx + 54}" y1="115" x2="${bx + 54}" y2="143" stroke="${it.c}" stroke-width="1.8" stroke-dasharray="3 2"/>
            <rect x="${bx}" y="144" width="108" height="38" rx="7" fill="var(--card-alt)" stroke="${it.c}" stroke-width="1.8"/>
            <text x="${bx + 54}" y="168" font-size="10.2" font-weight="800" fill="${it.c}" text-anchor="middle">${it.m2}</text>
          `;
        }).join('');

        const svg = `
          ${svgTopBar('Hai Mạch Đơn Đối Song (L = 5100 Å)', st >= 1 ? 'N₁ = N₂ = 1500 Nu/mạch' : 'Mỗi cặp dài 3,4 Å')}
          <rect x="16" y="40" width="488" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="28" y="64" font-size="10" font-weight="800" fill="var(--fg)">Mạch đơn 1 (5' → 3'): A₁ + T₁ + G₁ + X₁</text>
          ${boxes}
          <text x="28" y="202" font-size="10" font-weight="800" fill="var(--fg)">Mạch đơn 2 (3' → 5'): T₂ + A₂ + X₂ + G₂</text>
          <text x="260" y="224" font-size="9.8" font-weight="800" fill="${sum1 === 1500 && st >= 3 ? '#059669' : '#d97706'}" text-anchor="middle">${st >= 3 ? 'Bảo toàn Mạch 1: 250 + 350 + 400 + X₁ = 1500 Nu' : `Tổng Mạch 1 khi thử X₁=${x1Try}: 250 + 350 + 400 + ${x1Try} = ${sum1} Nu`}</text>

          ${svgStageBanner(st, [
            'Bước 0: Quan sát 4 cột bắt cặp chéo A₁↔T₂, T₁↔A₂, G₁↔X₂, X₁↔G₂ giữa hai mạch đơn',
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
      stagePreset: (st) => st === 0 ? { val: 78 } : (st === 2 ? { val: 86 } : { val: 92 }),
      render: (st, temp) => {
        const sig = (t, tm) => 100 / (1 + Math.exp(-(t - tm) / 2.4));
        const pts1 = [], pts2 = [];
        const xOf = (t) => 56 + ((t - 65) / 35) * 176;
        const yOf = (p) => 196 - (p / 100) * 116;
        for (let t = 65; t <= 100; t += 1) {
          pts1.push(`${xOf(t).toFixed(1)},${yOf(sig(t, 93)).toFixed(1)}`);
          pts2.push(`${xOf(t).toFixed(1)},${yOf(sig(t, 84)).toFixed(1)}`);
        }
        const curX = xOf(temp).toFixed(1);
        const den1 = sig(temp, 93).toFixed(0), den2 = sig(temp, 84).toFixed(0);

        const svg = `
          ${svgTopBar('Biến Tính Nhiệt ADN-I (64% G+X) vs ADN-II', 'Cùng L = 3400 Å')}
          <rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="132" y="57" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">% Tách mạch đơn theo nhiệt độ</text>
          <line x1="56" y1="74" x2="56" y2="198" stroke="var(--muted)" stroke-width="1.2"/>
          <line x1="54" y1="196" x2="236" y2="196" stroke="var(--fg)" stroke-width="1.2"/>
          <line x1="56" y1="${yOf(50).toFixed(1)}" x2="234" y2="${yOf(50).toFixed(1)}" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3"/>
          <text x="50" y="${(yOf(50) + 3).toFixed(1)}" font-size="8.9" font-weight="700" fill="var(--muted)" text-anchor="end">50%</text>
          <polyline points="${pts2.join(' ')}" fill="none" stroke="#d97706" stroke-width="2.3"/>
          <polyline points="${pts1.join(' ')}" fill="none" stroke="#0284c7" stroke-width="2.5"/>
          <line x1="${curX}" y1="76" x2="${curX}" y2="196" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="3 2"/>
          <text x="108" y="100" font-size="9.2" font-weight="800" fill="#d97706">ADN-II</text>
          <text x="192" y="156" font-size="9.2" font-weight="800" fill="#0284c7">ADN-I</text>
          <text x="144" y="218" font-size="9.2" font-weight="750" fill="var(--muted)" text-anchor="middle">Nhiệt độ T (65 °C → 100 °C)</text>

          <rect x="258" y="40" width="248" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="382" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Đối chiếu số cặp G≡X trên 1000 cặp</text>
          <rect x="274" y="69" width="216" height="30" rx="6" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="382" y="88" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">${st >= 1 ? 'N₁ = N₂ = 2 × (3400 ÷ 3,4) = 2000 Nu' : 'Hai phân tử ADN có cùng chiều dài 3400 Å'}</text>

          ${st >= 2 ? `<rect x="274" y="106" width="216" height="30" rx="6" fill="rgba(2,132,199,0.11)" stroke="#0284c7"/><text x="382" y="125" font-size="9.6" font-weight="800" fill="#0284c7" text-anchor="middle">Bất biến: ΔH = (N + G₁) − (N + G₂) = G₁ − G₂</text>` : `<rect x="274" y="106" width="216" height="30" rx="6" fill="var(--card-alt)" stroke="var(--border)"/><text x="382" y="125" font-size="9.3" font-weight="700" fill="var(--muted)" text-anchor="middle">Ở ${temp}°C: tách mạch II=${den2}%, I=${den1}%</text>`}

          ${st >= 3 ? `<rect x="274" y="143" width="216" height="36" rx="6" fill="rgba(217,119,6,0.11)" stroke="#d97706"/><text x="382" y="159" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">ADN-I: %G₁ = 32% ⇒ G₁ = 640</text><text x="382" y="173" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">ADN-II: A₂ = 560 ⇒ G₂ = 1000 − 560 = 440</text>` : ''}

          ${st === 4 ? `<rect x="274" y="188" width="216" height="34" rx="7" fill="#10b981"/><text x="382" y="209" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">ΔH = 640 − 440 = 200 nối H ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Đun nóng dung dịch để thấy ADN-I giàu G+X có nhiệt độ nóng chảy Tm cao hơn hẳn ADN-II',
            'Bước 1: Chiều dài chung L = 3400 Å ứng với 1000 cặp nuclêôtit (N = 2000) cho mỗi phân tử',
            'Bước 2: Hiệu liên kết hiđro ΔH = H₁ − H₂ triệt tiêu N, chỉ còn bằng hiệu Guanin G₁ − G₂',
            'Bước 3: Từ %G₁ + %X₁ = 64% được G₁ = 640; từ A₂ = 560 trên 1000 cặp được G₂ = 440',
            'Bước 4: Chốt hiệu số liên kết hiđro ΔH = 2640 − 2440 = 200 liên kết ★'
          ])}
        `;
        const readout = st < 4
          ? `Tại <b>${temp} °C</b>: mẫu <code>ADN-II</code> đã tách <b>${den2}%</b> mạch đơn, trong khi mẫu <code>ADN-I</code> (giàu <code>G≡X</code>) mới tách <b>${den1}%</b>.`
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
    '🔎 <b>Bước 2/4:</b> Vì đề bài chỉ chọn cây trong nhóm <b>hoa đỏ</b>, ô hoa trắng <code>aa (1/4)</code> bị gạch chéo loại khỏi không gian mẫu!',
    '📐 <b>Bước 3/4:</b> Không gian mẫu thu hẹp còn đúng <code>3</code> ô hoa đỏ đồng khả năng gồm <code>{1 ô AA, 2 ô Aa}</code>.',
    '🎯 <b>Bước 4/4:</b> Trong <code>3</code> ô hoa đỏ ở <code>F₂</code> có đúng <code>1</code> ô thuần chủng <code>AA</code> ⇒ Xác suất cần tìm là <b>1/3</b>!'
  ];

  window.VIZ_REGISTRY['bio_103_mendel1'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Khung Punnett phép lai Mendel một cặp tính trạng và không gian mẫu có điều kiện',
      sliderLabel: 'Số cây F₂ gieo trồng thử nghiệm:',
      min: 120, max: 600, step: 120, initVal: 240,
      formatVal: (n) => `${n} cây F₂`,
      stagePreset: (st) => st === 0 ? { val: 240 } : { val: 480 },
      render: (st, nPlants) => {
        const nCell = nPlants / 4;
        const dimAA = st >= 2;
        const cells = [
          { x: 76, y: 84, gt: 'AA', ph: 'Hoa đỏ', col: '#dc2626', bg: st === 4 ? 'rgba(16,185,129,0.22)' : 'rgba(220,38,38,0.14)', brd: st === 4 ? '#10b981' : '#dc2626' },
          { x: 154, y: 84, gt: 'Aa', ph: 'Hoa đỏ', col: '#dc2626', bg: 'rgba(220,38,38,0.14)', brd: '#dc2626' },
          { x: 76, y: 152, gt: 'Aa', ph: 'Hoa đỏ', col: '#dc2626', bg: 'rgba(220,38,38,0.14)', brd: '#dc2626' },
          { x: 154, y: 152, gt: 'aa', ph: 'Hoa trắng', col: 'var(--muted)', bg: 'var(--card-alt)', brd: 'var(--border)' }
        ];
        const gridHtml = cells.map((c, idx) => {
          const isExcluded = idx === 3 && dimAA;
          return `
            <rect x="${c.x}" y="${c.y}" width="72" height="62" rx="8" fill="${c.bg}" stroke="${c.brd}" stroke-width="${idx === 0 && st === 4 ? '2.8' : '1.6'}" opacity="${isExcluded ? '0.32' : '1'}"/>
            <text x="${c.x + 36}" y="${c.y + 26}" font-size="13" font-weight="900" fill="${c.col}" text-anchor="middle" opacity="${isExcluded ? '0.35' : '1'}">${c.gt}</text>
            <text x="${c.x + 36}" y="${c.y + 44}" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle" opacity="${isExcluded ? '0.35' : '1'}">${c.ph}</text>
            ${isExcluded ? `<line x1="${c.x + 8}" y1="${c.y + 8}" x2="${c.x + 64}" y2="${c.y + 54}" stroke="#dc2626" stroke-width="2.2"/><line x1="${c.x + 64}" y1="${c.y + 8}" x2="${c.x + 8}" y2="${c.y + 54}" stroke="#dc2626" stroke-width="2.2"/>` : ''}
          `;
        }).join('');

        const svg = `
          ${svgTopBar('Khung Punnett F₁ × F₁ (Aa × Aa)', 'A: Hoa đỏ > a: Hoa trắng')}
          <rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="112" y="74" font-size="10.2" font-weight="800" fill="#0284c7" text-anchor="middle">1/2 A</text>
          <text x="190" y="74" font-size="10.2" font-weight="800" fill="#7c3aed" text-anchor="middle">1/2 a</text>
          <text x="50" y="118" font-size="10.2" font-weight="800" fill="#0284c7" text-anchor="middle">1/2 A</text>
          <text x="50" y="186" font-size="10.2" font-weight="800" fill="#7c3aed" text-anchor="middle">1/2 a</text>
          ${gridHtml}
          <text x="151" y="228" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">Mỗi ô kỳ vọng ~${nCell} cây (trên ${nPlants} cây)</text>

          <rect x="258" y="40" width="248" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="382" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Thu hẹp không gian mẫu có điều kiện</text>
          <rect x="274" y="70" width="216" height="34" rx="6" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="382" y="91" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Toàn bộ F₂: ${3 * nCell} Đỏ : ${nCell} Trắng (3 : 1)</text>

          ${st >= 2 ? `<rect x="274" y="111" width="216" height="34" rx="6" fill="rgba(220,38,38,0.10)" stroke="#dc2626"/><text x="382" y="132" font-size="9.6" font-weight="800" fill="#dc2626" text-anchor="middle">Loại bỏ ô aa trắng → Còn 3 ô Hoa đỏ!</text>` : `<rect x="274" y="111" width="216" height="34" rx="6" fill="var(--card-alt)" stroke="var(--border)"/><text x="382" y="132" font-size="9.4" font-weight="700" fill="var(--muted)" text-anchor="middle">Cây AA và Aa đều nở hoa màu đỏ</text>`}

          ${st >= 3 ? `<rect x="274" y="152" width="216" height="32" rx="6" fill="rgba(2,132,199,0.11)" stroke="#0284c7"/><text x="382" y="172" font-size="9.6" font-weight="800" fill="#0284c7" text-anchor="middle">Nhóm Hoa đỏ = {1 phần AA : 2 phần Aa}</text>` : ''}

          ${st === 4 ? `<rect x="274" y="191" width="216" height="33" rx="7" fill="#10b981"/><text x="382" y="212" font-size="10.6" font-weight="900" fill="#ffffff" text-anchor="middle">P(AA | Hoa đỏ) = 1/3 ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Quan sát 4 tổ hợp giao tử của F₂ (3 ô biểu hiện hoa đỏ và 1 ô biểu hiện hoa trắng)',
            'Bước 1: Toàn bộ đời F₂ phân ly kiểu gen 1/4 AA : 2/4 Aa : 1/4 aa',
            'Bước 2: Điều kiện "chọn 1 cây hoa đỏ" gạch bỏ hoàn toàn ô aa ra khỏi mẫu số',
            'Bước 3: Trong 3 ô hoa đỏ còn lại có 1 ô thuần chủng AA và 2 ô dị hợp Aa',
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
      aria: 'Mô phỏng phép lai phân tích lô giống cà chua hỗn hợp AA và Aa',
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
          ${svgTopBar('Phép Lai Phân Tích Lô Giống (Lô Đỏ × Quả Vàng aa)', 'A: Đỏ > a: Vàng')}
          <rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="132" y="58" font-size="10" font-weight="800" fill="var(--fg)" text-anchor="middle">Cấu trúc Lô Cây Quả Đỏ Đem Lai</text>
          <rect x="34" y="72" width="196" height="32" rx="6" fill="rgba(220,38,38,0.13)" stroke="#dc2626"/>
          <text x="132" y="92" font-size="9.8" font-weight="800" fill="#dc2626" text-anchor="middle">Thuần chủng AA: ${pAA}% → ${pAA}% giao tử A</text>
          <rect x="34" y="114" width="196" height="42" rx="6" fill="rgba(217,119,6,0.13)" stroke="#d97706"/>
          <text x="132" y="132" font-size="9.8" font-weight="800" fill="#d97706" text-anchor="middle">Dị hợp Aa: ${pAa}%</text>
          <text x="132" y="148" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">${st >= 3 ? `Cho ${qA}% giao tử A + ${qA}% giao tử a` : 'Giảm phân tạo 1/2 A và 1/2 a'}</text>
          <rect x="34" y="168" width="196" height="32" rx="6" fill="rgba(2,132,199,0.12)" stroke="#0284c7"/>
          <text x="132" y="188" font-size="9.6" font-weight="800" fill="#0284c7" text-anchor="middle">Cây thử Quả vàng (aa) → 100% a</text>

          <rect x="258" y="40" width="248" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="382" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Kết quả phân ly đời lai phân tích Fₐ</text>
          <rect x="284" y="78" width="${wRed}" height="28" rx="4" fill="#dc2626"/>
          <rect x="${284 + wRed}" y="78" width="${Math.max(4, wYel)}" height="28" rx="4" fill="#d97706"/>
          <text x="382" y="124" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">${st >= 2 ? 'Tỉ lệ kiểu hình Fₐ = Tỉ lệ giao tử lô đỏ' : 'Thanh tỉ lệ Quả đỏ (Aa) : Quả vàng (aa)'}</text>

          ${st >= 3 ? `<rect x="276" y="138" width="212" height="36" rx="6" fill="var(--card-alt)" stroke="#d97706"/><text x="382" y="160" font-size="9.6" font-weight="800" fill="#d97706" text-anchor="middle">Giao tử a = 40% × (1/2) = 20%</text>` : ''}
          ${st === 4 ? `<rect x="276" y="184" width="212" height="34" rx="7" fill="#10b981"/><text x="382" y="206" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">Quả vàng (aa) ở Fₐ = 20% ★</text>` : ''}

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
    createBioLab(mountEl, {
      aria: 'Mô phỏng di truyền trội không hoàn toàn ở cây hoa phấn Mirabilis jalapa',
      sliderLabel: 'Tổng số cây con đời lai N:',
      min: 80, max: 400, step: 40, initVal: 200,
      formatVal: (n) => `N = ${n} cây`,
      stagePreset: (st) => st === 0 ? { val: 200 } : { val: 320 },
      render: (st, totalN) => {
        const nRed = totalN / 4, nPink = totalN / 2, nWhite = totalN / 4;
        const svg = `
          ${svgTopBar('Trội Không Hoàn Toàn: P Hoa Hồng (Aa) × Hoa Hồng (Aa)', 'Tỉ lệ 1 : 2 : 1')}
          <rect x="16" y="40" width="488" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <rect x="34" y="64" width="136" height="122" rx="9" fill="rgba(220,38,38,0.12)" stroke="#dc2626" stroke-width="1.6"/>
          <circle cx="102" cy="104" r="22" fill="#dc2626"/>
          <text x="102" y="108" font-size="11" font-weight="900" fill="#ffffff" text-anchor="middle">AA</text>
          <text x="102" y="146" font-size="10.2" font-weight="800" fill="#dc2626" text-anchor="middle">1/4 Hoa Đỏ</text>
          <text x="102" y="168" font-size="9.8" font-weight="750" fill="var(--fg)" text-anchor="middle">${nRed} cây (2 liều A)</text>

          <rect x="192" y="56" width="136" height="138" rx="9" fill="${st === 4 ? 'rgba(16,185,129,0.15)' : 'rgba(236,72,153,0.14)'}" stroke="${st === 4 ? '#10b981' : '#db2777'}" stroke-width="${st === 4 ? '2.8' : '2'}"/>
          <circle cx="260" cy="102" r="25" fill="#f472b6" stroke="#be185d" stroke-width="1.5"/>
          <text x="260" y="106" font-size="11.5" font-weight="900" fill="#ffffff" text-anchor="middle">Aa</text>
          <text x="260" y="146" font-size="10.5" font-weight="900" fill="#db2777" text-anchor="middle">2/4 Hoa Hồng</text>
          <text x="260" y="168" font-size="10" font-weight="800" fill="${st === 4 ? '#059669' : 'var(--fg)'}" text-anchor="middle">${st === 4 ? '160 cây ★' : `${nPink} cây (1 liều A)`}</text>

          <rect x="350" y="64" width="136" height="122" rx="9" fill="var(--card-alt)" stroke="var(--border-bright)" stroke-width="1.6"/>
          <circle cx="418" cy="104" r="22" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
          <text x="418" y="108" font-size="11" font-weight="900" fill="#334155" text-anchor="middle">aa</text>
          <text x="418" y="146" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">1/4 Hoa Trắng</text>
          <text x="418" y="168" font-size="9.8" font-weight="750" fill="var(--muted)" text-anchor="middle">${nWhite} cây (0 liều A)</text>

          <text x="260" y="218" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">${st >= 2 ? 'Mỗi kiểu gen biểu hiện 1 màu riêng: 1 AA (Đỏ) : 2 Aa (Hồng) : 1 aa (Trắng)' : 'Hàm lượng sắc tố cánh hoa tỉ lệ thuận với số alen trội A (0, 1 hoặc 2)'}</text>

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
    createBioLab(mountEl, {
      aria: 'Sơ đồ tự thụ phấn kèm chọn lọc loại bỏ đồng hợp lặn qua các thế hệ F1, F2, F3',
      sliderLabel: 'Thế hệ chọn giống tự thụ phấn:',
      min: 1, max: 3, step: 1, initVal: 1,
      formatVal: (g) => 'Thế hệ F' + g,
      stagePreset: (st) => st <= 1 ? { val: 2 } : { val: 3 },
      render: (st, gen) => {
        const svg = `
          ${svgTopBar('Chọn Giống Tự Thụ Phấn & Loại Bỏ Thân Thấp aa Ở F₂', 'Đang xem tới F' + gen)}
          <rect x="16" y="40" width="488" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <rect x="28" y="72" width="112" height="96" rx="8" fill="rgba(2,132,199,0.12)" stroke="#0284c7" stroke-width="1.6"/>
          <text x="84" y="94" font-size="10.2" font-weight="900" fill="#0284c7" text-anchor="middle">Thế hệ F₁</text>
          <text x="84" y="120" font-size="12" font-weight="900" fill="var(--fg)" text-anchor="middle">100% Aa</text>
          <text x="84" y="144" font-size="9.3" font-weight="700" fill="var(--muted)" text-anchor="middle">100% Thân cao</text>

          <path d="M144,120 L176,120 M170,115 L176,120 L170,125" stroke="var(--fg)" stroke-width="1.8" fill="none"/>

          <rect x="180" y="56" width="154" height="132" rx="8" fill="var(--card-alt)" stroke="#d97706" stroke-width="1.6"/>
          <text x="257" y="76" font-size="10.2" font-weight="900" fill="#d97706" text-anchor="middle">Thế hệ F₂ (Chọn lọc)</text>
          <text x="257" y="98" font-size="9.5" font-weight="750" fill="var(--fg)" text-anchor="middle">Gốc: 1/4 AA : 2/4 Aa : 1/4 aa</text>
          <line x1="196" y1="112" x2="318" y2="112" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 2"/>
          <text x="257" y="130" font-size="9.4" font-weight="800" fill="#dc2626" text-anchor="middle">✕ Nhổ bỏ sạch 1/4 aa</text>
          <rect x="192" y="142" width="130" height="34" rx="6" fill="rgba(5,150,105,0.14)" stroke="#059669"/>
          <text x="257" y="163" font-size="9.8" font-weight="900" fill="#059669" text-anchor="middle">${st >= 2 ? 'Giữ: 1/3 AA : 2/3 Aa' : 'Chuẩn hóa nhóm Cao'}</text>

          <path d="M338,120 L370,120 M364,115 L370,120 L364,125" stroke="var(--fg)" stroke-width="1.8" fill="none"/>

          <rect x="374" y="64" width="118" height="116" rx="8" fill="${st === 4 ? 'rgba(16,185,129,0.16)' : 'var(--card-alt)'}" stroke="${st === 4 ? '#10b981' : '#7c3aed'}" stroke-width="${st === 4 ? '2.4' : '1.6'}"/>
          <text x="433" y="86" font-size="10.2" font-weight="900" fill="${st === 4 ? '#059669' : '#7c3aed'}" text-anchor="middle">Thế hệ F₃</text>
          <text x="433" y="110" font-size="9.4" font-weight="750" fill="var(--fg)" text-anchor="middle">${st >= 3 ? '2/3 Aa × (1/4 aa)' : 'Tự thụ phấn F₂'}</text>
          <text x="433" y="138" font-size="11.5" font-weight="900" fill="${st === 4 ? '#059669' : 'var(--fg)'}" text-anchor="middle">${st === 4 ? 'aa = 1/6 ★' : (gen === 3 && st >= 3 ? '2/3 × 1/4' : 'Đang ủ hạt...')}</text>
          <text x="433" y="164" font-size="9.1" font-weight="700" fill="var(--muted)" text-anchor="middle">${st === 4 ? 'Cao = 5/6' : 'Tự thụ nghiêm ngặt'}</text>

          <text x="260" y="218" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">${st >= 2 ? 'Bước bản lề: Bỏ 1/4 aa thì mẫu số còn 3/4 ⇒ Tỉ lệ Aa trong nhóm giữ lại là (2/4) ÷ (3/4) = 2/3!' : 'Alen lặn a vẫn ẩn trong các cây thân cao dị hợp Aa ở F₂'}</text>

          ${svgStageBanner(st, [
            'Bước 0: Theo dõi quy trình chọn lọc giống tự thụ phấn từ F₁ qua F₂ sang F₃',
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
      min: 4, max: 16, step: 2, initVal: 8,
      formatVal: (h) => `${h}h sáng / ${24 - h}h tối`,
      stagePreset: (st) => st === 0 ? { val: 8 } : { val: 10 },
      render: (st, hLight) => {
        const hDark = 24 - hLight;
        const vLight = hLight * 18;
        const vDark = hDark * 6;
        const poreOpen = Math.max(4, Math.round((hLight / 16) * 18));

        const splitX = 278 + Math.round((hLight / 24) * 206);
        const svg = `
          ${svgTopBar('Khí Khổng & Cán Cân Khí O₂ Cành Rong Hydrilla (25 °C)', 'P(thực) = +18 | R = 6 mL/h')}
          <rect x="16" y="40" width="228" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="130" y="58" font-size="10" font-weight="800" fill="#059669" text-anchor="middle">Tế bào hạt đậu khí khổng</text>
          <path d="M130,80 C84,80 80,176 130,176 C114,154 114,102 130,80 Z" fill="rgba(16,185,129,0.28)" stroke="#059669" stroke-width="2.4"/>
          <path d="M130,80 C176,80 180,176 130,176 C146,154 146,102 130,80 Z" fill="rgba(16,185,129,0.28)" stroke="#059669" stroke-width="2.4"/>
          <ellipse cx="130" cy="128" rx="${poreOpen}" ry="28" fill="var(--canvas-bg)" stroke="#0284c7" stroke-width="1.6"/>
          <circle cx="104" cy="112" r="4" fill="#059669"/><circle cx="102" cy="142" r="4" fill="#059669"/>
          <circle cx="156" cy="112" r="4" fill="#059669"/><circle cx="158" cy="142" r="4" fill="#059669"/>
          <text x="130" y="132" font-size="9.2" font-weight="900" fill="#0284c7" text-anchor="middle">O₂↑</text>
          <text x="130" y="200" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">P(tổng) = P(thực) + R = 24 mL/h</text>
          <text x="130" y="218" font-size="9.2" font-weight="700" fill="var(--muted)" text-anchor="middle">Lục lạp nhả O₂ • Ti thể hút O₂</text>

          <rect x="254" y="40" width="252" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="380" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Đồ thị tích lũy O₂ qua 24 giờ</text>
          <line x1="278" y1="142" x2="488" y2="142" stroke="var(--fg)" stroke-width="1.3"/>
          <line x1="278" y1="74" x2="278" y2="202" stroke="var(--muted)" stroke-width="1.2"/>

          <rect x="278" y="84" width="${splitX - 278}" height="58" fill="rgba(16,185,129,0.22)" stroke="#059669" stroke-width="1.5"/>
          <text x="${((278 + splitX) / 2).toFixed(1)}" y="116" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">+18 mL/h</text>

          <rect x="${splitX}" y="142" width="${484 - splitX}" height="32" fill="rgba(220,38,38,0.18)" stroke="#dc2626" stroke-width="1.5"/>
          <text x="${((splitX + 484) / 2).toFixed(1)}" y="162" font-size="9.4" font-weight="800" fill="#dc2626" text-anchor="middle">−6 mL/h</text>

          ${st >= 2 ? `<text x="334" y="77" font-size="9.3" font-weight="800" fill="#059669" text-anchor="middle">Sáng: +${vLight} mL</text>` : ''}
          ${st >= 3 ? `<text x="430" y="190" font-size="9.3" font-weight="800" fill="#dc2626" text-anchor="middle">Tối: −${vDark} mL</text>` : ''}
          ${st === 4 ? `<rect x="284" y="198" width="196" height="26" rx="6" fill="#10b981"/><text x="382" y="215" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">Tích lũy 24h = +96 mL O₂ ★</text>` : `<text x="380" y="216" font-size="9.5" font-weight="750" fill="var(--muted)" text-anchor="middle">Trục thời gian: ${hLight}h chiếu sáng + ${hDark}h tối</text>`}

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

  /* Variant 104-2: Vaseline Leaf Transpiration Experiment */
  window.VARIANT_STAGE_CAPTIONS['104-2'] = {
    title: 'Thí Nghiệm Bôi Vaseline Hai Mặt Lá & Tách Dòng Thoát Hơi Nước Khí Khổng vs. Cutin',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chuyển chế độ bôi vaseline hoặc kéo thời gian khảo sát để quan sát hơi nước thoát qua mặt trên (chỉ cutin) và mặt dưới (cutin + khí khổng).',
      '👣 <b>Bước 1/4:</b> Lá 2 bôi kín mặt dưới nên chỉ thoát hơi nước qua lớp cutin mặt trên: mất <code>0,08 g = 80 mg</code> sau <code>2 giờ</code>.',
      '🔎 <b>Bước 2/4:</b> Lá 1 bôi kín mặt trên nên thoát hơi nước qua toàn bộ mặt dưới (gồm cả khí khổng lẫn cutin mặt dưới): mất <code>0,72 g = 720 mg</code>.',
      '📐 <b>Bước 3/4:</b> Trừ phần thoát qua lớp cutin mặt dưới (<code>80 mg</code>) được lượng nước thoát riêng qua khí khổng: <code>720 − 80 = 640 mg</code>.',
      '🎯 <b>Bước 4/4:</b> Chuẩn hóa trên diện tích <code>20 cm²</code> và <code>2 giờ</code>: <code>640 ÷ (20 × 2) =</code> <b>16 mg/(cm²·giờ)</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['104-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Thiết diện ngang của lá cây và thí nghiệm bôi vaseline đo thoát hơi nước',
      modes: ['Lá đối chứng (0 bôi)', 'Lá 1 (Bôi mặt trên)', 'Lá 2 (Bôi mặt dưới)'],
      initMode: 1,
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

        const svg = `
          ${svgTopBar('Giải Phẫu Thiết Diện Lá & Lớp Bôi Kín Vaseline', 'Diện tích 1 mặt S = 20 cm²')}
          <rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="134" y="57" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Cắt ngang phiến lá (0 khí khổng trên)</text>

          ${topBlocked ? `<rect x="36" y="76" width="196" height="10" rx="3" fill="#d97706"/><text x="134" y="72" font-size="9" font-weight="800" fill="#d97706" text-anchor="middle">Lớp Vaseline khóa kín mặt trên</text>` : `<path d="M84,82 L84,66 M184,82 L184,66" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="2 2"/><text x="134" y="72" font-size="9" font-weight="750" fill="#0284c7" text-anchor="middle">Cutin trên thoát nhẹ (${topLoss} mg)</text>`}

          <rect x="36" y="86" width="196" height="14" fill="rgba(5,150,105,0.28)" stroke="#059669"/>
          <rect x="36" y="100" width="196" height="44" fill="rgba(16,185,129,0.14)" stroke="#059669"/>
          <text x="134" y="126" font-size="9.5" font-weight="800" fill="#059669" text-anchor="middle">Mô giậu &amp; Mô xốp dẫn hơi nước</text>
          <rect x="36" y="144" width="52" height="14" fill="rgba(5,150,105,0.28)" stroke="#059669"/>
          <rect x="104" y="144" width="60" height="14" fill="rgba(5,150,105,0.28)" stroke="#059669"/>
          <rect x="180" y="144" width="52" height="14" fill="rgba(5,150,105,0.28)" stroke="#059669"/>

          ${botBlocked ? `<rect x="36" y="158" width="196" height="10" rx="3" fill="#d97706"/><text x="134" y="184" font-size="9" font-weight="800" fill="#d97706" text-anchor="middle">Lớp Vaseline khóa kín mặt dưới</text>` : `<path d="M96,156 L96,186 M172,156 L172,186" stroke="#0284c7" stroke-width="2.5"/><text x="134" y="202" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">Khí khổng + Cutin dưới (${botLoss} mg)</text>`}

          <rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="384" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Bóc tách hai con đường (t = 2 giờ)</text>
          <rect x="278" y="70" width="212" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="384" y="90" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'Lá 2 (chỉ Cutin trên): 0,08 g = 80 mg' : 'Tổng nước hao hụt mẫu này: ' + totLoss + ' mg'}</text>

          ${st >= 2 ? `<rect x="278" y="109" width="212" height="32" rx="6" fill="var(--card-alt)" stroke="#059669"/><text x="384" y="129" font-size="9.5" font-weight="800" fill="#059669" text-anchor="middle">Lá 1 (Mặt dưới): 0,72 g = 720 mg</text>` : ''}
          ${st >= 3 ? `<rect x="278" y="148" width="212" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="384" y="168" font-size="9.5" font-weight="800" fill="#d97706" text-anchor="middle">Riêng khí khổng: 720 − 80 = 640 mg</text>` : ''}
          ${st === 4 ? `<rect x="278" y="188" width="212" height="34" rx="7" fill="#10b981"/><text x="384" y="209" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">640 ÷ (20×2) = 16 mg/(cm²·giờ) ★</text>` : ''}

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
      aria: 'Mô phỏng buồng quang hợp cố định CO2 thành đường glucozơ C6H12O6',
      sliderLabel: 'Thời gian chiếu sáng nhà kính t (giờ):',
      min: 2, max: 12, step: 2, initVal: 6,
      formatVal: (t) => `t = ${t} giờ`,
      stagePreset: (st) => st === 0 ? { val: 6 } : { val: 10 },
      render: (st, tHr) => {
        const mCO2 = 2.64 * tHr;
        const nCO2 = mCO2 / 44;
        const mGlu = (nCO2 / 6) * 180;

        const svg = `
          ${svgTopBar('Chu Trình Calvin Lục Lạp: 6 CO₂ (44) → 1 C₆H₁₂O₆ (180)', 'Hấp thụ 2,64 g CO₂/h')}
          <rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <ellipse cx="132" cy="132" rx="92" ry="58" fill="rgba(16,185,129,0.16)" stroke="#059669" stroke-width="2.6"/>
          <circle cx="132" cy="132" r="32" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="4 2"/>
          <text x="132" y="128" font-size="9.8" font-weight="900" fill="#059669" text-anchor="middle">Chu trình</text>
          <text x="132" y="142" font-size="9.8" font-weight="900" fill="#059669" text-anchor="middle">Calvin (6C)</text>
          <text x="48" y="64" font-size="9.6" font-weight="800" fill="#0284c7">6 CO₂ vào</text>
          <path d="M74,69 L104,96" stroke="#0284c7" stroke-width="2"/>
          <text x="150" y="216" font-size="9.6" font-weight="800" fill="#d97706">1 C₆H₁₂O₆ ra</text>
          <path d="M154,164 L176,198" stroke="#d97706" stroke-width="2"/>

          <rect x="258" y="40" width="248" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="382" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Bảo toàn nguyên tố Cacbon (10 giờ)</text>
          <rect x="274" y="70" width="216" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="382" y="90" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'm(CO₂) = 2,64 × 10 = 26,4 g' : `Sau ${tHr}h: hấp thụ ${mCO2.toFixed(2)} g CO₂`}</text>

          ${st >= 2 ? `<rect x="274" y="109" width="216" height="32" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="382" y="129" font-size="9.5" font-weight="800" fill="#7c3aed" text-anchor="middle">n(CO₂) = 26,4 ÷ 44 = 0,60 mol</text>` : ''}
          ${st >= 3 ? `<rect x="274" y="148" width="216" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="382" y="168" font-size="9.5" font-weight="800" fill="#d97706" text-anchor="middle">n(C₆H₁₂O₆) = 0,60 ÷ 6 = 0,10 mol</text>` : ''}
          ${st === 4 ? `<rect x="274" y="188" width="216" height="34" rx="7" fill="#10b981"/><text x="382" y="209" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">m(C₆H₁₂O₆) = 0,10 × 180 = 18 g ★</text>` : ''}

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
        const lampX = 56 + Math.round(((dCm - 15) / 40) * 145);

        const curvePts = [];
        const gx = (d) => 282 + ((d - 15) / 40) * 198;
        const gy = (pn) => 176 - (pn / 32) * 86;
        for (let d = 16; d <= 55; d += 2) {
          const pn = 8000 / (d * d) - 5;
          curvePts.push(`${gx(d).toFixed(1)},${gy(pn).toFixed(1)}`);
        }

        const svg = `
          ${svgTopBar('Bình Rong Elodea & Nguồn Sáng Điểm (I = k / d²)', 'Hô hấp R = 5 đv/phút')}
          <rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <rect x="30" y="76" width="26" height="96" rx="6" fill="rgba(2,132,199,0.18)" stroke="#0284c7" stroke-width="1.8"/>
          <path d="M43,164 C38,140 48,118 43,92" stroke="#059669" stroke-width="3" fill="none"/>
          <circle cx="${lampX}" cy="124" r="13" fill="#f59e0b" stroke="#d97706" stroke-width="2"/>
          <text x="${lampX}" y="128" font-size="9" font-weight="900" fill="#ffffff" text-anchor="middle">LED</text>
          <line x1="56" y1="124" x2="${lampX - 14}" y2="124" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 3"/>
          <text x="132" y="198" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Khoảng cách d = ${dCm} cm</text>
          <text x="132" y="218" font-size="9.3" font-weight="750" fill="${pNet >= 0 ? '#059669' : '#dc2626'}" text-anchor="middle">P(tổng) = ${pGross.toFixed(1)} | P(thực) = ${pNet >= 0 ? '+' : ''}${pNet.toFixed(1)}</text>

          <rect x="258" y="40" width="248" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="382" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Đường cong P(thực) = 8000/d² − 5</text>
          <line x1="282" y1="74" x2="282" y2="204" stroke="var(--muted)" stroke-width="1.2"/>
          <line x1="278" y1="176" x2="488" y2="176" stroke="var(--fg)" stroke-width="1.3"/>
          <text x="275" y="179" font-size="8.9" font-weight="700" fill="var(--muted)" text-anchor="end">0</text>
          <polyline points="${curvePts.join(' ')}" fill="none" stroke="#0284c7" stroke-width="2.3"/>
          <circle cx="${gx(dCm).toFixed(1)}" cy="${gy(pNet).toFixed(1)}" r="4.8" fill="#7c3aed" stroke="#ffffff" stroke-width="1.3"/>

          ${st >= 1 ? `<circle cx="${gx(20).toFixed(1)}" cy="${gy(15).toFixed(1)}" r="4.5" fill="#0284c7"/><text x="${(gx(20) + 8).toFixed(1)}" y="${(gy(15) + 4).toFixed(1)}" font-size="9.1" font-weight="800" fill="#0284c7">d₁=20 (P tổng=20)</text>` : ''}
          ${st >= 3 ? `<text x="392" y="114" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">(d₀ ÷ 20)² = 20 ÷ 5 = 4</text>` : ''}
          ${st === 4 ? `<circle cx="${gx(40).toFixed(1)}" cy="176" r="6" fill="#10b981" stroke="#ffffff" stroke-width="1.6"/><rect x="334" y="196" width="136" height="24" rx="6" fill="#10b981"/><text x="402" y="212" font-size="10" font-weight="900" fill="#ffffff" text-anchor="middle">Điểm bù d₀ = 40 cm ★</text>` : `<text x="384" y="218" font-size="9.2" font-weight="750" fill="var(--muted)" text-anchor="middle">Khoảng cách đèn d (15 cm → 55 cm)</text>`}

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
      min: 0.05, max: 0.75, step: 0.05, initVal: 0.25,
      formatVal: (t) => `t = ${t.toFixed(2)} s / 0,80 s`,
      stagePreset: (st) => st === 1 ? { val: 0.05 } : (st === 2 ? { val: 0.25 } : (st >= 3 ? { val: 0.60 } : { val: 0.20 })),
      render: (st, tSec) => {
        const phase = tSec <= 0.10 ? 1 : (tSec <= 0.40 ? 2 : 3);
        const phaseName = phase === 1 ? 'Pha 1: Nhĩ co (0,1 s) • Thất DÃN' : (phase === 2 ? 'Pha 2: Thất co (0,3 s) • Nhĩ dãn' : 'Pha 3: Dãn chung (0,4 s)');
        const ang = (tSec / 0.80) * 2 * Math.PI - Math.PI / 2;
        const px = (128 + 56 * Math.cos(ang)).toFixed(1);
        const py = (134 + 56 * Math.sin(ang)).toFixed(1);

        const svg = `
          ${svgTopBar('Chu Kỳ Tim Chuẩn (75 nhịp/phút ⇒ T = 0,8 s)', phaseName)}
          <rect x="16" y="40" width="224" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="128" y="58" font-size="10" font-weight="800" fill="var(--fg)" text-anchor="middle">Vòng 3 pha (0,1s + 0,3s + 0,4s)</text>
          <circle cx="128" cy="134" r="56" fill="none" stroke="var(--border)" stroke-width="14"/>
          <path d="M128,78 A56,56 0 0,1 167.6,94.4" fill="none" stroke="#0284c7" stroke-width="14"/>
          <path d="M167.6,94.4 A56,56 0 0,1 128,190" fill="none" stroke="#dc2626" stroke-width="14"/>
          <path d="M128,190 A56,56 0 1,1 128,78" fill="none" stroke="#10b981" stroke-width="14"/>
          <circle cx="${px}" cy="${py}" r="6" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
          <text x="128" y="131" font-size="10" font-weight="900" fill="var(--fg)" text-anchor="middle">T = 0,8 s</text>
          <text x="128" y="146" font-size="9.2" font-weight="800" fill="${phase === 2 ? '#dc2626' : '#059669'}" text-anchor="middle">${phase === 2 ? 'Thất đang CO' : 'Thất đang NGHỈ'}</text>
          <text x="128" y="218" font-size="9.1" font-weight="750" fill="var(--muted)" text-anchor="middle">Lam: Nhĩ co • Đỏ: Thất co • Lục: Dãn chung</text>

          <rect x="250" y="40" width="256" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="378" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Băng trạng thái Tâm thất (0 → 0,8 s)</text>

          <rect x="270" y="78" width="27" height="32" rx="4" fill="rgba(16,185,129,0.22)" stroke="#059669" stroke-width="1.5"/>
          <rect x="299" y="78" width="81" height="32" rx="4" fill="rgba(220,38,38,0.22)" stroke="#dc2626" stroke-width="1.5"/>
          <rect x="382" y="78" width="108" height="32" rx="4" fill="rgba(16,185,129,0.22)" stroke="#059669" stroke-width="1.5"/>
          <text x="283.5" y="98" font-size="8.9" font-weight="800" fill="#059669" text-anchor="middle">0,1</text>
          <text x="339.5" y="98" font-size="9.4" font-weight="800" fill="#dc2626" text-anchor="middle">Co 0,3 s</text>
          <text x="436" y="98" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">Dãn 0,4 s</text>

          ${st >= 1 ? `<text x="378" y="130" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Khi nhĩ co (0,1 s), tâm thất vẫn đang DÃN!</text>` : `<text x="378" y="130" font-size="9.3" font-weight="700" fill="var(--muted)" text-anchor="middle">Kéo kim đồng hồ để kiểm tra từng pha</text>`}
          ${st >= 3 ? `<rect x="270" y="144" width="220" height="32" rx="6" fill="rgba(5,150,105,0.12)" stroke="#059669"/><text x="380" y="164" font-size="9.6" font-weight="800" fill="#059669" text-anchor="middle">Thất nghỉ = 0,1 + 0,4 = 0,5 s / 0,8 s (5/8)</text>` : ''}
          ${st === 4 ? `<rect x="270" y="186" width="220" height="34" rx="7" fill="#10b981"/><text x="380" y="207" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">Trong 24h: (5/8) × 24 = 15 giờ ★</text>` : ''}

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

  /* Variant 105-2: Cardiac Output Q = f * (EDV - ESV) */
  window.VARIANT_STAGE_CAPTIONS['105-2'] = {
    title: 'Siêu Âm Buồng Tâm Thất Trái (EDV – ESV) & Đồng Hồ Lưu Lượng Tim Q = f × Vs',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt nhịp tim <code>f</code> từ lúc nghỉ lên mức chạy bền để quan sát lưu lượng máu bơm ra động mạch chủ.',
      '👣 <b>Bước 1/4:</b> Cuối tâm trương buồng thất trái chứa <code>EDV = 140 mL</code>; cuối tâm thu còn sót lại <code>ESV = 50 mL</code>.',
      '🔎 <b>Bước 2/4:</b> Thể tích máu thực sự bơm ra trong mỗi nhịp (thể tích tâm thu) là <code>V<sub>s</sub> = EDV − ESV = 140 − 50 = 90 mL</code>.',
      '📐 <b>Bước 3/4:</b> Nhân với tần số tim của vận động viên <code>f = 150 nhịp/phút</code>: <code>Q = 150 × 90 = 13 500 mL/phút</code>.',
      '🎯 <b>Bước 4/4:</b> Đổi sang đơn vị lít/phút (<code>÷ 1000</code>) chốt lưu lượng tim <b>Q = 13,5 L/phút</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['105-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô phỏng thể tích tâm thu EDV trừ ESV và lưu lượng tim Q',
      sliderLabel: 'Tần số nhịp tim vận động viên f (nhịp/phút):',
      min: 70, max: 170, step: 10, initVal: 100,
      formatVal: (f) => `f = ${f} nhịp/phút`,
      stagePreset: (st) => st <= 1 ? { val: 100 } : (st === 4 ? { val: 150 } : { val: 130 }),
      render: (st, fHr) => {
        const vs = 90;
        const qL = (fHr * vs) / 1000;

        const svg = `
          ${svgTopBar('Buồng Tâm Thất Trái: EDV (140 mL) → ESV (50 mL)', 'Q = f × (EDV − ESV)')}
          <rect x="16" y="40" width="234" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="133" y="58" font-size="10" font-weight="800" fill="var(--fg)" text-anchor="middle">Mức máu trong Tâm thất trái</text>

          <rect x="44" y="74" width="68" height="120" rx="10" fill="var(--card-alt)" stroke="#0284c7" stroke-width="2"/>
          <rect x="46" y="88" width="64" height="104" rx="8" fill="rgba(220,38,38,0.28)"/>
          <text x="78" y="142" font-size="9.6" font-weight="900" fill="#dc2626" text-anchor="middle">EDV</text>
          <text x="78" y="156" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">140 mL</text>
          <text x="78" y="212" font-size="9.1" font-weight="750" fill="var(--muted)" text-anchor="middle">Cuối tâm trương</text>

          <path d="M118,134 L148,134 M142,129 L148,134 L142,139" stroke="#059669" stroke-width="2.2" fill="none"/>

          <rect x="154" y="74" width="68" height="120" rx="10" fill="var(--card-alt)" stroke="#dc2626" stroke-width="2"/>
          <rect x="156" y="154" width="64" height="38" rx="7" fill="rgba(220,38,38,0.28)"/>
          <rect x="156" y="88" width="64" height="64" rx="7" fill="rgba(16,185,129,0.18)" stroke="#059669" stroke-dasharray="3 2"/>
          <text x="188" y="123" font-size="9.3" font-weight="900" fill="#059669" text-anchor="middle">${st >= 2 ? 'Vs = 90 mL' : 'Bơm ra Vs'}</text>
          <text x="188" y="177" font-size="9.2" font-weight="800" fill="#dc2626" text-anchor="middle">ESV 50</text>
          <text x="188" y="212" font-size="9.1" font-weight="750" fill="var(--muted)" text-anchor="middle">Cuối tâm thu</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Lưu lượng tim Q theo nhịp tim f</text>
          <rect x="276" y="72" width="214" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="383" y="92" font-size="9.6" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 2 ? 'Vs = 140 − 50 = 90 mL / nhịp' : 'Đang chạy ở nhịp f = ' + fHr + ' nhịp/phút'}</text>

          ${st >= 3 ? `<rect x="276" y="112" width="214" height="34" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="383" y="133" font-size="9.6" font-weight="800" fill="#d97706" text-anchor="middle">Q = 150 × 90 = 13 500 mL/phút</text>` : `<rect x="276" y="112" width="214" height="34" rx="6" fill="var(--card-alt)" stroke="var(--border)"/><text x="383" y="133" font-size="9.6" font-weight="750" fill="var(--fg)" text-anchor="middle">${st < 2 ? 'Mỗi nhịp giữ lại ESV = 50 mL máu cặn' : `Với f=${fHr} → Q = ${qL.toFixed(1)} L/phút`}</text>`}

          ${st === 4 ? `<rect x="276" y="160" width="214" height="36" rx="7" fill="#10b981"/><text x="383" y="183" font-size="10.6" font-weight="900" fill="#ffffff" text-anchor="middle">Q = 13,5 L/phút ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Thay đổi tần số tim f để quan sát công suất bơm máu của tâm thất trái',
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

  /* Variant 105-3: Alveolar Ventilation & Anatomical Dead Space */
  window.VARIANT_STAGE_CAPTIONS['105-3'] = {
    title: 'Thông Khí Phế Nang Hữu Hiệu & Khoảng Chết Giải Phẫu Đường Dẫn Khí (150 mL)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt thể tích khí lưu thông mỗi nhịp thở <code>V<sub>T</sub></code> để xem phần khí kẹt ở ống dẫn khí và phần vào tới phế nang.',
      '👣 <b>Bước 1/4:</b> Mỗi lần hít vào <code>V<sub>T</sub> = 500 mL</code>, luôn có <code>V<sub>D</sub> = 150 mL</code> nằm lại ở mũi – khí quản – phế quản (khoảng chết).',
      '🔎 <b>Bước 2/4:</b> Thể tích không khí tươi thực sự vào tới phế nang trong <b>mỗi nhịp thở</b> là <code>500 − 150 = 350 mL</code>.',
      '📐 <b>Bước 3/4:</b> Với tần số hô hấp <code>16 nhịp/phút</code>, tổng khí tươi vào phế nang mỗi phút là <code>16 × 350 = 5600 mL/phút</code>.',
      '🎯 <b>Bước 4/4:</b> Đổi sang lít/phút chốt lưu lượng thông khí phế nang hữu hiệu bằng <b>5,6 L/phút</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['105-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô hình khoảng chết giải phẫu đường hô hấp và thông khí phế nang',
      sliderLabel: 'Thể tích khí lưu thông mỗi nhịp V<sub>T</sub> (mL):',
      min: 250, max: 650, step: 50, initVal: 400,
      formatVal: (vt) => `V<sub>T</sub> = ${vt} mL (f = 16 nhịp/phút)`,
      stagePreset: (st) => st === 0 ? { val: 400 } : { val: 500 },
      render: (st, vt) => {
        const vd = 150;
        const vaPer = vt - vd;
        const vaMin = (16 * vaPer) / 1000;
        const alvR = Math.round(34 + (vaPer / 500) * 26);

        const svg = `
          ${svgTopBar('Đường Dẫn Khí (Khoảng Chết 150 mL) & Túi Phế Nang', 'f(hh) = 16 nhịp/phút')}
          <rect x="16" y="40" width="230" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <rect x="116" y="54" width="28" height="68" rx="6" fill="rgba(217,119,6,0.22)" stroke="#d97706" stroke-width="2"/>
          <text x="130" y="92" font-size="9" font-weight="900" fill="#d97706" text-anchor="middle">150</text>
          <text x="196" y="88" font-size="9.1" font-weight="800" fill="#d97706" text-anchor="middle">Khoảng chết V(D)</text>
          <circle cx="130" cy="164" r="${alvR}" fill="rgba(2,132,199,0.18)" stroke="#0284c7" stroke-width="2.4"/>
          <text x="130" y="161" font-size="9.8" font-weight="900" fill="#0284c7" text-anchor="middle">Phế nang</text>
          <text x="130" y="176" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">+${vaPer} mL tươi</text>

          <rect x="256" y="40" width="250" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="381" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Phân tích thông khí trong 1 phút</text>
          <rect x="272" y="70" width="218" height="32" rx="6" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="381" y="90" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">${st >= 1 ? 'V(T) = 500 mL  |  Khoảng chết V(D) = 150 mL' : `Mỗi nhịp hít V(T) = ${vt} mL, kẹt V(D) = 150 mL`}</text>

          ${st >= 2 ? `<rect x="272" y="109" width="218" height="32" rx="6" fill="rgba(2,132,199,0.11)" stroke="#0284c7"/><text x="381" y="129" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">Khí tươi / nhịp = 500 − 150 = 350 mL</text>` : ''}
          ${st >= 3 ? `<rect x="272" y="148" width="218" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="381" y="168" font-size="9.5" font-weight="800" fill="#d97706" text-anchor="middle">16 nhịp/phút × 350 mL = 5600 mL/phút</text>` : ''}
          ${st === 4 ? `<rect x="272" y="188" width="218" height="34" rx="7" fill="#10b981"/><text x="381" y="209" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">Thông khí phế nang = 5,6 L/phút ★</text>` : ''}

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
      stagePreset: (st) => st === 0 ? { val: 4.0 } : (st === 4 ? { val: 5.0 } : { val: 4.5 }),
      render: (st, qTry) => {
        const o2Picked = qTry * 50;
        const svg = `
          ${svgTopBar('Nguyên Lý Fick Tại Mao Mạch Phế Nang', 'Hấp thụ chuẩn V̇(O₂) = 250 mL/phút')}
          <rect x="16" y="40" width="242" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <circle cx="137" cy="96" r="34" fill="rgba(2,132,199,0.14)" stroke="#0284c7" stroke-width="2"/>
          <text x="137" y="92" font-size="9.6" font-weight="800" fill="#0284c7" text-anchor="middle">Phế nang</text>
          <text x="137" y="107" font-size="9.2" font-weight="800" fill="#059669" text-anchor="middle">+250 mL O₂/p</text>
          <path d="M137,131 L137,153 M132,147 L137,153 L142,147" stroke="#059669" stroke-width="2.2" fill="none"/>

          <rect x="28" y="156" width="218" height="32" rx="12" fill="var(--card-alt)" stroke="var(--border-bright)" stroke-width="1.6"/>
          <text x="72" y="176" font-size="9.2" font-weight="800" fill="#7c3aed" text-anchor="middle">Cv = 150 mL/L</text>
          <path d="M118,172 L154,172 M148,168 L154,172 L148,176" stroke="var(--fg)" stroke-width="1.8" fill="none"/>
          <text x="200" y="176" font-size="9.2" font-weight="800" fill="#dc2626" text-anchor="middle">Ca = 200 mL/L</text>
          <text x="137" y="214" font-size="9.4" font-weight="750" fill="var(--muted)" text-anchor="middle">Dòng máu Q chảy từ ĐM phổi → TM phổi</text>

          <rect x="268" y="40" width="238" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="387" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Cân bằng dòng O₂ theo Fick</text>
          <rect x="282" y="72" width="210" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="387" y="92" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 2 ? 'ΔC = 200 − 150 = 50 mL O₂ / 1 L máu' : `Thử Q=${qTry.toFixed(1)} L/p → nhận ${o2Picked.toFixed(0)} mL O₂/p`}</text>

          ${st >= 3 ? `<rect x="282" y="114" width="210" height="34" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="387" y="135" font-size="9.6" font-weight="800" fill="#d97706" text-anchor="middle">Q = V̇(O₂) ÷ ΔC = 250 ÷ 50</text>` : ''}
          ${st === 4 ? `<rect x="282" y="162" width="210" height="36" rx="7" fill="#10b981"/><text x="387" y="185" font-size="10.6" font-weight="900" fill="#ffffff" text-anchor="middle">Lưu lượng tim Q = 5 L/phút ★</text>` : ''}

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
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt hệ số khuếch đại <code>k</code> qua mỗi mắt xích để thấy độc tố <code>CH₃Hg⁺</code> cô đặc ngược chiều tháp sinh khối.',
    '👣 <b>Bước 1/4:</b> Xác định <code>4</code> bậc dinh dưỡng: TV phù du (<code>0,004 ppm</code>) → ĐV phù du → Cá trích nhỏ → Chim bói cá.',
    '🔎 <b>Bước 2/4:</b> Chuỗi gồm <code>4</code> bậc dinh dưỡng chỉ có <code>4 − 1 = 3</code> bước truyền khuếch đại (tránh bẫy mũ 4!).',
    '📐 <b>Bước 3/4:</b> Với <code>k = 15</code>: ĐV phù du = <code>0,06 ppm</code> → Cá trích nhỏ = <code>0,90 ppm</code> → nhân tiếp <code>15</code> lên Chim bói cá.',
    '🎯 <b>Bước 4/4:</b> Nồng độ metyl thủy ngân trong mô Chim bói cá đạt <code>0,004 × 15³ =</code> <b>13,5 ppm</b>!'
  ];

  window.VIZ_REGISTRY['bio_106_foodweb'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Tháp khuếch đại sinh học độc tố metyl thủy ngân qua chuỗi thức ăn 4 bậc',
      sliderLabel: 'Hệ số khuếch đại độc tố mỗi bậc k:',
      min: 5, max: 20, step: 5, initVal: 10,
      formatVal: (k) => `k = ${k} lần / bậc`,
      stagePreset: (st) => st === 0 ? { val: 10 } : { val: 15 },
      render: (st, kVal) => {
        const c1 = 0.004;
        const c2 = c1 * kVal;
        const c3 = c2 * kVal;
        const c4 = c3 * kVal;
        const tiers = [
          { y: 184, w: 204, lbl: 'Bậc 1: TV phù du', val: '0,004 ppm', col: '#059669' },
          { y: 144, w: 156, lbl: 'Bậc 2: ĐV phù du', val: c2.toFixed(3) + ' ppm', col: '#0284c7' },
          { y: 104, w: 112, lbl: 'Bậc 3: Cá trích', val: c3.toFixed(2) + ' ppm', col: '#d97706' },
          { y: 64, w: 74, lbl: 'Bậc 4: Bói cá', val: st === 4 ? '13,5 ppm ★' : (st === 0 && kVal === 15 ? 'Đỉnh chuỗi' : c4.toFixed(1) + ' ppm'), col: st === 4 ? '#10b981' : '#dc2626' }
        ];

        const pyrHtml = tiers.map(t => {
          const x = 132 - Math.round(t.w / 2);
          return `
            <rect x="${x}" y="${t.y}" width="${t.w}" height="32" rx="6" fill="var(--card-alt)" stroke="${t.col}" stroke-width="2"/>
            <text x="132" y="${t.y + 20}" font-size="9.3" font-weight="800" fill="${t.col}" text-anchor="middle">${t.lbl}</text>
          `;
        }).join('');

        const svg = `
          ${svgTopBar('Khuếch Đại Sinh Học Metyl Thủy Ngân (CH₃Hg⁺)', 'C₁ = 0,004 ppm')}
          <rect x="16" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="132" y="56" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Tháp sinh khối giảm • Độc tố tăng</text>
          ${pyrHtml}
          <text x="132" y="229" font-size="9.1" font-weight="750" fill="var(--muted)" text-anchor="middle">4 bậc dinh dưỡng ⇒ có 3 mũi tên truyền</text>

          <rect x="258" y="40" width="248" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="382" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Nồng độ CH₃Hg⁺ tích lũy từng bậc</text>
          <rect x="274" y="68" width="216" height="28" rx="5" fill="var(--card-alt)" stroke="#059669"/>
          <text x="382" y="86" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">Bậc 1 (TV phù du): C₁ = 0,004 ppm</text>

          <rect x="274" y="102" width="216" height="28" rx="5" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="382" y="120" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 2 ? `Bước 1 (×${kVal}): C₂ = ${c2.toFixed(2)} ppm` : `ĐV phù du nhân hệ số k = ${kVal}`}</text>

          <rect x="274" y="136" width="216" height="28" rx="5" fill="var(--card-alt)" stroke="#d97706"/>
          <text x="382" y="154" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">${st >= 3 ? `Bước 2 (×${kVal}): C₃ = ${c3.toFixed(2)} ppm` : 'Cá trích nhỏ tích lũy độc tố bậc 3'}</text>

          <rect x="274" y="172" width="216" height="36" rx="7" fill="${st === 4 ? '#10b981' : 'var(--card-alt)'}" stroke="${st === 4 ? '#10b981' : '#dc2626'}" stroke-width="1.8"/>
          <text x="382" y="194" font-size="10.2" font-weight="900" fill="${st === 4 ? '#ffffff' : '#dc2626'}" text-anchor="middle">${st === 4 ? 'Chim bói cá C₄ = 13,5 ppm ★' : (st >= 3 ? 'Bước 3: C₄ = 0,004 × 15³' : `Với k=${kVal}: C₄ = 0,004 × ${kVal}³`)}</text>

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
      cs: { x: 274, y: 104, lbl: 'Chim sẻ' },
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
      sliderLabel: 'Soi từng đường truyền thức ăn mẫu:',
      min: 1, max: 6, step: 1, initVal: 1,
      formatVal: (idx) => 'Đường mẫu #' + idx,
      stagePreset: (st) => ({ val: Math.min(6, st + 1) }),
      render: (st, cIdx) => {
        const activeChain = chains[(cIdx - 1) % chains.length];
        const isEdgeActive = (u, v) => {
          for (let i = 0; i < activeChain.length - 1; i++) {
            if (activeChain[i] === u && activeChain[i + 1] === v) return true;
          }
          return false;
        };

        const edgeHtml = edges.map(([u, v]) => {
          const act = isEdgeActive(u, v);
          return `<line x1="${nodes[u].x + 28}" y1="${nodes[u].y}" x2="${nodes[v].x - 28}" y2="${nodes[v].y}" stroke="${act ? '#10b981' : 'var(--border-bright)'}" stroke-width="${act ? '2.8' : '1.4'}"/>`;
        }).join('');

        const nodeHtml = Object.keys(nodes).map(k => {
          const nd = nodes[k];
          const act = activeChain.indexOf(k) !== -1;
          const dpBadge = st >= 3 ? ({ co: '', cc: '(3)', ch: '(2)', tho: '(1)', ech: '(1)', cs: '(2)', ran: '(1)', db: st === 4 ? '★6' : '' }[k] || '') : '';
          return `
            <rect x="${nd.x - 32}" y="${nd.y - 14}" width="64" height="28" rx="7" fill="${act ? 'rgba(16,185,129,0.18)' : 'var(--card-alt)'}" stroke="${act ? '#10b981' : '#0284c7'}" stroke-width="${act ? '2.2' : '1.3'}"/>
            <text x="${nd.x}" y="${nd.y + 4}" font-size="9.2" font-weight="800" fill="var(--fg)" text-anchor="middle">${nd.lbl}${dpBadge ? ' ' + dpBadge : ''}</text>
          `;
        }).join('');

        const svg = `
          ${svgTopBar('Đồ Thị Lưới Thức Ăn Đồng Cỏ (Cỏ → ... → Đại Bàng)', st === 4 ? 'Tổng = 6 chuỗi ★' : 'Đang soi đường #' + cIdx)}
          <rect x="16" y="40" width="488" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          ${edgeHtml}
          ${nodeHtml}
          ${st === 4 ? `<rect x="336" y="196" width="156" height="28" rx="6" fill="#10b981"/><text x="414" y="214" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">Tổng = 6 chuỗi ★</text>` : ''}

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
          ? `Đang tô sáng lộ trình: <b>${chainStr}</b> (bậc dinh dưỡng của Đại bàng ở chuỗi này là <b>cấp ${activeChain.length}</b>).`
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
        const totAlg = alg1 + alg2;

        const svg = `
          ${svgTopBar('Hai Nhánh Chuyển Hóa Sinh Khối Nuôi 10 kg Cá Rô Phi', 'Hiệu suất H = 10%/bậc')}
          <rect x="16" y="40" width="488" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <rect x="30" y="64" width="136" height="48" rx="8" fill="rgba(16,185,129,0.16)" stroke="#059669" stroke-width="1.8"/>
          <text x="98" y="85" font-size="9.6" font-weight="800" fill="#059669" text-anchor="middle">Tảo lục (Nhánh 1)</text>
          <text x="98" y="101" font-size="10" font-weight="900" fill="var(--fg)" text-anchor="middle">${alg1.toFixed(0)} kg Tảo</text>

          <path d="M170,88 L338,118" stroke="#059669" stroke-width="2.4"/>
          <text x="254" y="94" font-size="9.1" font-weight="800" fill="#059669" text-anchor="middle">H = 10% (+${mFish1.toFixed(1)} kg cá)</text>

          <rect x="30" y="148" width="136" height="52" rx="8" fill="rgba(217,119,6,0.15)" stroke="#d97706" stroke-width="1.8"/>
          <text x="98" y="169" font-size="9.6" font-weight="800" fill="#d97706" text-anchor="middle">Tảo lục (Nhánh 2)</text>
          <text x="98" y="187" font-size="10.2" font-weight="900" fill="#d97706" text-anchor="middle">${alg2.toFixed(0)} kg Tảo</text>

          <path d="M170,174 L206,174" stroke="#d97706" stroke-width="2.2"/>
          <rect x="210" y="152" width="104" height="44" rx="8" fill="rgba(2,132,199,0.14)" stroke="#0284c7" stroke-width="1.6"/>
          <text x="262" y="171" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">Giáp xác nhỏ</text>
          <text x="262" y="187" font-size="9.6" font-weight="900" fill="var(--fg)" text-anchor="middle">${crust.toFixed(0)} kg</text>
          <path d="M318,172 L344,148" stroke="#0284c7" stroke-width="2.2"/>

          <rect x="346" y="104" width="142" height="62" rx="9" fill="${st === 4 ? 'rgba(16,185,129,0.2)' : 'var(--card-alt)'}" stroke="${st === 4 ? '#10b981' : '#7c3aed'}" stroke-width="2.2"/>
          <text x="417" y="128" font-size="10.2" font-weight="900" fill="var(--fg)" text-anchor="middle">Đàn Cá Rô Phi</text>
          <text x="417" y="148" font-size="10" font-weight="800" fill="#7c3aed" text-anchor="middle">+10 kg sinh khối</text>

          ${st === 4 ? `<rect x="334" y="184" width="156" height="34" rx="7" fill="#10b981"/><text x="412" y="205" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">Tổng Tảo = 460 kg ★</text>` : `<text x="412" y="204" font-size="9.4" font-weight="800" fill="var(--muted)" text-anchor="middle">Nhánh 2 tốn Tảo gấp 10 lần/kg!</text>`}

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

  /* Variant 106-4: Island Trophic Cascade */
  window.VARIANT_STAGE_CAPTIONS['106-4'] = {
    title: 'Hiệu Ứng Thác Dinh Dưỡng Trên Đảo: Cây Bụi → Sâu Ăn Lá → Nhện ← Rắn Ngoại Lai',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt tỉ lệ sâu non bị Nhện tiêu diệt <code>(%)</code> để quan sát lượng lá cây bụi bị phần sâu <b>sống sót</b> ăn mỗi tháng.',
      '👣 <b>Bước 1/4:</b> Ban đầu Nhện tiêu diệt <code>75%</code> sâu non ⇒ Chỉ còn <code>100% − 75% = 25%</code> sâu sống sót ăn <code>120 kg</code> lá/tháng.',
      '🔎 <b>Bước 2/4:</b> Suy ra sức ăn tiềm năng của toàn bộ <code>100%</code> lứa sâu là <code>120 ÷ 25% = 480 kg</code> lá/tháng.',
      '📐 <b>Bước 3/4:</b> Khi rắn ngoại lai ăn thịt Nhện làm Nhện chỉ còn diệt được <code>25%</code> sâu ⇒ Tỉ lệ sâu sống sót vọt lên <code>100% − 25% = 75%</code> (gấp <code>3</code> lần!).',
      '🎯 <b>Bước 4/4:</b> Lượng lá cây bụi bị sâu ăn tăng gấp <code>3</code> lần lên thành <code>120 × 3 =</code> <b>360 kg/tháng</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['106-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô phỏng hiệu ứng thác dinh dưỡng khi rắn ngoại lai làm suy giảm quần thể nhện săn mồi',
      sliderLabel: 'Tỉ lệ sâu non bị Nhện tiêu diệt (%):',
      min: 15, max: 85, step: 10, initVal: 65,
      formatVal: (kill) => `Nhện diệt ${kill}% (Sâu sống ${100 - kill}%)`,
      stagePreset: (st) => st === 0 ? { val: 65 } : (st <= 2 ? { val: 75 } : { val: 25 }),
      render: (st, killPct) => {
        const survPct = 100 - killPct;
        const leafLost = 480 * (survPct / 100);
        const greenRem = Math.max(12, Math.round(160 * (1 - leafLost / 480)));

        const svg = `
          ${svgTopBar('Thác Dinh Dưỡng: Rắn Ngoại Lai → Nhện ↓ → Sâu ↑ → Lá Cây ↓', 'Sức ăn tối đa 480 kg')}
          <rect x="16" y="40" width="234" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="133" y="58" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Tỉ lệ Sâu bị diệt vs. Sâu sống sót</text>
          <rect x="34" y="76" width="${Math.round(1.98 * killPct)}" height="26" rx="4" fill="#0284c7"/>
          <rect x="${34 + Math.round(1.98 * killPct)}" y="76" width="${Math.max(4, Math.round(1.98 * survPct))}" height="26" rx="4" fill="#dc2626"/>
          <text x="133" y="118" font-size="9.3" font-weight="800" fill="var(--fg)" text-anchor="middle">Lam: Bị Nhện diệt (${killPct}%) • Đỏ: Sống (${survPct}%)</text>

          <rect x="52" y="138" width="162" height="24" rx="6" fill="var(--card-alt)" stroke="#059669"/>
          <rect x="52" y="138" width="${greenRem}" height="24" rx="6" fill="rgba(16,185,129,0.45)"/>
          <text x="133" y="182" font-size="9.5" font-weight="800" fill="#059669" text-anchor="middle">Thảm cây bụi bản địa còn xanh</text>
          <text x="133" y="212" font-size="9.3" font-weight="750" fill="#dc2626" text-anchor="middle">Lá bị sâu sống sót ăn: ${leafLost.toFixed(0)} kg/tháng</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Đổi sang phần bù Sâu Sống Sót!</text>
          <rect x="276" y="72" width="214" height="34" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="383" y="93" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'Trước: Diệt 75% ⇒ Sống 25% → ăn 120 kg' : 'Chỉ những con sâu sống sót mới ăn lá!'}</text>

          ${st >= 2 ? `<rect x="276" y="113" width="214" height="32" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="383" y="133" font-size="9.5" font-weight="800" fill="#7c3aed" text-anchor="middle">100% lứa sâu tương ứng 480 kg lá</text>` : ''}
          ${st >= 3 ? `<rect x="276" y="151" width="214" height="32" rx="6" fill="rgba(220,38,38,0.11)" stroke="#dc2626"/><text x="383" y="171" font-size="9.5" font-weight="800" fill="#dc2626" text-anchor="middle">Sau: Diệt 25% ⇒ Sống 75% (Gấp 3 lần!)</text>` : ''}
          ${st === 4 ? `<rect x="276" y="190" width="214" height="32" rx="7" fill="#10b981"/><text x="383" y="210" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">Lá bị ăn = 120 × 3 = 360 kg ★</text>` : ''}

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
      stagePreset: (st) => st <= 1 ? { val: 2 } : (st === 2 ? { val: 3 } : { val: 4 }),
      render: (st, kVal) => {
        const nCells = 5 * Math.pow(2, kVal);
        const nTot = nCells * 8;
        const nEnv = nTot - 40;
        const fibers = [-36, -18, 0, 18, 36].map(dy =>
          `<path d="M42,136 Q130,${136 + dy * 1.4} 218,136" fill="none" stroke="var(--border-bright)" stroke-width="1.3" stroke-dasharray="3 2"/>` +
          `<line x1="126" y1="${136 + dy - 7}" x2="134" y2="${136 + dy + 7}" stroke="#7c3aed" stroke-width="2.6" stroke-linecap="round"/>` +
          `<line x1="134" y1="${136 + dy - 7}" x2="126" y2="${136 + dy + 7}" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round"/>`
        ).join('');

        const svg = `
          ${svgTopBar('Thoi Phân Bào Ruồi Giấm (2n = 8) • a = 5 Tế Bào Gốc', 'N(mt) = a·2n·(2ᵏ − 1)')}
          <rect x="16" y="40" width="228" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="130" y="58" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Thoi vô sắc &amp; NST kép xếp mặt phẳng xích đạo</text>
          <ellipse cx="130" cy="136" rx="96" ry="56" fill="rgba(2,132,199,0.06)" stroke="#0284c7" stroke-width="1.8"/>
          <circle cx="42" cy="136" r="5" fill="#d97706"/>
          <circle cx="218" cy="136" r="5" fill="#d97706"/>
          <line x1="130" y1="82" x2="130" y2="190" stroke="#10b981" stroke-width="1.2" stroke-dasharray="3 3"/>
          ${fibers}
          <text x="130" y="216" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">Sau k = ${kVal} đợt → ${nCells} tế bào con</text>

          <rect x="254" y="40" width="252" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="380" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Bảo toàn NST gốc &amp; Nguyên liệu mới</text>
          <rect x="270" y="70" width="220" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="380" y="90" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'N(đầu) = 5 × 8 = 40 NST sẵn có' : `Mỗi tế bào con luôn mang 2n = 8 NST`}</text>

          ${st >= 2 ? `<rect x="270" y="109" width="220" height="32" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="380" y="129" font-size="9.5" font-weight="800" fill="#7c3aed" text-anchor="middle">Tại k = 4: Số TB con = 5 × 2⁴ = 80 TB</text>` : `<rect x="270" y="109" width="220" height="32" rx="6" fill="var(--card-alt)" stroke="var(--border)"/><text x="380" y="129" font-size="9.4" font-weight="750" fill="var(--muted)" text-anchor="middle">Ở k = ${kVal}: tổng N(cuối) = ${nTot} NST</text>`}

          ${st >= 3 ? `<rect x="270" y="148" width="220" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="380" y="168" font-size="9.5" font-weight="800" fill="#d97706" text-anchor="middle">N(cuối) = 80 × 8 = 640 NST đơn</text>` : ''}
          ${st === 4 ? `<rect x="270" y="188" width="220" height="34" rx="7" fill="#10b981"/><text x="380" y="209" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">N(mt) = 640 − 40 = 600 NST ★</text>` : ''}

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
      min: 0, max: 3, step: 1, initVal: 1,
      formatVal: (idx) => phases[idx],
      stagePreset: (st) => st <= 1 ? { val: 1 } : { val: 2 },
      render: (st, pIdx) => {
        const isAna = pIdx === 2;
        const leftGrp = [-28, -10, 10, 28].map(dy =>
          isAna
            ? `<path d="M92,${136 + dy} L78,${130 + dy} M92,${136 + dy} L78,${142 + dy}" stroke="#059669" stroke-width="2.5" fill="none"/>` +
              `<path d="M168,${136 + dy} L182,${130 + dy} M168,${136 + dy} L182,${142 + dy}" stroke="#0284c7" stroke-width="2.5" fill="none"/>`
            : `<line x1="124" y1="${129 + dy}" x2="136" y2="${143 + dy}" stroke="#7c3aed" stroke-width="2.6"/><line x1="136" y1="${129 + dy}" x2="124" y2="${143 + dy}" stroke="#7c3aed" stroke-width="2.6"/>`
        ).join('');

        const svg = `
          ${svgTopBar('Đợt Nguyên Phân Thứ 4 (32 Tế Bào Đang Phân Chia)', phases[pIdx])}
          <rect x="16" y="40" width="228" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="130" y="58" font-size="9.8" font-weight="800" fill="${isAna ? '#059669' : '#7c3aed'}" text-anchor="middle">${isAna ? 'Kỳ sau: Tâm động tách → 4n NST đơn!' : 'Trước Kỳ sau: 2n NST kép (4n cromatit)'}</text>
          <ellipse cx="130" cy="136" rx="94" ry="54" fill="rgba(16,185,129,0.06)" stroke="${isAna ? '#059669' : '#7c3aed'}" stroke-width="2"/>
          <circle cx="46" cy="136" r="4.5" fill="#d97706"/><circle cx="214" cy="136" r="4.5" fill="#d97706"/>
          ${leftGrp}
          <text x="130" y="216" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">Số tế bào đang ở đợt 4: 4 × 2³ = 32 TB</text>

          <rect x="254" y="40" width="252" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="380" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Giải phương trình tổng NST đơn = 1536</text>
          <rect x="270" y="70" width="220" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="380" y="90" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'Hết đợt 3 → Có 4 × 8 = 32 tế bào vào đợt 4' : '4 tế bào gốc trải qua 3 đợt hoàn tất trước đó'}</text>

          ${st >= 2 ? `<rect x="270" y="109" width="220" height="32" rx="6" fill="rgba(5,150,105,0.12)" stroke="#059669"/><text x="380" y="129" font-size="9.5" font-weight="800" fill="#059669" text-anchor="middle">Ở Kỳ sau: 1 tế bào chứa 2 × (2n) NST đơn</text>` : ''}
          ${st >= 3 ? `<rect x="270" y="148" width="220" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="380" y="168" font-size="9.5" font-weight="800" fill="#d97706" text-anchor="middle">32 × 2 × (2n) = 64 × (2n) = 1536</text>` : ''}
          ${st === 4 ? `<rect x="270" y="188" width="220" height="34" rx="7" fill="#10b981"/><text x="380" y="209" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">Bộ NST lưỡng bội 2n = 24 ★</text>` : ''}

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
      aria: 'Sơ đồ so sánh giảm phân tạo tinh trùng và giảm phân tạo trứng kèm 3 thể cực',
      sliderLabel: 'Số tế bào sinh tinh giảm phân (H<sub>tt</sub> = 8%, H<sub>trứng</sub> = 50%):',
      min: 10, max: 35, step: 5, initVal: 15,
      formatVal: (n) => `${n} TB sinh tinh (${n * 4} tinh trùng)`,
      stagePreset: (st) => st === 0 ? { val: 15 } : { val: 25 },
      render: (st, nSpCell) => {
        const nSperm = nSpCell * 4;
        const nZyg = nSperm * 0.08;
        const nEggs = nZyg / 0.5;

        const svg = `
          ${svgTopBar('Giảm Phân Đực (1 → 4 Tinh Trùng) ↔ Giảm Phân Cái (1 → 1 Trứng + 3 Thể Cực)', '2n = 38')}
          <rect x="16" y="40" width="488" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <rect x="28" y="60" width="136" height="156" rx="8" fill="rgba(2,132,199,0.10)" stroke="#0284c7" stroke-width="1.6"/>
          <text x="96" y="80" font-size="9.8" font-weight="900" fill="#0284c7" text-anchor="middle">Bên Đực (${nSpCell} TB)</text>
          <circle cx="96" cy="106" r="14" fill="rgba(2,132,199,0.28)" stroke="#0284c7" stroke-width="1.5"/>
          <text x="96" y="110" font-size="9" font-weight="800" fill="var(--fg)" text-anchor="middle">1♂</text>
          <circle cx="58" cy="152" r="7" fill="#0284c7"/><circle cx="83" cy="152" r="7" fill="#0284c7"/>
          <circle cx="109" cy="152" r="7" fill="#0284c7"/><circle cx="134" cy="152" r="7" fill="#0284c7"/>
          <text x="96" y="182" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">${nSperm} tinh trùng</text>
          <text x="96" y="200" font-size="9.1" font-weight="750" fill="#0284c7" text-anchor="middle">Thụ tinh 8% → ${nZyg.toFixed(1)} HT</text>

          <rect x="184" y="96" width="136" height="84" rx="8" fill="rgba(217,119,6,0.12)" stroke="#d97706" stroke-width="1.8"/>
          <text x="252" y="118" font-size="9.8" font-weight="900" fill="#d97706" text-anchor="middle">Trạm Cầu Nối Hợp Tử</text>
          <text x="252" y="142" font-size="11" font-weight="900" fill="var(--fg)" text-anchor="middle">${st >= 1 ? '8 Hợp tử = 8 Trứng TT' : `${nZyg.toFixed(1)} Hợp tử`}</text>
          <text x="252" y="164" font-size="9.1" font-weight="750" fill="var(--muted)" text-anchor="middle">1 Tinh trùng + 1 Trứng</text>

          <rect x="340" y="60" width="152" height="156" rx="8" fill="${st === 4 ? 'rgba(16,185,129,0.14)' : 'rgba(124,58,237,0.10)'}" stroke="${st === 4 ? '#10b981' : '#7c3aed'}" stroke-width="${st === 4 ? '2.4' : '1.6'}"/>
          <text x="416" y="80" font-size="9.8" font-weight="900" fill="${st === 4 ? '#059669' : '#7c3aed'}" text-anchor="middle">Bên Cái (H(trứng) = 50%)</text>
          <circle cx="382" cy="128" r="20" fill="rgba(236,72,153,0.28)" stroke="#db2777" stroke-width="1.8"/>
          <text x="382" y="132" font-size="9.2" font-weight="800" fill="#db2777" text-anchor="middle">1 Trứng</text>
          <circle cx="436" cy="112" r="5.5" fill="#7c3aed"/><circle cx="454" cy="128" r="5.5" fill="#7c3aed"/><circle cx="436" cy="144" r="5.5" fill="#7c3aed"/>
          <text x="450" y="166" font-size="9.1" font-weight="800" fill="#7c3aed" text-anchor="middle">3 Thể cực</text>
          <text x="416" y="186" font-size="9.5" font-weight="800" fill="var(--fg)" text-anchor="middle">${st >= 2 ? '16 Trứng (16 TB sinh trứng)' : `Cần ${nEggs.toFixed(1)} trứng`}</text>
          <text x="416" y="205" font-size="10.2" font-weight="900" fill="${st === 4 ? '#059669' : '#7c3aed'}" text-anchor="middle">${st === 4 ? '48 Thể cực ★' : (st >= 3 ? '16 × 3 thể cực' : 'Tế bào chất dồn cho trứng')}</text>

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
      stagePreset: (st) => st <= 1 ? { val: 3 } : { val: 5 },
      render: (st, kVal) => {
        const twoK = Math.pow(2, kVal);
        const envNst = (2 * twoK - 1) * 20;
        const nSperm = twoK * 4;
        const svg = `
          ${svgTopBar('Đồ Thị Hàm Lượng ADN 1 Tế Bào (2c = 6,0 pg) & Tổng Tinh Trùng', '2n = 20')}
          <rect x="16" y="40" width="230" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="131" y="58" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Biến thiên ADN qua Giảm phân (pg)</text>
          <line x1="48" y1="74" x2="48" y2="196" stroke="var(--muted)" stroke-width="1.2"/>
          <line x1="44" y1="196" x2="232" y2="196" stroke="var(--fg)" stroke-width="1.2"/>
          <text x="42" y="92" font-size="8.9" font-weight="800" fill="#dc2626" text-anchor="end">12</text>
          <text x="42" y="138" font-size="8.9" font-weight="800" fill="#0284c7" text-anchor="end">6</text>
          <text x="42" y="168" font-size="8.9" font-weight="800" fill="#059669" text-anchor="end">3</text>
          <polyline points="52,135 84,135 106,89 144,89 144,135 184,135 184,165 226,165" fill="none" stroke="#0284c7" stroke-width="2.6"/>
          <text x="68" y="128" font-size="8.9" font-weight="800" fill="#0284c7" text-anchor="middle">2c</text>
          <text x="125" y="83" font-size="8.9" font-weight="800" fill="#dc2626" text-anchor="middle">4c (GP I)</text>
          <text x="206" y="158" font-size="9.2" font-weight="900" fill="#059669" text-anchor="middle">1c = 3 pg</text>
          <text x="136" y="218" font-size="9.1" font-weight="750" fill="var(--muted)" text-anchor="middle">G₁ (6 pg) → S → GP I (12) → GP II → Tinh trùng (3 pg)</text>

          <rect x="256" y="40" width="250" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="381" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Truy tìm k từ N(mt) tổng = 1260 NST</text>
          <rect x="272" y="70" width="218" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="381" y="90" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'N(mt) = [(2ᵏ − 1) + 2ᵏ] × 20 = (2·2ᵏ − 1)×20' : `Thử k = ${kVal} → N(mt) tổng = ${envNst} NST`}</text>

          ${st >= 2 ? `<rect x="272" y="109" width="218" height="32" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="381" y="129" font-size="9.5" font-weight="800" fill="#7c3aed" text-anchor="middle">2·2ᵏ − 1 = 1260 ÷ 20 = 63 ⇒ 2ᵏ = 32 (k=5)</text>` : ''}
          ${st >= 3 ? `<rect x="272" y="148" width="218" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="381" y="168" font-size="9.5" font-weight="800" fill="#d97706" text-anchor="middle">32 TB sinh tinh → 128 tinh trùng × 3,0 pg</text>` : ''}
          ${st === 4 ? `<rect x="272" y="188" width="218" height="34" rx="7" fill="#10b981"/><text x="381" y="209" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">Tổng ADN tinh trùng = 384 pg ★</text>` : ''}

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
    '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt qua từng thế hệ thí nghiệm của <code>3</code> vi khuẩn *E. coli* (gốc <code>¹⁵N/¹⁵N</code>) để quan sát các vạch tỷ trọng trong ống ly tâm <code>CsCl</code>.',
    '👣 <b>Bước 1/4:</b> Thế hệ <code>0</code> có <code>3</code> phân tử nặng <code>¹⁵N/¹⁵N</code> gồm đúng <code>6</code> sợi mạch đơn <code>¹⁵N</code> (6 sợi này không bao giờ mất đi!).',
    '🔎 <b>Bước 2/4:</b> Sau <code>4</code> thế hệ trong <code>¹⁴N</code>: có <code>3 × 2⁴ = 48</code> ADN (<code>96</code> mạch đơn), gồm <code>6</code> mạch đơn <code>¹⁵N</code> và <code>96 − 6 = 90</code> mạch đơn <code>¹⁴N</code>!',
    '📐 <b>Bước 3/4:</b> Đảo sang môi trường <code>¹⁵N</code> ở thế hệ thứ <code>5</code>: cả <code>96</code> mạch đơn tách ra làm khuôn và mỗi mạch bắt cặp với <code>1</code> mạch mới <code>¹⁵N</code>!',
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
      aria: 'Ống ly tâm thang nồng độ CsCl thí nghiệm Meselson-Stahl đảo môi trường 15N 14N',
      sliderLabel: 'Thế hệ nhân đôi của 3 vi khuẩn E. coli:',
      min: 0, max: 4, step: 1, initVal: 1,
      formatVal: (g, _m, st) => st === 4 ? genStates[5].lbl : genStates[g].lbl,
      stagePreset: (st) => st === 0 ? { val: 1 } : (st === 1 ? { val: 0 } : (st >= 2 ? { val: 4 } : { val: 2 })),
      render: (st, gSlider) => {
        const gIdx = st === 4 ? 5 : gSlider;
        const cur = genStates[gIdx];
        const tot = cur.heavy + cur.hyb + cur.light;

        const band = (y, cnt, col, name) => cnt <= 0 ? '' : `
          <rect x="82" y="${y}" width="84" height="${Math.max(5, Math.min(16, 4 + Math.round((cnt / tot) * 12)))}" rx="3" fill="${col}"/>
          <text x="176" y="${y + 10}" font-size="9.2" font-weight="800" fill="${col}">${name}</text>
        `;

        const svg = `
          ${svgTopBar('Ống Ly Tâm CsCl Meselson–Stahl (3 VK Gốc ¹⁵N/¹⁵N)', cur.lbl)}
          <rect x="16" y="40" width="230" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="124" y="58" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Vạch tỷ trọng ADN trong CsCl</text>
          <path d="M80,72 L80,182 A44,24 0 0,0 168,182 L168,72 Z" fill="rgba(2,132,199,0.08)" stroke="var(--fg)" stroke-width="2"/>
          ${band(96, cur.light, '#0284c7', 'Nhẹ ¹⁴N/¹⁴N')}
          ${band(134, cur.hyb, '#059669', 'Lai ¹⁵N/¹⁴N')}
          ${band(170, cur.heavy, '#dc2626', 'Nặng ¹⁵N/¹⁵N')}
          <text x="131" y="222" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">Tổng số phân tử ADN hiện có: ${tot}</text>

          <rect x="256" y="40" width="250" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="381" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Phương pháp Bảo toàn Mạch đơn!</text>
          <rect x="272" y="70" width="218" height="32" rx="6" fill="var(--card-alt)" stroke="#dc2626"/>
          <text x="381" y="90" font-size="9.4" font-weight="800" fill="#dc2626" text-anchor="middle">${st >= 1 ? 'Gốc: 3 ADN ¹⁵N/¹⁵N = 6 sợi mạch đơn ¹⁵N' : 'Mỗi ADN kép gồm 2 sợi mạch đơn đối song'}</text>

          ${st >= 2 ? `<rect x="272" y="109" width="218" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/><text x="381" y="129" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Hết đợt 4 (¹⁴N): 6 sợi ¹⁵N + 90 sợi ¹⁴N</text>` : `<rect x="272" y="109" width="218" height="32" rx="6" fill="var(--card-alt)" stroke="var(--border)"/><text x="381" y="129" font-size="9.3" font-weight="700" fill="var(--muted)" text-anchor="middle">Đang ở ${cur.lbl}: ${cur.hyb} lai, ${cur.light} nhẹ</text>`}

          ${st >= 3 ? `<rect x="272" y="148" width="218" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="381" y="168" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">Đợt 5 sang ¹⁵N: mỗi sợi ¹⁴N + 1 sợi ¹⁵N mới!</text>` : ''}
          ${st === 4 ? `<rect x="272" y="188" width="218" height="34" rx="7" fill="#10b981"/><text x="381" y="209" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">Vạch lai ¹⁵N/¹⁴N = 90 phân tử ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo qua 4 thế hệ đầu trong ¹⁴N để thấy ADN nhẹ tăng lên còn ADN lai giữ mức 6',
            'Bước 1: Ba phân tử gốc chứa đúng 6 mạch đơn ¹⁵N được bảo tồn nguyên vẹn mãi mãi',
            'Bước 2: Hết thế hệ 4 có 48 ADN = 96 mạch đơn ⇒ có 6 mạch ¹⁵N và 90 mạch ¹⁴N',
            'Bước 3: Chuyển về ¹⁵N nhân đôi 1 lần: tất cả 90 mạch khuôn ¹⁴N đều ghép với mạch mới ¹⁵N!',
            'Bước 4: Thu được 6 ADN nặng và đúng 90 phân tử ADN lai tỷ trọng trung gian ★'
          ])}
        `;
        const readout = st < 4
          ? `Tại <b>${cur.lbl}</b>: có <code>${cur.heavy}</code> nặng, <code>${cur.hyb}</code> lai và <code>${cur.light}</code> nhẹ (hãy suy nghĩ điều gì xảy ra khi chuyển ngược cả 48 ADN sang <code>¹⁵N</code>!).`
          : `Sau 1 thế hệ đảo sang <code>¹⁵N</code>: <code>6</code> phân tử nặng (<code>¹⁵N/¹⁵N</code>), <b>90 phân tử lai (<code>¹⁵N/¹⁴N</code>)</b> và <code>0</code> phân tử nhẹ.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 202-2: Polyribosome Translation Kinetics */
  window.VARIANT_STAGE_CAPTIONS['202-2'] = {
    title: 'Băng Chuyền Dịch Mã Polyribosome (6 Ribôxôm Cách Đều Δd = 204 Å Trên mARN)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt thời gian dịch mã <code>t (giây)</code> để quan sát đoàn tàu <code>6</code> ribôxôm trượt từ <code>5\'-AUG</code> tới <code>UAA-3\'</code>.',
      '👣 <b>Bước 1/4:</b> Mỗi bộ ba dài <code>3 × 3,4 = 10,2 Å</code> ⇒ Vận tốc trượt <code>10 bộ ba/giây</code> bằng đúng <code>v = 102 Å/giây</code>!',
      '🔎 <b>Bước 2/4:</b> Thời gian để riêng ribôxôm đầu tiên (<code>Rb₁</code>) trượt hết vùng mã hóa <code>L = 4590 Å</code> là <code>t₁ = 4590 ÷ 102 = 45 giây</code>.',
      '📐 <b>Bước 3/4:</b> Sáu ribôxôm chỉ có <code>6 − 1 = 5</code> khoảng cách ở giữa ⇒ <code>Rb₆</code> đi sau <code>Rb₁</code> đoạn <code>5 × 204 = 1020 Å</code> (trễ <code>10 giây</code>).',
      '🎯 <b>Bước 4/4:</b> Tổng thời gian từ lúc <code>Rb₁</code> chạm <code>AUG</code> tới khi <code>Rb₆</code> rời khỏi <code>UAA</code> là <code>45 + 10 =</code> <b>55 giây</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['202-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô phỏng chuyển động của 6 ribôxôm trên phân tử mARN dài 4590 Angstrom',
      sliderLabel: 'Thời điểm dịch mã t (giây):',
      min: 0, max: 50, step: 5, initVal: 20,
      formatVal: (t, _m, st) => `t = ${st === 4 ? 55 : t} giây`,
      stagePreset: (st) => st === 0 ? { val: 20 } : (st === 2 ? { val: 45 } : { val: 35 }),
      render: (st, tSlider) => {
        const t = st === 4 ? 55 : tSlider;
        const xAug = 62, xUaa = 442;
        const spanPx = xUaa - xAug;
        const rbHtml = [];
        for (let i = 0; i < 6; i++) {
          const posAng = (t - i * 2) * 102;
          if (posAng >= 0 && posAng <= 4590) {
            const rx = xAug + (posAng / 4590) * spanPx;
            const chainLen = Math.round((posAng / 4590) * 38);
            rbHtml.push(`
              <path d="M${rx.toFixed(1)},112 Q${(rx - 8).toFixed(1)},${102 - chainLen * 0.5} ${(rx + 4).toFixed(1)},${106 - chainLen}" stroke="#059669" stroke-width="2.4" fill="none"/>
              <ellipse cx="${rx.toFixed(1)}" cy="120" rx="11" ry="8" fill="#7c3aed"/>
              <ellipse cx="${rx.toFixed(1)}" cy="131" rx="9" ry="5" fill="#0284c7"/>
              <text x="${rx.toFixed(1)}" y="150" font-size="8.9" font-weight="800" fill="var(--fg)" text-anchor="middle">R${i + 1}</text>
            `);
          }
        }

        const svg = `
          ${svgTopBar('Polyribosome 6 Hạt Trượt Trên mARN (L = 4590 Å, Δd = 204 Å)', 'v = 10 bộ ba/s')}
          <rect x="16" y="40" width="488" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <line x1="36" y1="126" x2="484" y2="126" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
          <rect x="44" y="116" width="34" height="20" rx="4" fill="#059669"/>
          <text x="61" y="130" font-size="9.2" font-weight="900" fill="#ffffff" text-anchor="middle">AUG</text>
          <rect x="426" y="116" width="34" height="20" rx="4" fill="#dc2626"/>
          <text x="443" y="130" font-size="9.2" font-weight="900" fill="#ffffff" text-anchor="middle">UAA</text>
          ${rbHtml.join('')}

          <rect x="34" y="168" width="212" height="52" rx="7" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="140" y="187" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'v = 10 × (3 × 3,4) = 102 Å/giây' : '1 bộ ba = 3 rNu = 3 × 3,4 = 10,2 Å'}</text>
          <text x="140" y="206" font-size="9.3" font-weight="750" fill="var(--fg)" text-anchor="middle">${st >= 2 ? 't₁ = 4590 ÷ 102 = 45 giây (Rb₁ xong)' : 'Mỗi ribôxôm tổng hợp 1 chuỗi polipeptit'}</text>

          <rect x="264" y="168" width="222" height="52" rx="7" fill="${st === 4 ? '#10b981' : 'var(--card-alt)'}" stroke="${st === 4 ? '#10b981' : '#7c3aed'}"/>
          <text x="375" y="187" font-size="9.5" font-weight="800" fill="${st === 4 ? '#ffffff' : '#7c3aed'}" text-anchor="middle">${st >= 3 ? 'Độ trễ Rb₆: 5 × 204 ÷ 102 = 10 giây' : '6 ribôxôm có (6 − 1) = 5 khoảng cách Δd'}</text>
          <text x="375" y="207" font-size="10.2" font-weight="900" fill="${st === 4 ? '#ffffff' : 'var(--fg)'}" text-anchor="middle">${st === 4 ? 'Tổng thời gian T = 45 + 10 = 55 s ★' : `Đang mô phỏng tại mốc t = ${t} giây`}</text>

          ${svgStageBanner(st, [
            'Bước 0: Kéo thời gian t để thấy đoàn 6 ribôxôm trượt nối tiếp và kéo dài chuỗi polipeptit',
            'Bước 1: Đổi vận tốc sang Å/giây: 10 bộ ba/s × 3 rNu × 3,4 Å = 102 Å/giây',
            'Bước 2: Tại t = 45 s, Rb₁ vừa trượt hết 4590 Å để rời khỏi bộ ba kết thúc UAA',
            'Bước 3: Sáu ribôxôm cách nhau 5 khoảng 204 Å = 1020 Å ⇒ Rb₆ về đích trễ hơn Rb₁ đúng 10 s',
            'Bước 4: Tổng thời gian hoàn tất cả đoàn polyribosome là 45 + 10 = 55 giây ★'
          ])}
        `;
        const readout = st < 4
          ? `Tại <b>t = ${t} giây</b>: các ribôxôm đang trượt đều với khoảng cách <code>Δd = 204 Å</code> (tương đương <code>20</code> bộ ba).`
          : `Tại <b>T = 55 giây</b>: ribôxôm cuối cùng (<code>Rb₆</code>) vừa rời khỏi <code>UAA</code>, hoàn tất <code>6</code> chuỗi polipeptit!`;
        return { svg, readout };
      }
    });
  };

  /* Variant 202-3: Point Mutation Bb Replication & Hydrogen Bonds */
  window.VARIANT_STAGE_CAPTIONS['202-3'] = {
    title: 'Định Danh Đột Biến Điểm Trên Cặp Gen Dị Hợp Bb Qua 3 Lần Nhân Đôi (6727 Guanin)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chuyển chế độ loại đột biến điểm thử nghiệm ở alen <code>b</code> để đối chiếu lượng Guanin môi trường cung cấp cho cặp <code>Bb</code>.',
      '👣 <b>Bước 1/4:</b> Alen bình thường <code>B</code> có <code>1200</code> cặp (<code>N<sub>B</sub> = 2400</code>) và <code>%A = 30%</code> ⇒ <code>A<sub>B</sub> = 720, G<sub>B</sub> = 480</code> (<code>H<sub>B</sub> = 2880</code>).',
      '🔎 <b>Bước 2/4:</b> Cặp gen <code>Bb</code> cùng nhân đôi <code>3</code> đợt cần <code>(2³ − 1)(G<sub>B</sub> + G<sub>b</sub>) = 6727 ⇒ G<sub>B</sub> + G<sub>b</sub> = 6727 ÷ 7 = 961</code>.',
      '📐 <b>Bước 3/4:</b> Rút ra <code>G<sub>b</sub> = 961 − 480 = 481</code>; vì chiều dài không đổi (<code>N<sub>b</sub> = 2400</code>), đột biến là <b>thay 1 cặp A–T bằng 1 cặp G–X</b>!',
      '🎯 <b>Bước 4/4:</b> Dùng bất biến <code>H<sub>b</sub> = N<sub>b</sub> + G<sub>b</sub> = 2400 + 481</code> chốt liên kết hiđro của alen <code>b</code> bằng <b>2881</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['202-3'] = function (mountEl) {
    const mutTypes = [
      { name: 'Chưa đột biến (G(b) = 480)', dG: 0, dN: 0 },
      { name: 'Thay G–X bằng A–T (G(b) = 479)', dG: -1, dN: 0 },
      { name: 'Thay A–T bằng G–X (G(b) = 481)', dG: 1, dN: 0 }
    ];
    createBioLab(mountEl, {
      aria: 'So sánh alen gốc B và alen đột biến điểm b trong tế bào dị hợp Bb nhân đôi 3 lần',
      modes: ['Giữ nguyên', 'Thay G–X → A–T', 'Thay A–T → G–X'],
      initMode: 0,
      sliderLabel: 'Số đợt nhân đôi của cặp gen Bb:',
      min: 1, max: 4, step: 1, initVal: 2,
      formatVal: (k) => `k = ${k} đợt (nhân tử 2ᵏ−1 = ${Math.pow(2, k) - 1})`,
      stagePreset: (st) => st === 0 ? { val: 2, mode: 0 } : (st <= 2 ? { val: 3, mode: 1 } : { val: 3, mode: 2 }),
      render: (st, kVal, mode) => {
        const m = mutTypes[mode];
        const Gb = 480 + m.dG;
        const Ab = 720 - m.dG;
        const gSupply = (Math.pow(2, kVal) - 1) * (480 + Gb);

        const svg = `
          ${svgTopBar('Tế Bào Dị Hợp Bb Nhân Đôi (N(B) = N(b) = 2400 Nu)', 'Đề cho G(mt, 3 đợt) = 6727')}
          <rect x="16" y="40" width="230" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="131" y="58" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Hai alen trong cặp NST tương đồng</text>
          <rect x="32" y="72" width="198" height="58" rx="8" fill="rgba(2,132,199,0.12)" stroke="#0284c7" stroke-width="1.6"/>
          <text x="131" y="92" font-size="9.8" font-weight="900" fill="#0284c7" text-anchor="middle">Alen gốc B (1200 cặp Nu)</text>
          <text x="131" y="112" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">${st >= 1 ? 'A(B) = 720 | G(B) = 480 | H(B) = 2880' : '%A = 30% trên 2400 nuclêôtit'}</text>

          <rect x="32" y="142" width="198" height="64" rx="8" fill="rgba(124,58,237,0.12)" stroke="#7c3aed" stroke-width="1.6"/>
          <text x="131" y="162" font-size="9.8" font-weight="900" fill="#7c3aed" text-anchor="middle">Alen đột biến điểm b (Cùng L)</text>
          <text x="131" y="182" font-size="9.3" font-weight="800" fill="var(--fg)" text-anchor="middle">${m.name}</text>
          <text x="131" y="198" font-size="9.1" font-weight="750" fill="#d97706" text-anchor="middle">G(mt, ${kVal} đợt) = ${gSupply} Nu</text>

          <rect x="256" y="40" width="250" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="381" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Biện luận từ G(mt) = 6727 Nu</text>
          <rect x="272" y="70" width="218" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="381" y="90" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 2 ? 'G(B) + G(b) = 6727 ÷ (2³ − 1) = 961' : 'Cả hai alen B và b đều nhân đôi k đợt!'}</text>

          ${st >= 3 ? `<rect x="272" y="110" width="218" height="34" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="381" y="131" font-size="9.5" font-weight="800" fill="#d97706" text-anchor="middle">G(b) = 961 − 480 = 481 (Thay A–T → G–X)</text>` : ''}
          ${st === 4 ? `<rect x="272" y="156" width="218" height="38" rx="7" fill="#10b981"/><text x="381" y="179" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">H(b) = 2400 + 481 = 2881 nối H ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Bấm chọn 3 kịch bản đột biến và số đợt nhân đôi để khớp G(mt) = 6727',
            'Bước 1: Tính alen gốc B: N(B) = 2400, A(B) = 720, G(B) = 480 (liên kết hiđro H(B) = 2880)',
            'Bước 2: Chia 6727 cho (2³ − 1) = 7 thu được tổng Guanin cặp Bb là G(B) + G(b) = 961',
            'Bước 3: Suy ra G(b) = 481 và A(b) = 719 (thay thế 1 cặp A–T bằng 1 cặp G–X)',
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

  /* Variant 202-4: Nonsense Mutation Premature Stop Codon */
  window.VARIANT_STAGE_CAPTIONS['202-4'] = {
    title: 'Đột Biến Vô Nghĩa Xuất Hiện Bộ Ba Kết Thúc Sớm 5\'-UAG-3\' & Cắt Cụt Prôtêin',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt vị trí bộ ba bị đột biến thành <code>UAG</code> trên <code>mARN</code> (<code>300</code> bộ ba) để quan sát chuỗi prôtêin bị cắt ngắn.',
      '👣 <b>Bước 1/4:</b> Vùng mã hóa <code>900</code> Nu gồm <code>300</code> bộ ba (<code>#1</code> là <code>fMet</code> bị cắt sau dịch mã, <code>#300</code> là kết thúc gốc) ⇒ Prôtêin hoàn chỉnh gốc có <code>300 − 2 = 298</code> aa.',
      '🔎 <b>Bước 2/4:</b> Khi bộ ba <code>#185</code> biến thành <code>UAG</code>, ribôxôm dừng ngay tại <code>#185</code> (không gắn axit amin cho <code>#185</code>!).',
      '📐 <b>Bước 3/4:</b> Sau khi cắt bỏ <code>fMet</code> (<code>#1</code>), prôtêin hoàn chỉnh đột biến chỉ còn từ <code>#2</code> đến <code>#184</code>, tức <code>185 − 2 = 183</code> axit amin.',
      '🎯 <b>Bước 4/4:</b> Số axit amin bị giảm đi là <code>298 − 183 =</code> <b>115 axit amin</b> (mất trọn đoạn bộ ba từ <code>#185</code> đến <code>#299</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['202-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Mô phỏng đột biến điểm vô nghĩa tạo bộ ba kết thúc sớm UAG làm ngắn chuỗi prôtêin',
      sliderLabel: 'Vị trí bộ ba xuất hiện UAG kết thúc sớm:',
      min: 100, max: 260, step: 15, initVal: 160,
      formatVal: (pos, _m, st) => `Bộ ba #${st >= 2 ? 185 : pos} / 300`,
      stagePreset: (st) => st <= 1 ? { val: 160 } : { val: 185 },
      render: (st, posSlider) => {
        const stopPos = st >= 2 ? 185 : posSlider;
        const mutAa = stopPos - 2;
        const lostAa = 298 - mutAa;
        const cutX = 52 + Math.round((stopPos / 300) * 412);

        const svg = `
          ${svgTopBar('Đột Biến Vô Nghĩa (Nonsense) Trên Vùng Mã Hóa 900 Nu (300 Bộ Ba)', 'Cắt bỏ fMet (#1)')}
          <rect x="16" y="40" width="488" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <text x="38" y="66" font-size="9.6" font-weight="800" fill="#0284c7">Prôtêin hoàn chỉnh gốc (Kết thúc ở #300 → 298 axit amin):</text>
          <rect x="52" y="74" width="412" height="24" rx="5" fill="rgba(2,132,199,0.22)" stroke="#0284c7" stroke-width="1.6"/>
          <text x="258" y="90" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Bộ ba #2 ───────────────────────────► Bộ ba #299 (298 aa)</text>

          <text x="38" y="122" font-size="9.6" font-weight="800" fill="#dc2626">Prôtêin đột biến (Dừng sớm tại UAG #${stopPos}):</text>
          <rect x="52" y="130" width="${cutX - 52}" height="26" rx="5" fill="rgba(16,185,129,0.24)" stroke="#059669" stroke-width="1.8"/>
          <rect x="${cutX}" y="130" width="${464 - cutX}" height="26" rx="5" fill="rgba(220,38,38,0.12)" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 2"/>
          <text x="${((52 + cutX) / 2).toFixed(1)}" y="147" font-size="9.2" font-weight="800" fill="#059669" text-anchor="middle">#2..#${stopPos - 1} (${mutAa} aa)</text>
          <text x="${((cutX + 464) / 2).toFixed(1)}" y="147" font-size="9.2" font-weight="800" fill="#dc2626" text-anchor="middle">Mất #${stopPos}..#299</text>

          <rect x="44" y="176" width="204" height="44" rx="7" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="146" y="195" font-size="9.3" font-weight="800" fill="var(--fg)" text-anchor="middle">${st >= 1 ? 'Gốc = 300 − 2 = 298 aa' : 'Bộ ba #300 vốn không mã hóa aa'}</text>
          <text x="146" y="211" font-size="9.1" font-weight="750" fill="var(--muted)" text-anchor="middle">${st >= 3 ? 'Đột biến = 185 − 2 = 183 aa' : 'fMet (#1) bị cắt ở cả hai chuỗi'}</text>

          <rect x="266" y="176" width="214" height="44" rx="7" fill="${st === 4 ? '#10b981' : 'var(--card-alt)'}" stroke="${st === 4 ? '#10b981' : '#d97706'}"/>
          <text x="373" y="202" font-size="10.4" font-weight="900" fill="${st === 4 ? '#ffffff' : '#d97706'}" text-anchor="middle">${st === 4 ? 'Giảm đi 298 − 183 = 115 aa ★' : `Khi dừng ở #${stopPos}: mất đoạn sau`}</text>

          ${svgStageBanner(st, [
            'Bước 0: Dịch chuyển vị trí UAG dừng sớm để thấy phần đuôi polipeptit phía sau không được dịch mã',
            'Bước 1: Gen gốc có 900 ÷ 3 = 300 bộ ba; trừ 1 mở đầu + 1 kết thúc còn 298 axit amin hoàn chỉnh',
            'Bước 2: Đột biến biến bộ ba #185 thành 5\'-UAG-3\' nên quá trình dịch mã dừng ngay tại #185',
            'Bước 3: Chuỗi hoàn chỉnh đột biến chỉ gồm các bộ ba từ #2 tới #184 → có 183 axit amin',
            'Bước 4: Chốt độ ngắn đi của prôtêin là 298 − 183 = 115 axit amin ★'
          ])}
        `;
        const readout = st < 4
          ? `Nếu <code>UAG</code> xuất hiện ở <b>bộ ba #${stopPos}</b>: prôtêin hoàn chỉnh chỉ còn <code>${mutAa}</code> axit amin (bắt đầu mất từ chính vị trí <code>#${stopPos}</code> tới <code>#299</code>).`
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
      stagePreset: (st) => st <= 1 ? { val: 2 } : { val: 3 },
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
          <text x="133" y="58" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Karyotype 12 nhóm NST (Cặp #1 có 3 chiếc!)</text>
          ${pairsHtml.join('')}
          <text x="133" y="218" font-size="9.3" font-weight="800" fill="#dc2626" text-anchor="middle">Tổng sĩ số 1 tế bào = 24 + 1 = 25 NST</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Nguyên phân tế bào lệch bội 2n + 1</text>
          <rect x="276" y="72" width="214" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="383" y="92" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'Thể ba đơn: 2n + 1 = 25 NST (khác 3n=36!)' : `Đang thử k = ${kVal} đợt → ${nCon} tế bào con`}</text>

          ${st >= 2 ? `<rect x="276" y="112" width="214" height="32" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="383" y="132" font-size="9.5" font-weight="800" fill="#7c3aed" text-anchor="middle">Sau 3 đợt: 2³ = 8 TB con × 25 = 200 NST</text>` : ''}
          ${st >= 3 ? `<rect x="276" y="151" width="214" height="30" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="383" y="170" font-size="9.5" font-weight="800" fill="#d97706" text-anchor="middle">N(mt) = (2n + 1) × (2³ − 1) = 25 × 7</text>` : ''}
          ${st === 4 ? `<rect x="276" y="188" width="214" height="34" rx="7" fill="#10b981"/><text x="383" y="209" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">Môi trường cấp = 175 NST ★</text>` : ''}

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
      { title: 'Bình thường (8 TB)', m1L: 'X kép', m1R: 'Y kép', g: ['X (n)', 'X (n)', 'Y (n)', 'Y (n)'], mut: [false, false, false, false] },
      { title: 'Lỗi GP I (1 TB → 4 lỗi)', m1L: 'XY kép', m1R: 'O', g: ['XY (n+1)', 'XY (n+1)', 'O (n−1)', 'O (n−1)'], mut: [true, true, true, true] },
      { title: 'Lỗi GP II nhánh X (1 TB → 2 lỗi)', m1L: 'X kép', m1R: 'Y kép', g: ['XX (n+1)', 'O (n−1)', 'Y (n)', 'Y (n)'], mut: [true, true, false, false] }
    ];
    createBioLab(mountEl, {
      aria: 'Cây giảm phân 2 tầng so sánh không phân ly cặp XY ở Giảm phân I và Giảm phân II',
      modes: ['Bình thường', 'Không phân ly GP I', 'Không phân ly GP II (X)'],
      initMode: 0,
      sliderLabel: 'Chế độ khảo sát cây giảm phân (0 → 2):',
      min: 0, max: 2, step: 1, initVal: 0,
      formatVal: (_v, mode) => treeModes[mode].title,
      stagePreset: (st) => st <= 1 ? { val: 0, mode: 0 } : (st === 2 ? { val: 1, mode: 1 } : { val: 2, mode: 2 }),
      render: (st, _v, mode) => {
        const tm = treeModes[mode];
        const gamBoxes = tm.g.map((lbl, i) => {
          const gx = 28 + i * 56;
          const isM = tm.mut[i];
          return `
            <rect x="${gx}" y="176" width="50" height="34" rx="6" fill="${isM ? 'rgba(220,38,38,0.16)' : 'rgba(16,185,129,0.15)'}" stroke="${isM ? '#dc2626' : '#059669'}" stroke-width="1.6"/>
            <text x="${gx + 25}" y="197" font-size="8.9" font-weight="800" fill="${isM ? '#dc2626' : '#059669'}" text-anchor="middle">${lbl}</text>
          `;
        }).join('');

        const svg = `
          ${svgTopBar('Cây Giảm Phân Cặp XY (10 TB → 40 Tinh Trùng)', tm.title)}
          <rect x="16" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <rect x="98" y="52" width="80" height="28" rx="6" fill="var(--card-alt)" stroke="#0284c7" stroke-width="1.6"/>
          <text x="138" y="70" font-size="9.6" font-weight="900" fill="#0284c7" text-anchor="middle">TB gốc XY</text>

          <line x1="122" y1="80" x2="80" y2="112" stroke="var(--muted)" stroke-width="1.6"/>
          <line x1="154" y1="80" x2="196" y2="112" stroke="var(--muted)" stroke-width="1.6"/>
          <rect x="46" y="112" width="68" height="26" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/>
          <text x="80" y="129" font-size="9.3" font-weight="800" fill="#7c3aed" text-anchor="middle">${tm.m1L}</text>
          <rect x="162" y="112" width="68" height="26" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/>
          <text x="196" y="129" font-size="9.3" font-weight="800" fill="#7c3aed" text-anchor="middle">${tm.m1R}</text>

          <line x1="70" y1="138" x2="53" y2="176" stroke="var(--muted)" stroke-width="1.4"/>
          <line x1="90" y1="138" x2="109" y2="176" stroke="var(--muted)" stroke-width="1.4"/>
          <line x1="186" y1="138" x2="165" y2="176" stroke="var(--muted)" stroke-width="1.4"/>
          <line x1="206" y1="138" x2="221" y2="176" stroke="var(--muted)" stroke-width="1.4"/>
          ${gamBoxes}

          <rect x="268" y="40" width="238" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="387" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Tổng kết 40 tinh trùng từ 10 TB</text>
          <rect x="282" y="70" width="210" height="30" rx="6" fill="var(--card-alt)" stroke="#059669"/>
          <text x="387" y="89" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">8 TB thường → 32 bình thường (0 lỗi)</text>

          ${st >= 2 ? `<rect x="282" y="107" width="210" height="32" rx="6" fill="rgba(220,38,38,0.11)" stroke="#dc2626"/><text x="387" y="127" font-size="9.4" font-weight="800" fill="#dc2626" text-anchor="middle">1 TB lỗi GP I → 4/4 tinh trùng lỗi!</text>` : ''}
          ${st >= 3 ? `<rect x="282" y="146" width="210" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="387" y="166" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">1 TB lỗi GP II (X) → Chỉ 2/4 lỗi (+2 Y thường)</text>` : ''}
          ${st === 4 ? `<rect x="282" y="186" width="210" height="36" rx="7" fill="#10b981"/><text x="387" y="209" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">(4 + 2) ÷ 40 = 15% lệch bội ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Bấm chuyển 3 nút chế độ trên bảng điều khiển để so sánh GP I vs GP II',
            'Bước 1: Mười tế bào sinh tinh tạo không gian mẫu 40 tinh trùng (8 TB đầu cho 0 lỗi)',
            'Bước 2: Lỗi ở nút gốc Giảm phân I làm hỏng toàn bộ 4 tinh trùng (2 XY + 2 O)',
            'Bước 3: Lỗi ở 1 nhánh Giảm phân II chỉ làm hỏng 2 tinh trùng (1 XX + 1 O), còn 2 Y bình thường!',
            'Bước 4: Tỉ lệ tinh trùng lệch bội = (4 + 2) ÷ 40 × 100% = 15% ★'
          ])}
        `;
        const readout = st < 4
          ? `Đang xem cây phân bào: <b>${tm.title}</b> — chú ý số ô đỏ (lệch bội) ở hàng 4 giao tử đáy.`
          : `Tổng tinh trùng đột biến là <code>4 + 2 = 6</code> trên <code>40</code> tinh trùng ⇒ chiếm đúng <b>15%</b> (tránh bẫy <code>20%</code>!).`;
        return { svg, readout };
      }
    });
  };

  /* Variant 203-3: Cross Aa x Aa with 20% Male M-II Nondisjunction */
  window.VARIANT_STAGE_CAPTIONS['203-3'] = {
    title: 'Phổ Hạt Phấn Đột Biến GP II (20% Tế Bào Lỗi 1 Nhánh) × Noãn Bình Thường (♀ Aa)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt tỉ lệ tế bào sinh hạt phấn bị lỗi 1 nhánh ở Giảm phân II để quan sát tần số giao tử <code>(AA, aa, O)</code>.',
      '👣 <b>Bước 1/4:</b> Cây mẹ <code>♀ Aa</code> giảm phân bình thường cho <code>50% A : 50% a</code> (không tạo giao tử thừa NST nào).',
      '🔎 <b>Bước 2/4:</b> Với <code>20%</code> tế bào bố lỗi 1 nhánh ở GP II: chỉ <code>1/4</code> giao tử của nhóm này là <code>(n + 1)</code> ⇒ Tổng hạt phấn <code>(n + 1)</code> là <code>5%</code> (<code>2,5% AA + 2,5% aa</code>)!',
      '📐 <b>Bước 3/4:</b> Tổng hợp tử thể ba (<code>2n + 1</code>) ở <code>F₁</code> là <code>5,0%</code>, trong đó hợp tử thể ba thân thấp <code>aaa</code> chiếm <code>2,5%(aa) × 50%(a) = 1,25%</code>.',
      '🎯 <b>Bước 4/4:</b> Lấy <code>5,0% − 1,25%</code> (hoặc <code>2,5% + 1,25%</code>) chốt hợp tử thể ba thân cao chiếm <b>3,75%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['203-3'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Bảng tổ hợp giao tử phép lai Aa x Aa khi 20% tế bào bố không phân ly 1 nhánh ở Giảm phân II',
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
          ${svgTopBar('Phép Lai ♂ Aa (Lỗi 1 Nhánh GP II) × ♀ Aa (Bình Thường)', 'A: Cao > a: Thấp')}
          <rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="134" y="58" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Phổ 5 loại hạt phấn của cây bố ♂ Aa</text>
          <rect x="30" y="70" width="208" height="28" rx="5" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="134" y="88" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">Đơn bội (n): ${pNorm.toFixed(1)}% A  |  ${pNorm.toFixed(1)}% a</text>

          <rect x="30" y="106" width="100" height="44" rx="6" fill="rgba(16,185,129,0.14)" stroke="#059669"/>
          <text x="80" y="124" font-size="9.4" font-weight="900" fill="#059669" text-anchor="middle">Phấn AA (n+1)</text>
          <text x="80" y="141" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">${pAA.toFixed(2)}%</text>

          <rect x="138" y="106" width="100" height="44" rx="6" fill="rgba(217,119,6,0.14)" stroke="#d97706"/>
          <text x="188" y="124" font-size="9.4" font-weight="900" fill="#d97706" text-anchor="middle">Phấn aa (n+1)</text>
          <text x="188" y="141" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">${paa.toFixed(2)}%</text>

          <rect x="30" y="158" width="208" height="28" rx="5" fill="var(--card-alt)" stroke="var(--border)"/>
          <text x="134" y="176" font-size="9.2" font-weight="750" fill="var(--muted)" text-anchor="middle">Phấn thiếu NST O (n−1): ${pO.toFixed(1)}%</text>
          <text x="134" y="216" font-size="9.3" font-weight="800" fill="#7c3aed" text-anchor="middle">Noãn mẹ ♀ Aa: 50% A  +  50% a</text>

          <rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="384" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Lọc hợp tử Thể ba (2n+1) Thân cao</text>
          <rect x="278" y="70" width="212" height="32" rx="6" fill="var(--card-alt)" stroke="#059669"/>
          <text x="384" y="90" font-size="9.4" font-weight="800" fill="#059669" text-anchor="middle">${st >= 2 ? 'Tại 20% lỗi: AA = 2,5% và aa = 2,5%' : 'Hợp tử 2n+1 chỉ sinh từ phấn (AA, aa)'}</text>

          ${st >= 3 ? `<rect x="278" y="109" width="212" height="38" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="384" y="125" font-size="9.2" font-weight="800" fill="#d97706" text-anchor="middle">AAA + AAa = 2,5% × 100% = 2,50%</text><text x="384" y="140" font-size="9.2" font-weight="800" fill="#d97706" text-anchor="middle">Aaa = 2,5% × 50%(A) = 1,25% (bỏ aaa!)</text>` : ''}
          ${st === 4 ? `<rect x="278" y="160" width="212" height="38" rx="7" fill="#10b981"/><text x="384" y="184" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">Thể ba thân cao = 3,75% ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo tỉ lệ lỗi GP II để xem phổ 5 loại hạt phấn A, a, AA, aa, O biến thiên',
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

  /* Variant 203-4: Trisomic Triangle Cross ♀ AAa x ♂ Aaa with Sterile n+1 Pollen */
  window.VARIANT_STAGE_CAPTIONS['203-4'] = {
    title: 'Quy Tắc Tam Giác Thể Ba (♀ AAa × ♂ Aaa) & Màng Lọc Bất Thụ Hạt Phấn (n + 1)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chuyển đổi chế độ xem Tam giác giao tử của mẹ <code>♀ AAa</code> và bố <code>♂ Aaa</code> khi hạt phấn thừa NST <code>(n + 1)</code> không mọc được ống phấn.',
      '👣 <b>Bước 1/4:</b> Tam giác mẹ <code>♀ AAa</code> cho <code>6</code> phần noãn đều hữu thụ: <code>1/6 AA : 2/6 Aa : 2/6 A : 1/6 a</code> ⇒ Noãn lặn <code>a = 1/6</code>.',
      '🔎 <b>Bước 2/4:</b> Tam giác bố <code>♂ Aaa</code> ban đầu cho <code>1 A : 2 a : 2 Aa : 1 aa</code>, nhưng cả <code>3</code> phần hạt phấn <code>(n + 1)</code> (<code>2 Aa, 1 aa</code>) bị loại do bất thụ!',
      '📐 <b>Bước 3/4:</b> Chuẩn hóa lại bể hạt phấn hữu thụ chỉ còn <code>(1 A : 2 a)</code> ⇒ Tỉ lệ hạt phấn lặn hữu thụ là <code>2/3 a</code> (không phải <code>2/6</code>!).',
      '🎯 <b>Bước 4/4:</b> Nhân xác suất noãn lặn với phấn lặn hữu thụ: <code>(1/6) × (2/3) =</code> <b>1/9 cây quả vàng</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['203-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Sơ đồ tam giác giảm phân của thể ba AAa lai Aaa kèm màng lọc hạt phấn n+1 bất thụ',
      modes: ['Tam giác ♀ AAa (Noãn)', 'Tam giác ♂ Aaa (Lọc phấn)', 'Ghép thụ tinh F₁'],
      initMode: 0,
      sliderLabel: 'Bước phân tích tam giác giao tử:',
      min: 0, max: 2, step: 1, initVal: 0,
      formatVal: (_v, mode) => ['Noãn ♀ AAa', 'Hạt phấn ♂ Aaa', 'Thụ tinh ♀ × ♂'][mode],
      stagePreset: (st) => st <= 1 ? { val: 0, mode: 0 } : (st <= 3 ? { val: 1, mode: 1 } : { val: 2, mode: 2 }),
      render: (st, _v, mode) => {
        const svg = `
          ${svgTopBar('Lai Thể Ba Có Hướng: ♀ AAa (Đỏ) × ♂ Aaa (Đỏ) • Phấn (n+1) Bất Thụ', 'A: Đỏ > a: Vàng')}
          <rect x="16" y="40" width="234" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="133" y="58" font-size="9.8" font-weight="800" fill="#0284c7" text-anchor="middle">Tam giác ♀ AAa (6/6 noãn hữu thụ)</text>
          <polygon points="133,74 78,158 188,158" fill="rgba(2,132,199,0.10)" stroke="#0284c7" stroke-width="2"/>
          <text x="133" y="70" font-size="10.2" font-weight="900" fill="#0284c7" text-anchor="middle">A₁</text>
          <text x="68" y="164" font-size="10.2" font-weight="900" fill="#0284c7" text-anchor="middle">A₂</text>
          <text x="198" y="164" font-size="10.2" font-weight="900" fill="#d97706" text-anchor="middle">a</text>
          <text x="133" y="188" font-size="9.3" font-weight="800" fill="var(--fg)" text-anchor="middle">1AA : 2Aa : 2A : 1a</text>
          <text x="133" y="212" font-size="9.5" font-weight="900" fill="#d97706" text-anchor="middle">${st >= 1 ? 'Noãn không có A = 1/6 (a)' : 'Đỉnh = giao tử n • Cạnh = giao tử n+1'}</text>

          <rect x="260" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="383" y="58" font-size="9.8" font-weight="800" fill="#7c3aed" text-anchor="middle">Tam giác ♂ Aaa (Lọc bỏ phấn n+1!)</text>
          <polygon points="383,74 328,152 438,152" fill="rgba(124,58,237,0.10)" stroke="#7c3aed" stroke-width="2" stroke-dasharray="${mode >= 1 || st >= 2 ? '4 2' : 'none'}"/>
          <text x="383" y="70" font-size="10.2" font-weight="900" fill="#7c3aed" text-anchor="middle">A</text>
          <text x="318" y="158" font-size="10.2" font-weight="900" fill="#059669" text-anchor="middle">a₁</text>
          <text x="448" y="158" font-size="10.2" font-weight="900" fill="#059669" text-anchor="middle">a₂</text>
          <text x="383" y="176" font-size="9.2" font-weight="800" fill="#dc2626" text-anchor="middle">${st >= 2 ? '✕ Loại 2Aa, 1aa bất thụ → Còn 1A : 2a' : 'Gốc: 1A : 2a : 2Aa : 1aa'}</text>
          ${st >= 3 && st < 4 ? `<rect x="278" y="188" width="210" height="34" rx="6" fill="rgba(5,150,105,0.13)" stroke="#059669"/><text x="383" y="209" font-size="9.6" font-weight="900" fill="#059669" text-anchor="middle">Chuẩn hóa phấn sống: 1/3 A : 2/3 a!</text>` : ''}
          ${st === 4 ? `<rect x="278" y="188" width="210" height="34" rx="7" fill="#10b981"/><text x="383" y="209" font-size="10.3" font-weight="900" fill="#ffffff" text-anchor="middle">Quả vàng = (1/6) × (2/3) = 1/9 ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: So sánh hai tam giác giảm phân 6 phần của mẹ ♀ AAa và bố ♂ Aaa',
            'Bước 1: Cây mẹ ♀ AAa hữu thụ cả 6 phần → tỉ lệ noãn lặn duy nhất không có A là 1/6 a',
            'Bước 2: Cây bố ♂ Aaa bị hỏng toàn bộ 3 phần hạt phấn thừa NST (2 Aa và 1 aa)',
            'Bước 3: Chuẩn hóa 3 phần hạt phấn đơn bội còn sống (1 A : 2 a) → phấn a chiếm 2/3!',
            'Bước 4: Tỉ lệ cây con quả vàng aa ở F₁ bằng (1/6) × (2/3) = 2/18 = 1/9 ★'
          ])}
        `;
        const readout = st < 4
          ? `Đang xem chế độ <b>${['Noãn ♀ AAa', 'Hạt phấn ♂ Aaa', 'Thụ tinh F₁'][mode]}</b>: chú ý sự bất đối xứng sống sót giữa noãn <code>(n+1)</code> và hạt phấn <code>(n+1)</code>.`
          : `Chuẩn hóa hạt phấn sống về mẫu số <code>3</code>: <code>P(quả vàng) = (1/6) × (2/3) =</code> <b>1/9</b> (tránh bẫy <code>1/18</code>!).`;
        return { svg, readout };
      }
    });
  };

  /* ==========================================================================
     TOPIC 204: TƯƠNG TÁC GEN & LIÊN KẾT GIỚI TÍNH X (204-1 .. 204-4)
     ========================================================================== */
  window.VIZ_STAGE_CAPTIONS_EXT['bio_204_interact'] = [
    '🖼️ <b>Bước 0/4:</b> Bấm chọn chế độ soi trên bảng Punnett <code>4×4</code> (<code>AaBb × AaBb</code>) của hoa đậu thơm tương tác bổ sung <code>9 đỏ thẫm : 7 trắng</code>.',
    '👣 <b>Bước 1/4:</b> Chín ô có đồng thời cả <code>A</code> và <code>B</code> (<code>9/16 A–B–</code>) tạo đủ 2 bước enzyme tổng hợp sắc tố đỏ thẫm; <code>7</code> ô còn lại nở hoa trắng.',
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
      aria: 'Bản đồ 16 ô Punnett tương tác bổ sung 9 đỏ 7 trắng ở hoa đậu thơm',
      sliderLabel: 'Chế độ lọc trên lưới 16 ô Punnett:',
      min: 0, max: 2, step: 1, initVal: 0,
      formatVal: (m) => ['Tất cả 16 ô F₂', 'Lọc riêng 7 ô Hoa trắng', 'Soi đường chéo Thuần chủng'][m],
      stagePreset: (st) => st <= 1 ? { val: 0 } : (st === 2 ? { val: 1 } : { val: 2 }),
      render: (st, fMode) => {
        const cells = [];
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 4; c++) {
            const g = genoAt(r, c);
            const x = 58 + c * 46, y = 70 + r * 38;
            const dim = (fMode >= 1 || st >= 2) && g.isRed;
            const win = (fMode === 2 || st >= 3) && !g.isRed && g.isHomo;
            const fill = g.isRed ? 'rgba(220,38,38,0.22)' : (win ? 'rgba(16,185,129,0.28)' : 'var(--card-alt)');
            const brd = win ? '#10b981' : (g.isRed ? '#dc2626' : '#64748b');
            cells.push(`
              <rect x="${x}" y="${y}" width="42" height="34" rx="5" fill="${fill}" stroke="${brd}" stroke-width="${win ? '2.2' : '1.2'}" opacity="${dim ? '0.25' : '1'}"/>
              <text x="${x + 21}" y="${y + 21}" font-size="8.9" font-weight="800" fill="var(--fg)" text-anchor="middle" opacity="${dim ? '0.3' : '1'}">${g.txt}</text>
            `);
          }
        }
        const hdrs = gams.map((gm, i) =>
          `<text x="${79 + i * 46}" y="63" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">${gm}</text>` +
          `<text x="40" y="${91 + i * 38}" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">${gm}</text>`
        ).join('');

        const svg = `
          ${svgTopBar('Khung Punnett 4×4 Tương Tác Bổ Sung 9 : 7 (AaBb × AaBb)', 'A–B–: Đỏ | Còn lại: Trắng')}
          <rect x="16" y="40" width="238" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          ${hdrs}
          ${cells.join('')}

          <rect x="264" y="40" width="242" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="385" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Đường chéo đồng hợp tử</text>
          <rect x="278" y="70" width="214" height="32" rx="6" fill="var(--card-alt)" stroke="#dc2626"/>
          <text x="385" y="90" font-size="9.4" font-weight="800" fill="#dc2626" text-anchor="middle">F₂: 9 ô Đỏ (A–B–) : 7 ô Trắng</text>

          ${st >= 2 ? `<rect x="278" y="109" width="214" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/><text x="385" y="129" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">Không gian mẫu thu về 7 ô Hoa trắng</text>` : ''}
          ${st >= 3 ? `<rect x="278" y="148" width="214" height="34" rx="6" fill="rgba(16,185,129,0.12)" stroke="#059669"/><text x="385" y="169" font-size="9.3" font-weight="800" fill="#059669" text-anchor="middle">Thuần chủng trắng: AAbb, aaBB, aabb</text>` : ''}
          ${st === 4 ? `<rect x="278" y="189" width="214" height="34" rx="7" fill="#10b981"/><text x="385" y="210" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">P(Thuần chủng | Trắng) = 3/7 ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Kéo thanh lọc 16 ô Punnett để đối chiếu 9 ô hoa đỏ thẫm và 7 ô hoa trắng',
            'Bước 1: Con đường 2 enzyme đòi hỏi cả A và B để tạo màu đỏ; thiếu 1 trong 2 đều trắng',
            'Bước 2: Chọn ngẫu nhiên 1 cây hoa trắng → làm mờ 9 ô đỏ, giữ lại đúng 7 ô trắng',
            'Bước 3: Trên đường chéo chính có 3 ô trắng thuần chủng là AAbb, aaBB và aabb (không chỉ aabb!)',
            'Bước 4: Xác suất cây hoa trắng F₂ thuần chủng là 3/7 ★'
          ])}
        `;
        const readout = st < 4
          ? `Đang xem <b>${['toàn bộ 16 ô F₂', 'riêng 7 ô hoa trắng', 'đường chéo 4 ô đồng hợp tử'][fMode]}</b> trên khung Punnett <code>4 × 4</code>.`
          : `Trong <code>7</code> phần hoa trắng có <code>3</code> dòng thuần chủng (<code>1 AAbb + 1 aaBB + 1 aabb</code>) ⇒ xác suất bằng <b>3/7</b>.`;
        return { svg, readout };
      }
    });
  };

  /* Variant 204-2: Pumpkin 9:6:1 Cross AaBb x Aabb */
  window.VARIANT_STAGE_CAPTIONS['204-2'] = {
    title: 'Tương Tác Bổ Sung 9 : 6 : 1 Hình Dạng Quả Bí Ngô Trong Phép Lai AaBb × Aabb',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt tổng số quả bí thu hoạch để quan sát phân bố 3 hình dạng quả (Dẹt – Tròn – Dài) từ phép lai <code>AaBb × Aabb</code>.',
      '👣 <b>Bước 1/4:</b> Tách thành hai phép lai 1 cặp gen độc lập: <code>(Aa × Aa → 3/4 A– : 1/4 aa)</code> nhân với <code>(Bb × bb → 1/2 B– : 1/2 bb)</code>.',
      '🔎 <b>Bước 2/4:</b> Quả tròn gồm <b>hai nhóm kiểu gen</b> chỉ có 1 loại alen trội: nhóm <code>A–bb</code> và nhóm <code>aaB–</code> (đừng bỏ sót <code>aaBb</code>!).',
      '📐 <b>Bước 3/4:</b> Cộng xác suất hai nhóm quả tròn: <code>P(A–bb) = (3/4)(1/2) = 3/8</code> và <code>P(aaB–) = (1/4)(1/2) = 1/8</code> ⇒ Tổng <code>4/8 = 1/2</code>!',
      '🎯 <b>Bước 4/4:</b> Trên tổng <code>320</code> quả bí thu hoạch, số quả bí tròn theo lý thuyết là <code>320 × 1/2 =</code> <b>160 quả</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['204-2'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Bảng nhân phân ly độc lập phép lai bí ngô AaBb lai Aabb tương tác 9:6:1',
      sliderLabel: 'Tổng số quả bí thu hoạch ở đời con N:',
      min: 80, max: 400, step: 80, initVal: 240,
      formatVal: (n) => `N = ${n} quả`,
      stagePreset: (st) => st === 0 ? { val: 240 } : { val: 320 },
      render: (st, totalQ) => {
        const qDet = (3 / 8) * totalQ;
        const qTron = (4 / 8) * totalQ;
        const qDai = (1 / 8) * totalQ;

        const svg = `
          ${svgTopBar('Phép Lai Bí Ngô: AaBb (Dẹt) × Aabb (Tròn)', 'Tương tác 9 : 6 : 1')}
          <rect x="16" y="40" width="238" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="135" y="58" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Ma trận tích (Aa×Aa) × (Bb×bb)</text>
          <text x="114" y="78" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">1/2 Bb (B–)</text>
          <text x="196" y="78" font-size="9.2" font-weight="800" fill="#7c3aed" text-anchor="middle">1/2 bb</text>
          <text x="48" y="114" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">3/4 A–</text>
          <text x="48" y="168" font-size="9.2" font-weight="800" fill="#7c3aed" text-anchor="middle">1/4 aa</text>

          <rect x="76" y="88" width="76" height="46" rx="6" fill="rgba(217,119,6,0.16)" stroke="#d97706" stroke-width="1.5"/>
          <text x="114" y="108" font-size="9.4" font-weight="900" fill="#d97706" text-anchor="middle">3/8 A–Bb</text>
          <text x="114" y="124" font-size="9.1" font-weight="750" fill="var(--fg)" text-anchor="middle">Quả Dẹt</text>

          <rect x="158" y="88" width="76" height="46" rx="6" fill="rgba(16,185,129,0.20)" stroke="#059669" stroke-width="2"/>
          <text x="196" y="108" font-size="9.4" font-weight="900" fill="#059669" text-anchor="middle">3/8 A–bb</text>
          <text x="196" y="124" font-size="9.1" font-weight="800" fill="#059669" text-anchor="middle">Quả Tròn (1)</text>

          <rect x="76" y="142" width="76" height="46" rx="6" fill="rgba(16,185,129,0.20)" stroke="#059669" stroke-width="2"/>
          <text x="114" y="162" font-size="9.4" font-weight="900" fill="#059669" text-anchor="middle">1/8 aaBb</text>
          <text x="114" y="178" font-size="9.1" font-weight="800" fill="#059669" text-anchor="middle">Quả Tròn (2)</text>

          <rect x="158" y="142" width="76" height="46" rx="6" fill="var(--card-alt)" stroke="var(--border-bright)" stroke-width="1.4"/>
          <text x="196" y="162" font-size="9.4" font-weight="900" fill="var(--fg)" text-anchor="middle">1/8 aabb</text>
          <text x="196" y="178" font-size="9.1" font-weight="750" fill="var(--muted)" text-anchor="middle">Quả Dài</text>

          <text x="135" y="216" font-size="9.2" font-weight="800" fill="#059669" text-anchor="middle">Hai ô chéo màu lục đều cho Quả Tròn!</text>

          <rect x="264" y="40" width="242" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="385" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Tỉ lệ phân ly: 3 Dẹt : 4 Tròn : 1 Dài</text>
          <rect x="280" y="72" width="210" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="385" y="92" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? '(3/4 A– : 1/4 aa) × (1/2 B– : 1/2 bb)' : `Thử N = ${totalQ}: ${qDet} dẹt, ${qDai} dài`}</text>

          ${st >= 3 ? `<rect x="280" y="112" width="210" height="34" rx="6" fill="rgba(5,150,105,0.12)" stroke="#059669"/><text x="385" y="133" font-size="9.5" font-weight="800" fill="#059669" text-anchor="middle">P(Tròn) = 3/8 + 1/8 = 4/8 = 1/2</text>` : ''}
          ${st === 4 ? `<rect x="280" y="158" width="210" height="38" rx="7" fill="#10b981"/><text x="385" y="182" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">320 × (1/2) = 160 quả tròn ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Quan sát bảng tích 2×2 gọn nhẹ thay cho việc vẽ 8 dòng giao tử rời rạc',
            'Bước 1: Tách cặp A (Aa×Aa → 3/4 A– : 1/4 aa) và cặp B (Bb×bb → 1/2 Bb : 1/2 bb)',
            'Bước 2: Gom đủ cả 2 ô quả tròn gồm 3/8 A–bb và 1/8 aaBb',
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
      '🖼️ <b>Bước 0/4:</b> Kéo thanh trượt số alen trội <code>k (0..6)</code> có mặt trong kiểu gen <code>F₂</code> để quan sát phân bố chiều cao cây ngô từ <code>120 cm</code> đến <code>180 cm</code>.',
      '👣 <b>Bước 1/4:</b> <code>F₁</code> dị hợp 3 cặp gen (<code>AaBbDd</code>) tự thụ phấn tạo ra <code>4³ = 64</code> tổ hợp giao tử với <code>2n = 6</code> vị trí alen.',
      '🔎 <b>Bước 2/4:</b> Cây cao <code>150 cm</code> tăng thêm <code>30 cm</code> so với mốc lặn <code>120 cm</code> (<code>10 cm/alen</code>) ⇒ Cần đúng <code>k = 3</code> alen trội!',
      '📐 <b>Bước 3/4:</b> Số tổ hợp chứa đúng <code>3</code> alen trội trong <code>6</code> vị trí là hệ số trung tâm Tam giác Pascal: <code>C(6, 3) = 20</code> phần trên <code>64</code>.',
      '🎯 <b>Bước 4/4:</b> Rút gọn phân số <code>20 ÷ 64</code> chốt tỉ lệ cây cao <code>150 cm</code> ở <code>F₂</code> bằng <b>5/16</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['204-3'] = function (mountEl) {
    const binom6 = [1, 6, 15, 20, 15, 6, 1];
    createBioLab(mountEl, {
      aria: 'Biểu đồ phân phối nhị thức tương tác cộng gộp 3 cặp gen quy định chiều cao cây ngô',
      sliderLabel: 'Số alen trội k trong kiểu gen F₂ (Chiều cao 120 + 10k cm):',
      min: 0, max: 6, step: 1, initVal: 2,
      formatVal: (k) => `k = ${k} alen trội → Cao ${120 + 10 * k} cm`,
      stagePreset: (st) => st <= 1 ? { val: 2 } : { val: 3 },
      render: (st, kSel) => {
        const bars = binom6.map((cnt, k) => {
          const x = 36 + k * 31;
          const bh = Math.round((cnt / 20) * 116);
          const y = 198 - bh;
          const isAct = k === kSel;
          const fill = (st === 4 && k === 3) ? '#10b981' : (isAct ? '#0284c7' : 'rgba(2,132,199,0.25)');
          return `
            <rect x="${x}" y="${y}" width="24" height="${bh}" rx="4" fill="${fill}" stroke="#0284c7" stroke-width="${isAct ? '1.8' : '1'}"/>
            <text x="${x + 12}" y="${y - 5}" font-size="8.9" font-weight="800" fill="var(--fg)" text-anchor="middle">${cnt}</text>
            <text x="${x + 12}" y="213" font-size="8.9" font-weight="750" fill="var(--muted)" text-anchor="middle">${120 + 10 * k}</text>
          `;
        }).join('');

        const svg = `
          ${svgTopBar('Phân Phối Nhị Thức Cộng Gộp F₂ (AaBbDd × AaBbDd → 64 Tổ Hợp)', 'H = 120 + 10k cm')}
          <rect x="16" y="40" width="246" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="139" y="58" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Số tổ hợp C(6, k) theo chiều cao (cm)</text>
          <line x1="28" y1="198" x2="254" y2="198" stroke="var(--fg)" stroke-width="1.2"/>
          ${bars}
          <text x="139" y="229" font-size="9" font-weight="700" fill="var(--muted)" text-anchor="middle">Hàng Pascal bậc 6: 1 – 6 – 15 – 20 – 15 – 6 – 1</text>

          <rect x="270" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="388" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Tính tỉ lệ cây cao 150 cm</text>
          <rect x="284" y="72" width="208" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="388" y="92" font-size="9.4" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? '3 cặp gen dị hợp ⇒ 6 vị trí alen (4³ = 64)' : `Mức k=${kSel}: cao ${120 + 10 * kSel} cm (${binom6[kSel]}/64)`}</text>

          ${st >= 2 ? `<rect x="284" y="111" width="208" height="32" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="388" y="131" font-size="9.4" font-weight="800" fill="#7c3aed" text-anchor="middle">120 + 10k = 150 ⇒ Cần k = 3 alen trội</text>` : ''}
          ${st >= 3 ? `<rect x="284" y="150" width="208" height="30" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="388" y="169" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">C(6, 3) ÷ 64 = 20 ÷ 64</text>` : ''}
          ${st === 4 ? `<rect x="284" y="187" width="208" height="35" rx="7" fill="#10b981"/><text x="388" y="209" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">Rút gọn = 5/16 ★</text>` : ''}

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

  /* Variant 204-4: Morgan Sex-Linked Cross Aa X^W X^w x Aa X^W Y */
  window.VARIANT_STAGE_CAPTIONS['204-4'] = {
    title: 'Di Truyền Liên Kết Giới Tính X Ở Ruồi Giấm Morgan (Aa XᵂXʷ × Aa XᵂY)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chuyển qua 4 ô tổ hợp giới tính của phép lai màu mắt <code>XᵂXʷ × XᵂY</code> kết hợp phân ly màu thân <code>Aa × Aa</code>.',
      '👣 <b>Bước 1/4:</b> Cặp gen màu thân trên NST thường: <code>Aa × Aa</code> cho <code>3/4</code> thân xám (<code>A–</code>) và <code>1/4</code> thân đen (<code>aa</code>).',
      '🔎 <b>Bước 2/4:</b> Cặp gen màu mắt trên NST <code>X</code>: <code>XᵂXʷ × XᵂY</code> cho <code>1/4 XᵂXᵂ : 1/4 XᵂXʷ : 1/4 XᵂY : 1/4 XʷY</code>.',
      '📐 <b>Bước 3/4:</b> Cá thể <b>ruồi đực mắt trắng</b> (<code>XʷY</code>) chiếm đúng <code>1/4</code> tổng số con (đã bao gồm giới tính đực — không nhân <code>1/2</code> nữa!).',
      '🎯 <b>Bước 4/4:</b> Nhân hai cặp độc lập: <code>(3/4) × (1/4) = 3/16 =</code> <b>18,75%</b> tổng số ruồi <code>F₁</code>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['204-4'] = function (mountEl) {
    const sexCells = [
      { gt: 'XᵂXᵂ', desc: '♀ Mắt đỏ (1/4)', col: '#dc2626' },
      { gt: 'XᵂXʷ', desc: '♀ Mắt đỏ (1/4)', col: '#dc2626' },
      { gt: 'XᵂY', desc: '♂ Mắt đỏ (1/4)', col: '#dc2626' },
      { gt: 'XʷY', desc: '♂ Mắt trắng (1/4)', col: '#0284c7' }
    ];
    createBioLab(mountEl, {
      aria: 'Sơ đồ lai ruồi giấm Morgan kết hợp NST thường Aa và NST giới tính XW Xw',
      sliderLabel: 'Soi từng tổ hợp NST giới tính ở F₁:',
      min: 0, max: 3, step: 1, initVal: 0,
      formatVal: (idx) => `${sexCells[idx].gt} — ${sexCells[idx].desc}`,
      stagePreset: (st) => st <= 1 ? { val: 0 } : { val: 3 },
      render: (st, idxSel) => {
        const boxHtml = sexCells.map((sc, i) => {
          const x = 32 + (i % 2) * 106, y = 78 + Math.floor(i / 2) * 62;
          const act = i === idxSel || (st >= 3 && i === 3);
          return `
            <rect x="${x}" y="${y}" width="98" height="52" rx="7" fill="${i === 3 && st === 4 ? 'rgba(16,185,129,0.22)' : 'var(--card-alt)'}" stroke="${i === 3 && st === 4 ? '#10b981' : (act ? sc.col : 'var(--border)')}" stroke-width="${act ? '2.2' : '1.2'}"/>
            <text x="${x + 49}" y="${y + 23}" font-size="10.5" font-weight="900" fill="${sc.col}" text-anchor="middle">${sc.gt}</text>
            <text x="${x + 49}" y="${y + 41}" font-size="8.9" font-weight="750" fill="var(--fg)" text-anchor="middle">${sc.desc}</text>
          `;
        }).join('');

        const svg = `
          ${svgTopBar('Ruồi Giấm Morgan: ♀ Aa XᵂXʷ (Xám, Đỏ) × ♂ Aa XᵂY (Xám, Đỏ)', 'Đực = XY')}
          <rect x="16" y="40" width="236" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="134" y="58" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Khung giới tính: ♀ XᵂXʷ × ♂ XᵂY</text>
          ${boxHtml}
          <text x="134" y="220" font-size="9.1" font-weight="750" fill="#0284c7" text-anchor="middle">Mắt trắng chỉ xuất hiện ở giới đực XʷY!</text>

          <rect x="262" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="384" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Ghép NST thường × NST giới tính</text>
          <rect x="278" y="72" width="212" height="32" rx="6" fill="var(--card-alt)" stroke="#059669"/>
          <text x="384" y="92" font-size="9.5" font-weight="800" fill="#059669" text-anchor="middle">${st >= 1 ? 'Màu thân Aa × Aa → 3/4 Thân xám (A–)' : 'Cặp Aa phân ly độc lập với cặp XX/XY'}</text>

          ${st >= 2 ? `<rect x="278" y="111" width="212" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/><text x="384" y="131" font-size="9.5" font-weight="800" fill="#0284c7" text-anchor="middle">Đực mắt trắng P(XʷY) = 1/4 tổng F₁</text>` : ''}
          ${st >= 3 ? `<rect x="278" y="150" width="212" height="30" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="384" y="169" font-size="9.4" font-weight="800" fill="#d97706" text-anchor="middle">P(A– XʷY) = (3/4) × (1/4) = 3/16</text>` : ''}
          ${st === 4 ? `<rect x="278" y="187" width="212" height="35" rx="7" fill="#10b981"/><text x="384" y="209" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">Tỉ lệ = 3/16 = 18,75% ★</text>` : ''}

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
  function pedNode(x, y, sex, affected, label, subTxt, highlight) {
    const fill = affected ? '#dc2626' : (highlight ? 'rgba(16,185,129,0.22)' : 'var(--card-alt)');
    const stroke = affected ? '#991b1b' : (highlight ? '#10b981' : 'var(--fg)');
    const sw = highlight ? '2.4' : '1.7';
    const shape = sex === 'M'
      ? `<rect x="${x - 13}" y="${y - 13}" width="26" height="26" rx="3" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
      : (sex === 'F'
        ? `<circle cx="${x}" cy="${y}" r="13" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
        : `<polygon points="${x},${y - 14} ${x + 14},${y} ${x},${y + 14} ${x - 14},${y}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`);
    return `
      ${shape}
      <text x="${x}" y="${y + 4}" font-size="9" font-weight="900" fill="${affected ? '#ffffff' : 'var(--fg)'}" text-anchor="middle">${label}</text>
      ${subTxt ? `<text x="${x}" y="${y + 26}" font-size="8.9" font-weight="800" fill="${highlight ? '#059669' : '#0284c7'}" text-anchor="middle">${subTxt}</text>` : ''}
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
          ${svgTopBar('Phả Hệ 3 Thế Hệ Bệnh Bạch Tạng (a Lặn NST Thường)', '□ Nam • ○ Nữ • Đỏ: Bệnh aa')}
          <rect x="16" y="40" width="286" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <line x1="62" y1="70" x2="122" y2="70" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="92" y1="70" x2="92" y2="108" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="58" y1="108" x2="126" y2="108" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="58" y1="108" x2="58" y2="122" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="126" y1="108" x2="126" y2="122" stroke="var(--fg)" stroke-width="1.5"/>

          <line x1="196" y1="70" x2="256" y2="70" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="226" y1="70" x2="226" y2="108" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="192" y1="108" x2="260" y2="108" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="192" y1="108" x2="192" y2="122" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="260" y1="108" x2="260" y2="122" stroke="var(--fg)" stroke-width="1.5"/>

          <line x1="126" y1="135" x2="192" y2="135" stroke="#0284c7" stroke-width="2"/>
          <line x1="159" y1="135" x2="159" y2="184" stroke="#0284c7" stroke-width="2"/>

          ${pedNode(62, 70, 'M', false, 'I-1', st >= 1 ? 'Aa' : '', fIdx === 1)}
          ${pedNode(122, 70, 'F', false, 'I-2', st >= 1 ? 'Aa' : '', fIdx === 1)}
          ${pedNode(196, 70, 'M', false, 'I-3', st >= 1 ? 'Aa' : '', fIdx === 1)}
          ${pedNode(256, 70, 'F', false, 'I-4', st >= 1 ? 'Aa' : '', fIdx === 1)}

          ${pedNode(58, 135, 'F', true, 'II-1', 'aa', fIdx === 2)}
          ${pedNode(126, 135, 'M', false, 'II-2', st >= 2 ? '2/3 Aa' : '', fIdx === 3 || st === 2)}
          ${pedNode(192, 135, 'F', false, 'II-3', st >= 2 ? '2/3 Aa' : '', fIdx === 3 || st === 2)}
          ${pedNode(260, 135, 'M', true, 'II-4', 'aa', fIdx === 2)}

          ${pedNode(159, 198, 'F', false, 'III-1', st === 4 ? '♀ aa = 1/18' : '♀ ?', fIdx === 4 || st === 4)}

          <rect x="310" y="40" width="196" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="408" y="58" font-size="10" font-weight="800" fill="var(--fg)" text-anchor="middle">Chuỗi xác suất Mendel</text>
          <rect x="322" y="70" width="172" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="408" y="90" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'I-1..I-4 đều là Aa (100%)' : 'Soi phả hệ từ thế hệ con bệnh'}</text>

          ${st >= 2 ? `<rect x="322" y="109" width="172" height="32" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="408" y="129" font-size="9.2" font-weight="800" fill="#7c3aed" text-anchor="middle">P(II-2=Aa) = P(II-3=Aa) = 2/3</text>` : ''}
          ${st >= 3 ? `<rect x="322" y="148" width="172" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="408" y="168" font-size="9.2" font-weight="800" fill="#d97706" text-anchor="middle">P(aa) = (2/3)×(2/3)×(1/4) = 1/9</text>` : ''}
          ${st === 4 ? `<rect x="322" y="188" width="172" height="34" rx="7" fill="#10b981"/><text x="408" y="209" font-size="10" font-weight="900" fill="#ffffff" text-anchor="middle">♀ Bạch tạng = 1/18 ★</text>` : ''}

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

          <line x1="88" y1="70" x2="164" y2="70" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="126" y1="70" x2="126" y2="108" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="82" y1="108" x2="168" y2="108" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="82" y1="108" x2="82" y2="122" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="168" y1="108" x2="168" y2="122" stroke="var(--fg)" stroke-width="1.5"/>

          <line x1="168" y1="135" x2="238" y2="135" stroke="#0284c7" stroke-width="2"/>
          <line x1="203" y1="135" x2="203" y2="184" stroke="#0284c7" stroke-width="2"/>

          ${pedNode(88, 70, 'M', false, 'I-1', st >= 1 ? 'XᴴY' : '', fIdx === 1)}
          ${pedNode(164, 70, 'F', false, 'I-2', st >= 1 ? 'XᴴXʰ' : '', fIdx === 1)}
          ${pedNode(82, 135, 'M', true, 'II-1', 'XʰY', fIdx === 1)}
          ${pedNode(168, 135, 'F', false, 'II-2', st >= 2 ? '1/2 XᴴXʰ' : '', fIdx === 2 || st === 2)}
          ${pedNode(238, 135, 'M', false, 'II-3', st >= 1 ? 'XᴴY' : '', fIdx === 2)}
          ${pedNode(203, 198, 'U', false, 'III-1', st === 4 ? 'P = 1/8 ★' : '?', fIdx === 3 || st === 4)}

          <rect x="298" y="40" width="208" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="402" y="58" font-size="10" font-weight="800" fill="var(--fg)" text-anchor="middle">Khác biệt vàng: 1/2 vs 2/3!</text>
          <rect x="310" y="70" width="184" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="402" y="90" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'II-1 (XʰY) ⇒ Mẹ I-2 là XᴴXʰ' : 'Nam bình thường luôn là XᴴY'}</text>

          ${st >= 2 ? `<rect x="310" y="109" width="184" height="34" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="402" y="130" font-size="9.2" font-weight="800" fill="#7c3aed" text-anchor="middle">Con gái II-2: 1/2 XᴴXᴴ : 1/2 XᴴXʰ</text>` : ''}
          ${st >= 3 ? `<rect x="310" y="150" width="184" height="30" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="402" y="169" font-size="9.2" font-weight="800" fill="#d97706" text-anchor="middle">XᴴXʰ × XᴴY → 1/4 con là XʰY</text>` : ''}
          ${st === 4 ? `<rect x="310" y="187" width="184" height="35" rx="7" fill="#10b981"/><text x="402" y="209" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">P(III-1 bị bệnh) = 1/8 ★</text>` : ''}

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

          ${pedNode(52, 68, 'M', false, 'I-1', '', false)}
          ${pedNode(102, 68, 'F', false, 'I-2', '', false)}
          ${pedNode(176, 68, 'M', true, 'I-3', 'aa', false)}
          ${pedNode(228, 68, 'F', false, 'I-4', '', false)}

          ${pedNode(48, 131, 'F', true, 'II-1', 'aa', false)}
          ${pedNode(108, 131, 'M', false, 'II-2', st >= 1 ? '1/3:2/3' : '', bMode >= 1)}
          ${pedNode(202, 131, 'F', false, 'II-3', st >= 1 ? '100%Aa' : '', bMode >= 1)}

          ${pedNode(122, 197, 'U', false, 'III-1', '', st === 4)}
          ${pedNode(188, 197, 'U', false, 'III-2', '', st === 4)}

          <rect x="274" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="390" y="58" font-size="10" font-weight="800" fill="var(--fg)" text-anchor="middle">Phân hoạch kiểu gen bố mẹ</text>
          <rect x="286" y="70" width="208" height="34" rx="6" fill="${bMode === 1 ? 'rgba(2,132,199,0.14)' : 'var(--card-alt)'}" stroke="#0284c7"/>
          <text x="390" y="91" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 2 ? 'TH1 (1/3): AA × Aa → P(2 BT) = 1² = 1' : 'Bố II-2 là AA (1/3) hoặc Aa (2/3)'}</text>

          <rect x="286" y="111" width="208" height="34" rx="6" fill="${bMode === 2 ? 'rgba(124,58,237,0.14)' : 'var(--card-alt)'}" stroke="#7c3aed"/>
          <text x="390" y="132" font-size="9.2" font-weight="800" fill="#7c3aed" text-anchor="middle">${st >= 3 ? 'TH2 (2/3): Aa × Aa → P(2 BT) = (3/4)²' : 'Mẹ II-3 chắc chắn 100% là Aa'}</text>

          ${st >= 3 && st < 4 ? `<rect x="286" y="153" width="208" height="34" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="390" y="174" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">Tổng = 1/3 × 1 + 2/3 × 9/16</text>` : ''}
          ${st === 4 ? `<rect x="286" y="155" width="208" height="64" rx="7" fill="#10b981"/><text x="390" y="181" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">P(Cả 2 con BT) = 17/24 ★</text><text x="390" y="203" font-size="9.1" font-weight="800" fill="#ffffff" text-anchor="middle">(Khác hẳn bẫy sai 25/36!)</text>` : ''}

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
          ${svgTopBar('Phả Hệ Kép: Nhóm Máu ABO (Iᴬ = Iᴮ > Iᴼ) × Bạch Tạng (A > a)', '2 cặp NST khác nhau')}
          <rect x="16" y="40" width="252" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <line x1="74" y1="68" x2="74" y2="118" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="208" y1="68" x2="208" y2="118" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="74" y1="131" x2="208" y2="131" stroke="#0284c7" stroke-width="2"/>
          <line x1="141" y1="131" x2="141" y2="184" stroke="#0284c7" stroke-width="2"/>

          ${pedNode(74, 68, 'M', true, 'Bố', 'Máu O, aa', false)}
          ${pedNode(208, 68, 'F', true, 'Mẹ', 'Máu O, aa', false)}
          ${pedNode(74, 131, 'M', false, 'Chồng', st >= 1 ? 'IᴬIᴼ Aa' : 'Máu A, BT', st >= 1)}
          ${pedNode(208, 131, 'F', false, 'Vợ', st >= 2 ? 'IᴮIᴼ Aa' : 'Máu B, BT', st >= 2)}
          ${pedNode(141, 198, 'U', false, 'Con', st === 4 ? 'AB, BT: 3/16' : bgNames[bgIdx], st === 4)}

          <rect x="278" y="40" width="228" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="392" y="58" font-size="10" font-weight="800" fill="var(--fg)" text-anchor="middle">Chốt kiểu gen 100% không hệ số 2/3!</text>
          <rect x="290" y="70" width="204" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="392" y="90" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'Chồng: IᴬIᴼ Aa (nhận Iᴼ, a từ bố)' : 'Bố chồng máu O, aa chỉ truyền (Iᴼ a)'}</text>

          ${st >= 2 ? `<rect x="290" y="109" width="204" height="32" rx="6" fill="var(--card-alt)" stroke="#7c3aed"/><text x="392" y="129" font-size="9.2" font-weight="800" fill="#7c3aed" text-anchor="middle">Vợ: IᴮIᴼ Aa (nhận Iᴼ, a từ mẹ)</text>` : ''}
          ${st >= 3 ? `<rect x="290" y="148" width="204" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="392" y="168" font-size="9.2" font-weight="800" fill="#d97706" text-anchor="middle">P(Máu AB) = 1/4  |  P(Da thường) = 3/4</text>` : ''}
          ${st === 4 ? `<rect x="290" y="187" width="204" height="35" rx="7" fill="#10b981"/><text x="392" y="209" font-size="10.2" font-weight="900" fill="#ffffff" text-anchor="middle">P(AB, bình thường) = 3/16 ★</text>` : ''}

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
    '🖼️ <b>Bước 0/4:</b> Bấm chọn hoặc kéo thanh trượt soi từng tầng của Tháp năng lượng đồng cỏ (<code>kcal/m²/năm</code>) và dòng nhiệt hô hấp thất thoát.',
    '👣 <b>Bước 1/4:</b> Ánh xạ chuẩn thuật ngữ: Bậc dinh dưỡng cấp 1 = SVSX (<code>2,0×10⁶</code>); Bậc dinh dưỡng cấp 2 = SVTT bậc 1 (<code>2,4×10⁵</code>).',
    '🔎 <b>Bước 2/4:</b> Bậc dinh dưỡng cấp 3 chính là <b>Sinh vật tiêu thụ bậc 2</b> (Chim ăn côn trùng) với <code>E₃ = 3,0×10⁴ kcal/m²/năm</code>!',
    '📐 <b>Bước 3/4:</b> Lập tỉ số hiệu suất sinh thái Lindeman giữa bậc cấp 3 và bậc cấp 2: <code>H = (3,0×10⁴ ÷ 2,4×10⁵) × 100% = (30 ÷ 240) × 100%</code>.',
    '🎯 <b>Bước 4/4:</b> Rút gọn <code>(1 ÷ 8) × 100%</code> chốt hiệu suất sinh thái <b>H = 12,5%</b>!'
  ];

  window.VIZ_REGISTRY['bio_206_energy10'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Tháp năng lượng sinh thái 3 bậc đồng cỏ và tính hiệu suất sinh thái Lindeman',
      sliderLabel: 'Soi cặp chuyển hóa trên tháp năng lượng:',
      min: 1, max: 3, step: 1, initVal: 1,
      formatVal: (lv) => ['Bậc 1 (Cỏ: 2,0×10⁶)', 'Bậc 2 / Bậc 1 (Côn trùng)', 'Bậc 3 / Bậc 2 (Chim ăn sâu)'][lv - 1],
      stagePreset: (st) => st <= 1 ? { val: 2 } : { val: 3 },
      render: (st, lvSel) => {
        const svg = `
          ${svgTopBar('Tháp Năng Lượng Đồng Cỏ (Đơn vị: kcal/m²/năm)', 'Định luật Lindeman')}
          <rect x="16" y="40" width="244" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="138" y="58" font-size="9.8" font-weight="800" fill="var(--fg)" text-anchor="middle">Tháp năng lượng luôn đáy rộng đỉnh nhọn</text>

          <rect x="86" y="72" width="104" height="36" rx="6" fill="${lvSel === 3 ? 'rgba(16,185,129,0.22)' : 'var(--card-alt)'}" stroke="${st === 4 ? '#10b981' : '#dc2626'}" stroke-width="2"/>
          <text x="138" y="88" font-size="9" font-weight="900" fill="#dc2626" text-anchor="middle">Bậc 3 (SVTT bậc 2)</text>
          <text x="138" y="102" font-size="9.2" font-weight="800" fill="var(--fg)" text-anchor="middle">E₃ = 3,0 × 10⁴</text>

          <rect x="58" y="118" width="160" height="38" rx="6" fill="${lvSel >= 2 ? 'rgba(2,132,199,0.16)' : 'var(--card-alt)'}" stroke="#0284c7" stroke-width="2"/>
          <text x="138" y="135" font-size="9.2" font-weight="900" fill="#0284c7" text-anchor="middle">Bậc 2 (SVTT bậc 1)</text>
          <text x="138" y="149" font-size="9.3" font-weight="800" fill="var(--fg)" text-anchor="middle">E₂ = 2,4 × 10⁵</text>

          <rect x="30" y="166" width="216" height="40" rx="6" fill="rgba(5,150,105,0.16)" stroke="#059669" stroke-width="2"/>
          <text x="138" y="183" font-size="9.3" font-weight="900" fill="#059669" text-anchor="middle">Bậc 1 (SV Sản Xuất — Cỏ)</text>
          <text x="138" y="199" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">E₁ = 2,0 × 10⁶</text>

          <rect x="268" y="40" width="238" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="387" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Ánh xạ Bậc dinh dưỡng &amp; Hiệu suất</text>
          <rect x="282" y="70" width="210" height="34" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="387" y="91" font-size="9.2" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'Bậc DD cấp 2 = SVTT 1 = 240 000' : 'Cẩn thận lệch chỉ số SVTT và Bậc DD!'}</text>

          ${st >= 2 ? `<rect x="282" y="111" width="210" height="32" rx="6" fill="var(--card-alt)" stroke="#dc2626"/><text x="387" y="131" font-size="9.3" font-weight="800" fill="#dc2626" text-anchor="middle">Bậc DD cấp 3 = SVTT 2 = 30 000</text>` : ''}
          ${st >= 3 ? `<rect x="282" y="150" width="210" height="30" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="387" y="169" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">H = (30 000 ÷ 240 000) × 100%</text>` : ''}
          ${st === 4 ? `<rect x="282" y="187" width="210" height="35" rx="7" fill="#10b981"/><text x="387" y="209" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">Hiệu suất H = 12,5% ★</text>` : ''}

          ${svgStageBanner(st, [
            'Bước 0: Soi 3 tầng tháp năng lượng để thấy ~88% năng lượng tỏa nhiệt qua mỗi bậc chuyển tiếp',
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
    title: 'Giản Đồ Dòng Năng Lượng Sâu Ăn Lá: Ăn Vào (I) = Phân (F) + Đồng Hóa (A = R + P)',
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
      stagePreset: (st) => st <= 1 ? { val: 1120 } : { val: 1280 },
      render: (st, rSlider) => {
        const R = st >= 2 ? 1280 : rSlider;
        const I = 4000, F = 2400, A = 1600;
        const P = A - R;

        const svg = `
          ${svgTopBar('Ngân Sách Năng Lượng Quần Thể Sâu Ăn Lá (kcal/m²)', 'I = F + A  •  A = R + P')}
          <rect x="16" y="40" width="248" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="140" y="58" font-size="9.6" font-weight="800" fill="var(--fg)" text-anchor="middle">Giản đồ rẽ nhánh Sankey (I = 4000)</text>

          <rect x="28" y="96" width="62" height="72" rx="6" fill="rgba(5,150,105,0.22)" stroke="#059669" stroke-width="1.8"/>
          <text x="59" y="128" font-size="9.2" font-weight="900" fill="#059669" text-anchor="middle">Ăn vào I</text>
          <text x="59" y="144" font-size="9.4" font-weight="800" fill="var(--fg)" text-anchor="middle">4000</text>

          <path d="M90,148 L142,184" stroke="#d97706" stroke-width="2.4"/>
          <rect x="142" y="168" width="108" height="36" rx="6" fill="rgba(217,119,6,0.16)" stroke="#d97706"/>
          <text x="196" y="190" font-size="9.1" font-weight="800" fill="#d97706" text-anchor="middle">Phân thải F = 2400</text>

          <path d="M90,114 L122,96" stroke="#0284c7" stroke-width="2.4"/>
          <rect x="122" y="74" width="62" height="48" rx="6" fill="rgba(2,132,199,0.18)" stroke="#0284c7" stroke-width="1.6"/>
          <text x="153" y="95" font-size="9" font-weight="900" fill="#0284c7" text-anchor="middle">Đồng hóa</text>
          <text x="153" y="110" font-size="9.2" font-weight="800" fill="var(--fg)" text-anchor="middle">A = 1600</text>

          <line x1="184" y1="86" x2="198" y2="76" stroke="#dc2626" stroke-width="2"/>
          <rect x="198" y="64" width="56" height="28" rx="5" fill="rgba(220,38,38,0.15)" stroke="#dc2626"/>
          <text x="226" y="82" font-size="8.9" font-weight="800" fill="#dc2626" text-anchor="middle">R=${R}</text>

          <line x1="184" y1="108" x2="198" y2="118" stroke="#10b981" stroke-width="2"/>
          <rect x="198" y="106" width="56" height="30" rx="5" fill="rgba(16,185,129,0.22)" stroke="#059669"/>
          <text x="226" y="125" font-size="9" font-weight="900" fill="#059669" text-anchor="middle">P=${P}</text>

          <rect x="274" y="40" width="232" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="390" y="58" font-size="10.2" font-weight="800" fill="var(--fg)" text-anchor="middle">Tính hiệu suất sản xuất ròng NPE</text>
          <rect x="286" y="70" width="208" height="32" rx="6" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="390" y="90" font-size="9.3" font-weight="800" fill="#0284c7" text-anchor="middle">${st >= 1 ? 'Đồng hóa A = I − F = 4000 − 2400 = 1600' : 'Phân F = 2400 chưa hề đi qua thành ruột!'}</text>

          ${st >= 2 ? `<rect x="286" y="109" width="208" height="32" rx="6" fill="var(--card-alt)" stroke="#059669"/><text x="390" y="129" font-size="9.3" font-weight="800" fill="#059669" text-anchor="middle">Sản lượng P = A − R = 1600 − 1280 = 320</text>` : ''}
          ${st >= 3 ? `<rect x="286" y="148" width="208" height="32" rx="6" fill="rgba(217,119,6,0.12)" stroke="#d97706"/><text x="390" y="168" font-size="9.3" font-weight="800" fill="#d97706" text-anchor="middle">NPE = (P ÷ A) × 100% = 320 ÷ 1600</text>` : ''}
          ${st === 4 ? `<rect x="286" y="187" width="208" height="35" rx="7" fill="#10b981"/><text x="390" y="209" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">Hiệu suất NPE = 20% ★</text>` : ''}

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
      stagePreset: (st) => st <= 1 ? { val: 28 } : { val: 36 },
      render: (st, raSlider) => {
        const raPct = st >= 2 ? 36 : raSlider;
        const gpp = 25;
        const npp = gpp * (1 - raPct / 100);
        const cow = npp * 0.10;

        const svg = `
          ${svgTopBar('Chuỗi Năng Lượng 1 ha Ngô: PAR (1250) → GPP → NPP → Đàn Bò', 'Đơn vị: triệu kcal')}
          <rect x="16" y="40" width="488" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <rect x="28" y="82" width="96" height="68" rx="8" fill="rgba(245,158,11,0.16)" stroke="#d97706" stroke-width="1.8"/>
          <text x="76" y="108" font-size="9.5" font-weight="900" fill="#d97706" text-anchor="middle">Bức xạ PAR</text>
          <text x="76" y="128" font-size="10" font-weight="800" fill="var(--fg)" text-anchor="middle">1250 triệu</text>

          <path d="M126,116 L152,116" stroke="#059669" stroke-width="2.2"/>
          <text x="139" y="108" font-size="8.9" font-weight="800" fill="#059669" text-anchor="middle">2%</text>

          <rect x="154" y="82" width="96" height="68" rx="8" fill="rgba(16,185,129,0.16)" stroke="#059669" stroke-width="1.8"/>
          <text x="202" y="108" font-size="9.5" font-weight="900" fill="#059669" text-anchor="middle">Sơ cấp thô GPP</text>
          <text x="202" y="128" font-size="10.2" font-weight="900" fill="var(--fg)" text-anchor="middle">${st >= 1 ? '25 triệu' : '2% × PAR'}</text>
          <path d="M202,150 L202,184" stroke="#dc2626" stroke-width="1.8"/>
          <text x="202" y="200" font-size="9.1" font-weight="800" fill="#dc2626" text-anchor="middle">Hô hấp Rₐ (${raPct}%)</text>

          <path d="M252,116 L282,116" stroke="#0284c7" stroke-width="2.2"/>
          <text x="267" y="108" font-size="8.9" font-weight="800" fill="#0284c7" text-anchor="middle">${100 - raPct}%</text>

          <rect x="284" y="82" width="94" height="68" rx="8" fill="rgba(2,132,199,0.16)" stroke="#0284c7" stroke-width="1.8"/>
          <text x="331" y="108" font-size="9.5" font-weight="900" fill="#0284c7" text-anchor="middle">Sơ cấp tinh NPP</text>
          <text x="331" y="128" font-size="10.2" font-weight="900" fill="var(--fg)" text-anchor="middle">${npp.toFixed(1)} triệu</text>

          <path d="M380,116 L406,116" stroke="#7c3aed" stroke-width="2.2"/>
          <text x="393" y="108" font-size="8.9" font-weight="800" fill="#7c3aed" text-anchor="middle">10%</text>

          <rect x="408" y="80" width="84" height="72" rx="8" fill="${st === 4 ? '#10b981' : 'rgba(124,58,237,0.15)'}" stroke="${st === 4 ? '#10b981' : '#7c3aed'}" stroke-width="2"/>
          <text x="450" y="108" font-size="9.5" font-weight="900" fill="${st === 4 ? '#ffffff' : '#7c3aed'}" text-anchor="middle">Đàn Bò</text>
          <text x="450" y="130" font-size="10.4" font-weight="900" fill="${st === 4 ? '#ffffff' : 'var(--fg)'}" text-anchor="middle">${st === 4 ? '1,6 triệu ★' : (st === 0 ? '10% NPP' : cow.toFixed(2))}</text>

          <text x="382" y="200" font-size="9.2" font-weight="800" fill="var(--fg)" text-anchor="middle">${st >= 2 ? 'NPP = 25 × 64% = 16 triệu kcal' : 'Gia súc chỉ ăn được sinh khối NPP!'}</text>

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
      '🖼️ <b>Bước 0/4:</b> Bấm chọn hoặc kéo thanh trượt soi từng dòng Nitơ quanh đường biên "Bể Nitơ khoáng khả dụng trong đất <code>{NH₄⁺ + NO₃⁻}</code>".',
      '👣 <b>Bước 1/4:</b> Cộng <code>3</code> dòng ĐI VÀO cắt qua biên: Cố định đạm *Rhizobium* (<code>140</code>) + Amôn hóa mùn (<code>85</code>) + Mưa dông (<code>15</code>) = <code>240 kg N/ha</code>.',
      '🔎 <b>Bước 2/4:</b> Phát hiện bẫy: Quá trình <b>nitrat hóa</b> (<code>90 kg N</code> từ <code>NH₄⁺ → NO₃⁻</code>) nằm trọn BÊN TRONG bể đất nên tổng biến thiên bằng <code>0</code>!',
      '📐 <b>Bước 3/4:</b> Cộng <code>3</code> dòng ĐI RA cắt qua biên: Phản nitrat hóa <code>N₂↑</code> (<code>30</code>) + Rửa trôi (<code>20</code>) + Thu hoạch đậu (<code>165</code>) = <code>215 kg N/ha</code>.',
      '🎯 <b>Bước 4/4:</b> Cán cân nitơ khoáng tích lũy ròng lại trong đất sau 1 năm là <code>ΔN = 240 − 215 =</code> <b>+25 kg N/ha</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['206-4'] = function (mountEl) {
    createBioLab(mountEl, {
      aria: 'Sơ đồ hộp đen cân bằng chu trình nitơ khoáng NH4+ và NO3- trên cánh đồng đậu tương',
      sliderLabel: 'Soi từng nhóm dòng chảy trong chu trình Nitơ:',
      min: 0, max: 3, step: 1, initVal: 0,
      formatVal: (m) => ['Toàn cảnh chu trình', '3 Dòng đầu vào (+240)', 'Dòng nội bộ Nitrat hóa (±0!)', '3 Dòng đầu ra (−215)'][m],
      stagePreset: (st) => st === 0 ? { val: 0 } : (st === 1 ? { val: 1 } : (st === 2 ? { val: 2 } : { val: 3 })),
      render: (st, fMode) => {
        const hlIn = fMode === 1 || st === 1;
        const hlInt = fMode === 2 || st === 2;
        const hlOut = fMode === 3 || st === 3;

        const svg = `
          ${svgTopBar('Hộp Đen Cân Bằng Bể Nitơ Khoáng Đất {NH₄⁺ + NO₃⁻} (kg N/ha/năm)', 'Luân canh Đậu tương')}
          <rect x="16" y="40" width="488" height="196" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.2"/>

          <rect x="26" y="54" width="132" height="44" rx="6" fill="${hlIn ? 'rgba(16,185,129,0.2)' : 'var(--card-alt)'}" stroke="#059669" stroke-width="${hlIn ? '2.2' : '1.3'}"/>
          <text x="92" y="73" font-size="9.1" font-weight="800" fill="#059669" text-anchor="middle">Rhizobium: +140</text>
          <text x="92" y="89" font-size="9" font-weight="750" fill="var(--fg)" text-anchor="middle">Mùn: +85 • Mưa: +15</text>
          <path d="M160,78 L186,102" stroke="#059669" stroke-width="2.2"/>

          <rect x="188" y="64" width="144" height="122" rx="10" fill="rgba(2,132,199,0.08)" stroke="#0284c7" stroke-width="2.4" stroke-dasharray="6 3"/>
          <text x="260" y="82" font-size="9.5" font-weight="900" fill="#0284c7" text-anchor="middle">BỂ N KHOÁNG ĐẤT</text>
          <rect x="200" y="94" width="50" height="32" rx="5" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="225" y="114" font-size="9.4" font-weight="900" fill="var(--fg)" text-anchor="middle">NH₄⁺</text>
          <rect x="270" y="94" width="50" height="32" rx="5" fill="var(--card-alt)" stroke="#0284c7"/>
          <text x="295" y="114" font-size="9.4" font-weight="900" fill="var(--fg)" text-anchor="middle">NO₃⁻</text>
          <path d="M251,110 L269,110" stroke="${hlInt ? '#d97706' : 'var(--fg)'}" stroke-width="2.2"/>
          <text x="260" y="144" font-size="8.9" font-weight="800" fill="#d97706" text-anchor="middle">Nitrat hóa: 90 kg N</text>
          <text x="260" y="160" font-size="8.9" font-weight="800" fill="${hlInt ? '#dc2626' : 'var(--muted)'}" text-anchor="middle">(Nội bộ bể: Δ = 0!)</text>

          <path d="M334,102 L360,78" stroke="#dc2626" stroke-width="2.2"/>
          <rect x="362" y="54" width="132" height="58" rx="6" fill="${hlOut ? 'rgba(220,38,38,0.16)' : 'var(--card-alt)'}" stroke="#dc2626" stroke-width="${hlOut ? '2.2' : '1.3'}"/>
          <text x="428" y="72" font-size="9" font-weight="800" fill="#dc2626" text-anchor="middle">Thu hoạch: −165</text>
          <text x="428" y="88" font-size="9" font-weight="750" fill="var(--fg)" text-anchor="middle">Phản nitrat N₂↑: −30</text>
          <text x="428" y="103" font-size="9" font-weight="750" fill="var(--fg)" text-anchor="middle">Rửa trôi ngầm: −20</text>

          ${st >= 1 && st < 4 ? `<text x="92" y="148" font-size="9.5" font-weight="900" fill="#059669" text-anchor="middle">Tổng VÀO = 240</text>` : ''}
          ${st >= 3 && st < 4 ? `<text x="428" y="148" font-size="9.5" font-weight="900" fill="#dc2626" text-anchor="middle">Tổng RA = 215</text>` : ''}
          ${st === 4 ? `<rect x="176" y="196" width="168" height="32" rx="7" fill="#10b981"/><text x="260" y="216" font-size="10.4" font-weight="900" fill="#ffffff" text-anchor="middle">ΔN = 240 − 215 = +25 ★</text>` : `<text x="260" y="214" font-size="9.3" font-weight="750" fill="var(--muted)" text-anchor="middle">Chỉ tính các mũi tên cắt qua đường viền đứt nét của Bể đất!</text>`}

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
})();
