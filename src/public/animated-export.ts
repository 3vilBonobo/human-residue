const frameRate = 30;
const clipLength = 6000;
const formats = ["video/mp4;codecs=avc1.42001f", "video/mp4", "video/webm;codecs=vp8", "video/webm"];

export function videoExportAvailable() {
  return typeof HTMLCanvasElement.prototype.captureStream === "function" &&
    typeof MediaRecorder !== "undefined" &&
    formats.some(format => MediaRecorder.isTypeSupported(format));
}

export function recordSpecimen(source: HTMLCanvasElement, signal: AbortSignal) {
  const canvas = document.createElement("canvas");
  const scale = Math.min(1, 1080 / Math.max(source.width, source.height));
  canvas.width = Math.max(2, Math.floor(source.width * scale / 2) * 2);
  canvas.height = Math.max(2, Math.floor(source.height * scale / 2) * 2);
  const context = canvas.getContext("2d", { alpha: false });
  if (!context) throw new Error("Video canvas is unavailable.");
  context.fillStyle = "#0b100f";
  context.fillRect(0, 0, canvas.width, canvas.height);
  const stream = canvas.captureStream(frameRate);
  const chunks: Blob[] = [];
  let recorder: MediaRecorder | undefined;
  let stopTimer: ReturnType<typeof setTimeout>;
  let watchdog: ReturnType<typeof setTimeout>;
  let fail = () => {};
  let start = () => {};
  let settled = false;
  let frameCount = 0;
  let lastFrame = -Infinity;

  const file = new Promise<{ blob: Blob; extension: "mp4" | "webm" }>((resolve, reject) => {
    const finish = (error?: Error) => {
      if (settled) return;
      settled = true;
      clearTimeout(stopTimer);
      clearTimeout(watchdog);
      signal.removeEventListener("abort", cancel);
      for (const track of stream.getTracks()) track.stop();
      if (recorder) {
        recorder.ondataavailable = null;
        recorder.onstop = null;
        recorder.onerror = null;
      }
      if (error) {
        reject(error);
        return;
      }
      const mime = (chunks[0]?.type || recorder?.mimeType || "").split(";")[0]!.toLowerCase();
      if ((mime !== "video/mp4" && mime !== "video/webm") || !chunks.length || frameCount < 2) {
        reject(new Error("The browser did not produce a video."));
        return;
      }
      resolve({ blob: new Blob(chunks, { type: mime }), extension: mime === "video/mp4" ? "mp4" : "webm" });
    };
    const cancel = () => {
      finish(new DOMException("Video export cancelled.", "AbortError"));
      if (recorder?.state === "recording") recorder.stop();
    };
    fail = () => finish(new Error("Video recording failed."));
    signal.addEventListener("abort", cancel, { once: true });
    if (signal.aborted) {
      cancel();
      return;
    }

    watchdog = setTimeout(fail, 4500);
    start = () => {
      clearTimeout(watchdog);
      for (const mimeType of formats) {
        if (!MediaRecorder.isTypeSupported(mimeType)) continue;
        try {
          const candidate = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 4_000_000 });
          candidate.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
          candidate.onstop = () => finish();
          candidate.onerror = () => finish(new Error("The video encoder stopped."));
          candidate.start();
          recorder = candidate;
          stopTimer = setTimeout(() => {
            if (candidate.state === "recording") candidate.stop();
          }, clipLength);
          watchdog = setTimeout(fail, clipLength + 4500);
          return;
        } catch {
          // A browser can advertise a codec without being able to start its encoder.
        }
      }
      fail();
    };
  });

  return {
    file,
    frame(image: HTMLCanvasElement, now: number) {
      if (settled || (recorder && recorder.state !== "recording") || now - lastFrame < 1000 / frameRate - 2) return;
      try {
        const fit = Math.min(canvas.width / image.width, canvas.height / image.height);
        const width = image.width * fit;
        const height = image.height * fit;
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
        lastFrame = now;
        frameCount++;
        if (!recorder) start();
      } catch {
        fail();
      }
    },
  };
}
