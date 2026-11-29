import { afterEach, describe, expect, it, vi } from "vitest";
import { microphoneMessage, openMicrophone } from "./microphone";

function setup(options: { resume?: Promise<void>; permission?: Promise<MediaStream>; state?: string } = {}) {
  const calls: string[] = [];
  const track = { stop: vi.fn() };
  const stream = { getTracks: () => [track] } as unknown as MediaStream;
  const context = {
    state: options.state ?? "running",
    resume: vi.fn(() => {
      calls.push("resume");
      return options.resume ?? Promise.resolve();
    }),
    close: vi.fn(() => {
      context.state = "closed";
      return Promise.resolve();
    }),
    createAnalyser: vi.fn(() => ({ fftSize: 0 })),
    createMediaStreamSource: vi.fn(() => ({ connect: vi.fn() })),
  };
  vi.stubGlobal("window", {
    AudioContext: class {
      constructor() {
        return context;
      }
    },
  });
  vi.stubGlobal("navigator", {
    mediaDevices: {
      getUserMedia: vi.fn(() => {
        calls.push("permission");
        return options.permission ?? Promise.resolve(stream);
      }),
    },
  });
  return { context, track, stream, calls };
}
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("mobile microphone lifecycle", () => {
  it("resumes audio synchronously before requesting permission", async () => {
    const { calls, context } = setup();
    const session = openMicrophone();
    expect(calls).toEqual(["resume", "permission"]);
    expect((await session.ready).analyser.fftSize).toBe(512);
    session.dispose();
    expect(context.close).toHaveBeenCalledOnce();
  });

  it("stops a stream returned after the user leaves the sound step", async () => {
    let allow!: (stream: MediaStream) => void;
    const permission = new Promise<MediaStream>((resolve) => {
      allow = resolve;
    });
    const { stream, track } = setup({ permission });
    const session = openMicrophone();
    const result = expect(session.ready).rejects.toThrow("cancelled");
    session.dispose();
    allow(stream);
    await result;
    await Promise.resolve();
    expect(track.stop).toHaveBeenCalledOnce();
  });

  it("times out suspended audio and releases an already granted microphone", async () => {
    vi.useFakeTimers();
    const { context, track } = setup({ resume: new Promise(() => {}) });
    const session = openMicrophone();
    const result = expect(session.ready).rejects.toThrow("timeout");
    await vi.advanceTimersByTimeAsync(15000);
    await result;
    expect(track.stop).toHaveBeenCalledOnce();
    expect(context.close).toHaveBeenCalledOnce();
  });

  it("cleans up after permission denial", async () => {
    const { context } = setup({ permission: Promise.reject(new DOMException("denied", "NotAllowedError")) });
    const session = openMicrophone();
    await expect(session.ready).rejects.toMatchObject({ name: "NotAllowedError" });
    expect(context.close).toHaveBeenCalledOnce();
  });

  it("does not report interrupted audio as ready", async () => {
    const { track } = setup({ state: "interrupted" });
    await expect(openMicrophone().ready).rejects.toThrow("interrupted");
    expect(track.stop).toHaveBeenCalledOnce();
  });

  it("resumes again if granting microphone input interrupted the unlocked context", async () => {
    const { context } = setup({ state: "interrupted" });
    context.resume.mockImplementation(() => {
      if (context.resume.mock.calls.length > 1) context.state = "running";
      return Promise.resolve();
    });
    const session = openMicrophone();
    await expect(session.ready).resolves.toMatchObject({ context });
    expect(context.resume).toHaveBeenCalledTimes(2);
    session.dispose();
  });

  it("provides actionable permission and device messages", () => {
    expect(microphoneMessage(new DOMException("", "NotAllowedError"))).toContain("site settings");
    expect(microphoneMessage(new DOMException("", "NotReadableError"))).toContain("other apps");
    expect(microphoneMessage(new Error("timeout"))).toContain("retry");
    expect(microphoneMessage(new Error("unsupported"))).toContain("HTTPS");
  });
});
