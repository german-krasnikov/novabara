// Loaded only after the learner allowed usage statistics (WebAnalyticsSender.kt); drains the commands queued by the app.
// It drives Google's gtag.js directly: the Firebase web SDK is a wrapper around the same script and the same data stream.
// scripts/prepare-web-resources.ts puts the measurement id here; without it nothing is loaded or sent.
const measurementId = 'G-QK31488PRW';

/** Google's script reports one page view with the page address as it starts, so only the campaign labels may stay there. */
function keepCampaignLabelsOnly() {
  const labels = [...new URLSearchParams(location.search)].filter(([key]) => key.startsWith('utm_'));
  const query = labels.length ? '?' + new URLSearchParams(labels) : '';
  if (query !== location.search) history.replaceState(history.state, '', location.pathname + query + location.hash);
}

window.dataLayer = window.dataLayer ?? [];
function gtag() { window.dataLayer.push(arguments); } // gtag.js accepts only an arguments object

let started = false;

function start() {
  started = true;
  keepCampaignLabelsOnly();
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
  gtag('js', new Date());
  gtag('set', { allow_google_signals: false, allow_ad_personalization_signals: false });
  gtag('config', measurementId);
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.appendChild(script);
}

function forgetVisitor() {
  const labels = location.hostname.split('.');
  for (const name of document.cookie.split('; ').map(pair => pair.split('=')[0]).filter(key => /^_ga(_|$)/.test(key))) {
    document.cookie = `${name}=; path=/; max-age=0`;
    labels.forEach((_, from) => { document.cookie = `${name}=; path=/; domain=${labels.slice(from).join('.')}; max-age=0`; });
  }
}

function run([command, json]) {
  if (!measurementId) return;
  if (command === 'enable') {
    window['ga-disable-' + measurementId] = false; // Google's own switch: a hit made while it is true is dropped
    if (!started) start();
  } else if (command === 'disable') {
    window['ga-disable-' + measurementId] = true;
    forgetVisitor();
  } else if (started) gtag('event', command, JSON.parse(json));
}

const queued = window.novabaraAnalytics ?? [];
window.novabaraAnalytics = { push: run };
queued.forEach(run);
