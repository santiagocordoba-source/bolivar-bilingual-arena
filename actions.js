/* ==========================================================================
   Bolívar Bilingual Arena — Game Engine & Curated High School Question Bank
   ========================================================================== */

(() => {
  'use strict';

  const QUESTION_DURATION_SEC = 15;
  const TOTAL_QUESTIONS = 12;
  const BASE_POINTS = 100;
  const MAX_SPEED_BONUS = 50;
  const STREAK_STEP_BONUS = 20;
  const MAX_STREAK_BONUS = 100;
  const TIMER_RADIUS = 24;
  const TIMER_CIRCUMFERENCE = 2 * Math.PI * TIMER_RADIUS;
  const OPTION_KEYS = ['A', 'B', 'C', 'D'];

  /**
   * 12 bidirectional High School items:
   * - 6 Idioms (expresiones idiomáticas)
   * - 6 Academic Vocabulary (vocabulario académico avanzado)
   * Each item includes dedicated prompts, context sentences, distractors,
   * and concise pedagogical explanations for both EN -> ES and ES -> EN.
   */
  const QUESTION_BANK = [
    {
      id: 'idiom-break-the-ice',
      category: 'Idiom',
      enToEs: {
        prompt: 'Break the ice',
        context: '"The teacher started with a quick debate to break the ice on the first day."',
        options: [
          'Romper el hielo en una situación tensa o inicial',
          'Cancelar un proyecto antes de terminarlo',
          'Afrontar un examen sin haber estudiado',
          'Revelar un secreto académico por accidente'
        ],
        correctIndex: 0,
        explanation: '"Break the ice" significa aliviar la tensión inicial y facilitar la conversación en un grupo nuevo.'
      },
      esToEn: {
        prompt: 'Romper el hielo',
        context: '"Propusimos una dinámica breve para romper el hielo antes de la exposición."',
        options: [
          'Break the ice',
          'Spill the beans',
          'Burn the midnight oil',
          'Call it a day'
        ],
        correctIndex: 0,
        explanation: '"Break the ice" equivale a romper el hielo: iniciar una interacción amigable cuando hay timidez o formalidad.'
      }
    },
    {
      id: 'idiom-hit-the-nail',
      category: 'Idiom',
      enToEs: {
        prompt: 'Hit the nail on the head',
        context: '"Your thesis statement hit the nail on the head regarding urban sustainability."',
        options: [
          'Dar en el clavo / acertar exactamente',
          'Cometer un error grave por descuido',
          'Posponer una decisión importante',
          'Exagerar un problema sin necesidad'
        ],
        correctIndex: 0,
        explanation: '"Hit the nail on the head" describe dar en el clavo: expresar o identificar algo con total precisión.'
      },
      esToEn: {
        prompt: 'Dar en el clavo',
        context: '"Con tu análisis de la gráfica estadística diste en el clavo."',
        options: [
          'Hit the nail on the head',
          'Beat around the bush',
          'Miss the boat',
          'Pull someone’s leg'
        ],
        correctIndex: 0,
        explanation: '"Hit the nail on the head" se usa cuando alguien acierta de lleno en el punto central de un asunto.'
      }
    },
    {
      id: 'idiom-under-the-weather',
      category: 'Idiom',
      enToEs: {
        prompt: 'Under the weather',
        context: '"Sofia felt a bit under the weather, so she reviewed the lab notes from home."',
        options: [
          'Sentirse indispuesto o ligeramente enfermo',
          'Estar atrapado en un atasco de tráfico',
          'Sentirse entusiasmado por una noticia',
          'Trabajar bajo demasiada presión académica'
        ],
        correctIndex: 0,
        explanation: '"Under the weather" es una expresión común para decir que alguien se siente decaído o algo enfermo.'
      },
      esToEn: {
        prompt: 'Sentirse indispuesto / algo enfermo',
        context: '"Hoy me siento algo indispuesto, así que descansaré antes del torneo."',
        options: [
          'Under the weather',
          'On cloud nine',
          'Out of the blue',
          'In hot water'
        ],
        correctIndex: 0,
        explanation: '"Under the weather" expresa malestar físico leve o indisposición sin sonar demasiado clínico.'
      }
    },
    {
      id: 'idiom-cut-corners',
      category: 'Idiom',
      enToEs: {
        prompt: 'Cut corners',
        context: '"If we cut corners on the experiment, our data will lose scientific validity."',
        options: [
          'Ahorrar esfuerzo sacrificando la calidad',
          'Mejorar un diseño con herramientas digitales',
          'Dividir un ensayo en secciones claras',
          'Respetar estrictamente cada norma del laboratorio'
        ],
        correctIndex: 0,
        explanation: '"Cut corners" significa hacer algo rápido o barato saltándose pasos necesarios, afectando el resultado.'
      },
      esToEn: {
        prompt: 'Tomar atajos sacrificando la calidad',
        context: '"No debemos tomar atajos sacrificando la calidad en las citas bibliográficas."',
        options: [
          'Cut corners',
          'Go the extra mile',
          'Stay on track',
          'Touch base'
        ],
        correctIndex: 0,
        explanation: '"Cut corners" advierte sobre omitir procedimientos clave por prisa o comodidad, reduciendo la calidad.'
      }
    },
    {
      id: 'idiom-once-in-a-blue-moon',
      category: 'Idiom',
      enToEs: {
        prompt: 'Once in a blue moon',
        context: '"A total solar eclipse is visible from the same city once in a blue moon."',
        options: [
          'Muy rara vez / casi nunca',
          'Todas las semanas sin excepción',
          'Justo antes de la medianoche',
          'De manera repentina e inesperada'
        ],
        correctIndex: 0,
        explanation: '"Once in a blue moon" indica que un evento ocurre con poquísima frecuencia.'
      },
      esToEn: {
        prompt: 'Muy de vez en cuando / rara vez',
        context: '"Un hallazgo arqueológico tan completo aparece muy de vez en cuando."',
        options: [
          'Once in a blue moon',
          'Around the clock',
          'In the long run',
          'At the drop of a hat'
        ],
        correctIndex: 0,
        explanation: '"Once in a blue moon" describe hechos excepcionales que suceden muy esporádicamente.'
      }
    },
    {
      id: 'idiom-think-outside-the-box',
      category: 'Idiom',
      enToEs: {
        prompt: 'Think outside the box',
        context: '"Robotics competitions reward teams that think outside the box."',
        options: [
          'Pensar de forma creativa y poco convencional',
          'Memorizar definiciones palabra por palabra',
          'Seguir instrucciones sin cuestionarlas',
          'Aislarse del equipo para trabajar solo'
        ],
        correctIndex: 0,
        explanation: '"Think outside the box" invita a proponer soluciones originales rompiendo esquemas tradicionales.'
      },
      esToEn: {
        prompt: 'Pensar de forma creativa e innovadora',
        context: '"El reto de física requiere pensar de forma creativa y salir de lo habitual."',
        options: [
          'Think outside the box',
          'Play it by ear',
          'Follow the crowd',
          'Get cold feet'
        ],
        correctIndex: 0,
        explanation: '"Think outside the box" significa abordar un problema desde una perspectiva fresca e ingeniosa.'
      }
    },
    {
      id: 'acad-ubiquitous',
      category: 'Academic',
      enToEs: {
        prompt: 'Ubiquitous',
        context: '"Smartphones have become ubiquitous in modern high school classrooms."',
        options: [
          'Ubicuo / presente en todas partes',
          'Obsoleto / fuera de uso actual',
          'Efímero / de muy corta duración',
          'Controversial / difícil de comprobar'
        ],
        correctIndex: 0,
        explanation: '"Ubiquitous" (del latín ubique) describe algo omnipresente o que se encuentra en todos lados al mismo tiempo.'
      },
      esToEn: {
        prompt: 'Ubicuo / omnipresente',
        context: '"El acceso a plataformas digitales es ya ubicuo en la educación superior."',
        options: [
          'Ubiquitous',
          'Scarce',
          'Ephemeral',
          'Obscure'
        ],
        correctIndex: 0,
        explanation: '"Ubiquitous" es el adjetivo académico preciso para indicar presencia generalizada en todo entorno.'
      }
    },
    {
      id: 'acad-mitigate',
      category: 'Academic',
      enToEs: {
        prompt: 'Mitigate',
        context: '"Reforestation programs help mitigate the impact of urban heat islands."',
        options: [
          'Mitigar / reducir la gravedad o el daño',
          'Intensificar / aumentar un conflicto',
          'Ignorar / pasar por alto una evidencia',
          'Duplicar / repetir un procedimiento'
        ],
        correctIndex: 0,
        explanation: '"Mitigate" significa atenuar o hacer menos severo el efecto negativo de un fenómeno o riesgo.'
      },
      esToEn: {
        prompt: 'Mitigar / atenuar un impacto',
        context: '"Las políticas de reciclaje buscan mitigar la contaminación por plásticos."',
        options: [
          'Mitigate',
          'Exacerbate',
          'Fabricate',
          'Proliferate'
        ],
        correctIndex: 0,
        explanation: '"Mitigate" significa suavizar o disminuir un perjuicio; su antónimo directo en ensayos suele ser "exacerbate".'
      }
    },
    {
      id: 'acad-ambiguous',
      category: 'Academic',
      enToEs: {
        prompt: 'Ambiguous',
        context: '"An ambiguous research question often leads to inconclusive essays."',
        options: [
          'Ambiguo / abierto a más de una interpretación',
          'Irrefutable / demostrado sin duda alguna',
          'Exhaustivo / cubierto en cada detalle',
          'Coherente / ordenado con lógica clara'
        ],
        correctIndex: 0,
        explanation: '"Ambiguous" señala falta de precisión: una frase o dato puede entenderse de varias formas distintas.'
      },
      esToEn: {
        prompt: 'Ambiguo / poco claro',
        context: '"Debes reescribir ese enunciado porque resulta ambiguo para el lector."',
        options: [
          'Ambiguous',
          'Explicit',
          'Stringent',
          'Unanimous'
        ],
        correctIndex: 0,
        explanation: '"Ambiguous" describe ideas imprecisas con múltiples interpretaciones posibles.'
      }
    },
    {
      id: 'acad-resilient',
      category: 'Academic',
      enToEs: {
        prompt: 'Resilient',
        context: '"Coastal mangroves form a resilient ecosystem capable of recovering after storms."',
        options: [
          'Resiliente / capaz de adaptarse y recuperarse',
          'Frágil / vulnerable ante cualquier cambio',
          'Rígido / incapaz de modificar su forma',
          'Estático / que permanece sin evolución'
        ],
        correctIndex: 0,
        explanation: '"Resilient" describe la capacidad de resistir perturbaciones y recuperarse con eficacia.'
      },
      esToEn: {
        prompt: 'Resiliente / capaz de recuperarse',
        context: '"Una comunidad resiliente se adapta con rapidez tras una crisis ambiental."',
        options: [
          'Resilient',
          'Volatile',
          'Complacent',
          'Negligible'
        ],
        correctIndex: 0,
        explanation: '"Resilient" aplica tanto a ecosistemas como a personas o sistemas que superan la adversidad.'
      }
    },
    {
      id: 'acad-empirical',
      category: 'Academic',
      enToEs: {
        prompt: 'Empirical',
        context: '"The chemistry report relies on empirical evidence collected during three trials."',
        options: [
          'Empírico / basado en observación y experimentación',
          'Especulativo / basado solo en suposiciones',
          'Ficticio / inventado para ilustrar una historia',
          'Subjetivo / dependiente de gustos personales'
        ],
        correctIndex: 0,
        explanation: '"Empirical" refiere al conocimiento validado mediante datos medibles, observación o experimento.'
      },
      esToEn: {
        prompt: 'Empírico / basado en evidencia observable',
        context: '"Toda hipótesis científica requiere respaldo empírico para sostenerse."',
        options: [
          'Empirical',
          'Hypothetical',
          'Arbitrary',
          'Superficial'
        ],
        correctIndex: 0,
        explanation: '"Empirical" distingue aquello comprobado en la práctica frente a lo puramente teórico o conjetural.'
      }
    },
    {
      id: 'acad-pragmatic',
      category: 'Academic',
      enToEs: {
        prompt: 'Pragmatic',
        context: '"Facing a tight deadline, the student council took a pragmatic approach."',
        options: [
          'Pragmático / enfocado en resultados prácticos y viables',
          'Idealista / desconectado de las limitaciones reales',
          'Dogmático / cerrado a cualquier evidencia nueva',
          'Impulsivo / decidido sin evaluar consecuencias'
        ],
        correctIndex: 0,
        explanation: '"Pragmatic" describe una postura realista orientada a lo que funciona de manera práctica en un contexto dado.'
      },
      esToEn: {
        prompt: 'Pragmático / práctico y realista',
        context: '"Necesitamos una solución pragmática que podamos implementar este semestre."',
        options: [
          'Pragmatic',
          'Abstract',
          'Impractical',
          'Dogmatic'
        ],
        correctIndex: 0,
        explanation: '"Pragmatic" valora la utilidad real y la viabilidad por encima de la teoría pura.'
      }
    }
  ];

  // ==================== DOM REFERENCES ====================

  const dom = {
    screens: {
      start: document.getElementById('screen-start'),
      game: document.getElementById('screen-game'),
      results: document.getElementById('screen-results')
    },
    modeCards: Array.from(document.querySelectorAll('.mode-card[data-mode]')),
    btnStart: document.getElementById('btn-start'),
    btnNext: document.getElementById('btn-next'),
    btnNextLabel: document.getElementById('btn-next-label'),
    btnQuit: document.getElementById('btn-quit'),
    btnRestart: document.getElementById('btn-restart'),
    btnChangeMode: document.getElementById('btn-change-mode'),
    btnSoundToggle: document.getElementById('btn-sound-toggle'),
    soundIcon: document.getElementById('sound-icon'),
    soundLabel: document.getElementById('sound-label'),

    progressLabel: document.getElementById('progress-label'),
    progressFill: document.getElementById('progress-fill'),
    progressBarAria: document.getElementById('progress-bar-aria'),
    hudModePill: document.getElementById('hud-mode-pill'),
    hudScore: document.getElementById('hud-score'),
    hudStreak: document.getElementById('hud-streak'),
    streakPill: document.getElementById('streak-pill'),

    timerWrapper: document.getElementById('timer-wrapper'),
    timerCircle: document.getElementById('timer-circle'),
    timerText: document.getElementById('timer-text'),

    badgeCategory: document.getElementById('badge-category'),
    directionHint: document.getElementById('direction-hint'),
    questionPrompt: document.getElementById('question-prompt'),
    questionContext: document.getElementById('question-context'),
    optionsContainer: document.getElementById('options-container'),

    feedbackPanel: document.getElementById('feedback-panel'),
    feedbackIcon: document.getElementById('feedback-icon'),
    feedbackTitle: document.getElementById('feedback-title'),
    feedbackExplanation: document.getElementById('feedback-explanation'),

    resultRankBadge: document.getElementById('result-rank-badge'),
    resultTitle: document.getElementById('result-title'),
    resultSubtitle: document.getElementById('result-subtitle'),
    resScore: document.getElementById('res-score'),
    resCorrect: document.getElementById('res-correct'),
    resAccuracy: document.getElementById('res-accuracy'),
    resBestStreak: document.getElementById('res-best-streak'),
    resAvgTime: document.getElementById('res-avg-time'),
    reviewList: document.getElementById('review-list')
  };

  // ==================== GAME STATE ====================

  const state = {
    mode: 'en-es',
    activeScreen: 'start',
    deck: [],
    currentIndex: 0,
    score: 0,
    correctCount: 0,
    streak: 0,
    bestStreak: 0,
    isAnswered: false,
    questionStartMs: 0,
    lastUrgentSecond: null,
    timerId: null,
    history: []
  };

  // ==================== INTERACTIVE SOUND ENGINE (WEB AUDIO API) ====================

  const sound = (() => {
    const STORAGE_KEY = 'bolivar_arena_muted';
    let audioCtx = null;
    let muted = false;

    try {
      muted = window.localStorage.getItem(STORAGE_KEY) === 'true';
    } catch (_err) {
      muted = false;
    }

    function getContext() {
      if (muted) {
        return null;
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) {
        return null;
      }
      if (!audioCtx) {
        audioCtx = new AudioCtx();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => { });
      }
      return audioCtx;
    }

    function scheduleTone({ freqStart, freqEnd = null, type = 'sine', duration = 0.12, gainPeak = 0.12, delay = 0 }) {
      const ctx = getContext();
      if (!ctx) {
        return;
      }

      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, now);
      if (freqEnd !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
      }

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    function syncToggleUI() {
      if (!dom.btnSoundToggle) {
        return;
      }
      dom.btnSoundToggle.classList.toggle('is-muted', muted);
      dom.btnSoundToggle.setAttribute('aria-pressed', String(!muted));
      dom.soundIcon.textContent = muted ? '🔇' : '🔊';
      dom.soundLabel.textContent = muted ? 'Silenciado' : 'Sonido ON';
    }

    function toggle() {
      muted = !muted;
      try {
        window.localStorage.setItem(STORAGE_KEY, String(muted));
      } catch (_err) {
        // Ignore storage errors in restricted contexts
      }
      syncToggleUI();
      if (!muted) {
        playClick();
      }
    }

    function playClick() {
      scheduleTone({ freqStart: 540, freqEnd: 680, type: 'sine', duration: 0.055, gainPeak: 0.07 });
    }

    function playStart() {
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        scheduleTone({ freqStart: freq, type: 'triangle', duration: 0.14, gainPeak: 0.1, delay: idx * 0.065 });
      });
    }

    function playCorrect(streak) {
      const semitoneLift = Math.min(7, Math.max(0, streak - 1));
      const multiplier = Math.pow(2, semitoneLift / 12);
      scheduleTone({ freqStart: 587.33 * multiplier, type: 'sine', duration: 0.13, gainPeak: 0.12, delay: 0 });
      scheduleTone({ freqStart: 880 * multiplier, type: 'triangle', duration: 0.22, gainPeak: 0.11, delay: 0.07 });
    }

    function playWrong() {
      scheduleTone({ freqStart: 220, freqEnd: 165, type: 'sawtooth', duration: 0.14, gainPeak: 0.075, delay: 0 });
      scheduleTone({ freqStart: 165, freqEnd: 130, type: 'triangle', duration: 0.18, gainPeak: 0.09, delay: 0.09 });
    }

    function playTimeout() {
      scheduleTone({ freqStart: 330, freqEnd: 290, type: 'square', duration: 0.11, gainPeak: 0.055, delay: 0 });
      scheduleTone({ freqStart: 247, freqEnd: 185, type: 'triangle', duration: 0.22, gainPeak: 0.09, delay: 0.12 });
    }

    function playUrgentTick(secondsLeft) {
      const pitch = secondsLeft === 1 ? 980 : 760;
      scheduleTone({ freqStart: pitch, freqEnd: pitch * 0.85, type: 'sine', duration: 0.045, gainPeak: 0.06 });
    }

    function playFinish(accuracyPercent) {
      const notes = accuracyPercent >= 50
        ? [523.25, 659.25, 783.99, 1046.5]
        : [392.0, 440.0, 493.88, 523.25];
      notes.forEach((freq, idx) => {
        scheduleTone({ freqStart: freq, type: 'triangle', duration: 0.24, gainPeak: 0.11, delay: idx * 0.08 });
      });
    }

    syncToggleUI();

    return {
      toggle,
      isMuted: () => muted,
      playClick,
      playStart,
      playCorrect,
      playWrong,
      playTimeout,
      playUrgentTick,
      playFinish
    };
  })();

  // ==================== UTILITIES ====================

  function shuffleArray(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = copy[i];
      copy[i] = copy[j];
      copy[j] = temp;
    }
    return copy;
  }

  function clearActiveTimer() {
    if (state.timerId !== null) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function showScreen(screenKey) {
    state.activeScreen = screenKey;
    Object.entries(dom.screens).forEach(([key, section]) => {
      const isTarget = key === screenKey;
      section.hidden = !isTarget;
      section.classList.toggle('is-active', isTarget);
    });
  }

  function buildDeckForMode(mode) {
    const modeKey = mode === 'es-en' ? 'esToEn' : 'enToEs';
    const shuffledQuestions = shuffleArray(QUESTION_BANK).slice(0, TOTAL_QUESTIONS);

    return shuffledQuestions.map((item) => {
      const variant = item[modeKey];
      const taggedOptions = variant.options.map((text, idx) => ({
        text,
        isCorrect: idx === variant.correctIndex
      }));
      const shuffledOptions = shuffleArray(taggedOptions);
      const correctPos = shuffledOptions.findIndex((opt) => opt.isCorrect);

      return {
        id: item.id,
        category: item.category,
        prompt: variant.prompt,
        context: variant.context,
        explanation: variant.explanation,
        options: shuffledOptions.map((opt) => opt.text),
        correctIndex: correctPos
      };
    });
  }

  // ==================== MODE SELECTION ====================

  function selectMode(mode) {
    state.mode = mode === 'es-en' ? 'es-en' : 'en-es';
    dom.modeCards.forEach((card) => {
      const isSelected = card.dataset.mode === state.mode;
      card.classList.toggle('is-selected', isSelected);
      card.setAttribute('aria-checked', String(isSelected));
    });
    sound.playClick();
  }

  // ==================== TIMER ENGINE ====================

  function updateTimerVisuals(remainingSeconds) {
    const clamped = Math.max(0, Math.min(QUESTION_DURATION_SEC, remainingSeconds));
    const displaySeconds = Math.ceil(clamped);
    dom.timerText.textContent = String(displaySeconds);

    const progressRatio = clamped / QUESTION_DURATION_SEC;
    const dashOffset = TIMER_CIRCUMFERENCE * (1 - progressRatio);
    dom.timerCircle.style.strokeDasharray = String(TIMER_CIRCUMFERENCE);
    dom.timerCircle.style.strokeDashoffset = String(dashOffset);

    dom.timerWrapper.classList.toggle('is-warning', displaySeconds <= 5 && displaySeconds > 3);
    dom.timerWrapper.classList.toggle('is-danger', displaySeconds <= 3);

    if (displaySeconds <= 3 && displaySeconds >= 1 && state.lastUrgentSecond !== displaySeconds) {
      state.lastUrgentSecond = displaySeconds;
      sound.playUrgentTick(displaySeconds);
    }
  }

  function startQuestionTimer() {
    clearActiveTimer();
    state.questionStartMs = performance.now();
    state.lastUrgentSecond = null;
    updateTimerVisuals(QUESTION_DURATION_SEC);

    state.timerId = window.setInterval(() => {
      if (state.isAnswered) {
        clearActiveTimer();
        return;
      }

      const elapsedSec = (performance.now() - state.questionStartMs) / 1000;
      const remainingSec = QUESTION_DURATION_SEC - elapsedSec;

      if (remainingSec <= 0) {
        updateTimerVisuals(0);
        clearActiveTimer();
        resolveAnswer(-1, true);
      } else {
        updateTimerVisuals(remainingSec);
      }
    }, 80);
  }

  // ==================== GAME FLOW ====================

  function startGame() {
    clearActiveTimer();
    state.deck = buildDeckForMode(state.mode);
    state.currentIndex = 0;
    state.score = 0;
    state.correctCount = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.isAnswered = false;
    state.history = [];

    showScreen('game');
    sound.playStart();
    renderCurrentQuestion();
  }

  function renderHud() {
    const questionNumber = state.currentIndex + 1;
    dom.progressLabel.textContent = `Pregunta ${questionNumber} / ${TOTAL_QUESTIONS}`;
    dom.progressBarAria.setAttribute('aria-valuenow', String(questionNumber));
    dom.progressFill.style.width = `${(questionNumber / TOTAL_QUESTIONS) * 100}%`;

    const isEsToEn = state.mode === 'es-en';
    dom.hudModePill.textContent = isEsToEn ? 'ES → EN' : 'EN → ES';
    dom.hudModePill.classList.toggle('is-violet', isEsToEn);
    dom.directionHint.textContent = isEsToEn ? 'Traduce al inglés' : 'Traduce al español';

    dom.hudScore.textContent = String(state.score);
    dom.hudStreak.textContent = `🔥 ${state.streak}`;
    dom.streakPill.classList.toggle('is-hot', state.streak >= 2);
  }

  function renderCurrentQuestion() {
    const question = state.deck[state.currentIndex];
    state.isAnswered = false;

    renderHud();

    const isAcademic = question.category === 'Academic';
    dom.badgeCategory.textContent = isAcademic ? 'Vocabulario Académico' : 'Idiom';
    dom.badgeCategory.classList.toggle('is-academic', isAcademic);

    dom.questionPrompt.textContent = question.prompt;
    dom.questionContext.textContent = question.context;

    dom.feedbackPanel.hidden = true;
    dom.feedbackPanel.classList.remove('is-correct', 'is-wrong');

    dom.optionsContainer.innerHTML = '';
    question.options.forEach((optionText, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'option-btn';
      button.dataset.index = String(index);

      const keyBadge = document.createElement('span');
      keyBadge.className = 'option-key';
      keyBadge.textContent = OPTION_KEYS[index];

      const labelSpan = document.createElement('span');
      labelSpan.className = 'option-label';
      labelSpan.textContent = optionText;

      button.appendChild(keyBadge);
      button.appendChild(labelSpan);
      button.addEventListener('click', () => resolveAnswer(index, false));

      dom.optionsContainer.appendChild(button);
    });

    startQuestionTimer();
  }

  function calculatePointsEarned(remainingSeconds, nextStreak) {
    const speedRatio = Math.max(0, Math.min(1, remainingSeconds / QUESTION_DURATION_SEC));
    const speedBonus = Math.round(MAX_SPEED_BONUS * speedRatio);
    const streakBonus = Math.min(MAX_STREAK_BONUS, Math.max(0, nextStreak - 1) * STREAK_STEP_BONUS);
    return BASE_POINTS + speedBonus + streakBonus;
  }

  function resolveAnswer(selectedIndex, isTimeout) {
    if (state.isAnswered) {
      return;
    }
    state.isAnswered = true;
    clearActiveTimer();

    const elapsedSec = Math.min(
      QUESTION_DURATION_SEC,
      Math.max(0.1, (performance.now() - state.questionStartMs) / 1000)
    );
    const remainingSec = Math.max(0, QUESTION_DURATION_SEC - elapsedSec);

    const question = state.deck[state.currentIndex];
    const isCorrect = !isTimeout && selectedIndex === question.correctIndex;

    let pointsEarned = 0;
    if (isCorrect) {
      state.correctCount += 1;
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      pointsEarned = calculatePointsEarned(remainingSec, state.streak);
      state.score += pointsEarned;
      sound.playCorrect(state.streak);
    } else {
      state.streak = 0;
      if (isTimeout) {
        sound.playTimeout();
      } else {
        sound.playWrong();
      }
    }

    // Update HUD immediately after resolution
    dom.hudScore.textContent = String(state.score);
    dom.hudStreak.textContent = `🔥 ${state.streak}`;
    dom.streakPill.classList.toggle('is-hot', state.streak >= 2);

    // Highlight options (green for correct, red for selected wrong, dimmed for others)
    const optionButtons = Array.from(dom.optionsContainer.querySelectorAll('.option-btn'));
    optionButtons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === question.correctIndex) {
        btn.classList.add('is-correct');
      } else if (idx === selectedIndex) {
        btn.classList.add('is-wrong');
      } else {
        btn.classList.add('is-dimmed');
      }
    });

    // Record history for end-of-game review
    state.history.push({
      prompt: question.prompt,
      correctOption: question.options[question.correctIndex],
      isCorrect,
      isTimeout,
      timeSpentSec: elapsedSec
    });

    // Show immediate feedback banner
    dom.feedbackPanel.classList.remove('is-correct', 'is-wrong');
    dom.feedbackPanel.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
    dom.feedbackIcon.textContent = isCorrect ? '✓' : '✕';

    if (isCorrect) {
      dom.feedbackTitle.textContent = `¡Correcto! +${pointsEarned} pts`;
    } else if (isTimeout) {
      dom.feedbackTitle.textContent = '¡Tiempo agotado! Racha reiniciada';
    } else {
      dom.feedbackTitle.textContent = 'Respuesta incorrecta';
    }

    dom.feedbackExplanation.textContent = question.explanation;
    dom.btnNextLabel.textContent =
      state.currentIndex === TOTAL_QUESTIONS - 1 ? 'Ver Resultados' : 'Siguiente Pregunta';
    dom.feedbackPanel.hidden = false;
  }

  function advanceQuestion() {
    if (!state.isAnswered) {
      return;
    }

    if (state.currentIndex < TOTAL_QUESTIONS - 1) {
      sound.playClick();
      state.currentIndex += 1;
      renderCurrentQuestion();
    } else {
      renderResults();
    }
  }

  // ==================== RESULTS SCREEN ====================

  function getPerformanceTier(accuracyPercent) {
    if (accuracyPercent >= 90) {
      return {
        badge: 'Leyenda Bilingüe',
        subtitle: 'Dominio sobresaliente de idioms y léxico académico bajo presión.'
      };
    }
    if (accuracyPercent >= 75) {
      return {
        badge: 'Estratega Académico',
        subtitle: 'Gran agilidad bilingüe. Estás listo para debates y ensayos avanzados.'
      };
    }
    if (accuracyPercent >= 50) {
      return {
        badge: 'Competidor Sólido',
        subtitle: 'Buen progreso. Repasa los ítems marcados en rojo para subir tu racha.'
      };
    }
    return {
      badge: 'En Entrenamiento',
      subtitle: '¡Buen intento! Usa el repaso inferior y vuelve a intentarlo para mejorar tu tiempo.'
    };
  }

  function renderResults() {
    clearActiveTimer();
    showScreen('results');

    const accuracy = Math.round((state.correctCount / TOTAL_QUESTIONS) * 100);
    const tier = getPerformanceTier(accuracy);
    sound.playFinish(accuracy);
    const totalTime = state.history.reduce((sum, entry) => sum + entry.timeSpentSec, 0);
    const avgTime = state.history.length > 0 ? totalTime / state.history.length : 0;

    dom.resultRankBadge.textContent = tier.badge;
    dom.resultSubtitle.textContent = tier.subtitle;
    dom.resScore.textContent = String(state.score);
    dom.resCorrect.textContent = `${state.correctCount} / ${TOTAL_QUESTIONS}`;
    dom.resAccuracy.textContent = `${accuracy}%`;
    dom.resBestStreak.textContent = `🔥 ${state.bestStreak}`;
    dom.resAvgTime.textContent = `Promedio: ${avgTime.toFixed(1)}s`;

    dom.reviewList.innerHTML = '';
    state.history.forEach((entry) => {
      const li = document.createElement('li');
      li.className = `review-item ${entry.isCorrect ? '' : 'is-wrong'}`.trim();

      const topRow = document.createElement('div');
      topRow.className = 'review-item__top';

      const promptSpan = document.createElement('span');
      promptSpan.className = 'review-item__prompt';
      promptSpan.textContent = entry.prompt;

      const statusSpan = document.createElement('span');
      statusSpan.className = 'review-item__status';
      if (entry.isCorrect) {
        statusSpan.textContent = `✓ ${entry.timeSpentSec.toFixed(1)}s`;
      } else if (entry.isTimeout) {
        statusSpan.textContent = '⏱ Tiempo agotado';
      } else {
        statusSpan.textContent = '✕ Incorrecta';
      }

      const answerDiv = document.createElement('div');
      answerDiv.className = 'review-item__answer';
      answerDiv.textContent = `Respuesta correcta: ${entry.correctOption}`;

      topRow.appendChild(promptSpan);
      topRow.appendChild(statusSpan);
      li.appendChild(topRow);
      li.appendChild(answerDiv);
      dom.reviewList.appendChild(li);
    });
  }

  function quitToStart() {
    clearActiveTimer();
    sound.playClick();
    showScreen('start');
  }

  // ==================== EVENT LISTENERS ====================

  dom.modeCards.forEach((card) => {
    card.addEventListener('click', () => {
      selectMode(card.dataset.mode);
    });
  });

  if (dom.btnSoundToggle) {
    dom.btnSoundToggle.addEventListener('click', sound.toggle);
  }
  dom.btnStart.addEventListener('click', startGame);
  dom.btnNext.addEventListener('click', advanceQuestion);
  dom.btnQuit.addEventListener('click', quitToStart);
  dom.btnRestart.addEventListener('click', startGame);
  dom.btnChangeMode.addEventListener('click', quitToStart);

  document.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) {
      return;
    }

    const key = event.key.toLowerCase();

    if (key === 'm') {
      event.preventDefault();
      sound.toggle();
      return;
    }

    if (state.activeScreen !== 'game') {
      return;
    }

    if (!state.isAnswered) {
      const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
      if (Object.prototype.hasOwnProperty.call(keyMap, key)) {
        event.preventDefault();
        resolveAnswer(keyMap[key], false);
      }
      return;
    }

    if (key === 'enter' || key === ' ') {
      event.preventDefault();
      advanceQuestion();
    }
  });
})();
