/* ==========================================================================
   ARYALAYL — Interactive Historical Cartography & Journey Map Engine
   ========================================================================== */

(function () {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const state = {
    journeyIndex: 0,
    stopIndex: 0,
    isPlaying: false,
    isPaused: false,
    audioEnabled: true,
    audioOwner: null, // 'route' | 'single' | null
    playTimer: null,
    advanceTimer: null,
    fallbackGuardTimer: null,
    scale: 1,
    tx: 0,
    ty: 0,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0
  };

  let audioCtx = null;

  function playArrivalChime(order = 1) {
    if (!state.audioEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      const now = audioCtx.currentTime;
      // Soft Hijaz-inspired golden bell interval per milestone
      const freqs = [392.0, 440.0, 493.88, 523.25, 587.33, 659.25];
      const base = freqs[(Math.max(1, order) - 1) % freqs.length];

      [base, base * 1.5].forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.0001, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(i === 0 ? 0.055 : 0.025, now + i * 0.08 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 0.34);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.36);
      });
    } catch {}
  }

  function getNarrationLangCode() {
    const lang = window.AryalaylI18n?.getLang?.() || 'id';
    if (lang === 'ar') return 'ar-SA';
    if (lang === 'en') return 'en-US';
    return 'id-ID';
  }

  function buildStopNarration(journey, stop, opts = {}) {
    const lang = window.AryalaylI18n?.getLang?.() || 'id';
    const stops = journey?.stops || [];
    const total = stops.length || 1;
    const isFirst = stop.order === 1;
    const isLast = stop.order >= total;
    const prevStop = opts.prevStop || (stop.order > 1 ? stops[stop.order - 2] : null);
    const isRoute = Boolean(opts.autoAdvance);

    if (lang === 'ar') {
      let intro = '';
      if (isRoute && isFirst) {
        intro = `أهلاً بكم يا عشاق التاريخ الإسلامي في ${journey.name}. نبدأ رحلتنا من المحطة الأولى في ${stop.city}، في عام ${stop.year}.`;
      } else if (isRoute && prevStop) {
        const bridges = [
          `ومن ${prevStop.city}، تتواصل خطوات التاريخ بنا نحو ${stop.city} في عام ${stop.year}.`,
          `نغادر ${prevStop.city} لنتوقف في محطتنا التالية: ${stop.city}، في عام ${stop.year}.`,
          `تمتد مسيرة الحضارة من ${prevStop.city} حتى تصل إلى ${stop.city} حول عام ${stop.year}.`
        ];
        intro = bridges[(stop.order - 2) % bridges.length];
      } else {
        intro = `نستمع الآن إلى قصة ${stop.city}، في عام ${stop.year}.`;
      }

      const figuresBit = stop.figures ? `ومن أبرز أعلام هذه المرحلة: ${stop.figures}.` : '';
      const quoteBit = stop.quote?.text ? `وتترك لنا هذه المحطة حكمةً بليغة: ${stop.quote.text}.` : '';
      const closing = isRoute
        ? isLast
          ? `وهكذا نصل إلى ختام ${journey.name}، نسأل الله أن ينفعنا بعبر التاريخ ونوره.`
          : `دعونا نواصل المسير معاً نحو المحطة القادمة.`
        : '';

      return [intro, `${stop.event}.`, stop.description, figuresBit, quoteBit, closing].filter(Boolean).join(' ');
    }

    if (lang === 'en') {
      let intro = '';
      if (isRoute && isFirst) {
        intro = `Welcome, fellow traveler in history. Let us begin ${journey.name}, starting at our first milestone in ${stop.city}, around ${stop.year}.`;
      } else if (isRoute && prevStop) {
        const bridges = [
          `Leaving ${prevStop.city} behind, our journey now brings us to ${stop.city} in ${stop.year}.`,
          `The chronicle moves onward from ${prevStop.city}, arriving next at ${stop.city}, ${stop.year}.`,
          `Tracing the footsteps after ${prevStop.city}, we pause now in ${stop.city} around ${stop.year}.`
        ];
        intro = bridges[(stop.order - 2) % bridges.length];
      } else {
        intro = `Let us listen closely to the story of ${stop.city}, in ${stop.year}.`;
      }

      const figuresBit = stop.figures ? `Key figures shaping this chapter include ${stop.figures}.` : '';
      const quoteBit = stop.quote?.text ? `A timeless reflection from this stop reminds us: ${stop.quote.text}.` : '';
      const closing = isRoute
        ? isLast
          ? `And with this final chapter, our guided story along ${journey.name} comes to a close. May its wisdom inspire our steps today.`
          : `Let us continue together toward the next city on the map.`
        : '';

      return [intro, `${stop.event}.`, stop.description, figuresBit, quoteBit, closing].filter(Boolean).join(' ');
    }

    // Bahasa Indonesia — gaya bertutur kisah interaktif, hangat & nyaman didengar
    let intro = '';
    if (isRoute && isFirst) {
      intro = `Assalamu'alaikum sahabat sejarah Aryalayl. Mari kita mulai kisah perjalanan ${journey.name}, diawali dari persinggahan pertama di ${stop.city}, pada ${stop.year}.`;
    } else if (isRoute && prevStop) {
      const bridges = [
        `Dari ${prevStop.city}, langkah sejarah kini membawa kita menuju persinggahan berikutnya di ${stop.city}, pada ${stop.year}.`,
        `Menyusuri jejak setelah ${prevStop.city}, kisah kita kini singgah di ${stop.city}, sekitar ${stop.year}.`,
        `Perjalanan terus berlanjut meninggalkan ${prevStop.city}. Sekarang mari kita lihat apa yang terjadi di ${stop.city}, pada ${stop.year}.`
      ];
      intro = bridges[(stop.order - 2) % bridges.length];
    } else {
      intro = `Mari kita dengarkan kisah sejarah dari ${stop.city}, pada ${stop.year}.`;
    }

    const figuresBit = stop.figures ? `Di antara tokoh utama dalam babak kisah ini adalah ${stop.figures}.` : '';
    const quoteBit = stop.quote?.text ? `Sebagai renungan indah dari persinggahan ini: ${stop.quote.text}.` : '';
    const closing = isRoute
      ? isLast
        ? `Itulah persinggahan penutup dari ${journey.name}. Semoga untaian sejarah ini menambah keteduhan hati, ilmu, dan rasa syukur kita bersama.`
        : `Sekarang, mari kita lanjutkan perjalanan menuju kota berikutnya.`
      : '';

    return [intro, `${stop.event}.`, stop.description, figuresBit, quoteBit, closing].filter(Boolean).join(' ');
  }

  function clearAllTimers() {
    if (state.playTimer) {
      clearInterval(state.playTimer);
      state.playTimer = null;
    }
    if (state.advanceTimer) {
      clearTimeout(state.advanceTimer);
      state.advanceTimer = null;
    }
    if (state.fallbackGuardTimer) {
      clearTimeout(state.fallbackGuardTimer);
      state.fallbackGuardTimer = null;
    }
  }

  function populateMapVoiceSelect() {
    const sel = document.getElementById('mapVoiceSelect');
    if (!sel || !window.AryalaylEbook?.getVoiceCatalog) return;

    const langCode = getNarrationLangCode();
    const { presets, systemVoices } = window.AryalaylEbook.getVoiceCatalog(langCode);
    const currentId = window.AryalaylEbook.getVoiceId?.() || 'preset:story';
    const pick = window.AryalaylI18n?.pick || ((a) => a);

    const presetLabels = {
      'preset:story': pick('Pencerita Kisah (Hangat & Nyaman · 0.92×)', 'راوي القصص (دافئ ومريح · 0.92×)', 'Warm Storyteller (Smooth · 0.92×)'),
      'preset:natural': pick('Standar Seimbang (1.0×)', 'متوازن قياسي (1.0×)', 'Balanced Natural (1.0×)'),
      'preset:qari': pick('Suara Berat / Qari (0.88×)', 'صوت عميق / قارئ (0.88×)', 'Deep Narrator (0.88×)'),
      'preset:soft': pick('Suara Lembut & Jernih (0.96×)', 'صوت هادئ واضح (0.96×)', 'Warm & Clear (0.96×)'),
      'preset:tartil': pick('Narasi Tartil / Khidmat (0.78×)', 'سرد متأنٍ خاشع (0.78×)', 'Measured & Reflective (0.78×)'),
      'preset:brisk': pick('Narasi Ringkas / Cepat (1.22×)', 'سرد سريع مختصر (1.22×)', 'Brisk Narration (1.22×)')
    };

    const sysGroupLabel = pick('Suara Perangkat Tambahan', 'أصوات النظام المتاحة', 'Device System Voices');
    const styleGroupLabel = pick('Gaya Suara Narasi', 'أنماط الصوت', 'Narration Presets');

    const presetsHtml = presets
      .map((p) => `<option value="${p.id}">${presetLabels[p.id] || p.label}</option>`)
      .join('');

    const matchingSys = systemVoices.filter((v) => /^(id|ar|en)/i.test(v.lang || '')).slice(0, 14);
    const sysHtml = matchingSys.length
      ? `<optgroup label="${sysGroupLabel}">${matchingSys
          .map((v) => {
            const safeVal = `voice:${String(v.voiceURI || v.name).replace(/"/g, '&quot;')}`;
            const label = `${v.name} (${v.lang})`;
            return `<option value="${safeVal}">${label.replace(/</g, '&lt;')}</option>`;
          })
          .join('')}</optgroup>`
      : '';

    sel.innerHTML = `<optgroup label="${styleGroupLabel}">${presetsHtml}</optgroup>${sysHtml}`;
    if (Array.from(sel.options).some((o) => o.value === currentId)) {
      sel.value = currentId;
    } else {
      sel.value = 'preset:story';
    }
  }

  function updateMapAudioBarUI(snapshot = null) {
    const badge = document.getElementById('mapAudioStatusBadge');
    const toggleBtn = document.getElementById('mapAudioToggleBtn');
    const stopBtn = document.getElementById('mapStopBtn');
    const dossierListenBtn = document.getElementById('dossierListenBtn');

    const t = window.AryalaylI18n?.t || ((k) => k);
    const pick = window.AryalaylI18n?.pick || ((a) => a);
    const journey = getJourneys()[state.journeyIndex];
    const stop = journey?.stops?.[state.stopIndex];

    if (toggleBtn) {
      toggleBtn.classList.toggle('active', state.audioEnabled);
      toggleBtn.setAttribute('aria-pressed', String(state.audioEnabled));
      const span = toggleBtn.querySelector('span');
      if (span) span.textContent = state.audioEnabled ? t('map.audioOn') : t('map.audioOff');
    }

    if (stopBtn) {
      stopBtn.disabled = !state.isPlaying && !state.isPaused && state.audioOwner === null;
    }

    if (dossierListenBtn) {
      const audio = snapshot || window.AryalaylEbook?.getAudioState?.();
      const singleActive = state.audioOwner === 'single' && audio && audio.status === 'playing';
      dossierListenBtn.textContent = singleActive
        ? pick('⏹ Hentikan Audio Titik', '⏹ إيقاف صوت المحطة', '⏹ Stop Stop Audio')
        : t('map.listenStop');
    }

    if (!badge) return;
    const audio = snapshot || window.AryalaylEbook?.getAudioState?.();
    const isTtsPlayingHere = state.audioOwner !== null && audio && audio.status === 'playing';
    const isTtsPausedHere = state.audioOwner !== null && audio && audio.status === 'paused';

    badge.classList.toggle('is-playing', state.isPlaying || isTtsPlayingHere);
    badge.classList.toggle('is-paused', state.isPaused || isTtsPausedHere);

    if (state.isPaused || isTtsPausedHere) {
      badge.textContent = stop
        ? `${t('map.audioPaused')} · ${stop.order}/${journey.stops.length} ${stop.city}`
        : t('map.audioPaused');
    } else if (state.isPlaying || isTtsPlayingHere) {
      const chunkNote =
        isTtsPlayingHere && audio.totalChunks > 1
          ? ` (${Math.min(audio.chunkIndex + 1, audio.totalChunks)}/${audio.totalChunks})`
          : '';
      const modeTag = state.audioEnabled ? '🎙️ ' : '';
      badge.textContent = stop
        ? `${modeTag}${t('map.audioPlaying')} · ${stop.order}/${journey.stops.length} ${stop.city}${chunkNote}`
        : t('map.audioPlaying');
    } else {
      badge.textContent = journey
        ? `${t('map.audioReady')} · ${journey.name} (${journey.stops.length} ${t('map.point')})`
        : t('map.audioReady');
    }
  }

  function scheduleVisualAdvance(delayMs = 3800) {
    clearAllTimers();
    if (!state.isPlaying || state.isPaused) return;
    state.advanceTimer = setTimeout(() => {
      advanceRouteStep();
    }, delayMs);
  }

  function advanceRouteStep() {
    if (!state.isPlaying || state.isPaused) return;
    const journey = getJourneys()[state.journeyIndex];
    if (!journey) {
      stopPlayback();
      return;
    }

    const t = window.AryalaylI18n?.t || ((k) => k);
    if (state.stopIndex < journey.stops.length - 1) {
      const prevStop = journey.stops[state.stopIndex] || null;
      state.stopIndex += 1;
      renderJourney();
      narrateCurrentStop({ autoAdvance: true, prevStop });
    } else {
      stopPlayback();
      const badge = document.getElementById('mapAudioStatusBadge');
      if (badge) badge.textContent = `${t('map.audioDone')} · ${journey.name}`;
      if (window.AryalaylToast) {
        window.AryalaylToast(`${t('map.audioDone')} (${journey.name})`);
      }
    }
  }

  function narrateCurrentStop({ autoAdvance = false, prevStop = null } = {}) {
    clearAllTimers();
    const journey = getJourneys()[state.journeyIndex];
    const stop = journey?.stops?.[state.stopIndex];
    if (!journey || !stop) return;

    playArrivalChime(stop.order);

    if (!state.audioEnabled) {
      state.audioOwner = null;
      window.AryalaylEbook?.stopAudio?.();
      updateMapAudioBarUI();
      if (autoAdvance) scheduleVisualAdvance(3400);
      return;
    }

    const script = buildStopNarration(journey, stop, { autoAdvance, prevStop });
    const langCode = getNarrationLangCode();
    const pointLabel = `${stop.order}/${journey.stops.length} · ${stop.city}`;

    state.audioOwner = autoAdvance ? 'route' : 'single';
    let startedOk = false;

    if (window.AryalaylEbook?.speakText) {
      startedOk = window.AryalaylEbook.speakText(script, langCode, {
        label: pointLabel,
        onComplete: () => {
          clearAllTimers();
          if (state.audioOwner === 'single') {
            state.audioOwner = null;
            updateMapAudioBarUI();
            return;
          }
          if (state.isPlaying && !state.isPaused && autoAdvance) {
            state.advanceTimer = setTimeout(() => advanceRouteStep(), 950);
          }
        }
      });
    }

    updateMapAudioBarUI();

    if (!startedOk) {
      state.audioOwner = null;
      if (autoAdvance) scheduleVisualAdvance(3800);
      return;
    }

    // Fallback guard: if speechSynthesis fails synchronously / has 0 OS voices in headless mode
    if (autoAdvance) {
      state.fallbackGuardTimer = setTimeout(() => {
        if (!state.isPlaying || state.isPaused) return;
        const st = window.AryalaylEbook?.getAudioState?.();
        const voices = window.speechSynthesis?.getVoices?.() || [];
        const isSpeaking = Boolean(window.speechSynthesis?.speaking);
        if (!st || st.status === 'idle' || (!isSpeaking && voices.length === 0)) {
          window.AryalaylEbook?.stopAudio?.();
          state.audioOwner = null;
          scheduleVisualAdvance(3200);
        }
      }, 650);
    }
  }

  function listenCurrentStop() {
    const audio = window.AryalaylEbook?.getAudioState?.();
    if (state.audioOwner === 'single' && audio && audio.status === 'playing') {
      stopPlayback();
      return;
    }
    stopPlayback();
    state.audioEnabled = true;
    narrateCurrentStop({ autoAdvance: false });
  }

  function el(tag, attrs = {}, textContent = null) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, v);
    }
    if (textContent !== null) node.textContent = textContent;
    return node;
  }

  function buildCurvePath(stops) {
    if (!stops || stops.length < 2) return '';
    let d = `M ${stops[0].x} ${stops[0].y}`;
    for (let i = 1; i < stops.length; i++) {
      const p0 = stops[i - 1];
      const p1 = stops[i];
      const mx = (p0.x + p1.x) / 2;
      const my = (p0.y + p1.y) / 2;
      const dx = p1.x - p0.x;
      const dy = p1.y - p0.y;
      const dist = Math.hypot(dx, dy) || 1;
      const curveOffset = Math.min(34, dist * 0.18);
      const cx = mx - (dy / dist) * curveOffset;
      const cy = my + (dx / dist) * curveOffset;
      d += ` Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${p1.x} ${p1.y}`;
    }
    return d;
  }

  function renderMapBase(svg) {
    svg.innerHTML = '';

    // Defs: subtle glow & compass rose pattern
    const defs = el('defs');
    const radial = el('radialGradient', { id: 'mapGlow', cx: '50%', cy: '45%', r: '60%' });
    radial.appendChild(el('stop', { offset: '0%', 'stop-color': '#18424f', 'stop-opacity': '0.55' }));
    radial.appendChild(el('stop', { offset: '100%', 'stop-color': '#071419', 'stop-opacity': '0' }));
    defs.appendChild(radial);
    svg.appendChild(defs);

    const viewportGroup = el('g', { id: 'mapTransformLayer' });
    svg.appendChild(viewportGroup);

    // Ambient background highlight
    viewportGroup.appendChild(el('rect', { x: 0, y: 0, width: 1100, height: 540, fill: 'url(#mapGlow)' }));

    // Cartographic graticule lines (classical Al-Idrisi style latitude/longitude arcs)
    const graticule = el('g', { class: 'map-graticule-group' });
    for (let x = 100; x <= 1000; x += 100) {
      graticule.appendChild(el('line', { x1: x, y1: 10, x2: x, y2: 530, class: 'map-graticule' }));
    }
    for (let y = 90; y <= 450; y += 90) {
      graticule.appendChild(el('line', { x1: 20, y1: y, x2: 1080, y2: y, class: 'map-graticule' }));
    }
    viewportGroup.appendChild(graticule);

    // Stylized World-of-Islam landmass silhouettes
    const landGroup = el('g', { id: 'mapLandmasses' });

    landGroup.appendChild(
      el('path', {
        class: 'map-land',
        d: 'M 145 142 L 210 132 L 240 105 L 308 102 L 348 125 L 380 150 L 352 162 L 325 148 L 288 158 L 260 138 L 222 152 L 198 176 L 160 174 Z'
      })
    );

    landGroup.appendChild(
      el('path', {
        class: 'map-land-highlight',
        d: 'M 142 198 L 208 188 L 260 192 L 296 226 L 350 232 L 398 242 L 420 278 L 448 345 L 486 408 L 456 468 L 415 505 L 325 495 L 272 415 L 185 375 L 130 296 Z'
      })
    );

    landGroup.appendChild(
      el('path', {
        class: 'map-land-highlight',
        d: 'M 378 154 L 462 146 L 528 134 L 612 118 L 716 116 L 788 148 L 818 214 L 742 268 L 694 344 L 664 318 L 642 276 L 578 272 L 538 250 L 492 254 L 444 246 L 418 254 L 414 218 L 380 198 Z'
      })
    );

    landGroup.appendChild(
      el('path', {
        class: 'map-land-highlight',
        d: 'M 418 256 L 458 248 L 512 256 L 552 288 L 584 328 L 556 368 L 496 392 L 468 370 L 442 316 Z'
      })
    );

    landGroup.appendChild(
      el('path', {
        class: 'map-land',
        d: 'M 792 224 L 866 232 L 908 292 L 882 344 L 868 390 L 892 442 L 874 448 L 844 388 L 824 316 L 780 278 Z'
      })
    );

    landGroup.appendChild(
      el('path', {
        class: 'map-land-highlight',
        d: 'M 812 406 L 856 422 L 898 468 L 882 478 L 838 442 Z'
      })
    );
    landGroup.appendChild(
      el('path', {
        class: 'map-land-highlight',
        d: 'M 902 476 L 976 484 L 986 498 L 908 494 Z'
      })
    );
    landGroup.appendChild(
      el('path', {
        class: 'map-land',
        d: 'M 922 414 L 978 408 L 992 454 L 938 464 Z'
      })
    );
    landGroup.appendChild(
      el('path', {
        class: 'map-land',
        d: 'M 1004 428 L 1034 422 L 1024 468 L 1002 456 Z'
      })
    );

    viewportGroup.appendChild(landGroup);

    // Subtle Sea Labels
    const t = window.AryalaylI18n?.t || ((k) => k);
    const seaLabels = [
      { x: 288, y: 190, text: t('map.seaMed') || 'Laut Mediterania' },
      { x: 432, y: 344, text: t('map.seaRed') || 'Laut Merah' },
      { x: 618, y: 378, text: t('map.seaIndian') || 'Samudra Hindia' },
      { x: 545, y: 185, text: t('map.seaPersia') || 'Persia & Khurasan' }
    ];
    seaLabels.forEach((lbl) => {
      viewportGroup.appendChild(el('text', { x: lbl.x, y: lbl.y, class: 'map-sea-label', 'text-anchor': 'middle' }, lbl.text));
    });

    // Decorative Islamic Compass Rose in bottom-left
    const compass = el('g', { transform: 'translate(76, 464)', opacity: '0.45' });
    compass.appendChild(el('circle', { cx: 0, cy: 0, r: 28, fill: 'none', stroke: '#e5c98f', 'stroke-width': '0.9' }));
    compass.appendChild(el('circle', { cx: 0, cy: 0, r: 19, fill: 'none', stroke: '#e5c98f', 'stroke-width': '0.6', 'stroke-dasharray': '2 3' }));
    compass.appendChild(el('path', { d: 'M 0 -24 L 5 -5 L 24 0 L 5 5 L 0 24 L -5 5 L -24 0 L -5 -5 Z', fill: 'rgba(229, 201, 143, 0.2)', stroke: '#e5c98f', 'stroke-width': '0.9' }));
    compass.appendChild(el('text', { x: 0, y: -32, fill: '#e5c98f', 'font-size': '9', 'text-anchor': 'middle', 'font-weight': '600' }, t('map.compassN') || 'U'));
    viewportGroup.appendChild(compass);

    // Route & Nodes dynamic layer
    viewportGroup.appendChild(el('g', { id: 'mapRouteLayer' }));
    viewportGroup.appendChild(el('g', { id: 'mapNodesLayer' }));
  }

  function applyTransform() {
    const layer = document.getElementById('mapTransformLayer');
    if (!layer) return;
    layer.setAttribute('transform', `translate(${state.tx.toFixed(1)}, ${state.ty.toFixed(1)}) scale(${state.scale.toFixed(2)})`);
  }

  function getJourneys() {
    return window.ARYALAYL_DATA_I18N?.getLocalizedJourneys?.() || window.ARYALAYL_JOURNEYS || [];
  }

  function renderJourney() {
    const journeys = getJourneys();
    const journey = journeys[state.journeyIndex];
    if (!journey) return;

    const routeLayer = document.getElementById('mapRouteLayer');
    const nodesLayer = document.getElementById('mapNodesLayer');
    if (!routeLayer || !nodesLayer) return;

    routeLayer.innerHTML = '';
    nodesLayer.innerHTML = '';

    // Full base dashed path
    const fullPathD = buildCurvePath(journey.stops);
    routeLayer.appendChild(el('path', { d: fullPathD, class: 'map-route-base' }));

    // Active progress path up to current stop
    const activeStops = journey.stops.slice(0, state.stopIndex + 1);
    if (activeStops.length >= 2) {
      const activePathD = buildCurvePath(activeStops);
      const activePath = el('path', {
        d: activePathD,
        class: 'map-route-active',
        style: `stroke: ${journey.color};`
      });
      routeLayer.appendChild(activePath);
      const len = activePath.getTotalLength ? activePath.getTotalLength() : 400;
      activePath.style.strokeDasharray = `${len}`;
      activePath.style.strokeDashoffset = `${len}`;
      requestAnimationFrame(() => {
        activePath.style.strokeDashoffset = '0';
      });
    }

    // Draw city milestone nodes
    journey.stops.forEach((stop, idx) => {
      const isActive = idx === state.stopIndex;
      const g = el('g', {
        class: `map-node${isActive ? ' active' : ''}`,
        transform: `translate(${stop.x}, ${stop.y})`,
        tabindex: '0',
        role: 'button',
        'aria-label': `${stop.city} (${stop.year})`
      });

      g.appendChild(el('circle', { cx: 0, cy: 0, r: isActive ? 11 : 7, class: 'map-node-ring' }));
      g.appendChild(
        el('circle', {
          cx: 0,
          cy: 0,
          r: isActive ? 6.5 : 4.8,
          class: 'map-node-dot',
          style: isActive ? `fill: #fff3cf;` : `fill: ${journey.color};`
        })
      );

      // Smart non-overlapping label placement
      const labelDx = typeof stop.labelDx === 'number' ? stop.labelDx : 0;
      const labelDy = typeof stop.labelDy === 'number' ? stop.labelDy : idx % 2 === 0 ? -14 : 20;
      const labelAnchor = stop.labelAnchor || 'middle';
      g.appendChild(
        el(
          'text',
          { x: labelDx, y: labelDy, class: 'map-node-label', 'text-anchor': labelAnchor },
          `${stop.order}. ${stop.city}`
        )
      );

      g.addEventListener('click', (e) => {
        e.stopPropagation();
        stopPlayback();
        selectStop(idx);
      });
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          stopPlayback();
          selectStop(idx);
        }
      });

      nodesLayer.appendChild(g);
    });

    renderStepStrip(journey);
    renderDossier(journey, journey.stops[state.stopIndex]);
    updateMapAudioBarUI();
  }

  function renderStepStrip(journey) {
    const strip = document.getElementById('mapStepStrip');
    if (!strip) return;
    strip.innerHTML = journey.stops
      .map(
        (s, idx) => `
      <button type="button" class="map-step-pill ${idx === state.stopIndex ? 'active' : ''}" data-step="${idx}">
        ${s.order}. ${s.city}
      </button>
    `
      )
      .join('');

    strip.querySelectorAll('.map-step-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopPlayback();
        selectStop(Number(btn.dataset.step));
      });
    });
  }

  function renderDossier(journey, stop) {
    const dossier = document.getElementById('mapDossier');
    if (!dossier || !stop) return;
    const t = window.AryalaylI18n?.t || ((k) => k);

    dossier.innerHTML = `
      <div>
        <div class="dossier-meta">
          <span>${journey.name} · ${t('map.point')} ${stop.order}/${journey.stops.length}</span>
          <span>${stop.year}</span>
        </div>
        <h3 class="dossier-city">${stop.city}</h3>
        <div class="dossier-arabic arabic">${stop.arabic}</div>
        <div class="dossier-event-title">${stop.event}</div>
        <p class="dossier-desc">${stop.description}</p>

        <div class="dossier-details">
          <div class="dossier-detail-box">
            <span>${t('map.figuresLabel')}</span>
            <strong>${stop.figures}</strong>
          </div>
          <div class="dossier-detail-box">
            <span>${t('map.refLabel')}</span>
            <strong>${stop.kitabRef}</strong>
          </div>
        </div>

        <div class="dossier-quote-box">
          <p>“${stop.quote.text}”</p>
          <small>${stop.quote.source}</small>
        </div>
      </div>

      <div class="dossier-actions">
        <button type="button" class="btn btn-primary" id="dossierReadKitabBtn">
          ${t('map.readKitab')}
        </button>
        <button type="button" class="btn btn-secondary" id="dossierListenBtn">
          ${t('map.listenStop')}
        </button>
        <button type="button" class="btn btn-ghost-light" id="dossierShareBtn">
          ${t('map.shareQuote')}
        </button>
      </div>
    `;

    const readBtn = document.getElementById('dossierReadKitabBtn');
    const listenBtn = document.getElementById('dossierListenBtn');
    const shareBtn = document.getElementById('dossierShareBtn');
    if (readBtn) {
      readBtn.addEventListener('click', () => {
        stopPlayback();
        if (window.AryalaylReader) {
          window.AryalaylReader.open(stop.kitabId, stop.volId);
        }
      });
    }
    if (listenBtn) {
      listenBtn.addEventListener('click', listenCurrentStop);
    }
    if (shareBtn) {
      shareBtn.addEventListener('click', () => {
        if (window.AryalaylShare) {
          window.AryalaylShare.open(stop.quote);
        }
      });
    }
  }

  function selectStop(index) {
    const journey = getJourneys()[state.journeyIndex];
    if (!journey) return;
    state.stopIndex = Math.max(0, Math.min(index, journey.stops.length - 1));
    renderJourney();
  }

  function selectJourney(index) {
    stopPlayback();
    state.journeyIndex = index;
    state.stopIndex = 0;
    resetView();

    document.querySelectorAll('.journey-tab').forEach((tab, idx) => {
      tab.classList.toggle('active', idx === index);
    });
    renderJourney();
  }

  function togglePlayback() {
    const journey = getJourneys()[state.journeyIndex];
    if (!journey) return;

    // Resume from paused state
    if (state.isPaused) {
      state.isPaused = false;
      state.isPlaying = true;
      updatePlayButton();
      const resumed = state.audioEnabled && window.AryalaylEbook?.resumeAudio?.();
      updateMapAudioBarUI();
      if (!resumed) {
        narrateCurrentStop({ autoAdvance: true });
      }
      return;
    }

    // Pause active playback & narration
    if (state.isPlaying) {
      state.isPlaying = false;
      state.isPaused = true;
      clearAllTimers();
      window.AryalaylEbook?.pauseAudio?.();
      updatePlayButton();
      updateMapAudioBarUI();
      return;
    }

    // Start fresh playback (restart from Stop 1 if already sitting at the final stop)
    if (state.stopIndex >= journey.stops.length - 1) {
      state.stopIndex = 0;
      renderJourney();
    }

    state.isPlaying = true;
    state.isPaused = false;
    updatePlayButton();
    narrateCurrentStop({ autoAdvance: true });
  }

  function stopPlayback() {
    state.isPlaying = false;
    state.isPaused = false;
    state.audioOwner = null;
    clearAllTimers();
    window.AryalaylEbook?.stopAudio?.();
    updatePlayButton();
    updateMapAudioBarUI();
  }

  function updatePlayButton() {
    const btn = document.getElementById('mapPlayBtn');
    if (!btn) return;
    const t = window.AryalaylI18n?.t || ((k) => k);
    btn.innerHTML = state.isPlaying
      ? `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg><span>${t('map.pause')}</span>`
      : `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg><span>${t('map.play')}</span>`;
  }

  function zoom(delta) {
    const nextScale = Math.max(0.85, Math.min(2.4, state.scale + delta));
    const ratio = nextScale / state.scale;
    state.tx = 550 - (550 - state.tx) * ratio;
    state.ty = 270 - (270 - state.ty) * ratio;
    state.scale = nextScale;
    applyTransform();
  }

  function resetView() {
    state.scale = 1;
    state.tx = 0;
    state.ty = 0;
    applyTransform();
  }

  function renderJourneyTabs() {
    const tabsContainer = document.getElementById('journeyTabs');
    if (!tabsContainer) return;
    const journeys = getJourneys();
    tabsContainer.innerHTML = journeys
      .map(
        (j, idx) => `
      <button type="button" class="journey-tab ${idx === state.journeyIndex ? 'active' : ''}" data-journey="${idx}">
        ${j.name}
      </button>
    `
      )
      .join('');

    tabsContainer.querySelectorAll('.journey-tab').forEach((tab) => {
      tab.addEventListener('click', () => selectJourney(Number(tab.dataset.journey)));
    });
  }

  function rerender() {
    const svg = document.getElementById('historyMapSvg');
    if (!svg) return;
    stopPlayback();
    renderJourneyTabs();
    renderMapBase(svg);
    applyTransform();
    populateMapVoiceSelect();
    renderJourney();
    updatePlayButton();
    updateMapAudioBarUI();
  }

  function initMapEngine() {
    const svg = document.getElementById('historyMapSvg');
    const tabsContainer = document.getElementById('journeyTabs');
    if (!svg || !tabsContainer || !window.ARYALAYL_JOURNEYS) return;

    renderJourneyTabs();
    renderMapBase(svg);
    populateMapVoiceSelect();
    renderJourney();
    updatePlayButton();
    updateMapAudioBarUI();

    window.AryalaylEbook?.subscribeAudioState?.((snap) => {
      populateMapVoiceSelect();
      if (state.audioOwner !== null) {
        updateMapAudioBarUI(snap);
      }
    });

    if ('speechSynthesis' in window && typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', populateMapVoiceSelect);
    }

    const voiceSelect = document.getElementById('mapVoiceSelect');
    voiceSelect?.addEventListener('change', (e) => {
      window.AryalaylEbook?.setVoice?.(e.target.value);
      if (state.isPlaying && !state.isPaused && state.audioEnabled) {
        narrateCurrentStop({ autoAdvance: true });
      }
    });

    // Playback & step buttons
    const playBtn = document.getElementById('mapPlayBtn');
    const stopBtn = document.getElementById('mapStopBtn');
    const audioToggleBtn = document.getElementById('mapAudioToggleBtn');
    const prevBtn = document.getElementById('mapPrevBtn');
    const nextBtn = document.getElementById('mapNextBtn');
    if (playBtn) playBtn.addEventListener('click', togglePlayback);
    if (stopBtn) stopBtn.addEventListener('click', stopPlayback);
    if (audioToggleBtn) {
      audioToggleBtn.addEventListener('click', () => {
        state.audioEnabled = !state.audioEnabled;
        if (!state.audioEnabled) {
          state.audioOwner = null;
          window.AryalaylEbook?.stopAudio?.();
          if (state.isPlaying && !state.isPaused) {
            scheduleVisualAdvance(3200);
          }
        } else if (state.isPlaying && !state.isPaused) {
          narrateCurrentStop({ autoAdvance: true });
        }
        updateMapAudioBarUI();
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        stopPlayback();
        const total = getJourneys()[state.journeyIndex].stops.length;
        selectStop((state.stopIndex - 1 + total) % total);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        stopPlayback();
        const total = getJourneys()[state.journeyIndex].stops.length;
        selectStop((state.stopIndex + 1) % total);
      });
    }

    // Zoom controls
    const zoomInBtn = document.getElementById('mapZoomIn');
    const zoomOutBtn = document.getElementById('mapZoomOut');
    const zoomResetBtn = document.getElementById('mapZoomReset');
    if (zoomInBtn) zoomInBtn.addEventListener('click', () => zoom(0.25));
    if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => zoom(-0.25));
    if (zoomResetBtn) zoomResetBtn.addEventListener('click', resetView);

    // Pan interaction on viewport
    const viewport = document.getElementById('mapViewport');
    if (viewport) {
      viewport.addEventListener('pointerdown', (e) => {
        if (e.target.closest('.map-node')) return;
        state.dragging = true;
        state.dragStartX = e.clientX - state.tx;
        state.dragStartY = e.clientY - state.ty;
        viewport.setPointerCapture(e.pointerId);
      });
      viewport.addEventListener('pointermove', (e) => {
        if (!state.dragging) return;
        state.tx = e.clientX - state.dragStartX;
        state.ty = e.clientY - state.dragStartY;
        applyTransform();
      });
      viewport.addEventListener('pointerup', () => {
        state.dragging = false;
      });
      viewport.addEventListener('pointercancel', () => {
        state.dragging = false;
      });
    }
  }

  window.AryalaylMap = {
    init: initMapEngine,
    selectJourney,
    stopPlayback,
    rerender
  };
})();
