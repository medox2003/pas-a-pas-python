async function requestApi(path, options, sessionSignal) {
  const controller = new AbortController();
  const cancel = () => controller.abort();
  if (sessionSignal.aborted) cancel();
  else sessionSignal.addEventListener('abort', cancel, { once: true });
  const timeout = setTimeout(cancel, 8000);
  try {
    const response = await fetch(path, { ...options, cache: 'no-store', signal: controller.signal });
    if (!response.ok) throw new Error(`Pas à Pas API : HTTP ${response.status}`);
    return await response.json();
  } finally {
    clearTimeout(timeout);
    sessionSignal.removeEventListener('abort', cancel);
  }
}

export async function createDetector(sessionSignal) {
  const health = await requestApi('/api/health', {}, sessionSignal);
  if (health.status !== 'ready') throw new Error('Le serveur Python est indisponible.');

  const frame = document.createElement('canvas');
  const context = frame.getContext('2d', { alpha: false });
  if (!context) throw new Error('La capture d’images est indisponible.');

  return async function detect(video) {
    const ratio = Math.min(1, 640 / Math.max(video.videoWidth, video.videoHeight));
    const width = Math.max(1, Math.round(video.videoWidth * ratio));
    const height = Math.max(1, Math.round(video.videoHeight * ratio));
    if (frame.width !== width || frame.height !== height) {
      frame.width = width;
      frame.height = height;
    }
    context.drawImage(video, 0, 0, width, height);
    const jpeg = await new Promise((resolve, reject) => {
      frame.toBlob(blob => {
        if (blob?.type === 'image/jpeg') resolve(blob);
        else reject(new Error('L’image caméra n’a pas pu être encodée.'));
      }, 'image/jpeg', 0.72);
    });
    const { detections } = await requestApi('/api/detect', {
      method: 'POST',
      headers: { 'Content-Type': 'image/jpeg' },
      body: jpeg,
    }, sessionSignal);
    if (!Array.isArray(detections)) throw new Error('Le serveur a renvoyé une réponse inattendue.');
    return detections;
  };
}
