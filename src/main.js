import './style.css';
import { paintIcon } from './icons.js';
import { createDetector } from './vision.js';

const $ = id => document.getElementById(id);
const defaults = { voice: true, vibration: false, boxes: true, rate: 1 };
const preferencesKey = 'pas-a-pas-preferences';
const settings = { ...defaults };
try {
  const saved = JSON.parse(localStorage.getItem(preferencesKey)) ?? {};
  for (const key of ['voice', 'vibration', 'boxes']) {
    if (typeof saved[key] === 'boolean') settings[key] = saved[key];
  }
  if (saved.rate >= 0.7 && saved.rate <= 1.3) settings.rate = Number(saved.rate);
} catch { /* The app is usable without local storage. */ }

const demo = [
  { id: 'person', name: 'Piéton', kind: 'person', category: 'Personne', direction: 'Au centre', box: [0.568, 0.303, 0.089, 0.442] },
  { id: 'car', name: 'Voiture', kind: 'vehicle', category: 'Véhicule', direction: 'À gauche', box: [0.023, 0.411, 0.325, 0.215] },
  { id: 'crossing', name: 'Passage piéton', kind: 'crossing', category: 'Marquage au sol', direction: 'Au centre', box: [0.13, 0.747, 0.776, 0.138] },
];
const detectionIcons = { person: 'person-standing', vehicle: 'car-front', crossing: 'align-justify', signal: 'signpost', object: 'triangle-alert' };
const video = $('video');
const speechSupported = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
const vibrationSupported = typeof navigator.vibrate === 'function';
const history = [];
const tracking = new Map();
let results = demo;
let mode = 'demo';
let stream;
let session = 0;
let scanTimer;
let cameraSession;
let listSignature = '';
let installPrompt;

document.querySelectorAll('[data-icon]').forEach(node => paintIcon(node, node.dataset.icon));

function saveSettings() {
  try { localStorage.setItem(preferencesKey, JSON.stringify(settings)); } catch { /* Optional persistence. */ }
  updateSettings();
}

function updateSettings() {
  $('audio-button').setAttribute('aria-pressed', String(speechSupported && settings.voice));
  $('audio-button-text').textContent = speechSupported ? (settings.voice ? 'Voix activée' : 'Voix coupée') : 'Voix indisponible';
  paintIcon($('audio-button').firstElementChild, speechSupported && settings.voice ? 'volume-2' : 'volume-x');
  $('audio-button').disabled = $('speech-setting').disabled = $('test-voice').disabled = !speechSupported;
  $('speech-setting').checked = speechSupported && settings.voice;
  $('haptic-setting').checked = vibrationSupported && settings.vibration;
  $('haptic-setting').disabled = !vibrationSupported;
  $('boxes-setting').checked = settings.boxes;
  $('rate-setting').value = settings.rate;
  $('rate-value').value = `${settings.rate.toLocaleString('fr-FR', { minimumFractionDigits: 1 })}×`;
  $('boxes').hidden = !settings.boxes;
  if (!settings.voice && speechSupported) speechSynthesis.cancel();
}

function announce(text, output) {
  if (output) {
    output.classList.remove('sr-only');
    output.classList.add('voice-feedback');
    output.textContent = speechSupported ? text : 'La synthèse vocale est indisponible dans ce navigateur.';
  }
  if (!speechSupported) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'fr-FR';
  utterance.rate = settings.rate;
  const voices = speechSynthesis.getVoices().filter(voice => voice.lang.startsWith('fr'));
  utterance.voice = voices.find(voice => voice.localService) ?? voices[0] ?? null;
  utterance.onerror = event => {
    if (output && !['interrupted', 'canceled'].includes(event.error)) {
      output.textContent = 'La lecture a échoué. Vérifiez qu’une voix française est installée dans les réglages de l’appareil.';
    }
  };
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}

function resultsSentence(items) {
  return items.map(item => `${item.name}, ${item.direction.toLowerCase()}.`).join(' ');
}

function addDetection(item, time) {
  const li = document.createElement('li');
  li.className = 'detection';
  const icon = document.createElement('span');
  icon.className = `detection-icon ${item.kind}`;
  paintIcon(icon, detectionIcons[item.kind]);
  const detail = document.createElement('div');
  detail.className = 'detection-detail';
  const name = document.createElement('strong');
  name.textContent = item.name;
  const category = document.createElement('p');
  category.textContent = time ? `${item.category} · ${time}` : item.category;
  detail.append(name, category);
  const direction = document.createElement('span');
  direction.className = 'detection-direction';
  direction.textContent = item.direction;
  li.append(icon, detail, direction);
  return li;
}

function renderHistory() {
  $('history-list').replaceChildren(...history.map(item => addDetection(item, item.time)));
  $('history-list').hidden = history.length === 0;
  $('history-empty').hidden = history.length > 0;
  $('clear').disabled = history.length === 0;
}

function displayResults(items) {
  results = items;
  const signature = JSON.stringify([mode, ...items.map(({ id, direction }) => [id, direction])]);
  if (signature !== listSignature) {
    listSignature = signature;
    const countText = `${items.length} détection${items.length !== 1 ? 's' : ''}`;
    $('count').textContent = items.length;
    $('count').setAttribute('aria-label', countText);
    $('repeat-button').disabled = !speechSupported || items.length === 0;
    $('voice-status').textContent = '';
    if (items.length) {
      $('detections').replaceChildren(...items.map(item => addDetection(item)));
    } else {
      const empty = document.createElement('li');
      empty.className = 'empty';
      empty.textContent = mode === 'starting' ? 'En attente de la caméra…' : 'Aucune détection pour le moment.';
      $('detections').replaceChildren(empty);
    }
  }
  $('boxes').replaceChildren(...items.map(item => {
    const [x, y, width, height] = item.box;
    const box = document.createElement('div');
    box.className = `box ${item.kind}${y < 0.08 ? ' label-inside' : ''}`;
    Object.assign(box.style, { left: `${x * 100}%`, top: `${y * 100}%`, width: `${width * 100}%`, height: `${height * 100}%` });
    const label = document.createElement('span');
    label.textContent = item.name;
    box.append(label);
    return box;
  }));
}

function fitMedia() {
  const frame = $('camera-frame');
  if (mode !== 'live' || !video.videoWidth) {
    delete frame.dataset.orientation;
    $('media').style.removeProperty('width');
    $('media').style.removeProperty('height');
    return;
  }
  frame.dataset.orientation = video.videoHeight > video.videoWidth ? 'portrait' : 'landscape';
  const ratio = Math.min(frame.clientWidth / video.videoWidth, frame.clientHeight / video.videoHeight);
  $('media').style.width = `${video.videoWidth * ratio}px`;
  $('media').style.height = `${video.videoHeight * ratio}px`;
}

function updateMode(next) {
  mode = next;
  const active = mode !== 'demo';
  const live = mode === 'live';
  $('demo-image').hidden = active;
  video.hidden = !active;
  $('camera-overlay').hidden = mode !== 'starting';
  $('camera-frame').dataset.mode = mode;
  $('camera-button').classList.toggle('stop', active);
  $('camera-button-text').textContent = active ? (live ? 'Arrêter la caméra' : 'Annuler') : 'Activer la caméra';
  paintIcon($('camera-button').firstElementChild, active ? 'square' : 'video');
  $('camera-chip').classList.toggle('live', live);
  $('camera-chip').lastChild.textContent = live ? ' En direct' : active ? ' Démarrage' : ' Mode démo';
  $('frame-label').textContent = live ? 'Caméra en direct' : 'Scène d’exemple';
  $('detections-caption').textContent = live ? 'Analyse de la caméra' : active ? 'Démarrage de la caméra' : 'Scène de démonstration';
  $('camera-status').textContent = live ? 'Caméra activée. Analyse en cours.' : active ? 'Activation de la caméra.' : 'Caméra arrêtée. Mode démonstration.';
  displayResults(active ? [] : demo);
  fitMedia();
}

function stopCamera(error) {
  session++;
  clearTimeout(scanTimer);
  cameraSession?.abort();
  cameraSession = null;
  stream?.getTracks().forEach(track => track.stop());
  stream = null;
  video.pause();
  video.srcObject = null;
  tracking.clear();
  if (speechSupported) speechSynthesis.cancel();
  if (vibrationSupported) navigator.vibrate(0);
  updateMode('demo');
  $('camera-error').hidden = !error;
  $('camera-error').textContent = error ?? '';
}

function cameraError(error) {
  switch (error.name) {
    case 'NotAllowedError':
    case 'SecurityError':
      return 'Accès à la caméra refusé. Autorisez-la dans les paramètres du navigateur, puis réessayez.';
    case 'NotFoundError':
      return 'Aucune caméra disponible sur cet appareil.';
    case 'NotReadableError':
      return 'La caméra est indisponible. Fermez les autres applications qui l’utilisent et réessayez.';
    default:
      return 'La caméra n’a pas démarré. Réessayez ou utilisez le mode démo.';
  }
}

async function startCamera() {
  $('camera-error').hidden = true;
  if (!navigator.mediaDevices?.getUserMedia) {
    stopCamera('La caméra nécessite Safari ou Chrome et une connexion HTTPS.');
    return;
  }
  const token = ++session;
  const controller = new AbortController();
  cameraSession = controller;
  updateMode('starting');
  $('camera-overlay-text').textContent = 'En attente de l’autorisation de la caméra…';
  if (settings.voice) announce('Activation de la caméra.');
  try {
    const newStream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } },
    });
    if (token !== session) {
      newStream.getTracks().forEach(track => track.stop());
      return;
    }
    stream = newStream;
    stream.getVideoTracks().forEach(track => track.addEventListener('ended', () => {
      if (token === session) stopCamera('Le flux de la caméra a été interrompu.');
    }, { once: true }));
    video.srcObject = stream;
    await video.play();
  } catch (error) {
    if (token === session) stopCamera(cameraError(error));
    return;
  }
  if (token !== session) return;
  $('camera-overlay-text').textContent = 'Connexion au serveur d’analyse…';
  try {
    const detect = await createDetector(controller.signal);
    if (token !== session) return;
    updateMode('live');
    if (settings.voice) announce('Caméra activée. Analyse en cours.');
    scan(token, detect);
  } catch (error) {
    if (token === session) {
      console.error('Connexion au serveur', error);
      stopCamera('Le serveur d’analyse est indisponible. Vérifiez votre connexion et réessayez.');
    }
  }
}

function confirmedDetections(items) {
  const seen = new Set();
  const confirmed = [];
  const announced = [];
  const now = Date.now();
  for (const item of items) {
    const key = `${item.id}:${item.direction}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const state = tracking.get(key) ?? { hits: 0, misses: 0, announced: 0 };
    state.hits++;
    state.misses = 0;
    tracking.set(key, state);
    if (state.hits < (item.kind === 'crossing' ? 3 : 2)) continue;
    confirmed.push(item);
    if (state.announced) continue;
    state.announced = now;
    announced.push(item);
  }
  for (const [key, state] of tracking) {
    if (seen.has(key)) continue;
    state.hits = 0;
    state.misses++;
    if (state.misses > 2 && now - state.announced > 9000) tracking.delete(key);
  }
  if (announced.length) {
    const time = new Date(now).toLocaleTimeString('fr-FR');
    history.unshift(...announced.map(item => ({ ...item, time })));
    history.splice(60);
    if (settings.voice) announce(resultsSentence(announced.slice(0, 3)));
    if (vibrationSupported && settings.vibration && announced.some(item =>
      ['person', 'vehicle', 'object'].includes(item.kind) && item.direction === 'Au centre')) {
      navigator.vibrate([110, 70, 110]);
    }
  }
  return confirmed;
}

async function scan(token, detect) {
  if (token !== session) return;
  try {
    if (video.readyState >= 2 && video.videoWidth > 0) {
      const detections = await detect(video);
      if (token !== session) return;
      displayResults(confirmedDetections(detections));
    }
    scanTimer = setTimeout(() => scan(token, detect), 350);
  } catch (error) {
    if (token === session) {
      console.error('Analyse vidéo', error);
      stopCamera('La connexion au serveur d’analyse a été interrompue. Réessayez ou utilisez le mode démo.');
    }
  }
}

function navigate(moveFocus = false) {
  const requested = location.hash.slice(1);
  if (requested === 'main') return;
  const view = ['historique', 'reglages'].includes(requested) ? requested : 'assistance';
  if (view !== 'assistance' && mode !== 'demo') stopCamera();
  document.querySelectorAll('[data-view]').forEach(link => {
    if (link.dataset.view === view) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
    $(`view-${link.dataset.view}`).hidden = link.dataset.view !== view;
  });
  if (view === 'historique') renderHistory();
  if (moveFocus) {
    $(`view-${view}`).querySelector('h1').focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

$('camera-button').addEventListener('click', () => mode === 'demo' ? startCamera() : stopCamera());
$('audio-button').addEventListener('click', () => {
  settings.voice = !settings.voice;
  saveSettings();
  if (settings.voice) announce('Annonces vocales activées.');
});
$('repeat-button').addEventListener('click', () => {
  const intro = mode === 'demo' ? 'Scène de démonstration. ' : '';
  announce(intro + resultsSentence(results), $('voice-status'));
});
$('test-voice').addEventListener('click', () => announce('Bonjour, la voix de Pas à Pas est prête.', $('voice-test-status')));
$('speech-setting').addEventListener('change', event => {
  settings.voice = event.target.checked;
  saveSettings();
  if (settings.voice) announce('Annonces vocales activées.');
});
$('haptic-setting').addEventListener('change', event => {
  settings.vibration = event.target.checked;
  saveSettings();
});
$('boxes-setting').addEventListener('change', event => {
  settings.boxes = event.target.checked;
  saveSettings();
});
$('rate-setting').addEventListener('input', event => {
  settings.rate = Number(event.target.value);
  saveSettings();
});
$('clear').addEventListener('click', () => {
  history.length = 0;
  renderHistory();
  $('history-status').textContent = 'Historique effacé.';
  $('history-title').focus();
});

window.addEventListener('hashchange', () => navigate(true));
window.addEventListener('pagehide', () => { if (mode !== 'demo') stopCamera(); });
document.addEventListener('visibilitychange', () => {
  if (document.hidden && mode !== 'demo') stopCamera();
});
if ('ResizeObserver' in window) new ResizeObserver(fitMedia).observe($('camera-frame'));
video.addEventListener('resize', fitMedia);

function updateInstallState() {
  const installed = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  $('install').hidden = $('mobile-install').hidden = Boolean(installed);
}
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPrompt = event;
});
window.addEventListener('appinstalled', () => {
  installPrompt = null;
  $('install-state').textContent = 'Pas à Pas est installé.';
  $('install-state').hidden = false;
  $('install-instructions').hidden = true;
  updateInstallState();
});
async function showInstall() {
  if (installPrompt) {
    const prompt = installPrompt;
    installPrompt = null;
    try {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      if (choice.outcome === 'accepted') return;
    } catch { /* Show manual steps if the browser prompt is unavailable. */ }
  }
  $('install-dialog').showModal();
}
$('install').addEventListener('click', showInstall);
$('mobile-install').addEventListener('click', showInstall);

updateSettings();
updateMode('demo');
navigate();
updateInstallState();
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(error => console.warn('Cache hors ligne', error));
}
