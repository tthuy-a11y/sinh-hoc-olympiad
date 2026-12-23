/* ==========================================================================
   SINH HỌC OLYMPIAD STUDIO v3.5 — VIRTUAL LABS LEVEL 3 & LEVEL 4 (301..308, 401..408)
   16 Primary 5-Stage SVG Virtual Labs + 48 Variant 5-Stage SVG Virtual Labs
   Total: 64 Authentic Interactive Biology Experimental & Molecular Simulators
   ========================================================================== */

(function () {
  window.VIZ_REGISTRY = window.VIZ_REGISTRY || {};
  window.VIZ_STAGE_CAPTIONS_EXT = window.VIZ_STAGE_CAPTIONS_EXT || {};
  window.VARIANT_VIZ_REGISTRY = window.VARIANT_VIZ_REGISTRY || {};
  window.VARIANT_STAGE_CAPTIONS = window.VARIANT_STAGE_CAPTIONS || {};

  // Standard layout shell builder for crisp 520x276 SVG + interactive slider/buttons + live readout
  function createBioLabShell(mountEl, config) {
    mountEl.innerHTML = `
      <div class="viz-svg-wrap">
        <svg viewBox="0 0 520 276" class="viz-svg" role="img" aria-label="${config.ariaLabel || 'Mô hình thí nghiệm Sinh học Olympiad'}"></svg>
      </div>
      <div class="viz-controls">${config.controlsHtml}</div>
      <div class="readout-box"></div>
    `;
    const svg = mountEl.querySelector('svg');
    const readout = mountEl.querySelector('.readout-box');
    const controls = mountEl.querySelector('.viz-controls');
    let stage = 0;

    function refresh() {
      config.render(svg, readout, stage, controls);
    }

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = Math.max(0, Math.min(4, Number(st) || 0));
      if (typeof config.onStageChange === 'function') {
        config.onStageChange(stage, controls);
      }
      refresh();
    };

    if (typeof config.bind === 'function') {
      config.bind(controls, svg, refresh, () => stage);
    }

    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  function splitBannerLines(str, maxChars) {
    const s = String(str || '').trim();
    if (s.length <= maxChars) return [s];
    const mid = Math.floor(s.length * 0.52);
    let best = -1;
    for (let d = 0; d < s.length; d++) {
      if (mid + d < s.length && s[mid + d] === ' ') { best = mid + d; break; }
      if (mid - d > 12 && s[mid - d] === ' ') { best = mid - d; break; }
    }
    if (best === -1) return [s];
    return [s.slice(0, best).trim(), s.slice(best + 1).trim()];
  }

  function stageBannerSvg(st, texts) {
    const palette = [
      { stroke: 'var(--border-bright)', badgeBg: '#0284c7', tag: 'BƯỚC 0 · KHÁM PHÁ' },
      { stroke: '#0284c7', badgeBg: '#0284c7', tag: 'BƯỚC 1 · MỞ KHÓA' },
      { stroke: '#d97706', badgeBg: '#d97706', tag: 'BƯỚC 2 · PHƯƠNG TRÌNH' },
      { stroke: '#7c3aed', badgeBg: '#7c3aed', tag: 'BƯỚC 3 · ĐỐI CHIẾU' },
      { stroke: '#10b981', badgeBg: '#059669', tag: 'BƯỚC 4 · ĐÁP ÁN' }
    ][st] || { stroke: '#0284c7', badgeBg: '#0284c7', tag: 'BƯỚC ' + st };
    const sw = st === 4 ? '2.2' : '1.3';
    const lines = splitBannerLines(texts[st] || '', 63);
    const textSvg = lines.length === 1
      ? `<text x="138" y="257.2" font-size="8.8" font-weight="700" fill="var(--fg)">${lines[0]}</text>`
      : `<text x="138" y="250.2" font-size="8.6" font-weight="700" fill="var(--fg)">${lines[0]}</text>
         <text x="138" y="262.0" font-size="8.6" font-weight="700" fill="var(--fg)">${lines[1]}</text>`;
    return `
      <rect x="14" y="239" width="492" height="29" rx="7" fill="var(--card)" stroke="${palette.stroke}" stroke-width="${sw}" />
      <rect x="18" y="244" width="113" height="19" rx="5" fill="${palette.badgeBg}" />
      <text x="74.5" y="256.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">${palette.tag}</text>
      ${textSvg}
    `;
  }

  function svgHeader(titleLeft, badgeRight) {
    const tStr = String(titleLeft || '');
    const bStr = String(badgeRight || '');
    const tot = tStr.length + bStr.length;
    const tFs = tot > 64 ? '8.8' : (tot > 56 ? '9.4' : '10.1');
    const bFs = tot > 64 ? '8.7' : (tot > 56 ? '9.0' : '9.4');
    return `
      <rect x="14" y="8" width="492" height="22" rx="6" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1" />
      <text x="22" y="22.4" font-size="${tFs}" font-weight="800" fill="var(--fg)">${tStr}</text>
      ${bStr ? `<text x="498" y="22.4" text-anchor="end" font-size="${bFs}" font-weight="750" fill="#0284c7">${bStr}</text>` : ''}
    `;
  }

  // ==========================================================================
  // CHUYÊN ĐỀ 301: ĐỘNG HỌC ENZYME MICHAELIS–MENTEN & LINEWEAVER–BURK
  // ==========================================================================
  window.VIZ_STAGE_CAPTIONS_EXT['bio_301_michaelis'] = [
    '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt nồng độ cơ chất <code>[S]</code> để quan sát tốc độ ban đầu <code>v₀</code> tiến dần tới đường tiệm cận <code>Vmax = 180</code>.',
    '👣 <b>Bước 1/4:</b> Đánh dấu điểm thực nghiệm thứ nhất <code>([S]₁ = 0.20 mM, v₁ = 60)</code> — enzyme mới bão hòa đúng <code>1/3</code> công suất cực đại.',
    '🔎 <b>Bước 2/4:</b> Từ <code>v₁ / Vmax = 1/3</code> xác định hoành độ nửa bão hòa <code>Km = 0.40 mM</code> (nơi <code>v₀ = 90 μmol/(L·phút)</code>).',
    '⚖️ <b>Bước 3/4:</b> Đối chiếu đồ thị nghịch đảo kép <code>Lineweaver–Burk</code> ở khung phải và cảnh báo bẫy nhân tam suất tuyến tính sai!',
    '🎯 <b>Đáp án (Bước 4/4):</b> Tại <code>[S]₂ = 1.20 mM = 3 Km</code>, tốc độ đạt <code>3/4 Vmax</code> ⇒ <b>v₂ = 135 μmol/(L·phút)</b>!'
  ];

  window.VIZ_REGISTRY['bio_301_michaelis'] = function (mountEl) {
    let sVal = 0.60;
    createBioLabShell(mountEl, {
      ariaLabel: 'Đồ thị động học enzyme Michaelis–Menten và Lineweaver–Burk',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Nồng độ D-glucose <code>[S]</code>: <b id="lbl-301-s">0.60 mM</b></span>
          <span style="color:#0284c7;">V<sub>max</sub> = 180 μmol/(L·phút)</span>
        </div>
        <input id="sl-301-s" type="range" class="ctrl-slider" min="0.05" max="1.80" step="0.05" value="0.60" />
      `,
      onStageChange(st, ctrls) {
        const sl = ctrls.querySelector('#sl-301-s');
        if (st === 1) sVal = 0.20;
        else if (st === 2) sVal = 0.40;
        else if (st === 4) sVal = 1.20;
        else if (st === 0 && Math.abs(sVal - 1.20) < 0.01) sVal = 0.60;
        if (sl) sl.value = String(sVal);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-301-s');
        sl.addEventListener('input', () => {
          sVal = parseFloat(sl.value);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-301-s');
        if (lbl) lbl.textContent = sVal.toFixed(2) + ' mM';
        const Vmax = 180, Km = 0.40;
        const vCur = (Vmax * sVal) / (Km + sVal);
        const gx0 = 54, gy0 = 212, gw = 242, gh = 152;
        const sx = (s) => gx0 + (s / 1.80) * gw;
        const sy = (v) => gy0 - (v / 200) * gh;

        let curvePts = [];
        for (let i = 0; i <= 45; i++) {
          const s = (i / 45) * 1.80;
          const v = (Vmax * s) / (Km + s);
          curvePts.push(`${sx(s).toFixed(1)},${sy(v).toFixed(1)}`);
        }

        // Right panel: Induced-fit Hexokinase pocket + Lineweaver-Burk mini plot
        const fracES = sVal / (Km + sVal);
        const lbX0 = 352, lbY0 = 204;

        svg.innerHTML = `
          ${svgHeader('ĐỘNG HỌC ENZYME HEXOKINASE: v₀([S])', 'T = 37 °C · pH 7.4')}
          <line x1="${gx0}" y1="${gy0}" x2="${gx0 + gw + 8}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy0 - gh - 8}" stroke="var(--fg)" stroke-width="1.4" />
          ${[60, 90, 180].map(v => `<line x1="${gx0 - 4}" y1="${sy(v)}" x2="${gx0}" y2="${sy(v)}" stroke="var(--fg)" stroke-width="1.2" />`).join('')}
          ${[0.2, 0.6, 1.2, 1.8].map(s => `<line x1="${sx(s)}" y1="${gy0}" x2="${sx(s)}" y2="${gy0 + 4}" stroke="var(--fg)" stroke-width="1.2" />`).join('')}
          <text x="${gx0 - 7}" y="${sy(180) + 3}" text-anchor="end" font-size="9.2" font-weight="750" fill="#dc2626">180</text>
          <text x="${gx0 - 7}" y="${sy(90) + 3}" text-anchor="end" font-size="9.0" fill="var(--muted)">90</text>
          <text x="${gx0 - 7}" y="${sy(60) + 3}" text-anchor="end" font-size="9.0" fill="var(--muted)">60</text>
          <text x="${sx(0.20)}" y="${gy0 + 14}" text-anchor="middle" font-size="9.0" fill="var(--muted)">0.2</text>
          <text x="${sx(0.60)}" y="${gy0 + 14}" text-anchor="middle" font-size="9.0" fill="var(--muted)">0.6</text>
          <text x="${sx(1.20)}" y="${gy0 + 14}" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">1.2</text>
          <text x="${sx(1.80)}" y="${gy0 + 14}" text-anchor="middle" font-size="9.0" fill="var(--muted)">1.8</text>
          <text x="${gx0 + gw / 2}" y="${gy0 + 26}" text-anchor="middle" font-size="9.3" font-weight="750" fill="var(--fg)">Nồng độ cơ chất [S] (mM)</text>

          <line x1="${gx0}" y1="${sy(180)}" x2="${gx0 + gw}" y2="${sy(180)}" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="5 3" />
          <text x="${gx0 + gw - 4}" y="${sy(180) - 5}" text-anchor="end" font-size="9.1" font-weight="800" fill="#dc2626">Vmax = 180</text>

          ${st >= 3 ? `
            <line x1="${gx0}" y1="${gy0}" x2="${sx(0.60)}" y2="${sy(180)}" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.7" />
            <text x="${sx(0.68)}" y="${sy(165)}" font-size="8.9" font-weight="750" fill="#dc2626">✗ Tam suất sai!</text>
          ` : ''}

          <polyline fill="none" stroke="#0284c7" stroke-width="2.6" points="${curvePts.join(' ')}" />

          ${st >= 1 ? `
            <line x1="${sx(0.20)}" y1="${gy0}" x2="${sx(0.20)}" y2="${sy(60)}" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3 2" />
            <circle cx="${sx(0.20)}" cy="${sy(60)}" r="4.3" fill="#d97706" stroke="#ffffff" stroke-width="1.4" />
            <text x="${sx(0.20) + 7}" y="${sy(60) + 12}" font-size="8.9" font-weight="750" fill="#d97706">([S]₁=0.2, v₁=60)</text>
          ` : ''}

          ${st >= 2 ? `
            <line x1="${gx0}" y1="${sy(90)}" x2="${sx(0.40)}" y2="${sy(90)}" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="3 2" />
            <line x1="${sx(0.40)}" y1="${sy(90)}" x2="${sx(0.40)}" y2="${gy0}" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="3 2" />
            <circle cx="${sx(0.40)}" cy="${sy(90)}" r="4.3" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4" />
            <text x="${sx(0.40) + 6}" y="${sy(90) - 4}" font-size="8.9" font-weight="800" fill="#7c3aed">Km = 0.40 mM</text>
          ` : ''}

          <line x1="${sx(sVal)}" y1="${gy0}" x2="${sx(sVal)}" y2="${sy(vCur)}" stroke="#059669" stroke-width="1.4" stroke-dasharray="3 2" />
          <circle cx="${sx(sVal)}" cy="${sy(vCur)}" r="5.2" fill="#10b981" stroke="#ffffff" stroke-width="1.8" />

          ${st === 4 ? `
            <rect x="${sx(1.20) - 56}" y="${sy(135) - 27}" width="112" height="20" rx="5" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="${sx(1.20)}" y="${sy(135) - 13.5}" text-anchor="middle" font-size="9.5" font-weight="850" fill="#ffffff">v₂ = 135 μmol/(L·p)</text>
          ` : ''}

          <rect x="316" y="38" width="190" height="196" rx="9" fill="var(--card)" stroke="var(--border)" stroke-width="1.1" />
          <text x="411" y="53" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">KHỚP CẢM ỨNG [ES]: ${(fracES * 100).toFixed(1)}%</text>
          <path d="M 358 68 C 344 68, 338 82, 346 92 C 352 99, 366 98, 372 90 L 363 83 L 372 75 Z" fill="rgba(2,132,199,0.22)" stroke="#0284c7" stroke-width="1.7" />
          <polygon points="376,77 383,73 390,77 390,85 383,89 376,85" fill="#10b981" stroke="#059669" stroke-width="1.3" />
          <circle cx="399" cy="81" r="4.5" fill="#d97706" />
          <rect x="412" y="75" width="80" height="11" rx="5.5" fill="var(--card-alt)" stroke="var(--border)" />
          <rect x="412" y="75" width="${(80 * fracES).toFixed(1)}" height="11" rx="5.5" fill="#10b981" />
          <text x="452" y="98" text-anchor="middle" font-size="8.7" font-weight="750" fill="#059669">Glc + Mg-ATP</text>

          <text x="411" y="116" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">ĐỒ THỊ 1/v₀ THEO 1/[S]</text>
          <line x1="332" y1="${lbY0}" x2="492" y2="${lbY0}" stroke="var(--muted)" stroke-width="1.2" />
          <line x1="${lbX0 + 28}" y1="216" x2="${lbX0 + 28}" y2="124" stroke="var(--muted)" stroke-width="1.2" />
          <line x1="342" y1="${lbY0}" x2="482" y2="134" stroke="#7c3aed" stroke-width="2.1" />
          <circle cx="342" cy="${lbY0}" r="3.2" fill="#7c3aed" />
          <circle cx="${lbX0 + 28}" cy="185" r="3.4" fill="#dc2626" />
          <text x="${lbX0 + 35}" y="189" font-size="8.8" font-weight="700" fill="#dc2626">1/Vmax</text>
          ${st >= 2 ? `<text x="330" y="220" font-size="8.7" font-weight="750" fill="#7c3aed">−1/Km = −2.5</text>` : `<text x="488" y="218" text-anchor="end" font-size="8.8" fill="var(--muted)">1/[S]</text>`}

          ${stageBannerSvg(st, [
            'Thử kéo [S] quan sát đường cong hypebol tiệm cận trần Vmax = 180.',
            'Tại [S]₁ = 0.20 mM: v₁ = 60 = (1/3) Vmax ⇒ phức ES chiếm 33.3%.',
            'Giải ra hằng số Michaelis Km = 0.40 mM (điểm đạt nửa tốc độ cực đại 90).',
            'Nghịch đảo kép 1/v₀ = 1/180 + (0.40/180)·(1/[S]) bác bỏ phép nhân tuyến tính.',
            'Chốt đáp số tại [S]₂ = 1.20 mM (= 3 Km): v₂ = (3/4) × 180 = 135 μmol/(L·phút)!'
          ])}
        `;

        readout.innerHTML = st === 0
          ? `🔬 <b>Đang thử nghiệm:</b> <code>[S] = ${sVal.toFixed(2)} mM</code> • Độ bão hòa trung tâm hoạt động đang thay đổi phi tuyến theo đường cong hypebol.`
          : `📊 <b>Thông số hiện tại:</b> <code>[S] = ${sVal.toFixed(2)} mM</code> ${st >= 2 ? `• <code>K<sub>m</sub> = 0.40 mM</code> ` : ''}• Tốc độ tương ứng trên mô hình: <code>v₀ = ${vCur.toFixed(1)} μmol/(L·phút)</code>.`;
      }
    });
  };

  // 301-2: Competitive Inhibitor Malonate vs Succinate
  window.VARIANT_STAGE_CAPTIONS['301-2'] = {
    title: 'Mô Hình Cạnh Tranh Trung Tâm Hoạt Động: Succinate vs. Malonate (Km Biểu Kiến)',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt nồng độ chất ức chế cạnh tranh <code>[Malonate]</code> để thấy đường cong dịch phải nhưng vẫn chung trần <code>Vmax = 120</code>.',
      '👣 <b>Bước 1/4:</b> Tại <code>[I] = 6.0 mM</code> và <code>Ki = 2.0 mM</code>, hệ số cạnh tranh là <code>α = 1 + 6.0/2.0 = 4</code>.',
      '🔎 <b>Bước 2/4:</b> Hằng số Michaelis biểu kiến tăng gấp 4 lần: <code>Km\' = 4 × 0.50 = 2.0 mM</code> (vạch đứt mức nửa bão hòa <code>60</code>).',
      '⚖️ <b>Bước 3/4:</b> Kẻ đường mục tiêu <code>v₀ = 72 μmol/(L·phút)</code> (= <code>3/5 Vmax</code>) cắt đường cong có mặt Malonate.',
      '🎯 <b>Đáp án (Bước 4/4):</b> Giao điểm chính xác với mức <code>v₀ = 72</code> cho nồng độ succinate cần dùng là <b>[S] = 3.0 mM</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['301-2'] = function (mountEl) {
    let iVal = 2.0;
    createBioLabShell(mountEl, {
      ariaLabel: 'Đồ thị chất ức chế cạnh tranh Malonate làm tăng Km biểu kiến',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Nồng độ chất ức chế <code>[Malonate]</code>: <b id="lbl-3012-i">2.0 mM</b></span>
          <span style="color:#d97706;">K<sub>m</sub> gốc = 0.50 mM · K<sub>i</sub> = 2.0 mM</span>
        </div>
        <input id="sl-3012-i" type="range" class="ctrl-slider" min="0" max="8" step="0.5" value="2.0" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 1) iVal = 6.0;
        else if (st === 0 && Math.abs(iVal - 6.0) < 0.01) iVal = 2.0;
        const sl = ctrls.querySelector('#sl-3012-i');
        if (sl) sl.value = String(iVal);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3012-i');
        sl.addEventListener('input', () => {
          iVal = parseFloat(sl.value);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-3012-i');
        if (lbl) lbl.textContent = iVal.toFixed(1) + ' mM';
        const Vmax = 120, Km = 0.50, Ki = 2.0;
        const alpha = 1 + iVal / Ki;
        const kmApp = Km * alpha;
        const gx0 = 56, gy0 = 212, gw = 276, gh = 152;
        const sx = (s) => gx0 + (s / 4.5) * gw;
        const sy = (v) => gy0 - (v / 135) * gh;

        let pts0 = [], ptsI = [];
        for (let k = 0; k <= 45; k++) {
          const s = (k / 45) * 4.5;
          pts0.push(`${sx(s).toFixed(1)},${sy((Vmax * s) / (Km + s)).toFixed(1)}`);
          ptsI.push(`${sx(s).toFixed(1)},${sy((Vmax * s) / (kmApp + s)).toFixed(1)}`);
        }

        svg.innerHTML = `
          ${svgHeader('ỨC CHẾ CẠNH TRANH SUCCINATE DEHYDROGENASE', 'Vmax = 120 cố định')}
          <line x1="${gx0}" y1="${gy0}" x2="${gx0 + gw + 8}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy0 - gh - 8}" stroke="var(--fg)" stroke-width="1.4" />
          ${[60, 72, 120].map(v => `<line x1="${gx0 - 4}" y1="${sy(v)}" x2="${gx0}" y2="${sy(v)}" stroke="var(--fg)" stroke-width="1.1" />`).join('')}
          ${[0.5, 1.5, 2.0, 3.0, 4.0].map(x => `<line x1="${sx(x)}" y1="${gy0}" x2="${sx(x)}" y2="${gy0 + 4}" stroke="var(--fg)" stroke-width="1.1" /><text x="${sx(x)}" y="${gy0 + 14}" text-anchor="middle" font-size="8.9" fill="var(--muted)">${x.toFixed(1)}</text>`).join('')}
          <line x1="${gx0}" y1="${sy(120)}" x2="${gx0 + gw}" y2="${sy(120)}" stroke="#059669" stroke-width="1.2" stroke-dasharray="4 3" />
          <text x="${gx0 - 6}" y="${sy(120) + 3}" text-anchor="end" font-size="9.0" font-weight="800" fill="#059669">120</text>
          <text x="${gx0 - 6}" y="${sy(72) + 3}" text-anchor="end" font-size="9.0" font-weight="750" fill="#dc2626">72</text>
          <text x="${gx0 - 6}" y="${sy(60) + 3}" text-anchor="end" font-size="9.0" fill="var(--muted)">60</text>
          <text x="${gx0 + gw / 2}" y="${gy0 + 26}" text-anchor="middle" font-size="9.3" font-weight="750" fill="var(--fg)">Nồng độ cơ chất Succinate [S] (mM)</text>

          <polyline fill="none" stroke="#0284c7" stroke-width="2.2" stroke-dasharray="4 2" points="${pts0.join(' ')}" />
          <polyline fill="none" stroke="#d97706" stroke-width="2.7" points="${ptsI.join(' ')}" />
          <text x="${sx(1.55)}" y="${sy(107)}" font-size="9.0" font-weight="800" fill="#0284c7">Không Malonate</text>
          <text x="${sx(2.45)}" y="${sy(50)}" font-size="9.0" font-weight="800" fill="#d97706">+Malonate (${iVal.toFixed(1)} mM)</text>

          ${st >= 2 ? `
            <line x1="${gx0}" y1="${sy(60)}" x2="${sx(Math.min(4.4, kmApp))}" y2="${sy(60)}" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="3 2" />
            <line x1="${sx(Math.min(4.4, kmApp))}" y1="${sy(60)}" x2="${sx(Math.min(4.4, kmApp))}" y2="${gy0}" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="3 2" />
            <circle cx="${sx(Math.min(4.4, kmApp))}" cy="${sy(60)}" r="4.2" fill="#7c3aed" />
            <text x="${sx(1.95)}" y="${sy(60) - 6}" text-anchor="middle" font-size="8.9" font-weight="800" fill="#7c3aed">Km' = 2.0 mM</text>
          ` : ''}

          ${st >= 3 ? `
            <line x1="${gx0}" y1="${sy(72)}" x2="${gx0 + gw}" y2="${sy(72)}" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 2" />
            <text x="${gx0 + 8}" y="${sy(72) - 5}" font-size="8.8" font-weight="800" fill="#dc2626">Mục tiêu v = 72</text>
          ` : ''}

          ${st === 4 ? `
            <line x1="${sx(3.0)}" y1="${sy(72)}" x2="${sx(3.0)}" y2="${gy0}" stroke="#10b981" stroke-width="2" />
            <circle cx="${sx(3.0)}" cy="${sy(72)}" r="5.5" fill="#10b981" stroke="#ffffff" stroke-width="1.8" />
            <rect x="${sx(3.0) - 52}" y="${sy(72) - 27}" width="104" height="20" rx="5" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="${sx(3.0)}" y="${sy(72) - 13.5}" text-anchor="middle" font-size="9.5" font-weight="850" fill="#ffffff">[S] = 3.0 mM</text>
          ` : ''}

          <rect x="348" y="38" width="158" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="427" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">TÚI GẮN FAD CỦA SDH</text>
          <path d="M 384 82 A 34 28 0 1 1 384 126 L 408 116 L 408 92 Z" fill="#0284c7" opacity="0.22" stroke="#0284c7" stroke-width="1.8" />
          <ellipse cx="436" cy="104" rx="14" ry="8" fill="rgba(124,58,237,0.22)" stroke="#7c3aed" stroke-width="1.3" />
          <text x="436" y="107" text-anchor="middle" font-size="8.6" font-weight="800" fill="#7c3aed">FAD</text>
          <circle cx="372" cy="96" r="5" fill="#059669" />
          <circle cx="384" cy="96" r="5" fill="#059669" />
          <line x1="372" y1="96" x2="384" y2="96" stroke="#059669" stroke-width="2.2" />
          <polygon points="368,118 378,111 388,118 384,127 372,127" fill="#d97706" />
          <rect x="358" y="148" width="64" height="21" rx="5" fill="#059669" />
          <text x="390" y="162" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">Succinate</text>
          <rect x="430" y="148" width="66" height="21" rx="5" fill="#d97706" />
          <text x="463" y="162" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">Malonate</text>
          <text x="427" y="191" text-anchor="middle" font-size="9.3" font-weight="800" fill="#7c3aed">Hệ số α = ${alpha.toFixed(2)}</text>
          <text x="427" y="211" text-anchor="middle" font-size="9.1" fill="var(--muted)">Km' = ${kmApp.toFixed(2)} mM</text>

          ${stageBannerSvg(st, [
            'Kéo [Malonate] để quan sát sự cạnh tranh thuận nghịch tại trung tâm hoạt động.',
            'Tại [I] = 6.0 mM, Ki = 2.0 mM ⇒ Hệ số cạnh tranh α = 1 + 6/2 = 4.',
            'Km biểu kiến tăng từ 0.50 mM lên Km\' = 4 × 0.50 = 2.0 mM (Vmax giữ nguyên 120).',
            'Để đạt v₀ = 72 = (3/5) Vmax, tỉ số [S] / Km\' phải bằng 3 / (5 − 3) = 1.5.',
            'Chốt đáp số: [S] = 1.5 × 2.0 = 3.0 mM Succinate!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🧪 <b>Mô phỏng cạnh tranh:</b> Với <code>[Malonate] = ${iVal.toFixed(1)} mM</code>, hệ số dịch chuyển <code>α = ${alpha.toFixed(2)}</code> làm đường cong mở rộng sang phải.`
          : `📐 <b>Trạng thái bài toán:</b> <code>[I] = ${iVal.toFixed(1)} mM</code> ⇒ <code>α = ${alpha.toFixed(2)}</code>, <code>K<sub>m</sub>' = ${kmApp.toFixed(2)} mM</code>.`;
      }
    });
  };

  // 301-3: Lineweaver-Burk Pure Noncompetitive Inhibitor
  window.VARIANT_STAGE_CAPTIONS['301-3'] = {
    title: 'Đồ Thị Nghịch Đảo Kép Lineweaver–Burk Dưới Tác Động Ức Chế Không Cạnh Tranh',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt nồng độ chất ức chế không cạnh tranh <code>[I]</code> để thấy hai đường thẳng xoay quanh cùng một điểm cắt trên trục hoành!',
      '👣 <b>Bước 1/4:</b> Điểm cắt trục hoành bất biến tại <code>−1/Km = −0.40 mM⁻¹</code> chứng tỏ ái lực gắn cơ chất (<code>Km = 2.5 mM</code>) không đổi.',
      '🔎 <b>Bước 2/4:</b> Đọc hai tung độ gốc tại <code>1/[S] = 0</code>: từ <code>0.010</code> dâng lên <code>0.025 (μmol/phút)⁻¹</code> khi <code>[I] = 4.5 μM</code>.',
      '⚖️ <b>Bước 3/4:</b> Tỉ số hai tung độ gốc <code>0.025 / 0.010 = 2.5</code> chính bằng hệ số ức chế <code>1 + [I] / Ki</code>.',
      '🎯 <b>Đáp án (Bước 4/4):</b> Từ <code>[I] / Ki = 1.5</code> với <code>[I] = 4.5 μM</code> suy ra hằng số ức chế <b>Ki = 3.0 μM</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['301-3'] = function (mountEl) {
    let iConc = 1.8;
    createBioLabShell(mountEl, {
      ariaLabel: 'Đồ thị Lineweaver-Burk của chất ức chế không cạnh tranh thuần túy',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Nồng độ chất ức chế <code>[I]</code>: <b id="lbl-3013-i">1.8 μM</b></span>
          <span style="color:#7c3aed;">Hoành độ gốc cố định −0.40 mM⁻¹</span>
        </div>
        <input id="sl-3013-i" type="range" class="ctrl-slider" min="0" max="6.0" step="0.3" value="1.8" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 2) iConc = 4.5;
        else if (st === 0 && Math.abs(iConc - 4.5) < 0.05) iConc = 1.8;
        const sl = ctrls.querySelector('#sl-3013-i');
        if (sl) sl.value = String(iConc);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3013-i');
        sl.addEventListener('input', () => {
          iConc = parseFloat(sl.value);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-3013-i');
        if (lbl) lbl.textContent = iConc.toFixed(1) + ' μM';
        const Ki = 3.0;
        const factor = 1 + iConc / Ki;
        const yInt0 = 0.010, yIntI = yInt0 * factor;
        const ox = 152, oy = 212;
        const px = (x) => ox + x * 185;
        const py = (y) => oy - (y / 0.065) * 155;

        const yAt1_0 = yInt0 * (1 + 1.0 / 0.40);
        const yAt1_I = Math.min(0.065, yIntI * (1 + 1.0 / 0.40));
        const xEndI = (yAt1_I / yIntI - 1) * 0.40;

        svg.innerHTML = `
          ${svgHeader('ĐỒ THỊ LINEWEAVER–BURK (ỨC CHẾ KHÔNG CẠNH TRANH)', '1/v₀ theo 1/[S]')}
          <line x1="36" y1="${oy}" x2="350" y2="${oy}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${ox}" y1="${oy + 8}" x2="${ox}" y2="44" stroke="var(--fg)" stroke-width="1.4" />
          ${[-0.40, 0.25, 0.50, 0.75, 1.00].map(x => `<line x1="${px(x)}" y1="${oy - 3}" x2="${px(x)}" y2="${oy + 3}" stroke="var(--fg)" stroke-width="1.1" />`).join('')}
          ${[0.010, 0.025, 0.050].map(y => `<line x1="${ox - 3}" y1="${py(y)}" x2="${ox + 3}" y2="${py(y)}" stroke="var(--fg)" stroke-width="1.1" />`).join('')}
          <text x="${px(-0.40)}" y="${oy + 15}" text-anchor="middle" font-size="9.1" font-weight="800" fill="#7c3aed">−0.40</text>
          <text x="${ox + 4}" y="${oy + 15}" font-size="9.0" fill="var(--muted)">0</text>
          <text x="${px(0.50)}" y="${oy + 15}" text-anchor="middle" font-size="9.0" fill="var(--muted)">0.50</text>
          <text x="${px(1.00)}" y="${oy + 15}" text-anchor="middle" font-size="9.0" fill="var(--muted)">1.00</text>
          <text x="250" y="${oy + 27}" text-anchor="middle" font-size="9.2" font-weight="750" fill="var(--fg)">Nghịch đảo nồng độ 1/[S] (mM⁻¹)</text>

          <line x1="${px(-0.40)}" y1="${oy}" x2="${px(1.00)}" y2="${py(yAt1_0)}" stroke="#0284c7" stroke-width="2.4" />
          <line x1="${px(-0.40)}" y1="${oy}" x2="${px(xEndI)}" y2="${py(yAt1_I)}" stroke="#dc2626" stroke-width="2.6" />
          <circle cx="${px(0.50)}" cy="${py(yInt0 * (1 + 0.50 / 0.40))}" r="3.4" fill="#0284c7" />
          <circle cx="${px(Math.min(xEndI, 0.50))}" cy="${py(yIntI * (1 + Math.min(xEndI, 0.50) / 0.40))}" r="3.4" fill="#dc2626" />

          <circle cx="${px(-0.40)}" cy="${oy}" r="4.8" fill="#7c3aed" stroke="#ffffff" stroke-width="1.5" />
          ${st >= 1 ? `<text x="${px(-0.40) + 6}" y="${oy - 10}" text-anchor="middle" font-size="8.9" font-weight="800" fill="#7c3aed">−1/Km cố định</text>` : ''}

          <circle cx="${ox}" cy="${py(yInt0)}" r="4.2" fill="#0284c7" stroke="#ffffff" stroke-width="1.4" />
          <text x="${ox - 7}" y="${py(yInt0) + 3}" text-anchor="end" font-size="9.0" font-weight="800" fill="#0284c7">0.010</text>
          <circle cx="${ox}" cy="${py(yIntI)}" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.4" />
          <text x="${ox - 7}" y="${py(yIntI) - 3}" text-anchor="end" font-size="9.0" font-weight="800" fill="#dc2626">${yIntI.toFixed(3)}</text>

          <rect x="360" y="38" width="146" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="433" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">VỊ TRÍ DỊ LẬP THỂ</text>
          <path d="M 405 70 C 422 62, 458 64, 468 82 L 454 90 L 468 98 C 458 115, 422 117, 405 108 L 417 98 L 417 80 Z" fill="rgba(2,132,199,0.20)" stroke="#0284c7" stroke-width="1.7" />
          <circle cx="404" cy="89" r="6" fill="#059669" />
          <text x="387" y="92" text-anchor="end" font-size="8.7" font-weight="800" fill="#059669">S</text>
          <polygon points="462,84 475,80 480,90 475,100 462,96" fill="#dc2626" />
          <text x="488" y="93" font-size="8.7" font-weight="800" fill="#dc2626">I</text>

          <text x="433" y="131" text-anchor="middle" font-size="9.1" fill="var(--fg)">Vmax gốc: <tspan font-weight="800">100</tspan></text>
          <text x="433" y="149" text-anchor="middle" font-size="9.1" fill="#dc2626">Vmax': <tspan font-weight="800">${(100 / factor).toFixed(1)}</tspan></text>
          ${st >= 3 ? `<text x="433" y="168" text-anchor="middle" font-size="9.1" font-weight="800" fill="#d97706">y₀'/y₀ = 2.50</text>` : ''}
          ${st === 4 ? `
            <rect x="373" y="180" width="120" height="38" rx="7" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="433" y="195" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">HẰNG SỐ ỨC CHẾ</text>
            <text x="433" y="210" text-anchor="middle" font-size="10.4" font-weight="900" fill="#ffffff">Ki = 3.0 μM</text>
          ` : ''}

          ${stageBannerSvg(st, [
            'Kéo [I] quan sát đường đỏ dốc lên nhưng luôn đi qua điểm chốt −0.40 mM⁻¹.',
            'Hoành độ gốc −1/Km = −0.40 mM⁻¹ bất biến ⇒ chất X gắn ngoài trung tâm hoạt động.',
            'Tại [I] = 4.5 μM: tung độ gốc 1/Vmax\' tăng từ 0.010 lên 0.025 (μmol/phút)⁻¹.',
            'Lập tỉ số 1 + [I]/Ki = 0.025 / 0.010 = 2.5 ⇒ [I]/Ki = 1.5.',
            'Chốt đáp số: Ki = 4.5 / 1.5 = 3.0 μM!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `📈 <b>Thử nghiệm đồ thị nghịch đảo:</b> <code>[I] = ${iConc.toFixed(1)} μM</code> • Tung độ gốc <code>1/V<sub>max</sub>' = ${yIntI.toFixed(3)}</code>.`
          : `🔎 <b>Đối chiếu tung độ gốc:</b> <code>1/V<sub>max</sub> = 0.010</code> → <code>1/V<sub>max</sub>' = ${yIntI.toFixed(3)}</code> (tăng gấp <code>${factor.toFixed(2)}</code> lần).`;
      }
    });
  };

  // 301-4: Carbonic Anhydrase kcat & Catalytic Efficiency kcat/Km
  window.VARIANT_STAGE_CAPTIONS['301-4'] = {
    title: 'Tâm Kẽm Zn²⁺ Của Carbonic Anhydrase: Hằng Số Chuyển Hóa kcat & Giới Hạn Khuếch Tán',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Điều chỉnh lượng enzyme <code>m</code> trong cuvet <code>2.0 mL</code> để quan sát tốc độ tạo <code>HCO₃⁻</code> tỉ lệ thuận với số trung tâm hoạt động <code>Zn²⁺</code>.',
      '👣 <b>Bước 1/4:</b> Với <code>m = 0.30 μg</code> và <code>M = 30 000 g/mol</code>, cuvet chứa đúng <code>n(E) = 1.0 × 10⁻¹¹ mol</code> trung tâm hoạt động.',
      '🔎 <b>Bước 2/4:</b> Tốc độ bão hòa <code>6.0 μmol/s</code> trên <code>10⁻¹¹ mol</code> enzyme cho hằng số chuyển hóa khổng lồ <code>kcat = 6.0 × 10⁵ s⁻¹</code>!',
      '⚖️ <b>Bước 3/4:</b> Đổi <code>Km = 12.0 mM = 12 000 μM</code> để đồng nhất tiền tố đơn vị trước khi tính <code>kcat / Km</code>.',
      '🎯 <b>Đáp án (Bước 4/4):</b> Hiệu suất xúc tác đạt <b>kcat / Km = 50 μM⁻¹·s⁻¹</b> (<code>5.0 × 10⁷ M⁻¹·s⁻¹</code> — tiệm cận giới hạn khuếch tán)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['301-4'] = function (mountEl) {
    let mUg = 0.20;
    createBioLabShell(mountEl, {
      ariaLabel: 'Mô hình hiệu suất xúc tác kcat/Km của Carbonic Anhydrase',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Khối lượng enzyme <code>m</code> trong cuvet 2 mL: <b id="lbl-3014-m">0.20 μg</b></span>
          <span style="color:#059669;">M = 30 000 g/mol · K<sub>m</sub> = 12.0 mM</span>
        </div>
        <input id="sl-3014-m" type="range" class="ctrl-slider" min="0.10" max="0.60" step="0.05" value="0.20" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 1) mUg = 0.30;
        else if (st === 0 && Math.abs(mUg - 0.30) < 0.01) mUg = 0.20;
        const sl = ctrls.querySelector('#sl-3014-m');
        if (sl) sl.value = String(mUg);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3014-m');
        sl.addEventListener('input', () => {
          mUg = parseFloat(sl.value);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-3014-m');
        if (lbl) lbl.textContent = mUg.toFixed(2) + ' μg';
        const nPm = (mUg / 30000) * 1e6;
        const rateUmol = nPm * 0.60;

        svg.innerHTML = `
          ${svgHeader('CARBONIC ANHYDRASE (Zn²⁺): TỪ kcat ĐẾN HIỆU SUẤT kcat/Km', 'V = 2.0 mL')}
          <rect x="22" y="40" width="218" height="190" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="131" y="56" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">TỨ DIỆN Zn²⁺ · 3 VÒNG HIS (94,96,119)</text>
          <circle cx="131" cy="122" r="48" fill="var(--card-alt)" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="4 2" />
          <polygon points="88,136 96,128 106,133 103,144 91,145" fill="rgba(124,58,237,0.25)" stroke="#7c3aed" stroke-width="1.5" />
          <polygon points="156,136 164,128 174,133 171,144 159,145" fill="rgba(124,58,237,0.25)" stroke="#7c3aed" stroke-width="1.5" />
          <polygon points="122,158 131,151 140,158 137,168 125,168" fill="rgba(124,58,237,0.25)" stroke="#7c3aed" stroke-width="1.5" />
          <line x1="104" y1="133" x2="119" y2="125" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="2 2" />
          <line x1="158" y1="133" x2="143" y2="125" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="2 2" />
          <line x1="131" y1="151" x2="131" y2="136" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="2 2" />
          <line x1="131" y1="108" x2="131" y2="95" stroke="#059669" stroke-width="2" />
          <circle cx="131" cy="90" r="6" fill="#10b981" />
          <circle cx="131" cy="122" r="14" fill="#0284c7" />
          <text x="131" y="125.5" text-anchor="middle" font-size="9.5" font-weight="850" fill="#ffffff">Zn²⁺</text>
          <text x="48" y="82" font-size="8.9" font-weight="800" fill="var(--fg)">CO₂+H₂O</text>
          <path d="M 90 84 Q 108 90 121 90" fill="none" stroke="#0284c7" stroke-width="1.8" />
          <path d="M 141 90 Q 158 90 172 84" fill="none" stroke="#059669" stroke-width="1.8" />
          <polygon points="174,83 167,82 170,88" fill="#059669" />
          <text x="156" y="81" font-size="8.9" font-weight="800" fill="#059669">HCO₃⁻+H⁺</text>
          <text x="131" y="191" text-anchor="middle" font-size="9.2" font-weight="750" fill="var(--fg)">Số mol enzyme: <tspan font-weight="800">${nPm.toFixed(1)} pmol</tspan></text>
          <text x="131" y="209" text-anchor="middle" font-size="9.2" font-weight="750" fill="#0284c7">Tốc độ cực đại: <tspan font-weight="800">${rateUmol.toFixed(1)} μmol/s</tspan></text>

          <rect x="252" y="40" width="254" height="190" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="379" y="57" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">THANG HIỆU SUẤT XÚC TÁC SINH HỌC</text>

          <rect x="268" y="70" width="222" height="28" rx="6" fill="var(--card-alt)" stroke="${st >= 1 ? '#0284c7' : 'var(--border)'}" />
          <text x="379" y="88" text-anchor="middle" font-size="9.1" font-weight="750" fill="var(--fg)">${st >= 1 ? '1) n(E) = 0.30×10⁻⁶ / 30 000 = 10⁻¹¹ mol' : '1) Tính số mol trung tâm hoạt động n(E) = m / M'}</text>

          <rect x="268" y="106" width="222" height="28" rx="6" fill="var(--card-alt)" stroke="${st >= 2 ? '#d97706' : 'var(--border)'}" />
          <text x="379" y="124" text-anchor="middle" font-size="9.1" font-weight="750" fill="${st >= 2 ? '#d97706' : 'var(--muted)'}">${st >= 2 ? '2) kcat = 6.0×10⁻⁶ / 10⁻¹¹ = 600 000 s⁻¹' : '2) Hằng số chuyển hóa kcat = Vmax / [E]t'}</text>

          <rect x="268" y="142" width="222" height="28" rx="6" fill="var(--card-alt)" stroke="${st >= 3 ? '#7c3aed' : 'var(--border)'}" />
          <text x="379" y="160" text-anchor="middle" font-size="9.1" font-weight="750" fill="${st >= 3 ? '#7c3aed' : 'var(--muted)'}">${st >= 3 ? '3) Đổi Km = 12.0 mM = 12 000 μM' : '3) Quy đổi đồng nhất đơn vị Km sang μM'}</text>

          ${st === 4 ? `
            <rect x="268" y="180" width="222" height="38" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="379" y="196" text-anchor="middle" font-size="9.1" font-weight="800" fill="#ffffff">HIỆU SUẤT XÚC TÁC ĐẶC HIỆU</text>
            <text x="379" y="211" text-anchor="middle" font-size="10.6" font-weight="900" fill="#ffffff">kcat / Km = 50 μM⁻¹·s⁻¹</text>
          ` : `
            <rect x="268" y="184" width="222" height="14" rx="7" fill="var(--card-alt)" stroke="var(--border)" />
            <rect x="268" y="184" width="182" height="14" rx="7" fill="#0284c7" />
            <text x="379" y="214" text-anchor="middle" font-size="9.0" fill="var(--muted)">Giới hạn khuếch tán vật lý: 10² – 10³ μM⁻¹·s⁻¹</text>
          `}

          ${stageBannerSvg(st, [
            'Kéo khối lượng enzyme m: cả tốc độ cực đại và n(E) cùng tăng tỉ lệ nên kcat là hằng số!',
            'Tại m = 0.30 μg: n(E) = 1.0 × 10⁻¹¹ mol (10 pmol) trung tâm Zn²⁺.',
            'Mỗi phân tử enzyme chuyển hóa tới kcat = 600 000 phân tử CO₂ trong 1 giây!',
            'Đồng nhất Km = 12.0 mM = 12 000 μM (cẩn thận bẫy đổi M⁻¹ sang μM⁻¹!).',
            'Chốt đáp số: kcat / Km = 600 000 / 12 000 = 50 μM⁻¹·s⁻¹!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `⚗️ <b>Đang khảo sát cuvet 2.0 mL:</b> <code>m = ${mUg.toFixed(2)} μg</code> (<code>${nPm.toFixed(1)} pmol</code> enzyme) tạo ra <code>${rateUmol.toFixed(1)} μmol HCO₃⁻/giây</code> ở trạng thái bão hòa.`
          : `⚡ <b>Chu kỳ xúc tác siêu tốc:</b> Mỗi tâm <code>Zn²⁺</code> chỉ mất <code>1.67 μs</code> để hiđrat hóa 1 phân tử <code>CO₂</code> (<code>k<sub>cat</sub> = 6.0 × 10⁵ s⁻¹</code>).`;
      }
    });
  };

  // ==========================================================================
  // CHUYÊN ĐỀ 302: ĐIỀU HÒA OPERON LAC & THỂ LƯỠNG BỘI TỪNG PHẦN F'
  // ==========================================================================
  window.VIZ_STAGE_CAPTIONS_EXT['bio_302_operon'] = [
    '🖼️ <b>Hình gốc (Bước 0/4):</b> Chọn từng chủng <code>1..5</code> và kéo nồng độ <code>[IPTG]</code> để kiểm tra khi nào tứ phân tử <code>LacI</code> rời vùng vận hành <code>O</code> cho ARN polymerase trượt dọc <code>lacZYA</code>!',
    '👣 <b>Bước 1/4:</b> Loại Chủng 1 (<code>I⁻</code> cơ định +/+) và Chủng 4 (<code>Z⁺</code> nằm sau <code>P⁻</code> hỏng promoter <i>cis</i> nên −/−).',
    '🔎 <b>Bước 2/4:</b> Loại Chủng 3 vì plasmid <code>F\'</code> chứa tổ hợp <code>P⁺ Oᶜ Z⁺</code> không gắn cả <code>Iˢ</code> nên phiên mã cơ định (+/+).',
    '⚖️ <b>Bước 3/4:</b> Khám phá bí mật Chủng 5: gen <code>I⁺</code> trên <code>F\'</code> có promoter riêng <code>P(I)</code> độc lập với <code>P⁻</code> nên vẫn tạo <code>LacI</code> khóa <i>trans</i>!',
    '🎯 <b>Đáp án (Bước 4/4):</b> Hai chủng biểu hiện theo kiểu cảm ứng (<code>−IPTG: Tắt</code>, <code>+IPTG: Bật</code>) là Chủng 2 và Chủng 5 ⇒ Mã <b>25</b>!'
  ];

  window.VIZ_REGISTRY['bio_302_operon'] = function (mountEl) {
    let strainIdx = 1;
    let iptgPct = 0;
    const strains = {
      1: { chr: 'PI  I⁻  P⁺  O⁺  Z⁺  Y  A', fp: '(Đơn bội — không có F\')', rep: 'Không có LacI', minus: true, plus: true, chrLock: () => false, chrRnap: () => true, fpLock: () => false, fpRnap: () => false },
      2: { chr: 'PI  I⁺  P⁺  Oᶜ  Z⁻  Y  A', fp: 'F\': PI  I⁻  P⁺  O⁺  Z⁺', rep: 'Tứ phân tử LacI (trans)', minus: false, plus: true, chrLock: () => false, chrRnap: () => true, fpLock: (ip) => !ip, fpRnap: (ip) => ip },
      3: { chr: 'PI  Iˢ  P⁺  O⁺  Z⁺  Y  A', fp: 'F\': PI  I⁺  P⁺  Oᶜ  Z⁺', rep: 'Siêu ức chế Iˢ + LacI', minus: true, plus: true, chrLock: () => true, chrRnap: () => false, fpLock: () => false, fpRnap: () => true },
      4: { chr: 'PI  I⁻  P⁻  O⁺  Z⁺  Y  A', fp: 'F\': PI  I⁺  P⁺  Oᶜ  Z⁻', rep: 'Tứ phân tử LacI (trans)', minus: false, plus: false, chrLock: (ip) => !ip, chrRnap: () => false, fpLock: () => false, fpRnap: () => true },
      5: { chr: 'PI  I⁻  P⁺  O⁺  Z⁺  Y  A', fp: 'F\': PI⁺ I⁺  P⁻  O⁺  Z⁻', rep: 'LacI từ F\' (PI riêng!)', minus: false, plus: true, chrLock: (ip) => !ip, chrRnap: (ip) => ip, fpLock: (ip) => !ip, fpRnap: () => false }
    };

    createBioLabShell(mountEl, {
      ariaLabel: 'Mô hình phân tử Operon Lac ở 5 chủng thể lưỡng bội từng phần',
      controlsHtml: `
        <div class="ctrl-row" style="gap:4px;">
          <span>Chọn chủng <i>E. coli</i>:</span>
          <div style="display:flex;gap:4px;flex-wrap:wrap;">
            ${[1, 2, 3, 4, 5].map(k => `<button type="button" class="btn-strip-action" data-stbtn="${k}">Chủng ${k}</button>`).join('')}
          </div>
        </div>
        <div class="ctrl-row">
          <span>Chất cảm ứng allolactose/<code>[IPTG]</code>: <b id="lbl-302-iptg">0% (Chưa có IPTG)</b></span>
        </div>
        <input id="sl-302-iptg" type="range" class="ctrl-slider" min="0" max="100" step="50" value="0" />
      `,
      onStageChange(st, ctrls) {
        if (st === 1) { strainIdx = 4; iptgPct = 100; }
        else if (st === 2) { strainIdx = 3; iptgPct = 0; }
        else if (st === 3) { strainIdx = 5; iptgPct = 0; }
        else if (st === 4) { strainIdx = 5; iptgPct = 100; }
        const sl = ctrls.querySelector('#sl-302-iptg');
        if (sl) sl.value = String(iptgPct);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-302-iptg');
        sl.addEventListener('input', () => {
          iptgPct = parseInt(sl.value, 10);
          refresh();
        });
        ctrls.querySelectorAll('[data-stbtn]').forEach(btn => {
          btn.addEventListener('click', () => {
            strainIdx = parseInt(btn.getAttribute('data-stbtn'), 10);
            refresh();
          });
        });
      },
      render(svg, readout, st, ctrls) {
        const hasIptg = iptgPct >= 50;
        const lbl = ctrls.querySelector('#lbl-302-iptg');
        if (lbl) lbl.textContent = hasIptg ? `${iptgPct}% (+IPTG cảm ứng)` : '0% (−IPTG)';
        ctrls.querySelectorAll('[data-stbtn]').forEach(b => {
          b.classList.toggle('active', parseInt(b.getAttribute('data-stbtn'), 10) === strainIdx);
        });
        const cur = strains[strainIdx];
        const activeZ = hasIptg ? cur.plus : cur.minus;
        const cLock = cur.chrLock(hasIptg);
        const cRnap = cur.chrRnap(hasIptg);
        const fLock = cur.fpLock(hasIptg);
        const fRnap = cur.fpRnap(hasIptg);
        const chrToks = cur.chr.split(/\s+/);

        const rungs1 = [32, 54, 76, 98, 120, 142, 164, 186, 208, 230, 252, 274, 296, 318].map(x => `<line x1="${x}" y1="86" x2="${x}" y2="94" stroke="var(--border-bright)" stroke-width="1.2" />`).join('');
        const rungs2 = [42, 66, 90, 114, 138, 162, 186, 210, 234, 258, 282, 306].map(x => `<line x1="${x}" y1="184" x2="${x}" y2="192" stroke="var(--border-bright)" stroke-width="1.2" />`).join('');

        svg.innerHTML = `
          ${svgHeader(`OPERON LAC (PI–lacI–P–O–Z–Y–A) — CHỦNG ${strainIdx}`, hasIptg ? 'Môi trường: +IPTG' : 'Môi trường: −IPTG')}
          <rect x="18" y="38" width="318" height="90" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="26" y="53" font-size="9.0" font-weight="800" fill="var(--muted)">NST: ${cur.chr}</text>
          <line x1="26" y1="86" x2="326" y2="86" stroke="#64748b" stroke-width="1.8" />
          <line x1="26" y1="94" x2="326" y2="94" stroke="#64748b" stroke-width="1.8" />
          ${rungs1}
          <path d="M 32 84 L 32 72 L 42 72" fill="none" stroke="#7c3aed" stroke-width="1.5" />
          <polygon points="45,72 40,69 40,75" fill="#7c3aed" />
          <rect x="46" y="79" width="36" height="22" rx="4" fill="#7c3aed" />
          <text x="64" y="93" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">${chrToks[1]}</text>
          <ellipse cx="94" cy="75" rx="9" ry="5.5" fill="#059669" />
          <rect x="105" y="79" width="32" height="22" rx="4" fill="#0284c7" />
          <text x="121" y="93" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">${chrToks[2]}</text>
          <rect x="141" y="79" width="34" height="22" rx="4" fill="#d97706" />
          <text x="158" y="93" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">${chrToks[3]}</text>
          <rect x="180" y="79" width="60" height="22" rx="4" fill="${chrToks[4] === 'Z⁺' ? '#059669' : '#64748b'}" />
          <text x="210" y="93" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">lac${chrToks[4]}</text>
          <rect x="244" y="79" width="38" height="22" rx="4" fill="#0284c7" opacity="0.85" />
          <text x="263" y="93" text-anchor="middle" font-size="8.7" font-weight="800" fill="#ffffff">lacY</text>
          <rect x="286" y="79" width="36" height="22" rx="4" fill="#64748b" opacity="0.75" />
          <text x="304" y="93" text-anchor="middle" font-size="8.7" font-weight="800" fill="#ffffff">lacA</text>
          ${cLock ? `
            <circle cx="153" cy="67" r="5" fill="#dc2626" /><circle cx="163" cy="67" r="5" fill="#dc2626" />
            <circle cx="153" cy="75" r="5" fill="#dc2626" /><circle cx="163" cy="75" r="5" fill="#dc2626" />
          ` : (hasIptg && strainIdx !== 1 ? `
            <circle cx="154" cy="63" r="4.5" fill="#94a3b8" /><circle cx="163" cy="63" r="4.5" fill="#94a3b8" />
            <circle cx="158.5" cy="63" r="3" fill="#f59e0b" />
          ` : '')}
          ${cRnap ? `
            <path d="M 192 78 C 192 61, 224 61, 224 78 Z" fill="rgba(16,185,129,0.85)" stroke="#047857" stroke-width="1.3" />
            <path d="M 206 103 Q 222 114, 244 107 T 282 112" fill="none" stroke="#10b981" stroke-width="2" />
          ` : ''}

          <rect x="18" y="134" width="318" height="96" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="26" y="150" font-size="9.0" font-weight="800" fill="var(--muted)">EPISOME ${cur.fp}</text>
          ${strainIdx === 1 ? `
            <ellipse cx="177" cy="186" rx="98" ry="20" fill="none" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 3" />
            <text x="177" y="189" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--muted)">Đơn bội (không mang episome F')</text>
          ` : `
            <path d="M 28 196 C 28 216, 324 216, 324 196" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3" />
            <line x1="28" y1="184" x2="324" y2="184" stroke="#64748b" stroke-width="1.8" />
            <line x1="28" y1="192" x2="324" y2="192" stroke="#64748b" stroke-width="1.8" />
            ${rungs2}
            <path d="M 34 182 L 34 170 L 44 170" fill="none" stroke="#7c3aed" stroke-width="1.5" />
            <polygon points="47,170 42,167 42,173" fill="#7c3aed" />
            <rect x="48" y="177" width="46" height="22" rx="4" fill="#7c3aed" />
            <text x="71" y="191" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">F' ${strainIdx === 2 ? 'I⁻' : 'I⁺'}</text>
            <rect x="102" y="177" width="38" height="22" rx="4" fill="#0284c7" />
            <text x="121" y="191" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">${strainIdx === 5 ? 'P⁻' : 'P⁺'}</text>
            <rect x="146" y="177" width="38" height="22" rx="4" fill="#d97706" />
            <text x="165" y="191" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">${(strainIdx === 3 || strainIdx === 4) ? 'Oᶜ' : 'O⁺'}</text>
            <rect x="192" y="177" width="116" height="22" rx="4" fill="${(strainIdx === 2 || strainIdx === 3) ? '#059669' : '#64748b'}" />
            <text x="250" y="191" text-anchor="middle" font-size="9.1" font-weight="800" fill="#ffffff">${(strainIdx === 2 || strainIdx === 3) ? 'lacZ⁺ – Y⁺' : 'lacZ⁻ – Y⁺'}</text>
            ${fLock ? `
              <circle cx="160" cy="165" r="4.8" fill="#dc2626" /><circle cx="170" cy="165" r="4.8" fill="#dc2626" />
              <circle cx="160" cy="173" r="4.8" fill="#dc2626" /><circle cx="170" cy="173" r="4.8" fill="#dc2626" />
            ` : ''}
            ${fRnap ? `
              <path d="M 215 176 C 215 160, 247 160, 247 176 Z" fill="rgba(16,185,129,0.85)" stroke="#047857" stroke-width="1.3" />
            ` : ''}
            ${(st >= 3 && strainIdx === 5) ? `<text x="108" y="220" text-anchor="middle" font-size="8.8" font-weight="800" fill="#7c3aed">PI riêng vẫn tạo LacI!</text>` : ''}
          `}

          <rect x="346" y="38" width="160" height="192" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="426" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">BÀO TƯƠNG &amp; RNAP</text>
          <text x="426" y="70" text-anchor="middle" font-size="8.8" font-weight="750" fill="#7c3aed">${cur.rep}</text>
          <rect x="362" y="82" width="128" height="54" rx="8" fill="${activeZ ? 'rgba(16,185,129,0.16)' : 'rgba(220,38,38,0.13)'}" stroke="${activeZ ? '#059669' : '#dc2626'}" stroke-width="1.6" />
          <text x="426" y="102" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">β-GALACTOSIDASE (Z⁺)</text>
          <text x="426" y="122" text-anchor="middle" font-size="10.6" font-weight="900" fill="${activeZ ? '#059669' : '#dc2626'}">${activeZ ? 'CÓ TỔNG HỢP (+)' : 'KHÔNG CÓ (−)'}</text>

          ${st === 4 ? `
            <rect x="358" y="150" width="136" height="68" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="426" y="168" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">CHỦNG CẢM ỨNG (−/+)</text>
            <text x="426" y="187" text-anchor="middle" font-size="10.0" font-weight="900" fill="#ffffff">Chủng 2 &amp; Chủng 5</text>
            <text x="426" y="206" text-anchor="middle" font-size="10.4" font-weight="900" fill="#ffffff">Mã số: 25</text>
          ` : `
            <text x="426" y="164" text-anchor="middle" font-size="8.9" fill="var(--muted)">Cảm ứng chuẩn cần:</text>
            <text x="426" y="182" text-anchor="middle" font-size="9.1" font-weight="750" fill="var(--fg)">−IPTG: (−)  và  +IPTG: (+)</text>
            ${st >= 1 ? `<text x="426" y="204" text-anchor="middle" font-size="8.9" font-weight="750" fill="#d97706">Đã loại: ${st === 1 ? 'Chủng 1, 4' : 'Chủng 1, 3, 4'}</text>` : ''}
          `}

          ${stageBannerSvg(st, [
            'Bấm chọn từng Chủng 1..5 và kéo thanh IPTG (0% ↔ 100%) để thử nghiệm biểu hiện.',
            'Chủng 1 thiếu LacI (+/+); Chủng 4 có Z⁺ bị khóa chết bởi P⁻ trên cùng sợi cis (−/−).',
            'Chủng 3 có F\' mang P⁺ Oᶜ Z⁺ miễn nhiễm với cả siêu ức chế Iˢ nên luôn mở (+/+).',
            'Ở Chủng 5, P⁻ trên F\' không ảnh hưởng promoter riêng của I⁺ ⇒ khóa O⁺ khi −IPTG!',
            'Chốt đáp số: Chỉ có Chủng 2 và Chủng 5 cảm ứng được (−/+) ⇒ Mã số 25!'
          ])}
        `;

        readout.innerHTML = st === 0
          ? `🧬 <b>Đang thử Chủng ${strainIdx} (${hasIptg ? '+IPTG' : '−IPTG'}):</b> Trạng thái enzyme β-galactosidase hiện tại là <b>${activeZ ? 'Dương tính (+)' : 'Âm tính (−)'}</b>. Hãy thử đổi thanh IPTG để xem chủng này có cảm ứng được không!`
          : `🔎 <b>Kiểm tra Chủng ${strainIdx}:</b> Khi <code>−IPTG</code> cho <b>(${cur.minus ? '+' : '−'})</b>, khi <code>+IPTG</code> cho <b>(${cur.plus ? '+' : '−'})</b>.`;
      }
    });
  };

  // 302-2: Merozygote Is / Oc Activity Quantification
  window.VARIANT_STAGE_CAPTIONS['302-2'] = {
    title: 'Định Lượng Hoạt Độ Hai Enzyme Trên Chủng Lưỡng Bội Kép Iˢ / F\' Oᶜ',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt nồng độ <code>[IPTG]</code> từ <code>0% → 100%</code> để quan sát phản ứng của tứ phân tử siêu ức chế <code>Iˢ</code> và vòm ARN polymerase trên hai sợi ADN.',
      '👣 <b>Bước 1/4:</b> Protein <code>Iˢ</code> mất túi gắn allolactose/IPTG nên tiếp tục bám chặt khóa cứng <code>O⁺</code> trên NST chính ngay cả khi <code>+IPTG</code> bão hòa!',
      '🔎 <b>Bước 2/4:</b> Do đó sợi NST chính (<code>P⁺ O⁺ Z⁺ Y⁻</code>) đóng góp đúng <code>0 đơn vị</code> β-gal và <code>0 đơn vị</code> permease.',
      '⚖️ <b>Bước 3/4:</b> Ngược lại trên plasmid <code>F\'</code> (<code>P⁺ Oᶜ Z⁺ Y⁺</code>), đột biến <code>Oᶜ</code> không gắn cả <code>Iˢ</code> nên mở tối đa 100%!',
      '🎯 <b>Đáp án (Bước 4/4):</b> Cộng hoạt độ từ hai sợi ADN: <code>100 (Z⁺) + 100 (Y⁺)</code> trên <code>F\'</code> = <b>200 đơn vị</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['302-2'] = function (mountEl) {
    let iptg = 30;
    createBioLabShell(mountEl, {
      ariaLabel: 'Định lượng hoạt độ enzyme của chủng mang đồng thời Is và Oc',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Nồng độ chất cảm ứng <code>[IPTG]</code>: <b id="lbl-3022-ip">30%</b></span>
          <span style="color:#7c3aed;">Iˢ P⁺ O⁺ Z⁺ Y⁻ / F' I⁺ P⁺ Oᶜ Z⁺ Y⁺</span>
        </div>
        <input id="sl-3022-ip" type="range" class="ctrl-slider" min="0" max="100" step="10" value="30" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 1) iptg = 100;
        const sl = ctrls.querySelector('#sl-3022-ip');
        if (sl) sl.value = String(iptg);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3022-ip');
        sl.addEventListener('input', () => {
          iptg = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-3022-ip');
        if (lbl) lbl.textContent = iptg + '% bão hòa';
        const rungsA = [32, 56, 80, 104, 128, 152, 176, 200, 224, 248, 272, 296].map(x => `<line x1="${x}" y1="86" x2="${x}" y2="94" stroke="var(--border-bright)" stroke-width="1.2" />`).join('');
        const rungsB = [32, 56, 80, 104, 128, 152, 176, 200, 224, 248, 272, 296].map(x => `<line x1="${x}" y1="183" x2="${x}" y2="191" stroke="var(--border-bright)" stroke-width="1.2" />`).join('');

        svg.innerHTML = `
          ${svgHeader('VA CHẠM ĐỘT BIẾN TRỘI: Iˢ (TRỘI TRANS) vs. Oᶜ (TRỘI CIS)', `IPTG = ${iptg}%`)}
          <rect x="16" y="38" width="302" height="92" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="24" y="53" font-size="9.0" font-weight="800" fill="#dc2626">NST: PI–Iˢ–P⁺–O⁺–lacZ⁺–lacY⁻–A</text>
          <line x1="26" y1="86" x2="306" y2="86" stroke="#64748b" stroke-width="1.8" />
          <line x1="26" y1="94" x2="306" y2="94" stroke="#64748b" stroke-width="1.8" />
          ${rungsA}
          <rect x="30" y="78" width="36" height="22" rx="4" fill="#dc2626" /><text x="48" y="92" text-anchor="middle" font-size="9.0" font-weight="800" fill="#ffffff">Iˢ</text>
          <rect x="72" y="78" width="36" height="22" rx="4" fill="#0284c7" /><text x="90" y="92" text-anchor="middle" font-size="9.0" font-weight="800" fill="#ffffff">P⁺</text>
          <rect x="114" y="78" width="40" height="22" rx="4" fill="#d97706" /><text x="134" y="92" text-anchor="middle" font-size="9.0" font-weight="800" fill="#ffffff">O⁺</text>
          <rect x="160" y="78" width="54" height="22" rx="4" fill="#059669" opacity="0.45" /><text x="187" y="92" text-anchor="middle" font-size="9.0" font-weight="800" fill="#ffffff">Z⁺</text>
          <rect x="218" y="78" width="46" height="22" rx="4" fill="#64748b" /><text x="241" y="92" text-anchor="middle" font-size="9.0" font-weight="800" fill="#ffffff">Y⁻</text>
          <rect x="268" y="78" width="34" height="22" rx="4" fill="#64748b" opacity="0.65" /><text x="285" y="92" text-anchor="middle" font-size="8.7" font-weight="800" fill="#ffffff">A</text>
          <circle cx="129" cy="65" r="5" fill="#dc2626" /><circle cx="139" cy="65" r="5" fill="#dc2626" />
          <circle cx="129" cy="73" r="5" fill="#dc2626" /><circle cx="139" cy="73" r="5" fill="#dc2626" />
          <circle cx="160" cy="64" r="3.5" fill="#f59e0b" />
          <path d="M 156 64 Q 168 56 178 65" fill="none" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="2 2" />
          ${st >= 2 ? `<text x="167" y="120" text-anchor="middle" font-size="8.9" font-weight="800" fill="#dc2626">NST bị Iˢ khóa: 0 β-gal + 0 Permease</text>` : ''}

          <rect x="16" y="138" width="302" height="94" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="24" y="153" font-size="9.0" font-weight="800" fill="#059669">EPISOME F': PI–I⁺–P⁺–Oᶜ–lacZ⁺–lacY⁺–A</text>
          <line x1="26" y1="183" x2="306" y2="183" stroke="#64748b" stroke-width="1.8" />
          <line x1="26" y1="191" x2="306" y2="191" stroke="#64748b" stroke-width="1.8" />
          ${rungsB}
          <rect x="30" y="175" width="36" height="22" rx="4" fill="#7c3aed" /><text x="48" y="189" text-anchor="middle" font-size="9.0" font-weight="800" fill="#ffffff">I⁺</text>
          <ellipse cx="75" cy="168" rx="8" ry="5" fill="#059669" />
          <rect x="72" y="175" width="36" height="22" rx="4" fill="#0284c7" /><text x="90" y="189" text-anchor="middle" font-size="9.0" font-weight="800" fill="#ffffff">P⁺</text>
          <rect x="114" y="175" width="40" height="22" rx="4" fill="#10b981" /><text x="134" y="189" text-anchor="middle" font-size="9.0" font-weight="800" fill="#ffffff">Oᶜ</text>
          <rect x="160" y="175" width="54" height="22" rx="4" fill="#059669" /><text x="187" y="189" text-anchor="middle" font-size="9.0" font-weight="800" fill="#ffffff">Z⁺</text>
          <rect x="218" y="175" width="46" height="22" rx="4" fill="#0284c7" /><text x="241" y="189" text-anchor="middle" font-size="9.0" font-weight="800" fill="#ffffff">Y⁺</text>
          <rect x="268" y="175" width="34" height="22" rx="4" fill="#059669" opacity="0.7" /><text x="285" y="189" text-anchor="middle" font-size="8.7" font-weight="800" fill="#ffffff">A⁺</text>
          <path d="M 172 174 C 172 158, 206 158, 206 174 Z" fill="rgba(16,185,129,0.88)" stroke="#047857" stroke-width="1.3" />
          <path d="M 186 201 Q 214 210, 242 202 T 292 206" fill="none" stroke="#10b981" stroke-width="2" />
          ${st >= 3 ? `<text x="167" y="222" text-anchor="middle" font-size="8.9" font-weight="800" fill="#059669">F' mở cơ định: 100 β-gal + 100 Permease</text>` : ''}

          <rect x="328" y="38" width="178" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="417" y="55" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">PHÂN TÍCH HOẠT ĐỘ</text>
          ${st < 3 ? `
            <text x="417" y="100" text-anchor="middle" font-size="9.1" fill="var(--muted)">IPTG đang ở mức ${iptg}%:</text>
            <text x="417" y="120" text-anchor="middle" font-size="9.1" font-weight="750" fill="#dc2626">• Iˢ không gắn IPTG</text>
            <text x="417" y="140" text-anchor="middle" font-size="9.1" font-weight="750" fill="#059669">• Oᶜ không gắn Iˢ</text>
            <text x="417" y="166" text-anchor="middle" font-size="8.9" fill="var(--muted)">Hãy tự dự đoán tổng hoạt độ</text>
            <text x="417" y="182" text-anchor="middle" font-size="8.9" fill="var(--muted)">của Z⁺ và Y⁺ từ hai sợi!</text>
          ` : `
            <rect x="344" y="68" width="146" height="24" rx="5" fill="var(--card-alt)" stroke="#059669" />
            <text x="417" y="84" text-anchor="middle" font-size="9.2" font-weight="800" fill="#059669">β-gal (Z⁺): 0 + 100</text>
            <rect x="344" y="98" width="146" height="24" rx="5" fill="var(--card-alt)" stroke="#0284c7" />
            <text x="417" y="114" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">Permease (Y⁺): 0 + 100</text>
            ${st === 4 ? `
              <rect x="342" y="140" width="150" height="74" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
              <text x="417" y="164" text-anchor="middle" font-size="9.0" font-weight="800" fill="#ffffff">TỔNG HOẠT ĐỘ HAI ENZYME</text>
              <text x="417" y="192" text-anchor="middle" font-size="12.8" font-weight="900" fill="#ffffff">200 đơn vị</text>
            ` : ''}
          `}

          ${stageBannerSvg(st, [
            'Kéo thử [IPTG]: chú ý xem chất cảm ứng có tháo được khóa Iˢ trên NST chính hay không.',
            'Iˢ mất túi gắn allolactose/IPTG nên vẫn bám chặt vào O⁺ dù IPTG bão hòa 100%!',
            'Sợi NST chính bị Iˢ khóa hoàn toàn ⇒ không tạo thêm đơn vị Z⁺ nào (tránh bẫy 300!).',
            'Sợi F\' mang đột biến vùng vận hành Oᶜ thoát khỏi Iˢ ⇒ tạo 100 Z⁺ và 100 Y⁺.',
            'Chốt đáp số: Tổng hoạt độ (β-gal + permease) = 100 + 100 = 200 đơn vị!'
          ])}
        `;
        readout.innerHTML = `🧬 <b>Trạng thái tương tác tại [IPTG] = ${iptg}%:</b> Protein <code>I⁺</code> bị IPTG bất hoạt, nhưng protein siêu ức chế <code>Iˢ</code> vẫn hoạt động khóa chặt mọi trình tự <code>O⁺</code> trong tế bào.`;
      }
    });
  };

  // 302-3: Positive Regulation cAMP-CAP & crp- I- Mutant
  window.VARIANT_STAGE_CAPTIONS['302-3'] = {
    title: 'Điều Hòa Dương Tính cAMP–CAP & Động Học Tích Lũy mARN Ở Chủng Đột Biến Kép crp⁻ I⁻',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt thời gian <code>t (0..15 phút)</code> để so sánh tốc độ phiên mã khi có phức <code>cAMP–CAP</code> và khi mất protein <code>CAP (crp⁻)</code>.',
      '👣 <b>Bước 1/4:</b> Nhờ đột biến <code>I⁻</code>, vùng vận hành <code>O⁺</code> hoàn toàn mở dù môi trường không có lactose/IPTG.',
      '🔎 <b>Bước 2/4:</b> Dù không có glucose làm <code>cAMP</code> nội bào rất cao, đột biến <code>crp⁻</code> làm thiếu protein <code>CAP</code> nên không tạo được phức kích hoạt!',
      '⚖️ <b>Bước 3/4:</b> Không có <code>cAMP–CAP</code>, ARN polymerase chỉ phiên mã ở mức nền bằng <code>1/20</code> tối đa: <code>50.0 / 20 = 2.5 bản sao/phút</code>.',
      '🎯 <b>Đáp án (Bước 4/4):</b> Sau <code>t = 12 phút</code> tích lũy, chủng <code>crp⁻ I⁻</code> tổng hợp được đúng <code>2.5 × 12</code> = <b>30 bản sao mARN</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['302-3'] = function (mountEl) {
    let tMin = 6;
    createBioLabShell(mountEl, {
      ariaLabel: 'Đồ thị tích lũy mARN lac ở chủng đột biến kép crp- I-',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Thời gian nuôi cấy <code>t</code>: <b id="lbl-3023-t">6 phút</b></span>
          <span style="color:#d97706;">Môi trường: Không Glucose · Không IPTG</span>
        </div>
        <input id="sl-3023-t" type="range" class="ctrl-slider" min="1" max="15" step="1" value="6" />
      `,
      onStageChange(st, ctrls) {
        if (st === 4) tMin = 12;
        else if (st === 0 && tMin === 12) tMin = 6;
        const sl = ctrls.querySelector('#sl-3023-t');
        if (sl) sl.value = String(tMin);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3023-t');
        sl.addEventListener('input', () => {
          tMin = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-3023-t');
        if (lbl) lbl.textContent = tMin + ' phút';
        const gx0 = 56, gy0 = 212, gw = 244, gh = 152;
        const sx = (t) => gx0 + (t / 15) * gw;
        const sy = (n) => gy0 - (n / 750) * gh;

        svg.innerHTML = `
          ${svgHeader('ĐIỀU HÒA DƯƠNG TÍNH cAMP–CAP Ở CHỦNG ĐỘT BIẾN crp⁻ I⁻', `t = ${tMin} phút`)}
          <line x1="${gx0}" y1="${gy0}" x2="${gx0 + gw + 8}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy0 - gh - 8}" stroke="var(--fg)" stroke-width="1.4" />
          ${[3, 6, 9, 12, 15].map(t => `<line x1="${sx(t)}" y1="${gy0}" x2="${sx(t)}" y2="${gy0 + 4}" stroke="var(--fg)" stroke-width="1.1" /><text x="${sx(t)}" y="${gy0 + 14}" text-anchor="middle" font-size="9.0" fill="var(--fg)">${t}</text>`).join('')}
          <line x1="${gx0 - 4}" y1="${sy(600)}" x2="${gx0}" y2="${sy(600)}" stroke="var(--fg)" stroke-width="1.1" />
          <line x1="${gx0 - 4}" y1="${sy(300)}" x2="${gx0}" y2="${sy(300)}" stroke="var(--fg)" stroke-width="1.1" />
          <text x="${gx0 - 6}" y="${sy(600) + 3}" text-anchor="end" font-size="9.0" fill="#0284c7">600</text>
          <text x="${gx0 - 6}" y="${sy(300) + 3}" text-anchor="end" font-size="9.0" fill="var(--muted)">300</text>
          <text x="${gx0 - 6}" y="${gy0 + 3}" text-anchor="end" font-size="9.0" fill="var(--muted)">0</text>
          <text x="${gx0 + gw / 2}" y="${gy0 + 26}" text-anchor="middle" font-size="9.2" font-weight="750" fill="var(--fg)">Thời gian t (phút)</text>

          <line x1="${gx0}" y1="${gy0}" x2="${sx(15)}" y2="${sy(750)}" stroke="#0284c7" stroke-width="2" stroke-dasharray="4 3" />
          <circle cx="${sx(tMin)}" cy="${sy(50 * tMin)}" r="3.6" fill="#0284c7" />
          <text x="${sx(6.8)}" y="${sy(545)}" font-size="8.9" font-weight="800" fill="#0284c7">crp⁺ I⁻ (50/phút)</text>

          <line x1="${gx0}" y1="${gy0}" x2="${sx(15)}" y2="${sy(37.5)}" stroke="#d97706" stroke-width="2.8" />
          <circle cx="${sx(tMin)}" cy="${sy(2.5 * tMin)}" r="5" fill="#d97706" stroke="#ffffff" stroke-width="1.5" />
          <text x="${sx(2.4)}" y="${gy0 - 18}" font-size="8.9" font-weight="800" fill="#d97706">crp⁻ I⁻ (mức nền 1/20)</text>

          ${st === 4 ? `
            <rect x="${sx(12) - 68}" y="${sy(30) - 42}" width="116" height="21" rx="6" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="${sx(12) - 10}" y="${sy(30) - 28}" text-anchor="middle" font-size="9.4" font-weight="850" fill="#ffffff">t=12p ⇒ 30 bản sao</text>
          ` : ''}

          <rect x="318" y="38" width="188" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="412" y="54" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">VÙNG KHỞI ĐỘNG P(lac)</text>
          <circle cx="344" cy="66" r="4" fill="#10b981" /><circle cx="358" cy="64" r="4" fill="#10b981" /><circle cx="372" cy="67" r="4" fill="#10b981" />
          <line x1="330" y1="90" x2="494" y2="90" stroke="#64748b" stroke-width="2.2" />
          <rect x="334" y="76" width="68" height="22" rx="5" fill="var(--card-alt)" stroke="#dc2626" stroke-dasharray="3 2" />
          <text x="368" y="90.5" text-anchor="middle" font-size="8.7" font-weight="800" fill="#dc2626">CAP trống</text>
          <rect x="408" y="76" width="44" height="22" rx="5" fill="#0284c7" />
          <text x="430" y="90.5" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">P⁺</text>
          <rect x="456" y="76" width="36" height="22" rx="5" fill="#059669" />
          <text x="474" y="90.5" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">O⁺</text>
          <path d="M 416 75 C 416 63, 444 63, 444 75 Z" fill="rgba(217,119,6,0.45)" stroke="#d97706" stroke-width="1.3" stroke-dasharray="2 2" />

          <text x="412" y="118" text-anchor="middle" font-size="9.0" fill="#059669">✓ cAMP nội bào: <tspan font-weight="800">RẤT CAO</tspan></text>
          <text x="412" y="136" text-anchor="middle" font-size="9.0" fill="#dc2626">✗ Protein CAP (crp⁻): <tspan font-weight="800">KHÔNG CÓ</tspan></text>
          <text x="412" y="154" text-anchor="middle" font-size="9.0" fill="#059669">✓ Vùng O⁺ (do I⁻): <tspan font-weight="800">MỞ 100%</tspan></text>
          ${st >= 3 ? `
            <rect x="332" y="168" width="160" height="48" rx="7" fill="var(--card-alt)" stroke="#d97706" />
            <text x="412" y="186" text-anchor="middle" font-size="9.0" font-weight="800" fill="#d97706">Tốc độ nền: 50 / 20 = 2.5 /phút</text>
            <text x="412" y="204" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">Hiện tại (${tMin}p): ${(2.5 * tMin).toFixed(1)} bản sao</text>
          ` : ''}

          ${stageBannerSvg(st, [
            'Kéo thời gian t để đối chiếu đường đối chứng crp⁺ (dốc cao) với chủng đột biến crp⁻ (sát đáy).',
            'Đột biến I⁻ giúp vùng vận hành O⁺ mở hoàn toàn mà không cần chất cảm ứng IPTG.',
            'Đột biến crp⁻ làm đứt cầu nối cAMP → ADN khiến ARN polymerase bám rất yếu vào P⁺.',
            'Tốc độ phiên mã giảm 20 lần xuống mức nền cơ sở: 50.0 / 20 = 2.5 bản sao/phút.',
            'Chốt đáp số sau 12 phút: N = 2.5 × 12 = 30 bản sao mARN!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `⏱️ <b>Đang khảo sát tại t = ${tMin} phút:</b> Đối chứng có đủ phức <code>cAMP–CAP</code> đạt <code>${50 * tMin}</code> bản sao, trong khi chủng thiếu <code>CAP (crp⁻)</code> chỉ phiên mã ở mức nền thấp.`
          : `🧬 <b>Cơ chế phân tử:</b> <code>cAMP</code> không thể tự bám vào ADN nếu thiếu protein <code>CAP</code>; tại <code>t = ${tMin} phút</code> lượng mARN tích lũy của chủng <code>crp⁻ I⁻</code> là <code>${(2.5 * tMin).toFixed(1)} bản sao</code>.`;
      }
    });
  };

  // 302-4: Transcriptional Polarity on Polycistronic mRNA (Z_amber & Rho)
  window.VARIANT_STAGE_CAPTIONS['302-4'] = {
    title: 'Hiệu Ứng Phân Cực Phiên Mã – Dịch Mã Do Codon Vô Nghĩa UAG & Nhân Tố Rho',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt xác suất cắt sớm của vòng helicase 6 tiểu đơn vị <code>Rho</code> để quan sát số phức hợp phiên mã vượt qua đoạn mARN trần sang tới <code>lacY⁺</code>.',
      '👣 <b>Bước 1/4:</b> Trên plasmid <code>F\' (Z⁺ Y⁻)</code>: phiên mã thông suốt 100% nhưng alen <code>Y⁻</code> bị hỏng nên tạo <code>0</code> phân tử permease chức năng.',
      '🔎 <b>Bước 2/4:</b> Trên NST chính (<code>Z(amber) Y⁺</code>): ribosome 70S rơi ra tại codon 401 (<code>UAG</code>), phơi bày mARN trần cho helicase <code>Rho</code> bám vào!',
      '⚖️ <b>Bước 3/4:</b> Với <code>85%</code> lượt phiên mã bị <code>Rho</code> cắt đứt, còn <code>15%</code> bản mARN kéo dài trọn vẹn tới trình tự Shine–Dalgarno riêng của <code>lacY⁺</code>.',
      '🎯 <b>Đáp án (Bước 4/4):</b> Số phân tử permease chức năng trung bình trên mỗi tế bào là <code>120 × 15%</code> = <b>18 phân tử</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['302-4'] = function (mountEl) {
    let rhoPct = 60;
    createBioLabShell(mountEl, {
      ariaLabel: 'Mô hình hiệu ứng phân cực phiên mã do đột biến vô nghĩa Z_amber và nhân tố Rho',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Hiệu suất chấm dứt sớm của nhân tố <code>Rho</code>: <b id="lbl-3024-r">60%</b></span>
          <span style="color:#0284c7;">Mức chuẩn không phân cực: 120 LacY/tế bào</span>
        </div>
        <input id="sl-3024-r" type="range" class="ctrl-slider" min="0" max="95" step="5" value="60" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 3) rhoPct = 85;
        else if (st === 0 && rhoPct === 85) rhoPct = 60;
        const sl = ctrls.querySelector('#sl-3024-r');
        if (sl) sl.value = String(rhoPct);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3024-r');
        sl.addEventListener('input', () => {
          rhoPct = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-3024-r');
        if (lbl) lbl.textContent = rhoPct + '%';
        const readThrough = 100 - rhoPct;
        const lacYCount = (120 * readThrough) / 100;
        const rhoSubunits = [0, 1, 2, 3, 4, 5].map(k => {
          const a = (k / 6) * Math.PI * 2;
          return `<circle cx="${(182 + 8 * Math.cos(a)).toFixed(1)}" cy="${(72 + 8 * Math.sin(a)).toFixed(1)}" r="3.4" fill="#d97706" stroke="#ffffff" stroke-width="0.7" />`;
        }).join('');

        svg.innerHTML = `
          ${svgHeader('HIỆU ỨNG PHÂN CỰC CIS TRÊN mARN ĐA CISTRON (CODON 401 UAG)', `Rho cắt: ${rhoPct}%`)}
          <rect x="16" y="38" width="488" height="108" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="26" y="54" font-size="9.1" font-weight="800" fill="var(--fg)">mARN NST CHÍNH: 5' — lacZ (UAG-401) — [SD] — lacY⁺ — lacA — 3'</text>
          <line x1="28" y1="98" x2="486" y2="98" stroke="#0284c7" stroke-width="3.6" />

          <rect x="36" y="85" width="210" height="26" rx="5" fill="rgba(2,132,199,0.18)" stroke="#0284c7" stroke-width="1.4" />
          <ellipse cx="56" cy="78" rx="9" ry="6" fill="#059669" /><ellipse cx="56" cy="86" rx="7" ry="4" fill="#10b981" />
          <ellipse cx="84" cy="78" rx="9" ry="6" fill="#059669" /><ellipse cx="84" cy="86" rx="7" ry="4" fill="#10b981" />
          <path d="M 56 71 Q 50 63 58 59" fill="none" stroke="#059669" stroke-width="1.6" />
          <path d="M 84 71 Q 78 62 88 58" fill="none" stroke="#059669" stroke-width="1.6" />
          <line x1="112" y1="74" x2="112" y2="116" stroke="#dc2626" stroke-width="2.4" />
          <text x="112" y="70" text-anchor="middle" font-size="9.0" font-weight="850" fill="#dc2626">UAG(401)</text>
          <text x="180" y="101" text-anchor="middle" font-size="8.9" font-weight="750" fill="#dc2626">mARN trần</text>
          ${rhoSubunits}
          <text x="202" y="75" font-size="8.8" font-weight="900" fill="#d97706">Rho</text>

          <rect x="256" y="87" width="28" height="22" rx="4" fill="#7c3aed" />
          <text x="270" y="101.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">SD</text>
          <ellipse cx="304" cy="79" rx="8" ry="5.5" fill="#059669" opacity="${Math.max(0.3, readThrough / 100)}" />
          <rect x="290" y="85" width="124" height="26" rx="5" fill="#059669" opacity="${Math.max(0.25, readThrough / 100)}" stroke="#059669" stroke-width="1.6" />
          <text x="352" y="101.5" text-anchor="middle" font-size="9.3" font-weight="850" fill="var(--fg)">lacY⁺ (${readThrough}% tới)</text>
          <path d="M 416 84 C 416 68, 444 68, 444 84 Z" fill="rgba(2,132,199,0.72)" stroke="#0284c7" stroke-width="1.2" />
          <rect x="422" y="85" width="56" height="26" rx="5" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="450" y="101.5" text-anchor="middle" font-size="9.0" fill="var(--muted)">lacA</text>
          <text x="260" y="135" text-anchor="middle" font-size="8.9" fill="var(--muted)">Ribosome mới vẫn bám vào vùng Shine–Dalgarno (SD) của lacY⁺ nếu mARN thoát khỏi Rho!</text>

          <rect x="16" y="152" width="226" height="80" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="129" y="170" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--muted)">PLASMID F' (Z⁺ — Y⁻)</text>
          <text x="129" y="190" text-anchor="middle" font-size="9.0" fill="var(--fg)">• Không bị phân cực Rho (100% mARN)</text>
          <text x="129" y="209" text-anchor="middle" font-size="9.1" font-weight="800" fill="#dc2626">• Mang alen hỏng Y⁻ ⇒ 0 LacY chức năng</text>

          <rect x="254" y="152" width="250" height="80" rx="9" fill="${st === 4 ? '#059669' : 'var(--card)'}" stroke="${st === 4 ? '#10b981' : 'var(--border)'}" stroke-width="${st === 4 ? '2.2' : '1.1'}" />
          ${st === 4 ? `
            <text x="379" y="172" text-anchor="middle" font-size="9.1" font-weight="800" fill="#ffffff">TỔNG PERMEASE CHỨC NĂNG (LacY)</text>
            <text x="379" y="196" text-anchor="middle" font-size="12.8" font-weight="900" fill="#ffffff">120 × 15% = 18 phân tử</text>
            <text x="379" y="216" text-anchor="middle" font-size="8.9" font-weight="750" fill="#ffffff">(0 từ F' + 18 từ NST chính)</text>
          ` : `
            <text x="379" y="170" text-anchor="middle" font-size="9.2" font-weight="800" fill="#059669">NST CHÍNH (Z(amber) — Y⁺)</text>
            <text x="379" y="190" text-anchor="middle" font-size="9.0" fill="var(--fg)">• Vượt qua trạm Rho: <tspan font-weight="800">100% − ${rhoPct}% = ${readThrough}%</tspan></text>
            <text x="379" y="209" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">• Tạo ra: 120 × ${readThrough}% = ${lacYCount.toFixed(1)} phân tử</text>
          `}

          ${stageBannerSvg(st, [
            'Kéo hiệu suất cắt sớm của Rho để thấy mối quan hệ giữa độ lộ mARN trần và biểu hiện lacY⁺.',
            'Plasmid F\' tuy có Z⁺ bảo vệ mARN nhưng lại mang Y⁻ nên đóng góp 0 phân tử permease.',
            'Trên NST chính, UAG ở codon 401 làm rụng ribosome, để lộ đoạn dài mARN cho Rho bám.',
            '85% phức phiên mã bị Rho cắt đứt ⇒ còn 15% đọc thông qua vùng SD riêng của lacY⁺.',
            'Chốt đáp số: 120 × 0.15 = 18 phân tử permease LacY chức năng/tế bào!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🔬 <b>Mô phỏng hiệu ứng phân cực:</b> Khi <code>Rho</code> chấm dứt sớm <code>${rhoPct}%</code> lượt phiên mã sau codon <code>UAG</code>, còn <code>${readThrough}%</code> mARN đọc sang tới <code>lacY⁺</code>.`
          : `📊 <b>Kết quả định lượng:</b> Tỉ lệ đọc thông <code>${readThrough}%</code> trên bản sao <code>Y⁺</code> duy nhất tạo ra <code>${lacYCount.toFixed(1)} phân tử</code> permease/tế bào.`;
      }
    });
  };

  // ==========================================================================
  // CHUYÊN ĐỀ 303: LIÊN KẾT – HOÁN VỊ GEN, HỆ SỐ NHIỄU & BẢN ĐỒ 3 ĐIỂM (cM)
  // ==========================================================================
  window.VIZ_STAGE_CAPTIONS_EXT['bio_303_linkage'] = [
    '🖼️ <b>Hình gốc (Bước 0/4):</b> Khảo sát 4 cặp lớp kiểu hình phép lai phân tích (<code>N = 1000</code>). Kéo thanh trượt duyệt từng lớp để nhận diện giao tử gốc và giao tử chéo kép!',
    '👣 <b>Bước 1/4:</b> Đối chiếu lớp gốc <code>ABD / abd (740)</code> với lớp nhỏ nhất chéo kép <code>AbD / aBd (10)</code> ⇒ Chỉ có <code>B/b</code> đảo vị trí nên <b>B nằm ở chính giữa</b>!',
    '🔎 <b>Bước 2/4:</b> Tính khoảng cách đoạn I (<code>A–B</code>): cộng chéo đơn I (<code>79 + 81 = 160</code>) với chéo kép (<code>6 + 4 = 10</code>) được <code>170/1000 = 17 cM</code>.',
    '⚖️ <b>Bước 3/4:</b> Tính khoảng cách đoạn II (<code>B–D</code>): cộng chéo đơn II (<code>43 + 47 = 90</code>) với chéo kép (<code>10</code>) được <code>100/1000 = 10 cM</code> (tránh bẫy bỏ sót 2×DCO!).',
    '🎯 <b>Đáp án (Bước 4/4):</b> Bản đồ hoàn chỉnh <code>A — 17 cM — B — 10 cM — D</code> ⇒ Khoảng cách hai gen ngoài cùng là <b>27 cM</b>!'
  ];

  window.VIZ_REGISTRY['bio_303_linkage'] = function (mountEl) {
    let focusGrp = 0; // 0: all, 1: Parental, 2: SCO1, 3: SCO2, 4: DCO
    const groups = [
      { name: 'Gốc: ABD (366) + abd (374)', sum: 740, color: '#0284c7', tag: 'Liên kết gốc' },
      { name: 'Đơn I: Abd (79) + aBD (81)', sum: 160, color: '#059669', tag: 'Chéo đơn A–B' },
      { name: 'Đơn II: ABd (43) + abD (47)', sum: 90, color: '#d97706', tag: 'Chéo đơn B–D' },
      { name: 'Kép: AbD (6) + aBd (4)', sum: 10, color: '#dc2626', tag: 'Chéo kép DCO' }
    ];

    createBioLabShell(mountEl, {
      ariaLabel: 'Bản đồ di truyền ba điểm và phân bố 1000 cá thể lai phân tích ở Drosophila',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Soi nhóm kiểu hình đời con (<code>0 = Tất cả, 1..4 = Từng lớp</code>): <b id="lbl-303-g">Tất cả 4 lớp</b></span>
        </div>
        <input id="sl-303-g" type="range" class="ctrl-slider" min="0" max="4" step="1" value="0" />
      `,
      onStageChange(st, ctrls) {
        if (st === 1) focusGrp = 4;
        else if (st === 2) focusGrp = 2;
        else if (st === 3) focusGrp = 3;
        else focusGrp = 0;
        const sl = ctrls.querySelector('#sl-303-g');
        if (sl) sl.value = String(focusGrp);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-303-g');
        sl.addEventListener('input', () => {
          focusGrp = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-303-g');
        if (lbl) lbl.textContent = focusGrp === 0 ? 'Tất cả 4 lớp (N = 1000)' : groups[focusGrp - 1].tag;

        svg.innerHTML = `
          ${svgHeader('LẬP BẢN ĐỒ DI TRUYỀN BA ĐIỂM DROSOPHILA (N = 1000)', 'Lai phân tích × aabbdd')}
          <rect x="16" y="38" width="276" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="26" y="54" font-size="9.3" font-weight="800" fill="var(--fg)">PHÂN BỐ 8 LỚP KIỂU HÌNH (4 CẶP ĐỐI XỨNG)</text>
          <line x1="26" y1="222" x2="210" y2="222" stroke="var(--border-bright)" stroke-width="1.2" />
          ${[0, 50, 100, 150].map(dx => `<line x1="${26 + dx}" y1="220" x2="${26 + dx}" y2="225" stroke="var(--muted)" stroke-width="1.1" />`).join('')}
          ${groups.map((g, idx) => {
            const y = 66 + idx * 38;
            const bw = Math.max(8, (g.sum / 760) * 168);
            const hl = (focusGrp === 0 || focusGrp === idx + 1);
            return `
              <circle cx="31" cy="${y + 7}" r="3.2" fill="${g.color}" opacity="${hl ? '1' : '0.4'}" />
              <text x="39" y="${y + 10}" font-size="9.0" font-weight="750" fill="${hl ? 'var(--fg)' : 'var(--muted)'}">${g.name}</text>
              <rect x="26" y="${y + 14}" width="${bw.toFixed(1)}" height="11.5" rx="4" fill="${g.color}" opacity="${hl ? '1' : '0.28'}" />
              <text x="${32 + bw}" y="${y + 23.5}" font-size="9.0" font-weight="800" fill="${g.color}">${g.sum} (${(g.sum / 10).toFixed(1)}%)</text>
            `;
          }).join('')}

          <rect x="302" y="38" width="204" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="404" y="54" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">BẢN ĐỒ &amp; CHÉO KÉP BIVALENT</text>
          <path d="M 322 95 L 368 95 L 388 113 L 444 113 L 462 95 L 486 95" fill="none" stroke="#0284c7" stroke-width="2.4" />
          <path d="M 322 113 L 368 113 L 388 95 L 444 95 L 462 113 L 486 113" fill="none" stroke="#94a3b8" stroke-width="2.0" stroke-dasharray="3 2" />
          <ellipse cx="352" cy="104" rx="4" ry="8" fill="#64748b" />

          <circle cx="330" cy="95" r="8.5" fill="#0284c7" /><text x="330" y="98.3" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">${st >= 1 ? 'A' : '?'}</text>
          <circle cx="424" cy="113" r="8.5" fill="#7c3aed" /><text x="424" y="116.3" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">${st >= 1 ? 'B' : '?'}</text>
          <circle cx="478" cy="95" r="8.5" fill="#059669" /><text x="478" y="98.3" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">${st >= 1 ? 'D' : '?'}</text>

          <line x1="330" y1="130" x2="478" y2="130" stroke="var(--muted)" stroke-width="1.2" />
          <line x1="330" y1="126" x2="330" y2="134" stroke="#0284c7" stroke-width="1.4" />
          <line x1="424" y1="126" x2="424" y2="134" stroke="#7c3aed" stroke-width="1.4" />
          <line x1="478" y1="126" x2="478" y2="134" stroke="#059669" stroke-width="1.4" />

          ${st >= 1 ? `<text x="404" y="74" text-anchor="middle" font-size="9.0" font-weight="800" fill="#7c3aed">DCO đảo B/b ⇒ B nằm giữa!</text>` : `<text x="404" y="74" text-anchor="middle" font-size="8.9" fill="var(--muted)">Xác định locus nằm giữa...</text>`}
          ${st >= 2 ? `<text x="377" y="143" text-anchor="middle" font-size="9.1" font-weight="800" fill="#059669">17 cM</text>` : ''}
          ${st >= 3 ? `<text x="451" y="143" text-anchor="middle" font-size="9.1" font-weight="800" fill="#d97706">10 cM</text>` : ''}

          ${st >= 3 && st < 4 ? `
            <text x="404" y="166" text-anchor="middle" font-size="8.9" font-weight="750" fill="#dc2626">⚠️ RF trực tiếp A–D = 25%</text>
            <text x="404" y="182" text-anchor="middle" font-size="8.9" font-weight="750" fill="var(--fg)">Phải cộng bù 2 × DCO (2 × 1%)</text>
          ` : ''}

          ${st === 4 ? `
            <rect x="318" y="150" width="172" height="68" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="404" y="168" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">KHOẢNG CÁCH HAI ĐẦU MÚT A–D</text>
            <text x="404" y="191" text-anchor="middle" font-size="13.0" font-weight="900" fill="#ffffff">17 + 10 = 27 cM</text>
            <text x="404" y="208" text-anchor="middle" font-size="8.8" font-weight="750" fill="#ffffff">(25% + 2 × 1% = 27 cM)</text>
          ` : ''}

          ${stageBannerSvg(st, [
            'So sánh 4 cặp lớp kiểu hình đối xứng: lớn nhất (740) là gốc, nhỏ nhất (10) là chéo kép.',
            'Đối chiếu gốc ABD với chéo kép AbD: chỉ alen B/b đổi chỗ ⇒ Trật tự là A — B — D.',
            'Đoạn A–B: (160 đơn I + 10 kép) / 1000 = 17.0% ⇒ 17 cM.',
            'Đoạn B–D: (90 đơn II + 10 kép) / 1000 = 10.0% ⇒ 10 cM.',
            'Chốt đáp số: Khoảng cách bản đồ giữa hai gen ngoài cùng A và D là 27 cM!'
          ])}
        `;
        readout.innerHTML = focusGrp === 0
          ? `🧬 <b>Tổng mẫu N = 1000 ruồi đời con:</b> Kéo thanh trượt để bóc tách từng lớp tái tổ hợp đơn và trao đổi chéo kép.`
          : `🔎 <b>Đang soi [${groups[focusGrp - 1].tag}]:</b> <code>${groups[focusGrp - 1].name}</code> — tổng <code>${groups[focusGrp - 1].sum}/1000</code> cá thể (<code>${(groups[focusGrp - 1].sum / 10).toFixed(1)}%</code>).`;
      }
    });
  };

  // 303-2: Chromosomal Interference in Maize (C - Sh - Wx)
  window.VARIANT_STAGE_CAPTIONS['303-2'] = {
    title: 'Nhiễu Nhiễm Sắc Thể (Chromosomal Interference) Trên NST Số 9 Ở Cây Ngô (N = 5000)',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt mức cản trở cơ học của chiasma để thấy số hạt trao đổi chéo kép bị giảm thấp hơn mức kỳ vọng độc lập.',
      '👣 <b>Bước 1/4:</b> Tính tần số hoán vị thực từng đoạn (nhớ cộng 20 hạt DCO!): <code>f₁ = (230+20)/5000 = 0.05</code>; <code>f₂ = (980+20)/5000 = 0.20</code>.',
      '🔎 <b>Bước 2/4:</b> Nếu hai đoạn độc lập hoàn toàn, số hạt chéo kép kỳ vọng phải là <code>5000 × 0.05 × 0.20 = 50 hạt</code> (<code>1.0%</code>).',
      '⚖️ <b>Bước 3/4:</b> Thực tế chỉ thu được <code>20 hạt</code> chéo kép ⇒ Hệ số trùng hợp <code>C = 20 / 50 = 0.40</code>.',
      '🎯 <b>Đáp án (Bước 4/4):</b> Hệ số nhiễu nhiễm sắc thể là <code>I = 1 − C = 1 − 0.40</code> = <b>0.60</b> (60% số chéo kép bị ngăn cản)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['303-2'] = function (mountEl) {
    let obsDco = 35;
    createBioLabShell(mountEl, {
      ariaLabel: 'Mô hình hệ số trùng hợp C và hệ số nhiễu I trên nhiễm sắc thể số 9 của ngô',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Số hạt trao đổi chéo kép giả định (trên mốc kỳ vọng 50): <b id="lbl-3032-d">35 hạt</b></span>
          <span style="color:#0284c7;">N = 5000 hạt ngô</span>
        </div>
        <input id="sl-3032-d" type="range" class="ctrl-slider" min="0" max="50" step="5" value="35" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 3) obsDco = 20;
        else if (st === 0 && obsDco === 20) obsDco = 35;
        const sl = ctrls.querySelector('#sl-3032-d');
        if (sl) sl.value = String(obsDco);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3032-d');
        sl.addEventListener('input', () => {
          obsDco = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-3032-d');
        if (lbl) lbl.textContent = obsDco + ' hạt';
        const cSim = obsDco / 50;
        const iSim = 1 - cSim;

        svg.innerHTML = `
          ${svgHeader('NHIỄU TRAO ĐỔI CHÉO TRÊN NST SỐ 9 CÂY NGÔ: C — Sh — Wx', 'N = 5000 hạt')}
          <rect x="16" y="38" width="246" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="139" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">BỘ TỨ 4 CROMATIT BẮT CHÉO (C–Sh–Wx)</text>
          <line x1="34" y1="76" x2="246" y2="76" stroke="#0284c7" stroke-width="2.2" opacity="0.55" />
          <path d="M 34 88 L 90 88 L 122 112 L 180 112 L 210 88 L 246 88" fill="none" stroke="#0284c7" stroke-width="3.2" />
          <path d="M 34 112 L 90 112 L 122 88 L 180 88 L 210 112 L 246 112" fill="none" stroke="#d97706" stroke-width="3.2" />
          <line x1="34" y1="124" x2="246" y2="124" stroke="#d97706" stroke-width="2.2" opacity="0.55" />
          <ellipse cx="68" cy="82" rx="4.5" ry="8" fill="#0284c7" />
          <ellipse cx="68" cy="118" rx="4.5" ry="8" fill="#d97706" />
          <circle cx="48" cy="88" r="4.2" fill="#0284c7" /><circle cx="151" cy="88" r="4.2" fill="#7c3aed" /><circle cx="236" cy="88" r="4.2" fill="#059669" />
          <circle cx="48" cy="112" r="4.2" fill="#64748b" /><circle cx="151" cy="112" r="4.2" fill="#7c3aed" /><circle cx="236" cy="112" r="4.2" fill="#059669" />
          <text x="48" y="70" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">C</text>
          <text x="151" y="70" text-anchor="middle" font-size="9.1" font-weight="800" fill="#7c3aed">Sh</text>
          <text x="236" y="70" text-anchor="middle" font-size="9.1" font-weight="800" fill="#059669">Wx</text>
          <circle cx="106" cy="100" r="12" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3 2" />
          <circle cx="195" cy="100" r="12" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3 2" />
          <path d="M 118 100 Q 127 93, 136 100 T 154 100 T 172 100 L 183 100" fill="none" stroke="#dc2626" stroke-width="1.3" />
          <text x="139" y="144" text-anchor="middle" font-size="8.9" fill="var(--muted)">Lực căng xoắn cản trở 2 chiasma đứng sát nhau</text>
          ${st >= 1 ? `
            <text x="139" y="168" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">f₁(C–Sh) = (230 + 20)/5000 = 0.05</text>
            <text x="139" y="188" text-anchor="middle" font-size="9.1" font-weight="800" fill="#059669">f₂(Sh–Wx) = (980 + 20)/5000 = 0.20</text>
          ` : ''}

          <rect x="272" y="38" width="234" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="389" y="55" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">SO SÁNH HẠT CHÉO KÉP (DCO)</text>

          <text x="286" y="82" font-size="9.0" font-weight="750" fill="var(--fg)">Kỳ vọng độc lập (f₁×f₂×N = 50 hạt):</text>
          <rect x="286" y="88" width="180" height="16" rx="5" fill="#0284c7" />
          <text x="472" y="100" font-size="9.1" font-weight="800" fill="#0284c7">50</text>

          <text x="286" y="122" font-size="9.0" font-weight="750" fill="var(--fg)">Quan sát đang xét (${obsDco} hạt):</text>
          <rect x="286" y="128" width="${(180 * obsDco / 50).toFixed(1)}" height="16" rx="5" fill="#d97706" />
          <rect x="${(286 + 180 * obsDco / 50).toFixed(1)}" y="128" width="${(180 * (50 - obsDco) / 50).toFixed(1)}" height="16" rx="4" fill="rgba(220,38,38,0.16)" stroke="#dc2626" stroke-dasharray="3 2" />
          <text x="472" y="140" font-size="9.1" font-weight="800" fill="#dc2626">−${50 - obsDco}</text>

          ${st === 4 ? `
            <rect x="286" y="156" width="206" height="62" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="389" y="175" text-anchor="middle" font-size="9.0" font-weight="800" fill="#ffffff">C = 20 / 50 = 0.40 ⇒ HỆ SỐ NHIỄU</text>
            <text x="389" y="202" text-anchor="middle" font-size="13.2" font-weight="900" fill="#ffffff">I = 1 − 0.40 = 0.60</text>
          ` : `
            <text x="389" y="174" text-anchor="middle" font-size="9.2" font-weight="800" fill="#7c3aed">Trùng hợp C = ${obsDco}/50 = ${cSim.toFixed(2)}</text>
            <text x="389" y="196" text-anchor="middle" font-size="9.2" font-weight="800" fill="#dc2626">Phần bị nhiễu chặn: ${(iSim * 100).toFixed(0)}%</text>
          `}

          ${stageBannerSvg(st, [
            'Kéo thanh trượt số hạt chéo kép để hiểu mối quan hệ bù nhau giữa trùng hợp C và nhiễu I.',
            'Cộng đủ 20 hạt DCO vào cả hai đoạn: f₁ = 250/5000 = 0.05; f₂ = 1000/5000 = 0.20.',
            'Số hạt DCO kỳ vọng khi không có nhiễu là 5000 × 0.05 × 0.20 = 50 hạt.',
            'Đề bài ghi nhận 20 hạt DCO ⇒ Hệ số trùng hợp C = 20 / 50 = 0.40.',
            'Chốt đáp số: Hệ số nhiễu nhiễm sắc thể I = 1 − 0.40 = 0.60!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🌽 <b>Thử nghiệm nhiễu bắt chéo:</b> Nếu quan sát <code>${obsDco}/50</code> hạt chéo kép thì tỉ lệ trùng hợp là <code>C = ${cSim.toFixed(2)}</code>.`
          : `📐 <b>Phép tính chuẩn:</b> <code>f₁ = 0.05</code>, <code>f₂ = 0.20</code> ⇒ Kỳ vọng <code>50</code> hạt DCO, thực tế <code>${obsDco}</code> hạt.`;
      }
    });
  };

  // 303-3: Inverse 3-Point Problem (MnQ / mNq with I = 0.40)
  window.VARIANT_STAGE_CAPTIONS['303-3'] = {
    title: 'Bài Toán Ngược Ba Điểm: Săn Tìm Giao Tử Chéo Kép MNQ Từ Kiểu Gen Chéo MnQ / mNq',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt hệ số nhiễu <code>I</code> để xem sự phân phối lại tỉ lệ giữa 8 loại giao tử của cá thể cái <code>MnQ / mNq</code>.',
      '👣 <b>Bước 1/4:</b> Với <code>I = 0.40</code> ⇒ <code>C = 0.60</code>; tổng tần số hai giao tử trao đổi chéo kép là <code>f(DCO) = 0.60 × 0.20 × 0.15 = 1.8%</code>.',
      '🔎 <b>Bước 2/4:</b> Nhìn hai mạch gốc của mẹ <code>M—n—Q</code> và <code>m—N—q</code>: muốn gom đủ 3 alen trội <code>M—N—Q</code> phải đổi riêng locus giữa <code>n ↔ N</code>!',
      '⚖️ <b>Bước 3/4:</b> Đổi riêng locus giữa chính là sản phẩm của <b>trao đổi chéo kép</b> gồm hai giao tử đối xứng <code>MNQ</code> và <code>mnq</code>.',
      '🎯 <b>Đáp án (Bước 4/4):</b> Chia đôi tổng tần số chéo kép: <code>P(M-N-Q-) = f(MNQ) = 1.8% / 2</code> = <b>0.9%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['303-3'] = function (mountEl) {
    let iVal = 0.20;
    createBioLabShell(mountEl, {
      ariaLabel: 'Mô hình phân bố 8 loại giao tử từ cá thể dị hợp chéo MnQ/mNq',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Hệ số nhiễu dương <code>I</code>: <b id="lbl-3033-i">0.20</b></span>
          <span style="color:#7c3aed;">Kiểu gen mẹ: MnQ / mNq (20 cM · 15 cM)</span>
        </div>
        <input id="sl-3033-i" type="range" class="ctrl-slider" min="0" max="0.80" step="0.10" value="0.20" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 1) iVal = 0.40;
        else if (st === 0 && Math.abs(iVal - 0.40) < 0.01) iVal = 0.20;
        const sl = ctrls.querySelector('#sl-3033-i');
        if (sl) sl.value = String(iVal);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3033-i');
        sl.addEventListener('input', () => {
          iVal = parseFloat(sl.value);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-3033-i');
        if (lbl) lbl.textContent = iVal.toFixed(2);
        const C = 1 - iVal;
        const dcoTot = C * 0.20 * 0.15 * 100; // %
        const sco1Tot = 20 - dcoTot;
        const sco2Tot = 15 - dcoTot;
        const parTot = 100 - dcoTot - sco1Tot - sco2Tot;

        svg.innerHTML = `
          ${svgHeader('BÀI TOÁN NGƯỢC 3 ĐIỂM: MnQ / mNq × mnq / mnq', `C = 1 − I = ${C.toFixed(2)}`)}
          <rect x="16" y="38" width="234" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="133" y="55" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">PHA LIÊN KẾT CỦA MẸ (MnQ / mNq)</text>
          <line x1="32" y1="82" x2="232" y2="82" stroke="#0284c7" stroke-width="1.6" opacity="0.45" />
          <line x1="32" y1="92" x2="232" y2="92" stroke="#0284c7" stroke-width="4.2" />
          <line x1="32" y1="130" x2="232" y2="130" stroke="#d97706" stroke-width="4.2" />
          <line x1="32" y1="140" x2="232" y2="140" stroke="#d97706" stroke-width="1.6" opacity="0.45" />
          <ellipse cx="82" cy="87" rx="4" ry="7" fill="#0284c7" />
          <ellipse cx="82" cy="135" rx="4" ry="7" fill="#d97706" />
          <line x1="52" y1="68" x2="136" y2="68" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="136" y1="68" x2="212" y2="68" stroke="var(--muted)" stroke-width="1.1" />
          <circle cx="52" cy="92" r="8.5" fill="#0284c7" /><text x="52" y="95.3" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">M</text>
          <circle cx="136" cy="92" r="8.5" fill="#64748b" /><text x="136" y="95.3" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">n</text>
          <circle cx="212" cy="92" r="8.5" fill="#0284c7" /><text x="212" y="95.3" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">Q</text>

          <circle cx="52" cy="130" r="8.5" fill="#64748b" /><text x="52" y="133.3" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">m</text>
          <circle cx="136" cy="130" r="8.5" fill="#059669" /><text x="136" y="133.3" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">N</text>
          <circle cx="212" cy="130" r="8.5" fill="#64748b" /><text x="212" y="133.3" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">q</text>

          ${st >= 2 ? `
            <path d="M 52 92 L 96 92 L 116 130 L 156 130 L 178 92 L 212 92" fill="none" stroke="#10b981" stroke-width="2.5" stroke-dasharray="4 2" />
            <text x="133" y="164" text-anchor="middle" font-size="9.0" font-weight="800" fill="#059669">Đường đứt xanh lấy M — N — Q</text>
            <text x="133" y="180" text-anchor="middle" font-size="9.0" font-weight="800" fill="#dc2626">⇒ Chính là giao tử CHÉO KÉP!</text>
          ` : `
            <text x="133" y="168" text-anchor="middle" font-size="9.0" fill="var(--muted)">Khoảng M–N = 20 cM · N–Q = 15 cM</text>
          `}
          <text x="94" y="65" text-anchor="middle" font-size="8.8" font-weight="750" fill="var(--fg)">20 cM</text>
          <text x="174" y="65" text-anchor="middle" font-size="8.8" font-weight="750" fill="var(--fg)">15 cM</text>

          <rect x="260" y="38" width="246" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="383" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">8 LOẠI GIAO TỬ CÁI (MỖI CẶP CHIA ĐÔI)</text>
          <text x="272" y="78" font-size="9.1" fill="var(--fg)">• Liên kết gốc (<tspan font-weight="700">MnQ, mNq</tspan>): <tspan font-weight="800">${parTot.toFixed(2)}%</tspan> (${(parTot / 2).toFixed(2)}% × 2)</text>
          <text x="272" y="99" font-size="9.1" fill="var(--fg)">• Chéo đơn I (<tspan font-weight="700">MNq, mnQ</tspan>): <tspan font-weight="800">${sco1Tot.toFixed(2)}%</tspan> (${(sco1Tot / 2).toFixed(2)}% × 2)</text>
          <text x="272" y="120" font-size="9.1" fill="var(--fg)">• Chéo đơn II (<tspan font-weight="700">Mnq, mNQ</tspan>): <tspan font-weight="800">${sco2Tot.toFixed(2)}%</tspan> (${(sco2Tot / 2).toFixed(2)}% × 2)</text>
          <text x="272" y="141" font-size="9.2" font-weight="800" fill="#dc2626">• Chéo kép (<tspan font-weight="700">MNQ + mnq</tspan>): <tspan font-weight="800">${dcoTot.toFixed(2)}%</tspan> tổng</text>

          ${st === 4 ? `
            <rect x="274" y="156" width="218" height="62" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="383" y="175" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">TỈ LỆ ĐỜI CON TRỘI CẢ BA (M-N-Q-)</text>
            <text x="383" y="202" text-anchor="middle" font-size="13.2" font-weight="900" fill="#ffffff">f(MNQ) = 1.8% / 2 = 0.9%</text>
          ` : `
            <rect x="274" y="160" width="218" height="52" rx="7" fill="var(--card-alt)" stroke="var(--border)" />
            <text x="383" y="182" text-anchor="middle" font-size="9.2" fill="var(--fg)">Mỗi loại giao tử chéo kép chiếm một nửa:</text>
            <text x="383" y="200" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0284c7">${st === 0 ? 'Kéo I để xem tổng DCO biến thiên' : `f(MNQ) = f(mnq) = ${(dcoTot / 2).toFixed(2)}%`}</text>
          `}

          ${stageBannerSvg(st, [
            'Kéo thanh trượt hệ số nhiễu I để xem tổng tần số chéo kép DCO và chéo đơn thay đổi.',
            'Tại I = 0.40 ⇒ C = 0.60 ⇒ Tổng hai giao tử chéo kép f(DCO) = 0.60 × 0.20 × 0.15 = 1.8%.',
            'Từ MnQ / mNq, giao tử mang cả 3 alen trội MNQ đòi hỏi 2 lần bắt chéo ở hai bên N.',
            'Chia đôi lớp chéo kép cho hai giao tử bù nhau MNQ và mnq (tránh bẫy quên chia 2!).',
            'Chốt đáp số: P(M-N-Q-) = f(MNQ) = 1.8% / 2 = 0.9%!'
          ])}
        `;
        readout.innerHTML = `🧬 <b>Kiểm tra tổng 8 loại giao tử tại I = ${iVal.toFixed(2)}:</b> <code>${parTot.toFixed(2)}% + ${sco1Tot.toFixed(2)}% + ${sco2Tot.toFixed(2)}% + ${dcoTot.toFixed(2)}% = 100.00%</code>.`;
      }
    });
  };

  // 303-4: Meiotic Chiasma % -> F2 Selfing (Different Male/Female Recombination)
  window.VARIANT_STAGE_CAPTIONS['303-4'] = {
    title: 'Từ Tỉ Lệ Tế Bào Có Chiasma Giảm Phân Đến Bảng Hợp Tử Đời F₂ (Ab/aB × Ab/aB)',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt tỉ lệ tế bào sinh noãn có chiasma để thấy vì sao 1 tế bào bắt chéo đơn chỉ tạo ra <code>50%</code> giao tử hoán vị!',
      '👣 <b>Bước 1/4:</b> Trong 4 cromatit của kỳ đầu I, chỉ 2 sợi trong đổi đoạn ⇒ <code>f(đực) = 40%/2 = 20%</code> (<code>ab = 10%</code>) và <code>f(cái) = 60%/2 = 30%</code> (<code>ab = 15%</code>).',
      '🔎 <b>Bước 2/4:</b> Tỉ lệ hợp tử đồng hợp lặn <code>aabb</code> ở <code>F₂</code> bằng tích hai giao tử lặn: <code>0.10 × 0.15 = 0.015</code> (<code>1.5%</code>).',
      '⚖️ <b>Bước 3/4:</b> Đẳng thức <code>P(A-B-) = 50% + P(aabb)</code> vẫn nghiệm đúng tuyệt đối ngay cả khi <code>f(đực) ≠ f(cái)</code>!',
      '🎯 <b>Đáp án (Bước 4/4):</b> Tỉ lệ cây thân cao, hoa đỏ (<code>A-B-</code>) ở đời <code>F₂</code> là <code>50% + 1.5%</code> = <b>51.5%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['303-4'] = function (mountEl) {
    let femCellPct = 40;
    createBioLabShell(mountEl, {
      ariaLabel: 'Mô hình cơ chế 4 cromatit giảm phân và phân ly đời F2 của Ab/aB tự thụ phấn',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Tỉ lệ tế bào sinh noãn có chiasma đơn: <b id="lbl-3034-c">40%</b></span>
          <span style="color:#0284c7;">Hạt phấn cố định: 40% tế bào có chiasma</span>
        </div>
        <input id="sl-3034-c" type="range" class="ctrl-slider" min="0" max="80" step="10" value="40" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 1) femCellPct = 60;
        else if (st === 0 && femCellPct === 60) femCellPct = 40;
        const sl = ctrls.querySelector('#sl-3034-c');
        if (sl) sl.value = String(femCellPct);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3034-c');
        sl.addEventListener('input', () => {
          femCellPct = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-3034-c');
        if (lbl) lbl.textContent = femCellPct + '% tế bào';
        const fMale = 0.20, abMale = 0.10;
        const fFem = (femCellPct / 100) / 2;
        const abFem = fFem / 2;
        const aabb = abMale * abFem * 100;
        const domAB = 50 + aabb;

        svg.innerHTML = `
          ${svgHeader('CƠ CHẾ 4 CROMATIT GIẢM PHÂN & TỰ THỤ PHẤN F₁ (Ab / aB)', `Noãn có chiasma: ${femCellPct}%`)}
          <rect x="16" y="38" width="234" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="133" y="55" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">1 TẾ BÀO CÓ CHIASMA (4 CROMATIT)</text>
          <line x1="34" y1="76" x2="202" y2="76" stroke="#0284c7" stroke-width="3.0" />
          <circle cx="52" cy="76" r="4" fill="#0284c7" /><circle cx="182" cy="76" r="4" fill="#64748b" />
          <text x="209" y="79" font-size="8.8" font-weight="800" fill="#0284c7">Ab</text>

          <path d="M 34 96 L 108 96 L 136 118 L 202 118" fill="none" stroke="#059669" stroke-width="3.0" />
          <circle cx="52" cy="96" r="4" fill="#0284c7" /><circle cx="182" cy="118" r="4" fill="#059669" />
          <text x="209" y="121" font-size="8.8" font-weight="800" fill="#059669">AB★</text>

          <path d="M 34 118 L 108 118 L 136 96 L 202 96" fill="none" stroke="#dc2626" stroke-width="3.0" />
          <circle cx="52" cy="118" r="4" fill="#64748b" /><circle cx="182" cy="96" r="4" fill="#64748b" />
          <text x="209" y="99" font-size="8.8" font-weight="800" fill="#dc2626">ab★</text>

          <line x1="34" y1="138" x2="202" y2="138" stroke="#d97706" stroke-width="3.0" />
          <circle cx="52" cy="138" r="4" fill="#64748b" /><circle cx="182" cy="138" r="4" fill="#d97706" />
          <text x="209" y="141" font-size="8.8" font-weight="800" fill="#d97706">aB</text>

          <ellipse cx="80" cy="86" rx="4.5" ry="12" fill="#0284c7" opacity="0.7" />
          <ellipse cx="80" cy="128" rx="4.5" ry="12" fill="#d97706" opacity="0.7" />
          <circle cx="122" cy="107" r="9" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="2 2" />

          <text x="133" y="164" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">⇒ Tạo 2 liên kết + 2 hoán vị (f = %TB / 2)</text>
          <text x="133" y="184" text-anchor="middle" font-size="9.0" font-weight="750" fill="#dc2626">⇒ Riêng giao tử lặn ab = f / 2 = %TB / 4</text>
          ${st >= 1 ? `<text x="133" y="206" text-anchor="middle" font-size="9.0" font-weight="800" fill="#7c3aed">ab(đực) = 10% · ab(cái) = ${(abFem * 100).toFixed(1)}%</text>` : ''}

          <rect x="260" y="38" width="246" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="383" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">PHÂN LY KIỂU HÌNH ĐỜI F₂</text>
          <rect x="276" y="68" width="214" height="30" rx="6" fill="var(--card-alt)" stroke="#dc2626" />
          <text x="383" y="87" text-anchor="middle" font-size="9.4" font-weight="800" fill="#dc2626">Thấp, trắng (aabb) = ${st === 0 ? 'ab(đực) × ab(cái)' : `0.10 × ${abFem.toFixed(2)} = ${aabb.toFixed(2)}%`}</text>

          <rect x="276" y="106" width="103" height="28" rx="6" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="327.5" y="124" text-anchor="middle" font-size="9" font-weight="750" fill="var(--fg)">A-bb: ${(25 - aabb).toFixed(1)}%</text>
          <rect x="387" y="106" width="103" height="28" rx="6" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="438.5" y="124" text-anchor="middle" font-size="9" font-weight="750" fill="var(--fg)">aaB-: ${(25 - aabb).toFixed(1)}%</text>

          ${st === 4 ? `
            <rect x="274" y="146" width="218" height="72" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="383" y="166" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">THÂN CAO, HOA ĐỎ (A-B- = 50% + aabb)</text>
            <text x="383" y="194" text-anchor="middle" font-size="13.5" font-weight="900" fill="#ffffff">50% + 1.5% = 51.5%</text>
          ` : `
            <rect x="276" y="146" width="214" height="68" rx="7" fill="var(--card-alt)" stroke="#0284c7" />
            <text x="383" y="172" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0284c7">Công thức tổng quát F₁ × F₁:</text>
            <text x="383" y="194" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--fg)">P(A-B-) = 50% + P(aabb)</text>
          `}

          ${stageBannerSvg(st, [
            'Kéo tỉ lệ tế bào noãn có chiasma để thấy mối liên hệ chia 4 ra giao tử hoán vị ab.',
            'Hạt phấn: 40% TB chiasma ⇒ ab = 10%; Noãn: 60% TB chiasma ⇒ ab = 15%.',
            'Hợp tử lặn kép aabb = 0.10 × 0.15 = 0.015 (1.5%).',
            'Vì tổng cây cao A- luôn bằng 75% và A-bb = 25% − aabb ⇒ A-B- = 50% + aabb.',
            'Chốt đáp số: Tỉ lệ cây F₂ thân cao, hoa đỏ (A-B-) là 51.5%!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🌸 <b>Khảo sát giảm phân:</b> Với <code>${femCellPct}%</code> tế bào sinh noãn có chiasma đơn, tần số hoán vị cái là <code>f = ${(fFem * 100).toFixed(0)}%</code> (giao tử <code>ab = ${(abFem * 100).toFixed(1)}%</code>).`
          : `📊 <b>Tổ hợp tự thụ phấn F₂:</b> <code>aabb = ${aabb.toFixed(2)}%</code> • <code>A-bb = aaB- = ${(25 - aabb).toFixed(2)}%</code> • <code>A-B- = ${domAB.toFixed(2)}%</code>.`;
      }
    });
  };

  // ==========================================================================
  // CHUYÊN ĐỀ 304: THẾ NƯỚC TẾ BÀO THỰC VẬT (Ψ = Ψs + Ψp) & QUANG HỢP C3–C4
  // ==========================================================================
  window.VIZ_STAGE_CAPTIONS_EXT['bio_304_c3c4cam'] = [
    '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt nồng độ đường <code>Sucrose</code> ngoài cốc để quan sát dòng nước thẩm thấu và độ phồng trương của thành tế bào cellulose.',
    '👣 <b>Bước 1/4:</b> Ở <code>T = 27 °C = 300 K</code> và <code>C = 0.20 M</code> (<code>i = 1</code>), thế nước dung dịch ngoài là <code>Ψ(dd) = −0.4986 MPa</code>.',
    '🔎 <b>Bước 2/4:</b> Ban đầu tế bào có <code>Ψ(tb,0) = −0.90 + 0.20 = −0.70 MPa &lt; −0.4986 MPa</code> ⇒ Nước đi từ cốc VÀO tế bào!',
    '⚖️ <b>Bước 3/4:</b> Nước đi vào đẩy màng ép căng lên thành cellulose làm <code>Ψp</code> tăng dần cho tới khi <code>Ψ(tb) = Ψ(dd)</code>.',
    '🎯 <b>Đáp án (Bước 4/4):</b> Khi cân bằng <code>−0.90 + Ψp = −0.4986</code> ⇒ Áp suất trương đạt <b>Ψp ≈ 0.40 MPa</b> (<code>+0.4014 MPa</code>)!'
  ];

  window.VIZ_REGISTRY['bio_304_c3c4cam'] = function (mountEl) {
    let cSuc = 0.30;
    createBioLabShell(mountEl, {
      ariaLabel: 'Mô hình cân bằng thế nước và áp suất trương của tế bào thực vật trong dung dịch sucrose',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Nồng độ Sucrose bên ngoài <code>C</code>: <b id="lbl-304-c">0.30 M</b></span>
          <span style="color:#0284c7;">Ψ<sub>s</sub> nội bào = −0.90 MPa · T = 300 K</span>
        </div>
        <input id="sl-304-c" type="range" class="ctrl-slider" min="0.00" max="0.45" step="0.05" value="0.30" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 1) cSuc = 0.20;
        else if (st === 0 && Math.abs(cSuc - 0.20) < 0.005) cSuc = 0.30;
        const sl = ctrls.querySelector('#sl-304-c');
        if (sl) sl.value = String(cSuc);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-304-c');
        sl.addEventListener('input', () => {
          cSuc = parseFloat(sl.value);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-304-c');
        if (lbl) lbl.textContent = cSuc.toFixed(2) + ' M';
        const psiOut = -1 * cSuc * 0.00831 * 300;
        const psiS = -0.90;
        const psiPEq = Math.max(0, psiOut - psiS);
        const isPlasmolysed = (psiOut - psiS) < 0;
        const vacRx = isPlasmolysed ? 44 : Math.round(52 + psiPEq * 18);
        const vacRy = isPlasmolysed ? 32 : Math.round(38 + psiPEq * 12);

        // Höfler diagram curves over relative cell volume v in [0, 1] (0 = incipient plasmolysis Ψp=0, 1 = full turgor Ψw=0)
        const hx0 = 296, hyZero = 104, hw = 186;
        const hsx = (u) => hx0 + u * hw;
        const hsy = (mp) => hyZero - mp * 34; // +1.0 -> y=70, 0 -> y=104, -1.0 -> y=138
        let hPtsP = [], hPtsS = [], hPtsW = [];
        for (let k = 0; k <= 20; k++) {
          const u = k / 20;
          const pS = -0.90 / (0.85 + 0.15 * u) * 0.92; // ~ -1.0 to -0.90
          const pP = 0.90 * Math.pow(u, 1.35);
          const pW = pS + pP;
          hPtsP.push(`${hsx(u).toFixed(1)},${hsy(pP).toFixed(1)}`);
          hPtsS.push(`${hsx(u).toFixed(1)},${hsy(pS).toFixed(1)}`);
          hPtsW.push(`${hsx(u).toFixed(1)},${hsy(pW).toFixed(1)}`);
        }
        const uCur = isPlasmolysed ? 0 : Math.min(1, psiPEq / 0.90);

        svg.innerHTML = `
          ${svgHeader('GIẢN ĐỒ HÖFLER & CÂN BẰNG THẾ NƯỚC: Ψw = Ψs + Ψp', `C = ${cSuc.toFixed(2)} M · 300 K`)}
          <rect x="16" y="38" width="248" height="194" rx="10" fill="rgba(2,132,199,0.08)" stroke="#0284c7" stroke-width="1.3" />
          <text x="140" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">CỐC SUCROSE (${cSuc.toFixed(2)} M · Ψdd = ${psiOut.toFixed(2)})</text>
          <polygon points="56,74 224,74 234,130 224,186 56,186 46,130" fill="var(--card)" stroke="#059669" stroke-width="3.6" />
          <ellipse cx="140" cy="130" rx="${vacRx}" ry="${vacRy}" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="2" />
          <circle cx="82" cy="94" r="6" fill="#7c3aed" opacity="0.65" />
          <ellipse cx="196" cy="92" rx="6" ry="3.5" fill="#059669" />
          <ellipse cx="198" cy="166" rx="6" ry="3.5" fill="#059669" />
          <ellipse cx="82" cy="166" rx="6" ry="3.5" fill="#059669" />
          ${!isPlasmolysed ? `
            <line x1="32" y1="130" x2="56" y2="130" stroke="#0284c7" stroke-width="2" />
            <polygon points="60,130 53,126 53,134" fill="#0284c7" />
            <line x1="248" y1="130" x2="224" y2="130" stroke="#0284c7" stroke-width="2" />
            <polygon points="220,130 227,126 227,134" fill="#0284c7" />
          ` : `
            <line x1="58" y1="130" x2="34" y2="130" stroke="#dc2626" stroke-width="2" />
            <polygon points="30,130 37,126 37,134" fill="#dc2626" />
          `}
          <text x="140" y="126" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">Không bào</text>
          <text x="140" y="142" text-anchor="middle" font-size="9.0" font-weight="750" fill="#7c3aed">Ψs = −0.90 MPa</text>
          <text x="140" y="212" text-anchor="middle" font-size="9.1" font-weight="800" fill="${isPlasmolysed ? '#dc2626' : '#059669'}">
            ${isPlasmolysed ? '⚠️ Co nguyên sinh (Ψp = 0 MPa)' : '✓ Tế bào trương nước (Ψp > 0)'}
          </text>

          <rect x="274" y="38" width="232" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="390" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">GIẢN ĐỒ HÖFLER (Ψp, Ψw, Ψs)</text>
          <line x1="${hx0}" y1="${hyZero}" x2="${hx0 + hw + 4}" y2="${hyZero}" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 2" />
          <line x1="${hx0}" y1="68" x2="${hx0}" y2="146" stroke="var(--fg)" stroke-width="1.3" />
          <text x="${hx0 - 4}" y="${hyZero + 3}" text-anchor="end" font-size="8.6" fill="var(--muted)">0</text>
          <polyline fill="none" stroke="#059669" stroke-width="2.1" points="${hPtsP.join(' ')}" />
          <polyline fill="none" stroke="#0284c7" stroke-width="2.1" points="${hPtsW.join(' ')}" />
          <polyline fill="none" stroke="#7c3aed" stroke-width="1.9" stroke-dasharray="3 2" points="${hPtsS.join(' ')}" />
          <circle cx="${hsx(uCur)}" cy="${hsy(psiPEq)}" r="4.2" fill="#059669" stroke="#ffffff" stroke-width="1.2" />
          <circle cx="${hsx(uCur)}" cy="${hsy(Math.max(-1.0, psiOut))}" r="4.2" fill="#0284c7" stroke="#ffffff" stroke-width="1.2" />
          <text x="${hx0 + hw - 2}" y="76" text-anchor="end" font-size="8.6" font-weight="800" fill="#059669">Ψp &gt; 0</text>
          <text x="${hx0 + hw - 2}" y="116" text-anchor="end" font-size="8.6" font-weight="800" fill="#0284c7">Ψw</text>
          <text x="${hx0 + 36}" y="144" font-size="8.6" font-weight="800" fill="#7c3aed">Ψs = −0.90</text>

          ${st === 4 ? `
            <rect x="286" y="160" width="208" height="60" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="390" y="179" text-anchor="middle" font-size="9.0" font-weight="800" fill="#ffffff">ÁP SUẤT TRƯƠNG KHI CÂN BẰNG</text>
            <text x="390" y="205" text-anchor="middle" font-size="13.0" font-weight="900" fill="#ffffff">Ψp ≈ +0.40 MPa</text>
          ` : `
            <text x="390" y="168" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">${st >= 1 || Math.abs(cSuc - 0.20) > 0.005 ? `Ψ(dd) = −iCRT = ${psiOut.toFixed(4)} MPa` : 'Bước 1: Tính Ψ(dd) tại C = 0.20 M'}</text>
            <text x="390" y="188" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">Cân bằng: Ψs + Ψp = Ψ(dd)</text>
            ${st >= 2 ? `<text x="390" y="208" text-anchor="middle" font-size="8.8" font-weight="750" fill="#d97706">Ψ(tb,0) = −0.70 &lt; −0.4986 ⇒ Hút nước!</text>` : ''}
          `}

          ${stageBannerSvg(st, [
            'Kéo nồng độ Sucrose C từ 0 đến 0.45 M để thấy điểm trạng thái dịch chuyển trên giản đồ Höfler.',
            'Đổi T = 27 + 273 = 300 K ⇒ Ψ(dd) = −1 × 0.20 × 0.00831 × 300 = −0.4986 MPa.',
            'Ban đầu Ψ(tb,0) = −0.90 + 0.20 = −0.70 MPa thấp hơn Ψ(dd) nên nước đi vào tế bào.',
            'Dòng nước dừng khi Ψ(tb) = Ψ(dd) ⇔ −0.90 + Ψp = −0.4986 MPa.',
            'Chốt đáp số: Áp suất trương cân bằng Ψp = +0.4014 MPa ≈ 0.40 MPa!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `💧 <b>Khảo sát thẩm thấu tại C = ${cSuc.toFixed(2)} M:</b> Thế nước dung dịch <code>Ψ<sub>dd</sub> = ${psiOut.toFixed(3)} MPa</code>.`
          : `⚖️ <b>Cân bằng thế nước:</b> <code>Ψ<sub>dd</sub> = ${psiOut.toFixed(4)} MPa</code> • <code>Ψ<sub>s</sub> = −0.90 MPa</code> ${st >= 3 ? `• <code>Ψ<sub>p</sub> = +${psiPEq.toFixed(3)} MPa</code>` : ''}.`;
      }
    });
  };

  // 304-2: Incipient Plasmolysis in CaCl2 (i = 3)
  window.VARIANT_STAGE_CAPTIONS['304-2'] = {
    title: 'Vi Trường Kính Hiển Vi Biểu Bì Hành Tím Trong Dung Dịch Điện Ly CaCl₂ (i = 3)',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt nồng độ muối <code>CaCl₂</code> để quan sát màng sinh chất bắt đầu tách khỏi góc thành tế bào (co nguyên sinh sơ khởi).',
      '👣 <b>Bước 1/4:</b> Tại ranh giới co nguyên sinh sơ khởi, lực ép của màng lên thành vừa triệt tiêu về <code>Ψp = 0 MPa</code> ⇒ <code>Ψ(tb) = Ψs = −1.122 MPa</code>.',
      '🔎 <b>Bước 2/4:</b> Muối điện ly mạnh <code>CaCl₂ → Ca²⁺ + 2 Cl⁻</code> tạo ra đúng <code>i = 3</code> tiểu phân ion tự do trên mỗi phân tử!',
      '⚖️ <b>Bước 3/4:</b> Tích số điện ly – nhiệt độ là <code>i × R × T = 3 × 0.00831 × 300 = 7.479 L·MPa/mol</code>.',
      '🎯 <b>Đáp án (Bước 4/4):</b> Nồng độ <code>CaCl₂</code> gây co nguyên sinh sơ khởi là <code>1.122 / 7.479</code> ≈ <b>0.15 M</b> (<code>0.150 M</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['304-2'] = function (mountEl) {
    let cSalt = 0.08;
    createBioLabShell(mountEl, {
      ariaLabel: 'Mô hình kính hiển vi co nguyên sinh biểu bì hành tím trong dung dịch CaCl2',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Nồng độ dung dịch <code>CaCl₂</code>: <b id="lbl-3042-c">0.080 M</b></span>
          <span style="color:#7c3aed;">Ψ<sub>s</sub>(sơ khởi) = −1.122 MPa · T = 300 K</span>
        </div>
        <input id="sl-3042-c" type="range" class="ctrl-slider" min="0.05" max="0.25" step="0.01" value="0.08" />
      `,
      onStageChange(st, ctrls) {
        if (st === 4) cSalt = 0.15;
        else if (st === 0 && Math.abs(cSalt - 0.15) < 0.005) cSalt = 0.08;
        const sl = ctrls.querySelector('#sl-3042-c');
        if (sl) sl.value = String(cSalt);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3042-c');
        sl.addEventListener('input', () => {
          cSalt = parseFloat(sl.value);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-3042-c');
        if (lbl) lbl.textContent = cSalt.toFixed(2) + ' M';
        const psiSalt = -3 * cSalt * 0.00831 * 300;
        const diff = psiSalt - (-1.122); // >0 turgid, ~0 incipient, <0 concave/convex plasmolysis
        const shrink = diff < -0.02 ? Math.min(34, Math.round(Math.abs(diff) * 42)) : (Math.abs(diff) <= 0.02 ? 8 : 0);

        svg.innerHTML = `
          ${svgHeader('CO NGUYÊN SINH BIỂU BÌ VẢY HÀNH TÍM TRONG CaCl₂', `i = 3 ion · C = ${cSalt.toFixed(2)} M`)}
          <rect x="16" y="38" width="246" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="139" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">VI TRƯỜNG BIỂU BÌ HÀNH TÍM (400×)</text>
          <polyline points="26,82 56,82 40,132 56,182 26,182" fill="none" stroke="#059669" stroke-width="1.6" opacity="0.45" />
          <polyline points="252,82 222,82 238,132 222,182 252,182" fill="none" stroke="#059669" stroke-width="1.6" opacity="0.45" />
          <polygon points="56,82 222,82 238,132 222,182 56,182 40,132" fill="var(--card-alt)" stroke="#059669" stroke-width="3.4" />
          <line x1="56" y1="82" x2="${58 + shrink}" y2="${88 + Math.round(shrink * 0.55)}" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="2 2" />
          <line x1="222" y1="82" x2="${220 - shrink}" y2="${88 + Math.round(shrink * 0.55)}" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="2 2" />
          <line x1="56" y1="182" x2="${58 + shrink}" y2="${176 - Math.round(shrink * 0.55)}" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="2 2" />
          <line x1="222" y1="182" x2="${220 - shrink}" y2="${176 - Math.round(shrink * 0.55)}" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="2 2" />
          <rect x="${56 + shrink}" y="${85 + Math.round(shrink * 0.55)}" width="${166 - 2 * shrink}" height="${94 - Math.round(shrink * 1.1)}" rx="${8 + shrink}" fill="rgba(124,58,237,0.34)" stroke="#7c3aed" stroke-width="2.2" />
          <circle cx="94" cy="112" r="5.5" fill="#7c3aed" opacity="0.6" />
          <circle cx="48" cy="67" r="4.5" fill="#0284c7" /><circle cx="62" cy="67" r="3.4" fill="#d97706" /><circle cx="72" cy="67" r="3.4" fill="#d97706" />
          <circle cx="206" cy="196" r="4.5" fill="#0284c7" /><circle cx="220" cy="196" r="3.4" fill="#d97706" /><circle cx="230" cy="196" r="3.4" fill="#d97706" />
          <text x="139" y="130" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">Không bào антоцианин</text>
          <text x="139" y="146" text-anchor="middle" font-size="8.9" font-weight="750" fill="#7c3aed">${diff > 0.02 ? 'Đang trương (Ψp > 0)' : (diff >= -0.02 ? '★ SƠ KHỞI (Ψp = 0)' : 'Co nguyên sinh lõm/lồi')}</text>
          <text x="139" y="214" text-anchor="middle" font-size="9.0" font-weight="750" fill="#0284c7">CaCl₂ → 1 Ca²⁺ + 2 Cl⁻ (i = 3 hạt)</text>

          <rect x="272" y="38" width="234" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="389" y="55" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">PHÂN TÍCH ĐIỆN LY VAN 'T HOFF</text>
          <rect x="286" y="68" width="206" height="28" rx="6" fill="var(--card-alt)" stroke="${st >= 1 ? '#0284c7' : 'var(--border)'}" />
          <text x="389" y="86" text-anchor="middle" font-size="9.2" font-weight="750" fill="var(--fg)">${st >= 1 ? '1) Sơ khởi: Ψp = 0 ⇒ Ψ(dd) = −1.122 MPa' : '1) Điều kiện áp suất trương tại điểm sơ khởi'}</text>

          <rect x="286" y="103" width="206" height="28" rx="6" fill="var(--card-alt)" stroke="${st >= 2 ? '#7c3aed' : 'var(--border)'}" />
          <text x="389" y="121" text-anchor="middle" font-size="9.2" font-weight="750" fill="${st >= 2 ? '#7c3aed' : 'var(--muted)'}">${st >= 2 ? '2) Hệ số Van \'t Hoff của CaCl₂: i = 3' : '2) Xác định số tiểu phân ion phân ly i'}</text>

          <rect x="286" y="138" width="206" height="28" rx="6" fill="var(--card-alt)" stroke="${st >= 3 ? '#d97706' : 'var(--border)'}" />
          <text x="389" y="156" text-anchor="middle" font-size="9.2" font-weight="750" fill="${st >= 3 ? '#d97706' : 'var(--muted)'}">${st >= 3 ? '3) i × R × T = 3 × 0.00831 × 300 = 7.479' : '3) Tính tích số i × R × T ở 300 K'}</text>

          ${st === 4 ? `
            <rect x="286" y="174" width="206" height="48" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="389" y="191" text-anchor="middle" font-size="9.1" font-weight="800" fill="#ffffff">NỒNG ĐỘ CaCl₂ SƠ KHỞI</text>
            <text x="389" y="212" text-anchor="middle" font-size="12.5" font-weight="900" fill="#ffffff">C = 0.150 M</text>
          ` : `
            <text x="389" y="198" text-anchor="middle" font-size="9.3" font-weight="750" fill="#0284c7">Ψ(CaCl₂ hiện tại) = ${psiSalt.toFixed(3)} MPa</text>
          `}

          ${stageBannerSvg(st, [
            'Kéo nồng độ CaCl₂ tăng dần để tìm ngưỡng màng sinh chất vừa tách nhẹ ở các góc.',
            'Co nguyên sinh sơ khởi xảy ra đúng khi Ψp giảm về 0 ⇒ Ψ(dd) = Ψs = −1.122 MPa.',
            'Mỗi phân tử CaCl₂ phân ly thành 1 Ca²⁺ và 2 Cl⁻ ⇒ hệ số Van \'t Hoff i = 3.',
            'Thay vào |Ψ(dd)| = i × C × R × T = 7.479 × C.',
            'Chốt đáp số: C = 1.122 / 7.479 ≈ 0.150 M (tránh bẫy quên i = 3 ra 0.45 M)!'
          ])}
        `;
        readout.innerHTML = `🔬 <b>Quan sát hiển vi tại [CaCl₂] = ${cSalt.toFixed(2)} M:</b> Tổng nồng độ thẩm thấu <code>${(3 * cSalt).toFixed(2)} Osm/L</code> tạo thế nước <code>${psiSalt.toFixed(3)} MPa</code>.`;
      }
    });
  };

  // 304-3: C3 vs C4 CO2 Compensation & Sealed 200L Chamber
  window.VARIANT_STAGE_CAPTIONS['304-3'] = {
    title: 'Đường Cong Đồng Hóa CO₂ Của Cây C₃ vs. C₄ Và Cân Bằng Động Trong Buồng Kín 200 L',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt nồng độ <code>[CO₂]</code> trong buồng kín từ <code>400 ppm</code> giảm xuống để so sánh tốc độ quang hợp ròng của Ngô <code>C₄</code> và Đậu tương <code>C₃</code>.',
      '👣 <b>Bước 1/4:</b> Khi <code>[CO₂]</code> hạ xuống dưới điểm bù <code>Γ(C₃) = 55 ppm</code>, cây đậu tương <code>C₃</code> đảo chiều sang <b>thải ròng CO₂</b> (đường xanh dương tụt xuống âm)!',
      '🔎 <b>Bước 2/4:</b> Tại mốc dừng <code>22 ppm</code> (<code>5 &lt; 22 &lt; 55</code>), Ngô <code>C₄</code> hấp thụ <code>+1.80 mL/phút</code> cân bằng khít với Đậu tương <code>C₃</code> thải <code>−1.80 mL/phút</code>.',
      '⚖️ <b>Bước 3/4:</b> Áp dụng bảo toàn Cacbon cho pha khí buồng <code>V = 200 L</code>: độ giảm nồng độ là <code>ΔC = 400 − 22 = 378 ppm = 0.378 mL/L</code>.',
      '🎯 <b>Đáp án (Bước 4/4):</b> Tổng thể tích khí <code>CO₂</code> ròng đã tích lũy vào sinh khối hệ là <code>0.378 × 200</code> = <b>75.6 mL</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['304-3'] = function (mountEl) {
    let co2Ppm = 180;
    createBioLabShell(mountEl, {
      ariaLabel: 'Đồ thị tốc độ đồng hóa CO2 của thực vật C3 và C4 trong buồng kính kín 200 lít',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Nồng độ <code>[CO₂]</code> trong buồng 200 L: <b id="lbl-3043-c">180 ppm</b></span>
          <span style="color:#059669;">Γ(C₄) = 5 ppm · Γ(C₃) = 55 ppm</span>
        </div>
        <input id="sl-3043-c" type="range" class="ctrl-slider" min="0" max="400" step="2" value="180" />
      `,
      onStageChange(st, ctrls) {
        if (st === 1) co2Ppm = 54;
        else if (st >= 2) co2Ppm = 22;
        else if (st === 0 && co2Ppm === 22) co2Ppm = 180;
        const sl = ctrls.querySelector('#sl-3043-c');
        if (sl) sl.value = String(co2Ppm);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3043-c');
        sl.addEventListener('input', () => {
          co2Ppm = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-3043-c');
        if (lbl) lbl.textContent = co2Ppm + ' ppm';
        const gx0 = 52, gyZero = 172, gw = 256;
        const sx = (c) => gx0 + (c / 400) * gw;
        // Model curves calibrated so at c=5 -> C4=0, at c=55 -> C3=0, and at c=22 -> C4 = +1.80, C3 = -1.80!
        const rateC4 = (c) => 10.2 * (c - 5) / (78 + c); // at 22: 10.2*17/100 = 1.734 -> let's make exact 1.80 at 22: 10.588*(c-5)/(78+c)
        const vC4 = (c) => (180 / 17) * (c - 5) / (78 + c); // at c=22: (180/17)*17/100 = +1.800 exact!
        const vC3 = (c) => (540 / 33) * (c - 55) / (278 + c); // at c=22: (540/33)*(-33)/300 = -1.800 exact!
        const sy = (v) => gyZero - v * 13.5;

        let pts3 = [], pts4 = [];
        for (let k = 0; k <= 50; k++) {
          const c = (k / 50) * 400;
          pts4.push(`${sx(c).toFixed(1)},${sy(vC4(c)).toFixed(1)}`);
          pts3.push(`${sx(c).toFixed(1)},${sy(vC3(c)).toFixed(1)}`);
        }

        svg.innerHTML = `
          ${svgHeader('CẠNH TRANH ĐỒNG HÓA CO₂ GIỮA C₃ & C₄ TRONG BUỒNG KÍN 200 L', `[CO₂] = ${co2Ppm} ppm`)}
          <line x1="${gx0}" y1="${gyZero}" x2="${gx0 + gw + 8}" y2="${gyZero}" stroke="var(--fg)" stroke-width="1.3" />
          <line x1="${gx0}" y1="224" x2="${gx0}" y2="42" stroke="var(--fg)" stroke-width="1.4" />
          ${[5, 55, 200, 400].map(p => `<line x1="${sx(p)}" y1="${gyZero - 3}" x2="${sx(p)}" y2="${gyZero + 3}" stroke="var(--fg)" stroke-width="1.1" />`).join('')}
          <circle cx="${sx(5)}" cy="${gyZero}" r="3.2" fill="#059669" />
          <circle cx="${sx(55)}" cy="${gyZero}" r="3.2" fill="#0284c7" />
          <text x="${gx0 - 6}" y="${gyZero + 3}" text-anchor="end" font-size="9.0" font-weight="800" fill="var(--fg)">0</text>
          <text x="${sx(55)}" y="${gyZero + 13}" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0284c7">55</text>
          <text x="${sx(200)}" y="${gyZero + 13}" text-anchor="middle" font-size="8.8" fill="var(--muted)">200</text>
          <text x="${sx(400)}" y="${gyZero + 13}" text-anchor="middle" font-size="8.8" fill="var(--muted)">400 ppm</text>

          <polyline fill="none" stroke="#059669" stroke-width="2.6" points="${pts4.join(' ')}" />
          <polyline fill="none" stroke="#0284c7" stroke-width="2.5" points="${pts3.join(' ')}" />
          <text x="${sx(245)}" y="${sy(vC4(245)) - 6}" font-size="9.0" font-weight="800" fill="#059669">Ngô C₄ (Γ=5)</text>
          <text x="${sx(285)}" y="${sy(vC3(285)) + 14}" font-size="9.0" font-weight="800" fill="#0284c7">Đậu C₃ (Γ=55)</text>

          <line x1="${sx(co2Ppm)}" y1="46" x2="${sx(co2Ppm)}" y2="220" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3 2" />
          <circle cx="${sx(co2Ppm)}" cy="${sy(vC4(co2Ppm))}" r="4.3" fill="#059669" stroke="#ffffff" stroke-width="1.3" />
          <circle cx="${sx(co2Ppm)}" cy="${sy(vC3(co2Ppm))}" r="4.3" fill="#0284c7" stroke="#ffffff" stroke-width="1.3" />

          <rect x="322" y="38" width="184" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="414" y="53" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">GIẢI PHẪU KRANZ C₄ &amp; BUỒNG 200 L</text>
          <ellipse cx="368" cy="79" rx="34" ry="17" fill="rgba(16,185,129,0.16)" stroke="#059669" stroke-width="1.5" />
          <text x="368" y="77" text-anchor="middle" font-size="8.5" font-weight="800" fill="#059669">Thịt lá: PEPC</text>
          <text x="368" y="88" text-anchor="middle" font-size="8.4" fill="var(--fg)">HCO₃⁻→Malate</text>
          <line x1="403" y1="79" x2="421" y2="79" stroke="#d97706" stroke-width="2" />
          <polygon points="424,79 418,75.5 418,82.5" fill="#d97706" />
          <ellipse cx="458" cy="79" rx="34" ry="17" fill="rgba(2,132,199,0.16)" stroke="#0284c7" stroke-width="2" />
          <circle cx="458" cy="79" r="11" fill="none" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="2 2" />
          <text x="458" y="82" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0284c7">Bao bó:Calvin</text>

          <text x="332" y="112" font-size="8.9" fill="#059669">• Ngô C₄: <tspan font-weight="800">${vC4(co2Ppm) >= 0 ? '+' : ''}${vC4(co2Ppm).toFixed(2)} mL/phút</tspan></text>
          <text x="332" y="128" font-size="8.9" fill="${vC3(co2Ppm) >= 0 ? '#0284c7' : '#dc2626'}">• Đậu C₃: <tspan font-weight="800">${vC3(co2Ppm) >= 0 ? '+' : ''}${vC3(co2Ppm).toFixed(2)} mL/phút</tspan></text>
          <text x="332" y="144" font-size="9.0" font-weight="800" fill="var(--fg)">• Tổng hệ: <tspan font-weight="800">${(vC4(co2Ppm) + vC3(co2Ppm)).toFixed(2)} mL/phút</tspan></text>

          ${st >= 3 && st < 4 ? `
            <rect x="332" y="154" width="164" height="68" rx="7" fill="var(--card-alt)" stroke="#d97706" />
            <text x="414" y="171" text-anchor="middle" font-size="9.0" font-weight="800" fill="#d97706">Bảo toàn Cacbon pha khí:</text>
            <text x="414" y="188" text-anchor="middle" font-size="8.9" fill="var(--fg)">Δ[CO₂] = 400 − 22 = 378 ppm</text>
            <text x="414" y="205" text-anchor="middle" font-size="8.9" font-weight="750" fill="#0284c7">= 0.378 mL CO₂ / 1 L khí</text>
          ` : ''}

          ${st === 4 ? `
            <rect x="332" y="152" width="164" height="72" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="414" y="170" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">TỔNG CO₂ RÒNG TÍCH LŨY</text>
            <text x="414" y="194" text-anchor="middle" font-size="12.8" font-weight="900" fill="#ffffff">75.6 mL CO₂</text>
            <text x="414" y="212" text-anchor="middle" font-size="8.8" font-weight="750" fill="#ffffff">(0.378 mL/L × 200 L)</text>
          ` : ''}

          ${stageBannerSvg(st, [
            'Kéo nồng độ [CO₂] giảm từ 400 ppm xuống để tìm điểm tổng trao đổi khí hai cây bằng 0.',
            'Dưới 55 ppm, cây đậu tương C₃ bị hô hấp sáng vượt quang hợp nên thải ròng CO₂ (< 0).',
            'Tại 22 ppm: Ngô C₄ (+1.80 mL/p) hút vừa khít lượng CO₂ do Đậu C₃ (−1.80 mL/p) thải ra!',
            'Độ sụt giảm CO₂ trong không khí buồng là 400 − 22 = 378 μL/L = 0.378 mL/L.',
            'Chốt đáp số: V(CO₂ ròng) = 0.378 mL/L × 200 L = 75.6 mL!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🌿 <b>Khảo sát buồng chiếu sáng:</b> Tại <code>[CO₂] = ${co2Ppm} ppm</code>, tổng tốc độ hấp thụ ròng của cả hai cây là <code>${(vC4(co2Ppm) + vC3(co2Ppm)).toFixed(2)} mL/phút</code>.`
          : `⚖️ <b>Cân bằng động tại ${co2Ppm} ppm:</b> Ngô <code>C₄</code> đạt <code>+${vC4(co2Ppm).toFixed(2)}</code> và Đậu <code>C₃</code> đạt <code>${vC3(co2Ppm).toFixed(2)} mL/phút</code>.`;
      }
    });
  };

  // 304-4: Photorespiration ATP Cost C3 (vc:vo = 2:1) vs C4 (NADP-ME)
  window.VARIANT_STAGE_CAPTIONS['304-4'] = {
    title: 'Kiểm Toán Năng Lượng ATP: Chu Trình Hô Hấp Sáng C₂ Ở Cây C₃ vs. Bơm PEP Ở Cây C₄',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt tỉ số oxi hóa/cacboxyl hóa <code>Φ = vo / vc</code> (tăng theo nhiệt độ) để so sánh chi phí ATP tạo 1 phân tử glucose giữa <code>C₃</code> và <code>C₄</code>.',
      '👣 <b>Bước 1/4:</b> Cây <code>C₄ (NADP-ME)</code> triệt tiêu hô hấp sáng, tốn cố định <code>5 ATP / CO₂</code> ⇒ <b>30 ATP / 1 glucose</b> ở mọi nhiệt độ.',
      '🔎 <b>Bước 2/4:</b> Ở <code>36 °C (vc : vo = 2 : 1 ⇔ Φ = 0.50)</code>, xét cụm <code>4 vc + 2 vo</code> trên <code>6 RuBP</code>: mất <code>1 CO₂</code> nên cố định ròng đúng <code>3 CO₂</code> (nửa glucose).',
      '⚖️ <b>Bước 3/4:</b> Cụm <code>3 CO₂</code> ròng này tạo <code>11 PGA</code> (tốn <code>11 ATP</code> khử) + tái sinh <code>6 RuBP</code> (<code>6 ATP</code>) + đường <code>C₂/GS</code> (<code>2 ATP</code>) = <code>19 ATP</code>!',
      '🎯 <b>Đáp án (Bước 4/4):</b> Cho 1 glucose (<code>6 CO₂</code> ròng) cây <code>C₃</code> tốn <code>2 × 19 = 38 ATP</code>, nhiều hơn cây <code>C₄</code> đúng <b>8 ATP</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['304-4'] = function (mountEl) {
    let phi = 0.20; // vo / vc
    createBioLabShell(mountEl, {
      ariaLabel: 'So sánh chi phí ATP tổng hợp 1 glucose giữa cây C3 có hô hấp sáng và cây C4',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Tỉ số oxi hóa / cacboxyl hóa <code>Φ = vo / vc</code>: <b id="lbl-3044-p">0.20 (Trời mát ~22 °C)</b></span>
        </div>
        <input id="sl-3044-p" type="range" class="ctrl-slider" min="0.00" max="0.70" step="0.05" value="0.20" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 2) phi = 0.50;
        else if (st === 0 && Math.abs(phi - 0.50) < 0.01) phi = 0.20;
        const sl = ctrls.querySelector('#sl-3044-p');
        if (sl) sl.value = String(phi);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3044-p');
        sl.addEventListener('input', () => {
          phi = parseFloat(sl.value);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-3044-p');
        if (lbl) lbl.textContent = Math.abs(phi - 0.50) < 0.01 ? '0.50 (vc : vo = 2 : 1 ở 36 °C)' : phi.toFixed(2);
        const atpPerCo2C3 = (3 + 3.5 * phi) / (1 - 0.5 * phi);
        const atpGluC3 = 6 * atpPerCo2C3;
        const gx0 = 56, gy0 = 212, gw = 236, gh = 152;
        const sx = (p) => gx0 + (p / 0.70) * gw;
        const sy = (a) => gy0 - ((a - 15) / 38) * gh; // 15..53 ATP

        let ptsC3 = [];
        for (let k = 0; k <= 35; k++) {
          const p = (k / 35) * 0.70;
          const a = 6 * (3 + 3.5 * p) / (1 - 0.5 * p);
          ptsC3.push(`${sx(p).toFixed(1)},${sy(a).toFixed(1)}`);
        }

        svg.innerHTML = `
          ${svgHeader('CHI PHÍ ATP TỔNG HỢP 1 PHÂN TỬ GLUCOSE: C₃ vs. C₄', `Φ = vo/vc = ${phi.toFixed(2)}`)}
          <line x1="${gx0}" y1="${gy0}" x2="${gx0 + gw + 8}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy0 - gh - 8}" stroke="var(--fg)" stroke-width="1.4" />
          ${[18, 30, 38].map(a => `<line x1="${gx0 - 4}" y1="${sy(a)}" x2="${gx0}" y2="${sy(a)}" stroke="var(--fg)" stroke-width="1.1" />`).join('')}
          ${[0, 1 / 3, 0.50].map(p => `<line x1="${sx(p)}" y1="${gy0}" x2="${sx(p)}" y2="${gy0 + 4}" stroke="var(--fg)" stroke-width="1.1" />`).join('')}
          <text x="${gx0 - 6}" y="${sy(38) + 3}" text-anchor="end" font-size="9.0" font-weight="800" fill="#dc2626">38</text>
          <text x="${gx0 - 6}" y="${sy(30) + 3}" text-anchor="end" font-size="9.0" font-weight="800" fill="#059669">30</text>
          <text x="${gx0 - 6}" y="${sy(18) + 3}" text-anchor="end" font-size="9.0" fill="#0284c7">18</text>
          <text x="${sx(0)}" y="${gy0 + 14}" text-anchor="middle" font-size="8.9" fill="var(--muted)">0</text>
          <text x="${sx(0.333)}" y="${gy0 + 14}" text-anchor="middle" font-size="8.9" fill="var(--muted)">1/3</text>
          <text x="${sx(0.50)}" y="${gy0 + 14}" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">0.50</text>
          <text x="${gx0 + gw / 2}" y="${gy0 + 26}" text-anchor="middle" font-size="9.2" font-weight="750" fill="var(--fg)">Tỉ số hô hấp sáng Φ = vo / vc</text>

          <line x1="${gx0}" y1="${sy(30)}" x2="${gx0 + gw}" y2="${sy(30)}" stroke="#059669" stroke-width="2.5" />
          <text x="${gx0 + 8}" y="${sy(30) - 6}" font-size="9.0" font-weight="800" fill="#059669">C₄ (cố định 30 ATP/glucose)</text>

          <polyline fill="none" stroke="#dc2626" stroke-width="2.6" points="${ptsC3.join(' ')}" />
          <circle cx="${sx(1 / 3)}" cy="${sy(30)}" r="3.8" fill="#0284c7" stroke="#ffffff" stroke-width="1.2" />
          <circle cx="${sx(phi)}" cy="${sy(atpGluC3)}" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5" />

          <rect x="306" y="38" width="200" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="406" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">VÒNG C₂ (3 BÀO QUAN) vs. BƠM C₄</text>
          <ellipse cx="344" cy="70" rx="22" ry="9" fill="rgba(16,185,129,0.2)" stroke="#059669" stroke-width="1.3" />
          <text x="344" y="73" text-anchor="middle" font-size="8.4" font-weight="800" fill="#059669">Lục lạp</text>
          <ellipse cx="406" cy="70" rx="24" ry="9" fill="rgba(217,119,6,0.2)" stroke="#d97706" stroke-width="1.3" />
          <text x="406" y="73" text-anchor="middle" font-size="8.4" font-weight="800" fill="#d97706">Peroxisome</text>
          <ellipse cx="468" cy="70" rx="22" ry="9" fill="rgba(220,38,38,0.2)" stroke="#dc2626" stroke-width="1.3" />
          <text x="468" y="73" text-anchor="middle" font-size="8.4" font-weight="800" fill="#dc2626">Ti thể</text>
          <line x1="366" y1="70" x2="382" y2="70" stroke="#059669" stroke-width="1.4" />
          <line x1="430" y1="70" x2="446" y2="70" stroke="#d97706" stroke-width="1.4" />

          <text x="318" y="94" font-size="8.9" fill="#059669">• Cây C₄ (6 CO₂): <tspan font-weight="800">6 × (3+2) = 30 ATP</tspan></text>
          ${st >= 2 ? `
            <text x="318" y="111" font-size="8.9" font-weight="750" fill="var(--fg)">• Cụm C₃ (4 vc + 2 vo ⇒ 3 CO₂ ròng):</text>
            <text x="324" y="126" font-size="8.8" fill="var(--muted)">– Đường C₂ + GS (NH₃): <tspan font-weight="800">2 ATP</tspan></text>
            <text x="324" y="140" font-size="8.8" fill="var(--muted)">– Khử 11 phân tử 3-PGA: <tspan font-weight="800">11 ATP</tspan></text>
            <text x="324" y="154" font-size="8.8" fill="var(--muted)">– Tái sinh 6 phân tử RuBP: <tspan font-weight="800">6 ATP</tspan></text>
          ` : `
            <text x="318" y="116" font-size="9.0" fill="var(--fg)">• Cây C₃ hiện tại (Φ = ${phi.toFixed(2)}):</text>
            <text x="324" y="135" font-size="9.4" font-weight="800" fill="#dc2626">${atpGluC3.toFixed(1)} ATP / 1 glucose</text>
            <text x="324" y="154" font-size="8.8" fill="var(--muted)">Điểm hòa vốn C₃ = C₄ tại Φ = 1/3</text>
          `}

          ${st === 4 ? `
            <rect x="318" y="162" width="176" height="60" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="406" y="180" text-anchor="middle" font-size="9.0" font-weight="800" fill="#ffffff">C₃ (2×19 = 38) − C₄ (30)</text>
            <text x="406" y="205" text-anchor="middle" font-size="13.0" font-weight="900" fill="#ffffff">Chênh lệch: 8 ATP</text>
          ` : (st === 3 ? `<text x="406" y="190" text-anchor="middle" font-size="9.3" font-weight="800" fill="#d97706">3 CO₂ ròng = 19 ATP (1/2 glucose)</text>` : '')}

          ${stageBannerSvg(st, [
            'Kéo tỉ số Φ = vo/vc: dưới 1/3 cây C₃ tiết kiệm ATP hơn; vượt quá 1/3 cây C₄ ưu việt hơn!',
            'Cây C₄ tốn 3 ATP (Calvin) + 2 ATP (PPDK tái sinh PEP) = 5 ATP/CO₂ ⇒ 30 ATP/glucose.',
            'Tại vc : vo = 2 : 1, xét 6 RuBP (4 gắn CO₂ + 2 gắn O₂) cố định ròng đúng 3 CO₂.',
            'Cộng đủ 3 khoản ATP cho 3 CO₂ ròng: 2 (C₂ + GS) + 11 (PGK) + 6 (PRK) = 19 ATP.',
            'Chốt đáp số cho 1 glucose (6 CO₂ ròng): 2 × 19 − 30 = 38 − 30 = 8 ATP!'
          ])}
        `;
        readout.innerHTML = `☀️ <b>So sánh thích nghi nhiệt độ:</b> Tại <code>Φ = ${phi.toFixed(2)}</code>, cây <code>C₃</code> tốn <code>${atpGluC3.toFixed(1)} ATP/glucose</code> so với mức cố định <code>30.0 ATP/glucose</code> của cây <code>C₄</code>.`;
      }
    });
  };

  // ==========================================================================
  // CHUYÊN ĐỀ 305: ĐIỆN THẾ HOẠT ĐỘNG THẦN KINH & ĐƯỜNG CONG BOHR O2–HB
  // ==========================================================================
  window.VIZ_STAGE_CAPTIONS_EXT['bio_305_actionpot'] = [
    '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt thời điểm <code>t (0..4.0 ms)</code> dọc theo xung điện thế hoạt động để theo dõi trạng thái kênh <code>Na⁺</code> và kênh <code>K⁺</code>.',
    '👣 <b>Bước 1/4:</b> Tính thế cân bằng Nernst của <code>Na⁺</code> ở <code>37 °C</code>: <code>E(Na) = +61.5 × log₁₀(150/15) = +61.5 mV</code> (trần nhiệt động trên).',
    '🔎 <b>Bước 2/4:</b> Tính thế cân bằng Nernst của <code>K⁺</code>: <code>E(K) = +61.5 × log₁₀(4/140) ≈ −94.96 mV</code> (sàn nhiệt động dưới).',
    '⚖️ <b>Bước 3/4:</b> Tại đỉnh đảo cực (<code>t = 1.5 ms</code>), kênh <code>Na⁺</code> mở áp đảo với tỉ lệ độ dẫn <code>g(Na) : g(K) = 9 : 1</code>.',
    '🎯 <b>Đáp án (Bước 4/4):</b> Trung bình trọng số <code>(9 × 61.5 − 94.96) / 10</code> chốt đỉnh xung tại <b>Vm ≈ +45.9 mV</b>!'
  ];

  window.VIZ_REGISTRY['bio_305_actionpot'] = function (mountEl) {
    let tMs = 0.6;
    createBioLabShell(mountEl, {
      ariaLabel: 'Đồ thị xung điện thế hoạt động thần kinh và thế cân bằng Nernst',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Thời điểm trên xung thần kinh <code>t</code>: <b id="lbl-305-t">0.6 ms</b></span>
          <span style="color:#0284c7;">[Na⁺]: 150/15 mM · [K⁺]: 4/140 mM</span>
        </div>
        <input id="sl-305-t" type="range" class="ctrl-slider" min="0.0" max="4.0" step="0.1" value="0.6" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 3) tMs = 1.5;
        else if (st === 0 && Math.abs(tMs - 1.5) < 0.05) tMs = 0.6;
        const sl = ctrls.querySelector('#sl-305-t');
        if (sl) sl.value = String(tMs);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-305-t');
        sl.addEventListener('input', () => {
          tMs = parseFloat(sl.value);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-305-t');
        if (lbl) lbl.textContent = tMs.toFixed(1) + ' ms';
        const gx0 = 56, gy0 = 220, gw = 252, gh = 166; // V from -105 to +70
        const sx = (t) => gx0 + (t / 4.0) * gw;
        const sy = (v) => gy0 - ((v + 105) / 175) * gh;

        function vmWaveform(t) {
          if (t < 0.7) return -70 + (t / 0.7) * 15; // subthreshold -> -55
          if (t <= 1.5) {
            const u = (t - 0.7) / 0.8;
            return -55 + 100.854 * Math.sin(u * Math.PI / 2); // peak +45.854 at t=1.5
          }
          if (t <= 2.8) {
            const u = (t - 1.5) / 1.3;
            return 45.854 - 130.854 * (0.5 - 0.5 * Math.cos(u * Math.PI)); // hyperpolarize to -85
          }
          return -85 + ((t - 2.8) / 1.2) * 15; // return to -70
        }

        let pts = [];
        for (let i = 0; i <= 80; i++) {
          const t = (i / 80) * 4.0;
          pts.push(`${sx(t).toFixed(1)},${sy(vmWaveform(t)).toFixed(1)}`);
        }
        const curV = vmWaveform(tMs);
        const phaseName = tMs < 0.7 ? 'Chạm ngưỡng (−55 mV)' : (tMs <= 1.55 ? 'Khử cực & Đảo cực (Na⁺ mở mạnh)' : (tMs <= 2.85 ? 'Tái phân cực & Quá phân cực (K⁺ mở)' : 'Bơm Na⁺/K⁺ phục hồi nghỉ'));

        svg.innerHTML = `
          ${svgHeader('ĐIỆN THẾ HOẠT ĐỘNG SỢI TRỤC THẦN KINH (37 °C)', phaseName)}
          <line x1="${gx0}" y1="${sy(0)}" x2="${gx0 + gw}" y2="${sy(0)}" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0 + gw + 8}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="44" stroke="var(--fg)" stroke-width="1.4" />
          ${[-95, -70, 0, 61.5].map(v => `<line x1="${gx0 - 4}" y1="${sy(v)}" x2="${gx0}" y2="${sy(v)}" stroke="var(--fg)" stroke-width="1.1" />`).join('')}
          ${[0, 1, 1.5, 2, 3, 4].map(t => `<line x1="${sx(t)}" y1="${gy0}" x2="${sx(t)}" y2="${gy0 + 4}" stroke="var(--fg)" stroke-width="1.1" /><text x="${sx(t)}" y="${gy0 + 13}" text-anchor="middle" font-size="8.8" fill="var(--muted)">${t}</text>`).join('')}
          <text x="${gx0 - 6}" y="${sy(61.5) + 3}" text-anchor="end" font-size="8.9" font-weight="800" fill="#d97706">+61.5</text>
          <text x="${gx0 - 6}" y="${sy(0) + 3}" text-anchor="end" font-size="8.9" fill="var(--muted)">0</text>
          <text x="${gx0 - 6}" y="${sy(-70) + 3}" text-anchor="end" font-size="8.9" fill="var(--fg)">−70</text>
          <text x="${gx0 - 6}" y="${sy(-95) + 3}" text-anchor="end" font-size="8.9" font-weight="800" fill="#7c3aed">−95.0</text>

          ${st >= 1 ? `<line x1="${gx0}" y1="${sy(61.5)}" x2="${gx0 + gw}" y2="${sy(61.5)}" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 2" /><text x="${gx0 + gw - 4}" y="${sy(61.5) - 4}" text-anchor="end" font-size="8.9" font-weight="800" fill="#d97706">E(Na) = +61.5 mV</text>` : ''}
          ${st >= 2 ? `<line x1="${gx0}" y1="${sy(-94.96)}" x2="${gx0 + gw}" y2="${sy(-94.96)}" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="4 2" /><text x="${gx0 + gw - 4}" y="${sy(-94.96) - 4}" text-anchor="end" font-size="8.9" font-weight="800" fill="#7c3aed">E(K) ≈ −95.0 mV</text>` : ''}

          <polyline fill="none" stroke="#0284c7" stroke-width="2.7" points="${pts.join(' ')}" />
          <circle cx="${sx(tMs)}" cy="${sy(curV)}" r="5" fill="#10b981" stroke="#ffffff" stroke-width="1.6" />

          ${st === 4 ? `
            <rect x="${sx(1.5) - 48}" y="${sy(45.9) - 26}" width="110" height="20" rx="5" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="${sx(1.5) + 7}" y="${sy(45.9) - 12.5}" text-anchor="middle" font-size="9.5" font-weight="850" fill="#ffffff">Đỉnh: +45.9 mV</text>
          ` : ''}

          <rect x="322" y="38" width="184" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="414" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">MÀNG SỢI TRỤC &amp; KÊNH Naᵥ / Kᵥ</text>
          <line x1="332" y1="82" x2="496" y2="82" stroke="#64748b" stroke-width="1.6" stroke-dasharray="3 2" />
          <line x1="332" y1="100" x2="496" y2="100" stroke="#64748b" stroke-width="1.6" stroke-dasharray="3 2" />
          <ellipse cx="364" cy="91" rx="7" ry="13" fill="#d97706" /><ellipse cx="380" cy="91" rx="7" ry="13" fill="#d97706" />
          <line x1="372" y1="68" x2="372" y2="112" stroke="#f59e0b" stroke-width="2.2" />
          <polygon points="372,115 368,108 376,108" fill="#f59e0b" />
          <text x="372" y="64" text-anchor="middle" font-size="8.6" font-weight="800" fill="#d97706">Na⁺ vào</text>

          <ellipse cx="446" cy="91" rx="7" ry="13" fill="#7c3aed" /><ellipse cx="462" cy="91" rx="7" ry="13" fill="#7c3aed" />
          <line x1="454" y1="114" x2="454" y2="70" stroke="#8b5cf6" stroke-width="2.2" />
          <polygon points="454,67 450,74 458,74" fill="#8b5cf6" />
          <text x="454" y="64" text-anchor="middle" font-size="8.6" font-weight="800" fill="#7c3aed">K⁺ ra</text>

          ${st >= 3 ? `
            <text x="414" y="136" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">Tại đỉnh: g(Na) : g(K) = 9 : 1</text>
            <text x="414" y="154" text-anchor="middle" font-size="9.0" fill="var(--fg)">Vm = (9·E(Na) + 1·E(K)) / 10</text>
          ` : `
            <text x="414" y="140" text-anchor="middle" font-size="9.0" fill="var(--muted)">Na⁺: 150 → 15 mM · K⁺: 140 → 4 mM</text>
            <text x="414" y="156" text-anchor="middle" font-size="9.0" fill="var(--muted)">Kéo t xem kênh Naᵥ &amp; Kᵥ đóng mở</text>
          `}

          ${st === 4 ? `
            <rect x="334" y="166" width="160" height="52" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="414" y="184" text-anchor="middle" font-size="9.0" font-weight="800" fill="#ffffff">(553.5 − 94.96) / 10</text>
            <text x="414" y="206" text-anchor="middle" font-size="12.4" font-weight="900" fill="#ffffff">Vm ≈ +45.9 mV</text>
          ` : ''}

          ${stageBannerSvg(st, [
            'Kéo thời điểm t từ 0 đến 4.0 ms để quan sát pha khử cực, đảo cực và quá phân cực.',
            'Thế Nernst của Na⁺: E(Na) = +61.5 × log₁₀(150 / 15) = +61.50 mV.',
            'Thế Nernst của K⁺: E(K) = +61.5 × log₁₀(4.0 / 140) ≈ −94.96 mV.',
            'Ở đỉnh xung (gNa : gK = 9 : 1), kênh K⁺ vẫn kéo giữ không cho màng chạm trần +61.5 mV.',
            'Chốt đáp số: Điện thế đỉnh Vm = (9 × 61.50 − 94.96) / 10 ≈ +45.9 mV!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `⚡ <b>Đang quét xung tại t = ${tMs.toFixed(1)} ms:</b> Giai đoạn <b>${phaseName}</b>.`
          : `📐 <b>Thông số điện sinh lý:</b> <code>E<sub>Na</sub> = +61.5 mV</code> ${st >= 2 ? `• <code>E<sub>K</sub> ≈ −95.0 mV</code>` : ''} ${st === 4 ? `• Đỉnh xung <code>V<sub>m</sub> = +45.9 mV</code>` : ''}.`;
      }
    });
  };

  // 305-2: Bohr Effect O2-Hb Dissociation Curve Shifting Right in Exercising Muscle
  window.VARIANT_STAGE_CAPTIONS['305-2'] = {
    title: 'Đường Cong Phân Ly O₂–Hemoglobin & Lượng Oxy Giải Phóng Tăng Thêm Nhờ Hiệu Ứng Bohr',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt phân áp <code>PO₂ (10..100 mmHg)</code> để so sánh đường cong chuẩn (<code>pH 7.4, 37 °C</code>) và đường cong dịch phải tại cơ vận động (<code>pH 7.1, 40 °C</code>).',
      '👣 <b>Bước 1/4:</b> Tính dung tích mang <code>O₂</code> tối đa của 1 L máu: <code>15.0 g/dL = 150 g/L × 1.34 mL/g = 201 mL O₂/L</code>.',
      '🔎 <b>Bước 2/4:</b> Tại mô cơ đang chạy nước rút (<code>PO₂ = 20 mmHg</code>), hiệu ứng dịch phải làm độ bão hòa <code>O₂–Hb</code> giảm từ <code>35%</code> xuống <code>15%</code>.',
      '⚖️ <b>Bước 3/4:</b> Phân số kho dự trữ <code>O₂</code> được nhả <b>tăng thêm</b> riêng nhờ dịch chuyển Bohr là <code>ΔS = 35% − 15% = 20% = 0.20</code>.',
      '🎯 <b>Đáp án (Bước 4/4):</b> Với lưu lượng tưới cơ <code>Q = 5.0 L/phút</code>: <code>0.20 × 201 × 5.0</code> = <b>201 mL O₂/phút</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['305-2'] = function (mountEl) {
    let po2 = 45;
    createBioLabShell(mountEl, {
      ariaLabel: 'Đường cong phân ly Oxy-Hemoglobin và hiệu ứng dịch phải Bohr ở cơ đang vận động',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Phân áp oxy tại mô <code>PO₂</code>: <b id="lbl-3052-p">45 mmHg</b></span>
          <span style="color:#dc2626;">Hb = 15.0 g/dL · Q = 5.0 L/phút</span>
        </div>
        <input id="sl-3052-p" type="range" class="ctrl-slider" min="10" max="100" step="5" value="45" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 2) po2 = 20;
        else if (st === 0 && po2 === 20) po2 = 45;
        const sl = ctrls.querySelector('#sl-3052-p');
        if (sl) sl.value = String(po2);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3052-p');
        sl.addEventListener('input', () => {
          po2 = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-3052-p');
        if (lbl) lbl.textContent = po2 + ' mmHg';
        // Calibrated Hill functions so at PO2=20: s74 = 35.0%, s71 = 15.0%, and at PO2=100: ~98%
        const s74 = (p) => {
          const r = Math.pow(p / 24.9, 2.82); // 20/24.9 = 0.8032^2.82 = 0.5385 -> 0.5385/1.5385 = 35.0%!
          return (r / (1 + r)) * 100;
        };
        const s71 = (p) => {
          const r = Math.pow(p / 37.0, 2.82); // 20/37.0 = 0.5405^2.82 = 0.1765 -> 0.1765/1.1765 = 15.0%!
          return (r / (1 + r)) * 100;
        };

        const gx0 = 54, gy0 = 212, gw = 248, gh = 152;
        const sx = (p) => gx0 + (p / 100) * gw;
        const sy = (s) => gy0 - (s / 105) * gh;

        let pts74 = [], pts71 = [];
        for (let p = 0; p <= 100; p += 2) {
          pts74.push(`${sx(p).toFixed(1)},${sy(s74(p)).toFixed(1)}`);
          pts71.push(`${sx(p).toFixed(1)},${sy(s71(p)).toFixed(1)}`);
        }
        const cur74 = po2 === 20 ? 35.0 : s74(po2);
        const cur71 = po2 === 20 ? 15.0 : s71(po2);

        svg.innerHTML = `
          ${svgHeader('ĐƯỜNG CONG PHÂN LY O₂–Hb & HIỆU ỨNG DỊCH PHẢI BOHR', `PO₂ = ${po2} mmHg`)}
          <line x1="${gx0}" y1="${gy0}" x2="${gx0 + gw + 8}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy0 - gh - 8}" stroke="var(--fg)" stroke-width="1.4" />
          ${[20, 40, 60, 80, 100].map(p => `<line x1="${sx(p)}" y1="${gy0}" x2="${sx(p)}" y2="${gy0 + 4}" stroke="var(--fg)" stroke-width="1.1" /><text x="${sx(p)}" y="${gy0 + 14}" text-anchor="middle" font-size="8.9" fill="var(--fg)">${p}</text>`).join('')}
          ${[15, 35, 75, 98].map(y => `<line x1="${gx0 - 4}" y1="${sy(y)}" x2="${gx0}" y2="${sy(y)}" stroke="var(--fg)" stroke-width="1.1" /><text x="${gx0 - 6}" y="${sy(y) + 3}" text-anchor="end" font-size="8.8" fill="var(--muted)">${y}%</text>`).join('')}
          <text x="${gx0 + gw / 2}" y="${gy0 + 26}" text-anchor="middle" font-size="9.2" font-weight="750" fill="var(--fg)">Phân áp PO₂ (mmHg)</text>

          <polyline fill="none" stroke="#0284c7" stroke-width="2.5" points="${pts74.join(' ')}" />
          <polyline fill="none" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="5 2" points="${pts71.join(' ')}" />
          <text x="${sx(45)}" y="${sy(87)}" font-size="8.9" font-weight="800" fill="#0284c7">pH 7.4 · 37 °C</text>
          <text x="${sx(62)}" y="${sy(56)}" font-size="8.9" font-weight="800" fill="#dc2626">pH 7.1 · 40 °C (Bohr)</text>

          <line x1="${sx(po2)}" y1="${sy(cur74)}" x2="${sx(po2)}" y2="${sy(cur71)}" stroke="#10b981" stroke-width="3.2" />
          <circle cx="${sx(po2)}" cy="${sy(cur74)}" r="4.3" fill="#0284c7" stroke="#ffffff" stroke-width="1.3" />
          <circle cx="${sx(po2)}" cy="${sy(cur71)}" r="4.3" fill="#dc2626" stroke="#ffffff" stroke-width="1.3" />

          <rect x="318" y="38" width="188" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="412" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">TỨ PHÂN TỬ Hb (α₂β₂) NHẢ O₂</text>
          <circle cx="472" cy="74" r="6.5" fill="#dc2626" opacity="0.82" /><circle cx="484" cy="74" r="6.5" fill="#0284c7" opacity="0.82" />
          <circle cx="472" cy="86" r="6.5" fill="#0284c7" opacity="0.82" /><circle cx="484" cy="86" r="6.5" fill="#dc2626" opacity="0.82" />
          <circle cx="496" cy="80" r="3" fill="#10b981" />

          <text x="328" y="74" font-size="8.9" fill="#0284c7">• pH 7.4: <tspan font-weight="800">${cur74.toFixed(1)}%</tspan></text>
          <text x="328" y="91" font-size="8.9" fill="#dc2626">• pH 7.1: <tspan font-weight="800">${cur71.toFixed(1)}%</tspan></text>
          <text x="328" y="112" font-size="9.1" font-weight="800" fill="#059669">• Nhả tăng thêm ΔS: <tspan font-weight="800">+${(cur74 - cur71).toFixed(1)}%</tspan></text>
          ${st >= 1 ? `<text x="328" y="133" font-size="8.9" font-weight="750" fill="var(--fg)">• C(max) = 150 × 1.34 = 201 mL/L</text>` : ''}

          ${st === 4 ? `
            <rect x="330" y="148" width="164" height="70" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="412" y="167" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">LƯỢNG O₂ TĂNG THÊM (Q = 5 L/p)</text>
            <text x="412" y="194" text-anchor="middle" font-size="12.8" font-weight="900" fill="#ffffff">201 mL/phút</text>
            <text x="412" y="211" text-anchor="middle" font-size="8.8" font-weight="750" fill="#ffffff">(0.20 × 201 mL/L × 5.0 L/p)</text>
          ` : ''}

          ${stageBannerSvg(st, [
            'Kéo PO₂ từ phổi (100 mmHg) về cơ (20 mmHg): khoảng hở xanh lá giữa 2 đường cong lớn nhất ở vùng mô!',
            'Đổi 15.0 g/dL = 150 g/L ⇒ Dung tích O₂ tối đa mỗi lít máu là 150 × 1.34 = 201 mL O₂/L.',
            'Tại PO₂ = 20 mmHg: đường chuẩn giữ 35% HbO₂, đường Bohr chỉ còn giữ 15% HbO₂.',
            'Hiệu ứng dịch phải giúp nhả thêm ΔS = 35% − 15% = 20% = 0.20 dung tích trên mỗi lít máu.',
            'Chốt đáp số với Q = 5.0 L/phút: ΔV = 0.20 × 201 × 5.0 = 201 mL/phút!'
          ])}
        `;
        readout.innerHTML = `🩸 <b>Tại PO₂ = ${po2} mmHg:</b> Khoảng chênh lệch bão hòa giữa hai đường cong là <code>ΔS = ${(cur74 - cur71).toFixed(1)}%</code>.`;
      }
    });
  };

  // 305-3: Multi-Synapse Spinal Reflex Arc Conduction Latency
  window.VARIANT_STAGE_CAPTIONS['305-3'] = {
    title: 'Động Học Truyền Xung Trên Cung Phản Xạ Tủy Sống 3 Nơron – 3 Synap Hóa Học',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt tiến độ truyền xung để theo dõi tín hiệu đi từ thụ thể cảm giác qua chất xám tủy sống tới bản vận động cơ xương.',
      '👣 <b>Bước 1/4:</b> Chặng 1 (sợi cảm giác có myelin dài <code>0.72 m, v₁ = 72 m/s</code>) và Chặng 3 (sợi vận động có myelin <code>0.60 m, v₃ = 60 m/s</code>) mỗi chặng mất đúng <code>10.0 ms</code>.',
      '🔎 <b>Bước 2/4:</b> Đếm chính xác <b>3 trạm synap hóa học</b>: <code>2</code> synap trung ương ở hai đầu nơron trung gian (<code>2 × 0.75 = 1.5 ms</code>) + <code>1</code> synap thần kinh–cơ (<code>0.50 ms</code>).',
      '⚖️ <b>Bước 3/4:</b> Nơron trung gian không myelin dài <code>3.0 mm = 0.003 m</code> dẫn truyền chậm <code>1.5 m/s</code> tiêu tốn <code>0.003 / 1.5 = 2.0 ms</code>!',
      '🎯 <b>Đáp án (Bước 4/4):</b> Cộng đủ 5 thành phần thời gian: <code>10.0 + 1.5 + 2.0 + 10.0 + 0.50</code> = <b>24.0 ms</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['305-3'] = function (mountEl) {
    let prog = 35; // 0..100% progress along arc
    createBioLabShell(mountEl, {
      ariaLabel: 'Sơ đồ truyền xung qua cung phản xạ tủy sống gồm sợi có myelin, nơron trung gian và 3 synap',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Vị trí xung thần kinh dọc cung phản xạ: <b id="lbl-3053-p">35%</b></span>
          <span style="color:#0284c7;">3 Nơron · 3 Synap hóa học</span>
        </div>
        <input id="sl-3053-p" type="range" class="ctrl-slider" min="0" max="100" step="5" value="35" />
      `,
      onStageChange(st, ctrls) {
        if (st === 1) prog = 25;
        else if (st === 2) prog = 50;
        else if (st === 3) prog = 60;
        else if (st === 4) prog = 100;
        const sl = ctrls.querySelector('#sl-3053-p');
        if (sl) sl.value = String(prog);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3053-p');
        sl.addEventListener('input', () => {
          prog = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-3053-p');
        if (lbl) lbl.textContent = prog + '% hành trình';
        const pulseX = 36 + (prog / 100) * 448;

        svg.innerHTML = `
          ${svgHeader('CUNG PHẢN XẠ TỦY SỐNG: MYELIN NHẢY CÓC vs. TRỄ SYNAP', `Tiến độ: ${prog}%`)}
          <rect x="16" y="40" width="488" height="110" rx="10" fill="var(--card)" stroke="var(--border)" />

          <path d="M 184 52 C 216 44, 284 44, 316 52 C 326 76, 326 112, 316 128 C 284 134, 216 134, 184 128 C 174 112, 174 76, 184 52 Z" fill="rgba(124,58,237,0.08)" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="3 2" />
          <circle cx="250" cy="92" r="3" fill="#7c3aed" opacity="0.5" />

          <line x1="36" y1="92" x2="176" y2="92" stroke="#0284c7" stroke-width="3" />
          <circle cx="96" cy="79" r="5" fill="#0284c7" />
          <line x1="96" y1="84" x2="96" y2="92" stroke="#0284c7" stroke-width="2" />
          ${[48, 76, 106, 134, 160].map(x => `<ellipse cx="${x}" cy="92" rx="9" ry="6.5" fill="#0284c7" />`).join('')}
          <text x="104" y="64" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">1) Sợi cảm giác (0.72 m)</text>
          <text x="104" y="122" text-anchor="middle" font-size="8.9" fill="var(--fg)">v₁ = 72 m/s ${st >= 1 ? '⇒ 10.0 ms' : ''}</text>

          <circle cx="192" cy="92" r="10" fill="#d97706" />
          <text x="192" y="95.5" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">S1</text>

          <line x1="204" y1="92" x2="294" y2="92" stroke="#7c3aed" stroke-width="5" />
          <text x="250" y="64" text-anchor="middle" font-size="9.0" font-weight="800" fill="#7c3aed">Nơron TG (3.0 mm)</text>
          <text x="250" y="122" text-anchor="middle" font-size="8.9" fill="var(--fg)">1.5 m/s ${st >= 3 ? '⇒ 2.0 ms' : ''}</text>

          <circle cx="308" cy="92" r="10" fill="#d97706" />
          <text x="308" y="95.5" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">S2</text>
          ${st >= 2 ? `<text x="250" y="141" text-anchor="middle" font-size="8.8" font-weight="800" fill="#d97706">S1 + S2 = 2 × 0.75 = 1.5 ms</text>` : ''}

          <line x1="320" y1="92" x2="452" y2="92" stroke="#059669" stroke-width="3" />
          ${[336, 364, 392, 420, 442].map(x => `<ellipse cx="${x}" cy="92" rx="8.5" ry="6.5" fill="#059669" />`).join('')}
          <text x="386" y="64" text-anchor="middle" font-size="9.0" font-weight="800" fill="#059669">3) Sợi vận động (0.60 m)</text>
          <text x="386" y="122" text-anchor="middle" font-size="8.9" fill="var(--fg)">v₃ = 60 m/s ${st >= 1 ? '⇒ 10.0 ms' : ''}</text>

          <ellipse cx="474" cy="92" rx="18" ry="14" fill="#dc2626" />
          <line x1="466" y1="81" x2="466" y2="103" stroke="#fca5a5" stroke-width="1" />
          <line x1="482" y1="81" x2="482" y2="103" stroke="#fca5a5" stroke-width="1" />
          <text x="474" y="95.5" text-anchor="middle" font-size="8.8" font-weight="900" fill="#ffffff">CƠ</text>
          ${st >= 2 ? `<text x="456" y="141" text-anchor="middle" font-size="8.8" font-weight="800" fill="#dc2626">Syn cơ: 0.5 ms</text>` : ''}

          <circle cx="${pulseX.toFixed(1)}" cy="92" r="7" fill="#10b981" stroke="#ffffff" stroke-width="2" />

          <rect x="16" y="158" width="488" height="74" rx="9" fill="${st === 4 ? '#059669' : 'var(--card)'}" stroke="${st === 4 ? '#10b981' : 'var(--border)'}" stroke-width="${st === 4 ? '2.2' : '1.1'}" />
          ${st === 4 ? `
            <text x="260" y="182" text-anchor="middle" font-size="9.5" font-weight="850" fill="#ffffff">TỔNG THỜI GIAN TIỀM TÀNG TOÀN CUNG PHẢN XẠ</text>
            <text x="260" y="210" text-anchor="middle" font-size="13.5" font-weight="900" fill="#ffffff">10.0 + 1.5 + 2.0 + 10.0 + 0.5 = 24.0 ms</text>
          ` : `
            <text x="260" y="182" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">KIỂM KÊ 5 MẮT XÍCH THỜI GIAN (QUY CHUẨN VỀ MILI-GIÂY):</text>
            <text x="260" y="205" text-anchor="middle" font-size="9.3" fill="var(--muted)">
              t(cảm giác) + t(Synap 1) + t(nơron trung gian 0.003 m) + t(Synap 2) + t(vận động) + t(Synap cơ)
            </text>
          `}

          ${stageBannerSvg(st, [
            'Kéo thanh trượt để dẫn xung điện đi qua 3 nơron và đếm đủ số khe synap hóa học.',
            'Hai sợi ngoại biên có myelin: 0.72/72 = 10.0 ms và 0.60/60 = 10.0 ms.',
            'Hai synap tủy sống (2 × 0.75 = 1.5 ms) cộng 1 synap thần kinh–cơ (0.50 ms) = 2.0 ms.',
            'Đổi 3.0 mm = 0.003 m cho nơron trung gian không myelin: 0.003 / 1.5 = 2.0 ms.',
            'Chốt đáp số: Tổng thời gian truyền xung là 20.0 + 2.0 + 2.0 = 24.0 ms!'
          ])}
        `;
        readout.innerHTML = `🧠 <b>Vị trí xung (${prog}%):</b> Đang đi qua ${prog < 36 ? 'sợi cảm giác có myelin (72 m/s)' : (prog < 66 ? 'chất xám tủy sống (2 synap + nơron trung gian không myelin 1.5 m/s)' : 'sợi vận động có myelin (60 m/s) tới bản vận động cơ')}.`;
      }
    });
  };

  // 305-4: Hill Equation & Placental Double Bohr Effect (HbF vs HbA)
  window.VARIANT_STAGE_CAPTIONS['305-4'] = {
    title: 'Phương Trình Hợp Tác Hill (n = 3) & Hiệu Ứng Bohr Kép Chuyển Giao Oxy Sang HbF Thai Nhi',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt phân áp <code>PO₂</code> tại lông nhau để quan sát hai đường cong <code>HbF (thai, P₅₀ = 18)</code> và <code>HbA (mẹ, P₅₀ = 30)</code> tách xa nhau!',
      '👣 <b>Bước 1/4:</b> Nhờ hiệu ứng Bohr kép (<code>CO₂</code> từ thai sang mẹ), tại <code>PO₂ = 30.0 mmHg</code> máu mẹ có <code>PO₂ = P₅₀(mẹ)</code> nên nhả oxy xuống đúng <code>50.0%</code>.',
      '🔎 <b>Bước 2/4:</b> Với <code>HbF</code> của thai nhi (<code>P₅₀ = 18.0 mmHg</code>), tỉ số phân áp tại <code>30.0 mmHg</code> là <code>30.0 / 18.0 = 5/3</code>.',
      '⚖️ <b>Bước 3/4:</b> Áp dụng phương trình hợp tác Hill bậc <code>n = 3</code>: <code>Y / (1 − Y) = (5/3)³ = 125 / 27</code>.',
      '🎯 <b>Đáp án (Bước 4/4):</b> Giải ra phân số bão hòa máu tĩnh mạch rốn <code>Y = 125 / (125 + 27) = 125/152</code> ≈ <b>82.2%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['305-4'] = function (mountEl) {
    let po2Plac = 42;
    createBioLabShell(mountEl, {
      ariaLabel: 'Đường cong Hill của HbF thai nhi và HbA mẹ dưới hiệu ứng Bohr kép tại nhau thai',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Phân áp cân bằng lông nhau <code>PO₂</code>: <b id="lbl-3054-p">42 mmHg</b></span>
          <span style="color:#7c3aed;">n = 3.0 · P₅₀(thai) = 18 · P₅₀(mẹ) = 30 mmHg</span>
        </div>
        <input id="sl-3054-p" type="range" class="ctrl-slider" min="10" max="70" step="2" value="42" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 1) po2Plac = 30;
        else if (st === 0 && po2Plac === 30) po2Plac = 42;
        const sl = ctrls.querySelector('#sl-3054-p');
        if (sl) sl.value = String(po2Plac);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3054-p');
        sl.addEventListener('input', () => {
          po2Plac = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-3054-p');
        if (lbl) lbl.textContent = po2Plac + ' mmHg';
        const hillY = (p, p50) => {
          const r = Math.pow(p / p50, 3);
          return (r / (1 + r)) * 100;
        };
        const gx0 = 54, gy0 = 212, gw = 248, gh = 152;
        const sx = (p) => gx0 + (p / 70) * gw;
        const sy = (y) => gy0 - (y / 105) * gh;

        let ptsF = [], ptsM = [];
        for (let p = 0; p <= 70; p += 2) {
          ptsF.push(`${sx(p).toFixed(1)},${sy(hillY(p, 18)).toFixed(1)}`);
          ptsM.push(`${sx(p).toFixed(1)},${sy(hillY(p, 30)).toFixed(1)}`);
        }
        const yF = hillY(po2Plac, 18);
        const yM = hillY(po2Plac, 30);

        svg.innerHTML = `
          ${svgHeader('HIỆU ỨNG BOHR KÉP NHAU THAI: HbF (α₂γ₂) vs. HbA (α₂β₂)', `PO₂ = ${po2Plac} mmHg`)}
          <line x1="${gx0}" y1="${gy0}" x2="${gx0 + gw + 8}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy0 - gh - 8}" stroke="var(--fg)" stroke-width="1.4" />
          ${[18, 30, 50, 70].map(p => `<line x1="${sx(p)}" y1="${gy0}" x2="${sx(p)}" y2="${gy0 + 4}" stroke="var(--fg)" stroke-width="1.1" /><text x="${sx(p)}" y="${gy0 + 14}" text-anchor="middle" font-size="8.9" fill="var(--fg)">${p}</text>`).join('')}
          ${[25, 50, 75, 100].map(y => `<line x1="${gx0 - 4}" y1="${sy(y)}" x2="${gx0}" y2="${sy(y)}" stroke="var(--fg)" stroke-width="1.1" /><text x="${gx0 - 6}" y="${sy(y) + 3}" text-anchor="end" font-size="8.8" fill="var(--muted)">${y}%</text>`).join('')}
          <text x="${gx0 + gw / 2}" y="${gy0 + 26}" text-anchor="middle" font-size="9.2" font-weight="750" fill="var(--fg)">Phân áp PO₂ nhau thai (mmHg)</text>

          <polyline fill="none" stroke="#7c3aed" stroke-width="2.7" points="${ptsF.join(' ')}" />
          <polyline fill="none" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 2" points="${ptsM.join(' ')}" />
          <text x="${sx(19)}" y="${sy(93)}" font-size="9.0" font-weight="800" fill="#7c3aed">HbF Thai (P₅₀=18)</text>
          <text x="${sx(39)}" y="${sy(56)}" font-size="9.0" font-weight="800" fill="#dc2626">HbA Mẹ (P₅₀=30)</text>

          <line x1="${sx(po2Plac)}" y1="${sy(yF)}" x2="${sx(po2Plac)}" y2="${sy(yM)}" stroke="#10b981" stroke-width="3" />
          <circle cx="${sx(po2Plac)}" cy="${sy(yF)}" r="4.6" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4" />
          <circle cx="${sx(po2Plac)}" cy="${sy(yM)}" r="4.6" fill="#dc2626" stroke="#ffffff" stroke-width="1.4" />

          <rect x="318" y="38" width="188" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="412" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">LÔNG NHAU &amp; HỢP TÁC HILL</text>
          <path d="M 454 66 Q 478 66 492 72" fill="none" stroke="#dc2626" stroke-width="2.2" />
          <path d="M 454 84 Q 478 84 492 78" fill="none" stroke="#7c3aed" stroke-width="2.2" />
          <line x1="472" y1="68" x2="472" y2="82" stroke="#10b981" stroke-width="1.8" />
          <polygon points="472,84 469,79 475,79" fill="#10b981" />

          <text x="328" y="74" font-size="8.9" fill="#dc2626">• HbA Mẹ: <tspan font-weight="800">${yM.toFixed(1)}%</tspan></text>
          <text x="328" y="92" font-size="8.9" fill="#7c3aed">• HbF Thai: <tspan font-weight="800">${st === 0 && po2Plac === 30 ? 'Đang ẩn' : yF.toFixed(1) + '%'}</tspan></text>
          ${st >= 2 ? `<text x="328" y="114" font-size="9.0" font-weight="800" fill="#0284c7">• PO₂ / P₅₀(thai) = 30 / 18 = 5/3</text>` : ''}
          ${st >= 3 ? `<text x="328" y="134" font-size="9.0" font-weight="800" fill="#d97706">• Y / (1 − Y) = (5/3)³ = 125 / 27</text>` : ''}

          ${st === 4 ? `
            <rect x="330" y="150" width="164" height="68" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="412" y="169" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">ĐỘ BÃO HÒA HbF TĨNH MẠCH RỐN</text>
            <text x="412" y="195" text-anchor="middle" font-size="12.6" font-weight="900" fill="#ffffff">125/152 ≈ 82.2%</text>
            <text x="412" y="211" text-anchor="middle" font-size="8.8" font-weight="750" fill="#ffffff">(Cao hơn máu mẹ +32.2%!)</text>
          ` : ''}

          ${stageBannerSvg(st, [
            'Kéo PO₂ để thấy đường cong HbF luôn nằm cao hơn hẳn HbA nhờ kháng 2,3-BPG & Bohr kép.',
            'Tại PO₂ = 30.0 mmHg: máu mẹ bão hòa 50.0%, tạo chênh lệch đẩy O₂ sang lông nhau.',
            'Tỉ số phân áp trên P₅₀ của HbF thai nhi là 30.0 / 18.0 = 5/3.',
            'Lũy thừa bậc hợp tác Hill n = 3: Y / (1 − Y) = (5/3)³ = 125 / 27.',
            'Chốt đáp số: Y(thai) = 125 / (125 + 27) = 125/152 ≈ 82.2%!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `👶 <b>Trao đổi khí nhau thai tại PO₂ = ${po2Plac} mmHg:</b> Máu mẹ dịch phải (nhả <code>O₂</code>), máu thai nhi dịch trái (hút mạnh <code>O₂</code>).`
          : `📐 <b>Tính theo Hill (n = 3):</b> Tại <code>PO₂ = ${po2Plac} mmHg</code>, máu mẹ đạt <code>${yM.toFixed(1)}%</code> và máu thai đạt <code>${yF.toFixed(2)}%</code>.`;
      }
    });
  };

  // ==========================================================================
  // CHUYÊN ĐỀ 306: TĂNG TRƯỞNG QUẦN THỂ LOGISTIC & BẮT – THẢ LINCOLN–PETERSEN
  // ==========================================================================
  window.VIZ_STAGE_CAPTIONS_EXT['bio_306_popgrowth'] = [
    '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt quy mô đàn cá hồi <code>N (100..2500)</code> để quan sát vị trí tương ứng trên đường cong chữ S và parabol tốc độ tăng trưởng <code>dN/dt</code>.',
    '👣 <b>Bước 1/4:</b> Parabol <code>dN/dt = rN(1 − N/K)</code> cắt trục hoành tại <code>0</code> và <code>K = 2500</code>, nên đạt đỉnh cực đại tại chính giữa <code>N = K / 2 = 1250 cá thể</code>.',
    '🔎 <b>Bước 2/4:</b> Phân biệt rõ: <code>1250 cá thể</code> là trữ lượng đàn cá giữ lại trong hồ, KHÔNG phải sản lượng đánh bắt mỗi năm!',
    '⚖️ <b>Bước 3/4:</b> Tại <code>N = 1250</code>, hệ số cản môi trường là <code>(1 − 1250/2500) = 0.50</code>, nên tốc độ tăng bình quân đầu cá thể là <code>r/2 = 0.20 /năm</code>.',
    '🎯 <b>Đáp án (Bước 4/4):</b> Sản lượng khai thác bền vững tối đa hằng năm là <code>MSY = rK / 4 = 1250 × 0.20</code> = <b>250 cá thể/năm</b>!'
  ];

  window.VIZ_REGISTRY['bio_306_popgrowth'] = function (mountEl) {
    let nPop = 600;
    createBioLabShell(mountEl, {
      ariaLabel: 'Đường cong tăng trưởng Logistic chữ S và parabol sản lượng khai thác bền vững tối đa MSY',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Trữ lượng đàn cá hồi duy trì <code>N</code>: <b id="lbl-306-n">600 cá thể</b></span>
          <span style="color:#0284c7;">r = 0.40 /năm · K = 2500 cá thể</span>
        </div>
        <input id="sl-306-n" type="range" class="ctrl-slider" min="100" max="2450" step="50" value="600" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 1) nPop = 1250;
        else if (st === 0 && nPop === 1250) nPop = 600;
        const sl = ctrls.querySelector('#sl-306-n');
        if (sl) sl.value = String(nPop);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-306-n');
        sl.addEventListener('input', () => {
          nPop = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-306-n');
        if (lbl) lbl.textContent = nPop + ' cá thể';
        const r = 0.40, K = 2500;
        const dndt = r * nPop * (1 - nPop / K);

        // Left: S-curve N(t) for t=0..25
        const lx0 = 46, ly0 = 210, lw = 186, lh = 148;
        let sPts = [];
        for (let i = 0; i <= 40; i++) {
          const t = (i / 40) * 24;
          const nt = K / (1 + 24 * Math.exp(-r * t));
          sPts.push(`${(lx0 + (t / 24) * lw).toFixed(1)},${(ly0 - (nt / 2650) * lh).toFixed(1)}`);
        }

        // Right: Parabola dN/dt vs N
        const rx0 = 286, ry0 = 210, rw = 204, rh = 148;
        const px = (n) => rx0 + (n / 2500) * rw;
        const py = (g) => ry0 - (g / 280) * rh;
        let pPts = [];
        for (let i = 0; i <= 40; i++) {
          const n = (i / 40) * 2500;
          const g = r * n * (1 - n / K);
          pPts.push(`${px(n).toFixed(1)},${py(g).toFixed(1)}`);
        }

        svg.innerHTML = `
          ${svgHeader('ĐỘNG HỌC QUẦN THỂ LOGISTIC & NGƯỠNG KHAI THÁC MSY', `K = 2500 · r = 0.40 /năm`)}
          <line x1="${lx0}" y1="${ly0}" x2="${lx0 + lw + 6}" y2="${ly0}" stroke="var(--fg)" stroke-width="1.3" />
          <line x1="${lx0}" y1="${ly0}" x2="${lx0}" y2="${ly0 - lh - 6}" stroke="var(--fg)" stroke-width="1.3" />
          <line x1="${lx0}" y1="${ly0 - (2500 / 2650) * lh}" x2="${lx0 + lw}" y2="${ly0 - (2500 / 2650) * lh}" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="4 2" />
          <text x="${lx0 + 4}" y="${ly0 - (2500 / 2650) * lh - 4}" font-size="8.9" font-weight="800" fill="#dc2626">K = 2500</text>
          <polyline fill="none" stroke="#0284c7" stroke-width="2.4" points="${sPts.join(' ')}" />
          <circle cx="${lx0 + lw * 0.348}" cy="${ly0 - (1250 / 2650) * lh}" r="3.6" fill="#0284c7" />
          <line x1="${lx0}" y1="${ly0 - (nPop / 2650) * lh}" x2="${lx0 + lw}" y2="${ly0 - (nPop / 2650) * lh}" stroke="#10b981" stroke-width="1.2" stroke-dasharray="3 2" />
          <ellipse cx="${lx0 + lw - 24}" cy="${ly0 - 20}" rx="11" ry="4.5" fill="#0284c7" opacity="0.7" />
          <polygon points="${lx0 + lw - 13},${ly0 - 20} ${lx0 + lw - 7},${ly0 - 24} ${lx0 + lw - 7},${ly0 - 16}" fill="#0284c7" opacity="0.7" />
          <text x="${lx0 + lw / 2}" y="${ly0 + 24}" text-anchor="middle" font-size="9.1" font-weight="750" fill="var(--fg)">Đường chữ S: N(t)</text>

          <line x1="${rx0}" y1="${ry0}" x2="${rx0 + rw + 8}" y2="${ry0}" stroke="var(--fg)" stroke-width="1.3" />
          <line x1="${rx0}" y1="${ry0}" x2="${rx0}" y2="${ry0 - rh - 6}" stroke="var(--fg)" stroke-width="1.3" />
          ${[0, 1250, 2500].map(n => `<line x1="${px(n)}" y1="${ry0}" x2="${px(n)}" y2="${ry0 + 4}" stroke="var(--fg)" stroke-width="1.1" />`).join('')}
          <text x="${rx0}" y="${ry0 + 13}" text-anchor="middle" font-size="8.8" fill="var(--muted)">0</text>
          <text x="${px(1250)}" y="${ry0 + 13}" text-anchor="middle" font-size="8.9" font-weight="800" fill="#7c3aed">1250</text>
          <text x="${px(2500)}" y="${ry0 + 13}" text-anchor="middle" font-size="8.8" fill="var(--muted)">2500</text>
          <text x="${rx0 + rw / 2}" y="${ry0 + 24}" text-anchor="middle" font-size="9.1" font-weight="750" fill="var(--fg)">Parabol dN/dt theo N</text>

          <polyline fill="none" stroke="#d97706" stroke-width="2.6" points="${pPts.join(' ')}" />
          <line x1="${px(nPop)}" y1="${ry0}" x2="${px(nPop)}" y2="${py(dndt)}" stroke="#059669" stroke-width="1.5" stroke-dasharray="3 2" />
          <circle cx="${px(nPop)}" cy="${py(dndt)}" r="5" fill="#10b981" stroke="#ffffff" stroke-width="1.6" />

          ${st >= 2 && st < 4 ? `<text x="${px(1250)}" y="${py(250) - 9}" text-anchor="middle" font-size="9.1" font-weight="800" fill="#7c3aed">Đỉnh tại N = K/2 = 1250</text>` : ''}
          ${st === 4 ? `
            <rect x="${px(1250) - 66}" y="${py(250) - 29}" width="132" height="21" rx="5" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="${px(1250)}" y="${py(250) - 15}" text-anchor="middle" font-size="9.6" font-weight="900" fill="#ffffff">MSY = 250 cá thể/năm</text>
          ` : ''}

          ${stageBannerSvg(st, [
            'Kéo N từ 100 đến 2450 để thấy điểm uốn chữ S khớp đúng với đỉnh cao nhất của parabol dN/dt!',
            'Đỉnh parabol nằm chính giữa [0, 2500] tại trữ lượng đàn tối ưu N = K/2 = 1250 cá thể.',
            'Cảnh giác bẫy thứ nguyên: 1250 là số cá giữ lại trong hồ, đề hỏi sản lượng đánh bắt dN/dt!',
            'Tại N = 1250: dN/dt = 0.40 × 1250 × (1 − 0.50) = r × K / 4.',
            'Chốt đáp số: Sản lượng khai thác bền vững tối đa MSY = 250 cá thể/năm!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🐟 <b>Đang thử giữ đàn ở mức N = ${nPop} cá thể:</b> Sức cản môi trường <code>(1 − N/K) = ${(1 - nPop / K).toFixed(2)}</code>.`
          : `📈 <b>Tại trữ lượng N = ${nPop} cá thể:</b> Tốc độ sinh trưởng bổ sung hằng năm của đàn đạt <code>dN/dt = ${dndt.toFixed(1)} cá thể/năm</code>.`;
      }
    });
  };

  // 306-2: Mark-Recapture Lincoln-Petersen with Tag Loss
  window.VARIANT_STAGE_CAPTIONS['306-2'] = {
    title: 'Mô Phỏng Thực Địa Bắt – Đánh Dấu – Thả Lại Lincoln–Petersen Có Hiệu Chỉnh Rụng Thẻ',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt tỉ lệ bong rụng thẻ giữa hai đợt khảo sát để thấy tác động lên số cá thể còn đeo thẻ thực tế trên đảo.',
      '👣 <b>Bước 1/4:</b> Đợt 1 gắn thẻ <code>M = 180</code> con rùa, nhưng <code>10%</code> thẻ bị bong rụng nên trước Đợt 2 trên đảo chỉ còn <code>M\' = 180 × 0.90 = 162</code> con mang thẻ!',
      '🔎 <b>Bước 2/4:</b> Đợt 2 bắt ngẫu nhiên <code>C = 150</code> con thì gặp <code>R = 27</code> con còn mang thẻ ⇒ Tỉ lệ mang thẻ trong quần thể là <code>27 / 150 = 18%</code>.',
      '⚖️ <b>Bước 3/4:</b> Cảnh báo bẫy: nếu quên hiệu chỉnh rụng thẻ mà dùng <code>M = 180</code> sẽ ước lượng khống lên <code>1000 con</code>!',
      '🎯 <b>Đáp án (Bước 4/4):</b> Áp dụng <code>N = (M\' × C) / R = (162 × 150) / 27</code> = <b>900 cá thể</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['306-2'] = function (mountEl) {
    let lossPct = 20;
    createBioLabShell(mountEl, {
      ariaLabel: 'Mô hình bắt đánh dấu thả lại Lincoln-Petersen có hiệu chỉnh tỉ lệ bong rụng thẻ',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Tỉ lệ thẻ nhựa bị bong rụng trước đợt 2: <b id="lbl-3062-l">20%</b></span>
          <span style="color:#059669;">M = 180 · C = 150 · R = 27</span>
        </div>
        <input id="sl-3062-l" type="range" class="ctrl-slider" min="0" max="30" step="5" value="20" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 1) lossPct = 10;
        else if (st === 0 && lossPct === 10) lossPct = 20;
        const sl = ctrls.querySelector('#sl-3062-l');
        if (sl) sl.value = String(lossPct);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3062-l');
        sl.addEventListener('input', () => {
          lossPct = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-3062-l');
        if (lbl) lbl.textContent = lossPct + '%';
        const mEff = 180 * (1 - lossPct / 100);
        const nEst = (mEff * 150) / 27;

        // Draw 25 representative individuals (tagged ● vs untagged ○) + sampling net & N(R) hyperbola
        let dots = '';
        for (let i = 0; i < 25; i++) {
          const col = i % 5, row = Math.floor(i / 5);
          const cx = 50 + col * 42, cy = 84 + row * 28;
          const isTagged = i < 5;
          const lostTag = (i === 4 && lossPct > 0);
          dots += `
            <circle cx="${cx}" cy="${cy}" r="8.0" fill="${isTagged && !lostTag ? '#d97706' : 'rgba(5,150,105,0.18)'}" stroke="${isTagged && !lostTag ? '#b45309' : '#059669'}" stroke-width="1.8" />
            ${lostTag ? `<circle cx="${cx}" cy="${cy}" r="10.5" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="2 2" />` : ''}
          `;
        }
        let hypPts = [];
        for (let rVal = 15; rVal <= 45; rVal += 3) {
          const nVal = (mEff * 150) / rVal;
          const hx = 282 + ((rVal - 15) / 30) * 196;
          const hy = 204 - Math.min(54, ((nVal - 400) / 1400) * 52);
          hypPts.push(`${hx.toFixed(1)},${hy.toFixed(1)}`);
        }

        svg.innerHTML = `
          ${svgHeader('BẮT – ĐÁNH DẤU – THẢ LẠI LINCOLN–PETERSEN (HIỆU CHỈNH MẤT THẺ)', `Rụng thẻ: ${lossPct}%`)}
          <rect x="16" y="38" width="236" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="134" y="55" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">LƯỚI MẪU LINCOLN–PETERSEN</text>
          <path d="M 32 70 L 146 70 L 146 150 L 32 150 Z" fill="rgba(2,132,199,0.06)" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="4 2" />
          ${dots}
          <text x="134" y="218" text-anchor="middle" font-size="8.8" fill="var(--muted)">● Có thẻ (cam) • ○ Không thẻ • Viền đỏ: rụng thẻ</text>

          <rect x="262" y="38" width="244" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="384" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">ƯỚC LƯỢNG LINCOLN–PETERSEN</text>
          <text x="276" y="76" font-size="9.0" fill="var(--fg)">• Gắn thẻ đợt 1: <tspan font-weight="800">M = 180 cá thể</tspan></text>
          <text x="276" y="95" font-size="9.0" font-weight="800" fill="#d97706">• Còn thẻ thực tế: <tspan font-weight="800">M' = 180 × ${(1 - lossPct / 100).toFixed(2)} = ${mEff.toFixed(0)}</tspan></text>
          <text x="276" y="114" font-size="9.0" fill="#0284c7">• Tỉ lệ có thẻ đợt 2: <tspan font-weight="800">R / C = 27 / 150 = 18%</tspan></text>

          ${st === 3 ? `
            <rect x="276" y="130" width="216" height="38" rx="6" fill="rgba(220,38,38,0.12)" stroke="#dc2626" />
            <text x="384" y="146" text-anchor="middle" font-size="9.0" font-weight="800" fill="#dc2626">⚠️ Bẫy quên hiệu chỉnh 10% rụng thẻ:</text>
            <text x="384" y="161" text-anchor="middle" font-size="9.0" fill="var(--fg)">N(sai) = 180 × 150 / 27 = 1000 con!</text>
          ` : ''}

          ${st === 4 ? `
            <rect x="276" y="142" width="216" height="74" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="384" y="162" text-anchor="middle" font-size="9.0" font-weight="800" fill="#ffffff">KÍCH THƯỚC QUẦN THỂ ĐÃ HIỆU CHỈNH</text>
            <text x="384" y="190" text-anchor="middle" font-size="13.2" font-weight="900" fill="#ffffff">N = 162 × 150 / 27 = 900</text>
            <text x="384" y="207" text-anchor="middle" font-size="8.9" font-weight="750" fill="#ffffff">(Đúng 900 cá thể rùa trên đảo)</text>
          ` : (st < 3 ? `
            <polyline fill="none" stroke="#0284c7" stroke-width="2" points="${hypPts.join(' ')}" />
            <circle cx="${(282 + ((27 - 15) / 30) * 196).toFixed(1)}" cy="${(204 - Math.min(54, ((nEst - 400) / 1400) * 52)).toFixed(1)}" r="4.2" fill="#d97706" />
            <text x="384" y="218" text-anchor="middle" font-size="8.9" font-weight="750" fill="#0284c7">Hypebol ước lượng N(R) = (M'·C) / R</text>
          ` : '')}

          ${stageBannerSvg(st, [
            'Kéo tỉ lệ bong rụng thẻ để quan sát số cá thể còn đeo thẻ hiệu dụng M\' giảm xuống.',
            'Với 10% thẻ bong rụng: trước đợt 2 trong quần thể chỉ còn M\' = 180 × 0.90 = 162 con đeo thẻ.',
            'Mẫu đợt 2 có R / C = 27 / 150 = 0.18 (18% quần thể đang còn thẻ).',
            'Không được dùng M = 180 (gây ước lượng khống lên 1000 cá thể).',
            'Chốt đáp số: N = 162 / 0.18 = 900 cá thể!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🐢 <b>Mô phỏng thực địa:</b> Khi mất <code>${lossPct}%</code> thẻ, số cá thể còn mang dấu lưu hành trên đảo vào thời điểm đợt 2 là <code>M' = ${mEff.toFixed(0)}</code>.`
          : `📐 <b>Hiệu chỉnh Lincoln–Petersen:</b> <code>M' = ${mEff.toFixed(0)}</code> • <code>R/C = 27/150</code> ⇒ <code>N = ${nEst.toFixed(0)} cá thể</code>.`;
      }
    });
  };

  // 306-3: Linearizing Per-Capita Growth Rate g(N) = (1/N) dN/dt to Find K
  window.VARIANT_STAGE_CAPTIONS['306-3'] = {
    title: 'Tuyến Tính Hóa Tốc Độ Tăng Trưởng Bình Quân Đầu Cá Thể g(N) Để Ngoại Suy Sức Chứa K',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt mật độ <code>N</code> để đối chiếu đường cong bậc hai <code>dN/dt</code> với đường thẳng giảm đều của tốc độ bình quân đầu cá thể <code>g(N) = (1/N)·(dN/dt)</code>!',
      '👣 <b>Bước 1/4:</b> Chia tốc độ cho kích thước quần thể tại mốc 1 (<code>N₁ = 400</code>): <code>g₁ = 96 / 400 = 0.24 /ngày</code>.',
      '🔎 <b>Bước 2/4:</b> Chia tốc độ tại mốc 2 (<code>N₂ = 900</code>): <code>g₂ = 108 / 900 = 0.12 /ngày</code> (chú ý <code>900</code> KHÔNG phải đỉnh <code>K/2</code>!).',
      '⚖️ <b>Bước 3/4:</b> Khi <code>N</code> tăng thêm <code>+500</code> cá thể (<code>400 → 900</code>) thì đường thẳng <code>g(N)</code> giảm đúng một nửa từ <code>0.24</code> xuống <code>0.12</code>!',
      '🎯 <b>Đáp án (Bước 4/4):</b> Ngoại suy thêm đúng <code>+500</code> cá thể nữa thì <code>g(K) = 0</code> ⇒ Sức chứa <b>K = 900 + 500 = 1400 cá thể</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['306-3'] = function (mountEl) {
    let nCur = 650;
    createBioLabShell(mountEl, {
      ariaLabel: 'Đồ thị tuyến tính hóa tốc độ tăng trưởng bình quân đầu cá thể theo N để tìm sức chứa K',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Thăm dò kích thước quần thể <i>Daphnia</i> <code>N</code>: <b id="lbl-3063-n">650 cá thể</b></span>
          <span style="color:#0284c7;">Điểm đo: (400; 96) &amp; (900; 108)</span>
        </div>
        <input id="sl-3063-n" type="range" class="ctrl-slider" min="100" max="1400" step="50" value="650" />
      `,
      onStageChange(st, ctrls) {
        if (st === 1) nCur = 400;
        else if (st === 2) nCur = 900;
        else if (st === 4) nCur = 1400;
        else if (st === 0 && nCur === 1400) nCur = 650;
        const sl = ctrls.querySelector('#sl-3063-n');
        if (sl) sl.value = String(nCur);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3063-n');
        sl.addEventListener('input', () => {
          nCur = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-3063-n');
        if (lbl) lbl.textContent = nCur + ' cá thể';
        const r = 0.336, K = 1400;
        const gCur = Math.max(0, r * (1 - nCur / K));
        const dndtCur = nCur * gCur;

        const gx0 = 56, gy0 = 210, gw = 266, gh = 150;
        const sx = (n) => gx0 + (n / 1500) * gw;
        const sy = (g) => gy0 - (g / 0.36) * gh;

        svg.innerHTML = `
          ${svgHeader('TUYẾN TÍNH HÓA g(N) = (1/N)·(dN/dt) = r·(1 − N/K)', 'Quần thể Daphnia')}
          <line x1="${gx0}" y1="${gy0}" x2="${gx0 + gw + 8}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy0 - gh - 8}" stroke="var(--fg)" stroke-width="1.4" />
          ${[0.12, 0.24, 0.336].map(g => `<line x1="${gx0 - 4}" y1="${sy(g)}" x2="${gx0}" y2="${sy(g)}" stroke="var(--fg)" stroke-width="1.1" />`).join('')}
          ${[400, 900, 1400].map(n => `<line x1="${sx(n)}" y1="${gy0}" x2="${sx(n)}" y2="${gy0 + 4}" stroke="var(--fg)" stroke-width="1.1" />`).join('')}
          <line x1="${sx(400)}" y1="${sy(0.24)}" x2="${sx(400)}" y2="${gy0}" stroke="#0284c7" stroke-width="1.1" stroke-dasharray="2 2" />
          <line x1="${sx(900)}" y1="${sy(0.12)}" x2="${sx(900)}" y2="${gy0}" stroke="#d97706" stroke-width="1.1" stroke-dasharray="2 2" />
          <text x="${gx0 - 6}" y="${sy(0.24) + 3}" text-anchor="end" font-size="9.0" font-weight="800" fill="#0284c7">0.24</text>
          <text x="${gx0 - 6}" y="${sy(0.12) + 3}" text-anchor="end" font-size="9.0" font-weight="800" fill="#d97706">0.12</text>
          <text x="${gx0 - 6}" y="${gy0 + 3}" text-anchor="end" font-size="9.0" fill="var(--muted)">0</text>
          <text x="${sx(400)}" y="${gy0 + 14}" text-anchor="middle" font-size="9.0" font-weight="750" fill="#0284c7">400</text>
          <text x="${sx(900)}" y="${gy0 + 14}" text-anchor="middle" font-size="9.0" font-weight="750" fill="#d97706">900</text>
          ${st >= 3 ? `<text x="${sx(1400)}" y="${gy0 + 14}" text-anchor="middle" font-size="9.1" font-weight="900" fill="#059669">${st === 4 ? '1400' : 'K'}</text>` : ''}
          <text x="${gx0 + gw / 2}" y="${gy0 + 26}" text-anchor="middle" font-size="9.2" font-weight="750" fill="var(--fg)">Kích thước quần thể N (cá thể)</text>

          <line x1="${sx(0)}" y1="${sy(0.336)}" x2="${sx(900)}" y2="${sy(0.12)}" stroke="#0284c7" stroke-width="2.6" />
          <line x1="${sx(900)}" y1="${sy(0.12)}" x2="${sx(1400)}" y2="${gy0}" stroke="${st >= 3 ? '#10b981' : 'var(--muted)'}" stroke-width="2.4" stroke-dasharray="5 3" />

          <circle cx="${sx(0)}" cy="${sy(0.336)}" r="3.8" fill="#7c3aed" />
          <circle cx="${sx(400)}" cy="${sy(0.24)}" r="4.8" fill="#0284c7" stroke="#ffffff" stroke-width="1.5" />
          <circle cx="${sx(900)}" cy="${sy(0.12)}" r="4.8" fill="#d97706" stroke="#ffffff" stroke-width="1.5" />
          <circle cx="${sx(nCur)}" cy="${sy(gCur)}" r="5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.5" />

          ${st === 4 ? `
            <circle cx="${sx(1400)}" cy="${gy0}" r="6" fill="#10b981" stroke="#ffffff" stroke-width="1.8" />
            <rect x="${sx(1400) - 96}" y="${gy0 - 38}" width="104" height="22" rx="6" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="${sx(1400) - 44}" y="${gy0 - 23.5}" text-anchor="middle" font-size="9.8" font-weight="900" fill="#ffffff">K = 1400</text>
          ` : ''}

          <rect x="336" y="38" width="170" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="421" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">BƯỚC NHẢY TUYẾN TÍNH</text>
          <text x="348" y="78" font-size="9.1" fill="#0284c7">• N₁ = 400 ⇒ g₁ = 96/400 = <tspan font-weight="800">0.24</tspan></text>
          <text x="348" y="98" font-size="9.1" fill="#d97706">• N₂ = 900 ⇒ g₂ = 108/900 = <tspan font-weight="800">0.12</tspan></text>
          ${st >= 3 ? `
            <text x="348" y="122" font-size="9.1" font-weight="800" fill="#7c3aed">• ΔN = +500 ⇒ Δg = −0.12</text>
            <text x="348" y="142" font-size="9.1" fill="var(--fg)">• Từ 0.12 về 0 cần thêm +500!</text>
          ` : `
            <text x="348" y="124" font-size="9.1" fill="var(--muted)">• Đang soi N = ${nCur}:</text>
            <text x="354" y="142" font-size="9.2" font-weight="750" fill="var(--fg)">dN/dt = ${dndtCur.toFixed(1)} /ngày</text>
          `}
          ${st === 4 ? `
            <rect x="348" y="156" width="146" height="60" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="421" y="175" text-anchor="middle" font-size="9.1" font-weight="800" fill="#ffffff">SỨC CHỨA MÔI TRƯỜNG</text>
            <text x="421" y="201" text-anchor="middle" font-size="12.8" font-weight="900" fill="#ffffff">K = 1400 cá thể</text>
          ` : ''}

          ${stageBannerSvg(st, [
            'Chia dN/dt cho N biến hàm parabol thành một đường thẳng bậc nhất giảm đều về 0 tại K!',
            'Mốc 1 (N₁ = 400): tốc độ bình quân đầu cá thể g₁ = 96 / 400 = 0.24 /ngày.',
            'Mốc 2 (N₂ = 900): tốc độ bình quân đầu cá thể g₂ = 108 / 900 = 0.12 /ngày.',
            'Tăng +500 cá thể làm g giảm −0.12 /ngày ⇒ để giảm nốt −0.12 về 0 cần tăng thêm +500.',
            'Chốt đáp số: Sức chứa tối đa K = 900 + 500 = 1400 cá thể!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🔬 <b>Đang thăm dò N = ${nCur} cá thể:</b> Tổng tốc độ tăng <code>dN/dt = ${dndtCur.toFixed(1)} cá thể/ngày</code>, bình quân đầu cá thể <code>g = ${gCur.toFixed(3)} /ngày</code>.`
          : `📐 <b>Quan hệ tuyến tính g(N):</b> Hai điểm <code>(400; 0.24)</code> và <code>(900; 0.12)</code> thẳng hàng cắt trục hoành tại <code>g(K) = 0</code>.`;
      }
    });
  };

  // 306-4: Cohort Life Table (R0 & Generation Time G)
  window.VARIANT_STAGE_CAPTIONS['306-4'] = {
    title: 'Bảng Sống Đoàn Hệ (Life Table): Đòn Bẩy Trọng Tâm Sinh Sản R₀ & Thời Gian Thế Hệ G',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt duyệt qua các lớp tuổi <code>x = 0..3 tháng</code> để quan sát tỉ lệ sống sót <code>lₓ</code> giảm dần trong khi sức đẻ <code>mₓ</code> tăng lên.',
      '👣 <b>Bước 1/4:</b> Tính tỉ lệ sống tích lũy từ sơ sinh <code>lₓ = Nₓ / 1000</code>: lần lượt là <code>1.00; 0.50; 0.25; 0.10</code>.',
      '🔎 <b>Bước 2/4:</b> Nhân đóng góp sinh sản thực từng lớp tuổi <code>lₓ × mₓ</code>: được ba cột đối xứng <code>[0.60; 0.80; 0.60]</code> ⇒ Tổng <code>R₀ = 2.00</code>!',
      '⚖️ <b>Bước 3/4:</b> Tính tổng mô-men tuổi <code>Σ (x × lₓ × mₓ) = 1(0.60) + 2(0.80) + 3(0.60) = 4.00</code>.',
      '🎯 <b>Đáp án (Bước 4/4):</b> Thời gian thế hệ trung bình là điểm tựa cân bằng <code>G = 4.00 / 2.00</code> = <b>2.00 tháng</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['306-4'] = function (mountEl) {
    let selAge = 1;
    const rows = [
      { x: 0, N: 1000, l: 1.00, m: 0.0, lm: 0.00, xlm: 0.00 },
      { x: 1, N: 500, l: 0.50, m: 1.2, lm: 0.60, xlm: 0.60 },
      { x: 2, N: 250, l: 0.25, m: 3.2, lm: 0.80, xlm: 1.60 },
      { x: 3, N: 100, l: 0.10, m: 6.0, lm: 0.60, xlm: 1.80 }
    ];
    createBioLabShell(mountEl, {
      ariaLabel: 'Mô hình bảng sống đoàn hệ, hệ số sinh sản ròng R0 và đòn bẩy thời gian thế hệ G',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Soi lớp tuổi đoàn hệ <code>x</code>: <b id="lbl-3064-x">Tuổi x = 1 tháng</b></span>
          <span style="color:#0284c7;">Đoàn hệ xuất phát N₀ = 1000 cá thể cái</span>
        </div>
        <input id="sl-3064-x" type="range" class="ctrl-slider" min="0" max="3" step="1" value="1" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 2) selAge = 2;
        const sl = ctrls.querySelector('#sl-3064-x');
        if (sl) sl.value = String(selAge);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3064-x');
        sl.addEventListener('input', () => {
          selAge = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-3064-x');
        if (lbl) lbl.textContent = `Tuổi x = ${selAge} tháng`;
        const cur = rows[selAge];

        const survPts = rows.map(r => `${56 + r.x * 58},${(174 - r.l * 102).toFixed(1)}`).join(' ');
        const fecPts = rows.map(r => `${56 + r.x * 58},${(174 - (r.m / 6.2) * 102).toFixed(1)}`).join(' ');

        svg.innerHTML = `
          ${svgHeader('BẢNG SỐNG ĐOÀN HỆ: ĐƯỜNG SỐNG SÓT lₓ, R₀ & THỜI GIAN THẾ HỆ G', `Tuổi x = ${selAge} tháng`)}
          <rect x="16" y="38" width="256" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="144" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">ĐƯỜNG SỐNG SÓT lₓ &amp; ĐÓNG GÓP lₓ·mₓ</text>
          <line x1="36" y1="176" x2="252" y2="176" stroke="var(--fg)" stroke-width="2" />
          <line x1="36" y1="68" x2="36" y2="176" stroke="var(--fg)" stroke-width="1.3" />
          ${rows.map(r => {
            const cx = 56 + r.x * 58;
            const bh = r.lm * 112;
            const isSel = r.x === selAge;
            return `
              <rect x="${cx - 15}" y="${176 - bh}" width="30" height="${bh}" rx="4" fill="${isSel ? '#10b981' : '#0284c7'}" opacity="0.82" />
              <line x1="${cx}" y1="176" x2="${cx}" y2="180" stroke="var(--fg)" stroke-width="1.2" />
              <text x="${cx}" y="191" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">x=${r.x}</text>
              ${(st >= 2 && r.lm > 0) ? `<text x="${cx}" y="${170 - bh}" text-anchor="middle" font-size="8.9" font-weight="800" fill="var(--fg)">${r.lm.toFixed(2)}</text>` : ''}
            `;
          }).join('')}
          <polyline fill="none" stroke="#dc2626" stroke-width="2.0" points="${survPts}" />
          <polyline fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="3 2" points="${fecPts}" />
          ${rows.map(r => `<circle cx="${56 + r.x * 58}" cy="${(174 - r.l * 102).toFixed(1)}" r="3.4" fill="#dc2626" /><circle cx="${56 + r.x * 58}" cy="${(174 - (r.m / 6.2) * 102).toFixed(1)}" r="3.0" fill="#d97706" />`).join('')}
          <polygon points="172,178 164,194 180,194" fill="#d97706" opacity="${st >= 3 ? '1' : '0.45'}" />
          ${st >= 3 ? `
            <text x="144" y="214" text-anchor="middle" font-size="9.0" font-weight="800" fill="#d97706">Điểm tựa cân bằng G = 2.00 tháng!</text>
          ` : `<text x="144" y="214" text-anchor="middle" font-size="8.8" fill="var(--muted)">Đỏ: sống sót lₓ • Đứt cam: mₓ • Cột: lₓ·mₓ</text>`}

          <rect x="282" y="38" width="224" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="394" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">THÔNG SỐ LỚP TUỔI x = ${cur.x}</text>
          <text x="296" y="76" font-size="9.2" fill="var(--fg)">• Sống sót: <tspan font-weight="800">l(${cur.x}) = ${cur.N}/1000 = ${cur.l.toFixed(2)}</tspan></text>
          <text x="296" y="95" font-size="9.2" fill="var(--fg)">• Sức sinh sản: <tspan font-weight="800">m(${cur.x}) = ${cur.m.toFixed(1)} con cái/mẹ</tspan></text>
          <text x="296" y="114" font-size="9.2" font-weight="800" fill="#0284c7">• Tích lₓ·mₓ = <tspan font-weight="800">${cur.lm.toFixed(2)}</tspan> · x·lₓ·mₓ = <tspan font-weight="800">${cur.xlm.toFixed(2)}</tspan></text>
          ${st >= 2 ? `<text x="296" y="136" font-size="9.3" font-weight="800" fill="#059669">• Hệ số nhân ròng R₀ = Σ lₓmₓ = 2.00</text>` : ''}
          ${st >= 3 ? `<text x="296" y="154" font-size="9.3" font-weight="800" fill="#d97706">• Tử số Σ (x·lₓ·mₓ) = 0.6+1.6+1.8 = 4.00</text>` : ''}

          ${st === 4 ? `
            <rect x="296" y="164" width="196" height="56" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="394" y="182" text-anchor="middle" font-size="9.1" font-weight="800" fill="#ffffff">THỜI GIAN THẾ HỆ TRUNG BÌNH G</text>
            <text x="394" y="206" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">G = 4.00 / 2.00 = 2 tháng</text>
          ` : ''}

          ${stageBannerSvg(st, [
            'Kéo thanh trượt lớp tuổi x = 0..3 để kiểm tra từng hàng lₓ = Nₓ/N₀ và mₓ.',
            'Tính tỉ lệ sống tích lũy từ lúc mới nở: l₀=1.00, l₁=0.50, l₂=0.25, l₃=0.10.',
            'Cộng đóng góp sinh sản thực: R₀ = 0 + 0.60 + 0.80 + 0.60 = 2.00 (> 1, quần thể tăng).',
            'Tổng trọng số tuổi: Σ(x·lₓ·mₓ) = 1(0.60) + 2(0.80) + 3(0.60) = 4.00 (tránh quên chia R₀!).',
            'Chốt đáp số: Thời gian thế hệ trung bình G = 4.00 / 2.00 = 2.00 tháng!'
          ])}
        `;
        readout.innerHTML = `🪲 <b>Lớp tuổi x = ${cur.x} tháng:</b> Còn <code>${cur.N}/1000</code> cá thể cái sống sót (<code>l<sub>${cur.x}</sub> = ${cur.l.toFixed(2)}</code>), sinh trung bình <code>m<sub>${cur.x}</sub> = ${cur.m.toFixed(1)}</code> con cái ⇒ Đóng góp <code>${(cur.N * cur.m).toFixed(0)}</code> con cái cho thế hệ sau.`;
      }
    });
  };

  // ==========================================================================
  // CHUYÊN ĐỀ 401: HÓA THẨM MITCHELL, CHUỖI TRUYỀN ELECTRON & DNP
  // ==========================================================================
  window.VIZ_STAGE_CAPTIONS_EXT['bio_401_atpchemi'] = [
    '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt điện thế màng trong ti thể <code>Δψ (80..200 mV)</code> để quan sát gradien điện hóa đẩy dòng <code>H⁺</code> qua phức hệ <code>F₀F₁-ATP synthase</code>.',
    '👣 <b>Bước 1/4:</b> Đổi <code>Δψ = 160 mV = 0.160 V</code> ⇒ Thành phần tĩnh điện giải phóng <code>F × Δψ = 96.5 × 0.160 = 15.440 kJ/mol</code>.',
    '🔎 <b>Bước 2/4:</b> Chênh lệch nồng độ <code>ΔpH = 8.0 − 7.2 = 0.8</code> ở <code>310 K</code> giải phóng <code>2.303 × 0.008314 × 310 × 0.8 ≈ 4.7485 kJ/mol</code>.',
    '⚖️ <b>Bước 3/4:</b> Xoang gian màng vừa dương hơn vừa axit hơn chất nền nên cả hai lực cùng đẩy <code>H⁺</code> vào trong (cộng cùng dấu!).',
    '🎯 <b>Đáp án (Bước 4/4):</b> Độ lớn năng lượng tự do giải phóng là <code>15.440 + 4.7485</code> ≈ <b>20.19 kJ/mol H⁺</b>!'
  ];

  window.VIZ_REGISTRY['bio_401_atpchemi'] = function (mountEl) {
    let dPsi = 120;
    createBioLabShell(mountEl, {
      ariaLabel: 'Mô hình màng trong ti thể, gradien proton Mitchell và F0F1-ATP synthase',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Hiệu điện thế màng trong <code>Δψ</code>: <b id="lbl-401-v">120 mV</b></span>
          <span style="color:#0284c7;">pH(IMS) = 7.2 → pH(matrix) = 8.0 · 310 K</span>
        </div>
        <input id="sl-401-v" type="range" class="ctrl-slider" min="80" max="200" step="10" value="120" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 1) dPsi = 160;
        else if (st === 0 && dPsi === 160) dPsi = 120;
        const sl = ctrls.querySelector('#sl-401-v');
        if (sl) sl.value = String(dPsi);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-401-v');
        sl.addEventListener('input', () => {
          dPsi = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-401-v');
        if (lbl) lbl.textContent = dPsi + ' mV';
        const gElec = 96.5 * (dPsi / 1000);
        const gChem = 2.303 * 0.008314 * 310 * 0.8;
        const gTot = gElec + gChem;

        const bilayerHeads = [32, 48, 64, 152, 168, 240, 256].map(x => `
          <circle cx="${x}" cy="101" r="3.2" fill="#d97706" />
          <line x1="${x - 1.2}" y1="104" x2="${x - 1.2}" y2="113" stroke="#f59e0b" stroke-width="1" />
          <line x1="${x + 1.2}" y1="104" x2="${x + 1.2}" y2="113" stroke="#f59e0b" stroke-width="1" />
          <circle cx="${x}" cy="129" r="3.2" fill="#d97706" />
          <line x1="${x - 1.2}" y1="126" x2="${x - 1.2}" y2="117" stroke="#f59e0b" stroke-width="1" />
          <line x1="${x + 1.2}" y1="126" x2="${x + 1.2}" y2="117" stroke="#f59e0b" stroke-width="1" />
        `).join('');

        svg.innerHTML = `
          ${svgHeader('HÓA THẨM MITCHELL: CHUỖI HÔ HẤP I–IV & F₀F₁-ATP SYNTHASE', `Δψ = ${dPsi} mV · ΔpH = 0.8`)}
          <rect x="16" y="38" width="262" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <rect x="24" y="45" width="246" height="48" rx="6" fill="rgba(220,38,38,0.11)" />
          <text x="32" y="61" font-size="9.0" font-weight="800" fill="#dc2626">XOANG GIAN MÀNG (+ · pH = 7.2 · H⁺ cao)</text>
          <text x="36" y="80" font-size="9.6" font-weight="900" fill="#dc2626">H⁺   H⁺   H⁺   H⁺   H⁺   H⁺</text>

          <rect x="24" y="98" width="246" height="34" rx="4" fill="rgba(217,119,6,0.16)" stroke="#d97706" stroke-width="1.3" />
          ${bilayerHeads}
          <path d="M 74 94 L 92 94 L 92 138 L 74 138 Z" fill="#0284c7" rx="4" />
          <text x="83" y="119" text-anchor="middle" font-size="8.7" font-weight="900" fill="#ffffff">I</text>
          <ellipse cx="101" cy="126" rx="6" ry="5" fill="#7c3aed" />
          <circle cx="106" cy="108" r="4.5" fill="#f59e0b" />
          <path d="M 114 95 L 130 95 L 130 136 L 114 136 Z" fill="#0ea5e9" />
          <text x="122" y="119" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">III</text>
          <circle cx="136" cy="95" r="4.5" fill="#ec4899" />
          <path d="M 142 96 L 156 96 L 156 135 L 142 135 Z" fill="#059669" />
          <text x="149" y="119" text-anchor="middle" font-size="8.5" font-weight="900" fill="#ffffff">IV</text>
          <line x1="83" y1="142" x2="83" y2="86" stroke="#dc2626" stroke-width="1.5" />
          <polygon points="83,83 80,89 86,89" fill="#dc2626" />
          <line x1="122" y1="142" x2="122" y2="86" stroke="#dc2626" stroke-width="1.5" />
          <polygon points="122,83 119,89 125,89" fill="#dc2626" />

          <rect x="184" y="94" width="38" height="42" rx="6" fill="#0284c7" stroke="#ffffff" stroke-width="1.3" />
          <text x="203" y="118" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">F₀</text>
          <rect x="197" y="136" width="12" height="22" fill="#7c3aed" />
          <path d="M 222 114 C 236 114, 236 172, 224 172" fill="none" stroke="#059669" stroke-width="2.4" />
          <ellipse cx="203" cy="174" rx="28" ry="17" fill="#059669" stroke="#ffffff" stroke-width="1.4" />
          <text x="203" y="177.5" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff">F₁ (ATP)</text>
          <line x1="203" y1="76" x2="203" y2="91" stroke="#10b981" stroke-width="2.4" />
          <polygon points="203,94 199,88 207,88" fill="#10b981" />

          <text x="32" y="162" font-size="9.1" font-weight="800" fill="#0284c7">MATRIX (− · pH 8.0)</text>
          <text x="32" y="180" font-size="8.9" fill="var(--fg)">NADH → I → Q → III → c → IV</text>
          <text x="32" y="212" font-size="9.1" font-weight="800" fill="#059669">ADP + Pi → ATP + H₂O</text>

          <rect x="288" y="38" width="218" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="397" y="55" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">PHÂN TÁCH NĂNG LƯỢNG |ΔG|</text>

          <text x="300" y="78" font-size="9.1" font-weight="750" fill="#0284c7">1) Công tĩnh điện F·Δψ (${(dPsi / 1000).toFixed(3)} V):</text>
          <rect x="300" y="84" width="${Math.min(185, gElec * 8.2).toFixed(1)}" height="14" rx="4" fill="#0284c7" />
          <text x="300" y="110" font-size="9.2" font-weight="800" fill="#0284c7">${st >= 1 || dPsi !== 160 ? `${gElec.toFixed(3)} kJ/mol` : 'Đổi 160 mV = 0.160 V'}</text>

          <text x="300" y="131" font-size="9.1" font-weight="750" fill="#7c3aed">2) Công nồng độ 2.303·R·T·ΔpH:</text>
          <rect x="300" y="137" width="${(gChem * 8.2).toFixed(1)}" height="14" rx="4" fill="#7c3aed" />
          <text x="350" y="148" font-size="9.2" font-weight="800" fill="#7c3aed">${st >= 2 ? '4.7485 kJ/mol' : 'ΔpH = 0.8 (310 K)'}</text>

          ${st === 4 ? `
            <rect x="300" y="162" width="194" height="58" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="397" y="181" text-anchor="middle" font-size="9.1" font-weight="800" fill="#ffffff">NĂNG LƯỢNG TỰ DO GIẢI PHÓNG</text>
            <text x="397" y="206" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">|ΔG| ≈ 20.19 kJ/mol</text>
          ` : (st === 3 ? `
            <text x="397" y="185" text-anchor="middle" font-size="9.3" font-weight="800" fill="#d97706">Hai lực CÙNG CHIỀU vào Matrix!</text>
            <text x="397" y="205" text-anchor="middle" font-size="9.2" fill="var(--fg)">PMF = 160 + 61.5×0.8 = 209.2 mV</text>
          ` : '')}

          ${stageBannerSvg(st, [
            'Kéo điện thế màng Δψ để thấy ở ti thể thành phần điện thế chiếm ~76% tổng lực đẩy H⁺.',
            'Đổi 160 mV = 0.160 V ⇒ |ΔG(điện)| = 96.5 × 0.160 = 15.440 kJ/mol.',
            'Thành phần pH ở 310 K: |ΔG(hóa)| = 2.303 × 0.008314 × 310 × 0.8 ≈ 4.7485 kJ/mol.',
            'Cộng hai lực cùng chiều kéo H⁺ từ xoang gian màng (+, axit) vào chất nền (−, kiềm).',
            'Chốt đáp số: |ΔG| = 15.440 + 4.7485 ≈ 20.19 kJ/mol H⁺!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `⚡ <b>Khảo sát màng trong ti thể tại Δψ = ${dPsi} mV:</b> Thành phần tĩnh điện đạt <code>${gElec.toFixed(2)} kJ/mol</code>.`
          : `📐 <b>Tổng hợp nhiệt động:</b> <code>|ΔG<sub>điện</sub>| = ${gElec.toFixed(3)}</code> + <code>|ΔG<sub>hóa</sub>| = ${gChem.toFixed(3)}</code> ${st === 4 ? `= <b>${gTot.toFixed(2)} kJ/mol</b>` : ''}.`;
      }
    });
  };

  // 401-2: c8-Ring Rotor & ATP Export Stoichiometry
  window.VARIANT_STAGE_CAPTIONS['401-2'] = {
    title: 'Cỗ Máy Cơ Học Vòng Rotor c₈-Ring & Chi Phí Proton Xuất Phân Tử ATP Ra Bào Tương',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt số phân tử <code>NADH</code> bị oxi hóa (đi kèm <code>3 FADH₂</code>) để đếm tổng số proton <code>H⁺</code> được bơm ra xoang gian màng.',
      '👣 <b>Bước 1/4:</b> Với <code>7 NADH</code> (<code>10 H⁺/NADH</code>) và <code>3 FADH₂</code> (<code>6 H⁺/FADH₂</code>), chuỗi truyền electron bơm tổng cộng <code>70 + 18 = 88 H⁺</code>.',
      '🔎 <b>Bước 2/4:</b> Quay trọn 1 vòng <code>360°</code> của vòng <code>c₈-ring</code> tốn <code>8 H⁺</code> để tạo ra <code>3 ATP</code> trong chất nền.',
      '⚖️ <b>Bước 3/4:</b> Để xuất đủ <code>3 ATP</code> đó ra bào tương (và nhập <code>3 Pi</code>) phải tốn thêm <code>3 × 1 = 3 H⁺</code> ⇒ Tổng <b>11 H⁺ cho mỗi 3 ATP</b>!',
      '🎯 <b>Đáp án (Bước 4/4):</b> Với <code>88 H⁺</code> quay đúng <code>88 / 11 = 8</code> chu trình ⇒ Xuất ra bào tương đúng <code>8 × 3</code> = <b>24 phân tử ATP</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['401-2'] = function (mountEl) {
    let nNadh = 4;
    createBioLabShell(mountEl, {
      ariaLabel: 'Mô hình cơ học vòng rotor c8-ring của ATP synthase và trao đổi ATP/ADP qua màng trong ti thể',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Số phân tử <code>NADH</code> oxi hóa (cố định <code>3 FADH₂</code>): <b id="lbl-4012-n">4 NADH</b></span>
          <span style="color:#7c3aed;">Vòng c₈-ring + 1 H⁺ vận chuyển/ATP</span>
        </div>
        <input id="sl-4012-n" type="range" class="ctrl-slider" min="1" max="9" step="1" value="4" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 1) nNadh = 7;
        else if (st === 0 && nNadh === 7) nNadh = 4;
        const sl = ctrls.querySelector('#sl-4012-n');
        if (sl) sl.value = String(nNadh);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4012-n');
        sl.addEventListener('input', () => {
          nNadh = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-4012-n');
        if (lbl) lbl.textContent = nNadh + ' NADH (+ 3 FADH₂)';
        const hPump = nNadh * 10 + 3 * 6;
        const atpOut = (hPump * 3) / 11;

        // Draw 8 subunits of c8-ring around center (124, 134)
        let ringUnits = '';
        for (let k = 0; k < 8; k++) {
          const ang = (k / 8) * 2 * Math.PI;
          const cx = 124 + 44 * Math.cos(ang);
          const cy = 132 + 44 * Math.sin(ang);
          ringUnits += `
            <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="13" fill="#0284c7" stroke="#ffffff" stroke-width="1.5" />
            <text x="${cx.toFixed(1)}" y="${(cy + 3.5).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="850" fill="#ffffff">c${k + 1}</text>
          `;
        }

        svg.innerHTML = `
          ${svgHeader('CỖ MÁY QUAY VÒNG ROTOR c₈-RING & VẬN CHUYỂN ATP/Pi', `Tổng quỹ: ${hPump} H⁺`)}
          <rect x="16" y="38" width="216" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="124" y="55" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">MẶT CẮT NGANG ROTOR c₈ (8 H⁺/vòng)</text>
          <circle cx="124" cy="132" r="44" fill="none" stroke="var(--border-bright)" stroke-width="2" stroke-dasharray="3 3" />
          <path d="M 62 126 A 62 62 0 0 1 84 78" fill="none" stroke="#10b981" stroke-width="2" />
          <polygon points="87,76 79,77 83,83" fill="#10b981" />
          <path d="M 186 138 A 62 62 0 0 1 164 186" fill="none" stroke="#10b981" stroke-width="2" />
          <polygon points="161,188 169,187 165,181" fill="#10b981" />
          ${ringUnits}
          <circle cx="124" cy="132" r="18" fill="#059669" />
          <text x="124" y="135.5" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">Trục γ</text>
          <text x="124" y="216" text-anchor="middle" font-size="9.0" font-weight="750" fill="#059669">1 vòng 360° (8 H⁺) ⇒ Tạo 3 ATP</text>

          <rect x="242" y="38" width="264" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="374" y="55" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--fg)">KIỂM TOÁN CHI PHÍ PROTON H⁺</text>
          <text x="256" y="77" font-size="9.2" fill="var(--fg)">• Bơm từ ${nNadh} NADH: <tspan font-weight="800">${nNadh} × 10 = ${nNadh * 10} H⁺</tspan></text>
          <text x="256" y="96" font-size="9.2" fill="var(--fg)">• Bơm từ 3 FADH₂: <tspan font-weight="800">3 × 6 = 18 H⁺</tspan></text>
          <text x="256" y="116" font-size="9.3" font-weight="800" fill="#0284c7">• Tổng proton thu được: <tspan font-weight="800">${hPump} H⁺</tspan></text>

          ${st >= 3 ? `
            <rect x="256" y="126" width="236" height="32" rx="6" fill="var(--card-alt)" stroke="#d97706" />
            <text x="374" y="146" text-anchor="middle" font-size="9.3" font-weight="800" fill="#d97706">Gói 3 ATP xuất bào tương = 8 + 3 = 11 H⁺</text>
          ` : `
            <text x="256" y="142" font-size="9.1" fill="var(--muted)">• Kênh ANT + Pi Translocator tốn thêm</text>
            <text x="262" y="158" font-size="9.1" font-weight="750" fill="#7c3aed">+1 H⁺ để xuất mỗi phân tử ATP ra ngoài!</text>
          `}

          ${st === 4 ? `
            <rect x="256" y="166" width="236" height="54" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="374" y="184" text-anchor="middle" font-size="9.1" font-weight="800" fill="#ffffff">SỐ PHÂN TỬ ATP XUẤT RA BÀO TƯƠNG</text>
            <text x="374" y="208" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">88 × (3 / 11) = 24 ATP</text>
          ` : ''}

          ${stageBannerSvg(st, [
            'Kéo số phân tử NADH để thấy tỉ số truyền bánh răng cơ học của vòng c₈-ring.',
            '7 NADH + 3 FADH₂ bơm tổng cộng 7 × 10 + 3 × 6 = 88 proton H⁺.',
            'Mỗi vòng quay 360° của vòng c₈ dùng 8 H⁺ tổng hợp được 3 ATP tại đầu F₁.',
            'Xuất 3 ATP ra bào tương và nhập 3 Pi tốn thêm 3 H⁺ ⇒ Tổng 11 H⁺ / 3 ATP!',
            'Chốt đáp số: 88 ÷ (11/3) = 24 phân tử ATP (tránh học vẹt 2.5 & 1.5 ra 22)!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `⚙️ <b>Đang thử nghiệm ${nNadh} NADH + 3 FADH₂:</b> Quỹ proton bơm ra là <code>${hPump} H⁺</code>.`
          : `🔋 <b>Tỉ số cơ học chính xác:</b> <code>11/3 ≈ 3.67 H⁺/ATP</code> (<code>P/O = 30/11 ≈ 2.73</code> cho NADH và <code>18/11 ≈ 1.64</code> cho FADH₂).`;
      }
    });
  };

  // 401-3: Clark Oxygen Electrode Trace (ADP, Oligomycin, 2,4-DNP)
  window.VARIANT_STAGE_CAPTIONS['401-3'] = {
    title: 'Đường Ghi Điện Cực Oxy Clark Trong Buồng 2.0 mL: ADP → Oligomycin → Chất Tháo Ghép DNP',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt thời gian <code>t (0..10 phút)</code> để theo dõi độ dốc tiêu thụ <code>O₂</code> thay đổi gấp khúc khi bơm lần lượt các chất điều biến.',
      '👣 <b>Bước 1/4:</b> Chú ý bẫy thể tích buồng <code>V = 2.0 mL</code>: mọi tốc độ cho theo <code>nmol/(mL·phút)</code> đều phải nhân với <code>2.0 mL</code>!',
      '🔎 <b>Bước 2/4:</b> Ba giai đoạn đầu (<code>0→7 phút</code>): <code>2.0 × (5×2 + 40×3 + 5×2) = 2.0 × 140 = 280 nmol O₂</code> đã tiêu thụ.',
      '⚖️ <b>Bước 3/4:</b> Phút 7 thêm <code>2,4-DNP</code> tháo ghép proton làm tốc độ vọt lên <code>65 nmol/(mL·phút)</code> suốt 3 phút: tốn thêm <code>2.0 × 195 = 390 nmol</code>!',
      '🎯 <b>Đáp án (Bước 4/4):</b> Tổng tiêu thụ <code>280 + 390 = 670 nmol</code> ⇒ Lượng <code>O₂</code> còn lại trong buồng là <code>900 − 670</code> = <b>230 nmol</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['401-3'] = function (mountEl) {
    let tCur = 4.0;
    createBioLabShell(mountEl, {
      ariaLabel: 'Đồ thị điện cực oxy Clark qua 4 giai đoạn thêm ADP, Oligomycin và chất tháo ghép 2,4-DNP',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Thời điểm đo điện cực Clark <code>t</code>: <b id="lbl-4013-t">4.0 phút</b></span>
          <span style="color:#0284c7;">Buồng kín V = 2.0 mL · Ban đầu 900 nmol O₂</span>
        </div>
        <input id="sl-4013-t" type="range" class="ctrl-slider" min="0" max="10" step="0.5" value="4.0" />
      `,
      onStageChange(st, ctrls) {
        if (st === 2) tCur = 7.0;
        else if (st >= 3) tCur = 10.0;
        else if (st === 0 && tCur === 10.0) tCur = 4.0;
        const sl = ctrls.querySelector('#sl-4013-t');
        if (sl) sl.value = String(tCur);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4013-t');
        sl.addEventListener('input', () => {
          tCur = parseFloat(sl.value);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-4013-t');
        if (lbl) lbl.textContent = tCur.toFixed(1) + ' phút';
        function o2At(t) {
          let usedPerMl = 0;
          if (t <= 2) usedPerMl = 5 * t;
          else if (t <= 5) usedPerMl = 10 + 40 * (t - 2);
          else if (t <= 7) usedPerMl = 130 + 5 * (t - 5);
          else usedPerMl = 140 + 65 * (t - 7);
          return 900 - 2.0 * usedPerMl;
        }
        const gx0 = 56, gy0 = 212, gw = 262, gh = 152;
        const sx = (t) => gx0 + (t / 10) * gw;
        const sy = (n) => gy0 - (n / 950) * gh;

        const keyPts = [0, 2, 5, 7, 10].map(t => `${sx(t).toFixed(1)},${sy(o2At(t)).toFixed(1)}`).join(' ');
        const curO2 = o2At(tCur);

        svg.innerHTML = `
          ${svgHeader('ĐƯỜNG GHI ĐIỆN CỰC OXY CLARK (BUỒNG V = 2.0 mL)', `t = ${tCur.toFixed(1)} phút`)}
          <line x1="${gx0}" y1="${gy0}" x2="${gx0 + gw + 8}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy0 - gh - 8}" stroke="var(--fg)" stroke-width="1.4" />
          <text x="${gx0 - 6}" y="${sy(900) + 3}" text-anchor="end" font-size="9" font-weight="800" fill="var(--fg)">900</text>
          <text x="${gx0 - 6}" y="${sy(620) + 3}" text-anchor="end" font-size="9" fill="var(--muted)">620</text>
          <text x="${gx0 - 6}" y="${sy(230) + 3}" text-anchor="end" font-size="9" fill="#059669">${st === 4 ? '230' : '200'}</text>
          ${[0, 2, 5, 7, 10].map(t => `
            <line x1="${sx(t)}" y1="54" x2="${sx(t)}" y2="${gy0}" stroke="var(--border)" stroke-width="1" stroke-dasharray="2 2" />
            <text x="${sx(t)}" y="${gy0 + 14}" text-anchor="middle" font-size="9.1" font-weight="750" fill="var(--fg)">${t}</text>
          `).join('')}
          <text x="${gx0 + gw / 2}" y="${gy0 + 26}" text-anchor="middle" font-size="9.3" font-weight="750" fill="var(--fg)">Thời gian t (phút)</text>

          <text x="${sx(2)}" y="50" text-anchor="middle" font-size="8.9" font-weight="800" fill="#0284c7">↓+ADP</text>
          <text x="${sx(5)}" y="50" text-anchor="middle" font-size="8.9" font-weight="800" fill="#d97706">↓+Oligo</text>
          <text x="${sx(7)}" y="50" text-anchor="middle" font-size="8.9" font-weight="800" fill="#dc2626">↓+DNP</text>

          <polyline fill="none" stroke="#0284c7" stroke-width="2.7" points="${keyPts}" />
          ${[0, 2, 5, 7, 10].map(t => `<circle cx="${sx(t)}" cy="${sy(o2At(t))}" r="3.2" fill="#0284c7" />`).join('')}
          <circle cx="${sx(tCur)}" cy="${sy(curO2)}" r="5" fill="#10b981" stroke="#ffffff" stroke-width="1.6" />

          <rect x="332" y="38" width="174" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="419" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">NHẬT KÝ (×2 mL) &amp; DNP</text>
          <text x="342" y="74" font-size="8.9" fill="var(--fg)">• I (0–2p): 5 × 2 × 2 = <tspan font-weight="800">20 nmol</tspan></text>
          <text x="342" y="92" font-size="8.9" fill="#0284c7">• II (+ADP, 3p): 40×3×2 = <tspan font-weight="800">240</tspan></text>
          <text x="342" y="110" font-size="8.9" fill="#d97706">• III (+Oligo, 2p): 5×2×2 = <tspan font-weight="800">20</tspan></text>
          <text x="342" y="128" font-size="8.9" fill="#dc2626">• IV (+DNP, 3p): ${st >= 3 ? '65×3×2 = <tspan font-weight="800">390</tspan>' : '65 nmol/(mL·p)'}</text>

          ${st === 4 ? `
            <rect x="342" y="146" width="154" height="72" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="419" y="165" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">LƯỢNG O₂ CÒN LẠI (10 PHÚT)</text>
            <text x="419" y="191" text-anchor="middle" font-size="12.8" font-weight="900" fill="#ffffff">900 − 670 = 230</text>
            <text x="419" y="208" text-anchor="middle" font-size="8.9" font-weight="750" fill="#ffffff">Đơn vị: nmol O₂</text>
          ` : `
            <rect x="342" y="144" width="154" height="74" rx="7" fill="var(--card-alt)" stroke="var(--border)" />
            <polygon points="362,162 370,157 378,162 378,172 370,177 362,172" fill="rgba(220,38,38,0.2)" stroke="#dc2626" stroke-width="1.4" />
            <path d="M 384 167 Q 402 157, 420 167 T 456 167" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3 2" />
            <polygon points="459,167 453,164 453,170" fill="#dc2626" />
            <text x="419" y="191" text-anchor="middle" font-size="8.8" font-weight="750" fill="var(--fg)">DNP chở H⁺ tắt qua màng</text>
            <text x="419" y="207" text-anchor="middle" font-size="8.8" font-weight="800" fill="#dc2626">⇒ Tỏa nhiệt 100%, 0 ATP!</text>
          `}

          ${stageBannerSvg(st, [
            'Kéo t qua 4 mốc thêm chất để thấy DNP giải phóng chuỗi hô hấp khỏi khóa Oligomycin!',
            'Nhân mọi tốc độ đặc hiệu nmol/(mL·phút) với thể tích buồng V = 2.0 mL.',
            'Hết phút thứ 7: đã tiêu thụ 20 + 240 + 20 = 280 nmol O₂ (còn 620 nmol).',
            'Giai đoạn IV (+DNP, 7→10p): tiêu thụ vọt lên 65 × 3 × 2.0 = 390 nmol O₂.',
            'Chốt đáp số tại t = 10 phút: 900 − (280 + 390) = 230 nmol O₂!'
          ])}
        `;
        readout.innerHTML = st === 0 && tCur >= 9.9
          ? `🧪 <b>Giai đoạn IV (+2,4-DNP):</b> Chất tháo ghép mang proton xuyên thẳng qua màng lipid làm chuỗi truyền electron chạy tối đa mà không tạo ATP.`
          : `📉 <b>Tại t = ${tCur.toFixed(1)} phút:</b> Lượng oxy hòa tan trong buồng <code>2.0 mL</code> đang ở mức <code>${curO2.toFixed(0)} nmol</code>.`;
      }
    });
  };

  // 401-4: Redox Potential Waterfall & Thermodynamic Efficiency of ETC
  window.VARIANT_STAGE_CAPTIONS['401-4'] = {
    title: 'Thác Thế Oxi Hóa Khử Chuẩn ΔE\'° & Hiệu Suất Bảo Toàn Năng Lượng Hóa Thẩm',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt hành trình của cặp electron dọc từ <code>NADH (−0.320 V)</code> qua các Phức hệ I, III, IV xuống <code>O₂ (+0.816 V)</code>.',
      '👣 <b>Bước 1/4:</b> Tổng độ sụt thế khử chuẩn của toàn chuỗi là <code>ΔE\'° = +0.816 − (−0.320) = +1.136 V</code> (chú ý dấu trừ của <code>−0.320 V</code>!).',
      '🔎 <b>Bước 2/4:</b> Mỗi phân tử <code>NADH</code> truyền <code>n = 2 electron</code> ⇒ <code>|ΔG\'°| = 2 × 96.5 × 1.136 = 219.248 kJ/mol</code>.',
      '⚖️ <b>Bước 3/4:</b> Chuỗi truyền electron thu hoạch năng lượng này để bơm <code>10 mol H⁺</code> tích lũy <code>10 × 20.0 = 200.0 kJ</code>.',
      '🎯 <b>Đáp án (Bước 4/4):</b> Hiệu suất bảo toàn năng lượng hóa thẩm đạt <code>(200.0 / 219.248) × 100%</code> ≈ <b>91.2%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['401-4'] = function (mountEl) {
    let stepIdx = 1; // 0..3 complexes
    const stations = [
      { name: 'NADH (Phức hệ I)', e: -0.320, h: 4 },
      { name: 'Ubiquinone Q (Phức hệ III)', e: +0.045, h: 8 },
      { name: 'Cytochrome c (Phức hệ IV)', e: +0.235, h: 10 },
      { name: '1/2 O₂ → H₂O (Đích cuối)', e: +0.816, h: 10 }
    ];
    createBioLabShell(mountEl, {
      ariaLabel: 'Thác thế khử chuẩn chuỗi truyền electron từ NADH tới O2 và hiệu suất hóa thẩm',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Trạm dừng dòng 2 electron dọc chuỗi hô hấp: <b id="lbl-4014-s">Trạm 2/4</b></span>
          <span style="color:#059669;">n = 2 e⁻ · F = 96.5 kJ/(V·mol)</span>
        </div>
        <input id="sl-4014-s" type="range" class="ctrl-slider" min="0" max="3" step="1" value="1" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 1) stepIdx = 3;
        else if (st === 0 && stepIdx === 3) stepIdx = 1;
        const sl = ctrls.querySelector('#sl-4014-s');
        if (sl) sl.value = String(stepIdx);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4014-s');
        sl.addEventListener('input', () => {
          stepIdx = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const cur = stations[stepIdx];
        const lbl = ctrls.querySelector('#lbl-4014-s');
        if (lbl) lbl.textContent = cur.name;
        const dE = cur.e - (-0.320);
        const dG = 2 * 96.5 * dE;

        svg.innerHTML = `
          ${svgHeader('THẾ KHỬ CHUẨN E\'° CHUỖI HÔ HẤP TI THỂ (I → Q → III → Cyt c → IV)', `2 e⁻ → ${cur.name}`)}
          <rect x="16" y="38" width="276" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="154" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">MÀNG TRONG (I, II, III, IV) &amp; THÁC E'°</text>
          <line x1="28" y1="210" x2="280" y2="210" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3 2" />
          <line x1="28" y1="218" x2="280" y2="218" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3 2" />
          <ellipse cx="56" cy="214" rx="11" ry="6" fill="#0284c7" />
          <ellipse cx="92" cy="214" rx="9" ry="5" fill="#7c3aed" />
          <circle cx="118" cy="214" r="4" fill="#f59e0b" />
          <ellipse cx="148" cy="214" rx="11" ry="6" fill="#0ea5e9" />
          <circle cx="176" cy="210" r="4" fill="#ec4899" />
          <ellipse cx="204" cy="214" rx="11" ry="6" fill="#059669" />
          <polygon points="248,208 255,204 262,208 262,216 255,220 248,216" fill="rgba(220,38,38,0.22)" stroke="#dc2626" stroke-width="1.3" />
          <path d="M 255 200 L 255 224" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="2 2" />

          ${stations.map((s, idx) => {
            const x = 30 + idx * 62;
            const y = 74 + ((s.e + 0.320) / 1.136) * 106;
            const done = idx <= stepIdx;
            return `
              <line x1="${x + 27}" y1="${(y + 22).toFixed(1)}" x2="${x + 27}" y2="206" stroke="#10b981" stroke-width="1.1" stroke-dasharray="2 2" opacity="0.55" />
              <circle cx="${x + 27}" cy="${y.toFixed(1)}" r="3.4" fill="${done ? '#10b981' : '#94a3b8'}" />
              <rect x="${x}" y="${y.toFixed(1)}" width="54" height="21" rx="5" fill="${done ? '#0284c7' : 'var(--card-alt)'}" stroke="${idx === stepIdx ? '#10b981' : 'var(--border)'}" stroke-width="1.8" />
              <text x="${x + 27}" y="${(y + 14).toFixed(1)}" text-anchor="middle" font-size="8.8" font-weight="800" fill="${done ? '#ffffff' : 'var(--muted)'}">${s.e >= 0 ? '+' : ''}${s.e.toFixed(3)}V</text>
            `;
          }).join('')}
          <polyline fill="none" stroke="#10b981" stroke-width="2.2" stroke-dasharray="4 2" points="57,74 119,108 181,126 243,180" />
          <text x="57" y="68" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0284c7">NADH(I)</text>
          <text x="119" y="102" text-anchor="middle" font-size="8.8" font-weight="750" fill="var(--fg)">CoQ(III)</text>
          <text x="181" y="120" text-anchor="middle" font-size="8.8" font-weight="750" fill="var(--fg)">Cyt c(IV)</text>
          <text x="243" y="173" text-anchor="middle" font-size="8.8" font-weight="800" fill="#059669">O₂</text>

          <rect x="302" y="38" width="204" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="404" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">CÂN ĐỐI NHIỆT ĐỘNG HỌC</text>
          <text x="314" y="78" font-size="9.1" fill="#0284c7">• Độ chênh ΔE'°: <tspan font-weight="800">+${dE.toFixed(3)} V</tspan></text>
          <text x="314" y="98" font-size="9.1" fill="#d97706">• |ΔG'°| = 2·F·ΔE'°: <tspan font-weight="800">${dG.toFixed(2)} kJ</tspan></text>
          <text x="314" y="118" font-size="9.1" fill="#059669">• H⁺ tích lũy: <tspan font-weight="800">${cur.h} × 20 = ${cur.h * 20} kJ</tspan></text>

          ${st === 4 ? `
            <rect x="314" y="138" width="180" height="78" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="404" y="158" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">HIỆU SUẤT BẢO TOÀN HÓA THẨM</text>
            <text x="404" y="184" text-anchor="middle" font-size="12.8" font-weight="900" fill="#ffffff">200 / 219.25 ≈ 91.2%</text>
            <text x="404" y="203" text-anchor="middle" font-size="8.9" font-weight="750" fill="#ffffff">(Tỏa nhiệt thuận chiều: 19.25 kJ)</text>
          ` : (st >= 2 ? `
            <rect x="314" y="144" width="180" height="62" rx="7" fill="var(--card-alt)" stroke="#0284c7" />
            <text x="404" y="166" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">|ΔG'°| toàn chuỗi = 219.248 kJ</text>
            <text x="404" y="188" text-anchor="middle" font-size="9.2" fill="var(--fg)">Thế năng 10 H⁺ = 200.0 kJ</text>
          ` : '')}

          ${stageBannerSvg(st, [
            'Kéo trạm dừng electron từ NADH tới O₂ để quan sát từng bậc thu hoạch năng lượng bơm H⁺.',
            'Hiệu thế chuẩn toàn chuỗi: ΔE\'° = +0.816 − (−0.320) = +1.136 V.',
            'Với n = 2 electron mỗi phân tử NADH: |ΔG\'°| = 2 × 96.5 × 1.136 = 219.248 kJ/mol.',
            'Năng lượng lưu vào gradien 10 mol H⁺ là 10 × 20.0 = 200.0 kJ.',
            'Chốt đáp số: Hiệu suất η = (200.0 / 219.248) × 100% ≈ 91.2%!'
          ])}
        `;
        readout.innerHTML = `⚡ <b>Trạm ${stepIdx + 1}/4 (${cur.name}):</b> Từ <code>NADH</code> tới trạm này, <code>ΔE'° = +${dE.toFixed(3)} V</code> giải phóng <code>${dG.toFixed(1)} kJ/mol</code>.`;
      }
    });
  };

  // ==========================================================================
  // CHUYÊN ĐỀ 402: KHUẾCH ĐẠI PCR, BẢN ĐỒ ENZYME GIỚI HẠN & ĐIỆN DI GEL
  // ==========================================================================
  window.VIZ_STAGE_CAPTIONS_EXT['bio_402_pcrgel'] = [
    '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt chu kỳ nhiệt <code>n (1..10)</code> để thấy vì sao ở chu kỳ 1 và 2 chưa có phân tử mạch đôi nào dài đúng <code>600 bp</code>!',
    '👣 <b>Bước 1/4:</b> Đến chu kỳ <code>n = 3</code> mới xuất hiện <code>2³ − 2(3) = 2</code> phân tử mạch đôi <code>600 bp</code> đầu tiên trên mỗi bản khuôn hệ gen dài.',
    '🔎 <b>Bước 2/4:</b> Với mỗi bản khuôn dài sau <code>n</code> chu kỳ, luôn có cố định <code>2n</code> phân tử mạch đôi còn mang đuôi dài vượt quá vị trí gắn mồi!',
    '⚖️ <b>Bước 3/4:</b> Tại <code>n = 10</code>: mỗi bản khuôn tạo ra <code>2¹⁰ − 2(10) = 1024 − 20 = 1004</code> phân tử đúng kích thước <code>600 bp</code>.',
    '🎯 <b>Đáp án (Bước 4/4):</b> Nhân với <code>N₀ = 5</code> phân tử khuôn hệ gen ban đầu: <code>5 × 1004</code> = <b>5020 phân tử</b>!'
  ];

  window.VIZ_REGISTRY['bio_402_pcrgel'] = function (mountEl) {
    let cyc = 3;
    createBioLabShell(mountEl, {
      ariaLabel: 'Mô hình khuếch đại chuỗi PCR từ 5 phân tử ADN hệ gen dài qua các chu kỳ nhiệt',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Số chu kỳ nhiệt PCR <code>n</code>: <b id="lbl-402-n">Chu kỳ 3</b></span>
          <span style="color:#0284c7;">Khởi đầu: N₀ = 5 phân tử ADN hệ gen dài</span>
        </div>
        <input id="sl-402-n" type="range" class="ctrl-slider" min="1" max="10" step="1" value="3" />
      `,
      onStageChange(st, ctrls) {
        if (st === 1) cyc = 3;
        else if (st === 2) cyc = 5;
        else if (st >= 3) cyc = 10;
        else if (st === 0 && cyc === 10) cyc = 3;
        const sl = ctrls.querySelector('#sl-402-n');
        if (sl) sl.value = String(cyc);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-402-n');
        sl.addEventListener('input', () => {
          cyc = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-402-n');
        if (lbl) lbl.textContent = `Chu kỳ n = ${cyc}`;
        const totPer1 = Math.pow(2, cyc);
        const longTailPer1 = 2 * cyc;
        const exactPer1 = totPer1 - longTailPer1;
        const exact5 = 5 * exactPer1;

        svg.innerHTML = `
          ${svgHeader('ĐỘNG HỌC KHUẾCH ĐẠI PCR TỪ KHUÔN HỆ GEN DÀI: N₀ × (2ⁿ − 2n)', `Chu kỳ n = ${cyc}`)}
          <rect x="16" y="38" width="268" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="150" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">BA LOẠI PHÂN TỬ MẠCH ĐÔI &amp; CHU KỲ NHIỆT</text>

          <text x="26" y="73" font-size="8.9" font-weight="750" fill="#dc2626">1) Khuôn gốc + Mạch dài 1 đầu (= 2/khuôn):</text>
          <line x1="28" y1="81" x2="270" y2="81" stroke="#dc2626" stroke-width="2.6" />
          <line x1="76" y1="88" x2="270" y2="88" stroke="#d97706" stroke-width="2.6" />
          ${[90, 120, 150, 180, 210, 240].map(x => `<line x1="${x}" y1="81" x2="${x}" y2="88" stroke="var(--muted)" stroke-width="1" />`).join('')}
          <polygon points="76,88 86,88 82,93" fill="#0284c7" />

          <text x="26" y="109" font-size="8.9" font-weight="750" fill="#d97706">2) Mạch dài 1 đầu + Mạch 600 nu (= 2(n−1)/khuôn):</text>
          <line x1="76" y1="117" x2="256" y2="117" stroke="#d97706" stroke-width="2.6" />
          <line x1="76" y1="124" x2="196" y2="124" stroke="#059669" stroke-width="2.6" />
          ${[90, 120, 150, 180].map(x => `<line x1="${x}" y1="117" x2="${x}" y2="124" stroke="var(--muted)" stroke-width="1" />`).join('')}
          <polygon points="196,124 186,124 190,129" fill="#059669" />

          <text x="26" y="147" font-size="8.9" font-weight="800" fill="#059669">3) Phân tử đích ĐÚNG 600 bp (= 2ⁿ − 2n / khuôn):</text>
          <rect x="76" y="155" width="120" height="14" rx="3" fill="rgba(16,185,129,0.22)" stroke="#059669" stroke-width="2" />
          <text x="136" y="165.5" text-anchor="middle" font-size="8.9" font-weight="850" fill="#059669">Đúng 600 bp (2 mồi)</text>
          <line x1="76" y1="152" x2="76" y2="192" stroke="var(--muted)" stroke-dasharray="2 2" />
          <line x1="196" y1="152" x2="196" y2="192" stroke="var(--muted)" stroke-dasharray="2 2" />

          <polyline fill="none" stroke="#0284c7" stroke-width="1.6" points="34,218 52,198 76,198 92,216 116,216 130,206 164,206" />
          <circle cx="64" cy="198" r="2.6" fill="#dc2626" /><circle cx="104" cy="216" r="2.6" fill="#0284c7" /><circle cx="147" cy="206" r="2.6" fill="#059669" />
          <text x="224" y="213" text-anchor="middle" font-size="8.6" font-weight="750" fill="var(--muted)">95° → 58° → 72 °C</text>

          <rect x="294" y="38" width="212" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="400" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">THỐNG KÊ TẠI CHU KỲ n = ${cyc}</text>
          <text x="306" y="78" font-size="9.1" fill="var(--fg)">• Trên 1 khuôn: <tspan font-weight="800">2ⁿ = ${totPer1}</tspan> mạch đôi</text>
          <text x="306" y="98" font-size="9.1" fill="#dc2626">• Dư đuôi dài: <tspan font-weight="800">2 × ${cyc} = ${longTailPer1}</tspan> phân tử</text>
          <text x="306" y="118" font-size="9.2" font-weight="800" fill="#0284c7">• Đúng 600 bp / 1 khuôn: <tspan font-weight="800">${exactPer1}</tspan></text>

          ${st === 4 ? `
            <rect x="306" y="138" width="188" height="78" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="400" y="158" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">TỔNG CỘNG TỪ N₀ = 5 BẢN KHUÔN</text>
            <text x="400" y="185" text-anchor="middle" font-size="13.2" font-weight="900" fill="#ffffff">5 × 1004 = 5020</text>
            <text x="400" y="203" text-anchor="middle" font-size="9" font-weight="750" fill="#ffffff">phân tử ADN mạch đôi 600 bp</text>
          ` : `
            <rect x="306" y="142" width="188" height="66" rx="7" fill="var(--card-alt)" stroke="var(--border)" />
            <text x="400" y="166" text-anchor="middle" font-size="9.2" fill="var(--fg)">Với N₀ = 5 bản khuôn ban đầu:</text>
            <text x="400" y="189" text-anchor="middle" font-size="10.2" font-weight="850" fill="#059669">${st === 0 && cyc === 10 ? '5 × (2¹⁰ − 20) phân tử' : `5 × ${exactPer1} = ${exact5} phân tử`}</text>
          `}

          ${stageBannerSvg(st, [
            'Kéo chu kỳ n từ 1 lên 10: thử kiểm tra tại n = 1 và n = 2 có đúng bằng 0 phân tử 600 bp!',
            'Tại n = 3: lần đầu tiên hai mạch ngắn 600 nu bắt cặp khít tạo 2³ − 6 = 2 phân tử/khuôn.',
            'Công thức bất biến cho 1 khuôn sợi dài: Tổng 2ⁿ trừ đi 2n phân tử mang mạch dài.',
            'Tại n = 10: mỗi khuôn hệ gen tạo ra 1024 − 20 = 1004 phân tử mạch đôi 600 bp.',
            'Chốt đáp số cho N₀ = 5 bản khuôn: 5 × 1004 = 5020 phân tử!'
          ])}
        `;
        readout.innerHTML = st === 0 && cyc === 10
          ? `🧬 <b>Chu kỳ n = 10:</b> Hãy lấy tổng số phân tử mạch đôi <code>2¹⁰</code> trừ đi <code>2n</code> phân tử mang đuôi dài trên mỗi khuôn rồi nhân với <code>N₀ = 5</code>.`
          : `📊 <b>Chu kỳ n = ${cyc}:</b> Mỗi bản khuôn cho <code>${exactPer1}</code> đoạn đích 600 bp ⇒ Từ <code>5</code> bản khuôn thu được <code>${exact5}</code> phân tử.`;
      }
    });
  };

  // 402-2: Circular Plasmid Restriction Mapping + Multi-Lane Agarose Gel
  window.VARIANT_STAGE_CAPTIONS['402-2'] = {
    title: 'Bản Đồ Cắt Ba Enzyme Giới Hạn Trên Plasmid Vòng 12.0 kb & Bản Điện Di Gel Agarose 5 Làn',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt soi từng làn điện di Gel Agarose (<code>Làn 1..5</code>) để đối chiếu kích thước các vạch băng ADN!',
      '👣 <b>Bước 1/4:</b> Ghép Làn 3 (<code>4.5; 3.5; 2.2; 1.8</code>) khớp với Làn 1 (<code>8.0 = 4.5+3.5; 4.0 = 2.2+1.8</code>) và Làn 2 (<code>6.3 = 4.5+1.8; 5.7 = 3.5+2.2</code>).',
      '🔎 <b>Bước 2/4:</b> Dựng khung vòng tròn <code>12.0 kb</code>: <code>E₁ —(1.8)— B₁ —(2.2)— E₂ —(3.5)— B₂ —(4.5)— E₁</code>.',
      '⚖️ <b>Bước 3/4:</b> Từ Làn 4 (<code>6.8; 4.0; 1.2</code>) và việc cung <code>6.3 kb</code> không bị cắt, điểm <code>HindIII (H)</code> nằm trên đoạn <code>E₂–B₂ (3.5 kb)</code> cách <code>E₂</code> <code>1.2 kb</code>!',
      '🎯 <b>Đáp án (Bước 4/4):</b> Khoảng cách ngắn nhất từ <code>HindIII</code> tới điểm <code>BamHI</code> gần nhất (<code>B₂</code>) là <code>3.5 − 1.2</code> = <b>2.3 kb</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['402-2'] = function (mountEl) {
    let laneSel = 1; // 1..5
    const lanes = [
      { name: 'Làn 1: EcoRI', bands: [8.0, 4.0], col: '#0284c7' },
      { name: 'Làn 2: BamHI', bands: [6.3, 5.7], col: '#059669' },
      { name: 'Làn 3: Eco + Bam', bands: [4.5, 3.5, 2.2, 1.8], col: '#d97706' },
      { name: 'Làn 4: Eco + Hind', bands: [6.8, 4.0, 1.2], col: '#7c3aed' },
      { name: 'Làn 5: Bam + Hind', bands: [6.3], col: '#dc2626' } // only show known intact 6.3 before stage 4!
    ];
    createBioLabShell(mountEl, {
      ariaLabel: 'Bản đồ cắt enzyme giới hạn trên plasmid vòng 12.0 kb và bản điện di gel agarose 5 làn',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Quét làn điện di Gel Agarose: <b id="lbl-4022-l">Làn 1: EcoRI</b></span>
          <span style="color:#0284c7;">Plasmid vòng khép kín 12.0 kb</span>
        </div>
        <input id="sl-4022-l" type="range" class="ctrl-slider" min="1" max="5" step="1" value="1" />
      `,
      onStageChange(st, ctrls) {
        if (st === 1) laneSel = 3;
        else if (st === 3) laneSel = 4;
        else if (st === 4) laneSel = 5;
        const sl = ctrls.querySelector('#sl-4022-l');
        if (sl) sl.value = String(laneSel);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4022-l');
        sl.addEventListener('input', () => {
          laneSel = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-4022-l');
        if (lbl) lbl.textContent = lanes[laneSel - 1].name;
        // Gel migration y position (~log scale for 1.0..9.0 kb)
        const bandY = (kb) => 83 + (1 - Math.log10(kb) / Math.log10(9.2)) * 131;

        const lane5Bands = st === 4 ? [6.3, 3.4, 2.3] : [6.3];

        svg.innerHTML = `
          ${svgHeader('ĐIỆN DI GEL AGAROSE & BẢN ĐỒ VÒNG PLASMID 12.0 kb', lanes[laneSel - 1].name)}
          <rect x="16" y="38" width="256" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="144" y="52" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">BẢN GEL AGAROSE (Cực − → Cực +)</text>
          ${lanes.map((ln, idx) => {
            const lx = 30 + idx * 46;
            const isSel = (idx + 1) === laneSel;
            const bList = idx === 4 ? lane5Bands : ln.bands;
            return `
              <text x="${lx + 18}" y="66" text-anchor="middle" font-size="8.8" font-weight="800" fill="${ln.col}">L${idx + 1}</text>
              <rect x="${lx}" y="70" width="36" height="154" rx="4" fill="var(--card-alt)" stroke="${isSel ? ln.col : 'var(--border)'}" stroke-width="${isSel ? '1.8' : '1'}" />
              ${bList.map((kb, bi) => {
                const by = bandY(kb);
                const prevBy = bi > 0 ? bandY(bList[bi - 1]) : -999;
                const lblY = (by - prevBy < 12) ? (by + 12.2) : (by - 2.6);
                return `
                  <rect x="${lx + 4}" y="${by.toFixed(1)}" width="28" height="3.6" rx="1.5" fill="${ln.col}" />
                  <text x="${lx + 18}" y="${lblY.toFixed(1)}" text-anchor="middle" font-size="8.8" font-weight="750" fill="var(--fg)">${kb.toFixed(1)}</text>
                `;
              }).join('')}
              ${(idx === 4 && st < 4) ? `<text x="${lx + 18}" y="162" text-anchor="middle" font-size="8.9" font-weight="800" fill="#dc2626">? + ?</text>` : ''}
            `;
          }).join('')}

          <rect x="282" y="38" width="224" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="394" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">BẢN ĐỒ PLASMID VÒNG (12.0 kb)</text>
          <circle cx="394" cy="134" r="56" fill="none" stroke="#0284c7" stroke-width="5" />
          <circle cx="394" cy="134" r="46" fill="none" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3" />
          ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(k => {
            const a = (k / 12) * Math.PI * 2 - Math.PI / 2;
            return `<line x1="${(394 + 51 * Math.cos(a)).toFixed(1)}" y1="${(134 + 51 * Math.sin(a)).toFixed(1)}" x2="${(394 + 56 * Math.cos(a)).toFixed(1)}" y2="${(134 + 56 * Math.sin(a)).toFixed(1)}" stroke="var(--muted)" stroke-width="1.2" />`;
          }).join('')}
          <path d="M 352 97 A 56 56 0 0 1 382 79" fill="none" stroke="#d97706" stroke-width="5" opacity="0.7" />
          <circle cx="394" cy="78" r="5.5" fill="#0284c7" /><text x="394" y="70" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">E₁</text>
          ${st >= 2 ? `
            <circle cx="439" cy="101" r="5.5" fill="#059669" /><text x="457" y="102" font-size="9" font-weight="800" fill="#059669">B₁</text>
            <circle cx="442" cy="162" r="5.5" fill="#0284c7" /><text x="460" y="167" font-size="9" font-weight="800" fill="#0284c7">E₂</text>
            <circle cx="354" cy="174" r="5.5" fill="#059669" /><text x="334" y="182" font-size="9" font-weight="800" fill="#059669">B₂</text>
            <text x="424" y="84" font-size="8.8" fill="var(--fg)">1.8</text>
            <text x="458" y="135" font-size="8.8" fill="var(--fg)">2.2</text>
            <text x="328" y="122" font-size="8.8" fill="var(--fg)">4.5</text>
          ` : `<text x="394" y="137" text-anchor="middle" font-size="9.2" fill="var(--muted)">12.0 kb</text>`}

          ${st >= 3 ? `
            <circle cx="416" cy="185" r="6" fill="#dc2626" stroke="#ffffff" stroke-width="1.4" />
            <text x="425" y="201" font-size="9.2" font-weight="900" fill="#dc2626">H (1.2 từ E₂)</text>
          ` : ''}

          ${st === 4 ? `
            <rect x="338" y="114" width="112" height="38" rx="7" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="394" y="129" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">NGẮN NHẤT H–B₂</text>
            <text x="394" y="144" text-anchor="middle" font-size="11.2" font-weight="900" fill="#ffffff">2.3 kb</text>
          ` : ''}

          ${stageBannerSvg(st, [
            'Kéo thanh trượt Làn 1..5 để đọc kích thước các băng cắt đơn và cắt kép trên gel.',
            'Phân rã Làn 1 (8.0 = 4.5+3.5; 4.0 = 2.2+1.8) và Làn 2 (6.3 = 4.5+1.8; 5.7 = 3.5+2.2).',
            'Khóa trật tự vòng tròn: E₁ —(1.8)— B₁ —(2.2)— E₂ —(3.5)— B₂ —(4.5)— E₁.',
            'Cung 6.3 kb không chứa H ⇒ H nằm trên đoạn E₂–B₂ (3.5 kb), cách E₂ 1.2 kb.',
            'Chốt đáp số: Khoảng cách ngắn nhất HindIII – BamHI là 3.5 − 1.2 = 2.3 kb!'
          ])}
        `;
        const bDesc = laneSel === 5 && st < 4 ? '6.3 kb giữ nguyên + hai băng cắt từ 5.7 kb' : lanes[laneSel - 1].bands.join(' kb, ') + ' kb';
        readout.innerHTML = `🧪 <b>Đang soi ${lanes[laneSel - 1].name}:</b> Các vạch băng ghi nhận: <code>${bDesc}</code>.`;
      }
    });
  };

  // 402-3: RT-qPCR Standard Curve Ct & Real Efficiency E < 100%
  window.VARIANT_STAGE_CAPTIONS['402-3'] = {
    title: 'Đường Chuẩn Định Lượng RT-qPCR (Chu Kỳ Ngưỡng Ct Theo Tải Lượng Bản Sao Virus)',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo con trỏ chu kỳ ngưỡng <code>Ct (16.0..23.0)</code> trên đường chuẩn qPCR nối giữa Mẫu chuẩn A (<code>Ct = 16.0</code>) và Mẫu chuẩn B (<code>Ct = 22.6</code>).',
      '👣 <b>Bước 1/4:</b> Tỉ số tải lượng hai mẫu chuẩn là <code>6.4×10⁶ / 1.0×10⁵ = 64 = 2⁶</code> ứng với độ trễ <code>ΔCt = 22.6 − 16.0 = 6.6 chu kỳ</code>.',
      '🔎 <b>Bước 2/4:</b> Suy ra quy luật thực tế của đĩa: cứ trễ thêm <code>1.1 chu kỳ</code> thì tải lượng ban đầu giảm đi một nửa (<code>(1 + E)¹·¹ = 2</code>, hiệu suất <code>E ≈ 87.8%</code>).',
      '⚖️ <b>Bước 3/4:</b> Mẫu bệnh phẩm X có <code>Ct(X) = 20.4</code>, trễ hơn Mẫu chuẩn A đúng <code>20.4 − 16.0 = 4.4 = 4 × 1.1 chu kỳ</code>!',
      '🎯 <b>Đáp án (Bước 4/4):</b> Tải lượng ban đầu của mẫu X nhỏ hơn mẫu A <code>2⁴ = 16</code> lần: <code>6400 / 16</code> = <b>400 nghìn bản sao</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['402-3'] = function (mountEl) {
    let ctCur = 18.2;
    createBioLabShell(mountEl, {
      ariaLabel: 'Đường chuẩn định lượng RT-qPCR giữa chu kỳ ngưỡng Ct và log tải lượng virus',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Con trỏ chu kỳ ngưỡng <code>Ct</code>: <b id="lbl-4023-c">18.2</b></span>
          <span style="color:#0284c7;">Chuẩn A: Ct=16.0 (6400k) · Chuẩn B: Ct=22.6 (100k)</span>
        </div>
        <input id="sl-4023-c" type="range" class="ctrl-slider" min="16.0" max="22.6" step="0.2" value="18.2" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 3) ctCur = 20.4;
        else if (st === 0 && Math.abs(ctCur - 20.4) < 0.05) ctCur = 18.2;
        const sl = ctrls.querySelector('#sl-4023-c');
        if (sl) sl.value = String(ctCur);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4023-c');
        sl.addEventListener('input', () => {
          ctCur = parseFloat(sl.value);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-4023-c');
        if (lbl) lbl.textContent = 'Ct = ' + ctCur.toFixed(1);
        const copiesK = 6400 / Math.pow(2, (ctCur - 16.0) / 1.1);
        const gx0 = 60, gy0 = 212, gw = 248, gh = 152;
        // x: Ct from 15.0 to 23.6, y: log2(copiesK / 100) from 0 to 6.5
        const sx = (ct) => gx0 + ((ct - 15.0) / 8.6) * gw;
        const sy = (kVal) => gy0 - (Math.log2(kVal / 50) / 7.5) * gh;

        svg.innerHTML = `
          ${svgHeader('ĐƯỜNG CHUẨN ĐỊNH LƯỢNG RT-qPCR (HIỆU SUẤT E ≈ 87.8%)', `Ct = ${ctCur.toFixed(1)}`)}
          <line x1="${gx0}" y1="${gy0}" x2="${gx0 + gw + 8}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy0 - gh - 8}" stroke="var(--fg)" stroke-width="1.4" />
          ${[100, 400, 800, 6400].map(v => `<line x1="${gx0 - 4}" y1="${sy(v)}" x2="${gx0}" y2="${sy(v)}" stroke="var(--fg)" stroke-width="1.1" />`).join('')}
          ${[16.0, 18.2, 20.4, 22.6].map(c => `<line x1="${sx(c)}" y1="${gy0}" x2="${sx(c)}" y2="${gy0 + 4}" stroke="var(--fg)" stroke-width="1.1" /><text x="${sx(c)}" y="${gy0 + 14}" text-anchor="middle" font-size="8.9" fill="var(--fg)">${c.toFixed(1)}</text>`).join('')}
          <text x="${gx0 - 6}" y="${sy(6400) + 3}" text-anchor="end" font-size="8.9" font-weight="800" fill="#0284c7">6400k</text>
          <text x="${gx0 - 6}" y="${sy(800) + 3}" text-anchor="end" font-size="8.9" fill="var(--muted)">800k</text>
          <text x="${gx0 - 6}" y="${sy(100) + 3}" text-anchor="end" font-size="8.9" font-weight="800" fill="#7c3aed">100k</text>
          <text x="${gx0 + gw / 2}" y="${gy0 + 26}" text-anchor="middle" font-size="9.2" font-weight="750" fill="var(--fg)">Chu kỳ ngưỡng Ct</text>

          <line x1="${gx0}" y1="${sy(copiesK)}" x2="${sx(ctCur)}" y2="${sy(copiesK)}" stroke="#10b981" stroke-width="1.1" stroke-dasharray="3 2" />
          <line x1="${sx(16.0)}" y1="${sy(6400)}" x2="${sx(22.6)}" y2="${sy(100)}" stroke="#0284c7" stroke-width="2.6" />
          <circle cx="${sx(16.0)}" cy="${sy(6400)}" r="4.8" fill="#0284c7" stroke="#ffffff" stroke-width="1.5" />
          <text x="${sx(16.0) + 7}" y="${sy(6400) + 4}" font-size="9.1" font-weight="800" fill="#0284c7">Chuẩn A</text>
          <circle cx="${sx(22.6)}" cy="${sy(100)}" r="4.8" fill="#7c3aed" stroke="#ffffff" stroke-width="1.5" />
          <text x="${sx(22.6) - 8}" y="${sy(100) - 8}" text-anchor="end" font-size="9.1" font-weight="800" fill="#7c3aed">Chuẩn B</text>

          <line x1="${sx(ctCur)}" y1="${gy0}" x2="${sx(ctCur)}" y2="${sy(copiesK)}" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3 2" />
          <circle cx="${sx(ctCur)}" cy="${sy(copiesK)}" r="5.2" fill="#10b981" stroke="#ffffff" stroke-width="1.6" />

          <rect x="322" y="38" width="184" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="414" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">NỘI SUY LOGARIT qPCR</text>
          <text x="334" y="78" font-size="9.1" fill="var(--fg)">• N₀(A)/N₀(B) = <tspan font-weight="800">64 = 2⁶</tspan></text>
          <text x="334" y="98" font-size="9.1" fill="var(--fg)">• ΔCt(A→B) = <tspan font-weight="800">6.6 chu kỳ</tspan></text>
          ${st >= 2 ? `<text x="334" y="118" font-size="9.1" font-weight="800" fill="#0284c7">• Mỗi +1.1 chu kỳ ⇒ giảm 2 lần!</text>` : ''}
          ${st >= 3 ? `<text x="334" y="138" font-size="9.1" font-weight="800" fill="#d97706">• Ct(X) − Ct(A) = 4.4 = 4 × 1.1</text>` : ''}

          ${st === 4 ? `
            <rect x="332" y="150" width="164" height="68" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="414" y="169" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">TẢI LƯỢNG MẪU BỆNH PHẨM X</text>
            <text x="414" y="194" text-anchor="middle" font-size="12.6" font-weight="900" fill="#ffffff">400 nghìn bản sao</text>
            <text x="414" y="210" text-anchor="middle" font-size="8.9" font-weight="750" fill="#ffffff">(6400k ÷ 2⁴ = 400k)</text>
          ` : ''}

          ${stageBannerSvg(st, [
            'Kéo Ct dọc đường chuẩn: Ct càng lớn nghĩa là mẫu ban đầu càng ít bản sao cADN!',
            'Từ hai mẫu đối chứng: pha loãng 64 = 2⁶ lần làm Ct tăng thêm 22.6 − 16.0 = 6.6 chu kỳ.',
            'Suy ra (1 + E)¹·¹ = 2 (hiệu suất thực tế E ≈ 87.8%, không được lấy 2⁴·⁴!).',
            'Mẫu X (Ct = 20.4) cách Mẫu A đúng 4.4 = 4 × 1.1 chu kỳ ⇒ ít hơn A đúng 2⁴ = 16 lần.',
            'Chốt đáp số: N₀(X) = 6400 / 16 = 400 nghìn bản sao!'
          ])}
        `;
        readout.innerHTML = st === 0 && Math.abs(ctCur - 20.4) < 0.05
          ? `🧪 <b>Đang đặt con trỏ tại Ct(X) = 20.4:</b> Hãy tính tỉ số khoảng cách <code>(20.4 − 16.0) / (22.6 − 16.0)</code> để nội suy tải lượng!`
          : `📊 <b>Nội suy trên đường chuẩn tại Ct = ${ctCur.toFixed(1)}:</b> Tải lượng tương ứng <code>${copiesK.toFixed(0)} nghìn bản sao</code>.`;
      }
    });
  };

  // 402-4: Pooled PCR-RFLP SYBR Green Fluorescence Densitometry
  window.VARIANT_STAGE_CAPTIONS['402-4'] = {
    title: 'Quét Mật Độ Huỳnh Quang SYBR Green Trên Gel PCR–RFLP Mẫu Gộp 50 Trẻ Sơ Sinh',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt số trẻ dị hợp <code>Aa (k)</code> trong mẫu gộp <code>50</code> trẻ (<code>100</code> alen) để quan sát cường độ sáng 4 băng (<code>500, 400, 320, 180 bp</code>).',
      '👣 <b>Bước 1/4:</b> Cả alen <code>A (400+320+180)</code> lẫn alen <code>a (500+400)</code> đều tạo ra đoạn <code>400 bp</code> ⇒ Băng <code>400 bp</code> chứa đủ <code>100</code> đoạn!',
      '🔎 <b>Bước 2/4:</b> Chỉ có <code>k</code> alen đột biến <code>a</code> (từ <code>k</code> trẻ <code>Aa</code>) tạo ra đoạn <code>500 bp</code>.',
      '⚖️ <b>Bước 3/4:</b> Nguyên lý vật lý SYBR Green: độ sáng tỉ lệ với <b>số đoạn × chiều dài bp</b> ⇒ <code>I(500)/I(400) = (500 × k) / (400 × 100) = k / 80</code>!',
      '🎯 <b>Đáp án (Bước 4/4):</b> Từ <code>k / 80 = 15% = 0.15</code> suy ra mẫu gộp có đúng <b>12 trẻ</b> mang kiểu gen dị hợp <code>Aa</code>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['402-4'] = function (mountEl) {
    let kCar = 20;
    createBioLabShell(mountEl, {
      ariaLabel: 'Mô hình điện di PCR-RFLP và quét mật độ huỳnh quang SYBR Green mẫu gộp 50 trẻ sơ sinh',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Số trẻ dị hợp <code>Aa</code> giả định trong 50 trẻ (<code>k</code>): <b id="lbl-4024-k">20 trẻ</b></span>
          <span style="color:#059669;">Tổng 100 bản sao alen (không có aa)</span>
        </div>
        <input id="sl-4024-k" type="range" class="ctrl-slider" min="0" max="32" step="2" value="20" />
      `,
      onStageChange(st, ctrls) {
        if (st === 4) kCar = 12;
        else if (st === 0 && kCar === 12) kCar = 20;
        const sl = ctrls.querySelector('#sl-4024-k');
        if (sl) sl.value = String(kCar);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4024-k');
        sl.addEventListener('input', () => {
          kCar = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-4024-k');
        if (lbl) lbl.textContent = kCar + ' trẻ Aa';
        const i500 = kCar * 500;
        const i400 = 100 * 400; // 40000
        const i320 = (100 - kCar) * 320;
        const i180 = (100 - kCar) * 180;
        const ratioPct = (i500 / i400) * 100;

        const bands = [
          { bp: 500, y: 74, mass: i500, col: '#dc2626', note: `${kCar} × 500 bp` },
          { bp: 400, y: 108, mass: i400, col: '#0284c7', note: `100 × 400 bp` },
          { bp: 320, y: 144, mass: i320, col: '#059669', note: `${100 - kCar} × 320 bp` },
          { bp: 180, y: 188, mass: i180, col: '#7c3aed', note: `${100 - kCar} × 180 bp` }
        ];

        // Build continuous photodiode densitometer scan waveform across y = 64..210
        let densPts = [];
        for (let yy = 64; yy <= 210; yy += 3) {
          let sig = 0;
          for (const b of bands) {
            const dy = (yy - (b.y + 3)) / 6.2;
            sig += (b.mass / 40000) * Math.exp(-dy * dy);
          }
          densPts.push(`${(136 + sig * 104).toFixed(1)},${yy}`);
        }

        svg.innerHTML = `
          ${svgHeader('QUÉT MẬT ĐỘ HUỲNH QUANG SYBR GREEN TRÊN GEL PCR–RFLP', `I(500)/I(400) = ${ratioPct.toFixed(1)}%`)}
          <rect x="16" y="38" width="248" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="140" y="54" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">GEL UV &amp; ĐƯỜNG QUÉT DENSITOMETER</text>
          <rect x="26" y="62" width="56" height="154" rx="5" fill="#0f172a" stroke="var(--border-bright)" />
          <line x1="54" y1="66" x2="54" y2="210" stroke="#334155" stroke-width="1" stroke-dasharray="2 3" />
          <line x1="136" y1="62" x2="136" y2="214" stroke="var(--muted)" stroke-width="1.2" />
          <line x1="136" y1="214" x2="250" y2="214" stroke="var(--muted)" stroke-width="1.2" />
          <polyline fill="rgba(2,132,199,0.12)" stroke="#0284c7" stroke-width="2" points="${densPts.join(' ')}" />
          ${bands.map(b => {
            const op = Math.max(0.18, Math.min(1, b.mass / 40000));
            const pxPeak = 136 + (b.mass / 40000) * 104;
            return `
              <rect x="32" y="${b.y}" width="44" height="6" rx="2" fill="#10b981" opacity="${op.toFixed(2)}" />
              <text x="87" y="${b.y + 6}" font-size="8.8" font-weight="800" fill="${b.col}">${b.bp}bp</text>
              <line x1="136" y1="${b.y + 3}" x2="${pxPeak.toFixed(1)}" y2="${b.y + 3}" stroke="${b.col}" stroke-width="1.4" stroke-dasharray="2 2" />
              <circle cx="${pxPeak.toFixed(1)}" cy="${b.y + 3}" r="3.5" fill="${b.col}" />
            `;
          }).join('')}

          <rect x="274" y="38" width="232" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="390" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">BẢN ĐỒ CẮT RFLP (900 bp) &amp; TỈ SỐ</text>
          <line x1="288" y1="68" x2="466" y2="68" stroke="#059669" stroke-width="2.6" />
          <line x1="367" y1="63" x2="367" y2="73" stroke="#dc2626" stroke-width="1.6" />
          <line x1="430" y1="63" x2="430" y2="73" stroke="#dc2626" stroke-width="1.6" />
          <text x="474" y="71" font-size="8.6" font-weight="800" fill="#059669">Alen A</text>

          <line x1="288" y1="81" x2="466" y2="81" stroke="#dc2626" stroke-width="2.6" />
          <line x1="367" y1="76" x2="367" y2="86" stroke="#dc2626" stroke-width="1.6" />
          <text x="474" y="84" font-size="8.6" font-weight="800" fill="#dc2626">Alen a</text>

          <text x="286" y="101" font-size="8.9" fill="#0284c7">• Băng chuẩn 400 bp: <tspan font-weight="800">100 × 400 = 40 000</tspan></text>
          <text x="286" y="117" font-size="8.9" fill="#dc2626">• Băng bệnh 500 bp: <tspan font-weight="800">k × 500 = ${i500}</tspan></text>
          <text x="286" y="133" font-size="9.0" font-weight="800" fill="var(--fg)">• Tỉ số sáng hiện tại: <tspan font-weight="800">${ratioPct.toFixed(2)}%</tspan></text>
          ${st >= 3 ? `<text x="286" y="148" font-size="8.9" font-weight="800" fill="#d97706">• 500k / 40 000 = k / 80 = 0.15</text>` : ''}

          ${st === 4 ? `
            <rect x="286" y="155" width="208" height="65" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="390" y="172" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">SỐ TRẺ DỊ HỢP Aa TRONG 50 TRẺ</text>
            <text x="390" y="196" text-anchor="middle" font-size="13.0" font-weight="900" fill="#ffffff">k = 80 × 0.15 = 12 trẻ</text>
            <text x="390" y="212" text-anchor="middle" font-size="8.8" font-weight="750" fill="#ffffff">(Tránh bẫy quên hệ số 500/400 ra 15!)</text>
          ` : ''}

          ${stageBannerSvg(st, [
            'Kéo số trẻ Aa (k) tới khi tỉ số sáng I(500)/I(400) chạm đúng mốc 15.0% của đề bài.',
            'Mọi alen (cả A lẫn a, đủ 100 alen) đều cắt ra 1 mảnh 400 bp ⇒ 40 000 bp tại băng 400.',
            'Chỉ có k alen đột biến a (từ k trẻ Aa) tạo mảnh 500 bp ⇒ 500 × k bp tại băng 500.',
            'SYBR Green chèn dọc chiều dài ADN nên I(500)/I(400) = 500k / 40 000 = k / 80.',
            'Chốt đáp số: k = 80 × 0.15 = 12 trẻ sơ sinh mang kiểu gen Aa!'
          ])}
        `;
        readout.innerHTML = `💡 <b>Nguyên lý nhuộm huỳnh quang ADN:</b> Ở <code>k = ${kCar}</code> trẻ <code>Aa</code>, tỉ số số phân tử là <code>${kCar}%</code> nhưng tỉ số cường độ sáng <code>I(500)/I(400)</code> là <code>${ratioPct.toFixed(2)}%</code> (nhân trọng số dài <code>500/400 = 1.25</code>).`;
      }
    });
  };

  // ==========================================================================
  // CHUYÊN ĐỀ 403: CÂN BẰNG HARDY–WEINBERG ĐA ALEN / GEN TRÊN X & CHỌN LỌC
  // ==========================================================================
  window.VIZ_STAGE_CAPTIONS_EXT['bio_403_hardy'] = [
    '🖼️ <b>Hình gốc (Bước 0/4):</b> Hình vuông Punnett diện tích đơn vị <code>(p + q + r)² = 1</code> cho hệ nhóm máu <code>ABO</code>. Kéo thanh trượt <code>p(Iᴬ)</code> khi giữ cố định <code>r(Iᴼ) = 0.50</code>.',
    '👣 <b>Bước 1/4:</b> Từ tỉ lệ nhóm máu <code>O = r² = 25%</code> suy ra ngay cạnh <code>r(Iᴼ) = √0.25 = 0.50</code>.',
    '🔎 <b>Bước 2/4:</b> Gom hai ô Nhóm A + Nhóm O thành hình vuông lớn góc trái-trên diện tích <code>(p + r)² = 39% + 25% = 64%</code> ⇒ <code>p + r = 0.80</code>!',
    '⚖️ <b>Bước 3/4:</b> Suy ra <code>p(Iᴬ) = 0.30</code> và tần số alen <code>q(Iᴮ) = 1 − 0.80 = 0.20</code> (nhóm <code>AB = 2pq = 12%</code>).',
    '🎯 <b>Đáp án (Bước 4/4):</b> Tỉ lệ người có nhóm máu B (<code>q² + 2qr</code>) là <code>0.20² + 2(0.20)(0.50)</code> = <b>24%</b>!'
  ];

  window.VIZ_REGISTRY['bio_403_hardy'] = function (mountEl) {
    let pVal = 0.20;
    createBioLabShell(mountEl, {
      ariaLabel: 'Hình vuông diện tích cân bằng Hardy-Weinberg đa alen hệ nhóm máu ABO',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Thử tần số alen <code>p(Iᴬ)</code> (với <code>r = 0.50</code> từ nhóm O = 25%): <b id="lbl-403-p">0.20</b></span>
        </div>
        <input id="sl-403-p" type="range" class="ctrl-slider" min="0.05" max="0.45" step="0.05" value="0.20" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 2) pVal = 0.30;
        else if (st === 0 && Math.abs(pVal - 0.30) < 0.01) pVal = 0.20;
        const sl = ctrls.querySelector('#sl-403-p');
        if (sl) sl.value = String(pVal);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-403-p');
        sl.addEventListener('input', () => {
          pVal = parseFloat(sl.value);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const rVal = 0.50;
        const qVal = +(1 - pVal - rVal).toFixed(2);
        const lbl = ctrls.querySelector('#lbl-403-p');
        if (lbl) lbl.textContent = `p = ${pVal.toFixed(2)} (q = ${qVal.toFixed(2)}, r = 0.50)`;
        const fO = rVal * rVal * 100;
        const fA = (pVal * pVal + 2 * pVal * rVal) * 100;
        const fB = (qVal * qVal + 2 * qVal * rVal) * 100;
        const fAB = (2 * pVal * qVal) * 100;

        // Draw 160x160 square ordered [r, p, q] so (r+p)^2 is clean top-left square!
        const sx0 = 48, sy0 = 56, side = 160;
        const wR = rVal * side, wP = pVal * side, wQ = qVal * side;

        svg.innerHTML = `
          ${svgHeader('HÌNH VUÔNG DIỆN TÍCH HARDY–WEINBERG ĐA ALEN HỆ ABO', '(r + p + q)² = 100%')}
          <text x="${sx0 + wR / 2}" y="50" text-anchor="middle" font-size="8.9" font-weight="800" fill="#64748b">Iᴼ (${rVal})</text>
          <text x="${sx0 + wR + wP / 2}" y="50" text-anchor="middle" font-size="8.9" font-weight="800" fill="#0284c7">Iᴬ (${pVal.toFixed(2)})</text>
          <text x="${sx0 + wR + wP + wQ / 2}" y="50" text-anchor="middle" font-size="8.9" font-weight="800" fill="#059669">Iᴮ (${qVal.toFixed(2)})</text>

          <line x1="38" y1="${sy0}" x2="38" y2="${sy0 + side}" stroke="var(--muted)" stroke-width="1.2" />
          <line x1="35" y1="${sy0}" x2="41" y2="${sy0}" stroke="var(--muted)" stroke-width="1.2" />
          <line x1="35" y1="${sy0 + wR}" x2="41" y2="${sy0 + wR}" stroke="var(--muted)" stroke-width="1.2" />
          <line x1="35" y1="${sy0 + wR + wP}" x2="41" y2="${sy0 + wR + wP}" stroke="var(--muted)" stroke-width="1.2" />
          <line x1="35" y1="${sy0 + side}" x2="41" y2="${sy0 + side}" stroke="var(--muted)" stroke-width="1.2" />

          <rect x="${sx0}" y="${sy0}" width="${wR}" height="${wR}" fill="rgba(100,116,139,0.28)" stroke="var(--fg)" />
          <ellipse cx="${sx0 + wR / 2}" cy="${sy0 + wR / 2 - 12}" rx="9" ry="5.5" fill="rgba(220,38,38,0.35)" stroke="#dc2626" stroke-width="1.3" />
          <text x="${sx0 + wR / 2}" y="${sy0 + wR / 2 + 8}" text-anchor="middle" font-size="9.3" font-weight="850" fill="var(--fg)">O: 25%</text>

          <rect x="${sx0 + wR}" y="${sy0}" width="${wP}" height="${wR}" fill="rgba(2,132,199,0.28)" stroke="var(--fg)" />
          <rect x="${sx0}" y="${sy0 + wR}" width="${wR}" height="${wP}" fill="rgba(2,132,199,0.28)" stroke="var(--fg)" />
          <rect x="${sx0 + wR}" y="${sy0 + wR}" width="${wP}" height="${wP}" fill="rgba(2,132,199,0.42)" stroke="var(--fg)" />
          <text x="${sx0 + wR + wP / 2}" y="${sy0 + wR / 2 + 3}" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">A</text>

          <rect x="${sx0 + wR + wP}" y="${sy0}" width="${wQ}" height="${wR}" fill="rgba(16,185,129,0.32)" stroke="var(--fg)" />
          <rect x="${sx0}" y="${sy0 + wR + wP}" width="${wR}" height="${wQ}" fill="rgba(16,185,129,0.32)" stroke="var(--fg)" />
          <rect x="${sx0 + wR + wP}" y="${sy0 + wR + wP}" width="${wQ}" height="${wQ}" fill="rgba(16,185,129,0.48)" stroke="var(--fg)" />

          <rect x="${sx0 + wR + wP}" y="${sy0 + wR}" width="${wQ}" height="${wP}" fill="rgba(217,119,6,0.34)" stroke="var(--fg)" />
          <rect x="${sx0 + wR}" y="${sy0 + wR + wP}" width="${wP}" height="${wQ}" fill="rgba(217,119,6,0.34)" stroke="var(--fg)" />

          ${st >= 2 ? `<rect x="${sx0}" y="${sy0}" width="${wR + wP}" height="${wR + wP}" fill="none" stroke="#7c3aed" stroke-width="2.6" stroke-dasharray="5 2" />` : ''}

          <rect x="236" y="38" width="270" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="371" y="54" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">KHÁNG NGUYÊN HỒNG CẦU &amp; TẦN SỐ</text>
          <ellipse cx="472" cy="76" rx="9" ry="6" fill="rgba(220,38,38,0.28)" stroke="#dc2626" stroke-width="1.3" />
          <polygon points="472,65 469,70 475,70" fill="#0284c7" />
          <polygon points="484,76 479,73 479,79" fill="#0284c7" />
          <ellipse cx="472" cy="96" rx="9" ry="6" fill="rgba(220,38,38,0.28)" stroke="#dc2626" stroke-width="1.3" />
          <circle cx="472" cy="87" r="2.4" fill="#059669" />
          <circle cx="484" cy="96" r="2.4" fill="#059669" />
          <circle cx="460" cy="96" r="2.4" fill="#059669" />

          <text x="248" y="77" font-size="9.0" fill="var(--fg)">• Nhóm O (<tspan font-weight="700">r²</tspan>): <tspan font-weight="800">${fO.toFixed(1)}%</tspan> ⇒ <tspan font-weight="700">r = 0.50</tspan></text>
          <text x="248" y="96" font-size="9.0" fill="#0284c7">• Nhóm A (<tspan font-weight="700">p²+2pr</tspan>): <tspan font-weight="800">${fA.toFixed(1)}%</tspan> (Đề: 39%)</text>
          ${st >= 2 ? `<text x="248" y="116" font-size="9.0" font-weight="800" fill="#7c3aed">• Khung tím (O + A) = (r + p)² = 0.64 ⇒ p = 0.30</text>` : ''}
          ${st >= 3 ? `<text x="248" y="136" font-size="9.0" font-weight="800" fill="#d97706">• Suy ra q = 1 − 0.80 = 0.20 (AB = 12%)</text>` : ''}

          ${st === 4 ? `
            <rect x="250" y="150" width="242" height="68" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="371" y="169" text-anchor="middle" font-size="9.1" font-weight="800" fill="#ffffff">TỈ LỆ NGƯỜI MANG NHÓM MÁU B (q² + 2qr)</text>
            <text x="371" y="195" text-anchor="middle" font-size="13.2" font-weight="900" fill="#ffffff">0.04 + 0.20 = 24%</text>
            <text x="371" y="211" text-anchor="middle" font-size="8.9" font-weight="750" fill="#ffffff">(Kiểm tra: 25% + 39% + 24% + 12% = 100%)</text>
          ` : ''}

          ${stageBannerSvg(st, [
            'Kéo p(Iᴬ) tới khi tỉ lệ Nhóm máu A chạm đúng 39.0% như dữ kiện thống kê đề bài!',
            'Nhóm máu O = r² = 0.25 ⇒ Tần số alen lặn Iᴼ là r = 0.50.',
            'Gộp hình vuông tím: f(O) + f(A) = (r + p)² = 0.25 + 0.39 = 0.64 ⇒ r + p = 0.80.',
            'Tìm ngay p = 0.30 và tần số alen Iᴮ là q = 1 − 0.80 = 0.20.',
            'Chốt đáp số: Tỉ lệ nhóm máu B = q² + 2qr = 0.20² + 2(0.20)(0.50) = 24%!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🩸 <b>Thử nghiệm cấu trúc ABO:</b> Tại <code>p = ${pVal.toFixed(2)}</code>, Nhóm A đạt <code>${fA.toFixed(1)}%</code> và Nhóm AB đạt <code>${fAB.toFixed(1)}%</code>.`
          : `📐 <b>Hằng đẳng thức Bernstein:</b> <code>r = 0.50</code>, <code>p = ${pVal.toFixed(2)}</code>, <code>q = ${qVal.toFixed(2)}</code>.`;
      }
    });
  };

  // 403-2: X-Linked Recessive G6PD Carrier Frequency Among Normal Females
  window.VARIANT_STAGE_CAPTIONS['403-2'] = {
    title: 'Di Truyền Quần Thể Gen Lặn Trên NST X (G6PD): Giới Nam (XY) vs. Không Gian Mẫu Nữ Bình Thường',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt tần số bệnh ở nam giới <code>q(Xᵃ)</code> để thấy sự chênh lệch lớn giữa tỉ lệ mắc bệnh ở nam (<code>q</code>) và ở nữ (<code>q²</code>).',
      '👣 <b>Bước 1/4:</b> Nam giới chỉ có 1 NST <code>X</code> nên <code>25%</code> nam mắc bệnh cho trực tiếp <code>q = 0.25</code> và <code>p = 0.75</code> (tuyệt đối không khai căn!).',
      '🔎 <b>Bước 2/4:</b> Trong toàn bộ giới nữ (<code>XX</code>): <code>p² = 56.25% XᴬXᴬ</code>, <code>2pq = 37.50% XᴬXᵃ</code> và <code>q² = 6.25% XᵃXᵃ</code> (mắc bệnh).',
      '⚖️ <b>Bước 3/4:</b> Thu hẹp không gian mẫu có điều kiện: chỉ xét <b>phụ nữ kiểu hình bình thường</b> (<code>56.25% + 37.50% = 93.75%</code>)!',
      '🎯 <b>Đáp án (Bước 4/4):</b> Tỉ lệ mang gen dị hợp trong nhóm nữ bình thường là <code>37.50% / 93.75% = 2q/(1+q)</code> = <b>40%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['403-2'] = function (mountEl) {
    let qMale = 0.15;
    createBioLabShell(mountEl, {
      ariaLabel: 'So sánh phân bố kiểu gen trên NST X giữa nam giới và nữ giới cân bằng Hardy-Weinberg',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Tỉ lệ nam giới thiếu hụt G6PD (<code>= q</code>): <b id="lbl-4032-q">15% (q = 0.15)</b></span>
        </div>
        <input id="sl-4032-q" type="range" class="ctrl-slider" min="0.05" max="0.45" step="0.05" value="0.15" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 1) qMale = 0.25;
        else if (st === 0 && Math.abs(qMale - 0.25) < 0.01) qMale = 0.15;
        const sl = ctrls.querySelector('#sl-4032-q');
        if (sl) sl.value = String(qMale);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4032-q');
        sl.addEventListener('input', () => {
          qMale = parseFloat(sl.value);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const p = 1 - qMale;
        const lbl = ctrls.querySelector('#lbl-4032-q');
        if (lbl) lbl.textContent = `${(qMale * 100).toFixed(0)}% (q = ${qMale.toFixed(2)})`;
        const aaF = p * p * 100, hetF = 2 * p * qMale * 100, sickF = qMale * qMale * 100;
        const condPct = (2 * qMale / (1 + qMale)) * 100;

        svg.innerHTML = `
          ${svgHeader('GEN LẶN LIÊN KẾT NST X (THIẾU HỤT G6PD) TRONG QUẦN THỂ', `q(Xᵃ) = ${qMale.toFixed(2)}`)}
          <rect x="16" y="38" width="256" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="144" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">SO SÁNH GIỚI NAM (XY) &amp; GIỚI NỮ (XX)</text>

          <path d="M 38 64 L 44 74 L 38 84 M 48 64 L 42 74 L 48 84" fill="none" stroke="#0284c7" stroke-width="2" />
          <circle cx="43" cy="74" r="2.2" fill="#dc2626" />
          <circle cx="40" cy="67" r="2.0" fill="#059669" />
          <path d="M 54 68 L 58 74 L 58 82 M 62 68 L 58 74" fill="none" stroke="#64748b" stroke-width="2" />
          <circle cx="58" cy="74" r="1.8" fill="#64748b" />
          <text x="70" y="78" font-size="8.9" font-weight="800" fill="var(--fg)">Nam XY: XᴬY (${(p * 100).toFixed(0)}%) | XᵃY (${(qMale * 100).toFixed(0)}%)</text>
          <rect x="28" y="88" width="${(228 * p).toFixed(1)}" height="18" rx="4" fill="#0284c7" />
          <rect x="${(28 + 228 * p).toFixed(1)}" y="88" width="${(228 * qMale).toFixed(1)}" height="18" rx="4" fill="#dc2626" />

          <path d="M 38 112 L 44 122 L 38 132 M 48 112 L 42 122 L 48 132" fill="none" stroke="#0284c7" stroke-width="2" />
          <circle cx="43" cy="122" r="2.2" fill="#0284c7" />
          <path d="M 54 112 L 60 122 L 54 132 M 64 112 L 58 122 L 64 132" fill="none" stroke="#d97706" stroke-width="2" />
          <circle cx="59" cy="122" r="2.2" fill="#dc2626" />
          <text x="72" y="126" font-size="8.9" font-weight="800" fill="var(--fg)">Nữ XX: p² | 2pq (dị hợp) | q²</text>
          <rect x="28" y="136" width="${(228 * p * p).toFixed(1)}" height="22" rx="4" fill="#0284c7" />
          <rect x="${(28 + 228 * p * p).toFixed(1)}" y="136" width="${(228 * 2 * p * qMale).toFixed(1)}" height="22" rx="4" fill="#d97706" />
          <rect x="${(28 + 228 * (1 - qMale * qMale)).toFixed(1)}" y="136" width="${Math.max(3, 228 * qMale * qMale).toFixed(1)}" height="22" rx="4" fill="#dc2626" />
          <line x1="28" y1="162" x2="${(28 + 228 * (1 - qMale * qMale)).toFixed(1)}" y2="162" stroke="#059669" stroke-width="1.6" />
          <circle cx="28" cy="162" r="2.4" fill="#059669" />
          <circle cx="${(28 + 228 * (1 - qMale * qMale)).toFixed(1)}" cy="162" r="2.4" fill="#059669" />
          <circle cx="${(28 + 228 * p * p).toFixed(1)}" cy="162" r="2.4" fill="#d97706" />

          ${st >= 3 ? `
            <rect x="26" y="133" width="${(228 * (1 - qMale * qMale) + 2).toFixed(1)}" height="28" rx="5" fill="none" stroke="#10b981" stroke-width="2.3" stroke-dasharray="4 2" />
            <text x="138" y="180" text-anchor="middle" font-size="8.9" font-weight="800" fill="#059669">↑ Không gian mẫu: NỮ BÌNH THƯỜNG (93.75%)</text>
          ` : `<text x="144" y="180" text-anchor="middle" font-size="8.9" fill="var(--muted)">Xanh: Khỏe đồng hợp • Cam: Dị hợp • Đỏ: Bệnh</text>`}
          <text x="144" y="206" text-anchor="middle" font-size="8.9" fill="var(--fg)">XᴬXᴬ: ${aaF.toFixed(2)}% · XᴬXᵃ: ${hetF.toFixed(2)}% · XᵃXᵃ: ${sickF.toFixed(2)}%</text>

          <rect x="282" y="38" width="224" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="394" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">XÁC SUẤT CÓ ĐIỀU KIỆN</text>
          <text x="294" y="78" font-size="9.1" fill="#0284c7">• Tần số alen từ nam: <tspan font-weight="800">q = ${qMale.toFixed(2)}, p = ${p.toFixed(2)}</tspan></text>
          <text x="294" y="98" font-size="9.1" fill="#d97706">• Nữ dị hợp toàn giới: <tspan font-weight="800">2pq = ${hetF.toFixed(2)}%</tspan></text>
          <text x="294" y="118" font-size="9.1" fill="var(--fg)">• Nữ bình thường: <tspan font-weight="800">p² + 2pq = ${(aaF + hetF).toFixed(2)}%</tspan></text>
          ${st >= 3 ? `<text x="294" y="138" font-size="9.2" font-weight="800" fill="#7c3aed">• Rút gọn: 2pq / (p²+2pq) = 2q / (1 + q)</text>` : ''}

          ${st === 4 ? `
            <rect x="294" y="150" width="200" height="68" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="394" y="169" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">TỈ LỆ DỊ HỢP TRONG NỮ BÌNH THƯỜNG</text>
            <text x="394" y="195" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">0.375 / 0.9375 = 40%</text>
            <text x="394" y="211" text-anchor="middle" font-size="8.9" font-weight="750" fill="#ffffff">(Tránh bẫy trả lời 2pq = 37.5%!)</text>
          ` : ''}

          ${stageBannerSvg(st, [
            'Kéo tần số bệnh ở nam q: chú ý phần màu cam (2pq) luôn chiếm phần đáng kể trong nhóm nữ khỏe!',
            'Từ 25% nam thiếu hụt G6PD ⇒ q(Xᵃ) = 0.25 và p(Xᴬ) = 0.75.',
            'Ở nữ giới: XᴬXᴬ = 56.25% (9/16), XᴬXᵃ = 37.50% (6/16), XᵃXᵃ = 6.25% (1/16).',
            'Loại bỏ 1/16 nữ mắc bệnh, không gian mẫu nữ bình thường chỉ còn 15/16 (93.75%).',
            'Chốt đáp số: P(XᴬXᵃ | nữ bình thường) = (6/16) / (15/16) = 2/5 = 40%!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🧬 <b>Khảo sát tại q = ${qMale.toFixed(2)}:</b> Trong toàn giới nữ có <code>${hetF.toFixed(2)}%</code> dị hợp và <code>${sickF.toFixed(2)}%</code> biểu hiện bệnh.`
          : `📐 <b>Tại q = ${qMale.toFixed(2)}:</b> Tỉ lệ mang gen trong nhóm nữ bình thường là <code>2q/(1+q) = ${condPct.toFixed(1)}%</code>.`;
      }
    });
  };

  // 403-3: Selection Against Recessive Lethal (1/qn = 1/q0 + n)
  window.VARIANT_STAGE_CAPTIONS['403-3'] = {
    title: 'Quỹ Đạo Chọn Lọc Đào Thải Đồng Hợp Lặn Gây Chết (s = 1) & Tuyến Tính Hóa Nghịch Đảo 1/q',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt số thế hệ chọn lọc <code>n (0..20)</code> để thấy đường cong <code>qₙ</code> giảm ngày càng chậm khi alen <code>a</code> ẩn nấp trong thể dị hợp <code>Aa</code>!',
      '👣 <b>Bước 1/4:</b> Qua mỗi thế hệ đào thải 100% <code>aa</code>, tần số alen truyền tiếp theo quy luật <code>q\' = q / (1 + q)</code>.',
      '🔎 <b>Bước 2/4:</b> Lấy nghịch đảo hai vế biến đường cong thành đường thẳng tăng đều <code>+1</code> mỗi thế hệ: <code>1/qₙ = 1/q₀ + n</code>!',
      '⚖️ <b>Bước 3/4:</b> Tại thế hệ xuất phát <code>q₀ = 0.25 ⇒ 1/q₀ = 4</code>; tại mục tiêu <code>qₙ = 0.05 ⇒ 1/qₙ = 20</code>.',
      '🎯 <b>Đáp án (Bước 4/4):</b> Số thế hệ chọn lọc cần trải qua là <code>n = 20 − 4</code> = <b>16 thế hệ</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['403-3'] = function (mountEl) {
    let genN = 6;
    createBioLabShell(mountEl, {
      ariaLabel: 'Đồ thị suy giảm tần số alen lặn gây chết qn và đường thẳng nghịch đảo 1/qn theo số thế hệ n',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Số thế hệ chọn lọc liên tiếp <code>n</code>: <b id="lbl-4033-n">6 thế hệ</b></span>
          <span style="color:#0284c7;">Xuất phát q₀ = 0.25 · W(aa) = 0 (s = 1)</span>
        </div>
        <input id="sl-4033-n" type="range" class="ctrl-slider" min="0" max="20" step="1" value="6" />
      `,
      onStageChange(st, ctrls) {
        if (st === 4) genN = 16;
        else if (st === 0 && genN === 16) genN = 6;
        const sl = ctrls.querySelector('#sl-4033-n');
        if (sl) sl.value = String(genN);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4033-n');
        sl.addEventListener('input', () => {
          genN = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-4033-n');
        if (lbl) lbl.textContent = genN + ' thế hệ';
        const qCur = 0.25 / (1 + 0.25 * genN);
        const invQ = 4 + genN;

        const gx0 = 54, gy0 = 212, gw = 248, gh = 152;
        const sx = (n) => gx0 + (n / 20) * gw;
        const sy = (q) => gy0 - (q / 0.27) * gh;

        let pts = [];
        for (let n = 0; n <= 20; n++) {
          const q = 0.25 / (1 + 0.25 * n);
          pts.push(`${sx(n).toFixed(1)},${sy(q).toFixed(1)}`);
        }

        const syInv = (iv) => gy0 - ((iv - 0) / 26) * gh;

        svg.innerHTML = `
          ${svgHeader('ĐỘNG HỌC ĐÀO THẢI HOÀN TOÀN ĐỒNG HỢP LẶN aa (s = 1)', `Thế hệ n = ${genN}`)}
          <line x1="${gx0}" y1="${gy0}" x2="${gx0 + gw + 8}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy0 - gh - 8}" stroke="var(--fg)" stroke-width="1.4" />
          ${[0.05, 0.10, 0.25].map(q => `<line x1="${gx0 - 4}" y1="${sy(q)}" x2="${gx0}" y2="${sy(q)}" stroke="var(--fg)" stroke-width="1.1" />`).join('')}
          ${[0, 5, 10, 15, 20].map(n => `<line x1="${sx(n)}" y1="${gy0}" x2="${sx(n)}" y2="${gy0 + 4}" stroke="var(--fg)" stroke-width="1.1" /><text x="${sx(n)}" y="${gy0 + 14}" text-anchor="middle" font-size="8.9" fill="var(--fg)">${n}</text>`).join('')}
          <text x="${gx0 - 6}" y="${sy(0.25) + 3}" text-anchor="end" font-size="8.9" font-weight="800" fill="#0284c7">0.25</text>
          <text x="${gx0 - 6}" y="${sy(0.10) + 3}" text-anchor="end" font-size="8.9" fill="var(--muted)">0.10</text>
          <text x="${gx0 - 6}" y="${sy(0.05) + 3}" text-anchor="end" font-size="8.9" font-weight="800" fill="#dc2626">0.05</text>
          <text x="${gx0 + gw / 2}" y="${gy0 + 26}" text-anchor="middle" font-size="9.2" font-weight="750" fill="var(--fg)">Số thế hệ chọn lọc n</text>

          <line x1="${gx0}" y1="${sy(0.05)}" x2="${gx0 + gw}" y2="${sy(0.05)}" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4 3" />
          <text x="${gx0 + gw - 4}" y="${sy(0.05) - 5}" text-anchor="end" font-size="8.9" font-weight="800" fill="#dc2626">Mục tiêu q = 0.05</text>

          <line x1="${sx(0)}" y1="${syInv(4)}" x2="${sx(20)}" y2="${syInv(24)}" stroke="#7c3aed" stroke-width="1.9" stroke-dasharray="4 2" />
          <circle cx="${sx(genN)}" cy="${syInv(invQ)}" r="3.8" fill="#7c3aed" />
          <text x="${sx(14.5)}" y="${syInv(21)}" font-size="8.8" font-weight="800" fill="#7c3aed">1/qₙ = 4 + n</text>

          <polyline fill="none" stroke="#0284c7" stroke-width="2.7" points="${pts.join(' ')}" />
          <circle cx="${sx(genN)}" cy="${sy(qCur)}" r="5.2" fill="#10b981" stroke="#ffffff" stroke-width="1.6" />

          <rect x="318" y="38" width="188" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="412" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">BIẾN NGHỊCH ĐẢO 1/qₙ</text>
          <text x="330" y="78" font-size="9.1" fill="#0284c7">• Tần số hiện tại: <tspan font-weight="800">q(${genN}) = ${qCur.toFixed(4)}</tspan></text>
          <text x="330" y="98" font-size="9.1" fill="#7c3aed">• Nghịch đảo: <tspan font-weight="800">1/q(${genN}) = 4 + ${genN} = ${invQ}</tspan></text>
          ${st >= 2 ? `<text x="330" y="120" font-size="9.2" font-weight="800" fill="#d97706">• Quy luật: 1/qₙ − 1/q₀ = n</text>` : ''}
          ${st >= 3 ? `<text x="330" y="140" font-size="9.1" fill="var(--fg)">• 1/0.05 = 20;  1/0.25 = 4</text>` : ''}

          ${st === 4 ? `
            <rect x="330" y="152" width="164" height="66" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="412" y="171" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">SỐ THẾ HỆ ĐỂ ĐẠT q = 0.05</text>
            <text x="412" y="197" text-anchor="middle" font-size="13.2" font-weight="900" fill="#ffffff">n = 20 − 4 = 16</text>
          ` : ''}

          ${stageBannerSvg(st, [
            'Kéo số thế hệ n để thấy đường cong hypebol qₙ tiệm cận rất chậm về trục hoành!',
            'Mỗi thế hệ loại bỏ hoàn toàn q² hợp tử aa cho hệ thức q\' = q / (1 + q).',
            'Lấy nghịch đảo tuyến tính hóa bài toán: 1/qₙ = 1/q₀ + n (mỗi thế hệ tăng đúng +1).',
            'Thay hai mốc: 1/q₀ = 1/0.25 = 4 và 1/qₙ = 1/0.05 = 20.',
            'Chốt đáp số: Cần đúng n = 20 − 4 = 16 thế hệ chọn lọc liên tiếp!'
          ])}
        `;
        readout.innerHTML = `🦋 <b>Tại thế hệ F<sub>${genN}</sub>:</b> Tần số alen lặn <code>q<sub>${genN}</sub> = ${qCur.toFixed(4)}</code> (tỉ lệ hợp tử lặn mới sinh chỉ còn <code>${(qCur * qCur * 100).toFixed(2)}%</code> trong khi dị hợp mang gen chiếm <code>${(2 * qCur * (1 - qCur) * 100).toFixed(2)}%</code>).`;
      }
    });
  };

  // 403-4: Balancing Selection Heterozygote Advantage (HbA / HbS Malaria)
  window.VARIANT_STAGE_CAPTIONS['403-4'] = {
    title: 'Đồi Thích Nghi Trung Bình W̄(q) & Cân Bằng Đa Hình Ưu Thế Dị Hợp Tử HbA / HbS',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt tần số alen <code>q(HbS)</code> để tìm đỉnh cao nhất của đường cong giá trị thích nghi trung bình quần thể <code>W̄(q)</code>!',
      '👣 <b>Bước 1/4:</b> Xác định hai hệ số chọn lọc chống đồng hợp tử: <code>s₁ = 1 − 0.84 = 0.16</code> (chống <code>HbA/HbA</code>) và <code>s₂ = 1 − 0.36 = 0.64</code> (chống <code>HbS/HbS</code>).',
      '🔎 <b>Bước 2/4:</b> Đỉnh thích nghi cực đại (nơi <code>Δq = 0</code>) đạt được khi <code>p̂·s₁ = q̂·s₂ ⇒ q̂ = s₁ / (s₁ + s₂) = 0.16 / 0.80 = 0.20</code>!',
      '⚖️ <b>Bước 3/4:</b> Suy ra tần số cân bằng của alen bình thường là <code>p̂ = 1 − 0.20 = 0.80</code>.',
      '🎯 <b>Đáp án (Bước 4/4):</b> Tỉ lệ trẻ sơ sinh mới chào đời mang kiểu gen dị hợp kháng sốt rét <code>HbA/HbS</code> là <code>2 × 0.80 × 0.20</code> = <b>32%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['403-4'] = function (mountEl) {
    let qCur = 0.35;
    createBioLabShell(mountEl, {
      ariaLabel: 'Đồ thị giá trị thích nghi trung bình W(q) của quần thể ưu thế dị hợp tử HbA/HbS vùng sốt rét',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Tần số alen hồng cầu hình liềm <code>q(HbS)</code>: <b id="lbl-4034-q">0.35</b></span>
          <span style="color:#059669;">W₁₁ = 0.84 · W₁₂ = 1.00 · W₂₂ = 0.36</span>
        </div>
        <input id="sl-4034-q" type="range" class="ctrl-slider" min="0.00" max="0.60" step="0.02" value="0.35" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 2) qCur = 0.20;
        else if (st === 0 && Math.abs(qCur - 0.20) < 0.01) qCur = 0.35;
        const sl = ctrls.querySelector('#sl-4034-q');
        if (sl) sl.value = String(qCur);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4034-q');
        sl.addEventListener('input', () => {
          qCur = parseFloat(sl.value);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-4034-q');
        if (lbl) lbl.textContent = qCur.toFixed(2);
        const wBar = (q) => {
          const p = 1 - q;
          return p * p * 0.84 + 2 * p * q * 1.00 + q * q * 0.36;
        };
        const gx0 = 56, gy0 = 212, gw = 246, gh = 150;
        const sx = (q) => gx0 + (q / 0.60) * gw;
        const sy = (w) => gy0 - ((w - 0.68) / 0.22) * gh; // W from 0.68 to 0.90 (peak at q=0.20 is 0.872!)

        let pts = [];
        for (let i = 0; i <= 30; i++) {
          const q = (i / 30) * 0.60;
          pts.push(`${sx(q).toFixed(1)},${sy(wBar(q)).toFixed(1)}`);
        }
        const curW = wBar(qCur);
        const hetPct = 2 * (1 - qCur) * qCur * 100;

        svg.innerHTML = `
          ${svgHeader('ĐỒI THÍCH NGHI W̄(q) & CÂN BẰNG ĐA HÌNH HbA / HbS', `q(HbS) = ${qCur.toFixed(2)}`)}
          <line x1="${gx0}" y1="${gy0}" x2="${gx0 + gw + 8}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy0 - gh - 8}" stroke="var(--fg)" stroke-width="1.4" />
          ${[0.750, 0.840, 0.872].map(w => `<line x1="${gx0 - 4}" y1="${sy(w)}" x2="${gx0}" y2="${sy(w)}" stroke="var(--fg)" stroke-width="1.1" />`).join('')}
          ${[0.0, 0.2, 0.4, 0.6].map(q => `<line x1="${sx(q)}" y1="${gy0}" x2="${sx(q)}" y2="${gy0 + 4}" stroke="var(--fg)" stroke-width="1.1" /><text x="${sx(q)}" y="${gy0 + 14}" text-anchor="middle" font-size="8.9" fill="var(--fg)">${q.toFixed(1)}</text>`).join('')}
          <text x="${gx0 - 6}" y="${sy(0.872) + 3}" text-anchor="end" font-size="8.8" font-weight="800" fill="#059669">0.872</text>
          <text x="${gx0 - 6}" y="${sy(0.840) + 3}" text-anchor="end" font-size="8.8" fill="var(--muted)">0.840</text>
          <text x="${gx0 - 6}" y="${sy(0.750) + 3}" text-anchor="end" font-size="8.8" fill="var(--muted)">0.750</text>
          <text x="${gx0 + gw / 2}" y="${gy0 + 26}" text-anchor="middle" font-size="9.2" font-weight="750" fill="var(--fg)">Tần số alen HbS (q)</text>

          <line x1="${sx(0.05)}" y1="${sy(0.872) - 8}" x2="${sx(0.16)}" y2="${sy(0.872) - 8}" stroke="#059669" stroke-width="1.6" />
          <polygon points="${sx(0.17)},${sy(0.872) - 8} ${sx(0.14)},${sy(0.872) - 11} ${sx(0.14)},${sy(0.872) - 5}" fill="#059669" />
          <line x1="${sx(0.36)}" y1="${sy(0.872) - 8}" x2="${sx(0.24)}" y2="${sy(0.872) - 8}" stroke="#059669" stroke-width="1.6" />
          <polygon points="${sx(0.23)},${sy(0.872) - 8} ${sx(0.26)},${sy(0.872) - 11} ${sx(0.26)},${sy(0.872) - 5}" fill="#059669" />

          <polyline fill="none" stroke="#0284c7" stroke-width="2.7" points="${pts.join(' ')}" />
          ${st >= 2 ? `<line x1="${sx(0.20)}" y1="${gy0}" x2="${sx(0.20)}" y2="${sy(0.872)}" stroke="#059669" stroke-width="1.5" stroke-dasharray="4 2" />` : ''}
          <circle cx="${sx(qCur)}" cy="${sy(curW)}" r="5.2" fill="#10b981" stroke="#ffffff" stroke-width="1.6" />

          <rect x="316" y="38" width="190" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="411" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">ƯU THẾ DỊ HỢP TỬ SỐT RÉT</text>
          <ellipse cx="478" cy="73" rx="8" ry="5" fill="rgba(220,38,38,0.35)" stroke="#dc2626" stroke-width="1.3" />
          <path d="M 472 95 C 476 86, 488 86, 490 95 C 484 91, 478 91, 472 95 Z" fill="#dc2626" />
          <text x="326" y="76" font-size="8.9" fill="var(--fg)">• s₁ (AA) = 1 − 0.84 = <tspan font-weight="800">0.16</tspan></text>
          <text x="326" y="95" font-size="8.9" fill="#dc2626">• s₂ (SS) = 1 − 0.36 = <tspan font-weight="800">0.64</tspan></text>
          <text x="328" y="114" font-size="9.1" fill="#0284c7">• Thích nghi TB: <tspan font-weight="800">W̄ = ${curW.toFixed(4)}</tspan></text>
          ${st >= 2 ? `<text x="328" y="135" font-size="9.2" font-weight="800" fill="#059669">• Đỉnh cân bằng: q̂ = 0.16 / 0.80 = 0.20</text>` : ''}

          ${st === 4 ? `
            <rect x="328" y="148" width="166" height="70" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="411" y="167" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">TỈ LỆ TRẺ SƠ SINH HbA/HbS</text>
            <text x="411" y="193" text-anchor="middle" font-size="13.2" font-weight="900" fill="#ffffff">2 × 0.8 × 0.2 = 32%</text>
            <text x="411" y="209" text-anchor="middle" font-size="8.9" font-weight="750" fill="#ffffff">(64% AA : 32% AS : 4% SS)</text>
          ` : ''}

          ${stageBannerSvg(st, [
            'Kéo q tìm đỉnh cao nhất của đồi thích nghi W̄(q) — chọn lọc tự nhiên luôn đẩy quần thể lên đỉnh này!',
            'Tính hai hệ số chọn lọc bất đối xứng: s₁ = 0.16 và s₂ = 0.64 (tổng s₁ + s₂ = 0.80 ≠ 1!).',
            'Tại trạng thái cân bằng bền: q̂ = s₁ / (s₁ + s₂) = 0.16 / 0.80 = 0.20.',
            'Suy ra tần số cân bằng p̂(HbA) = 1 − 0.20 = 0.80.',
            'Chốt đáp số ở hợp tử sơ sinh: f(HbA/HbS) = 2 p̂ q̂ = 2 × 0.80 × 0.20 = 32%!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🦟 <b>Khảo sát đồi thích nghi tại q = ${qCur.toFixed(2)}:</b> <code>W̄ = ${curW.toFixed(4)}</code> • Quần thể đang ${qCur > 0.205 ? 'bị chọn lọc kéo giảm q về trái' : (qCur < 0.195 ? 'được chọn lọc đẩy tăng q sang phải' : 'ở sát đỉnh cân bằng bền')}!`
          : `⚖️ <b>Tại q = ${qCur.toFixed(2)}:</b> Hợp tử sơ sinh có <code>${hetPct.toFixed(1)}% HbA/HbS</code> và <code>W̄ = ${curW.toFixed(4)}</code>.`;
      }
    });
  };

  // ==========================================================================
  // CHUYÊN ĐỀ 404: HỆ SỐ THANH THẢI THẬN (CLEARANCE) & TRỤC NỘI TIẾT PHẢN HỒI ÂM
  // ==========================================================================
  window.VIZ_STAGE_CAPTIONS_EXT['bio_404_renal'] = [
    '🖼️ <b>Hình gốc (Bước 0/4):</b> Sơ đồ định lượng Nephron thận người. Kéo thanh trượt <code>Hematocrit (Hct)</code> để quan sát mối liên hệ giữa dòng huyết tương thận <code>ERPF</code> và dòng máu toàn phần <code>RBF</code>.',
    '👣 <b>Bước 1/4:</b> Từ Inulin (chỉ lọc tự do): tốc độ lọc cầu thận <code>GFR = C(Inulin) = (20.0 × 1.50) / 0.25 = 120 mL/phút</code>.',
    '🔎 <b>Bước 2/4:</b> Từ PAH (lọc + bài tiết hết sạch trong 1 vòng): lưu lượng huyết tương thận <code>ERPF = C(PAH) = (9.60 × 1.50) / 0.020 = 720 mL/phút</code>.',
    '⚖️ <b>Bước 3/4:</b> Với <code>Hct = 40%</code>, huyết tương chiếm <code>1 − 0.40 = 0.60</code> thể tích máu toàn phần (tuyệt đối không chia cho <code>0.40</code>!).',
    '🎯 <b>Đáp án (Bước 4/4):</b> Lưu lượng máu toàn phần qua hai thận là <code>RBF = 720 / 0.60</code> = <b>1200 mL/phút</b>!'
  ];

  window.VIZ_REGISTRY['bio_404_renal'] = function (mountEl) {
    let hctPct = 45;
    createBioLabShell(mountEl, {
      ariaLabel: 'Sơ đồ định lượng nephron cầu thận, thanh thải Inulin/PAH và lưu lượng máu thận RBF',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Tỉ lệ thể tích hồng cầu <code>Hematocrit (Hct)</code>: <b id="lbl-404-h">45%</b></span>
          <span style="color:#0284c7;">V(nước tiểu) = 1.50 mL/phút</span>
        </div>
        <input id="sl-404-h" type="range" class="ctrl-slider" min="25" max="55" step="5" value="45" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 3) hctPct = 40;
        else if (st === 0 && hctPct === 40) hctPct = 45;
        const sl = ctrls.querySelector('#sl-404-h');
        if (sl) sl.value = String(hctPct);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-404-h');
        sl.addEventListener('input', () => {
          hctPct = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-404-h');
        if (lbl) lbl.textContent = hctPct + '%';
        const erpf = 720, gfr = 120;
        const plasmaFrac = 1 - hctPct / 100;
        const rbf = erpf / plasmaFrac;

        svg.innerHTML = `
          ${svgHeader('ĐỊNH LƯỢNG NEPHRON: THANH THẢI INULIN (GFR) & PAH (RBF)', `Hct = ${hctPct}%`)}
          <rect x="16" y="38" width="256" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="144" y="53" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">CẦU THẬN, BAO BOWMAN &amp; ỐNG THẬN</text>

          <path d="M 28 78 L 96 78 M 28 88 L 96 88" fill="none" stroke="#dc2626" stroke-width="2.2" />
          <text x="62" y="72" text-anchor="middle" font-size="8.7" font-weight="800" fill="#dc2626">ĐM đến (RBF)</text>

          <circle cx="122" cy="85" r="19" fill="rgba(220,38,38,0.14)" stroke="#dc2626" stroke-width="1.8" />
          <path d="M 110 80 Q 122 70 132 82 Q 120 94 112 88 Q 124 98 134 88" fill="none" stroke="#dc2626" stroke-width="1.6" />
          <path d="M 98 72 C 92 98, 108 118, 138 118 L 154 118 L 154 186 L 252 186" fill="none" stroke="#d97706" stroke-width="10" stroke-linecap="round" opacity="0.26" />
          <path d="M 98 72 C 92 98, 108 118, 138 118 L 154 118 L 154 186 L 252 186" fill="none" stroke="#d97706" stroke-width="1.8" />

          <path d="M 141 82 L 248 82 M 141 88 L 248 88" fill="none" stroke="#0284c7" stroke-width="1.6" />
          <text x="204" y="73" text-anchor="middle" font-size="8.7" font-weight="800" fill="#0284c7">ĐM đi &amp; Mao mạch</text>

          <line x1="122" y1="100" x2="122" y2="116" stroke="#059669" stroke-width="2" />
          <polygon points="122,119 118.5,113 125.5,113" fill="#059669" />
          <text x="86" y="140" text-anchor="middle" font-size="8.9" font-weight="800" fill="#059669">Lọc Inulin (GFR)</text>
          ${st >= 1 ? `<text x="86" y="154" text-anchor="middle" font-size="9.0" font-weight="800" fill="#059669">120 mL/phút</text>` : ''}

          <line x1="194" y1="90" x2="194" y2="176" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="3 2" />
          <polygon points="194,180 190.5,173 197.5,173" fill="#7c3aed" />
          <line x1="226" y1="90" x2="226" y2="176" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="3 2" />
          <polygon points="226,180 222.5,173 229.5,173" fill="#7c3aed" />
          <text x="210" y="138" text-anchor="middle" font-size="8.8" font-weight="800" fill="#7c3aed">Bài tiết PAH</text>
          <text x="144" y="218" text-anchor="middle" font-size="8.9" fill="var(--muted)">Nước tiểu cuối: V = 1.50 mL/phút (0% PAH còn lại!)</text>

          <rect x="282" y="38" width="224" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="394" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">PHÂN TÁCH MÁU TOÀN PHẦN</text>

          <rect x="296" y="66" width="${(196 * plasmaFrac).toFixed(1)}" height="18" rx="4" fill="#d97706" />
          <rect x="${(296 + 196 * plasmaFrac).toFixed(1)}" y="66" width="${(196 * hctPct / 100).toFixed(1)}" height="18" rx="4" fill="#dc2626" />
          <text x="394" y="97" text-anchor="middle" font-size="9" font-weight="750" fill="var(--fg)">Huyết tương (${100 - hctPct}%)  |  Hồng cầu (${hctPct}%)</text>

          <text x="296" y="117" font-size="9.1" fill="#059669">• GFR = C(Inulin): <tspan font-weight="800">${st >= 1 ? '30.0 / 0.25 = 120 mL/p' : '(U·V)/P của Inulin'}</tspan></text>
          <text x="296" y="136" font-size="9.1" fill="#0284c7">• ERPF = C(PAH): <tspan font-weight="800">${st >= 2 ? '14.4 / 0.02 = 720 mL/p' : '(U·V)/P của PAH'}</tspan></text>

          ${st === 4 ? `
            <rect x="296" y="148" width="196" height="70" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="394" y="167" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">LƯU LƯỢNG MÁU TOÀN PHẦN RBF</text>
            <text x="394" y="193" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">720 / 0.60 = 1200</text>
            <text x="394" y="209" text-anchor="middle" font-size="9" font-weight="750" fill="#ffffff">Đơn vị: mL/phút (FF = 16.7%)</text>
          ` : `
            <rect x="296" y="152" width="196" height="62" rx="7" fill="var(--card-alt)" stroke="var(--border)" />
            <text x="394" y="174" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">Công thức chuyển huyết tương → máu:</text>
            <text x="394" y="196" text-anchor="middle" font-size="9.8" font-weight="800" fill="#dc2626">RBF = ERPF / (1 − Hct)</text>
          `}

          ${stageBannerSvg(st, [
            'Kéo Hematocrit Hct để xem tỉ lệ phân chia giữa thể tích huyết tương và khối hồng cầu.',
            'Thanh thải Inulin đo chính xác tốc độ lọc cầu thận: GFR = (20.0 × 1.50) / 0.25 = 120 mL/phút.',
            'Thanh thải PAH đo lưu lượng huyết tương thận: ERPF = (9.60 × 1.50) / 0.020 = 720 mL/phút.',
            'Với Hct = 0.40, huyết tương chiếm 1 − 0.40 = 0.60 máu toàn phần (tránh chia nhầm 0.40!).',
            'Chốt đáp số: Lưu lượng máu thận toàn phần RBF = 720 / 0.60 = 1200 mL/phút!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🩺 <b>Thử nghiệm Hematocrit = ${hctPct}%:</b> Huyết tương chiếm <code>${100 - hctPct}%</code> thể tích máu toàn phần.`
          : `📊 <b>Kết quả tuần hoàn thận (Hct = ${hctPct}%):</b> <code>GFR = ${gfr} mL/phút</code> • <code>ERPF = ${erpf} mL/phút</code> • <code>RBF = ${rbf.toFixed(0)} mL/phút</code>.`;
      }
    });
  };

  // 404-2: Renal Glucose Titration Curve & Transport Maximum Tm
  window.VARIANT_STAGE_CAPTIONS['404-2'] = {
    title: 'Đường Cong Chuẩn Độ Thận Đối Với Glucose: Tải Lượng Lọc, Bão Hòa Kênh SGLT (Tm) & Bài Xuất',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt đường huyết <code>P(G) (100..400 mg/dL)</code> để quan sát khi nào các kênh <code>SGLT2/SGLT1</code> ở ống lượn gần bị quá tải làm xuất hiện đường niệu!',
      '👣 <b>Bước 1/4:</b> Đồng nhất đơn vị y khoa: <code>P(G) = 320 mg/dL = 3.20 mg/mL</code> (vì <code>1 dL = 100 mL</code>).',
      '🔎 <b>Bước 2/4:</b> Tính tải lượng glucose lọc qua cầu thận mỗi phút: <code>FL = GFR × P(G) = 125 × 3.20 = 400 mg/phút</code>.',
      '⚖️ <b>Bước 3/4:</b> Tốc độ glucose thất thoát ra nước tiểu mỗi phút là <code>E = U(G) × V = 30.0 × 2.50 = 75 mg/phút</code>.',
      '🎯 <b>Đáp án (Bước 4/4):</b> Theo bảo toàn khối lượng tại nephron: <code>Tm = FL − E = 400 − 75</code> = <b>325 mg/phút</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['404-2'] = function (mountEl) {
    let pgDl = 200;
    createBioLabShell(mountEl, {
      ariaLabel: 'Đường cong chuẩn độ thận đối với Glucose gồm tải lượng lọc, tái hấp thu Tm và bài xuất',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Nồng độ Glucose huyết tương <code>P(G)</code>: <b id="lbl-4042-p">200 mg/dL</b></span>
          <span style="color:#0284c7;">GFR = 125 mL/phút · 1 dL = 100 mL</span>
        </div>
        <input id="sl-4042-p" type="range" class="ctrl-slider" min="80" max="400" step="20" value="200" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 1) pgDl = 320;
        else if (st === 0 && pgDl === 320) pgDl = 200;
        const sl = ctrls.querySelector('#sl-4042-p');
        if (sl) sl.value = String(pgDl);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4042-p');
        sl.addEventListener('input', () => {
          pgDl = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-4042-p');
        if (lbl) lbl.textContent = `${pgDl} mg/dL (${(pgDl / 100).toFixed(2)} mg/mL)`;
        const gfr = 125, tm = 325;
        const fl = gfr * (pgDl / 100);
        const reab = Math.min(tm, fl);
        const exc = Math.max(0, fl - tm);

        const gx0 = 56, gy0 = 212, gw = 248, gh = 152;
        const sx = (p) => gx0 + (p / 400) * gw;
        const sy = (m) => gy0 - (m / 520) * gh;

        svg.innerHTML = `
          ${svgHeader('ĐƯỜNG CONG CHUẨN ĐỘ GLUCOSE ỐNG LƯỢN GẦN (KÊNH SGLT)', `P(G) = ${pgDl} mg/dL`)}
          <line x1="${gx0}" y1="${gy0}" x2="${gx0 + gw + 8}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy0 - gh - 8}" stroke="var(--fg)" stroke-width="1.4" />
          ${[200, 325, 400].map(v => `<line x1="${gx0 - 4}" y1="${sy(v)}" x2="${gx0}" y2="${sy(v)}" stroke="var(--fg)" stroke-width="1.1" />`).join('')}
          ${[100, 200, 320, 400].map(p => `<line x1="${sx(p)}" y1="${gy0}" x2="${sx(p)}" y2="${gy0 + 4}" stroke="var(--fg)" stroke-width="1.1" /><text x="${sx(p)}" y="${gy0 + 14}" text-anchor="middle" font-size="8.9" fill="var(--fg)">${p}</text>`).join('')}
          <circle cx="${sx(260)}" cy="${sy(325)}" r="3.6" fill="#059669" />
          <text x="${gx0 - 6}" y="${sy(400) + 3}" text-anchor="end" font-size="8.9" fill="#0284c7">400</text>
          <text x="${gx0 - 6}" y="${sy(200) + 3}" text-anchor="end" font-size="8.9" fill="var(--muted)">200</text>
          <text x="${gx0 - 6}" y="${gy0 + 3}" text-anchor="end" font-size="8.9" fill="var(--muted)">0</text>
          <text x="${gx0 + gw / 2}" y="${gy0 + 26}" text-anchor="middle" font-size="9.2" font-weight="750" fill="var(--fg)">Đường huyết P(G) (mg/dL)</text>

          <line x1="${gx0}" y1="${gy0}" x2="${sx(400)}" y2="${sy(500)}" stroke="#0284c7" stroke-width="2.3" />
          <polyline fill="none" stroke="#059669" stroke-width="2.6" points="${gx0},${gy0} ${sx(260)},${sy(325)} ${sx(400)},${sy(325)}" />
          <polyline fill="none" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 2" points="${gx0},${gy0} ${sx(260)},${gy0} ${sx(400)},${sy(175)}" />

          <text x="${sx(285)}" y="${sy(435)}" font-size="9" font-weight="800" fill="#0284c7">Lọc (FL)</text>
          <text x="${sx(335)}" y="${sy(325) - 6}" font-size="9" font-weight="800" fill="#059669">Tái hấp thu</text>
          <text x="${sx(335)}" y="${sy(75) + 14}" font-size="9" font-weight="800" fill="#dc2626">Bài xuất (E)</text>

          <line x1="${sx(pgDl)}" y1="${gy0}" x2="${sx(pgDl)}" y2="${sy(fl)}" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3 2" />
          <circle cx="${sx(pgDl)}" cy="${sy(fl)}" r="4.5" fill="#0284c7" stroke="#ffffff" stroke-width="1.3" />
          <circle cx="${sx(pgDl)}" cy="${sy(exc)}" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.3" />

          <rect x="318" y="38" width="188" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="412" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">CÂN BẰNG KHỐI LƯỢNG</text>
          <text x="330" y="77" font-size="9.1" fill="var(--fg)">• P(G) quy đổi: <tspan font-weight="800">${(pgDl / 100).toFixed(2)} mg/mL</tspan></text>
          <text x="330" y="97" font-size="9.1" fill="#0284c7">• Lượng lọc FL: <tspan font-weight="800">${fl.toFixed(0)} mg/phút</tspan></text>
          ${st >= 3 ? `<text x="330" y="117" font-size="9.1" font-weight="800" fill="#dc2626">• Bài xuất U·V: 30×2.5 = <tspan font-weight="800">75 mg/phút</tspan></text>` : `<text x="330" y="117" font-size="9.1" fill="#dc2626">• Đường niệu: <tspan font-weight="800">${exc > 0 ? 'Dương tính (+)' : 'Không có (0)'}</tspan></text>`}

          ${st === 4 ? `
            <rect x="330" y="140" width="164" height="76" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="412" y="160" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">TÁI HẤP THU TỐI ĐA (Tm)</text>
            <text x="412" y="186" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">400 − 75 = 325</text>
            <text x="412" y="204" text-anchor="middle" font-size="9" font-weight="750" fill="#ffffff">Đơn vị: mg/phút</text>
          ` : `
            <rect x="330" y="146" width="164" height="64" rx="7" fill="var(--card-alt)" stroke="var(--border)" />
            <text x="412" y="170" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">Khi đã có Glucose niệu:</text>
            <text x="412" y="192" text-anchor="middle" font-size="9.8" font-weight="800" fill="#059669">Tm = FL(G) − E(G)</text>
          `}

          ${stageBannerSvg(st, [
            'Kéo P(G) vượt qua ngưỡng ~260 mg/dL để thấy đường Tái hấp thu chạm trần nằm ngang Tm!',
            'Đổi đơn vị bắt buộc: P(G) = 320 mg/dL = 320 / 100 = 3.20 mg/mL.',
            'Tải lượng glucose lọc qua cầu thận: FL = 125 mL/phút × 3.20 mg/mL = 400 mg/phút.',
            'Tốc độ bài xuất glucose ra nước tiểu: E = 30.0 mg/mL × 2.50 mL/phút = 75 mg/phút.',
            'Chốt đáp số: Mức tái hấp thu tối đa Tm = 400 − 75 = 325 mg/phút!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🩸 <b>Thăm dò đường huyết P(G) = ${pgDl} mg/dL:</b> Tải lượng lọc vào bao Bowman là <code>${fl.toFixed(0)} mg/phút</code>.`
          : `⚖️ <b>Bảo toàn tại ống lượn gần:</b> <code>FL = ${fl.toFixed(0)} mg/phút</code> ${st >= 3 ? '• <code>E = 75 mg/phút</code>' : ''}.`;
      }
    });
  };

  // 404-3: Free-Water Clearance C(H2O) & ADH / Desmopressin Action on AQP2
  window.VARIANT_STAGE_CAPTIONS['404-3'] = {
    title: 'Ống Góp Tủy Thận, Kênh Nước Aquaporin-2 & Sự Đảo Dấu Hệ Số Thanh Thải Nước Tự Do C(H₂O)',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt độ cô đặc thẩm thấu nước tiểu <code>U(osm) (75..900 mOsm/L)</code> để quan sát <code>C(H₂O)</code> chuyển từ dương (mất nước) sang âm (giữ nước)!',
      '👣 <b>Bước 1/4:</b> Tổng lượng chất tan bài xuất bất biến <code>75 × 10.0 = 750 μOsm/phút</code> ⇒ <code>C(osm) = 750 / 300 = 2.50 mL/phút</code> cố định.',
      '🔎 <b>Bước 2/4:</b> Sau khi xịt Desmopressin mở kênh <code>AQP2</code> nâng <code>U(osm)₂ = 750 mOsm/L</code>, lưu lượng nước tiểu giảm 10 lần còn <code>V₂ = 750 / 750 = 1.00 mL/phút</code>.',
      '⚖️ <b>Bước 3/4:</b> Áp dụng định nghĩa <code>C(H₂O) = V₂ − C(osm) = 1.00 − 2.50</code> (chú ý bắt buộc giữ dấu âm <code>−</code>!).',
      '🎯 <b>Đáp án (Bước 4/4):</b> Hệ số thanh thải nước tự do sau điều trị là <b>C(H₂O) = −1.50 mL/phút</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['404-3'] = function (mountEl) {
    let uOsm = 150;
    createBioLabShell(mountEl, {
      ariaLabel: 'Mô hình kênh Aquaporin-2 ống góp và sự đảo dấu hệ số thanh thải nước tự do C(H2O)',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Độ thẩm thấu nước tiểu <code>U(osm)</code>: <b id="lbl-4043-u">150 mOsm/L</b></span>
          <span style="color:#0284c7;">P(osm) = 300 mOsm/L · Tải chất tan = 750 μOsm/phút</span>
        </div>
        <input id="sl-4043-u" type="range" class="ctrl-slider" min="75" max="900" step="25" value="150" />
      `,
      onStageChange(st, ctrls) {
        if (st === 1) uOsm = 75;
        else if (st >= 2) uOsm = 750;
        else if (st === 0 && uOsm === 750) uOsm = 150;
        const sl = ctrls.querySelector('#sl-4043-u');
        if (sl) sl.value = String(uOsm);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4043-u');
        sl.addEventListener('input', () => {
          uOsm = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-4043-u');
        if (lbl) lbl.textContent = uOsm + ' mOsm/L';
        const cOsm = 2.50;
        const vFlow = 750 / uOsm;
        const cH2O = vFlow - cOsm;
        const aqpCount = Math.min(5, Math.max(0, Math.round((uOsm - 75) / 150)));

        svg.innerHTML = `
          ${svgHeader('ỐNG GÓP TỦY THẬN (ADH–AQP2) & C(H₂O)', `U(osm) = ${uOsm} mOsm/L`)}
          <rect x="16" y="38" width="244" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="138" y="55" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">ỐNG GÓP TỦY THẬN &amp; KÊNH AQP2</text>

          <rect x="28" y="66" width="66" height="142" rx="6" fill="rgba(2,132,199,0.16)" stroke="#0284c7" />
          <text x="61" y="84" text-anchor="middle" font-size="8.9" font-weight="800" fill="#0284c7">Lòng ống</text>
          <text x="61" y="196" text-anchor="middle" font-size="8.9" font-weight="800" fill="var(--fg)">V=${vFlow.toFixed(2)}</text>

          <rect x="98" y="66" width="66" height="142" rx="6" fill="var(--card-alt)" stroke="var(--border-bright)" />
          <text x="131" y="82" text-anchor="middle" font-size="8.8" font-weight="750" fill="var(--fg)">Tế bào ống</text>
          <circle cx="131" cy="118" r="10" fill="none" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="2 2" />
          <circle cx="127" cy="115" r="2.2" fill="#059669" /><circle cx="135" cy="115" r="2.2" fill="#059669" /><circle cx="131" cy="122" r="2.2" fill="#059669" />
          <circle cx="131" cy="158" r="9" fill="none" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="2 2" />
          <circle cx="128" cy="158" r="2.2" fill="#059669" /><circle cx="134" cy="158" r="2.2" fill="#059669" />
          <path d="M 164 132 C 170 132, 170 144, 164 144" fill="none" stroke="#d97706" stroke-width="2" />
          <circle cx="171" cy="138" r="3.4" fill="#d97706" />
          ${Array.from({ length: aqpCount }).map((_, idx) => `
            <ellipse cx="98" cy="${104 + idx * 20}" rx="6" ry="4" fill="#059669" />
            <line x1="74" y1="${104 + idx * 20}" x2="176" y2="${104 + idx * 20}" stroke="#10b981" stroke-width="1.8" stroke-dasharray="3 2" />
            <polygon points="179,${104 + idx * 20} 173,${101 + idx * 20} 173,${107 + idx * 20}" fill="#10b981" />
          `).join('')}

          <rect x="168" y="66" width="80" height="142" rx="6" fill="rgba(217,119,6,0.16)" stroke="#d97706" />
          <line x1="172" y1="118" x2="244" y2="118" stroke="#d97706" stroke-width="1" stroke-dasharray="3 2" opacity="0.5" />
          <line x1="172" y1="148" x2="244" y2="148" stroke="#d97706" stroke-width="1" stroke-dasharray="3 2" opacity="0.5" />
          <line x1="172" y1="176" x2="244" y2="176" stroke="#d97706" stroke-width="1" stroke-dasharray="3 2" opacity="0.5" />
          <text x="208" y="84" text-anchor="middle" font-size="8.9" font-weight="800" fill="#d97706">Tủy ưu trương</text>
          <text x="208" y="102" text-anchor="middle" font-size="8.8" fill="var(--fg)">900–1200 mOsm</text>
          <text x="208" y="196" text-anchor="middle" font-size="8.9" font-weight="800" fill="#059669">Hút H₂O về máu</text>

          <rect x="270" y="38" width="236" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="388" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">THƯỚC ĐO C(H₂O) = V − C(osm)</text>
          <text x="282" y="77" font-size="9.1" fill="#0284c7">• C(osm) bất biến: <tspan font-weight="800">750 / 300 = 2.50 mL/p</tspan></text>
          <text x="282" y="96" font-size="9.1" fill="var(--fg)">• Lưu lượng nước tiểu V: <tspan font-weight="800">${vFlow.toFixed(2)} mL/p</tspan></text>

          <line x1="370" y1="108" x2="370" y2="142" stroke="var(--fg)" stroke-width="1.6" />
          <rect x="${cH2O >= 0 ? 370 : (370 + cH2O * 28).toFixed(1)}" y="116" width="${Math.min(120, Math.abs(cH2O) * 28).toFixed(1)}" height="16" rx="4" fill="${cH2O >= 0 ? '#dc2626' : '#059669'}" />
          <text x="316" y="114" text-anchor="middle" font-size="8.8" font-weight="750" fill="#059669">Giữ nước (−)</text>
          <text x="436" y="114" text-anchor="middle" font-size="8.8" font-weight="750" fill="#dc2626">Thải nước (+)</text>

          ${st === 4 ? `
            <rect x="282" y="150" width="212" height="68" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="388" y="169" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">THANH THẢI NƯỚC TỰ DO SAU XỊT THUỐC</text>
            <text x="388" y="195" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">1.00 − 2.50 = −1.50 mL/p</text>
            <text x="388" y="211" text-anchor="middle" font-size="8.9" font-weight="750" fill="#ffffff">(Dấu âm = thu hồi 1.5 mL nước cất/phút)</text>
          ` : `
            <text x="388" y="172" text-anchor="middle" font-size="9.4" font-weight="800" fill="${cH2O >= 0 ? '#dc2626' : '#059669'}">
              ${st === 0 && uOsm === 750 ? 'Đang cô đặc (C(H₂O) &lt; 0)' : `C(H₂O) = ${cH2O >= 0 ? '+' : ''}${cH2O.toFixed(2)} mL/phút`}
            </text>
            <text x="388" y="196" text-anchor="middle" font-size="9" fill="var(--muted)">Điểm đẳng trương U = P = 300 ⇒ C(H₂O) = 0</text>
          `}

          ${stageBannerSvg(st, [
            'Kéo U(osm) vượt mốc đẳng trương 300 mOsm/L để thấy thanh C(H₂O) đổi dấu từ đỏ (+) sang xanh (−)!',
            'Trước điều trị (75 mOsm/L, 10 mL/p): C(osm) = 2.50 mL/p và mất +7.50 mL/p nước tự do.',
            'Desmopressin mở AQP2 nâng U(osm)₂ = 750 mOsm/L ⇒ V₂ giảm xuống 750 / 750 = 1.00 mL/phút.',
            'Lấy V₂ − C(osm) = 1.00 − 2.50 (giữ nguyên dấu âm biểu thị tái hấp thu nước tự do!).',
            'Chốt đáp số: C(H₂O) = −1.50 mL/phút!'
          ])}
        `;
        readout.innerHTML = `💧 <b>Tại U<sub>osm</sub> = ${uOsm} mOsm/L:</b> Nước tiểu đang ${uOsm < 300 ? 'nhược trương so với máu (thải bớt nước tự do)' : (uOsm > 300 ? 'ưu trương cô đặc nhờ kênh AQP2 (thu hồi nước tự do)' : 'đẳng trương với huyết tương')}.`;
      }
    });
  };

  // 404-4: Endocrine Negative Feedback Loop TRH - TSH - T4 & TRH Stimulation Test
  window.VARIANT_STAGE_CAPTIONS['404-4'] = {
    title: 'Mạch Điều Khiển Phản Hồi Âm Trục Hạ Đồi (TRH) – Tuyến Yên (TSH) – Tuyến Giáp (T₄)',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt hoặc bấm chọn từng <code>Bệnh nhân 1..4</code> để quan sát nồng độ <code>T₄, TSH nền</code> và đáp ứng sau tiêm <code>TRH</code> ngoại sinh.',
      '👣 <b>Bước 1/4:</b> <b>Suy giáp nguyên phát (tại tuyến giáp)</b>: mất <code>T₄</code> tháo phanh phản hồi âm làm <code>TSH</code> nền rất cao và tăng vọt sau tiêm TRH ⇒ <b>Bệnh nhân 3</b>.',
      '🔎 <b>Bước 2/4:</b> <b>Suy giáp thứ phát (tại tuyến yên)</b>: tế bào hướng giáp hỏng nên <code>T₄↓, TSH↓</code> và tiêm <code>TRH</code> vẫn trơ không tăng ⇒ <b>Bệnh nhân 4</b>.',
      '⚖️ <b>Bước 3/4:</b> <b>Suy giáp tam phát (tại hạ đồi)</b>: thiếu TRH nội sinh nên <code>T₄↓, TSH↓</code>, nhưng tiêm <code>TRH</code> tuyến yên tăng tiết ngay ⇒ <b>Bệnh nhân 1</b> (còn Graves là <b>BN 2</b>).',
      '🎯 <b>Đáp án (Bước 4/4):</b> Ghép đúng thứ tự (Nguyên phát – Thứ phát – Tam phát – Cường giáp Graves) thu được mã <b>3412</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['404-4'] = function (mountEl) {
    let patId = 1; // 1..4
    const pats = {
      1: { t4: 'THẤP (↓)', tsh: 'THẤP (↓)', trhTest: 'TĂNG RÕ (↑)', site: 'Hạ đồi', col: '#7c3aed' },
      2: { t4: 'RẤT CAO (↑↑)', tsh: 'GẦN 0 (↓↓)', trhTest: 'KHÔNG TĂNG (0)', site: 'TRAb⁺ Giáp', col: '#dc2626' },
      3: { t4: 'THẤP (↓)', tsh: 'RẤT CAO (↑↑)', trhTest: 'TĂNG VỌT (↑↑)', site: 'Tuyến giáp', col: '#d97706' },
      4: { t4: 'THẤP (↓)', tsh: 'THẤP (↓)', trhTest: 'KHÔNG TĂNG (0)', site: 'Tuyến yên', col: '#0284c7' }
    };
    createBioLabShell(mountEl, {
      ariaLabel: 'Sơ đồ mạch phản hồi âm trục hạ đồi - tuyến yên - tuyến giáp ở 4 bệnh nhân',
      controlsHtml: `
        <div class="ctrl-row" style="gap:4px;">
          <span>Chọn hồ sơ xét nghiệm:</span>
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            ${[1, 2, 3, 4].map(k => `<button type="button" class="btn-strip-action" data-pbtn="${k}">Bệnh nhân ${k}</button>`).join('')}
          </div>
        </div>
        <input id="sl-4044-p" type="range" class="ctrl-slider" min="1" max="4" step="1" value="1" />
      `,
      onStageChange(st, ctrls) {
        if (st === 1) patId = 3;
        else if (st === 2) patId = 4;
        else if (st === 3) patId = 1;
        else if (st === 4) patId = 2;
        const sl = ctrls.querySelector('#sl-4044-p');
        if (sl) sl.value = String(patId);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4044-p');
        sl.addEventListener('input', () => {
          patId = parseInt(sl.value, 10);
          refresh();
        });
        ctrls.querySelectorAll('[data-pbtn]').forEach(b => {
          b.addEventListener('click', () => {
            patId = parseInt(b.getAttribute('data-pbtn'), 10);
            sl.value = String(patId);
            refresh();
          });
        });
      },
      render(svg, readout, st, ctrls) {
        ctrls.querySelectorAll('[data-pbtn]').forEach(b => {
          b.classList.toggle('active', parseInt(b.getAttribute('data-pbtn'), 10) === patId);
        });
        const p = pats[patId];

        svg.innerHTML = `
          ${svgHeader(`TRỤC HẠ ĐỒI – TUYẾN YÊN – GIÁP (BN ${patId})`, 'Nghiệm pháp TRH')}
          <rect x="16" y="38" width="246" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <rect x="74" y="48" width="130" height="32" rx="7" fill="var(--card-alt)" stroke="${st >= 3 && patId === 1 ? '#dc2626' : '#7c3aed'}" stroke-width="1.8" />
          <circle cx="88" cy="64" r="5" fill="#7c3aed" opacity="0.35" />
          <text x="145" y="68" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">VÙNG DƯỚI ĐỒI (TRH)</text>
          <line x1="139" y1="80" x2="139" y2="104" stroke="#059669" stroke-width="2" />
          <polygon points="139,107 135.5,101 142.5,101" fill="#059669" />
          <text x="150" y="96" font-size="8.8" font-weight="800" fill="#059669">+ TRH</text>

          <rect x="74" y="108" width="130" height="32" rx="7" fill="var(--card-alt)" stroke="${st >= 2 && patId === 4 ? '#dc2626' : '#0284c7'}" stroke-width="1.8" />
          <ellipse cx="86" cy="124" rx="4.5" ry="7" fill="#0284c7" opacity="0.4" />
          <ellipse cx="94" cy="124" rx="4" ry="6" fill="#0284c7" opacity="0.25" />
          <text x="146" y="128" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">THÙY TRƯỚC YÊN (TSH)</text>
          <line x1="232" y1="108" x2="206" y2="120" stroke="#0284c7" stroke-width="1.6" />
          <polygon points="204,121 210,116 211,122" fill="#0284c7" />
          <text x="234" y="106" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0284c7">Test TRH</text>

          <line x1="139" y1="140" x2="139" y2="164" stroke="#059669" stroke-width="2" />
          <polygon points="139,167 135.5,161 142.5,161" fill="#059669" />
          <text x="150" y="156" font-size="8.8" font-weight="800" fill="#059669">+ TSH</text>

          <rect x="74" y="168" width="130" height="32" rx="7" fill="var(--card-alt)" stroke="${st >= 1 && (patId === 3 || patId === 2) ? '#dc2626' : '#d97706'}" stroke-width="1.8" />
          <path d="M 83 176 C 79 176, 79 192, 84 192 L 88 186 L 92 192 C 97 192, 97 176, 93 176 L 88 183 Z" fill="rgba(217,119,6,0.45)" stroke="#d97706" stroke-width="1.2" />
          <text x="148" y="188" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">TUYẾN GIÁP (T₃ / T₄)</text>

          <path d="M 74 184 C 28 184, 28 64, 68 64" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 2" />
          <line x1="68" y1="59" x2="68" y2="69" stroke="#dc2626" stroke-width="2.2" />
          <path d="M 41 124 L 68 124" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 2" />
          <line x1="68" y1="119" x2="68" y2="129" stroke="#dc2626" stroke-width="2.2" />
          <text x="48" y="218" font-size="8.8" font-weight="800" fill="#dc2626">← Phản hồi âm (−) của T₄ tự do</text>

          <rect x="272" y="38" width="234" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="389" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="${p.col}">HỒ SƠ BỆNH NHÂN SỐ ${patId}</text>
          <text x="286" y="78" font-size="9.2" fill="var(--fg)">• T₄ tự do máu: <tspan font-weight="800">${p.t4}</tspan></text>
          <text x="286" y="98" font-size="9.2" fill="var(--fg)">• TSH nền lúc đói: <tspan font-weight="800">${p.tsh}</tspan></text>
          <text x="286" y="118" font-size="9.2" font-weight="800" fill="#0284c7">• Sau tiêm TRH: <tspan font-weight="800">TSH ${p.trhTest}</tspan></text>

          ${st === 4 ? `
            <rect x="284" y="136" width="210" height="82" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="389" y="155" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">MÃ CHẨN ĐOÁN 4 TẦNG BỆNH LÝ</text>
            <text x="389" y="176" text-anchor="middle" font-size="9.2" font-weight="750" fill="#ffffff">1.Giáp(3) · 2.Yên(4) · 3.Hạ đồi(1) · 4.Graves(2)</text>
            <text x="389" y="203" text-anchor="middle" font-size="13.5" font-weight="900" fill="#ffffff">Mã số: 3412</text>
          ` : `
            <rect x="284" y="142" width="210" height="70" rx="7" fill="var(--card-alt)" stroke="var(--border)" />
            <text x="389" y="164" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">Quy tắc khu trú tổn thương:</text>
            <text x="389" y="182" text-anchor="middle" font-size="8.9" fill="var(--muted)">T₄ ngược chiều TSH ⇒ Lỗi tại Giáp</text>
            <text x="389" y="198" text-anchor="middle" font-size="8.9" fill="var(--muted)">T₄ &amp; TSH cùng thấp ⇒ Thử bằng TRH</text>
          `}

          ${stageBannerSvg(st, [
            'Bấm hoặc kéo chọn Bệnh nhân 1..4 để đối chiếu bộ ba thông số [T₄, TSH nền, ΔTSH sau TRH].',
            '[1] Suy giáp nguyên phát (tại Giáp): T₄ thấp tháo phanh làm TSH rất cao ⇒ Bệnh nhân 3.',
            '[2] Suy giáp thứ phát (tại Tuyến yên): T₄ thấp, TSH thấp, tiêm TRH không tăng ⇒ Bệnh nhân 4.',
            '[3] Suy giáp tam phát (tại Hạ đồi): tiêm TRH làm TSH tăng rõ ⇒ BN 1; Graves (TRAb⁺) ⇒ BN 2.',
            'Chốt đáp số theo đúng thứ tự đề hỏi: Mã chẩn đoán là 3412!'
          ])}
        `;
        readout.innerHTML = `🏥 <b>Đang xem Bệnh nhân ${patId}:</b> <code>T₄ ${p.t4}</code> • <code>TSH nền ${p.tsh}</code> • Sau tiêm <code>TRH</code> ngoại sinh: <code>TSH ${p.trhTest}</code>.`;
      }
    });
  };

  // ==========================================================================
  // CHUYÊN ĐỀ 405: PHẢ HỆ KÉP, HOÁN VỊ TRÊN X & XÁC SUẤT HẬU NGHIỆM BAYES
  // ==========================================================================
  window.VIZ_STAGE_CAPTIONS_EXT['bio_405_complexped'] = [
    '🖼️ <b>Hình gốc (Bước 0/4):</b> Sơ đồ phả hệ 3 thế hệ xét đồng thời 2 bệnh độc lập (PKU trên NST thường &amp; Máu khó đông trên NST X). Kéo thanh trượt soi từng nhánh gia đình!',
    '👣 <b>Bước 1/4:</b> Bệnh PKU: cả hai bên nội – ngoại đều có bố mẹ bình thường sinh con <code>aa</code> ⇒ Anh Nam và Chị Mai đều có xác suất <code>2/3 Aa</code> ⇒ <code>P(con PKU) = (2/3)(2/3)(1/4) = 1/9</code>.',
    '🔎 <b>Bước 2/4:</b> Bệnh Hemophilia A trên X: Ông ngoại <code>I-3 (XʰY)</code> truyền chắc chắn <code>100% Xʰ</code> cho Chị Mai (<code>XᴴXʰ</code>); Anh Nam là <code>XᴴY</code> ⇒ <code>P(con Hemophilia) = 1/4</code>.',
    '⚖️ <b>Bước 3/4:</b> Biến cố "chỉ mắc đúng 1 trong 2 bệnh" gồm 2 trường hợp xung khắc: <code>(PKU &amp; không Hemo) + (không PKU &amp; Hemo)</code>.',
    '🎯 <b>Đáp án (Bước 4/4):</b> Cộng hai nhánh: <code>(1/9)(3/4) + (8/9)(1/4) = (3 + 8)/36</code> = <b>11/36</b>!'
  ];

  window.VIZ_REGISTRY['bio_405_complexped'] = function (mountEl) {
    let focusBranch = 0; // 0: full pedigree, 1: paternal PKU, 2: maternal Xh + PKU, 3: child 2x2 matrix
    createBioLabShell(mountEl, {
      ariaLabel: 'Sơ đồ cây phả hệ kép 3 thế hệ kết hợp bệnh PKU trên NST thường và Hemophilia A trên NST X',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Vùng phân tích trên cây phả hệ: <b id="lbl-405-b">Toàn bộ phả hệ 3 thế hệ</b></span>
        </div>
        <input id="sl-405-b" type="range" class="ctrl-slider" min="0" max="3" step="1" value="0" />
      `,
      onStageChange(st, ctrls) {
        focusBranch = Math.min(3, st);
        const sl = ctrls.querySelector('#sl-405-b');
        if (sl) sl.value = String(focusBranch);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-405-b');
        sl.addEventListener('input', () => {
          focusBranch = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const names = ['Toàn bộ phả hệ 3 thế hệ', 'Nhánh Nội & Ngoại: Bệnh PKU (NST thường)', 'Nhánh Ngoại: Bệnh Hemophilia A (NST X)', 'Ma trận 2×2 Xác suất Đứa con III-1'];
        const lbl = ctrls.querySelector('#lbl-405-b');
        if (lbl) lbl.textContent = names[focusBranch];

        svg.innerHTML = `
          ${svgHeader('PHẢ HỆ KÉP: PKU (NST 12) & HEMOPHILIA A (Xʰ)', ['Phả hệ 3 thế hệ', 'Nhánh PKU (NST 12)', 'Nhánh Hemophilia (Xʰ)', 'Ma trận 2×2 III-1'][focusBranch])}
          <rect x="16" y="38" width="278" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />

          <line x1="56" y1="68" x2="104" y2="68" stroke="var(--fg)" stroke-width="1.6" />
          <rect x="40" y="58" width="18" height="18" fill="var(--card-alt)" stroke="var(--fg)" stroke-width="1.8" />
          <circle cx="104" cy="67" r="9.5" fill="var(--card-alt)" stroke="var(--fg)" stroke-width="1.8" />
          <text x="49" y="54" text-anchor="middle" font-size="8.8" fill="var(--muted)">I-1</text>
          <text x="104" y="54" text-anchor="middle" font-size="8.8" fill="var(--muted)">I-2</text>

          <line x1="186" y1="68" x2="238" y2="68" stroke="var(--fg)" stroke-width="1.6" />
          <rect x="170" y="58" width="18" height="18" fill="#0284c7" stroke="var(--fg)" stroke-width="1.8" />
          <circle cx="238" cy="67" r="9.5" fill="var(--card-alt)" stroke="var(--fg)" stroke-width="1.8" />
          <text x="179" y="54" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0284c7">I-3(XʰY)</text>
          <text x="238" y="54" text-anchor="middle" font-size="8.8" fill="var(--muted)">I-4</text>

          <line x1="77" y1="68" x2="77" y2="102" stroke="var(--fg)" stroke-width="1.5" />
          <line x1="48" y1="102" x2="122" y2="102" stroke="var(--fg)" stroke-width="1.5" />
          <line x1="48" y1="102" x2="48" y2="116" stroke="var(--fg)" stroke-width="1.5" />
          <line x1="122" y1="102" x2="122" y2="116" stroke="var(--fg)" stroke-width="1.5" />

          <line x1="210" y1="68" x2="210" y2="102" stroke="var(--fg)" stroke-width="1.5" />
          <line x1="186" y1="102" x2="254" y2="102" stroke="var(--fg)" stroke-width="1.5" />
          <line x1="186" y1="102" x2="186" y2="116" stroke="var(--fg)" stroke-width="1.5" />
          <line x1="254" y1="102" x2="254" y2="116" stroke="var(--fg)" stroke-width="1.5" />

          <rect x="39" y="116" width="18" height="18" fill="#d97706" stroke="var(--fg)" stroke-width="1.8" />
          <text x="48" y="147" text-anchor="middle" font-size="8.8" font-weight="800" fill="#d97706">II-1(aa)</text>

          <rect x="113" y="116" width="18" height="18" fill="var(--card-alt)" stroke="#059669" stroke-width="2.2" />
          <text x="122" y="147" text-anchor="middle" font-size="9" font-weight="800" fill="#059669">Nam</text>

          <circle cx="254" cy="125" r="9.5" fill="#d97706" stroke="var(--fg)" stroke-width="1.8" />
          <text x="254" y="147" text-anchor="middle" font-size="8.8" font-weight="800" fill="#d97706">II-3(aa)</text>

          <circle cx="186" cy="125" r="9.5" fill="var(--card-alt)" stroke="#059669" stroke-width="2.2" />
          <text x="186" y="147" text-anchor="middle" font-size="9" font-weight="800" fill="#059669">Mai</text>

          <line x1="131" y1="125" x2="176" y2="125" stroke="#059669" stroke-width="2" />
          <line x1="154" y1="125" x2="154" y2="172" stroke="#059669" stroke-width="2" />
          <polygon points="154,170 166,182 154,194 142,182" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="2" />
          <text x="154" y="185.5" text-anchor="middle" font-size="9.5" font-weight="900" fill="var(--fg)">?</text>
          <text x="154" y="216" text-anchor="middle" font-size="8.9" fill="var(--muted)">Cam: PKU (aa) • Xanh dương: Hemophilia (XʰY)</text>

          <rect x="304" y="38" width="202" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="405" y="55" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">TÁCH 2 BỆNH PHÂN LY ĐỘC LẬP</text>
          <text x="314" y="77" font-size="8.9" fill="#d97706">• Bệnh PKU: ${st >= 1 ? '<tspan font-weight="800">P₁ = (2/3)(2/3)(1/4) = 1/9</tspan>' : 'Xét xác suất Aa của Nam &amp; Mai'}</text>
          <text x="316" y="96" font-size="9" fill="#0284c7">• Hemophilia: ${st >= 2 ? '<tspan font-weight="800">P₂ = 1/4 (từ XᴴY × XᴴXʰ)</tspan>' : 'Truy vết Xʰ từ Ông ngoại I-3'}</text>

          ${st >= 3 ? `
            <text x="316" y="118" font-size="9" font-weight="800" fill="#7c3aed">• Chỉ PKU: (1/9)×(3/4) = 3/36</text>
            <text x="316" y="136" font-size="9" font-weight="800" fill="#7c3aed">• Chỉ Hemo: (8/9)×(1/4) = 8/36</text>
          ` : ''}

          ${st === 4 ? `
            <rect x="316" y="148" width="178" height="70" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="405" y="167" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">XÁC SUẤT CHỈ MẮC ĐÚNG 1 BỆNH</text>
            <text x="405" y="194" text-anchor="middle" font-size="13.2" font-weight="900" fill="#ffffff">3/36 + 8/36 = 11/36</text>
            <text x="405" y="210" text-anchor="middle" font-size="8.8" font-weight="750" fill="#ffffff">(Tránh bẫy lấy 1 − 24/36 = 12/36!)</text>
          ` : ''}

          ${stageBannerSvg(st, [
            'Kéo thanh trượt để kiểm tra từng nhánh phả hệ bên nội (Nam) và bên ngoại (Mai).',
            'PKU: Nam (2/3 Aa) × Mai (2/3 Aa) ⇒ P(mắc PKU) = 1/9; P(không PKU) = 8/9.',
            'Hemophilia: Mai nhận 100% Xʰ từ bố I-3 ⇒ XᴴY × XᴴXʰ cho P(mắc Hemo) = 1/4.',
            'Chỉ mắc đúng 1 bệnh = (1/9)(3/4) + (8/9)(1/4) (loại trừ 1/36 mắc đồng thời cả 2 bệnh!).',
            'Chốt đáp số: P = 3/36 + 8/36 = 11/36!'
          ])}
        `;
        readout.innerHTML = `🧬 <b>Đang phân tích [${names[focusBranch]}]:</b> Nam và Mai đều khỏe mạnh (đã loại kiểu gen <code>aa</code> khỏi không gian mẫu của chính họ nên <code>P(Aa) = 2/3</code>).`;
      }
    });
  };

  // 405-2: Two Linked Traits on X Chromosome with Recombination (f = 10%)
  window.VARIANT_STAGE_CAPTIONS['405-2'] = {
    title: 'Phả Hệ Hai Bệnh Cùng Liên Kết Trên NST X Có Hoán Vị Gen (Mù Màu & Hemophilia)',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt tần số hoán vị gen <code>f (0..30%)</code> trên cặp NST <code>X</code> của Chị Lan để xem sự xuất hiện của con trai khỏe mạnh <code>XᴹᴴY</code>!',
      '👣 <b>Bước 1/4:</b> Truy vết pha liên kết: Chị Lan nhận <code>Xᵐᴴ</code> từ bố đẻ bị mù màu, và truyền <code>Xᴹʰ</code> cho con trai đầu lòng bị máu khó đông ⇒ Chị Lan chắc chắn 100% là <b>dị hợp chéo Xᵐᴴ / Xᴹʰ</b>!',
      '🔎 <b>Bước 2/4:</b> Với <code>f = 10%</code>, Chị Lan tạo 4 loại trứng: liên kết <code>Xᵐᴴ = Xᴹʰ = 45%</code>; hoán vị <code>Xᴹᴴ = Xᵐʰ = 5%</code>.',
      '⚖️ <b>Bước 3/4:</b> Anh Minh (<code>XᴹᴴY</code>) cho <code>50% Xᴹᴴ</code> (sinh <code>50%</code> con gái đều bình thường) và <code>50% Y</code> (chỉ ghép với trứng hoán vị <code>5% Xᴹᴴ</code> mới cho con trai bình thường: <code>2.5%</code>).',
      '🎯 <b>Đáp án (Bước 4/4):</b> Xác suất đứa con thứ hai không mắc cả hai bệnh là <code>50% + 2.5%</code> = <b>52.5%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['405-2'] = function (mountEl) {
    let fPct = 20;
    createBioLabShell(mountEl, {
      ariaLabel: 'Sơ đồ hoán vị hai bệnh liên kết trên nhiễm sắc thể giới tính X của người mẹ dị hợp chéo',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Tần số hoán vị giữa hai locus <code>m</code> và <code>h</code> trên X: <b id="lbl-4052-f">20% (20 cM)</b></span>
        </div>
        <input id="sl-4052-f" type="range" class="ctrl-slider" min="0" max="30" step="2" value="20" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 2) fPct = 10;
        else if (st === 0 && fPct === 10) fPct = 20;
        const sl = ctrls.querySelector('#sl-4052-f');
        if (sl) sl.value = String(fPct);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4052-f');
        sl.addEventListener('input', () => {
          fPct = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-4052-f');
        if (lbl) lbl.textContent = `${fPct}% (${fPct} cM)`;
        const recGam = fPct / 2;
        const parGam = (100 - fPct) / 2;
        const healthyBoy = 0.5 * recGam;
        const totHealthy = 50 + healthyBoy;

        svg.innerHTML = `
          ${svgHeader('LIÊN KẾT & HOÁN VỊ KÉP TRÊN NST X: Xᵐᴴ / Xᴹʰ × XᴹᴴY', `f = ${fPct}%`)}
          <rect x="16" y="38" width="240" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="136" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">PHẢ HỆ 3 ĐỜI &amp; HOÁN VỊ CHÉO TRÊN X</text>
          <rect x="44" y="64" width="16" height="16" fill="#d97706" stroke="var(--fg)" stroke-width="1.6" />
          <line x1="60" y1="72" x2="88" y2="72" stroke="var(--fg)" stroke-width="1.5" />
          <circle cx="96" cy="72" r="8" fill="var(--card-alt)" stroke="var(--fg)" stroke-width="1.6" />
          <text x="52" y="92" text-anchor="middle" font-size="8.6" font-weight="800" fill="#d97706">XᵐᴴY</text>

          <line x1="74" y1="72" x2="74" y2="108" stroke="var(--fg)" stroke-width="1.5" />
          <circle cx="74" cy="116" r="9" fill="var(--card-alt)" stroke="#7c3aed" stroke-width="2" />
          <circle cx="74" cy="116" r="3" fill="#7c3aed" />
          <text x="48" y="120" text-anchor="end" font-size="8.8" font-weight="800" fill="#7c3aed">Lan</text>

          <line x1="83" y1="116" x2="132" y2="116" stroke="var(--fg)" stroke-width="1.6" />
          <rect x="132" y="108" width="16" height="16" fill="var(--card-alt)" stroke="#059669" stroke-width="1.8" />
          <text x="154" y="120" font-size="8.8" font-weight="800" fill="#059669">Minh (XᴹᴴY)</text>

          <line x1="108" y1="116" x2="108" y2="138" stroke="var(--fg)" stroke-width="1.5" />
          <line x1="76" y1="138" x2="140" y2="138" stroke="var(--fg)" stroke-width="1.5" />
          <line x1="76" y1="138" x2="76" y2="148" stroke="var(--fg)" stroke-width="1.5" />
          <line x1="140" y1="138" x2="140" y2="148" stroke="var(--fg)" stroke-width="1.5" />
          <rect x="68" y="148" width="16" height="16" fill="#0284c7" stroke="var(--fg)" stroke-width="1.6" />
          <text x="76" y="175" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0284c7">Con 1: XᴹʰY</text>
          <polygon points="140,147 149,156 140,165 131,156" fill="rgba(16,185,129,0.22)" stroke="#059669" stroke-width="1.8" />
          <text x="140" y="175" text-anchor="middle" font-size="8.6" font-weight="800" fill="#059669">Con 2: ?</text>

          <path d="M 44 190 L 116 190 L 146 206 L 218 206" fill="none" stroke="#d97706" stroke-width="2.3" />
          <path d="M 44 206 L 116 206 L 146 190 L 218 190" fill="none" stroke="#0284c7" stroke-width="2.3" />
          <circle cx="58" cy="190" r="3.4" fill="#d97706" /><circle cx="204" cy="190" r="3.4" fill="#059669" />
          <circle cx="58" cy="206" r="3.4" fill="#059669" /><circle cx="204" cy="206" r="3.4" fill="#0284c7" />
          <text x="136" y="222" text-anchor="middle" font-size="8.8" font-weight="800" fill="#7c3aed">${st >= 1 ? 'Lan: Xᵐᴴ / Xᴹʰ ⇒ Trứng Xᴹᴴ = ' + recGam.toFixed(1) + '%' : 'Truy vết 2 NST X của Chị Lan...'}</text>

          <rect x="266" y="38" width="240" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="386" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">ĐỜI CON VỚI ANH MINH (XᴹᴴY)</text>
          <text x="278" y="78" font-size="9.1" fill="#059669">• Con gái (nhận 50% Xᴹᴴ bố): <tspan font-weight="800">50.0% khỏe</tspan></text>
          <text x="278" y="98" font-size="9.1" fill="#d97706">• Trai chỉ mù màu (XᵐᴴY): <tspan font-weight="800">${(0.5 * parGam).toFixed(1)}%</tspan></text>
          <text x="278" y="116" font-size="9.1" fill="#0284c7">• Trai chỉ Hemo (XᴹʰY): <tspan font-weight="800">${(0.5 * parGam).toFixed(1)}%</tspan></text>
          <text x="278" y="134" font-size="9.1" fill="#dc2626">• Trai mắc cả 2 bệnh (XᵐʰY): <tspan font-weight="800">${healthyBoy.toFixed(1)}%</tspan></text>

          ${st === 4 ? `
            <rect x="278" y="148" width="216" height="70" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="386" y="167" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">CON THỨ 2 KHÔNG MẮC CẢ HAI BỆNH</text>
            <text x="386" y="193" text-anchor="middle" font-size="13.2" font-weight="900" fill="#ffffff">50% + 2.5% = 52.5%</text>
            <text x="386" y="209" text-anchor="middle" font-size="8.8" font-weight="750" fill="#ffffff">(50% Gái + 2.5% Trai hoán vị XᴹᴴY)</text>
          ` : `
            <text x="386" y="176" text-anchor="middle" font-size="9.4" font-weight="800" fill="#059669">Trai khỏe mạnh (XᴹᴴY): ${healthyBoy.toFixed(1)}%</text>
            <text x="386" y="198" text-anchor="middle" font-size="9.2" fill="var(--muted)">Tổng con khỏe = 50% + 0.5 × (f / 2)</text>
          `}

          ${stageBannerSvg(st, [
            'Kéo tần số hoán vị f: nếu không có hoán vị (f = 0%), 100% con trai sinh ra đều mắc 1 bệnh!',
            'Từ bố XᵐᴴY và con trai đầu XᴹʰY suy ra chắc chắn 100% Chị Lan có kiểu gen chéo Xᵐᴴ / Xᴹʰ.',
            'Với f = 10%, giao tử hoán vị không mang bệnh Xᴹᴴ chiếm 10% / 2 = 5%.',
            'Xác suất sinh con trai khỏe XᴹᴴY là 50% (tinh trùng Y) × 5% = 2.5%, cộng 50% con gái khỏe.',
            'Chốt đáp số: P(con thứ hai không mắc cả hai bệnh) = 52.5%!'
          ])}
        `;
        readout.innerHTML = `🧬 <b>Tại tần số hoán vị f = ${fPct}%:</b> Tỉ lệ trứng liên kết là <code>${parGam.toFixed(1)}%</code> mỗi loại và trứng hoán vị là <code>${recGam.toFixed(1)}%</code> mỗi loại.`;
      }
    });
  };

  // 405-3: Bayesian Posterior Updating After k Healthy Children
  window.VARIANT_STAGE_CAPTIONS['405-3'] = {
    title: 'Đường Cong Cập Nhật Xác Suất Hậu Nghiệm Bayes Khi Đã Sinh k Người Con Khỏe Mạnh',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt số người con khỏe mạnh đã sinh liên tiếp <code>k (0..6)</code> để thấy xác suất người bố Anh Hùng mang gen bệnh <code>Aa</code> giảm dần!',
      '👣 <b>Bước 1/4:</b> Khi chưa sinh con (<code>k = 0</code>), xác suất tiền nghiệm của Anh Hùng là <code>P(AA) = 1/3</code> và <code>P(Aa) = 2/3</code> (còn mẹ Chị Thảo chắc chắn <code>100% Aa</code>).',
      '🔎 <b>Bước 2/4:</b> Với bằng chứng <code>E = "3 con đầu đều khỏe"</code>: khả năng nếu Hùng <code>AA</code> là <code>1³ = 1</code>; nếu Hùng <code>Aa</code> là <code>(3/4)³ = 27/64</code>.',
      '⚖️ <b>Bước 3/4:</b> Chuẩn hóa Bayes: <code>P(Hùng Aa | E) = [(2/3)(27/64)] / [(1/3)(1) + (2/3)(27/64)] = 54 / (64 + 54) = 27/59</code>!',
      '🎯 <b>Đáp án (Bước 4/4):</b> Xác suất đứa con thứ tư mắc bệnh xơ nang (<code>aa</code>) là <code>(27/59) × (1/4)</code> = <b>27/236</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['405-3'] = function (mountEl) {
    let kKids = 1;
    createBioLabShell(mountEl, {
      ariaLabel: 'Đồ thị cập nhật xác suất hậu nghiệm Bayes theo số người con khỏe mạnh đã sinh k',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Số người con đầu lòng liên tiếp khỏe mạnh <code>k</code>: <b id="lbl-4053-k">1 con khỏe</b></span>
          <span style="color:#0284c7;">Tiền nghiệm bố: 1/3 AA : 2/3 Aa · Mẹ: 100% Aa</span>
        </div>
        <input id="sl-4053-k" type="range" class="ctrl-slider" min="0" max="6" step="1" value="1" />
      `,
      onStageChange(st, ctrls) {
        if (st === 1) kKids = 0;
        else if (st >= 2) kKids = 3;
        else if (st === 0 && kKids === 3) kKids = 1;
        const sl = ctrls.querySelector('#sl-4053-k');
        if (sl) sl.value = String(kKids);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4053-k');
        sl.addEventListener('input', () => {
          kKids = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-4053-k');
        if (lbl) lbl.textContent = kKids + ' người con khỏe mạnh';
        const postAa = (k) => {
          const wAa = (2 / 3) * Math.pow(0.75, k);
          const wAA = (1 / 3) * 1;
          return wAa / (wAA + wAa);
        };
        const gx0 = 56, gy0 = 212, gw = 244, gh = 150;
        const sx = (k) => gx0 + (k / 6) * gw;
        const sy = (p) => gy0 - (p / 0.72) * gh;

        let pts = [];
        for (let k = 0; k <= 6; k++) {
          pts.push(`${sx(k).toFixed(1)},${sy(postAa(k)).toFixed(1)}`);
        }
        const curPost = postAa(kKids);
        const nextSick = curPost * 0.25;

        svg.innerHTML = `
          ${svgHeader('CẬP NHẬT HẬU NGHIỆM BAYES P(BỐ = Aa | k CON KHỎE)', `k = ${kKids} con khỏe`)}
          <line x1="${gx0}" y1="${gy0}" x2="${gx0 + gw + 8}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy0 - gh - 8}" stroke="var(--fg)" stroke-width="1.4" />
          ${[0.20, 27 / 59, 2 / 3].map(p => `<line x1="${gx0 - 4}" y1="${sy(p)}" x2="${gx0}" y2="${sy(p)}" stroke="var(--fg)" stroke-width="1.1" />`).join('')}
          <text x="${gx0 - 6}" y="${sy(2 / 3) + 3}" text-anchor="end" font-size="8.9" font-weight="800" fill="#0284c7">66.7%</text>
          <text x="${gx0 - 6}" y="${sy(27 / 59) + 3}" text-anchor="end" font-size="8.9" font-weight="800" fill="#d97706">45.8%</text>
          <text x="${gx0 - 6}" y="${sy(0.20) + 3}" text-anchor="end" font-size="8.9" fill="var(--muted)">20.0%</text>
          ${[0, 1, 2, 3, 4, 5, 6].map(k => `<line x1="${sx(k)}" y1="${gy0}" x2="${sx(k)}" y2="${gy0 + 4}" stroke="var(--fg)" stroke-width="1.1" /><text x="${sx(k)}" y="${gy0 + 14}" text-anchor="middle" font-size="9.0" fill="var(--fg)">${k}</text>`).join('')}
          <text x="${gx0 + gw / 2}" y="${gy0 + 26}" text-anchor="middle" font-size="9.2" font-weight="750" fill="var(--fg)">Số con đầu lòng khỏe mạnh liên tiếp (k)</text>

          <polyline fill="none" stroke="#0284c7" stroke-width="2.6" points="${pts.join(' ')}" />
          ${[0, 1, 2, 3, 4, 5, 6].map(k => `<circle cx="${sx(k)}" cy="${sy(postAa(k))}" r="${k === kKids ? '5.4' : '3.3'}" fill="${k === kKids ? '#10b981' : '#0284c7'}" stroke="#ffffff" stroke-width="1.3" />`).join('')}

          <rect x="314" y="38" width="192" height="194" rx="9" fill="var(--card)" stroke="var(--border)" />
          <text x="410" y="55" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">CÂN ĐỐI HỢP LÝ BAYES</text>
          <text x="326" y="77" font-size="9" fill="var(--fg)">• Nhánh H₁ (AA): (1/3) × 1 = <tspan font-weight="800">1/3</tspan></text>
          <text x="326" y="96" font-size="9" fill="#0284c7">• Nhánh H₂ (Aa): (2/3) × (3/4)^${kKids}</text>
          <text x="326" y="116" font-size="9.1" font-weight="800" fill="#d97706">• P(Bố Aa | ${kKids} khỏe) = <tspan font-weight="800">${(curPost * 100).toFixed(2)}%</tspan></text>
          ${st >= 3 ? `<text x="326" y="136" font-size="9.1" font-weight="800" fill="#7c3aed">• Tại k = 3: 54 / (64+54) = 27/59</text>` : ''}

          ${st === 4 ? `
            <rect x="326" y="148" width="168" height="70" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="410" y="167" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">CON THỨ 4 MẮC BỆNH XƠ NANG</text>
            <text x="410" y="194" text-anchor="middle" font-size="13.2" font-weight="900" fill="#ffffff">(27/59) × (1/4) = 27/236</text>
            <text x="410" y="210" text-anchor="middle" font-size="8.8" font-weight="750" fill="#ffffff">(≈ 11.44%, thấp hơn tiền nghiệm 1/6!)</text>
          ` : ''}

          ${stageBannerSvg(st, [
            'Kéo số con khỏe mạnh k từ 0 lên 6: mỗi con khỏe mạnh làm giảm khả năng bố mang Aa!',
            'Tiền nghiệm (k = 0): bố có 1/3 AA (64/192) và 2/3 Aa (128/192), nguy cơ con bệnh là 1/6.',
            'Sau k = 3 con khỏe: nhánh AA giữ nguyên 64/192, nhánh Aa nhân (3/4)³ còn 54/192.',
            'Chuẩn hóa Bayes: P(Bố Aa | 3 con khỏe) = 54 / (64 + 54) = 54/118 = 27/59.',
            'Chốt đáp số cho đứa con thứ tư: (27/59) × (1/4) = 27/236!'
          ])}
        `;
        const cleanExp = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶'][kKids] || '';
        svg.innerHTML = svg.innerHTML.replace(`(3/4)^${kKids}`, `(3/4)${cleanExp}`);
        readout.innerHTML = st === 0 && kKids === 3
          ? `🧮 <b>Tại k = 3 con khỏe mạnh:</b> Hãy chuẩn hóa hai trọng số <code>(1/3)×1</code> và <code>(2/3)×(27/64)</code> rồi nhân <code>1/4</code>!`
          : `📊 <b>Sau k = ${kKids} con khỏe:</b> Xác suất hậu nghiệm bố là <code>Aa</code> bằng <code>${(curPost * 100).toFixed(2)}%</code> ⇒ Nguy cơ con kế tiếp mắc bệnh là <code>${(nextSick * 100).toFixed(2)}%</code>.`;
      }
    });
  };

  // 405-4: Incomplete Penetrance (80%) + Bayesian Pedigree
  window.VARIANT_STAGE_CAPTIONS['405-4'] = {
    title: 'Độ Thấm Không Hoàn Toàn (80%) & Cây Xác Suất Hậu Nghiệm Bayes Cho Bệnh Trội Nhảy Cóc',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt độ thấm <code>π (50%..100%)</code> của alen trội <code>D</code> để thấy vì sao người bố không triệu chứng (Anh Khôi) vẫn có thể mang ẩn alen <code>D</code>!',
      '👣 <b>Bước 1/4:</b> Từ Ông Bình (<code>Dd</code>) × Bà Hoa (<code>dd</code>), trong 100 hợp tử giả định có <code>50 dd</code> (không bệnh) và <code>50 Dd</code> (gồm <code>40</code> phát bệnh + <code>10</code> không thấm ở <code>π = 80%</code>).',
      '🔎 <b>Bước 2/4:</b> Anh Khôi không triệu chứng nên nằm trong <code>50 + 10 = 60</code> trường hợp không bệnh ⇒ <code>P(Khôi = Dd | khỏe) = 10/60 = 1/6</code>!',
      '⚖️ <b>Bước 3/4:</b> Anh Khôi lấy Chị Ngọc (<code>dd</code>) ⇒ Xác suất truyền alen <code>D</code> cho con đầu lòng là <code>(1/6) × (1/2) = 1/12</code>.',
      '🎯 <b>Đáp án (Bước 4/4):</b> Nhân tiếp độ thấm <code>80% (4/5)</code> tại chính đứa con: <code>(1/12) × (4/5) = 4/60</code> = <b>1/15</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['405-4'] = function (mountEl) {
    let penPct = 65;
    createBioLabShell(mountEl, {
      ariaLabel: 'Cây xác suất Bayes cho alen trội có độ thấm không hoàn toàn 80 phần trăm',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Độ thấm lâm sàng <code>π</code> của alen trội <code>D</code>: <b id="lbl-4054-p">65%</b></span>
          <span style="color:#7c3aed;">Ông Bình (Dd) × Bà Hoa (dd) → Anh Khôi (không triệu chứng)</span>
        </div>
        <input id="sl-4054-p" type="range" class="ctrl-slider" min="50" max="100" step="5" value="65" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 1) penPct = 80;
        else if (st === 0 && penPct === 80) penPct = 65;
        const sl = ctrls.querySelector('#sl-4054-p');
        if (sl) sl.value = String(penPct);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4054-p');
        sl.addEventListener('input', () => {
          penPct = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-4054-p');
        if (lbl) lbl.textContent = penPct + '%';
        const pi = penPct / 100;
        const nonPen50 = 50 * (1 - pi);
        const pen50 = 50 * pi;
        const postDd = nonPen50 / (50 + nonPen50);
        const childSymp = postDd * 0.5 * pi;

        svg.innerHTML = `
          ${svgHeader('BỆNH TRỘI ĐỘ THẤM KHÔNG HOÀN TOÀN & CẬP NHẬT BAYES', `Độ thấm π = ${penPct}%`)}
          <rect x="16" y="38" width="252" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="142" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">PHÂN HOẠCH 100 HỢP TỬ &amp; PHẢ HỆ 3 ĐỜI</text>

          <rect x="28" y="68" width="114" height="30" rx="5" fill="#0284c7" />
          <text x="85" y="87" text-anchor="middle" font-size="9.0" font-weight="800" fill="#ffffff">50 dd (Khỏe)</text>

          <rect x="144" y="68" width="${Math.max(2, (112 * (1 - pi))).toFixed(1)}" height="30" rx="4" fill="#d97706" />
          <rect x="${(144 + 112 * (1 - pi)).toFixed(1)}" y="68" width="${(112 * pi).toFixed(1)}" height="30" rx="5" fill="#dc2626" />
          <text x="200" y="64" text-anchor="middle" font-size="8.7" font-weight="800" fill="#dc2626">50 Dd (${nonPen50.toFixed(0)} ẩn | ${pen50.toFixed(0)} bệnh)</text>

          <rect x="26" y="65" width="${(118 + 112 * (1 - pi)).toFixed(1)}" height="36" rx="6" fill="none" stroke="#10b981" stroke-width="2.2" stroke-dasharray="4 2" />
          <text x="116" y="114" text-anchor="middle" font-size="8.9" font-weight="800" fill="#059669">↑ Nhóm không triệu chứng (${(50 + nonPen50).toFixed(0)} phần)</text>

          <rect x="46" y="128" width="15" height="15" fill="#dc2626" stroke="var(--fg)" stroke-width="1.5" />
          <line x1="61" y1="135.5" x2="89" y2="135.5" stroke="var(--fg)" stroke-width="1.5" />
          <circle cx="97" cy="135.5" r="7.5" fill="var(--card-alt)" stroke="var(--fg)" stroke-width="1.5" />
          <line x1="75" y1="135.5" x2="75" y2="162" stroke="var(--fg)" stroke-width="1.5" />

          <rect x="67.5" y="162" width="15" height="15" fill="var(--card-alt)" stroke="#059669" stroke-width="2" />
          <circle cx="75" cy="169.5" r="2.6" fill="#d97706" />
          <text x="58" y="173" text-anchor="end" font-size="8.7" font-weight="800" fill="#059669">Khôi</text>
          <line x1="82.5" y1="169.5" x2="118" y2="169.5" stroke="var(--fg)" stroke-width="1.5" />
          <circle cx="126" cy="169.5" r="7.5" fill="var(--card-alt)" stroke="var(--fg)" stroke-width="1.5" />
          <text x="138" y="173" font-size="8.7" fill="var(--muted)">Ngọc(dd)</text>

          <line x1="101" y1="169.5" x2="101" y2="196" stroke="#059669" stroke-width="1.6" />
          <polygon points="101,196 110,205 101,214 92,205" fill="rgba(16,185,129,0.22)" stroke="#059669" stroke-width="1.8" />
          <line x1="186" y1="142" x2="216" y2="130" stroke="#0284c7" stroke-width="1.4" />
          <line x1="186" y1="142" x2="216" y2="154" stroke="#d97706" stroke-width="1.4" />
          <circle cx="186" cy="142" r="3" fill="#059669" />
          <circle cx="216" cy="130" r="3" fill="#0284c7" />
          <circle cx="216" cy="154" r="3" fill="#d97706" />
          ${st >= 2 ? `<text x="192" y="206" text-anchor="middle" font-size="9.0" font-weight="900" fill="#d97706">P(Khôi Dd) = 10/60 = 1/6</text>` : `<text x="192" y="206" text-anchor="middle" font-size="8.7" fill="var(--muted)">Nhánh dd vs Dd ẩn</text>`}

          <rect x="278" y="38" width="228" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="392" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">CHUỖI 3 MẮT XÍCH SANG ĐỜI CON</text>
          <text x="290" y="78" font-size="9.1" fill="#d97706">1) Bố (Khôi) mang ẩn Dd: <tspan font-weight="800">${(postDd * 100).toFixed(2)}%</tspan></text>
          <text x="290" y="99" font-size="9.1" fill="#0284c7">2) Truyền giao tử D cho con: <tspan font-weight="800">× 1/2 (50%)</tspan></text>
          <text x="290" y="120" font-size="9.1" fill="#7c3aed">3) Alen D thấm ra bệnh ở con: <tspan font-weight="800">× ${penPct}%</tspan></text>

          ${st === 4 ? `
            <rect x="290" y="140" width="204" height="76" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="392" y="160" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">CON BIỂU HIỆN BỆNH TRÊN LÂM SÀNG</text>
            <text x="392" y="187" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">(1/6)×(1/2)×(4/5) = 1/15</text>
            <text x="392" y="205" text-anchor="middle" font-size="8.8" font-weight="750" fill="#ffffff">(≈ 6.67% — bệnh trội nhảy cóc thế hệ!)</text>
          ` : `
            <rect x="290" y="146" width="204" height="62" rx="7" fill="var(--card-alt)" stroke="var(--border)" />
            <text x="392" y="170" text-anchor="middle" font-size="9.1" fill="var(--muted)">Chú ý độ thấm π tác động hai lần:</text>
            <text x="392" y="190" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">(1 − π) ở bố  &amp;  × π ở chính đứa con!</text>
          `}

          ${stageBannerSvg(st, [
            'Kéo độ thấm π lên 100% thử xem: phần cam biến mất và nguy cơ nhảy cóc thế hệ giảm về 0%!',
            'Tại π = 80%: trong 50 hợp tử Dd có 40 phát bệnh và 10 không thấm (cộng 50 dd = 60 người khỏe).',
            'Bayes: Anh Khôi không triệu chứng nên P(Khôi = Dd) = 10 / (50 + 10) = 1/6 (không phải 1/10!).',
            'Xác suất đứa con đầu lòng nhận kiểu gen Dd từ Khôi × Ngọc (dd) là (1/6) × (1/2) = 1/12.',
            'Chốt đáp số: Nhân độ thấm 80% (4/5) ở đứa con ⇒ (1/12) × (4/5) = 1/15!'
          ])}
        `;
        readout.innerHTML = st === 0 && penPct === 80
          ? `🩺 <b>Đang đặt π = 80%:</b> Hãy áp dụng chuẩn hóa Bayes trên khung xanh lá rồi nhân xác suất truyền alen và độ thấm ở con!`
          : `📊 <b>Với độ thấm π = ${penPct}%:</b> <code>P(Khôi Dd) = ${(postDd * 100).toFixed(2)}%</code> ⇒ Xác suất sinh con biểu hiện triệu chứng là <code>${(childSymp * 100).toFixed(2)}%</code>.`;
      }
    });
  };

  // ==========================================================================
  // CHUYÊN ĐỀ 406: CÂY PHÁT SINH CHỦNG LOẠI PARSIMONY & ĐA DẠNG SHANNON – SIMPSON
  // ==========================================================================
  window.VIZ_STAGE_CAPTIONS_EXT['bio_406_phylo'] = [
    '🖼️ <b>Hình gốc (Bước 0/4):</b> Chuyển đổi qua lại giữa 3 cấu trúc cây phát sinh chủng loại ứng viên <code>T₁, T₂, T₃</code> (có gốc tại <code>Outgroup O</code>) để so sánh sự phân bố đột biến!',
    '👣 <b>Bước 1/4:</b> Tách <code>17</code> vị trí không phân biệt cấu trúc cây (Kiểu 1: <code>12</code> vị trí chung <code>ABCD</code>; Kiểu 6 &amp; 7: <code>2 + 3 = 5</code> vị trí riêng) ⇒ Luôn tốn cố định <code>17 bước</code>.',
    '🔎 <b>Bước 2/4:</b> Kiểu 2 (<code>8</code> vị trí <code>BCD = 1</code>) khóa nhánh đơn ngành <code>{B, C, D}</code> tách khỏi <code>A</code> (chỉ tốn <code>8 × 1 = 8 bước</code>).',
    '⚖️ <b>Bước 3/4:</b> Trên cây <code>T₁: (O, (A, (D, (B, C))))</code>, Kiểu 3 (<code>6</code> vị trí <code>BC = 1</code>) tốn <code>1</code> bước; chỉ có Kiểu 4 (<code>3</code>) và Kiểu 5 (<code>2</code>) xung đột tốn <code>2</code> bước!',
    '🎯 <b>Đáp án (Bước 4/4):</b> Cây tối tiết kiệm <code>T₁</code> có tổng chiều dài tối thiểu <code>36 + (3 + 2)</code> = <b>41 bước đột biến</b>!'
  ];

  window.VIZ_REGISTRY['bio_406_phylo'] = function (mountEl) {
    let treeIdx = 2; // 1: T1 optimal (41), 2: T2 (44), 3: T3 (53)
    const trees = {
      1: { label: 'Cây T₁: (O, (A, (D, (B, C))))', tips: ['O', 'A', 'D', 'B', 'C'], infoSteps: 24, tot: 41, homoplasy: 'Kiểu 4 (3) + Kiểu 5 (2) = +5 phạt' },
      2: { label: 'Cây T₂: (O, (A, (C, (B, D))))', tips: ['O', 'A', 'C', 'B', 'D'], infoSteps: 27, tot: 44, homoplasy: 'Kiểu 3 (6) + Kiểu 5 (2) = +8 phạt' },
      3: { label: 'Cây T₃: (O, (B, (D, (A, C))))', tips: ['O', 'B', 'D', 'A', 'C'], infoSteps: 36, tot: 53, homoplasy: 'Phá vỡ {B,C,D} ⇒ +17 phạt!' }
    };
    createBioLabShell(mountEl, {
      ariaLabel: 'So sánh 3 cấu trúc cây phát sinh chủng loại theo nguyên lý tối tiết kiệm Maximum Parsimony',
      controlsHtml: `
        <div class="ctrl-row" style="gap:5px;">
          <span>Thử cấu trúc cây chủng loại:</span>
          <div style="display:flex;gap:5px;">
            <button type="button" class="btn-strip-action" data-tbtn="1">Cây T₁ (B,C)</button>
            <button type="button" class="btn-strip-action" data-tbtn="2">Cây T₂ (B,D)</button>
            <button type="button" class="btn-strip-action" data-tbtn="3">Cây T₃ (A,C)</button>
          </div>
        </div>
        <input id="sl-406-t" type="range" class="ctrl-slider" min="1" max="3" step="1" value="2" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 3) treeIdx = 1;
        else if (st === 0 && treeIdx === 1) treeIdx = 2;
        const sl = ctrls.querySelector('#sl-406-t');
        if (sl) sl.value = String(treeIdx);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-406-t');
        sl.addEventListener('input', () => {
          treeIdx = parseInt(sl.value, 10);
          refresh();
        });
        ctrls.querySelectorAll('[data-tbtn]').forEach(b => {
          b.addEventListener('click', () => {
            treeIdx = parseInt(b.getAttribute('data-tbtn'), 10);
            sl.value = String(treeIdx);
            refresh();
          });
        });
      },
      render(svg, readout, st, ctrls) {
        ctrls.querySelectorAll('[data-tbtn]').forEach(b => {
          b.classList.toggle('active', parseInt(b.getAttribute('data-tbtn'), 10) === treeIdx);
        });
        const tr = trees[treeIdx];
        const ys = [62, 100, 138, 176, 214];

        svg.innerHTML = `
          ${svgHeader('CÂY TỐI TIẾT KIỆM (OUTGROUP O)', tr.label)}
          <rect x="16" y="38" width="248" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <line x1="34" y1="108" x2="54" y2="108" stroke="var(--fg)" stroke-width="2.2" />
          <path d="M 54 ${ys[0]} L 54 148 M 54 ${ys[0]} L 216 ${ys[0]}" fill="none" stroke="#64748b" stroke-width="2" />
          <path d="M 54 148 L 94 148 M 94 ${ys[1]} L 94 170 M 94 ${ys[1]} L 216 ${ys[1]}" fill="none" stroke="#0284c7" stroke-width="2.2" />
          <path d="M 94 170 L 134 170 M 134 ${ys[2]} L 134 195 M 134 ${ys[2]} L 216 ${ys[2]}" fill="none" stroke="#0284c7" stroke-width="2.2" />
          <path d="M 134 195 L 174 195 M 174 ${ys[3]} L 174 ${ys[4]} M 174 ${ys[3]} L 216 ${ys[3]} M 174 ${ys[4]} L 216 ${ys[4]}" fill="none" stroke="#059669" stroke-width="2.5" />

          ${tr.tips.map((tp, idx) => `
            <circle cx="222" cy="${ys[idx]}" r="9" fill="${idx === 0 ? '#64748b' : (idx >= 3 ? '#059669' : '#0284c7')}" />
            <text x="222" y="${ys[idx] + 3.5}" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff">${tp}</text>
          `).join('')}

          <line x1="71" y1="140" x2="71" y2="156" stroke="#d97706" stroke-width="4" />
          <line x1="154" y1="187" x2="154" y2="203" stroke="#059669" stroke-width="3.4" />
          <line x1="194" y1="${ys[1] - 6}" x2="194" y2="${ys[1] + 6}" stroke="#0284c7" stroke-width="2.6" />
          <line x1="194" y1="${ys[2] - 6}" x2="194" y2="${ys[2] + 6}" stroke="#dc2626" stroke-width="2.6" />
          <line x1="194" y1="${ys[4] - 6}" x2="194" y2="${ys[4] + 6}" stroke="#dc2626" stroke-width="2.6" />
          <circle cx="54" cy="108" r="3" fill="#64748b" />
          <text x="74" y="135" text-anchor="middle" font-size="8.8" font-weight="800" fill="#d97706">+12</text>
          ${treeIdx <= 2 ? `<line x1="113" y1="162" x2="113" y2="178" stroke="#7c3aed" stroke-width="3.6" /><text x="114" y="157" text-anchor="middle" font-size="8.8" font-weight="800" fill="#7c3aed">+8</text>` : ''}

          <rect x="274" y="38" width="232" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="390" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">KIỂM TOÁN 36 VỊ TRÍ ĐỘT BIẾN</text>
          <text x="286" y="77" font-size="9.1" fill="var(--fg)">• Nền cố định (K1+K6+K7): <tspan font-weight="800">12 + 2 + 3 = 17 bước</tspan></text>
          <text x="286" y="97" font-size="9.1" fill="#0284c7">• Vị trí phân nhánh (19 site): <tspan font-weight="800">${st === 0 && treeIdx === 1 ? 'Đang tính...' : tr.infoSteps + ' bước'}</tspan></text>
          <text x="284" y="117" font-size="8.9" font-weight="750" fill="#dc2626">• Đồng quy: ${tr.homoplasy}</text>

          ${st === 4 ? `
            <rect x="286" y="136" width="208" height="80" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="390" y="156" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">CÂY TỐI TIẾT KIỆM TỐI ƯU (T₁)</text>
            <text x="390" y="184" text-anchor="middle" font-size="13.2" font-weight="900" fill="#ffffff">L(min) = 41 bước</text>
            <text x="390" y="203" text-anchor="middle" font-size="8.8" font-weight="750" fill="#ffffff">(36 cơ sở + 5 bước đồng quy &lt; 44, 53)</text>
          ` : `
            <rect x="286" y="142" width="208" height="68" rx="7" fill="var(--card-alt)" stroke="var(--border)" />
            <text x="390" y="166" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">Chiều dài cây đang chọn:</text>
            <text x="390" y="190" text-anchor="middle" font-size="11.2" font-weight="900" fill="#0284c7">${st === 0 && treeIdx === 1 ? 'So sánh T₁, T₂, T₃' : `L = ${tr.tot} bước đột biến`}</text>
          `}

          ${stageBannerSvg(st, [
            'Bấm chuyển giữa Cây T₁, T₂, T₃ để xem cấu trúc nào cần ít bước tiến hóa đồng quy nhất.',
            '17 vị trí không phân biệt cây (12 chung ABCD + 2 riêng A + 3 riêng C) luôn tốn 17 bước.',
            '8 vị trí Kiểu 2 (B=C=D=1) khóa chặt nhóm đơn ngành {B, C, D} tách khỏi loài A.',
            'Ghép chị em (B, C) trên Cây T₁ giữ được 6 vị trí Kiểu 3 (1 bước), chỉ phạt 3 + 2 = 5 vị trí.',
            'Chốt đáp số: Tổng số bước đột biến tối thiểu L(min) = 36 + 5 = 41 bước!'
          ])}
        `;
        readout.innerHTML = `🌳 <b>Đang kiểm tra ${tr.label}:</b> Nhóm chị em trong cùng là <code>(${tr.tips[3]}, ${tr.tips[4]})</code> • ${tr.homoplasy}.`;
      }
    });
  };

  // 406-2: UPGMA Clustering & Molecular Clock Dating
  window.VARIANT_STAGE_CAPTIONS['406-2'] = {
    title: 'Cây Đồng Hồ Phân Tử Siêu Mêtric UPGMA & Định Tuổi Tổ Tiên Chung Trên Đoạn Gen 900 bp',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo con trỏ thời gian ngược về quá khứ (<code>0..16 triệu năm trước</code>) để quan sát các nhánh <code>(M, N)</code>, <code>P</code> và <code>Q</code> lần lượt hội tụ!',
      '👣 <b>Bước 1/4:</b> Gom cặp gần nhất <code>(M, N)</code> ở <code>36 bp (4.0%)</code> ⇒ tiếp theo gộp <code>P</code> vào <code>{M, N}</code> ở <code>(77 + 85)/2 = 81 bp (9.0%)</code>.',
      '🔎 <b>Bước 2/4:</b> Gộp <code>Q</code> với cụm 3 loài <code>{M, N, P}</code> theo đúng chuẩn <b>UPGMA không trọng số</b>: <code>(116 + 124 + 138) / 3 = 126 bp</code> (tránh bẫy WPGMA <code>129 bp</code>!).',
      '⚖️ <b>Bước 3/4:</b> Trên đoạn <code>900 bp</code>, khoảng cách nút gốc là <code>126 / 900 = 14.0%</code>; hai nhánh tiến hóa song song phân ly với tốc độ <code>2r = 2 × 0.50% = 1.0% / triệu năm</code>.',
      '🎯 <b>Đáp án (Bước 4/4):</b> Thời điểm tổ tiên chung gần nhất của cả 4 loài bắt đầu phân ly là <code>14.0% / 1.0%</code> = <b>14.0 triệu năm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['406-2'] = function (mountEl) {
    let tMya = 6.0;
    createBioLabShell(mountEl, {
      ariaLabel: 'Cây đồng hồ phân tử UPGMA định tuổi phân ly của 4 loài thú M, N, P, Q',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Quét ngược trục thời gian địa chất: <b id="lbl-4062-t">6.0 triệu năm trước</b></span>
          <span style="color:#0284c7;">900 bp · r = 0.50% /nhánh/triệu năm</span>
        </div>
        <input id="sl-4062-t" type="range" class="ctrl-slider" min="0.0" max="16.0" step="0.5" value="6.0" />
      `,
      onStageChange(st, ctrls) {
        if (st === 1) tMya = 4.5;
        else if (st >= 3) tMya = 14.0;
        else if (st === 0 && Math.abs(tMya - 14.0) < 0.1) tMya = 6.0;
        const sl = ctrls.querySelector('#sl-4062-t');
        if (sl) sl.value = String(tMya);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4062-t');
        sl.addEventListener('input', () => {
          tMya = parseFloat(sl.value);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-4062-t');
        if (lbl) lbl.textContent = tMya.toFixed(1) + ' triệu năm trước';
        // x-axis time: 16 MYA at left x=42, 0 MYA (present) at right x=256
        const tx = (mya) => 252 - (mya / 16.0) * 208;
        const x0 = tx(0), xMN = tx(2.0), xMNP = tx(4.5), xRoot = tx(14.0);

        svg.innerHTML = `
          ${svgHeader('CÂY ĐỒNG HỒ PHÂN TỬ UPGMA (900 bp · 2r = 1.0%/TRIỆU NĂM)', `${tMya.toFixed(1)} triệu năm`)}
          <rect x="16" y="38" width="268" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <line x1="36" y1="208" x2="258" y2="208" stroke="var(--fg)" stroke-width="1.3" />
          ${[14, 10, 4.5, 2, 0].map(m => `<line x1="${tx(m)}" y1="205" x2="${tx(m)}" y2="211" stroke="var(--fg)" stroke-width="1.1" /><text x="${tx(m)}" y="221" text-anchor="middle" font-size="8.8" fill="var(--fg)">${m === 14 && st < 3 ? '?' : m}</text>`).join('')}
          ${[68, 102, 140, 182].map(yy => `<circle cx="${x0}" cy="${yy}" r="3.2" fill="#0284c7" />`).join('')}

          <path d="M ${x0} 68 L ${xMN} 68 L ${xMN} 102 L ${x0} 102" fill="none" stroke="#0284c7" stroke-width="2.4" />
          <path d="M ${xMN} 85 L ${xMNP} 85 L ${xMNP} 140 L ${x0} 140" fill="none" stroke="#059669" stroke-width="2.4" />
          <path d="M ${xMNP} 112.5 L ${xRoot} 112.5 L ${xRoot} 182 L ${x0} 182" fill="none" stroke="#7c3aed" stroke-width="2.5" />
          <line x1="30" y1="147" x2="${xRoot}" y2="147" stroke="#7c3aed" stroke-width="2.5" />

          <text x="${x0 + 8}" y="71" font-size="9.3" font-weight="850" fill="#0284c7">M</text>
          <text x="${x0 + 8}" y="105" font-size="9.3" font-weight="850" fill="#0284c7">N</text>
          <text x="${x0 + 8}" y="143" font-size="9.3" font-weight="850" fill="#059669">P</text>
          <text x="${x0 + 8}" y="185" font-size="9.3" font-weight="850" fill="#7c3aed">Q</text>

          <line x1="${tx(tMya)}" y1="48" x2="${tx(tMya)}" y2="208" stroke="#d97706" stroke-width="1.6" stroke-dasharray="3 2" />
          <circle cx="${xMN}" cy="85" r="4" fill="#0284c7" />
          <circle cx="${xMNP}" cy="112.5" r="4" fill="#059669" />
          <circle cx="${xRoot}" cy="147" r="4.8" fill="#7c3aed" />

          <rect x="294" y="38" width="212" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="400" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">GOM CỤM UPGMA CHUẨN</text>
          <text x="306" y="77" font-size="9.1" fill="#0284c7">• Nút (M,N): 36 bp (4%) ⇒ <tspan font-weight="800">2.0 Tr.năm</tspan></text>
          <text x="306" y="96" font-size="9.1" fill="#059669">• Nút (MNP): (77+85)/2 = 81 bp ⇒ <tspan font-weight="800">4.5</tspan></text>
          ${st >= 2 ? `
            <text x="306" y="117" font-size="9.1" font-weight="800" fill="#7c3aed">• Gốc {M,N,P}–{Q}: chia đều 3 cặp!</text>
            <text x="312" y="135" font-size="9.1" fill="var(--fg)">(116 + 124 + 138) / 3 = <tspan font-weight="800">126 bp (14%)</tspan></text>
          ` : `<text x="306" y="122" font-size="9.1" fill="var(--muted)">• Cẩn thận phân biệt UPGMA với WPGMA!</text>`}

          ${st === 4 ? `
            <rect x="306" y="148" width="188" height="70" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="400" y="167" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">TUỔI TỔ TIÊN CHUNG GẦN NHẤT</text>
            <text x="400" y="193" text-anchor="middle" font-size="12.8" font-weight="900" fill="#ffffff">14.0% / 1.0% = 14 triệu năm</text>
            <text x="400" y="209" text-anchor="middle" font-size="8.8" font-weight="750" fill="#ffffff">(Tốc độ 2 nhánh 2r = 1.0%/triệu năm)</text>
          ` : ''}

          ${stageBannerSvg(st, [
            'Kéo vạch thời gian ngược về quá khứ để đếm số dòng tổ tiên tồn tại ở từng kỷ địa chất.',
            'Cụm {M, N} gộp ở 36 bp (2.0 triệu năm); gộp tiếp P ở 81 bp (4.5 triệu năm).',
            'UPGMA lấy trung bình 3 cặp gốc (116 + 124 + 138) / 3 = 126 bp (không lấy WPGMA 129 bp!).',
            'Độ sai khác nút gốc 126 / 900 = 14.0%; hai nhánh cùng đột biến nên chia cho 2r = 1.0%.',
            'Chốt đáp số: Tổ tiên chung của 4 loài phân ly cách đây 14 triệu năm!'
          ])}
        `;
        const lineages = tMya < 2.0 ? 4 : (tMya < 4.5 ? 3 : (tMya < 14.0 ? 2 : 1));
        readout.innerHTML = `⏳ <b>Lát cắt cách đây ${tMya.toFixed(1)} triệu năm:</b> Trên cây tiến hóa đang có <code>${lineages}</code> dòng nhánh độc lập (độ phân ly tích lũy giữa hai nhánh bất kỳ tách từ mốc này là <code>${(1.0 * tMya).toFixed(1)}%</code>).`;
      }
    });
  };

  // 406-3: Shannon-Wiener Diversity Index H' & Pielou Evenness
  window.VARIANT_STAGE_CAPTIONS['406-3'] = {
    title: 'Đồ Thị Độ Phong Phú Loài & Chỉ Số Đa Dạng Entropy Shannon–Wiener H\' = −Σ pᵢ ln(pᵢ)',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt tỉ lệ lấn át của Loài ưu thế A (<code>p₁ = 0.25..0.85</code>, ba loài còn lại chia đều) để quan sát sự sụt giảm của <code>H\'</code>!',
      '👣 <b>Bước 1/4:</b> Rừng nguyên sinh I có phân bố cân đối <code>(0.40; 0.30; 0.20; 0.10)</code> (cùng <code>N = 200, S = 4</code> loài).',
      '🔎 <b>Bước 2/4:</b> Tính theo logarit tự nhiên <code>ln</code> (cơ số <code>e</code>): <code>H\'₁ = −(0.4 ln 0.4 + 0.3 ln 0.3 + 0.2 ln 0.2 + 0.1 ln 0.1) ≈ 1.2799</code>.',
      '⚖️ <b>Bước 3/4:</b> Rừng thứ sinh II bị Loài A độc chiếm <code>85% (0.85; 0.05; 0.05; 0.05)</code> ⇒ <code>H\'₂ = −(0.85 ln 0.85 + 3 × 0.05 ln 0.05) ≈ 0.5875</code>.',
      '🎯 <b>Đáp án (Bước 4/4):</b> Độ chênh lệch chỉ số đa dạng Shannon là <code>ΔH\' = 1.2799 − 0.5875</code> ≈ <b>0.692</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['406-3'] = function (mountEl) {
    let pDom = 0.55;
    createBioLabShell(mountEl, {
      ariaLabel: 'So sánh chỉ số đa dạng loài Shannon-Wiener giữa rừng nguyên sinh và rừng thứ sinh bị xáo trộn',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Thử mức độ độc chiếm của Loài A trong Rừng II <code>p₁</code>: <b id="lbl-4063-p">55%</b></span>
          <span style="color:#059669;">Rừng nguyên sinh I cố định: (40%, 30%, 20%, 10%)</span>
        </div>
        <input id="sl-4063-p" type="range" class="ctrl-slider" min="0.25" max="0.91" step="0.03" value="0.55" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 3) pDom = 0.85;
        else if (st === 0 && Math.abs(pDom - 0.85) < 0.01) pDom = 0.55;
        const sl = ctrls.querySelector('#sl-4063-p');
        if (sl) sl.value = String(pDom);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4063-p');
        sl.addEventListener('input', () => {
          pDom = parseFloat(sl.value);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-4063-p');
        if (lbl) lbl.textContent = (pDom * 100).toFixed(0) + '%';
        const p1 = [0.40, 0.30, 0.20, 0.10];
        const rem = (1 - pDom) / 3;
        const p2 = [pDom, rem, rem, rem];
        const calcH = (arr) => -arr.reduce((acc, p) => acc + (p > 0 ? p * Math.log(p) : 0), 0);
        const h1 = calcH(p1); // 1.279854
        const h2 = calcH(p2);

        const wPts1 = [0, 1, 2, 3].map(i => `${47 + i * 56},${(194 - p1[i] * 124).toFixed(1)}`).join(' ');
        const wPts2 = [0, 1, 2, 3].map(i => `${67 + i * 56},${(194 - p2[i] * 124).toFixed(1)}`).join(' ');

        svg.innerHTML = `
          ${svgHeader('SO SÁNH ĐA DẠNG ENTROPY SHANNON–WIENER H\' = −Σ pᵢ ln(pᵢ)', `S = 4 loài · N = 200 cây`)}
          <rect x="16" y="38" width="254" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="143" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">PHÂN BỐ ĐỘ PHONG PHÚ &amp; WHITTAKER</text>
          <line x1="30" y1="194" x2="254" y2="194" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="30" y1="66" x2="30" y2="194" stroke="var(--fg)" stroke-width="1.2" />
          ${['A', 'B', 'C', 'D'].map((sp, idx) => {
            const bx = 38 + idx * 56;
            const bh1 = p1[idx] * 124;
            const bh2 = p2[idx] * 124;
            return `
              <rect x="${bx}" y="${(194 - bh1).toFixed(1)}" width="18" height="${bh1.toFixed(1)}" rx="3" fill="#059669" opacity="0.82" />
              <rect x="${bx + 20}" y="${(194 - bh2).toFixed(1)}" width="18" height="${bh2.toFixed(1)}" rx="3" fill="#d97706" opacity="0.82" />
              <line x1="${bx + 19}" y1="194" x2="${bx + 19}" y2="198" stroke="var(--fg)" stroke-width="1.1" />
              <text x="${bx + 19}" y="209" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Loài ${sp}</text>
            `;
          }).join('')}
          <polyline fill="none" stroke="#047857" stroke-width="1.9" points="${wPts1}" />
          <polyline fill="none" stroke="#b45309" stroke-width="1.9" stroke-dasharray="3 2" points="${wPts2}" />
          ${[0, 1, 2, 3].map(i => `
            <circle cx="${47 + i * 56}" cy="${(194 - p1[i] * 124).toFixed(1)}" r="3.2" fill="#059669" stroke="#ffffff" stroke-width="1" />
            <circle cx="${67 + i * 56}" cy="${(194 - p2[i] * 124).toFixed(1)}" r="3.2" fill="#d97706" stroke="#ffffff" stroke-width="1" />
          `).join('')}
          <text x="143" y="224" text-anchor="middle" font-size="8.8" fill="var(--muted)">Xanh lá: Rừng nguyên sinh I • Cam: Rừng thứ sinh II</text>

          <rect x="280" y="38" width="226" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="393" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">CHỈ SỐ SHANNON (DÙNG ln CƠ SỐ e)</text>
          <text x="292" y="77" font-size="9.1" fill="#059669">• H'(max lý thuyết) = ln(4) ≈ <tspan font-weight="800">1.386</tspan></text>
          <text x="292" y="98" font-size="9.1" font-weight="800" fill="#059669">• Rừng I (80,60,40,20): <tspan font-weight="800">${st >= 2 ? 'H\'₁ ≈ 1.280' : '−Σ pᵢ ln(pᵢ)'}</tspan></text>
          <text x="292" y="119" font-size="9.1" font-weight="800" fill="#d97706">• Rừng II đang xét: <tspan font-weight="800">${st === 0 && Math.abs(pDom - 0.85) < 0.01 ? 'Đang ẩn' : `H'₂ ≈ ${h2.toFixed(3)}`}</tspan></text>

          ${st === 4 ? `
            <rect x="292" y="138" width="202" height="78" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="393" y="158" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">ĐỘ SUY GIẢM ĐA DẠNG ΔH' = H'₁ − H'₂</text>
            <text x="393" y="185" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">1.2799 − 0.5875 ≈ 0.692</text>
            <text x="393" y="203" text-anchor="middle" font-size="8.8" font-weight="750" fill="#ffffff">(Tránh bẫy bấm log₁₀ ra 0.301!)</text>
          ` : `
            <rect x="292" y="146" width="202" height="62" rx="7" fill="var(--card-alt)" stroke="var(--border)" />
            <text x="393" y="168" text-anchor="middle" font-size="9.1" fill="var(--fg)">Độ đồng đều Pielou J' = H' / ln(4):</text>
            <text x="393" y="189" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0284c7">Rừng I: 92.3%  vs  Rừng II: ${(h2 / Math.log(4) * 100).toFixed(1)}%</text>
          `}

          ${stageBannerSvg(st, [
            'Kéo tỉ lệ Loài A từ 25% (đồng đều cực đại H\' = 1.386) lên 85% để xem H\' lao dốc!',
            'Rừng nguyên sinh I có tần số tương đối (0.40; 0.30; 0.20; 0.10).',
            'Tính đúng bằng ln (cơ số e): H\'₁ = 0.3665 + 0.3612 + 0.3219 + 0.2303 = 1.2799.',
            'Rừng thứ sinh II (0.85; 0.05; 0.05; 0.05): H\'₂ = 0.1381 + 3 × 0.1498 = 0.5875.',
            'Chốt đáp số: ΔH\' = 1.2799 − 0.5875 ≈ 0.692!'
          ])}
        `;
        readout.innerHTML = `🌳 <b>Khảo sát độ đồng đều:</b> Dù cả hai rừng đều có đủ <code>S = 4 loài</code>, khi một loài lấn át ở mức <code>${(pDom * 100).toFixed(0)}%</code> thì độ đồng đều Pielou giảm xuống còn <code>${(h2 / Math.log(4) * 100).toFixed(1)}%</code>.`;
      }
    });
  };

  // 406-4: Robert Paine Keystone Predator & Finite-Sample Simpson Diversity D
  window.VARIANT_STAGE_CAPTIONS['406-4'] = {
    title: 'Thí Nghiệm Sao Biển Chủ Chốt Pisaster & Chỉ Số Đa Dạng Simpson Mẫu Hữu Hạn (N = 50)',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt số cá thể vẹm xanh độc chiếm mặt đá trong ô <code>N = 50</code> cá thể sau khi loại bỏ sao biển săn mồi <i>Pisaster</i>!',
      '👣 <b>Bước 1/4:</b> Mẫu hữu hạn không hoàn lại có mẫu số chung <code>N(N − 1) = 50 × 49 = 2450</code>.',
      '🔎 <b>Bước 2/4:</b> Lô đối chứng có sao biển <code>(18, 13, 11, 8)</code>: <code>Σ₁ = 18×17 + 13×12 + 11×10 + 8×7 = 628 ⇒ D₁ = 1 − 628/2450</code>.',
      '⚖️ <b>Bước 3/4:</b> Lô loại sao biển <code>(45, 5)</code>: <code>Σ₂ = 45×44 + 5×4 = 2000 ⇒ D₂ = 1 − 2000/2450</code>.',
      '🎯 <b>Đáp án (Bước 4/4):</b> Độ suy giảm chỉ số Simpson là <code>ΔD = (2000 − 628) / 2450 = 1372 / 2450 = 14/25</code> = <b>0.56</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['406-4'] = function (mountEl) {
    let nMussel = 32;
    createBioLabShell(mountEl, {
      ariaLabel: 'Mô hình thí nghiệm loài chủ chốt vùng triều của Robert Paine và chỉ số Simpson mẫu hữu hạn',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Số con vẹm xanh trong mẫu <code>N = 50</code> khi vắng sao biển: <b id="lbl-4064-m">32 / 50</b></span>
          <span style="color:#059669;">Đối chứng có sao biển: (18, 13, 11, 8)</span>
        </div>
        <input id="sl-4064-m" type="range" class="ctrl-slider" min="20" max="48" step="1" value="32" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 3) nMussel = 45;
        else if (st === 0 && nMussel === 45) nMussel = 32;
        const sl = ctrls.querySelector('#sl-4064-m');
        if (sl) sl.value = String(nMussel);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4064-m');
        sl.addEventListener('input', () => {
          nMussel = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-4064-m');
        if (lbl) lbl.textContent = `${nMussel} vẹm + ${50 - nMussel} hà biển`;
        const sum1 = 628; // 18*17 + 13*12 + 11*10 + 8*7
        const d1 = 1 - sum1 / 2450;
        const nBarn = 50 - nMussel;
        const sum2 = nMussel * (nMussel - 1) + nBarn * (nBarn - 1);
        const d2 = 1 - sum2 / 2450;

        // Render 25 representative tiles for the Removal Quadrat
        const tiles = Array.from({ length: 25 }).map((_, idx) => {
          const r = Math.floor(idx / 5), c = idx % 5;
          const isMussel = idx < Math.round(nMussel / 2);
          return `<circle cx="${46 + c * 38}" cy="${82 + r * 28}" r="9.5" fill="${isMussel ? '#0284c7' : '#d97706'}" />`;
        }).join('');

        svg.innerHTML = `
          ${svgHeader('LOÀI CHỦ CHỐT PISASTER & ĐA DẠNG SIMPSON', `N(N − 1) = 2450`)}
          <rect x="16" y="38" width="214" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="123" y="55" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">Ô VÙNG TRIỀU VẮNG SAO BIỂN</text>
          ${tiles}
          <text x="123" y="218" text-anchor="middle" font-size="8.9" fill="var(--muted)">Xanh: Vẹm Mytilus • Cam: Hà biển</text>

          <rect x="240" y="38" width="266" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="373" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">CHỈ SỐ SIMPSON D = 1 − Σ nᵢ(nᵢ−1)/2450</text>
          <text x="252" y="77" font-size="9.1" fill="#059669">• Có sao biển (18,13,11,8): ${st >= 2 ? '<tspan font-weight="800">Σ₁ = 628 (D₁ ≈ 0.744)</tspan>' : '4 loài cân bằng'}</text>
          <text x="252" y="97" font-size="9.1" fill="#0284c7">• Vắng sao biển (${nMussel}, ${nBarn}): <tspan font-weight="800">Σ₂ = ${sum2} (D₂ ≈ ${d2.toFixed(3)})</tspan></text>
          ${st >= 2 ? `<text x="252" y="118" font-size="9.1" font-weight="800" fill="#7c3aed">• Hiệu số: ΔD = (Σ₂ − Σ₁) / 2450</text>` : ''}

          ${st === 4 ? `
            <rect x="252" y="136" width="242" height="80" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="373" y="156" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">ĐỘ SUY GIẢM ĐA DẠNG SIMPSON ΔD</text>
            <text x="373" y="184" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">1372 / 2450 = 14/25 = 0.56</text>
            <text x="373" y="203" text-anchor="middle" font-size="8.8" font-weight="750" fill="#ffffff">(Chính xác tuyệt đối cho mẫu hữu hạn N = 50)</text>
          ` : `
            <rect x="252" y="144" width="242" height="64" rx="7" fill="var(--card-alt)" stroke="var(--border)" />
            <text x="373" y="168" text-anchor="middle" font-size="9.1" fill="var(--fg)">Ý nghĩa xác suất của chỉ số Simpson D:</text>
            <text x="373" y="188" text-anchor="middle" font-size="9" fill="var(--muted)">Xác suất rút 2 cá thể không hoàn lại khác loài!</text>
          `}

          ${stageBannerSvg(st, [
            'Kéo số lượng vẹm xanh tăng dần lên 45 để mô phỏng hiện tượng độc chiếm loại trừ cạnh tranh!',
            'Mẫu hữu hạn không hoàn lại N = 50 có mẫu số N(N − 1) = 50 × 49 = 2450 (không phải 2500!).',
            'Lô đối chứng có sao biển (18, 13, 11, 8): Σ nᵢ(nᵢ − 1) = 306 + 156 + 110 + 56 = 628.',
            'Lô loại sao biển (45, 5): Σ nᵢ(nᵢ − 1) = 45×44 + 5×4 = 1980 + 20 = 2000.',
            'Chốt đáp số: ΔD = (2000 − 628) / 2450 = 1372 / 2450 = 28/50 = 0.56!'
          ])}
        `;
        readout.innerHTML = `⭐ <b>Vai trò loài chủ chốt Pisaster:</b> Khi vẹm xanh tăng lên <code>${nMussel}/50</code> cá thể, xác suất rút ngẫu nhiên 2 cá thể khác loài giảm từ <code>74.37%</code> xuống chỉ còn <code>${(d2 * 100).toFixed(2)}%</code>.`;
      }
    });
  };

  // ==========================================================================
  // CHUYÊN ĐỀ 307: SINH TRƯỞNG VI SINH VẬT, ĐẾM KHUẨN LẠC CFU/mL & CHEMOSTAT
  // ==========================================================================
  window.VIZ_STAGE_CAPTIONS_EXT['bio_307_microcfu'] = [
    '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt thời gian nuôi cấy <code>t (0..180 phút)</code> để theo dõi vi khuẩn <i>E. coli</i> chuyển từ pha tiềm phát (Lag) sang pha lũy thừa (Log) trên đồ thị bán logarit!',
    '👣 <b>Bước 1/4:</b> Trong <code>40 phút</code> đầu tiên (pha Lag), tế bào tổng hợp enzyme thích nghi chưa phân chia nên số lượng giữ nguyên <code>N = N₀ = 2.5 × 10⁴</code> tế bào.',
    '🔎 <b>Bước 2/4:</b> Thời gian thực sự phân chia ở pha Log là <code>t_log = 180 − 40 = 140 phút</code>; với thời gian thế hệ <code>g = 20 phút</code>, quần thể trải qua đúng <code>n = 140 / 20 = 7</code> lần phân đôi!',
    '⚖️ <b>Bước 3/4:</b> Hệ số nhân số lượng qua 7 thế hệ trực phân là <code>2⁷ = 128</code> lần (tránh bẫy lấy <code>180 / 20 = 9</code> thế hệ quên trừ pha Lag!).',
    '🎯 <b>Đáp án (Bước 4/4):</b> Tổng số tế bào sau 3 giờ là <code>2.5 × 10⁴ × 128 = 3.20 × 10⁶</code> = <b>3.2 triệu tế bào</b>!'
  ];
  window.VIZ_STAGE_CAPTIONS_EXT[307] = window.VIZ_STAGE_CAPTIONS_EXT['bio_307_microcfu'];

  window.VIZ_REGISTRY['bio_307_microcfu'] = function (mountEl) {
    let tMin = 100;
    createBioLabShell(mountEl, {
      ariaLabel: 'Đồ thị bán logarit sinh trưởng vi khuẩn E. coli qua pha Lag 40 phút và pha Log 7 thế hệ',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Thời gian nuôi cấy <i>E. coli</i> <code>t</code>: <b id="lbl-307-t">100 phút</b></span>
          <span style="color:#0284c7;">N₀ = 2.5×10⁴ · Lag = 40p · g = 20p</span>
        </div>
        <input id="sl-307-t" type="range" class="ctrl-slider" min="0" max="180" step="10" value="100" />
      `,
      onStageChange(st, ctrls) {
        if (st === 1) tMin = 40;
        else if (st === 2) tMin = 120;
        else if (st === 3) tMin = 160;
        else if (st === 4) tMin = 180;
        else if (st === 0 && tMin === 180) tMin = 100;
        const sl = ctrls.querySelector('#sl-307-t');
        if (sl) sl.value = String(tMin);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-307-t');
        sl.addEventListener('input', () => {
          tMin = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-307-t');
        if (lbl) lbl.textContent = `${tMin} phút`;
        const nGen = tMin <= 40 ? 0 : (tMin - 40) / 20;
        const nCells = 2.5e4 * Math.pow(2, nGen);
        const logN = Math.log10(nCells);

        const gx0 = 56, gy0 = 210, gw = 238, gh = 148;
        const sx = (t) => gx0 + (t / 180) * gw;
        const sy = (lg) => gy0 - ((lg - 4.0) / 2.8) * gh; // log10 N from 4.0 to 6.8

        const log0 = Math.log10(2.5e4); // 4.3979
        const logEnd = Math.log10(3.2e6); // 6.5051
        const genTicks = [0, 1, 2, 3, 4, 5, 6, 7].map(g => {
          const tt = 40 + g * 20;
          const lg = Math.log10(2.5e4 * Math.pow(2, g));
          return `<circle cx="${sx(tt).toFixed(1)}" cy="${sy(lg).toFixed(1)}" r="3.1" fill="${tt <= tMin ? '#059669' : '#94a3b8'}" />`;
        }).join('');

        svg.innerHTML = `
          ${svgHeader('ĐƯỜNG CONG BÁN LOGARIT SINH TRƯỞNG E. COLI: log₁₀ N(t)', `t = ${tMin} phút`)}
          <line x1="${gx0}" y1="${gy0}" x2="${gx0 + gw + 8}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy0 - gh - 8}" stroke="var(--fg)" stroke-width="1.4" />
          ${[4.40, 5.50, 6.51].map(lg => `<line x1="${gx0 - 4}" y1="${sy(lg)}" x2="${gx0}" y2="${sy(lg)}" stroke="var(--fg)" stroke-width="1.1" />`).join('')}
          ${[0, 40, 80, 120, 160, 180].map(t => `<line x1="${sx(t)}" y1="${gy0}" x2="${sx(t)}" y2="${gy0 + 4}" stroke="var(--fg)" stroke-width="1.1" /><text x="${sx(t)}" y="${gy0 + 14}" text-anchor="middle" font-size="8.8" fill="${t === 40 ? '#d97706' : 'var(--fg)'}" font-weight="${t === 40 || t === 180 ? '800' : '400'}">${t}</text>`).join('')}
          <text x="${gx0 - 6}" y="${sy(log0) + 3}" text-anchor="end" font-size="8.8" font-weight="800" fill="#d97706">4.40</text>
          <text x="${gx0 - 6}" y="${sy(5.50) + 3}" text-anchor="end" font-size="8.8" fill="var(--muted)">5.50</text>
          <text x="${gx0 - 6}" y="${sy(logEnd) + 3}" text-anchor="end" font-size="8.8" font-weight="800" fill="#059669">6.51</text>
          <text x="${gx0 + gw / 2}" y="${gy0 + 26}" text-anchor="middle" font-size="9.1" font-weight="750" fill="var(--fg)">Thời gian nuôi cấy t (phút) ở 37 °C</text>

          <line x1="${sx(40)}" y1="54" x2="${sx(40)}" y2="${gy0}" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3 2" />
          <polyline fill="none" stroke="#d97706" stroke-width="2.8" points="${sx(0)},${sy(log0)} ${sx(40)},${sy(log0)}" />
          <polyline fill="none" stroke="#0284c7" stroke-width="2.7" points="${sx(40)},${sy(log0)} ${sx(180)},${sy(logEnd)}" />
          ${genTicks}
          <text x="${sx(20)}" y="${sy(log0) - 9}" text-anchor="middle" font-size="8.8" font-weight="800" fill="#d97706">Lag (40p)</text>
          <text x="${sx(108)}" y="${sy(5.85)}" font-size="8.9" font-weight="800" fill="#0284c7">Pha Log (g = 20p)</text>

          <line x1="${sx(tMin)}" y1="${gy0}" x2="${sx(tMin)}" y2="${sy(logN)}" stroke="#10b981" stroke-width="1.4" stroke-dasharray="3 2" />
          <circle cx="${sx(tMin)}" cy="${sy(logN)}" r="5.2" fill="#10b981" stroke="#ffffff" stroke-width="1.6" />

          <rect x="312" y="38" width="194" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="409" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">TRỰC PHÂN ĐÔI TẾ BÀO (2ⁿ)</text>
          <ellipse cx="348" cy="78" rx="16" ry="7.5" fill="rgba(2,132,199,0.22)" stroke="#0284c7" stroke-width="1.6" />
          <ellipse cx="348" cy="78" rx="6" ry="3" fill="none" stroke="#0284c7" stroke-width="1" />
          <path d="M 326 78 Q 330 74 332 78" fill="none" stroke="#0284c7" stroke-width="1.2" />
          <line x1="368" y1="78" x2="388" y2="70" stroke="#059669" stroke-width="1.5" />
          <line x1="368" y1="78" x2="388" y2="86" stroke="#059669" stroke-width="1.5" />
          <ellipse cx="406" cy="69" rx="14" ry="6.5" fill="rgba(16,185,129,0.24)" stroke="#059669" stroke-width="1.5" />
          <ellipse cx="406" cy="87" rx="14" ry="6.5" fill="rgba(16,185,129,0.24)" stroke="#059669" stroke-width="1.5" />
          <line x1="424" y1="69" x2="442" y2="64" stroke="#059669" stroke-width="1.3" />
          <line x1="424" y1="87" x2="442" y2="92" stroke="#059669" stroke-width="1.3" />
          <ellipse cx="458" cy="64" rx="11" ry="5" fill="#10b981" opacity="0.75" />
          <ellipse cx="458" cy="78" rx="11" ry="5" fill="#10b981" opacity="0.75" />
          <ellipse cx="458" cy="92" rx="11" ry="5" fill="#10b981" opacity="0.75" />

          <text x="324" y="116" font-size="8.9" fill="var(--fg)">• Mốc cấy giống: <tspan font-weight="800">N₀ = 0.025 × 10⁶</tspan></text>
          <text x="324" y="133" font-size="8.9" fill="#0284c7">• Số thế hệ hiện tại: <tspan font-weight="800">n = ${nGen.toFixed(1)}</tspan></text>
          ${st >= 2 ? `<text x="324" y="150" font-size="8.9" font-weight="800" fill="#7c3aed">• Sau 180p: n = (180−40)/20 = 7</text>` : `<text x="324" y="150" font-size="8.9" fill="#059669">• Mật độ: <tspan font-weight="800">${(nCells / 1e6).toFixed(3)} × 10⁶ TB</tspan></text>`}

          ${st === 4 ? `
            <rect x="324" y="160" width="170" height="60" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="409" y="178" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">TỔNG SỐ TẾ BÀO SAU 180 PHÚT</text>
            <text x="409" y="204" text-anchor="middle" font-size="12.6" font-weight="900" fill="#ffffff">3.20 triệu tế bào</text>
          ` : (st === 3 ? `
            <rect x="324" y="162" width="170" height="54" rx="7" fill="var(--card-alt)" stroke="#d97706" />
            <text x="409" y="182" text-anchor="middle" font-size="9.0" font-weight="800" fill="#d97706">Hệ số nhân: 2⁷ = 128 lần</text>
            <text x="409" y="201" text-anchor="middle" font-size="8.8" fill="var(--fg)">(Tránh bẫy 2⁹ = 512 quên trừ Lag!)</text>
          ` : '')}

          ${stageBannerSvg(st, [
            'Kéo thời gian t từ 0 đến 180 phút để thấy đoạn nằm ngang 40 phút đầu của pha tiềm phát Lag.',
            'Hết 40 phút pha Lag: vi khuẩn chưa phân chia nên N(40) = N₀ = 2.5 × 10⁴ tế bào.',
            'Thời gian pha Log thực tế là 180 − 40 = 140 phút ⇒ số thế hệ n = 140 / 20 = 7.',
            'Qua 7 thế hệ phân đôi liên tiếp, số tế bào tăng gấp 2⁷ = 128 lần.',
            'Chốt đáp số: N = 2.5 × 10⁴ × 128 = 3.20 × 10⁶ = 3.2 triệu tế bào!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🦠 <b>Tại t = ${tMin} phút:</b> Quần thể đã qua <code>${nGen.toFixed(1)}</code> thế hệ phân đôi, đạt <code>${(nCells / 1e6).toFixed(3)} triệu tế bào</code>.`
          : `📈 <b>Động học pha Lag–Log:</b> <code>t<sub>log</sub> = max(0, t − 40)</code> ⇒ Tại <code>t = ${tMin} phút</code> có <code>n = ${nGen.toFixed(1)}</code> thế hệ.`;
      }
    });
  };

  // 307-2: Serial Dilution 10^-1..10^-6 & Spread-Plate CFU/mL
  window.VARIANT_STAGE_CAPTIONS['307-2'] = {
    title: 'Dãy Pha Loãng Bậc 10 (10⁻¹..10⁻⁶), Que Trang Chữ L (0.20 mL) & Định Lượng CFU/mL',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt chọn bậc ống nghiệm pha loãng <code>10⁻ᵏ (k = 1..6)</code> để quan sát mật độ khuẩn lạc giảm 10 lần sau mỗi bước chuyển ống!',
      '👣 <b>Bước 1/4:</b> Tính số khuẩn lạc trung bình trên 3 đĩa thạch lặp lại từ ống <code>10⁻⁶</code>: <code>CFU_tb = (76 + 80 + 84) / 3 = 80 CFU/đĩa</code> (nằm chuẩn vùng đếm tin cậy 30–300).',
      '🔎 <b>Bước 2/4:</b> Vì chỉ hút <code>V = 0.20 mL</code> (<code>1/5 mL</code>) trải lên đĩa, mật độ trong ống <code>10⁻⁶</code> là <code>80 / 0.20 = 400 CFU/mL</code>!',
      '⚖️ <b>Bước 3/4:</b> Nhân ngược hệ số pha loãng <code>10⁶</code> để quy về mẫu sữa lên men gốc (cảnh giác bẫy quên chia <code>0.20 mL</code> ra <code>0.8 × 10⁸</code>!).',
      '🎯 <b>Đáp án (Bước 4/4):</b> Mật độ vi khuẩn sống của mẫu sữa gốc là <code>400 × 10⁶ = 4.0 × 10⁸ CFU/mL</code> ⇒ Nhập <b>4.0</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['307-2'] = function (mountEl) {
    let dilK = 4;
    createBioLabShell(mountEl, {
      ariaLabel: 'Mô hình dãy ống nghiệm pha loãng bậc 10 từ 10^-1 đến 10^-6 và 3 đĩa thạch đếm khuẩn lạc CFU',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Chọn ống pha loãng bậc 10: <b id="lbl-3072-k">Ống 10⁻⁴</b></span>
          <span style="color:#059669;">Thể tích cấy V = 0.20 mL · 3 đĩa: 76, 80, 84 CFU</span>
        </div>
        <input id="sl-3072-k" type="range" class="ctrl-slider" min="1" max="6" step="1" value="4" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 1) dilK = 6;
        else if (st === 0 && dilK === 6) dilK = 4;
        const sl = ctrls.querySelector('#sl-3072-k');
        if (sl) sl.value = String(dilK);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3072-k');
        sl.addEventListener('input', () => {
          dilK = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-3072-k');
        const supMap = ['⁻¹', '⁻²', '⁻³', '⁻⁴', '⁻⁵', '⁻⁶'];
        if (lbl) lbl.textContent = `Ống 10${supMap[dilK - 1]}`;

        const tubesSvg = [1, 2, 3, 4, 5, 6].map(k => {
          const tx = 28 + (k - 1) * 44;
          const isSel = k === dilK;
          const op = Math.max(0.14, 0.85 - (k - 1) * 0.13);
          return `
            <path d="M ${tx} 68 L ${tx} 114 A 9 9 0 0 0 ${tx + 18} 114 L ${tx + 18} 68" fill="rgba(2,132,199,${op.toFixed(2)})" stroke="${isSel ? '#d97706' : '#0284c7'}" stroke-width="${isSel ? '2.2' : '1.4'}" />
            <ellipse cx="${tx + 9}" cy="80" rx="8.5" ry="2.5" fill="rgba(255,255,255,0.45)" stroke="#0284c7" stroke-width="0.8" />
            <text x="${tx + 9}" y="135" text-anchor="middle" font-size="8.7" font-weight="${isSel ? '850' : '700'}" fill="${isSel ? '#d97706' : 'var(--fg)'}">10${supMap[k - 1]}</text>
            ${k < 6 ? `<path d="M ${tx + 14} 64 Q ${tx + 31} 50 ${tx + 48} 64" fill="none" stroke="#059669" stroke-width="1.3" /><polygon points="${tx + 49},65 ${tx + 44},61 ${tx + 45},66" fill="#059669" />` : ''}
          `;
        }).join('');

        const plates = [
          { cx: 68, cfu: 76 },
          { cx: 156, cfu: 80 },
          { cx: 244, cfu: 84 }
        ].map((pl, idx) => {
          const dots = [0, 1, 2, 3, 4, 5, 6].map(d => {
            const a = d * 0.92 + idx;
            const rr = 6 + (d % 3) * 6;
            return `<circle cx="${(pl.cx + rr * Math.cos(a)).toFixed(1)}" cy="${(182 + rr * Math.sin(a)).toFixed(1)}" r="2.1" fill="#d97706" />`;
          }).join('');
          return `
            <circle cx="${pl.cx}" cy="182" r="24" fill="rgba(245,158,11,0.12)" stroke="#059669" stroke-width="1.7" />
            ${dots}
            <text x="${pl.cx}" y="220" text-anchor="middle" font-size="8.8" font-weight="800" fill="var(--fg)">Đĩa ${idx + 1}: ${pl.cfu}</text>
          `;
        }).join('');

        svg.innerHTML = `
          ${svgHeader('PHA LOÃNG BẬC 10 (10⁻¹..10⁻⁶) & ĐẾM KHUẨN LẠC TRẢI ĐĨA', `Ống 10${supMap[dilK - 1]} · V = 0.20 mL`)}
          <rect x="16" y="38" width="286" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="159" y="53" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">DÃY 6 ỐNG PHA LOÃNG 1:10 &amp; 3 ĐĨA LẶP LẠI (10⁻⁶)</text>
          ${tubesSvg}
          <path d="M 278 122 L 278 156 L 262 156" fill="none" stroke="#7c3aed" stroke-width="2.1" />
          ${plates}

          <rect x="312" y="38" width="194" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="409" y="55" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">CÔNG THỨC MẬT ĐỘ CFU/mL</text>
          <text x="324" y="77" font-size="8.9" fill="var(--fg)">• 3 đĩa (10⁻⁶): <tspan font-weight="800">76, 80, 84 CFU</tspan></text>
          <text x="324" y="96" font-size="8.9" fill="#059669">• Trung bình: <tspan font-weight="800">${st >= 1 ? 'CFU(tb) = 80.0' : '(76 + 80 + 84) ÷ 3'}</tspan></text>
          <text x="324" y="115" font-size="8.9" fill="#0284c7">• Thể tích trải que L: <tspan font-weight="800">V = 0.20 mL</tspan></text>
          ${st >= 2 ? `<text x="324" y="134" font-size="8.9" font-weight="800" fill="#7c3aed">• Trong ống 10⁻⁶: 80 / 0.20 = 400 /mL</text>` : ''}

          ${st === 4 ? `
            <rect x="324" y="148" width="170" height="70" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="409" y="167" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">MẬT ĐỘ MẪU SỮA GỐC BAN ĐẦU</text>
            <text x="409" y="193" text-anchor="middle" font-size="12.6" font-weight="900" fill="#ffffff">4.0 × 10⁸ CFU/mL</text>
            <text x="409" y="210" text-anchor="middle" font-size="8.8" font-weight="750" fill="#ffffff">(80 ÷ (0.20 × 10⁻⁶) = 4.0×10⁸)</text>
          ` : `
            <rect x="324" y="148" width="170" height="64" rx="7" fill="var(--card-alt)" stroke="var(--border)" />
            <text x="409" y="170" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">C₀ = CFU(tb) ÷ (V × d)</text>
            <text x="409" y="192" text-anchor="middle" font-size="8.8" fill="#d97706">${st === 3 ? '⚠️ Chia 0.20 mL tương đương nhân 5!' : 'Chuẩn đếm được: 30 – 300 khuẩn lạc'}</text>
          `}

          ${stageBannerSvg(st, [
            'Kéo chọn các bậc ống 10⁻¹..10⁻⁶: chỉ ở 10⁻⁶ mật độ khuẩn lạc mới tách rời chuẩn 30–300 CFU!',
            'Lấy trung bình cộng 3 đĩa thạch lặp lại: CFU(tb) = (76 + 80 + 84) / 3 = 80 CFU.',
            'Chia cho thể tích dịch cấy V = 0.20 mL: nồng độ ống 10⁻⁶ là 80 / 0.20 = 400 CFU/mL.',
            'Nhân hệ số pha loãng 10⁶ (tránh quên V = 0.20 mL khiến đáp số sai lệch 5 lần!).',
            'Chốt đáp số: Mật độ vi khuẩn sống mẫu gốc = 4.0 × 10⁸ CFU/mL!'
          ])}
        `;
        const estPlate = Math.round(80 * Math.pow(10, 6 - dilK));
        readout.innerHTML = dilK < 6
          ? `🧫 <b>Nếu cấy 0.20 mL từ ống 10${supMap[dilK - 1]}:</b> Trên đĩa sẽ mọc khoảng <code>${estPlate.toLocaleString('en-US')}</code> khuẩn lạc (dày đặc quá ngưỡng 300 CFU nên không đếm trực tiếp được!).`
          : `✅ <b>Ống 10⁻⁶ đạt chuẩn đếm 30–300 CFU:</b> Ba đĩa lặp lại cho <code>76, 80, 84</code> khuẩn lạc rời rạc.`;
      }
    });
  };

  // 307-3: Continuous Chemostat Bioreactor & Critical Washout Flow Rate F_max
  window.VARIANT_STAGE_CAPTIONS['307-3'] = {
    title: 'Bình Nuôi Cấy Liên Tục Chemostat (V = 4.0 L) & Ngưỡng Lưu Lượng Bơm Rửa Trôi Washout',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt lưu lượng bơm môi trường tươi <code>F (0.20..2.40 L/giờ)</code> vào bình <code>V = 4.0 L</code> để xem mật độ sinh khối ổn định hay bị rửa trôi!',
      '👣 <b>Bước 1/4:</b> Tốc độ pha loãng của bình Chemostat được định nghĩa bởi tỉ số <code>D = F ÷ V</code> (đơn vị <code>giờ⁻¹</code>).',
      '🔎 <b>Bước 2/4:</b> Ở trạng thái cân bằng dừng bền vững, tốc độ sinh trưởng riêng tự điều chỉnh khớp với tốc độ pha loãng: <code>μ = D ≤ μ_max = 0.45 giờ⁻¹</code>.',
      '⚖️ <b>Bước 3/4:</b> Ngay khi <code>D &gt; μ_max (0.45 giờ⁻¹)</code>, tốc độ cuốn trôi vượt tốc độ phân bào tối đa làm mật độ vi khuẩn lao dốc về <code>0</code> (<i>washout</i>)!',
      '🎯 <b>Đáp án (Bước 4/4):</b> Lưu lượng bơm tới hạn bắt đầu gây rửa trôi là <code>F_max = μ_max × V = 0.45 × 4.0</code> = <b>1.80 L/giờ</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['307-3'] = function (mountEl) {
    let flowF = 1.00;
    createBioLabShell(mountEl, {
      ariaLabel: 'Sơ đồ bình phản ứng sinh học Chemostat 4.0 L và đường cong sinh khối rửa trôi washout',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Lưu lượng bơm môi trường tươi <code>F</code>: <b id="lbl-3073-f">1.00 L/giờ</b></span>
          <span style="color:#0284c7;">V = 4.0 L · μ<sub>max</sub> = 0.45 giờ⁻¹</span>
        </div>
        <input id="sl-3073-f" type="range" class="ctrl-slider" min="0.20" max="2.40" step="0.10" value="1.00" />
      `,
      onStageChange(st, ctrls) {
        if (st === 1) flowF = 1.20;
        else if (st === 2) flowF = 1.50;
        else if (st >= 3) flowF = 1.80;
        else if (st === 0 && Math.abs(flowF - 1.80) < 0.02) flowF = 1.00;
        const sl = ctrls.querySelector('#sl-3073-f');
        if (sl) sl.value = String(flowF);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3073-f');
        sl.addEventListener('input', () => {
          flowF = parseFloat(sl.value);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-3073-f');
        if (lbl) lbl.textContent = flowF.toFixed(2) + ' L/giờ';
        const V = 4.0, muMax = 0.45;
        const D = flowF / V;
        const bioFn = (d) => d >= muMax ? 0 : Math.max(0, 100 * (1 - 0.06 / (muMax - d + 0.06)));
        const curBio = bioFn(D);

        // Right graph: Biomass vs F (0..2.4 L/h)
        const gx0 = 286, gy0 = 204, gw = 202, gh = 118;
        const sx = (f) => gx0 + (f / 2.40) * gw;
        const sy = (b) => gy0 - (b / 108) * gh;
        let bPts = [];
        for (let i = 0; i <= 48; i++) {
          const f = (i / 48) * 2.40;
          bPts.push(`${sx(f).toFixed(1)},${sy(bioFn(f / V)).toFixed(1)}`);
        }

        const cellDots = [0, 1, 2, 3, 4, 5].map(i => {
          const cx = 104 + (i % 3) * 26, cy = 136 + Math.floor(i / 3) * 26;
          return `<circle cx="${cx}" cy="${cy}" r="3.6" fill="#059669" opacity="${(curBio / 100).toFixed(2)}" />`;
        }).join('');

        svg.innerHTML = `
          ${svgHeader('BÌNH NUÔI CẤY LIÊN TỤC CHEMOSTAT (V = 4.0 L) & NGƯỠNG RỬA TRÔI', `D = F/V = ${D.toFixed(3)} h⁻¹`)}
          <rect x="16" y="38" width="226" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="129" y="54" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">BÌNH PHẢN ỨNG CHEMOSTAT 4.0 L</text>

          <circle cx="48" cy="82" r="12" fill="var(--card-alt)" stroke="#0284c7" stroke-width="1.8" />
          <circle cx="48" cy="75" r="2.5" fill="#0284c7" /><circle cx="42" cy="86" r="2.5" fill="#0284c7" /><circle cx="54" cy="86" r="2.5" fill="#0284c7" />
          <path d="M 60 82 L 106 82 L 106 102" fill="none" stroke="#0284c7" stroke-width="2.2" />
          <polygon points="106,106 102.5,100 109.5,100" fill="#0284c7" />
          <text x="48" y="106" text-anchor="middle" font-size="8.7" font-weight="800" fill="#0284c7">Bơm F</text>

          <path d="M 88 96 L 88 184 A 14 14 0 0 0 102 198 L 160 198 A 14 14 0 0 0 174 184 L 174 96" fill="rgba(16,185,129,${(0.06 + 0.22 * curBio / 100).toFixed(2)})" stroke="var(--fg)" stroke-width="2" />
          <ellipse cx="131" cy="116" rx="42" ry="5" fill="rgba(2,132,199,0.2)" stroke="#0284c7" stroke-width="1.1" />
          <line x1="131" y1="68" x2="131" y2="168" stroke="#64748b" stroke-width="2" />
          <ellipse cx="121" cy="168" rx="9" ry="4" fill="#64748b" />
          <ellipse cx="141" cy="168" rx="9" ry="4" fill="#64748b" />
          ${cellDots}

          <path d="M 174 118 L 208 118 L 208 176" fill="none" stroke="#d97706" stroke-width="2.2" />
          <polygon points="208,180 204.5,174 211.5,174" fill="#d97706" />
          <text x="208" y="194" text-anchor="middle" font-size="8.6" font-weight="800" fill="#d97706">Tràn F</text>
          <text x="129" y="218" text-anchor="middle" font-size="8.9" font-weight="800" fill="${D >= muMax ? '#dc2626' : '#059669'}">${D >= muMax ? '⚠️ RỬA TRÔI (WASHOUT)!' : '✓ Cân bằng tĩnh (V = 4.0 L)'}</text>

          <rect x="252" y="38" width="254" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="379" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">ĐƯỜNG CONG SINH KHỐI THEO LƯU LƯỢNG F</text>
          <rect x="${sx(1.80)}" y="82" width="${sx(2.40) - sx(1.80)}" height="${gy0 - 82}" fill="rgba(220,38,38,0.11)" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0 + gw + 6}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.3" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="80" stroke="var(--fg)" stroke-width="1.3" />
          <line x1="${sx(1.80)}" y1="80" x2="${sx(1.80)}" y2="${gy0}" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 2" />
          ${[0.6, 1.2, 1.8, 2.4].map(f => `<line x1="${sx(f)}" y1="${gy0}" x2="${sx(f)}" y2="${gy0 + 4}" stroke="var(--fg)" stroke-width="1.1" /><text x="${sx(f)}" y="${gy0 + 14}" text-anchor="middle" font-size="8.8" fill="${Math.abs(f - 1.8) < 0.05 ? '#dc2626' : 'var(--fg)'}" font-weight="${Math.abs(f - 1.8) < 0.05 ? '850' : '400'}">${f === 1.8 && st === 0 ? 'F_c' : f.toFixed(1)}</text>`).join('')}
          <text x="${gx0 + gw / 2}" y="${gy0 + 25}" text-anchor="middle" font-size="8.9" font-weight="750" fill="var(--fg)">Lưu lượng F (L/giờ)</text>

          <polyline fill="none" stroke="#059669" stroke-width="2.6" points="${bPts.join(' ')}" />
          <circle cx="${sx(flowF)}" cy="${sy(curBio)}" r="5" fill="${D >= muMax ? '#dc2626' : '#10b981'}" stroke="#ffffff" stroke-width="1.5" />
          <text x="${sx(2.10)}" y="96" text-anchor="middle" font-size="8.6" font-weight="800" fill="#dc2626">Rửa trôi</text>

          ${st === 4 ? `
            <rect x="292" y="62" width="144" height="24" rx="6" fill="#059669" stroke="#10b981" stroke-width="1.8" />
            <text x="364" y="77.5" text-anchor="middle" font-size="9.6" font-weight="900" fill="#ffffff">F_max = 1.80 L/giờ</text>
          ` : `<text x="352" y="73" text-anchor="middle" font-size="8.9" font-weight="750" fill="#0284c7">${st >= 2 ? 'Ngưỡng: D = F/4.0 = 0.45 h⁻¹' : 'Sinh khối ổn định X̄(%)'}</text>`}

          ${stageBannerSvg(st, [
            'Kéo lưu lượng bơm F tăng dần: vượt ngưỡng tới hạn toàn bộ vi khuẩn bị cuốn trôi khỏi bình!',
            'Tốc độ pha loãng của bình Chemostat V = 4.0 L là D = F / 4.0 (giờ⁻¹).',
            'Vi khuẩn chỉ trụ vững khi tốc độ pha loãng không vượt quá μ_max = 0.45 giờ⁻¹.',
            'Tại ranh giới rửa trôi (washout): D_max = F_max / V = μ_max = 0.45 giờ⁻¹.',
            'Chốt đáp số: Lưu lượng bơm tới hạn F_max = 0.45 × 4.0 = 1.80 L/giờ!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `⚙️ <b>Vận hành Chemostat tại F = ${flowF.toFixed(2)} L/giờ:</b> Tốc độ pha loãng <code>D = ${D.toFixed(3)} giờ⁻¹</code> (${D < muMax ? 'hệ tự cân bằng bền vững' : 'vượt ngưỡng gây rửa trôi quần thể'}).`
          : `📐 <b>Điều kiện tới hạn:</b> <code>D = F / 4.0 ≤ 0.45 giờ⁻¹</code> • Hiện tại <code>D = ${D.toFixed(3)} giờ⁻¹</code>.`;
      }
    });
  };

  // 307-4: T4 Bacteriophage Plaque Assay (PFU/mL) & Multiplicity of Infection (MOI)
  window.VARIANT_STAGE_CAPTIONS['307-4'] = {
    title: 'Định Lượng Vết Tan Thực Khuẩn Thể T4 (PFU/mL) & Bội Số Nhiễm MOI Trên E. coli',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt thể tích dịch phage <code>T4</code> gốc (<code>V_gốc = 0.25..2.00 mL</code>) trộn vào bình <code>6.0 × 10⁷</code> tế bào <i>E. coli</i> để quan sát tỉ lệ phage bám trên mỗi vi khuẩn!',
      '👣 <b>Bước 1/4:</b> Từ đĩa thạch chuẩn độ: <code>0.10 mL</code> dịch phage ở độ pha loãng <code>10⁻⁵</code> tạo ra <code>120</code> vết tan trong suốt (plaques).',
      '🔎 <b>Bước 2/4:</b> Tính hiệu giá dịch phage <code>T4</code> gốc chưa pha loãng: <code>C_phage = 120 / (0.10 × 10⁻⁵) = 1.2 × 10⁸ PFU/mL</code>!',
      '⚖️ <b>Bước 3/4:</b> Lấy <code>1.0 mL</code> dịch phage gốc sẽ cung cấp tổng cộng <code>1.2 × 10⁸ PFU</code> hạt phage hoạt động.',
      '🎯 <b>Đáp án (Bước 4/4):</b> Bội số nhiễm trên <code>6.0 × 10⁷</code> tế bào <i>E. coli</i> là <code>MOI = 1.2×10⁸ / 6.0×10⁷</code> = <b>2.0 PFU/tế bào</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['307-4'] = function (mountEl) {
    let vStock = 0.50;
    createBioLabShell(mountEl, {
      ariaLabel: 'Mô hình cấu trúc thực khuẩn thể T4 bám màng E. coli, đĩa vết tan PFU và bội số nhiễm MOI',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Thể tích dịch phage T4 gốc đem gây nhiễm: <b id="lbl-3074-v">0.50 mL</b></span>
          <span style="color:#7c3aed;">120 vết tan (0.10 mL · 10⁻⁵) · 6.0×10⁷ E. coli</span>
        </div>
        <input id="sl-3074-v" type="range" class="ctrl-slider" min="0.25" max="2.00" step="0.25" value="0.50" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 3) vStock = 1.00;
        else if (st === 0 && Math.abs(vStock - 1.00) < 0.01) vStock = 0.50;
        const sl = ctrls.querySelector('#sl-3074-v');
        if (sl) sl.value = String(vStock);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3074-v');
        sl.addEventListener('input', () => {
          vStock = parseFloat(sl.value);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-3074-v');
        if (lbl) lbl.textContent = vStock.toFixed(2) + ' mL dịch gốc';
        const pfuTot = 1.2e8 * vStock;
        const moi = pfuTot / 6.0e7;

        const plaques = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => {
          const a = k * 0.63;
          const rr = 8 + (k % 3) * 9;
          return `<circle cx="${(196 + rr * Math.cos(a)).toFixed(1)}" cy="${(124 + rr * Math.sin(a)).toFixed(1)}" r="3.1" fill="#ffffff" stroke="#0284c7" stroke-width="0.9" />`;
        }).join('');

        svg.innerHTML = `
          ${svgHeader('THỰC KHUẨN THỂ T4: ĐĨA VẾT TAN (PFU/mL) & BỘI SỐ NHIỄM MOI', `V(gốc) = ${vStock.toFixed(2)} mL`)}
          <rect x="16" y="38" width="238" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="135" y="54" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">PHAGE T4 HẤP PHỤ &amp; ĐĨA 120 VẾT TAN</text>

          <polygon points="78,72 96,62 114,72 114,94 96,104 78,94" fill="rgba(124,58,237,0.24)" stroke="#7c3aed" stroke-width="2" />
          <path d="M 88 78 Q 96 70 104 78 Q 96 88 88 88" fill="none" stroke="#7c3aed" stroke-width="1.4" />
          <line x1="96" y1="104" x2="96" y2="138" stroke="#0284c7" stroke-width="5" />
          <line x1="88" y1="138" x2="104" y2="138" stroke="#0284c7" stroke-width="2.2" />
          <polyline fill="none" stroke="#0284c7" stroke-width="1.5" points="88,138 74,128 66,154" />
          <polyline fill="none" stroke="#0284c7" stroke-width="1.5" points="92,138 80,134 74,154" />
          <polyline fill="none" stroke="#0284c7" stroke-width="1.5" points="104,138 118,128 126,154" />
          <polyline fill="none" stroke="#0284c7" stroke-width="1.5" points="100,138 112,134 118,154" />
          <path d="M 46 155 Q 96 148 146 155" fill="none" stroke="#059669" stroke-width="3.2" />
          <text x="96" y="172" text-anchor="middle" font-size="8.8" font-weight="800" fill="#059669">Màng E. coli chủ</text>

          <circle cx="196" cy="124" r="34" fill="rgba(16,185,129,0.22)" stroke="#059669" stroke-width="1.8" />
          ${plaques}
          <text x="196" y="173" text-anchor="middle" font-size="8.7" font-weight="800" fill="#0284c7">120 vết tan</text>
          <text x="135" y="212" text-anchor="middle" font-size="8.8" fill="var(--muted)">Đĩa chuẩn độ: 0.10 mL dịch pha loãng 10⁻⁵</text>

          <rect x="264" y="38" width="242" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="385" y="55" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">TÍNH HIỆU GIÁ PFU &amp; BỘI SỐ MOI</text>
          <text x="276" y="77" font-size="8.9" fill="var(--fg)">• Đĩa 10⁻⁵ (0.10 mL): <tspan font-weight="800">120 PFU</tspan></text>
          <text x="276" y="96" font-size="8.9" fill="#0284c7">• Dịch gốc: <tspan font-weight="800">${st >= 2 ? '120 / 10⁻⁶ = 1.2 × 10⁸ PFU/mL' : '120 ÷ (0.10 × 10⁻⁵)'}</tspan></text>
          <text x="276" y="115" font-size="8.9" fill="#7c3aed">• Số phage trộn (${vStock.toFixed(2)} mL): <tspan font-weight="800">${(pfuTot / 1e8).toFixed(2)} × 10⁸</tspan></text>
          <text x="276" y="134" font-size="8.9" fill="#059669">• Số vi khuẩn chủ: <tspan font-weight="800">6.0 × 10⁷ tế bào</tspan></text>

          ${st === 4 ? `
            <rect x="276" y="148" width="218" height="70" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="385" y="167" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">BỘI SỐ NHIỄM (MOI = PFU / TẾ BÀO)</text>
            <text x="385" y="193" text-anchor="middle" font-size="12.8" font-weight="900" fill="#ffffff">1.2×10⁸ / 6.0×10⁷ = 2.0</text>
            <text x="385" y="210" text-anchor="middle" font-size="8.8" font-weight="750" fill="#ffffff">(Trung bình 2.0 hạt phage T4 / 1 E. coli)</text>
          ` : `
            <rect x="276" y="150" width="218" height="62" rx="7" fill="var(--card-alt)" stroke="var(--border)" />
            <text x="385" y="172" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">MOI hiện tại (${vStock.toFixed(2)} mL gốc):</text>
            <text x="385" y="194" text-anchor="middle" font-size="10.2" font-weight="850" fill="#7c3aed">${st === 0 && Math.abs(vStock - 1.0) < 0.01 ? 'Tổng PFU ÷ Tổng TB' : `${moi.toFixed(2)} PFU / tế bào`}</text>
          `}

          ${stageBannerSvg(st, [
            'Kéo thể tích dịch phage gốc V_gốc để xem bội số nhiễm MOI tỉ lệ thuận với số hạt PFU đưa vào.',
            'Trên thảm E. coli: 0.10 mL ở độ pha loãng 10⁻⁵ tạo ra 120 vết tan sinh tan (plaques).',
            'Hiệu giá dịch phage gốc chưa pha loãng: 120 / (0.10 × 10⁻⁵) = 1.2 × 10⁸ PFU/mL.',
            'Dùng 1.0 mL dịch phage gốc nghĩa là đưa vào bình đúng 1.2 × 10⁸ hạt phage hoạt động.',
            'Chốt đáp số: MOI = (1.2 × 10⁸) ÷ (6.0 × 10⁷) = 2.0 PFU/tế bào!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🧬 <b>Thử nghiệm gây nhiễm với ${vStock.toFixed(2)} mL dịch gốc:</b> Tương ứng <code>${(pfuTot / 1e7).toFixed(1)} × 10⁷ PFU</code> trộn vào <code>6.0 × 10⁷</code> tế bào <i>E. coli</i>.`
          : `📊 <b>Chuẩn độ vết tan:</b> <code>C<sub>gốc</sub> = 1.2 × 10⁸ PFU/mL</code> ⇒ Với <code>${vStock.toFixed(2)} mL</code> đạt <code>MOI = ${moi.toFixed(2)}</code>.`;
      }
    });
  };

  // ==========================================================================
  // CHUYÊN ĐỀ 308: KIỂM ĐỊNH THỐNG KÊ CHI-BÌNH PHƯƠNG (χ²), BẬC TỰ DO df & CỠ MẪU
  // ==========================================================================
  window.VIZ_STAGE_CAPTIONS_EXT['bio_308_chisq'] = [
    '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt độ lệch ngẫu nhiên <code>Δ</code> để quan sát cột Thực tế (<code>Oᵢ</code>) lệch khỏi Kỳ vọng <code>1:2:1</code> (<code>50:100:50</code>) và vị trí kim <code>χ²</code> trên phân phối <code>df = 2</code>!',
    '👣 <b>Bước 1/4:</b> Với tổng mẫu <code>N = 200</code> cây hoa mõm chó <code>F₂</code> theo giả thuyết <code>1 : 2 : 1</code>, số cây kỳ vọng là <code>E₁ = 50 Đỏ, E₂ = 100 Hồng, E₃ = 50 Trắng</code>.',
    '🔎 <b>Bước 2/4:</b> Tính bình phương độ lệch chuẩn hóa từng lớp: Đỏ <code>(44−50)²/50 = 36/50 = 0.72</code>; Hồng <code>(106−100)²/100 = 36/100 = 0.36</code>; Trắng <code>(50−50)²/50 = 0</code>.',
    '⚖️ <b>Bước 3/4:</b> Đối chiếu với ngưỡng tới hạn <code>χ²₀.₀₅ (df = 3 − 1 = 2) = 5.991</code>: kim <code>χ²</code> nằm sâu trong vùng chấp nhận <code>H₀</code> (sai lệch chỉ do lấy mẫu ngẫu nhiên).',
    '🎯 <b>Đáp án (Bước 4/4):</b> Tổng giá trị thống kê Chi-bình phương là <code>0.72 + 0.36 + 0</code> = <b>1.08</b>!'
  ];
  window.VIZ_STAGE_CAPTIONS_EXT[308] = window.VIZ_STAGE_CAPTIONS_EXT['bio_308_chisq'];

  window.VIZ_REGISTRY['bio_308_chisq'] = function (mountEl) {
    let dev = 12; // O = [50 - dev, 100 + dev, 50]; actual problem has dev = 6 -> [44, 106, 50]
    createBioLabShell(mountEl, {
      ariaLabel: 'Biểu đồ cột Quan sát vs Kỳ vọng 1:2:1 ở hoa mõm chó và đường cong mật độ Chi-bình phương df=2',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Độ lệch mẫu Đỏ/Hồng <code>|O − E|</code> (N = 200): <b id="lbl-308-d">±12 cây</b></span>
          <span style="color:#0284c7;">Kỳ vọng 1:2:1 = [50, 100, 50] · df = 2</span>
        </div>
        <input id="sl-308-d" type="range" class="ctrl-slider" min="0" max="26" step="2" value="12" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 1) dev = 6;
        else if (st === 0 && dev === 6) dev = 12;
        const sl = ctrls.querySelector('#sl-308-d');
        if (sl) sl.value = String(dev);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-308-d');
        sl.addEventListener('input', () => {
          dev = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-308-d');
        const O = [50 - dev, 100 + dev, 50];
        const E = [50, 100, 50];
        if (lbl) lbl.textContent = `O = [${O.join(', ')}]`;
        const c1 = (dev * dev) / 50, c2 = (dev * dev) / 100, c3 = 0;
        const chi2 = c1 + c2 + c3;

        // Right panel: Chi-square pdf for df=2: f(x) = 0.5 * exp(-x/2) on x in [0, 10]
        const rx0 = 278, ry0 = 152, rw = 210, rh = 86;
        const csx = (x) => rx0 + (Math.min(10, x) / 10) * rw;
        const csy = (f) => ry0 - (f / 0.52) * rh;
        let pdfPts = [];
        for (let i = 0; i <= 40; i++) {
          const x = (i / 40) * 10;
          pdfPts.push(`${csx(x).toFixed(1)},${csy(0.5 * Math.exp(-x / 2)).toFixed(1)}`);
        }
        let tailPts = [`${csx(5.99).toFixed(1)},${ry0}`];
        for (let i = 24; i <= 40; i++) {
          const x = 5.99 + ((i - 24) / 16) * (10 - 5.99);
          tailPts.push(`${csx(x).toFixed(1)},${csy(0.5 * Math.exp(-x / 2)).toFixed(1)}`);
        }
        tailPts.push(`${csx(10).toFixed(1)},${ry0}`);

        const cols = ['#dc2626', '#ec4899', '#64748b'];
        const names = ['Đỏ', 'Hồng', 'Trắng'];

        svg.innerHTML = `
          ${svgHeader('KIỂM ĐỊNH χ² PHÂN LY 1 : 2 : 1 HOA MÕM CHÓ (N = 200, df = 2)', `O = [${O.join(', ')}]`)}
          <rect x="16" y="38" width="236" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="134" y="54" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">QUAN SÁT Oᵢ (ĐẶC) vs. KỲ VỌNG Eᵢ (VIỀN)</text>
          <line x1="34" y1="196" x2="236" y2="196" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="34" y1="70" x2="34" y2="196" stroke="var(--fg)" stroke-width="1.2" />
          ${[0, 1, 2].map(i => {
            const bx = 52 + i * 64;
            const hO = (O[i] / 128) * 116;
            const hE = (E[i] / 128) * 116;
            return `
              <circle cx="${bx + 18}" cy="66" r="4.5" fill="${cols[i]}" opacity="0.8" />
              <rect x="${bx}" y="${(196 - hO).toFixed(1)}" width="17" height="${hO.toFixed(1)}" rx="3" fill="${cols[i]}" />
              <rect x="${bx + 19}" y="${(196 - hE).toFixed(1)}" width="17" height="${hE.toFixed(1)}" rx="3" fill="none" stroke="${cols[i]}" stroke-width="1.5" stroke-dasharray="3 2" />
              <text x="${bx + 8.5}" y="${(191 - hO).toFixed(1)}" text-anchor="middle" font-size="8.7" font-weight="800" fill="${cols[i]}">${O[i]}</text>
              <text x="${bx + 18}" y="211" text-anchor="middle" font-size="8.9" font-weight="800" fill="var(--fg)">${names[i]}</text>
              <text x="${bx + 18}" y="224" text-anchor="middle" font-size="8.5" fill="var(--muted)">E=${E[i]}</text>
            `;
          }).join('')}

          <rect x="262" y="38" width="244" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="384" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">PHÂN PHỐI MẬT ĐỘ χ² (df = 2 · α = 0.05)</text>
          <polygon points="${tailPts.join(' ')}" fill="rgba(220,38,38,0.22)" />
          <line x1="${rx0}" y1="${ry0}" x2="${rx0 + rw + 4}" y2="${ry0}" stroke="var(--fg)" stroke-width="1.3" />
          <line x1="${rx0}" y1="64" x2="${rx0}" y2="${ry0}" stroke="var(--fg)" stroke-width="1.2" />
          <polyline fill="none" stroke="#0284c7" stroke-width="2.3" points="${pdfPts.join(' ')}" />
          <line x1="${csx(5.99)}" y1="68" x2="${csx(5.99)}" y2="${ry0}" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3 2" />
          <text x="${csx(5.99) + 3}" y="78" font-size="8.6" font-weight="800" fill="#dc2626">5.99 (Bác bỏ)</text>

          <line x1="${csx(chi2)}" y1="74" x2="${csx(chi2)}" y2="${ry0}" stroke="#059669" stroke-width="2.2" />
          <circle cx="${csx(chi2)}" cy="${csy(0.5 * Math.exp(-Math.min(10, chi2) / 2))}" r="4.5" fill="#10b981" stroke="#ffffff" stroke-width="1.4" />
          <text x="${rx0}" y="${ry0 + 13}" text-anchor="middle" font-size="8.6" fill="var(--muted)">0</text>
          <text x="${csx(5.99)}" y="${ry0 + 13}" text-anchor="middle" font-size="8.6" font-weight="800" fill="#dc2626">5.99</text>
          <text x="${csx(10)}" y="${ry0 + 13}" text-anchor="middle" font-size="8.6" fill="var(--muted)">10</text>

          ${st === 4 ? `
            <rect x="276" y="168" width="216" height="54" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="384" y="185" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">χ² = 0.72 + 0.36 + 0 (&lt; 5.99 ⇒ Chấp nhận H₀)</text>
            <text x="384" y="209" text-anchor="middle" font-size="13.0" font-weight="900" fill="#ffffff">χ² = 1.08</text>
          ` : `
            <text x="384" y="183" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">${st >= 2 ? '36/50 (0.72) + 36/100 (0.36) + 0/50' : 'χ² = Σ [(Oᵢ − Eᵢ)² ÷ Eᵢ]'}</text>
            <text x="384" y="204" text-anchor="middle" font-size="9.1" font-weight="800" fill="${chi2 < 5.991 ? '#059669' : '#dc2626'}">${st === 0 && dev === 6 ? 'So sánh với ngưỡng 5.991' : `χ² hiện tại = ${chi2.toFixed(2)} (${chi2 < 5.991 ? 'Chấp nhận H₀' : 'Bác bỏ H₀!'})`}</text>
          `}

          ${stageBannerSvg(st, [
            'Kéo độ lệch |O − E|: chỉ khi χ² vượt qua vạch đỏ 5.991 (p < 0.05) mới bác bỏ tỉ lệ 1:2:1!',
            'Kỳ vọng lý thuyết 1:2:1 trên tổng N = 200 cây là E₁ = 50, E₂ = 100, E₃ = 50.',
            'Chia từng (Oᵢ − Eᵢ)² cho đúng Eᵢ của lớp đó: (-6)²/50 = 0.72; (+6)²/100 = 0.36; 0²/50 = 0.',
            'Với k = 3 lớp kiểu hình độc lập, bậc tự do df = 3 − 1 = 2 (χ² < 5.991 ⇒ phù hợp 1:2:1).',
            'Chốt đáp số: Giá trị thống kê χ² = 0.72 + 0.36 + 0 = 1.08!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🌸 <b>Mô phỏng sai số lấy mẫu:</b> Với bộ mẫu <code>[${O.join(', ')}]</code>, thống kê <code>χ² = ${chi2.toFixed(2)}</code> nằm ở vùng <b>${chi2 < 5.991 ? 'Chấp nhận H₀ (p > 0.05)' : 'Bác bỏ H₀ (p < 0.05)'}</b>.`
          : `📐 <b>Kiểm định mẫu F₂ [44, 106, 50]:</b> <code>E = [50, 100, 50]</code> • <code>df = 2</code>.`;
      }
    });
  };

  // 308-2: Chi-Square Test Detecting Genetic Linkage vs Independent Assortment (1:1:1:1)
  window.VARIANT_STAGE_CAPTIONS['308-2'] = {
    title: 'Kiểm Định χ² Bốn Lớp Lai Phân Tích Drosophila (130, 120, 76, 74): Bác Bỏ Phân Ly Độc Lập!',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt mức liên kết gen từ phân ly độc lập phẳng (<code>100:100:100:100</code>) tới mẫu thực nghiệm (<code>130:120:76:74</code>) để thấy <code>χ²</code> vọt vào đuôi bác bỏ!',
      '👣 <b>Bước 1/4:</b> Đặt <b>giả thuyết không <code>H₀</code></b>: hai gen phân ly độc lập <code>1 : 1 : 1 : 1</code> trên <code>N = 400</code> ⇒ Kỳ vọng cả 4 lớp đều bằng <code>Eᵢ = 400 / 4 = 100</code>.',
      '🔎 <b>Bước 2/4:</b> Tính bốn độ lệch <code>(Oᵢ − 100)</code>: lần lượt là <code>+30, +20, −24, −26</code> (tổng đại số bằng <code>0</code>!).',
      '⚖️ <b>Bước 3/4:</b> Bình phương chia <code>100</code>: <code>(900 + 400 + 576 + 676) / 100 = 2552 / 100</code>, vượt rất xa ngưỡng <code>χ²₀.₀₅ (df = 3) = 7.815</code>!',
      '🎯 <b>Đáp án (Bước 4/4):</b> Giá trị thống kê <b>χ² = 25.52</b> (<code>p &lt; 0.001</code>, bác bỏ phân ly độc lập, khẳng định hai gen liên kết với <code>f = 37.5 cM</code>)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['308-2'] = function (mountEl) {
    let mixPct = 50; // 0 = [100,100,100,100], 100 = [130,120,76,74]
    createBioLabShell(mountEl, {
      ariaLabel: 'Kiểm định Chi-bình phương 4 lớp lai phân tích ruồi giấm phát hiện liên kết gen',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Độ lệch khỏi phân ly độc lập 1:1:1:1 (N = 400): <b id="lbl-3082-m">50% mẫu thực</b></span>
          <span style="color:#dc2626;">df = 4 − 1 = 3 · Ngưỡng χ²₀.₀₅ = 7.815</span>
        </div>
        <input id="sl-3082-m" type="range" class="ctrl-slider" min="0" max="100" step="10" value="50" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 1) mixPct = 100;
        else if (st === 0 && mixPct === 100) mixPct = 50;
        const sl = ctrls.querySelector('#sl-3082-m');
        if (sl) sl.value = String(mixPct);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3082-m');
        sl.addEventListener('input', () => {
          mixPct = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const u = mixPct / 100;
        const O = [
          Math.round(100 + 30 * u),
          Math.round(100 + 20 * u),
          Math.round(100 - 24 * u),
          Math.round(100 - 26 * u)
        ];
        const lbl = ctrls.querySelector('#lbl-3082-m');
        if (lbl) lbl.textContent = `[${O.join(', ')}]`;
        const chi2 = O.reduce((s, o) => s + ((o - 100) * (o - 100)) / 100, 0);

        // Right df=3 chi-square density curve f(x) ~ sqrt(x)*exp(-x/2) on x in [0, 28]
        const rx0 = 276, ry0 = 152, rw = 212, rh = 84;
        const csx = (x) => rx0 + (Math.min(28, x) / 28) * rw;
        const pdf3 = (x) => x <= 0 ? 0 : 0.3989 * Math.sqrt(x) * Math.exp(-x / 2);
        const csy = (f) => ry0 - (f / 0.26) * rh;
        let pdfPts = [];
        for (let i = 0; i <= 56; i++) {
          const x = (i / 56) * 28;
          pdfPts.push(`${csx(x).toFixed(1)},${csy(pdf3(x)).toFixed(1)}`);
        }
        let tailPts = [`${csx(7.815).toFixed(1)},${ry0}`];
        for (let i = 16; i <= 56; i++) {
          const x = 7.815 + ((i - 16) / 40) * (28 - 7.815);
          tailPts.push(`${csx(x).toFixed(1)},${csy(pdf3(x)).toFixed(1)}`);
        }
        tailPts.push(`${csx(28).toFixed(1)},${ry0}`);

        const tags = ['Xám-Dài', 'Đen-Cụt', 'Xám-Cụt', 'Đen-Dài'];
        const bCols = ['#0284c7', '#0284c7', '#d97706', '#d97706'];

        svg.innerHTML = `
          ${svgHeader('KIỂM ĐỊNH χ² PHÁT HIỆN LIÊN KẾT GEN (N = 400, H₀: 1:1:1:1)', `O = [${O.join(', ')}]`)}
          <rect x="16" y="38" width="238" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="135" y="54" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">4 LỚP LAI PHÂN TÍCH vs. KỲ VỌNG E = 100</text>
          <line x1="32" y1="196" x2="242" y2="196" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="32" y1="118" x2="242" y2="118" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 2" />
          <text x="242" y="113" text-anchor="end" font-size="8.6" font-weight="800" fill="#dc2626">E = 100</text>
          ${O.map((v, i) => {
            const bx = 42 + i * 50;
            const bh = (v / 145) * 113;
            return `
              <rect x="${bx}" y="${(196 - bh).toFixed(1)}" width="28" height="${bh.toFixed(1)}" rx="3" fill="${bCols[i]}" opacity="0.86" />
              <line x1="${bx + 14}" y1="118" x2="${bx + 14}" y2="${(196 - bh).toFixed(1)}" stroke="#10b981" stroke-width="1.4" />
              <circle cx="${bx + 14}" cy="${(196 - bh).toFixed(1)}" r="2.6" fill="${bCols[i]}" />
              <text x="${bx + 14}" y="${(191 - bh).toFixed(1)}" text-anchor="middle" font-size="8.7" font-weight="800" fill="var(--fg)">${v}</text>
              <text x="${bx + 14}" y="211" text-anchor="middle" font-size="8.5" font-weight="750" fill="var(--fg)">${tags[i]}</text>
            `;
          }).join('')}
          <text x="135" y="224" text-anchor="middle" font-size="8.6" fill="var(--muted)">Xanh: Gốc trội hơn • Cam: Hoán vị ít hơn</text>

          <rect x="264" y="38" width="242" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="385" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">VÙNG BÁC BỎ p &lt; 0.05 TRÊN χ² (df = 3)</text>
          <polygon points="${tailPts.join(' ')}" fill="rgba(220,38,38,0.22)" />
          <line x1="${rx0}" y1="${ry0}" x2="${rx0 + rw + 4}" y2="${ry0}" stroke="var(--fg)" stroke-width="1.3" />
          <line x1="${rx0}" y1="66" x2="${rx0}" y2="${ry0}" stroke="var(--fg)" stroke-width="1.2" />
          <polyline fill="none" stroke="#0284c7" stroke-width="2.2" points="${pdfPts.join(' ')}" />
          <line x1="${csx(7.815)}" y1="68" x2="${csx(7.815)}" y2="${ry0}" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3 2" />
          <text x="${csx(7.815) + 3}" y="78" font-size="8.6" font-weight="800" fill="#dc2626">7.815</text>

          <line x1="${csx(chi2)}" y1="86" x2="${csx(chi2)}" y2="${ry0}" stroke="${chi2 > 7.815 ? '#dc2626' : '#059669'}" stroke-width="2.2" />
          <circle cx="${csx(chi2)}" cy="${ry0 - 4}" r="4.5" fill="${chi2 > 7.815 ? '#dc2626' : '#10b981'}" stroke="#ffffff" stroke-width="1.3" />
          <text x="${rx0}" y="${ry0 + 13}" text-anchor="middle" font-size="8.6" fill="var(--muted)">0</text>
          <text x="${csx(7.815)}" y="${ry0 + 13}" text-anchor="middle" font-size="8.6" font-weight="800" fill="#dc2626">7.815</text>
          <text x="${csx(25.52)}" y="${ry0 + 13}" text-anchor="middle" font-size="8.6" font-weight="800" fill="var(--fg)">${st >= 3 ? '25.52' : '25'}</text>

          ${st === 4 ? `
            <rect x="276" y="168" width="218" height="54" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="385" y="185" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">(900+400+576+676)/100 ≫ 7.815 (Liên kết!)</text>
            <text x="385" y="209" text-anchor="middle" font-size="13.0" font-weight="900" fill="#ffffff">χ² = 25.52</text>
          ` : `
            <text x="385" y="184" text-anchor="middle" font-size="8.9" font-weight="800" fill="var(--fg)">${st >= 2 ? 'Δ = [+30, +20, −24, −26] ⇒ ΣΔ² = 2552' : 'H₀: E₁ = E₂ = E₃ = E₄ = 100 ruồi'}</text>
            <text x="385" y="204" text-anchor="middle" font-size="9.1" font-weight="800" fill="${chi2 > 7.815 ? '#dc2626' : '#059669'}">${st === 0 && mixPct === 100 ? 'Đối chiếu ngưỡng 7.815' : `χ² = ${chi2.toFixed(2)} (${chi2 > 7.815 ? 'Bác bỏ 1:1:1:1!' : 'Chấp nhận 1:1:1:1'})`}</text>
          `}

          ${stageBannerSvg(st, [
            'Kéo độ lệch từ 0% đến 100%: khi 2 lớp gốc trội hẳn lên, kim χ² vượt xa mốc 7.815!',
            'Giả thuyết H₀ (phân ly độc lập 1:1:1:1 trên N = 400) cho kỳ vọng phẳng Eᵢ = 100 ở cả 4 lớp.',
            'Độ lệch từng lớp: +30, +20, −24, −26 ⇒ bình phương: 900, 400, 576, 676.',
            'Chia cho E = 100 được χ² = 2552 / 100 ≫ 7.815 (df = 3) ⇒ bác bỏ H₀, khẳng định liên kết gen!',
            'Chốt đáp số: Giá trị thống kê χ² = 25.52!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🪰 <b>Thử nghiệm phân bố [${O.join(', ')}]:</b> Giá trị <code>χ² = ${chi2.toFixed(2)}</code> so với ngưỡng <code>7.815</code> ở <code>df = 3</code>.`
          : `📐 <b>Kiểm định liên kết gen:</b> Hai lớp giao tử hoán vị chỉ chiếm <code>(76+74)/400 = 37.5% &lt; 50%</code> làm <code>χ²</code> tăng vọt.`;
      }
    });
  };

  // 308-3: Chi-Square Test for Hardy-Weinberg Equilibrium on MN Blood Group (df = 3 - 1 - 1 = 1)
  window.VARIANT_STAGE_CAPTIONS['308-3'] = {
    title: 'Kiểm Định χ² Cân Bằng Hardy–Weinberg Hệ Nhóm Máu MN (N = 500, Thiếu Hụt Dị Hợp & df = 1)',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo hệ số nội phối / thiếu hụt dị hợp <code>F (0.00..0.36)</code> để thấy cột <code>MN</code> tụt thấp hơn vòm cân bằng Hardy–Weinberg <code>[125, 250, 125]</code>!',
      '👣 <b>Bước 1/4:</b> Ước lượng trực tiếp tần số alen từ mẫu <code>[160 MM, 180 MN, 160 NN]</code>: <code>p(M) = (2×160 + 180)/1000 = 0.50</code> và <code>q(N) = 0.50</code>.',
      '🔎 <b>Bước 2/4:</b> Số cá thể kỳ vọng theo Hardy–Weinberg (<code>N·p², N·2pq, N·q²</code>) là <code>E(MM) = 125, E(MN) = 250, E(NN) = 125</code>.',
      '⚖️ <b>Bước 3/4:</b> Lưu ý bậc tự do mất đi 2 ràng buộc (tổng <code>N</code> và tham số <code>p̂</code> ước lượng từ mẫu): <code>df = 3 − 1 − 1 = 1</code> (ngưỡng <code>3.84</code>)!',
      '🎯 <b>Đáp án (Bước 4/4):</b> <code>χ² = 35²/125 + (−70)²/250 + 35²/125 = 9.80 + 19.60 + 9.80</code> = <b>39.20</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['308-3'] = function (mountEl) {
    let fCoef = 0.12; // F = 0.28 gives exact [160, 180, 160]!
    createBioLabShell(mountEl, {
      ariaLabel: 'Kiểm định Chi-bình phương cân bằng Hardy-Weinberg nhóm máu đồng trội MN trên 500 người',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Hệ số thiếu hụt dị hợp tử <code>F</code> (p = q = 0.50): <b id="lbl-3083-f">F = 0.12</b></span>
          <span style="color:#7c3aed;">N = 500 · HW chuẩn = [125, 250, 125] · df = 1</span>
        </div>
        <input id="sl-3083-f" type="range" class="ctrl-slider" min="0.00" max="0.36" step="0.04" value="0.12" />
      `,
      onStageChange(st, ctrls) {
        if (st >= 1) fCoef = 0.28;
        else if (st === 0 && Math.abs(fCoef - 0.28) < 0.01) fCoef = 0.12;
        const sl = ctrls.querySelector('#sl-3083-f');
        if (sl) sl.value = String(fCoef);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3083-f');
        sl.addEventListener('input', () => {
          fCoef = parseFloat(sl.value);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-3083-f');
        const oMN = Math.round(250 * (1 - fCoef));
        const oMM = Math.round((500 - oMN) / 2);
        const oNN = 500 - oMN - oMM;
        const O = [oMM, oMN, oNN];
        const E = [125, 250, 125];
        if (lbl) lbl.textContent = `F = ${fCoef.toFixed(2)} ⇒ [${O.join(', ')}]`;
        const chi2 = ((oMM - 125) ** 2) / 125 + ((oMN - 250) ** 2) / 250 + ((oNN - 125) ** 2) / 125;

        const gNames = ['MM', 'MN', 'NN'];
        const hwArch = [0, 1, 2].map(i => `${66 + i * 68},${(196 - (E[i] / 270) * 116).toFixed(1)}`).join(' ');
        const obsArch = [0, 1, 2].map(i => `${50 + i * 68},${(196 - (O[i] / 270) * 116).toFixed(1)}`).join(' ');

        svg.innerHTML = `
          ${svgHeader('KIỂM ĐỊNH χ² HARDY–WEINBERG NHÓM MÁU MN (N = 500, df = 1)', `O = [${O.join(', ')}]`)}
          <rect x="16" y="38" width="238" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="135" y="54" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">THIẾU HỤT DỊ HỢP MN vs. VÒM HW</text>
          <line x1="32" y1="196" x2="240" y2="196" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="32" y1="70" x2="32" y2="196" stroke="var(--fg)" stroke-width="1.2" />
          ${[60, 125, 185, 250].map(v => `<line x1="28" y1="${(196 - (v / 270) * 116).toFixed(1)}" x2="32" y2="${(196 - (v / 270) * 116).toFixed(1)}" stroke="var(--fg)" stroke-width="1.1" />`).join('')}
          <line x1="32" y1="${(196 - (125 / 270) * 116).toFixed(1)}" x2="236" y2="${(196 - (125 / 270) * 116).toFixed(1)}" stroke="#059669" stroke-width="1.0" stroke-dasharray="2 3" opacity="0.55" />
          <!-- Authentic Biconcave Erythrocytes with Codominant Glycophorin-A M & N Surface Antigens -->
          <ellipse cx="59" cy="78" rx="12" ry="6" fill="rgba(220,38,38,0.20)" stroke="#dc2626" stroke-width="1.3" />
          <ellipse cx="59" cy="78" rx="5" ry="2.2" fill="none" stroke="#dc2626" stroke-width="0.9" opacity="0.7" />
          <circle cx="51" cy="71" r="2.1" fill="#0284c7" />
          <circle cx="67" cy="71" r="2.1" fill="#0284c7" />
          <ellipse cx="195" cy="78" rx="12" ry="6" fill="rgba(220,38,38,0.20)" stroke="#dc2626" stroke-width="1.3" />
          <ellipse cx="195" cy="78" rx="5" ry="2.2" fill="none" stroke="#dc2626" stroke-width="0.9" opacity="0.7" />
          <circle cx="187" cy="71" r="2.1" fill="#d97706" />
          <circle cx="203" cy="71" r="2.1" fill="#d97706" />
          ${[0, 1, 2].map(i => {
            const bx = 42 + i * 68;
            const hO = (O[i] / 270) * 116;
            const hE = (E[i] / 270) * 116;
            return `
              <rect x="${bx}" y="${(196 - hO).toFixed(1)}" width="16" height="${hO.toFixed(1)}" rx="3" fill="#7c3aed" />
              <rect x="${bx + 18}" y="${(196 - hE).toFixed(1)}" width="16" height="${hE.toFixed(1)}" rx="3" fill="rgba(5,150,105,0.22)" stroke="#059669" stroke-width="1.4" stroke-dasharray="3 2" />
              <circle cx="${bx + 8}" cy="${(196 - hO).toFixed(1)}" r="2.8" fill="#7c3aed" />
              <circle cx="${bx + 26}" cy="${(196 - hE).toFixed(1)}" r="2.8" fill="#059669" />
              <text x="${bx + 8}" y="${(190 - hO).toFixed(1)}" text-anchor="middle" font-size="8.6" font-weight="800" fill="#7c3aed">${O[i]}</text>
              <text x="${bx + 17}" y="211" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">${gNames[i]}</text>
              <text x="${bx + 17}" y="224" text-anchor="middle" font-size="8.5" fill="#059669">E=${E[i]}</text>
            `;
          }).join('')}
          <polyline fill="none" stroke="#059669" stroke-width="1.8" stroke-dasharray="3 2" points="${hwArch}" />
          <polyline fill="none" stroke="#7c3aed" stroke-width="1.8" points="${obsArch}" />

          <rect x="264" y="38" width="242" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="385" y="55" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">ƯỚC LƯỢNG ALEN &amp; BẬC TỰ DO df = 1</text>
          <text x="276" y="76" font-size="8.9" fill="#0284c7">• Tần số mẫu: <tspan font-weight="800">p(M) = (320+180)/1000 = 0.50</tspan></text>
          <text x="276" y="95" font-size="8.9" fill="#059669">• Kỳ vọng HW: <tspan font-weight="800">125 MM : 250 MN : 125 NN</tspan></text>
          <text x="276" y="114" font-size="8.9" font-weight="800" fill="#d97706">• Bậc tự do: <tspan font-weight="800">df = 3(lớp) − 1(N) − 1(p̂) = 1</tspan></text>
          ${st >= 2 ? `<text x="276" y="133" font-size="8.9" font-weight="800" fill="#7c3aed">• Ba hạng tử: 9.80 + 19.60 + 9.80</text>` : ''}

          ${st === 4 ? `
            <rect x="276" y="148" width="218" height="70" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="385" y="167" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">GIÁ TRỊ χ² KIỂM ĐỊNH HARDY–WEINBERG</text>
            <text x="385" y="193" text-anchor="middle" font-size="13.0" font-weight="900" fill="#ffffff">χ² = 39.20</text>
            <text x="385" y="210" text-anchor="middle" font-size="8.7" font-weight="750" fill="#ffffff">(&gt; 3.84 ở df = 1 ⇒ Bác bỏ cân bằng HW!)</text>
          ` : `
            <rect x="276" y="148" width="218" height="64" rx="7" fill="var(--card-alt)" stroke="var(--border)" />
            <text x="385" y="170" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">χ² = N × F² = 500 × ${fCoef.toFixed(2)}²</text>
            <text x="385" y="193" text-anchor="middle" font-size="9.8" font-weight="850" fill="#7c3aed">${st === 0 && Math.abs(fCoef - 0.28) < 0.01 ? 'Σ(O − E)² / E' : `χ² hiện tại = ${chi2.toFixed(2)}`}</text>
          `}

          ${stageBannerSvg(st, [
            'Kéo hệ số F từ 0 (cân bằng HW hoàn hảo χ² = 0) lên 0.28 (thiếu hụt 70 cá thể dị hợp MN)!',
            'Từ [160, 180, 160] đếm trực tiếp alen: p(M) = (2×160 + 180) / 1000 = 0.50; q(N) = 0.50.',
            'Kỳ vọng HW với N = 500: E(MM) = 125, E(MN) = 250, E(NN) = 125.',
            'Vì p(M) ước lượng từ chính mẫu khảo sát nên df = 3 − 1 − 1 = 1 (ngưỡng χ²₀.₀₅ = 3.84).',
            'Chốt đáp số: χ² = 35²/125 + (−70)²/250 + 35²/125 = 9.8 + 19.6 + 9.8 = 39.20!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🩸 <b>Khảo sát cấu trúc di truyền tại F = ${fCoef.toFixed(2)}:</b> Số dị hợp <code>MN = ${oMN}</code> so với mức cân bằng ngẫu phối <code>250</code>.`
          : `📐 <b>Liên hệ giải tích Wright:</b> Với <code>F = (250 − 180)/250 = 0.28</code>, ta luôn có <code>χ² = N · F² = 500 × 0.0784</code>.`;
      }
    });
  };

  // 308-4: Minimum Sample Size N_min to Reject 1:1 Hypothesis When True Ratio is 55% : 45%
  window.VARIANT_STAGE_CAPTIONS['308-4'] = {
    title: 'Đường Thẳng Lũy Tiến χ²(N) = 0.01·N & Cỡ Mẫu Tối Thiểu Phát Hiện Sai Lệch 55% : 45%',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt cỡ mẫu khảo sát <code>N (80..480 cá thể)</code> khi tỉ lệ thực tế cố định <code>55% : 45%</code> để xem vì sao mẫu nhỏ không đủ lực thống kê bác bỏ <code>1 : 1</code>!',
      '👣 <b>Bước 1/4:</b> Với cỡ mẫu <code>N</code> bất kỳ: thực tế thu được <code>O₁ = 0.55 N, O₂ = 0.45 N</code> trong khi giả thuyết <code>1 : 1</code> kỳ vọng <code>E₁ = E₂ = 0.50 N</code>.',
      '🔎 <b>Bước 2/4:</b> Lập biểu thức <code>χ²(N) = (0.05 N)²/(0.50 N) + (−0.05 N)²/(0.50 N) = 0.005 N + 0.005 N = 0.01 N</code> (tăng tuyến tính theo <code>N</code>!).',
      '⚖️ <b>Bước 3/4:</b> Ở <code>df = 2 − 1 = 1</code>, để bác bỏ giả thuyết <code>1 : 1</code> ở mức <code>p ≤ 0.05</code> cần đường <code>0.01 N</code> cắt qua ngưỡng ngang <code>χ²₀.₀₅ = 3.84</code>.',
      '🎯 <b>Đáp án (Bước 4/4):</b> Giải <code>0.01 × N_min = 3.84</code> thu được cỡ mẫu tối thiểu <b>N_min = 384 cá thể</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['308-4'] = function (mountEl) {
    let nSamp = 200;
    createBioLabShell(mountEl, {
      ariaLabel: 'Đồ thị tuyến tính Chi-bình phương theo cỡ mẫu N cắt ngưỡng tới hạn 3.84 tại N = 384',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Cỡ mẫu lai phân tích <code>N</code> (tỉ lệ thực 55% : 45%): <b id="lbl-3084-n">200 cá thể</b></span>
          <span style="color:#0284c7;">df = 1 · Ngưỡng bác bỏ χ²₀.₀₅ = 3.84</span>
        </div>
        <input id="sl-3084-n" type="range" class="ctrl-slider" min="80" max="480" step="16" value="200" />
      `,
      onStageChange(st, ctrls) {
        if (st === 1) nSamp = 160;
        else if (st === 2) nSamp = 256;
        else if (st === 3) nSamp = 336;
        else if (st === 4) nSamp = 384;
        else if (st === 0 && nSamp === 384) nSamp = 200;
        const sl = ctrls.querySelector('#sl-3084-n');
        if (sl) sl.value = String(nSamp);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-3084-n');
        sl.addEventListener('input', () => {
          nSamp = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-3084-n');
        if (lbl) lbl.textContent = `${nSamp} cá thể`;
        const chiCur = 0.01 * nSamp;
        const gx0 = 54, gy0 = 210, gw = 244, gh = 148;
        const sx = (n) => gx0 + (n / 500) * gw;
        const sy = (c) => gy0 - (c / 5.2) * gh;

        svg.innerHTML = `
          ${svgHeader('LỰC THỐNG KÊ χ²(N) = 0.01·N & CỠ MẪU TỐI THIỂU (55% : 45%)', `N = ${nSamp} cá thể`)}
          <polygon points="${gx0},${sy(3.84)} ${sx(500)},${sy(3.84)} ${sx(500)},${sy(5.2)} ${gx0},${sy(5.2)}" fill="rgba(16,185,129,0.10)" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0 + gw + 8}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy0 - gh - 8}" stroke="var(--fg)" stroke-width="1.4" />
          ${[1.0, 2.0, 3.84, 5.0].map(c => `<line x1="${gx0 - 4}" y1="${sy(c)}" x2="${gx0}" y2="${sy(c)}" stroke="var(--fg)" stroke-width="1.1" />`).join('')}
          ${[100, 200, 300, 384, 500].map(n => `<line x1="${sx(n)}" y1="${gy0}" x2="${sx(n)}" y2="${gy0 + 4}" stroke="var(--fg)" stroke-width="1.1" /><text x="${sx(n)}" y="${gy0 + 14}" text-anchor="middle" font-size="8.7" fill="${n === 384 ? '#059669' : 'var(--fg)'}" font-weight="${n === 384 ? '850' : '400'}">${n === 384 && st < 4 ? 'N*' : n}</text>`).join('')}
          <text x="${gx0 - 6}" y="${sy(5.0) + 3}" text-anchor="end" font-size="8.8" fill="var(--muted)">5.0</text>
          <text x="${gx0 - 6}" y="${sy(3.84) + 3}" text-anchor="end" font-size="8.8" font-weight="800" fill="#dc2626">3.84</text>
          <text x="${gx0 - 6}" y="${sy(2.0) + 3}" text-anchor="end" font-size="8.8" fill="var(--muted)">2.0</text>
          <text x="${gx0 - 6}" y="${sy(1.0) + 3}" text-anchor="end" font-size="8.8" fill="var(--muted)">1.0</text>
          <text x="${gx0 + gw / 2}" y="${gy0 + 26}" text-anchor="middle" font-size="9.1" font-weight="750" fill="var(--fg)">Cỡ mẫu khảo sát N (cá thể)</text>

          <line x1="${gx0}" y1="${sy(3.84)}" x2="${sx(500)}" y2="${sy(3.84)}" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 2" />
          <text x="${gx0 + 8}" y="${sy(3.84) - 5}" font-size="8.7" font-weight="800" fill="#dc2626">Ngưỡng bác bỏ χ²₀.₀₅ = 3.84 (df = 1)</text>

          <line x1="${gx0}" y1="${gy0}" x2="${sx(500)}" y2="${sy(5.0)}" stroke="#0284c7" stroke-width="2.6" />
          <line x1="${sx(nSamp)}" y1="${gy0}" x2="${sx(nSamp)}" y2="${sy(chiCur)}" stroke="#059669" stroke-width="1.3" stroke-dasharray="3 2" />
          <circle cx="${sx(384)}" cy="${sy(3.84)}" r="4.2" fill="#dc2626" />
          <circle cx="${sx(nSamp)}" cy="${sy(chiCur)}" r="5.2" fill="${chiCur >= 3.84 ? '#10b981' : '#d97706'}" stroke="#ffffff" stroke-width="1.5" />

          <rect x="314" y="38" width="192" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="410" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">TỈ LỆ CỐ ĐỊNH 55% : 45%</text>
          <rect x="326" y="66" width="94" height="18" rx="4" fill="#0284c7" />
          <rect x="422" y="66" width="72" height="18" rx="4" fill="#d97706" />
          <line x1="412" y1="62" x2="412" y2="88" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="2 2" />
          <text x="326" y="102" font-size="8.9" fill="var(--fg)">• Trội (55%): <tspan font-weight="800">O₁ = ${(0.55 * nSamp).toFixed(1)}</tspan></text>
          <text x="326" y="119" font-size="8.9" fill="var(--fg)">• Lặn (45%): <tspan font-weight="800">O₂ = ${(0.45 * nSamp).toFixed(1)}</tspan></text>
          <text x="326" y="136" font-size="8.9" fill="#0284c7">• Kỳ vọng 1:1: <tspan font-weight="800">E₁ = E₂ = ${(0.50 * nSamp).toFixed(1)}</tspan></text>
          ${st >= 2 ? `<text x="323" y="153" font-size="8.6" font-weight="800" fill="#7c3aed">• Ta có: χ² = 2(0.05N)²/(0.5N) = 0.01N</text>` : ''}

          ${st === 4 ? `
            <rect x="326" y="162" width="168" height="58" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="410" y="179" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">CỠ MẪU TỐI THIỂU ĐẠT χ² = 3.84</text>
            <text x="410" y="205" text-anchor="middle" font-size="12.8" font-weight="900" fill="#ffffff">N_min = 384 cá thể</text>
          ` : (st < 2 ? `
            <text x="410" y="178" text-anchor="middle" font-size="9.2" font-weight="800" fill="${chiCur >= 3.84 ? '#059669' : '#d97706'}">χ²(${nSamp}) = ${chiCur.toFixed(2)}</text>
            <text x="410" y="198" text-anchor="middle" font-size="8.8" fill="var(--muted)">${chiCur >= 3.84 ? 'Đủ lực bác bỏ giả thuyết 1:1!' : 'Mẫu còn nhỏ ⇒ chưa bác bỏ được 1:1'}</text>
          ` : '')}

          ${stageBannerSvg(st, [
            'Kéo cỡ mẫu N tăng dần: cùng độ lệch 55%:45% nhưng mẫu nhỏ cho χ² < 3.84 (âm tính giả)!',
            'Biểu diễn theo N: O₁ = 0.55 N, O₂ = 0.45 N và E₁ = E₂ = 0.50 N (độ lệch ±0.05 N).',
            'Thay vào công thức: χ² = (0.0025 N²)/(0.5 N) × 2 = 0.005 N × 2 = 0.01 N.',
            'Giao điểm của tia χ² = 0.01 N với ngưỡng ngang χ²₀.₀₅ = 3.84 (df = 1) xác định N_min.',
            'Chốt đáp số: N_min = 3.84 ÷ 0.01 = 384 cá thể!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `📊 <b>Tại cỡ mẫu N = ${nSamp}:</b> Dù thực tế lệch <code>55% : 45%</code>, giá trị <code>χ² = ${chiCur.toFixed(2)}</code> ${chiCur < 3.84 ? 'vẫn nhỏ hơn <code>3.84</code> nên chưa đủ bằng chứng thống kê bác bỏ tỉ lệ <code>1:1</code>!' : 'đã vượt ngưỡng <code>3.84</code> để bác bỏ <code>1:1</code>!'}`
          : `📐 <b>Quy luật cỡ mẫu di truyền:</b> <code>χ²(N) = 0.01 × ${nSamp} = ${chiCur.toFixed(2)}</code>.`;
      }
    });
  };

  // ==========================================================================
  // CHUYÊN ĐỀ 407: ĐỊNH LƯỢNG BIỂU HIỆN GEN RT-qPCR (2⁻ΔΔCt), PAM CRISPR–Cas9 & ELISA
  // ==========================================================================
  window.VIZ_STAGE_CAPTIONS_EXT['bio_407_qpcrelisa'] = [
    '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt chu kỳ nhiệt <code>n (12..32)</code> để quan sát 4 đường cong huỳnh quang <code>SYBR Green</code> của gen sốc nhiệt <code>HSP70</code> và gen tham chiếu nội <code>Actin</code> ở <code>25 °C</code> vs <code>42 °C</code> vượt qua đường ngưỡng <code>Ct</code>!',
    '👣 <b>Bước 1/4:</b> Chuẩn hóa nội bộ từng mẫu theo gen giữ nhà <code>Actin</code>: ở đối chứng <code>25 °C</code>, <code>ΔCt(25 °C) = Ct(HSP70) − Ct(Actin) = 26.5 − 18.0 = +8.5</code> chu kỳ.',
    '🔎 <b>Bước 2/4:</b> Ở mẫu xử lý sốc nhiệt <code>42 °C</code>, mARN <code>HSP70</code> dồi dào nên vượt ngưỡng sớm hơn: <code>ΔCt(42 °C) = 21.0 − 18.5 = +2.5</code> chu kỳ (đã bù sai lệch lượng cDNA nạp giếng <code>0.5</code> chu kỳ của <code>Actin</code>!).',
    '⚖️ <b>Bước 3/4:</b> Hiệu số chu kỳ chuẩn hóa kép Livak: <code>ΔΔCt = ΔCt(42 °C) − ΔCt(25 °C) = 2.5 − 8.5 = −6.0</code> chu kỳ (tránh bẫy chưa trừ <code>Actin</code> lấy <code>26.5 − 21.0 = 5.5</code>!).',
    '🎯 <b>Đáp án (Bước 4/4):</b> Với hiệu suất khuếch đại chuẩn <code>100%</code>, mức tăng biểu hiện tương đối của gen <code>HSP70</code> là <code>2⁻ΔΔCt = 2⁻⁽⁻⁶·⁰⁾ = 2⁶ =</code> <b>64 lần</b>!'
  ];
  window.VIZ_STAGE_CAPTIONS_EXT[407] = window.VIZ_STAGE_CAPTIONS_EXT['bio_407_qpcrelisa'];

  window.VIZ_REGISTRY['bio_407_qpcrelisa'] = function (mountEl) {
    let cyc = 20.0;
    createBioLabShell(mountEl, {
      ariaLabel: 'Đồ thị khuếch đại huỳnh quang RT-qPCR 4 đường cong HSP70 và Actin ở 25 độ C và 42 độ C theo phương pháp Livak',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Chu kỳ khuếch đại <code>n</code>: <b id="lbl-407-cyc">20.0</b></span>
          <span style="color:#dc2626;">25°C (26.5 | 18.0) · 42°C (21.0 | 18.5)</span>
        </div>
        <input id="sl-407-cyc" type="range" class="ctrl-slider" min="12" max="32" step="0.5" value="20" />
      `,
      onStageChange(st, ctrls) {
        if (st === 1) cyc = 26.5;
        else if (st === 2) cyc = 21.0;
        else if (st === 3) cyc = 23.5;
        else if (st === 4) cyc = 28.0;
        else if (st === 0) cyc = 20.0;
        const sl = ctrls.querySelector('#sl-407-cyc');
        if (sl) sl.value = String(cyc);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-407-cyc');
        sl.addEventListener('input', () => {
          cyc = parseFloat(sl.value);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-407-cyc');
        if (lbl) lbl.textContent = cyc.toFixed(1);

        const gx0 = 52, gy0 = 208, gw = 238, gh = 144;
        const sx = (c) => gx0 + ((c - 10) / 24) * gw;
        const sy = (v) => gy0 - v * gh;
        // Exact logistic curve crossing v = 0.25 at c === ct
        const rfu = (c, ct) => 1.0 / (1.0 + Math.exp(-0.76 * (c - ct) + Math.log(3.0)));
        const buildPath = (ct) => {
          const pts = [];
          for (let c = 10; c <= 34; c += 0.6) {
            pts.push(`${pts.length === 0 ? 'M' : 'L'} ${sx(c).toFixed(1)} ${sy(rfu(c, ct)).toFixed(1)}`);
          }
          return pts.join(' ');
        };

        const yTh = sy(0.25);
        const rH42 = rfu(cyc, 21.0);
        const rH25 = rfu(cyc, 26.5);

        svg.innerHTML = `
          ${svgHeader('ĐỒ THỊ KHUẾCH ĐẠI RT-qPCR & CHUẨN HÓA KÉP LIVAK 2⁻ΔΔCt', `Chu kỳ n = ${cyc.toFixed(1)}`)}
          <line x1="${gx0}" y1="${gy0}" x2="${gx0 + gw + 8}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy0 - gh - 8}" stroke="var(--fg)" stroke-width="1.4" />
          ${[0.25, 0.60, 1.00].map(v => `<line x1="${gx0 - 4}" y1="${sy(v)}" x2="${gx0}" y2="${sy(v)}" stroke="var(--fg)" stroke-width="1.1" />`).join('')}
          ${[10, 18, 21, 26.5, 34].map(c => `<line x1="${sx(c)}" y1="${gy0}" x2="${sx(c)}" y2="${gy0 + 4}" stroke="var(--fg)" stroke-width="1.1" /><text x="${sx(c)}" y="${gy0 + 14}" text-anchor="middle" font-size="8.6" fill="${c === 21 ? '#dc2626' : (c === 26.5 ? '#0284c7' : 'var(--fg)')}" font-weight="${c === 21 || c === 26.5 ? '850' : '400'}">${c}</text>`).join('')}
          <text x="${gx0 - 6}" y="${sy(1.00) + 3}" text-anchor="end" font-size="8.6" fill="var(--muted)">1.00</text>
          <text x="${gx0 - 6}" y="${sy(0.60) + 3}" text-anchor="end" font-size="8.6" fill="var(--muted)">0.60</text>
          <text x="${gx0 - 6}" y="${yTh + 3}" text-anchor="end" font-size="8.6" font-weight="800" fill="#d97706">0.25</text>
          <text x="${gx0 + gw / 2}" y="${gy0 + 26}" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">Chu kỳ nhiệt PCR (Ct = giao điểm ngưỡng)</text>

          <line x1="${gx0}" y1="${yTh}" x2="${sx(34)}" y2="${yTh}" stroke="#d97706" stroke-width="1.4" stroke-dasharray="4 2" />
          <text x="${sx(33.6)}" y="${yTh + 12}" text-anchor="end" font-size="8.5" font-weight="800" fill="#d97706">Ngưỡng Ct</text>

          <path d="${buildPath(18.0)}" fill="none" stroke="#64748b" stroke-width="1.7" stroke-dasharray="3 2" />
          <path d="${buildPath(18.5)}" fill="none" stroke="#0d9488" stroke-width="1.7" stroke-dasharray="5 2" />
          <path d="${buildPath(21.0)}" fill="none" stroke="#dc2626" stroke-width="2.5" />
          <path d="${buildPath(26.5)}" fill="none" stroke="#0284c7" stroke-width="2.4" />

          <circle cx="${sx(18.0)}" cy="${yTh}" r="3.4" fill="#64748b" />
          <circle cx="${sx(18.5)}" cy="${yTh}" r="3.4" fill="#0d9488" />
          <circle cx="${sx(21.0)}" cy="${yTh}" r="4.2" fill="#dc2626" stroke="#ffffff" stroke-width="1.2" />
          <circle cx="${sx(26.5)}" cy="${yTh}" r="4.2" fill="#0284c7" stroke="#ffffff" stroke-width="1.2" />

          <line x1="58" y1="68" x2="72" y2="68" stroke="#64748b" stroke-width="1.8" stroke-dasharray="3 2" />
          <text x="76" y="71" font-size="8.5" fill="var(--fg)">Actin (18.0 | 18.5)</text>
          <line x1="58" y1="84" x2="72" y2="84" stroke="#dc2626" stroke-width="2.4" />
          <text x="76" y="87" font-size="8.5" font-weight="800" fill="#dc2626">HSP70 42°C (21.0)</text>
          <line x1="58" y1="100" x2="72" y2="100" stroke="#0284c7" stroke-width="2.4" />
          <text x="76" y="103" font-size="8.5" font-weight="800" fill="#0284c7">HSP70 25°C (26.5)</text>

          <line x1="${sx(cyc)}" y1="${gy0}" x2="${sx(cyc)}" y2="60" stroke="#10b981" stroke-width="1.2" stroke-dasharray="2 2" />
          <circle cx="${sx(cyc)}" cy="${sy(rH42)}" r="4.2" fill="#dc2626" stroke="#ffffff" stroke-width="1.3" />
          <circle cx="${sx(cyc)}" cy="${sy(rH25)}" r="4.2" fill="#0284c7" stroke="#ffffff" stroke-width="1.3" />

          <rect x="308" y="38" width="198" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="407" y="54" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">CHUẨN HÓA NỘI ACTIN (LIVAK)</text>
          <text x="318" y="74" font-size="8.7" fill="#0284c7">• Mẫu 25 °C: <tspan font-weight="800">HSP70 = 26.5 | Actin = 18.0</tspan></text>
          <text x="318" y="90" font-size="8.7" fill="#dc2626">• Mẫu 42 °C: <tspan font-weight="800">HSP70 = 21.0 | Actin = 18.5</tspan></text>
          ${st >= 1 ? `<text x="318" y="108" font-size="8.8" font-weight="750" fill="var(--fg)">• ΔCt(25 °C) = 26.5 − 18.0 = +8.5</text>` : `<text x="318" y="108" font-size="8.7" fill="var(--muted)">• Huỳnh quang HSP70(42°C): ${rH42.toFixed(2)} RFU</text>`}
          ${st >= 2 ? `<text x="318" y="125" font-size="8.8" font-weight="750" fill="var(--fg)">• ΔCt(42 °C) = 21.0 − 18.5 = +2.5</text>` : `<text x="318" y="125" font-size="8.7" fill="var(--muted)">• Huỳnh quang HSP70(25°C): ${rH25.toFixed(2)} RFU</text>`}
          ${st >= 3 ? `<text x="318" y="143" font-size="8.8" font-weight="800" fill="#7c3aed">• ΔΔCt = 2.5 − 8.5 = −6.0 chu kỳ</text>` : ''}

          ${st === 4 ? `
            <rect x="318" y="156" width="178" height="64" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="407" y="175" text-anchor="middle" font-size="8.7" font-weight="800" fill="#ffffff">MỨC TĂNG BIỂU HIỆN 2⁻ΔΔCt = 2⁶</text>
            <text x="407" y="203" text-anchor="middle" font-size="13.2" font-weight="900" fill="#ffffff">64 lần (HSP70 ↑)</text>
          ` : (st === 3 ? `
            <rect x="318" y="156" width="178" height="62" rx="7" fill="var(--card-alt)" stroke="#d97706" />
            <text x="407" y="176" text-anchor="middle" font-size="8.8" font-weight="800" fill="#d97706">Bù lệch nạp khuôn Actin (+0.5)</text>
            <text x="407" y="196" text-anchor="middle" font-size="8.6" fill="var(--fg)">Tránh bẫy lấy 2⁵·⁵ = 45.3 lần!</text>
          ` : '')}

          ${stageBannerSvg(st, [
            'Kéo chu kỳ n: mẫu sốc nhiệt 42 °C có nhiều cDNA HSP70 hơn nên vượt ngưỡng ở Ct = 21.0 thay vì 26.5!',
            'Bước 1: Chuẩn hóa mẫu đối chứng 25 °C theo Actin: ΔCt(25 °C) = 26.5 − 18.0 = 8.5.',
            'Bước 2: Chuẩn hóa mẫu xử lý 42 °C theo Actin: ΔCt(42 °C) = 21.0 − 18.5 = 2.5.',
            'Bước 3: Trừ chuẩn hóa kép ΔΔCt = 2.5 − 8.5 = −6.0 chu kỳ (mỗi chu kỳ sớm hơn gấp đôi khuôn).',
            'Chốt đáp số: Mức tăng phiên mã tương đối 2⁻ΔΔCt = 2⁶ = 64 lần!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🧬 <b>Tại chu kỳ n = ${cyc.toFixed(1)}:</b> Tín hiệu huỳnh quang chuẩn hóa <code>HSP70 (42 °C)</code> đạt <code>${rH42.toFixed(2)}</code> trong khi <code>HSP70 (25 °C)</code> mới ở mức <code>${rH25.toFixed(2)}</code>.`
          : `📐 <b>Phương pháp Livak (RT-qPCR):</b> <code>ΔCt<sub>25</sub> = 8.5</code>, <code>ΔCt<sub>42</sub> = 2.5</code> ⇒ <code>ΔΔCt = −6.0</code>.`;
      }
    });
  };

  // 407-2: Real Amplification Efficiency E% per qPCR Cycle
  window.VARIANT_STAGE_CAPTIONS['407-2'] = {
    title: 'Hiệu Suất Khuếch Đại Thực Mỗi Chu Kỳ qPCR: N_A/N_B = (1 + E)^ΔCt',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt thử nghiệm hiệu suất khuếch đại <code>E (60%..100%)</code> để khớp khoảng cách chu kỳ ngưỡng giữa mẫu chuẩn <code>A (3.61×10⁵ bản sao/μL, Ct_A = 21.4)</code> và mẫu chuẩn <code>B (1.00×10⁵ bản sao/μL)</code>!',
      '👣 <b>Bước 1/4:</b> Tại ngưỡng huỳnh quang chung, lượng sản phẩm ADN tích lũy của hai giếng chuẩn bằng nhau: <code>N_A × (1 + E)^(Ct_A) = N_B × (1 + E)^(Ct_B)</code>.',
      '🔎 <b>Bước 2/4:</b> Chia hai vế thu được phương trình hiệu suất thực: <code>(1 + E)^(Ct_B − Ct_A) = N_A ÷ N_B</code> với <code>ΔCt = 23.4 − 21.4 = 2.0</code> chu kỳ.',
      '⚖️ <b>Bước 3/4:</b> Thay số: <code>(1 + E)² = (3.61 × 10⁵) ÷ (1.00 × 10⁵) = 3.61</code> ⇒ Khai căn bậc hai được hệ số nhân mỗi chu kỳ <code>1 + E = 1.90</code>!',
      '🎯 <b>Đáp án (Bước 4/4):</b> Hiệu suất khuếch đại thực của phản ứng qPCR là <code>E = 1.90 − 1.00 = 0.90 =</code> <b>90%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['407-2'] = function (mountEl) {
    let effPct = 78;
    createBioLabShell(mountEl, {
      ariaLabel: 'Đồ thị xác định hiệu suất khuếch đại thực E của phản ứng qPCR từ hai mẫu chuẩn A và B lệch nhau 2 chu kỳ Ct',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Thử hiệu suất khuếch đại <code>E</code>: <b id="lbl-4072-e">78%</b></span>
          <span style="color:#0284c7;">N_A = 3.61×10⁵ (Ct 21.4) · N_B = 1.00×10⁵ (Ct 23.4)</span>
        </div>
        <input id="sl-4072-e" type="range" class="ctrl-slider" min="60" max="100" step="2" value="78" />
      `,
      onStageChange(st, ctrls) {
        if (st === 1) effPct = 82;
        else if (st === 2) effPct = 86;
        else if (st >= 3) effPct = 90;
        else if (st === 0 && effPct === 90) effPct = 78;
        const sl = ctrls.querySelector('#sl-4072-e');
        if (sl) sl.value = String(effPct);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4072-e');
        sl.addEventListener('input', () => {
          effPct = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-4072-e');
        if (lbl) lbl.textContent = `${effPct}%`;

        const factor = 1 + effPct / 100;
        const ctA = 21.4;
        const ctBSim = ctA + Math.log(3.61) / Math.log(factor);
        const dCtSim = ctBSim - ctA;

        const gx0 = 54, gy0 = 208, gw = 236, gh = 144;
        const sx = (c) => gx0 + ((c - 16) / 11) * gw;
        const sy = (v) => gy0 - v * gh;
        const slopeK = 0.72 * Math.log(factor) / Math.log(1.9);
        const rfu = (c, ct) => 1.0 / (1.0 + Math.exp(-slopeK * (c - ct) + Math.log(2.5714)));
        const buildCurve = (ct) => {
          const pts = [];
          for (let c = 16; c <= 27; c += 0.35) {
            pts.push(`${pts.length === 0 ? 'M' : 'L'} ${sx(c).toFixed(1)} ${sy(rfu(c, ct)).toFixed(1)}`);
          }
          return pts.join(' ');
        };
        const yTh = sy(0.28);

        svg.innerHTML = `
          ${svgHeader('XÁC ĐỊNH HIỆU SUẤT KHUẾCH ĐẠI qPCR: (1 + E)^ΔCt = N_A / N_B', `Thử E = ${effPct}%`)}
          <line x1="${gx0}" y1="${gy0}" x2="${gx0 + gw + 8}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy0 - gh - 8}" stroke="var(--fg)" stroke-width="1.4" />
          ${[0.28, 0.65, 1.00].map(v => `<line x1="${gx0 - 4}" y1="${sy(v)}" x2="${gx0}" y2="${sy(v)}" stroke="var(--fg)" stroke-width="1.1" />`).join('')}
          ${[16, 19, 21.4, 23.4, 27].map(c => `<line x1="${sx(c)}" y1="${gy0}" x2="${sx(c)}" y2="${gy0 + 4}" stroke="var(--fg)" stroke-width="1.1" /><text x="${sx(c)}" y="${gy0 + 14}" text-anchor="middle" font-size="8.6" fill="${c === 21.4 ? '#0284c7' : (c === 23.4 ? '#059669' : 'var(--fg)')}" font-weight="${c === 21.4 || c === 23.4 ? '850' : '400'}">${c}</text>`).join('')}
          <text x="${gx0 - 6}" y="${sy(1.00) + 3}" text-anchor="end" font-size="8.6" fill="var(--muted)">1.00</text>
          <text x="${gx0 - 6}" y="${sy(0.65) + 3}" text-anchor="end" font-size="8.6" fill="var(--muted)">0.65</text>
          <text x="${gx0 - 6}" y="${yTh + 3}" text-anchor="end" font-size="8.6" font-weight="800" fill="#d97706">Ngưỡng</text>
          <text x="${gx0 + gw / 2}" y="${gy0 + 26}" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">Chu kỳ ngưỡng Ct (mục tiêu Ct_B = 23.4)</text>

          <line x1="${gx0}" y1="${yTh}" x2="${sx(27)}" y2="${yTh}" stroke="#d97706" stroke-width="1.4" stroke-dasharray="4 2" />
          <line x1="${sx(23.4)}" y1="62" x2="${sx(23.4)}" y2="${gy0}" stroke="#059669" stroke-width="1.2" stroke-dasharray="3 2" />

          <path d="${buildCurve(ctA)}" fill="none" stroke="#0284c7" stroke-width="2.6" />
          <path d="${buildCurve(ctBSim)}" fill="none" stroke="${effPct === 90 ? '#059669' : '#7c3aed'}" stroke-width="2.5" />

          <circle cx="${sx(ctA)}" cy="${yTh}" r="4.5" fill="#0284c7" stroke="#ffffff" stroke-width="1.4" />
          <circle cx="${sx(23.4)}" cy="${yTh}" r="4.2" fill="none" stroke="#059669" stroke-width="1.8" />
          <circle cx="${sx(ctBSim)}" cy="${yTh}" r="4.8" fill="${effPct === 90 ? '#10b981' : '#7c3aed'}" stroke="#ffffff" stroke-width="1.4" />

          <text x="60" y="72" font-size="8.6" font-weight="800" fill="#0284c7">Mẫu A: 3.61×10⁵ (Ct = 21.4)</text>
          <text x="60" y="88" font-size="8.6" font-weight="800" fill="${effPct === 90 ? '#059669' : '#7c3aed'}">Mẫu B thử: Ct = ${ctBSim.toFixed(2)}</text>

          <rect x="308" y="38" width="198" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="407" y="54" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">NHÂN BẢN MỖI CHU KỲ ×(1 + E)</text>
          <line x1="326" y1="74" x2="376" y2="74" stroke="#0284c7" stroke-width="2.4" />
          <line x1="326" y1="82" x2="376" y2="82" stroke="#0284c7" stroke-width="2.4" />
          <polygon points="384,78 394,73 394,83" fill="#d97706" />
          <line x1="404" y1="68" x2="454" y2="68" stroke="#059669" stroke-width="2.2" />
          <line x1="404" y1="74" x2="444" y2="74" stroke="#10b981" stroke-width="2.0" stroke-dasharray="3 2" />
          <line x1="404" y1="84" x2="444" y2="84" stroke="#10b981" stroke-width="2.0" stroke-dasharray="3 2" />
          <line x1="404" y1="90" x2="454" y2="90" stroke="#059669" stroke-width="2.2" />
          <circle cx="444" cy="74" r="3.2" fill="#d97706" />
          <circle cx="444" cy="84" r="3.2" fill="#d97706" />
          <text x="480" y="82" text-anchor="middle" font-size="8.7" font-weight="850" fill="#059669">×${factor.toFixed(2)}</text>

          <text x="318" y="110" font-size="8.7" fill="var(--fg)">• Tỉ số khuôn đầu: <tspan font-weight="800">N_A / N_B = 3.61</tspan></text>
          <text x="318" y="126" font-size="8.7" fill="#0284c7">• Độ lệch thực đo: <tspan font-weight="800">ΔCt = 23.4 − 21.4 = 2.0</tspan></text>
          ${st >= 2 ? `<text x="318" y="142" font-size="8.7" font-weight="800" fill="#7c3aed">• Hệ thức: (1 + E)² = 3.61 ⇒ 1+E = 1.90</text>` : `<text x="318" y="142" font-size="8.7" fill="#7c3aed">• Với E=${effPct}%: (1+E)² = ${(factor * factor).toFixed(3)}</text>`}

          ${st === 4 ? `
            <rect x="318" y="156" width="178" height="64" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="407" y="175" text-anchor="middle" font-size="8.7" font-weight="800" fill="#ffffff">HIỆU SUẤT KHUẾCH ĐẠI THỰC qPCR</text>
            <text x="407" y="203" text-anchor="middle" font-size="13.2" font-weight="900" fill="#ffffff">E = 90% (×1.90/ck)</text>
          ` : (st === 3 ? `
            <rect x="318" y="156" width="178" height="62" rx="7" fill="var(--card-alt)" stroke="#059669" />
            <text x="407" y="176" text-anchor="middle" font-size="8.8" font-weight="800" fill="#059669">Khớp tuyệt đối Ct_B = 23.40!</text>
            <text x="407" y="196" text-anchor="middle" font-size="8.6" fill="var(--fg)">1.90² = 3.61 (nhỏ hơn lý tưởng 2² = 4)</text>
          ` : '')}

          ${stageBannerSvg(st, [
            'Kéo hiệu suất E: nếu E = 100% thì 2 chu kỳ phải nhân 4 lần (Ct_B = 23.25), chưa khớp 23.4!',
            'Thiết lập cân bằng tại ngưỡng Ct: N_A × (1 + E)^(21.4) = N_B × (1 + E)^(23.4).',
            'Rút gọn theo hiệu chu kỳ ΔCt = 2.0: (1 + E)² = 3.61×10⁵ ÷ 1.00×10⁵ = 3.61.',
            'Lấy căn bậc hai dương: 1 + E = 1.90 ⇒ mỗi chu kỳ lượng bản sao tăng thêm 90%.',
            'Chốt đáp số: Hiệu suất khuếch đại thực của phản ứng qPCR là E = 90%!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🔬 <b>Thử nghiệm E = ${effPct}% (hệ số nhân ${factor.toFixed(2)}):</b> Mẫu chuẩn B sẽ vượt ngưỡng tại <code>Ct_B = ${ctBSim.toFixed(2)}</code> (độ lệch <code>ΔCt = ${dCtSim.toFixed(2)}</code> chu kỳ so với mẫu A).`
          : `📐 <b>Định luật khuếch đại thực qPCR:</b> <code>(1 + E)² = ${(factor * factor).toFixed(3)}</code> so với tỉ số khuôn <code>3.61</code>.`;
      }
    });
  };

  // 407-3: CRISPR-Cas9 R-Loop & 5'-NGG-3' PAM Density on Both Strands
  window.VARIANT_STAGE_CAPTIONS['407-3'] = {
    title: 'Phức Hệ R-Loop CRISPR–SpCas9 & Mật Độ Trình Tự PAM 5\'-NGG-3\' Trên Hai Mạch ADN',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt tỉ lệ <code>(G + X)%</code> của phân tử ADN dài <code>10 000 bp</code> để quan sát xác suất bắt gặp motif <code>PAM 5\'-NGG-3\'</code> biến đổi theo hàm bậc hai của <code>P(G)</code>!',
      '👣 <b>Bước 1/4:</b> Với <code>G + X = 60%</code> theo nguyên tắc bổ sung Chargaff trên ADN sợi kép: <code>P(G) = P(X) = 0.60 ÷ 2 = 0.30</code> và <code>P(A) = P(T) = 0.20</code>.',
      '🔎 <b>Bước 2/4:</b> Xác suất một bộ ba vị trí liên tiếp trên <b>một mạch đơn</b> theo chiều <code>5\'→3\'</code> tạo thành <code>5\'-N-G-G-3\'</code> là: <code>P(N) × P(G) × P(G) = 1.0 × 0.30 × 0.30 = 0.09</code>!',
      '⚖️ <b>Bước 3/4:</b> <code>SpCas9</code> quét tìm <code>5\'-NGG-3\'</code> trên <b>cả hai mạch đơn đối song song</b> (tương ứng <code>3\'-XXN-5\'</code> trên mạch kia), nên phải nhân đôi số mạch (tránh bẫy quên nhân 2 ra <code>900</code>!).',
      '🎯 <b>Đáp án (Bước 4/4):</b> Tổng số vị trí <code>PAM</code> kỳ vọng trên cả hai mạch ADN là <code>2 × 0.09 × 10 000 =</code> <b>1800 vị trí</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['407-3'] = function (mountEl) {
    let gcPct = 45;
    createBioLabShell(mountEl, {
      ariaLabel: 'Mô hình cấu trúc phức hệ R-loop SpCas9 sgRNA nhận diện trình tự PAM 5 phẩy NGG 3 phẩy và cắt sợi kép ADN',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Hàm lượng <code>(G + X)</code> của ADN (10 000 bp): <b id="lbl-4073-gc">45%</b></span>
          <span style="color:#7c3aed;">Đề bài: G + X = 60% ⇒ P(G) = 0.30</span>
        </div>
        <input id="sl-4073-gc" type="range" class="ctrl-slider" min="30" max="70" step="5" value="45" />
      `,
      onStageChange(st, ctrls) {
        if (st === 1) gcPct = 50;
        else if (st >= 2) gcPct = 60;
        else if (st === 0 && gcPct === 60) gcPct = 45;
        const sl = ctrls.querySelector('#sl-4073-gc');
        if (sl) sl.value = String(gcPct);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4073-gc');
        sl.addEventListener('input', () => {
          gcPct = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-4073-gc');
        if (lbl) lbl.textContent = `${gcPct}%`;

        const pG = (gcPct / 100) / 2;
        const pPam = pG * pG;
        const oneStrand = pPam * 10000;
        const twoStrands = 2 * oneStrand;

        const hBonds = [88, 99, 110, 121, 132, 143, 154, 165, 176, 187].map(x =>
          `<line x1="${x}" y1="98" x2="${x}" y2="112" stroke="#7c3aed" stroke-width="1.2" opacity="0.8" />`
        ).join('');
        const rightRungs = [220, 232, 244, 256, 268].map(x =>
          `<line x1="${x}" y1="126" x2="${x}" y2="144" stroke="var(--fg)" stroke-width="1.3" opacity="0.65" />`
        ).join('');
        const leftRungs = [38, 50, 62].map(x =>
          `<line x1="${x}" y1="126" x2="${x}" y2="144" stroke="var(--fg)" stroke-width="1.3" opacity="0.65" />`
        ).join('');

        svg.innerHTML = `
          ${svgHeader('PHỨC HỆ R-LOOP SpCas9 – sgRNA & MẬT ĐỘ PAM 5\'-NGG-3\'', `G+X = ${gcPct}% · P(G) = ${pG.toFixed(3)}`)}
          <rect x="16" y="38" width="284" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="158" y="54" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">CẤU TRÚC NHẬN DIỆN PAM & CẮT KÉP SpCas9</text>

          <!-- SpCas9 Bilobed REC & NUC Protein Silhouette -->
          <path d="M 68 122 C 66 72, 130 62, 172 68 C 216 64, 254 84, 252 122 Z" fill="rgba(124,58,237,0.10)" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="4 2" />
          <path d="M 68 148 C 68 196, 132 204, 176 198 C 222 202, 262 184, 256 148 Z" fill="rgba(2,132,199,0.10)" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="4 2" />

          <!-- Unwound dsDNA Duplex forming R-Loop -->
          ${leftRungs}
          ${rightRungs}
          <path d="M 28 126 L 70 126 C 82 126, 82 96, 96 96 L 194 96 C 206 96, 208 126, 216 126 L 282 126" fill="none" stroke="#0284c7" stroke-width="2.4" />
          <path d="M 28 144 L 70 144 C 84 144, 86 174, 102 174 L 192 174 C 206 174, 208 144, 216 144 L 282 144" fill="none" stroke="#0f766e" stroke-width="2.4" />

          <!-- sgRNA 20-nt spacer + 3' scaffold stem-loop -->
          ${hBonds}
          <path d="M 84 113 L 192 113 C 202 113, 204 84, 214 84 C 222 84, 222 104, 212 106" fill="none" stroke="#7c3aed" stroke-width="2.5" />

          <!-- HNH & RuvC Double-Strand Cleavage Scissors (-3 bp upstream of PAM) -->
          <polygon points="184,83 190,94 178,94" fill="#dc2626" />
          <polygon points="184,187 190,176 178,176" fill="#dc2626" />

          <!-- Golden PAM 5'-NGG-3' Motif Box -->
          <rect x="215" y="136" width="48" height="16" rx="4" fill="#f59e0b" stroke="#b45309" stroke-width="1.3" />
          <text x="239" y="147.5" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff">NGG</text>

          <text x="136" y="83" text-anchor="middle" font-size="8.6" font-weight="800" fill="#7c3aed">Thùy REC · sgRNA (20 nt)</text>
          <text x="136" y="133" text-anchor="middle" font-size="8.6" font-weight="750" fill="#dc2626">HNH / RuvC cắt (−3 bp)</text>
          <text x="250" y="116" text-anchor="middle" font-size="8.5" font-weight="800" fill="#b45309">PAM 5'-NGG-3'</text>
          <text x="136" y="165" text-anchor="middle" font-size="8.5" fill="#0f766e">Mạch không đích (5'→3')</text>
          <text x="158" y="217" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0284c7">Quét tìm 5'-NGG-3' trên cả 2 mạch đối song song!</text>

          <rect x="310" y="38" width="196" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="408" y="54" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">XÁC SUẤT MOTIF PAM (L = 10⁴ bp)</text>
          <text x="320" y="74" font-size="8.7" fill="var(--fg)">• Xác suất base G: <tspan font-weight="800">P(G) = ${pG.toFixed(3)}</tspan></text>
          <text x="320" y="91" font-size="8.7" fill="#7c3aed">• P(5'-NGG-3'): <tspan font-weight="800">1 × ${pG.toFixed(2)}² = ${pPam.toFixed(4)}</tspan></text>
          <text x="320" y="108" font-size="8.7" fill="#0284c7">• Trên 1 mạch đơn: <tspan font-weight="800">${Math.round(oneStrand)} vị trí</tspan></text>
          <text x="320" y="125" font-size="8.7" fill="#059669">• Trên cả 2 mạch: <tspan font-weight="800">2 × ${Math.round(oneStrand)} = ${Math.round(twoStrands)}</tspan></text>

          <!-- Quadratic Bar Comparison 1-strand vs 2-strands -->
          <rect x="324" y="136" width="${Math.min(164, Math.round(oneStrand / 15))}" height="10" rx="3" fill="#0284c7" />
          <rect x="324" y="150" width="${Math.min(164, Math.round(twoStrands / 15))}" height="10" rx="3" fill="#10b981" />

          ${st === 4 ? `
            <rect x="320" y="166" width="176" height="56" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="408" y="183" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">TỔNG VỊ TRÍ PAM (2 MẠCH, GC=60%)</text>
            <text x="408" y="209" text-anchor="middle" font-size="13.0" font-weight="900" fill="#ffffff">1800 vị trí PAM</text>
          ` : (st === 3 ? `
            <rect x="320" y="166" width="176" height="56" rx="7" fill="var(--card-alt)" stroke="#d97706" />
            <text x="408" y="184" text-anchor="middle" font-size="8.7" font-weight="800" fill="#d97706">Nhân 2 mạch đơn (5'-NGG & 3'-XXN)</text>
            <text x="408" y="203" text-anchor="middle" font-size="8.6" fill="var(--fg)">900 × 2 = 1800 (mật độ ~1 PAM / 5.6 bp)</text>
          ` : '')}

          ${stageBannerSvg(st, [
            'Kéo tỉ lệ (G + X)%: vì PAM chứa 2 G liên tiếp nên mật độ PAM tăng theo bình phương P(G)²!',
            'Từ G + X = 60% trên ADN sợi kép: P(G) = P(X) = 0.30; P(A) = P(T) = 0.20.',
            'Xác suất bộ ba 5\'-NGG-3\' tại một vị trí trên 1 mạch: P = 1 × 0.30 × 0.30 = 0.09.',
            'Một mạch dài 10 000 bp có ~900 vị trí; cả 2 mạch đối song song đều được SpCas9 quét!',
            'Chốt đáp số: Tổng số vị trí PAM kỳ vọng trên cả hai mạch = 2 × 900 = 1800 vị trí!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `✂️ <b>Khám phá mật độ PAM tại G + X = ${gcPct}%:</b> Mỗi mạch đơn có <code>P(NGG) = ${pPam.toFixed(4)}</code> (~<code>${Math.round(oneStrand)}</code> vị trí/mạch), tổng hai mạch đạt khoảng <code>${Math.round(twoStrands)}</code> vị trí.`
          : `🧬 <b>Tin sinh học CRISPR–SpCas9:</b> <code>E(PAM) = 2 × L × P(G)² = 2 × 10000 × ${pG.toFixed(2)}² = ${Math.round(twoStrands)}</code> vị trí.`;
      }
    });
  };

  // 407-4: Sandwich ELISA Standard Curve with Blank Subtraction & 5x Serum Dilution
  window.VARIANT_STAGE_CAPTIONS['407-4'] = {
    title: 'Định Lượng Cytokine IL-6 Bằng Sandwich ELISA (450 nm): Trừ Blank & Nhân Pha Loãng 5×',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt mật độ quang <code>OD₄₅₀</code> đo được từ giếng bệnh nhân để quan sát cường độ màu vàng <code>TMB*</code> trong giếng kẹp đôi kháng thể và phép chiếu lên đường chuẩn!',
      '👣 <b>Bước 1/4:</b> Trừ tín hiệu nền hấp thụ không đặc hiệu của giếng mẫu trắng (<code>OD_blank = 0.080</code>): <code>ΔOD = OD_mẫu − OD_blank = 0.720 − 0.080 = 0.640</code>.',
      '🔎 <b>Bước 2/4:</b> Nội suy nồng độ <code>IL-6</code> trực tiếp trong giếng phản ứng từ đường chuẩn tuyến tính <code>ΔOD = 0.0040 × C</code>: <code>C_giếng = 0.640 ÷ 0.0040 = 160 pg/mL</code> (nằm chuẩn trong miền tuyến tính <code>≤ 300 pg/mL</code>).',
      '⚖️ <b>Bước 3/4:</b> Tính hệ số pha loãng huyết thanh: trộn <code>100 μL</code> huyết thanh gốc với <code>400 μL</code> đệm tạo tổng thể tích <code>500 μL</code> ⇒ <code>DF = 500 ÷ 100 = 5</code> lần (tránh bẫy nhân <code>4</code>!).',
      '🎯 <b>Đáp án (Bước 4/4):</b> Nồng độ <code>IL-6</code> trong huyết thanh gốc của bệnh nhân là <code>160 × 5 =</code> <b>800 pg/mL</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['407-4'] = function (mountEl) {
    let odMeas = 0.480;
    createBioLabShell(mountEl, {
      ariaLabel: 'Đường chuẩn Sandwich ELISA đo nồng độ cytokine IL-6 ở bước sóng 450 nm kèm mô hình giếng vi thể kháng thể kẹp đôi',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Độ hấp thụ giếng đo <code>OD₄₅₀</code>: <b id="lbl-4074-od">0.480</b></span>
          <span style="color:#d97706;">OD_blank = 0.080 · Đề bài: OD_mẫu = 0.720 (100+400 μL)</span>
        </div>
        <input id="sl-4074-od" type="range" class="ctrl-slider" min="0.20" max="0.96" step="0.04" value="0.48" />
      `,
      onStageChange(st, ctrls) {
        if (st === 1) odMeas = 0.600;
        else if (st >= 2) odMeas = 0.720;
        else if (st === 0 && Math.abs(odMeas - 0.720) < 0.005) odMeas = 0.480;
        const sl = ctrls.querySelector('#sl-4074-od');
        if (sl) sl.value = odMeas.toFixed(2);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4074-od');
        sl.addEventListener('input', () => {
          odMeas = parseFloat(sl.value);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-4074-od');
        if (lbl) lbl.textContent = odMeas.toFixed(3);

        const dOd = Math.max(0, odMeas - 0.080);
        const cWell = dOd / 0.0040;
        const cSerum = cWell * 5;

        const gx0 = 54, gy0 = 208, gw = 218, gh = 144;
        const sx = (c) => gx0 + (c / 240) * gw;
        const sy = (od) => gy0 - (od / 1.08) * gh;
        const stdPts = [0, 50, 100, 160, 220].map(c =>
          `<circle cx="${sx(c).toFixed(1)}" cy="${sy(0.08 + 0.004 * c).toFixed(1)}" r="3.4" fill="#0284c7" />`
        ).join('');
        const tmbAlpha = Math.min(0.85, Math.max(0.14, odMeas * 0.85)).toFixed(2);

        svg.innerHTML = `
          ${svgHeader('ĐƯỜNG CHUẨN SANDWICH ELISA IL-6 (450 nm) & PHA LOÃNG 5×', `OD₄₅₀ = ${odMeas.toFixed(3)}`)}
          <line x1="${gx0}" y1="${gy0}" x2="${gx0 + gw + 8}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy0 - gh - 8}" stroke="var(--fg)" stroke-width="1.4" />
          ${[0.08, 0.40, 0.72, 1.04].map(v => `<line x1="${gx0 - 4}" y1="${sy(v)}" x2="${gx0}" y2="${sy(v)}" stroke="var(--fg)" stroke-width="1.1" />`).join('')}
          ${[0, 50, 100, 160, 220].map(c => `<line x1="${sx(c)}" y1="${gy0}" x2="${sx(c)}" y2="${gy0 + 4}" stroke="var(--fg)" stroke-width="1.1" /><text x="${sx(c)}" y="${gy0 + 14}" text-anchor="middle" font-size="8.6" fill="${c === 160 ? '#059669' : 'var(--fg)'}" font-weight="${c === 160 ? '850' : '400'}">${c}</text>`).join('')}
          <text x="${gx0 - 6}" y="${sy(1.04) + 3}" text-anchor="end" font-size="8.6" fill="var(--muted)">1.04</text>
          <text x="${gx0 - 6}" y="${sy(0.72) + 3}" text-anchor="end" font-size="8.6" font-weight="800" fill="#059669">0.72</text>
          <text x="${gx0 - 6}" y="${sy(0.40) + 3}" text-anchor="end" font-size="8.6" fill="var(--muted)">0.40</text>
          <text x="${gx0 - 6}" y="${sy(0.08) + 3}" text-anchor="end" font-size="8.6" font-weight="800" fill="#d97706">0.08</text>
          <text x="${gx0 + gw / 2}" y="${gy0 + 26}" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">Nồng độ IL-6 trong giếng C_giếng (pg/mL)</text>

          <line x1="${gx0}" y1="${sy(0.08)}" x2="${sx(240)}" y2="${sy(0.08)}" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3 2" />
          <text x="${sx(236)}" y="${sy(0.08) - 4}" text-anchor="end" font-size="8.5" font-weight="750" fill="#d97706">Blank = 0.080</text>

          <line x1="${sx(0)}" y1="${sy(0.08)}" x2="${sx(240)}" y2="${sy(1.04)}" stroke="#0284c7" stroke-width="2.4" />
          ${stdPts}

          <line x1="${gx0}" y1="${sy(odMeas)}" x2="${sx(cWell)}" y2="${sy(odMeas)}" stroke="#059669" stroke-width="1.3" stroke-dasharray="3 2" />
          <line x1="${sx(cWell)}" y1="${sy(odMeas)}" x2="${sx(cWell)}" y2="${gy0}" stroke="#059669" stroke-width="1.3" stroke-dasharray="3 2" />
          <circle cx="${sx(cWell)}" cy="${sy(odMeas)}" r="5.0" fill="#10b981" stroke="#ffffff" stroke-width="1.5" />

          <rect x="296" y="38" width="210" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="401" y="53" text-anchor="middle" font-size="8.9" font-weight="800" fill="var(--fg)">GIẾNG KẸP ĐÔI KHÁNG THỂ & PHA LOÃNG 5×</text>

          <!-- Microplate Sandwich ELISA Well with Yellow Oxidized TMB -->
          <path d="M 314 70 L 398 70 L 398 106 Q 398 112 392 112 L 320 112 Q 314 112 314 106 Z" fill="rgba(245,158,11,${tmbAlpha})" />
          <path d="M 314 60 L 314 106 Q 314 112 320 112 L 392 112 Q 398 112 398 106 L 398 60" fill="none" stroke="var(--fg)" stroke-width="1.8" />
          <!-- 2 Immobilized Y-shaped Capture Abs + IL-6 + HRP-Detection Abs -->
          <polyline points="336,112 336,102 330,96" fill="none" stroke="#0284c7" stroke-width="1.7" />
          <line x1="336" y1="102" x2="342" y2="96" stroke="#0284c7" stroke-width="1.7" />
          <circle cx="336" cy="90" r="4.2" fill="#dc2626" />
          <polyline points="336,74 336,82 330,87" fill="none" stroke="#7c3aed" stroke-width="1.6" />
          <line x1="336" y1="82" x2="342" y2="87" stroke="#7c3aed" stroke-width="1.6" />
          <circle cx="336" cy="71" r="3.2" fill="#d97706" />

          <polyline points="374,112 374,102 368,96" fill="none" stroke="#0284c7" stroke-width="1.7" />
          <line x1="374" y1="102" x2="380" y2="96" stroke="#0284c7" stroke-width="1.7" />
          <circle cx="374" cy="90" r="4.2" fill="#dc2626" />
          <polyline points="374,74 374,82 368,87" fill="none" stroke="#7c3aed" stroke-width="1.6" />
          <line x1="374" y1="82" x2="380" y2="87" stroke="#7c3aed" stroke-width="1.6" />
          <circle cx="374" cy="71" r="3.2" fill="#d97706" />

          <!-- 1:5 Serum Dilution Tube (100 uL + 400 uL) -->
          <path d="M 432 60 L 432 103 Q 432 111 440 111 L 466 111 Q 474 111 474 103 L 474 60" fill="rgba(14,165,233,0.12)" stroke="#0284c7" stroke-width="1.5" />
          <line x1="432" y1="99" x2="474" y2="99" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="2 2" />
          <text x="453" y="84" text-anchor="middle" font-size="8.6" font-weight="850" fill="#0284c7">100 + 400</text>
          <text x="453" y="108" text-anchor="middle" font-size="8.5" font-weight="800" fill="#dc2626">DF = 5×</text>

          <text x="308" y="128" font-size="8.7" fill="var(--fg)">• Trừ nền: <tspan font-weight="800">ΔOD = ${odMeas.toFixed(3)} − 0.080 = ${dOd.toFixed(3)}</tspan></text>
          <text x="308" y="144" font-size="8.7" fill="#0284c7">• Trong giếng: <tspan font-weight="800">C_giếng = ${Math.round(cWell)} pg/mL</tspan></text>
          <text x="308" y="160" font-size="8.7" fill="#7c3aed">• Pha loãng 5×: <tspan font-weight="800">C_gốc = 5 × ${Math.round(cWell)} = ${Math.round(cSerum)}</tspan></text>

          ${st === 4 ? `
            <rect x="308" y="168" width="186" height="54" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="401" y="185" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">IL-6 HUYẾT THANH GỐC (160 × 5)</text>
            <text x="401" y="210" text-anchor="middle" font-size="13.0" font-weight="900" fill="#ffffff">800 pg/mL</text>
          ` : (st === 3 ? `
            <rect x="308" y="168" width="186" height="54" rx="7" fill="var(--card-alt)" stroke="#d97706" />
            <text x="401" y="186" text-anchor="middle" font-size="8.7" font-weight="800" fill="#d97706">Pha loãng ngăn bão hòa Hook/OD!</text>
            <text x="401" y="204" text-anchor="middle" font-size="8.5" fill="var(--fg)">800 pg/mL vượt trần 300 ⇒ pha 5× về 160</text>
          ` : '')}

          ${stageBannerSvg(st, [
            'Kéo OD₄₅₀: Enzyme HRP oxy hóa cơ chất TMB thành sản phẩm vàng hấp thụ cực đại ở 450 nm!',
            'Bước 1: Trừ hấp thụ nền giếng Blank: ΔOD = 0.720 − 0.080 = 0.640.',
            'Bước 2: Nội suy đường chuẩn ΔOD = 0.0040 × C ⇒ C_giếng = 0.640 ÷ 0.0040 = 160 pg/mL.',
            'Bước 3: Hệ số pha loãng DF = (100 + 400) ÷ 100 = 5 lần (nhờ pha loãng mẫu mới nằm dưới 300 pg/mL).',
            'Chốt đáp số: Nồng độ IL-6 trong huyết thanh gốc = 160 × 5 = 800 pg/mL!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🧪 <b>Tại OD₄₅₀ = ${odMeas.toFixed(3)}:</b> Sau khi trừ <code>OD_blank = 0.080</code> còn <code>ΔOD = ${dOd.toFixed(3)}</code>, ứng với <code>C_giếng = ${Math.round(cWell)} pg/mL</code> trong giếng vi thể.`
          : `📐 <b>Quy trình Sandwich ELISA:</b> <code>ΔOD = ${dOd.toFixed(3)}</code> ⇒ <code>C_giếng = ${Math.round(cWell)} pg/mL</code> (nhân hệ số pha loãng <code>DF = 5</code> cho mẫu gốc).`;
      }
    });
  };

  // ==========================================================================
  // CHUYÊN ĐỀ 408: DÒNG KHỐI MẠCH RÂY MÜNCH, PHYTOCHROME (Pr ⇌ Pfr), HORMONE & TẮC MẠCH GỖ
  // ==========================================================================
  window.VIZ_STAGE_CAPTIONS_EXT['bio_408_phytomunch'] = [
    '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt thế chất tan ống rây lá nguồn <code>Ψs(nguồn)</code> để quan sát nước thẩm thấu từ mạch gỗ sang ống rây tạo áp suất trương dương <code>Ψp</code> đẩy dòng dịch chảy xuống rễ củ!',
    '👣 <b>Bước 1/4:</b> Cân bằng thế nước cục bộ tại lá nguồn: <code>Ψw(rây_nguồn) = Ψw(gỗ_nguồn) = −0.30 MPa</code> ⇒ Áp suất trương đầu nguồn <code>Ψp(nguồn) = Ψw − Ψs = −0.30 − (−1.80) = +1.50 MPa</code>.',
    '🔎 <b>Bước 2/4:</b> Tại rễ củ (đích), saccarozơ được tháo dỡ chuyển thành tinh bột nên <code>Ψs(rây_đích) = −0.50 MPa</code>; cân bằng với <code>Ψw(gỗ_đích) = −0.10 MPa</code> cho <code>Ψp(đích) = −0.10 − (−0.50) = +0.40 MPa</code>.',
    '⚖️ <b>Bước 3/4:</b> Dòng khối mạch rây chảy thụ động theo gradien áp suất thủy tĩnh <code>ΔΨp = Ψp(nguồn) − Ψp(đích)</code> (tránh bẫy lấy trực tiếp hiệu thế chất tan <code>1.80 − 0.50 = 1.30 MPa</code> quên trừ thế nước mạch gỗ!).',
    '🎯 <b>Đáp án (Bước 4/4):</b> Độ chênh áp suất trương đẩy dòng dịch mạch rây từ lá xuống rễ là <code>ΔΨp = 1.50 − 0.40 =</code> <b>1.10 MPa</b>!'
  ];
  window.VIZ_STAGE_CAPTIONS_EXT[408] = window.VIZ_STAGE_CAPTIONS_EXT['bio_408_phytomunch'];

  window.VIZ_REGISTRY['bio_408_phytomunch'] = function (mountEl) {
    let psiSSrc = -1.20;
    createBioLabShell(mountEl, {
      ariaLabel: 'Mô hình mạch vòng thủy lực dòng khối Münch giữa mạch gỗ và ống rây từ lá nguồn xuống rễ củ đích',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Thế chất tan rây nguồn <code>Ψs(nguồn)</code>: <b id="lbl-408-ps">−1.20 MPa</b></span>
          <span style="color:#059669;">Đề bài: Ψs(nguồn) = −1.80 · Ψs(đích) = −0.50 MPa</span>
        </div>
        <input id="sl-408-ps" type="range" class="ctrl-slider" min="-2.20" max="-1.00" step="0.10" value="-1.20" />
      `,
      onStageChange(st, ctrls) {
        if (st === 1) psiSSrc = -1.50;
        else if (st >= 2) psiSSrc = -1.80;
        else if (st === 0 && Math.abs(psiSSrc + 1.80) < 0.02) psiSSrc = -1.20;
        const sl = ctrls.querySelector('#sl-408-ps');
        if (sl) sl.value = psiSSrc.toFixed(2);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-408-ps');
        sl.addEventListener('input', () => {
          psiSSrc = parseFloat(sl.value);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-408-ps');
        if (lbl) lbl.textContent = `${psiSSrc.toFixed(2).replace('-', '−')} MPa`;

        const psiWG_src = -0.30, psiWG_snk = -0.10, psiSSnk = -0.50;
        const psiPSrc = psiWG_src - psiSSrc;
        const psiPSnk = psiWG_snk - psiSSnk; // +0.40 MPa
        const dPsiP = psiPSrc - psiPSnk;

        const ligninRings = [96, 118, 140, 162, 184].map(y =>
          `<line x1="42" y1="${y}" x2="86" y2="${y - 5}" stroke="#0284c7" stroke-width="1.2" opacity="0.55" />`
        ).join('');
        const sievePores = [144, 156, 168, 180].map(x =>
          `<circle cx="${x}" cy="118" r="1.8" fill="#ffffff" stroke="#d97706" stroke-width="0.9" /><circle cx="${x}" cy="166" r="1.8" fill="#ffffff" stroke="#d97706" stroke-width="0.9" />`
        ).join('');
        const sucroseDots = [
          [148, 82], [176, 84], [154, 102], [174, 105], [152, 134], [174, 148], [158, 182]
        ].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#d97706" opacity="0.85" />`).join('');

        svg.innerHTML = `
          ${svgHeader('MÔ HÌNH DÒNG KHỐI MẠCH RÂY MÜNCH: ΔΨp = Ψp(nguồn) − Ψp(đích)', `ΔΨp = ${dPsiP.toFixed(2)} MPa`)}
          <rect x="16" y="38" width="286" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="159" y="53" text-anchor="middle" font-size="8.9" font-weight="800" fill="var(--fg)">TUẦN HOÀN NƯỚC MẠCH GỖ ⇄ DÒNG KHỐI ỐNG RÂY</text>

          <!-- Xylem Conduit (Left) -->
          <polygon points="42,72 86,72 86,212 42,212" fill="rgba(2,132,199,0.12)" />
          <line x1="42" y1="72" x2="42" y2="212" stroke="#0284c7" stroke-width="2.2" />
          <line x1="86" y1="72" x2="86" y2="212" stroke="#0284c7" stroke-width="2.2" />
          ${ligninRings}
          <line x1="64" y1="176" x2="64" y2="112" stroke="#0284c7" stroke-width="2.2" />
          <polygon points="64,104 59,114 69,114" fill="#0284c7" />
          <text x="64" y="67" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0284c7">Mạch gỗ</text>
          <text x="64" y="88" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0284c7">−0.30</text>
          <text x="64" y="203" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0284c7">−0.10</text>

          <!-- Lateral Water Osmosis Arrows -->
          <line x1="90" y1="92" x2="127" y2="92" stroke="#0ea5e9" stroke-width="1.8" stroke-dasharray="3 2" />
          <polygon points="133,92 125,88 125,96" fill="#0ea5e9" />
          <text x="111" y="84" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0ea5e9">H₂O</text>

          <line x1="133" y1="194" x2="96" y2="194" stroke="#0ea5e9" stroke-width="1.8" stroke-dasharray="3 2" />
          <polygon points="90,194 98,190 98,198" fill="#0ea5e9" />
          <text x="111" y="186" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0ea5e9">H₂O</text>

          <!-- Phloem Sieve Tube (Middle) -->
          <polygon points="136,72 190,72 190,212 136,212" fill="rgba(245,158,11,0.14)" />
          <line x1="136" y1="72" x2="136" y2="212" stroke="#d97706" stroke-width="2.2" />
          <line x1="190" y1="72" x2="190" y2="212" stroke="#d97706" stroke-width="2.2" />
          <line x1="136" y1="118" x2="190" y2="118" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3 2" />
          <line x1="136" y1="166" x2="190" y2="166" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3 2" />
          ${sievePores}
          ${sucroseDots}
          <line x1="163" y1="106" x2="163" y2="174" stroke="#dc2626" stroke-width="2.4" />
          <polygon points="163,182 158,172 168,172" fill="#dc2626" />
          <text x="163" y="67" text-anchor="middle" font-size="8.6" font-weight="800" fill="#b45309">Ống rây</text>
          <text x="163" y="93" text-anchor="middle" font-size="8.5" font-weight="850" fill="#059669">+${psiPSrc.toFixed(2)}</text>
          <text x="163" y="203" text-anchor="middle" font-size="8.5" font-weight="850" fill="#b45309">+0.40</text>

          <!-- Leaf Source & Storage Root Sink -->
          <ellipse cx="252" cy="92" rx="38" ry="20" fill="rgba(16,185,129,0.20)" stroke="#059669" stroke-width="1.6" />
          <line x1="214" y1="92" x2="196" y2="92" stroke="#059669" stroke-width="1.8" />
          <polygon points="191,92 198,88 198,96" fill="#059669" />
          <text x="252" y="88" text-anchor="middle" font-size="8.5" font-weight="800" fill="#059669">Lá nguồn</text>
          <text x="252" y="103" text-anchor="middle" font-size="8.5" fill="var(--fg)">Nạp đường</text>

          <text x="248" y="145" text-anchor="middle" font-size="8.7" font-weight="850" fill="#dc2626">Dòng khối ↓</text>

          <ellipse cx="252" cy="192" rx="38" ry="20" fill="rgba(217,119,6,0.18)" stroke="#d97706" stroke-width="1.6" />
          <line x1="190" y1="192" x2="208" y2="192" stroke="#d97706" stroke-width="1.8" />
          <polygon points="213,192 206,188 206,196" fill="#d97706" />
          <text x="252" y="188" text-anchor="middle" font-size="8.5" font-weight="800" fill="#b45309">Rễ củ đích</text>
          <text x="252" y="203" text-anchor="middle" font-size="8.5" fill="var(--fg)">Tháo đường</text>

          <rect x="312" y="38" width="194" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="409" y="54" text-anchor="middle" font-size="8.9" font-weight="800" fill="var(--fg)">CÂN BẰNG THẾ NƯỚC Ψw = Ψs + Ψp</text>
          <text x="322" y="74" font-size="8.6" fill="#059669">• Nguồn: <tspan font-weight="800">Ψw = −0.30, Ψs = ${psiSSrc.toFixed(2).replace('-', '−')}</tspan></text>
          <text x="322" y="90" font-size="8.7" font-weight="800" fill="#059669">⇒ Ψp(nguồn) = +${psiPSrc.toFixed(2)} MPa</text>
          <text x="322" y="108" font-size="8.6" fill="#b45309">• Đích: <tspan font-weight="800">Ψw = −0.10, Ψs = −0.50</tspan></text>
          <text x="322" y="124" font-size="8.7" font-weight="800" fill="#b45309">⇒ Ψp(đích) = +0.40 MPa</text>

          <rect x="324" y="135" width="${Math.min(168, Math.max(20, Math.round(psiPSrc * 95)))}" height="9" rx="3" fill="#10b981" />
          <rect x="324" y="148" width="38" height="9" rx="3" fill="#d97706" />

          ${st === 4 ? `
            <rect x="322" y="164" width="174" height="58" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="409" y="182" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">ĐỘ CHÊNH ÁP SUẤT TRƯƠNG MÜNCH</text>
            <text x="409" y="208" text-anchor="middle" font-size="13.0" font-weight="900" fill="#ffffff">ΔΨp = 1.10 MPa</text>
          ` : (st === 3 ? `
            <rect x="322" y="164" width="174" height="58" rx="7" fill="var(--card-alt)" stroke="#d97706" />
            <text x="409" y="182" text-anchor="middle" font-size="8.7" font-weight="800" fill="#d97706">Tránh bẫy lấy Δ|Ψs| = 1.30 MPa!</text>
            <text x="409" y="201" text-anchor="middle" font-size="8.5" fill="var(--fg)">Mạch gỗ chênh 0.20 ⇒ ΔΨp = 1.50 − 0.40</text>
          ` : `<text x="409" y="186" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">Độ chênh hiện tại: ΔΨp = ${dPsiP.toFixed(2)} MPa</text>`)}

          ${stageBannerSvg(st, [
            'Kéo Ψs(nguồn) âm dần: nạp saccarozơ tích cực kéo nước từ mạch gỗ sang ống rây làm Ψp nguồn tăng vọt!',
            'Tại lá nguồn: Ψw(rây) = Ψw(gỗ) = −0.30 MPa ⇒ Ψp(nguồn) = −0.30 − (−1.80) = +1.50 MPa.',
            'Tại rễ đích: Ψw(rây) = Ψw(gỗ) = −0.10 MPa ⇒ Ψp(đích) = −0.10 − (−0.50) = +0.40 MPa.',
            'Hiệu áp suất thủy tĩnh thúc đẩy dòng khối từ lá xuống rễ: ΔΨp = Ψp(nguồn) − Ψp(đích).',
            'Chốt đáp số: ΔΨp = 1.50 − 0.40 = 1.10 MPa!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🌿 <b>Khám phá thủy lực ống rây:</b> Với <code>Ψs(nguồn) = ${psiSSrc.toFixed(2).replace('-', '−')} MPa</code>, áp suất trương đầu nguồn đạt <code>+${psiPSrc.toFixed(2)} MPa</code> tạo độ chênh <code>ΔΨp = ${dPsiP.toFixed(2)} MPa</code> so với rễ đích.`
          : `📐 <b>Phương trình dòng khối Münch:</b> <code>Ψp(nguồn) = +${psiPSrc.toFixed(2)} MPa</code>, <code>Ψp(đích) = +0.40 MPa</code> ⇒ <code>ΔΨp = ${dPsiP.toFixed(2)} MPa</code>.`;
      }
    });
  };

  // 408-2: Phytochrome Pr <-> Pfr Red / Far-Red Night-Break Reversibility
  window.VARIANT_STAGE_CAPTIONS['408-2'] = {
    title: 'Quang Chu Kỳ & Đảo Chiều Quang Học Phytochrome (Pr ⇌ Pfr): Chuỗi Chớp R → FR → R',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt chọn chế độ chớp sáng giữa đêm tối <code>14.0 giờ</code> (đêm tới hạn <code>11.0 giờ</code>) để quan sát sự chuyển đổi thuận nghịch sắc tố <code>Pr ⇌ Pfr</code> và đáp ứng ra hoa của hai loài <code>X, Y</code>!',
      '👣 <b>Bước 1/4:</b> Trong chu kỳ nền <code>10h sáng : 14h tối</code> (không chớp sáng), đêm liên tục <code>14.0h &gt; 11.0h</code> là <b>đêm dài</b>: chỉ cây ngày ngắn/đêm dài <code>X (12 chậu)</code> ra hoa.',
      '🔎 <b>Bước 2/4:</b> Quy tắc đảo chiều quang học Phytochrome: ánh sáng Đỏ <code>R (660 nm)</code> biến <code>Pr → Pfr</code> (dạng hoạt tính ngắt đêm); Đỏ xa <code>FR (730 nm)</code> biến ngược <code>Pfr → Pr</code>. Kết cục sinh lý chỉ phụ thuộc vào <b>chớp sáng cuối cùng</b>!',
      '⚖️ <b>Bước 3/4:</b> Trong chuỗi 3 chớp <code>R → FR → R</code> vào giờ tối thứ 7, chớp cuối cùng là <b>Đỏ R (660 nm)</b> ⇒ duy trì <code>Pfr</code> hoạt tính, cắt đêm 14h thành hai nửa <code>7.0h &lt; 11.0h</code> (hiệu ứng đêm ngắn)!',
      '🎯 <b>Đáp án (Bước 4/4):</b> Đêm bị ngắt làm toàn bộ <code>12</code> chậu loài <code>X</code> ức chế ra hoa, trong khi toàn bộ <b>18 chậu</b> loài ngày dài/đêm ngắn <code>Y</code> được cảm ứng ra hoa!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['408-2'] = function (mountEl) {
    let flashMode = 0; // 0: None, 1: R, 2: R->FR, 3: R->FR->R
    const modeNames = [
      'Không chớp (Đêm liên tục 14h)',
      '1 chớp: Đỏ R (660 nm)',
      '2 chớp: R (660) → FR (730 nm)',
      '3 chớp: R → FR → R (660 nm)'
    ];
    createBioLabShell(mountEl, {
      ariaLabel: 'Mô hình đảo chiều quang chu kỳ phytochrome Pr và Pfr dưới chuỗi chớp sáng Đỏ 660 nm và Đỏ xa 730 nm trên 30 chậu cây',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Chớp sáng giờ tối thứ 7: <b id="lbl-4082-m">Không chớp (Đêm liên tục 14h)</b></span>
          <span style="color:#dc2626;">t_c = 11.0h</span>
        </div>
        <input id="sl-4082-m" type="range" class="ctrl-slider" min="0" max="3" step="1" value="0" />
      `,
      onStageChange(st, ctrls) {
        if (st === 1) flashMode = 0;
        else if (st === 2) flashMode = 2;
        else if (st >= 3) flashMode = 3;
        else if (st === 0) flashMode = 0;
        const sl = ctrls.querySelector('#sl-4082-m');
        if (sl) sl.value = String(flashMode);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4082-m');
        sl.addEventListener('input', () => {
          flashMode = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-4082-m');
        if (lbl) lbl.textContent = modeNames[flashMode];

        // Modes 1 (R) and 3 (R->FR->R) leave Pfr active -> night broken (short night) -> Y (18) flowers
        const nightBroken = flashMode === 1 || flashMode === 3;
        const xFlowers = !nightBroken;
        const yFlowers = nightBroken;
        const totalFlower = xFlowers ? 12 : 18;

        const potsX = Array.from({ length: 12 }, (_, i) => {
          const cx = 36 + (i % 6) * 18;
          const cy = 182 + Math.floor(i / 6) * 18;
          return `<circle cx="${cx}" cy="${cy}" r="5.0" fill="${xFlowers ? '#f43f5e' : 'rgba(100,116,139,0.28)'}" stroke="${xFlowers ? '#be123c' : '#64748b'}" stroke-width="1.2" />`;
        }).join('');

        const potsY = Array.from({ length: 18 }, (_, i) => {
          const cx = 162 + (i % 9) * 14.5;
          const cy = 182 + Math.floor(i / 9) * 18;
          return `<circle cx="${cx.toFixed(1)}" cy="${cy}" r="4.6" fill="${yFlowers ? '#f59e0b' : 'rgba(100,116,139,0.28)'}" stroke="${yFlowers ? '#b45309' : '#64748b'}" stroke-width="1.2" />`;
        }).join('');

        const flashMarks = flashMode === 0 ? '' : (
          flashMode === 1
            ? `<polygon points="213,58 208,82 218,82" fill="#ef4444" />`
            : (flashMode === 2
              ? `<polygon points="207,58 203,82 211,82" fill="#ef4444" /><polygon points="219,58 215,82 223,82" fill="#9333ea" />`
              : `<polygon points="203,58 199,82 207,82" fill="#ef4444" /><polygon points="213,58 209,82 217,82" fill="#9333ea" /><polygon points="223,58 219,82 227,82" fill="#ef4444" />`)
        );

        svg.innerHTML = `
          ${svgHeader('ĐẢO CHIỀU QUANG HỌC PHYTOCHROME Pr ⇌ Pfr & RA HOA (t_c = 11.0h)', modeNames[flashMode].split(':')[0])}
          <rect x="16" y="38" width="286" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="159" y="53" text-anchor="middle" font-size="8.8" font-weight="800" fill="var(--fg)">THANH QUANG CHU KỲ 24 GIỜ (10h SÁNG : 14h TỐI)</text>

          <!-- 24h Photoperiod Timeline Bar -->
          <rect x="28" y="61" width="109" height="19" rx="4" fill="#fbbf24" stroke="#d97706" stroke-width="1" />
          <rect x="137" y="61" width="153" height="19" rx="4" fill="#1e293b" stroke="#334155" stroke-width="1" />
          ${flashMarks}
          <text x="82" y="74" text-anchor="middle" font-size="8.5" font-weight="800" fill="#78350f">10h Sáng</text>
          <text x="168" y="74" text-anchor="middle" font-size="8.5" font-weight="750" fill="#e2e8f0">${flashMode === 0 ? '14h Tối' : '7h'}</text>
          ${flashMode > 0 ? `<text x="260" y="74" text-anchor="middle" font-size="8.5" font-weight="750" fill="#e2e8f0">7h</text>` : ''}

          <!-- Critical Night Bracket 11.0h -->
          <line x1="137" y1="88" x2="257" y2="88" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3 2" />
          <line x1="137" y1="84" x2="137" y2="92" stroke="#dc2626" stroke-width="1.4" />
          <line x1="257" y1="84" x2="257" y2="92" stroke="#dc2626" stroke-width="1.4" />
          <text x="197" y="100" text-anchor="middle" font-size="8.5" font-weight="750" fill="#dc2626">Ngưỡng đêm tới hạn = 11.0 giờ</text>

          <!-- Phytochrome Pr <-> Pfr Photochromic Switch -->
          <circle cx="84" cy="136" r="18" fill="${!nightBroken ? 'rgba(2,132,199,0.28)' : 'var(--card-alt)'}" stroke="#0284c7" stroke-width="${!nightBroken ? '2.5' : '1.3'}" />
          <text x="84" y="139" text-anchor="middle" font-size="9.2" font-weight="850" fill="#0284c7">Pr</text>

          <circle cx="234" cy="136" r="18" fill="${nightBroken ? 'rgba(220,38,38,0.24)' : 'var(--card-alt)'}" stroke="#dc2626" stroke-width="${nightBroken ? '2.5' : '1.3'}" />
          <text x="234" y="139" text-anchor="middle" font-size="9.2" font-weight="850" fill="#dc2626">Pfr*</text>

          <path d="M 106 126 Q 159 112 210 126" fill="none" stroke="#dc2626" stroke-width="1.8" />
          <polygon points="214,127 206,122 207,130" fill="#dc2626" />
          <text x="159" y="123" text-anchor="middle" font-size="8.5" font-weight="800" fill="#dc2626">Đỏ R (660 nm)</text>

          <path d="M 212 146 Q 159 160 108 146" fill="none" stroke="#7c3aed" stroke-width="1.8" />
          <polygon points="104,145 112,142 111,150" fill="#7c3aed" />
          <text x="159" y="162" text-anchor="middle" font-size="8.5" font-weight="800" fill="#7c3aed">Đỏ xa FR (730 nm)</text>

          <!-- 12 Pots SDP (X) vs 18 Pots LDP (Y) -->
          ${potsX}
          ${potsY}
          <text x="81" y="219" text-anchor="middle" font-size="8.5" font-weight="800" fill="${xFlowers ? '#be123c' : 'var(--muted)'}">Loài X (Đêm dài: 12)</text>
          <text x="223" y="219" text-anchor="middle" font-size="8.5" font-weight="800" fill="${yFlowers ? '#b45309' : 'var(--muted)'}">Loài Y (Đêm ngắn: 18)</text>

          <rect x="312" y="38" width="194" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="409" y="54" text-anchor="middle" font-size="8.9" font-weight="800" fill="var(--fg)">PHÂN TÍCH PHẢN ỨNG QUANG CHU KỲ</text>
          <text x="322" y="74" font-size="8.6" fill="var(--fg)">• Trạng thái sắc tố cuối: <tspan font-weight="800" fill="${nightBroken ? '#dc2626' : '#0284c7'}">${nightBroken ? 'Pfr (hoạt tính)' : 'Pr (bất hoạt)'}</tspan></text>
          <text x="322" y="91" font-size="8.6" fill="var(--fg)">• Độ dài tối liên tục: <tspan font-weight="800">${nightBroken ? '7.0h < 11.0h' : '14.0h > 11.0h'}</tspan></text>
          <text x="322" y="108" font-size="8.6" fill="#be123c">• Loài X (Cây ngày ngắn): <tspan font-weight="800">${xFlowers ? '12 chậu nở' : '0 chậu (ức chế)'}</tspan></text>
          <text x="322" y="125" font-size="8.6" fill="#b45309">• Loài Y (Cây ngày dài): <tspan font-weight="800">${yFlowers ? '18 chậu nở' : '0 chậu (nghỉ)'}</tspan></text>
          ${st >= 2 ? `<text x="322" y="143" font-size="8.6" font-weight="800" fill="#7c3aed">• Quy tắc: Chớp cuối R ⇒ Ngắt đêm!</text>` : ''}

          ${st === 4 ? `
            <rect x="322" y="158" width="174" height="62" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="409" y="177" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">TỔNG SỐ CHẬU RA HOA (R→FR→R)</text>
            <text x="409" y="205" text-anchor="middle" font-size="13.2" font-weight="900" fill="#ffffff">18 chậu (Loài Y)</text>
          ` : (st === 3 ? `
            <rect x="322" y="158" width="174" height="62" rx="7" fill="var(--card-alt)" stroke="#d97706" />
            <text x="409" y="178" text-anchor="middle" font-size="8.7" font-weight="800" fill="#d97706">Chớp cuối cùng là Đỏ R (660 nm)!</text>
            <text x="409" y="198" text-anchor="middle" font-size="8.5" fill="var(--fg)">X: 0 chậu + Y: 18 chậu ⇒ 18 chậu nở</text>
          ` : `<text x="409" y="186" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">Hiện cảm ứng ra hoa: ${totalFlower} / 30 chậu</text>`)}

          ${stageBannerSvg(st, [
            'Thử đổi chế độ chớp sáng giữa đêm: R kích hoạt Pfr ngắt đêm, còn FR ngay sau đó xóa bỏ hiệu ứng của R!',
            'Không chớp sáng: đêm 14.0h dài hơn ngưỡng 11.0h ⇒ chỉ cây ngày ngắn/đêm dài X (12 chậu) ra hoa.',
            'Nguyên lý đảo chiều Phytochrome: R (660 nm) chuyển Pr → Pfr; FR (730 nm) chuyển ngược Pfr → Pr.',
            'Chuỗi R → FR → R kết thúc bằng chớp Đỏ R ⇒ tạo Pfr cắt đêm 14h thành 2 đoạn 7h < 11h!',
            'Chốt đáp số: 0 chậu loài X + 18 chậu loài Y = 18 chậu cây ra hoa!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🌙 <b>Khám phá buồng quang chu kỳ (10h Sáng : 14h Tối):</b> Chế độ <code>${modeNames[flashMode]}</code> để lại sắc tố ở dạng <code>${nightBroken ? 'Pfr hoạt tính (ngắt đêm)' : 'Pr bất hoạt (đêm dài nguyên vẹn)'}</code>.`
          : `🌸 <b>Cơ chế Phytochrome:</b> Chuỗi chớp <code>${modeNames[flashMode]}</code> cho phép nhóm cây <code>${nightBroken ? 'ngày dài / đêm ngắn Y' : 'ngày ngắn / đêm dài X'}</code> phân hóa mầm hoa.`;
      }
    });
  };

  // 408-3: Skoog-Miller Cytokinin/Auxin Shoot Organogenesis & BAP Stock Dilution
  window.VARIANT_STAGE_CAPTIONS['408-3'] = {
    title: 'Nuôi Cấy Mô Tái Sinh Chồi Skoog–Miller (BAP > NAA) & Pha Môi Trường MS Từ Dung Dịch Mẹ',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt nồng độ cytokinin <code>BAP (0.20..2.60 mg/L)</code> trên nền auxin <code>NAA = 0.20 mg/L</code> cố định để quan sát mô sẹo thuốc lá chuyển từ tăng sinh vô tổ chức sang biệt hóa chồi xanh!',
      '👣 <b>Bước 1/4:</b> Ở công thức mục tiêu (<code>2.00 mg/L BAP</code> và <code>0.20 mg/L NAA</code>), tỉ lệ <code>Cytokinin ÷ Auxin = 10 : 1 &gt; 1</code> kích hoạt chương trình phát sinh cơ quan tạo chồi từ mô sẹo.',
      '🔎 <b>Bước 2/4:</b> Tính tổng khối lượng <code>BAP</code> nguyên chất cần có trong <code>V_MS = 500 mL = 0.500 L</code> môi trường: <code>m(BAP) = 2.00 mg/L × 0.500 L = 1.00 mg</code>.',
      '⚖️ <b>Bước 3/4:</b> Bảo toàn chất tan khi hút từ lọ dung dịch mẹ <code>C_stock = 0.50 mg/mL</code> (chú ý đơn vị là <code>mg/mL</code> chứ không phải <code>mg/L</code>!): <code>V_stock = m(BAP) ÷ C_stock</code>.',
      '🎯 <b>Đáp án (Bước 4/4):</b> Thể tích dung dịch mẹ <code>BAP</code> cần hút chính xác bằng micropipette là <code>1.00 mg ÷ 0.50 mg/mL =</code> <b>2.0 mL</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['408-3'] = function (mountEl) {
    let bapConc = 0.20;
    createBioLabShell(mountEl, {
      ariaLabel: 'Mô hình nuôi cấy mô sẹo thuốc lá Skoog Miller tái sinh chồi khi tỉ lệ BAP trên NAA lớn hơn 1 và pha dung dịch mẹ vào bình định mức 500 mL',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Nồng độ <code>BAP</code> trong 500 mL MS: <b id="lbl-4083-bap">0.20 mg/L</b></span>
          <span style="color:#059669;">NAA = 0.20 mg/L · Stock BAP = 0.50 mg/mL</span>
        </div>
        <input id="sl-4083-bap" type="range" class="ctrl-slider" min="0.20" max="2.60" step="0.20" value="0.20" />
      `,
      onStageChange(st, ctrls) {
        if (st === 1) bapConc = 1.00;
        else if (st >= 2) bapConc = 2.00;
        else if (st === 0 && Math.abs(bapConc - 2.00) < 0.05) bapConc = 0.20;
        const sl = ctrls.querySelector('#sl-4083-bap');
        if (sl) sl.value = bapConc.toFixed(2);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4083-bap');
        sl.addEventListener('input', () => {
          bapConc = parseFloat(sl.value);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-4083-bap');
        if (lbl) lbl.textContent = `${bapConc.toFixed(2)} mg/L`;

        const ratio = bapConc / 0.20;
        const mNeed = bapConc * 0.500; // mg
        const vStock = mNeed / 0.50; // mL
        const hasShoots = ratio > 1.8;

        const shootsSvg = hasShoots ? `
          <path d="M 80 156 Q 76 134 72 118" fill="none" stroke="#059669" stroke-width="2.2" />
          <ellipse cx="65" cy="124" rx="7" ry="3.5" transform="rotate(-25 65 124)" fill="#10b981" />
          <ellipse cx="79" cy="122" rx="7" ry="3.5" transform="rotate(25 79 122)" fill="#10b981" />
          <path d="M 92 154 Q 92 128 92 108" fill="none" stroke="#059669" stroke-width="2.4" />
          <ellipse cx="84" cy="116" rx="8" ry="3.8" transform="rotate(-28 84 116)" fill="#059669" />
          <ellipse cx="100" cy="116" rx="8" ry="3.8" transform="rotate(28 100 116)" fill="#059669" />
          <path d="M 104 156 Q 108 136 113 120" fill="none" stroke="#059669" stroke-width="2.2" />
          <ellipse cx="106" cy="126" rx="6.5" ry="3.2" transform="rotate(-20 106 126)" fill="#10b981" />
          <ellipse cx="119" cy="125" rx="6.5" ry="3.2" transform="rotate(22 119 125)" fill="#10b981" />
        ` : `
          <circle cx="84" cy="150" r="7" fill="#84cc16" stroke="#4d7c0f" stroke-width="1.1" />
          <circle cx="98" cy="149" r="7.5" fill="#84cc16" stroke="#4d7c0f" stroke-width="1.1" />
          <circle cx="91" cy="142" r="6.5" fill="#a3e635" stroke="#4d7c0f" stroke-width="1.1" />
        `;

        svg.innerHTML = `
          ${svgHeader('TÁI SINH CHỒI SKOOG–MILLER (BAP/NAA) & PHA MÔI TRƯỜNG MS 500 mL', `BAP : NAA = ${ratio.toFixed(0)} : 1`)}
          <rect x="16" y="38" width="286" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="159" y="53" text-anchor="middle" font-size="8.8" font-weight="800" fill="var(--fg)">BÌNH NUÔI CẤY MÔ SẸO & ĐỊNH MỨC TỪ DUNG DỊCH MẸ</text>

          <!-- Erlenmeyer Tissue Culture Flask (Left) -->
          <ellipse cx="92" cy="70" rx="13" ry="5.5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2" />
          <path d="M 80 74 L 80 102 L 46 184 Q 44 192 53 192 L 131 192 Q 140 192 138 184 L 104 102 L 104 74" fill="rgba(241,245,249,0.35)" stroke="var(--fg)" stroke-width="1.7" />
          <path d="M 52 170 L 132 170 L 138 185 Q 139 191 131 191 L 53 191 Q 45 191 46 185 Z" fill="rgba(14,165,233,0.20)" stroke="#0284c7" stroke-width="1.1" />
          <!-- Tobacco Callus Base -->
          <ellipse cx="92" cy="162" rx="22" ry="9" fill="#65a30d" stroke="#3f6212" stroke-width="1.3" />
          ${shootsSvg}
          <text x="92" y="213" text-anchor="middle" font-size="8.5" font-weight="800" fill="${hasShoots ? '#059669' : '#65a30d'}">${hasShoots ? 'Biệt hóa chồi xanh!' : 'Khối mô sẹo (1:1)'}</text>

          <!-- Stock Bottle + Micropipette + 500 mL Volumetric Flask (Right) -->
          <rect x="172" y="136" width="36" height="54" rx="5" fill="rgba(217,119,6,0.20)" stroke="#b45309" stroke-width="1.5" />
          <rect x="181" y="128" width="18" height="8" rx="2" fill="#b45309" />
          <text x="190" y="162" text-anchor="middle" font-size="8.5" font-weight="850" fill="#b45309">Stock</text>
          <text x="190" y="177" text-anchor="middle" font-size="8.5" fill="var(--fg)">0.50</text>

          <!-- Transfer Arrow & Micropipette Tip -->
          <path d="M 192 124 Q 218 92 246 112" fill="none" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="3 2" />
          <polygon points="246,84 256,84 252,118 250,118" fill="#0284c7" />
          <circle cx="251" cy="125" r="3.0" fill="#0ea5e9" />
          <text x="228" y="74" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0284c7">Hút ${vStock.toFixed(1)} mL</text>

          <!-- 500 mL Volumetric Flask -->
          <path d="M 245 132 L 245 156 A 20 20 0 1 0 257 156 L 257 132" fill="rgba(16,185,129,0.16)" stroke="#059669" stroke-width="1.6" />
          <line x1="241" y1="145" x2="261" y2="145" stroke="#dc2626" stroke-width="1.4" />
          <text x="251" y="178" text-anchor="middle" font-size="8.5" font-weight="850" fill="#059669">500</text>
          <text x="234" y="213" text-anchor="middle" font-size="8.5" font-weight="800" fill="#059669">Bình định mức MS</text>

          <rect x="312" y="38" width="194" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="409" y="54" text-anchor="middle" font-size="8.9" font-weight="800" fill="var(--fg)">BẢO TOÀN LƯỢNG CHẤT TAN BAP</text>
          <text x="322" y="74" font-size="8.6" fill="var(--fg)">• Tỉ lệ hormone: <tspan font-weight="800">${bapConc.toFixed(2)} ÷ 0.20 = ${ratio.toFixed(1)} : 1</tspan></text>
          <text x="322" y="91" font-size="8.6" fill="#059669">• Thể tích pha: <tspan font-weight="800">V_MS = 500 mL = 0.500 L</tspan></text>
          <text x="322" y="108" font-size="8.6" fill="#0284c7">• Lượng BAP cần: <tspan font-weight="800">m = ${mNeed.toFixed(2)} mg</tspan></text>
          <text x="322" y="125" font-size="8.6" fill="#b45309">• Lọ mẹ BAP: <tspan font-weight="800">C_stock = 0.50 mg/mL</tspan></text>
          ${st >= 2 ? `<text x="322" y="143" font-size="8.7" font-weight="800" fill="#7c3aed">• V_stock = 1.00 mg ÷ 0.50 mg/mL</text>` : ''}

          ${st === 4 ? `
            <rect x="322" y="158" width="174" height="62" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="409" y="177" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">THỂ TÍCH DUNG DỊCH MẸ BAP CẦN HÚT</text>
            <text x="409" y="205" text-anchor="middle" font-size="13.2" font-weight="900" fill="#ffffff">V_stock = 2.0 mL</text>
          ` : (st === 3 ? `
            <rect x="322" y="158" width="174" height="62" rx="7" fill="var(--card-alt)" stroke="#d97706" />
            <text x="409" y="178" text-anchor="middle" font-size="8.7" font-weight="800" fill="#d97706">Đồng nhất đơn vị mg/L vs mg/mL!</text>
            <text x="409" y="198" text-anchor="middle" font-size="8.5" fill="var(--fg)">0.50 mg/mL = 500 mg/L (đặc gấp 250×)</text>
          ` : `<text x="409" y="186" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">Cần hút: V_stock = ${vStock.toFixed(2)} mL</text>`)}

          ${stageBannerSvg(st, [
            'Kéo nồng độ BAP tăng vượt NAA (0.20 mg/L): tỉ lệ Cytokinin/Auxin cao đánh thức mô sẹo nảy chồi!',
            'Ở nồng độ mục tiêu 2.00 mg/L BAP : 0.20 mg/L NAA, tỉ lệ 10 : 1 tối ưu cho tái sinh chồi thuốc lá.',
            'Tính lượng BAP nguyên chất trong 0.500 L môi trường MS: m = 2.00 × 0.500 = 1.00 mg.',
            'Chia cho nồng độ dung dịch mẹ C_stock = 0.50 mg/mL (tránh nhầm mL với L sai lệch 1000 lần!).',
            'Chốt đáp số: Cần hút chính xác V_stock = 1.00 ÷ 0.50 = 2.0 mL dung dịch mẹ BAP!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🌱 <b>Tại BAP = ${bapConc.toFixed(2)} mg/L (tỉ lệ BAP/NAA = ${ratio.toFixed(1)}):</b> Cần <code>${mNeed.toFixed(2)} mg</code> BAP cho <code>500 mL</code> môi trường MS (tương ứng <code>${vStock.toFixed(2)} mL</code> dung dịch mẹ).`
          : `🧪 <b>Pha chế môi trường nuôi cấy mô MS:</b> <code>m(BAP) = ${bapConc.toFixed(2)} × 0.500 = ${mNeed.toFixed(2)} mg</code> ⇒ <code>V<sub>stock</sub> = ${vStock.toFixed(2)} mL</code>.`;
      }
    });
  };

  // 408-4: Young-Laplace Xylem Pit-Membrane Air-Seeding Cavitation Threshold
  window.VARIANT_STAGE_CAPTIONS['408-4'] = {
    title: 'Ngưỡng Áp Suất Âm Chống Xâm Nhập Bọt Khí Tắc Mạch Gỗ Qua Lỗ Nano Màng Lỗ Thông (Laplace)',
    caps: [
      '🖼️ <b>Hình gốc (Bước 0/4):</b> Kéo thanh trượt bán kính lỗ nano màng lỗ thông <code>r (15..60 nm)</code> để quan sát mặt khum nước–khí uốn cong giữ không cho bọt khí từ quản bào rỗng tràn sang quản bào đang dẫn nhựa!',
      '👣 <b>Bước 1/4:</b> Đổi bán kính lỗ nano về chuẩn đơn vị quốc tế SI: <code>r = 20 nm = 20 × 10⁻⁹ m = 2.0 × 10⁻⁸ m</code>; góc tiếp xúc <code>θ = 0° ⇒ cos 0° = 1.00</code>.',
      '🔎 <b>Bước 2/4:</b> Áp dụng phương trình mặt khum cầu Young–Laplace tại lỗ nano: <code>ΔP_max = (2 × σ × cos θ) ÷ r</code> với sức căng bề mặt nhựa mạch gỗ <code>σ = 0.072 N/m</code>.',
      '⚖️ <b>Bước 3/4:</b> Thay số hệ SI: <code>ΔP_max = (2 × 0.072 × 1) ÷ (2.0 × 10⁻⁸) = 0.144 ÷ (2.0 × 10⁻⁸) = 7.2 × 10⁶ Pa</code> (nhờ lỗ nano cực nhỏ mà cây gỗ cao chịu được sức căng hàng chục atm!).',
      '🎯 <b>Đáp án (Bước 4/4):</b> Đổi sang đơn vị <code>MPa</code> (<code>1 MPa = 10⁶ Pa</code>), ngưỡng áp suất tới hạn chống xâm nhập bọt khí là <b>7.2 MPa</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['408-4'] = function (mountEl) {
    let rNm = 45;
    createBioLabShell(mountEl, {
      ariaLabel: 'Đường cong hypebol Young Laplace và cấu trúc lỗ thông có vành giữa hai quản bào mạch gỗ ngăn xâm nhập bọt khí tắc mạch',
      controlsHtml: `
        <div class="ctrl-row">
          <span>Bán kính lỗ nano màng lỗ thông <code>r</code>: <b id="lbl-4084-r">45 nm</b></span>
          <span style="color:#0284c7;">σ = 0.072 N/m · θ = 0° · Đề bài: r = 20 nm</span>
        </div>
        <input id="sl-4084-r" type="range" class="ctrl-slider" min="15" max="60" step="5" value="45" />
      `,
      onStageChange(st, ctrls) {
        if (st === 1) rNm = 35;
        else if (st === 2) rNm = 30;
        else if (st === 3) rNm = 25;
        else if (st === 4) rNm = 20;
        else if (st === 0 && rNm === 20) rNm = 45;
        const sl = ctrls.querySelector('#sl-4084-r');
        if (sl) sl.value = String(rNm);
      },
      bind(ctrls, _svg, refresh) {
        const sl = ctrls.querySelector('#sl-4084-r');
        sl.addEventListener('input', () => {
          rNm = parseInt(sl.value, 10);
          refresh();
        });
      },
      render(svg, readout, st, ctrls) {
        const lbl = ctrls.querySelector('#lbl-4084-r');
        if (lbl) lbl.textContent = `${rNm} nm`;

        // dP_max (MPa) = (2 * 0.072 / (r * 1e-9)) / 1e6 = 144 / rNm
        const dP = 144 / rNm;

        const gx0 = 52, gy0 = 208, gw = 222, gh = 144;
        const sx = (r) => gx0 + ((r - 15) / 45) * gw;
        const sy = (p) => gy0 - (p / 10.2) * gh;

        const hypPts = [];
        for (let r = 15; r <= 60; r += 1.5) {
          hypPts.push(`${hypPts.length === 0 ? 'M' : 'L'} ${sx(r).toFixed(1)} ${sy(144 / r).toFixed(1)}`);
        }
        const bowX = 400 + Math.round((65 - rNm) * 0.24);

        svg.innerHTML = `
          ${svgHeader('NGƯỠNG CHỐNG TẮC MẠCH GỖ YOUNG–LAPLACE: ΔP_max = 2σ / r', `r = ${rNm} nm`)}
          <line x1="${gx0}" y1="${gy0}" x2="${gx0 + gw + 8}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy0 - gh - 8}" stroke="var(--fg)" stroke-width="1.4" />
          ${[2.4, 4.8, 7.2, 9.6].map(p => `<line x1="${gx0 - 4}" y1="${sy(p)}" x2="${gx0}" y2="${sy(p)}" stroke="var(--fg)" stroke-width="1.1" />`).join('')}
          ${[15, 20, 30, 45, 60].map(r => `<line x1="${sx(r)}" y1="${gy0}" x2="${sx(r)}" y2="${gy0 + 4}" stroke="var(--fg)" stroke-width="1.1" /><text x="${sx(r)}" y="${gy0 + 14}" text-anchor="middle" font-size="8.6" fill="${r === 20 ? '#059669' : 'var(--fg)'}" font-weight="${r === 20 ? '850' : '400'}">${r}</text>`).join('')}
          <text x="${gx0 - 6}" y="${sy(9.6) + 3}" text-anchor="end" font-size="8.6" fill="var(--muted)">9.6</text>
          <text x="${gx0 - 6}" y="${sy(7.2) + 3}" text-anchor="end" font-size="8.6" font-weight="850" fill="#059669">7.2</text>
          <text x="${gx0 - 6}" y="${sy(4.8) + 3}" text-anchor="end" font-size="8.6" fill="var(--muted)">4.8</text>
          <text x="${gx0 - 6}" y="${sy(2.4) + 3}" text-anchor="end" font-size="8.6" fill="var(--muted)">2.4</text>
          <text x="${gx0 + gw / 2}" y="${gy0 + 26}" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">Bán kính lỗ nano màng lỗ thông r (nm)</text>

          <path d="${hypPts.join(' ')}" fill="none" stroke="#0284c7" stroke-width="2.5" />
          <line x1="${gx0}" y1="${sy(dP)}" x2="${sx(rNm)}" y2="${sy(dP)}" stroke="#059669" stroke-width="1.3" stroke-dasharray="3 2" />
          <line x1="${sx(rNm)}" y1="${sy(dP)}" x2="${sx(rNm)}" y2="${gy0}" stroke="#059669" stroke-width="1.3" stroke-dasharray="3 2" />
          <circle cx="${sx(20)}" cy="${sy(7.2)}" r="4.0" fill="none" stroke="#059669" stroke-width="1.8" />
          <circle cx="${sx(rNm)}" cy="${sy(dP)}" r="5.0" fill="#10b981" stroke="#ffffff" stroke-width="1.5" />

          <rect x="294" y="38" width="212" height="194" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text x="400" y="53" text-anchor="middle" font-size="8.8" font-weight="800" fill="var(--fg)">LỖ THÔNG CÓ VÀNH & MẶT KHUM LỖ NANO</text>

          <!-- Embolized Tracheid (Left) vs Water-Conducting Tracheid (Right) -->
          <rect x="308" y="61" width="90" height="54" rx="5" fill="rgba(148,163,184,0.14)" stroke="#94a3b8" stroke-width="1.2" />
          <rect x="402" y="61" width="90" height="54" rx="5" fill="rgba(14,165,233,0.20)" stroke="#0284c7" stroke-width="1.2" />
          <circle cx="326" cy="76" r="4.5" fill="none" stroke="#64748b" stroke-width="1.1" stroke-dasharray="2 1" />
          <circle cx="348" cy="100" r="5.5" fill="none" stroke="#64748b" stroke-width="1.1" stroke-dasharray="2 1" />
          <!-- Overarching Secondary Cell Wall Pit Borders + Nano-Pore Meniscus -->
          <path d="M 396 61 L 404 61 L 402 79 L 398 79 Z" fill="#b45309" />
          <path d="M 398 97 L 402 97 L 404 115 L 396 115 Z" fill="#b45309" />
          <path d="M 400 79 Q ${bowX} 88 400 97" fill="none" stroke="#dc2626" stroke-width="2.6" />
          <line x1="478" y1="106" x2="478" y2="72" stroke="#0284c7" stroke-width="1.8" />
          <polygon points="478,66 474,74 482,74" fill="#0284c7" />
          <text x="350" y="90" text-anchor="middle" font-size="8.5" font-weight="800" fill="#64748b">Khí (P ≈ 0)</text>
          <text x="444" y="90" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0284c7">Nhựa (−P)</text>

          <text x="306" y="131" font-size="8.6" fill="var(--fg)">• Đổi đơn vị SI: <tspan font-weight="800">r = ${rNm} nm = ${(rNm / 10).toFixed(1)}×10⁻⁸ m</tspan></text>
          <text x="306" y="147" font-size="8.6" fill="#0284c7">• Tử số Laplace: <tspan font-weight="800">2σ cos 0° = 0.144 N/m</tspan></text>
          <text x="306" y="163" font-size="8.6" fill="#7c3aed">• Ngưỡng chịu kéo: <tspan font-weight="800">ΔP_max = ${dP.toFixed(2)} MPa</tspan></text>

          ${st === 4 ? `
            <rect x="308" y="170" width="184" height="52" rx="8" fill="#059669" stroke="#10b981" stroke-width="2" />
            <text x="400" y="186" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">NGƯỠNG CHỐNG XÂM NHẬP KHÍ (r = 20 nm)</text>
            <text x="400" y="211" text-anchor="middle" font-size="13.0" font-weight="900" fill="#ffffff">ΔP_max = 7.20 MPa</text>
          ` : (st === 3 ? `
            <rect x="308" y="170" width="184" height="52" rx="7" fill="var(--card-alt)" stroke="#d97706" />
            <text x="400" y="188" text-anchor="middle" font-size="8.7" font-weight="800" fill="#d97706">0.144 ÷ (2.0×10⁻⁸) = 7.2×10⁶ Pa</text>
            <text x="400" y="206" text-anchor="middle" font-size="8.5" fill="var(--fg)">1 MPa = 10⁶ Pa (tương đương ~72 atm!)</text>
          ` : '')}

          ${stageBannerSvg(st, [
            'Kéo bán kính lỗ nano r nhỏ dần: mặt khum căng bề mặt càng cong gắt, ngăn bọt khí xâm nhập càng mạnh!',
            'Bước 1: Quy đổi bán kính lỗ nano sang mét: r = 20 nm = 20 × 10⁻⁹ m = 2.0 × 10⁻⁸ m.',
            'Bước 2: Áp dụng công thức mặt khum cầu Young–Laplace: ΔP_max = (2 × 0.072 × cos 0°) ÷ r.',
            'Bước 3: Tính trong hệ SI: ΔP_max = 0.144 ÷ (2.0 × 10⁻⁸) = 7.2 × 10⁶ Pa.',
            'Chốt đáp số: Đổi sang MPa (chia 10⁶) được ngưỡng áp suất tới hạn ΔP_max = 7.2 MPa!'
          ])}
        `;
        readout.innerHTML = st === 0
          ? `🌲 <b>Tại bán kính lỗ nano r = ${rNm} nm:</b> Mặt khum nước–khí giữ vững cột nhựa mạch gỗ tới độ chênh áp suất <code>ΔP_max = ${dP.toFixed(2)} MPa</code> trước khi bọt khí có thể lọt qua.`
          : `📐 <b>Phương trình Young–Laplace mạch gỗ:</b> <code>ΔP<sub>max</sub> = 0.144 ÷ (${(rNm / 10).toFixed(1)} × 10⁻⁸ m) = ${dP.toFixed(2)} MPa</code>.`;
      }
    });
  };
})();
