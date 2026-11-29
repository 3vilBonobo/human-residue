/** Start Web Audio while the button's user activation is still available. */
export function openMicrophone() {
  const Audio =
    window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Audio || !navigator.mediaDevices?.getUserMedia) throw new Error("unsupported");
  const context = new Audio();
  let disposed = false;
  let stream: MediaStream | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let cancel: (() => void) | undefined;
  const dispose = () => {
    if (disposed) return;
    disposed = true;
    clearTimeout(timer);
    cancel?.();
    stream?.getTracks().forEach((track) => track.stop());
    if (context.state !== "closed") void context.close().catch(() => {});
  };
  // Neither call waits for the other: permission dialogs must not delay resume().
  let resume: Promise<void>;
  let permission: Promise<MediaStream>;
  try {
    resume = context.resume();
    permission = navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (cause) {
    dispose();
    throw cause;
  }
  const inputReady = permission.then((input) => {
    if (disposed) {
      input.getTracks().forEach((track) => track.stop());
      throw new Error("cancelled");
    }
    stream = input;
    return input;
  });
  const ready = Promise.race([
    Promise.all([resume, inputReady]).then(async ([, input]) => {
      if (disposed) throw new Error("cancelled");
      // Acquiring input may itself interrupt Safari's already-unlocked context.
      if (context.state !== "running") await context.resume();
      if (disposed) throw new Error("cancelled");
      if (context.state !== "running") throw new Error("interrupted");
      const analyser = context.createAnalyser();
      analyser.fftSize = 512;
      context.createMediaStreamSource(input).connect(analyser);
      return { context, stream: input, analyser };
    }),
    new Promise<never>((_, reject) => {
      cancel = () => reject(new Error("cancelled"));
      timer = setTimeout(() => reject(new Error("timeout")), 15000);
    }),
  ])
    .finally(() => clearTimeout(timer))
    .catch((cause) => {
      dispose();
      throw cause;
    });
  return { context, ready, dispose };
}

export function microphoneMessage(cause: unknown) {
  const name = cause instanceof Error ? cause.name : "";
  const message = cause instanceof Error ? cause.message : "";
  if (name === "NotAllowedError" || name === "SecurityError")
    return "Microphone access was denied. Allow microphone access in your browser's site settings, then try again, or choose a resonance below.";
  if (name === "NotFoundError") return "No microphone was found. Connect a microphone or choose a resonance below.";
  if (name === "NotReadableError")
    return "The microphone is busy or unavailable. Close other apps using it and try again, or choose a resonance below.";
  if (message === "timeout")
    return "Microphone setup did not finish. Check the permission prompt and tap Enable microphone to retry, or choose a resonance below.";
  if (message === "unsupported")
    return "Microphone access is unavailable here. Open this HTTPS page in Safari or Chrome, or choose a resonance below.";
  return "Microphone interrupted. Tap Enable microphone to try again, or choose a resonance below.";
}
