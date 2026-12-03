/** Start Web Audio while the button's user activation is still available. */
export function openMicrophone(onPermission?: () => void) {
  if (window.isSecureContext === false) throw new Error("insecure");
  const policy = (window.document as (Document & { featurePolicy?: { allowsFeature(name: string): boolean } }) | undefined)?.featurePolicy;
  if (policy && !policy.allowsFeature("microphone")) throw new Error("embedded");
  const Audio =
    window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Audio || !navigator.mediaDevices?.getUserMedia) throw new Error("unsupported");
  const context = new Audio();
  let disposed = false;
  let stream: MediaStream | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let cancel: (() => void) | undefined;
  let audioTimedOut: (() => void) | undefined;
  const dispose = () => {
    if (disposed) return;
    disposed = true;
    clearTimeout(timer);
    cancel?.();
    stream?.getTracks().forEach((track) => track.stop());
    if (context.state !== "closed") void context.close().catch(() => {});
  };
  // Neither call waits for the other: permission dialogs must not delay resume().
  let permission: Promise<MediaStream>;
  try {
    void context.resume().catch(() => {});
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
    onPermission?.();
    timer = setTimeout(() => audioTimedOut?.(), 15000);
    return input;
  });
  const ready = Promise.race([
    inputReady.then(async input => {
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
      audioTimedOut = () => reject(new Error("timeout"));
    }),
  ])
    .finally(() => clearTimeout(timer))
    .catch((cause) => {
      dispose();
      throw cause;
    });
  return { context, ready, dispose };
}

export function watchMicrophone(
  context: AudioContext,
  stream: MediaStream,
  update: (state: "listening" | "interrupted" | "ended") => void,
) {
  const tracks = stream.getAudioTracks();
  const sync = () => {
    const liveTracks = tracks.filter(track => track.readyState === "live");
    update(!liveTracks.length || context.state === "closed" ? "ended" :
      context.state !== "running" || liveTracks.every(track => track.muted) ? "interrupted" : "listening");
  };
  const events = ["mute", "unmute", "ended"] as const;
  for (const track of tracks) for (const event of events) track.addEventListener(event, sync);
  context.addEventListener("statechange", sync);
  return {
    sync,
    disconnect() {
      for (const track of tracks) for (const event of events) track.removeEventListener(event, sync);
      context.removeEventListener("statechange", sync);
    },
  };
}

export function microphoneMessage(cause: unknown) {
  const name = cause instanceof Error ? cause.name : "";
  const message = cause instanceof Error ? cause.message : "";
  if (name === "NotAllowedError" || name === "SecurityError")
    return "Microphone access was denied. Allow microphone access in your browser's site settings, then try again, or choose a resonance below.";
  if (name === "NotFoundError") return "No microphone was found. Connect a microphone or choose a resonance below.";
  if (name === "NotReadableError")
    return "The microphone is busy or unavailable. Close other apps using it and try again, or choose a resonance below.";
  if (message === "insecure")
    return "This address cannot use the microphone. Open Human Residue over HTTPS to capture sound.";
  if (message === "embedded")
    return "This preview cannot request microphone access. Open Human Residue directly in your browser.";
  if (message === "timeout")
    return "Permission was granted, but audio did not start. Tap Retry microphone to try again, or choose a resonance below.";
  if (message === "unsupported")
    return "Microphone access is unavailable here. Open this HTTPS page in Safari or Chrome, or choose a resonance below.";
  return "Microphone interrupted. Tap Enable microphone to try again, or choose a resonance below.";
}
