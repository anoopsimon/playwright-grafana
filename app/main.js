const logEl = document.querySelector('[data-test-id="status-log"]');
const statusPill = document.querySelector('[data-test-id="status-pill"]');
const chartEl = document.querySelector('[data-test-id="deploy-chart"]');
const qualityList = document.querySelector('[data-test-id="quality-list"]');
const form = document.querySelector('[data-test-id="widget-form"]');
const preview = document.querySelector('[data-test-id="widget-preview"]');
const feedback = document.querySelector('[data-test-id="form-feedback"]');
const statTime = document.querySelector('[data-test-id="stat-time"]');
const statClicks = document.querySelector('[data-test-id="stat-clicks"]');
const statConv = document.querySelector('[data-test-id="stat-conv"]');

const deployCadence = [10, 8, 12, 6, 11, 5, 9];
const qualitySignals = [
  { title: 'Accessibility', status: 'ok', score: 'AA' },
  { title: 'Observability', status: 'ok', score: '4 nines' },
  { title: 'Security', status: 'warn', score: 'Review' },
];

function log(message) {
  const now = new Date().toLocaleTimeString();
  logEl.innerHTML = `<div>${now} · ${message}</div>` + logEl.innerHTML;
}

function setStatus(nextStatus, label) {
  statusPill.className = 'pill ' + nextStatus;
  statusPill.textContent = label;
}

function renderChart() {
  chartEl.innerHTML = '';
  deployCadence.forEach((value, idx) => {
    const bar = document.createElement('span');
    bar.style.left = `${idx * 18}px`;
    bar.style.height = `${value * 8}px`;
    chartEl.appendChild(bar);
  });
}

function renderSignals() {
  qualityList.innerHTML = '';
  qualitySignals.forEach((signal) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${signal.title}</span><span class="pill ${signal.status}">${signal.score}</span>`;
    qualityList.appendChild(li);
  });
}

function hydrateStats() {
  let seconds = 0;
  let clicks = 0;
  let conversions = 0;

  setInterval(() => {
    seconds += 1;
    statTime.textContent = seconds.toString();
    statConv.textContent = `${conversions}%`;
  }, 1000);

  document.body.addEventListener('click', () => {
    clicks += 1;
    statClicks.textContent = clicks.toString();
  });

  document.getElementById('cta-run').addEventListener('click', () => {
    conversions = Math.min(100, conversions + 10);
    statConv.textContent = `${conversions}%`;
  });
}

function wireEvents() {
  document.getElementById('cta-run').addEventListener('click', () => {
    setStatus('warn', 'Running checks');
    log('Kickoff synthetic journey');
    setTimeout(() => {
      setStatus('ok', 'Operational');
      log('All checks passed');
    }, 1200);
  });

  document.getElementById('cta-add').addEventListener('click', () => {
    document.querySelector('[data-test-id="widget-title"]').focus();
    log('Preparing widget form');
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const title = data.get('title');
    const value = data.get('value');
    const status = data.get('status');

    preview.innerHTML = `<div class="pill ${status}">${status}</div><div><strong>${title}</strong> · ${value}</div>`;
    feedback.textContent = 'Widget added to preview';
    log(`Widget added: ${title}`);
    setStatus(status, `Status: ${status}`);
  });
}

renderChart();
renderSignals();
hydrateStats();
wireEvents();
log('Console ready');
setStatus('ok', 'Operational');
