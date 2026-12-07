// Shared JavaScript: small DOM interactions used across the website.
document.addEventListener('DOMContentLoaded', () => {
  // Home page: load and parse included XML file, then show planet names.
  const loadXmlBtn = document.getElementById('loadXmlBtn');
  if (loadXmlBtn) loadXmlBtn.addEventListener('click', async () => {
    const status = document.getElementById('xmlStatus');
    try {
      const response = await fetch('astronomy-data.xml');
      if (!response.ok) throw new Error('XML file could not be loaded.');
      const xmlText = await response.text();
      const xmlDoc = new DOMParser().parseFromString(xmlText, 'application/xml');
      if (xmlDoc.querySelector('parsererror')) throw new Error('XML format is not valid.');
      const planetNames = [...xmlDoc.querySelectorAll('planet name')].map(el => el.textContent).join(', ');
      status.textContent = `XML loaded successfully! Planets: ${planetNames}`;
    } catch (error) { status.textContent = error.message; }
  });

  // Solar System page: rotate through quick facts when clicked.
  const solarFactBtn = document.getElementById('solarFactBtn');
  if (solarFactBtn) {
    const facts = ['The Sun contains most of the mass in our Solar System.', 'The Solar System formed about 4.6 billion years ago.', 'The eight planets orbit the Sun.'];
    let index = 0;
    solarFactBtn.addEventListener('click', () => { document.getElementById('solarFact').textContent = facts[index]; index = (index + 1) % facts.length; });
  }

  // Planets page: search/filter planet cards by their data-name.
  const planetSearch = document.getElementById('planetSearch');
  if (planetSearch) planetSearch.addEventListener('input', () => {
    const term = planetSearch.value.trim().toLowerCase(); let shown = 0;
    document.querySelectorAll('.planet-card').forEach(card => { const match = card.dataset.name.includes(term); card.classList.toggle('hidden', !match); if (match) shown++; });
    document.getElementById('noPlanets').classList.toggle('hidden', shown > 0);
  });
  // Planets page: show/hide each card's extra fact.
  document.querySelectorAll('.text-button').forEach(button => button.addEventListener('click', () => {
    const fact = button.nextElementSibling; const open = fact.classList.toggle('show'); fact.textContent = open ? button.dataset.fact : ''; button.textContent = open ? 'Hide fact' : 'Show fact';
  }));

  // Galaxies page: reveal an extra Milky Way fact.
  const galaxyToggle = document.getElementById('galaxyToggle');
  if (galaxyToggle) galaxyToggle.addEventListener('click', () => { document.getElementById('galaxyFact').textContent = 'The Milky Way is estimated to contain a very large number of stars and has a spiral structure.'; galaxyToggle.disabled = true; galaxyToggle.textContent = 'Fact shown'; });

  // Quiz page: validate all selections and calculate a score.
  const quiz = document.getElementById('astronomyQuiz');
  if (quiz) quiz.addEventListener('submit', event => {
    event.preventDefault(); const answers = {q1:'b',q2:'a',q3:'c',q4:'b'}; let score = 0, missing = 0;
    Object.entries(answers).forEach(([question, correct]) => { const selected = quiz.querySelector(`input[name="${question}"]:checked`); if (!selected) missing++; else if (selected.value === correct) score++; });
    const result = document.getElementById('quizResult');
    if (missing) result.textContent = `Please answer all ${Object.keys(answers).length} questions. ${missing} answer(s) missing.`;
    else result.textContent = `Your score: ${score} / ${Object.keys(answers).length}. ${score === 4 ? 'Excellent work!' : 'Keep exploring and try again!'}`;
  });
  const quizReset = document.getElementById('quizReset');
  if (quizReset) quizReset.addEventListener('click', () => { const result = document.getElementById('quizResult'); if (result) result.textContent = ''; });
});
