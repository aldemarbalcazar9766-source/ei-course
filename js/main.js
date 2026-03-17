/* =====================================================
   Emotional Intelligence for Life — main.js
   Skills Lab for Learning
   ===================================================== */

// ── HAMBURGER ──────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });
  document.querySelectorAll('.mobile-nav a').forEach(a =>
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
    })
  );
}

// ── FADE IN ON SCROLL ──────────────────────────────
const fadeEls = document.querySelectorAll('.fade-in');
if (fadeEls.length) {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  fadeEls.forEach(el => obs.observe(el));
}

// ── TABS ───────────────────────────────────────────
function initTabs(container) {
  const btns = container.querySelectorAll('.tab-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      container.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = container.querySelector('#' + target);
      if (panel) panel.classList.add('active');
    });
  });
}
document.querySelectorAll('.content-tabs').forEach(initTabs);

// ── ACCORDION ACTIVITIES ──────────────────────────
document.querySelectorAll('.activity-header').forEach(header => {
  header.addEventListener('click', () => {
    const body = header.nextElementSibling;
    const toggle = header.querySelector('.activity-toggle');
    const isOpen = body.classList.contains('open');
    // Close all
    document.querySelectorAll('.activity-body').forEach(b => b.classList.remove('open'));
    document.querySelectorAll('.activity-toggle').forEach(t => t.classList.remove('open'));
    if (!isOpen) { body.classList.add('open'); toggle.classList.add('open'); }
  });
});

// ── YEAR ──────────────────────────────────────────
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ── QUIZ ENGINE ───────────────────────────────────
let quizData = [];
let quizIndex = 0;
let quizAnswers = [];
let quizScore = 0;
let quizAnswered = false;

function initQuiz(data) {
  quizData = data;
  quizIndex = 0; quizAnswers = []; quizScore = 0;
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const wrap = document.getElementById('quizWrap');
  if (!wrap || !quizData.length) return;
  quizAnswered = false;
  const q = quizData[quizIndex];
  const letters = ['A','B','C','D'];
  const dots = quizData.map((_, i) => {
    let cls = 'quiz-dot';
    if (i < quizIndex) cls += quizAnswers[i] === quizData[i].correct ? ' correct' : ' wrong';
    else if (i === quizIndex) cls += ' current';
    return `<div class="${cls}"></div>`;
  }).join('');
  const opts = q.options.map((o, i) =>
    `<button class="option" id="opt${i}" onclick="answerQ(${i})">
      <span class="opt-letter">${letters[i]}</span><span>${o}</span>
    </button>`
  ).join('');
  wrap.innerHTML = `
    <div class="quiz-container">
      <div class="quiz-header">
        <span class="quiz-title">Knowledge Check</span>
        <span style="font-size:13px;color:var(--gray);font-weight:500">${quizIndex+1} / ${quizData.length}</span>
      </div>
      <div class="quiz-body">
        <div class="quiz-dots">${dots}</div>
        <p class="quiz-q-num">Question ${quizIndex+1} of ${quizData.length}</p>
        <p class="quiz-q-text">${q.q}</p>
        <div class="options">${opts}</div>
        <div class="feedback-box" id="qFeedback"></div>
      </div>
      <div class="quiz-footer">
        <span style="font-size:12px;color:var(--gray)">Select the best answer</span>
        <button class="btn btn-primary btn-sm" id="nextQBtn" onclick="nextQuestion()" style="display:none">
          ${quizIndex < quizData.length-1 ? 'Next →' : 'See Results →'}
        </button>
      </div>
    </div>`;
}

function answerQ(sel) {
  if (quizAnswered) return;
  quizAnswered = true;
  const q = quizData[quizIndex];
  quizAnswers[quizIndex] = sel;
  if (sel === q.correct) quizScore++;
  document.querySelectorAll('.option').forEach((o, i) => {
    o.classList.add('locked');
    if (i === q.correct) o.classList.add(sel === q.correct ? 'correct' : 'show-correct');
    if (i === sel && sel !== q.correct) o.classList.add('wrong');
  });
  const fb = document.getElementById('qFeedback');
  fb.className = 'feedback-box show ' + (sel === q.correct ? 'correct' : 'wrong');
  fb.innerHTML = `<strong>${sel === q.correct ? '✓ Correct!' : '✗ Not quite.'}</strong> ${sel === q.correct ? q.feedback.correct : q.feedback.wrong}`;
  document.getElementById('nextQBtn').style.display = 'flex';
}

function nextQuestion() {
  quizIndex++;
  if (quizIndex < quizData.length) renderQuizQuestion();
  else renderResults();
}

function renderResults() {
  const wrap = document.getElementById('quizWrap');
  if (!wrap) return;
  const pct = Math.round(quizScore / quizData.length * 100);
  const passed = pct >= 60;
  const circ = 2 * Math.PI * 54;
  const offset = circ - (pct / 100) * circ;
  const color = pct >= 80 ? '#10b981' : pct >= 60 ? '#f59e0b' : '#dc2626';
  const reviews = quizData.map((q, i) => {
    const ok = quizAnswers[i] === q.correct;
    return `<div class="review-item">
      <span class="review-icon">${ok ? '✅' : '❌'}</span>
      <div><div class="review-q">${q.q}</div>
      <div class="review-a">Your answer: <span class="${ok?'ok':'ko'}">${q.options[quizAnswers[i]]}</span>
      ${!ok ? `<br>Correct: <span class="ok">${q.options[q.correct]}</span>` : ''}</div></div>
    </div>`;
  }).join('');
  wrap.innerHTML = `
    <div class="quiz-container">
      <div class="results-container">
        <div class="score-ring">
          <svg viewBox="0 0 120 120" width="150" height="150">
            <circle class="ring-bg" cx="60" cy="60" r="54"/>
            <circle class="ring-fill" cx="60" cy="60" r="54" stroke="${color}"
              stroke-dasharray="${circ}" stroke-dashoffset="${circ}" id="ringAnim"/>
          </svg>
          <div class="score-label"><span class="score-pct">${pct}%</span><span class="score-sub">${quizScore}/${quizData.length}</span></div>
        </div>
        <p class="result-title">${passed ? '🎉 Great work!' : '📚 Keep going!'}</p>
        <p class="result-msg">${passed
          ? 'You demonstrated solid understanding. You may now claim your module certificate!'
          : `You scored ${pct}%. A score of 60% or higher is needed to pass. Review the content and try again.`}</p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          ${passed
            ? `<button class="btn btn-primary" onclick="showCertSection()">🏆 Claim Certificate</button>`
            : `<button class="btn btn-primary" onclick="retakeQuiz()">↺ Retake Quiz</button>`}
          <button class="btn btn-ghost" onclick="retakeQuiz()">↺ Try Again</button>
        </div>
        <div class="review-list">${reviews}</div>
      </div>
    </div>`;
  setTimeout(() => {
    const ring = document.getElementById('ringAnim');
    if (ring) { ring.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(.4,0,.2,1)'; ring.style.strokeDashoffset = offset; }
  }, 100);
  // Store score for certificate
  window._quizScore = quizScore;
  window._quizTotal = quizData.length;
  window._quizPct = pct;
}

function retakeQuiz() {
  quizIndex = 0; quizAnswers = []; quizScore = 0;
  renderQuizQuestion();
}

function showCertSection() {
  const cert = document.getElementById('certSection');
  if (cert) { cert.style.display = 'block'; cert.scrollIntoView({ behavior: 'smooth' }); }
}

// ── CERTIFICATE ───────────────────────────────────
function updateCertName(val) {
  window._certName = val;
  const el = document.getElementById('certNameDisplay');
  if (el) el.textContent = val || '___________________________';
}

function printCert() {
  const name = document.getElementById('certNameInput')?.value?.trim();
  if (!name) { alert('Please enter your name before printing.'); return; }
  window.print();
}

// ── REFLECTION SAVE ───────────────────────────────
document.querySelectorAll('.save-reflection').forEach(btn => {
  btn.addEventListener('click', () => {
    const textarea = btn.previousElementSibling;
    if (textarea && textarea.value.trim()) {
      btn.textContent = '✓ Saved!';
      btn.style.background = 'var(--accent3)';
      btn.style.color = 'white';
      btn.style.borderColor = 'var(--accent3)';
      setTimeout(() => {
        btn.textContent = 'Save Reflection';
        btn.style = '';
      }, 2500);
    }
  });
});
